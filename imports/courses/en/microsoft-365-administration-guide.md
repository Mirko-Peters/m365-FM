# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft 365 Administration Guide: Licensing to Search (55 characters; alternative: "Microsoft 365 Admin Guide: Licensing, Access, Devices", 53 characters) |
| Meta description | Microsoft 365 administration guide for 2026: licensing, CSP, Graph permissions, Conditional Access, Intune, mail flow, OneDrive, Teams and search. (146 characters) |
| Slug | `/learn/course/m365-administration-professional/microsoft-365-administration-guide/` (published URL: https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-administration-guide/; English only). Course page: https://www.m365.fm/learn/course/m365-administration-professional/ |
| Main keyword | Microsoft 365 administration (variants: Microsoft 365 administration guide, Microsoft 365 admin guide, how to manage a Microsoft 365 tenant) |
| Secondary keywords | Microsoft 365 licensing, group-based licensing, inactive licenses, new commerce experience (NCE), Cloud Solution Provider (CSP), Microsoft 365 Lighthouse, GDAP, Partner Center benefits, Microsoft Graph PowerShell, Graph API permissions, Sites.Selected, Conditional Access policies, report-only mode, break-glass account, AADSTS53003, security defaults, VPN split tunneling Microsoft 365, Intune compliance policy, Intune app protection policy, mail flow rules, transport rules limits, OneDrive deleted user retention, unlicensed OneDrive accounts, Teams policy precedence, Viva Engage vs Teams, Viva Learning, Loop workspaces admin, Microsoft Places, SharePoint permission audit, PnP PowerShell, governance debt, SharePoint search reindex, Viva Topics retirement |
| Search intent | Informational and practical ("how do I run a Microsoft 365 tenant well, in which order, with which tools"). Secondary: training intent (free admin course, certificate) and commercial investigation (which license, CSP or direct). Audience: Microsoft 365 admins in small and mid-sized organizations, MSP technicians, IT generalists who inherited a tenant, and people preparing for an admin role |
| Target word count | 9,000 to 12,000 words (longest English competitor found on google.com: about 4,000 words). Actual H1 to end of "Conclusion and next steps" incl. tables, glossary and FAQ (`wc -w`): 11,605 (after critic/SEO/expert review, December 4, 2026) |
| Language version | US English (`en-US`). New article, no German version yet: self-referencing canonical, no hreflang pair |

# Competitive analysis (google.com SERP, December 2026)

Analyzed on December 4, 2026: English results for "Microsoft 365 administration guide 2026", "Microsoft 365 admin guide best practices checklist tenant administration" and "Microsoft 365 administration complete guide for admins". NEURONwriter was not used for this draft, so the SERP was taken from web search results and each page was fetched and read. Word counts are estimates of the main text without navigation, footer and promotional blocks.

| Page (URL) | approx. words | Strengths | Gaps |
|---|---|---|---|
| coreview.com/blog/the-definitive-guide-to-microsoft-365-tenant-administration-management | 4,000 | broad tenant topics, seven-step setup sequence, short FAQ; updated July 14, 2025 | heavy vendor promotion; licensing only as "right-size through audits"; Conditional Access without report-only or break-glass guidance; no PowerShell; reverses the Intune naming history and still says "Microsoft Flow" |
| learn.microsoft.com/microsoft-365/admin/admin-overview | under 2,000 | official; maps every admin center menu; Targeted release steps | navigation help only: no licensing strategy, no Conditional Access, no Intune, no PowerShell, no audit procedure |
| techtarget.com "How to avoid Microsoft 365 management pitfalls" | 1,300–1,500 | hybrid identity context, group-based licensing, mailbox permission types | published April 2024; no Conditional Access or MFA; PowerShell and Graph named but no commands; "compliance center" navigation outdated |
| blog.apps4.pro "Microsoft 365 security best practices: admin checklist" | 1,200 | clear five-step security structure (identity, email, sharing, devices, monitoring); June 2026 | no licensing, CSP, Lighthouse, Graph app permissions, mail flow rules, OneDrive lifecycle, Loop or search; few configuration paths; product promotion |
| tmaestrini.github.io "Mastering Microsoft 365 administration: the checklist" | 500 | checklist by admin surface (Entra, admin center, Power Platform) | conference session outline from May 2024; no how-to, no priorities, typos in cmdlet names |
| microsoft.com "Microsoft 365 administration" (business marketing page) | not fetched | ranks first for the head term | product page, not a guide |
| netwrix.com "Microsoft 365 tutorial" | not fetched | ranks for "complete guide" | page returned a server error twice; not assessed |

**Questions people ask (collected from the pages above, Microsoft Learn FAQs and the course comments):** How do I find unused Microsoft 365 licenses? Can I cancel Microsoft 365 licenses bought through CSP? Is Microsoft 365 Lighthouse free? What is GDAP and how long does it last? Should I use delegated or application permissions in Graph? Is the MSOnline module still working? Which Conditional Access policies should I create first? What does AADSTS53003 mean? Do I still need a VPN for Microsoft 365? What is the difference between Intune MDM and app protection? How many mail flow rules can I create? What happens to a OneDrive when the user leaves? Viva Engage or Teams? Who can create Loop workspaces? How do I audit SharePoint permissions for every site? Why can't people find files in SharePoint? What replaced Viva Topics?

**How this article beats the competition:** No page in the results covers the admin job from purchase to findability in one place. The competitors stop at security checklists or admin center navigation. None reflects what changed in 2026: the July 1, 2026 list price changes and new E3/E5 contents, the Places license expansion of April 1, 2026, the unlicensed OneDrive archive and billing rules, mandatory MFA for admin portals and Azure tools, and the retirement of MSOnline, the PnP Management Shell app and Viva Topics. This guide follows the first ten units of the free m365.fm course, gives admin center paths and PowerShell snippets where they are stable, and adds three worked examples, common mistakes, honest limits, a glossary and 16 FAQs. Every product claim cites Microsoft documentation checked on December 4, 2026, and volatile facts carry "as of December 2026".

---

# Microsoft 365 Administration Guide: Licensing, Access, Devices, Collaboration and Search

*Updated: December 2026 · Reading time: about 45 minutes (quick start: short answer, "Key takeaways" and the checklists in each unit)*

> **Short answer:** Microsoft 365 administration means keeping five things in order: who pays for which license, who can sign in and from where, which devices and apps may hold company data, where mail and files flow, and whether people can find what they are allowed to see. Start with license hygiene and least-privilege admin roles. Then protect sign-ins with Conditional Access, protect data on phones with Intune, and audit permissions before you invest in search or Copilot. Most work can be done in the admin centers. Repeated work belongs in PowerShell with Microsoft Graph and tightly scoped permissions [3][15][16][22].

> **Key takeaways**
> - Overspending on Microsoft 365 is usually an assignment problem, not a price problem. Use group-based licensing, check `lastSuccessfulSignInDateTime` and usage reports, and reclaim seats before renewal. New commerce subscriptions can only be cancelled within seven calendar days of purchase [3][4][7].
> - US list prices changed on July 1, 2026. As of December 2026, Microsoft 365 E3 costs $39.00 (was $36.00) and E5 $60.00 (was $57.00). Business Premium stayed at $22.00 [1].
> - Partners manage customers with least-privilege GDAP relationships (two years maximum, Global Administrator cannot auto-extend) and Microsoft 365 Lighthouse, which is free for CSP partners and covers tenants with up to 2,500 licensed users [10][11][13].
> - The MSOnline module was retired on May 30, 2025. Use Microsoft Graph PowerShell or Microsoft Entra PowerShell. Prefer delegated permissions and `Sites.Selected` over tenant-wide application permissions [16][18][19].
> - Build Conditional Access (Microsoft Entra ID P1) in report-only mode first, keep two emergency access accounts with passkeys, and read the Conditional Access tab in the sign-in log before you change a policy [22][24][25].
> - App protection policies protect work data in apps on personal phones without enrolling the device. Change "Mark devices with no compliance policy assigned as" to Not compliant when you use device compliance in Conditional Access [29][30].
> - Unlicensed OneDrive accounts become read-only after 60 days and are archived after 93 days. Reactivation and storage cost money [35].
> - Permission audits at scale need app-only authentication, throttling-aware code and a simple rule: grant to groups, not to people [46][47][48].
> - Viva Topics was retired in February 2025. Findability now depends on clean SharePoint pages, metadata and permissions [50].

> **About the course:** This guide is the written companion to the first ten units of **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with 20 learning units, a final test and a certificate from M365.FM. Units 11 to 20 (SharePoint Advanced Management, SharePoint Premium, information architecture, Purview, backup and Copilot administration) are covered in the second article, the [Microsoft 365 governance guide](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-governance-guide/). The course is our own program. It is not a Microsoft certification and is not linked to any Microsoft exam.

## Table of contents

