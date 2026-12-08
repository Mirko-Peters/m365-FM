# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Fabric Pricing: Capacity, Licenses, Throttling (55 characters) |
| Meta description | Microsoft Fabric pricing explained: F SKUs and capacity units, per-user licenses, the F64 rule, smoothing, throttling, overage and how to control the bill. (154 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/` |
| Main keyword | Microsoft Fabric pricing |
| Search intent | Commercial and informational: "What does Microsoft Fabric cost, which licenses do people need, and how do I keep the capacity bill and throttling under control?" Audience: Fabric and Power BI admins, data team leads, finance partners who approve the budget |
| Secondary keywords | Fabric capacity units, Fabric F64 pricing, Fabric F SKU price, Fabric reservation discount, Fabric smoothing and throttling, Fabric capacity overage, Fabric pause capacity, Fabric free license, Fabric on-demand billing, Fabric Capacity Metrics app |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4143 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Microsoft Fabric pricing capacity units F64 explained". Page one is dominated by the azure.microsoft.com Microsoft Fabric pricing page in many locales, followed by Microsoft Learn pages on licenses and throttling and by partner blogs with price tables.

| Page | Strengths | Gaps |
|---|---|---|
| azure.microsoft.com Microsoft Fabric pricing | official SKU table, reservation savings (about 41%), overage and Spark billing notes | prices load per region and often show "$-" without a region; no licensing logic, no throttling |
| learn.microsoft.com licenses and capacity (June 15, 2026) | full license matrix, F64 viewing rule | no prices, no cost decisions |
| learn.microsoft.com throttling (August 14, 2026) | exact smoothing and throttling stages | no link to cost levers |
| Partner blogs | quick price tables | often outdated (old storage price, no overage, no on-demand billing, no surge protection) |

**Gaps this article fills:** One page that connects the three cost drivers: the capacity size you buy, the per-user licenses your readers need, and the operations that use up the capacity. It adds a current price table from the Azure Retail Prices API (East US, December 2026), a worked break-even example for F64 against Pro licenses, the throttling stages in plain words, the newer cost controls (capacity overage, surge protection, on-demand billing with F0) and a cost-control checklist. Power BI Premium P SKUs and their transition are covered in unit 7 and only touched here.

---

# Microsoft Fabric Pricing: Capacity Units, Licenses and Cost Control

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft Fabric pricing has two parts. You rent compute as a capacity (F2 up to F2048 and beyond), measured in capacity units (CUs) and billed per second through Azure; in East US the pay-as-you-go rate is $0.18 per CU hour, so an F2 costs about $263 and an F64 about $8,410 per month if left running, as of December 2026 [11]. On top, people need per-user licenses: everyone gets a free Fabric license, Power BI creators need Pro or PPU, and on capacities below F64 every Power BI viewer needs one too [1]. Smoothing, throttling, pausing and reservations decide what you actually pay [2][7][12].

> **Key takeaways**
> - The number after the F is the capacity unit count. Each step doubles CUs and price [1][11].
> - A one-year reservation saves about 41% against pay-as-you-go, but you lose the benefit of pausing [12].
> - F64 is the licensing line: from F64 upward, users with only a free license and the workspace Viewer role can read Power BI content [1]. Below F64, each viewer needs Pro, PPU or an individual trial [1].
> - Fabric smooths interactive work over 5 to 64 minutes and background work over 24 hours, then throttles in three stages when future capacity is used up [2].
> - Capacity overage keeps a capacity running past its limit at three times the pay-as-you-go rate. It is on by default for new capacities with a 25% threshold [3][4].
> - New controls as of December 2026: surge protection per capacity and per workspace [6], and on-demand billing with an F0 capacity (preview) [5].

> **About this unit:** This is unit 6 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [SQL database in Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-sql-database/), which draws from the same capacity. The next unit compares [Power BI Premium and Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-premium-vs-fabric/).

## How Fabric pricing works: a pool, not a seat

Most Microsoft 365 products charge per person. Fabric charges for a pool of compute. Microsoft defines it this way: "Each capacity in a tenant is a distinct resource pool for Microsoft Fabric. The size of the capacity determines the amount of computation power available" [1]. Workspaces are assigned to a capacity, and everything that runs in those workspaces draws from that pool: report queries, semantic model refreshes, pipelines, notebooks, warehouse queries, SQL databases [1][15].

The first unit video, "Microsoft Fabric Pricing Explained: Capacity Units vs Licenses", uses a good picture: the capacity is the engine, the workspace is the car. One engine can power many cars, and every trip burns fuel from the same tank.

That gives you three cost drivers to manage:

1. **Capacity size and uptime.** Which F SKU you buy and how many hours it runs. Billed by Azure.
2. **Per-user licenses.** Pro or Premium Per User for people who create and share Power BI content, and for viewers below F64. Billed through Microsoft 365.
3. **Consumption pattern.** How much of the pool your operations use, and when. This decides whether you throttle, pay overage or need a bigger SKU.

The bill also arrives in two places. Capacity charges appear in Microsoft Cost Management under your Azure subscription, split over many meters [10]. Pro and PPU licenses appear on your Microsoft 365 invoice. Finance teams often see only one half and are surprised by the other.

### Two kinds of SKU

Fabric runs on two SKU families [1]:

- **F SKUs (Azure):** bought in the Azure portal or through a Cloud Solution Provider [17]. Azure bills per second with a one-minute minimum and no commitment, with an optional reservation. Microsoft calls F SKUs "the recommended capacities for Fabric" [1].
- **P SKUs (Power BI Premium per capacity):** available only to customers who have them on an active Enterprise Agreement, with a monthly commitment [1]. Unit 7 explains this transition.

Power BI Premium Per User (PPU) is not a capacity. Microsoft states: "Premium Per User (PPU) doesn't provision a Fabric capacity" [1]. With PPU alone, you cannot create lakehouses, warehouses or notebooks.

## Fabric capacity prices (as of December 2026)

The Microsoft Fabric pricing page often shows "$-" until you pick a region [12]. The Azure Retail Prices API gives the raw rates. For East US, the workload capacity usage meters list at $0.18 per CU hour pay-as-you-go (the overage meter, at three times that rate, lists at $0.54), and the one-year reservation at $938 per CU per year [11]. Monthly figures below use 730 hours.

| SKU | CUs | Pay-as-you-go per hour | Pay-as-you-go per month (730 h) | 1-year reservation per month |
|---|---|---|---|---|
| F2 | 2 | $0.36 | $262.80 | $156.33 |
| F4 | 4 | $0.72 | $525.60 | $312.67 |
| F8 | 8 | $1.44 | $1,051.20 | $625.33 |
| F16 | 16 | $2.88 | $2,102.40 | $1,250.67 |
| F32 | 32 | $5.76 | $4,204.80 | $2,501.33 |
| F64 | 64 | $11.52 | $8,409.60 | $5,002.67 |
| F128 | 128 | $23.04 | $16,819.20 | $10,005.33 |
| F256 | 256 | $46.08 | $33,638.40 | $20,010.67 |

Calculated from the East US rates in [11]: $0.18 × CUs × 730 for pay-as-you-go and $938 × CUs ÷ 12 for the reservation. Larger SKUs go up to F8192 [1]. Prices differ by region and currency [1], and contracts can change them. Treat this table as a reference point, not a quote.

The reservation math matches Microsoft's own claim: "a 1 or 3 year reservation can help you save ~41% when compared to pay-as-you-go" [12]. In our numbers, $938 versus $1,576.80 per CU per year is 40.5% less.

### What the videos get wrong on prices

The first video reads out the price list correctly for F8 ($1,051), F16 ($2,100), F64 ($8,400) and F128 ($16,800), and the 41% reservation saving. Two spoken figures are wrong in the recording: an F2 costs about $263 per month pay-as-you-go, not $62, and an F4 about $526 [11]. The video also says OneLake storage costs "about two cents" per GB. In East US, hot OneLake storage lists at $0.026 per GB per month as of December 2026, cool storage at $0.019 and cold storage at $0.004 [11].

### Storage is a separate meter

Storage is billed per GB per month, not in CUs, and appears as separate meters on the bill: OneLake storage by tier, OneLake BCDR storage, SQL storage and SQL backup storage [10][11]. Two rules help:

- **Mirroring storage is partly free.** Microsoft gives "a free terabyte of mirroring storage for every capacity unit (CU) you purchase". An F64 includes 64 TB for mirrored replicas. You pay for OneLake storage above that, or when the capacity is paused [14].
- **Mirroring compute is free too.** The background compute that replicates data into OneLake "is free and doesn't consume capacity", but queries against mirrored data are charged normally [14].

## Licenses: who needs what

Capacity pays for compute. Licenses decide who may do what. Microsoft lists three per-user license types [1]:

| License | How you get it | What it allows | Price (as of December 2026) |
|---|---|---|---|
| Free (Fabric) | Assigned automatically on first sign-in to Fabric, if Fabric is enabled | Create and share non-Power BI Fabric items in F or trial capacity workspaces; view Power BI content only on F64 or larger with the Viewer role | $0 |
| Power BI Pro | Purchased | Create, share and manage Power BI items in shared workspaces; view Power BI content on any capacity | $14 per user per month, paid yearly [13] |
| Premium Per User (PPU) | Purchased | Pro plus most Premium features on a shared pool; no Fabric capacity | $24 per user per month, paid yearly [13] |

License rules from [1]; prices from [13].

The two rules that drive cost:

1. **Creators always need Pro or PPU.** "To create Power BI items in workspaces that aren't My workspace, you need a Pro license" [1]. The Power BI pricing page adds that publishing still requires Pro, even on F64 [13].
2. **Viewers depend on capacity size.** "On F SKUs smaller than F64, each user viewing Power BI content must have Pro, PPU, or an individual trial" [1]. On F64 or larger, free users with the Viewer role can read the content [1].

Note what the F64 rule does not cover. It applies to Power BI items. Lakehouses, warehouses, notebooks and pipelines can be created and shared with a free license on any F capacity [1]. And the rule needs the Viewer role; a free user with Contributor role still needs Pro to work with Power BI content [1].

### Worked example: when does F64 pay for itself?

A company needs about F16 worth of compute for its data platform. It has 10 report creators, who need Pro in any case. The question is how many viewers it takes before F64 is cheaper than F16 plus Pro for each viewer.

| Option | Monthly cost formula | Break-even |
|---|---|---|
| Pay-as-you-go: F16 + Pro per viewer vs F64 | $2,102.40 + $14 × viewers vs $8,409.60 | about 451 viewers |
| Reserved: F16 + Pro per viewer vs F64 | $1,250.67 + $14 × viewers vs $5,002.67 | 268 viewers |

Figures from the price table above [11][13]; the scenario is our own. Below the break-even, the smaller capacity plus Pro licenses is cheaper. Above it, F64 wins, and you get four times the compute on top.

Two cautions. First, check whether your Microsoft 365 plan already includes Pro for some users; then the per-viewer cost is already paid. Second, do not buy F64 for license savings if you have 30 readers. The first video makes the same point: at 30 viewers, Pro costs $420 per month, a small fraction of an F64.

Microsoft's own guidance offers a third data point: PPU "is more cost effective when Power BI Premium features are needed for fewer than 250 users" [1]. The second video, "Microsoft Fabric: Stop the 'Hidden' Licensing Costs Now", tells the story behind that: a marketing team starts with 40 PPU licenses for a pilot, the report spreads, and the company ends up buying capacity on top of the PPU licenses it already pays for. Plan the license model before adoption grows, not after.

## Smoothing, bursting and throttling in plain words

Capacity size is not a hard ceiling. Fabric lets operations run faster than the SKU allows and pays for it later. Understanding how protects you from both panic and real outages.

### Bursting

"With bursting, operations can temporarily use more compute than the provisioned compute for the capacity SKU" [2]. A small capacity can run a large job quickly. The cost of that burst is not lost; it is spread out.

### Smoothing

Fabric divides time into 30-second timepoints, 2,880 per day [2]. Instead of charging a big job to the timepoint where it ran, it spreads the CU usage over future timepoints:

- **Interactive operations** (for example, report visual queries) are smoothed over at least 5 minutes and up to 64 minutes [2][15].
- **Background operations** (for example, scheduled refreshes and pipelines) are smoothed over 24 hours [2].

Microsoft's example: a background job that uses 1 CU hour on an F2 adds only about 2.1% to each timepoint, because 3,600 CU seconds are spread over 2,880 timepoints [2]. That is why a capacity chart above 100% for a few minutes is usually not a crisis. The first video says the same.

### The three throttling stages

When smoothed usage piles up beyond what future timepoints can absorb, Fabric throttles in stages [2]:

| Future capacity already used | What happens |
|---|---|
| Up to 10 minutes | Overage protection: no throttling |
| 10 to 60 minutes | New interactive operations are delayed by 20 seconds |
| 60 minutes to 24 hours | New interactive operations are rejected; background jobs still start |
| More than 24 hours | All new requests are rejected |

Source: [2]. Operations already running when throttling starts are allowed to finish [2]. Users see errors such as `CapacityLimitExceeded` or "Your organization's Fabric compute capacity has exceeded its limits. Try again later" [2].

Overage left after smoothing becomes **carryforward**. Idle capacity in later timepoints pays it off (**burndown**). Throttling continues until all carryforward is paid off [2].

One important caution from Microsoft: "Slow performance is often due to the design of an item. Only sometimes is slow performance due to capacity throttling" [2]. A bigger SKU makes a badly built semantic model more expensive, not faster.

### How to end throttling quickly

Capacities heal by themselves if you wait. To speed it up on F SKUs [2]:

1. **Scale up temporarily.** More CUs per timepoint burn down carryforward faster.
2. **Pause and resume.** Pausing bills the accumulated future usage and starts the capacity fresh. Content is unavailable while paused [2][7].
3. **Capacity overage.** Pays for the excess instead of throttling, at three times the normal rate [2].

## Capacity overage: a safety net with a price

Capacity overage is now generally available, with email notifications in preview [4]. It is enabled by default when you create a new capacity, with a default rolling 24-hour threshold of 25% [4]. The video's description of "about 25% on by default" matches.

How it works [3]:

- It kicks in when smoothed usage for the next 10 minutes exceeds 100%, the point where interactive delay would start.
- Excess usage is billed on a separate meter at three times the pay-as-you-go rate. In East US, the "Capacity Overage Capacity Usage CU" meter lists at $0.54 per CU hour [11]. Reservation discounts do not apply [12].
- The threshold is set in CU hours per rolling 24 hours. It is "a spending threshold, not a hard spending cap": in-flight operations and the five-minute evaluation interval can push charges above it [3].
- It does not add performance. "Size the SKU for sustained load" [3].

To configure it on an existing capacity: **OneLake catalog** > **Govern** > **Capacities**, select the capacity, **Settings** > **Capacity overage**, or **Admin portal** > **Capacity settings** [4]. Changes take up to five minutes [4]. The threshold also uses Azure quota: the quota needed is 1/24th of the threshold, so a 48 CU-hour threshold adds 2 CUs to your quota [3].

**When to keep it on:** for production capacities where a rejected report during a board meeting costs more than a few dollars of overage. **When to switch it off or lower it:** on development capacities, where a runaway notebook should be stopped by throttling, not paid for.

## Surge protection: protect interactive users from background jobs

Surge protection works in two layers [6]:

- **Capacity level:** set a background rejection threshold and a recovery threshold. When the 24-hour background percentage reaches the rejection threshold, new background operations are rejected before the capacity reaches deep throttling.
- **Workspace level:** cap how much compute a single workspace can use, block excessive workspaces automatically or manually, and unblock and "forgive" them later.

Path: **Admin portal** > **Capacity settings** > select the capacity > **Surge protection** [6]. Microsoft's tuning advice: look at the **Background rejection**, **Interactive rejection** and **Utilization** charts on the Compute page of the Capacity Metrics app first. If 80% or 90% of usage is background work, background limits may not help [6]. Surge protection and capacity overage do not cancel each other; they work together [3].

## On-demand billing and F0 (preview)

On-demand billing is the newest pricing model and is in preview as of December 2026 [5]. Operations in an enabled billing category run outside the capacity's shared CU limit and are billed separately per CU hour [5]. There are two ways to use it:

- **Hybrid capacity:** enable selected categories (for example Copilot, Data Factory, Power BI Semantic Models, SQL Database or Data agents) on an F2 or larger capacity [5].
- **F0 capacity:** a capacity with zero provisioned CUs and no upfront cost, where all supported categories bill on demand [5].

Each category has its own spend limit in CU hours over a rolling 24 hours. Like the overage threshold, it is not a hard cap [5]. On-demand consumption is not smoothed [5], and meters carry multipliers against the pay-as-you-go rate. For example, the SQL database on-demand meter lists at $0.36 per CU hour in East US, twice the provisioned rate [11]. Capacity overage and surge protection do not apply to F0 [4][6].

Separately, the pricing page describes Autoscale Billing for Spark, which bills Spark jobs at standard pay-as-you-go CU-hour rates outside the capacity; reservation discounts do not apply [12]. Bursting and smoothing do not apply to Spark in that mode [2].

**Who should look at it:** teams with spiky, unpredictable workloads (Copilot experiments, occasional heavy notebooks) that would otherwise buy a larger SKU for a few hours a week. Because it is preview, do not build production budgets on it yet.

## Pause, scale and reserve: the three cost levers

### Pause

"When your capacity isn't operational, you can pause it to enable cost savings" [7]. Path: Azure portal > **Microsoft Fabric** > select the capacity > **Pause** [7]. Three things to know:

- When you pause, remaining smoothed usage and overages are added to your Azure bill [7].
- Content on the capacity is unavailable until you resume [7].
- You can schedule pause and resume with Azure Automation runbooks [7]. Use a custom Azure role with only the read, write, suspend and resume actions instead of a privileged built-in role [7].

A capacity that runs 12 hours on weekdays is on for about 260 of 730 hours a month, roughly 36% of the always-on price. Pausing pays off only for pay-as-you-go. A reservation is paid whether the capacity runs or not.

### Scale

Scale up for a quarter-end close or a migration, then scale down: Azure portal > capacity > **Change size** [8]. Mind three rules [8]:

- You pay the pay-as-you-go rate of the size you scale to. Scaling below a reserved size does not reduce the bill.
- Crossing the boundary between F256 and below and F512 and above, in either direction, can briefly interrupt the capacity and cancel running jobs. Use a maintenance window.
- Scaling up from below F64 happens almost immediately, but license updates can take up to a day, so free users may briefly be asked for Pro.

### Reserve

Reserve the base load you are sure about, and run peaks pay-as-you-go. A common pattern: reserve an F32 for the always-on platform and add a pay-as-you-go F32 or F64 during business hours. Our recommendation, not a Microsoft rule: reserve only after three months of Capacity Metrics data, not on day one.

## Measure before you size

The Capacity Metrics app is your source of truth. Its compute page shows utilization, throttling charts and the system events table, and its item matrix shows CU seconds per item over the past 14 days [9].

The third unit video, "Your Fabric Bill Is Skyrocketing And It's Not The Data", argues from its title that the cause of high bills is the way items are built and used, not data volume. The second video names the usual suspects: duplicated semantic models with their own refresh schedules, workspace sprawl without owners, and uncoordinated license purchases. The fixes it proposes are governance, not compute: domains with clear ownership, a center of excellence with workspace rules, and certified, discoverable semantic models that people extend instead of copy. Unit 15 covers [domains, lineage and governance](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-governance-domains-lineage/).

### The trial

The Fabric trial gives 60 days of free access on an F4 or F64-sized trial capacity, with up to 1 TB of OneLake storage [16]. Newer tenants may only get F4 [16]. If you do not move workspaces to a paid capacity before the trial ends, non-Power BI items are removed under the workspace retention policy [16]. Do not build production on a trial.

## Common mistakes

| Mistake | Effect | Fix |
|---|---|---|
| Budgeting Fabric per user like Microsoft 365 | First capacity bill is a surprise | Budget capacity hours plus creator licenses |
| Buying F64 for 30 report readers | Pays thousands for a license saving of a few hundred | Run the break-even math above |
| Forgetting Pro for creators on F64 | Content cannot be published or shared | License every creator with Pro or PPU [1] |
| Running a dev capacity 24/7 | Pays for nights and weekends | Pause schedule with a runbook [7] |
| Reserving and then pausing | Reservation is paid anyway | Reserve only the base load |
| Panicking at 120% for 5 minutes | Unneeded SKU upgrade | Check throttling charts, not the utilization peak [2][9] |
| Leaving overage on for dev | Runaway jobs billed at 3× | Lower the threshold or switch it off [3] |
| Resizing across F256/F512 at noon | Running jobs cancelled | Use a maintenance window [8] |

## Limits and licensing (as of December 2026)

- F SKUs from F2 to F8192; trial is 64 CUs or 4 CUs [1][16].
- Billing per second with a one-minute minimum [1].
- Throttling thresholds: 10 minutes, 60 minutes, 24 hours of future capacity [2]. Microsoft notes the policy can change [2].
- Overage: three times pay-as-you-go, default threshold 25%, F SKUs only, not F0 [3][4].
- On-demand billing and F0: preview [5]. Surge protection: not on F0 [6].
- P SKUs: only on an active Enterprise Agreement [1].

## FAQ

### How much does Microsoft Fabric cost per month?

It depends on the capacity size and region. In East US, pay-as-you-go runs from about $263 per month for an F2 to about $8,410 for an F64 if the capacity runs all month; a one-year reservation cuts that by about 41% [11][12]. Add Pro licenses for creators [13].

### Do I need a Power BI Pro license with Fabric?

Anyone who creates or shares Power BI content needs Pro or PPU. Viewers need Pro too, unless the content sits on an F64 or larger capacity and they have the Viewer role [1].

### What is a capacity unit in Fabric?

A unit of compute power. The number in the SKU name is the CU count: an F64 has 64 CUs [1]. Billing uses CU hours, CUs multiplied by hours [5].

### What happens when a Fabric capacity is overloaded?

After 10 minutes of future capacity is used up, new interactive requests are delayed, after 60 minutes they are rejected, and after 24 hours all new requests are rejected. Running jobs finish [2].

### Can I pause a Fabric capacity to save money?

Yes, F SKUs can be paused in the Azure portal or with a runbook. Billing stops, but accumulated smoothed usage is billed at pause time and content is offline [7].

### Is capacity overage worth enabling?

For production, often yes, as a safety net. It costs three times pay-as-you-go and its threshold is not a hard cap [3]. If overage runs every day, buy a bigger SKU instead.

### Is there a free version of Microsoft Fabric?

Partly. Every user gets a free Fabric license, but compute always comes from a capacity. The Fabric trial gives 60 days on an F4 or F64-sized trial capacity at no cost; after that you need a paid F SKU [1][16].

## Conclusion and next steps

Microsoft Fabric pricing is simple once you separate the parts. You rent a capacity by size and hours, you license the people who create Power BI content (and the viewers below F64), and you manage how your operations use the pool. Smoothing absorbs peaks, throttling protects the platform, and overage, surge protection and on-demand billing give you newer ways to choose between paying and waiting [2][3][5][6].

Your next steps:

1. Install the Capacity Metrics app and collect two weeks of data before any SKU decision.
2. Count creators and viewers and run the F64 break-even for your own prices.
3. Set a pause schedule for every non-production capacity.
4. Review the overage threshold and surge protection on each production capacity.
5. Reserve only the base load you have measured.

Continue with unit 7, [Power BI Premium or Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-premium-vs-fabric/), for the P SKU transition. If a SQL database shares your capacity, revisit its max vCore cap in [unit 5](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-sql-database/). For cost-heavy items, see [Dataflows Gen2](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-dataflows-gen2/) and [Direct Lake](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/). Background entries: [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/), [Power BI Pro](https://www.m365.fm/entity/power-bi-pro/), [Power BI Premium Per User](https://www.m365.fm/entity/power-bi-premium-per-user/) and [Microsoft Cost Management](https://www.m365.fm/entity/microsoft-cost-management/). All units are on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Fabric, Power BI, Copilot and security.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read from their published source files in the MicrosoftDocs/fabric-docs repository (main branch), because learn.microsoft.com blocks scripted access; "last updated" dates are the ms.date values in those files.

1. Understand Microsoft Fabric licenses and capacity (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/licenses (S)
2. Understand the Fabric capacity throttling policy (last updated August 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/throttling (S)
3. Capacity overage in Microsoft Fabric (last updated August 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/capacity-overage-overview (S)
4. Enable capacity overage in Microsoft Fabric (last updated September 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/enable-capacity-overage (S)
5. On-demand billing in Microsoft Fabric (preview; last updated November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/on-demand-billing (S)
6. Manage surge protection for Fabric capacities (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/surge-protection (S)
7. Pause and resume your Fabric capacity (last updated April 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/pause-resume (S)
8. Scale your Fabric capacity (last updated September 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/scale-capacity (S)
9. What is the Microsoft Fabric Capacity Metrics app? (last updated August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app (S)
10. Understand your Azure bill on a Fabric capacity (last updated October 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/azure-billing (S)
11. Azure Retail Prices API, Microsoft Fabric meters, region eastus (Fabric Capacity CU reservation, SQL database capacity and on-demand meters, Capacity Overage, OneLake storage tiers). Microsoft. https://prices.azure.com/api/retail/prices?$filter=serviceName eq 'Microsoft Fabric' and armRegionName eq 'eastus' (S)
12. Microsoft Fabric pricing (reservation savings, overage, Autoscale Billing for Spark). Microsoft Azure. https://azure.microsoft.com/en-us/pricing/details/microsoft-fabric/ (S)
13. Power BI pricing (Pro and Premium Per User prices, F64 note). Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-bi/pricing (S)
14. What is Mirroring in Fabric? (cost section; last updated November 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/mirroring/overview (S)
15. Fabric operations (interactive and background; last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/fabric-operations (S)
16. Try Microsoft Fabric for free (trial; last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/fabric-trial (S)
17. Buy Fabric capacity Azure SKUs (last updated November 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/buy-capacity (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): localized copies of the azure.microsoft.com Microsoft Fabric pricing page, partner blog price tables.

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 6 "Capacity, pricing and cost control". Videos: qGiw3pk8CgU "Microsoft Fabric Pricing Explained: Capacity Units vs Licenses" (14:39; German transcript read in full), HU8d1kxxuuc "Microsoft Fabric: Stop the 'Hidden' Licensing Costs Now" (19:27; German transcript read in large part), VLVstSn9GbY "Your Fabric Bill Is Skyrocketing And It's Not The Data" (18:14; no transcript and no English summary; referenced by title only, no claims taken from it). No English summaries in `data/video_seo/en.json.gz` for any of the three.
- Video checks (qGiw3pk8CgU): SKU ladder, F64 viewer rule, Pro $14 / PPU $24, 41% reservation, per-second billing, smoothing 5 to 64 minutes and 24 hours, 2,880 timepoints, throttling stages, overage 3× with 25% default, pause bills smoothed usage, F256/F512 boundary, trial 60 days F4 or F64 with 1 TB: confirmed [1][2][3][4][7][8][12][13][16]. Wrong or outdated: F2 "$62" and F4 "$25" (transcript, likely misspoken or misrecognized; correct $262.80 and $525.60 [11]); OneLake "about two cents" per GB (now $0.026 hot in East US [11]); the video's "no credit card" for the trial is not in [16] and was not used.
- Prices: East US list rates from the Azure Retail Prices API [11], compute $0.18 per CU hour (derived from the documented 3× overage meter at $0.54 and the SQL database capacity meter at $0.18, both "Capacity Usage CU" meters), reservation $938 per CU per year. The API lists the three-year reservation at $2,814 per CU for the term, which equals the one-year rate per year; not used in the text. The pricing page [12] showed "$-" without a region; the WebFetch result was a stored copy dated October 27, 2026. The Power BI pricing page [13] also came from a stored copy dated October 27, 2026.
- Boundaries: P SKUs and the Premium transition (unit 7), SQL database billing details (unit 5), governance (unit 15) only linked.
- Our own content, not from a source: break-even example, 12-hour pause math, reserve-base-load pattern, common mistakes table.
- Volatile: all prices, on-demand billing (preview), overage notifications (preview), throttling policy ("might change" [2]), trial sizes. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcripts of qGiw3pk8CgU and HU8d1kxxuuc, the title of VLVstSn9GbY and 17 sources opened today (Microsoft Learn via the fabric-docs source repo, Azure Retail Prices API, azure.microsoft.com and microsoft.com pricing pages). No source article existed for this course.
- Internal links: course page (2x), unit 5 (previous, 2x), unit 7 (next, 2x), units 9, 11, 15 (slugs from `artikel-slugs.txt`; written in parallel); entities fabric-capacity, power-bi-pro, power-bi-premium-per-user, microsoft-cost-management, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4126.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Prices re-checked in the Azure Retail Prices API (East US, WebFetch; curl blocked by proxy): workload "Capacity Usage CU" meters (Data Movement, Data Orchestration, SQL database, Eventhouse and others) list at $0.18 per CU hour directly, so the rate is no longer only derived; Fabric Capacity CU reservation $938 (1 year) and $2,814 (3 years); Capacity Overage $0.54; SQL database on-demand $0.36; OneLake hot/cool/cold $0.026/$0.019/$0.004. Price table, break-even (451 / 268 viewers) and FAQ figures are correct; no text change needed.
- Confirmed: on-demand billing and F0 in preview (ms.date November 6, 2026) [5]; P capacities only on an active Enterprise Agreement [1]; azure.microsoft.com still shows "$-" without a region, ~41% reservation text present [12].
- Consistency: unit 7 now uses the same F16/F64 figures and break-even numbers.
- Word count (`wc -w`, H1 to end of conclusion): 4126.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer (prices, licenses, cost drivers) before the first H2; meta title 55, description 154 characters; 7 FAQ; course page 2x; prev (unit 5) and next (unit 7) links correct.
- Cross-unit consistency: F SKU prices, reservation, break-even (451 / 268 viewers), overage $0.54 and on-demand $0.36 identical in units 5, 6, 7 and 8. This unit stays the home for pause, scale, smoothing and throttling.
- Replaced the FAQ "Does Premium Per User include Fabric?" (duplicated unit 7) with "Is there a free version of Microsoft Fabric?" [1][16].
- Word count (`wc -w`, H1 to end of conclusion): 4143.
