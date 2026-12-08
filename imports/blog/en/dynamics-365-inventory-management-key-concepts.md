---
title: "Dynamics 365 Inventory Management: What It Is and Key Concepts"
summary: "Dynamics 365 inventory management is the Supply Chain Management module that records quantity, location, status, owner and cost of every item you stock."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-inventory-management, dynamics-365-supply-chain-management, inventory-dimensions, dynamics-365-warehouse-management, d365-finance-operations, safety-stock]
video: vV3KF_j69xI
video_title: "Mastering Dynamics 365 Inventory Management: A Complete Guide"
video_date: 2026-10-17
keypoints:
  - "Inventory management is a module of Dynamics 365 Supply Chain Management. It keeps one stock record that purchasing, sales, production, warehouse and finance all post to."
  - "Sites are the only mandatory inventory setup. Each legal entity needs at least one site, and a site can't be shared across legal entities."
  - "Three dimension groups describe stock: product (color, size, style, configuration, version), storage (site, warehouse, location, status, license plate) and tracking (batch, serial, owner)."
  - "Item groups decide which ledger accounts get posted. Item model groups decide how items are stocked, valued and reserved."
  - "FIFO, LIFO and weighted average need a monthly inventory close. Moving average is perpetual and needs no close."
  - "Inventory management is the lighter warehousing option. Warehouse management is switched on per warehouse with Use warehouse management processes."
faq:
  - q: "Can I change an item's costing method later?"
    a: "Only with care. Microsoft Learn states that the costing method can't be changed for a product while it has incomplete inventory transactions. Items can be converted to standard cost or moving average, but plan that conversion like a small project with finance, not as a quick field change."
  - q: "Do I need batch or serial numbers for every item?"
    a: "No. Use batch numbers where you need recalls, expiry dates or quality checks, and serial numbers where you service or warranty single units. Every tracking dimension adds data entry on receipt and issue, so screws and packaging rarely need them."
  - q: "How does consignment stock show up in Dynamics 365?"
    a: "Through the Owner tracking dimension. Vendor-owned stock sits in your warehouse with the vendor as owner, and receiving it creates no general ledger transactions. When you consume it, the inventory ownership change journal moves ownership to your legal entity and the cost becomes yours."
  - q: "Can I post transactions after an inventory close?"
    a: "Not with a date before the closing date. If you close the period ending January 31, earlier-dated transactions are blocked. You can cancel the most recent close, post the correction and run the close again."
  - q: "Is Dynamics 365 inventory management the same as in Business Central?"
    a: "No. This article covers Supply Chain Management, the finance and operations app. Business Central has its own, simpler inventory setup with different pages and concepts, aimed at smaller companies."
---

Dynamics 365 inventory management is the module in Dynamics 365 Supply Chain Management that keeps one record of every item you stock: how many you have, where they are, whether you can use them, who owns them and what they cost. Purchasing, sales, production, warehouse and finance all post to that same record.

What makes or breaks an implementation is the setup underneath. This guide explains the building blocks and gives practical rules for each.

## What does Dynamics 365 inventory management do?

It records every stock movement and its value in one place. Microsoft Learn groups the module into inbound operations, quality assurance, inventory activities, outbound operations and inventory control.

In practice, a purchase order sets the expectation, a receipt raises physical stock, a transfer order moves it between sites, a sales order reserves it, and the shipment removes it. Each step leaves an inventory transaction, so when a count doesn't match, you can trace which movement changed the number instead of guessing.

The module also feeds the general ledger. Receipts, issues, adjustments and production postings carry a cost, so the warehouse quantity and the balance sheet value come from the same transactions.

## What are inventory dimensions in Dynamics 365?

Inventory dimensions are the labels that tell one piece of stock from another. They answer two questions: which exact item is it, and where is it? Each released product gets three dimension groups.

| Dimension group | Dimensions | Answers |
|---|---|---|
| Product dimensions | Configuration, Size, Style, Color, Version | Which variant is it? |
| Storage dimensions | Site, Warehouse, Location, Inventory status, License plate | Where is it, and can it be used? |
| Tracking dimensions | Batch number, Serial number, Owner | Which lot or unit is it, and who owns it? |

Sites are the only mandatory inventory setup. Every legal entity needs at least one site, all transactions refer to a site, and one site can't be shared by several legal entities. You create them under **Inventory management > Setup > Inventory breakdown > Sites**.

Storage and tracking dimension groups live under **Product information management > Setup > Dimension and variant groups**. The checkboxes there matter more than they look:

- **Physical inventory** includes the dimension in availability checks.
- **Financial inventory** makes the dimension part of cost calculation, inventory close and financial issue checks.
- **Primary stocking** shows the dimension on the on-hand and reservation pages and affects how ordered items are re-reserved on physical receipts.
- **Blank receipt allowed** lets you skip a batch or serial number at receipt and capture it later, for example at picking.

My rule of thumb: set Financial inventory only on dimensions where cost really differs, typically site and sometimes warehouse. Every extra financial dimension splits cost calculation and makes inventory close slower and harder to reconcile.

## What do item groups and item model groups control?

Item groups control where the money goes. Item model groups control how the item behaves in inventory. Both are found under **Inventory management > Setup > Inventory**.

**Item groups** map products to main accounts for sales, purchasing, inventory and production. Each legal entity needs at least one. Align them with how finance reports stock, such as raw materials, finished goods and spare parts.

**Item model groups** decide:

