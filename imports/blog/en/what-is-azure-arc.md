---
title: "What Is Azure Arc? What It Does, What It Costs, What It Isn't"
summary: "Azure Arc projects servers, Kubernetes and SQL Server outside Azure into Azure Resource Manager so you manage them with Azure tools. Costs and limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [azure-arc, azure-connected-machine-agent, azure-policy, azure-update-manager, extended-security-updates, hybrid-cloud]
video: f3TTbgQoNcc
video_title: "Azure Arc   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Azure Arc projects servers, Kubernetes clusters and SQL Server instances hosted outside Azure into Azure Resource Manager, so each one gets an Azure resource ID."
  - "Arc doesn't move workloads. The machine keeps running where it is; Azure only holds a representation of it for management."
  - "The Connected Machine agent communicates with Azure outbound over TCP port 443, and Microsoft lists all of its connections as outbound."
  - "Core Arc control plane features such as tags, Azure Resource Graph and Azure RBAC cost nothing extra; services like Defender for Cloud or Azure Monitor are billed at their own rates."
  - "Microsoft doesn't support Azure Arc-enabled servers on virtual machines that already run in Azure."
  - "Windows Server licenses with active Software Assurance unlock Azure Update Manager, machine configuration and Windows Admin Center for Arc servers at no extra cost after attestation."
faq:
  - q: "Does Azure Arc store my data in Azure?"
    a: "Arc stores metadata about the machine, such as the operating system name and version, computer name, FQDN and agent version, in the Azure region you pick. Your application data stays on the server. Services you enable later, such as Azure Monitor, send their own data to a Log Analytics workspace."
  - q: "What happens if an Arc-enabled server loses its internet connection?"
    a: "The agent sends a heartbeat every five minutes. Without it, the server shows Disconnected within 15 to 30 minutes. After 45 days disconnected it can change to Expired, and an administrator must disconnect and reconnect it before Arc can manage it again."
  - q: "Which permissions do I need to onboard a server to Azure Arc?"
    a: "In Azure you need the Azure Connected Machine Onboarding or Contributor role on the target resource group. On the machine you need local administrator rights on Windows or root on Linux. The resource providers Microsoft.HybridCompute, Microsoft.GuestConfiguration and Microsoft.HybridConnectivity must be registered in the subscription."
  - q: "Can Azure Arc still deliver security updates for Windows Server 2012?"
    a: "No longer. Microsoft states that the Windows Server 2012 and 2012 R2 ESU period ended on October 13, 2026, and Arc ESU licenses deactivated at midnight UTC on October 14, 2026. The same Microsoft Learn page also covers ESUs enabled by Azure Arc for Windows Server 2016."
  - q: "Can I use Azure Arc on Windows 10 or Windows 11 PCs?"
    a: "Only in a server-like environment that stays powered on and connected to the internet. Microsoft also doesn't recommend Arc for short-lived servers or VDI virtual machines."
---

Azure Arc is a Microsoft service that projects servers, Kubernetes clusters and SQL Server instances running outside Azure into Azure Resource Manager. Each connected resource gets an Azure resource ID, so you can govern, secure, monitor and patch it with the same Azure tools you use for native Azure resources. Connecting a server is free. Arc is not a cloud and doesn't migrate anything: the workload stays where it runs.

The problem Arc solves: you run servers in your own data center, some VMs in Azure and workloads in AWS, each with its own console, policy engine and patching tool. Arc puts them all in one Azure inventory with one set of policies and permissions. This article covers what Arc manages, how it connects, what it costs and where it doesn't fit.

## What resources can Azure Arc manage?

Azure Arc is a management layer that extends Azure's governance, security and operations tools to resources hosted outside Azure. Microsoft describes it as "a consistent multicloud and on-premises management platform" that works by "projecting your existing non-Azure and/or on-premises resources into Azure Resource Manager."

Today, Arc manages four resource types:

| Resource type | What Arc does with it | Typical use |
|---|---|---|
| Servers and VMs (Windows, Linux) | Connected Machine agent, Azure resource per machine | Policy, Defender, patching for on-premises and other clouds |
| VMware vCenter, SCVMM, Azure Local VMs | VM lifecycle from Azure (create, resize, delete, power) | Self-service VM operations with Azure RBAC |
| Kubernetes clusters | Attach any supported distribution, GitOps, Azure Policy | One inventory and config standard for every cluster |
| SQL Server and Arc data services | Inventory, assessments, ESUs, pay-as-you-go licensing, SQL Managed Instance on Kubernetes | Govern SQL estates you can't move yet |

## How does Azure Arc work?

For servers, you install the Azure Connected Machine agent. The agent connects outbound to Azure over TCP port 443, and the machine appears in the portal as a hybrid machine with a resource ID, a region and a resource group. From then on, you can tag it, assign policies and add VM extensions, the same way you manage a native Azure VM.

The agent also sends a heartbeat every five minutes. If the heartbeats stop, the server shows **Disconnected** within 15 to 30 minutes, and after 45 days it can move to **Expired**.

Getting a first server connected takes three steps:

