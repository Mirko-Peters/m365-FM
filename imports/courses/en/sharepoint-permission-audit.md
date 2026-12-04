# SEO metadata

| Field | Value |
|---|---|
| Meta title | SharePoint Permission Audit at Scale: A 2026 Guide (50 characters) |
| Meta description | Run a SharePoint permission audit that scales: native reports, PnP PowerShell, Graph, throttling budgets, Azure Automation and a governance debt scan. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-permission-audit/` |
| Main keyword | SharePoint permission audit |
| Search intent | Practical and informational: "How do I audit who has access to what across all SharePoint sites, and keep doing it without the audit breaking?" Audience: SharePoint and Microsoft 365 admins, governance leads, consultants |
| Secondary keywords | SharePoint permissions report, audit SharePoint permissions PowerShell, PnP PowerShell permission report, Microsoft Graph driveItem permissions, SharePoint throttling 429, data access governance reports, site access review, governance debt, permission drift |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,369 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "SharePoint permissions audit how to 2026". Page one is dominated by tool vendors (Syskit, Orchestry, ManageEngine, ShareGate, SysTools) plus a few consultants. Microsoft Learn does not rank with a single "how to audit" page; its relevant pages are spread over data access governance, throttling and Graph reference docs.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| syskit.com "SharePoint permissions audit" (updated May 12, 2026) | 1,500 | three audit methods (audit log, site auditing, PowerShell), blind spots such as nested groups and private channels, Copilot section | promotes Syskit Point; throttling only mentioned in one sentence; no resource unit budget; no data access governance reports |
| orchestry.com "How to run a SharePoint permissions audit" (November 17, 2026) | 1,300 | data access governance reports and site access review covered well, least-privilege angle | promotes Orchestry; no throttling; app registration only in one line; no script design |
| mrsharepoint.com, sharegate.com, manageengine.com (search snippets only) | n/a | checklists and tool screenshots | not opened in depth; mostly checklists or product pages |

**Gaps this article fills:** No ranking page explains how to design an audit that finishes on a 2,000-site tenant: which app identity to use after the PnP Management Shell change, what a permission call costs in resource units, how to size a run, and why ignoring `Retry-After` makes throttling worse. This article does that, puts Microsoft's own reports (data access governance, site access review) next to a scripted pipeline so admins can decide what to build, and extends the audit to governance debt in Power Platform. Deep SharePoint Advanced Management configuration is left to the unit 11 article.

---

# SharePoint Permission Audit: How to Audit Access Across Every Site Without Breaking the Audit

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** A SharePoint permission audit lists, for every site, library, folder and file with its own permissions, who has which access and through which group or link. On a large tenant you cannot do it by clicking. Start with Microsoft's data access governance reports if you have SharePoint Advanced Management [8][11]. For a full, repeatable inventory, run a scheduled two-pass scan with PnP PowerShell and Microsoft Graph under your own app identity, and budget for throttling from day one [2][3][5].

> **Key takeaways**
> - Microsoft supports up to 50,000 unique permissions per list or library but recommends a general limit of 5,000 [1]. Long before either number, nobody understands who has access.
> - Since September 9, 2024, PnP PowerShell requires your own Entra ID app registration. Registering it "has become mandatory" [3].
> - Permission calls through Graph cost 5 resource units each. An app in a tenant with up to 1,000 licenses gets 1,250 resource units per minute [2]. A scan that ignores this gets blocked halfway.
> - Microsoft's "Site permissions across your organization" snapshot report covers all SharePoint and OneDrive sites. The first run takes up to 5 days; later runs finish within 24 hours and can be repeated every 30 days [9].
> - Site access reviews hand overshared sites to their owners, up to 100 sites at a time from the web view [10].
> - Governance debt does not stop at SharePoint. Flows and apps built on SharePoint lists drift the same way, and Power Platform data policies are the first control [12].

> **About this unit:** This is unit 9 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers SharePoint permission audits at scale and the governance debt that builds up when nobody owns access. The previous unit covers [Loop and Places administration](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-loop-places-admin/). The next unit covers [findability and search](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-search-findability/).

## Why permission audits matter now

Permissions grow quietly. Someone shares a file with one external partner. A project lead breaks inheritance on one folder "just for now". A Microsoft 365 group loses its only owner when that person leaves. Each step was reasonable. Together they become governance debt: work you postponed that now limits what you can safely do.

The first video in this unit, "SharePoint Online Permission Auditing at Scale", starts from that problem. Access in SharePoint is inherited, nested in groups and changes every day. A manual review cannot keep up. The second video, "Microsoft 365 Governance Debt", widens the view: SharePoint lists, Power Apps and Power Automate flows decay in the same silent way, long before anything fails loudly.

Two things make the audit urgent in 2026:

1. **Copilot and agents use the permissions you have.** If a site is open to "Everyone except external users", every licensed user's Copilot can ground answers in it. Copilot did not create the problem. It makes it visible faster.
2. **Microsoft now gives you native reports.** Tenants with at least one Microsoft Copilot license get access to the subset of SharePoint Advanced Management features that supports Copilot, including permission state reports and site access reviews [11]. That changes the build-or-buy question.

## What a SharePoint permission audit has to answer

Before you write a line of script, write down the questions. An audit that collects everything and answers nothing is the most common failure.

| Question | Why it matters | Where the answer comes from |
|---|---|---|
| Which sites are shared with "Everyone except external users" or "Everyone"? | effectively public content inside the tenant | snapshot report columns "EEEU permission count", "Everyone permission count" [9] |
| Which sites have guests or external participants? | data leaving the organization | snapshot report columns for guest and external participant permissions [9] |
| Which libraries and items have unique permissions? | every break in inheritance is future audit work | "Items with unique permissions count" [9], then item detail by script |
| Which sharing links exist, and of which type? | Anyone links work without sign-in | link counts [9], Graph `link` objects [6] |
| Who is the owner, and is there a second one? | ownerless sites cannot be reviewed | primary admin columns [9], group owners by script |
| What changed since the last run? | drift, not the starting point, is the risk | diff of two runs |

Keep the list short. Six questions answered every month beat sixty answered once.

## Option 1: Microsoft's native reports

If your tenant has SharePoint Advanced Management, start here. It costs no script time and covers the whole tenant.

### What you get

Data access governance reports live in the SharePoint admin center under **Reports > Data access governance** [8]. There are two kinds:

- **Snapshot reports** show the state at the time they were generated. The recommended one is "Site permissions across your organization". Others list all sites a specific user can access, sites with files carrying specific sensitivity labels, and items shared through the special "Everyone except external users" or "Everyone" groups [8].
- **Activity reports** cover the last 28 days: sites where users created the most sharing links, and sites where content was shared with "Everyone except external users" [8].

Microsoft suggests running snapshot reports quarterly and activity reports monthly [8].

### The site permissions snapshot in detail

The "Site permissions across your organization" report gives a CSV per site with, among others: site URL and template, primary admin, external sharing setting, privacy, sensitivity, number of users with access, guest and external participant permissions, Entra group permission count, file count, items with unique permissions, counts of "People in your org" and Anyone links, and counts of EEEU and Everyone permissions [9].

Limits to plan around, as of December 2026 [9]:

- The first report takes up to 5 days, regardless of tenant size.
- Later reports complete within 24 hours and capture data from up to 48 hours before generation.
- You can run the report again every 30 days.
- The CSV download supports up to 1 million sites.
- Sites locked with NoAccess and archived sites are excluded.

### Site access reviews

The report tells you where the problem is. Fixing it at file level is usually not the admin's job. Microsoft's reasoning is direct: "Site owners are best positioned to review and address oversharing issues for their own sites" [10].

From a supported report, select sites and choose **Initiate site access review**. The owner gets an email, removes "Everyone except external users" from groups, deletes or tightens links, adjusts access through Manage Access, and selects **Complete review** with a comment back to IT [10]. Limits: up to 100 sites per batch from the web view, up to 1,000 reviews per calendar month from the site permissions report, SharePoint sites only, not OneDrive [10].

### Licensing and gaps

If your organization assigns at least one Microsoft Copilot license, SharePoint admins get the SharePoint Advanced Management features that support the Copilot deployment, including permission state reports, sharing link reports and site access review [11]. Without SharePoint Advanced Management, E5 admins can use data access governance reporting with restrictions: no snapshot reports, no remedial actions, and activity reports limited to 10,000 sites [8]. All of this is as of December 2026.

What the native reports do not give you:

- **Item-level detail at scale.** The snapshot counts items with unique permissions per site. It does not list every item and principal.
- **A daily diff.** A snapshot every 30 days is fine for governance. It is too slow to catch a guest added to a sensitive site yesterday.
- **Your own joins.** You cannot join the report with HR data, project owners or a CMDB without exporting it.

The configuration of SharePoint Advanced Management as a whole, including restricted access control and inactive site policies, is covered in the [unit 11 article on SharePoint Advanced Management](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/). This unit uses the reports only as the first layer of the audit.

## Option 2: a scripted audit pipeline that scales

The first video builds the pipeline in two passes: PnP PowerShell for structure, Microsoft Graph for item permissions, Azure Automation for the schedule. Here is the version we recommend, with the current requirements.

| Step | What | Tool |
|---|---|---|
| 1. Identity | Your own Entra app registration or a managed identity | Entra admin center, PnP PowerShell [3][5] |
| 2. Inventory | All sites, OneDrive if in scope | PnP PowerShell or Graph |
| 3. Pass one | Per site: admins, SharePoint groups and members, libraries with broken inheritance | PnP PowerShell |
| 4. Pass two | Only objects with unique permissions: item-level permissions and links | Graph [6] |
| 5. Flatten | One row per object, principal and permission | PowerShell to CSV or a database |
| 6. Schedule | Daily or weekly run, no secrets in code | Azure Automation [5] |
| 7. Compare | Diff against the last run, alert on new external access | Power BI, mail or Teams |

### Step 1: pick the right identity

The shared "PnP Management Shell" app is gone. PnP's documentation says registering your own app "has always been a recommended practice" and since September 9, 2024 "this has become mandatory step" [3].

For an unattended audit you have two good options:

- **App registration with a certificate.** `Register-PnPEntraIDApp` creates the app and a certificate pair. You then connect with `Connect-PnPOnline <tenant>.sharepoint.com -ClientId <id> -Tenant <tenant>.onmicrosoft.com -CertificatePath <file.pfx>` [3].
- **Managed identity in Azure Automation.** PnP calls managed identities "the most secure option by far" because there is no secret or certificate that "could fall into wrong hands" [5]. In the runbook you connect with `Connect-PnPOnline <tenant>.sharepoint.com -ManagedIdentity` [5].

Note on runtimes: PnP PowerShell 3.x requires PowerShell 7.4 or later, and PnP recommends the 7.6 runtime for new runbooks because 7.4 support ends in November 2026 [5]. If you rebuild the runbook from the video, check the runtime first.

### Step 1b: grant the least permission that works

With app-only access, "exactly those permissions you assign to your Entra ID Application Registration are the ones" the script has [4]. Two rules follow:

- **Audit selected sites with `Sites.Selected`.** The app starts with no access and an admin grants it a role per site [7]. PnP notes that the grant itself needs a separate admin connection with high privileges [4]. Microsoft explains why: you can grant full control to a site with `Sites.Selected`, so the grant requires `Sites.FullControl.All` [7].
- **Audit the whole tenant only with a documented reason.** A tenant-wide audit needs tenant-wide read. PnP's own runbook example assigns `Sites.FullControl.All` on SharePoint to the managed identity [5]. Before you copy that, run `Get-PnPCommandPermission` for the cmdlets in your script and grant the least privileged option it returns [4]. Record the decision and review the app in the [unit 3 audit of Graph and PowerShell permissions](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-graph-powershell-permissions/).

An audit app with full control on every site is itself a high-value target. Treat its identity like an admin account.

### Step 2 and 3: inventory and pass one

Pass one answers the cheap questions for every site. A minimal sketch (not tested in a tenant, adapt and test first):

```powershell
Connect-PnPOnline contoso-admin.sharepoint.com -ManagedIdentity
$sites = Get-PnPTenantSite -Detailed |
    Where-Object { $_.Template -notlike "REDIRECT*" }

