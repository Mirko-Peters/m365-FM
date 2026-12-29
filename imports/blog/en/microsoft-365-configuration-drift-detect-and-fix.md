---
title: "Microsoft 365 Configuration Drift: How to Detect and Fix It"
summary: "Detect Microsoft 365 configuration drift with a baseline and a monitor that checks your tenant every six hours, then fix it by risk. Steps, tools and limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [configuration-drift, unified-tenant-configuration-management, microsoft365dsc, microsoft-entra-tenant-governance, graph]
video: dUVn8VTj5pY
video_title: "Beyond Governance   How To Build A Self Healing Microsoft 365 Architecture For Scale"
video_date: 2026-12-05
keypoints:
  - "Microsoft 365 configuration drift is the difference between the tenant settings you approved and the settings that are live now."
  - "Tenant Configuration Management (TCM) monitors run at a fixed six-hour interval that you can't change."
  - "A tenant can monitor up to 800 configuration resources per day by default, which equals 200 resources in each of the four daily runs."
  - "SharePoint is not on Microsoft's list of supported TCM workloads as of December 2026."
  - "The TCM remediate action is in beta and works only with delegated permissions, so an app-only job can't call it."
  - "Microsoft365DSC can re-apply settings automatically, but it is a community-driven open-source project."
  - "TCM snapshots are deleted after seven days, so download the baseline JSON and store it yourself."
faq:
  - q: "Do I need an extra license to monitor drift in Microsoft 365?"
    a: "You need at least Microsoft Entra ID P1, which is included in Microsoft 365 E3 and Business Premium. P1 and P2 cover up to 30 monitors and 800 monitored resources per tenant per day. Each Microsoft Entra ID Governance license adds 10 monitored resources per day."
  - q: "Can I get an alert as soon as a setting changes?"
    a: "Not from a TCM monitor. Monitors run at 6 AM, 12 PM, 6 PM and 12 AM GMT, so a change can go unnoticed for up to six hours. For settings where that is too long, build a separate alert on audit log events."
  - q: "Does a drift record show who changed the setting?"
    a: "No. The documented properties of a drift record cover the resource, the drifted properties, the first reported time and the status, but not the person who made the change. Look that up in the audit log of the affected workload."
  - q: "What happens to old drift records when I update a baseline?"
    a: "Updating a monitor's baseline deletes all monitoring results and drifts that this monitor has generated. Export them first if you need them as audit evidence. Otherwise, active drifts stay available, and fixed drifts are deleted 30 days after they are resolved."
  - q: "Can I reuse my Microsoft365DSC configuration in TCM?"
    a: "Partly. The Microsoft365DSC team offers a conversion utility for simple, fully declarative configurations. Composite configurations and those with embedded PowerShell logic aren't supported. The team provides the utility on a best-effort basis, not as an official Microsoft solution."
---

Microsoft 365 configuration drift is the gap between the tenant settings you approved and the settings that are live now. To detect it, save an approved baseline and let a Tenant Configuration Management (TCM) monitor compare it with your tenant every six hours. To fix it, restore the approved value, or update the baseline if the change was intended.

## What causes configuration drift in Microsoft 365?

Drift comes from changes that bypass your approved baseline: an admin tests a Conditional Access exclusion, a support case loosens an anti-phishing policy, or a second team edits the same setting in another portal.

