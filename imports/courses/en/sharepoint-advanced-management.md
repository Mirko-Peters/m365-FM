# SEO metadata

| Field | Value |
|---|---|
| Meta title | SharePoint Advanced Management: 2026 Admin Guide (48 characters) |
| Meta description | What SharePoint Advanced Management includes, who gets it with Copilot, and how to use lifecycle policies, RAC, RCD and block download in order. (146 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/` |
| Main keyword | SharePoint Advanced Management |
| Search intent | Informational and practical: "What is SharePoint Advanced Management, do I already have it, and which features do I switch on first to stop oversharing before Copilot and agents find it?" Audience: SharePoint and Microsoft 365 admins, governance leads, Copilot rollout owners |
| Secondary keywords | SAM licensing Copilot, SharePoint Advanced Management features, Restricted Access Control, Restricted Content Discovery, block download policy SharePoint, inactive site policy, site ownership policy, site attestation, content management assessment, SharePoint Admin Agent, agent access insights, Restricted SharePoint Search retirement |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,597 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "SharePoint Advanced Management guide 2026 features licensing Copilot". Page one is dominated by Microsoft Learn (feature overview, licensing, prerequisites), followed by forum threads on licensing, a partner blog and a few PDFs from conferences and license map sites.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "What is SharePoint Advanced Management?" (updated October 28, 2026) | 900 | complete feature list in three groups (sprawl, lifecycle, oversharing) with links | a catalog, not a plan; no order of work; licensing only by link |
| learn.microsoft.com "SharePoint Advanced Management licensing" and "prerequisites" (updated August 18, 2026) | 600 each | the Copilot license rule, base licenses, the Plan 1 add-on, E7 | no advice on what to do with the features once you have them |
| softwareone.com "Five SharePoint Advanced Management features you should be using" (September 2025) | 500 | short business view, ties each feature to Copilot | no admin paths, no PowerShell, no agents, no Restricted SharePoint Search retirement, licensing only in one line |
| techcommunity.microsoft.com forum threads on SAM licensing | n/a | real admin questions | answers often predate the Copilot license rule |

**Gaps this article fills:** No ranking page answers the three questions an admin has in one place: do I already own SAM, which controls are hard boundaries and which are only discovery filters, and in which order do I switch them on. This article gives the licensing rule with its exceptions, a decision table for Restricted Access Control, Restricted Content Discovery and block download, the lifecycle policies with their real enforcement behavior, the agent views and the SharePoint Admin Agent, and the status of Restricted SharePoint Search as of December 2026. Detailed data access governance reports and site access reviews are covered in the unit 9 article and only summarized here.

---

# SharePoint Advanced Management: What It Includes, Who Gets It and How to Use It Before Copilot

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** SharePoint Advanced Management (SAM) is a set of governance tools in the SharePoint admin center that helps you manage content sprawl, manage the content lifecycle and prevent oversharing [1]. As of December 2026, your SharePoint admins get the SAM features that support Copilot as soon as at least one user in the tenant has a Microsoft Copilot license [2]. Use it in this order: run the content management assessment, fix ownership and inactive sites with lifecycle policies, then lock down the few sites that must stay closed with Restricted Access Control and hide the rest from Copilot with Restricted Content Discovery while owners clean up [4].

> **Key takeaways**
> - One assigned Microsoft Copilot license unlocks the SAM features that support Copilot. Restricted site creation by apps is the exception and needs the SharePoint Advanced Management Plan 1 add-on [2][3].
> - Restricted Access Control (RAC) is a real access boundary: users outside the control groups cannot open the site, even with an old permission or a sharing link [8].
> - Restricted Content Discovery (RCD) is not a boundary. It keeps a site out of organization-wide search and Copilot, but people with access can still open the files [9].
> - Lifecycle policies send owners three monthly notices and can then set ownerless or inactive sites to read-only and archive them [6][7].
> - Restricted SharePoint Search is retiring. New enablement has been blocked since July 31, 2026, and Microsoft points to RCD instead [11].
> - The agent access report and the SharePoint Admin Agent show which agents touch which sites, so you can apply RAC or RCD from the same screen [12][13].

> **About this unit:** This is unit 11 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers SharePoint Advanced Management as the toolset that stops oversharing before Copilot and SharePoint agents expose it. The previous unit covers [findability and search](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-search-findability/). The next unit covers [SharePoint Premium and document processing](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-premium-document-processing/).

## Why SAM matters once Copilot arrives

Copilot and agents retrieve content through Microsoft Graph and respect existing permissions, sharing settings and policies [4]. So every old "Everyone except external users" grant, every forgotten "Anyone" link and every site without an owner becomes searchable by a chat prompt. Copilot does not create the oversharing. It removes the obscurity that used to hide it.

SAM is Microsoft's answer inside SharePoint. Microsoft groups it into three goals: "Manage content sprawl", "Manage the content lifecycle" and "Prevent oversharing" [1]. The first video of this unit, "SharePoint Advanced Management: Stop Copilot Data Leaks", walks through data access governance reports, site owners as reviewers, block download versus Restricted Access Control and AI insights, and closes with a three-step playbook. The approach is still right. Its chapter on "smart licensing and budgeting" predates the current rule that a Copilot license brings SAM with it, so skip the budgeting advice there and use the licensing section below.

The second video, "SharePoint Agent Data Leaks: How to Prevent Them", explains why agents in SharePoint expose data: they follow permissions first and retrieval second, so broad knowledge sources and inherited access leak. Its four controls (narrow knowledge sources, break inheritance and label, approvals and data policies, and DLP) are still valid. The way agents are created in SharePoint has changed since the recording, so treat the screens as examples. Agent governance across the tenant is covered in [unit 20 on agent governance](https://www.m365.fm/learn/course/m365-administration-professional/agent-governance-multi-tenant/). This article covers the SAM side: seeing which agents touch which sites and restricting those sites.

## Do you already have SharePoint Advanced Management?

Many tenants own SAM without knowing it.

### The licensing rule as of December 2026

Microsoft Learn states: "If your organization assigns at least one Microsoft Copilot license to a user, SharePoint administrators get access to the SharePoint Advanced Management (SAM) features that support your Copilot deployment" [2]. The user with the Copilot license does not need to be a SharePoint admin [3].

The prerequisites page lists three ways to get SAM capabilities [3]:

| Route | Condition [3] |
|---|---|
| Copilot license | At least one user in the organization is assigned a Microsoft Copilot license |
| Standalone add-on | Your subscription includes SharePoint K, P1 or P2, and you buy the SharePoint Advanced Management Plan 1 add-on |
| Microsoft 365 E7 | E7 ("The Frontier Suite") includes Microsoft 365 E5, Microsoft Copilot, Microsoft Entra Suite and Microsoft Agent 365 |

You also need a base license. The listed bases are Office 365 E3, E5 or A5, Microsoft 365 E1, E3, E5 or A5, and the Microsoft 365 government clouds [3]. External users do not need a license [3].

### The exceptions

Two details change real plans [2]:

- **Restricted site creation by apps** "isn't included with your Microsoft Copilot license". It requires the SharePoint Advanced Management Plan 1 add-on.
- **The sensitivity label report** in data access governance requires E5 or G5.

The licensing page names "Microsoft Copilot license" but does not list each Copilot SKU. If your tenant only has Copilot Business seats, confirm in the SharePoint admin center that the **Advanced Management** page and the SAM policies are available before you build a plan around them. Microsoft lists no add-on price on the licensing or prerequisites pages; check the price list or your partner [2][3].

### Roles

Two roles are relevant [3]:

| Role | What it can do [3] |
|---|---|
| SharePoint Administrator | Full control of SharePoint Online, including sites, policies and groups |
| SharePoint Advanced Management Administrator | Everything a SharePoint Administrator can do, plus viewing metadata (names, paths, URLs) across content, removing permissions at scale and managing SAM features |

The SharePoint Admin Agent needs the SharePoint Advanced Management Administrator role [13]. PowerShell steps below use the latest SharePoint Online Management Shell [3].

## The SAM feature map: what each tool is for

The overview page lists more than 20 features [1]. You do not need all of them in the first month. This table sorts them by the job they do.

| Job | Feature | What it does [1] |
|---|---|---|
| Assess | Content management assessment | Runs a suite of reports and gives findings with recommended actions |
| Assess | Data access governance (DAG) reports | Identify sites with possible oversharing or sensitive content |
| Assess | AI insights | Extract patterns from admin reports and suggest actions |
| Delegate | Site access reviews | Send DAG findings to the owners of overshared sites |
| Sprawl | Site ownership, inactive site and site attestation policies | Enforce owners, catch inactive sites, ask owners to confirm a site is still needed |
| Lifecycle | Change history and recent actions | Track site and setting changes (180 days and 30 days) |
| Restrict | Restricted Access Control | Limit a SharePoint or OneDrive site to specific groups |
| Restrict | Restricted Content Discovery | Keep high-risk sites out of Copilot, agentic experiences and organization-wide search |
| Restrict | Block download policy | Block download, print, sync and moving of files |
| Restrict | Conditional Access with authentication context | Connect an Entra Conditional Access policy to a site |
| Agents | Agents in SharePoint insights, agent access monitoring | Show recently created agents and how agents interact with content |

The data access governance reports and site access reviews are the measuring tools. They are explained step by step in the [unit 9 article on SharePoint permission audits](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-permission-audit/), including limits and run times. This article focuses on what you do with the findings.

## Step 1: run the content management assessment

Microsoft's own readiness guide starts here [4]. In the SharePoint admin center, select **Advanced Management** and then **Start assessment** [5].

The assessment runs five SAM reports across all sites [5]:

| Report | What it flags [5] |
|---|---|
| Inactive sites | Sites with no activity in the past 180 days |
| Site ownership | Sites with no owner or only one owner |
| Broken inheritance | Sites where permission inheritance is broken |
| Unrestricted internal sharing (EEEU) | Content shared with Everyone except external users |
| Unrestricted sharing via sharing links | Content exposed through overly permissive links |

The reports take 2 to 72 hours, depending on tenant size [5]. The assessment takes no action on its own. Remediation is a manual follow-up [5]. Rerun it every 30 days to track progress [4][5].

Use the first run as your baseline: ownerless sites, inactive sites, sites with EEEU content and sites with broad links. These four numbers show management whether the program works.

## Step 2: fix sprawl with site lifecycle policies

Ownerless and inactive sites are where oversharing lives longest, because nobody is there to notice. Lifecycle policies find them and push someone to act. Path: SharePoint admin center > **Policies** > **Site lifecycle management**, then open **Inactive site policies**, **Site ownership policies** or **Site attestation policies** [4][6][7].

### Site ownership policy

The policy flags sites that do not meet a minimum number of owners or admins. A minimum of 2, for example, flags sites with only one owner [6]. It notifies, in this cumulative way [6]:

- current owners and admins, asking them to add another owner;
- managers of former owners, who can accept ownership (manager data is available only for about 30 days after a person leaves);
- active site members with read or write activity in the last 180 days, who are asked to accept ownership. Guests are excluded.

Microsoft suggests selecting at least three recipient options to improve delivery [6]. Notifications go out monthly as Outlook Actionable Messages, so recipients can act from the email [6].

### Inactive site policy

You set the inactivity period in months [7]. Activity is measured across SharePoint, Teams, Viva Engage and Exchange [7]. Two details surprise people [7]:

- App activity with an app token does not count. PnP PowerShell with a user token does not count either. A nightly script does not keep a dead site "active".
- Clicking the site link in the notification email does not count as activity. Owners have to select **Certify site** in the email or really work in the site. A certified site is not checked again for one year.

### Enforcement actions

Both policies use the same three enforcement options after three monthly notifications [6][7]:

| Action | What happens [6][7] |
|---|---|
| Do nothing | Notifications for three months, a three-month pause, then notifications resume if the site is still not compliant. The report lists it as unactioned |
| Read-only access | The site becomes read-only |
| Archive after mandatory read-only period | The site is read-only for a set period (3, 6, 9 or 12 months for inactive sites), then archived through Microsoft 365 Archive |

For ownership, the hard actions apply only to ownerless sites. Sites with a single owner get nudges and reports but keep their access [6]. Unlocking a read-only site is an admin task in **Active sites** > **Unlock**. Site owners cannot unlock it themselves [7]. Reactivating an archived site is done under **Sites** > **Archived sites** > **Reactivate** by a tenant admin [7]. Disabling or deleting a policy does not reverse actions already taken [6].

Archiving is useful for Copilot readiness. Archived sites keep content, permissions and metadata, do not consume active storage quota, and users cannot reach them until reactivation [4]. Microsoft also states that "Copilot isn't trained on archived content" [4]. As of December 2026, Microsoft 365 Archive costs $0.05 per GB per month, charged only when archived plus active storage exceeds your included capacity [15]. It must be enabled in the Microsoft 365 admin center before a policy can archive [7].

### Start in simulation mode

Every policy can run in simulation mode first. It runs once, produces a report and enforces nothing [6][7]. Active mode then runs monthly [6][7]. Scope matters: you can target by site template, creation source, sensitivity label and retention settings, upload a CSV of up to 10,000 site URLs, and exclude up to 100 sites [6]. OneDrive, root, home, app catalog and system sites are always excluded from the ownership policy [6].

## Step 3: choose the right restriction for each sensitive site

Reports tell you where the problems are. Owners fix most of them through site access reviews. But some sites need a control now, before the review is done. SAM gives you three, and they are often confused.

| Control | Is it an access boundary? | What users without the group or permission experience | Copilot and org-wide search | Typical use |
|---|---|---|---|---|
| Restricted Access Control | Yes [8] | Cannot open the site or its files, even with prior permissions or a link [8] | Content hidden for users outside the groups [8] | HR, legal, M&A, board sites |
| Restricted Content Discovery | No, permissions are unchanged [9] | Can still open content they have access to [9] | Site content kept out of org-wide search and Copilot responses [9] | Sites under review that will take weeks |
| Block download | No, controls what users can do with files [10] | Browser-only access, no download, print or sync [10] | Not described on the page | Research, contract or board material that must not leave |

### Restricted Access Control (RAC)

RAC "helps prevent oversharing by designating access of SharePoint sites and its content to users in the specific control group" [8]. You can add up to 10 Microsoft Entra security groups or Microsoft 365 groups per site, including dynamic security groups [8]. It works on group-connected, Teams-connected and non-group sites, and on OneDrive [8].

Turn it on for the tenant first, either in **Policies** > **Access control** > **Site-level access restriction** > **Allow access restriction**, or with PowerShell. Then set it per site [8]:

```powershell
Set-SPOTenant -EnableRestrictedAccessControl $true
Set-SPOSite -Identity https://contoso.sharepoint.com/sites/HR -RestrictedAccessControl $true
Set-SPOSite -Identity https://contoso.sharepoint.com/sites/HR -AddRestrictedAccessControlGroups <group GUID>
Get-SPOSite -Identity https://contoso.sharepoint.com/sites/HR | Select RestrictedAccessControl, RestrictedAccessControlGroups
```

The tenant command can take up to an hour to take effect [8]. Four details decide whether RAC works as you expect [8]:

1. **Group membership does not grant access.** A user needs both site permission and group membership.
2. **Sharing does not follow the policy by default.** To block sharing with people outside the control groups, run `Set-SPOTenant -AllowSharingOutsideRestrictedAccessControlGroups $false`. After that, sharing with Everyone except external users or SharePoint groups is blocked on those sites.
3. **Private and shared channel sites are separate site collections.** A policy on the team site does not cover them. Configure each one.
4. **External participants in shared channels are not evaluated** against the policy. RAC applies to internal users in the resource tenant.

You can let site admins manage RAC themselves with `Set-SPOTenant -DelegateRestrictedAccessControlManagement $true`; they then must give a justification for each change [8]. Two PowerShell reports help you keep track: a protected sites report and an access denial report that shows who was blocked and where [8]. Run the denial report in the first week: a spike for one team usually means a missing group.

### Restricted Content Discovery (RCD)

RCD limits "discovery of content from specific SharePoint sites, including recently interacted files, in organization-wide search results and Microsoft Copilot responses" [9]. It also removes AI entry points on the site, such as the Copilot button and agent creation [9]. On an RCD site, Copilot in SharePoint and AI actions do not appear [14].

What RCD does not do matters more [9]:

- It does not change permissions. Users with access still open files directly.
- It does not remove content from the search index, and it does not affect search from inside the site.
- It does not stop Copilot from working on a document the user already has open.
- It does not affect Purview. eDiscovery and auto-labeling keep working.
- It works on SharePoint sites only, not OneDrive.

Path: **Sites** > **Active sites** > select the site > **Settings** > **Restrict content from Microsoft Copilot** [9]. PowerShell [9]:

```powershell
Set-SPOSite -Identity https://contoso.sharepoint.com/sites/Finance -RestrictContentOrgWideSearch $true
Get-SPOSite -Identity https://contoso.sharepoint.com/sites/Finance | Select RestrictContentOrgWideSearch
Start-SPORestrictedContentDiscoverabilityReport
```

Plan for latency. For sites with more than 500,000 items, an RCD change can take more than a week to show in search and Copilot [9]. Microsoft calls RCD "a temporary governance control" and warns that excessive use reduces the completeness of search and Copilot answers [9]. Give every RCD site an owner, a reason and an end date in your ticket system.

### Block download

The block download policy gives users browser-only access: no download, print or sync, and no opening in desktop apps such as Word or Excel [10]. It also blocks moving files to other sites, including moves through Power Automate [10]. It is set per site, not for the whole organization [10]:

```powershell
Set-SPOSite -Identity https://contoso.sharepoint.com/sites/research -BlockDownloadPolicy $true
Set-SPOSite -Identity https://contoso.sharepoint.com/sites/research -BlockDownloadPolicy $true -ExcludeBlockDownloadPolicySiteOwners $true
```

You can exclude Microsoft 365 groups or SharePoint groups, add read-only mode, or attach the policy to a sensitivity label [10]. Teams meeting recordings can be blocked separately [1][10]. Microsoft recommends a pilot group first, because some Office, Power Apps and Power Automate scenarios behave differently [10]. Block download does not decide who can see a file. Combine it with RAC when both who and how matter.

## Restricted SharePoint Search: retired, replace it now

Many guides from 2024 still recommend Restricted SharePoint Search: an allow list of up to 100 sites for organization-wide search and Copilot [11]. As of December 2026, Microsoft Learn says: "Restricted SharePoint Search is retiring. Starting July 31, 2026, new enablement is blocked" [11]. It points to Restricted Content Discovery for discoverability [11]. The page also says the feature "isn't a security boundary and doesn't change any permissions" [11]. Message center post MC1395311 sets full retirement for January 31, 2027 [16].

If your tenant still uses it, Microsoft's own process is: fix oversharing with SAM, apply Purview labels and DLP, then disable it with `Disable-SPORestrictedSearch` and tell agent owners that answers may change [11]. In practice, move truly sensitive sites from the allow list to RAC and large, messy sites to RCD before you switch it off.

## Step 4: watch agents and use the SharePoint Admin Agent

### Agent views in SAM

SAM has two agent views [1]. **Insights on agents in SharePoint** show recently created agents and the sites with the most agents. The **agent access** report shows how agents read, search and interact with SharePoint and OneDrive content, based on the unified audit log [12].

Path: **Reports** > **Agent insights** > **Agent access** > **Create a report** [12]. Facts as of December 2026 [12]:

- It covers agents created in SharePoint, declarative agents, custom agents and other registered agents.
- Ranges are 1, 7, 14 or 28 days. You can run a report once every 24 hours, and large tenants can wait up to 48 hours for data.
- The portal shows the top 100 sites and the top 20 agents per site. A download can include up to 1 million sites.
- From the report you can apply RAC or RCD to a site directly.
- It requires a SAM add-on or a Microsoft Copilot license; without SAM, first run `Start-SPOAuditDataCollectionForActivityInsights`.

Use the report to answer one question each month: which agents read sites that you consider sensitive? Each hit is a site to restrict or an agent to review in the [unit 20 process](https://www.m365.fm/learn/course/m365-administration-professional/agent-governance-multi-tenant/).

### The SharePoint Admin Agent

The SharePoint Admin Agent is an AI governance assistant for admins. It analyzes SharePoint and SAM data and offers guided remediation [13]. You open it in the Microsoft Copilot app (**Agents**), in the SharePoint admin center (**Copilot** > **View prompts**) or as an app in Teams [4][13]. It requires SAM and the SharePoint Advanced Management Administrator role [13].

Microsoft's example prompts include "Which sites are overshared and what are the risk levels for these sites?" and "Show me a list of the top 10 agents that are accessing my SharePoint and OneDrive content" [13].

The page does not state a general availability status or list limits for the agent [13]. Treat its answers as a starting point and confirm in the underlying report before you change a policy. AI insights work the same way inside individual reports: open a DAG or change history report and select **Get AI insights** [4].

## Worked example: a 1,200-user company with 40 Copilot licenses

**Situation.** A manufacturer assigns 40 Microsoft Copilot licenses for a pilot. It has about 2,300 SharePoint sites. The CIO asks: "Can Copilot show salary data to the pilot users?"

**Week 1: confirm and measure.** The admin opens the SharePoint admin center and finds the **Advanced Management** page active, because one Copilot license is enough [2]. She assigns the SharePoint Advanced Management Administrator role to herself and one colleague [3] and starts the content management assessment [5]. Two days later the baseline shows 310 sites with one or no owner, 640 sites inactive for 180 days and 85 sites with EEEU content.

**Week 2: lock and hide.** HR, payroll and the works council sites get RAC with their existing Entra groups [8]. Sharing outside the groups is blocked with `-AllowSharingOutsideRestrictedAccessControlGroups $false` [8]. A large legacy project archive with 600,000 items has EEEU everywhere but no clear owner. It gets RCD with an end date in eight weeks [9]. The admin notes that the change can take more than a week to show [9].

**Week 3: lifecycle in simulation.** She creates an ownership policy (minimum 2 owners) and an inactive site policy (12 months), both in simulation mode [6][7]. The simulation report lists 41 ownerless sites. She enables Microsoft 365 Archive and switches the inactive policy to active with "archive after mandatory read-only period" [7].

**Week 4: delegate and watch agents.** Site access reviews go to the owners of the 20 broadest sites (see unit 9). The agent access report shows two pilot agents reading a finance site, which then gets RAC [12].

**Result.** The salary sites are closed by RAC, the largest unknown is hidden by RCD with an end date, and ownerless sites are tracked monthly.

## Common mistakes

- **Treating RCD as security.** RCD hides content from discovery but changes no permissions [9]. If people must not open a site, use RAC or fix permissions.
- **Adding people to the RAC group and expecting access.** Membership is a filter, not a grant. Users also need site permission [8].
- **Leaving sharing open on RAC sites.** By default, sharing does not follow the policy. Set `AllowSharingOutsideRestrictedAccessControlGroups` to `$false` where it matters [8].
- **Running lifecycle policies straight in active mode.** Use simulation first; enforcement actions are not reversed when you delete a policy [6].

## Limits and licensing (as of December 2026)

| Item | Value | Source |
|---|---|---|
| SAM with Copilot | At least one assigned Microsoft Copilot license | [2] |
| Not included with Copilot | Restricted site creation by apps (needs SAM Plan 1 add-on) | [2] |
| Sensitivity label DAG report | Requires E5 or G5 | [2] |
| RAC groups per site | Up to 10 | [8] |
| RCD latency | More than a week for sites with over 500,000 items | [9] |
| Lifecycle policy CSV scope | Up to 10,000 site URLs | [6][7] |
| Content management assessment | 2 to 72 hours, rerun every 30 days | [5] |
| Agent access report | 1 to 28 days, once every 24 hours, top 100 sites in the portal | [12] |
| Restricted SharePoint Search | New enablement blocked since July 31, 2026; retires January 31, 2027 | [11][16] |
| Microsoft 365 Archive | $0.05 per GB per month above included storage | [15] |

Honest limits: SAM tells you where risk is and gives you blunt controls. It does not understand the meaning of a file. For that you need sensitivity labels and DLP, which are covered in the [unit 18 article on Copilot security and permissions](https://www.m365.fm/learn/course/m365-administration-professional/copilot-security-permissions/). Backup is covered in [unit 16 on Microsoft 365 Backup](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-backup-ransomware/).

## FAQ

### Is SharePoint Advanced Management included with Microsoft 365 Copilot?

Yes, as of December 2026. If at least one user has a Microsoft Copilot license, SharePoint admins get the SAM features that support Copilot [2]. Restricted site creation by apps is not included and needs the Plan 1 add-on, and the sensitivity label report needs E5 or G5 [2].

### What is the difference between Restricted Access Control and Restricted Content Discovery?

RAC is an access boundary. Users outside the control groups cannot open the site, even with a link [8]. RCD only keeps a site out of organization-wide search and Copilot answers. It does not change permissions [9].

### How long does Restricted Content Discovery take to work?

It depends on the number of items and parallel updates. For sites with more than 500,000 items it can take more than a week [9].

### What replaced Restricted SharePoint Search?

Microsoft points to Restricted Content Discovery for discoverability, combined with SAM and Purview for real fixes. New enablement of Restricted SharePoint Search has been blocked since July 31, 2026 [11].

### Does the inactive site policy delete sites?

No. After three monthly notices it can set a site to read-only or, after a read-only period, archive it with Microsoft 365 Archive. Archived sites keep content and permissions and can be reactivated by a tenant admin [7].

### Can I see which Copilot agents access my SharePoint sites?

Yes. The agent access report under **Reports** > **Agent insights** shows how agents interact with SharePoint and OneDrive content over 1 to 28 days, and lets you apply RAC or RCD from the report [12].

## Conclusion and next steps

SharePoint Advanced Management turns the vague fear "Copilot might show something it should not" into lists of sites, owners and actions. Most tenants with a Copilot license already own it [2]. The value comes from order: measure with the assessment, push owners with lifecycle policies and reviews, close the few critical sites with RAC, and hide the rest with RCD only for as long as the cleanup takes.

Next steps:

1. Confirm SAM is available and assign the SharePoint Advanced Management Administrator role to the governance owners [3].
2. Run the content management assessment and record your four baseline numbers [5].
3. Create an ownership policy and an inactive site policy in simulation mode [6][7].
4. Apply RAC to HR, legal, finance and board sites, and block sharing outside the groups [8].
5. Use RCD only with an owner and an end date, and replace Restricted SharePoint Search if it is still active [9][11].
6. Run the agent access report once a month [12].
7. Continue with [unit 12 on SharePoint Premium and document processing](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-premium-document-processing/) and [unit 13 on information architecture for Copilot](https://www.m365.fm/learn/course/m365-administration-professional/information-architecture-for-copilot/).

Related reading on m365.fm: [Restricted Access Control in SharePoint](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-restricted-access-control-guide/), [Restricted Content Discovery guide](https://www.m365.fm/community/u/mirko-p/blog/restricted-content-discovery-sharepoint-guide/), [the SharePoint inactive site policy](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-inactive-site-policy/), [why Copilot turns oversharing into an urgent problem](https://www.m365.fm/community/u/mirko-p/blog/why-copilot-turns-oversharing-into-an-urgent-problem/), and the glossary entries [SharePoint Advanced Management](https://www.m365.fm/entity/sharepoint-advanced-management/), [oversharing](https://www.m365.fm/entity/oversharing/) and [SharePoint Admin Agent](https://www.m365.fm/entity/sharepoint-admin-agent/). The videos and the final test are on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown in the page footer.

1. What is SharePoint Advanced Management? (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/advanced-management (S)
2. SharePoint Advanced Management licensing (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-licensing (S)
3. SharePoint Advanced Management prerequisites (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-prerequisites (S)
4. Get ready for Microsoft Copilot and agents with SharePoint Advanced Management (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices (S)
5. Content management assessment (last updated May 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/content-management-assessment (S)
6. Create a site ownership policy (last updated August 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/site-ownership-policy (S)
7. Manage inactive SharePoint sites (inactive site policy; last updated August 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/inactive-site-policy (S)
8. Restrict SharePoint site access with Microsoft 365 groups and Microsoft Entra security groups (Restricted Access Control; last updated July 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/restricted-access-control (S)
9. Restrict discovery of SharePoint sites and content (Restricted Content Discovery; last updated October 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery (S)
10. Block download policy for SharePoint sites and OneDrive (last updated May 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/block-download-from-sites (S)
11. Restricted SharePoint Search (retirement notice; last updated July 6, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/restricted-sharepoint-search (S)
12. Monitor agent access to SharePoint and OneDrive sites (agent access insights; last updated May 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/insights-on-agent-access (S)
13. SharePoint Admin Agent (last updated October 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/content-governance-agent (S)
14. Get started with Copilot in SharePoint (last updated September 25, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/knowledge-agent-get-started (S)
15. Pricing model for Microsoft 365 Archive (last updated October 22, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/archive/archive-pricing (S)
16. MC1395311: Microsoft SharePoint Online: Retirement of Restricted SharePoint Search (published June 18, 2026). Microsoft 365 message center, Microsoft 365 admin center > Health > Message center (sign-in required). No public Microsoft Learn page states the 2027 dates yet; same source as unit 10.

Competitor pages read for the competitive analysis (not cited in the article): softwareone.com "Five SharePoint Advanced Management features you should be using" (S). The techcommunity.microsoft.com healthcare blog on SAM returned only metadata and was not used.

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 11 "SharePoint Advanced Management". Videos: sYLqzUVuwcU "SharePoint Advanced Management: Stop Copilot Data Leaks" (approach current; "smart licensing and budgeting" chapter predates the Copilot licensing rule [2], flagged in text), Cmf3-Vf1lMs "SharePoint Agent Data Leaks: How to Prevent Them" (four controls still valid; agent creation screens changed, flagged in text without detail; course-level fact: SharePoint .agent files are being replaced by Agent Builder, old ones stop after March 2027, not sourced here and left to unit 20).
- Boundaries: DAG reports and site access reviews in depth are unit 9; Copilot in SharePoint autofill is unit 12; labels and IA are unit 13; Purview DLP for Copilot is unit 18; agent registry and Agent 365 are unit 20. This article links to them.
- Deviation from the governance guide (Unit 11): added prerequisites page with E7 route and the new SharePoint Advanced Management Administrator role [3], content management assessment details [5], lifecycle policy enforcement mechanics [6][7], block download cmdlets [10], agent access report [12], SharePoint Admin Agent [13]. Re-verified RAC, RCD, RSS and licensing facts [2][8][9][11].
- Our recommendation, not from a source: the four baseline numbers, the decision table wording, the RSS replacement order, both worked examples (illustrative numbers).
- Open: whether Copilot Business counts as "Microsoft Copilot license" for SAM [2][3] (no SKU named; text tells readers to check the admin center). SAM Plan 1 add-on price not on Microsoft Learn. RSS full retirement (January 31, 2027) only in MC1395311 [16], not on Learn [11]; consistent with unit 10. Several pages show metadata dates newer than the footer date; footer dates used.
- Volatile: SAM licensing [2][3], RCD latency [9], RSS status [11], agent report limits [12], Archive price [15]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 11 section of `microsoft-365-governance-guide.md`, the English video summaries of sYLqzUVuwcU and Cmf3-Vf1lMs, and 15 Microsoft Learn sources opened today.
- Word count (`wc -w`, H1 to end of conclusion): 4,599. Trimmed from 5,207 in the first pass.
- Internal links checked in repo data: course page (3x), units 9, 10, 12, 13, 16, 18, 20 (slugs from artikel-slugs.txt); blog keys sharepoint-restricted-access-control-guide, restricted-content-discovery-sharepoint-guide, sharepoint-inactive-site-policy, why-copilot-turns-oversharing-into-an-urgent-problem (data/sidebar_related.json); entities sharepoint-advanced-management, oversharing, sharepoint-admin-agent, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-opened [2][3][9][11][12] and the Archive pricing page. Licensing confirmed: Learn names only "Microsoft Copilot" (WW, GCC, GCC-H, DoD), no Copilot Business SKU and no Plan 1 price on Microsoft pages (reseller list prices not cited). Text unchanged; it already tells readers to check the admin center and price list.
- Restricted SharePoint Search: added full retirement on January 31, 2027 from MC1395311 [16] in the body and limits table, consistent with unit 10. Learn [11] still shows only the July 31, 2026 enablement block.
- Agent access [12]: download limit is 1 million sites, not rows; data collection is needed without a SAM license. Fixed.
- [15] replaced with the Archive pricing page, which states $0.05/GB/month and that it is charged only when archived plus active storage exceeds the tenant quota.
- RCD path, cmdlets, 500,000-item latency, prerequisites and roles confirmed. Word count (`wc -w`, H1 to end of conclusion): 4,597.

### Round B: critic/SEO/expert 2026-12-04

- Prev/next links (units 10 and 12), About box, meta title (48) and description (146), 6 FAQs and 2 course page links checked; no overlap with unit 9 (DAG reports are only referenced).
- Reading time corrected to about 18 minutes for 4,597 words, in line with unit 1. No text added. Word count unchanged: 4,597.
