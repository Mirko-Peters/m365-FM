---
title: "NVIDIA Blackwell on Azure: Which GPU VM Should You Choose?"
summary: "NVIDIA Blackwell on Azure comes in three VM series: ND GB200 v6, ND GB300 v6 and NCv6. Compare specs, workloads and limits, and see when to skip the GPU VM."
status: approved
publish: true
author: mirko-p
date: 2026-12-31
render: v2
topics: [nvidia-blackwell, nvidia, gpu, azure-virtual-machines, microsoft-foundry]
video: hY1v_XsY3nw
video_title: "NVIDIA Blackwell on Azure: Fixing the AI Data Bottleneck"
video_date: 2026-12-30
keypoints:
  - "Azure offers NVIDIA Blackwell GPUs in three VM series: ND GB200 v6, ND GB300 v6 and NC RTX PRO 6000 Blackwell Server Edition v6 (NCv6)."
  - "ND GB200 v6 and ND GB300 v6 are rack-scale systems: 18 VMs with 72 GPUs share one NVLink domain with 130 TB/s of bandwidth."
  - "ND GB300 v6 has 288 GB of memory per GPU and 800 Gb/s of InfiniBand per GPU. ND GB200 v6 has 192 GB and 400 Gb/s."
  - "NCv6 starts at a quarter of a GPU and targets inference for models under 70 billion parameters, graphics and virtual desktops. It has 96 GB of memory per GPU."
  - "GPU quota isn't a capacity guarantee, and the ND series is excluded from on-demand capacity reservations."
faq:
  - q: "What is the NVIDIA Grace Blackwell superchip?"
    a: "The GB200 superchip combines one NVIDIA Grace CPU with two Blackwell GPUs, linked by NVLink-C2C. The link gives the GPUs fast access to CPU memory, which helps with offloading and checkpointing. An ND GB200 v6 VM contains two of these superchips, so it has two CPUs and four GPUs."
  - q: "Do x86 container images run on ND GB200 v6 VMs?"
    a: "Not natively. The Grace CPU uses Arm Neoverse V2 cores, so you need Arm64 builds of your containers, drivers and Python packages. NCv6 uses Intel Xeon processors and runs x86-64 images."
  - q: "Can Microsoft Fabric run directly on Blackwell VMs?"
    a: "I found no Microsoft documentation for a setting that moves Fabric workloads to ND GB200 v6 or ND GB300 v6. You can prepare data in Fabric and train on GPU VMs, but you connect the two yourself, for example through files in OneLake or Blob Storage."
  - q: "Can you live migrate a Blackwell VM on Azure?"
    a: "No. Live migration and memory preserving updates aren't supported on any of the three series. Save checkpoints regularly, and treat the local NVMe disks as temporary storage."
---

NVIDIA Blackwell on Azure is available in three VM series. Choose ND GB300 v6 or ND GB200 v6 for training and serving very large models across many GPUs. Choose NCv6 for smaller models, graphics and virtual desktops. If you only call a model through an API, you don't need a GPU VM at all.

## Which Azure VMs have NVIDIA Blackwell GPUs?

Three series have them. Two are rack-scale systems for AI supercomputing, and one is a general GPU VM that you can rent in fractions.

| | ND GB200 v6 | ND GB300 v6 | NCv6 (RTX PRO 6000) |
|---|---|---|---|
| GPUs per VM | 4 Blackwell | 4 Blackwell Ultra | 1/4 to 2 |
| Memory per GPU | 192 GB | 288 GB | 96 GB |
| CPU | 128 vCPUs, NVIDIA Grace (Arm) | 128 vCPUs, NVIDIA Grace (Arm) | 24 or more vCPUs, Intel Xeon (x86-64) |
| VM memory | 900 GiB | 864 GiB | From 72 GiB |
| InfiniBand per GPU | 400 Gb/s | 800 Gb/s | None listed |
| GPUs in one NVLink domain | 72 | 72 | None listed |
| Local NVMe | 16 TiB | 16 TiB | From 256 GiB |
| General availability | March 2025 | November 2025 | June 2026 |

