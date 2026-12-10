---
title: "What Is Docker? Containers, Images and Running Them on Azure"
summary: "What is Docker? An open-source tool that packages an app and its dependencies into a container image, so it runs the same on a laptop, a server or Azure."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [docker, container, container-image, dockerfile, azure-container-registry, azure-container-apps]
video: jp2OcMUXijY
video_title: "Docker Explained: Why It Works on My Machine (and Yours)"
video_date: 2026-11-28
keypoints:
  - "Docker is an open-source project for automating the deployment of applications as portable, self-sufficient containers that run in the cloud or on-premises."
  - "A container image is a read-only package of everything a container needs to start. Once built, an image never changes; you build a new one instead."
  - "Containers share the host's OS kernel, so they use fewer resources than VMs but provide a weaker security boundary."
  - "Data written to a container's writable layer is lost when the container is removed. Volumes keep data beyond the container's lifecycle."
  - "Docker Hub is the default registry. On Azure, Azure Container Registry stores private images close to your deployments."
  - "Microsoft recommends App Service for web apps, Container Apps for managed microservices, Container Instances as a less opinionated building block and AKS when you need the Kubernetes APIs."
faq:
  - q: "Can Linux containers run on a Windows machine?"
    a: "Yes. Microsoft's .NET architecture guide states that Linux images can run on Windows hosts by using a Hyper-V Linux VM, while Windows images run only on Windows hosts. Developers on Linux or macOS use a Linux-based Docker host and can build only Linux container images."
  - q: "Should I use the latest tag in production?"
    a: "No. Docker's documentation notes that image tags are mutable, so a publisher can point a tag to a new image at any time. Pin a specific version tag, or a digest if you need fully repeatable builds, and update it on purpose, for example with Dependabot."
  - q: "Do I need Kubernetes to run Docker containers on Azure?"
    a: "No. Azure Container Instances runs Linux or Windows containers without managing virtual machines or adopting a higher-level service, and Azure Container Apps runs containers without you managing a cluster. You only need AKS when you require access to the Kubernetes APIs and control plane."
  - q: "Where do I keep files a container must not lose?"
    a: "Outside the container. Locally, use a Docker volume, which persists even if the container using it is removed. On Azure, Container Instances can mount Azure Files shares, and Microsoft lists Azure Disks and Azure Files as the persistent storage options for container hosts."
---

Docker is an open-source tool that packages an application together with its libraries, runtime and settings into a container, so it runs the same way on a developer laptop, a test server or Azure. Unlike a virtual machine, a container doesn't carry its own operating system kernel. That is why containers are small, start fast and help end the "works on my machine" problem.

This guide explains the core terms, how containers differ from VMs, the mistakes that cost beginners the most time, and which Azure service runs your container once it leaves your laptop.

## What is Docker, in plain terms?

Docker is both an open-source project and the company behind it. Microsoft's .NET architecture guide defines it as "an open-source project for automating the deployment of applications as portable, self-sufficient containers that can run on the cloud or on-premises."

The problem it solves is old. An app is never just code. It depends on a specific runtime version, a set of libraries and configuration files. When any of these differ on the next machine, the app breaks. Docker removes the difference by shipping the environment with the app.

## What are containers, images and Dockerfiles?

Four terms cover almost everything you'll read about Docker:

| Term | What it is | Analogy |
|---|---|---|
| Dockerfile | A plain-text recipe with build instructions, one per line | The recipe |
| Image | A read-only package with OS files, runtime, app code, dependencies and a default start command | The frozen meal |
| Container | A running instance of an image with a thin writable layer on top | The meal on the plate |
| Registry | A service that stores images so anyone with access can pull them | The freezer aisle |

An **image** never changes once it is built. To change it, you build a new one. Images are made of **layers**, and each layer is a set of file changes, such as installing a package or copying your code. Layers can be shared between images, so a common base image is stored and downloaded only once.

A **container** adds its own writable layer on top of the image. Anything the app writes lands there, not in the image. One image can start as many identical containers as you need.

### Why does the order of lines in a Dockerfile matter?

Each Dockerfile instruction becomes a layer, and Docker reuses cached layers between builds. Docker's documentation states that when a layer changes, every layer after it must be rebuilt, even if nothing in it would change. Put rarely changing steps, such as installing system packages, near the top and copying your source code near the bottom. Then a code change rebuilds only the last few layers.

## How is a container different from a virtual machine?

A virtual machine runs a complete operating system including the kernel. A container runs only the user-mode part of an OS and shares the host's kernel. Microsoft's virtualization documentation compares them like this:

