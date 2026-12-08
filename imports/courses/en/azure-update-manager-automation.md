# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Update Manager and Azure Automation: Admin Guide (54 characters) |
| Meta description | Patch Azure and Arc servers with Azure Update Manager schedules, pre and post events and Policy, and run routine jobs with Azure Automation runbooks. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-update-manager-automation/` |
| Main keyword | Azure Update Manager |
| Search intent | Practical: "How do I patch my Azure VMs and on-premises servers on a schedule with Azure Update Manager, and what is Azure Automation still for now that Update Management is gone?" Audience: Azure administrators who own server patching and routine operations |
| Secondary keywords | Azure Update Manager scheduled patching, maintenance configuration, patch orchestration Customer Managed Schedules, periodic assessment, dynamic scope, pre and post events, Azure Update Manager pricing, Azure Automation runbook, Hybrid Runbook Worker, Automation Update Management retirement |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3,858 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Azure Update Manager vs Azure Automation patching guide". Page one is almost entirely Microsoft Learn: the Update Manager overview, the migration overview from Automation Update Management, the FAQ, the Windows Update agent configuration page and the guide for moving from Configuration Manager. The only non-Microsoft result on page one is an older TechTarget answer about Azure Update Management.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "What is Azure Update Manager?" | complete feature list, benefits | no order of work, no timings, no cost detail |
| Learn migration overview | how to leave Automation Update Management | assumes you know the old tool, no design for a new setup |
| Learn Update Manager FAQ | pricing rules, Arc requirement, WSUS | scattered answers, no worked example |
| TechTarget "How does Azure Update Management handle patching?" | simple explanation | describes the retired Log Analytics based tool |

**Gaps this article fills:** Many guides still describe Azure Automation Update Management, which retired on August 31, 2024. Nobody explains in one place which patch orchestration mode to choose, how a maintenance window really behaves minute by minute, how pre and post events connect to runbooks, and what Azure Automation is still good for. This article does that, with a ring-based patch plan and a small runbook. Image building is unit 9, hybrid onboarding with Azure Arc is unit 11 and monitoring is unit 19; they are linked, not repeated.

---

# Azure Update Manager and Azure Automation: Patch on Schedule, Automate the Routine

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Azure Update Manager is Azure's built-in service for checking and installing Windows and Linux updates on Azure VMs and, through Azure Arc, on servers anywhere [1]. You define recurring maintenance windows as maintenance configurations, target machines with dynamic scopes or Azure Policy, and add pre and post events for tasks like snapshots [3][4]. Azure Automation is the separate service for everything else that repeats: PowerShell and Python runbooks on a schedule, from a webhook or from an alert [6]. Its old Update Management feature retired on August 31, 2024 [7].

> **Key takeaways**
> - Update Manager has no dependency on Log Analytics, the Azure Monitor Agent or Azure Automation. Its data lives in Azure Resource Graph [2].
> - Scheduled patching on Azure VMs needs the patch orchestration mode **Customer Managed Schedules** [3].
> - A maintenance window can be at most 3 hours 55 minutes. On Windows, a reboot only starts if 10 minutes are left [3].
> - Update Manager is free for Azure VMs. Arc-enabled servers are charged per server, prorated daily, unless an exception such as Defender for Servers Plan 2 applies, as of December 2026 [2][11].
> - Azure Automation runbooks should use managed identities. Run As accounts retired in 2023, and PowerShell 7.1 and 7.2 and Python 2.7 and 3.8 lost support on September 30, 2026 [7].
> - Cloud runbook jobs are stopped after three hours by fair share. Long jobs belong on an extension-based Hybrid Runbook Worker [9][10].

> **About this unit:** This is unit 10 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed how to [build golden images with Azure Image Builder and when to use dedicated hosts](https://www.m365.fm/learn/course/azure-administration-professional/azure-image-builder-dedicated-host/). This unit keeps the running machines patched and automates the routine work around them.

## Two services, two jobs

This unit has two videos: "Azure Update Manager Simply Explained" and "Azure Automation Simply Explained". Watch them as two separate tools, because that is how Microsoft built them today:

| Question | Tool |
|---|---|
| Which updates are missing on which server? | Azure Update Manager |
| Install updates now or in a recurring window | Azure Update Manager |
| Stop a service, take a snapshot, send a report around patching | Pre and post events in Update Manager, often calling an Automation runbook |
| Shut down test VMs at night, clean up old disks, rotate a tag | Azure Automation runbook on a schedule |
| React to an alert with a fix | Azure Automation runbook from an action group [6] |
| Keep Windows 10 and 11 clients patched | Neither. Microsoft recommends Intune [2] |

The history explains a lot of confusion. Until 2024, "Update Management" was a feature of Azure Automation that depended on a Log Analytics workspace and the Log Analytics agent. On August 31, 2024, Microsoft retired Automation Update Management and Change Tracking using Log Analytics, and asked customers to move to Azure Update Manager and to Change Tracking and Inventory with the Azure Monitor Agent [7]. If a blog post, a script or an old internal wiki mentions an Automation account, a Log Analytics workspace and "update deployments" together, it describes the retired tool.

## How Azure Update Manager works

Update Manager is "a unified service to help manage and govern updates for all your machines that run a server operating system" [1]. When you trigger any operation, it pushes an extension to the machine, which talks to the Azure VM agent or the Azure Arc agent to fetch and install updates [2]. There is no workspace and no Automation account to set up. "All Update Manager data is stored in Azure Resource Graph," and you build reports with Azure Workbooks [2].

What it can patch, as of December 2026 [1]:

- Windows and Linux VMs in Azure, including SQL Server VMs
- Azure Arc-enabled servers, including SQL Server enabled by Azure Arc and Windows IoT Enterprise
- VMware and System Center Virtual Machine Manager machines through Azure Arc
- Azure Local clusters
- Machines in other subscriptions (cross-subscription patching)

Machines outside Azure must be Arc-enabled. The FAQ answers "Is enabling Azure Arc mandatory for patch management for machines not running on Azure?" with a plain "Yes" [2]. Arc onboarding itself is the topic of [unit 11 on Azure Arc and Azure Local](https://www.m365.fm/learn/course/azure-administration-professional/azure-arc-azure-local/).

Update sources stay what the machine uses. Windows machines can pull from Microsoft Update or from a WSUS server, and Linux machines from public or private repositories. "Update Manager honors machine settings and installs updates accordingly" [2]. That is important if you keep WSUS for approval workflows: Update Manager then controls *when*, WSUS controls *what is offered*.

### Access control

Update Manager uses Azure RBAC at resource level, not at the level of an Automation account and workspace [1]. You can let an app team run assessments and edit schedules for their own resource group only. The [RBAC unit](https://www.m365.fm/learn/course/azure-administration-professional/azure-rbac-explained/) covers how to scope such roles.

## Step 1: turn on periodic assessment

Before you patch, measure. Periodic assessment checks each machine for missing updates every 24 hours and flags non-compliant machines [1][2]. You can enable it per machine in the portal, but at scale use the built-in Azure Policy definitions, which Update Manager supports for both assessment and schedule onboarding [2]. If Azure Policy is new to you, see [unit 3 on Azure Policy vs RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/).

Portal path: **Azure Update Manager** > **Overview** shows compliance across machines. **Machines** lists each machine with its patch orchestration mode, its periodic assessment setting and pending updates. From there you can **Check for updates** on demand or **One-time update** to install right away [1].

As of December 2026, periodic assessment for Uniform virtual machine scale sets is in public preview (announced October 2026) [12].

## Step 2: choose the patch orchestration mode

Every Azure VM has a patch mode. It decides who starts installations. The names differ between the VM properties and the Update Manager portal, which confuses many admins:

| VM property (`patchMode`) | What it does | Use it when |
|---|---|---|
| `AutomaticByPlatform` (Azure-orchestrated) | Automatic VM guest patching: Azure installs Critical and Security updates in off-peak hours, availability-first, within 30 days of the monthly release [5] | Stateless or redundant workloads where "patched this month" is enough |
| `AutomaticByPlatform` plus `BypassPlatformSafetyChecksOnUserSchedule`, shown as **Customer Managed Schedules** | Azure orchestration, but your maintenance configuration decides the timing [3][12] | Anything you want patched in your own window, which is most production servers |
| `AutomaticByOS` (Windows) | Windows Automatic Updates on the machine itself [5] | Rarely in a managed estate |
| `Manual` (Windows) | Automatic Updates off; you start installs yourself [5] | Machines patched only by one-time updates |
| `ImageDefault` (Linux) | Uses the image's default configuration; the default for Linux if nothing is set [5] | Leave it only if you have another patch process |

Three facts matter here:

- Scheduled patching requires **Customer Managed Schedules** on Azure machines [3]. The built-in policy that attaches machines to a schedule also sets this mode for you [3].
- Automatic VM guest patching installs only Critical and Security classifications. Definition updates and other classifications need Update Manager [5].
- Azure recommends enabling assessment mode even when Azure orchestration is not used, so the platform assesses the VM every 24 hours [5].

Hotpatching is a further option. It installs Windows security updates without a restart on supported Windows Server Azure Edition images in Azure [1][15]. Quarterly baseline updates still need a restart [15]. For Arc-connected Windows Server 2025 Standard and Datacenter machines, Hotpatch enabled by Azure Arc is available at no extra cost, as of December 2026 [15]. The Update Manager What's new page still shows the Arc feature as a November 2024 preview [12]; the Windows Server Hotpatch page is the more current source.

## Step 3: build maintenance configurations

A schedule in Update Manager is saved as a **maintenance configuration** [3]. You create one under **Azure Update Manager** > **Machines** > **Schedule updates**, or from **Maintenance Configurations** directly. A configuration contains:

- **Recurrence**: monthly, weekly or daily in the portal. Hourly is only available through the API [3].
- **Maintenance window**: up to 3 hours 55 minutes [3].
- **Update classifications** and include or exclude lists, for example only Critical and Security on database servers.
- **Reboot setting**: whether machines may restart when an update needs it.
- **Machines**: assigned directly or through dynamic scopes.

You can sync schedules with Patch Tuesday, the second Tuesday of each month when Microsoft releases security fixes [1]. A monthly schedule can repeat on the nth weekday of the month with an offset of up to six days in either direction [3]. "Second Tuesday, offset +3" gives you three days to test before production.

### How the window behaves minute by minute

Update Manager does not keep installing until the work is done. It stops starting new work when too little time is left. For a Windows window of 3 hours starting at 3:00 PM, Microsoft gives this timeline [3]:

| Work | Time that must remain | Last start in the example |
|---|---|---|
| Service pack | 20 minutes | 5:40 PM |
| Other updates | 15 minutes | 5:45 PM |
| Reboot | 10 minutes | 5:50 PM |

After a reboot, Update Manager waits at most 15 minutes for Azure VMs and 25 minutes for Arc servers before it marks the reboot as failed [3]. Linux has its own rules; the same page lists them. Practical consequence: a window that is "just long enough" on paper will regularly skip the reboot. Plan buffer time, especially for SQL servers with long restarts.

Registry keys for Automatic Updates and restart policies can still cause reboots outside your window [3]. Check your Group Policy and Intune settings for servers before you blame Update Manager.

### Dynamic scopes and limits

Dynamic scopes attach machines by subscription, resource group, location, OS type and tags instead of by name [3]. A new VM tagged `PatchRing=Ring1` simply joins the right schedule. The service limits, as of December 2026 [3]:

| Component | Limit (public cloud) |
|---|---|
| Schedules per subscription per region | 250 |
| Resource associations per schedule | 3,000 |
| Resource associations per dynamic scope | 1,000 |
| Dynamic scopes per resource group or subscription per region | 250 |
| Dynamic scopes per schedule | 200 |
| Subscriptions across all dynamic scopes of a schedule | 200 |

### Onboarding with Azure Policy

To attach machines at scale without editing schedules, assign the built-in Update Manager policy at a subscription or resource group scope. In **Policy** > **Assignments** > **Assign policy**, choose the definition, set the parameters, and on the **Remediation** tab use a system-assigned managed identity, which gets Contributor as defined in the policy [3]. A remediation task brings existing machines in; new machines are handled when they appear [3].

## Step 4: add pre and post events

Patching is rarely just "install and reboot". Pre and post events let you run tasks before and after a scheduled maintenance configuration [4]. Microsoft's examples:

- **Pre-events:** turn on machines, create disk snapshots, send a notification, stop services such as SQL or gateway services.
- **Post-events:** turn machines off again, send a patch summary, start services, produce a report, change tags.

Update Manager uses Azure Event Grid for these events. As the handler you choose, for example, a webhook or an Azure Function [4]. If you already have runbooks from the old Automation Update Management, Microsoft recommends calling them through Automation webhooks [4].

Mind the timing [4]:

1. The pre-event is triggered at least 30 minutes before the window, and all pre-events must finish within 20 minutes.
2. Cancellation is your job. "Azure Update Manager or maintenance configuration will not automatically cancel the schedule." If a snapshot fails and you want to stop patching, the pre-event must cancel the run.
3. Updates install in the window.
4. The post-event runs right after the installation, inside or after the window.

## Pricing (as of December 2026)

From the FAQ and the pricing page [2][11]:

- **Azure VMs:** no extra charge.
- **Arc-enabled Azure Local VMs** created through an Arc resource bridge, and Azure Local instances managed through Update Manager on Azure Local: no charge.
- **Other Arc-enabled servers:** charged per server per month, prorated daily. A server counts as managed on a day when it is connected and an update operation runs or it is attached to a schedule.
- **No charge for Arc servers** that use Extended Security Updates enabled by Azure Arc, that sit in a subscription with Defender for Servers Plan 2, or that are covered by Software Assurance, Windows Server subscription licenses or Windows Server pay-as-you-go enabled by Azure Arc.

The current price per server was not displayed on the pricing page when we checked it [11]; use the Azure pricing calculator for your region. There is no extra cost for data transfer [2].

## Azure Automation: routine jobs as code

Azure Automation is "a cloud-based automation service that helps you automate processes and supports consistent management across Azure and non-Azure environments" [6]. For an administrator, the core is **process automation**: runbooks, schedules, webhooks and shared resources in an Automation account.

### Runbook types and runtimes

As of December 2026 [8][7]:

| Runbook type | Status |
|---|---|
| PowerShell | Recommended. Supported runtimes: PowerShell 7.6 (generally available since July 2026), 7.4 and 5.1 |
| Python | Recommended. Supported runtime: Python 3.10 |
| PowerShell Workflow | Available, but PowerShell 7.x does not support workflows |
| Graphical and Graphical PowerShell Workflow | Available, built in the portal editor; cannot be converted to text |

Microsoft retired support for PowerShell 7.1 and 7.2 and for Python 2.7 and 3.8 on September 30, 2026. Runbooks on these versions "may continue to run but will not receive security updates, bug fixes, or official support" [7]. Runtime environments, generally available since June 2025, let you move a runbook to a newer language version and pin its modules [7]. PowerShell 7.4 and 7.6 are only available in the runtime environment experience [8].

Two older items you may still find in tenants: runbooks that use the AzureRM modules stopped running on February 1, 2025, and Run As accounts retired on September 30, 2023 and were replaced by managed identities [7].

### Authenticate with a managed identity

Enable the system-assigned identity on the Automation account, grant it an Azure role at the smallest useful scope, and connect in the runbook. A minimal PowerShell runbook that reports unattached managed disks looks like this:

```powershell
Connect-AzAccount -Identity | Out-Null
$disks = Get-AzDisk | Where-Object { $_.DiskState -eq 'Unattached' }
$disks | Select-Object Name, ResourceGroupName, DiskSizeGB, TimeCreated |
  Sort-Object TimeCreated | Format-Table -AutoSize | Out-String | Write-Output
