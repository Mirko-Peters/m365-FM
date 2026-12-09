---
title: "Power BI Premium vs Fabric: P SKU vs F SKU and Migration"
summary: "Power BI Premium vs Fabric: P SKUs retire at the end of each agreement term. Compare P and F SKUs, map P1 to F64 and plan the workspace migration."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [power-bi-premium, fabric-capacity, power-bi-premium-per-user, power-bi-embedded, power-bi-report-server]
video: "yfx-CAN-8Ho"
video_title: "Power BI Premium vs. Microsoft Fabric: What's the Difference?"
video_date: 2026-11-29
keypoints:
  - "Microsoft no longer sells new Power BI Premium P SKUs, and expiring Enterprise or Microsoft Cloud Agreements can't add or renew P SKU capacity."
  - "Each P SKU subscription retires at the end of its own agreement term, so there is no single global cut-off date."
  - "By compute, P1 compares to F64, P2 to F128, P3 to F256, P4 to F512 and P5 to F1024. Microsoft calls this a compute reference, not licensing equivalence."
  - "Users with only a Fabric Free license and the Viewer role can view Power BI content on F64 or larger. Below F64, every viewer needs Pro, PPU or a trial."
  - "F SKUs are bought in the Azure portal, can be paused and resized, include Power BI Embedded, but have no autoscale."
  - "Premium Per User is not part of the retirement. It stays a separate per-user license and doesn't provision a Fabric capacity."
faq:
  - q: "Is there a fixed date when all Power BI Premium capacities stop working?"
    a: "No. Microsoft's migration FAQ says each P SKU subscription retires at the end of its current agreement term. The date that matters for you is your own Enterprise Agreement or Microsoft Cloud Agreement renewal, not a date from a news headline."
  - q: "Do I lose my reports if my P SKU subscription ends before I migrate?"
    a: "Not immediately. Content stays accessible for a 30-day grace period, interactive operations are throttled from day 31, and from day 91 all operations are rejected. The data is retained but inaccessible until you move the workspaces to an F SKU or delete the capacity."
  - q: "Can I move my workspaces to an F SKU in a different region?"
    a: "You can, but plan carefully. Reports, dashboards and small or default-format semantic models survive a cross-region reassignment. Large storage format semantic models and all Fabric items such as lakehouses, warehouses, notebooks and pipelines don't, so they have to be rebuilt."
  - q: "What happens to Power BI Report Server after leaving Premium?"
    a: "Microsoft lists two paths: a Fabric capacity reservation of F64 or higher, or SQL Server Enterprise Edition with Software Assurance. After migration the Report Server key is on the Fabric capacity tab under Capacity settings in the admin portal. Check this before you cancel the P SKU."
  - q: "Do my tenant settings have to be configured again on Fabric?"
    a: "Tenant-level settings such as sensitivity label policies and sharing controls aren't tied to a capacity, so they carry over. Capacity-level settings, workload settings and capacity admins must be set up again on the new F SKU."
---

In Power BI Premium vs Fabric, the main difference is how you buy and run the capacity. Power BI Premium P SKUs are the older capacity model, bought through Microsoft 365 with a commitment and now retiring. Fabric F SKUs are bought in Azure, cover all Fabric workloads, and can be paused and resized. The compute behind P1 and F64 is the same size. If you run a P SKU today, the real question is which F SKU replaces it and how to move your workspaces before your agreement ends.

Both are a **capacity**: a shared pool of compute that an organization buys once so many people can use reports and data items. A **license** (Free, Pro, Premium Per User) is separate and describes what one person may do. Most setups need both, and mixing the two up causes most of the confusion around this topic. This article covers the capacity side: P SKU versus F SKU and the migration between them. Choosing between Pro, PPU and a Fabric capacity for a new setup is a separate licensing question.

## Is Power BI Premium being retired?

Yes, the per-capacity part is. Microsoft no longer sells new P SKUs, and customers with expiring Enterprise Agreements or Microsoft Cloud Agreements can't add or renew P SKU capacity. Each P SKU subscription retires at the end of its current agreement term.

Two things are not affected. **Premium Per User (PPU)** is a separate per-user license and stays active. **Sovereign clouds** keep P SKUs, because Microsoft Fabric isn't available there yet.

If a subscription ends without a migration, Microsoft documents three stages:

1. Days 1 to 30: content stays accessible (grace period).
2. From day 31: access is throttled and interactive operations are delayed.
3. From day 91: all operations are rejected.

The data is retained but inaccessible until the workspaces move to an F SKU or the capacity is deleted.

## Power BI Premium vs Fabric: what are the key differences?

P SKUs and F SKUs offer the same compute at matching sizes, but they differ in purchase channel, billing, scaling and the Azure features around them.

