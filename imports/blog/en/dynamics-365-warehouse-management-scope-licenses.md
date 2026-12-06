---
title: "What Is Dynamics 365 Warehouse Management? Scope, Licenses, Fit"
summary: "Dynamics 365 warehouse management is the WMS module of Supply Chain Management, included in its license, that guides receiving, picking and shipping."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-warehouse-management, dynamics-365-supply-chain-management, dynamics-365-inventory-management, inventory-dimensions, dynamics-365-transportation-management, d365-finance-operations]
video: Z3PNbn8gbf8
video_title: "Dynamics 365 Warehouse Management: The Ultimate Beginner’s Guide"
video_date: 2026-10-16
keypoints:
  - "Warehouse management is a module of Dynamics 365 Supply Chain Management, not a separate product with its own price."
  - "Inventory management knows how much stock you own. Warehouse management knows the exact location and license plate and tells workers what to do next."
  - "Work templates decide what work is created, location directives decide where it goes, and waves release outbound demand in groups."
  - "Workers execute tasks in the Warehouse Management mobile app on Windows, Android or iOS devices."
  - "Microsoft's March 2026 licensing deck lists Supply Chain Management at $210 per user per month with a 20-seat minimum and Operations - Device at $85 per device per month."
faq:
  - q: "Do I need a separate license for Dynamics 365 warehouse management?"
    a: "No. Warehouse management is part of Supply Chain Management, so there is no separate warehouse product to buy. Floor staff can be covered with Operations - Device or Operations - Activity licenses instead of full Supply Chain Management licenses, depending on how devices are shared. Check the Dynamics 365 Licensing Guide for the exact rights of each license."
  - q: "Can I turn on warehouse management for only one warehouse?"
    a: "Yes. The setting Use warehouse management processes is set per warehouse on the Warehouses page. Other warehouses in the same legal entity can keep running with basic inventory management."
  - q: "Do warehouse workers need rugged scanners, or are phones enough?"
    a: "The app runs on standard Windows, Android and iOS devices, so phones work for testing and low volume. For high-volume picking, rugged devices with built-in scanners pay for themselves, because camera scanning is slower and phones break on the floor."
  - q: "How does Dynamics 365 warehouse management handle batch and serial numbers?"
    a: "Batch and serial numbers are tracking dimensions, set on the item's tracking dimension group. Batches group physical items, serial numbers identify single items, and you can use them alone or together. Numbers can be created manually or allocated automatically from tracking number groups."
  - q: "How long does it take to set up warehouse management?"
    a: "Microsoft doesn't give a standard duration. The effort depends on the number of flows, item rules and locations. Microsoft Learn recommends configuring one flow end to end first, usually inbound putaway, and validating it before adding the next."
---

Dynamics 365 warehouse management is the warehouse management (WMS) module of Dynamics 365 Supply Chain Management. It directs how goods move through a building, from the receiving dock to the shipping door, by creating work for warehouse staff, guiding them through it on a mobile device, and tracking stock down to the exact location and license plate.

There is no separate warehouse license: the module is included in Supply Chain Management, and floor staff can use cheaper Operations - Device or Operations - Activity licenses.

## What does Dynamics 365 warehouse management do?

It turns stock records into guided physical work: receive, put away, replenish, pick, pack, ship and count. Every scan updates the same records that purchasing, sales, production and finance use.

Microsoft Learn describes the module as directing goods from the moment a truck arrives at the dock until the shipment leaves, and connecting to sales, procurement, production, quality and transportation. That connection is the point. When a worker confirms a pick, the sales order moves forward and the stock is no longer available for another order.

Most behavior is set through configuration, not code. Five building blocks carry the logic:

