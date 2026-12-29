---
title: "Detect Data Exfiltration in Microsoft 365: 4 Logs and KQL"
summary: "Detect data exfiltration in Microsoft 365 by correlating Entra risk, file activity, policy changes and Copilot audit logs, with KQL and response steps."
status: approved
publish: true
author: mirko-p
date: 2026-12-27
render: v2
topics: [microsoft-purview-audit, advanced-hunting, microsoft-sentinel, microsoft-entra-id-protection, zero-trust, kql]
video: beziE8YXkMc
video_title: "Microsoft 365 Zero Trust: 4 Logs to Stop Data Exfiltration"
video_date: 2026-12-25
keypoints:
  - "Four log sources cover most of the trail: Entra sign-in risk, file and mailbox activity, retention and audit changes, and Copilot interactions."
  - "In Defender advanced hunting, file downloads appear in the CloudAppEvents table with the ActionType FileDownloaded."
  - "The EntraIdSignInEvents table requires Microsoft Entra ID P2 and replaces AADSignInEventsBeta."
  - "Copilot audit records list the files Copilot accessed in AccessedResources, but the documented schema has no field for prompt or response text."
  - "Audit records for Exchange, SharePoint, OneDrive and Teams are typically searchable 60 to 90 minutes after the event."
faq:
  - q: "Does Microsoft 365 detect mass downloads without custom KQL?"
    a: "Partly. Microsoft Defender for Cloud Apps has a built-in anomaly detection for unusual multiple file downloads, measured against a learned baseline with an initial learning period of seven days. You can also create an activity policy for mass downloads. Both need Microsoft 365 connected to Defender for Cloud Apps."
  - q: "How quickly can I see a suspicious download in the audit log?"
    a: "Microsoft says audit records for core services such as Exchange, SharePoint, OneDrive and Teams are typically available 60 to 90 minutes after the event, without a guarantee. Plan the audit log as a detection and evidence source, not as a real-time block."
  - q: "Does revoking sessions stop a download immediately?"
    a: "Not always. Exchange, SharePoint and Teams support continuous access evaluation, which reacts in near real time, although Microsoft notes delays of up to 15 minutes. Clients without that support can keep working until the access token expires, one hour by default. Disable the account as well as revoking its sessions, and keep watching file activity."
  - q: "Can I read the Copilot prompt in the audit log?"
    a: "The documented CopilotInteraction schema contains message IDs and a flag for prompt or response, but no field with the text. It does show the user, the app and the resources Copilot accessed. That is enough to see which files fed an answer, not what was asked."
  - q: "Which roles do I need to create a custom detection rule?"
    a: "For Defender XDR data, Microsoft lists the Security settings (manage) permission or the Security Administrator role in Microsoft Entra. Security Operator is enough only if role-based access control is turned off in Defender for Endpoint. For Sentinel data you need Microsoft Sentinel Contributor or higher."
---

To detect data exfiltration in Microsoft 365, correlate four logs for the same user: Entra sign-in risk, file and mailbox activity, retention or audit changes, and Copilot interactions. Data exfiltration is the unauthorized transfer of data out of your tenant. A download spike alone is weak evidence; one that follows risky sign-ins, a new forwarding rule or a weakened retention policy deserves an incident.

The queries below use tables and fields documented on Microsoft Learn. The thresholds are starting values, and I haven't run the queries in your tenant, so test them before you create alerts.

## Which logs detect data exfiltration in Microsoft 365?

The four logs show who got in, what moved, who weakened the evidence, and what Copilot read.

| Log | Where to query it | Look for |
|---|---|---|
| Entra sign-in risk | `EntraIdSignInEvents` (Defender), `AADUserRiskEvents` (Log Analytics) | Repeated medium risk from changing IP addresses |
| File and mailbox activity | `CloudAppEvents` (Defender), `OfficeActivity` (Sentinel) | `FileDownloaded`, `AnonymousLinkCreated`, `New-InboxRule` |
| Retention and audit changes | Purview Audit | Record types `DataGovernance` and `AuditRetentionPolicy`, operation `Set-AdminAuditLogConfig` |
| Copilot interactions | Purview Audit | `CopilotInteraction` with sensitive files in `AccessedResources` |

