---
title: "What Is Azure Local? How It Differs From Azure Arc"
summary: "What is Azure Local? Microsoft's software platform for VMs and containers on your own validated hardware, managed from Azure through Azure Arc."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [azure-local, azure-arc, edge-computing, hyperconverged-infrastructure, data-sovereignty]
video: RVIbo9S9u9o
video_title: "Azure Local Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Azure Local is Microsoft's distributed infrastructure solution that extends Azure capabilities to customer-owned environments, per Microsoft Learn."
  - "Azure Stack HCI is now part of Azure Local; the earlier features continue under the new name."
  - "Azure Arc is the management layer for many kinds of non-Azure resources. Azure Local is the platform where local VMs and containers actually run."
  - "Connected Azure Local must sync with Azure at least once per 30 consecutive days, or new VMs can't be created until it syncs again."
  - "Azure Local is priced per physical core, plus consumption charges for other Azure services, all billed to your Azure subscription."
  - "Microsoft Support may only be provided for Azure Local on hardware listed in the Azure Local catalog."
faq:
  - q: "Does Azure Local store my data in the Azure cloud?"
    a: "No. Microsoft's FAQ states that Azure Local itself doesn't store customer data in the cloud. Only management data such as resource names, billing and usage goes to Azure. Optional services you add, such as Azure Backup, can store data in the cloud."
  - q: "What happens to running VMs if the internet connection drops?"
    a: "Host infrastructure and VMs keep running normally, but features that rely directly on cloud services stop working and the portal view can go stale. If the system doesn't sync for 30 consecutive days, it shows Out of policy and enters reduced functionality mode, where existing VMs run but new VMs can't be created."
  - q: "Can I install Azure Local on servers I already own?"
    a: "Only in select cases. A Microsoft Learn training module lists validated nodes, integrated systems and existing hardware that requires OEM validation. Support may only be provided for hardware listed in the Azure Local catalog, so check the catalog before you plan a reuse."
  - q: "Is Azure Arc free if I only want to manage existing servers?"
    a: "Part of it. Microsoft lists resource organization with management groups and tags, Azure Resource Graph, Azure RBAC and templates and extensions as Arc control plane features at no extra cost. Services you add on top, such as Microsoft Defender for Cloud or Azure Monitor, are charged at their own rates."
---

Azure Local is Microsoft's infrastructure software that runs virtual machines, containers and selected Azure services on validated hardware in your own building, while you manage it from the Azure portal. It is for workloads that must stay on site because of latency, data rules or unreliable connectivity. Azure Arc provides the connection to Azure, and Azure Local provides the platform.

Both products bring on-premises systems into the Azure portal, which is why people confuse them. They solve different problems, and picking the wrong one either leaves you without a platform or buys you hardware you don't need.

## What is Azure Local, in plain terms?

Microsoft Learn defines Azure Local as "Microsoft's distributed infrastructure solution that extends Azure capabilities to customer-owned environments." You own the physical servers. Compute, storage and networking stay at your site, and Azure supplies the management experience around them.

According to Microsoft's product page and Microsoft Learn, you can run:

