---
title: "What Is Azure Kubernetes Service (AKS)? A Beginner's Guide"
summary: "Azure Kubernetes Service (AKS) is Microsoft's managed Kubernetes: Azure runs the control plane, you pick and pay for the node VMs that run your containers."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-kubernetes-service, kubernetes, microsoft-entra, azure-policy, azure-key-vault, microsoft-defender-for-containers]
video: 39nAEQ52ct0
video_title: "What is Azure Kubernetes Service? AKS Explained for Beginners"
video_date: 2026-10-21
keypoints:
  - "Azure Kubernetes Service (AKS) is a managed Kubernetes service: Azure creates and operates the control plane, and you deploy containerized apps to worker nodes."
  - "AKS nodes are Azure VMs billed as standard VMs, and VM discounts such as Azure reservations apply to them automatically."
  - "The Free tier has no financially backed SLA. Standard adds an API server SLA of 99.95% with availability zones and 99.9% without."
  - "Premium adds 24-month Long Term Support for Kubernetes versions, aimed at production workloads that need longer maintenance windows."
  - "Microsoft recommends AKS Automatic for most new workloads and AKS Standard when you need full control over node pools and networking."
  - "Azure CNI Overlay is the recommended networking option for most scenarios. Kubenet retires on March 31, 2028."
faq:
  - q: "Do I need to know Kubernetes to use AKS?"
    a: "Yes. AKS removes the work of running the control plane, but you still describe your apps with Kubernetes objects such as pods, deployments and services. AKS Automatic hides more of the node and networking setup, which makes the start easier, but it is still Kubernetes underneath."
  - q: "Can I move an AKS cluster from the Free tier to Standard later?"
    a: "Yes. Microsoft documents changing the tier of an existing cluster with az aks update and the --tier parameter. Moving to or from Premium also requires changing the Kubernetes support plan, because Premium requires the AKSLongTermSupport plan."
  - q: "Is AKS the same as Azure Container Apps?"
    a: "No. AKS gives you direct access to the Kubernetes API and lets you run any Kubernetes workload. Azure Container Apps is a fully managed, serverless container platform that doesn't expose the Kubernetes APIs. If you don't need cluster-level control, Container Apps is usually less work."
  - q: "Can Spot VMs be used for all nodes in an AKS cluster?"
    a: "No. A Spot node pool can't be the default node pool and can only be added as a secondary pool. Spot nodes have no SLA and are evicted when Azure needs the capacity back, so Microsoft positions them for batch jobs, dev and test, and other workloads that tolerate interruptions."
  - q: "How do I keep secrets out of my container images in AKS?"
    a: "Store them in Azure Key Vault and enable the Azure Key Vault provider for Secrets Store CSI Driver (the azure-keyvault-secrets-provider add-on). It mounts secrets, keys and certificates into the pod as a CSI volume at runtime and can sync them to Kubernetes secrets."
---

Azure Kubernetes Service (AKS) is Microsoft's managed Kubernetes service for deploying and running containerized applications. Azure creates and operates the Kubernetes control plane for you, and you choose, scale and pay for the worker nodes, which are ordinary Azure virtual machines. You still work with standard Kubernetes objects, but you no longer install, patch or monitor the control plane yourself.

## What is Azure Kubernetes Service in plain terms?

AKS is Kubernetes where Microsoft runs the control plane. Microsoft Learn describes it as a service that "offloads the complexity and operational overhead of managing Kubernetes to Azure."

