---
title: "ONNX Runtime Not Using GPU: Find and Fix Silent CPU Fallback"
summary: "ONNX Runtime not using the GPU usually means the CUDA or TensorRT provider failed to load and inference quietly ran on CPU. How to detect and block it."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [onnx-runtime, gpu, azure-kubernetes-service, container, mlops]
video: 7rNV_vcD-Fg
video_title: "GPU Inference Performance The Compute Lie Killing Your AI Latency"
video_date: 2026-10-21
keypoints:
  - "ONNX Runtime assigns graph nodes to execution providers in the order you list them; nodes no provider above it can run go to CPUExecutionProvider."
  - "session.get_providers() returns the providers a session actually registered. If only CPUExecutionProvider is listed, the GPU path is not live."
  - "onnxruntime-gpu builds are tied to a CUDA major version, and cuDNN 8.x and 9.x builds are not interchangeable."
  - "TensorRT engine cache files must be rebuilt when the model, ORT version, TensorRT version or GPU hardware changes."
  - "On AKS, a pod only gets a GPU if it requests nvidia.com/gpu and the node runs the NVIDIA driver and device plugin."
  - "I/O binding places inputs and outputs on the GPU before Run(), so CPU-to-GPU copies stop eating into inference time."
faq:
  - q: "How do I see which execution provider ONNX Runtime picked?"
    a: "Call session.get_providers() after creating the InferenceSession. It returns the registered providers in priority order. onnxruntime.get_available_providers() only tells you what the installed package could offer, not what the session actually loaded."
  - q: "Why does onnxruntime.get_available_providers() list CUDA but the GPU stays idle?"
    a: "The available list reflects what the package was built with. The CUDA provider still needs matching CUDA and cuDNN libraries and a visible GPU device at session creation. If those are missing, the session can end up with only the CPU provider. Check get_providers() on the session itself."
  - q: "Should I register both TensorRT and CUDA execution providers?"
    a: "Yes. The ONNX Runtime TensorRT documentation recommends also registering CUDAExecutionProvider so nodes TensorRT does not support run on CUDA instead of CPU. List TensorRT first, then CUDA."
  - q: "Why is the first TensorRT inference so slow?"
    a: "TensorRT builds an optimized engine on the first run. The ONNX Runtime documentation's example shows session creation taking 384 seconds without a cache and 9 seconds with an engine cache. Enable trt_engine_cache_enable and build the cache ahead of deployment."
  - q: "Does AKS install the NVIDIA device plugin for me?"
    a: "With fully managed GPU nodes (--enable-managed-gpu=true), AKS installs and maintains the NVIDIA driver, the device plugin and the DCGM metrics exporter. In the self-managed setup, AKS installs only the GPU driver by default and you add the device plugin or the NVIDIA GPU Operator yourself."
---

When ONNX Runtime is not using the GPU, the CUDA or TensorRT execution provider almost always failed to load and the session quietly ran on CPUExecutionProvider. The model still answers, health checks stay green, and latency multiplies. Fix it by verifying the registered providers at startup, aligning CUDA and cuDNN versions, and making sure the container actually sees a GPU.

The hard part is noticing. A GPU node that runs inference on CPU looks healthy to every probe that only asks "is the server up?"

## Why is ONNX Runtime not using the GPU?

ONNX Runtime runs each node on the highest-priority execution provider that can handle it, and the CPU provider is the last stop. If the GPU provider cannot load or cannot claim a node, that work lands on the CPU.

