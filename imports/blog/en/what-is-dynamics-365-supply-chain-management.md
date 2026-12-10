---
title: "What Is Dynamics 365 Supply Chain Management? Modules and Fit"
summary: "Dynamics 365 Supply Chain Management is Microsoft's cloud ERP app for planning, buying, stocking, making and shipping goods. Modules, flow and fit explained."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [dynamics-365-supply-chain-management, enterprise-resource-planning, dynamics-365-business-central, planning-optimization, dynamics-365-warehouse-management]
video: 6d6FcLfYess
video_title: "Dynamics 365 Supply Chain Management Simply Explained"
video_date: 2026-11-01
keypoints:
  - "Dynamics 365 Supply Chain Management is a Microsoft ERP app that records how products and materials are planned, bought, stored, produced and shipped."
  - "Its modules share one data model: product information, procurement, master planning, inventory, warehouse, production, asset management and transportation."
  - "Supply Chain Management can mix production orders, batch orders for process industries and kanbans for lean manufacturing for the same finished product."
  - "With Planning Optimization all master plans are regenerative. Microsoft labels the older master planning engine as deprecated."
  - "Sensor Data Intelligence, the successor to IoT Intelligence, and the Supplier Communications Agent are both preview features."
  - "Business Central targets small and mid-sized organizations. Supply Chain Management fits companies whose operations outgrow that scope."
faq:
  - q: "Is Dynamics 365 Supply Chain Management only for manufacturers?"
    a: "No. Manufacturing is one module, but distributors and retailers use the same app for procurement, inventory, warehouse and transportation work without running production orders. If you never make anything, you simply leave the production modules unconfigured."
  - q: "Does Supply Chain Management include Inventory Visibility?"
    a: "Yes. Microsoft states that a valid Supply Chain Management license always includes the Inventory Visibility add-in. It provides real-time on-hand change postings and soft reservations across channels through REST APIs, and it stores data in Dataverse, so Dataverse service protection limits apply to some operations."
  - q: "Can Supply Chain Management give customers a realistic delivery date?"
    a: "Yes, through delivery date control on the sales order. Sales lead time uses a default number of days, ATP checks uncommitted stock and planned receipts, and CTP explodes the requirement through planning. If you run Planning Optimization, choose the CTP for Planning Optimization method, because the classic CTP method causes an error there."
  - q: "Is the procurement agent in Supply Chain Management generally available?"
    a: "No. The Supplier Communications Agent is a production-ready preview. It drafts or sends follow-up emails on unconfirmed or late purchase orders and reads vendor emails to flag proposed order changes. Its use incurs Copilot Studio message charges, so set up billing before you turn it on."
---

Dynamics 365 Supply Chain Management is Microsoft's ERP application for companies that move physical goods. It keeps one shared record of products, suppliers, stock, warehouses, production, equipment and shipments, so purchasing, planning, the warehouse and customer service work from the same numbers instead of separate spreadsheets. It runs as a cloud app in the Dynamics 365 family.

The video above explains the idea with a restaurant kitchen. This article is the reference version: which modules exist, how an order travels through them, and when the app is the right choice at all.

## What is Dynamics 365 Supply Chain Management?

