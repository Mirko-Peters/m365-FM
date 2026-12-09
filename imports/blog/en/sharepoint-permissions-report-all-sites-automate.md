---
title: "SharePoint Permissions Report for All Sites: Automate It"
summary: "Build a SharePoint permissions report for all sites with an app-only Graph script: list sites, read item permissions, expand groups, run it on a schedule."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [sharepoint-permissions, pnp-powershell, graph, azure-automation, sharepoint-reporting, oversharing]
video: ErwHNxsj1Nc
video_title: "SharePoint Online Permission Auditing at Scale"
video_date: 2026-11-01
keypoints:
  - "A tenant-wide SharePoint permissions report needs app-only access, because Graph's getAllSites call supports only application permissions."
  - "The driveItem permissions call returns effective permissions, and inheritedFrom shows which parent folder or library a permission comes from."
  - "Group entries must be expanded with transitiveMembers, which flattens nested groups into users, devices, contacts and groups."
  - "SharePoint counts every permission operation as 5 resource units, so permission scans hit throttling much sooner than plain item listing."
  - "Azure Automation stops PowerShell runbooks after three hours in the cloud sandbox. Long scans belong on a Hybrid Runbook Worker or in child runbooks."
  - "Rule of thumb: check the built-in Data access governance reports first and script only the questions they cannot answer."
faq:
  - q: "Which Graph permissions does a tenant-wide permission scan need?"
    a: "Listing all sites with getAllSites needs the application permission Sites.Read.All, and reading item permissions needs at least Files.Read.All. Microsoft's scan guidance for SharePoint and OneDrive says apps that process permissions also need Sites.FullControl.All. Group expansion needs at least GroupMember.ReadBasic.All, plus Member.Read.Hidden for groups with hidden membership. Because this is a powerful combination, keep the app in a dedicated registration with a certificate and few owners."
  - q: "Can I report SharePoint group members with Microsoft Graph?"
    a: "The Data access governance report for users or groups accepts Microsoft 365 groups and Microsoft Entra security groups, not SharePoint groups. In my scripts I read SharePoint groups and their members with PnP PowerShell and use Graph for Entra group expansion, then merge both into one data set."
  - q: "How often should an automated permission report run?"
    a: "Microsoft recommends snapshot site permission reports quarterly and sharing link activity reports monthly. For a scripted scan, my rule of thumb is a full crawl weekly or monthly and a delta query for changes no more than once per day, the limit Microsoft's scan guidance sets for its safety-net delta call. Run both at night or on weekends, when throttling is less likely."
  - q: "Where should the report output be stored?"
    a: "Store CSV or JSON output in a SharePoint library or storage account that only the audit team can open, because the file lists every sensitive location and who can reach it. Azure Automation keeps job logs for at most 30 days, so forward job streams to a Log Analytics workspace if you need longer proof that the audit ran."
---

A SharePoint permissions report for all sites is built by an unattended script: an app-only identity lists every site with Microsoft Graph, reads effective permissions per library and item, expands groups into people, and writes one flat table. Azure Automation runs it on a schedule. The hard parts are inheritance, nested groups, throttling and run time.

The steps at a glance:

1. Check the built-in Data access governance reports and decide what still needs a script.
2. Register an app with a certificate and application permissions.
3. List all sites with `getAllSites` and follow every `@odata.nextLink`.
4. Read effective permissions per drive and item, including `inheritedFrom` and sharing links.
5. Expand Entra groups with `transitiveMembers` and read SharePoint groups with PnP PowerShell.
6. Honor `Retry-After`, scan in batches and resume after the last finished site.
7. Schedule the script as an Azure Automation runbook and compare each run with the previous one.

Manual reviews fail at tenant scale for a simple reason: they capture site membership but miss access that arrives through a nested group or a sharing link on a single folder. A script can follow those paths every time. If you only need to check a single site, the steps in [SharePoint permissions audit checklist](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-permissions-audit-checklist/) are enough.

## Do you need a script for a SharePoint permissions report for all sites?

Not always. Start with the Data access governance (DAG) reports in the SharePoint admin center, and script only what they leave open.

| Need | Built-in DAG report | Scripted scan |
|---|---|---|
| Sites with broad access, guests or "Everyone except external users" | Site permissions snapshot report | Possible, more work |
| All sites one user or Entra group can reach | Site permissions for users or groups | Possible |
| Access granted through SharePoint groups | Not supported in the users-or-groups report | Yes, with PnP PowerShell |
| Every item permission with its inheritance path | No, only special-group sharing at file level | Yes, with Graph |
| Custom columns, daily runs, diff against yesterday | No | Yes |

According to Microsoft Learn, the full set of DAG reports comes with SharePoint Advanced Management. Admins with Microsoft 365 E5 get no snapshot reports, and their activity reports cover at most 10,000 sites. Microsoft recommends snapshot reports quarterly and activity reports monthly.

My recommendation: run the DAG site permissions report first, pick the riskiest sites from it, and point your script at those before you crawl everything.

## How do you connect to all SharePoint sites without signing in?

Use an app registration with a certificate and application permissions. Graph's `GET /sites/getAllSites` call lists sites across all geographies, and it supports only application permissions (least privileged: `Sites.Read.All`). A signed-in admin can't call it.