| Capability | Power BI Premium (P SKU) | Fabric capacity (F SKU) |
|---|---|---|
| Purchase channel | Microsoft 365 admin center, active Enterprise Agreement only, no new purchases | Azure portal |
| Billing | Monthly or yearly commitment, billed monthly | Pay-as-you-go per second (one-minute minimum), optional reservation |
| Pricing | Global | Regional |
| Pause and resume | Not available | Available |
| Scaling | Fixed size, optional autoscale billed per 24-hour period | Manual scale up or down in Azure, no autoscale |
| Free-license viewers | Can view with the Viewer role | Can view on F64 or larger with the Viewer role |
| Power BI Embedded | Included | Included with every F SKU (no separate EM or A SKU needed) |
| Power BI Report Server | Included | With a Fabric reservation of F64 or higher, or SQL Server Enterprise with Software Assurance |
| Azure-native features | Not available | Trusted workspace access, managed private endpoints, Azure Monitor, Microsoft Cost Management |

The F SKU also brings usage governance that P SKUs never had: workspace surge protection, capacity surge protection and a mission critical setting. Because autoscale is gone, those controls and [smoothing and throttling rules](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/) decide how a busy F capacity behaves.

## Which F SKU replaces P1, P2 or P3?

By compute, P1 matches F64, P2 matches F128, P3 matches F256, P4 matches F512 and P5 matches F1024. F64 has 64 capacity units and 8 Power BI v-cores, the same as P1.

Microsoft states that this table compares compute capacity and is not a statement of functional or licensing equivalence. Smaller F SKUs from F2 to F32 have no P equivalent. F8 to F32 line up with the old EM and A embedded sizes.

My rule of thumb: start with the size that matches your current P SKU, watch the Capacity Metrics app for 24 to 48 hours after the move, and only then decide whether to size down or pause off-hours.

## Do free users still see reports after moving to Fabric?

Yes, if the capacity is F64 or larger. Users with only a Fabric Free license and the Viewer role can view Power BI content there, just as on a P SKU.

Below F64 the rule flips. On F2 to F32, every person who views Power BI content needs a Pro, PPU or individual trial license, including people who never build anything. Authors and anyone with Admin, Member or Contributor rights need Pro, PPU or an individual trial on any capacity size. In short, free viewer access starts at F64.

This is where teams lose money. Buying a small F SKU to save on capacity and then licensing every reader with Pro often defeats the purpose of the capacity.

## Is Premium Per User an alternative to an F SKU?

Only for small teams that use nothing but Power BI. [Premium Per User](https://www.m365.fm/entity/power-bi-premium-per-user/) gives one person most Power BI Premium features, including 48 refreshes per day, semantic models above 1 GB and the XMLA endpoint. Microsoft Learn says PPU is more cost effective when Premium features are needed for fewer than 250 users. It is a per-user license, not a capacity, so it isn't a like-for-like replacement for a P SKU.

PPU doesn't provision a [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/). Lakehouses, warehouses, pipelines and notebooks need an F SKU or a trial capacity. To try that first, use a Fabric trial. It runs for 60 days on a 64 CU trial capacity.

## How do you migrate from a P SKU to an F SKU?

Migration isn't automatic. You buy an F SKU in Azure and reassign each workspace from the P SKU to it. Microsoft's order is: buy the F SKU first, reassign and validate workspaces, then cancel the P SKU.

1. Inventory workspaces and items (admin REST APIs or Semantic Link Labs admin functions help).
2. Create the F SKU in Azure and add capacity admins before reassigning anything.
3. Pilot a low-impact workspace.
4. Reassign workspaces in **Admin portal > Capacity settings > Fabric capacity > Assign workspaces**, or with the capacity migration notebook for many workspaces.
5. Validate reports, refreshes, gateways, deployment pipelines and apps.
6. Cancel the P SKU only after every workspace passes.

Active refreshes and queries can be interrupted at the moment of reassignment, so schedule moves outside refresh windows. A same-region reassignment of standard Power BI items has no downtime apart from active refreshes. Users may need to wait up to an hour before they can create Fabric items on the new capacity.

My recommendation: stay in the same region. Large storage format semantic models and all Fabric items don't survive a cross-region reassignment, and regional pricing differences are not a good reason to rebuild them.

## Power BI Premium or Fabric: what should you decide now?

There isn't much left to decide between the two, because new P SKUs can't be bought. The real decisions are the F SKU size, pay-as-you-go versus reservation, and whether PPU covers a small team better than any capacity. If Fabric itself is new to your team, [this plain-language guide to Microsoft Fabric](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/) explains the workloads you get with the F SKU.

Put your agreement renewal date in the calendar, and start the pilot workspace well before it.

## Sources

- [Understand Microsoft Fabric licenses and capacity (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/enterprise/licenses)
- [Power BI Premium to Microsoft Fabric migration FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/support/premium-migration-faq)
- [Migration decision guide: P SKUs to F SKUs (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/support/premium-migration-decision-guide)
- [Migrate from Power BI Premium to Fabric capacity (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/support/premium-migration-how-to)
- [Power BI Premium FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-premium-faq)