| Concept | What it decides | Example |
|---|---|---|
| Locations, zones, location profiles | Where stock can physically be | Aisle 4, rack B, shelf 03 in the bulk zone |
| Work templates | What work is created and how it's split into steps | Pick, then move to packing, then stage at dock 2 |
| Location directives | Which location the work points to | Heavy pallets go to floor-level racks |
| Waves | How released outbound demand is grouped | All orders for the 3 p.m. truck |
| License plates | Which container a scan refers to | A pallet ID that carries all its contents |

A typical outbound flow looks like this: the sales order is released to the warehouse, which creates load lines and shipments; wave processing generates picking work from the work templates; the worker picks in the mobile app; and once all work for the load is done, shipment confirmation sets the load to Shipped. A scheduled background task then posts the load packing slip. For freight planning, the module connects to Transportation management.

On top of these come replenishment from bulk to pick locations, cluster picking with several totes on one cart, cycle counting, and quarantine handling for stock that waits for a quality decision.

## Inventory management vs warehouse management: what's the difference?

Inventory management answers how much stock you own and what it's worth. Warehouse management answers where exactly that stock is and what a worker should do with it next.

Microsoft Learn states that Supply Chain Management contains two separate warehousing solutions. The Inventory management module has lighter-weight capabilities that work differently, and most warehouse management features don't apply to it. Knowing you own 200 boxes is a stock record. Knowing that 40 are at the dock, 120 in bulk, 20 in the pick face and 20 reserved for orders is what keeps the floor running.

The switch is per warehouse: you enable the option **Use warehouse management processes** on the **Warehouses** page. A legal entity can run some warehouses with full warehouse management and others with basic inventory control.

My rule of thumb: if workers search for stock, or the system says "in stock" while the shelf is empty, location-level control is the problem you're paying for. If a warehouse has a handful of locations and one person who knows them all, basic inventory management is often enough.

## How does the Warehouse Management mobile app work?

The mobile app is where most warehouse work happens. Workers sign in, pick a menu item such as purchase receiving or sales picking, and follow step-by-step prompts that ask them to scan a location, an item or a license plate and confirm quantities.

The app runs on:

- **Windows** 10 May 2020 Update (version 2004) or later, from the Microsoft Store
- **Android** 7.0 or later, from Google Play
- **iOS** 13.0 or later, from the Apple App Store