- whether the product is stocked at all
- the costing method (inventory model)
- whether physical and financial negative inventory is allowed
- whether physical and financial movements post to the general ledger
- receipt and issue requirements and reservation rules

The **Stocked product** setting is the one people trip over. If it is cleared, the system keeps no inventory transactions for the item. It still works on sales and purchase orders, but not on production orders, transfer orders, inventory journals, quarantine orders or quality orders.

My recommendation: create one item model group per real difference in costing or policy, and no more.

## Which costing method should you choose?

Pick the method finance can explain at month-end. The inventory model on the item model group decides which cost follows an item out of stock.

| Inventory model | How issue cost is set | Monthly inventory close? |
|---|---|---|
| FIFO | Oldest receipts leave first | Yes |
| LIFO / LIFO date | Newest receipts leave first | Yes |
| Weighted avg. / Weighted avg. date | Average of the period (or per date) | Yes |
| Standard cost | Predefined cost, differences posted as variances | See note below |
| Moving average | Average recalculated on each receipt | No |

Note on standard cost: Microsoft's training module says it needs no monthly settlement, while the Inventory close article lists close as required for all models except moving average.

Until inventory close or recalculation runs, issues post at the running average cost. **Inventory close** then settles issues against receipts according to the item model group, and you can't post transactions dated before the closing date. Only the most recent close can be cancelled.

In practice: standard cost for manufactured items and components with stable costs, moving average for traded goods where you want cost settled at the time of the transaction. Avoid mixing many models in one legal entity unless finance asks for it, because each model adds its own reconciliation work.

## How do you adjust, move and count stock?

Through inventory journals. Each journal type has one job:

- **Movement**: adds or removes stock against a ledger offset account you choose.
- **Inventory adjustment**: records gains and losses, posted via the item group accounts.
- **Transfer**: moves stock between sites, warehouses, batches or variants, with no cost effect and no in-transit tracking. Use a transfer order if goods are on a truck.
- **BOM**: receives a finished product and issues its components in one posting.
- **Item arrival** and **Production input**: register receipts.
- **Counting** and **Tag counting**: reconcile on-hand with a physical count.

Only one user can work in a journal at a time, so set up separate journal names per team. Count regularly, not once a year. Cycle counting high-value items more often is the practical version of ABC analysis, and correct counts are the basis for any [safety stock calculation](https://www.m365.fm/community/u/mirko-p/blog/safety-stock-vs-buffer-stock-how-much/).

## Inventory management vs warehouse management: what's the difference?

Inventory management keeps the company-wide stock and cost record. Warehouse management directs physical work in a building and tracks stock to location and license plate.

Microsoft Learn describes Supply Chain Management as having two warehousing solutions. Inventory management is the lighter one, and most warehouse management features don't apply to it. Warehouse management is switched on per warehouse with **Use warehouse management processes** on the **Warehouses** page, and it adds work, mobile scanning, location directives and waves. Inventory statuses tie in with warehouse work such as putaway, and blocking statuses keep stock out of sales orders, transfer orders and production.

My recommendation: a small distributor can run well on inventory management with sites, warehouses, transfer orders and counting journals. Add warehouse management when many workers, bins and pallets make paper picking lists the bottleneck. The [Dynamics 365 Warehouse Management entity page](https://www.m365.fm/entity/dynamics-365-warehouse-management/) collects related material.

## Related

- [Dynamics 365 Inventory Management](https://www.m365.fm/entity/dynamics-365-inventory-management/)
- [Inventory dimensions](https://www.m365.fm/entity/inventory-dimensions/)
- [Inventory turns by value stream](https://www.m365.fm/community/u/mirko-p/blog/inventory-turns-by-value-stream/)

## Sources

- [Inventory management home page (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/inventory/inventory-home-page)
- [Get started with inventory management in Dynamics 365 Supply Chain Management (Microsoft Learn)](https://learn.microsoft.com/training/modules/get-started-inventory-management-supply-chain)
- [Configure inventory dimensions (Microsoft Learn)](https://learn.microsoft.com/en-us/training/modules/get-started-inventory-management-supply-chain/configure-inventory-dimensions)
- [Configure storage dimensions (Microsoft Learn)](https://learn.microsoft.com/en-us/training/modules/get-started-inventory-management-supply-chain/configure-storage-dimensions)
- [Configure tracking dimensions (Microsoft Learn)](https://learn.microsoft.com/en-us/training/modules/get-started-inventory-management-supply-chain/configure-tracking-dimensions)
- [Configure sites (Microsoft Learn)](https://learn.microsoft.com/en-us/training/modules/get-started-inventory-management-supply-chain/configure-sites)
- [Work with consignment inventory (Microsoft Learn)](https://learn.microsoft.com/en-us/training/modules/get-started-inventory-management-supply-chain/work-consignment-inventory)
- [Configure item groups and item model groups (Microsoft Learn)](https://learn.microsoft.com/en-us/training/modules/configure-inventory-management-dyn365-supply-chain-mgmt/14-item-groups-model-groups)
- [Inventory cost methodologies (Microsoft Learn)](https://learn.microsoft.com/en-us/training/modules/configure-inventory-management-dyn365-supply-chain-mgmt/inventory-cost-methodologies)
- [Inventory close (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/cost-management/inventory-close)
- [Inventory journals (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/inventory/inventory-journals)
- [Warehouse management overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/warehouse-management-overview)
- [Inventory statuses (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/inventory/inventory-statuses)
