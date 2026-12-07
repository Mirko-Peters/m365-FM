---
title: "Manage Copilot with PowerShell: what beats the admin center"
summary: "Manage Copilot with PowerShell for licenses, audit records and interaction exports at scale. Copilot settings themselves stay in the Microsoft 365 admin center."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [copilot, microsoft-graph-powershell, microsoft-365-admin-center, copilot-governance, microsoft-purview-audit, exchange-online-powershell]
video: 3FP6g4Q-Kjk
video_title: "Stop Using the M365 Admin Center for Microsoft Copilot"
video_date: 2026-10-27
keypoints:
  - "Copilot settings such as user access, data access and Copilot actions live under Copilot > Settings in the Microsoft 365 admin center, not in a PowerShell module."
  - "Copilot licenses are assigned with Microsoft Graph PowerShell: Get-MgSubscribedSku finds the SKU Microsoft_365_Copilot and Set-MgUserLicense assigns it."
  - "The MSOnline and Azure AD PowerShell modules are deprecated, so old Get-MsolUser license scripts should move to Microsoft Graph PowerShell."
  - "Copilot interactions are written to the unified audit log with the record type CopilotInteraction and are included in Audit (Standard)."
  - "The Copilot interaction export API returns user prompts and Copilot responses but only works with the application permission AiEnterpriseInteraction.Read.All."
  - "My rule of thumb: configure in the admin center, then use PowerShell for anything you repeat, assign in bulk or must prove to an auditor."
faq:
  - q: "Can I turn off Microsoft 365 Copilot for one user with PowerShell?"
    a: "The documented way is to remove the license. Run Set-MgUserLicense with the Copilot SkuId in RemoveLicenses. Microsoft's article on Copilot settings in the admin center doesn't list PowerShell cmdlets for the Copilot settings themselves, so feature toggles stay a portal task."
  - q: "Why does Set-MgUserLicense fail for some users?"
    a: "Microsoft Learn states that licenses can only be assigned to accounts that have UsageLocation set to a valid ISO 3166-1 alpha-2 country code. Set it with Update-MgUser first, then assign the license again. Also check with Get-MgSubscribedSku that unassigned Copilot units are still available."
  - q: "Does the Copilot audit record contain the full prompt text?"
    a: "Microsoft's Copilot audit article lists Messages fields such as ID and IsPrompt plus the resources Copilot accessed, but it doesn't say the prompt text is included. If you need the text of prompts and responses, use the Copilot interaction export API in Microsoft Graph."
  - q: "Do I still need the Copilot usage report if I script everything?"
    a: "Per-user usage data is also available through the getMicrosoft365CopilotUsageUserDetail Graph report with Reports.Read.All. It is documented under beta, which Microsoft doesn't support for production, so for regular reporting the admin center report remains the safer baseline."
---

You can manage Microsoft 365 Copilot with PowerShell for licensing, auditing and interaction exports, but not for every setting. Microsoft Graph PowerShell assigns and removes Copilot licenses in bulk, Exchange Online PowerShell searches Copilot audit records, and Graph APIs export prompts and responses. The Copilot settings themselves are still configured in the Microsoft 365 admin center, because Microsoft documents no cmdlets for them.

The video behind this article argues for dropping the GUI completely. The argument about repeatability and evidence is right. Some tooling details have changed, though, and several portal tasks have no documented cmdlet.

## What can you manage in Copilot with PowerShell?

PowerShell covers the jobs that repeat or touch many users: licenses, audit searches and exports. The admin center covers the Copilot policy switches. The table shows which tool fits each Copilot admin task.