1. [Unit 1: Licensing and CSP](#unit-1-licensing-and-csp)
2. [Unit 2: Lighthouse and Partner Center](#unit-2-lighthouse-and-partner-center)
3. [Unit 3: PowerShell and Graph permissions](#unit-3-powershell-and-graph-permissions)
4. [Unit 4: Conditional Access and sign-ins](#unit-4-conditional-access-and-sign-ins)
5. [Unit 5: Intune and app protection](#unit-5-intune-and-app-protection)
6. [Unit 6: Mail flow and OneDrive](#unit-6-mail-flow-and-onedrive)
7. [Unit 7: Teams, Viva Engage and Viva Learning](#unit-7-teams-viva-engage-and-viva-learning)
8. [Unit 8: Loop and Places](#unit-8-loop-and-places)
9. [Unit 9: Permission audits and governance debt](#unit-9-permission-audits-and-governance-debt)
10. [Unit 10: Findability and search](#unit-10-findability-and-search)
11. [Three worked examples](#three-worked-examples)
12. [Common Microsoft 365 administration mistakes](#common-microsoft-365-administration-mistakes)
13. [Limits and honest critique](#limits-and-honest-critique)
14. [Glossary: Microsoft 365 admin terms](#glossary-microsoft-365-admin-terms)
15. [FAQ: Microsoft 365 administration](#faq-microsoft-365-administration)
16. [Conclusion and next steps](#conclusion-and-next-steps)

## Unit 1: Licensing and CSP

Licensing is where Microsoft 365 administration starts, because every other unit depends on it. Conditional Access needs Microsoft Entra ID P1. Device compliance needs Intune. Archive costs for OneDrive start when a license is removed. If you do not know who holds which license and why, you cannot plan security or budget.

The long video in this unit makes one point that is worth repeating: most extra cost is not a price problem but an assignment problem. Organizations pay for seats that nobody should hold and that nobody watches. The second video explains the Cloud Solution Provider (CSP) model, which is how many small and mid-sized organizations buy.

### How a license is built

Think of a license in four layers. The video uses the same model.

| Layer | What it is | Example | Who looks at it |
|---|---|---|---|
| Product (SKU) | What you buy, with a name, price and quantity | Microsoft 365 E3, Business Premium, F3 | Finance |
| Service plans | The services inside a SKU that you can switch on or off | Exchange Online, SharePoint, Teams, Intune | Admins |
| Add-ons | Extra products on top of a suite | Microsoft 365 Copilot, Teams Premium | Finance and project owners |
| Assignments | Which user holds which product, directly or through a group | "Priya has E3 through the group Lic-Knowledge-Workers" | Admins and auditors |

When someone says "Joe has E3", they describe only the top layer. The cost problems sit in the bottom layer.

### Prices as of December 2026

Microsoft changed commercial list prices on July 1, 2026 [1]. The table shows US list prices for the versions with Teams.

| Plan | Before July 1, 2026 | From July 1, 2026 |
|---|---|---|
| Microsoft 365 Business Basic | $6.00 | $7.00 |
| Microsoft 365 Business Standard | $12.50 | $14.00 |
| Microsoft 365 Business Premium | $22.00 | $22.00 |
| Office 365 E3 | $23.00 | $26.00 |
| Microsoft 365 E3 | $36.00 | $39.00 |
| Microsoft 365 E5 | $57.00 | $60.00 |
| Microsoft 365 F1 | $2.25 | $3.00 |
| Microsoft 365 F3 | $8.00 | $10.00 |

The price change came with new contents. Microsoft announced Defender for Office 365 Plan 1 for Office 365 E3 and Microsoft 365 E3, Intune Remote Help, Advanced Analytics and Intune Plan 2 for Microsoft 365 E3 and E5, and Endpoint Privilege Management, Enterprise Application Management and Cloud PKI for E5. Security Copilot is coming to all Microsoft 365 E5 customers [2]. Check whether you still pay for add-ons that the suite now includes. That is often the fastest saving after a price change.

### Group-based licensing

Direct assignment, one user at a time, does not scale and leaves no reason behind a license. Group-based licensing fixes both. You assign a license to a security group, a mail-enabled group or a Microsoft 365 group on the **Licenses** page in the Microsoft 365 admin center, and members get it automatically [3]. You can switch individual service plans off with **Turn apps and services on or off** [3].

Know the limits before you design groups [3]:

- Every user who benefits needs a license that includes group-based licensing, such as Microsoft Entra ID P1, Microsoft 365 Business Premium or Office 365 E3 and above.
- You need at least the Groups Administrator, License Administrator or User Administrator role.
- You can assign licenses to at most 20 groups at a time.
- Nested groups are not supported. Only members of the first-level group receive licenses.
- Users without a usage location inherit the tenant location.

**Design choice: group per SKU or group per persona?** A group per SKU ("Lic-E3") mirrors what finance buys and is easy to report on. A group per persona ("Frontline-Retail", "Knowledge-Worker-Sales") carries the reason for the license. Our recommendation: use persona groups as dynamic groups built from HR attributes (dynamic membership also needs Entra ID P1), and give each persona group the SKUs it needs. Keep one "Lic-Exceptions" group with an owner and an expiry review. This way a mover changes persona and the license follows.

**Migration from direct to group assignment** starts with an inventory. Each user's license assignment state shows whether a license came from a group or was assigned directly. Filter for the direct ones, add those users to the right group, confirm the group license is active, then remove the direct assignment. Never remove the direct license first, or users lose access for the time in between.

### Finding inactive licenses

"Inactive" has two meanings, and you need both:

1. **Sign-in activity:** Did the account authenticate at all? Microsoft Entra ID stores `lastSuccessfulSignInDateTime` on the user object. Microsoft recommends this property over `lastSignInDateTime`, because the latter also records failed attempts [5]. Reading it through Graph needs Entra ID P1 or P2 and the permissions AuditLog.Read.All and User.Read.All [4]. The property became available on December 1, 2023 and is not backfilled [5].
2. **Workload activity:** Did the person actually use Exchange, SharePoint, OneDrive or Teams? That comes from usage reports in the Microsoft 365 admin center under **Reports > Usage**, for the last 7, 30, 90 or 180 days [6]. By default, reports hide user names. To show them, go to **Settings > Org settings > Services > Reports** and select **Display concealed user, group, and site names in all reports**. That change is logged in the Purview audit log [6].

Microsoft calls a window of 90 to 180 days reasonable for inactive accounts in many organizations [4]. This script lists licensed users without a successful sign-in in the last 90 days:

```powershell
Connect-MgGraph -Scopes "User.Read.All","AuditLog.Read.All"
$cutoff = (Get-Date).AddDays(-90)

Get-MgUser -All -Property "displayName,userPrincipalName,accountEnabled,assignedLicenses,signInActivity" |
  Where-Object {
    $_.AssignedLicenses.Count -gt 0 -and (
      -not $_.SignInActivity.LastSuccessfulSignInDateTime -or
      $_.SignInActivity.LastSuccessfulSignInDateTime -lt $cutoff)
  } |
  Select-Object DisplayName, UserPrincipalName, AccountEnabled,
    @{n = "LastSuccessfulSignIn"; e = { $_.SignInActivity.LastSuccessfulSignInDateTime }} |
  Export-Csv .\inactive-licensed-users.csv -NoTypeInformation
```

An empty value does not always mean "never used". It can mean the account has not signed in since the property started recording. Cross-check with the usage reports before you act.

### The five patterns of license waste

The video names five recurring shapes of waste. They are a good checklist for your first audit:

- [ ] **Orphans:** licenses on people who left. The account is still there, the license is still assigned.
- [ ] **Shelf seats:** purchased but never assigned. Compare purchased and consumed units per SKU (`Get-MgSubscribedSku`).
- [ ] **Over-tiering:** E5 for people who use E3 features, or E3 for frontline staff who need F3.
- [ ] **Duplicate add-ons:** a standalone product bought before the suite included it (see the July 2026 changes above).
- [ ] **Shared and service accounts with user licenses:** some need a license, many do not. A shared mailbox needs no license up to 50 GB unless it needs an archive or a hold. Check each one.

### Reclaim without breaking things

A license removal is one click in the admin center. On the other side of that click is a person who might need a file on Monday. Use four steps: **notify, wait, remove, retain**.

1. **Notify** the user and the manager with a date and a reply option.
2. **Wait** a fixed period, such as 14 days.
3. **Remove** the license, ideally by removing the user from the license group.
4. **Retain** data deliberately. Mailbox data is deleted 30 days after the Exchange Online license is removed and cannot be recovered [54], so convert the mailbox to a shared mailbox or place it on hold first if you need it. Removing a license does not start the OneDrive cleanup, but unlicensed OneDrive accounts become read-only after 60 days and are archived after 93 days, with fees to reactivate or keep them [34][35]. Unit 6 covers this in detail.

### CSP, NCE and renewal

The licensing video describes three ways to buy. An Enterprise Agreement is a direct multi-year contract, usually for large organizations. The Microsoft Customer Agreement is the newer direct model. CSP means you buy through a partner. The CSP program has two sales models: indirect resellers buy through a distributor, and direct-bill partners buy from Microsoft and "sell to, bill, manage, and support their customers autonomously" [9]. Direct-bill partners need, among other things, at least USD one million in trailing 12-month CSP revenue and a paid Microsoft support plan [9].

Most CSP license subscriptions run under the new commerce experience (NCE). It supports monthly, annual and three-year terms and lets you schedule changes that take effect at the end of a term [8]. The rule that costs money: you get a prorated refund only "within seven calendar days of purchase" [7]. After that window, you are committed until the term ends. Two practical consequences:

- Buy annual terms for your stable base and monthly terms for seasonal or uncertain seats. Monthly terms carry a price premium (around 20 percent over the annual term), so keep them for seats you really expect to drop.
- Do the reclaim work before you receive the renewal quote. If you clean up after the quote, the quote is already wrong.

**Governance rule:** decide who may buy, not only who may assign. Self-service purchases and trials create licenses that nobody planned. The License Administrator role lets people assign licenses and reprocess group-based licensing without broader rights [15].

## Unit 2: Lighthouse and Partner Center

This unit is for managed service providers (MSPs) and for customers who want to understand what their partner can see and do. A partner who runs 50 small tenants cannot open 50 admin centers every morning. Microsoft 365 Lighthouse gives one view across customers, and Partner Center is where the partner relationship, billing and benefits live.

### What Lighthouse is and who can use it

Lighthouse is a multi-tenant portal for partners in the CSP program, both indirect resellers and direct-bill partners. Customers do not need to enroll in CSP [10]. There is no extra cost for using it [11]. The video describes it well as a control room, not a workshop: you spot problems and apply standard fixes there, but deep configuration still happens in each tenant.

For full functionality, a customer tenant must meet these conditions [10]:

| Requirement | Detail |
|---|---|
| Delegated access | GDAP or DAP must be set up for the partner. An indirect reseller relationship is no longer required |
| Subscription | At least one Enterprise, Business, Frontline or Education subscription of Microsoft 365, Office 365, Exchange Online, Windows 365 Business or Defender for Business |
| Size | No more than 2,500 licensed users |
| Region | Same geographic region as the partner (Americas, European Union, or Asia plus Australia) |

Tenants that miss these rules get only a limited set of features, such as GDAP management, user search and service health [10]. Some views need more: device views need Intune enrollment and compliance policies, risky-user and MFA reports need Entra ID P1 or later, and threat views need Defender Antivirus on Intune-enrolled devices [10].

Timing matters for expectations. It can take up to 48 hours for a new customer's data to appear, and changes made outside Lighthouse show up only after the next scheduled scan or a manual detection run [11].

### GDAP: least privilege for partners

Granular delegated admin privileges (GDAP) replace the old all-or-nothing delegated admin model. With GDAP, the customer explicitly grants specific roles for a limited time, and new customer relationships no longer get Global Administrator through DAP by default [12][13]. Key rules from the GDAP FAQ [13]:

- The maximum relationship duration is two years.
- Auto-extend adds six months at a time. Customer consent is not needed to turn it on.
- A relationship that includes the Global Administrator role cannot auto-extend.
- Since September 25, 2023, Microsoft no longer grants DAP for new customers.

There is a limit of 100 security groups per customer [12].

**A practical GDAP role design for an MSP:**

| Partner security group | Entra roles | Who |
|---|---|---|
| L1-Helpdesk | Helpdesk Administrator, Service Support Administrator | first-line technicians |
| L2-Workloads | Exchange Administrator, SharePoint Administrator, Teams Administrator, Intune Administrator | second-line technicians |
| Security-Ops | Security Reader, Security Operator | security analysts |
| Licensing | License Administrator, Billing Administrator | account managers |
| Break-fix-GA | Global Administrator, in a separate short relationship without auto-extend | requested per incident with the customer |

Keep Global Administrator out of the standing relationship: a relationship that contains it cannot auto-extend [13]. Microsoft also advises against replacing Global Administrator with "all possible Microsoft Entra roles" [13]. Start small and add a role when a ticket proves the need.

### Partner Center and benefits

Partner Center is the single portal for program membership, customer relationships, billing and support. The video points out one setup trap worth knowing: if the partner organization signs up with a domain that already exists as an unmanaged ("viral") tenant created through self-service sign-ups, setup gets complicated. Check that first.

Benefits packages give partners licenses for their own use, Azure credits and support. As of December 2026, Microsoft lists three packages [14]:

| Package | Azure credits per year | Examples of product licenses | Support |
|---|---|---|---|
| Partner Launch Benefits | $700 | 5 Microsoft 365 Business Premium (no Teams), 1 Microsoft 365 Copilot Business, 5 Entra ID P2 | none listed |
| Partner Success Core Benefits | $2,400 | 15 Business Premium, 5 Copilot Business, 15 Entra ID P2, Windows Server | 5 advisory hours, 2 cloud support incidents |
| Partner Success Expanded Benefits | $5,000 | 35 Microsoft 365 Copilot, 25,000 Copilot Studio Credits per month, 35 users for many products | 10 advisory hours, 5 cloud support incidents |

Prices for the packages are listed only inside Partner Center [14]. The video in this unit is titled "FY26"; check the current allocations in your Benefits workspace before you plan with them.

### Daily MSP routine with Lighthouse

- [ ] Review the alerts page and the risky users view.
- [ ] Check deployment plan tasks that changed status since yesterday.
- [ ] Look at tenants with new non-compliant devices.
- [ ] Review GDAP relationships that expire in the next 30 days.
- [ ] Clone the default baseline into a custom one, so every new customer starts from the same settings.

One wording trap: "compliant" in Lighthouse means the tenant matches the baseline you chose. It does not mean that anyone passed a legal audit.

## Unit 3: PowerShell and Graph permissions

The admin centers are good for single changes. PowerShell is how you make the same change 500 times, keep a record and run it on a schedule. The first video in this unit explains why PowerShell differs from the old command prompt: commands follow a verb-noun pattern and return objects, not text, so you can filter, sort and export without parsing strings. The second video is about the other half of the job: the permissions your scripts and apps hold in Microsoft Graph.

### Which modules to use in December 2026

| Task | Module | Note |
|---|---|---|
| Users, groups, licenses, apps, reports | Microsoft Graph PowerShell (`Microsoft.Graph`) | one cmdlet per Graph API call |
| Entra tasks with simpler cmdlets | Microsoft Entra PowerShell | built on Graph PowerShell, over 90% parity with the old AzureAD module [18] |
| Exchange Online | ExchangeOnlineManagement | mail flow rules, mailboxes |
| SharePoint and OneDrive | SharePoint Online Management Shell, PnP PowerShell | tenant settings, site-level work |
| Teams | MicrosoftTeams | policies and teams |

The old MSOnline module was retired on May 30, 2025. The AzureAD module was deprecated in March 2024 and received only critical security fixes until March 30, 2025 [18]. Microsoft publishes cmdlet maps for the migration [18]. If a script still starts with `Connect-MsolService` or `Connect-AzureAD`, it is broken or will break.

### Three PowerShell habits that save time

1. **Discover instead of guessing.** `Get-Command -Noun MgUser*` finds cmdlets. `Get-Help` explains them. `Get-Member` shows which properties an object has.
2. **Filter early.** Ask Graph for the properties you need with `-Property` and filter on the server with `-Filter` where possible. Pulling every user and filtering locally is slow in large tenants.
3. **Export the evidence.** Every audit script should end with `Export-Csv` and a date in the file name.

### Delegated or application permissions

Microsoft Graph has two permission types [16]:

| | Delegated permissions | Application permissions |
|---|---|---|
| Runs as | an app on behalf of a signed-in user | the app itself, no user |
| Can reach | only what the user can reach, intersected with the granted scopes | any data covered by the permission, across the tenant |
| Who consents | the user for own data, or an admin | only an admin |
| Typical use | interactive admin scripts | scheduled jobs, background services |

Microsoft states the principle plainly: "From a least-privilege perspective, the delegated permission model is the recommended approach whenever it meets the application's requirements" [16]. Only Privileged Role Administrator and Global Administrator can consent to application permissions [16]. Be careful with broad permissions such as Directory.ReadWrite.All [16].

For interactive work, request only the scopes you need:

```powershell
Connect-MgGraph -Scopes "User.Read.All","Group.Read.All"
Get-MgContext | Select-Object Account, Scopes
```

### App-only scripts with a certificate

For scheduled jobs, use an app registration with a certificate. The connection looks like this [17]:

```powershell
Connect-MgGraph -ClientId $AppId -TenantId $TenantId -CertificateThumbprint $Thumbprint
Get-MgContext   # AuthType should show AppOnly
```

Keep the certificate in a secure store, not on a file share. Where your automation runs in Azure, a managed identity removes the certificate handling altogether. One more reason to move automation off user accounts: mandatory MFA for Azure tools does not affect workload identities such as managed identities and service principals, but a user account used as a service account must complete MFA [20].

### Sites.Selected: one site, not all sites

A script that reads one SharePoint site does not need Sites.Read.All for the whole tenant. The `Sites.Selected` scope grants nothing on its own. An admin must assign the app a role (read, write, owner or fullcontrol) on a specific site through Graph [19]. The same approach works for lists, list items, folders and files with the scopes `Lists.SelectedOperations.Selected`, `ListItems.SelectedOperations.Selected` and `Files.SelectedOperations.Selected`, in delegated and application mode [19]. Note that granting on a list or item breaks permission inheritance on that resource [19].

### Audit what your apps already hold

Most tenants have apps with more Graph rights than anyone remembers. This script lists all application permissions granted on Microsoft Graph:

```powershell
Connect-MgGraph -Scopes "Application.Read.All"
$graphSp = Get-MgServicePrincipal -Filter "appId eq '00000003-0000-0000-c000-000000000000'"

Get-MgServicePrincipalAppRoleAssignedTo -ServicePrincipalId $graphSp.Id -All |
  ForEach-Object {
    $role = $graphSp.AppRoles | Where-Object Id -eq $_.AppRoleId
    [pscustomobject]@{
      App        = $_.PrincipalDisplayName
      Permission = $role.Value
      Granted    = $_.CreatedDateTime
    }
  } | Sort-Object Permission | Export-Csv .\graph-app-permissions.csv -NoTypeInformation
```

The app ID `00000003-0000-0000-c000-000000000000` is Microsoft Graph itself [16]. Review the export with three questions:

- [ ] Does every app have an owner who can explain why it needs each permission?
- [ ] Can a `*.ReadWrite.All` permission become `*.Read.All`, or a tenant-wide scope become `Sites.Selected`?
- [ ] Is the app still used? Unused apps with high privileges are attack surface.

The script covers application permissions only. Delegated permissions that users or admins consented to are stored separately as OAuth2 permission grants; list them with `Get-MgOauth2PermissionGrant -All` and review tenant-wide grants (`ConsentType` AllPrincipals) the same way.

## Unit 4: Conditional Access and sign-ins

Passwords and a single MFA prompt are no longer enough to decide who gets in. Conditional Access evaluates signals at every sign-in, such as user, app, location, device state and risk, and then grants, blocks or asks for more [21]. The first video explains the model and three baseline policies. The second shows how Copilot in Microsoft Entra helps read sign-in logs. The third asks whether you still need a VPN for Microsoft 365.

### Security defaults or Conditional Access

Every tenant starts with one of two models [21]:

| | Security defaults | Conditional Access |
|---|---|---|
| License | none | at least Microsoft Entra ID P1 |
| Customization | on or off | fully customizable |
| Blocks legacy authentication | yes | if you create the policy |
| Fits | very small tenants without P1 | everyone with P1 or P2 (Business Premium and Microsoft 365 E3 include P1, E5 includes P2) |

Microsoft says security defaults are "probably not right" for organizations with P1 or P2 licenses, and that you must disable security defaults to use Conditional Access policies that replace them [21]. Disable them only when your replacement policies are ready, and enable those policies immediately afterward [21].

Mandatory MFA also applies regardless of your policies. Microsoft requires MFA for the Azure portal, the Entra admin center, the Intune admin center and the Microsoft 365 admin center, and, in a gradual rollout from October 1, 2025 (tenants could postpone it to July 1, 2026), for create, update and delete operations through Azure CLI, Azure PowerShell and other Azure tools [20].

### The baseline policy set

Microsoft's Conditional Access templates list a secure foundation that it recommends for all organizations [23]. Each template is created in report-only mode by default [23]:

1. Require multifactor authentication for admins
2. Securing security info registration
3. Block legacy authentication
4. Require multifactor authentication for admins accessing Microsoft admin portals
5. Require multifactor authentication for all users
6. Require multifactor authentication for Azure management
7. Require compliant or Microsoft Entra hybrid joined device or multifactor authentication for all users
8. Require compliant device

The video's "three policies for day one" (MFA for admins, MFA for all users, block legacy authentication) is the minimum. The full list is the target. The two device templates depend on Intune enrollment and compliance policies, so turn them on only after Unit 5. Policies based on sign-in risk or user risk need Microsoft Entra ID P2, which is part of Microsoft 365 E5.

### Report-only first, then enforce

Report-only mode evaluates a policy at sign-in but does not enforce it. Users are not prompted and not blocked [22]. Results appear in the sign-in log on the **Conditional Access** and **Report-only** tabs, with outcomes such as "Report-only: Failure" or "Report-only: User action required" [22]. A policy impact view shows the effect over 24 hours, 7 days or 1 month for admins with at least Security Reader [22]. The Insights and Reporting workbook needs Entra ID P1 and a Log Analytics workspace that receives sign-in logs [22].

One caveat: report-only policies that require a compliant device can prompt users on macOS, iOS and Android to pick a certificate. Exclude those platforms from report-only device policies to avoid confusion [22].

**Rollout steps:**

1. Create the emergency access accounts (next section).
2. Create each policy from a template in report-only mode.
3. Watch results for one to two weeks. Look for service accounts, shared devices and old apps.
4. Fix or exclude with a documented reason and an owner.
5. Switch to **On** one policy at a time, outside business-critical hours.

### Emergency access accounts

A broken policy can lock out every admin. Microsoft's guidance on emergency access ("break-glass") accounts [24]:

- Create two or more cloud-only accounts on the `*.onmicrosoft.com` domain.
- Use passkeys (FIDO2) as the recommended method, and use a different method than your normal admin accounts.
- Exclude them from policies that block or restrict sign-in. Report-only policies do not need the exclusion.
- Make the Global Administrator assignment active and permanent, not eligible.
- Alert on every sign-in of these accounts.
- Validate the accounts at least every 90 days and after staff changes.

### Troubleshooting a blocked sign-in

When a user reports "I can't sign in", follow Microsoft's sequence [25]:

1. Ask for the error details from the sign-in page (**More details**).
2. Open the Microsoft Entra admin center as at least Reports Reader: **Entra ID > Monitoring & health > Sign-in logs**.
3. Filter by correlation ID, user, date or "Conditional Access: Failure".
4. Open the event's **Conditional Access** tab to see which policy interrupted the sign-in.
5. Use **Troubleshoot Event** for the sign-in diagnostic, and the What If tool to simulate.

Common error codes [25]:

| Code | Meaning | Typical fix |
|---|---|---|
| AADSTS53000 | DeviceNotCompliant | check the device in Intune |
| AADSTS53002 | ApplicationUsedIsNotAnApprovedApp | use a supported client app, such as Outlook mobile |
| AADSTS53003 | BlockedByConditionalAccess | read the Conditional Access tab, check location and app conditions |
| AADSTS53004 | ProofUpBlockedDueToRisk | user risk must be remediated before MFA registration |
| AADSTS53009 | app must enforce Intune protection policies | use an app that supports app protection |

Two details save hours. First, the sign-in log shows every resource behind a sign-in, so a policy on SharePoint can block a Teams sign-in [25]. Second, give support the request ID, not the correlation ID [25].

### Copilot in Microsoft Entra

Security Copilot inside the Entra admin center answers questions such as "show sign-in logs for this user for the past 48 hours" in plain language, explores risky users and helps find gaps in access policies. There is also a Conditional Access Optimization Agent [26]. You need at least the Security Reader role and an onboarded Security Copilot workspace [26]. The video in this unit refers to study results; treat them as context, not as a promise for your tenant. As of December 2026, Microsoft says Security Copilot is coming to all Microsoft 365 E5 customers [2]. Copilot helps you read logs faster. It does not replace knowing what the Conditional Access tab means.

### Do you still need a VPN for Microsoft 365?

Sending all Microsoft 365 traffic through a corporate VPN often makes Teams and SharePoint slower. Microsoft recommends split tunneling for endpoints in the **Optimize** category. They are Microsoft-owned, have dedicated published IP addresses, include latency-sensitive Teams media and carry around 70 to 80% of Microsoft 365 traffic volume [27]. You route those IP ranges directly to the internet and keep the VPN for internal systems. Microsoft publishes the ranges through a web service and gives example scripts [27]. For users in China, Microsoft has separate guidance [27].

Split tunneling need not reduce security for Microsoft 365, because identity-based controls such as Conditional Access protect the access, not the network path. That is the Zero Trust idea behind the third video. One trap: if a Conditional Access policy trusts your VPN egress IP as a named location, Optimize traffic no longer comes from that address after the split. Review location conditions before you change routing.

## Unit 5: Intune and app protection

Conditional Access decides who gets in. Intune decides what state a device must be in, and what work apps may do with company data. Intune is a cloud service that manages Android, iOS/iPadOS, Linux, macOS, Windows and more from the Intune admin center, and every action there is backed by a Microsoft Graph call [28]. The three videos in this unit go from beginner overview to identity integration to app protection on personal phones. The second video still says "Azure AD" in places. The product is now Microsoft Entra ID; the concepts are unchanged.

### MDM or MAM: two different promises

| | Mobile device management (MDM) | Mobile application management (MAM) |
|---|---|---|
| Scope | the whole device: settings, security, apps | only work apps and the data inside them |
| Enrollment | Company Portal, Windows Autopilot, Apple Automated Device Enrollment, Android Enterprise | no enrollment needed |
| On departure | wipe the device | selective wipe of work data, personal content stays [28] |
| Typical fit | company-owned laptops and phones | personal phones (BYOD) |

You can combine both, for example an enrolled company phone with app protection on sensitive apps [28]. Intune relies on Entra ID for identities and sends the device compliance state there, where Conditional Access combines it with user, app, location and risk signals [28].

### Setup in the right order

1. **Licenses:** each managed user or device needs an Intune license; admins can manage Intune without one [28]. Intune Plan 1 is included in Microsoft 365 Business Premium, E3 and E5, not in Office 365 E3. Check which of your SKUs include Intune and which features came with the July 2026 changes [2].
2. **Enrollment:** decide per platform. Windows Autopilot for new company PCs, Apple Automated Device Enrollment for company iPhones and Macs, Android Enterprise for company Android.
3. **Compliance policies:** define what "healthy" means (encryption, OS version, password, Defender state).
4. **Tenant-wide compliance settings:** in the Intune admin center under **Endpoint security > Device compliance > Compliance policy settings** [29].
5. **Conditional Access:** require a compliant device for the apps that need it, starting in report-only.
6. **App protection:** for BYOD phones, protect the apps instead of enrolling the device.
7. **Reporting:** watch non-compliant devices weekly and fix the cause, not the symptom.

### The two compliance settings people forget

**Mark devices with no compliance policy assigned as.** The default is **Compliant**. Microsoft's words: "This security feature is off" [29]. If you use "Require device to be marked as compliant" in Conditional Access, a device that never received a policy then passes. Microsoft recommends changing the setting to **Not compliant** in that case [29].

**Compliance status validity period.** The default is 30 days, configurable from 1 to 120. A device that does not report within that period is treated as non-compliant [29]. Laptops that sit in a drawer for a month will be blocked on their first day back, which is correct but needs to be explained to the help desk.

Actions for non-compliance can send email, lock a device remotely after a set time, or retire it. Retiring removes company data and Intune management and needs explicit admin confirmation [29].

### App protection policies on personal phones

An app protection policy is a set of rules for a single app. It decides what the app may do with company data at the moment someone opens, copies or saves it [30]. It is tied to the work account, not to the device, and it does not apply when the same app is used in a personal context [30]. That is why the user sees a PIN prompt for Outlook but not for a private messenger, as the third video shows.

Typical settings [30]:

- require a PIN or biometrics before the work app opens
- restrict cut, copy and paste to other apps
- control where copies may be saved (for example only OneDrive for work)
- block jailbroken or rooted devices
- encrypt work data and allow selective wipe

Requirements: the user needs an Intune license and a Microsoft 365 license for Microsoft 365 apps, must be in a targeted group and must sign in with the work account [30]. On Android, the Company Portal app must be installed to receive policies, even without enrollment [30].

### The data protection framework

Microsoft publishes three configuration levels for app protection [31]:

| Level | Name | For whom | Key differences |
|---|---|---|---|
| 1 | Enterprise basic data protection | minimum for every enterprise device | PIN, encryption, selective wipe; data transfer still allowed |
| 2 | Enterprise enhanced data protection | most users who see sensitive data | "Send org data to other apps" only to policy-managed apps, block backup and "Save copies", minimum OS versions |
| 3 | Enterprise high data protection | high-risk users or targeted organizations | block printing, block receiving data from unmanaged apps, minimum PIN length 6, threat level checks |

Each level includes the one below. Roll out in rings: test in preproduction, then a production pilot with IT, then everyone [31]. To check what reached a phone, open `about:Intunehelp` in Microsoft Edge [31]. Pair the policies with the Conditional Access grant "Require app protection policy" [31]. The older "Require approved client app" grant was retired on June 30, 2026: policies that use it became read-only, and new policies should use only "Require app protection policy" [55]. Without that grant, a user can still open mail in an unprotected app.

**Starting point we recommend:** Level 2 for all users on iOS and Android, Level 3 for executives and finance. Level 1 alone rarely satisfies an auditor once data can be copied anywhere.

## Unit 6: Mail flow and OneDrive

This unit pairs two topics that generate many tickets: mail that behaves strangely because of a rule nobody remembers, and files that "disappeared" from OneDrive. Both come down to the same skill: knowing where something actually happens.

### Mail flow rules: what runs before the inbox

A mail flow rule (also called a transport rule) acts on messages while they are in transit, before delivery. An Outlook inbox rule acts after delivery in one mailbox [32]. That timing difference explains most confusion. Rules have conditions, exceptions and actions. Multiple conditions combine with AND, multiple exceptions with OR, and exceptions override conditions [32]. You manage them in the Exchange admin center under **Mail flow > Rules** or with `New-TransportRule`, `Enable-TransportRule` and `Disable-TransportRule` [32].

**Order matters.** Rules run in the order shown in the list. Priority 0 is the highest [32]. If a matching rule has "Stop processing more rules", the rules below it never run for that message [32]. A rule written two years ago can therefore win over the one you added this morning.

**Changes are not instant and not versioned.** A new or edited rule can take up to 30 minutes to apply. Rule history is not kept, so you cannot roll back [32]. Export your rules before you change them: a readable CSV for review and the full rule collection as XML for recovery.

```powershell
Connect-ExchangeOnline
Get-TransportRule | Select-Object Name, Priority, State, Mode, Comments |
  Export-Csv ".\transport-rules-$(Get-Date -Format yyyyMMdd).csv" -NoTypeInformation

$file = Export-TransportRuleCollection
[System.IO.File]::WriteAllBytes("$PWD\transport-rules-$(Get-Date -Format yyyyMMdd).xml", $file.FileData)
```

**Warning:** `Import-TransportRuleCollection` restores from that XML, but it replaces every existing rule in the organization, including rules added since the export. Use it only for a full rollback, and prefer re-creating a single rule by hand.

**Test before you enforce.** Rules can run in test mode with or without Policy Tips, so you can see matches without affecting delivery [32]. In PowerShell that is the `-Mode` parameter with `Audit` or `AuditAndNotify`, then `Enforce`.

### Limits that bite in busy tenants

These limits apply to every plan [33]:

| Limit | Value |
|---|---|
| Transport rules per organization | 300 |
| Size of one rule | 8 KB |
| All regular expressions and word lists across all rules | 20 KB |
| Recipients added to a message by all rules | 100 |
| Forwardee limit | 10 recipients |
| Redirections per message | 1 |
| Recipient rate limit per mailbox | 10,000 recipients per day |

Two warnings from Microsoft: do not bypass filtering for all internal messages, because a compromised account could then send malicious content freely, and remember that a rule with no conditions applies to every message [32]. System messages such as NDRs are not processed by mail flow rules [32].

**Mail flow rule hygiene checklist:**

- [ ] Every rule has a comment with owner, ticket and purpose.
- [ ] No rule older than two years without review.
- [ ] No "stop processing" rule above security rules (disclaimers, encryption, external tagging).
- [ ] Rules that bypass spam filtering are scoped to specific, authenticated senders.
- [ ] A dated export exists before every change.

### OneDrive: two products with one name

The OneDrive video starts with the most common panic: the files are not gone, the user is signed in to the wrong OneDrive. OneDrive (personal) and OneDrive for work or school are separate accounts that look similar. Checking which account the sync client uses solves a surprising number of tickets.

For real deletions, the safety nets are generous. Users of work or school accounts can restore files deleted within the last 93 days by default, and Microsoft 365 subscribers can roll the whole OneDrive back to any point in the last 30 days [37]. Personal accounts keep deleted files for 30 days [37].

### What happens when a user leaves

This is the part admins get wrong, and it now costs money:

1. **License removal does not start the cleanup.** The OneDrive retention period begins only when the account is deleted from Entra ID. Blocking sign-in or removing the license does not start it [34].
2. **Manager access.** By default, the manager gets access to the OneDrive of a deleted user. If no manager or secondary owner is set, nobody gets access and nobody is warned [34].
3. **Retention for deleted users.** The default is 30 days. Change it in the SharePoint admin center or with `Set-SPOTenant -OrphanedPersonalSitesRetentionPeriod` [34]. After that, the OneDrive goes to the site collection recycle bin for 93 days [34].
4. **Unlicensed accounts.** OneDrive accounts without a license become read-only after 60 days and are archived after 93 days [35]. Reactivation costs $0.60 per GB, and storing unlicensed accounts beyond 93 days costs $0.05 per GB per month once billing is enabled. Since July 1, 2026, a cumulative 365-day nonpayment clock applies [35]. These rules do not apply to EDU, GCC or DoD customers [35].
5. **Retention policies win.** Purview retention policies and eDiscovery holds take precedence over the standard OneDrive deletion process [34].

Find unlicensed accounts in the SharePoint admin center under **Reports > OneDrive accounts** [35]. Our rule of thumb: decide within 30 days of departure whether content moves to a team site, gets retained by policy, or gets deleted. Leaving it unlicensed is the expensive non-decision. Retention and backup strategy are covered in the [second course article](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-governance-guide/).

### Known Folder Move

Known Folder Move redirects Desktop, Documents, Pictures, Screenshots and Camera Roll into OneDrive [36]. Use the policy "Silently move Windows known folders to OneDrive" together with the prompt policy as a fallback, and "Prevent users from turning off Known Folder Move" once it works [36]. For existing devices, Microsoft recommends no more than 1,000 devices a day and 4,000 a week for the silent policy, to avoid network overload [36].

## Unit 7: Teams, Viva Engage and Viva Learning

This unit is about choosing the right place for a conversation and managing those places. The first video compares Viva Engage and Teams. The second explains Viva Learning. For an admin, the core work is policies in Teams and licensing in Viva.

### Teams or Viva Engage?

A useful rule of thumb from the video: Teams is for people who work together on the same deliverables. Viva Engage is for people who share an interest, a role or a company, but not a project.

| Need | Teams | Viva Engage |
|---|---|---|
| Daily project work, files, meetings | yes | no |
| Company-wide announcements with discussion | possible, but noisy | storylines and announcements |
| Communities of practice across departments | channels get crowded | communities |
| Leadership Q&A | meeting or town hall | AMAs and Leadership Corner (premium) |
| Campaigns and engagement analytics | no | yes (premium) |

Viva Engage was previously Yammer. The admin role in Entra ID is still called Yammer Administrator in places [38]. Core Viva Engage comes with Microsoft 365. Premium features such as Leadership Corner, AMAs, storyline announcements, delegation, analytics and campaigns need Microsoft Viva Suite or Viva Employee Communications and Communities [38]. Most settings live in the Engage admin center. The Microsoft 365 admin center handles initial setup, admin role assignment and pinning Viva Engage in Teams [38]. Viva Engage integrates into Teams, so users do not need a separate app [41].

### Teams policies: how precedence works

Every user has exactly one effective policy per policy type. Teams resolves it in this order [40]:

1. **Direct assignment** to the user (individually or by batch) wins.
2. **Group assignment** applies if there is no direct assignment. If the user is in several groups, the group with the highest ranking for that policy type wins.
3. **Global (Org-wide default)** applies if neither of the above exists.

Microsoft recommends setting the Global policies first [40]. A common cause of "the new policy doesn't work for Anna" is an old direct assignment. You can remove direct assignments in bulk [40].

**Teams admin checklist:**

- [ ] Set Global defaults for meetings, messaging, apps and external access first.
- [ ] Use group assignment for exceptions, with a ranking documented.
- [ ] Remove direct assignments that were set during a pilot.
- [ ] Review which apps users may install and who can consent.
- [ ] Decide guest and external access per business need, not per request.

### Viva Learning

Viva Learning collects training from Microsoft Learn, LinkedIn Learning, SharePoint and other providers into one catalog in Teams. Viva Learning in Microsoft 365 includes SharePoint content, Microsoft Learn, Microsoft 365 courses and a selection of LinkedIn Learning courses [39]. As of December 2026, the paid Viva Learning license costs $4.00 per user per month (annual commitment) and adds external content sources and learning management systems, learning paths and academies, assignment syncing and tracking. Viva Suite costs $12.00 per user per month [39].

For admins, the practical step is the SharePoint source. Create one curated SharePoint folder for internal training, give it an owner, and let Viva Learning surface it. Without curation, the catalog fills with outdated slides. The m365.fm courses, including this one, are videos that can sit in such a catalog as links.

## Unit 8: Loop and Places

Loop changes where collaborative content is stored. Places changes how office space is booked. Both look like user features, and both create admin decisions.

### Loop: components, workspaces and storage

Loop components are live pieces of content (tables, lists, notes) that stay in sync wherever they are pasted, in Teams, Outlook or Word. Loop workspaces collect pages and components for a project. The video shows workspaces created from Teams with tasks synced to Planner and To Do.

Admin facts [42][43]:

- **Licensing:** Loop components need a OneDrive or SharePoint license. Loop workspaces need the "Loop with workspaces" service plan. Full features such as @mentions and workspace sharing need an Exchange Online mailbox.
- **Storage:** components create `.loop` files in OneDrive, SharePoint or SharePoint Embedded, and storage counts against the SharePoint quota. Loop My workspace shares one user-owned SharePoint Embedded container with Copilot Pages and Copilot Notebooks.
- **Creation control:** the Cloud Policy setting **Create Loop workspaces in Loop** at config.office.com under **Customization > Policy Management**, scoped to all users or a group. The admin center shortcut under **Org settings > Services > Loop** sets it for the whole tenant.
- **Teams:** Loop components in Teams are controlled tenant-wide with `Set-SPOTenant -IsLoopEnabled`.
- **Propagation:** policy changes take up to 90 minutes if earlier configurations exist, up to 24 hours otherwise.
- **Existing content:** the controls do not restrict access to Loop files or workspaces that already exist. Use Information Barriers or Conditional Access for that.

To stop the personal SharePoint Embedded container from being created, you must disable both the Loop workspace policy and "Create and view Copilot Pages and Copilot Notebooks" for the same user [42]. Disabling one is not enough.

**Decision guide:**

| Content | Best place |
|---|---|
| A live checklist in a meeting chat | Loop component |
| A short-lived project space with pages and tasks | Loop workspace |
| A final document, a record, anything with retention needs | SharePoint library |
| Ongoing team conversation | Teams channel |

The Microsoft documentation lists Purview capabilities for Loop separately. Before a regulated department moves to Loop workspaces, check that summary with your compliance team. Retention and eDiscovery design are part of the [governance guide](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-governance-guide/).

### Microsoft Places

Places is a workplace app embedded in Teams and Outlook. It supports work plans, desk booking, room finding and occupancy insights [44]. Most Places features depend on a complete hierarchy of buildings, floors, rooms, workspaces and desks [44]. Plan that data model before you announce the feature, because a half-filled map is worse than none.

Licensing changed in 2026. Since April 1, 2026, Places end-user features such as Places Finder and Places Explorer are available on licenses that include calendar access in Outlook and Teams, for example Microsoft 365 E3, E5 and Business Premium [45]. The renamed Teams Shared Space license covers up to four desks per license [45]. The video in this unit predates that change. Check the current license table before you budget for Teams Premium only for Places.

**Places rollout steps:**

1. Clean up room mailboxes: consistent names, capacity, building and floor.
2. Build the building and floor hierarchy and add desks.
3. Pilot work plans with one department.
4. Turn on check-in where rooms are often booked and empty.
5. Review occupancy insights after eight weeks and adjust space, not only bookings.

## Unit 9: Permission audits and governance debt

Permissions grow quietly. A file shared with a person, a broken inheritance for one folder, a group nobody owns. Each step is reasonable. Together they become governance debt: work you postponed that now limits what you can safely do, including Copilot. The first video in this unit shows a scalable permission audit with PnP PowerShell, Graph and Azure Automation. The second explains how SharePoint, Power Apps, Power Automate and permissions drift when nobody owns them.

### Why manual reviews fail

A tenant with 2,000 sites, 50 libraries per site and thousands of uniquely shared items cannot be reviewed by clicking. SharePoint supports up to 50,000 unique permissions per list or library, but Microsoft recommends a general limit of 5,000 [46]. Long before you reach either number, nobody understands who has access.

### An audit pipeline that scales

The video describes a pipeline in two passes. This is the version we recommend:

| Step | What | Tool |
|---|---|---|
| 1. Identity | Register your own Entra app with a certificate. The shared "PnP Management Shell" app was deleted on September 9, 2024 [48] | Entra admin center, PnP PowerShell |
| 2. Inventory | List all sites, including OneDrive if in scope | Graph or SharePoint admin |
| 3. Pass one | Per site: owners, members, visitors, sharing links, libraries with broken inheritance | PnP PowerShell |
| 4. Pass two | Only for objects with unique permissions: item-level detail | Graph |
| 5. Flatten | One row per object, principal and permission level | PowerShell, CSV or a database |
| 6. Schedule | Daily or weekly run with secrets in Key Vault | Azure Automation |
| 7. Compare | Diff against the last run; report new external access and new unique permissions | Power BI or a mail report |

**Throttling is part of the design, not an error.** SharePoint returns HTTP 429 or 503 with a `Retry-After` header when you send too much. Throttled requests still count against your limits, so ignoring `Retry-After` makes it worse [47]. Microsoft's guidance [47]:

- honor `Retry-After` and back off
- prefer Microsoft Graph over CSOM and REST
- use delta queries with a token for repeated scans (1 resource unit instead of 2)
- reduce concurrency and avoid spikes
- decorate traffic with a User-Agent such as `NONISV|Contoso|PermissionAudit/1.0`
- do not create several app IDs for the same job; apps in one tenant share the same resource bucket

Permission operations, including `$expand=permissions`, cost 5 resource units per request. As a rough guide, an app in a tenant with up to 1,000 licenses gets 1,250 resource units per minute [47]. A permission scan that ignores these numbers will be blocked halfway through.

For the audit app, use the narrowest permission that works. If you audit selected sites, use `Sites.Selected` [19]. If you must read all sites, document why, store the certificate in Key Vault, and review the app in the Unit 3 audit.

### The permission rules that prevent debt

- **Grant to groups, not to people.** One exception per site is a decision. Fifty is a pattern.
- **Keep inheritance at site level.** Breaking inheritance on folders and items creates work for every future audit.
- **Every site and every group needs two owners.** One owner leaves, and the site becomes ownerless.
- **Review "Everyone except external users".** It is easy to grant and almost never needed on a whole site.
- **Prefer specific-people links over organization-wide links** for sensitive content.

### Governance debt beyond SharePoint

The second video extends the idea to Power Platform. Power Apps and Power Automate flows built on SharePoint lists inherit the same problems: unclear schemas, lookup columns at scale, flows owned by people who left. The governance backbone for this is Power Platform data policies. Connectors sit in three groups: Business, Non-business and Blocked. Connectors in different groups cannot be used together in one app or flow [49]. New connectors land in Non-business by default, and Microsoft advises keeping it that way and moving connectors manually after review [49]. Core connectors such as SharePoint, Teams, Outlook and OneDrive for Business cannot be blocked, only classified [49].

**Governance debt quick scan (one afternoon):**

- [ ] Number of sites without a second owner
- [ ] Number of libraries with unique permissions below site level
- [ ] Sites shared with "Everyone except external users"
- [ ] Anyone links older than 90 days
- [ ] Flows owned by disabled users
- [ ] Apps with application permissions on Graph (Unit 3)
- [ ] Data policy for the default environment in place

Put a number next to each line and repeat the scan every quarter. The trend matters more than the starting point. Tools that do this at scale, such as SharePoint Advanced Management with data access governance reports and site access reviews, are covered in units 11 and 12 and in the [governance guide](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-governance-guide/).

## Unit 10: Findability and search

If people cannot find a file, they recreate it, ask a colleague or give up. The first video in this unit measures findability in three layers: how content is stored, how it is used and how people search. The second video calls the cost a "search tax". The third is about Viva Topics curation.

Two warnings about these videos. The search tax video states that 5,000 employees losing 10 minutes a day lose 20,000 hours a year. The arithmetic does not hold: 5,000 × 10 minutes is about 833 hours per working day, which is well over 150,000 hours a year. The 95% and 10% success rates in that video are also not sourced. Use your own numbers. The third video describes Viva Topics, which Microsoft retired in February 2025 [50]. Its advice on reviewing AI suggestions, merging duplicates and keeping pages focused still applies to SharePoint knowledge pages, but the product itself is gone.

### What replaced Viva Topics

When Viva Topics retired, the Topic Center became a normal SharePoint site, and published topic pages became standard SharePoint pages that no longer update through AI [50]. AI-suggested topics that nobody touched were removed [50]. Microsoft now recommends publishing knowledge in SharePoint, where Microsoft Search can find it and Copilot can use it [50].

Microsoft Search in Bing was retired on March 31, 2025, along with recommended bookmarks. Bookmarks themselves are still available in the Search & intelligence settings [51].

### Why content is not found

| Symptom | Likely cause | Check |
|---|---|---|
| A file exists but nobody finds it | user lacks permission (search only shows what you can open) [53] | permissions, not search |
| New files missing from results | not crawled yet | wait for the crawl schedule before you reindex [52] |
| A whole site never appears | site owner excluded it from search [53] | site search settings |
| Filters do not work on a custom column | managed property not mapped | search schema, then reindex [52] |
| Ten versions of "final" appear | no lifecycle, no metadata | content owner, retention, naming |

### When to reindex, and when not

Reindexing is for schema changes, such as a new mapping between crawled and managed properties. The search crawler does not pick those up automatically [52]. Microsoft warns that reindexing a site "can cause a massive load on the search system" [52]. Do not reindex because a single file is missing.

- **Site:** **Settings > Site settings > Search and offline availability > Reindex site** [52].
- **Library or list:** **Library settings > Advanced settings > Reindex Document Library** [52].

The content is reindexed at the next scheduled crawl, not immediately [52]. Admins can also remove documents, pages or sites temporarily from search results with immediate effect [53].

### A findability program in four steps

1. **Measure:** pick five important sites and track usage for 30 days. Which files are opened, which searches return nothing, which pages nobody visits? The first video suggests a one-week challenge on one site as a start.
2. **Structure:** one site per purpose, clear library names, content types or columns for the attributes people filter by (customer, project, document type, status).
3. **Curate:** an owner per knowledge area, a review date on key pages, and a clear "this is current" signal. The curation ideas from the Viva Topics video work here: review what AI or search suggests in the first week, merge duplicates without losing context, pin the right files and contacts.
4. **Govern:** retention for old versions, archiving inactive sites, and permissions that match the audience.

Findability and Copilot quality depend on the same work. Copilot can only ground answers in content the user may open, and it repeats whatever chaos it finds. Information architecture for Copilot is unit 13 of the [course](https://www.m365.fm/learn/course/m365-administration-professional/) and part of the governance guide.

## Three worked examples

### Example 1: reclaiming licenses before renewal (400 users)

A manufacturer with 400 Microsoft 365 E3 seats bought through CSP renews in eight weeks.

1. **Week 1:** `Get-MgSubscribedSku` shows 400 purchased, 371 assigned: 29 shelf seats. The Unit 1 script finds 38 licensed users without a successful sign-in in 90 days.
2. **Week 2:** usage reports (names shown for the audit, change logged) confirm that 31 of the 38 used no workload. Seven are service accounts; four of them do not need a license.
3. **Weeks 3 to 5:** notify, wait 14 days, remove from the license group. Mailboxes that must be kept become shared mailboxes or go on hold first [54]. Leavers' OneDrive content moves to team sites before the 60-day read-only mark [35].
4. **Week 6:** 18 shop-floor users without mailboxes move to F3 persona groups.
5. **Week 7:** 318 users still need E3. The renewal goes out with 330 E3 seats on an annual term (12 as headroom for joiners) and 15 on a monthly term for seasonal staff [8].

Illustrative result at the July 2026 list price of $39.00 for E3 [1]: 345 instead of 400 E3 seats, 55 fewer, save $2,145 per month before the monthly-term premium on the 15 seasonal seats. The 18 F3 seats add $180 at $10.00 list [1]. Your partner price will differ. The key point is timing: after the seven-day window, the commitment is fixed [7].

### Example 2: an MSP onboards a 60-user customer

1. The customer accepts a GDAP relationship with the first four groups from Unit 2, for 12 months with auto-extend. Global Administrator is not part of it; the Break-fix-GA group gets its own short relationship only when an incident needs it [13].
2. The customer appears in Lighthouse; the partner expects up to 48 hours before data shows [11].
3. The technician creates two emergency access accounts with passkeys and an alert on their sign-ins [24].
4. The secure foundation Conditional Access templates go in as report-only [23]. After 10 days, the log shows a scanner using SMTP with basic authentication. The team moves it to a supported method, then enforces the legacy-authentication block.
5. The customer holds Intune licenses. Company laptops enroll through Autopilot; employees' phones get Level 2 app protection and the "Require app protection policy" grant [31].

### Example 3: "My files are gone" and what it revealed

A sales manager reports that a OneDrive folder disappeared.

1. The sync client is signed in with a personal account. The work files are fine. Ticket closed in five minutes.
2. While checking, the admin notices that the folder had been shared with 40 named people and two "Anyone" links.
3. A permission audit for the sales sites shows 1,900 unique permissions in one library and three sites with "Everyone except external users".
4. The team fixes the largest library first: new groups for each region, inheritance restored, specific-people links for contracts. The quick scan from Unit 9 becomes a quarterly metric.

## Common Microsoft 365 administration mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Removing licenses without a data plan | mailbox data is deleted after 30 days [54]; OneDrive goes read-only, then archived with fees [35] | notify, wait, remove, retain |
| Buying in the first week "to be safe" | NCE refunds only within seven days [7] | monthly term for uncertain seats |
| Global Administrator for everyone in IT | large blast radius | least-privilege roles [15] |
| Scripts on MSOnline or a user service account | retired module, MFA blocks automation [18][20] | Graph PowerShell, app-only with certificate |
| Granting `Sites.ReadWrite.All` for one site | tenant-wide access | `Sites.Selected` [19] |
| Enforcing Conditional Access without report-only | lockouts | report-only, then one policy at a time [22] |
| No break-glass accounts | no way back after a mistake | two accounts, passkeys, alerts [24] |
| Leaving "no compliance policy = compliant" | devices pass without checks | set Not compliant [29] |
| App protection without the Conditional Access grant | users switch to unprotected apps | "Require app protection policy" [31] |
| Mail flow rule changes without export | no rollback [32] | dated export before every change |
| Reindexing to fix one missing file | heavy search load [52] | check permissions and crawl first |

## Limits and honest critique

- **Admin centers move.** Paths in this guide were correct on December 4, 2026. Microsoft renames menus often.
- **Prices and packages change.** The July 2026 changes were announced seven months ahead [2]. Read the Message Center before every renewal.
- **Native reports are uneven.** There is no built-in report for inactive users [4], and usage data can lag by days [6]. Large audits still need scripts or third-party tools.
- **Lighthouse is for small customers.** Tenants above 2,500 licensed users get a limited view [10].
- **Some videos are older than the facts.** We flag outdated ones in the units. When video and text disagree, the text with its source wins.
- **Security Copilot costs extra** unless your licenses include it, and its answers still need an admin who understands the logs [26].
- **Governance is not a project.** The quick scans in this guide only help if someone repeats them.

## Glossary: Microsoft 365 admin terms

| Term | Meaning |
|---|---|
| AADSTS code | error code in a Microsoft Entra sign-in, such as 53003 for "blocked by Conditional Access" [25] |
| App protection policy | Intune rules for work data inside an app, with or without device enrollment [30] |
| Application permission | Graph permission an app uses without a signed-in user; admin consent only [16] |
| Break-glass account | emergency access account excluded from blocking policies [24] |
| CSP | Cloud Solution Provider program: buying Microsoft cloud services through a partner [9] |
| Compliance policy | Intune rule set that marks a device compliant or not [29] |
| Conditional Access | Entra ID P1 feature that grants or blocks access based on signals [21] |
| Delegated permission | Graph permission used on behalf of a signed-in user [16] |
| GDAP | granular, time-bound admin roles a customer grants a partner [12] |
| Governance debt | postponed cleanup of permissions, owners and structure that limits safe change |
| Group-based licensing | assigning licenses to a group instead of individual users [3] |
| Known Folder Move | redirecting Desktop, Documents and Pictures to OneDrive [36] |
| Lighthouse | free multi-tenant portal for CSP partners [11] |
| Mail flow rule | transport rule that acts on messages in transit [32] |
| NCE | new commerce experience for CSP subscriptions [8] |
| Report-only mode | Conditional Access evaluation without enforcement [22] |
| Security defaults | free, fixed baseline protection for tenants without Conditional Access [21] |
| Sites.Selected | Graph scope that grants an app access only to explicitly assigned sites [19] |
| Split tunneling | routing Microsoft 365 Optimize traffic around the VPN [27] |
| Throttling | service limits that return HTTP 429 or 503 with Retry-After [47] |

## FAQ: Microsoft 365 administration

### How do I find unused Microsoft 365 licenses?
Compare purchased and assigned units per SKU, then check `lastSuccessfulSignInDateTime` in Graph and the usage reports in the admin center. Microsoft considers 90 to 180 days of inactivity a reasonable window [4][6].

### Can I cancel Microsoft 365 licenses bought through CSP?
Under the new commerce experience, only within seven calendar days of purchase, with a prorated refund. After that, plan reductions for the end of the term [7][8].

### How much does Microsoft 365 E3 cost in 2026?
As of December 2026, the US list price is $39.00 per user per month, effective July 1, 2026. E5 is $60.00 and Business Premium $22.00 [1].

### Is Microsoft 365 Lighthouse free?
Yes, for partners in the CSP program. Managed tenants need delegated access, a qualifying subscription and no more than 2,500 licensed users [10][11].

### How long does a GDAP relationship last?
Up to two years. Auto-extend adds six months at a time, except for relationships that include Global Administrator [13].

### Does the MSOnline PowerShell module still work?
No. MSOnline was retired on May 30, 2025. Use Microsoft Graph PowerShell or Microsoft Entra PowerShell [18].

### Should my script use delegated or application permissions?
Delegated whenever a signed-in admin runs it, because the app can never exceed the user's rights. Use application permissions only for unattended jobs, with a certificate and the narrowest scope [16][17].

### Which Conditional Access policies should I create first?
MFA for admins, MFA for all users and blocking legacy authentication, then the rest of Microsoft's secure foundation templates. Start each in report-only mode [23].

### What does AADSTS53003 mean?
The sign-in was blocked by a Conditional Access policy. Open the sign-in event in Entra and read its Conditional Access tab [25].

### Do I need a VPN for Microsoft 365?
Usually not for Microsoft 365 traffic. Microsoft recommends sending the Optimize endpoints directly to the internet and keeping the VPN for internal systems [27].

### What is the difference between Intune MDM and app protection?
MDM manages the whole device. App protection manages only work data inside apps and works on personal phones without enrollment [28][30].

### How many mail flow rules can I create in Exchange Online?
Up to 300 per organization, each up to 8 KB, with a shared 20 KB limit for all patterns [33].

### What happens to a OneDrive when an employee leaves?
After the account is deleted, the manager gets access by default and the OneDrive is kept for 30 days unless you change it. Unlicensed accounts that are not deleted become read-only after 60 days and are archived after 93 [34][35].

### Who can create Loop workspaces?
Everyone by default. Restrict it with the Cloud Policy setting "Create Loop workspaces in Loop", scoped to a group [43].

### How do I audit SharePoint permissions across all sites?
Use your own app registration with a certificate, PnP PowerShell or Graph, a two-pass scan and code that honors Retry-After. Schedule it and compare runs [47][48].

### What replaced Viva Topics?
Nothing one-to-one. Topic pages became SharePoint pages, and Microsoft recommends SharePoint plus Microsoft Search and Copilot for knowledge [50].

## Conclusion and next steps

Good Microsoft 365 administration is mostly order and repetition. Know what you pay for, give every admin and app only the rights they need, protect sign-ins and data before you add features, and look at permissions before you promise better search or Copilot. The tools are there in the admin centers and in Graph. What makes the difference is a routine.

**Your first steps this week**

- [ ] Export licenses and last successful sign-ins; list orphans and shelf seats [4][5]
- [ ] Check that two emergency access accounts exist and alert on use [24]
- [ ] Put the secure foundation Conditional Access templates in report-only [23]
- [ ] Set "Mark devices with no compliance policy assigned as" to Not compliant if you use device compliance [29]
- [ ] Export your mail flow rules and Graph app permissions [16][32]
- [ ] Run the governance debt quick scan from Unit 9

**Next:** continue with article 2, the [Microsoft 365 governance guide](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-governance-guide/), which covers units 11 to 20: SharePoint Advanced Management, SharePoint Premium, information architecture, Purview, backup and ransomware, Copilot administration and agent governance. Or watch the videos and take the final test in the [M365 Administration Professional course](https://www.m365.fm/learn/course/m365-administration-professional/).

---

## Further reading on m365.fm

**In-depth posts**
- [Microsoft 365 Licensing Explained: Business, E3, E5 and Add-ons](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-licensing-explained-business-enterprise-e3-e5-add-ons/)
- [Find Inactive Microsoft 365 Copilot Licenses With Graph Usage Reports and Power BI](https://www.m365.fm/community/u/mirko-p/blog/find-inactive-microsoft-365-copilot-licenses-graph-power-bi/)
- [Audit Overprivileged Microsoft Graph App Permissions With PowerShell](https://www.m365.fm/community/u/mirko-p/blog/audit-overprivileged-graph-app-permissions-with-powershell/)
- [Connect-MgGraph With a Certificate: App-Only Authentication for Automation](https://www.m365.fm/community/u/mirko-p/blog/connect-mggraph-with-a-certificate-for-unattended-automation/)
- [Three Conditional Access Policies to Set Up in a New Microsoft 365 Tenant](https://www.m365.fm/community/u/mirko-p/blog/three-conditional-access-policies-for-a-new-tenant/)
- [Blocked by Conditional Access: How to Fix AADSTS53003](https://www.m365.fm/community/u/mirko-p/blog/aadsts53003-blocked-by-conditional-access-how-to-fix/)
- [Microsoft Intune Setup Guide for Beginners](https://www.m365.fm/community/u/mirko-p/blog/microsoft-intune-setup-guide-for-beginners/)
- [Intune App Protection Policies for the SharePoint App Without Device Enrollment](https://www.m365.fm/community/u/mirko-p/blog/intune-app-protection-policies-sharepoint-app-without-device-enrollment/)
- [What Is Exchange Online? Mailboxes, Mail Flow and Limits Explained](https://www.m365.fm/community/u/mirko-p/blog/what-is-exchange-online-mailboxes-mail-flow-and-limits/)
- [OneDrive Personal vs OneDrive for Work or School](https://www.m365.fm/community/u/mirko-p/blog/onedrive-personal-vs-onedrive-for-work-or-school-differences/)
- [Teams Admin Center Policies Explained](https://www.m365.fm/community/u/mirko-p/blog/teams-admin-center-policies-explained/)
- [Microsoft Loop Explained: Components in Teams and Tips](https://www.m365.fm/community/u/mirko-p/blog/microsoft-loop-explained-components-teams-tips/)
- [SharePoint Permissions Audit: A Step-by-Step Checklist](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-permissions-audit-checklist/)
- [Permission Drift: How Access Grows Over Time](https://www.m365.fm/community/u/mirko-p/blog/permission-drift-how-access-grows-over-time/)

**Glossary terms (entities)**
[Microsoft 365 Lighthouse](https://www.m365.fm/entity/microsoft-365-lighthouse/) · [Conditional Access](https://www.m365.fm/entity/conditional-access/) · [Microsoft Intune](https://www.m365.fm/entity/intune/) · [Mail flow rule](https://www.m365.fm/entity/mail-flow-rule/) · [Viva Engage](https://www.m365.fm/entity/viva-engage/) · [Microsoft Places](https://www.m365.fm/entity/microsoft-places/) · [Governance debt](https://www.m365.fm/entity/governance-debt/)

**The course**
- [M365 Administration Professional: free video course with final test and certificate](https://www.m365.fm/learn/course/m365-administration-professional/). 20 learning units, certificate from M365.FM (not a Microsoft certification). Article 2: [Microsoft 365 governance guide](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-governance-guide/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and works as a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform, and writes about running Microsoft 365 tenants with clear ownership, least privilege and governance that lasts.

# Sources

All sources accessed December 4, 2026. Sources marked (S) were opened and checked in this research session. Microsoft pages change often; the "last updated" dates noted were shown on the pages at the time of access.

1. 2026 Microsoft 365 packaging and pricing updates (US list prices before and after July 1, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/2026-m365-packaging-pricing-updates (S)
2. Advancing Microsoft 365: new capabilities and pricing update (December 4, 2025). Microsoft 365 Blog. https://microsoft.com/en-us/microsoft-365/blog/2025/12/04/advancing-microsoft-365-new-capabilities-and-pricing-update (S)
3. What is group-based licensing in Microsoft Entra ID? (last updated October 15, 2026). Microsoft Learn. https://learn.microsoft.com/entra/fundamentals/concept-group-based-licensing (S)
4. How to detect and investigate inactive user accounts (last updated February 23, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-manage-inactive-user-accounts (S)
5. signInActivity resource type. Microsoft Graph documentation, Microsoft Learn. https://learn.microsoft.com/en-us/graph/api/resources/signinactivity (S)
6. Microsoft 365 reports in the admin center (usage reports, concealed names, roles). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/activity-reports/activity-reports (S)
7. New commerce experience cancellation policy (last updated November 25, 2026). Microsoft Learn (Partner Center). https://learn.microsoft.com/en-us/partner-center/customers/new-commerce-cancellation-policy (S)
8. New commerce experience for license-based services (last updated August 12, 2025). Microsoft Learn (Partner Center). https://learn.microsoft.com/partner-center/new-commerce-license-based (S)
9. CSP authorization overview (last updated May 18, 2026). Microsoft Learn (Partner Center). https://learn.microsoft.com/en-us/partner-center/enroll/csp-overview (S)
10. Requirements for Microsoft 365 Lighthouse (footer: last updated January 20, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/lighthouse/m365-lighthouse-requirements (S)
11. Microsoft 365 Lighthouse frequently asked questions (last updated August 5, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/lighthouse/m365-lighthouse-faq (S)
12. Introduction to granular delegated admin privileges (GDAP) (last updated April 28, 2026). Microsoft Learn (Partner Center). https://learn.microsoft.com/partner-center/customers/gdap-introduction (S)
13. GDAP frequently asked questions (last updated October 28, 2026). Microsoft Learn (Partner Center). https://learn.microsoft.com/partner-center/gdap-faq (S)
14. Partner benefits packages at a glance (last updated November 16, 2026). Microsoft Learn (Partner Center). https://learn.microsoft.com/en-us/partner-center/benefits/benefits-at-a-glance (S)
15. About admin roles in the Microsoft 365 admin center (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/about-admin-roles (S)
16. Overview of Microsoft Graph permissions (last updated December 26, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/graph/permissions-overview (S)
17. Use app-only authentication with the Microsoft Graph PowerShell SDK (last updated October 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/powershell/microsoftgraph/app-only (S)
18. Azure AD PowerShell and MSOnline migration FAQ (last updated June 24, 2025). Microsoft Learn. https://learn.microsoft.com/powershell/azure/active-directory/migration-faq (S)
19. Overview of Selected permissions in OneDrive and SharePoint (last updated November 7, 2024). Microsoft Learn. https://learn.microsoft.com/graph/permissions-selected-overview (S)
20. Planning for mandatory multifactor authentication for Azure and other admin portals (last updated April 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mandatory-multifactor-authentication (S)
21. Security defaults in Microsoft Entra ID (last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults (S)
22. Conditional Access report-only mode (last updated June 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-report-only (S)
23. Conditional Access templates (last updated July 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-policy-common (S)
24. Manage emergency access admin accounts (last updated June 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access (S)
25. Troubleshooting sign-in problems with Conditional Access (last updated March 24, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/conditional-access/troubleshoot-conditional-access (S)
26. Microsoft Copilot in Microsoft Entra (last updated May 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/copilot-security-entra (S)
27. Implementing VPN split tunneling for Microsoft 365 (footer: last updated June 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/Office365/Enterprise/office-365-vpn-implement-split-tunnel (S)
28. What is Microsoft Intune? (last updated May 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/what-is-intune (S)
29. Device compliance overview in Microsoft Intune (last updated July 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/intune/device-security/compliance/overview (S)
30. App protection policies overview (last updated April 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/intune/intune-service/apps/app-protection-policy (S)
31. Data protection framework using app protection policies (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/intune/app-management/protection/data-protection-framework (S)
32. Mail flow rules (transport rules) in Exchange Online (last updated July 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/exchange/security-and-compliance/mail-flow-rules/mail-flow-rules (S)
33. Exchange Online limits (last updated November 11, 2026). Microsoft Learn (service description). https://learn.microsoft.com/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits (S)
34. OneDrive retention and deletion (last updated June 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion (S)
35. Manage unlicensed OneDrive user accounts (last updated August 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/unlicensed-onedrive-accounts (S)
36. Redirect and move Windows known folders to OneDrive (last updated March 27, 2025). Microsoft Learn. https://learn.microsoft.com/sharepoint/redirect-known-folders (S)
37. Restore deleted files or folders in OneDrive. Microsoft Support. https://support.microsoft.com/en-us/office/restore-deleted-files-or-folders-in-onedrive-949ada80-0026-4db3-a953-c99083e6a84f (S)
38. Set up Viva Engage (last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/viva/engage/setup (S)
39. Buy Microsoft Viva Learning (US prices). Microsoft. https://www.microsoft.com/en-us/microsoft-viva/buy-learning (S)
40. Assign policies in Teams: getting started (footer: last updated February 15, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftteams/policy-assignment-overview (S)
41. Step 2: Review Microsoft 365 communication tools (last updated September 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/review-communication-apps (S)
42. Loop requirements (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/loop/loop-requirements (S)
43. Manage Loop workspace experiences in SharePoint Embedded (last updated June 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/loop/loop-workspaces-configuration (S)
44. Microsoft Places overview (last updated August 5, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/places/places-overview (S)
45. Licensing updates extend access to advanced capabilities in Microsoft Teams (January 22, 2026; updated April 8, 2026). Microsoft Teams Blog. https://techcommunity.microsoft.com/t5/microsoft-teams-blog/licensing-updates-extend-access-to-advanced-capabilities-in/ba-p/4488312 (S)
46. SharePoint limits (last updated October 6, 2026). Microsoft Learn (service description). https://learn.microsoft.com/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits (S)
47. Avoid getting throttled or blocked in SharePoint Online (last updated August 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/dev/general-development/how-to-avoid-getting-throttled-or-blocked-in-sharepoint-online (S)
48. Changes in PnP Management Shell registration in Microsoft 365 (August 21, 2024). PnP blog. https://pnp.github.io/blog/post/changes-pnp-management-shell-registration (S)
49. Connector classification (Power Platform data policies) (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/dlp-connector-classification (S)
50. Frequently asked questions about changes coming to Topics. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/topics/topics-changes-faq (S)
51. Manage bookmarks (Microsoft Search) (last updated May 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftsearch/manage-bookmarks (S)
52. Manually request crawling and reindexing of a site, a library or a list (footer: last updated April 15, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/crawl-site-content (S)
53. Make sure content can be found (footer: last updated October 3, 2022). Microsoft Learn. https://learn.microsoft.com/en-us/SharePoint/make-sure-content-can-be-found (S)
54. Assign or unassign licenses for users in the Microsoft 365 admin center (last updated February 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/manage/remove-licenses-from-users (S)
55. Migrate approved client app to application protection policy in Conditional Access (last updated May 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/migrate-approved-client-app (S)

Competitor pages read for the competitive analysis (not cited in the article): coreview.com tenant administration guide (S), learn.microsoft.com Microsoft 365 admin center overview (S), techtarget.com Microsoft 365 management pitfalls (S), blog.apps4.pro admin checklist (S), tmaestrini.github.io administration checklist (S). netwrix.com Microsoft 365 tutorial could not be fetched.

# Editorial notes

**Course context and update rule**

1. This article is the written guide for units 1 to 10 of the free video course "M365 Administration Professional" (course data: id `m365-administration-professional`, playlist `PLPAefYcfc51k`, `guides` entry slug `microsoft-365-administration-guide`, units 1 to 10; the course is still `hold: true`). Units 11 to 20 are covered by `microsoft-365-governance-guide` (another writer). This article links to it six times and does not cover its topics beyond one-line pointers.
2. Each unit H2 is exactly "Unit N: <title>" as in `admin-20-einheiten.txt` and `data/courses.json`; `site_courses.py` embeds the unit videos after each H2. The article contains no YouTube link lists. No Microsoft exam code is named; the course is described as our own program, not a Microsoft certification.
3. **Video notes (flagged in the text):** U1IWw0bcBao ("The Search Tax") miscalculates (5,000 × 10 minutes a day is not 20,000 hours a year) and cites unsourced 95%/10% success rates; lnA-DiS1RSk covers Viva Topics (retired February 2025); HucrS2MAUHk predates the April 1, 2026 Places licensing change; uiVjifpxK38 is titled FY26 (benefit allocations change); Vh8y7T5HfmA still says "Azure AD"; Kpmzy47XNCk mentions study results not checked here. wWgSHcuqGS0 (1:30:20) contains a sponsor segment; its five waste patterns and four-step reclaim process are used as the video's framework, not as Microsoft facts. EVDp_wHO1kA's limits match [33]; qfBn8vzpANU's 93-day figure matches [37]; its "500 versions" figure was not verified and is not repeated. fJhmNpkRdYU (Graph permissions) has no transcript or summary in the repo; the text does not attribute specific claims to it. Video summaries for wWgSHcuqGS0, nExLxjt9LPs, fJhmNpkRdYU, wXNEIxFQDgA, -ZGgdwkXthc, EVDp_wHO1kA, qfBn8vzpANU, DDZc1BrxqUQ and U1IWw0bcBao are missing from `data/video_seo/en.json.gz`; German transcripts were used where present.

**Open or still-to-verify items (as of December 4, 2026)**

4. **Volatile facts to recheck monthly:** list prices [1] (the page tables do not state the unit; "per user per month" follows Microsoft's usual listing), E3/E5 contents and Security Copilot for E5 [2], NCE cancellation window [7], partner benefits [14], Lighthouse requirements (page footer dates conflict) [10], mandatory MFA phases [20], unlicensed OneDrive fees and the 365-day clock [35], Viva Learning prices [39], Places licensing [45], throttling limits [47].
5. **Statements from general admin knowledge, not from an opened page:** module names ExchangeOnlineManagement and MicrosoftTeams (Unit 3 table); `-Mode Audit/AuditAndNotify/Enforce` values of `New-TransportRule` (Unit 6); `Get-MgSubscribedSku` and the license assignment state for direct vs group assignment (Unit 1); the GDAP role design table (our recommendation, role names are standard Entra roles). Fact check 2026-12-04: module names, `Get-MgSubscribedSku`, `Get-MgServicePrincipalAppRoleAssignedTo`, `Connect-MgGraph` certificate parameters and `-Mode` (shown as `[-Mode <RuleMode>]` in the `New-TransportRule` reference) are current; the value list Audit/AuditAndNotify/Enforce matches the EAC test modes but the value list itself could not be read on the reference page.
6. **Scripts:** the inactive-user script and the Graph app-permission script were written for this guide and not executed in a tenant during research. Test both before publication.
7. **Lighthouse "compliant" wording and the viral tenant warning** come from the course videos (nExLxjt9LPs, uiVjifpxK38), not from Microsoft Learn.
8. **Loop priority conflict:** [43] states both "higher priority is applied" and "lower numbers are evaluated first". The article avoids describing priority numbers.
9. **Cannibalization:** several m365.fm blog posts target narrower keywords (licensing explained, three Conditional Access policies, AADSTS53003, Intune setup). This guide links to them and targets the broad "Microsoft 365 administration" intent. Add links from those posts back to this guide.
10. **Internal links:** 14 published blog posts (all `status: approved`, `publish: true` in `imports/blog/en/`) and 7 entity pages (IDs checked in `data/entities.json`), plus the course page (4x) and article 2 (6x).
11. **Jump links:** TOC anchors follow `site_pillars.slugify` (for example `unit-7-teams-viva-engage-and-viva-learning`). Check in the build.

**Schema markup suggestion (JSON-LD)**

- `TechArticle` (headline = H1, `inLanguage` en-US, author Mirko Peters with `https://www.m365.fm/entity/mirko-peters/`, `about` Microsoft 365 administration, `mentions` Conditional Access, Intune, Lighthouse, Microsoft Graph permissions).
- `Course` on the course page (provider M365.FM, `isAccessibleForFree: true`, certificate of completion from M365.FM), with both guides as `hasPart`.
- `FAQPage` with the 16 FAQ questions (answer text without [n] references).
- `BreadcrumbList`: Home > Learn > M365 Administration Professional > Microsoft 365 Administration Guide.

## Review log

### Round 1: draft

- Draft written December 4, 2026 from the unit list, course data, video summaries and chapters, German transcripts and 53 sources opened in this session (Microsoft Learn first).
- Structure follows the sister course article (`how-to-use-microsoft-365-copilot.md`): SEO metadata, competitive analysis, H1 with short answer, key takeaways, about box, TOC, ten unit H2s, worked examples, mistakes, limits, glossary, FAQ, conclusion with "Next: article 2", further reading, author box, sources, editorial notes.
- Self-checks: no em dashes; no exam codes; every unit H2 matches the unit list; arithmetic in worked example 1 rechecked (400 to 345 E3 seats, 55 × $39.00 = $2,145; 18 × $10.00 = $180).
- Word count (`wc -w`, H1 through the end of "Conclusion and next steps"): 11,184.
- Open before publication: author bio placeholder, items in notes 4 to 6, test the two scripts.

### Fact check 2026-12-04

- Rechecked against the live sources: July 1, 2026 US list prices and new E3/E5 contents incl. Security Copilot for E5 [1]; group-based licensing limits [3]; NCE seven-day cancellation [7]; CSP direct-bill requirements [9]; Lighthouse requirements and limited features [10]; GDAP duration, auto-extend, GA rule, DAP end date, 100-group limit [12][13]; partner benefits packages [14]; Graph consent and least-privilege wording [16]; MSOnline (retired May 30, 2025), AzureAD dates and Entra PowerShell parity [18]; Selected scopes [19]; mandatory MFA phases [20]; report-only details [22]; secure foundation templates [23]; break-glass guidance [24]; AADSTS codes and sign-in log path [25]; Intune compliance settings [29]; Exchange Online limits [33]; OneDrive retention, unlicensed read-only/archive/fees and 365-day clock [34][35]; Viva Engage role and premium features [38]; Viva Learning and Viva Suite prices [39]; Loop licensing, policy names, propagation and `IsLoopEnabled` [42][43]; Places licensing from April 1, 2026 [45]; throttling resource units [47]; bookmarks and Microsoft Search in Bing [51].
- Corrections: GDAP sentence now says DAP no longer grants Global Administrator by default (scope of [12] is narrower, [13] added); mandatory MFA phase 2 described as a gradual rollout from October 1, 2025 with postponement to July 1, 2026 [20]; Selected scopes for lists, items and files named [19]; `Connect-AzureAD` added next to `Connect-MsolService` as a broken script start.
- Scripts reviewed for current cmdlets and scopes (no deprecated modules); still not executed in a tenant.

### critic/SEO/expert 2026-12-04

- SEO: meta description shortened to 146 characters (was 158); meta title unchanged (55); main keyword added to the mistakes H2 ("Common Microsoft 365 administration mistakes", TOC anchor updated); course page and article 2 links unchanged; author bio placeholder replaced with a neutral bio (host of m365.fm and the M365 Show, Microsoft 365 consultant).
- Critic: takeaway on 2026 prices reworded (date logic was confusing); worked example 1 now states the 318 users still needing E3 and the 12-seat headroom, so the 345 seats add up.
- Expert corrections: "Require approved client app" grant retired June 30, 2026, replaced by "Require app protection policy" [55]; GDAP contradiction fixed (Global Administrator in its own short relationship, example 2 uses four groups); mail flow rule backup now includes `Export-TransportRuleCollection` with a warning that `Import-TransportRuleCollection` replaces all rules; split tunneling note on VPN egress IPs used as named locations.
- Expert additions: mailbox data deleted 30 days after license removal [54] (reclaim step, example 1, mistakes table); delegated OAuth2 grants (`Get-MgOauth2PermissionGrant`) next to the app permission audit; shared mailbox license rule; NCE monthly-term premium.
- License notes added: group-based licensing and dynamic groups (Entra ID P1 or qualifying suites), Conditional Access P1 in takeaways, risk-based policies P2/E5, Intune Plan 1 in Business Premium/E3/E5 (not Office 365 E3), device templates depend on Intune; the wrong citation [10] for "Business Premium and E3 include P1" removed.
- Sources 54 and 55 added (opened December 4, 2026). From general admin knowledge, not from an opened page: shared mailbox 50 GB license rule, NCE monthly-term premium of about 20 percent, `Export-TransportRuleCollection` usage, `Get-MgOauth2PermissionGrant`, Intune Plan 1 inclusion. Verify before publication.
- Word count (`wc -w`, H1 through the end of "Conclusion and next steps"): 11,605.
