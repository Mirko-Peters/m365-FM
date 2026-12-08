# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power BI in Microsoft 365: Teams, SharePoint and Adoption (57 characters) |
| Meta description | Where Power BI reports live in Teams, SharePoint, Excel, PowerPoint and Outlook, who needs which license, and how to measure and grow adoption. (143 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-microsoft-365-adoption/` |
| Main keyword | Power BI in Microsoft 365 |
| Search intent | Informational and practical: "Where can I put my Power BI reports inside Microsoft 365 so people actually use them, what do viewers need, and how do I know it worked?" Audience: report authors and BI leads who publish to the Power BI service and want reports used in Teams, SharePoint and Office |
| Secondary keywords | Power BI in Teams, Power BI tab Teams, embed Power BI in SharePoint, Power BI web part, Power BI PowerPoint add-in, Analyze in Excel, Power BI in Outlook, Power BI adoption, Power BI usage metrics, Power BI org apps, Power BI endorsement |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,459 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Power BI in Microsoft Teams SharePoint embed reports adoption" and related phrases. Page one is Microsoft Learn (the Teams collaboration and Teams embedding articles, the "Collaborate and share" overview, a Learn training module on Teams and SharePoint), the microsoft.com "Power BI and Microsoft 365" marketing page, a university IT page on the drawbacks of sharing reports only in Teams, a Packt book excerpt on SharePoint embedding and community forum threads.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn articles on Teams and SharePoint | exact steps, limits, license rules per surface | one article per surface, no comparison, no adoption view |
| microsoft.com "Power BI and Microsoft 365" | the big picture of Teams, Excel and PowerPoint | marketing level, no permissions or license detail |
| University IT page on sharing only in Teams | honest about permission traps | narrow, one surface, not current |
| Forum threads (embedding apps in SharePoint or Teams) | real problems from real tenants | scattered, answers often outdated |

**Gaps this article fills:** No single page compares all Microsoft 365 surfaces for Power BI in one table with what the author needs and what the viewer needs. None of the top results connects "where the report lives" with "how you prove people use it". This article gives that map, the one permission rule that breaks most embedding projects, a license check as of December 2026, a lockdown note on Publish to web and an adoption plan based on Microsoft's Fabric adoption roadmap with usage metrics and endorsement. Licensing in depth, data alerts and Copilot have their own units in this course and are only linked.

---

# Power BI in Microsoft 365: Where Reports Live in Teams, SharePoint and Office, and How to Get Them Used

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Power BI in Microsoft 365 means your reports show up where people already work: as a tab in a Teams channel or chat, as a web part on a SharePoint page, as a live slide in PowerPoint, as a PivotTable in Excel and as an app in Outlook and the Microsoft 365 app [1][4][7]. None of these surfaces shares the report for you. Every viewer still needs permission in Power BI and a fitting license: Pro or Premium Per User, or a free license if the workspace sits on a Premium (P) capacity or a Fabric F64 or larger capacity, as of December 2026 [1][3]. Adoption then comes from trusted content, a clear home for each report and usage metrics that show what people open [9][10][12].

> **Key takeaways**
> - Embedding never grants access. Microsoft says this for Teams and for SharePoint in nearly the same words [1][3]. Plan permissions before you plan pages.
> - Free viewers work only on a P capacity or on F64 and larger. On smaller F SKUs every viewer needs Pro or PPU, as of December 2026 [1][3].
> - Publish to web makes a report public with no sign-in. Treat it as an exception with an owner, not as a sharing method [11].
> - Usage metrics keep 90 days of data and only owners and editors see them. Export what you need before it rolls off [10].
> - Endorsement (promoted and certified) tells people which report to trust [9].

> **About this unit:** This is unit 1 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit is about the last mile: where finished reports live in Microsoft 365 and how you make sure people use them. The rest of the course goes back to the start and builds the report, beginning with [Power Query in Power BI](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-query-explained/).

## Why the "where" decides adoption

Most reports do not fail because the numbers are wrong. They fail because nobody opens them. A sales manager lives in Outlook and Teams, a project lead on a SharePoint site, a controller in Excel. If your report sits only in a workspace at app.powerbi.com, each of them has to remember a URL and find the right page. Most will not.

Microsoft's overview lists the Microsoft 365 surfaces: Teams channels and meetings, SharePoint Online pages, PowerPoint slides, Excel PivotTables, Outlook and other Microsoft 365 apps, plus Power Automate for scheduled distribution [4]. The report itself stays in the Power BI service. Every surface is a window onto the same item, with the same data, row-level security and refresh schedule. So you design once, but test the page inside a Teams tab and a SharePoint column before you announce it. And the window never changes who may look through it.

The video in this unit, "Power BI in Microsoft 365: Embedded Analytics, Fabric and How To Finally Get Adoption" (17:52), makes the same point from the business side. Menu names in Power BI change often. If the video shows a screen that differs from what you see today, follow the current Microsoft Learn pages cited here.

## The map: every place a Power BI report can live

Use this table to pick the right surface for each audience. It is based on the Microsoft Learn articles for each surface, as opened on December 8, 2026.

| Surface | What the viewer gets | What the author needs | What the viewer needs | Best for |
|---|---|---|---|---|
| Teams tab (channel or chat) | Interactive report inside the conversation | Viewer role or higher in the workspace, or permission to the app [2] | Teams access to the channel or chat and permission in Power BI [2] | A team that discusses the same numbers every week |
| Power BI app for Teams | The full Power BI home inside Teams, with an "In Teams" list of all tabs [1] | Power BI app enabled in the Teams admin center [1] | A Power BI license and sign-in [1] | People who use Power BI daily but rarely open the browser |
| SharePoint Online web part | Interactive report on a modern page [3] | Pro or PPU license [3] | Pro or PPU, or content on Premium capacity [3] | Intranet pages, project sites, department portals |
| PowerPoint add-in | Live, interactive report page or visual on a slide [5] | Access to the report | Fabric Free plus Pro, unless content is on Premium or F64 or larger [5] | Monthly reviews and board decks |
| Excel (Analyze in Excel and connected PivotTables) | PivotTables on the live semantic model [6] | Build permission or Contributor role [6] | Same: Build permission and a license [6] | Analysts and finance teams who think in pivots |
| Outlook and Microsoft 365 app | Power BI content inside Outlook for the web, Outlook for Windows and the Microsoft 365 app [7] | Nothing extra; installed with the Teams app [7] | Access and license as in the service | Managers who live in their inbox |

**Publish to web** is missing on purpose; it has its own section below, because it is public. **Power BI Embedded** ("app owns data") is a developer project for customer-facing apps, not a report author task [3].

## Power BI in Microsoft Teams

Teams is the surface most organizations try first. There are three parts, and it helps to keep them apart.

### The Power BI app for Teams

The app brings the Power BI service into Teams: Power BI tabs in channels and chats, link previews when people paste links, chats started from a filtered report view, an **In Teams** list of all your tabs, notifications in the Teams activity feed and Teams mobile support [1].

Check one admin setting first: "Ensure the Power BI app is enabled in the Teams Admin center apps list" [1]. If it is blocked, the tab never appears in the **+** menu. And note the side effect: "If you install the Power BI app in Microsoft Teams, you also install it in Outlook and Microsoft 365" [7].

### Add a Power BI tab to a channel or chat

Microsoft's steps, as of December 2026 [2]:

1. Open a channel or chat in Microsoft Teams and select the **+** icon.
2. Select the **Power BI** tab.
3. Select **Save** to add the tab and go to report configuration.
4. Choose one: paste a Power BI link and select **Add tab**, select **Browse workspaces**, or select **Create new**.

To embed, you need "at least a Viewer role in the workspace that hosts the item" or "permission to view the organizational app" [2]. People who open the tab need two things: access to the channel or chat in Teams, and permission to the item in Power BI [2].

Practical tips: embed the app, not the workspace report, for wide audiences, so the tab shows the published version and not your work in progress. Name the tab after the question ("Weekly pipeline"), not the file. Pin one report tab per channel; five tabs look busy and nobody knows which one counts.

### Limits in Teams that surprise authors

Check these before you promise a feature, as of December 2026 [1][2]:

- No dashboards in the Power BI tab. Reports and apps only.
- No URL filters in the tab and no personal bookmarks in links. A link with `?filter=` opens unfiltered.
- No cross-tenant links, and no new Power BI tab in national and regional clouds.
- Link previews do not work in meeting chat or private channels.
- Fabric items open in the browser and cannot be embedded in the tab.
- Users without a license or permission see "Content isn't available".

One conflict: the Teams page (June 2026) says org apps are not supported in the Power BI personal app for Teams [1]; the newer org apps page (September 2026) says they are [8]. Trust the newer page, but test it in your tenant. On phones, Microsoft suggests opening a tab from the Teams mobile tabs list with **More options (...)** > **Open in browser** [2].

## Power BI in SharePoint Online

The SharePoint web part puts a report on an intranet page or a project site. It works on modern pages only [3].

### Add a report to a SharePoint page

There are two ways [3]:

1. **By URL.** In the Power BI service, open the report and select **File** > **Embed report** > **SharePoint Online**. Copy the URL. On the SharePoint page, add the Power BI web part and paste the URL.
2. **By browsing.** Add the Power BI web part, select **Browse workspaces**, choose the workspace, pick the report or app from the **Report/App** dropdown, optionally choose a page, and select **Publish changes**.

### Who can see it

To embed, the author needs Pro or PPU. Viewers need Pro or PPU, or the content must sit on a Premium capacity (EM or P SKU) or a Fabric F64 or larger. "If you have a Fabric SKU smaller than F64, then a Pro license or Premium Per User (PPU) is required for each user who views the embedded content" [3].

And the permission rule is the same as in Teams: "Embedding Power BI content in SharePoint Online doesn't automatically give users permission to view the report. You need to set view permissions in Power BI" [3]. Microsoft describes two patterns:

- **Microsoft 365 group.** Make the group a member of the workspace in the Power BI service and of the SharePoint page [3]. One group controls both.
- **Share directly with users through an app.** Publish an app, install it for the users (or use **Install app automatically**), copy the embedded report URL from the installed app, not the original workspace URL, and add all users or groups to both the SharePoint page and the app [3].

One limit matters in practice: Microsoft Entra B2B guest accounts are not supported in the web part [3]. If your project site has external partners, the web part is the wrong tool for them.

## Power BI in Excel, PowerPoint and Outlook

### Excel: Analyze in Excel and connected PivotTables

Treat Excel as a second front end for the same semantic model, not as the enemy. Analyze in Excel creates a workbook that connects live to the model, so users build PivotTables and PivotCharts on your measures instead of exporting raw rows [6].

Start it in a report with **Export** > **Analyze in Excel**, or in Excel with **Insert** > **PivotTable** > **From Power BI (Microsoft)** [6].

The user needs **Build** permission on the semantic model or at least the **Contributor** role in the workspace, plus a Power BI license. Fabric Free users can only use models in My workspace or on a P capacity or F64 and larger [6]. The tenant setting "Users can work with Power BI semantic models in Excel using a live connection" must be on [6].

Good to know: the model's sensitivity label is applied to the workbook automatically (the stricter label wins), only Import models keep hierarchies in the field list, Mac users must use Excel for the web, and users outside your tenant cannot use these workbooks [6].

### PowerPoint: live report pages on slides

The Power BI add-in for PowerPoint puts a live report page or a single visual on a slide. Microsoft says the data in presentations stays up to date and that while you present "you'll be able to filter and drill down on data in response to questions and feedback from your audience" [5]. For monthly business reviews this replaces the screenshot deck that is out of date the day after it is sent.

Requirements as of December 2026 [5]: a Power BI account with a Fabric Free license and access to the data, and a Pro license unless the report is on a Premium capacity or F64 or larger. The Office admin setting "Optional connected experience" must be enabled, and the Power BI admin setting for the PowerPoint add-in must be on. Org apps have a limit here: embedding a single visual from a report in an org app is not supported in the add-in [8].

### Outlook and the Microsoft 365 app

The Power BI app also runs inside Outlook for the web, Outlook for Windows and the Microsoft 365 app. Full screen view and deep links are not supported yet, so items open in a new browser tab [7]. It helps managers who check numbers between emails, but it is not the main home of a report.

## The permission rule that breaks most embedding projects

Every surface above has the same rule. For Teams, Microsoft writes that embedding a report or sending a link "doesn't automatically give users permission to view the report" [1]. For SharePoint and apps, viewers "need access to both the SharePoint Online page and the workspace app in Power BI" [3]. Excel and PowerPoint follow the same logic: they show only what Power BI already lets the user see [5][6].

So the order of work is: decide the audience, grant access in Power BI (workspace role, app audience or direct sharing), check licenses, and only then embed.

For a team, Microsoft's recommendation is simple: "To ensure everyone in a team has access to reports, place the reports in a single workspace and give the Microsoft 365 Group for your team access" [1]. The same group then owns the Teams team, the SharePoint site and the workspace. One membership change updates all three.

For wider audiences, use an app. A workspace app is one per workspace, and users see changes only after you publish an update. **Org apps** are generally available and allow several apps per workspace, but their items are not versioned copies: "after you select **Save**, changes are immediately visible to org app viewers" [8]. Finish changes in a development workspace first. Each org app supports up to 25 audiences [8].

## License check for Microsoft 365 surfaces (as of December 2026)

This is a planning summary, not a license statement. The full picture, including prices and capacity sizes, is in [unit 14 on Power BI licensing with Premium and Fabric](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/).

| Where the content lives | Viewer in Teams, SharePoint, PowerPoint, Excel | Author who shares or builds |
|---|---|---|
| Pro workspace (shared capacity) | Pro or PPU [1][3] | Pro or PPU [1] |
| PPU workspace | PPU | PPU |
| Power BI Premium capacity (P SKU) | Fabric Free with the Viewer role is enough [1][3] | Pro or PPU [1] |
| Fabric capacity F64 or larger | Fabric Free with the Viewer role is enough [1][3] | Pro or PPU [1] |
| Fabric capacity smaller than F64 | Pro or PPU for every viewer [3] | Pro or PPU |

One practical note: "users need to sign in within the Power BI app for Teams or the Power BI service to activate their Power BI license" [1]. A new hire who never opened Power BI may see an error in the Teams tab until they sign in once. External users need an invitation, permission and a license; on Premium capacity a free license is enough [1].

## Publish to web: lock it down

Publish to web creates an embed code that anyone can open. Microsoft's warning is plain: "When you use Publish to web, anyone on the Internet can view your published report or visual. Viewing requires no authentication." And: "Don't publish confidential or proprietary information" [11].

It looks like an easy way to fill an intranet page, but it skips sign-in and every permission from the previous section. For internal pages, use the SharePoint web part.

What to do as a report author and with your admin:

- **Check the tenant setting.** It sits under **Export and sharing settings** in the admin portal tenant settings and can be enabled for the whole organization or for specific security groups [11]. Ask your admin to limit it to a small group.
- **Review existing codes.** In the workspace, select **Settings** > **Manage embed codes**. Deleting a code "disables any links to that report or visual" [11].
- **Know the license rule.** Publishing from a workspace other than My workspace needs Pro or PPU [11].
- **Do not count on usage metrics.** Usage metrics do not track reports embedded with Publish to web [10].

## Driving adoption: from "published" to "used"

Putting a report in Teams is distribution. Adoption is when people make decisions with it. Microsoft's **Fabric adoption roadmap**, which also covers Power BI, names 12 areas: data culture, executive sponsor, business alignment, content ownership and management, content delivery scope, Center of Excellence, governance, mentoring and user enablement, community of practice, user support, system oversight and change management [12]. A report author does not own all 12, but you can move four of them for your own reports.

### 1. Content delivery scope: pick the right home

The roadmap names four delivery scopes: personal, team, departmental and enterprise [12]. Match each scope to a Microsoft 365 surface:

| Scope | Typical home | Access model |
|---|---|---|
| Personal | My workspace, Excel | Only you |
| Team | Teams tab in the team's channel | Microsoft 365 group in the workspace |
| Departmental | SharePoint department site plus an app | App audience per department |
| Enterprise | Org app, linked from the intranet and Teams | Security groups, certified content |

### 2. Governance: endorse what people should trust

Power BI has two endorsements: **promotion** and **certification**. Certification means the content "meets the organization's quality standards and can be regarded as reliable, authoritative, and ready for use across the organization" [9]. Anyone with write permission in the workspace can promote. Only reviewers named by the Power BI administrator can certify [9].

When a manager sees two revenue reports in two Teams channels, the certified one wins the argument. If semantic model discoverability is on, endorsed models can also be found by people without access, who can then request it [9].

### 3. Mentoring and community: teach the surfaces

The roadmap calls mentoring "one of the most important responsibilities of the COE" and describes a community of practice as "a group of people with a common interest, who interact with and help each other on a voluntary basis" [12]. A 30-minute session per team (open the tab, filter, use Analyze in Excel, who to ask) often does more than a long course. Add one champion per department who knows the reports well.

### 4. System oversight: measure what people use

Every report has a usage metrics report with views and unique viewers per day, views per user, totals and the platform (service or mobile) [10]. A view is "a user loading a report page or dashboard". Know the limits [10]:

- Data covers the last 90 days. Save the numbers monthly if you want a trend.
- You need edit access to the report to see its metrics, and My workspace is not supported.
- Reports embedded through the Power BI Embedded APIs and through Publish to web are not tracked.
- Data can take up to 24 hours to update; with private links the report stays empty.
- The page is inconsistent on licensing (Fabric or PPU license in one place, "a Power BI Pro feature" in the FAQ). Assume Pro or PPU for authors.

Per-user data is collected by default, and admins can turn it off [10]. If you report adoption numbers per person, check with your works council or privacy officer first.

### Adoption maturity

The roadmap uses five maturity levels: 100 Initial, 200 Repeatable, 300 Defined, 400 Capable and 500 Efficient [13]. Level 300 means "standardized data management processes are established and consistently applied across organizational boundaries" [13]. A realistic goal for one report author is to make their own reports look like level 300: a defined home, a named owner, endorsed content and a monthly usage review.

## Worked example: a finance month-end pack in Microsoft 365

A 1,500-person company has a finance team of 20 people and 60 budget owners. The controller builds a month-end report in Power BI. The workspace is on an F64 capacity. This example is illustrative.

**Before:** Each month the controller exports PDFs, pastes screenshots into PowerPoint and mails them out. Follow-up questions come by email. Nobody knows who reads what.

**After, step by step:**

1. **Access first.** An org app "Month-end close" with two audiences: finance (all pages) and budget owners (summary and cost center pages). Row-level security limits budget owners to their cost centers.
2. **Licenses checked.** On F64, the 60 budget owners with Fabric Free and the Viewer role can view [1][3]. The 20 finance staff who build content have Pro.
3. **Teams for finance.** One Power BI tab with the app in the finance channel; variance discussions happen in the thread next to it.
4. **SharePoint for budget owners.** The finance intranet page gets the web part, shared with the same security group as the app audience.
5. **PowerPoint for the review.** The CFO's deck has three live slides and filters to the region in question during the meeting.
6. **Excel for analysts.** Two analysts get Build permission and stop exporting raw tables.
7. **Endorsement.** The BI team certifies the semantic model; the old "Finance v3" model is marked for retirement.
8. **Measure.** Each month the controller saves unique viewers and views per user from usage metrics, because the report keeps only 90 days [10].

**After three months**, the controller can show how many budget owners opened the report before the review meeting. That is the adoption metric that matters, not the number of reports published.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Embedding first, sharing later | Viewers see "Content isn't available" and lose trust on day one [1] | Grant access and check licenses before you embed |
| Using Publish to web for an intranet page | Report is public with no sign-in [11] | Use the SharePoint web part |
| Inviting B2B guests to a SharePoint page with a report | Guests are not supported in the web part [3] | Share through Power BI directly with licensed external users |
| Assuming F2 to F32 gives free viewers | Only P SKUs and F64 and larger do [3] | Budget Pro or PPU for viewers on small capacities |
| Reporting adoption from one screenshot of usage metrics | 90-day window, no trend [10] | Save monthly numbers |

## Limits to know (as of December 2026)

Beyond the Teams limits above: the SharePoint web part needs modern pages and does not support B2B guests [3]; the PowerPoint add-in needs the Office "Optional connected experience" setting [5]; Analyze in Excel may fail above 2 GB of data [6]; Outlook has no full screen and no deep links yet [7]; usage metrics keep 90 days [10].

## FAQ

### How do I add a Power BI report to Microsoft Teams?

Open the channel or chat, select **+**, choose **Power BI**, select **Save**, then paste a link, browse workspaces or create a new report [2]. You need at least the Viewer role in the workspace or permission to the app. The people who open the tab need their own permission in Power BI [2].

### Why do people see "Content isn't available" in the Power BI tab?

Usually they lack a Power BI license or permission to the report [1]. Embedding does not share. Grant access in Power BI and check whether the workspace is on a P capacity or F64 and larger; otherwise each viewer needs Pro or PPU. New users must also sign in to Power BI once to activate their license [1].

### Do SharePoint users need a Power BI license to view an embedded report?

Yes, unless the content is on Premium capacity. Viewers need Pro or PPU, or the workspace must be on a P or EM SKU. On Fabric SKUs smaller than F64, each viewer needs Pro or PPU [3]. The author needs Pro or PPU to embed.

### Is Publish to web safe for internal reports?

No. Anyone on the internet can view the report without signing in [11]. Use the SharePoint web part or a Teams tab for internal audiences, and ask your admin to restrict the Publish to web tenant setting.

### How can I see who uses my Power BI report?

Open its usage metrics report; you need edit access. It covers the last 90 days with up to 24 hours delay [10]. Save the numbers monthly for trends.

### Does Power BI work in Outlook?

Yes. The Power BI app works in Outlook for the web, Outlook for Windows and the Microsoft 365 app. It is installed automatically when you install the Power BI app in Teams [7]. Full screen and deep links are not supported yet.

## Conclusion and next steps

Power BI in Microsoft 365 puts one report where each audience already works: Teams for teams, SharePoint for portals, PowerPoint for reviews, Excel for analysts, Outlook for managers. The surfaces are easy. The work is the order: audience, access, license, then embed. Adoption follows when content is endorsed, has one home and you measure use instead of counting published reports.

Start this week:

1. List your five most important reports and write down the audience and the Microsoft 365 surface for each.
2. Check that the Power BI app is enabled in the Teams admin center.
3. Move team audiences to a Microsoft 365 group in the workspace, wider audiences to an app.
4. Ask your admin who can use Publish to web, and review existing embed codes.
5. Open usage metrics for each report and record this month's numbers.

Next, continue with [unit 2 on Power Query in Power BI](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-query-explained/), where the report-building work starts. Later units that build on this one are [semantic models](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-semantic-models/), [row-level security](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-row-level-security/), [data alerts](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-data-alerts/) and [Copilot in Power BI](https://www.m365.fm/learn/course/power-bi-reporting-professional/copilot-in-power-bi/). If you care about the platform side, the sister course has an article on [Power BI Premium vs Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-premium-vs-fabric/). Glossary entries on m365.fm: [Power BI](https://www.m365.fm/entity/power-bi/), [Power BI service](https://www.m365.fm/entity/power-bi-service/), [org apps](https://www.m365.fm/entity/power-bi-org-apps/), [workspace app](https://www.m365.fm/entity/power-bi-workspace-app/), [endorsement](https://www.m365.fm/entity/content-endorsement/), [BI Center of Excellence](https://www.m365.fm/entity/bi-center-of-excellence/) and [champions network](https://www.m365.fm/entity/champions-network/). The full course is on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Power BI, Fabric, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Collaborate in Microsoft Teams with Power BI (last updated June 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-collaborate-microsoft-teams (S)
2. Embed Power BI content in Microsoft Teams (last updated May 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-embed-report-microsoft-teams (S)
3. Embed a report web part in SharePoint Online (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-embed-report-spo (S)
4. Collaborate and share in Power BI, overview (last updated April 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/collaborate-share-overview (S)
5. About the Power BI add-in for PowerPoint (last updated April 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-power-bi-powerpoint-add-in-about (S)
6. Analyze in Excel (last updated November 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-analyze-in-excel (S)
7. Use Power BI in Microsoft Outlook and Office (last updated April 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-power-bi-outlook-office (S)
8. Get started with org apps (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/explore-reports/org-app-items (S)
9. Endorse your content (last updated November 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-endorse-content (S)
10. Monitor usage metrics in workspaces (last updated December 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-usage-metrics (S)
11. Publish to web from Power BI (last updated November 20, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-publish-to-web (S)
12. Microsoft Fabric adoption roadmap (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/fabric-adoption-roadmap (S)
13. Fabric adoption roadmap maturity levels (last updated December 30, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/guidance/fabric-adoption-roadmap-maturity-levels (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): microsoft.com "Power BI and Microsoft 365", Microsoft Learn training module "Integrate Power BI in Microsoft Teams and SharePoint", Ohio State University IT "Drawbacks of sharing Power BI reports exclusively in Microsoft Teams", Packt excerpt "SharePoint Online embedding", Fabric community thread "Embedding a Power BI App within SharePoint or Teams".

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 1 "Power BI in Microsoft 365" ("Where reports live in Teams and SharePoint and how to drive adoption."). Video: I3qJ1KgHWek "Power BI in Microsoft 365 Embedded Analytics, Fabric & How To Finally Get Adoption" (17:52). No English summary in `data/video_seo/en.json.gz` and no German transcript in `transcripts/de/` for this ID, so the video content could not be checked; the article mentions the video only by title and with a general note on changed menu names.
- Boundaries: licensing details and prices are in unit 14 (and the Fabric course article power-bi-premium-vs-fabric, whose F64 viewer rule this article matches); RLS (unit 15), data alerts (unit 17) and Copilot (unit 18) are only linked.
- Conflicts in Microsoft sources: org apps in the Teams personal app (Teams page [1], June 2026: not supported; org apps page [8], September 2026: supported). Usage metrics licensing ([10] says Fabric or PPU in one place and "Pro feature" in the FAQ).
- Our recommendation, not from a source: order of work (audience, access, license, embed), the scope-to-surface table, the worked example (illustrative), common mistakes, the monthly snapshot of usage metrics.
- Volatile: Teams tab features, org apps in Teams, Outlook limits, tenant setting names. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from 13 Microsoft Learn sources opened today with WebFetch (several served as stored copies from November and December 2026). No pre-written source article existed for this course.
- Internal links: course page (3x), units 2, 5, 14, 15, 17, 18 (slugs from `pbi-writer-common.md`, written in parallel); Fabric Analytics Professional article power-bi-premium-vs-fabric (exists in `imports/courses/en/`); entities power-bi, power-bi-service, power-bi-org-apps, power-bi-workspace-app, content-endorsement, bi-center-of-excellence, champions-network, mirko-peters (all in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,452.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked against current Microsoft Learn pages [1][2][3][5][6][8][10]: license rules per surface (SharePoint EM/P or F64, PowerPoint Pro unless Premium or F64, Analyze in Excel Build or Contributor and Fabric Free only on P or F64), org app 25 audiences and immediate visibility, usage metrics 90 days, 24 hours, private links and Publish to web, all confirmed.
- Org apps in the Teams personal app: the conflict is real and still on the pages ([1], June 8, 2026: not supported, opens in browser; [8], September 24, 2026: supported). Kept the "trust the newer page, test it" wording.
- Usage metrics license: [10] still says "Fabric or PPU license" in the prerequisites and "Power BI Pro feature" in the FAQ. Kept the "assume Pro or PPU for authors" advice (viewing metrics needs edit access, which needs Pro or PPU on shared capacity).
- Corrected: Teams tab limit reworded to what [2] states (URL filters and personal bookmarks; "query string parameters" is not on the page). Mobile tip corrected: [2] describes the Teams mobile tabs list with More options (...) > Open in browser, not the Power BI mobile app.
- Word count (`wc -w`, H1 to end of conclusion): 4,453.

### Round B: critic/SEO/expert 2026-12-08

- Search intent ("Power BI in Microsoft 365": where reports live, what viewers need, how to measure use) is answered in the short answer before the first H2; keyword in H1, intro and four H2s. Meta title 57, description 143 characters. FAQ 6 real-search questions. Course page linked 2x; next unit (power-query-explained) correct; unit 1 has no previous unit.
- Tightened the permission-rule section: it repeated the SharePoint quote word for word; now a shorter restatement that also covers Excel and PowerPoint [5][6].
- No overlap with units 2 to 4 or with the Fabric article power-bi-premium-vs-fabric (licensing only summarized and linked).
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,459.
