---
title: "What Is Azure Automation? Runbooks, Workers and Limits"
summary: "What is Azure Automation? A cloud service that runs PowerShell and Python runbooks on schedules, webhooks and alerts, in Azure or on your own servers."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [azure-automation, hybrid-runbook-worker, managed-identity, azure-automation-state-configuration, azure-arc]
video: gArGWTfa0CQ
video_title: "Azure Automation   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Azure Automation is a cloud-based service that automates processes and supports consistent management across Azure and non-Azure environments."
  - "A runbook is a PowerShell, PowerShell Workflow, Python or graphical script stored in an Automation account and run as a job."
  - "Supported runtimes are PowerShell 7.6, PowerShell 7.4 and PowerShell 5.1, and Python 3.10."
  - "Cloud jobs run in an Azure sandbox, and fair share stops PowerShell and Python jobs that run longer than three hours."
  - "Hybrid Runbook Workers run runbooks on your own Windows or Linux machines and are not limited by fair share."
  - "Azure Automation State Configuration retires on September 30, 2027. Microsoft points customers to Azure Machine Configuration."
  - "Azure pricing includes 500 free job run time minutes per month, with usage aggregated across all Automation accounts in a subscription."
faq:
  - q: "Is Azure Automation being retired?"
    a: "No. Process automation with runbooks is still a supported service. Individual parts are retired or retiring: Run As accounts retired on September 30, 2023, Update Management, Change Tracking using Log Analytics and the agent-based Hybrid Runbook Worker retired on August 31, 2024, and State Configuration ends on September 30, 2027. Plan the replacements, not a full exit."
  - q: "How often can an Azure Automation schedule run a runbook?"
    a: "The most frequent interval for a schedule is one hour. For shorter intervals, Microsoft suggests calling the runbook through a webhook from Azure Logic Apps, or creating four hourly schedules that start 15 minutes apart."
  - q: "Can a webhook start a Python runbook?"
    a: "No. Microsoft Learn lists starting a Python runbook with a webhook as not supported. Webhook input to PowerShell 7 runbooks is also converted to invalid JSON, so Microsoft recommends using webhooks with PowerShell 5 runbooks."
  - q: "Does a runbook need a stored password to manage Azure resources?"
    a: "No. Managed identities are the recommended and default authentication method for an Automation account. The runbook calls Connect-AzAccount -Identity, and access is controlled by Azure role assignments on the target resources."
  - q: "Do I need an Automation account for Azure Update Manager?"
    a: "No. Microsoft describes Azure Update Manager as native functionality on Azure VMs and Azure Arc-enabled servers with no dependency on Log Analytics or Azure Automation. Patching no longer belongs in an Automation account."
---

Azure Automation is a cloud-based Microsoft service that runs your PowerShell and Python scripts, called runbooks, on a schedule, from a webhook or from an Azure Monitor alert. Runbooks run in an Azure-managed sandbox or on your own Windows and Linux machines through a Hybrid Runbook Worker, so one Automation account can manage both Azure and on-premises resources.

## What is Azure Automation used for?

Azure Automation is used for repetitive, error-prone management tasks. Microsoft groups its use cases into three areas: deploy and manage, respond, and orchestrate. Typical jobs are starting and stopping VMs on a timetable, cleaning up storage, reacting to alerts and calling APIs.

Everything lives in an **Automation account**, which holds runbooks, schedules, modules, credentials, connections, certificates and variables in one place instead of scheduled tasks scattered across servers.

## What are the building blocks of Azure Automation?

An Automation account combines these parts:

| Building block | What it is | Practical note |
|---|---|---|
| Runbook | Script or workflow that Azure Automation runs as a job | PowerShell 7.6, 7.4, 5.1 or Python 3.10 |
| Schedule | Time-based trigger, once or recurring | Shortest interval is one hour |
| Webhook | URL that starts a runbook with one HTTP request | URL is shown only once; treat it like a password |
| Alert action | Azure Monitor action group with the Automation Runbook action | Runbook fires on every alert state change |
| Shared resources | Variables, credentials, certificates, connections, modules | Keep values and secrets out of the script |
| Managed identity | Identity of the Automation account in Microsoft Entra ID | Recommended and default authentication method |
| Hybrid Runbook Worker | Your own Windows or Linux machine that runs jobs | No fair share time limit |

### What runbook types does Azure Automation support?

Azure Automation supports PowerShell, PowerShell Workflow, Python, graphical and graphical PowerShell Workflow runbooks. Microsoft marks PowerShell and Python as recommended. The current runtimes are PowerShell 7.6 (generally available since July 2026), 7.4 and 5.1, and Python 3.10. PowerShell Workflow isn't supported in PowerShell 7, and graphical runbooks can only be edited in the Azure portal and can't be digitally signed.

My recommendation: write new runbooks in PowerShell 7.4 or later and keep them in source control. Source control integration doesn't support PowerShell 7.6 yet and creates such runbooks as runtime 5.1, so use 7.4 for synced runbooks. Avoid graphical runbooks: they are hard to review and can't be converted to text later.

### How do you trigger a runbook?

You trigger a runbook manually, on a schedule, through a webhook or from an alert. A runbook can be linked to multiple schedules, and one schedule can start multiple runbooks.

