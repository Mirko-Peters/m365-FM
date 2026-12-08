# SEO metadata

| Field | Value |
|---|---|
| Meta title | SharePoint Oversharing: Find and Fix It Before Copilot (54 characters) |
| Meta description | Find SharePoint oversharing with access reports and Purview data risk assessments, then fix it with owners, sharing defaults and labels before Copilot. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-oversharing-controls/` |
| Main keyword | SharePoint oversharing |
| Search intent | Problem solving: "Copilot will show people files they should not see because our SharePoint is overshared. How do we find the overshared sites and files, which fix fits which problem, and how do we keep it from coming back?" Audience: security, compliance and data protection practitioners working with SharePoint admins |
| Secondary keywords | Copilot oversharing, oversharing remediation, data access governance reports, Everyone except external users, EEEU, Anyone links, default sharing link type, site access review, Purview data risk assessment, DSPM oversharing, Restricted Content Discovery, sensitivity label default sharing link |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4567 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "SharePoint oversharing Copilot how to fix" and "SharePoint agent data security oversharing". Page one is dominated by Microsoft: the SharePoint best practices page for Copilot, the "Get ready for Copilot with SharePoint Advanced Management" page, the Copilot deployment blueprint for oversharing, Tech Community posts ("Mitigate oversharing to govern Microsoft 365 Copilot and agents", the E3 and E5 blueprint episodes) and Learn training units. Partner blogs and Substack posts repeat the same tool list.

| Page | Strengths | Gaps |
|---|---|---|
| SharePoint best practices for Copilot (Learn) | official tool sequence, quotes on sharing defaults | tool-centric; no triage logic, no owner process, no metrics |
| Copilot oversharing blueprint (Learn) | clear three-pillar framing | detail sits in a PowerPoint and PDF; the page itself lists no steps |
| Tech Community blueprint posts | E3 and E5 variants | written as announcements, partly outdated feature names |
| Partner blogs | readable checklists | rarely separate SharePoint reports from Purview data risk assessments; no "which fix for which cause" |

**Gaps this article fills:** a cause-to-control map for oversharing (EEEU, org-wide links, Anyone links, broken inheritance, public groups, guests); how the SharePoint view (access reports) and the Purview view (data risk assessments) fit together; a triage rule for what to fix first; the preventive layer most guides skip (default link types, link expiration, labels that set sharing defaults); and a 90-day program with metrics. The SharePoint Advanced Management tool tour and the scripted permission audit are not repeated here: they are covered in the M365 Administration Professional course.

---

# SharePoint Oversharing: Find and Fix It Before Copilot Surfaces It

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** SharePoint oversharing means content is open to more people than need it, usually through "Everyone except external users", organization-wide or Anyone links, public groups and forgotten guests. Copilot does not break permissions, but it finds everything a user can open, so oversharing turns into visible answers [2][12]. Find it with SharePoint data access governance reports and Purview data risk assessments, fix the worst sites with owners through site access reviews, hide what cannot be fixed quickly with Restricted Content Discovery, and stop new oversharing with stricter sharing defaults and sensitivity labels [3][4][5][6][10].

> **Key takeaways**
> - Microsoft says it plainly: "By default, SharePoint sets sharing settings to the most permissive option" [2]. Oversharing is the default state, not an accident.
> - Use two lenses. SharePoint reports show where access is broad. Purview data risk assessments show where broad access meets sensitive data, down to item level [3][5].
> - Owners fix, IT steers. Site access reviews send each owner a review request for the problems on their site, and IT tracks completion [4].
> - Restricted Content Discovery keeps a site out of Copilot and org-wide search but "doesn't change existing permissions". Treat it as a temporary bridge [10].
> - Prevention beats cleanup: set the default link type to specific people, make Anyone links expire, and use sensitivity labels that set sharing defaults per site [6][7][8].
> - As of December 2026, the SharePoint Advanced Management features for oversharing are included once your tenant has at least one Microsoft Copilot license; the sensitivity label report also needs E5 or G5 [11].

> **About this unit:** This is unit 13 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Teams channel types and permission audits](https://www.m365.fm/learn/course/data-security-compliance-professional/teams-channel-types-data-access/). This unit turns audit results into an oversharing program. The next unit applies the same thinking to [SharePoint agents and data leaks](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-agent-data-security/).

## Why oversharing becomes visible with Copilot

Oversharing existed long before AI. A contract library shared with the whole company in 2019 hurt nobody as long as nobody went looking. Copilot changes the odds: it searches on the user's behalf for every prompt and pulls in whatever matches.

Microsoft Purview documents the rule that Copilot follows: data "is never returned to the user or used by a large language model (LLM) if the user doesn't have access to that data" [12]. The SharePoint guidance says the same for agents: "Copilot and agents retrieve data from Microsoft Graph and respect existing permissions, sharing settings, and policies" [2]. Copilot only shows what you already allowed. If you allowed too much, Copilot is the fastest way to find out.

The unit video, "Stop Copilot Data Leaks: SharePoint Advanced Management Guide", uses a castle picture: basic permissions are the moat, SharePoint Advanced Management (SAM) adds walls (policies) and watchtowers (data access governance reports), and site owners become the guards. That picture still works. Three details in the video are outdated as of December 2026:

- The video presents SAM as part of SharePoint Premium. Today, the SAM features for oversharing are included once the tenant has at least one Microsoft Copilot license [11].
- It mentions report windows of 30 days. The activity reports now cover the last 28 days [3].
- It describes a per-user SAM license split. Use the licensing page instead of the video for budget decisions [11].

Its three-step playbook (run the reports, restrict high-value sites, schedule owner reviews) is still the right core. This article adds the Purview side and prevention.

## The six causes of SharePoint oversharing

Each cause has a different fix, and most tenants have all six.

| Cause | How it looks | Typical origin | First fix |
|---|---|---|---|
| "Everyone except external users" (EEEU) in a site or group | Every employee can open the site | Someone wanted "everyone in the company" to see one page | Owner removes EEEU from SharePoint groups [4] |
| "People in your organization" links | Any employee with the link, and Copilot for anyone who has used it, can open the file | Default link type left at organization level | Change the default link type; owners clean up links [4][7] |
| Anyone links | Content works without sign-in | External sharing set to Anyone; no expiration | Force expiration, limit to view, or turn off [6] |
| Public Microsoft 365 groups and teams | Content open to all internal users | Team created as public by default or habit | Container label with privacy set to Private [9] |
| Broken inheritance | Single folders or files shared far wider than the site | Years of ad hoc sharing | Permissions baseline review by owners [4] |
| Stale guests and leavers in groups | Access long after a project ended | No guest expiration, no owner | Guest access expiration; owner review [6][4] |

EEEU is the classic cause: Microsoft's "Sites and files shared via special SharePoint groups" snapshot identifies content "effectively public" through EEEU or "Everyone" [3]. Organization links are the silent one. A "People in your organization" link on a salary file does not show up in the member list, only in sharing link reports.

## Two lenses: SharePoint reports and Purview risk assessments

Security teams often ask which tool finds oversharing. The honest answer is two tools that look from different sides.

### Lens 1: data access governance reports (SharePoint)

Data access governance (DAG) reports in the SharePoint admin center show where access is broad [3]. As of December 2026 there are two kinds:

- **Snapshot reports:** "Site permissions across your organization" (marked as recommended), "Site permissions for users", "Sites and files shared via special SharePoint groups" and "Sensitivity label applied to files" [3].
- **Activity reports:** "Sharing links" (Anyone, People in the organization, Specific people) and "Shared with Everyone except external users", both for the last 28 days [3].

Microsoft recommends snapshot reports quarterly and activity reports monthly [3]. From a report you can apply Restricted Access Control, open a change history report, or start a site access review [3]. DAG reports are site-level: they show that the HR site has 4,000 users with access, not whether its files are sensitive. Report columns, limits and a scripted alternative are in the [SharePoint permission audit article](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-permission-audit/) of the M365 Administration Professional course.

### Lens 2: data risk assessments (Purview DSPM)

Microsoft Purview Data Security Posture Management (DSPM) adds the data side. Its data risk assessments sit under **DSPM** > **Discover** > **Data risk assessments**, and Microsoft's reasoning is direct: "generative AI amplifies the problem of oversharing data" [5].

What you get, as of December 2026 [5]:

- **A default assessment** that runs weekly for the top 100 SharePoint sites by usage. The first results appear after a four-day delay.
- **Custom assessments** for selected users and sites. Results appear after at least 48 hours, and assessments expire after 30 days; duplicate one to rerun it.
- **Per-site tabs** for Overview, Identify, Protect and Monitor. Monitor shows items shared with anyone, with everyone in the organization, with specific people and externally.
- **Item-level scanning** as an option for up to 10 SharePoint sites. An item counts as "potentially overshared" if it has a sharing link for external or anonymous users, and you see its label and owner. OneDrive is not supported for item-level scanning.
- **A limit of 200,000 items per location.** Above 100,000 files per location, counts "might not be accurate".

The strength of this lens is the combination: 2,000 users on a site with no sensitive data is a cleanup task; 2,000 users on 300 files with card numbers is an incident waiting to happen. DSPM as a whole, including its AI activity views, is unit 18 of this course: [Purview DSPM for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dspm-for-ai/). Here you only need the assessments.

### Which lens answers which question

| Question | SharePoint DAG reports | Purview data risk assessment |
|---|---|---|
| Which sites have the broadest access? | Yes, snapshot report [3] | Partly, top sites by usage [5] |
| Where were many links created last month? | Yes, activity report, 28 days [3] | No |
| Which overshared sites hold sensitive data? | Only label counts (needs E5 or G5) [3][11] | Yes, sensitive information types per site [5] |
| Which single files are overshared? | No, site-level | Yes, item level for up to 10 sites [5] |
| Can I send owners a review? | Yes, site access review [4] | Yes, starts a SharePoint site access review [5] |
| Can I block Copilot for a label? | No | Yes, via a DLP policy [5] |

Run both. Use DAG reports for breadth and DSPM for depth.

## Triage: what to fix first

You will find more problems than you can fix in a quarter. Microsoft's own rule is the base: "Sites where multiple risk signals overlap are considered high risk" [2].

Score each site on three signals:

1. **Exposure:** EEEU or Everyone in permissions, organization or Anyone links, guest count, number of users with access.
2. **Sensitivity:** sensitive information types or labeled files found by DSPM or the label report.
3. **Activity:** recent link creation or recent use in Copilot. The agent access report in SharePoint shows which sites agents read [14].

| Tier | Signals | Action | Target time |
|---|---|---|---|
| 1 | Broad exposure and sensitive data | Restrict now (Restricted Content Discovery or Restricted Access Control), then owner review | Within 1 week |
| 2 | Broad exposure, sensitivity unknown | Owner review; run item-level scan if the site matters | Within 30 days |
| 3 | Sensitive data, narrow access | Labels and DLP; no access change | Next label wave |
| 4 | Broad exposure, nothing sensitive | Fix through default settings and lifecycle policies | Ongoing |

Keep the tier list in a ticket system with an owner and a date per site.

## Fix with owners: site access reviews

IT cannot judge whether 400 people need the marketing archive. The site owner can. SharePoint site access reviews put that decision where it belongs [4].

How it works, as of December 2026 [4]:

1. In the SharePoint admin center, go to **Reports** > **Data access governance**, open a supported report, select sites and choose **Initiate site access review**. Supported are the sharing link reports, the EEEU report and the oversharing baseline report using permissions.
2. The owner receives an email tailored to the problem and a link to a review page. For EEEU, the owner can remove "Everyone except external users" from SharePoint groups and review items shared with EEEU in the last 28 days. For links, the owner sees files with links, who created them, and a **Manage access** button. For the permissions baseline, items are ranked by the number of users with access.
3. The owner selects **Complete review** and adds a comment, which goes back to IT.
4. IT tracks status on the **My review requests** tab. A review stays "pending" until the owner completes it.

Limits to plan around [4]:

- Up to 100 sites per batch from the web view; use PowerShell for more.
- Up to 1,000 reviews per calendar month from the site permissions report.
- SharePoint sites only, not OneDrive accounts.
- Check owner availability first. A review sent to an owner who left the company fails.

Three practices make reviews work: write the comment for a non-expert ("Your site is visible to all 6,000 employees and contains salary data" gets action, "Please review permissions" does not); send reviews in waves of 20 to 50 sites after telling the department head; and escalate a tier 1 review that is pending for 30 days to the owner's manager.

## Contain what owners cannot fix fast

Some tier 1 sites need protection before the owner has time. SAM gives you two containment controls. They are explained in depth in the [SharePoint Advanced Management article](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/); the security view in short:

- **Restricted Content Discovery (RCD)** limits discovery in organization-wide search "and Microsoft Copilot responses" and removes AI entry points such as the Copilot button and agent creation on the site [10]. It "doesn't change existing permissions", does not remove content from the index, and does not affect a document the user already has open [10]. It is SharePoint only, not OneDrive. For sites with more than 500,000 items, a change could take more than a week to show [10]. Microsoft calls it "a temporary governance control" [10].
- **Restricted Access Control (RAC)** is a real access boundary: "Users who aren't part of the specified group can't access the site or its contents, even if they had prior access through permissions or a link" [2].

The decision rule: if the wrong people can open the site, use RAC or fix permissions, because RCD only hides the problem. If the right people have access but the site should not feed Copilot for now, RCD is the bridge. eDiscovery and auto-labeling keep working on RCD sites [10].

Every RCD site needs an end date. A tenant with 300 RCD sites and no plan has not fixed oversharing. It has switched Copilot off in slow motion.

## Prevent new oversharing: sharing defaults

Cleanup without prevention is a treadmill. Every week users create new links with whatever default the tenant offers. Microsoft's best practices page puts sharing settings right after lifecycle cleanup for that reason [2].

### Tenant level

In the SharePoint admin center, go to **Policies** > **Sharing** [6]. Review these settings:

| Setting | What it does | Recommendation |
|---|---|---|
| External sharing level | Anyone, New and existing guests, Existing guests, or Only people in your organization; OneDrive can be stricter, never looser than SharePoint [6] | Use "New and existing guests" unless you have a documented need for Anyone links |
| Anyone link expiration | Require all Anyone links to expire and set the maximum days; shorter new settings also shorten existing links [6] | Set a short maximum, for example 30 days |
| Anyone link permissions | Restrict Anyone links to view only for files and folders [6] | View only |
| File and folder links | Sets the link type shown by default when users share [6] | Specific people |
| Guest access expiration | Guest access to a site or OneDrive expires after a set number of days [6] | Set it; owners can extend |
| Limit external sharing by domain | Allow or block list, up to 5,000 domains [6] | Allow list for regulated units |

The recommended values are this course's opinion, not Microsoft defaults. The page does not state default day counts [6].

### Site level

Some sites need stricter defaults than the tenant. In **Sites** > **Active sites**, select the site, then **Sharing**. Under **Default sharing link type**, clear **Same as organization-level setting** and choose a stricter type; do the same for **Default link permission** [7]. For Teams private or shared channel sites you need `Set-SPOSite` in PowerShell [7]. Two limits: the default applies only to libraries in the new experience, and it does not affect Outlook Web App, Outlook 2016 or Office clients before Office 2016 [7].

A default is not a block: you "might want to enable users to send 'Anyone' links, but you might not want this type of link to be the default" [7]. Most people take what the dialog offers, so the default decides most links.

## Prevent new oversharing: labels on sites and files

Per-site settings do not scale to 20,000 sites. Labels do, because they carry the settings to every site and file.

### Container labels for sites, groups and teams

A sensitivity label with the **Groups & sites** scope can set, among others [9]:

- **Privacy:** Public or Private, locked while the label is applied. A "Confidential" label set to Private stops new public teams for that data class.
- **External user access** and **external sharing from labeled SharePoint sites**, from Anyone down to only people in your organization.
- **Access from unmanaged devices** and **authentication contexts**, both through Microsoft Entra Conditional Access.
- **Private teams discoverability** and **shared channel** invitation rules.

Container labels do not label the files inside the site [9].

### Labels that set the default link type

A label can also set the default sharing link type for a site and for documents. The settings are `DefaultSharingScope` (SpecificPeople, Organization or Anyone), `DefaultShareLinkPermission` (View or Edit) and `DefaultShareLinkToExistingAccess` [8]. You set them with `Set-Label` and the `AdvancedSettings` parameter in Security & Compliance PowerShell [8]:

```powershell
Set-Label -Identity <label GUID> -AdvancedSettings @{DefaultSharingScope="SpecificPeople"}
Set-Label -Identity <label GUID> -AdvancedSettings @{DefaultShareLinkPermission="View"}
```

When the site default and the document default differ, "the more restrictive scope settings will be applied" when the user shares the document [8]. A "Highly Confidential" file in a broadly shared site therefore still opens the share dialog with "Specific people". Microsoft calls these settings "a safe baseline" because users can still change the link before sending [8]. Label design itself is unit 3 of this course: [sensitivity labels](https://www.m365.fm/learn/course/data-security-compliance-professional/sensitivity-labels-microsoft-365/). Applying labels automatically at scale is unit 15: [automatic labeling and document processing](https://www.m365.fm/learn/course/data-security-compliance-professional/autolabeling-document-processing/).

### The Copilot-specific layer

Permissions decide who can open a file. Purview DLP decides whether Copilot may use it. The DLP rule for the Copilot location stops Copilot from processing items with chosen labels, but "the item could be available in the citations of the response" [13]. DSPM offers the same control from the assessment: "Restrict access by label" uses DLP "to stop Microsoft 365 Copilot and agents from summarizing data with selected sensitivity labels" [5]. Policy changes can take up to four hours to reach Copilot [13]. Unit 5 covers these rules: [DLP for Microsoft 365 Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/). DLP is not an oversharing fix. It is the safety net for files that are correctly shared but should not feed AI answers.

## A 90-day oversharing program

Microsoft's oversharing blueprint organizes the work in three pillars: remediate oversharing, set up guardrails, and meet regulations [1]. It aims to "reduce Copilot exposure quickly, then harden your environment with enforceable defaults" [1]. The plan below applies that idea in three phases.

**Days 1 to 30: see and contain**

- [ ] Confirm licensing: at least one Copilot license for the SAM oversharing features; E5 or G5 for the label report [11].
- [ ] Run the site permissions snapshot, the EEEU activity report and the sharing link activity report [3].
- [ ] Check that the DSPM default assessment has run; create a custom assessment for your known sensitive sites [5].
- [ ] Build the tier list. Put RCD or RAC on tier 1 sites with an owner and end date [10].
- [ ] Change the tenant default link type and Anyone link expiration [6].

**Days 31 to 60: fix with owners**

- [ ] Start site access reviews for tier 1 and tier 2 sites, in waves [4].
- [ ] Run item-level scans for up to 10 high-value sites and remove the worst Anyone and external links with the owners [5].
- [ ] Publish container labels with Private privacy and stricter sharing for Confidential and above [9].
- [ ] Turn on the label-based Copilot DLP rule in simulation, then enforce [13].

**Days 61 to 90: lock in**

- [ ] Rerun the activity reports and compare with day 1 [3].
- [ ] Remove RCD from sites whose reviews are complete [10].
- [ ] Add label-based default link types for Confidential documents [8].
- [ ] Write the operating rhythm: monthly activity reports, quarterly snapshots, weekly DSPM check [3][5].

### Metrics that show progress

| Metric | Source | Direction |
|---|---|---|
| Sites with EEEU in permissions | Special groups snapshot [3] | Down |
| Org-wide and Anyone links created in 28 days | Sharing link activity report [3] | Down |
| Potentially overshared items on assessed sites | DSPM item-level scan [5] | Down |
| Site access reviews completed vs. sent | My review requests [4] | Up, above 80 percent |
| Sites with RCD past their end date | Your ticket system | Zero |

## Worked example: the finance site nobody owned

The following scenario is illustrative, built from common patterns.

A manufacturer with 6,000 employees starts a Copilot pilot. In week one, a pilot user asks Copilot for "last year's bonus approvals" and gets a summary with names and amounts. The source is a finance team site created in 2020.

**Find.** The EEEU report lists the site, and the snapshot shows EEEU in the visitors group with 6,000 users [3]. The DSPM default assessment shows hundreds of files with sensitive data [5].

**Contain.** Same day, IT enables **Restrict content from Microsoft Copilot** on the site [10]. The finance team keeps working; the tier 1 ticket gets an end date in four weeks.

**Fix.** The listed owner left in 2023. IT assigns the finance controller as owner and starts a site access review that names the problem: EEEU on the site and 37 files with organization links [4]. The controller removes EEEU, deletes 31 links and keeps six for the auditors as specific-people links. A custom DSPM item-level scan confirms that the remaining exposure is gone [5].

**Prevent.** The site gets the "Confidential - Finance" container label with privacy set to Private and external sharing limited to existing guests [9]. The tenant default link type moves from organization to specific people [6]. The bonus files get a "Highly Confidential" label, and the Copilot DLP rule keeps their content out of summaries [13].

**Close.** After the review, IT turns RCD off. Copilot again answers finance questions for finance users, and only for them.

## Common mistakes

- **Treating RCD as the fix.** It hides content from Copilot and org-wide search. It does not remove access. A user who knows the URL still opens the file [10].
- **Cleaning without changing defaults.** If the default link stays "People in your organization", new organization links appear the next day [7].
- **Sending reviews to absent owners.** Fix ownership first, or reviews fail and stay unanswered [4].
- **Looking only at SharePoint.** Site access reviews and RCD do not cover OneDrive [4][10]. Personal OneDrive folders shared with the whole company need a separate plan, such as DSPM assessments and user guidance.
- **Using DLP to hide overshared files.** The Copilot DLP rule keeps content out of the answer, but the item can still appear in citations [13]. If the file name itself is sensitive, fix access.
- **Forgetting channel sites.** Private and shared channel sites have their own permissions and defaults (unit 12).

## Limits and licensing (as of December 2026)

| Item | Value | Source |
|---|---|---|
| SAM oversharing features | Included with at least one Microsoft Copilot license: DAG reports, EEEU insights, sharing link reports, site access review, RAC, RCD, block download, agent insights | [11] |
| Sensitivity label report | Requires E5 or G5 | [11] |
| E5 without SAM | DAG activity reports only, up to 10,000 sites, no snapshot reports, no remedial actions | [3] |
| Activity report window | Last 28 days | [3] |
| Site access reviews | 100 sites per batch in the web view; 1,000 per month from the permissions report; no OneDrive | [4] |
| DSPM default assessment | Weekly, top 100 sites by usage, first results after 4 days | [5] |
| DSPM item-level scan | Up to 10 SharePoint sites; 200,000 items per location; no OneDrive | [5] |
| RCD latency | Can take more than a week for sites with over 500,000 items | [10] |
| 21Vianet | No DAG reports and no site access reviews | [3][4] |

As of December 2026, neither the data risk assessment page [5] nor the Purview service description states a license for data risk assessments. Confirm the entitlement for your plan with Microsoft before you build the program on them.

## FAQ

### How do I find overshared files in SharePoint?

Start with the SharePoint admin center: **Reports** > **Data access governance**. The "Site permissions across your organization" snapshot and the EEEU and sharing link activity reports show which sites are broadly open [3]. Then use a Purview DSPM data risk assessment to see which of those sites hold sensitive data, with item-level scanning for up to 10 sites [5].

### Does Copilot ignore SharePoint permissions?

No. Data "is never returned to the user or used by a large language model (LLM) if the user doesn't have access to that data" [12]. The risk is permissions that are wider than intended.

### What is "Everyone except external users" and should I remove it?

It is a built-in group that contains every internal user. Content shared with it is effectively public inside the company [3]. Remove it from sites that hold anything beyond company-wide information. Site owners can do this in a site access review [4].

### Is Restricted Content Discovery enough to stop Copilot oversharing?

Only for a while. It keeps a site out of org-wide search and Copilot responses, but it "doesn't change existing permissions" and Microsoft designs it as "a temporary governance control" [10]. Fix the permissions, then turn it off.

### How do I change the default sharing link in SharePoint?

For the tenant, go to **Policies** > **Sharing** and set **File and folder links** [6]. For one site, go to **Active sites**, select the site, choose **Sharing**, clear **Same as organization-level setting** under **Default sharing link type** and pick a stricter type [7]. To set it by classification, use a sensitivity label with `DefaultSharingScope` [8].

### Do I need SharePoint Advanced Management to fix oversharing?

Sharing settings and labels work without it. The reports, site access reviews, RAC and RCD are SAM features, included as of December 2026 once the tenant has at least one Microsoft Copilot license [11].

## Conclusion and next steps

SharePoint oversharing is not a Copilot bug. It is the sum of permissive defaults, convenient links and sites without owners. The fix has four parts: see it with two lenses (SharePoint reports for breadth, Purview risk assessments for sensitivity), triage by overlapping risk signals, let owners fix their own sites through access reviews, and stop the inflow with stricter defaults and labels. Containment with Restricted Content Discovery buys time. It is not the goal.

Next steps:

1. Run the three DAG reports and check the DSPM default assessment this week.
2. Build a tier list and put an owner and a date on every tier 1 site.
3. Change the tenant default link type to specific people and set Anyone link expiration.
4. Plan your first wave of site access reviews.

Continue with unit 14, [SharePoint agents and data leaks](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-agent-data-security/). Related: unit 16, [Copilot and broken permissions](https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-access-risks/), and unit 11, [SharePoint governance for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-governance-for-ai/). All units are on the [Data Security and Compliance Professional course page](https://www.m365.fm/learn/course/data-security-compliance-professional/). Background terms: [oversharing](https://www.m365.fm/entity/oversharing/), [Everyone except external users](https://www.m365.fm/entity/everyone-except-external-users/), [SharePoint sharing links](https://www.m365.fm/entity/sharepoint-sharing-links/) and [Restricted Content Discovery](https://www.m365.fm/entity/restricted-content-discovery/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened on December 4, 2026 in this session. (S) = opened today. Dates are the "last updated" dates shown on the pages.

1. Secure and govern Microsoft Copilot: Foundational deployment guidance (Microsoft 365 Copilot deployment blueprint for oversharing; last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-blueprint-oversharing (S)
2. Get ready for Microsoft Copilot and agents with SharePoint Advanced Management (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices (S)
3. Data access governance reports for SharePoint sites (last updated July 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/SharePoint/data-access-governance-reports (S)
4. Initiate site access reviews for data access governance reports (last updated July 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/site-access-review (S)
5. Prevent oversharing with data risk assessments from Data Security Posture Management (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/purview/data-security-posture-management-oversharing (S)
6. Manage sharing settings for SharePoint and OneDrive (last updated June 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/turn-external-sharing-on-or-off (S)
7. Change the default sharing link for a site (last updated June 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/change-default-sharing-link (S)
8. Use sensitivity labels to configure the default sharing link type for sites and documents in SharePoint and OneDrive (last updated September 26, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/purview/sensitivity-labels-default-sharing-link (S)
9. Use sensitivity labels to protect content in Microsoft Teams, Microsoft 365 groups, and SharePoint sites (last updated May 7, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/purview/sensitivity-labels-teams-groups-sites (S)
10. Restrict discovery of SharePoint sites and content (Restricted Content Discovery; last updated October 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery (S)
11. SharePoint Advanced Management licensing (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-licensing (S)
12. Use Microsoft Purview to manage data security and compliance for Microsoft 365 Copilot and Microsoft 365 Copilot Chat (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
13. Learn about the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location (last updated November 10, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about (S)
14. Monitor agent access to SharePoint and OneDrive sites (agent access insights; last updated May 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/insights-on-agent-access (S)

# Editorial notes

- Video flag: the unit video (sYLqzUVuwcU, "Stop Copilot Data Leaks: SharePoint Advanced Management Guide", 17:58) frames SAM as part of SharePoint Premium, cites 30-day report windows and a per-user SAM license split. The article corrects these against [3] and [11]. Its three-step playbook is kept.
- Overlap control: SAM feature details (RAC PowerShell, block download, lifecycle policies) stay in the M365 Administration Professional article on SharePoint Advanced Management; the scripted audit stays in the SharePoint permission audit article. Both are linked, not repeated. DSPM for AI as a whole is left to unit 18, Copilot DLP rules to unit 5.
- The oversharing blueprint page [1] only lists the three pillars; its step detail is in a PowerPoint and PDF that were not opened. The 90-day plan is this course's own structure and is labeled as applying the blueprint's idea.
- Recommended sharing values (30-day Anyone expiry, view only, specific people default) are marked as the course's opinion. [6] states no default day counts.
- The worked example is illustrative and marked as such.
- Licensing for Purview data risk assessments is not stated on [5], [12], the DSPM for AI considerations page or the Purview service description (checked in Round A); the article says so. The "oversharing baseline report using permissions" in [4] is the "Site permissions across your organization" report: [4] uses that name in its limits section (confirmed in Round A).
- The WebFetch budget ran out once during research; research continued after the hourly reset.

## Review log

### Round 1: draft 2026-12-04

- Opened today: [1] to [14].
- Word count (`wc -w`, H1 to end of conclusion): 4545.
- Internal links: course page (3x), unit 12 (previous), unit 14 (next, 2x), units 3, 5, 11, 15, 16, 18; M365 Administration Professional articles on SharePoint Advanced Management and SharePoint permission audit; entities oversharing, everyone-except-external-users, sharepoint-sharing-links, restricted-content-discovery, mirko-peters (all present in data/entities.json).
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Reopened on Microsoft Learn: [2], [3], [4], [5], [10], [11], [13], plus the Purview service description and the DSPM for AI considerations page (licensing check only). Quotes, limits, paths and dates confirmed.
- Data risk assessment licensing: no Microsoft page states it; licensing note reworded to say so and to confirm with Microsoft.
- [5] title corrected to the page title. RCD latency hedged ("could take more than a week") as on [10].
- Baseline report open question resolved via [4].
- Word count unchanged: 4545.

### Round B: critic/SEO/expert 2026-12-04

- Search intent, short answer before the first H2, FAQ (6), course page (3x), prev/next links checked: OK.
- Fixed "three containment controls" to "two" (only RCD and RAC are described). Keyword added to one H2.
- Reopened [1] and [2] on Microsoft Learn: titles updated to the current page titles ("Secure and govern Microsoft Copilot: Foundational deployment guidance"; "Get ready for Microsoft Copilot and agents with SharePoint Advanced Management"), same as units 14 and 16. Blueprint quotes and three pillars confirmed.
- Actual word count corrected: 4567 (the table said 4545).