`CloudAppEvents` stays empty until you connect Microsoft 365. In the Defender portal, open **Settings > Cloud apps > App connectors** and select the **Microsoft 365 activities** checkbox.

## How do you find risky sign-ins in Entra ID logs?

Look for repetition, not only high risk. Several medium-risk sign-ins from different addresses in one week need a review, even if allowed.

```kusto
EntraIdSignInEvents
| where Timestamp > ago(7d)
| where ErrorCode == 0 and RiskLevelAggregated >= 50
| summarize RiskySignIns = count(), IPs = dcount(IPAddress)
    by AccountObjectId, AccountUpn
| where RiskySignIns >= 3 and IPs >= 3
```

In this table, 50 means medium and 100 means high. It requires Microsoft Entra ID P2 and replaces `AADSignInEventsBeta`, which Microsoft scheduled for deprecation on October 19, 2026, with automatic query migration.

Export risk data before you need it. Microsoft's pages disagree on how long risky sign-ins are kept with P2 (30 or 90 days). A diagnostic setting for `UserRiskEvents` sends detections to Log Analytics, where you control retention.

## How do you detect mass downloads in SharePoint and OneDrive?

To detect mass downloads, compare each user with their own past activity. A fixed limit alone flags people who move many files for a living and misses a quiet account that suddenly downloads 300.

This query compares the last 24 hours with the user's busiest day in the prior two weeks:

```kusto
let Downloads = CloudAppEvents
| where Timestamp > ago(15d) and ActionType == "FileDownloaded"
| extend Site = tostring(RawEventData.SiteUrl), File = tostring(RawEventData.ObjectId);
let Baseline = Downloads
| where Timestamp < ago(1d)
| summarize Files = dcount(File) by AccountObjectId, Day = bin(Timestamp, 1d)
| summarize BusiestDay = max(Files) by AccountObjectId;
Downloads
| where Timestamp >= ago(1d)
| summarize Files = dcount(File), Sites = dcount(Site),
    arg_max(Timestamp, ReportId) by AccountObjectId
| join kind=leftouter Baseline on AccountObjectId
| extend BusiestDay = coalesce(BusiestDay, 0)
| where Files > 100 and Files > 3 * BusiestDay
| project Timestamp, ReportId, AccountObjectId, Files, Sites, BusiestDay
```

`FileDownloaded` is not the only file operation. To list the others, including sync activity, run `CloudAppEvents | where ActionType startswith "File" | summarize count() by ActionType`.

Exfiltration becomes more likely when a second channel opens. In Sentinel, this query finds forwarding inbox rules created or changed within an hour of downloads or new Anyone links:

```kusto
let Rules = OfficeActivity
| where TimeGenerated > ago(7d)
| where Operation in ("New-InboxRule", "Set-InboxRule")
| where Parameters has_any ("ForwardTo", "RedirectTo", "ForwardAsAttachmentTo")
| project RuleTime = TimeGenerated, User = tolower(UserId), RuleParameters = Parameters;
OfficeActivity
| where TimeGenerated > ago(7d)
| where Operation in ("FileDownloaded", "AnonymousLinkCreated")
| extend User = tolower(UserId)
| join kind=inner Rules on User
| where TimeGenerated between ((RuleTime - 1h) .. (RuleTime + 1h))
| summarize Files = dcount(OfficeObjectId),
    AnyoneLinks = countif(Operation == "AnonymousLinkCreated")
    by User, RuleTime, RuleParameters
```

