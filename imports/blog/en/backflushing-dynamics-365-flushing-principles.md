---
title: "Backflushing in Dynamics 365 SCM: Flushing Principles Explained"
summary: "Backflushing in Dynamics 365 SCM consumes material automatically at start, finish or pick. Compare the four flushing principles and avoid double deductions."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [dynamics-365-supply-chain-management, bill-of-materials, work-in-progress, dynamics-365-warehouse-management, manufacturing-execution-system]
video: IpszSglPjPE
video_title: "Dynamics 365 SCM: Why Your Software Deployment Might Fail"
video_date: 2026-12-14
keypoints:
  - "Dynamics 365 Supply Chain Management controls raw material consumption with four flushing principles: Manual, Start, Finish and Available at location."
  - "Consumption deducts material from on-hand inventory and sets its value to work in progress (WIP) for production and batch orders."
  - "The flushing principle defaults to Start on the released product and can be overridden on the BOM or formula line."
  - "Manual consumption is registered in a production picking list journal and suits materials with batch or serial number tracking."
  - "The Available at location principle only applies to products enabled for warehouse management processes."
  - "The Automatic BOM consumption field offers Flushing principle, Always and Never for the start, operation and report-as-finished stages."
  - "If Always is selected, the system ignores the flushing principle on BOM lines, so lines set to Manual are consumed automatically too."
faq:
  - q: "Can I use backflushing for batch-tracked or serial-tracked materials?"
    a: "Microsoft positions the Manual principle for cases where consumed batch or serial numbers must be accounted for, and Start or Finish for materials without tracking requirements. If you flush tracked materials automatically anyway, test how the system picks the batch and how a substitution on the floor reaches the consumption record."
  - q: "Why was a BOM line set to Manual consumed automatically?"
    a: "Check the Automatic BOM consumption field in the production parameters. If it's set to Always, the system disregards the flushing principle on all BOM lines and flushes them. Change it to Flushing principle so the BOM line setting is respected."
  - q: "Does backflushing replace the production picking list?"
    a: "No. Automatic consumption covers the material that is allocated to the order, but you can still allocate extra material manually by creating additional picking list journals. With Available at location, the picking list that is generated during picking is posted in a batch job."
  - q: "Can the Finish principle be used with planning items?"
    a: "No. Microsoft states that Finish can't be used together with planning items and recommends Start instead. On batch orders created for planning items, only co-products and by-products can be reported as finished."
  - q: "How does scrap affect the material a backflushed order needs?"
    a: "Scrap is set on the BOM or formula line as constant scrap (a fixed quantity per run) or variable scrap (a percentage), and routes can carry a scrap percentage per operation. Master planning uses these values to raise the raw material requirement. Unplanned scrap on the floor still has to be reported, or the flushed quantity won't match reality."
---

Backflushing in Dynamics 365 Supply Chain Management means the system consumes raw material automatically at a set production event instead of someone posting it by hand. Four flushing principles decide the event: Manual, Start, Finish and Available at location. It works well for predictable, low-value material and fails quietly when actual usage differs and nobody reports it.

That matters more than the configuration. A backflush posts what the bill of materials says the order should have used. If the operator scraps parts or grabs a different batch, the inventory record only matches the shop floor if the process captures that exception.

## What is backflushing in Dynamics 365 SCM?

Backflushing is automatic material consumption triggered by a production event, such as starting the order, completing an operation or reporting the order as finished. Microsoft's own terms are narrower: consumption at order start is called preflushing, forward flushing or autoconsumption, and back-flushing refers to allocating material after the fact when the order is reported as finished. This article uses "backflushing" for all automatic consumption.

Microsoft Learn defines consumption as the process that deducts material from on-hand inventory and sets its value to work in progress (WIP) for production orders and batch orders. A flushing principle is the setting on a BOM or formula line that decides when that deduction happens.

The defaults follow a hierarchy. The released product carries the default *Start*. A BOM or formula line can override it, and the production BOM line or batch order formula line takes its default from there. To change it on a production order, go to **Production control** > **Production orders** > **All production orders**, select the order, and on the **Production order** tab select **BOM**. Open the line, and set the **Flushing principle** field on the **Setup** FastTab.

## Which flushing principle should you use?

Pick the principle by how predictable the usage is, how valuable the material is and whether it must be traced.