$rows = foreach ($s in $sites) {
    Connect-PnPOnline $s.Url -ManagedIdentity
    $admins = Get-PnPSiteCollectionAdmin
    $lists  = Get-PnPList -Includes HasUniqueRoleAssignments |
              Where-Object { -not $_.Hidden }
    [pscustomobject]@{
        SiteUrl          = $s.Url
        Owners           = ($admins.Email -join ";")
        OwnerCount       = @($admins).Count
        Sharing          = $s.SharingCapability
        UniqueLibraries  = @($lists | Where-Object HasUniqueRoleAssignments).Count
        ScannedAt        = (Get-Date).ToUniversalTime()
    }
}
$rows | Export-Csv .\pass1.csv -NoTypeInformation
```

`Get-PnPList -Includes HasUniqueRoleAssignments` is the documented way to load that extra list property [13].

What pass one should collect per site: owners and their count, SharePoint groups with members (expand Entra groups to their members only when you need it), the site's sharing setting, and the list of libraries and lists with broken inheritance. Libraries with unique permissions become the input for pass two.

### Step 4: pass two with Graph

Pass two goes deep, but only where inheritance is broken. Microsoft Graph lists the sharing permissions of a file or folder with `GET /sites/{siteId}/drive/items/{itemId}/permissions` [6]. The least privileged application permission for this call is `Files.Read.All` [6].

Two details matter for an audit:

- **Inherited vs direct.** A permission can be set on the item or inherited from a parent. Graph marks inherited entries with `inheritedFrom`; if it is absent, the permission applies directly to the item [6]. Flag only direct entries as "unique", or every file under a shared folder looks like a finding.
- **Links vs people.** A permission with a `link` object is a sharing link (with a type such as `edit`); a permission with `grantedToV2` names a user or group [6]. Report them separately, because the fix is different.

### Throttling is part of the design

SharePoint returns HTTP 429 or 503 with a `Retry-After` header in seconds when you send too much. Microsoft says you must honor it, because "throttled requests count towards usage limits, so failure to honor `Retry-After` may result in more throttling" [2].

The budget, as of December 2026 [2]:

| Operation | Resource units per request |
|---|---|
| Single item query, delta with a token, file download | 1 |
| Multi-item query (list children), create, update, delete | 2 |
| Any permission operation, including `$expand=permissions` | 5 |

| Tenant licenses | Resource units per minute (per app) | Per 24 hours |
|---|---|---|
| 0 to 1,000 | 1,250 | 1,200,000 |
| 1,001 to 5,000 | 2,500 | 2,400,000 |
| 5,001 to 15,000 | 3,750 | 3,600,000 |
| 15,001 to 50,000 | 5,000 | 4,800,000 |
| over 50,000 | 6,250 | 6,000,000 |

Microsoft's rules for scanners [2]:

- honor `Retry-After` and do not retry aggressively
- prefer Graph over CSOM and REST, which usually cost more resource units
- use delta queries with a token for repeated scans (1 unit instead of 2)
- decorate traffic with a User-Agent such as `NONISV|Contoso|PermissionAudit/1.0`
- do not create several app IDs for the same job; apps in one tenant share the tenant's resources

The last point is a common shortcut that backfires. Splitting the audit over three app registrations to get three budgets has, in Microsoft's words, exhausted tenant resources and throttled several applications [2].

### Step 5: flatten the data

One row per object, principal and permission. That shape works in Excel, Power BI and any database.

| Column | Example |
|---|---|
| ScanDate | 2026-12-04 |
| SiteUrl | /sites/finance |
| ObjectType | Site, Library, Folder, File |
| ObjectPath | /Shared Documents/Payroll/2026 |
| PrincipalType | User, Guest, SharePoint group, Entra group, Link |
| Principal | finance-owners, partner@fabrikam.com, Anyone link |
| Permission | Full control, Edit, Read, or Graph role |
| Inherited | Yes or No |
| Source | Pass1 or Pass2 |

### Step 6: schedule it in Azure Automation

The video runs the audit as a runbook with secrets in Azure Key Vault. With a managed identity, there is no secret to store for SharePoint at all [5]. Keep Key Vault for anything else the runbook needs, such as a connection string for the report database.

Setup in short [5]: create a runtime environment with PowerShell 7.6 and add the PnP.PowerShell package; turn on the system-assigned identity under **Account Settings > Identity**; grant it app roles with `Add-PnPAzureADServicePrincipalAppRole`, using the object ID, not the client ID.

### Step 7: report the difference, not the dump

A 200,000-row CSV in someone's inbox is not a report. What people act on is the change:

- new guests or external participants on sites labeled confidential
- new Anyone links
- new libraries or folders with broken inheritance
- sites that dropped to one owner or none
- new grants to "Everyone except external users"

Send that list to the site owner, not to a shared mailbox. If you have SharePoint Advanced Management, a site access review is a good way to route it [10].

## Worked example: sizing a scan before you run it

A company has 900 licenses, 1,800 sites and roughly 40,000 folders and files with unique permissions (from the snapshot report's "Items with unique permissions count" [9]).

- Pass two needs one permission call per unique object: 40,000 × 5 resource units = 200,000 units.
- The per-app budget for up to 1,000 licenses is 1,250 units per minute [2]. 200,000 ÷ 1,250 = 160 minutes at full speed.
- The daily budget is 1,200,000 units [2], so pass two uses about one sixth of it.

Conclusions: a nightly run is realistic; running pass two at full speed during working hours is not, because other apps of the same tenant also need resources; and a scan that calls permissions for every file instead of only unique ones would multiply the cost. If the tenant had 400,000 unique objects, pass two alone would need 2,000,000 units, more than the daily budget. That is not a scripting problem. It is a permissions problem, and the fix is to restore inheritance.

## Worked example: from report to clean-up

A tenant's snapshot report shows 37 sites with EEEU permissions and 12 sites with Anyone links on a finance hub.

1. **Triage.** Sort by "Number of users having access" and sensitivity. Start with the finance hub.
2. **Route.** Start a site access review for the 12 finance sites with a custom email explaining the finding [10].
3. **Fix at the right level.** Owners remove EEEU from the site's Visitors group, replace Anyone links with specific-people links and restore inheritance on folders where possible.
4. **Verify.** The next pass-one run shows EEEU counts back to zero on those sites. The next snapshot report (30 days later [9]) confirms it.
5. **Prevent.** Change the default sharing link for these sites and add the sites to the nightly diff.

## The permission rules that prevent debt

Audits find debt. Rules stop it from coming back.

- **Grant to groups, not to people.** One exception per site is a decision. Fifty is a pattern.
- **Keep inheritance at the site level.** Every broken inheritance is a row in every future audit, and the supported limits are higher than any human can review [1].
- **Every site and group needs two owners.** One owner leaves, and the site becomes ownerless.
- **Treat "Everyone except external users" as an exception.** It is easy to grant and almost never needed on a whole site.
- **Prefer specific-people links over organization-wide or Anyone links** for sensitive content.
- **Give the audit app the least permission that works** and review it like an admin account [4][7].

## Governance debt beyond SharePoint

The second video extends the same idea to the Power Platform. Its examples are worth repeating because they show how debt hides:

- **Schema drift.** Lists without naming rules, columns added "just for this view", lookup columns used as if SharePoint were a relational database.
- **Item-level permissions** used to protect rows in an app. They work, and they make every future audit expensive.
- **Flows without guardrails.** No trigger conditions, no concurrency control, no try-catch scopes, owned by a person who has since left.
- **AI as oracle instead of librarian.** The video's advice is to use AI with citations and human review, not as the final answer.

The governance backbone for this is Power Platform data policies. Connectors sit in three groups: Business, Non-Business and Blocked, and "you can't share data among connectors that are located in different groups" [12]. New connectors land in Non-Business by default; Microsoft says you can change that default, "but don't", and recommends moving connectors to Business or Blocked after review [12]. Core connectors such as SharePoint, Microsoft Teams, OneDrive for Business and Microsoft 365 Outlook cannot be blocked, only classified, although advanced connector policies can restrict them [12].

### Governance debt quick scan (one afternoon)

- [ ] Sites with fewer than two owners
- [ ] Libraries with unique permissions below site level
- [ ] Sites with EEEU or Everyone permissions
- [ ] Anyone links older than 90 days
- [ ] Flows owned by disabled users
- [ ] Apps with application permissions on Graph or SharePoint
- [ ] Data policy in place for the default environment

Put a number next to each line and repeat the scan every quarter. The trend matters more than the starting point.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Scanning every file with `$expand=permissions` | 5 units per call on every item, scan blocked [2] | pass one first, pass two only on unique objects |
| Retrying immediately on 429 | throttled requests still count, so it gets worse [2] | wait for `Retry-After` |
| Three app IDs to triple the budget | shared tenant resources exhausted [2] | one app, decorated User-Agent, off-peak schedule |
| Still using the PnP Management Shell app ID | sign-in fails | your own app or a managed identity [3][5] |
| Flagging inherited permissions as findings | thousands of false positives | check `inheritedFrom` [6] |
| Sending the full dump to IT | nobody acts | send the diff to the site owner |
| Treating the audit app as "just a script" | an app with full control on all sites, unreviewed | least privilege, owner, quarterly review [4] |
| Waiting for a perfect audit before Copilot | months of delay, no fix | snapshot report, fix top sites, iterate |

## Limits and licensing (as of December 2026)

- **Unique permissions:** supported up to 50,000 per list or library, recommended general limit 5,000 [1].
- **Throttling:** per-app limits by license count, permission calls 5 units each; Microsoft may change these limits at any time [2].
- **Data access governance reports:** require SharePoint Advanced Management; available to SharePoint admins when at least one Microsoft Copilot license is assigned [11]; E5 without SharePoint Advanced Management gets restricted activity reports only [8]; not available for Microsoft 365 operated by 21Vianet [8].
- **Snapshot report:** first run up to 5 days, then within 24 hours, once every 30 days [9].
- **Site access review:** 100 sites per batch from the web view, 1,000 reviews per month from the site permissions report, SharePoint only [10].
- **Selected permissions:** granting a site role needs `Sites.FullControl.All` for the caller [7].
- **Video notes:** the first video's approach is sound; check the runbook runtime (PowerShell 7.6 recommended [5]) and use a managed identity where you can. The second video's Power Platform examples are general guidance, not Microsoft documentation.

## FAQ

### How do I audit SharePoint permissions for all sites?

Start with the "Site permissions across your organization" report under **Reports > Data access governance** in the SharePoint admin center if you have SharePoint Advanced Management [8][9]. For item-level detail and daily change detection, add a scheduled PnP PowerShell and Graph scan under your own app identity [3][6].

### Can I see every file a user has access to?

The "Site permissions for users" snapshot report lists all sites a specified user can access [8]. File-level lists need a scripted scan or a third-party tool.

### Why does my PnP PowerShell permission script get 429 errors?

SharePoint is throttling your app. Honor the `Retry-After` header, reduce concurrency, prefer Graph and delta queries, and decorate your User-Agent [2]. Check the math: permission calls cost 5 resource units each [2].

### Do I still need my own app registration for PnP PowerShell?

Yes. Since September 9, 2024, registering your own Entra ID app is mandatory [3]. In Azure Automation a managed identity is the recommended alternative [5].

### Which Graph permission do I need to read file permissions?

For app-only access, the least privileged permission for listing permissions on a file or folder is `Files.Read.All` [6]. To limit the app to specific sites, use `Sites.Selected` and grant a role per site [7].

### Are data access governance reports included with Microsoft 365 E5?

Partly. E5 admins without SharePoint Advanced Management can use data access governance reporting, but without snapshot reports or remedial actions, and activity reports return up to 10,000 sites [8]. Tenants with at least one Microsoft Copilot license get the SharePoint Advanced Management features that support Copilot, including permission state reports and site access review [11]. As of December 2026.

### How often should I run a SharePoint permission audit?

Microsoft suggests snapshot reports quarterly and activity reports monthly [8]. For sensitive sites, a scripted nightly diff of external access is worth the effort.

## Conclusion and next steps

A SharePoint permission audit is not a project you finish. It is a measurement you repeat. Use Microsoft's snapshot report for the tenant-wide picture, a scripted two-pass scan where you need item detail or daily change detection, and site owners for the actual fixes. Design the scan around the throttling budget, not against it, and give the audit app no more rights than the job needs.

Next steps:

1. Run the snapshot report or a pass-one scan and fill in the governance debt quick scan above.
2. Fix the top ten sites with owners, not for them.
3. Schedule the diff and send it to site owners.
4. Continue with [unit 10 on findability and search](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-search-findability/), because the same permissions decide what people find, and read the [unit 11 article on SharePoint Advanced Management](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/) and the [unit 18 article on Copilot security and permissions](https://www.m365.fm/learn/course/m365-administration-professional/copilot-security-permissions/).

Related reading on m365.fm: [SharePoint permissions audit: a step-by-step checklist](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-permissions-audit-checklist/), [Permission drift: how access grows over time](https://www.m365.fm/community/u/mirko-p/blog/permission-drift-how-access-grows-over-time/), [Permission inheritance: why breaking it creates debt](https://www.m365.fm/community/u/mirko-p/blog/permission-inheritance-why-breaking-it-creates-debt/), ["Everyone except external users": the permission that exposes more than you think](https://www.m365.fm/community/u/mirko-p/blog/everyone-except-external-users-the-permission-that-exposes-more-than-you-think/), [SharePoint unique permissions limit](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-unique-permissions-limit-guide/) and the glossary entry [governance debt](https://www.m365.fm/entity/governance-debt/). The full course is on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. SharePoint limits (last updated October 6, 2026). Microsoft Learn (service description). https://learn.microsoft.com/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits (S)
2. Avoid getting throttled or blocked in SharePoint Online (last updated August 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/dev/general-development/how-to-avoid-getting-throttled-or-blocked-in-sharepoint-online (S)
3. Register an Entra ID Application to use with PnP PowerShell. PnP PowerShell documentation. https://pnp.github.io/powershell/articles/registerapplication.html (S)
4. Determine the permissions a cmdlet needs. PnP PowerShell documentation. https://pnp.github.io/powershell/articles/determinepermissions.html (S)
5. Using PnP PowerShell in Azure Automation runbooks. PnP PowerShell documentation. https://pnp.github.io/powershell/articles/azureautomationrunbook.html (S)
6. List sharing permissions on a driveItem (last updated July 5, 2025). Microsoft Graph documentation, Microsoft Learn. https://learn.microsoft.com/en-us/graph/api/driveitem-list-permissions?view=graph-rest-1.0 (S)
7. Overview of Selected permissions in OneDrive and SharePoint (last updated November 7, 2024). Microsoft Learn. https://learn.microsoft.com/graph/permissions-selected-overview (S)
8. Data access governance reports for SharePoint sites (last updated July 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/SharePoint/data-access-governance-reports (S)
9. Get your organization's site permissions baseline with the snapshot report (last updated July 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/data-access-governance-site-permissions-report (S)
10. Initiate site access reviews for data access governance reports (last updated July 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/site-access-review (S)
11. SharePoint Advanced Management licensing (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-licensing (S)
12. Connector classification (Power Platform data policies) (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/dlp-connector-classification (S)
13. Get-PnPList cmdlet reference. PnP PowerShell documentation. https://pnp.github.io/powershell/cmdlets/Get-PnPList.html (S)

Competitor pages read for the competitive analysis (not cited in the article): syskit.com "SharePoint permissions audit" (S), orchestry.com "How to run a SharePoint permissions audit" (S).

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 9 "Permission audits and governance debt". Videos: ErwHNxsj1Nc "SharePoint Online Permission Auditing at Scale" (approach current; runtime and identity advice updated), CdOrHNDx-m4 "Microsoft 365 Governance Debt" (general guidance, not Microsoft documentation).
- Boundaries: SharePoint Advanced Management configuration in depth is unit 11; Graph app permission audit is unit 3; Copilot permission risks are unit 18; findability is unit 10. This article only links to them.
- Deviation from the big guide `microsoft-365-administration-guide.md` (Unit 9): added data access governance reports, site access reviews and SAM licensing via Copilot [8][9][10][11]; managed identity and PowerShell 7.6 runtime [5]; least-privilege `Files.Read.All` for driveItem permissions [6]; `inheritedFrom` handling [6]. The guide's "Sites.Selected" and throttling facts were re-verified [2][7].
- The PowerShell sketch was written for this article and not executed in a tenant. `Get-PnPList -Includes HasUniqueRoleAssignments` matches example 5 of the Get-PnPList reference [13]. Test before publication.
- Our recommendation, not from a source: the seven-step pipeline shape, the flattened schema, the permission rules, the quick scan and both worked examples (illustrative numbers; arithmetic checked: 40,000 × 5 = 200,000; 200,000 ÷ 1,250 = 160; 400,000 × 5 = 2,000,000 > 1,200,000).
- PnP documentation pages [3][4][5] show no last-updated date.
- Volatile: throttling limits [2], SAM licensing [11], DAG report limits [8][9][10], PnP runtime support [5]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 9 section of `microsoft-365-administration-guide.md`, the English video summaries of ErwHNxsj1Nc and CdOrHNDx-m4 and 12 sources opened today (Microsoft Learn first, PnP docs for PnP-specific facts).
- Re-verified: unique permission limits [1], resource units and per-app limits [2], PnP mandatory app registration [3], connector classification [12]. New: [4] to [11].
- Internal links checked in repo data: course page (3x), units 3, 8, 10, 11, 18; blog posts sharepoint-permissions-audit-checklist, permission-drift-how-access-grows-over-time, permission-inheritance-why-breaking-it-creates-debt, everyone-except-external-users-the-permission-that-exposes-more-than-you-think, sharepoint-unique-permissions-limit-guide (all `status: approved`, `publish: true`); entity governance-debt and mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4,346.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- `Get-PnPList -Includes HasUniqueRoleAssignments`: matches example 5 of the Get-PnPList reference; new source [13], editorial note updated.
- SAM licensing [11]: Copilot license gives a subset of SAM features (permission state reports and site access review included; restricted site creation by apps needs SAM Plan 1); wording "subset" added.
- DAG reports [8]: E5 without SAM gets no snapshot reports or remedial actions, activity reports up to 10,000 sites, 28-day window, quarterly/monthly cadence, 21Vianet excluded. Confirmed, no change.
- Word count (`wc -w`, H1 to end of conclusion): 4,369.
- No exam codes, no em dashes, no YouTube links added.

### Round B: critic/SEO/expert 2026-12-04
- Fixed the meta description character count in the SEO table (150, not 151).
- Checked: Updated/reading time line and About box (unit 9 of 20) present; short answer covers the search intent; meta title 50 characters; FAQ 7 questions; course page linked 2x; prev (unit 8) and next (unit 10) links correct; data access governance stays here, search-side controls stay in unit 10.
- Word count (`wc -w`, H1 to end of conclusion): 4,369. No change.
- No exam codes, no em dashes, no YouTube links.
