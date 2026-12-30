---
title: "Power BI Audit Logs: How to Get Them and What to Check"
summary: "Power BI audit logs come from the activity log (28 days) or Microsoft Purview (180 days). See how to export the activity log and which events point to a risk."
status: approved
publish: true
author: mirko-p
date: 2026-12-31
render: v2
topics: [power-bi, power-bi-service, microsoft-purview-audit, shadow-it, governance]
video: rZHFE2Xqyro
video_title: "Power BI Audit Logs: How to Spot Hidden Security Risks"
video_date: 2026-12-30
keypoints:
  - "Power BI records user activities in two places: the Power BI activity log and the Microsoft Purview unified audit log. The Power BI data in both is the same."
  - "The Power BI activity log goes back 28 days. Microsoft Purview Audit (Standard) keeps records for 180 days."
  - "Get-PowerBIActivityEvent returns one UTC day per request and requires a Fabric administrator or an authorized service principal."
  - "Events can take up to 60 minutes to appear in the activity log, so extract yesterday's data, not today's."
  - "The log shows what happened, not what is allowed. Combine it with workspace roles, tenant settings and license data."
faq:
  - q: "Are Power BI audit logs turned on by default?"
    a: "Yes for the activity log: Fabric administrators can query it without any setup. The Microsoft Purview route depends on Audit (Standard), which is enabled by default for organizations with the appropriate subscription. If a Purview search returns nothing at all, first check whether auditing was turned off in your tenant."
  - q: "Can I see who exported or downloaded a Power BI report?"
    a: "Yes. A downloaded report file is logged as DownloadReport. Exports to another file format and exports of visual data appear as ExportReport or ExportArtifact. Analyze in Excel has its own operations. The log tells you that data left the service, but not what happened to the file afterwards. Sensitivity labels with encryption can help protect the file from then on."
  - q: "Can a workspace admin read the Power BI audit logs?"
    a: "No, not the tenant-wide log. The activity log requires a Fabric administrator, and Purview requires the Audit Logs or View-Only Audit Logs role. Workspace admins, members and contributors with a Pro or PPU license can look at the usage metrics of their reports instead, and Fabric administrators can share the Feature usage and adoption report."
  - q: "Can I use a service principal to export the activity log?"
    a: "Yes, and Microsoft recommends it for scheduled exports, because an unattended script can't sign in with a user account that requires MFA. Access is granted in the Fabric tenant settings for admin APIs, not through Microsoft Entra API permissions. Store the secret in Azure Key Vault or use a managed identity."
---

Power BI audit logs show who viewed, shared, downloaded or changed content. You can get them from the Power BI activity log with PowerShell or the REST API (28 days), or search them in Microsoft Purview (180 days). To find risks, check external sharing, downloads, role changes and activity at unusual times.

## How do you access Power BI audit logs?

There are two main sources, and Microsoft says the Power BI data in them is the same. They differ in history, access and tooling.

| | Power BI activity log | Microsoft Purview audit log |
|---|---|---|
| History | 28 days | 180 days with Audit (Standard) |
| Access | Fabric administrator or authorized service principal | Audit Logs or View-Only Audit Logs role |
| Tool | `Get-PowerBIActivityEvent` or REST API | Purview portal or Exchange Online PowerShell |
| Scope | Power BI and Fabric | All audited Microsoft 365 services |
| Best for | Daily automated export | One-off investigations |

For a quick look without scripts, open the **Feature usage and adoption** report in the Admin monitoring workspace. It covers a rolling 30 days. It is still in preview and Microsoft doesn't plan to develop it further. The recommended successor is the **Govern** report in the OneLake catalog.