| | Virtual machine | Container |
|---|---|---|
| Operating system | Full OS including kernel, more CPU, memory and storage | User-mode portion only, fewer resources |
| Isolation | Complete isolation from the host OS and other VMs | Lightweight isolation, weaker security boundary |
| Guest OS | Its own complete OS | Same OS version as the host (Hyper-V isolation allows earlier versions) |
| Persistent storage | Virtual hard disk or SMB share | Azure Disks for one node, Azure Files for storage shared across nodes |
| Load balancing | VMs move between cluster nodes | An orchestrator starts and stops containers on nodes |

Microsoft states that a VM is the better choice "when a strong security boundary is critical, such as hosting apps from competing companies on the same server or cluster." On Windows, Hyper-V isolation runs each container in a lightweight VM to close part of that gap.

The two aren't rivals. Many container deployments, especially in the cloud, run on VMs as the host operating system.

## What mistakes do Docker beginners make?

Most early problems come from treating a container like a small server you maintain by hand.

1. **Using `latest`.** Docker's best-practice guide warns that tags are mutable. The same Dockerfile can produce a different image next month. Pin a version, or a digest for fully repeatable builds.
2. **Storing data inside the container.** Docker's storage documentation is explicit: "When a container is destroyed, the writable layer is destroyed with it." Use a volume for anything you need to keep.
3. **Running as root.** If a service can run without privileges, switch to a non-root user with the `USER` instruction.
4. **Shipping everything.** A `.dockerignore` file keeps files the build doesn't need, such as build output, secrets and test data, out of the build context. Multi-stage builds and a small base image keep it lean.
5. **Patching a running container.** Containers should be as ephemeral as possible, so you can stop, destroy and replace them at any time. Fix the Dockerfile and rebuild.

My rule of thumb: if you had to SSH into a container to fix something, the fix belongs in the image.

## How do you run Docker containers on Azure?

Build the image locally or in a pipeline, push it to a registry, and point an Azure service at it. Docker Hub is the default public registry. For private images, Azure Container Registry is Microsoft's managed registry. Microsoft recommends creating it in the same Azure region as your deployments, and its ACR Tasks can rebuild images automatically when a base image is updated or code is committed.

Which service runs the container depends on the job. Microsoft's comparison page gives this guidance:

| Your situation | Azure service |
|---|---|
| A web app or API, managed like any other web app | [Azure App Service](https://www.m365.fm/entity/azure-app-service/) |
| Microservices, APIs and background jobs without cluster management, scale on events | [Azure Container Apps](https://www.m365.fm/entity/azure-container-apps/) |
| A lower-level, less opinionated building block: single containers or container groups without an orchestrator | Azure Container Instances |
| Full access to the Kubernetes APIs and control plane | Azure Kubernetes Service (AKS) |
| Short event-driven functions | Azure Functions |

Container Instances starts containers in seconds without provisioning VMs. It runs both Linux and Windows containers, but only x64 images, and some features such as volume mounting are Linux-only. Container Apps, by contrast, can scale most apps to zero based on KEDA-supported triggers, although apps that scale on CPU or memory load can't.

My recommendation: start with Container Apps for new containerized services, and move to [Azure Kubernetes Service](https://www.m365.fm/entity/azure-kubernetes-service/) only when a team needs Kubernetes itself, not just containers.

## When should you not use Docker?

Containers are the wrong tool when the workload needs a hard security boundary between tenants, a different OS kernel than the host, or a long-lived home for large amounts of state. A one-off script on one machine also rarely justifies a Dockerfile. If you develop on Windows and want Linux tooling without containers, [WSL](https://www.m365.fm/community/u/mirko-p/blog/what-is-wsl-windows-subsystem-for-linux-explained/) may be enough.

## Sources

- https://learn.microsoft.com/en-us/dotnet/architecture/microservices/container-docker-introduction/docker-defined
- https://learn.microsoft.com/en-us/virtualization/windowscontainers/about/containers-vs-vm
- https://learn.microsoft.com/en-us/azure/container-apps/compare-options
- https://learn.microsoft.com/en-us/azure/container-apps/overview
- https://learn.microsoft.com/en-us/azure/container-instances/container-instances-overview
- https://learn.microsoft.com/en-us/azure/container-registry/container-registry-intro
- https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-an-image/
- https://docs.docker.com/build/cache/
- https://docs.docker.com/build/building/best-practices/
- https://docs.docker.com/engine/storage/volumes/
