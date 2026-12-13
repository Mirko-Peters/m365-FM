---
title: "Azure Update Manager: What It Is and How Patching Works"
summary: "Azure Update Manager is Azure's native service to assess, schedule and install OS updates on Windows and Linux servers in Azure, on-premises and other clouds."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [azure-update-manager, azure-arc, azure-virtual-machines, azure-policy, azure-resource-graph, azure-automation]
video: E-TjAz6lNZ8
video_title: "Azure Update Manager   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Azure Update Manager is a unified Azure service that assesses and installs operating system updates on Windows and Linux servers."
  - "It covers Azure VMs directly and on-premises or multicloud servers once they are connected through Azure Arc."
  - "Periodic assessment checks machines for pending updates every 24 hours and can be enforced at scale with Azure Policy."
  - "Update Manager has no dependency on an Automation account, a Log Analytics workspace or the Azure Monitor Agent. Its data lives in Azure Resource Graph."
  - "Resource Graph keeps pending update data for 7 days and installation results for 30 days, so export anything you need for audits."
  - "Managing Azure VMs is free. Azure Arc-enabled servers are billed per server and month, prorated daily, with documented exemptions."
faq:
  - q: "Does Azure Update Manager download updates from Microsoft itself?"
    a: "No. Microsoft states that Update Manager doesn't publish or provide updates. It honors the update source configured on each machine, such as Windows Update, Microsoft Update or WSUS on Windows, and the configured repositories of the package manager on Linux."
  - q: "Can Azure Update Manager install driver updates?"
    a: "Not today. The support matrix says driver updates are visible during assessment, but installing them isn't supported. Plan driver updates through your existing hardware or OEM process."
  - q: "Why does my scheduled patching fail on Azure VMs even though the schedule ran?"
    a: "A common cause is the patch orchestration setting. Microsoft requires Azure VMs to use Customer Managed Schedules for scheduled patching, and schedules can fail to patch VMs that still use another orchestration mode. Check that setting before you look at the machine itself."
  - q: "Is Azure Update Manager free for servers that used Automation Update Management?"
    a: "Microsoft's FAQ says existing Azure Arc-enabled servers that used Automation Update Management for free as of September 1, 2023 aren't charged. New Arc-enabled machines you onboard in the same subscription are charged, unless another exemption applies, such as Defender for Servers Plan 2 or Extended Security Updates enabled by Azure Arc."
---

Azure Update Manager is Microsoft's native Azure service for managing operating system updates on servers. It checks Windows and Linux machines for missing updates, installs them on demand or in scheduled maintenance windows, and reports compliance in one place. It covers Azure VMs and, through Azure Arc, servers on-premises or in other clouds.

## What does Azure Update Manager do?

Azure Update Manager assesses machines for pending updates, installs them, and records the results. Microsoft describes it as a unified service to manage and govern updates for all machines that run a server operating system.

| Job | What Update Manager does | Where you see it |
|---|---|---|
| Assess | Periodic assessment checks for pending updates every 24 hours, or you trigger it manually | Pending updates per machine |
| Install now | One-time, on-demand installation for urgent fixes | Update history |
| Schedule | Recurring patching in maintenance windows you define | Schedules and maintenance configurations |
| Report | Compliance, pending updates and run history across machines | Reports built on Azure Resource Graph |

Update Manager installs its extensions the first time you run an operation on a machine: one on Azure VMs, two on Azure Arc-enabled machines. It doesn't host or publish updates. A Windows server gets what its Windows Update client finds, from Windows Update, Microsoft Update or WSUS. A Linux server gets what its configured package repositories offer.

## Which machines can Azure Update Manager patch?

