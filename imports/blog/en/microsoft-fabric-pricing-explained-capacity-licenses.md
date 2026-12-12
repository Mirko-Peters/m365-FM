---
title: "Microsoft Fabric Pricing Explained: Capacity, Storage, Licenses"
summary: "Microsoft Fabric pricing combines a capacity billed per second in Azure, OneLake storage per GB and Power BI licenses per user. How each part works."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [fabric, fabric-capacity, onelake, power-bi-pro, azure-reservations]
video: qGiw3pk8CgU
video_title: "Microsoft Fabric Pricing Explained: Capacity Units vs Licenses"
video_date: 2026-12-03
keypoints:
  - "Microsoft Fabric is priced mainly by capacity: an F SKU is a pool of compute measured in capacity units (CUs), from F2 with 2 CUs up to F8192."
  - "Azure bills F capacities per second with a one-minute minimum and no commitment; the price per CU hour depends on the region."
  - "OneLake storage is billed separately per GB per month, does not consume CUs and keeps billing while the capacity is paused."
  - "Below F64, every user who views Power BI content needs Pro, PPU or an individual trial; on F64 or larger, Free users with a viewer role can view."
  - "A one- or three-year Fabric capacity reservation lowers the CU rate, but unused reserved hours are lost and do not carry forward."
  - "Capacity overage stops throttling by billing excess CU hours at three times the pay-as-you-go rate, without reservation discounts."
faq:
  - q: "Can I pay for Microsoft Fabric per user instead of per capacity?"
    a: "Not for Fabric as a whole. Non-Power BI items such as lakehouses, warehouses and notebooks need an F or Trial capacity, or a Power BI Premium P capacity with Fabric enabled. Premium Per User (PPU) gives most Power BI Premium features per user, but it does not provision a Fabric capacity."
  - q: "Does pausing a Fabric capacity stop all charges?"
    a: "No. Pausing stops the compute meter, but the remaining smoothed usage and overages are summed and added to your Azure bill at the moment you pause. OneLake storage also continues to be billed per GB while the capacity is paused."
  - q: "Does a reservation still save money if I pause or scale down?"
    a: "Usually not. The reservation discount applies per hour and unused reserved CUs don't carry forward. Microsoft also states that scaling below your reserved capacity doesn't affect your bill, so a reservation only pays off for capacity that runs most of the time."
  - q: "Can Fabric spending count toward our Azure commitment?"
    a: "Yes. Microsoft states on the Fabric pricing page that Fabric capacity is an Azure SKU, so customers with a Microsoft Azure Consumption Commitment (MACC) can draw it down with Fabric spending."
  - q: "How do I estimate which F SKU I need?"
    a: "Start with the Fabric SKU Estimator, a web-based calculator in preview that recommends a SKU from data size, batch cycles, table count and planned workloads. Then run a trial or a small pay-as-you-go capacity and check real usage in the Capacity Metrics app before you reserve anything."
---

Microsoft Fabric pricing is based on capacity, not on users: you rent a pool of compute (an F SKU) in Azure, billed per second while it runs, and pay for OneLake storage per GB on a separate meter. Power BI licenses per user sit on top, and whether your report viewers need one depends on the capacity size.

Compute shows up on the Azure bill, Power BI licenses in Microsoft 365, which is why one platform looks like two products. New to the platform? Read [what Microsoft Fabric is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/) first. I don't quote prices here: they differ by region, and the official [Microsoft Fabric pricing page](https://azure.microsoft.com/pricing/details/microsoft-fabric/) lists the pay-as-you-go and reservation rates per CU hour for each region.

## How does Microsoft Fabric pricing work?

Microsoft Fabric pricing has three parts: capacity compute, OneLake storage and per-user Power BI licenses. In my projects, compute is usually the largest part.

| Cost part | Unit | Where it is billed | Keeps running when paused? |
|---|---|---|---|
| Fabric capacity (F SKU) | CU hours, billed per second | Azure | No |
| OneLake storage | GB per month (hot, cool, cold, cache, BCDR) | Azure | Yes |
| Capacity overage (optional) | Excess CU hours at 3x pay-as-you-go | Azure, separate meter | No |
| Power BI Pro or PPU | Per user per month | Microsoft 365 | Not related to capacity |

A **capacity** is a distinct resource pool for Fabric inside your tenant. Every workload in a workspace assigned to it, from a Power BI refresh to a Spark notebook, consumes from that pool. Each workload has its own consumption meter on the Azure bill, and together they add up to the cost of the provisioned capacity.

## What are capacity units in Fabric?

A capacity unit (CU) is Microsoft's measure of compute power for a Fabric SKU. The number in the SKU name is the CU count: F2 has 2 CUs, F64 has 64 CUs.

The ladder doubles at every step: F2, F4, F8, F16, F32, F64, F128, F256, F512, F1024, F2048, F4096 and F8192. Because compute is priced per CU hour, the next size up roughly doubles the compute bill. A bigger SKU buys throughput, not features, with one exception at F64.

## Why is F64 the important Fabric SKU?

F64 is the smallest SKU where people who only view Power BI content don't need a paid license. Below F64, every viewer needs Power BI Pro, Premium Per User (PPU) or an individual trial.