Webhooks let Azure DevOps, GitHub or your own application start a runbook. Azure Automation doesn't authenticate the request beyond the token in the URL, so check the webhook name, headers or body inside the runbook. For alerts, you create an action group with the action type **Automation Runbook**, and the runbook should check that the alert state is Activated so it doesn't run twice.

## Where do Azure Automation runbooks run?

Runbooks run either in an Azure sandbox (a cloud job) or on a Hybrid Runbook Worker, depending on what the runbook touches and how long it runs.

The **Azure sandbox** is the default for runbooks that work against Azure resources. It has firm limits: at most 10 jobs per sandbox, 1 GB of temporary disk, no interactive operations, no elevation, no calling executables, and only .NET Framework 4.7.2. Under fair share, Azure stops any PowerShell or Python job that runs longer than three hours.

A **Hybrid Runbook Worker** runs the runbook on a machine you manage, in Azure, on-premises or in another cloud. It has no fair share limit and fewer limits on disk, memory and network sockets.

| Requirement | Azure sandbox | Hybrid Runbook Worker |
|---|---|---|
| Jobs longer than three hours | No | Yes |
| On-premises servers, file shares, Active Directory | No | Yes |
| Elevated scripts, .exe files, extra software | No | Yes |
| Machine maintenance | Microsoft | You |

Only the extension-based worker is supported. Non-Azure machines use the Azure Connected Machine agent, so you onboard them to Azure Arc first. The [hybrid runbook worker entity page](https://www.m365.fm/entity/hybrid-runbook-worker/) collects related material.

My rule of thumb: start in the sandbox and move to a hybrid worker only when a runbook hits one of these limits, because a worker is a server you patch and secure.

## How do runbooks authenticate without passwords?

Runbooks authenticate with a managed identity, which Microsoft calls the recommended and default authentication method for an Automation account.

A **system-assigned** identity belongs to the Automation account and is deleted with it. A **user-assigned** identity is a standalone Azure resource with its own lifecycle, but in Azure Automation it is supported for cloud jobs only. In the runbook, `Connect-AzAccount -Identity` signs in, and Azure role assignments on the target resources decide what the runbook may change. Grant the smallest role that works. If the runbook calls Microsoft Graph, it also needs Graph app roles. See [fixing Insufficient privileges from Graph in a runbook](https://www.m365.fm/community/u/mirko-p/blog/automation-managed-identity-graph-insufficient-privileges/).

## Is Azure Automation being retired?

No. Process automation with runbooks is not retiring, but several surrounding features are.

- **State Configuration** (PowerShell DSC in Azure Automation) retires on September 30, 2027. Microsoft points to Azure Machine Configuration, which also covers Azure Arc-enabled servers.
- **Agent-based Hybrid Runbook Worker** retired on August 31, 2024, and jobs on it have been stopped since April 1, 2025. Use the extension-based worker.
- **Update Management** retired on August 31, 2024. Its replacement is Azure Update Manager, which has no dependency on Azure Automation or Log Analytics.
- **Change Tracking and Inventory using Log Analytics** retired on August 31, 2024. Microsoft points to Change Tracking and Inventory using the Azure Monitor Agent.
- **Run As accounts** retired on September 30, 2023, and were replaced by managed identities.
- **AzureRM modules**: since February 1, 2025, Azure Automation no longer runs runbooks that use AzureRM. Use the Az modules.
- **Old runtimes**: support for PowerShell 7.1 and 7.2 and Python 2.7 and 3.8 ended on September 30, 2026.

My recommendation: build new configuration baselines on Azure Machine Configuration, not State Configuration, and keep Azure Automation for process automation.

## Is Azure Automation the right tool for your scheduled scripts?

Azure Automation fits admin scripts that manage Azure resources or servers and need central logs, identities and schedules. The Azure pricing page lists 500 free job run time minutes per month, aggregated across all Automation accounts in a subscription; minutes above that are billed. For Microsoft 365 admin jobs, compare it with Task Scheduler and Power Automate in [Task Scheduler, Azure Automation or Power Automate for admin jobs](https://www.m365.fm/community/u/mirko-p/blog/schedule-powershell-scripts-microsoft-365/). More background is on the [Azure Automation entity page](https://www.m365.fm/entity/azure-automation/).

## Sources

- https://learn.microsoft.com/en-us/azure/automation/overview
- https://learn.microsoft.com/en-us/azure/automation/automation-runbook-types
- https://learn.microsoft.com/en-us/azure/automation/automation-runbook-execution
- https://learn.microsoft.com/en-us/azure/automation/shared-resources/schedules
- https://learn.microsoft.com/en-us/azure/automation/automation-webhooks
- https://learn.microsoft.com/en-us/azure/automation/automation-create-alert-triggered-runbook
- https://learn.microsoft.com/en-us/azure/automation/automation-hybrid-runbook-worker
- https://learn.microsoft.com/en-us/azure/automation/automation-security-overview
- https://learn.microsoft.com/en-us/azure/automation/enable-managed-identity-for-automation
- https://learn.microsoft.com/en-us/azure/automation/automation-dsc-overview
- https://learn.microsoft.com/en-us/azure/update-manager/overview
- https://learn.microsoft.com/en-us/azure/automation/whats-new
- https://learn.microsoft.com/en-us/azure/automation/delete-run-as-account
- https://azure.microsoft.com/pricing/details/automation/