```

Give the identity Reader for a report like this, not Contributor. The [PowerShell unit](https://www.m365.fm/learn/course/azure-administration-professional/azure-powershell-for-admins/) covers the Az module itself.

### Where runbooks run: sandbox or Hybrid Runbook Worker

| Need | Run on | Why [9] |
|---|---|---|
| Manage Azure resources, low cost | Azure sandbox | No VM to run, simpler authentication |
| Job longer than three hours | Hybrid Runbook Worker | Sandboxes are limited by fair share |
| Reach on-premises servers, SQL, Active Directory | Hybrid Runbook Worker | Runs inside your network |
| Elevation, installers, a different .NET version | Hybrid Runbook Worker | Sandboxes support .NET Framework 4.7.2 and no elevation |

Fair share is the limit most people hit: "Azure temporarily unloads or stops any job that has run for more than three hours." PowerShell and Python jobs are stopped and not restarted. Hybrid Runbook Workers are not limited by fair share [9].

Use the **extension-based** Hybrid Runbook Worker, installed as a VM extension on Azure VMs or Arc-enabled servers, with no Log Analytics agent [10]. Jobs on the old agent-based workers stopped on April 1, 2025 [7].

### Triggers, schedules and shared resources

Runbooks start from schedules (hourly, daily, weekly, monthly, with daylight saving handled), webhooks, alert action groups, Logic Apps, Power Automate or Event Grid [6]. Shared resources hold what scripts should not hard-code: credentials, certificates, connections, variables and modules [6]. Source control integration keeps runbooks in a repository [6]; note that PowerShell 7.4 and 7.6 runbooks synced from source control are created as runtime 5.1 [8].

### Pricing and configuration management

Process automation is billed by job run time. As of December 2026 the pricing page lists 500 free minutes per month and 744 free watcher hours; configuration management is free for Azure nodes and has five free non-Azure nodes per month [13]. Azure Automation State Configuration (DSC) is still part of the service [6], but DSC for Linux retired on September 30, 2023 [14]. For new configuration baselines, look at Azure Machine Configuration before building on State Configuration.

## Worked example: patch rings for 190 servers

A company runs 150 Azure VMs and 40 on-premises Windows servers connected through Azure Arc. Patching is done by hand on the weekend after Patch Tuesday.

**Design**

1. Tag every machine with `PatchRing`: `Ring0` (10 test servers), `Ring1` (120 general servers), `Ring2` (60 critical servers, including SQL).
2. Assign the built-in policy for periodic assessment to all subscriptions, and wait one week to get a baseline.
3. Create three maintenance configurations with dynamic scopes on the tag:
   - Ring0: second Tuesday, offset +1 (Wednesday), 8:00 PM, 3 hours.
   - Ring1: second Tuesday, offset +4 (Saturday), 10:00 PM, 3 hours 55 minutes.
   - Ring2: fourth Saturday of the month, 10:00 PM, 3 hours 55 minutes, only Critical and Security. This is always at least a week after Ring1, because the offset cannot exceed six days [3].
4. Assign the scheduled patching policy, which also sets Customer Managed Schedules on the Azure VMs.
5. For Ring2, add a pre-event: an Event Grid webhook calls an Automation runbook that snapshots OS disks of the Azure VMs, stops the app services and cancels the run if any snapshot fails. A post-event runbook starts the services and posts a summary to the operations channel.
6. Build a workbook from Azure Resource Graph data for the monthly report.

**Costs to check:** the 150 Azure VMs are free in Update Manager. The 40 Arc servers are charged unless Defender for Servers Plan 2 covers the subscription or the licenses qualify [2]. The runbooks run a few minutes per month, well within the free minutes [13].

**What changes:** nobody patches by hand on weekends, every machine joins a ring through a tag, and a failed snapshot stops patching instead of being discovered on Monday. This is our recommended design, not a Microsoft blueprint. Alerting on failed runs is covered in [unit 19 on Azure Monitor and Log Analytics](https://www.m365.fm/learn/course/azure-administration-professional/azure-monitor-log-analytics/).

## Common mistakes

| Mistake | Better approach |
|---|---|
| Following a guide for Automation Update Management | Check for Log Analytics and "update deployments": that tool retired in 2024 [7] |
| Schedule created, nothing installs | Set patch orchestration to Customer Managed Schedules [3] |
| Window exactly as long as the expected install | Add buffer; reboots need 10 minutes left on Windows [3] |
| Expecting the service to cancel after a failed pre-event | Cancel inside the pre-event [4] |
| Patching Windows 11 session hosts or laptops with Update Manager | Use Intune for client OS [2] |
| Runbooks still on PowerShell 7.2 or Python 3.8 | Move them to 7.4 or 7.6, or Python 3.10, through runtime environments [7] |
| Contributor on the subscription for the Automation identity | Smallest role at the smallest scope |
| Long jobs in the cloud sandbox | Hybrid Runbook Worker, extension-based [9][10] |

## Limits to know (as of December 2026)

- Update Manager does not currently support Azure Lighthouse integration, according to its FAQ [2]. Service providers who manage customer tenants have to plan patching inside each customer tenant.
- Schedule and dynamic scope limits are in the table under Step 3; the window and reboot limits are in the timeline above.

## FAQ

### What is Azure Update Manager?

A native Azure service that assesses and installs Windows and Linux updates on Azure VMs and Arc-enabled machines from one place, with schedules, Policy support and RBAC. It needs no Log Analytics workspace or Automation account [1][2].

### Is Azure Update Manager free?

For Azure VMs, yes. Arc-enabled servers are charged per server per month, prorated daily, unless an exception applies, such as Defender for Servers Plan 2 or ESUs enabled by Azure Arc, as of December 2026 [2][11].

### What replaced Azure Automation Update Management?

Azure Update Manager. Automation Update Management retired on August 31, 2024. Change Tracking moved to the version based on the Azure Monitor Agent [7].

### Why is my Update Manager schedule not installing updates?

Most often the VM's patch orchestration is not set to Customer Managed Schedules, the machine is not in the dynamic scope, or the window is too short for installs and the reboot [3].

### Can Azure Update Manager patch on-premises servers?

Yes, once they are Azure Arc-enabled. It can also patch VMware and System Center VMM machines through Arc and Azure Local clusters [1][2].

### Does Update Manager work with WSUS?

Yes. It uses the Windows Update client on the machine, which can point to Microsoft Update or WSUS. Update Manager then controls the schedule [2].

### What is Azure Automation used for today?

Runbooks for routine and event-driven tasks: start and stop schedules, cleanup reports, alert remediation and pre or post patch tasks through webhooks. It runs in Azure or on Hybrid Runbook Workers [6][9].

## Conclusion and next steps

Azure Update Manager makes server patching an Azure-native job: assessment every 24 hours, maintenance configurations with dynamic scopes, Policy onboarding and pre and post events. Get the patch orchestration mode right and plan windows with buffer. Azure Automation is no longer the patch tool; it is your place for routine scripts that run with a managed identity on a modern runtime.

Start this week:

1. Assign the periodic assessment policy and look at the compliance baseline.
2. Tag servers into rings and build one maintenance configuration for a test ring.
3. Check every Automation account for runbooks on retired runtimes or AzureRM modules.
4. Replace any credential in a runbook with a managed identity.
5. Move long or on-premises jobs to extension-based Hybrid Runbook Workers.

Next, continue with [unit 11 on Azure Arc and Azure Local](https://www.m365.fm/learn/course/azure-administration-professional/azure-arc-azure-local/), which brings your on-premises servers into the same patch rings. The full course overview is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/). Glossary entries on m365.fm: [Azure Update Manager](https://www.m365.fm/entity/azure-update-manager/), [Azure Automation](https://www.m365.fm/entity/azure-automation/), [Azure Arc](https://www.m365.fm/entity/azure-arc/), [Azure Resource Graph](https://www.m365.fm/entity/azure-resource-graph/), [Windows Server Update Services](https://www.m365.fm/entity/windows-server-update-services/), [Azure Event Grid](https://www.m365.fm/entity/azure-event-grid/), [managed identity](https://www.m365.fm/entity/managed-identity/) and [Azure Automation State Configuration](https://www.m365.fm/entity/azure-automation-state-configuration/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

1. What is Azure Update Manager? (last updated February 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/update-manager/overview (S)
2. Azure Update Manager frequently asked questions (last updated April 16, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/update-manager/update-manager-faq (S)
3. Schedule recurring updates for machines by using the Azure portal and Azure Policy (last updated August 21, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/update-manager/scheduled-patching (S)
4. About pre and post events (last updated August 21, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/update-manager/pre-post-scripts-overview (S)
5. Automatic VM guest patching for Azure VMs and scale sets (last updated July 31, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/automatic-vm-guest-patching (S)
6. What is Azure Automation? (last updated July 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/automation/overview (S)
7. What's new in Azure Automation (last updated July 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/automation/whats-new (S)
8. Azure Automation runbook types (last updated August 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/automation/automation-runbook-types (S)
9. Runbook execution in Azure Automation (last updated April 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/automation/automation-runbook-execution (S)
10. Automation Hybrid Runbook Worker overview (last updated July 8, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/automation/automation-hybrid-runbook-worker (S)
11. Azure Update Manager pricing. microsoft.com. https://azure.microsoft.com/pricing/details/azure-update-management-center/ (S)
12. What's new in Azure Update Manager (last updated August 21, 2025; October 2026 entry; hotpatching on Arc listed as November 2024 preview). Microsoft Learn. https://learn.microsoft.com/en-us/azure/update-manager/whats-new (S)
13. Azure Automation pricing. microsoft.com. https://azure.microsoft.com/pricing/details/automation/ (S)
14. Azure Automation State Configuration overview (last updated May 5, 2026; Linux DSC retirement notice). Microsoft Learn. https://learn.microsoft.com/en-us/azure/automation/automation-dsc-overview (S)
15. Hotpatch for Windows Server (last updated July 14, 2025; note on Hotpatch enabled by Azure Arc at no extra cost). Microsoft Learn. https://learn.microsoft.com/en-us/windows-server/get-started/hotpatch (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn "Overview of migration from Automation Update Management to Azure Update Manager", Microsoft Learn "Guidance on migrating virtual machines from Microsoft Configuration Manager to Azure Update Manager", Microsoft Learn "Configure Windows Update settings", TechTarget "How does Azure Update Management handle patching?".

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 10 "Patching and automation". Videos: E-TjAz6lNZ8 "Azure Update Manager Simply Explained" (16:14) and gArGWTfa0CQ "Azure Automation Simply Explained" (15:48). Neither has an English summary in `data/video_seo/en.json.gz` nor a German transcript, so the videos' statements could not be checked for outdated claims. The article only mentions them by title. Recheck once transcripts exist, especially for Automation Update Management, Run As accounts or PowerShell 7.2.
- Boundaries: image builds in unit 9; Arc onboarding in unit 11; alerting and Log Analytics in unit 19; Policy basics in unit 3; Az PowerShell in unit 4. Only linked.
- Sources [1] to [10], [12] and [14] were read from the MicrosoftDocs GitHub source (`azure-docs`, `azure-compute-docs` for [5]) because direct access to learn.microsoft.com was blocked by the proxy; dates from `ms.date`. [11] and [13] read with WebFetch; the per-server and per-minute prices did not render, so no prices are quoted.
- Possibly outdated in Microsoft's own docs: the FAQ [2] (April 2025) says Lighthouse is not supported; rechecked in Round A, the Lighthouse cross-tenant experiences page (January 2026) also lists no Update Manager scenario, so the statement stays. What's new [12] still lists hotpatching on Arc as preview (November 2024); the Windows Server Hotpatch page [15] says Hotpatch enabled by Azure Arc for Windows Server 2025 is available at no extra cost, so the text now follows [15]. The scheduled patching page [3] treats Customer Managed Schedules as the normal prerequisite.
- Not from a source: the ring design in the worked example, the "two services" table, the disk report runbook, the common mistakes table, the advice to look at Azure Machine Configuration (the Automation overview mentions machine configuration only indirectly).
- Volatile: Arc pricing, runtime versions, preview features, limits. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from 14 sources opened today (12 Microsoft Learn, 2 microsoft.com pricing pages). No pre-written source article existed for this course; no transcripts for the two videos.
- Internal links: course page (3x), unit 9 (previous), unit 11 (next, 2x), units 2, 3, 4 and 19 (slugs from `artikel-slugs.txt`; written in parallel); entities azure-update-manager, azure-automation, azure-arc, azure-resource-graph, windows-server-update-services, azure-event-grid, managed-identity, azure-automation-state-configuration, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 3,818.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked against the MicrosoftDocs GitHub sources of [1] to [4], [6] to [9] and [12] (Update Manager FAQ, What's new, scheduled patching, pre and post events, Automation What's new and runbook types) and WebFetch of the Lighthouse cross-tenant page. Confirmed: pricing exceptions for Arc servers, Azure Local exemptions, window and reboot timings, schedule limits, +6/-6 offset, PowerShell 7.6 GA and the September 30, 2026 runtime retirement, AzureRM, Run As and agent-based worker retirements, Windows 10/11 and Intune, WSUS.
- Lighthouse: still not supported per FAQ [2]; Lighthouse cross-tenant page lists no Update Manager scenario. Kept.
- Corrected: hotpatching on Arc. Not a preview any more: Hotpatch enabled by Azure Arc for Windows Server 2025 is available at no extra cost [15, new]. Added that baselines still need a restart. Source [12] description updated.
- Consistency with units 9, 11 and 12: Arc pricing exceptions and ESU wording match unit 11.
- Word count (`wc -w`, H1 to end of conclusion): 3,855.

### Round B: critic/SEO/expert 2026-12-08

- Search intent: the short answer defines Update Manager, schedules, scopes and pre and post events and says what Azure Automation is still for. OK.
- SEO: meta title 54 characters, description 149, keyword in H1, intro and several H2s; 7 FAQ; course page linked 2x; prev (unit 9) and next (unit 11) links correct; entity links exist.
- Removed repetition: the "Limits to know" list repeated three facts already stated (hourly API only, no Windows 10/11, three-hour runbook limit); now it keeps the Lighthouse limit and points to the tables above.
- Expert: hotpatch at no extra cost via Arc rechecked against the Windows Server docs source (note on simplified access). Ring arithmetic (10 + 120 + 60 = 190) and ring dates checked. Overlap with unit 11 (Arc pricing exceptions vs Windows Server Management) is short and consistent.
- No exam codes, no em dashes, no YouTube links. Word count (`wc -w`, H1 to end of conclusion): 3,858.
