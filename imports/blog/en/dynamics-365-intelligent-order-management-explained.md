---
title: "Dynamics 365 Intelligent Order Management Explained"
summary: "Dynamics 365 Intelligent Order Management is a Dataverse app that routes orders from any channel through validation, sourcing, fulfillment and billing."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-intelligent-order-management, inventory-visibility, dataverse, power-automate, dynamics-365-supply-chain-management]
video: dyYbMg5VNm8
video_title: "Dynamics 365 Intelligent Order Management Explained in Plain English"
video_date: 2026-10-16
keypoints:
  - "Intelligent Order Management is built on Power Platform as a model-driven app, and its data lives in Microsoft Dataverse."
  - "Providers connect it to other systems. A provider bundles connections, actions, parameters and transformations, and you can customize one or build your own."
  - "Orchestration flows define the route of an order with actions such as Validate Order Header, Send to Fulfillment and Send to Invoice."
  - "A published orchestration flow can't be edited. You stop it, which makes it unpublished, edit it and publish it again."
  - "The Fulfillment and Returns Optimization provider picks fulfillment sources by minimizing straight-line distance within your constraints."
  - "The Intelligent Order Management license covers viewing its embedded Power BI dashboards, which you can't customize."
faq:
  - q: "Do I need Dynamics 365 Supply Chain Management to use Intelligent Order Management?"
    a: "No. Microsoft's Inventory Visibility documentation says the Intelligent Order Management version of the Inventory Visibility service is meant for companies that use IOM or don't run Supply Chain Management as their ERP. Its license is included in the Intelligent Order Management bundle. If you do run Supply Chain Management, Commerce or Finance, a Microsoft provider connects them."
  - q: "Can I try Intelligent Order Management before buying it?"
    a: "Yes. The trial lasts 30 days and can be extended once. It expires after 14 consecutive days without activity, and an expired trial can't be reactivated. Embedded Power BI dashboards aren't supported in trial environments, so judge reporting in a paid environment."
  - q: "How current is the data in the Intelligent Order Management dashboards?"
    a: "Dataverse data is synchronized to the managed data lake every four hours, and you can't change that interval. The dashboards are for longer-range trends, not for live order tracking. For real-time questions, look at the order records themselves."
  - q: "What happens if I delete a provider that an orchestration flow still uses?"
    a: "The dependent flows break. Microsoft's guidance is to remove the related steps from every orchestration flow before you delete the provider instance. Check all published and unpublished flows first."
  - q: "Can I pause order processing when a connected system is down?"
    a: "There is a preview feature to pause and resume orchestration flows, for example during provider connection downtime. It needs two settings in the Default solution: Enable orchestration pause and resume and Enable plugin triggers for step execution in a journey."
---

Dynamics 365 Intelligent Order Management (IOM) is a cloud app that takes orders from any sales channel and routes each one through validation, fulfillment sourcing, fulfillment and billing in the systems you already run. It doesn't sell, pick or ship anything itself. It coordinates the handoffs between your shop, inventory, warehouses, carriers and billing.

Microsoft describes it as a single point of order orchestration for orders "captured in a mix of channels and systems". The product is still maintained: the What's new page lists version 1.1.3442.2 from June 2026, and I found no retirement notice on Learn. This guide explains its building blocks and where their limits are.

## What is Dynamics 365 Intelligent Order Management built on?

Intelligent Order Management is built on Microsoft Power Platform as a model-driven app, and its data lives in [Microsoft Dataverse](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/). Microsoft hosts it in a data center region you choose.

The architecture has three parts:

- **Data pipeline:** moves data in and out and connects to upstream and downstream systems. Power Query Online transforms business documents.
- **Orchestration engine:** shows the business process visually and compiles it into Power Automate flows.
- **Insights:** feeds Power BI dashboards and AI Builder models.

Your team needs Power Platform skills, not a separate integration platform. If your people already build cloud flows, the [Power Automate basics](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/) carry over directly.

## What does Intelligent Order Management do, and what stays in other systems?

It decides what should happen next and sends the work to the right system. The specialist work stays where it is.

| Job | Intelligent Order Management | Connected system |
|---|---|---|
| Capture the order | Receives it through a provider | Web shop, POS, EDI, marketplace |
| Check the order | Validate Order Header, Validate Order Line | n/a |
| Choose where to ship from | Fulfillment and Returns Optimization or Assign Fulfillment Source | n/a |
| Track stock | Reads on-hand data from Inventory Visibility | Warehouse or ERP keeps its own records |
| Pick, pack, ship | Send to Fulfillment | Warehouse, 3PL, carrier |
| Bill | Send to Invoice | Billing or ERP |
| Report | Embedded Power BI dashboards | n/a |

My rule of thumb: if the problem is "every channel has its own routing logic", IOM fits. If the problem is "our warehouse process is bad", IOM won't fix it.