Kubernetes is the open-source standard for container orchestration: it places, restarts, scales and connects containers. Running it yourself means operating the control plane too: the API server, etcd (the cluster's configuration store), the scheduler and the controller manager. In AKS, Azure operates all of these components in both cluster modes. You only talk to the API server endpoint.

AKS also connects Kubernetes to the rest of Azure. [Microsoft Entra ID](https://www.m365.fm/entity/microsoft-entra/) handles sign-in and group-based access, Container insights in Azure Monitor watches cluster health, and Azure Policy enforces guardrails across clusters.

## What does Microsoft manage and what do you manage in AKS?

Microsoft manages the control plane, including health monitoring and maintenance. You manage your workloads, node pool design, networking choices and security settings.

| Area | Azure manages | You manage |
|---|---|---|
| Control plane (API server, etcd, scheduler) | Runs, patches and monitors it | Choosing the pricing tier |
| Worker nodes | Provides VM images and upgrade tooling | VM size, node count, node pools, upgrade timing (AKS Standard) |
| Networking | CNI plugin and load balancer integration | Networking model, subnet and IP planning, ingress |
| Security | Entra ID, Azure Policy and Key Vault integrations | RBAC roles, policies, secrets, image hygiene |
| Applications | Nothing | Pods, deployments, services, CI/CD |

Nodes with the same configuration are grouped into node pools, which are backed by Virtual Machine Scale Sets by default. System node pools host critical system pods such as CoreDNS; user node pools host your applications. A cluster can run several pools, for example general-purpose VMs for a web front end and GPU VMs for model training.

The cluster autoscaler adds nodes to a pool when pods can't be scheduled for lack of capacity and removes underused nodes when their pods can run elsewhere.

## AKS Automatic or AKS Standard: which cluster mode fits?

Microsoft recommends **AKS Automatic** for most new workloads. In Automatic, Azure provisions, scales and upgrades nodes for you, and the Standard pricing tier with uptime SLA is included at no extra charge. **AKS Standard** is for platform teams that need full infrastructure control: custom networking, Windows node pools, specific VM SKUs not yet available in Automatic, or existing automation built around manual cluster management.

My recommendation: if you are new to Kubernetes and have none of those requirements, start with Automatic.

## How much does Azure Kubernetes Service cost?

In the Free tier you pay nothing for cluster management. Your main bill comes from the nodes, which are billed as standard VMs, plus storage and networking. Any VM discounts, including Azure reservations, apply automatically to node VMs.

AKS Standard clusters use one of three cluster management tiers:

| Tier | Uptime SLA for the API server | Node limit | Use it for |
|---|---|---|---|
| Free | None, best effort | Up to 1,000 (recommended under 10) | Learning, dev, test |
| Standard | 99.95% with availability zones, 99.9% without | Up to 5,000 | Production workloads |
| Premium | Same as Standard | Up to 5,000 | Production that needs 24-month Long Term Support |

Microsoft Learn doesn't list tier prices on its documentation pages, so check the Azure pricing calculator for your region. You can change the tier of an existing cluster later with `az aks update --tier`.

Spot node pools add capacity at a significant discount, but they have no SLA and Azure evicts the nodes when it needs capacity back. A Spot pool can only be a secondary pool, never the default one. My rule of thumb: reserve the nodes you always need, put batch jobs and test runners on Spot, and let the autoscaler handle the rest.

## How does networking work in AKS?

Every pod needs an IP address, and the Azure Container Networking Interface (CNI) hands them out. You pick between two models:

- **Overlay (Azure CNI Overlay):** pods get IPs from a separate CIDR range, not from your virtual network. It saves VNet address space and supports the cluster's maximum node count with up to 250 pods per node. Pods aren't directly reachable from outside; outbound pod traffic is translated to the node's IP. Microsoft recommends it for most scenarios.
- **Flat (Azure CNI Pod Subnet):** pods get IPs from a subnet in your VNet and are reachable directly from connected networks. It needs a large, non-fragmented address space, so subnet planning matters.

If you still run kubenet, plan the move: kubenet retires on March 31, 2028, and Microsoft's migration path is Azure CNI Overlay.

Apps with many outbound connections can exhaust SNAT ports on the Standard Load Balancer. Microsoft's guidance is to reuse connections, use connection pools, and add outbound IPs or ports when needed.

## How do you secure an AKS cluster?

Security in AKS works in layers: identity, network, workload and secrets.

1. **Identity:** connect the cluster to Entra ID and map Entra groups to Kubernetes RBAC roles, so access follows group membership. For apps that call Azure services, see [Microsoft Entra workload identities](https://www.m365.fm/community/u/mirko-p/blog/what-are-microsoft-entra-workload-identities/).
2. **Network:** a private cluster gives the API server internal IP addresses and connects it through Azure Private Link. Admins then reach it over VPN, ExpressRoute, VNet peering or from a VM in the network, for example through Azure Bastion.
3. **Workloads:** the Azure Policy add-on applies built-in initiatives such as the pod security baseline for Linux workloads. With the effect set to deny, it rejects privileged pods before they run.
4. **Secrets:** the Azure Key Vault provider for Secrets Store CSI Driver mounts secrets, keys and certificates into pods at runtime, so they never land in an image.
5. **Threat detection:** Microsoft Defender for Containers adds posture management, agentless vulnerability assessment of images and nodes, and runtime threat protection.

## When should you use AKS, and when not?

AKS fits microservices that scale independently, applications that need high availability across nodes and zones, and teams that deploy through CI/CD pipelines with rolling updates. Microsoft also lists lift-and-shift to containers, machine learning training, data streaming and Windows containers as common use cases.

AKS is overkill for a single web app or a few functions. If you don't need direct access to the Kubernetes API, Azure App Service, Azure Functions or Azure Container Apps usually take less effort to run.

My recommendation: create a Free-tier or Automatic test cluster, deploy a sample container, break it on purpose and fix it. For logs and metrics while you experiment, the basics of [Log Analytics in Azure Monitor](https://www.m365.fm/community/u/mirko-p/blog/what-is-log-analytics-azure-monitor-beginners-guide/) carry over directly.

## Sources

- https://learn.microsoft.com/en-us/azure/aks/what-is-aks
- https://learn.microsoft.com/azure/aks/core-aks-concepts
- https://learn.microsoft.com/en-us/azure/aks/free-standard-pricing-tiers
- https://learn.microsoft.com/azure/aks/concepts-scale
- https://learn.microsoft.com/en-us/azure/aks/concepts-network-cni-overview
- https://learn.microsoft.com/en-us/azure/aks/troubleshoot-source-network-address-translation
- https://learn.microsoft.com/en-us/azure/aks/spot-node-pool
- https://learn.microsoft.com/azure/aks/private-clusters
- https://learn.microsoft.com/en-us/azure/aks/use-azure-policy
- https://learn.microsoft.com/azure/aks/csi-secrets-store-driver
- https://learn.microsoft.com/en-us/azure/defender-for-cloud/defender-for-containers-introduction