On F64 or larger, users with only the Free Fabric license and a viewer role on the workspace can view Power BI content. The Free license is assigned automatically the first time someone signs in to the Fabric portal, if Fabric is enabled in the tenant. Two rules still apply on every size:

- Creating Power BI items outside *My workspace* and sharing them needs Pro, PPU or an individual trial.
- Every organization that uses Power BI in Fabric needs at least one Pro or PPU user.

F64 is also the size that matches the old Power BI Premium P1. Microsoft is retiring the Power BI Premium per-capacity SKUs and tells new and existing customers to consider F SKUs instead.

My rule of thumb: compare the F64 compute cost with Pro licenses for all viewers on a smaller SKU, at your regional price. Small teams almost always pay less with a small SKU plus a few Pro licenses. F64 pays off with a large reader audience or real compute needs.

## How is Fabric capacity billed in Azure?

Azure bills F capacities per second with a one-minute minimum and no commitment. The price per CU hour depends on the capacity's region, so the same SKU can cost different amounts in different regions.

Because the meter only runs while the capacity is active, you have three levers:

1. **Pause** the capacity when nobody uses it. Compute billing stops, but the remaining smoothed usage and overages are summed and added to your bill at that moment. Content on the capacity is unavailable until you resume it.
2. **Resize** the SKU up for a busy period and back down afterward. You pay the pay-as-you-go rate of the size you scale to. Crossing the boundary between F256 and F512 in either direction can briefly interrupt the capacity and cancel running jobs, so plan those resizes.
3. **Reserve** capacity for one or three years, bought in single-CU increments. The discount applies hourly to Fabric capacity meters, not to storage or networking.

The catch with reservations: unused reserved hours are lost and don't carry forward, and scaling below your reserved size doesn't lower your bill. My recommendation: reserve only the base load that runs around the clock, and keep pay-as-you-go for anything you plan to pause or scale.

## What happens when you exceed your Fabric capacity?

Fabric first smooths the load and only then throttles. Bursting lets an operation use more compute than the SKU provides; smoothing spreads that usage into the future.

Interactive operations are smoothed over 5 to 64 minutes, background operations over 24 hours. Throttling then works in stages: up to 10 minutes of future usage has no throttling, up to 60 minutes delays new interactive jobs by 20 seconds, up to 24 hours rejects interactive jobs, and beyond that Fabric rejects all requests. Operations that were already running can finish. For the details, see how to [prevent Fabric capacity throttling](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/).

**Capacity overage** is the paid way out. It covers excess usage up to a rolling 24-hour CU-hour threshold that the capacity admin sets, billed on a separate meter at three times the pay-as-you-go rate. Reservation discounts don't apply. Microsoft's documentation notes it is enabled by default on new capacities and the threshold isn't a hard spending cap, so check it on every capacity.

## What else adds to a Fabric bill?

Besides compute, three items show up on many Fabric bills.

- **OneLake storage** is billed per GB at a pay-as-you-go rate, doesn't consume CUs, and continues while the capacity is paused. Soft-deleted data is billed at the same rate as active data, and geo-replicated data is billed as BCDR storage.
- **Mirroring storage** is free up to a limit tied to the SKU. Microsoft's pricing page gives the example that F64 includes 64 TB of free mirroring storage.
- **On-demand billing for Spark** (Autoscale Billing for Spark in older documentation) is an opt-in, per-capacity pay-as-you-go model. Spark jobs then stop consuming the capacity's CUs and are billed separately, without bursting or smoothing.

## Is there a free way to try Fabric?

Yes. The Fabric trial gives you 60 days on an F4 or F64-equivalent capacity with up to 1 TB of OneLake storage. Microsoft says the trial is for evaluation and testing only. When it ends, non-Power BI items become inactive, and you have seven days to move the workspaces to a paid F or P capacity.

My recommendation: test with real data, watch the Capacity Metrics app and use the Fabric SKU Estimator (preview) as a second opinion. Start pay-as-you-go and reserve only after a month of real usage.

## Sources

- [Microsoft Fabric concepts and licenses](https://learn.microsoft.com/en-us/fabric/enterprise/licenses)
- [Understand your Azure bill on a Fabric capacity](https://learn.microsoft.com/en-us/fabric/enterprise/azure-billing)
- [Microsoft Fabric pricing](https://azure.microsoft.com/pricing/details/microsoft-fabric/)
- [The Fabric throttling policy](https://learn.microsoft.com/en-us/fabric/enterprise/throttling)
- [Capacity overage overview](https://learn.microsoft.com/fabric/enterprise/capacity-overage-overview)
- [Pause and resume your capacity](https://learn.microsoft.com/en-us/fabric/enterprise/pause-resume)
- [Scale your capacity](https://learn.microsoft.com/en-us/fabric/enterprise/scale-capacity)
- [Save costs with Fabric capacity reservations](https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/fabric-capacity)
- [OneLake compute and storage consumption](https://learn.microsoft.com/fabric/onelake/onelake-consumption)
- [On-demand billing for Spark](https://learn.microsoft.com/en-us/fabric/data-engineering/autoscale-billing-for-spark-overview)
- [Microsoft Fabric trial capacity](https://learn.microsoft.com/en-ca/fabric/fundamentals/fabric-trial)
- [Fabric SKU Estimator](https://learn.microsoft.com/en-us/fabric/enterprise/fabric-sku-estimator)