My rule of thumb: use Purview when someone asks "who did this last month?" and the activity log when you want your own history. In the Purview portal, open **Audit**, set the time range, pick the activities and users, and start the search. The details are in [Microsoft Purview Audit: search, export and retention](https://www.m365.fm/community/u/mirko-p/blog/microsoft-purview-audit-search-export-retention/).

## How do you export the Power BI activity log with PowerShell?

Install the Power BI Management module, sign in as a Fabric administrator and request one UTC day at a time. This version follows Microsoft's examples. I haven't run it in a tenant, so test it first.

```powershell
Install-Module MicrosoftPowerBIMgmt
Connect-PowerBIServiceAccount

$folder = "C:\PowerBI-ActivityLog"
$todayUtc = (Get-Date).ToUniversalTime().Date

1..7 | ForEach-Object {
    $day = $todayUtc.AddDays(-$_).ToString("yyyy-MM-dd")
    Get-PowerBIActivityEvent `
        -StartDateTime "${day}T00:00:00.000" `
        -EndDateTime "${day}T23:59:59.999" |
        Out-File "$folder\activity-$day.json"
}
```

Create the folder before you start. The loop skips today, because the day isn't complete and events can take up to 60 minutes to arrive.

Keep these limits in mind:

- The activity log can't go back further than 28 days. Older events are only in Purview, and only until its retention ends.
- The API allows 200 requests per hour. Extract everything once a day and filter afterwards, not once per activity type.
- If you call the REST API directly, request one hour at a time and follow the continuation tokens yourself. The cmdlet does both for you.
- Store the raw JSON unchanged, ideally in storage that nobody can overwrite. That way, you don't lose new fields.

## Which Power BI audit log events should you check?

Start with the events that move data or change access. A single event rarely proves anything, so look at who, when and how often.

| Risk | Operation in the log | What to look for |
|---|---|---|
| Report shared too widely | `ShareReport` | External addresses in `RecipientEmail`, reshare permission |
| Data shared with another tenant | `CreateExternalDataShare` | Any event you can't match to a request |
| Data leaves as a file | `DownloadReport`, `ExportReport`, `ExportArtifact` | Many downloads by one user in a day |
| Bulk use in Excel | `AnalyzeInExcelReport`, `AnalyzeInExcelDataset` | Sensitive models, new users |
| More people get access | `AddGroupMembers` | Repeated adds, personal accounts |
| Admin gives out workspace roles | `AddWorkspaceRoleViaAdminApi` | Changes outside your process |
| Protection removed | `SensitivityLabelRemoved` | Followed by a share or download |
| Gateway control changes | `ChangeGatewayAdministrators` | Unknown new administrators |
| Someone reads the audit log | `ExportActivityEvents` | Accounts other than your export job |

For normal usage, `ViewReport` shows who opened which report. Names must match exactly, so check Microsoft's operation list before you build a filter.

## How do you detect unusual access and shadow IT in Power BI?

Look for patterns across several events, not for single entries. Three are worth an automatic check:

1. **Unusual time or place.** Many events include `ClientIP`. Compare it with the Microsoft Entra sign-in logs before you raise an alarm, because VPNs, travel and scheduled jobs produce odd entries. Timestamps are in UTC, so 2 a.m. in the log may be mid-morning for a colleague in Asia.
2. **Add, share, remove.** Someone is added to a workspace, content is shared or downloaded, and the member disappears again. Each event looks harmless alone.
3. **New workspaces without an owner you know.** A series of `CreateWorkspace` events from one department usually means the official process is too slow. Talk to the team before you block anything.

If you have Microsoft Defender for Cloud Apps, you don't have to build everything yourself. It has two built-in detections for Power BI: a report labeled Internal-only or higher shared with an unfamiliar external address, and a user sharing a very large number of reports in one session. Microsoft Sentinel can also collect Power BI logs through a data connector.

## What do Power BI audit logs not show?

They don't show the current state. A log entry says that access was granted on March 3, but not who has access today. A workspace without any events may be the most interesting one.

| Question | Source to add |
|---|---|
| Who has access right now? | Power BI admin and metadata scanning APIs |
| Which workspaces are unused? | Tenant inventory compared with view events |
| Who has a license but no activity? | Microsoft Graph license data compared with the log |
| Which rules allow external sharing? | Fabric tenant settings, exported regularly |

A weekly inventory snapshot is a good start. The method is described in [auditing semantic model lineage and access drift](https://www.m365.fm/community/u/mirko-p/blog/audit-power-bi-semantic-model-lineage-access-drift/). For idle licenses, see [how to reduce Power BI licensing costs](https://www.m365.fm/community/u/mirko-p/blog/reduce-power-bi-licensing-costs-fabric/).

## What should a Power BI audit log dashboard show?

Show only numbers that trigger an action. My recommendation is one page with five tiles:

- External shares in the last 7 days, with the previous week next to it
- Downloads by the ten most active users
- New workspaces without a named owner
- Changes to workspace roles and gateway administrators
- Licensed users without any activity in 90 days

The last tile needs more than 28 days of history, so feed it from your own exports. Give every tile an owner and a threshold. Restrict access to the dashboard too. It contains names, IP addresses and user behavior, so involve your data protection officer and, where required, the works council.

## Sources

- [Access the Power BI activity log](https://learn.microsoft.com/en-us/power-bi/guidance/admin-activity-log)
- [Track user activities in Power BI](https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-admin-auditing)
- [Track user activities in Microsoft Fabric](https://learn.microsoft.com/en-us/fabric/admin/track-user-activities)
- [Operation list](https://learn.microsoft.com/en-us/fabric/admin/operation-list)
- [Tenant-level auditing](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-auditing-monitoring-tenant-level-auditing)
- [Tenant-level monitoring](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-auditing-monitoring-tenant-level-monitoring)
- [Auditing solutions in Microsoft Purview](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
- [Feature usage and adoption report](https://learn.microsoft.com/en-us/fabric/admin/feature-usage-adoption)
- [Search the audit log](https://learn.microsoft.com/en-us/purview/audit-search)
- [Defender for Cloud Apps controls in Power BI](https://learn.microsoft.com/en-us/fabric/governance/service-security-using-defender-for-cloud-apps-controls)
