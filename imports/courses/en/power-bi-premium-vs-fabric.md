# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power BI Premium vs Fabric: P to F SKU Move Explained (53 characters) |
| Meta description | Power BI Premium vs Fabric: what retiring P SKUs means, how F SKUs map, the F64 viewer rule, the grace period and a safe migration plan. (136 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-premium-vs-fabric/` |
| Main keyword | Power BI Premium vs Fabric |
| Search intent | Commercial and informational: "We pay for Power BI Premium (or plan to). What is the difference to Fabric capacity, what changes when our P SKU ends, and what do we buy instead?" Audience: Power BI admins, BI leads and the people who sign the capacity bill |
| Secondary keywords | Power BI Premium retirement, P SKU to F SKU, F64 free viewers, Premium per capacity end of sale, Fabric capacity migration, Premium Per User vs Fabric, P1 equals F64, Power BI Premium grace period, Fabric autoscale |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,448 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Power BI Premium vs Microsoft Fabric". Page one shows Microsoft's Power BI blog posts on the Premium licensing change and the grace period, the Power BI service description, a Fabric community thread comparing PPU, Premium and Fabric limits, and vendor explainers (DataCamp "Microsoft Fabric vs Power BI", MSSQLTips, element61, Dotsquares).

| Page | Strengths | Gaps |
|---|---|---|
| Power BI blog posts on the Premium licensing change | official announcement and grace period | announcement level, no sizing, no step order, older than the 2026 migration guides |
| Power BI service description | full feature list per license | no decision help, no migration timeline |
| Vendor explainers (DataCamp, MSSQLTips, element61) | compare "Fabric vs Power BI" as products | mix up product and capacity, some still describe P SKUs as purchasable |
| Community thread on PPU vs Premium vs Fabric | real questions from admins | answers are scattered and partly outdated |

**Gaps this article fills:** Most pages compare Fabric and Power BI as products. The real question behind the search is about two ways to buy the same capacity engine. This article puts P and F side by side, explains the F64 viewer rule with numbers, walks through the grace period day by day, lists what breaks and what does not when you reassign workspaces, and gives a five-step move plan based on Microsoft's 2026 migration guides. Capacity units, smoothing and throttling are covered in the previous unit and are only linked here.

---

# Power BI Premium vs Fabric: What Changed When P SKUs Moved to F SKUs

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Power BI Premium per capacity (P SKUs) and Microsoft Fabric capacity (F SKUs) are the same kind of shared compute, bought two different ways. Microsoft no longer sells new P SKUs, and each P subscription ends at the end of its agreement term [1]. The replacement is an F SKU bought in Azure: P1 matches F64 in compute, and F64 or larger keeps the rule that free users with the Viewer role can read Power BI content [1][3][4]. F SKUs add pause, resize at any time and Azure billing, but they have no Premium-style autoscale [1][2].

> **Key takeaways**
> - Premium is not a different product from Fabric. A P SKU is a Microsoft 365 capacity, an F SKU is an Azure capacity. Both run Power BI and, once enabled, Fabric items [4].
> - P SKUs are being retired. Enterprise Agreement customers can renew while their agreement is active; everyone else moves at the end of the current term [1].
> - After a P subscription ends you get 30 days of normal service, then throttling from day 31, then rejection of all operations from day 91. Data is kept but not reachable until you move the workspaces [1][2].
> - P1 = F64, P2 = F128, P3 = F256, P4 = F512, P5 = F1024 in compute units. This is a compute match, not a licensing guarantee for every scenario [3].
> - The F64 line decides the viewer bill: on F64 and up, free users with the Viewer role can view Power BI content; on F2 to F32, every viewer needs Pro or PPU [4].
> - Premium Per User (PPU) is not retired and is not a capacity. It never runs lakehouses, warehouses or notebooks [1][4].

> **About this unit:** This is unit 7 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit explains the move from Power BI Premium capacity to Fabric capacity. The previous unit covered [Fabric capacity, pricing and cost control](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/); the next one covers [Data Factory pipelines](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-data-factory-pipelines/).

## Two names, one engine: what Premium and Fabric really are

The confusion starts with the names. "Power BI Premium" sounds like a better Power BI. "Microsoft Fabric" sounds like a new product. In practice, when people compare the two, they compare two ways to buy a pool of shared compute.

**Power BI Premium per capacity** was the answer to a simple cost problem. Power BI Pro is licensed per person. If 400 people read the same sales dashboard every Monday, 400 Pro licenses add up fast. Premium let an organization buy one pool of compute, called a capacity, and let people with free licenses read the content that lives on it. The sizes were P1 to P5. Microsoft's own page on Premium still describes the extras that came with it: larger models in memory, more refreshes, the XMLA endpoint for third-party tools, and an optional autoscale feature that "automatically adds one v-core at a time for 24-hour periods" and bills the extra v-cores to an Azure subscription [7].

**Microsoft Fabric** is the wider analytics platform: Power BI plus Data Factory, data engineering with Spark, data warehousing, data science, Real-Time Intelligence and databases, all on one storage layer called OneLake. The [first unit of this course](https://www.m365.fm/learn/course/fabric-analytics-professional/what-is-microsoft-fabric/) explains the platform. The point for this unit is that Fabric runs on capacities too, and those capacities are sold as **F SKUs** in Azure.

Microsoft's licensing page puts it plainly: Fabric operates on two types of SKUs. **Azure (F capacities)** are billed per second with no commitment and an optional yearly reservation. **Microsoft 365 (Power BI Premium P capacities)** "are available only to customers who have them on an active Enterprise Agreement, with monthly or yearly billing and a monthly commitment" [4]. P SKUs also support Fabric items once an admin enables Fabric on top of the Power BI subscription. EM SKUs never supported Fabric [4].

The only video in this unit, "Power BI Premium vs. Microsoft Fabric: What's the Difference?", makes the same point with a family image: Premium and Fabric come from the same line, one generation apart. That model is correct. Some numbers in the video need care, and we flag them in the sections below.

### What the comparison is not

"Power BI Premium vs Fabric" is not a choice between Power BI and something else. Your reports, semantic models, dashboards and apps stay Power BI items in both cases [1]. The question is how you buy and run the capacity under them, and whether you also want the non-Power BI workloads that only a Fabric-enabled capacity can run.

## P SKUs and F SKUs side by side

Here is the comparison most search results skip. It is based on Microsoft's licensing page, the Premium migration overview and the migration FAQ, as of December 2026 [1][2][4].

| Topic | Power BI Premium per capacity (P SKU) | Fabric capacity (F SKU) |
|---|---|---|
| Where you buy it | Microsoft 365 commercial channel | Azure portal or a Cloud Solution Provider [10] |
| New purchases | No longer sold [1] | Available |
| Billing | Monthly or yearly, monthly commitment [4] | Per second, one-minute minimum, no commitment; optional reservation [4] |
| Sizes | P1 to P5 | F2 to F8192 [4] |
| Pause | Not possible [2] | Pause and resume in the Azure portal or by API [5] |
| Change size | Fixed for the term | Resize in the Azure portal when needed [6] |
| Autoscale | Optional, adds v-cores in 24-hour blocks [7] | Not available; scale manually, use surge protection and overage settings [1][2] |
| Free users can view Power BI content | Yes, with Viewer role [4] | Yes on F64 and larger, with Viewer role [4] |
| Embedding | Included; smaller setups used separate EM or A SKUs | Included in every F SKU, no separate EM or A SKU needed [1] |
| Azure consumption commitment (MACC) | Not listed | F spend counts toward MACC [1] |
| Managed private endpoints, Azure tags, Cost Management | No | Yes [1][4] |
| Fabric items (lakehouse, warehouse, notebook, pipeline) | Yes, once Fabric is enabled [4] | Yes |

### The size mapping

Microsoft's decision guide gives one table that every migration plan needs. Each P SKU v-core corresponds to 8 capacity units (CUs) [3].

| P SKU | F SKU equivalent | Capacity units |
|---|---|---|
| P1 | F64 | 64 |
| P2 | F128 | 128 |
| P3 | F256 | 256 |
| P4 | F512 | 512 |
| P5 | F1024 | 1,024 |

Microsoft adds a warning that is easy to miss: the table is a compute reference, "not as a statement of functional or licensing equivalence" [3][4]. Two capacities with the same CUs can still behave differently, for example in billing, in pause support and in autoscale.

The F scale also goes much lower and much higher than P ever did. F2, F4, F8, F16 and F32 sit below P1. F2048, F4096 and F8192 sit above P5 [4]. That is useful for small teams, but the small sizes come with the viewer rule in the next section.

## The F64 rule: who pays for viewing

This is the number that decides whether a capacity saves money. Microsoft's licensing page says: "On F SKUs smaller than F64, each user viewing Power BI content must have Pro, PPU, or an individual trial. On F64 or larger, users with only a Free license and a viewer role can view Power BI content" [4].

Three details make this rule work in practice:

1. **The Viewer role matters.** Free users can read content only through the Viewer role on the workspace (or through an app). If they need Contributor, Member or Admin, they need a Pro or PPU license, even on F64 [4].
2. **Authors always need Pro or PPU.** To create Power BI items in any workspace other than My workspace, and to share them, a person needs Pro, PPU or an individual trial, regardless of capacity size [4]. F64 changes the audience bill, not the author bill.
3. **Embedding in Microsoft 365 follows the same line.** For "embed for your organization" and embedding in SharePoint Online or PowerPoint, F SKUs smaller than F64 require each viewer to have Pro, PPU or an individual trial [4].

### Memory limits also change at F64

The viewer rule is not the only jump at F64. Microsoft's semantic model limits table shows a maximum memory per semantic model of 10 GB on F32 and 25 GB on F64 [7]. The video gives the same numbers, and they are correct as of December 2026. If one large Import model is the reason you bought P1, an F32 will not hold it, even if your compute usage is low.

### Where Premium Per User fits

**Premium Per User (PPU)** gives one person most Premium features without a capacity: 48 refreshes per day, models larger than 1 GB and the XMLA endpoint [4]. Microsoft says PPU "is more cost effective when Power BI Premium features are needed for fewer than 250 users" [4].

PPU has one hard limit that the video also stresses: it "doesn't provision a Fabric capacity" and does not let you create or run lakehouses, warehouses or notebooks [4]. A PPU workspace is a Power BI workspace. If your plan includes any Fabric workload beyond Power BI, you need an F capacity or a trial capacity.

PPU is not part of the P SKU retirement. Microsoft lists Pro and PPU as unaffected [1].

## The Premium retirement timeline, step by step

Microsoft's migration overview, last updated July 22, 2026, describes the retirement in one sentence: "Each P SKU subscription ends at the end of its current agreement term, and Microsoft no longer sells new P SKUs" [1]. There is no single global shutdown date. Your date is your contract date.

### Who can still renew

The overview adds a distinction that the video simplifies. Enterprise Agreement customers with an active agreement "can continue running existing P SKU capacity and renew it annually through your agreement until the EA term ends." Customers with expiring Enterprise Agreements or Microsoft Cloud Agreements "can't add or purchase new P SKU capacity" [1]. Microsoft tells customers to confirm their own contract terms with their account team. The video says existing customers cannot renew at all. That is true for many, but not for every EA customer, as of December 2026.

### What happens after the subscription ends

| Days after the P subscription ends | What users see |
|---|---|
| 1 to 30 | Grace period, content works as before [1] |
| 31 to 90 | Throttled access, interactive operations are delayed [1][2] |
| 91 and later | All operations are rejected. Data is retained but inaccessible until workspaces move to an F SKU or the capacity is deleted [1] |

The video adds that during the first 30 days Microsoft provides free Premium capacity of the same size, so you do not pay for two capacities at once. The current migration pages describe the 30 days as a grace period but do not repeat the free capacity wording, so treat it as a detail to confirm with your account team.

The decision guide is direct about how to use this window: "The grace and throttled access periods are a safety net, not a planned migration window" [3]. Plan to finish before the end date.

### What is not affected

Microsoft lists four groups that the retirement does not touch [1]:

- **Pro and PPU licenses** continue as they are.
- **Embedded SKUs (EM and A)** are not part of this retirement.
- **Sovereign clouds** keep P SKUs for now, because Fabric is not available there yet. Microsoft plans separate guidance.
- **Your content.** Reports, semantic models, dashboards, workspaces, apps and refresh schedules stay as they are when you reassign workspaces within the same region [1].

## What you gain and what you lose with F SKUs

### Gains

**Pause and resume.** An F capacity can be paused in the Azure portal when nobody needs it, and billing stops until you resume it [5]. P capacities could not be paused [2]. A paused capacity serves no content, and remaining smoothed usage is billed at the moment you pause [5]. For a P1 replacement that serves reports all day, pausing is rarely an option; it pays off for development and test capacities.

**Resize at any time.** You change the size under **Scale > Change size** in the Azure portal [6]. One detail matters for a P to F move: if you start below F64 and scale up, license updates "usually take up to a day", so free viewers may briefly be asked for Pro [6]. Start at F64 if free viewers must work on day one. Unit 6 covers pause schedules and the other scaling rules.

**Azure billing.** F capacities are billed per second with a one-minute minimum [4]. Pricing is regional. The Azure pricing page states that a one- or three-year reservation can "save ~41% when compared to pay-as-you-go," and the Power BI pricing page lists the annual reservation at 40.5% savings, as of December 2026 [12][13]. Fabric spend counts toward your Microsoft Azure Consumption Commitment, and you can tag capacities for chargeback [1].

**Embedding is included.** Embedded scenarios are "covered by every F SKU, so you don't need separate EM or A SKUs" [1].

**Azure security and operations features.** Managed private endpoints, trusted workspace access, Azure Monitor and Microsoft Cost Management come with the Azure operating model [1].

**Power BI Report Server.** The on-premises Report Server stays available "with a Fabric capacity reservation or SQL Server Enterprise Edition with Software Assurance" [1]. After migration, the product key is on the Fabric capacity tab under Capacity settings in the admin portal [2]. The video says the key comes with a reserved F64 purchase, and that is correct: Report Server rights come with Fabric F64 or larger reserved instances, not with pay-as-you-go F SKUs or reservations below F64 [14]. Publishing to Report Server then needs Pro [14]. Check this before you cancel the P SKU.

### Losses and changes

**No autoscale.** "P SKU Autoscale doesn't exist on F SKUs," says Microsoft. You scale up or down manually in the Azure portal [1]. Instead of autoscale, F SKUs bring two protections: **surge protection**, which can reject background operations before a capacity enters deep throttling and can cap how much one workspace consumes, and **capacity overage**, which is enabled by default when you create a capacity [1][10][11]. The previous unit on [capacity, pricing and cost control](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/) explains smoothing, throttling and these settings in detail.

**Capacity settings do not move with you.** Tenant settings carry over. Capacity-level settings, such as semantic model memory limits and capacity admins, must be set again on the new F capacity [2].

**Cross-region moves are harder.** Standard Power BI items survive a reassignment to another region. Large storage format semantic models need backup and restore or conversion first, and all Fabric items (lakehouses, warehouses, notebooks, pipelines) make the reassignment fail [1][2]. Microsoft recommends staying in the same Azure region "unless data residency requirements mandate otherwise" [3].

**Two admin surfaces.** Workspace assignment and capacity settings stay in the Fabric admin portal. Pause, resume and scaling happen in the Azure portal [1]. Plan who owns which part: often the BI team owns the first and the cloud or finance team owns the second.

## How to move from P to F: a five-step plan

Microsoft's migration overview gives five stages. Here they are with the practical checks we add from experience [1][3].

### Step 1: Decide

- Find the end date of each P subscription in the Microsoft 365 admin center and your contract.
- Pick the starting F size. For a like-for-like move, P1 goes to F64 [3].
- Decide whether to stay in the same region. Same tenant, same region is "the recommended default" with low complexity [1].

### Step 2: Plan

- Inventory all workspaces on each P capacity, including Fabric items, large storage format models and gateways.
- Baseline your CU usage in the Microsoft Fabric Capacity Metrics app for the longest period available, including autoscale consumption [3]. If you relied on autoscale, your steady-state F size may need to be larger.
- Use the Fabric SKU Estimator (preview) for new workloads you plan to add [9].
- Register the `Microsoft.Fabric` resource provider in the Azure subscription. It is required before the first capacity can be created [10].
- Pick one pilot workspace. Microsoft also suggests a trial capacity for testing; a trial runs 60 days [1][8].

### Step 3: Provision

"Buy the F SKU before you reassign anything" [1]. In the Azure portal, search for **Microsoft Fabric**, create a capacity, choose the subscription, resource group, region and size, and set the capacity administrator [10]. Check that your subscription has enough CU quota for the size and any overage threshold [10]. Choose pay-as-you-go first if you are unsure of the size, then buy a reservation once usage is stable.

Add the capacity admins to the new F SKU before you move workspaces, and recreate the capacity settings you rely on [2].

### Step 4: Migrate and validate

- Reassign workspaces in the Fabric admin portal, or use the capacity migration notebook for large estates [1].
- Move outside refresh windows. "Active refreshes and queries can be interrupted" during reassignment. Scheduled refreshes and pipelines resume on their own afterward [2].
- After reassignment, users may wait up to an hour before they can create Fabric items on the new capacity [2].
- Validate refreshes, reports, gateways, embedded apps and Report Server licensing.

### Step 5: Decommission and operate

"P SKU cancellation is manual" [1]. Cancel the P SKU in the Microsoft 365 admin center only after validation. Then set up cost monitoring in Microsoft Cost Management and decide on pause schedules and surge protection settings.

## Worked example: a sales team with 10 authors and 300 readers

A sales operations team has 10 report authors and 300 regular readers. They run one P1 today, and the subscription ends in four months.

**Option A: Small F capacity plus Pro for everyone.** They want to save money and consider F16. On F16, all 310 people need Pro or PPU to view Power BI content [4]. At the Power BI Pro list price of $14 per user per month (annual commitment, as of December 2026), that is 310 × $14 = $4,340 per month in licenses, plus the F16 capacity ($2,102.40 pay-as-you-go or $1,250.67 reserved per month in East US) [12][15]. This is the first mistake the video names: buying a small capacity and then paying a license for every viewer anyway.

**Option B: F64 plus Pro for authors only.** On F64, the 300 readers can use free licenses with the Viewer role [4]. Only the 10 authors need Pro: 10 × $14 = $140 per month, plus the F64 capacity.

**What F64 costs.** The video quotes F64 at $8,409.60 per month pay-as-you-go and about $5,000 with a reservation. The Azure Retail Prices API confirms this for East US as of December 2026: $0.18 per CU hour gives $8,409.60 for 730 hours, and the one-year reservation of $938 per CU per year gives $5,002.67 per month [15]. Pricing is regional, so check your own region [4][13].

**The break-even logic.** Compare F16 plus Pro per viewer with F64. Pay-as-you-go, F64 wins above about 451 viewers; reserved, above about 268 [15]. Unit 6 shows the math. For this team, 300 readers favor F64 only with a reservation. Two more factors push them to F64: their main semantic model needs more than 10 GB of memory, which rules out F32 and smaller [7], and they plan to add a lakehouse next year, which PPU cannot run [4].

**Decision:** F64 with a one-year reservation in the same region as the P1, a two-week pilot on one workspace, then the full move six weeks before the P1 end date. They keep pay-as-you-go for the first month to confirm the size, then reserve.

This example is illustrative. Your own break-even depends on your region, your reservation term and how many viewers really open reports each month.

## Common mistakes

| Mistake | Why it hurts | Better approach |
|---|---|---|
| Buying F2 to F32 for a large audience | Every viewer still needs Pro or PPU [4] | Compare total license cost with F64 before buying |
| Buying PPU to "get Fabric" | PPU never runs lakehouses, warehouses or notebooks [4] | Use an F or trial capacity for Fabric workloads |
| Treating the grace period as the migration window | Day 31 brings throttling, day 91 rejects all operations [1] | Finish the move before the P end date |
| Cancelling the P SKU first | Workspaces have nowhere to go | Buy the F SKU first, migrate, then cancel [1] |
| Moving workspaces during refresh windows | Active refreshes and queries can be interrupted [2] | Schedule reassignment outside refresh times |
| Forgetting capacity settings | Memory limits and capacity admins don't carry over [2] | Recreate them on the F SKU before reassigning |
| Expecting autoscale on F | It does not exist on F SKUs [1] | Size for peaks, use surge protection, scale manually |
| Pausing a capacity that serves reports | Paused capacities serve no content [5] | Pause only capacities with clear idle hours |
| Picking a new region for a lower price | Fabric items make cross-region reassignment fail [1] | Stay in the same region unless residency requires a change [3] |

## Limits and licensing as of December 2026

- **P SKU sales:** no new P SKUs; existing subscriptions end at the end of term, with annual renewals possible only for active Enterprise Agreements [1].
- **Grace period:** 30 days normal, throttled from day 31, all operations rejected from day 91; data retained [1].
- **Viewer rule:** free users with the Viewer role can view Power BI content on F64 and larger and on P SKUs [4].
- **Authoring:** Pro, PPU or individual trial needed for Power BI authoring outside My workspace, on any capacity [4].
- **Memory:** 10 GB maximum memory per semantic model on F32, 25 GB on F64 [7].
- **PPU:** 48 refreshes per day, models over 1 GB, XMLA endpoint; no Fabric capacity [4].
- **List prices:** Power BI Pro $14 and PPU $24 per user per month with an annual commitment, according to the Power BI pricing page; Microsoft notes the shown prices may differ from the actual checkout price [12].
- **Reservation discount:** about 41% compared with pay-as-you-go for one- or three-year reservations [13].
- **Sovereign clouds:** P SKUs remain supported because Fabric is not available there yet [1].

## FAQ

### Is Power BI Premium being discontinued?

Power BI Premium per capacity (P SKUs) is being retired. Microsoft no longer sells new P SKUs, and each subscription ends at the end of its current term. Enterprise Agreement customers can renew annually while their agreement is active [1]. Premium Per User is not affected [1].

### What is the Fabric equivalent of P1?

F64. Both have 64 capacity units, which equals the 8 v-cores of P1 [3]. Microsoft calls this a compute match, not a guarantee of identical behavior [3].

### Can I replace P1 with a smaller F SKU?

Yes, if your measured usage fits, but two things change below F64. Every viewer then needs Pro, PPU or an individual trial, and the maximum memory per semantic model drops from 25 GB on F64 to 10 GB on F32 [4][7].

### Does Fabric capacity have autoscale like Power BI Premium?

No. Microsoft says P SKU autoscale does not exist on F SKUs. You resize manually in the Azure portal and use surge protection and capacity overage settings to protect interactive work [1][11].

### What happens if my Premium capacity expires before I migrate?

You get 30 days of normal service. From day 31 interactive operations are delayed. From day 91 all operations are rejected. Your data is kept but cannot be reached until you move the workspaces to an F SKU or delete the capacity [1].

### Can I use Premium Per User instead of Fabric capacity?

For Power BI only, yes, and Microsoft says PPU is more cost effective below 250 users [4]. PPU does not provision a capacity, so it cannot run lakehouses, warehouses, notebooks or pipelines [4].

### Do I need an Azure subscription for Fabric?

Users don't need an Azure account to use Fabric, but an F capacity is bought through an Azure subscription or a Cloud Solution Provider [10]. The `Microsoft.Fabric` resource provider must be registered first [10].

### Do my reports change when I move from P to F?

No. Reports, semantic models, dashboards, apps and refresh schedules stay the same in a same-region move. Active refreshes can be interrupted during reassignment, so move outside refresh windows [1][2].

## Conclusion and next steps

"Power BI Premium vs Fabric" is not a product choice. It is the end of one way to buy capacity and the start of another. The engine stays, the bill moves to Azure, and you gain pause, resize, included embedding and MACC credit. You lose autoscale and must recreate capacity settings. The F64 line still decides whether readers cost money.

Your next steps:

1. Write down the end date of every P subscription you own.
2. Pull 30 or more days of usage from the Capacity Metrics app and check for autoscale use.
3. Count authors and regular readers per capacity, and check the largest semantic model size.
4. Buy the F SKU, pilot one workspace, then move the rest outside refresh windows.
5. Cancel the P SKU only after validation.

Continue with the next unit, [Data Factory pipelines in Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-data-factory-pipelines/), which shows the first non-Power BI workload many teams add after the move. For the platform view, revisit [what Microsoft Fabric is](https://www.m365.fm/learn/course/fabric-analytics-professional/what-is-microsoft-fabric/), and for the storage choice behind new workloads, see [lakehouse or warehouse](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-lakehouse-vs-warehouse/). Background entries on m365.fm: [Power BI Premium](https://www.m365.fm/entity/power-bi-premium/), [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/), [Power BI Premium Per User](https://www.m365.fm/entity/power-bi-premium-per-user/), [Power BI Embedded](https://www.m365.fm/entity/power-bi-embedded/) and [Power BI Report Server](https://www.m365.fm/entity/power-bi-report-server/). The full course is on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Power BI, Fabric and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages marked with a source file were read from their published source in the MicrosoftDocs GitHub repositories (same content as the Learn page); "last updated" is the page's ms.date.

1. Power BI Premium migration overview (last updated July 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/support/premium-migration-overview (S)
2. Power BI Premium migration FAQ (last updated September 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/support/premium-migration-faq (S)
3. Power BI Premium migration decision guide (last updated July 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/support/premium-migration-decision-guide (S)
4. Understand Microsoft Fabric licenses and capacity (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/licenses (S, source file)
5. Pause and resume your Fabric capacity (last updated April 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/pause-resume (S, source file)
6. Scale your Fabric capacity (last updated September 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/scale-capacity (S, source file)
7. What is Power BI Premium? (semantic model SKU limits, autoscale; last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-premium-what-is (S, source file)
8. Fabric trial capacity (last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/fabric-trial (S, source file)
9. Plan your capacity size (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/plan-capacity (S, source file)
10. Buy Fabric capacity Azure SKUs (last updated November 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/buy-capacity (S, source file)
11. Manage surge protection (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/surge-protection (S, source file)
12. Power BI pricing. Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-bi/pricing (S)
13. Microsoft Fabric pricing. Microsoft Azure. https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/ (S; reservation savings text visible, price table rendered "$-")
14. What is Power BI Report Server? (licensing; last updated November 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/report-server/get-started (S)
15. Azure Retail Prices API, Microsoft Fabric meters, region eastus (workload Capacity Usage CU meters at $0.18 per CU hour, Fabric Capacity CU one-year reservation at $938 per CU). Microsoft. https://prices.azure.com/api/retail/prices?$filter=serviceName eq 'Microsoft Fabric' and armRegionName eq 'eastus' (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Power BI blog "Important update coming to Power BI Premium licensing" and "Grace period for transitioning from Power BI Premium to Microsoft Fabric", Power BI service description, Fabric community thread on PPU vs capacity vs Fabric, DataCamp "Microsoft Fabric vs Power BI", MSSQLTips "Microsoft Fabric vs Power BI", element61 on Fabric licensing, Dotsquares migration guide.

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 7 "Power BI Premium or Fabric?". Video: yfx-CAN-8Ho "Power BI Premium vs. Microsoft Fabric: What's the Difference?" (14:57; German transcript read in full; no English summary in `video_seo`).
- Video claims checked: P1 to F64 mapping (confirmed [3]); F64 viewer rule (confirmed [4]); PPU below 250 users and no Fabric capacity (confirmed [4]); grace period 30/31/91 days (confirmed [1][2]); no autoscale on F (confirmed [1]); F32 10 GB vs F64 25 GB (confirmed [7]); ~41% reservation saving (confirmed [13]); trial F4 or F64 for 60 days (confirmed [8]); Pro $14 (confirmed [12]).
- Video claims flagged in text: "existing customers cannot renew" (EA exception [1]); free same-size capacity during the first 30 days (not in current migration pages); F64 price $8,409.60 PAYG and about $5,000 reserved (confirmed in Round A via the Retail Prices API [15]); Report Server "with reserved F64" (confirmed in Round A [14]).
- Boundaries: CU smoothing, throttling, overage and the Capacity Metrics app in depth belong to unit 6 and are only linked. Platform overview is unit 1.
- Our recommendation, not from a source: worked example numbers and break-even logic (illustrative), mistakes table, ownership split between BI and cloud teams.
- Volatile: P SKU renewal rules per agreement type, grace period handling, list prices, reservation discount, trial sizes. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of yfx-CAN-8Ho and 13 sources opened today (11 Microsoft Learn, 2 microsoft.com/azure.microsoft.com). No pre-written source article existed for this course.
- Fabric Learn pages read from MicrosoftDocs/fabric-docs source files on raw.githubusercontent.com; Premium migration pages and pricing pages read with WebFetch.
- Internal links: course page (3x), units 1, 4, 6 (previous) and 8 (next) from `artikel-slugs.txt`; entities power-bi-premium, fabric-capacity, power-bi-premium-per-user, power-bi-embedded, power-bi-report-server, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,485.
- No exam codes, no certification names, no em dashes, no YouTube links.
- Open: F64 dollar price not verified (Azure pricing page shows no figures without JavaScript; retail price API blocked by proxy); Report Server minimum reservation size not confirmed.

### Round A: fact check 2026-12-08

- F64 price: confirmed with the Azure Retail Prices API (East US, $0.18 per CU hour, $938 per CU per year reserved): $8,409.60 pay-as-you-go and $5,002.67 reserved per month. Replaced the "could not confirm" paragraph, added F16 prices to Option A and replaced the "divide by $14" break-even (600 / 350) with the same F16-vs-F64 break-even as unit 6 (451 / 268). New source [15].
- Report Server: the video was right. Report Server rights come with Fabric F64+ reserved instances only, not pay-as-you-go or reservations below F64; publishing needs Pro. New source [14] (What is Power BI Report Server?, last updated November 18, 2025). The migration overview still says only "Fabric capacity reservation".
- P SKU renewal rules and grace period (30 days, throttled from day 31, rejected from day 91) re-checked on the migration overview (last updated July 22, 2026): unchanged. No "free capacity during grace period" wording there; text already flags it.
- Round 1 open items closed.
- Word count (`wc -w`, H1 to end of conclusion): 4,501.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer before the first H2; meta title 53, description 136 characters; 8 FAQ; course page 2x; prev (unit 6) and next (unit 8) links correct.
- Removed repetition of unit 6: pause and resize paragraphs cut to what matters for a P to F move (start at F64 if free viewers must work on day one); trial bullet removed from limits, trial now cited once in Step 2 [1][8].
- Replaced FAQ "Do report viewers need a license on Fabric capacity?" (duplicated unit 6) with "Can I replace P1 with a smaller F SKU?" [4][7].
- Expert fix: comparison table said P SKUs needed separate EM or A SKUs for embedding; P SKUs include embedding, EM/A were for smaller setups.
- Prices and break-even identical to unit 6.
- Word count (`wc -w`, H1 to end of conclusion): 4448.