1. Register the resource providers **Microsoft.HybridCompute**, **Microsoft.GuestConfiguration** and **Microsoft.HybridConnectivity** (plus **Microsoft.AzureArcData** for SQL Server and **Microsoft.Compute** for Azure Update Manager).
2. In the portal, open **Machines - Azure Arc**, select **Onboard/Create**, then **Onboard existing machines**, and fill in subscription, resource group, region, OS and connectivity method.
3. Download the script and run it as local administrator (Windows) or root (Linux).

For more than a handful of servers, use a service principal and a deployment tool instead of interactive sign-in. My walkthrough on [onboarding non-Azure servers to Defender for Cloud with Azure Arc](https://www.m365.fm/community/u/mirko-p/blog/onboard-non-azure-servers-defender-for-cloud-azure-arc-securely/) covers the least-privilege setup.

## What can you do with Azure Arc-enabled servers?

Once a server is connected, Microsoft documents four groups of operations:

- **Govern:** assign [Azure Policy](https://www.m365.fm/entity/azure-policy/) and machine configuration to audit settings inside the operating system across every location.
- **Protect:** use Microsoft Defender for Cloud (including Defender for Endpoint) for threat detection and vulnerability management, and send security events to Microsoft Sentinel.
- **Configure:** patch Windows and Linux with Azure Update Manager, run Azure Automation runbooks, track changes and inventory, and deploy VM extensions.
- **Monitor:** collect logs and performance data with the Azure Monitor Agent and see processes and dependencies in VM insights.

For multicloud estates, the multicloud connector enabled by Azure Arc adds an inventory of AWS resources and can auto-discover EC2 instances and install the agent on them. Google Cloud support is still in preview.

## How much does Azure Arc cost?

Connecting a server to Arc is free. Microsoft lists management groups and tags, Azure Resource Graph search, Azure RBAC, and templates and extensions as Arc-enabled server features at no extra cost. Every service you add on top, such as Microsoft Defender for Cloud or Azure Monitor, is billed at that service's own rate. The multicloud connector is also free, though the services it feeds are not.

Two pricing rules matter most:

- **Windows Server Management enabled by Azure Arc:** Windows Server licenses with active Software Assurance or subscription licenses, and servers enrolled in Windows Server pay-as-you-go, get services such as Azure Update Manager, Change Tracking and Inventory, machine configuration, Windows Admin Center in Azure, Remote Support and Best Practices Assessment at no extra cost beyond networking, storage and log ingestion. You must explicitly attest for your Arc-enabled servers (pay-as-you-go servers are activated automatically), and the agent must be version 1.47 or later.
- **Azure Update Manager:** for Arc servers it's billed per server per month, prorated per day, but it's free when the subscription has [Defender for Servers](https://www.m365.fm/community/u/mirko-p/blog/defender-for-servers-plans-setup-and-licensing/) Plan 2, when the machine receives ESUs through Arc, or when the Windows Server Management benefit above applies.

My recommendation: check your Software Assurance status before you price Arc. Many teams budget for Update Manager and machine configuration that they already own.

## What is Azure Arc not?

Four common misconceptions. The first three come from Microsoft's documentation; the last one is my own view:

- **Not a cloud and not a migration tool.** Arc provides no compute, storage or networking. The server stays where it is; Azure holds a representation, not a copy.
- **Not for Azure VMs.** Microsoft states you shouldn't install Arc on VMs hosted in Azure, Azure Stack Hub or Azure Stack Edge, because they already have similar capabilities. An Azure VM is supported only to simulate on-premises for testing.
- **Not for every machine.** The agent doesn't run on 32-bit systems, Microsoft doesn't recommend it for short-lived servers or VDI VMs, and Windows client OS is supported only in a server-like environment.
- **Not a replacement for your existing tools, in my experience.** Arc adds an Azure management layer; it doesn't uninstall or take over the tools you already run.

## Do Azure Arc ESUs still cover old Windows Server and SQL Server?

Partly. The Windows Server 2012 and 2012 R2 ESU period ended on October 13, 2026, and Arc ESU licenses deactivated at midnight UTC on October 14, 2026, so that use case is over. Microsoft's ESU page for Arc now also describes enabling ESUs for Windows Server 2016. SQL Server enabled by Azure Arc supports 64-bit SQL Server 2014 and later. An ESU subscription requires Software Assurance, a SQL Server subscription or pay-as-you-go licensing; a license without Software Assurance doesn't qualify.

## When is Azure Arc worth it?

My rule of thumb: Arc is worth it as soon as you run servers in more than one place and want one policy and patch standard. Start with one test server, add Azure Policy and Update Manager, and expand only once compliance reports look clean.

## Sources

- https://learn.microsoft.com/azure/azure-arc/overview
- https://learn.microsoft.com/azure/azure-arc/servers/overview
- https://learn.microsoft.com/azure/azure-arc/servers/prerequisites
- https://learn.microsoft.com/en-us/azure/azure-arc/servers/network-requirements
- https://learn.microsoft.com/en-us/azure/azure-arc/servers/learn/quick-enable-hybrid-vm
- https://learn.microsoft.com/en-us/azure/azure-arc/servers/windows-server-management-overview
- https://learn.microsoft.com/azure/update-manager/update-manager-faq
- https://learn.microsoft.com/azure/azure-arc/servers/deliver-extended-security-updates
- https://learn.microsoft.com/en-us/azure/azure-arc/multicloud-connector/overview
- https://learn.microsoft.com/en-us/sql/sql-server/azure-arc/overview