- Windows and Linux virtual machines (Azure Local VMs)
- Containers through an integrated [Azure Kubernetes Service](https://www.m365.fm/entity/azure-kubernetes-service/) experience
- Azure Virtual Desktop session hosts
- Selected services such as Azure IoT Operations

Azure Local is not "Azure in a box". You don't get every public Azure service in your rack. Public Azure stays the place for the full catalog and elastic capacity.

### Is Azure Local the same as Azure Stack HCI?

Yes, under a new name. Microsoft's product FAQ says "Azure Stack HCI is now part of Azure Local." Older training, diagrams and role names such as Azure Stack HCI VM Contributor still use the old name, so expect to see both.

## What is the difference between Azure Local and Azure Arc?

Azure Arc is a management layer. Azure Local is an infrastructure platform. Arc projects non-Azure resources into Azure Resource Manager. Azure Local is the hardware-plus-software stack your workloads run on, and it uses Arc as its control plane.

| | Azure Arc | Azure Local |
|---|---|---|
| What it is | Management layer that projects existing resources into Azure | Infrastructure platform on validated hardware at your site |
| What it covers | Servers, VMs, Kubernetes clusters, SQL Server, VMware vCenter and SCVMM environments, in any location or cloud | Its own clustered compute, storage and networking |
| Runs workloads itself? | No, it manages what already runs elsewhere | Yes, VMs, AKS and selected Azure services |
| Hardware | Whatever you already have | Validated nodes or integrated systems from the Azure Local catalog |
| Cost model | Core control plane features at no extra cost, added services billed separately | Per physical core, billed to your Azure subscription |

My rule of thumb: if your first need is to govern servers you already run, start with [Azure Arc](https://www.m365.fm/entity/azure-arc/). If you also need a new local platform for workloads that cannot leave the site, Azure Local is the next step.

## How does Azure Local work?

In a hyperconverged deployment, [the most common type per Microsoft](https://learn.microsoft.com/en-us/azure/azure-local/scalability-deployments), the same servers provide compute and storage. Each machine contributes processors, memory and local disks, and the cluster pools the disks into shared storage (Storage Spaces Direct, per Microsoft's Well-Architected guide). Workloads can then run from storage spread across machines instead of being tied to one box.

Three building blocks matter:

1. **Validated hardware.** A [Microsoft Learn training module](https://learn.microsoft.com/en-us/training/modules/operate-hybrid-infrastructure-with-azure-local/2-what-is-azure-local) lists validated nodes (based on a reference architecture), integrated systems (software and firmware pre-installed) and existing hardware in select cases with OEM validation. Microsoft Support may only be provided for hardware listed in the Azure Local catalog.
2. **The cluster.** The current system requirements page states that 1 to 64 machines are supported. Deployment sizes range from a single node for isolated sites to multi-rack clusters.
3. **Azure Arc.** Arc connects the instance to the Azure control plane. Microsoft's Well-Architected guide tells you to treat the Azure Arc resource bridge as a critical management dependency and not to delete its appliance VM or Azure resource manually.

Through Azure you can then use Azure Policy, Microsoft Defender for Cloud, [Azure Monitor](https://www.m365.fm/entity/azure-monitor/) and Azure RBAC with Microsoft Entra ID against the local instance, alongside the Azure portal, Azure CLI and ARM templates.

## Does Azure Local need a permanent internet connection?

No, but connected deployments must sync with Azure at least once per 30 consecutive days. During an outage, host infrastructure and VMs keep running, but features that rely on cloud services don't work.

After 30 days without a sync, the portal shows the cluster as **Out of policy** and it enters reduced functionality mode: current VMs keep running, but new VMs can't be created until it syncs again.

For sites that must never connect, Microsoft offers **disconnected operations**, which bring the control plane on-premises. You then build and manage VMs and containers with select Azure Arc-enabled services from a local control plane, so you don't get the full Azure service set. Microsoft Learn says the feature requires Azure Local 2602 or later, and a Microsoft training module still labels it as preview, so confirm the status for your scenario.

## When should you use Azure Local?

Use Azure Local when a workload has a reason to stay on site. Microsoft names four business needs: compute that must remain on-premises, resiliency of mission-critical applications, low-latency decisions, and specific compliance requirements.

| Signal | Example | Azure Local fit? |
|---|---|---|
| Decision needed in milliseconds | Camera-based quality inspection on a production line | Strong |
| Site must run through network outages | Retail checkout, stadium access control | Strong |
| Data must stay in a building or country | Medical imaging, defense, energy | Strong ([data sovereignty](https://www.m365.fm/entity/data-sovereignty/)) |
| Users need desktops close to local data | VDI next to large research files | Good, see [Azure Virtual Desktop for Azure Local](https://www.m365.fm/community/u/mirko-p/blog/azure-virtual-desktop-for-azure-local-when-to-keep-session-hosts-close-to-the-data/) |
| Web app that already runs well in Azure | Public website, SaaS backend | Weak, stay in Azure |
| Team doesn't want to own hardware, power and cooling | Small office with one app | Weak |

My recommendation: start with the workload, not the server model. For each workload ask where the data begins, how fast the decision must happen and whether the site can count on a connection at that moment. Write the reason next to each workload that can't leave. If no reason survives, public Azure is simpler.

## How much does Azure Local cost?

[Microsoft prices Azure Local](https://learn.microsoft.com/en-us/azure/azure-local/overview) per physical core on your machines, plus consumption-based charges for other Azure services you use, and all charges roll up to your Azure subscription. You also buy and maintain the hardware. Workloads add their own fees. Azure Virtual Desktop for Azure Local, for example, has its own service fee per virtual core per hour. I leave out amounts here because they vary by region and agreement, so use the official pricing page for your offer.

Azure Local also doesn't remove the work of owning equipment. Someone still plans capacity, designs the network, arranges backup and recovery, replaces failed parts and runs a maintenance plan. For the Azure Virtual Desktop side of that work, see [setting up Azure Virtual Desktop on Azure Local](https://www.m365.fm/community/u/mirko-p/blog/setting-up-azure-virtual-desktop-on-azure-local-prerequisites-and-pitfalls/).

## Sources

- https://learn.microsoft.com/en-us/azure/azure-local/overview
- https://learn.microsoft.com/en-us/azure/azure-sovereign-clouds/private/azure-local/azure-local-overview
- https://learn.microsoft.com/en-us/training/modules/operate-hybrid-infrastructure-with-azure-local/2-what-is-azure-local
- https://learn.microsoft.com/en-us/azure/azure-local/concepts/system-requirements-23h2
- https://learn.microsoft.com/en-us/azure/azure-local/scalability-deployments
- https://learn.microsoft.com/en-us/azure/azure-local/faq
- https://learn.microsoft.com/en-us/azure/well-architected/service-guides/azure-local
- https://learn.microsoft.com/en-us/azure/azure-local/manage/disconnected-operations-overview
- https://learn.microsoft.com/en-us/azure/azure-local/manage/assign-vm-rbac-roles
- https://learn.microsoft.com/en-us/azure/azure-arc/overview
- https://azure.microsoft.com/en-ca/products/local/
- https://azure.microsoft.com/en-us/pricing/details/virtual-desktop/