NCv6 launched in West US 2 and Southeast Asia. Before you design anything, check [product availability by region](https://azure.microsoft.com/en-us/global-infrastructure/services/?products=virtual-machines) for the series you want.

Watch the units: the size page for ND GB200 v6 says 400 GB/s for InfiniBand. The launch announcement says 400 Gb/s per GPU, and the rack total of 28.8 Tb/s for 72 GPUs only works with gigabits.

## Which Blackwell VM fits your workload?

Start with the model size and the number of GPUs you need at the same time. This is how I would decide:

| Your workload | My recommendation |
|---|---|
| Call GPT or another hosted model | Microsoft Foundry, no GPU VM |
| Serve an open model under 70B parameters | NCv6, starting with the smallest size that fits |
| Fine-tune a mid-sized model | NCv6 with one or two GPUs, or ND H200 v5 (previous generation) if you need eight GPUs in an x86 VM with InfiniBand |
| Train or serve a model that spans dozens of GPUs | ND GB300 v6, or ND GB200 v6 if that is what you can get |
| 3D rendering, digital twins, virtual desktops | NCv6 with a quarter or half GPU |

In my view, most companies that ask about Blackwell need the first or second row. NCv6 also avoids a porting step: it runs x86-64 images, while the ND series needs Arm64 builds. For hosted models, see [what Microsoft Foundry is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-foundry-azure-ai-foundry/) and [PTU versus pay-as-you-go](https://www.m365.fm/community/u/mirko-p/blog/foundry-ptu-vs-pay-as-you-go-choose-size-tune/). For desktops, read [when GPU session hosts pay off](https://www.m365.fm/community/u/mirko-p/blog/gpu-session-hosts-on-azure-virtual-desktop-when-they-pay-off/).

## ND GB200 v6 vs ND GB300 v6: what is the difference?

ND GB300 v6 is the newer generation, with more memory per GPU and twice the network speed between racks.

- **Memory:** 288 GB instead of 192 GB per GPU. Longer contexts and larger models fit on fewer GPUs.
- **Compute:** about 1.5 times the FP4 performance per rack, according to Microsoft.
- **Network:** 800 Gb/s instead of 400 Gb/s per GPU over InfiniBand. This matters once a job spans several racks.
- **Inference:** Microsoft reports over 1.1 million tokens per second per rack with Llama 2 70B, 27% more than ND GB200 v6.

The video says that ND GB200 v6 uses Quantum-X800 with 800 Gb/s. That is the network of ND GB300 v6. ND GB200 v6 uses Quantum-2 with 400 Gb/s per GPU.

## How does NVLink connect 72 GPUs in one rack?

NVLink connects the GPUs directly, without the detour through the CPU or the data center network. In an NVL72 rack, 18 VMs with four GPUs each form one NVLink domain. Each GPU gets 1.8 TB/s, which adds up to about 130 TB/s for the rack.

The domain ends at the rack. Beyond it, traffic uses InfiniBand, which is fast but many times slower than NVLink. The video describes a cluster as one memory space across data centers. Don't plan for that: place parts of a model that communicate constantly inside one rack, and use InfiniBand for the rest.

## Do Blackwell GPUs fix a slow AI data pipeline?

No. If GPUs wait for data today, Blackwell GPUs will wait at a higher price. Measure first: if GPU utilization drops between batches while storage or CPU is busy, the input pipeline is the bottleneck.

Clean and tokenize the data before the job starts, keep active training data on fast storage such as Azure Managed Lustre, and cache on local NVMe. That disk is temporary, so write checkpoints to Lustre or Blob Storage. Scale out only when a single VM is busy the whole time.

## How do you get Blackwell GPU quota on Azure, and what do you pay for?

You need quota for the VM family in your region, and for the ND series you should talk to your Microsoft account team early. Quota is permission to deploy, not a promise that hardware is free. On-demand capacity reservations exclude the ND series, and NCv6 isn't on the supported list either.

You pay for the VM while it is allocated, whether or not the GPUs are working. The video mentions pay-per-token pricing. That applies to hosted models in Microsoft Foundry, not to virtual machines. An idle GPU VM costs the same as a busy one, so deallocate it automatically after each job. Shutting down inside the operating system isn't enough. Disks are billed even after deallocation.

For operating a cluster, Microsoft names Azure CycleCloud with Slurm, Azure Batch and Azure Kubernetes Service. Vendor performance claims are measured with specific models and compared with specific older GPUs. Run your own model for an hour and compare the cost per result.

## Sources

- [ND GB200 v6 size series](https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/gpu-accelerated/nd-gb200-v6-series)
- [ND GB300 v6 size series](https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/gpu-accelerated/nd-gb300-v6-series)
- [NC RTX PRO 6000 BSE v6 size series](https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/gpu-accelerated/nc-rtxpro6000-bse-v6-series)
- [ND H200 v5 size series](https://learn.microsoft.com/en-us/azure/virtual-machines/sizes/gpu-accelerated/nd-h200-v5-series)
- [General availability of ND GB200 v6](https://techcommunity.microsoft.com/blog/azurehighperformancecomputingblog/-/4394575)
- [General availability of ND GB300 v6](https://techcommunity.microsoft.com/blog/azurehighperformancecomputingblog/-/4469475)
- [AI on Azure: when you own the infrastructure](https://techcommunity.microsoft.com/blog/startupsatmicrosoftblog/ai-on-azure-when-you-own-the-infrastructure/4569089)
- [General availability of NCv6 (Azure update AZ565271)](https://mc.merill.net/message/AZ565271)
- [States and billing of Azure Virtual Machines](https://learn.microsoft.com/en-us/azure/virtual-machines/states-billing)
- [On-demand capacity reservation](https://learn.microsoft.com/en-us/azure/virtual-machines/capacity-reservation-overview)
- [Storage recommendations for AI on Azure infrastructure](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/infrastructure/storage)
