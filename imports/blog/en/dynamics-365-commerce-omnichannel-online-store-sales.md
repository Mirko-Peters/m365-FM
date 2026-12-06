---
title: "Dynamics 365 Commerce Omnichannel: Connect Online and Store Sales"
summary: "Dynamics 365 Commerce omnichannel runs web shop and stores on one engine with shared prices, stock and orders, so customers buy, pick up or return anywhere."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-commerce, store-commerce-app, commerce-scale-unit, headless-commerce, retail, dynamics-365-supply-chain-management]
video: 9vaLqlAyut8
video_title: "How to Connect Online & In-Store Sales with Dynamics 365"
video_date: 2026-10-28
keypoints:
  - "Dynamics 365 Commerce connects stores, e-commerce and back office through Commerce headquarters and the Commerce Scale Unit, which hosts the headless commerce engine."
  - "The headless commerce engine powers all native Commerce channels, including in-store and e-commerce, and is the single integration point for partner channels."
  - "Customer orders in POS cover ship to home, pickup later, and pickup at a different store. Orders created online or in a store can be recalled in POS."
  - "With the Unified return processing experience, now mandatory, POS can return invoiced pickup and ship-to-home customer orders, not only cash-and-carry sales."
  - "Distributed order management (DOM) picks fulfillment sources with distance, cost factors and constraints such as inventory, and reassigns rejected store lines."
  - "Microsoft deprecated Modern POS and the Retail hybrid apps in October 2023 and recommends Store Commerce or Store Commerce for web for all new deployments."
  - "Stock figures shown in POS and online during the operational day are near-real-time estimates, not exact counts."
faq:
  - q: "Can a store return an order that was bought online in Dynamics 365 Commerce?"
    a: "Yes. With the Unified return processing experience for POS, the Return transaction operation also handles invoiced customer orders such as pickup or ship-to-home orders. Staff can search by receipt ID, order number, channel reference ID or invoice ID. The feature is now enabled automatically and is mandatory."
  - q: "Does the Store Commerce app work when the store loses internet?"
    a: "Only in the in-app deployment. Installed with the offline option and a local SQL Server, Store Commerce uses a local database and the locally deployed commerce runtime when it can't reach the Commerce Scale Unit. The hybrid deployment, which renders the cloud POS, doesn't support offline mode."
  - q: "Why does the stock shown online differ from the shelf during the day?"
    a: "Commerce calculates channel-side inventory from the last known headquarters baseline plus recent store and online sales, returns and fulfillment. Microsoft states these values are estimates during the operational day and that differences are expected. Audit stock after channel operations stop and all transactions are synced."
  - q: "Do I need Dynamics 365 Commerce for a B2B ordering portal?"
    a: "Not necessarily, but it's an option. The headless commerce engine in the Commerce Scale Unit is the single integration point for partner channel solutions, and Commerce supports dedicated B2B e-commerce sites with B2B-specific modules and settings. If you already sell to consumers through Commerce, a B2B channel reuses the same product, price and order rules."
---

Dynamics 365 Commerce omnichannel means your web shop, stores and call center sell from one shared engine instead of separate systems. Products, prices, promotions, stock and orders live in Commerce headquarters, and stores and the online shop ask the same Commerce Scale Unit for answers. That's why a customer can buy online, pick up in one store and return in another without anyone switching systems.

## What is Dynamics 365 Commerce?