Microsoft's scan guidance adds that apps that process permissions need `Sites.FullControl.All`. That is a strong grant, so treat the app like an admin account: a dedicated registration, a certificate instead of a client secret, and very few owners. For the PnP side, [connect to SharePoint Online with PnP PowerShell](https://www.m365.fm/community/u/mirko-p/blog/connect-to-sharepoint-online-pnp-powershell/) compares the sign-in options. [PnP PowerShell](https://www.m365.fm/entity/pnp-powershell/) is a community module with no Microsoft SLA, so pin a tested version.

Results from getAllSites are paged. Follow `@odata.nextLink` until it no longer appears, and use the link exactly as returned instead of building skiptoken URLs yourself.

## How do you read effective permissions with Microsoft Graph?

Call `GET /drives/{drive-id}/items/{item-id}/permissions` for each item you care about. The call returns effective sharing permissions, including those that come from a parent folder or library.

Three details decide whether your data is complete:

1. **Inheritance.** A permission inherited from an ancestor carries an `inheritedFrom` reference that points to that ancestor. Store it, so a reviewer can see where to fix access.
2. **Sharing links.** Link-based permissions include a `link` object with the link type. Keep links in their own column, separate from group access.
3. **Who asks.** Owners see all sharing permissions on an item. Non-owner callers see only the permissions that apply to them, which is another reason the scanning app needs broad rights.

Don't use `GET /sites/{id}/permissions` for user access. That call lists the permission objects on the site resource. It needs `Sites.FullControl.All`, and subsites aren't supported.

To avoid a permission call for every file, crawl each drive with `GET /sites/{siteId}/drive/root/delta` and the header `Prefer: hierarchicalsharing`. Sharing information is then returned only for the root of each permission hierarchy and for items with explicit sharing changes. An empty sharing facet separates items that have unique permissions but no sharing links from items that inherit from their parent.

## How do you expand nested groups into real users?

Call `GET /groups/{id}/transitiveMembers` for each Entra group in the results. It returns a flat list of all members, including members of nested groups. The default page size is 100 and the maximum is 999, so request large pages and follow `@odata.nextLink`.

SharePoint groups are not Entra groups. Read their members separately (I use PnP PowerShell for that) and resolve any Entra groups inside them with transitiveMembers too.

The goal is one normalized table:

| Column | Example content |
|---|---|
| Resource | Site, library or item URL |
| Principal | User UPN, guest or link type |
| Granted via | Direct, SharePoint group, Entra group, sharing link |
| Inherited from | Path from `inheritedFrom`, or "unique" |
| Role | Value from the `roles` array, for example write |

With that shape, filtering for guests with write access on a sensitive site takes seconds.

## How do you avoid throttling on a tenant-wide scan?

Honor `Retry-After` on every 429 or 503 response and pause all requests, not just the failing thread. Retrying early extends the throttle, and SharePoint may block an app with an abusive calling pattern.

Facts from Microsoft Learn that shape the design:

- Every permission operation costs **5 resource units**, a delta call with a token costs 1.
- Application limits are counted per app and tenant, from 1,250 to 6,250 resource units per minute depending on license count.
- Undecorated traffic is deprioritized. Set a User-Agent such as `NONISV|Contoso|PermissionAudit/1.0`.
- Throttling is more likely during peak hours. Off-peak hours are typically nights and weekends in your region's time zone.

My rule of thumb: process sites in batches, write results after each batch, and make the script resume from the last finished site.

## How do you schedule the permissions report in Azure Automation?

Put the script into an Azure Automation runbook, give the Automation account a managed identity, and let it read the certificate from Azure Key Vault at run time. No credentials sit in the script.

Watch the run time. Azure Automation's fair share rule stops PowerShell runbooks in the cloud sandbox after three hours, and they don't restart. Microsoft recommends a Hybrid Runbook Worker for long jobs, which isn't subject to fair share, or child runbooks that run in parallel. Job logs are kept for at most 30 days, so forward job streams to Log Analytics if auditors ask for proof of each run. For alternatives to Automation, see [Task Scheduler, Azure Automation or Power Automate for admin jobs](https://www.m365.fm/community/u/mirko-p/blog/schedule-powershell-scripts-microsoft-365/).

My recommendation: store each run as a dated file and compare it with the previous one. A new guest on a confidential site or a new Anyone link is what reviewers should see first, not a 200,000-row CSV.

## Sources

- https://learn.microsoft.com/en-us/graph/api/site-getallsites?view=graph-rest-1.0
- https://learn.microsoft.com/en-us/graph/api/driveitem-list-permissions?view=graph-rest-1.0
- https://learn.microsoft.com/en-us/graph/api/site-list-permissions?view=graph-rest-1.0
- https://learn.microsoft.com/en-us/graph/api/group-list-transitivemembers?view=graph-rest-1.0
- https://learn.microsoft.com/en-us/onedrive/developer/rest-api/concepts/scan-guidance?view=odsp-graph-online
- https://learn.microsoft.com/en-us/sharepoint/dev/general-development/how-to-avoid-getting-throttled-or-blocked-in-sharepoint-online
- https://learn.microsoft.com/en-us/sharepoint/data-access-governance-reports
- https://learn.microsoft.com/en-us/azure/automation/automation-runbook-execution
- https://learn.microsoft.com/en-us/azure/automation/enable-managed-identity-for-automation
- https://learn.microsoft.com/en-us/powershell/sharepoint/sharepoint-pnp/sharepoint-pnp-cmdlets
