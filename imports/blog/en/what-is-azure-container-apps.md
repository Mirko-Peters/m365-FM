---
title: "What Is Azure Container Apps? How It Works and When to Use It"
summary: "Azure Container Apps is a serverless platform for Linux containers: Azure runs the Kubernetes layer, you get scaling, ingress and revisions without a cluster."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [azure-container-apps, azure-kubernetes-service, azure-container-instances, dapr, kubernetes, container]
video: LthHLCMUEy0
video_title: "Azure Container Apps   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Azure Container Apps is a serverless platform for running containerized applications without managing the underlying infrastructure."
  - "Container Apps is powered by Kubernetes, Dapr, KEDA and Envoy, but it doesn't give direct access to the Kubernetes APIs or control plane."
  - "An environment is the secure boundary around container apps and jobs: they share a virtual network and a Log Analytics workspace."
  - "A revision is an immutable snapshot of a container app. In multiple revision mode, you can split traffic between revisions for blue-green tests."
  - "The Consumption plan bills per second and includes 180,000 vCPU-seconds, 360,000 GiB-seconds and 2 million HTTP requests free per subscription each month."
  - "Container Apps requires Linux-based linux/amd64 images and doesn't allow privileged containers."
faq:
  - q: "Is Azure Container Apps the same as AKS?"
    a: "No. Both run on Kubernetes, but AKS gives you direct access to the Kubernetes API and can run any Kubernetes workload. Container Apps hides the cluster and the Kubernetes APIs and gives you app-level settings for scaling, ingress and revisions instead."
  - q: "Can Azure Container Apps run Windows containers?"
    a: "No. Microsoft Learn lists Linux-based x86-64 (linux/amd64) images as a requirement. Windows container workloads need another service, such as AKS with Windows node pools or App Service."
  - q: "Does Azure Container Apps really cost nothing when it scales to zero?"
    a: "No resource consumption charges apply while a revision is scaled to zero replicas. Optional features can still cost money: private endpoints and planned maintenance add a Dedicated Plan Management charge even in the Consumption plan."
  - q: "Can I run scheduled or batch work in Azure Container Apps?"
    a: "Yes. Container Apps jobs run on demand, on a schedule or based on events, and they stop when the work is done. Jobs don't pay HTTP request charges, but Dapr isn't supported for jobs."
  - q: "What happens if my container app has no ingress and min replicas is 0?"
    a: "It can scale to zero and never start again. Microsoft Learn warns that without ingress, a custom scale rule or minReplicas of 1 or more, the app has no way of starting back up."
---

Azure Container Apps is a serverless platform for running containerized applications without managing the underlying infrastructure. Microsoft runs a Kubernetes-based platform underneath, and you only configure the app: image, scaling rules, ingress and revisions. It fits APIs, microservices, background jobs and event-driven processing that don't need direct access to Kubernetes.

Container Apps sits between Azure Container Instances, a lower-level building block without built-in scaling or load balancing, and Azure Kubernetes Service with the full Kubernetes API.

## What is Azure Container Apps used for?

Microsoft Learn names four common uses: API endpoints, background processing jobs, event-driven processing and microservices.

On top of the container, it adds:

- **Autoscaling** on HTTP traffic, TCP connections, CPU, memory or any KEDA-supported scaler, often down to zero replicas.
- **Ingress** for HTTP or TCP with TLS termination. HTTP requests on port 80 are redirected to HTTPS on 443 by default.
- **Revisions** with traffic splitting for blue-green and A/B tests.
- **Dapr APIs** for service invocation, state, pub/sub, bindings and secrets.
- **Jobs** that run on demand, on a schedule or based on events.

## How does Azure Container Apps work?