[Dynamics 365 Commerce](https://www.m365.fm/entity/dynamics-365-commerce/) is Microsoft's retail application that combines back office, point of sale, e-commerce and order management on one platform. Microsoft describes its goal as unified, personalized buying experiences for customers and partners.

It is not a website builder and not just a cash register. It has four main building blocks:

| Component | What it does | Who uses it |
|---|---|---|
| Commerce headquarters | Back office for products, employees, prices, discounts and business processes | Merchandisers, finance, IT |
| Commerce Scale Unit (CSU) | Hosts the headless commerce engine with all selling logic | Every channel, through APIs |
| Store Commerce app | Point of sale for frontline workers on desktop, tablet and phone | Cashiers, sales associates, store managers |
| E-commerce storefront | Customer-facing website, built on React with server-side and client-side rendering | Online shoppers, content editors in site builder |

Commerce works closely with Supply Chain Management for products, inventory and warehouses, and with Finance for the accounting side.

## How does Dynamics 365 Commerce connect online and in-store sales?

Through the headless commerce engine. Microsoft states that it "powers all native Dynamics 365 Commerce channels, including in-store and e-commerce channels" and is "the single integration point for partner channel solutions."

Headless means the logic is separated from the screen. The storefront, the Store Commerce app or a custom mobile app sends a request (what does this cost, is it available, create this order), and the [Commerce Scale Unit](https://www.m365.fm/entity/commerce-scale-unit/) applies the same pricing, discount and order rules before it answers. A new channel connects to the existing engine instead of rebuilding price and stock logic.

Commerce also shares data through Dataverse, which Microsoft describes as the unified data store for business applications such as Dynamics 365 Sales, Dynamics 365 Customer Service and Commerce. If Dataverse is new to you, start with [what Microsoft Dataverse is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## Which omnichannel scenarios does Dynamics 365 Commerce support?

The core scenarios are buy online and pick up in store, ship from store, endless aisle ordering in the store, and returns in any store. They all run on customer orders.

| Scenario | What the customer does | What Commerce uses |
|---|---|---|
| Buy online, pick up in store | Orders on the website, collects in a store | Customer order with pickup, order fulfillment in POS |
| Ship from store | Orders online, a store sends the parcel | Store fulfillment, DOM for source selection |
| Endless aisle | Orders an out-of-stock item at the counter | POS customer order with ship or pickup lines |
| Return anywhere | Brings an online order back to a store | Unified return processing in POS |

Microsoft defines customer orders as sales "where shoppers want to pick up products on a later date, pick up products from a different location, or have items shipped to them." In POS, workers use **Ship selected products**, **Pick up selected products** or **Carry out selected products** on cart lines. Orders created in either the online or store channel can be recalled and edited in POS, although fully invoiced orders can't be edited there.

**Endless aisle in practice:** a shoe is sold out in the store. The associate adds it to the cart, sets the lines to ship to the customer's home or to pick up in another store, and takes payment. The shelf no longer limits what the store can sell.

**Store fulfillment:** the order fulfillment operation (Operation ID 928) shows only orders that are picked up in or shipped from the current store. Workers accept, pick, pack, ship or hand over lines there. Store pickup orders never need acceptance. Rejecting a line (only possible before it is picked or packed) sends it back for reassignment to another store or warehouse.

My recommendation: use asynchronous customer order creation. Microsoft calls it much more performant than synchronous mode. POS completes the sale immediately with a confirmation number, and the order appears in headquarters a few minutes later, after the P-0001 and Synchronize orders jobs run.

## Can customers return online orders in a store?

Yes. From Commerce 10.0.20 on, the **Unified return processing experience for POS** lets the Return transaction operation handle invoiced customer orders such as pickup or ship-to-home orders. Microsoft now enables it automatically and marks it mandatory.

Staff find the original order by receipt ID, order number, channel reference ID (also known as the order confirmation ID) or invoice ID. Returns are written to headquarters as sales orders with negative lines. If the original payment was a card, the refund can go back to that card through the stored payment token, depending on processor and configuration.

One trap: the **Return product** operation doesn't validate against an original transaction and accepts any product. Microsoft recommends limiting it to authorized users or requiring a manager override. My rule of thumb: give cashiers Return transaction, give managers Return product.

## How does distributed order management decide where an order ships from?

Distributed order management (DOM) is Commerce's fulfillment optimizer. It weighs the distance between sources and destination, cost factors you define as objectives, and constraints such as inventory at fulfillment nodes, using mixed integer programming.

You can define several DOM profiles for different business types or customer segments. When a store rejects a line and DOM is enabled, the rejected line is reassigned automatically. Without DOM, someone routes orders by hand, and that's where omnichannel promises usually break first.

## How accurate is stock across channels?

Near real time, not exact. Commerce takes the last known headquarters inventory as a baseline and adds channel-side changes: cash-and-carry sales, customer orders in store or online, returns, and store fulfillment.

Microsoft states plainly that on-hand values in POS, the e-commerce inventory APIs and headquarters "might not be 100 percent accurate in real time" and that differences during the day are expected. My recommendation: keep a safety buffer on low-stock items before you show them as available for pickup, and run stock audits after the day's transactions have synced.

## Which store setup do you need: cloud or self-hosted?

Use cloud Commerce Scale Units by default and add a self-hosted CSU only for stores with unreliable connectivity. A single environment can mix both.

| Decision | Option | Trade-off |
|---|---|---|
| Scale unit | Cloud CSU | Microsoft manages it; each CSU can serve several channels and legal entities |
| Scale unit | Self-hosted CSU | Same logic inside the store, but more monitoring and update work for you |
| POS deployment | Store Commerce in-app | Supports offline mode with a local database |
| POS deployment | Store Commerce hybrid or for web | Renders Cloud POS from the CSU, no offline mode |

Store Commerce runs on Windows, iOS, Android and macOS according to Microsoft's architecture overview. The Windows app isn't supported on ARM processors. Microsoft deprecated Modern POS and the Retail hybrid apps in October 2023, so new projects should start on Store Commerce or Store Commerce for web.

## Who should use Dynamics 365 Commerce?

Retailers with physical stores and an online shop, and manufacturers or distributors that want a self-service ordering channel for business buyers, benefit most. The deciding factor isn't the number of stores but whether channels must share prices, stock and orders.

Commerce does not replace store staff, warehouse teams or merchandisers. If your main problem is product data quality, fix that in Supply Chain Management first, because every channel inherits it.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/commerce/
- https://learn.microsoft.com/en-us/dynamics365/commerce/commerce-architecture
- https://learn.microsoft.com/en-us/dynamics365/commerce/dev-itpro/store-commerce
- https://learn.microsoft.com/en-us/dynamics365/commerce/customer-orders-overview
- https://learn.microsoft.com/en-us/dynamics365/commerce/order-fulfillment-overview
- https://learn.microsoft.com/en-us/dynamics365/commerce/pos-returns
- https://learn.microsoft.com/en-us/dynamics365/commerce/dom
- https://learn.microsoft.com/en-us/dynamics365/commerce/calculated-inventory-retail-channels
- https://learn.microsoft.com/en-us/dynamics365/commerce/b2b/set-up-b2b-site