## How do providers connect Intelligent Order Management to other systems?

Providers are the constructs that connect Intelligent Order Management to external systems. A provider combines connections (managed in Power Automate), actions you can use in orchestration flows, parameters, and transformations that map data between the external service and IOM.

The provider catalog lists nine providers: Inventory Visibility Service, Intelligent Fulfillment Optimization, one for Dynamics 365 Supply Chain Management, Commerce and Finance, plus Orderful, BigCommerce, Avalara, ShipStation, Flexe and Uber Freight. If yours isn't there, you can customize an out-of-box provider or create a new one.

You activate a provider under **Providers > Library**, select it, choose **Activate Provider** and finish the wizard (connections, parameters, mapping, transformations). Each activation also needs a Dataverse connection.

**Pitfall:** don't assume your e-commerce platform has a ready provider. Check the catalog before the project starts, because a custom provider is real development work.

## How do orchestration flows route an order?

An orchestration flow is a visual map of the steps an order takes from capture to fulfillment and billing. Order orchestration is currently the only supported flow type.

You create one under **Orchestration > Flows > New**, choose **Order Orchestration** and add elements in the designer:

- **Actions:** Validate Order Header, Validate Order Line, Send to DOM, Assign Fulfillment Source, Send to Fulfillment, Send to Fulfillment – Dynamics 365 finance and operations apps, Send to Invoice, and Custom for your own steps.
- **Condition:** a Yes path if the previous step succeeded, a No path if it failed.
- **Splitter:** any number of paths, with a filter policy on the next action deciding which orders go where.
- **Condition-Merge and Splitter-Merge:** the same, but the paths must join again.

The publishing rules matter in daily operations. An unpublished flow doesn't run. A published flow runs when data arrives, but you can't edit it. To change it, you stop it (it becomes unpublished), edit it and publish again. You can run several published flows at once, but then you need filter policies so each order lands in the right one.

My recommendation: build every change in a second, unpublished flow, test it with sample orders, and only then swap it in. If you stop the live flow to edit it, it doesn't process orders in the meantime.

## How does fulfillment optimization choose where to ship from?

The Fulfillment and Returns Optimization provider selects fulfillment sources by minimizing distance while respecting your constraints. Sources can be warehouses, distribution centers, retail stores, drop-ship vendors and virtual sites.

It uses Azure Maps to geocode addresses, and the distance is straight-line, not driving distance. A strategy combines a source list, constraints and settings. You can keep several strategies, for example B2B orders from distribution centers only and B2C from all sources, but only one is the default. An alternate strategy takes over if the default finds no source.

The supported constraints are maximum distance, restrict partial fulfillment, limit warehouses per order, limit warehouses per order line, respect warehouse timings, maximum order lines and safety stock. Constraints are hard by default. A soft constraint only applies when it can be met. If no source qualifies, the order status becomes **Inventory not found**.

Two caveats: orders can be split by line unless you restrict partial fulfillment, and address data is shared with Azure Maps under its own terms, possibly outside your tenant's geography. Check that with your privacy team early.

## Where does inventory data come from?

Intelligent Order Management gets inventory data from the [Inventory Visibility](https://www.m365.fm/entity/inventory-visibility/) provider, a first-party service included with IOM. The service posts and tracks on-hand changes in real time across data sources and supports bulk or delta uploads, updates on shipment and receipt, and soft reservations. IOM currently supports up to two allocation groups.

## What do the Power BI dashboards show?

The embedded Power BI dashboards in Intelligent Order Management give longer-range insight into order and fulfillment data. The IOM license covers viewing them, and no extra setup is needed. You can't customize them, and the underlying data is synchronized to the managed data lake every four hours. Build custom reports on the Dataverse data instead.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/intelligent-order-management/welcome-to-iom
- https://learn.microsoft.com/en-us/dynamics365/intelligent-order-management/whats-new/whats-new-home-page
- https://learn.microsoft.com/en-us/dynamics365/intelligent-order-management/architecture
- https://learn.microsoft.com/en-us/dynamics365/intelligent-order-management/work-providers
- https://learn.microsoft.com/en-us/dynamics365/intelligent-order-management/provider-catalog
- https://learn.microsoft.com/en-us/dynamics365/intelligent-order-management/orchestration-flows
- https://learn.microsoft.com/en-us/dynamics365/intelligent-order-management/fulfillment-returns-optimization
- https://learn.microsoft.com/en-us/dynamics365/intelligent-order-management/set-up-inventory-visibility-provider
- https://learn.microsoft.com/en-us/dynamics365/intelligent-order-management/power-bi-dashboards
- https://learn.microsoft.com/en-us/dynamics365/intelligent-order-management/trial-faq
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/inventory/inventory-visibility