Container Apps runs on Kubernetes and the open-source projects [Dapr](https://www.m365.fm/entity/dapr/), KEDA and Envoy, but you never see the cluster. Microsoft Learn states that Container Apps "doesn't provide direct access to the underlying Kubernetes APIs."

You work with three main concepts:

**Environment.** A Container Apps environment is a secure boundary around one or more container apps and jobs. All apps in one environment share the same virtual network and send logs to the same Log Analytics workspace. The runtime handles OS upgrades, scaling and failover. You can bring your own virtual network.

**Revision.** A revision is an immutable snapshot of a version of your container app. Changes to the container image, configuration or scale rules create a new revision. Changes to secrets, ingress or Dapr settings apply to all revisions and don't create one. In the default single revision mode, traffic moves to the new revision only once its replicas are running. If the update fails, traffic stays on the old one. In multiple revision mode, you decide how much traffic each revision gets, for example 80% and 20%.

**Workload profile.** Every environment comes with a Consumption profile, which scales per replica with 0.25 to 4 vCPU and 0.5 to 8 GiB of memory. You can add Dedicated profiles (general purpose D-series, memory-optimized E-series, confidential compute and GPU sizes) for steady or larger workloads. A Flexible profile is in preview.

## How does scaling work in Azure Container Apps?

Scaling is rule-based and runs per revision. If you define no rule, Container Apps uses an HTTP rule with 0 minimum and 10 maximum replicas. You can configure up to 1,000 replicas.

There are three rule types:

| Rule type | Scales on | Typical use |
|---|---|---|
| HTTP | Concurrent HTTP requests (default 10 per replica) | Public APIs and web front ends |
| TCP | Concurrent TCP connections | Non-HTTP services such as a Redis-protocol endpoint |
| Custom (KEDA) | CPU, memory or event sources like Service Bus, Event Hubs, Kafka, Redis | Queue workers and background processing |

KEDA polls event sources every 30 seconds by default. The cooldown of 300 seconds only applies to the last step from one replica to zero.

My rule of thumb: for queue workers, scale on queue length, not on CPU. Replicas then start because work arrives, not because existing replicas are already struggling.

One pitfall: if you disable ingress and leave minReplicas at 0 without a custom scale rule, the app scales to zero and has no way to start again. Set minReplicas to 1 or add an event rule. Apps that use Dapr actors can't scale to zero either.

## Azure Container Apps vs AKS vs Container Instances: which one fits?

Pick by how much of the platform you want to control. Container Instances is the low-level building block, Container Apps is the managed app platform, and AKS is the full Kubernetes service.

| Question | Container Instances | Container Apps | AKS |
|---|---|---|---|
| Kubernetes API access | No | No | Yes |
| Scale, load balancing, certificates built in | No | Yes | Not as app settings: you set them up in the cluster |
| Revisions and traffic splitting | No | Built in | Through your own deployment tooling |
| Scale to zero on idle | Not applicable | Yes, on the Consumption profile | Depends on your cluster setup |
| Who runs the cluster | No cluster | Microsoft | You (AKS Standard) or mostly Azure (AKS Automatic) |

Microsoft's comparison page covers the AKS rows for Kubernetes API access and cluster management. The other AKS cells are my own assessment.

Microsoft's own guidance is direct: if you need the Kubernetes APIs and control plane, use [Azure Kubernetes Service](https://www.m365.fm/entity/azure-kubernetes-service/). In practice that means tools that talk to the cluster API, such as custom operators or GitOps controllers like Flux, need AKS. For an example of that pattern, see [GitOps on AKS with Flux v2](https://www.m365.fm/community/u/mirko-p/blog/gitops-on-aks-flux-v2-explained/).

For a plain web app, App Service is often simpler. See [Azure App Service pricing tiers](https://www.m365.fm/community/u/mirko-p/blog/azure-app-service-pricing-tiers-explained/).

My recommendation: start new container workloads on Container Apps and move to AKS only when you can name the Kubernetes feature you are missing.

## What are the limits of Azure Container Apps?

Container Apps is Linux-only and locked down:

- **Linux images only.** Microsoft Learn requires Linux-based x86-64 (`linux/amd64`) images, so Windows containers are not an option.
- **No privileged containers.** Host-level access isn't allowed.
- **Image size.** The Consumption profile supports images totaling up to 8 GB per replica.
- **No Kubernetes API.** You can't apply your own Kubernetes resources or reach the control plane.
- **Docker Hub rate limits** can stop containers from starting. Microsoft recommends Azure Container Registry.

For registry access and app secrets, use a managed identity instead of stored passwords. The setup is covered in [Azure managed identities replace hard-coded secrets](https://www.m365.fm/community/u/mirko-p/blog/azure-managed-identities-replace-hard-coded-secrets/).

## How is Azure Container Apps billed?

The Consumption plan bills per second for vCPU and memory plus HTTP requests. The Dedicated plan bills per workload profile instance.

Each subscription gets a monthly free grant on the Consumption plan: 180,000 vCPU-seconds, 360,000 GiB-seconds and 2 million HTTP requests. Only requests from outside the environment count, and health probes are free. Idle replicas are billed at a reduced rate if minReplicas is above zero and the revision runs at that minimum. At zero replicas, no resource charges apply.

On the Dedicated plan you pay for running profile instances, no matter how many apps share them, plus a plan management fee once a Dedicated profile exists in the environment. Private endpoints and planned maintenance trigger that management charge even if you only use the Consumption plan. Check current rates on the official Azure pricing page for your region.

## Sources

- https://learn.microsoft.com/azure/container-apps/overview
- https://learn.microsoft.com/en-us/azure/container-apps/compare-options
- https://learn.microsoft.com/en-us/azure/container-apps/environment
- https://learn.microsoft.com/en-us/azure/container-apps/structure
- https://learn.microsoft.com/en-us/azure/container-apps/revisions
- https://learn.microsoft.com/en-us/azure/container-apps/workload-profiles-overview
- https://learn.microsoft.com/en-us/azure/container-apps/scale-app
- https://learn.microsoft.com/en-us/azure/container-apps/ingress-overview
- https://learn.microsoft.com/en-us/azure/container-apps/containers
- https://learn.microsoft.com/en-us/azure/container-apps/dapr-overview
- https://learn.microsoft.com/en-us/azure/container-apps/billing