Microsoft recommends Entra ID username and password sign-in for new and existing deployments. Admins can mass-deploy the app with Intune and protect it with Conditional Access. The app also supports [GS1 barcodes](https://learn.microsoft.com/dynamics365/supply-chain/warehousing/gs1-barcodes) on pallet and container labels.

Test the menu items on the real devices with gloves on, at the real racks. Five taps per pick look fine at a desk and cost hours per shift.

## How much does Dynamics 365 warehouse management cost?

There's no separate price for warehouse management. It comes with Dynamics 365 Supply Chain Management, and Microsoft's pricing page lists no standalone warehouse product.

Figures from Microsoft's Dynamics 365 licensing deck (March 2026), billed annually:

| License | List price | Typical warehouse use |
|---|---|---|
| Supply Chain Management | $210 per user per month, 20-seat minimum | Planners, warehouse managers, people who configure the rules |
| Supply Chain Management Premium | $300 per user per month, 10-seat minimum | Same, plus premium capabilities |
| Operations - Activity | $50 per user per month | Named users who need limited access |
| Operations - Device | $85 per device per month | Shared warehouse devices and shop floor devices |

Prices vary by region and agreement. The important design choice is user versus device. My reading of the deck: a scanner shared across shifts is a candidate for one device license instead of several user licenses. Check the current Dynamics 365 Licensing Guide and your partner for the exact rights of each license before you size the deal.

On total cost, my experience is that licenses are rarely the biggest line. Partner configuration, rugged devices, label printers and testing at the racks usually decide the budget.

## What is warehouse management only mode?

Warehouse management only mode lets you set up a legal entity in Supply Chain Management that's dedicated to warehouse processes. It serves other legal entities or an external ERP or order management system, which keeps orders and financial processing.

The external system sends lightweight inbound and outbound shipment orders. Microsoft Learn lists clear limits. Shipment orders don't support production orders, batch orders or kanban. Catch weight items aren't supported. Outbound shipment orders can't be created from the mobile app. Read the full list of unsupported processes before you choose this route.

## Is this the same as Business Central warehouse management?

No. Dynamics 365 Business Central is a separate ERP product with its own warehouse features. Basic warehousing handles put-aways and picks order by order, while advanced warehousing consolidates several orders with warehouse receipts, shipments, put-aways and picks, up to the most advanced level, directed put-away and pick, where bins are mandatory. This article covers the Supply Chain Management module only.

## When do you need Dynamics 365 warehouse management?

You need it when stock location, not stock quantity, is your bottleneck: many locations, several shifts, batch or serial tracking, quality holds, or high order volume that needs waves and cluster picking.

You probably don't need it yet if you run one small stockroom, ship a few orders per day, and stock rarely moves between locations. The setup cost is real. Location directives and work templates have to match the building, or the scanner will direct workers to the wrong place with full confidence.

My recommendation: start with one complete flow, as Microsoft Learn also suggests, usually inbound putaway. Use the **Warehouse implementation tasks** workspace and set the general parameters at **Warehouse management > Setup > Warehouse management parameters**. Prove the flow at the racks, then add outbound. If you also connect production systems, our guide on [how to integrate MES with ERP](https://www.m365.fm/community/u/mirko-p/blog/how-to-integrate-mes-with-erp/) covers the shop floor side.

## Related

- [Dynamics 365 Warehouse Management](https://www.m365.fm/entity/dynamics-365-warehouse-management/)
- [Dynamics 365 Supply Chain Management](https://www.m365.fm/entity/dynamics-365-supply-chain-management/)
- [Dynamics 365 Inventory Management](https://www.m365.fm/entity/dynamics-365-inventory-management/)

## Sources

- [Warehouse management (WMS) overview (Microsoft Learn)](https://learn.microsoft.com/dynamics365/supply-chain/warehousing/warehouse-management-overview)
- [Describe warehouse management in Dynamics 365 (Microsoft Learn training)](https://learn.microsoft.com/training/modules/describe-warehouse-management-dynamics-365/1-introduction)
- [Install and connect the Warehouse Management mobile app (Microsoft Learn)](https://learn.microsoft.com/dynamics365/supply-chain/warehousing/install-configure-warehouse-management-app)
- [Warehouse management only mode overview (Microsoft Learn)](https://learn.microsoft.com/dynamics365/supply-chain/warehousing/wms-only-mode-overview)
- [Warehouse handling of outbound loads (Microsoft Learn)](https://learn.microsoft.com/dynamics365/supply-chain/warehousing/outbound-load-handling)
- [Configure serial and batch numbers (Microsoft Learn training)](https://learn.microsoft.com/training/modules/configure-inventory-management-dyn365-supply-chain-mgmt/4-serial-batch-numbers)
- [Warehouse management overview, Business Central (Microsoft Learn)](https://learn.microsoft.com/dynamics365/business-central/warehouse-manage-warehouse)
- [GS1 bar codes (Microsoft Learn)](https://learn.microsoft.com/dynamics365/supply-chain/warehousing/gs1-barcodes)
- [Design details: warehouse overview, Business Central (Microsoft Learn)](https://learn.microsoft.com/dynamics365/business-central/design-details-warehouse-overview)
- [Supply Chain Management pricing (Microsoft)](https://www.microsoft.com/en-us/dynamics-365/products/supply-chain-management/pricing)
- [Dynamics 365 Licensing Deck, March 2026 (Microsoft)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/Dynamics-365-Licensing-Deck-March-2026-PUB.pdf)
- [Dynamics 365 Licensing Guide (Microsoft)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/Dynamics365LicensingGuide.pdf)
