---
title: "Dynamics 365 Master Planning: How It Works Today"
summary: "Dynamics 365 master planning nets demand against supply and suggests planned orders. Since the old engine is deprecated, Planning Optimization runs it."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [master-planning, planning-optimization, dynamics-365-supply-chain-management, material-requirements-planning, infinite-capacity-planning]
video: ZPjhQuq0wA0
video_title: "Dynamics 365 Master Planning: The Ultimate Supply Chain Guide"
video_date: 2026-10-16
keypoints:
  - "Dynamics 365 master planning calculates net requirements from current orders, on-hand stock and open supply, then generates planned orders for the remaining gap."
  - "The built-in master planning engine is deprecated. Planning Optimization, an add-in that calculates outside the Supply Chain Management SQL database, replaces it."
  - "Since version 10.0.41 the deprecated engine is blocked for all new deployments; Planning Optimization does not support on-premises deployments."
  - "Planning Optimization regenerates the complete plan on each run. Microsoft Learn describes no net change mode for it."
  - "Planning Optimization does not support separate forecast planning. You include demand forecasts by assigning a forecast model to the master plan."
  - "Changes to orders don't appear on the Net requirements page until master planning runs for the item or you select Update > Master planning."
faq:
  - q: "Does Planning Optimization cost extra in Dynamics 365 Supply Chain Management?"
    a: "No. Microsoft Learn states that Planning Optimization is licensed as part of the standard Supply Chain Management licenses and has no extra costs. The account that installs the add-in needs a Supply Chain Management license assigned in Microsoft Entra."
  - q: "Can I still use the old master planning engine?"
    a: "Only in limited cases. Existing deployments can keep it per company until they migrate, but since version 10.0.41 it is blocked for new cloud deployments. Microsoft adds no new features, and its deprecation overview says the engine receives no support or bug fixes. Microsoft says it will announce any removal at least 12 months in advance."
  - q: "Does Dynamics 365 master planning consider finite capacity?"
    a: "Only to a limited degree. Microsoft Learn says planned production orders use the static lead time from the released product, and route-based scheduling with resource constraints happens when you firm. The Infinite capacity scheduling feature for Planning Optimization supports only infinite capacity and no resource load. Check the fit analysis for your version before you rely on capacity in the plan."
  - q: "Why does my new sales order not show on the Net requirements page?"
    a: "With Planning Optimization, new or changed orders only appear after master planning runs for that item. Open the Net requirements page and select Update > Master planning to run planning for that one item, or wait for the next scheduled plan run."
  - q: "Does master planning plan orders in the past?"
    a: "No. Planning Optimization never plans orders in the past. If a requested date is in the past, the system keeps it but sets the required date to today, and a material shortage shows up as a delay instead."
---

Dynamics 365 master planning is the part of Supply Chain Management that compares demand with available and incoming supply and suggests what to buy, build or move, with quantities and dates. Today it runs on Planning Optimization, an add-in service that replaces the deprecated built-in engine and regenerates the complete plan on each run.

Most explanations of master planning still describe the old engine, with net change runs, a separate forecast plan and a dynamic plan that updates itself. This guide covers how planning works now and where the setup decides whether you can trust the result.

## What does Dynamics 365 master planning do?

Master planning determines and balances the future need for materials and capacity, calculates requirements and generates planned orders. In simplified form, a planning run works in four steps:

1. **Collect demand and supply.** Sales orders, forecasts, open purchase and production orders, and on-hand inventory.
2. **Net them by date.** The remaining gap at each requirement date is the net requirement.
3. **Explode the BOM.** For produced items, the gap is passed down to the components.
4. **Suggest planned orders.** Each remaining gap gets a planned order. Planners review it and firm it into a real purchase or production order.

The core idea is net requirements. If a customer orders 100 units and 30 are on hand, the net requirement is 70. If an open purchase order delivers 20 more before the requirement date, the gap shrinks to 50. If that purchase order arrives after the requirement date, it doesn't help, which is why planning always looks at quantity and date together.

For produced items, planning expands the demand through the active bill of materials. Microsoft describes it this way: the system checks all levels of the BOM structure, covers material requirements with on-hand inventory, existing supply and approved planned orders, and creates a planned order when more material is needed. If a component's lead time is longer than the time left before its requirement date, both the component order and the parent production order are delayed.

Planned orders stay suggestions until someone firms them. Planning Optimization supports firming as a separate batch job, and auto-firming is based on the order (start) date, not the requirement date.

## Which planning types exist in Dynamics 365 master planning?

Microsoft Learn names three, but one of them works differently with Planning Optimization.

| Planning type | What it calculates | Status with Planning Optimization |
|---|---|---|
| Master planning (net requirements plan) | Net requirements from actual current orders, short term, often one week to six months | Supported, the standard case |
| Forecast planning | Gross requirements from forecasts for long-term material and capacity planning | Separate forecast planning not supported. Assign a forecast model to the master plan instead |
| Intercompany master planning | Net requirements across legal entities, including planned, not yet firmed demand | Supported by running plans in sequence. Automatic execution across entities is not yet supported |