The [ONNX Runtime](https://www.m365.fm/entity/onnx-runtime/) documentation describes the provider list as "ordered by Priority": with `['CUDAExecutionProvider', 'CPUExecutionProvider']`, a node runs on CUDA if CUDA can handle it, otherwise on CPU. Common causes:

| Symptom | Likely cause | First check |
|---|---|---|
| GPU near idle, CPU cores pegged | CUDA/TensorRT provider never loaded | `session.get_providers()` shows only CPU |
| GPU busy but slower than expected | Some nodes assigned to CPU or generic kernels | Verbose session logs, provider per node |
| Slow first requests after each deploy | TensorRT engine rebuilt on the node | Engine cache missing or invalid |
| Works on the dev box, slow in the cluster | Library or driver mismatch in the image | CUDA and cuDNN versions vs. the ORT build |
| No GPU visible inside the pod | No `nvidia.com/gpu` request or missing device plugin | `kubectl describe node`, pod spec |

## How do you check if ONNX Runtime is using the GPU?

Call `session.get_providers()` on the live session. It returns the registered execution providers. If `CUDAExecutionProvider` or `TensorrtExecutionProvider` is missing, inference runs on CPU.

```python
import onnxruntime as ort

session = ort.InferenceSession(
    "model.onnx",
    providers=["CUDAExecutionProvider", "CPUExecutionProvider"],
)
print(session.get_providers())
# GPU path live: ['CUDAExecutionProvider', 'CPUExecutionProvider']
# Silent fallback: ['CPUExecutionProvider']
```

Don't confuse it with `onnxruntime.get_available_providers()`. The ONNX Runtime API reference describes that call as the list "available ... in this installed version of Onnxruntime". It shows what the package could do, not what your session loaded. Since version 1.21.0, `onnxruntime-gpu` also provides `onnxruntime.preload_dlls()` to load the CUDA and cuDNN libraries up front; call `onnxruntime.print_debug_info()` afterwards to inspect the result.

My rule of thumb: never trust GPU utilization alone. A GPU that idles at a few percent while CPU user time stays high and flat is the classic fallback signature, but only the provider list proves it.

## How do you stop silent CPU fallback in production?

Make the process refuse to start when the GPU path is missing. Pass the provider list explicitly, assert at startup that the first registered provider is TensorRT or CUDA, and exit with a non-zero code if it is not.

A minimal startup gate:

1. Create the session with `providers=['TensorrtExecutionProvider', 'CUDAExecutionProvider', 'CPUExecutionProvider']` (or CUDA and CPU only).
2. Read `session.get_providers()`. If no GPU provider is present, log it and exit.
3. Run one warm inference with a fixed input and seed. If it exceeds a latency budget you measured on a healthy node, treat the path as degraded and exit.
4. Expose that result through the readiness probe, not just a liveness `200`.

The orchestrator then reschedules the pod on a healthy node instead of autoscaling copies of a broken replica. The ONNX Runtime API also has `disable_fallback()`, which turns off the session's `Run()` fallback mechanism. It covers errors during `Run()`, not a provider that never loaded, so keep the startup check.

## Which CUDA and cuDNN versions does ONNX Runtime GPU need?

Each `onnxruntime-gpu` build targets one CUDA major version and one cuDNN major version, and the libraries in your image must match. A mismatch can stop the CUDA provider from loading, so the session runs on CPU.

From the CUDA Execution Provider documentation:

- Since ORT 1.27, the default `onnxruntime-gpu` packages are built with CUDA 13.0 and require CUDA 13.0 or newer. Separate CUDA 12.x packages are built with CUDA 12.8 and require CUDA 12.8 or newer. Older releases default to CUDA 12.8. Check the table for your ORT version.
- ONNX Runtime built with cuDNN 8.x is not compatible with cuDNN 9.x, and vice versa. PyTorch 2.3 uses cuDNN 8.x; PyTorch 2.4 and later use cuDNN 9.x.
- `pip install onnxruntime-gpu[cuda,cudnn]` installs matching CUDA and cuDNN libraries with the package.

My recommendation: keep one version matrix (driver branch, CUDA, cuDNN, ORT version, TensorRT version) in source control, bake images against it, and run the startup gate in CI on a GPU runner before an image is promoted.

## Why is TensorRT slow after every deployment?

TensorRT engines are not portable. The TensorRT Execution Provider documentation says cached `.engine` and `.profile` files must be rebuilt when the model, ORT version, TensorRT version or GPU hardware changes, and the first build can take a long time.

The documentation's own example (an SD UNet model): session creation took 384 seconds without a cache, 9 seconds with an engine cache and 1.9 seconds with an embedded engine. Turn on `trt_engine_cache_enable`, point `trt_engine_cache_path` at a location you control, and build engines per model and input shape on the exact TensorRT version and GPU type you deploy. Enable `trt_fp16_enable` where your accuracy tests allow it; the documentation notes that not all NVIDIA GPUs support FP16 or INT8. Register `CUDAExecutionProvider` as well, so nodes TensorRT can't run go to CUDA rather than CPU.

## How do you give an AKS container access to the GPU?

The pod must request `nvidia.com/gpu` under `resources.limits`, and the node must run the NVIDIA driver and device plugin. Without both, the container sees no GPU and ONNX Runtime falls back to CPU.

On [Azure Kubernetes Service](https://www.m365.fm/entity/azure-kubernetes-service/), the self-managed GPU setup installs only the NVIDIA driver by default; you add the device plugin or the NVIDIA GPU Operator. Fully managed GPU nodes, created with `--enable-managed-gpu=true`, install and maintain the driver, device plugin and DCGM metrics exporter for you. Confirm with `kubectl describe node`: under *Capacity*, the node should list `nvidia.com/gpu`. The DCGM exporter publishes `DCGM_FI_DEV_GPU_UTIL`, which is the metric to alert on when utilization drops while request latency rises.

## Which ONNX Runtime settings reduce GPU inference latency?

Once the GPU path is live, keep data on the device and memory predictable:

- **I/O binding** places inputs on the GPU and pre-allocates outputs before `Run()`. Without it, ORT copies inputs from the CPU on every call, which can make a model look slow when most of the time goes to copying.
- **`gpu_mem_limit` and `arena_extend_strategy`** cap the CUDA memory arena. The default `kNextPowerOfTwo` grows in powers of two; `kSameAsRequested` grows only by what is needed, which helps when several sessions share one GPU.
- **`cudnn_conv_algo_search`** defaults to `EXHAUSTIVE`; `HEURISTIC` shortens warm-up at some cost to peak speed.

My recommendation: fix provider loading, versions and device access first. Tuning arenas on a session that runs on CPU changes nothing.

## Sources

- https://onnxruntime.ai/docs/execution-providers/
- https://onnxruntime.ai/docs/execution-providers/CUDA-ExecutionProvider.html
- https://onnxruntime.ai/docs/execution-providers/TensorRT-ExecutionProvider.html
- https://onnxruntime.ai/docs/performance/tune-performance/iobinding.html
- https://onnxruntime.ai/docs/api/python/api_summary.html
- https://learn.microsoft.com/azure/aks/use-nvidia-gpu
- https://learn.microsoft.com/azure/aks/aks-managed-gpu-nodes