Azure Update Manager patches Windows and Linux Azure VMs and any server connected through [Azure Arc](https://www.m365.fm/entity/azure-arc/). Arc connectivity is the prerequisite for every non-Azure machine, so Azure VMs, physical servers in your own server room and VMs in another cloud appear in one view. Microsoft also lists SQL Server on Azure VMs and Arc, VMware and System Center Virtual Machine Manager machines, and Azure Local. The same Arc agent also serves Defender for Cloud. See [how to onboard non-Azure servers to Defender for Cloud with Azure Arc](https://www.m365.fm/community/u/mirko-p/blog/onboard-non-azure-servers-defender-for-cloud-azure-arc-securely/).

Two limits: driver updates show up during assessment but can't be installed, and periodic assessment for Virtual Machine Scale Sets in Uniform orchestration mode is only in public preview (announced October 2026).

## How do assessment and compliance reporting work?

Assessment builds the list of pending updates per machine. With periodic assessment enabled, it runs every 24 hours. Microsoft recommends enforcing it at scale with Azure Policy instead of enabling it machine by machine.

All Update Manager data is stored in Azure Resource Graph, which keeps pending update data for 7 days and installation results for 30 days. You can build custom reports with Azure workbooks, and since August 2025 Update Manager has offered enhanced reports with views for compliance, pending updates, update history, schedules and operation history.

Treat the compliance view as the start of an investigation. If 92 of 100 servers are compliant, the work is the other eight: one can't reach its update source, one waits for a reboot, one runs an app that needs a manual check. If an auditor needs evidence older than 30 days, export it to your own store.

## How do maintenance windows and reboots work?

A maintenance window is the time slot in which Update Manager may install updates and reboot. Scheduled patching uses Azure maintenance configurations with a daily, weekly or monthly cadence (hourly only through the API), a machine scope and the update classifications you allow.

Details that decide patch night:

- **Patch orchestration:** Azure VMs must be set to **Customer Managed Schedules**. Otherwise schedules can fail to patch them.
- **Reserved reboot time:** 10 minutes of the window are reserved for the reboot. If less time is left, the reboot is skipped.
- **Window end:** a running installation isn't stopped, but remaining updates aren't attempted and the run is flagged with "Maintenance window exceeded".
- **Never reboot:** if updates need a reboot, the machine waits for a restart that you plan separately. Microsoft notes that a reboot can still occur if the machine's Windows Update registry keys trigger one.

Azure VMs have two alternatives. Automatic VM guest patching lets Azure install Security and Critical updates, but you don't control timing or classifications, and it doesn't apply to Arc-enabled servers. Hotpatching installs OS security updates without a reboot on supported Windows Server Datacenter: Azure Edition VMs, with reboots typically needed every third month. According to Microsoft's hotpatching pages, Update Manager also installs hotpatches on Arc-enabled machines running Windows Server 2025 Standard or Datacenter with Virtualization-based Security enabled, at no additional cost since May 19, 2026.

Build patch rings: dev and test first, then a small production pilot, then the rest. Give each ring its own maintenance window so a bad update shows up before it reaches every server.

## How is Azure Update Manager different from Automation Update Management?

Azure Update Manager replaced Azure Automation Update Management, whose support ended on August 31, 2024. The old solution needed an Automation account and a Log Analytics workspace. Update Manager has no dependency on Log Analytics, Azure Automation or the Azure Monitor Agent.

| | Automation Update Management (retired) | Azure Update Manager |
|---|---|---|
| Dependencies | Automation account, Log Analytics workspace, agent | Native VM capability with a patch extension |
| Access control | At Automation account and workspace level | Azure RBAC per resource |
| Data store | Log Analytics | Azure Resource Graph |
| Status | Support ended August 31, 2024 | Current service |

Per-resource RBAC is the change teams notice most: one team can run assessments on its resource group without access to a shared Automation account. Log Analytics and Azure Monitor remain optional for alerts and longer retention. Microsoft's retirement notice points to a migration guide for machines and schedules.

## How much does Azure Update Manager cost?

Managing Azure VMs with Update Manager comes at no extra charge, and so do Arc-enabled Azure Local VMs created through Arc resource bridge. Other Azure Arc-enabled servers are charged per server and month, prorated daily, and only for days they're connected and managed. Check the official pricing page for the current rate.

Arc-enabled servers aren't charged when Defender for Servers Plan 2 is enabled on the subscription (not via a security connector), when they receive Extended Security Updates enabled by Azure Arc, or when their Windows Server licenses are covered by active Software Assurance or a Windows Server subscription, or Windows Server pay-as-you-go is enabled through Azure Arc.

## How do you get started with Azure Update Manager?

Start with assessment, not scheduling. Enable periodic assessment through Azure Policy, check which machines miss security updates, and fix reporting gaps first. Then set Customer Managed Schedules on your Azure VMs, build one maintenance configuration for a small test group, and confirm reboots, update sources and reports behave as expected before you add more servers. For related design principles, see [the Azure Well-Architected Framework pillars](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-azure-well-architected-framework-five-pillars/).

## Sources

- https://learn.microsoft.com/en-us/azure/update-manager/overview
- https://learn.microsoft.com/azure/update-manager/workflow-update-manager
- https://learn.microsoft.com/azure/update-manager/update-manager-faq
- https://learn.microsoft.com/en-us/azure/update-manager/support-matrix
- https://learn.microsoft.com/en-us/azure/update-manager/updates-maintenance-schedules
- https://learn.microsoft.com/en-us/azure/update-manager/scheduled-patching
- https://learn.microsoft.com/en-us/azure/update-manager/troubleshoot
- https://learn.microsoft.com/en-us/azure/update-manager/manage-hot-patching-arc-machines
- https://learn.microsoft.com/en-us/windows-server/get-started/enable-hotpatch-azure-arc-enabled-servers
- https://learn.microsoft.com/azure/update-manager/whats-new
- https://learn.microsoft.com/en-us/answers/questions/1459053/retirement-announcement-azure-automation-update-ma