For forecasts, open the master plan, select a **Forecast model**, set **Include demand forecast** to *Yes* and choose a reduction method, for example *Transactions – dynamic period*. When it decides which forecast entries to consider, Planning Optimization always uses the lower of the coverage time fence and the forecast plan time fence.

For intercompany planning, set **Include planned downstream demand** on the master plan of the supplying company and add the downstream plans. Then run the selling company first and the producing company second, manually or as sequential batch jobs.

## What changed with Planning Optimization?

Planning Optimization moves the calculation out of Supply Chain Management and its Azure SQL database into a multitenant service that holds planning data in memory. The goal is short runs that can happen during office hours, without slowing down daily work.

The facts to know as of December 2026:

- The built-in engine is deprecated. Microsoft adds no new features, and the deprecation overview says it receives no support or bug fixes.
- Starting with version 10.0.41, the deprecated engine is blocked for all new deployments. Existing deployments can keep it per company.
- There is no removal date. Microsoft says it will announce one at least 12 months ahead.
- Planning Optimization is included in the standard licenses at no extra cost, needs a tier 2 or higher environment and doesn't support on-premises deployments.
- Each run regenerates the complete plan. Learn describes no net change mode for Planning Optimization.

Microsoft gives no fixed speed-up figure. Learn says companies with large datasets and existing performance problems see the biggest improvement, and the best way to find out is to test it. My recommendation: run the **Planning Optimization fit analysis** before you switch, because it lists setups the service ignores, such as step consumption on BOM lines or a freeze time fence set on item coverage records. If you're still at the setup stage, follow the [Planning Optimization](https://www.m365.fm/entity/planning-optimization/) prerequisites first.

## How do static and dynamic plans behave now?

Static and dynamic plans still exist, but the dynamic plan no longer updates live. With the old engine, the Net requirements page of a dynamic plan picked up new orders through transaction logging. With Planning Optimization, a new sales order or a changed planned order only appears after planning runs for that item, or after you select **Update > Master planning** on the Net requirements page.

Planning Optimization also doesn't copy static plans to dynamic plans, whatever the parameter says. If you use two plans, schedule a run for each. The plan in **Current dynamic master plan** on the Master planning parameters page matters for capable-to-promise (CTP): in version 10.0.28 and later, CTP for Planning Optimization provides confirmed ship and receipt dates after the dynamic plan runs.

My rule of thumb: use the static plan for the agreed daily plan that drives firming, and the dynamic plan for order promising.

## How do you read net requirements and pegging?

Open **Net requirements** from a released product (**Plan** tab > **Net requirements**) and select the master plan in the **Plan** field. The grid lists issues and receipts by requirement date. A negative requirement quantity is demand, a positive one is supply, and the **Accumulated** column shows what is left at each date.

Select a line and the **Pegging** FastTab shows its source or the transactions that cover it. Microsoft's example: a sales order for 25 units is covered by 10 on hand and 15 from planned purchase orders. For a production order or planned production order, the **Explosion** page shows the required demand, its coverage and pegging. Master planning updates it.

Two quirks catch planners out. First, safety stock no longer appears as a requirement line; it acts as a constraint that you see in the accumulated quantity. Second, a negative on-hand quantity is treated as zero.

## Where does Dynamics 365 master planning stop?

During the planning run, planned production orders use the static lead time from the released product. Route-based scheduling with resource constraints happens when you firm, so the lead time of a firmed order can differ from the planned one. The Infinite capacity scheduling feature for Planning Optimization supports only infinite capacity and no resource load. So treat master planning as the answer to "what and when", not as a finite capacity schedule. For the difference between material planning and finite scheduling, see [MRP vs APS](https://www.m365.fm/community/u/mirko-p/blog/mrp-vs-aps-which-do-you-need/) and [what to look for in production planning and control software](https://www.m365.fm/community/u/mirko-p/blog/production-planning-and-control-software/).

The second limit is data. A fast engine still produces wrong planned orders from wrong lead times, an incomplete BOM or inaccurate stock. My recommendation: before you tune any planning parameter, check item coverage, lead times and BOM versions for your top 20 items, then compare one week of planned orders with what your planners would have ordered.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/master-planning-home-page
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/new-master-planning-engine
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/deprecated-master-planning-overview
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/master-planning-architecture
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/planning-optimization/get-started
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/planning-optimization/planning-optimization-differences-with-built-in
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/planning-optimization/planning-optimization-fit-analysis
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/planning-optimization/net-requirements
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/planning-optimization/demand-forecast
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/planning-optimization/intercompany-planning
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/planning-optimization/production-planning
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/planning-optimization/infinite-capacity-planning
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/master-plans