| Task | Admin center | PowerShell / Graph | My pick |
|---|---|---|---|
| Copilot settings (user access, data access, Copilot actions) | Copilot > Settings | No cmdlets documented on Microsoft's settings page | Admin center |
| Assign or remove Copilot licenses for many users | Active users or Licenses page | `Set-MgUserLicense` in Microsoft Graph PowerShell | PowerShell |
| Check who has a Copilot license | Licenses page, export | `Get-MgSubscribedSku`, `Get-MgUserLicenseDetail` | PowerShell for reconciliation |
| Search Copilot audit records | Purview portal > Audit | `Search-UnifiedAuditLog` in Exchange Online PowerShell | PowerShell for scheduled exports |
| Export prompts and responses | Not part of Copilot > Settings | Graph interaction export API (app permission) | Graph |
| Usage by user | Copilot usage report | `getMicrosoft365CopilotUsageUserDetail` (beta) | Admin center, until the API leaves beta |

The [Copilot admin center](https://www.m365.fm/community/u/mirko-p/blog/copilot-admin-center-where-to-find-it-and-what-it-manages/) is reached under **Copilot** > **Settings** in the Microsoft 365 admin center. Microsoft names **AI Administrator** as an appropriate role. Global Reader can view but not change settings. Several Copilot app controls live in other places entirely: Microsoft Search, Cloud Policy, Windows policies and Intune.

## How do you manage Copilot licenses with PowerShell?

Use the [Microsoft Graph PowerShell](https://www.m365.fm/entity/microsoft-graph-powershell/) SDK. Connect with the right scopes, find the Copilot SKU, set the usage location, and assign.

```powershell
Connect-MgGraph -Scopes User.ReadWrite.All, Organization.Read.All
$copilot = Get-MgSubscribedSku -All | Where-Object SkuPartNumber -eq 'Microsoft_365_Copilot'
Update-MgUser -UserId "user@contoso.com" -UsageLocation US
Set-MgUserLicense -UserId "user@contoso.com" -AddLicenses @{SkuId = $copilot.SkuId} -RemoveLicenses @()
```

Facts from Microsoft's documentation that decide whether this works:

- The service plan reference lists the product as "Copilot for Microsoft 365" with the string ID `Microsoft_365_Copilot`.
- Assigning and removing licenses requires `User.ReadWrite.All` (or another permission listed for the assign license API). Reading the licenses available in the tenant needs `Organization.Read.All`.
- A license can only be assigned when `UsageLocation` holds a valid ISO 3166-1 alpha-2 code such as US or FR.
- `Get-MgUser` without `-All` returns only the first 100 accounts, a common reason why a "tenant-wide" check misses people.

To remove a license, pass the SkuId in `-RemoveLicenses` and an empty hashtable in `-AddLicenses`. Before you pull licenses back, check activity first, as described in [finding inactive Copilot licenses](https://www.m365.fm/community/u/mirko-p/blog/find-inactive-microsoft-365-copilot-licenses-graph-power-bi/).

### Why does a Get-MsolUser script no longer work?

The video mentions a `Get-MsolUser` query for Copilot licenses. Microsoft Learn states that the Azure AD, Azure AD Preview and MSOnline PowerShell modules are deprecated and that Microsoft Graph PowerShell is the module to use. Treat any `Msol` or `AzureAD` cmdlet in a Copilot script as technical debt. Rewrite it with `Get-MgUser`, `Get-MgSubscribedSku` and `Set-MgUserLicense`.

## How do you audit Copilot activity with PowerShell?

Copilot writes audit records with the operation and record type `CopilotInteraction`. Microsoft states these records are included in Audit (Standard), so no extra setup is needed when auditing is on.

Each record identifies the user, the time, the app where Copilot ran (AppHost), the resources Copilot accessed, and plugins such as web search. Admin changes are logged as well, for example `UpdateTenantSettings`. What the audit article does not confirm is the prompt text itself: the documented Messages fields are ID, IsPrompt and JailbreakDetected.

`Search-UnifiedAuditLog` runs in Exchange Online PowerShell, and the Purview portal uses the same cmdlet underneath. Limits to plan for:

- `-ResultSize` defaults to 100 and allows up to 5,000 per call.
- `-SessionCommand ReturnLargeSet` pages through up to 50,000 results with the same SessionId.
- Records are kept 180 days for users without an E5-level license. With E5 (or the Purview Suite or E5 eDiscovery and Audit add-on), only Microsoft Entra ID, Exchange and SharePoint records get one year by default; other services need an audit log retention policy.

To download audit data programmatically, Microsoft recommends the Office 365 Management Activity API instead of a PowerShell script. The portal side is covered in [Microsoft Purview Audit: search, export and retention](https://www.m365.fm/community/u/mirko-p/blog/microsoft-purview-audit-search-export-retention/).

## Can you export Copilot prompts and responses with PowerShell?

Yes, through Microsoft Graph, not through an audit cmdlet. The `getAllEnterpriseInteractions` function returns "user prompts to Copilot and Copilot responses" for apps such as Teams, Word and Outlook. It is available in v1.0 at `/copilot/users/{id}/interactionHistory/getAllEnterpriseInteractions`.

Three conditions apply:

1. Only the **application** permission `AiEnterpriseInteraction.Read.All` is supported. Delegated access is not, so you need an app registration with admin consent and, ideally, [certificate-based sign-in](https://www.m365.fm/community/u/mirko-p/blog/connect-mggraph-with-a-certificate-for-unattended-automation/).
2. The user needs a Copilot license with the "Microsoft Copilot with Graph-grounded chat" service plan.
3. Interactions in agents built with Copilot Studio are not returned.

My recommendation: treat this permission like mailbox read access for the whole tenant. Keep the app in a separate registration, limit who owns it, and log every export.

## When is the admin center still the better choice?

For one-off changes, for any setting without a documented cmdlet, and for reports whose API is still in beta. The Copilot usage report API `getMicrosoft365CopilotUsageUserDetail` needs `Reports.Read.All`, but it is documented under beta, which Microsoft says is not supported in production.

My rule of thumb: if you do something once, click it. If you do it twice, write it down. If you do it for more than a handful of users or must show an auditor what happened, script it with Microsoft Graph PowerShell and keep the transcript.

## Which Copilot PowerShell scripts should you schedule?

Three scheduled jobs cover most of what the video calls "evidence":

- **License reconciliation:** list everyone with the Copilot SKU, compare against the approved group, export a CSV with a timestamp.
- **Audit export:** pull `CopilotInteraction` records for the last day and store them where they outlive the default retention.
- **Settings change watch:** filter the audit log for Copilot admin operations such as `UpdateTenantSettings` so portal changes are documented too.

None of these replace the admin center. They make what happens there provable.

## Sources

- [Microsoft Learn: Assign Microsoft 365 licenses to user accounts with PowerShell](https://learn.microsoft.com/en-us/microsoft-365/enterprise/assign-licenses-to-user-accounts-with-microsoft-365-powershell)
- [Microsoft Learn: Product names and service plan identifiers for licensing](https://learn.microsoft.com/en-us/entra/identity/users/licensing-service-plan-reference)
- [Microsoft Learn: Migrate from Azure AD PowerShell to Microsoft Graph PowerShell](https://learn.microsoft.com/en-us/powershell/microsoftgraph/migration-steps?view=graph-powershell-1.0)
- [Microsoft Learn: Configure Copilot settings in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-365/copilot/configure-copilot-admin-center)
- [Microsoft Learn: Audit logs for Copilot and AI activities](https://learn.microsoft.com/en-us/purview/audit-copilot)
- [Microsoft Learn: Search the audit log](https://learn.microsoft.com/en-us/purview/audit-search)
- [Microsoft Learn: Search-UnifiedAuditLog](https://learn.microsoft.com/en-us/powershell/module/exchange/search-unifiedauditlog)
- [Microsoft Learn: aiInteractionHistory: getAllEnterpriseInteractions](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/ai-services/interaction-export/aiinteractionhistory-getallenterpriseinteractions)
- [Microsoft Learn: reportRoot: getMicrosoft365CopilotUsageUserDetail](https://learn.microsoft.com/en-us/graph/api/reportroot-getmicrosoft365copilotusageuserdetail?view=graph-rest-beta)