Configuration drift concerns tenant settings and policies. [Permission drift](https://www.m365.fm/community/u/mirko-p/blog/permission-drift-how-access-grows-over-time/) is different: people and groups collect access over time.

## Which tool detects Microsoft 365 configuration drift?

Two tools detect it: the TCM APIs in Microsoft Graph and Microsoft365DSC, which also covers SharePoint and automatic correction. TCM, also called UTCM, is generally available for snapshots and monitoring.

| Criterion | TCM in Microsoft Graph | Microsoft365DSC |
|---|---|---|
| Support | Official Microsoft solution | Community-driven open source |
| Where it runs | In the Microsoft service | On a machine you operate |
| Check interval | Every six hours, fixed | Every 15 minutes by default, configurable |
| Entra, Exchange, Intune, Teams, Purview, Defender | Yes | Yes |
| SharePoint | Not on the supported list | Yes |
| Correction | Preview: per drift, with a signed-in admin | Yes, with `ApplyAndAutoCorrect` |
| Main limit | 800 monitored resources per tenant per day by default | You maintain the host, credentials and module |

TCM also lists Microsoft Copilot and agent settings as preview workloads.

My recommendation: start with TCM. Add [Microsoft365DSC](https://www.m365.fm/entity/microsoft365dsc/) only for a specific gap, because each extra engine needs its own identity, patching and owner. The Microsoft365DSC project itself publishes a guide for moving to TCM.

## How do you set up drift detection in Microsoft 365?

Grant a Microsoft service principal read access, take a snapshot, approve it as the baseline and create a monitor. You can do most of this in the Microsoft Entra admin center, under [Tenant Governance](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-entra-tenant-governance/).

1. **Grant permissions.** Open **Tenant Governance** > **Configuration management permissions**. Entra and Intune resources need Microsoft Graph application permissions, and Teams needs the **Teams Reader** role. Exchange, Defender and Purview need `Exchange.ManageAsApp` plus roles you assign in PowerShell.
2. **Take a snapshot.** Go to **Tenant Governance** > **Snapshots** > **New snapshot** and select the resource types.
3. **Review the JSON.** A snapshot captures actual settings, not approved ones. If a bad exclusion exists today, an unedited snapshot makes it your standard.
4. **Store the baseline.** Snapshots are deleted after seven days. Keep the reviewed file in version control.
5. **Create the monitor.** Under **Tenant Governance** > **Monitors**, select **New**, then upload the JSON or import the snapshot. First results arrive within six hours.
6. **Read the drifts.** Open the monitor's **Configuration drifts** tab to compare current and expected values.

For reporting, read active drifts through Microsoft Graph with `ConfigurationMonitoring.Read.All`:

```http
GET https://graph.microsoft.com/v1.0/admin/configurationManagement/configurationDrifts?$filter=status eq 'active'
```

The default page size is 100 items, so handle paging.

### How many settings can you monitor?

By default, you can monitor 800 configuration resources per tenant per day across all monitors. With four runs a day, that leaves 200 resources per run. For example, 20 transport rules and 30 Conditional Access policies use 50 of them.

My rule of thumb: spend the quota on settings that would cause an incident if they changed tonight. Conditional Access, authentication methods, cross-tenant access, anti-phishing and mail transport rules come first.

## How do you fix configuration drift?

Confirm whether the change was intended, then restore the baseline value or update the baseline:

1. **Find the change.** The drift record doesn't name the person, so check the audit log of the affected workload.
2. **Unwanted change:** restore the baseline value in the admin center. The next monitor run marks the drift as `fixed` if the resource matches again.
3. **Intended change:** update the baseline. This deletes the monitor's existing results and drifts, so export them first.

In preview, the Graph beta endpoint offers a `remediate` action. It restores all drifted properties of one resource to their baseline values:

```http
POST https://graph.microsoft.com/beta/admin/configurationManagement/configurationDrifts/{id}/remediate
```

Check the `status` field in the response. A `200 OK` means only that a result was returned, not that the fix worked. Remediation also covers fewer resources than monitoring: only selected Entra, Exchange, Copilot and agent resources.

## Can Microsoft 365 fix configuration drift automatically?

Only partly. The TCM `remediate` action supports delegated permissions only, so an administrator with the right workload role must be signed in. The TCM service principal also needs delegated permissions for that workload. A scheduled job that uses a managed identity can read drifts, but it can't call this action.

The preview monitor mode `applyOnce` applies a baseline once in the background on behalf of the administrator, then the monitor becomes inactive. It doesn't correct later drift.

For unattended correction, you have two options:

- **Microsoft365DSC** with the configuration mode `ApplyAndAutoCorrect`. The default mode, `ApplyAndMonitor`, only logs drift.
- **Your own workflow**, for example in Azure Logic Apps, which reads the drift and changes the setting through the API of the affected workload.

Both need write access to security settings, so treat that identity like a privileged admin account.

### Which drift should you correct automatically?

My recommendation: automate a fix only if the correct value is never in dispute and the change is easy to reverse. I would sort drift by risk like this:

| Drift | Response | Why |
|---|---|---|
| Blocked sign-in method such as SMS turned on again | Fix immediately, then notify | Exposure starts at once |
| Anti-phishing or Safe Links policy weakened | Fix after quick approval | May belong to an open support case |
| Conditional Access exclusion added | Alert and check with the owner | Could be an emergency access account |
| Teams or Intune policy changed | Ticket with a deadline | Often a legitimate business change |

A wrong automatic fix to Conditional Access can lock out admins. Test those policies in report-only mode before you write them into a baseline.

### How do you keep remediation scripts from being throttled?

Microsoft Graph rejects requests with HTTP 429 when an app sends too many. Four design rules help:

- Wait for the time in the `Retry-After` header. If it is missing, use exponential backoff.
- Put fixes in a queue instead of sending them in one burst.
- Give critical fixes their own queue, so that routine cleanup can't delay them.
- Replace constant polling with change notifications or delta queries where Graph offers them.

My recommendation: log the trigger, the old value, the new value and the approver for every fix. Then track one number: the time from first detection to fix. `firstReportedDateTime` in the drift record gives you the start. The real change can be up to six hours older.

## Where should you start with drift detection?

My recommendation: start with one monitor and about ten resources. Pick Conditional Access policies and authentication methods, review the snapshot with their owners and run detection without fixes for two weeks. If most drifts turn out to be legitimate changes, fix your change process first.

## Sources

- [Tenant Configuration Management APIs overview (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/unified-tenant-configuration-management-concept-overview)
- [Tenant Configuration Management APIs and limits (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/resources/unified-tenant-configuration-management-api-overview)
- [Tenant Configuration Management APIs are now generally available (Microsoft Entra Blog)](https://techcommunity.microsoft.com/blog/microsoft-entra-blog/tenant-configuration-management-apis-are-now-generally-available/4513157)
- [configurationMonitor resource (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/resources/configurationmonitor?view=graph-rest-1.0)
- [configurationDrift resource (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/resources/configurationdrift?view=graph-rest-1.0)
- [List configurationDrifts (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/configurationmanagement-list-configurationdrifts?view=graph-rest-1.0)
- [configurationDrift: remediate, beta (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/configurationdrift-remediate?view=graph-rest-beta)
- [configurationMonitor resource, beta (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/resources/configurationmonitor?view=graph-rest-beta)
- [Supported resources for remediation and applyOnce (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/utcm-remediation-applyonce-resources)
- [Configuration management in Tenant Governance (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/configuration-management)
- [Configure configuration management service permissions (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/how-to-set-up-permissions-tenant-monitoring)
- [Create configuration snapshots (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/how-to-create-snapshots)
- [Create a configuration monitor (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/how-to-create-monitor)
- [View monitor results (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/how-to-see-monitor-results)
- [Microsoft Entra Tenant Governance licensing (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/licensing)
- [Manage Microsoft 365 tenant configuration with Microsoft365DSC (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/architecture/example-scenario/devops/manage-microsoft-365-tenant-configuration-microsoft365dsc-devops)
- [Configuring the Local Configuration Manager (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/dsc/managing-nodes/metaconfig)
- [Microsoft Graph throttling guidance (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/throttling)
- [Monitoring drifts (Microsoft365DSC)](https://microsoft365dsc.com/user-guide/get-started/monitoring-drifts/)
- [Moving from Microsoft365DSC to the TCM APIs (Microsoft365DSC)](https://microsoft365dsc.com/blog/2026/utcm-transition/utcm-transition/)