Rules created in the Outlook client are logged as `UpdateInboxRules`, so review those separately. See also [how to investigate forwarding rules with MailItemsAccessed](https://www.m365.fm/community/u/mirko-p/blog/investigate-mailbox-forwarding-rules-with-mailitemsaccessed-audit/).

## Why are retention policy changes a warning sign?

A retention or audit change can remove the evidence you need later. Most edits are routine, so timing decides: a change close to a download spike on the same sites needs an explanation.

In Purview Audit, filter by record type. `DataGovernance` covers retention policies and labels, and `AuditRetentionPolicy` covers audit log retention policies. Turning auditing off is the most serious case: searches return no results, and Sentinel loses access to the data. The switch itself is logged. Check it in Exchange Online PowerShell:

```powershell
Search-UnifiedAuditLog -StartDate (Get-Date).AddDays(-30) -EndDate (Get-Date) `
  -Operations Set-AdminAuditLogConfig
```

I recommend a second approver and a ticket number for every retention change. A change without a ticket is then a finding. Record retention depends on the license: see [Audit Standard vs Audit Premium](https://www.m365.fm/community/u/mirko-p/blog/audit-standard-vs-audit-premium-purview-retention-licensing/).

## How do you see which files Copilot accessed?

Search the audit log for the `CopilotInteraction` operation and read `AccessedResources`. This property lists the resources Copilot accessed for a request, with name, site URL, sensitivity label ID and action.

```powershell
Search-UnifiedAuditLog -StartDate (Get-Date).AddDays(-1) -EndDate (Get-Date) `
  -Operations CopilotInteraction -UserIds user@contoso.com `
  -SessionCommand ReturnLargeSet -ResultSize 5000 |
ForEach-Object {
  $r = $_.AuditData | ConvertFrom-Json
  foreach ($a in $r.CopilotEventData.AccessedResources) {
    [pscustomobject]@{ Time = $r.CreationTime; App = $r.CopilotEventData.AppHost
      File = $a.Name; Site = $a.SiteUrl; Label = $a.SensitivityLabelId }
  }
}
```

Microsoft requires `SessionCommand` for more than the default 100 results. One call returns at most 5,000 records, so narrow the date range or page through the results.

Reading many files through Copilot isn't theft. It matters when the files are sensitive, unusual for that user, and then shared or emailed externally.

## How do you alert on and respond to data exfiltration?

Turn tested queries into custom detection rules and let the number of signals decide the reaction. The download query already returns `Timestamp`, `ReportId` and `AccountObjectId`, the columns Microsoft recommends for rules on this data. A rule that runs every 24 hours looks back 30 days, enough for the baseline. Shorter intervals look back 48 hours or less.

My rule of thumb:

| Signals for one user | Reaction |
|---|---|
| One signal | Put it on the dashboard and review it daily |
| Two signals within 24 hours | Open an incident and contact the user's manager or the site owner |
| Download spike plus forwarding rule, Anyone link or audit change | Contain first, then investigate |

Containment means disabling the account, revoking sessions, and removing the forwarding rule and links. Export the audit records before you remove anything. A Microsoft Sentinel playbook can automate such steps. Keep a human approval before disabling accounts until false positives are rare.

Three dashboard views suffice: users with repeated medium risk, sites with unusual downloads, and retention changes by day.

If the case concerns an employee, not a stolen account, involve HR and legal early and use [Insider Risk Management with privacy controls](https://www.m365.fm/community/u/mirko-p/blog/set-up-insider-risk-management-privacy-first/).

## Sources

- [CloudAppEvents table (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-cloudappevents-table)
- [EntraIdSignInEvents table (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-entraidsigninevents-table)
- [Sample queries for Defender for Cloud Apps (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/ops-guide/ops-guide-ad-hoc)
- [Anomaly detection policies (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/anomaly-detection-policy)
- [Detect mass download with an activity policy (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-cloud-apps/policies-threat-protection)
- [Custom detection rules (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/custom-detection-rules)
- [OfficeActivity table (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/officeactivity)
- [AADUserRiskEvents table (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/aaduserriskevents)
- [Export Microsoft Entra ID Protection data (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-protection/howto-export-risk-data)
- [Microsoft Entra data retention (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention)
- [Audit log activities (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/audit-log-activities)
- [Sharing events in the audit log (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/audit-log-sharing)
- [Search the audit log (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/audit-search)
- [Search-UnifiedAuditLog (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/exchangepowershell/search-unifiedauditlog)
- [Turn auditing on or off (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/audit-log-enable-disable)
- [Office 365 Management Activity API schema (Microsoft Learn)](https://learn.microsoft.com/en-us/office/office-365-management-api/office-365-management-activity-api-schema)
- [Audit logs for Copilot and AI applications (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/audit-copilot)
- [Copilot schema (Microsoft Learn)](https://learn.microsoft.com/en-us/office/office-365-management-api/copilot-schema)
- [Revoke user access in Microsoft Entra ID (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access)
- [Continuous access evaluation (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation)
- [Automate responses with Sentinel playbooks (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/sentinel/automation/automate-responses-with-playbooks)