| Flushing principle | When material is consumed | Good fit | Watch out for |
|---|---|---|---|
| Manual | When someone posts the production picking list journal | Batch or serial tracked material, variable usage | Depends on timely, accurate entries |
| Start | When the order (or, with manufacturing execution, an operation or job) starts; proportional to the started quantity | Low variance, low value, no tracking, short run times | Material sits in WIP before the work happens |
| Finish | When the order is reported as finished or a consuming operation is completed; proportional to the finished quantity | Same as Start, but longer run times | Not supported with planning items |
| Available at location | When raw material picking work completes, or material is available at the input location and the line is released to warehouse | Many picks per order, current WIP view | Only for products enabled for warehouse management |

### When is the Manual principle the right choice?

Use Manual when consumed batch or serial numbers must be accounted for. Consumption is registered in a production picking list journal, and warehouse-enabled items can use a handheld flow.

### What is the difference between Start and Finish?

Start consumes material when the order starts, Finish when it's reported as finished or a consuming operation completes. Microsoft recommends Finish for operations with longer run times, where materials shouldn't move to WIP before the operation is complete.

### What does Available at location do?

Available at location consumes material as soon as it's registered as picked for production. The picking list created along the way is posted in a batch job. This saves manual picking list updates when one order has many picking activities.

## How do you configure automatic BOM consumption?

Set the **Automatic BOM consumption** field for three stages on the **Production order defaults** page (**Production control** > **Setup** > **Manufacturing execution** > **Production order defaults**), on the **Start**, **Operations** and **Report as finished** tabs. Each offers the same three options:

- **Flushing principle** follows the value on each BOM line.
- **Always** deducts all materials at that stage, regardless of the BOM line.
- **Never** posts no consumption at that stage. With *Never* on all three tabs, all materials must be deducted manually.

The combinations matter. If you choose *Flushing principle* on the Start tab, you must also choose it on either the Operations or the Report as finished tab, or materials might be deducted twice. If you choose *Always* on one stage, the other two must be *Never*. Microsoft warns that contradicting defaults can deduct material twice.

## Why does Dynamics 365 flush lines that are set to Manual?

Because a parameter overrides them. When **Automatic BOM consumption** is set to *Always*, the system ignores the flushing principle on every BOM line and consumes all of them.

Microsoft's troubleshooting article points to the **Automatic update** tab of the **Production control parameters** page. Set the field to *Flushing principle* so that lines marked *Manual* stay manual. This surprises many first rollouts: the BOM looks correct, and the problem sits in a global parameter.

## How does scrap affect backflushed consumption?

Planned scrap belongs on the BOM line; unplanned scrap needs a reporting routine. Backflushing only posts what the system knows.

On the BOM or formula line, the **Consumption calculation** tab holds constant scrap (a fixed quantity per production run) and variable scrap (a percentage that grows with output). Routes can add a scrap percentage per operation. Microsoft's example: 100 liters required, 20 percent variable scrap and 10 liters constant scrap result in 130 liters of material. Master planning uses these values to calculate requirements.

The gap appears on the shop floor. In the video's example, an operator scraps pieces during machining and writes the reason on a job sheet, and the posting follows later. Until then, the flushed quantity and the physical stock disagree.

My rule of thumb: if a material's actual usage regularly differs from the BOM by more than people would bother to correct, it shouldn't be backflushed.

## How should you test backflushing before go-live?

Test the exceptions, not just the happy path. Run one representative production order per material type with the people who do the work:

- Produce the normal quantity and compare flushed consumption with the physical remainder.
- Use extra material, and show how the overconsumption reaches the record.
- Leave material unused, and show how the return is posted separately from a consumption correction.
- Swap the proposed batch for another permitted batch during picking, and check that the swap carries through to consumption.
- Report scrap mid-run, and check what planning sees afterwards.

If any of these needs a handwritten note to stay correct, either change the flushing principle for that material or define who posts the correction and by when.

For the bigger picture, see [What Is Dynamics 365 Supply Chain Management? Modules and Fit](https://www.m365.fm/community/u/mirko-p/blog/what-is-dynamics-365-supply-chain-management/) and [Dynamics 365 Inventory Management: What It Is and Key Concepts](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-inventory-management-key-concepts/). Related entities: [bill of materials](https://www.m365.fm/entity/bill-of-materials/) and [work in progress](https://www.m365.fm/entity/work-in-progress/).

## Sources

- https://learn.microsoft.com/en-us/dynamics365/supply-chain/production-control/flushing-principles
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/production-control/production-parameters-manufacturing-execution
- https://learn.microsoft.com/en-us/troubleshoot/dynamics-365/supply-chain/production/flushing-principle-not-respected-bom-lines
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/scrap-calculations
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/production-control/production-process-overview
