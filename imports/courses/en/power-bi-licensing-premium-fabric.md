# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power BI Licensing: Free, Pro, PPU and Fabric Explained (55 characters) |
| Meta description | Power BI licensing for report authors: what Free, Pro and Premium Per User allow, the F64 viewer rule, workspace types and which license each reader needs. (155 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/` |
| Main keyword | Power BI licensing |
| Search intent | Informational and transactional: "I build Power BI reports. Which license do I need, which license do my readers need, and what changes when the workspace is on Premium or Fabric capacity?" Audience: report authors, team leads and self-service analysts who share reports with colleagues |
| Secondary keywords | Power BI license types, Power BI Pro vs Premium Per User, Power BI free license, Power BI license for viewers, Power BI F64 free users, PPU workspace sharing, Power BI workspace type, Power BI Pro price, how to check Power BI license |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,334 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Power BI licensing explained Pro vs Premium Per User vs Fabric capacity 2026". Page one shows Microsoft Learn (per-user and capacity licenses, licenses for business users, Fabric licenses), the Power BI pricing page, the Power BI service description, DataCamp "Power BI license types" in several languages and a 2026 consultancy guide (Withum, "Power BI and Microsoft Fabric Licensing: Where Do I Begin?").

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn license pages | exact rules per license and capacity | split over four pages; the PPU sharing rule and the "both report and model must be on capacity" rule sit on different pages |
| Power BI pricing page | current list prices, E5 inclusion | footnotes carry the real rules; no scenarios |
| DataCamp and consultancy guides | readable overviews | some still describe P SKUs as purchasable; few cover workspace types, composite model chains or subscriptions |

**Gaps this article fills:** Most pages describe licenses one at a time. A report author needs the combination: your license, the workspace type and each reader's license together decide whether a report opens. This article gives that matrix, lists the author-facing features each license unlocks (model size, refresh, Direct Lake, page refresh, real-time partitions), shows how to check your license and workspace type, and works through two team scenarios. Capacity prices, smoothing and the P to F SKU migration are covered in the Fabric course and only linked here.

---

# Power BI Licensing: Which License Each Author and Reader Needs, and What Capacity Adds

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Power BI has three per-user licenses: Free, Pro and Premium Per User (PPU), plus capacity licenses (Fabric F SKUs and the retiring Premium P SKUs) [1]. Anyone who publishes and shares reports needs Pro or PPU [1][3]. Readers need Pro too, unless the report and its semantic model sit on a Premium capacity or a Fabric capacity of F64 or larger and the reader has the Viewer role; then a free license is enough [2][3]. Content in a PPU workspace can only be opened by PPU users [4]. As of December 2026, Pro lists at $14 and PPU at $24 per user per month, paid yearly [6].

> **Key takeaways**
> - Three things decide whether a report opens: the author's license, the workspace type and the reader's license [1][5].
> - Pro is the baseline for sharing. It includes a 1 GB model size limit and up to 8 scheduled refreshes per day [1].
> - PPU adds Premium features (100 GB models, 48 refreshes, XMLA endpoint) but every reader of PPU content needs PPU too [4].
> - F64 is the line for free readers. Below F64, every reader of Power BI content needs Pro, PPU or an individual trial [3].
> - Free readers need the Viewer role, and both the report and its semantic model must be on the capacity [2][3].
> - Pro is included in Microsoft 365 E5 and Office 365 E5 [6].
> - Premium P SKUs are being retired; new capacity is bought as Fabric F SKUs [8].

> **About this unit:** This is unit 14 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit compared [Import, DirectQuery and Direct Lake](https://www.m365.fm/learn/course/power-bi-reporting-professional/direct-lake-vs-import-directquery/), and several of those options depend on the license you have. This unit explains which license each person needs and what a capacity adds. The next unit covers [row-level security](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-row-level-security/), which decides what each licensed reader may see.

## The three questions behind every Power BI license decision

Power BI licensing looks complicated because it combines two systems: licenses per person and capacities per workspace. For a report author, it becomes simple if you ask three questions in order.

1. **What license do I have?** This decides where you can publish and whether you can share.
2. **What type is the workspace?** Pro, Premium Per User, Fabric capacity, Premium capacity, Embedded or trial. This decides which features are available and what readers need.
3. **What license does each reader have?** This decides whether they can open what you shared.

Microsoft's own summary: there are "three per user license types: Fabric (Free), Power BI Pro, and Power BI Premium Per User (PPU)," and "another license type is a capacity license (Fabric F SKUs or Power BI Premium P SKUs)" [1]. A capacity is a pool of compute that an organization buys and assigns to workspaces. Capacity does not replace per-user licenses for authors. It changes what readers need and which features you get.

The video for this unit, "Power BI Premium vs. Microsoft Fabric: What's the Difference?", focuses on the capacity side. This article takes the author's side: what you need to build, publish and share. For the capacity view in depth, see the Fabric course unit [Power BI Premium vs Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-premium-vs-fabric/).

## The per-user licenses: Free, Pro and Premium Per User

### Free

Everyone in an organization with Power BI can sign in with a free license. Power BI Desktop is a free download [6]. With a free license you can "connect to data and create reports and dashboards for their own use," but you "can't use the Power BI sharing or collaborating features with others, or publish content to other people's workspaces" [1]. You can create content in My workspace, but you cannot view shared content in non-Premium workspaces [2].

The free license becomes useful for reading when content lives on a qualifying capacity. Then free users can "consume content shared with them by Pro or PPU users" [1].

### Pro

Power BI Pro "lets users create, read, and interact with content that others publish," share content and collaborate with other Pro users [1]. For a report author, Pro means [1]:

- publish to shared workspaces, create workspace apps, share reports and dashboards,
- a model size limit of 1 GB per semantic model,
- up to 8 scheduled refreshes per day,
- 10 GB of Power BI storage per user,
- subscriptions for yourself and others, where recipients "generally need Pro or PPU unless the content is hosted on qualifying capacity."

Microsoft's Fabric licensing page adds a rule that also applies on capacities: "To create Power BI items in a workspace other than My workspace and share them, you need a Power BI Pro or a Power BI Premium Per-User (PPU) license, or a Power BI individual trial" [3]. Every organization that uses Power BI in Fabric "needs at least one user with a Pro or a Premium Per User (PPU) license" [3]. See the glossary entry [Power BI Pro](https://www.m365.fm/entity/power-bi-pro/).

### Premium Per User (PPU)

PPU "provides all Power BI Pro capabilities plus most Premium capacity features" [1]. You do not need a separate Pro license, because "all Pro license capabilities are included" [4]. What you gain as an author [3][4]:

- 100 GB model size limit instead of 1 GB,
- 48 refreshes per day per semantic model,
- the XMLA endpoint for tools such as Tabular Editor and SQL Server Management Studio,
- Premium features such as incremental refresh with a real-time DirectQuery partition [13],
- dataflows with Premium features and datamarts.

PPU has one rule that trips up many teams. "A Premium Per User (PPU) license is required to access content in a Premium Per User (PPU) workspace or app. This requirement includes scenarios where users are accessing the content through the XMLA endpoint, Analyze in Excel, Composite Models, and so on" [4]. A Pro user cannot open a report in a PPU workspace. Microsoft puts it plainly: "With a PPU license, you can share content only with users who also have a PPU license" [1]. Pro users can receive email subscriptions from PPU content, but "can't view the content in the product portal" [4].

PPU is also not a capacity. It "doesn't provision a Fabric capacity," so you cannot create lakehouses, warehouses or notebooks with PPU alone [3]. Microsoft says PPU "is more cost effective when Power BI Premium features are needed for fewer than 250 users" [3]. See [Power BI Premium Per User](https://www.m365.fm/entity/power-bi-premium-per-user/).

### Per-user licenses at a glance

| Capability | Free | Pro | PPU |
|---|---|---|---|
| Build reports in Power BI Desktop | yes | yes | yes |
| Create content in My workspace | yes [2] | yes | yes |
| Publish to shared workspaces and share | no [2] | yes [2] | yes [2] |
| View content in Pro workspaces | no [3] | yes [3] | yes [3] |
| View content in PPU workspaces | no [4] | no [4] | yes [4] |
| View content on F64+ or P capacity with Viewer role | yes [3] | yes [3] | yes [3] |
| Model size limit | n/a | 1 GB [1] | 100 GB [4] |
| Scheduled refreshes per day | n/a | 8 [1] | 48 [4] |
| XMLA endpoint | no | no | yes [3] |
| List price (paid yearly, as of December 2026) | $0 | $14 per user per month [6] | $24 per user per month [6] |

Two pricing details from Microsoft's pricing page: Pro is "included in Microsoft 365 E5 and Office 365 E5," and Pro, Microsoft 365 E5 and Office 365 E5 users can step up to PPU with a $14 per user per month add-on paid yearly [6]. Microsoft notes that the listed prices are "for marketing purposes only and may not be reflective of actual list price" [6]. Check your contract before you budget.

## Workspace types: where your content lives

Every report sits in a workspace, and every workspace has a type. Microsoft now calls the old "license mode" the "workspace type" [5]. The type decides who can open the content.

| Workspace type | Who can open Power BI content | Notes |
|---|---|---|
| Power BI Pro | users with Pro, PPU or an individual trial [5] | runs on shared capacity |
| Power BI Premium Per User | users with PPU or an individual trial [5] | shared Premium feature pool, not a capacity [3] |
| Fabric capacity (F SKU) | F64 or larger: free users with the Viewer role; below F64: Pro, PPU or individual trial [3][5] | also runs non-Power BI Fabric items |
| Power BI Premium (P SKU) | free users with the Viewer role; other roles need Pro or PPU [5] | P SKUs are being retired [8] |
| Fabric trial | listed as acting like F64 for viewing [3]; newer tenants may get an F4-sized trial [16] | 60 days [5]; not for production sharing |
| Power BI Embedded (A SKU) | creating and sharing needs Pro or PPU [5] | for apps and websites |

All My workspaces and all Pro and PPU workspaces live in the tenant's shared capacity unless an admin assigns them to a capacity [3].

### How to check your license and the workspace type

- **Your license:** in the Power BI service, select your profile picture in the upper right, then **View account** and **Subscriptions** [2].
- **Capacity workspaces:** open **Workspaces** and look for the diamond icon. "Workspaces in Premium capacity are marked with a diamond icon," and apps saved in Premium show it too [2].
- **Workspace type details:** open the workspace settings as an admin of the workspace and check the license section, which shows the current type.

If you are on a free license and select a feature that needs a paid license, Power BI offers **Start trial** or **Buy now**, if your organization allows self-service sign-up and purchase [14]. If the buttons are missing, your Microsoft 365 billing administrator has probably disabled self-service options [14].

## What capacity adds for report authors

A capacity changes two things for you: who can read your reports, and which features you can use while building them.

### Free readers on F64 and larger

The rule, as Microsoft writes it: "On F SKUs smaller than F64, each user viewing Power BI content must have Pro, PPU, or an individual trial. On F64 or larger, users with only a Free license and a viewer role can view Power BI content" [3]. Three details matter in practice:

1. **The Viewer role.** Free users must have the Viewer role on the workspace or get access through an app. With Contributor, Member or Admin they need Pro or PPU [3][5].
2. **Report and model together.** "For free users to access reports, both the report and its underlying semantic model must be in Premium capacity" [2]. A report on F64 that reads a model in a Pro workspace does not open for free users.
3. **Embedding in Microsoft 365.** For "Embed for your organization" and embedding in SharePoint Online or PowerPoint, F SKUs smaller than F64 require each viewer to have Pro, PPU or an individual trial [3].

The same chain logic applies to composite models built on other semantic models. "If any semantic model in the chain is in a Pro workspace, the user accessing it needs a Pro license." Only if all models in the chain sit on Premium or Fabric F64 or larger capacity can free users access the report [10].

### Features that need capacity

| Feature | Pro workspace | PPU workspace | Fabric or Premium capacity |
|---|---|---|---|
| Model size | 1 GB [1] | 100 GB [4] | by SKU, for example 10 GB on F32 and 25 GB on F64 [9] |
| Scheduled refreshes per day | 8 [1] | 48 [4]; no fixed limit via API or XMLA [15] | 48 [4]; no fixed limit via API or XMLA [15] |
| Direct Lake storage mode | no | no | yes, Fabric capacity only [11] |
| Automatic page refresh | minimum 30 minutes, no change detection [12] | same rules as capacity [12] | admin-set minimum (default 5 minutes), change detection available [12] |
| Real-time DirectQuery partition (hybrid table) | no [13] | yes [13] | yes [13] |
| Incremental refresh | yes [13] | yes [13] | yes [13] |
| Non-Power BI Fabric items (lakehouse, notebook) | no | no [3] | Fabric-enabled capacity [3] |

Some of these features change how you build a model. Unit 13 explained why Direct Lake needs capacity and why a license change can be easier than moving a large model to DirectQuery.

Microsoft also notes for capacities that the memory column "represents an upper bound" and some memory must be reserved for refreshes and queries, so "the maximum semantic model size permitted on a capacity might be smaller" [9].

## Premium, Fabric and what the change means for authors

Power BI Premium per capacity (P SKUs) was the classic way to give free users access. Microsoft is retiring it: "Each P SKU subscription ends at the end of its current agreement term, and Microsoft no longer sells new P SKUs" [8]. Customers with an active Enterprise Agreement can renew annually until the agreement ends [8]. Pro and PPU are not affected [8].

For report authors, the move from a P SKU to an F SKU is mostly invisible. Reports, semantic models and dashboards "continue to work unchanged on F64 or larger capacities" [8]. What can change:

- **The size.** P1 matches F64 in compute. If your organization chooses a smaller F SKU to save money, the F64 viewer rule no longer helps, and your readers need Pro [3].
- **The model limits.** A model that fit on P1 needs F64 to keep the 25 GB memory limit; F32 allows 10 GB [9].
- **The timing.** After a P subscription ends there is a 30-day grace period, throttling from day 31, and rejection of all operations from day 91 [8].

The video for this unit says existing Premium customers cannot renew at all. As of December 2026 that is true for many, but customers with an active Enterprise Agreement can still renew [8]. The full migration plan, autoscale changes and capacity settings are in the Fabric course unit on [Power BI Premium vs Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-premium-vs-fabric/).

### When capacity pays off

The Fabric course unit on [Fabric pricing and capacity](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/) does the full cost math. The short version, with East US list prices as of December 2026: the pay-as-you-go rate is $0.18 per CU hour, so an F64 running all month costs $8,409.60, or $5,002.67 per month with a one-year reservation ($938 per CU per year) [7]. An F16 costs $2,102.40 pay-as-you-go or $1,250.67 reserved [7]. Compared with F16 plus a $14 Pro license per reader, F64 becomes cheaper above about 451 readers pay-as-you-go and above about 268 readers with a reservation [6][7]. If you need no capacity features at all, compare F64 with Pro for every reader instead: the line then sits near 600 readers pay-as-you-go and near 360 with a reservation. Prices vary by region and contract.

For a single team of report authors with a few dozen readers, Pro or PPU almost always costs less than any capacity. Capacity pays off for broad audiences, large models or Fabric workloads.

## Sharing scenarios: will my reader be able to open it?

This matrix covers the questions authors ask most. "Yes" assumes the reader has an appropriate role or app access.

| Author license | Workspace type | Reader license | Can the reader open it? |
|---|---|---|---|
| Free | My workspace | any | no, free users cannot share [1][2] |
| Pro | Pro workspace | Free | no [2] |
| Pro | Pro workspace | Pro or PPU | yes [2] |
| PPU | PPU workspace | Pro | no, PPU content needs PPU [4] |
| PPU | PPU workspace | PPU | yes [4] |
| Pro or PPU | Fabric F2 to F32 | Free | no [3] |
| Pro or PPU | Fabric F2 to F32 | Pro or PPU | yes [3] |
| Pro or PPU | Fabric F64 or larger, or P SKU | Free with Viewer role | yes, if the model is on capacity too [2][3] |
| Pro or PPU | Fabric F64 or larger | Free with Contributor role | no, needs Pro or PPU [3] |

### Distribution channels and licenses

- **Workspace apps** follow the workspace rules. Free users can use apps on F64 or larger capacity [2]. See [Power BI workspace apps](https://www.m365.fm/entity/power-bi-workspace-app/).
- **Email subscriptions:** recipients generally need Pro or PPU unless the content sits on a qualifying capacity [1].
- **SharePoint, Teams and PowerPoint embedding** for your organization: below F64, every viewer needs Pro, PPU or an individual trial [3].
- **Embedding for customers (app owns data)** uses Embedded or capacity SKUs; free consumption applies "through Power BI Embedded in the App Owns Data model only" according to the pricing page footnote [6]. See [Power BI Embedded](https://www.m365.fm/entity/power-bi-embedded/).

## Worked example 1: a finance team with 4 authors and 35 readers

*Illustrative example.* A finance team builds monthly reports in Power BI Desktop. Four analysts create content. 35 managers read it. The main semantic model is 1.6 GB and needs refreshes at 7:00, 9:00 and 13:00 on closing days. Nobody in the team has Microsoft 365 E5.

**Option A: Pro for everyone.** 39 × $14 = $546 per month [6]. But the model is over the 1 GB Pro limit [1]. The analysts would have to cut columns or move to DirectQuery, which unit 13 showed is often harder than it looks.

**Option B: PPU for everyone.** 39 × $24 = $936 per month [6]. The 1.6 GB model fits under the 100 GB limit, and 48 refreshes per day are more than enough [4]. Every reader must have PPU, because content in a PPU workspace needs PPU [4].

**Option C: a small Fabric capacity.** An F16 costs $2,102.40 pay-as-you-go or $1,250.67 reserved [7], and on F16 all 39 people still need Pro [3]. Total at least $1,796.67 per month with a reservation. It adds memory headroom of 5 GB per model on F16 [9] but costs more than PPU.

**Decision:** PPU for all 39 users, $936 per month at list price. The team reviews the decision if the audience grows past about 200 readers, or if the company buys an F64 for other reasons, at which point the readers can drop to free licenses and the authors keep PPU or Pro.

## Worked example 2: a company report for 1,500 employees

*Illustrative example.* HR publishes a monthly people dashboard for 1,500 employees. Three authors maintain it. The company already runs an F64 capacity for its data platform.

**Setup.** The authors keep Pro, because publishing on any capacity needs Pro or PPU [3]. The workspace is assigned to the F64. The semantic model sits in the same workspace, so report and model are both on capacity [2].

**Distribution.** The authors publish a workspace app and give the "All employees" group access to the app, not a workspace role. Employees with free licenses can open it, because the capacity is F64 [2][3].

**The trap they avoid.** One author wanted to reuse a headcount model from a Pro workspace in another department through a composite model. That would have required Pro for every reader, because one model in the chain would sit in a Pro workspace [10]. They move the source model to the F64 workspace first.

**Cost view.** Without F64, 1,500 Pro licenses would list at $21,000 per month [6]. Here the cost is three Pro licenses plus a share of a capacity the company already pays for.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Building in a PPU workspace for a mixed audience | Pro users cannot open the content [4] | use PPU only when every reader has PPU, or use capacity |
| Assuming any Fabric capacity gives free viewing | below F64, every reader needs Pro or PPU [3] | check the SKU before promising free access |
| Giving free users the Member role on F64 | they need Pro or PPU for that role [3] | give Viewer or app access |
| Report on capacity, model in a Pro workspace | free users cannot open the report [2] | keep report and model on capacity |
| Forgetting authors on a capacity | publishing still needs Pro or PPU [3] | license every author |
| Paying for Pro twice | Pro is included in Microsoft 365 E5 and Office 365 E5 [6] | check existing licenses before buying |
| Moving a workspace out of PPU without a refresh | reports fail with a blocked database error [4] | run a full refresh right after the move |

## Limits and licensing (as of December 2026)

- **Per-user licenses:** Free, Pro and PPU [1].
- **List prices:** Pro $14, PPU $24 per user per month paid yearly; PPU add-on for Pro and E5 users $14 [6].
- **Pro limits:** 1 GB model size, 8 scheduled refreshes per day, 10 GB storage per user [1].
- **PPU limits:** 100 GB model size, 48 refreshes per day; content only for PPU users [4].
- **Free viewing:** F64 or larger, or P SKU, with the Viewer role; report and model both on capacity [2][3].
- **Fabric trial:** 60 days; F64 or F4 size; don't plan reader access on a trial [3][5][16].
- **P SKUs:** no new sales; existing subscriptions end at term end; active Enterprise Agreements can renew [8].
- **Direct Lake:** Fabric capacity only [11].

## FAQ

### Do I need a Power BI Pro license to view reports?

Not always. On a Fabric capacity of F64 or larger, or on a Premium P capacity, a free license with the Viewer role is enough, as long as both the report and its semantic model sit on that capacity [2][3]. In Pro workspaces and on capacities below F64, readers need Pro, PPU or an individual trial [3].

### What is the difference between Power BI Pro and Premium Per User?

PPU includes everything in Pro plus most Premium features: 100 GB models instead of 1 GB, 48 refreshes per day instead of 8, and the XMLA endpoint [1][4]. The catch is sharing: content in a PPU workspace can only be opened by PPU users [4]. As of December 2026, Pro lists at $14 and PPU at $24 per user per month [6].

### Can a free Power BI user share reports?

No. Free users can build content for themselves in My workspace, but they "can't use the Power BI sharing or collaborating features with others" [1]. To share, you need Pro or PPU [3].

### Is Power BI Pro included in Microsoft 365?

It is included in Microsoft 365 E5 and Office 365 E5, according to Microsoft's pricing page [6]. Other Microsoft 365 plans do not include it by default; check your subscription under **View account > Subscriptions** in the Power BI service [2].

### Is Power BI Premium still available?

Premium Per User is. Premium per capacity (P SKUs) is being retired: Microsoft no longer sells new P SKUs, and each subscription ends at the end of its term, with annual renewal only for active Enterprise Agreements [8]. The replacement is a Fabric F SKU [8].

### Does Fabric replace Power BI licenses?

No. Fabric capacity replaces Premium capacity, not per-user licenses. Authors still need Pro or PPU to publish and share Power BI content on any capacity [3]. Fabric capacity of F64 or larger removes the license requirement for readers with the Viewer role [3].

### How do I check which Power BI license I have?

In the Power BI service, select your profile picture, then **View account** and **Subscriptions** [2]. Workspaces on a capacity show a diamond icon [2].

## Conclusion and next steps

Power BI licensing comes down to three questions: your license, the workspace type and your readers' licenses. Pro is the baseline for anyone who shares. PPU adds Premium features but locks the content to PPU readers. Capacity changes the reader side: from F64 upward, free users with the Viewer role can read reports, and authors gain features such as Direct Lake, faster page refresh and larger models. P SKUs are on their way out, and F SKUs take their place.

Your next steps:

1. Check your own license under **View account > Subscriptions**.
2. List your workspaces and note their type and, for capacities, the SKU size.
3. For each important report, count authors and readers and check that the model sits in the same kind of workspace as the report.
4. If a model is near 1 GB in a Pro workspace, compare PPU or capacity with the effort of DirectQuery.
5. Before promising "free access", confirm the capacity is F64 or larger and readers get the Viewer role or an app.

Continue with unit 15 on [row-level security](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-row-level-security/), which controls what each licensed reader may see. If adoption across your organization is the bigger question, revisit unit 1 on [Power BI in Microsoft 365](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-microsoft-365-adoption/). Copilot has its own capacity requirements, covered in unit 18 on [Copilot in Power BI](https://www.m365.fm/learn/course/power-bi-reporting-professional/copilot-in-power-bi/). Background entries on m365.fm: [Power BI Premium](https://www.m365.fm/entity/power-bi-premium/) and [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/). The full course is on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Power BI, Fabric and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Fabric Learn pages marked "source file" were read from their published source in the MicrosoftDocs/fabric-docs GitHub repository (same content as the Learn page); "last updated" is the page date.

1. Power BI service per-user and capacity-based licenses (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/service-features-license-type (S)
2. Licenses and subscriptions for business users (last updated January 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/consumer/end-user-license (S)
3. Understand Microsoft Fabric licenses and capacity (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/licenses (S, source file)
4. Power BI Premium Per User FAQ (last updated July 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/enterprise/service-premium-per-user-faq (S)
5. Workspace types (license mode) (last updated August 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/workspace-license-mode (S)
6. Power BI pricing (Pro and Premium Per User prices, E5 inclusion, footnotes). Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-bi/pricing (S; served as a stored copy dated October 27, 2026)
7. Azure Retail Prices API, Microsoft Fabric meters, region eastus (Capacity Usage CU meters at $0.18 per CU hour, Fabric Capacity CU one-year reservation at $938 per CU). Microsoft. https://prices.azure.com/api/retail/prices?$filter=serviceName eq 'Microsoft Fabric' and armRegionName eq 'eastus' (S)
8. Power BI Premium migration overview (last updated July 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/support/premium-migration-overview (S)
9. What is Power BI Premium? (capacities and SKUs table; last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-premium-what-is (S, source file)
10. Use composite models in Power BI (last updated December 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-composite-models (S)
11. Direct Lake overview (last updated September 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview (S, source file)
12. Automatic page refresh in Power BI (last updated January 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-automatic-page-refresh (S)
13. Incremental refresh and real-time data for semantic models (last updated September 24, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/incremental-refresh-overview (S)
14. Sign up for or purchase the Power BI service as an individual (last updated March 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/fundamentals/service-self-service-signup-for-power-bi (S)
15. Data refresh in Power BI (last updated September 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/connect-data/refresh-data (S, opened December 8, 2026)
16. Try Microsoft Fabric for free (trial; last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/fabric-trial (S, source file, opened December 8, 2026)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Power BI service description (Microsoft Learn), DataCamp "Power BI license types", Withum "Power BI and Microsoft Fabric Licensing: Where Do I Begin? (2026 Guide)", Power BI "free vs Pro" documentation redirect.

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 14 "Licensing: Pro, Premium and Fabric" ("Which license each user needs and what capacity adds."). Video: yfx-CAN-8Ho "Power BI Premium vs. Microsoft Fabric: What's the Difference?" (14:57; same video as Fabric Analytics Professional unit 7, whose review log lists the video claims checked against the German transcript).
- Video claim flagged in text: "existing customers cannot renew" (EA exception [8]). The video's F64 prices and F32/F64 memory figures match [7][9].
- Overlap: Fabric units `power-bi-premium-vs-fabric` (P to F migration, grace period, autoscale) and `microsoft-fabric-pricing-capacity` (price table, smoothing, break-even). This article only repeats the F64/F16 prices, break-even (451 / 268 readers), P SKU retirement sentence and grace period days, identical to those units, and links both.
- Angle: report author. Unique here: the three-question model, per-user license table, PPU sharing trap, workspace types, "report and model both on capacity" rule, composite model chain licensing, author features by workspace type, sharing matrix, distribution channels, how to check license and workspace type.
- Refresh limit on capacity: resolved in Round A. Scheduled refresh in the model settings allows 48 per day on PPU, Premium and Fabric capacity; API and XMLA refreshes there have no fixed numeric limit [4][15]. The Premium page's "as many refreshes as required" refers to these programmatic refreshes.
- Workspace settings path: Learn page [5] does not name the settings tab, so the text says "license section" without a tab name.
- Our recommendation, not from a source: three-question model, both worked examples (illustrative), mistakes table.
- Volatile: list prices, E5 inclusion, P SKU renewal rules, trial length, page refresh minimums. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from 14 sources opened today (12 Microsoft Learn, Power BI pricing page, Azure Retail Prices API). Fabric pages read from MicrosoftDocs/fabric-docs source files; the rest with WebFetch, some served as stored copies from late November or early December 2026; the pricing page copy is dated October 27, 2026 (same copy as Fabric units 6 and 7).
- Prices and break-even identical to Fabric units `microsoft-fabric-pricing-capacity` and `power-bi-premium-vs-fabric` ($0.18 per CU hour, F64 $8,409.60 / $5,002.67, F16 $2,102.40 / $1,250.67, 451 / 268 readers, Pro $14, PPU $24).
- Internal links: course page (3x), previous unit 13 and next unit 15, units 1 and 18 of this course, Fabric units power-bi-premium-vs-fabric and microsoft-fabric-pricing-capacity; entities power-bi-pro, power-bi-premium-per-user, power-bi-workspace-app, power-bi-embedded, power-bi-premium, fabric-capacity, mirko-peters (all in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,272.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked on 2026-12-08: license types page [1], PPU FAQ [4] (48/day per user and per capacity, PPU-only access, blocked database after move), Fabric licenses [3] (F64 rule, PPU no capacity, 250 users, embedding rule), migration overview [8] (no new P SKUs, EA renewal, 30/31/91 days), composite model chain rule [10], Premium SKU memory [9]. All confirmed.
- Pricing: the en-us pricing page WebFetch is a stored copy dated October 27, 2026; a fresh fetch of the locale-neutral pricing page today shows the same values (Pro $14, PPU $24, PPU add-on $14, paid yearly). Kept, consistent with the Fabric units.
- Refresh on capacity: "Data refresh in Power BI" (new source 15) says up to 48 scheduled refreshes per day on Premium, PPU or Fabric capacity, with no fixed limit for API and XMLA refreshes. Table cells for PPU and capacity now say so; 48 stays.
- Corrected: automatic page refresh in PPU workspaces follows the capacity rules [12], not the 30-minute shared capacity rule.
- Word count (`wc -w`, H1 to end of conclusion): 4,286.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Expert fix: workspace type table and limits bullet said the Fabric trial is a "free license" that acts like F64 for viewing. The licenses page [3] lists it as acting like F64, but the trial page [16, new source] says newer tenants may get only an F4-sized trial and that Power BI license rules stay the same. Text now says F64 or F4 and advises not to plan reader access on a trial.
- Added: break-even against Pro for every reader with no capacity (about 600 readers pay-as-you-go, about 360 reserved; $8,409.60 / $14 and $5,002.67 / $14), next to the F16-based figures that match the Fabric units. A report author without capacity needs usually compares with Pro only.
- Overlap: prices, F64 rule and P SKU timeline identical to Fabric units power-bi-premium-vs-fabric and microsoft-fabric-pricing-capacity; main keyword "Power BI licensing" does not compete with their main keywords.
- Checked: short answer answers the main keyword before the first H2; meta title and description lengths; keyword in H1, intro and H2s; FAQ phrased as real searches; course page linked 2 times; previous and next unit links correct per artikel-slugs.txt; no em dashes, exam codes, certification names or YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,334.