[Dynamics 365 Supply Chain Management](https://www.m365.fm/entity/dynamics-365-supply-chain-management/) is an [enterprise resource planning](https://www.m365.fm/entity/enterprise-resource-planning/) application focused on the physical side of a business. Microsoft's documentation describes its goal as an adaptable, resilient supply chain that automatically reacts to challenges using real-time visibility, agile planning and advanced insights.

In plain terms, the app answers three questions for every item: what do we need, where is it, and can we deliver it when promised? Each module answers one part. Because they share data, a late supplier receipt shows up in planning, in the warehouse and in the delivery date the sales team quotes.

Supply Chain Management doesn't make decisions for you. It records changes, shows their effect and lets planners, buyers and supervisors act before a customer notices.

## Which modules does Dynamics 365 Supply Chain Management include?

Microsoft's Learn hub groups the app into the functional areas below. Each one has its own deeper documentation.

| Module | Question it answers | Typical users |
|---|---|---|
| Product information management | What exactly is this item, in which variants and units? | Product data, engineering |
| Engineering change management | Which product version is valid and released? | Engineering |
| Procurement and sourcing | From whom do we buy, on which terms? | Buyers |
| Master planning | What must we buy or make, and when? | Planners |
| Inventory management | How much stock exists, where, and in which status? | Inventory controllers |
| Warehouse management | Which location, which worker, which task? | Warehouse staff |
| Manufacturing and production | How and when do we build or blend it? | Production supervisors |
| Asset management | Are the machines maintained and available? | Maintenance teams |
| Transportation management | Which carrier, route and freight cost? | Logistics |
| Sales and marketing, pricing, rebates | What do we promise and charge the customer? | Sales operations |
| Cost management | What does the stock and production cost? | Cost accountants |

Two details matter for scoping. First, landed cost and service management are also part of the app. Second, general ledger, payables and receivables are documented under Dynamics 365 Finance, a separate application, so plan Finance and Supply Chain Management together if you replace a full ERP.

## How does an order flow through Supply Chain Management?

An order passes through the modules in a fixed chain, and each step updates the shared record for the next one.

1. **Product record.** Product information management defines the item, its variants and its units, for example bought per kilogram and sold per piece.
2. **Demand and planning.** [Master planning](https://www.m365.fm/entity/master-planning/) looks at which materials and capacities are available and which are required, calculates what must be made, bought or transferred, and generates planned orders. With [Planning Optimization](https://www.m365.fm/entity/planning-optimization/), all plans run regeneratively.
3. **Buying.** [Procurement and sourcing](https://www.m365.fm/entity/dynamics-365-procurement-and-sourcing/) covers the steps from identifying a need through purchase order, receipt, invoice and vendor payment.
4. **Receiving and storing.** [Warehouse management](https://www.m365.fm/entity/dynamics-365-warehouse-management/) directs work to workers on the mobile app and tracks stock down to location and license plate. Inventory status and blocking keep unusable stock out of allocation.
5. **Production.** Production orders move through stages such as estimated, scheduled, released, started, reported as finished and ended.
6. **Shipping and promise.** Transportation management plans loads and carriers, and delivery date control (ATP or CTP) calculates a date from real availability.

My rule of thumb: The total on-hand number is the least useful figure in the system. Five hundred units on hand mean little if 300 are reserved and 150 wait for quality inspection. Train people to read status and location, not totals.

## Which manufacturing types does it support?

Supply Chain Management supports discrete, process and lean manufacturing, and it can mix them in one end-to-end process.

- **Production orders** produce a specific product or variant in a given quantity on a date, based on bills of materials and routes (discrete).
- **Batch orders** serve process industries where conversion follows a formula, with co-products and by-products.
- **Kanbans** signal repetitive lean processes based on production flows and kanban rules, with backflush costing.

Microsoft also lists make to stock, make to order, configure to order and engineer to order as supported principles. A bakery and a bicycle factory configure very different setups in the same product.

Equipment that keeps production running belongs to [Asset management](https://www.m365.fm/entity/dynamics-365-asset-management/), which handles maintenance requests and work orders inside the same app.

## Where do AI, IoT and Power BI fit in Supply Chain Management?

They sit on top of the transaction data, and two of the newer pieces are still in preview.

- **Power BI.** Analytical workspaces embed Power BI visuals inside the app, so a planner can filter shortages without leaving the screen.
- **Sensor Data Intelligence.** The renamed successor to IoT Intelligence uses machine and sensor signals, for example from sensors connected to Azure IoT Hub, in six scenarios: asset downtime, asset maintenance, machine status, product quality, production auto report and production delays. It is a preview feature and not meant for production use.
- **Supplier Communications Agent.** This production-ready preview drafts or sends reminder emails about unconfirmed or late purchase orders and reads vendor emails, matches their content to purchase order fields and flags the changes for review. Its use incurs Copilot Studio message charges.

My recommendation: Treat both previews as pilots on one site or one buyer team. Keep the human review step on agent emails until you trust the matching.

If you connect shop-floor systems as well, read [how to integrate MES with ERP](https://www.m365.fm/community/u/mirko-p/blog/how-to-integrate-mes-with-erp/) before you decide which system owns which data.

## Supply Chain Management vs. Business Central: which one fits?

Microsoft positions [Business Central](https://www.m365.fm/entity/dynamics-365-business-central/) for small and mid-sized organizations. It covers sales, finance, manufacturing, inventory and warehousing in one app. In my experience, Supply Chain Management is the better fit once planning, warehouse or production rules get complex.

| Situation | Better starting point |
|---|---|
| One or two sites, standard purchasing and stock | Business Central |
| Several warehouses with directed, scanner-based work | Supply Chain Management |
| Process manufacturing with formulas and co-products | Supply Chain Management |
| Mixed discrete, process and lean production | Supply Chain Management |
| Maintenance of production assets in the ERP | Supply Chain Management |
| Small team without dedicated planners | Business Central |

In short, choose Supply Chain Management when the planning and warehouse rules are the reason you need an ERP. Choose Business Central when the main goal is one connected system for finance and operations in a smaller company. The [smart factory ERP integration guide](https://www.m365.fm/community/u/mirko-p/blog/smart-factory-software-erp-integration-guide/) covers the shop-floor side of that decision.

## Sources

- [Dynamics 365 Supply Chain Management documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/)
- [Production process overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/production-control/production-process-overview)
- [Master planning overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/master-planning/master-planning-home-page)
- [Procurement and sourcing overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/procurement-sourcing-overview)
- [Warehouse management overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/warehouse-management-overview)
- [Inventory Visibility add-in overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/inventory/inventory-visibility)
- [Delivery date control and ATP calculations (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/sales-marketing/delivery-dates-available-promise-calculations)
- [Sensor Data Intelligence (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/sensor-data-intelligence/sdi-home-page)
- [Supplier Communications Agent overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/supplier-com-agent-overview)
- [Business intelligence and reporting (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/analytics/bi-reporting-home-page)
- [Business Central documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/business-central/)
