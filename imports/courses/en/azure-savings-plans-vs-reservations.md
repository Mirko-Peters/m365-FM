# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Savings Plans vs Reservations: How to Choose (50 characters) |
| Meta description | Savings plan or reservation? Compare discounts, scope, exchange rules and Hybrid Benefit with December 2026 prices and a break-even calculation. (144 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-savings-plans-vs-reservations/` |
| Main keyword | Azure savings plans vs reservations |
| Search intent | Decision: "Should we buy Azure reservations, a savings plan or both, for how long and at which scope, and how does Hybrid Benefit fit in?" Audience: cloud architects, FinOps practitioners and procurement who own commitment decisions |
| Secondary keywords | Azure savings plan for compute, Azure savings plan for databases, Azure reserved VM instances, reservation exchange policy 2027, reservation trade-in, instance size flexibility, reservation scope shared, Azure Hybrid Benefit, commitment utilization, break-even utilization |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,373 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure savings plans vs reservations" and "Azure savings plan vs reservations which to choose 2026". Page one is dominated by Microsoft Learn ("Decide between a savings plan and a reservation" in many locales), the azure.microsoft.com savings plan offer page and a few blog posts (for example oneuptime.com, February 2026).

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Decide between a savings plan and a reservation" (October 29, 2026) | official rule of thumb and the five-step purchase order | short, no numbers, no scope design, no exchange policy change |
| azure.microsoft.com savings plan offer page | marketing summary, "up to" percentages | no limits, no interaction with reservations |
| Blog comparisons | readable tables | mostly written before the database savings plan and the 2027 exchange policy change, no break-even math |

**Gaps this article fills:** Current facts as of December 2026 in one place: compute and database savings plans, the reservation exchange change that starts February 1, 2027, retired one-year VM reservations, renewal defaults that differ between the two products, and how Azure applies both at once. It adds a break-even calculation with real retail prices, the Hybrid Benefit setting that most teams forget, scope design and a worked portfolio example. Budgets, tags and allocation are in the previous unit and are not repeated.

---

# Azure Savings Plans vs Reservations: Choose the Right Commitment

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Choose a reservation for stable workloads that keep the same resource type, family and region for the whole term. Choose a savings plan when usage moves between VM families, services or regions. Both are one-year or three-year billing commitments, and many estates use both: Azure applies reservations first and the savings plan to what is left [1][2][3]. Before you buy, right-size, turn on Azure Hybrid Benefit where you own licenses, and calculate the utilization you need to break even. The percentage on the pricing page matters less than how much of the commitment you will really use.

> **Key takeaways**
> - Reservations: up to 72% off pay-as-you-go for a specific product, size family and region. Savings plans: up to 65% for compute and up to 35% for databases, on a fixed hourly spend across eligible services and regions (as of December 2026) [4][3].
> - Savings plans can't be canceled, refunded or exchanged. Reservations can be exchanged within rules and refunded up to USD 50,000 in a rolling 12 months [5][6].
> - From February 1, 2027, new reservations for services covered by savings plans (VMs, App Service, SQL Database and similar) can't be exchanged. Existing ones keep one final exchange [6].
> - Reservations and the compute savings plan don't discount Windows or SQL Server licenses, storage or networking. Azure Hybrid Benefit covers the license part if you own eligible licenses [4][3].
> - Reservations renew automatically by default. Savings plans don't [8][19].
> - Break-even, not the discount, decides. With December 2026 retail prices, a one-year reservation for a D4as v7 Linux VM in West Europe pays off only if the VM runs more than about 59% of the hours.

> **About this unit:** This is unit 6 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit set up [FinOps, budgets and cost allocation](https://www.m365.fm/learn/course/azure-architecture-professional/finops-azure-cost-management/). This unit makes the commitment decision. The next unit moves to [hybrid and edge architecture with Azure Arc](https://www.m365.fm/learn/course/azure-architecture-professional/azure-arc-hybrid-architecture/).

## How commitment discounts work

Normally Azure bills after the fact: a VM runs, you pay for the hours. A commitment discount flips this. You promise to spend for one or three years, and Microsoft lowers the rate. The video for this unit puts it simply: the discount is not free money but a bet on your future usage that you can lose.

Three facts apply to both products:

- **They are billing offers.** Microsoft states that reservations "provide a billing discount and don't affect the runtime state of your resources" [4], and savings plans "are billing offers; they don't affect the runtime state of your resources" [3]. You don't deploy anything. Your VMs don't change.
- **They apply hourly.** All reservations except Azure Databricks are applied hourly [4]. Savings plan benefits are "use-it-or-lose-it" per hour and can't roll over [2]. Buy for your steady base load, not your busiest day.
- **Payment doesn't change the price.** You can pay up front or monthly. The total cost is the same, with no extra fee for monthly payment [4][3].

If you came from the Azure Administration course, the [VM sizes and disks unit](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-machines-guide/) mentioned reservations as a billing trap for 24/7 VMs. This unit goes deeper: which product, which term, which scope, and how they interact.

## Azure reservations: deep discount, narrow fit

A reservation commits you to a specific resource for one or three years. The discount "automatically applies to the resource usage that matches the attributes you select", namely SKU, region (where applicable) and scope [4]. Microsoft quotes savings of "up to 72% from pay-as-you-go prices" [4]. That is the best case across all products and terms, as the video rightly points out.

### What a reservation covers

Reservations exist for a long list of services. Each covers only one cost component [4]:

| Reservation | Covers | Does not cover |
|---|---|---|
| Virtual machines | VM compute | Windows and other software, networking, storage |
| SQL Database, SQL Managed Instance | compute (and zone-redundancy add-on where offered) | software license, networking, storage |
| Azure Cosmos DB | provisioned throughput | storage, networking |
| Blob storage, Azure Files | storage capacity | bandwidth, transactions |
| Premium SSD disks | P30 and larger | other disk types, smaller sizes |
| Azure Dedicated Host | compute | other charges |
| Azure Databricks | DBU usage | compute, storage, networking |

For Windows VMs and SQL Database, "the reservation discount doesn't apply to the software costs" [4]. That is why your invoice rarely drops by the headline percentage.

### Instance size flexibility

A VM reservation is less rigid than it sounds. With instance size flexibility, one reservation applies across sizes in the same flexibility group, using a ratio per size [7]. A reservation bought for a size in the DSv2 series can cover DS1_v2 to DS4_v2, but not the memory-optimized DS11_v2 group [7]. You can't move it to a different family or region without an exchange.

### Scope

You choose where the discount may apply [9]:

- **Single resource group**
- **Single subscription**
- **Management group**: all subscriptions that are in both the management group and the billing scope
- **Shared**: all eligible subscriptions in the billing context (EA enrollment or MCA billing profile), which can include multiple Microsoft Entra tenants

Azure processes reservations from the narrowest to the widest scope: resource group, subscription, management group, shared [9]. You can change the scope after purchase.

### Renewal is on by default

Here the video is outdated or at least imprecise. It says a term simply ends and Microsoft doesn't renew unless you turn renewal on. For reservations, Microsoft's current page says: "The renewal setting is turned on by default when you make a purchase" [8]. You can turn it off at purchase or later. Renewal creates a new reservation; it doesn't extend the old one, and the replacement is set to auto-renew off [8]. For savings plans, the video is right: "The renewal setting is turned off by default" [19].

Design consequence: put reservation expiry dates in your review calendar. An automatic renewal of a reservation for a VM series you plan to retire is a silent three-year mistake.

### Retired one-year VM reservations

Since July 1, 2026, purchases and renewals are no longer available for one-year reservations on older VM series (Av2, Amv2, Bv1, D, Ds, Dv2, Dsv2, F, Fs, Fsv2, G, Gs, Ls, Lsv2), and for both one-year and three-year reservations on Dv3, Dsv3, Ev3 and Esv3 [10]. Existing reservations keep their discount to the end of the term. Microsoft's options are to trade in for a compute savings plan or to move workloads to newer VM series [10]. If your estate still runs these series, the decision in this unit is partly made for you.

## Azure savings plans: flexible spend, smaller discount

A savings plan commits you to "a fixed dollar amount per hour" for one or three years [3]. The video's example, USD 5 per hour, comes from Microsoft's own comparison page [1].

### Two plan types

As of December 2026 there are two types, both with one-year or three-year terms [3]:

| | Savings plan for compute | Savings plan for databases |
|---|---|---|
| Maximum saving | up to 65% [2] | up to 35% [2] |
| Applies to | Virtual Machines, App Service, Functions premium plan, Container Instances, Dedicated Host, Container Apps, Spring Apps for Enterprise | SQL Database (including Hyperscale and serverless), SQL Managed Instance, PostgreSQL, MySQL, Cosmos DB, DocumentDB, Database Migration Service, hourly SQL Server licenses on VMs and Arc |
| Covers | infrastructure only, not software, networking or storage | infrastructure and software IP costs for the listed services |

The database plan is the notable change compared with older comparisons. Also note that hourly SQL Server licenses on VMs and Arc consume database plan commitment at the normal pay-as-you-go price [3].

### How Azure applies a savings plan each hour

Each hour, Azure looks at eligible usage in the plan's scope and applies the benefit to the product with the greatest savings plan discount first. It multiplies the savings plan rate by that usage, deducts it from the hourly commitment and repeats until the commitment is used up. Usage beyond the commitment is billed at pay-as-you-go rates [2]. Unused commitment in an hour expires [2].

Details that matter for monitoring [2]:

- Discount rates vary by term, not by commitment size. USD 100 per hour gets no better percentage than USD 5.
- Billing uses a sliding 48-hour window to place late usage, so you can see utilization above 100% for a while.
- With multiple plans, three-year plans apply first, and narrower scopes apply before wider ones.
- If you have an Azure consumption discount that is lower than the savings plan rate, Azure uses the lower rate.

### Who can buy

Savings plans are available to organizations with an Enterprise Agreement, Microsoft Customer Agreement or Microsoft Partner Agreement [3]. EA customers need the standard EA or EA Dev/Test offer type [3]. Savings plan scopes are the same four as for reservations, processed in the same narrow-to-wide order, and rescoping doesn't change the term [11].

### No way back

"Savings plan purchases can't be canceled or refunded" [3], and you "can't cancel it or exchange it for a reservation" [5]. The product with the fewest exit options needs the most care before you buy, as the video says.

## Savings plans vs reservations side by side

| Question | Reservation | Savings plan |
|---|---|---|
| What you commit to | a product, size family and region | a fixed hourly spend |
| Maximum discount | up to 72% [4] | up to 65% compute, 35% databases [2] |
| Terms | 1 or 3 years | 1 or 3 years |
| Flexibility | sizes within a flexibility group [7] | any eligible service, family and region in scope [3] |
| Applied first when both exist | yes [2] | after reservations |
| Exchange | within product family; restricted for new purchases from February 1, 2027 [6] | not possible [5] |
| Refund | up to USD 50,000 per rolling 12 months [6] | not possible [3] |
| Trade-in | reservation to savings plan possible [12] | savings plan to reservation not possible [12] |
| Auto-renew default | on [8] | off [19] |
| Who can buy | EA, MCA, MPA, pay-as-you-go | EA, MCA, MPA [3] |

Microsoft's rule: choose reservations for workloads "that run continuously and are highly stable, with no anticipated changes" to instance type, family or region. Choose savings plans when workloads "are dynamic or evolving, particularly if they use multiple eligible services or run in different Azure regions" [1].

## Using both: the order Azure applies them

Microsoft expects many customers to hold both. "Because reservation benefits are more restrictive than savings plan benefits and usually offer greater discounts, Azure applies reservation benefits first" [2]. If a VM that would get the highest savings plan discount is also covered by a compatible reservation, the reservation is consumed instead [2].

This gives you a layered design:

1. **Bottom layer: reservations** for the stable core you would bet on for the full term.
2. **Middle layer: savings plan** sized to the remaining baseline that moves between families, services or regions.
3. **Top layer: pay-as-you-go** for peaks, tests and anything temporary.

One practical rule from Microsoft's recommendation pages: don't buy both at the same time. Wait for the recommendation engine to see the first purchase. The savings plan page says at least seven days, the reservation page says at least three days [13][14]. Use seven to be safe.

## Exchanges, refunds and trade-ins in 2026 and 2027

This is the part that changed most, and it affects when you should buy.

**Exchanges today.** You can exchange a reservation for another reservation in the same product family. For example, between VMs, Dedicated Host, Azure VMware Solution and Nutanix on Azure BareMetal, or between SQL Managed Instance, SQL Database and Elastic Pool [6]. An exchange is a refund plus a new purchase with a new term, and the new commitment must be at least as large as the remaining one [6]. Exchanges don't count against the refund limit [6].

**The change on February 1, 2027.** Reservations purchased after that date are no longer eligible for exchange if the service is supported by savings plans, which includes Azure Virtual Machines, Azure App Service, Azure SQL Database and similar services. Reservations purchased before that date keep "the right to one final exchange" [6]. Instance size flexibility is not affected, and reservations for services without savings plan coverage, such as Azure VMware Solution, keep their exchange rights [6].

**Refunds.** The sum of canceled commitments can't exceed USD 50,000 in a rolling 12-month window per billing profile or enrollment. Microsoft currently charges no early termination fee but says a 12% fee might apply in the future [6].

**Trade-ins.** You can trade VM, Dedicated Host and App Service reservations for a compute savings plan, and database reservations for a database savings plan. The new plan's total commitment must be at least the remaining reservation commitment, and you can trade in up to 100 reservations per purchase [12]. You can't go the other way [12].

What this means for an architect in December 2026:

- A new VM reservation bought in December 2026 still has one final exchange. One bought in March 2027 has none, only refund (capped) or trade-in.
- For VM workloads where you are unsure about family or region, the savings plan is now the safer default.
- Reservations remain the best tool where the workload is truly fixed, and the only commitment for services without savings plan coverage.

## Azure Hybrid Benefit: the license cost commitments don't touch

Reservations and the compute savings plan discount compute only. On a Windows VM, the Windows Server license is a separate part of the hourly price, and on SQL workloads the SQL license is separate too. Microsoft points to Azure Hybrid Benefit to cover those license costs [4][3].

**What it is.** Azure Hybrid Benefit lets you use on-premises Windows Server and SQL Server licenses with active Software Assurance or qualifying subscription licenses in Azure [15][16].

**How to switch it on for an existing Windows VM.** In the Azure portal, open the VM, select **Operating system** and set **Azure Hybrid Benefit** to **Enable** [15]. It's a setting, not a purchase, and it's easy to miss when VMs are created from templates.

**Rules to check** [15]:

- At least 8 core licenses per VM, even for a 4-core VM. Larger VMs need core licenses equal to their cores.
- Workloads can use the benefit "only during the Software Assurance or subscription license term".

**For SQL Server**, you can manage Hybrid Benefit centrally across a subscription or billing account instead of per VM or database. That needs EA Enterprise Administrator or MCA billing account or billing profile owner or contributor roles, and SQL VMs should be registered with the SQL IaaS Agent extension [16].

**What it's worth.** Retail prices for a D4as v7 VM in West Europe (Azure Retail Prices API, as of December 2026) [18]: Linux pay-as-you-go USD 0.22 per hour, Windows USD 0.404 per hour. The difference, USD 0.184 per hour or about USD 1,612 per year, is the Windows license share that a reservation never touches. On a Windows VM without Hybrid Benefit, a one-year reservation saves about 22% of the total pay-as-you-go cost, not 41%. With Hybrid Benefit and the same reservation, the saving is about 68%. Our calculation, based on the API prices.

## Do the math: break-even utilization

The video promises one number that decides everything, and it isn't the discount percentage. It's utilization: how much of the commitment you will actually use.

Retail prices from the Azure Retail Prices API for D4as v7, Linux, West Europe, in USD, as of December 2026 [18]:

| Option | Price | Cost per year | Saving vs pay-as-you-go |
|---|---|---|---|
| Pay-as-you-go | 0.22 per hour | 1,927.20 (8,760 hours) | 0% |
| Savings plan, 1 year | 0.1562 per hour | 1,368.31 | 29.0% |
| Savings plan, 3 years | 0.1034 per hour | 905.78 | 53.0% |
| Reservation, 1 year | 1,135 per term | 1,135.00 | 41.1% |
| Reservation, 3 years | 2,193 per term | 731.00 | 62.1% |

Break-even utilization is the commitment cost divided by the full-year pay-as-you-go cost:

- One-year reservation: 1,135 / 1,927.20 = **58.9%**. The VM must run more than about 5,160 hours a year.
- Three-year reservation: 731 / 1,927.20 = **37.9%** per year, but only if the workload lives for all three years.

A VM that runs only during office hours (10 hours, 5 days, 52 weeks = 2,600 hours, 29.7%) loses money with any reservation. For that VM, an auto-shutdown schedule is the right saving.

Savings plans follow the same logic. A USD 2.00 commitment that is only 75% used each hour pays the full USD 2.00 and gets discounted usage worth USD 1.50. Microsoft also reminds you that prices change: savings plan benefits always use current savings plan pricing, regardless of when you bought [3].

Recommendations help you size the bet [13][14]:

- Azure Advisor: savings plan recommendations for subscription scope with a 30-day lookback; reservation recommendations for single subscriptions only.
- The purchase experience in the portal: shared, management group, subscription and resource group scopes, 30-day lookback for savings plans.
- APIs: 7, 30 or 60-day lookback.
- A 7-day lookback can miss VMs that were shut down for more than a day.

Treat recommendations as a starting point, not an order. They look backward.

## Scope design for commitments

Scope decides where a discount may land. It is the cheapest lever to protect utilization.

| Scope | Use when | Risk |
|---|---|---|
| Shared | central purchasing, many subscriptions, one billing profile | harder chargeback; discount can land in any team's subscription |
| Management group | one business unit should benefit | subscriptions moved out lose the benefit |
| Subscription | a workload owner pays for its own commitment | unused if the workload moves |
| Resource group | rarely; strict chargeback for one app | highest risk of waste |

The video recommends shared scope for beginners, and that matches the utilization logic: the wider the scope, the more usage the discount can find. You can rescope at any time without resetting the term [9][11]. A common pattern is to buy at shared scope, watch utilization for a month, and narrow the scope only where chargeback demands it.

For chargeback, remember from [unit 5](https://www.m365.fm/learn/course/azure-architecture-professional/finops-azure-cost-management/) that cost allocation rules don't support purchases. Use amortized cost instead: in Cost Analysis, switch to **Amortized cost**, filter **Pricing model** to SavingsPlan (or Reservation) and group by resource or tag. Amortized data shows the prorated hourly commitment cost per resource [17].

## Microsoft's purchase order

Microsoft gives a clear sequence [1]:

1. **Right-size first.** "Discounts reduce rates, not waste."
2. **Exchange underutilized reservations** to better-fitting configurations.
3. **Trade in underutilized reservations** for savings plans when usage is variable.
4. **Buy new reservations** only for stable, well-understood workloads.
5. **Buy new savings plans** last, sized to the clean baseline.

Add two steps of our own before step 1: enable Azure Hybrid Benefit wherever you own licenses, and check the retired VM series list [10].

## Worked example: a commitment portfolio

A retailer runs its main workloads in West Europe. Over the last 60 days, after the cleanup from unit 5, Cost Analysis shows this compute baseline (illustrative usage, retail prices from the API):

- **ERP application tier:** 20 D4as v7 Linux VMs, 24/7, no change planned for three years.
- **Web and API tier:** App Service plans and VMs. The team is moving from D-series to newer families during 2027 and plans a second region. Eligible pay-as-you-go spend never drops below about USD 2.00 per hour.
- **Batch and test:** 10 VMs that run office hours only.
- **Windows servers:** 6 D4as v7 Windows VMs, covered by Windows Server licenses with Software Assurance.

**Decisions:**

1. **Hybrid Benefit** on the 6 Windows VMs: about 6 x 1,612 = USD 9,672 per year, with no commitment at all. Because of the 8-core minimum, the six 4-core VMs need 48 core licenses, not 24 [15].
2. **Three-year reservations** for the 20 ERP VMs, bought before February 1, 2027 so they keep one final exchange: 20 x (1,927.20 - 731) = about USD 23,924 per year saved.
3. **One-year compute savings plan** for the web tier. At the 1-year rate ratio for this size (0.1562 / 0.22 = 0.71), USD 2.00 of pay-as-you-go baseline needs a commitment of about USD 1.42 per hour: USD 12,439 per year instead of USD 17,520, saving about USD 5,081. The plan follows the move to new families and the second region.
4. **No commitment** for batch and test. Auto-shutdown instead.
5. **Reservations for the 6 Windows VMs** too, now that only compute is left to discount: decided in a second round after seven days, so recommendations reflect the first purchases.
6. **Scope:** shared for all. Utilization alerts at the billing profile scope (unit 5). Reservation renewal turned off and replaced by a calendar review 60 days before expiry.

Total before step 5: about USD 38,700 per year saved, with only the ERP commitment locked in for three years.

## Common mistakes

1. **Committing to something that isn't stable.** The most common error, as the video says. A resource that looks permanent in the week of purchase turns out to be temporary.
2. **Reading the headline percentage as the bill saving.** Licenses, storage and networking stay at full price [4].
3. **Forgetting Hybrid Benefit.** The license share of a Windows VM can be larger than the reservation saving.
4. **Narrow scope by default.** A resource group scope can't follow a workload that moves.
5. **Letting reservations renew automatically.** On by default [8].
6. **Buying VM reservations after February 1, 2027 for uncertain workloads.** No exchange right [6].
7. **Buying both products on the same day.** Recommendations are then based on stale data [13].
8. **Charging back commitments with allocation rules.** They don't support purchases; use amortized cost [17].

## Limits and licensing to know (as of December 2026)

- Reservations: up to 72%; savings plans: up to 65% (compute) and 35% (databases) [4][2].
- Savings plans: EA, MCA and MPA only; no cancel, refund or exchange [3][5].
- Reservation refunds: USD 50,000 per rolling 12 months per billing profile or enrollment; no early termination fee today [6].
- Reservation exchanges: restricted for purchases from February 1, 2027 for services covered by savings plans [6].
- Retired reservations: one-year RIs for older VM series and all RIs for Dv3, Dsv3, Ev3, Esv3 since July 1, 2026 [10].
- Trade-in: up to 100 reservations per savings plan purchase [12].
- Hybrid Benefit for Windows Server: minimum 8 core licenses per VM, valid only during the Software Assurance or subscription term [15]. The Learn page we used was last updated in December 2024.
- Prices change monthly; all prices in this article are retail prices in USD for West Europe from the Azure Retail Prices API, as of December 2026. Your agreement prices can differ.

## FAQ

### Should I buy an Azure savings plan or a reservation?

Reservations fit workloads that run continuously with fixed type, family and region. Savings plans fit workloads that change family, service or region [1]. Many estates use both, with reservations for the stable core.

### Can I use reservations and savings plans together?

Yes. Azure applies reservation benefits first and the savings plan to the remaining eligible usage [2].

### Can I cancel an Azure savings plan?

No. Savings plan purchases can't be canceled, refunded or exchanged [3][5]. You can only trade reservations into a savings plan, not the other way.

### What changes for Azure reservation exchanges in 2027?

From February 1, 2027, new reservations for services that savings plans cover, such as VMs, App Service and SQL Database, can't be exchanged. Reservations bought earlier keep one final exchange [6].

### Does a reservation cover the Windows license?

No. A VM reservation covers compute only. Use Azure Hybrid Benefit for Windows Server and SQL Server licenses you own with Software Assurance [4][15].

### Do Azure reservations renew automatically?

Yes, by default since the renewal setting is on at purchase; you can turn it off [8]. Savings plans have renewal turned off by default [19].

### What utilization do I need for a reservation to pay off?

Divide the commitment cost by the full pay-as-you-go cost. For a D4as v7 Linux VM in West Europe, that is about 59% of hours for one year and 38% per year for three years (retail prices, December 2026).

## Conclusion and next steps

Savings plans vs reservations is not a contest. Reservations give the deepest rate for what you are sure about. Savings plans give a smaller discount that follows your usage. Hybrid Benefit removes the license cost that reservations and the compute plan don't touch. The order matters: clean up, switch on Hybrid Benefit, cover the stable core with reservations, size a savings plan to the remaining baseline, and leave peaks on pay-as-you-go. With the exchange change on February 1, 2027, the safe default for uncertain VM workloads shifts toward savings plans.

Next steps:

- Run the break-even calculation for your top 20 VM sizes with your own prices.
- Check Hybrid Benefit on every Windows and SQL workload.
- Continue with [unit 7 on hybrid and edge architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-arc-hybrid-architecture/). Isolation and Dedicated Host reservations come in [unit 8](https://www.m365.fm/learn/course/azure-architecture-professional/azure-dedicated-host/).
- Related m365.fm pages: the episode [Azure Reservations and Savings Plans](https://www.m365.fm/azure-reservations-and-savings-plans/), and glossary entries for [Azure Reservations](https://www.m365.fm/entity/azure-reservations/), [Azure savings plans](https://www.m365.fm/entity/azure-savings-plans/), [Azure Hybrid Benefit](https://www.m365.fm/entity/azure-hybrid-benefit/) and [Azure Advisor](https://www.m365.fm/entity/azure-advisor/).
- The full course is on the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown in the page metadata. Pages marked "repository" were read from the MicrosoftDocs/azure-docs source files that build the Learn page.

1. Decide between a savings plan and a reservation (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/decide-between-savings-plan-reservation (S; repository)
2. How a savings plan discount is applied (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/discount-application (S; repository)
3. What are savings plans? (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/savings-plan-overview (S; repository)
4. What are Azure Reservations? (last updated December 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/save-compute-costs-reservations (S; repository)
5. Savings plan cancellation policies (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/cancel-savings-plan (S; repository)
6. Self-service exchanges and refunds for Azure Reservations (last updated December 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/exchange-and-refund-azure-reservations (S; repository)
7. Instance size flexibility for Azure Reservations (last updated December 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/instance-size-flexibility (S; repository)
8. Automatically renew reservations (last updated December 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/reservation-renew (S; repository)
9. Buy a reservation, section "Scope reservations" (last updated December 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/prepare-buy-reservation (S; repository)
10. Transition guide for retired Azure Reserved VM Instances (last updated December 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/manage-legacy-vm-reservations-after-july-1-2026 (S; repository)
11. Savings plan scopes (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/scope-savings-plan (S; repository)
12. Self-service trade-in for savings plans (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/reservation-trade-in (S; repository)
13. Choose a savings plan commitment amount (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/choose-commitment-amount (S; repository)
14. Reservation recommendations (last updated December 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/reserved-instance-purchase-recommendations (S; repository)
15. Explore Azure Hybrid Benefit for Windows VMs (last updated December 2, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/windows/hybrid-use-benefit-licensing (S)
16. What is centrally managed Azure Hybrid Benefit for SQL Server? (last updated December 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/scope-level/overview-azure-hybrid-benefit-scope (S; repository)
17. Charge back savings plan costs. Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/charge-back-costs (S; repository)
18. Azure Retail Prices API, query `skuName eq 'D4as v7' and armRegionName eq 'westeurope'` (effective start date November 1, 2025; retrieved December 2026). Microsoft. https://prices.azure.com/api/retail/prices?api-version=2023-01-01-preview&$filter=skuName eq 'D4as v7' and armRegionName eq 'westeurope' (S)
19. Renew a savings plan (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/renew-savings-plan (S; repository)

Competitor pages seen in search results for the competitive analysis (not cited in the article): azure.microsoft.com savings plan offer page, oneuptime.com "How to compare Azure reservations vs savings plans" (February 2026).

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 6 "Savings plans or reservations?" ("Commitment discounts, Hybrid Benefit, renewals and exchanges."). Video: 3daSbq9-Aa4 (no title or English summary in repo data; German transcript read in full).
- Video corrections: 3daSbq9-Aa4 says terms are not renewed unless you enable renewal; true for savings plans, but reservations renew by default [8] (flagged in text). Its exchange description predates the February 1, 2027 change [6] (added).
- Prices: from the Retail Prices API [18], cited in the Hybrid Benefit and break-even sections. D4s v5 queries returned no items; D4as v7 used instead. All savings and break-even numbers are our calculations; worked example usage is illustrative.
- Boundaries: budgets, tags, allocation and alerts are unit 5; Dedicated Host is unit 8; the Azure Administration VM guide's reservation note is linked, not repeated.
- Volatile: exchange policy, retired RI list, savings plan product list, prices. Recheck before February 1, 2027.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of 3daSbq9-Aa4 and 18 sources opened today (16 Microsoft Learn pages read via WebFetch or from the MicrosoftDocs/azure-docs repository, the Retail Prices API). No pre-written source article existed.
- Internal links: course page (3x), units 5 (previous), 7 (next), 8 (slugs from `artikel-slugs.txt`, written in parallel); Azure Administration Professional unit 7 VM guide (exists in repo); episode azure-reservations-and-savings-plans (`data/sidebar_related.json`); entities azure-reservations, azure-savings-plans, azure-hybrid-benefit, azure-advisor, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,346.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked [1] to [12] in the MicrosoftDocs/azure-docs source files and the D4as v7 West Europe prices via the Retail Prices API (all prices match; calculations rechecked).
- Confirmed: reservation renewal on by default (ms.date December 7, 2026) [8]; February 1, 2027 exchange change and one final exchange [6]; retired RI list [10]; savings plan 65%/35% and two plan types [2][3]; trade-in up to 100 reservations [12].
- Savings plan "renewal off by default" was cited to [2]/[3], which don't say it; now cited to the savings plan renewal page [19] (added).
- Removed the unsourced claim that individual pay-as-you-go subscriptions can't buy savings plans; replaced with the EA offer-type requirement from [3].
- Word count (`wc -w`, H1 to end of conclusion): 4,353.

### Round B: critic/SEO/expert 2026-12-08

- Removed all notes on a video that is no longer assigned to this unit; editorial notes now list only 3daSbq9-Aa4 and the current unit text ("Commitment discounts, Hybrid Benefit, renewals and exchanges.").
- H2 "The setting that saves compute cost: Azure Hybrid Benefit" (wording from the old unit text) renamed to "Azure Hybrid Benefit: the license cost commitments don't touch"; "Side-by-side comparison" renamed to "Savings plans vs reservations side by side" for the keyword.
- Expert: the takeaway "Neither discount covers Windows or SQL Server licenses" contradicted the database savings plan, which covers software IP costs and hourly SQL Server licenses [3]. Now limited to reservations and the compute savings plan; same fix in the Hybrid Benefit section and the conclusion.
- Checked: short answer answers the decision before the first H2; meta title 50, description 144 characters; prev (unit 5) and next (unit 7) links correct; course page twice; FAQ 7; break-even and worked-example math rechecked.
- Word count (`wc -w`, H1 to end of conclusion): 4,373.
- No exam codes, no certification names, no em dashes, no YouTube links.
