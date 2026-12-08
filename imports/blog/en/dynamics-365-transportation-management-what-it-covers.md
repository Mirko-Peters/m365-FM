---
title: "Dynamics 365 Transportation Management: What It Covers"
summary: "Dynamics 365 Transportation Management plans inbound, outbound and transfer loads, rates and routes them by carrier and checks carrier invoices in one module."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-transportation-management, dynamics-365-supply-chain-management, dynamics-365-warehouse-management, d365-finance-operations]
video: 31FPSVK0QQ8
video_title: "Master Load Planning in Dynamics 365 Supply Chain Management"
video_date: 2026-10-16
keypoints:
  - "Transportation management is a module of Dynamics 365 Supply Chain Management for planning inbound and outbound transport, routes and carrier rates."
  - "Planning can start from orders or from shipments. Transfer orders belong to the outbound scenario and can be planned together with sales orders."
  - "The module works with external carriers, your own fleet, or another legal entity treated as a shipping carrier."
  - "Rates come from rate masters, rating metadata and rate engines that you set up and maintain per carrier."
  - "The standard load building strategy is volume-based. Custom strategies need a new class in the Application Object Tree."
  - "Freight reconciliation matches carrier invoices against system-generated freight bills within the tolerances set in the audit master."
faq:
  - q: "Can I change how the system builds loads?"
    a: "Partly. The standard volume-based strategy uses the maximum height and weight from the load template, and you can override those values. Any other logic, for example grouping by delivery window, needs a custom load building strategy, which Microsoft says you add by creating a new class in the Application Object Tree."
  - q: "Can Transportation management send transport tenders to carriers electronically?"
    a: "Yes, within limits. On the shipping carrier record, the transportation tender type is Manual or EDI. With EDI, tender details are updated through Electronic Data Interchange, and carrier status codes can be mapped to transportation status master codes."
  - q: "What happens to freight costs when the load ships?"
    a: "When a load is confirmed, the rate engine's result goes onto a freight bill. The carrier invoice is later matched against that freight bill."
  - q: "Is Transportation management available in Business Central?"
    a: "Microsoft documents Transportation management as part of Dynamics 365 Supply Chain Management, and the setup paths, load templates and rate engines described here belong to that product. If you run Business Central and need load planning with carrier rating, check the AppSource offers for your region or plan a separate transport system."
  - q: "Do I need hubs and route guides before I can ship?"
    a: "No. Microsoft states that hubs, route plans and route guides are optional. You need them for specific routing criteria or static routes, such as multimodal transport. Loads can be rated and shipped without them."
---

Dynamics 365 Transportation Management is the module in Dynamics 365 Supply Chain Management that plans how goods move into, out of and between your sites. It groups orders into loads, finds the fastest route or the cheapest rate for a shipment, and checks carrier invoices against the freight cost the system expected.

The value is not the truck booking itself. It is that sales, purchasing, the warehouse and finance look at the same planned movement instead of four spreadsheets.

## What is Dynamics 365 Transportation Management?

Dynamics 365 Transportation Management is a planning and costing module for inbound and outbound orders. It works with your own transportation or with vendors, and it finds routing solutions, for example the fastest route or the least expensive rate for a shipment.

What the module covers at a glance:

| Area | What it covers | Where to read more |
|---|---|---|
| Scenarios | Inbound, outbound and transfer orders, planned by order or by shipment | Transport scenarios |
| Rating and routing | Rate masters, rating profiles, rate engines, route plans and route guides | Rates and routes |
| Load building | Manual load planning and the volume-based load building strategy | Load building |
| Freight reconciliation | Freight bills matched against carrier invoices within audit master tolerances | Freight reconciliation |
| Carrier connections | Manual or EDI tenders, status codes, small parcel shipping | What it does not do |

Four terms carry the whole module:

- **Load:** the record of one planned movement of goods, usually one truck, trailer or container. A load can combine several shipments.
- **Load template:** a reusable set of limits for one equipment type: height, width, depth, maximum volume, weight, gross weight and freight pieces.
- **Shipping carrier:** the company that moves the goods, with one or more carrier services such as ground or next-day air.
- **Freight bill:** the expected transport cost the system creates when a load is confirmed. Later it is matched against the carrier invoice.

## Which transport scenarios does Dynamics 365 Transportation Management support?

It supports inbound, outbound and transfer movements, carried by external carriers, your own fleet or another legal entity. Planning can be based on orders or on the shipments created from them.

**Inbound** starts with a purchase order: when you arrange transport from a vendor yourself, you plan the transport and the receipt of the inbound load. **Outbound** starts with a sales order and ships items from a warehouse to a customer. **Transfer orders** move stock between your own sites. Microsoft treats them as part of the outbound scenario, so they can be planned together with sales orders.

The carrier setup changes how much of the module you need:

| Who moves the goods | What Transportation management does | Setup effort |
|---|---|---|
| External logistics provider | Inbound and outbound planning, rating, routing, freight reconciliation | Full |
| Own fleet, charges passed to customers | Calculates transport charges for customers. Carrier invoice reconciliation isn't required | Medium |
| Own fleet, transport included in product price | Rates help you adjust sales prices. Many settings aren't required | Low |
| Another legal entity of your company | Treated like any shipping carrier. Transactions between entities are handled manually, for example with a purchase order | Full, plus manual intercompany steps |

My rule of thumb: decide which row you are in before the first workshop. An own-fleet company that skips freight reconciliation saves a large part of the setup.

## How does Dynamics 365 Transportation Management calculate rates and routes?

Rates come from data you maintain, not from a live price feed. Rating metadata defines the lookup criteria, such as postal code and carrier service. A rate master holds the rate bases and breakpoints, for example by weight. A rating profile links it all to a shipping carrier.

Rate engines do the calculation from criteria such as distance or regional zones. You generate the base data for the shipped engines with **Initialize base engine data** in **Transportation management > Setup > Transportation management parameters**. Microsoft advises against creating your own rating metadata for existing engines, because it is error-prone and can cause engine failures.

For the comparison, planners use **Transportation management > Planning > Rate route workbench**. Route guides are available there, and loads can be matched to routes manually or automatically. The rates come from the rate shop configurations and rating profiles you set up for each carrier.

Routes need more setup only when you have fixed patterns. Hubs, route plans and route guides are optional. A route guide combines route plans with equipment, customers, hubs and weight or volume limits for a time frame. You need them for static routes or multimodal transport, where one contract uses at least two transport modes.

My recommendation: give every rate master a named owner and a review date tied to the carrier contract. In my experience, outdated rates are the most common cause of freight differences later.

## How does load building work in Transportation management?

Loads are built manually in the load planning workbenches or proposed by the load building workbench. The standard strategy that ships with the product is the **volume-based load building strategy**. It uses the maximum height and weight from the load template, and you can override these values with new ones. If you need other logic, such as grouping by delivery window, Microsoft's documented path is a custom strategy class in the Application Object Tree, which means development work.

Fuller loads mean fewer trips, which cuts the transportation waste in [the 8 wastes of lean](https://www.m365.fm/community/u/mirko-p/blog/8-wastes-of-lean-downtime-examples/).

## How does freight reconciliation work?

Freight reconciliation compares the system-generated freight bill with the actual carrier invoice. Differences are assigned to reconciliation reason codes, which define the accounts the variance is posted to. If you turn on **Write vendor invoice journal**, the system creates an invoice journal for those differences.

You turn it on in **Transportation management parameters**, on the **General** tab, **Freight reconciliation** FastTab. The **Audit master** sets minimum and maximum tolerance levels. Differences inside the tolerance go to overpayment or underpayment reason codes, while differences outside it prevent automatic reconciliation, and those invoices must be processed manually. Matching can run manually from the load planning workbench or automatically on a schedule. With automatic matching, Microsoft recommends a match interval of at least 120 seconds.

If freight reconciliation is disabled, no freight bills are generated. Decide this early, because it changes what finance sees for every shipment.

## What does Dynamics 365 Transportation Management not do?

It is a planning and costing module, not a parcel tracking site or a carrier marketplace. Carrier connections exist, but each one needs integration work:

- **Tenders:** the transportation tender type is **Manual** or **EDI**.
- **Status:** carrier status codes can be mapped to **transportation status master** codes to track the status of a load, shipment or container. Microsoft notes that these statuses can only be updated through data integration, not manually in the user interface.
- **Small parcel shipping (SPS):** for parcel shipments, Supply Chain Management can send a packed container to a carrier API and receive a shipping label, rate and tracking number back. Microsoft states that Supply Chain Management doesn't include any rate engines for this. You must obtain or create one, and Microsoft provides only a demo rate engine for testing.

In my experience, three needs usually go beyond what the standard module delivers out of the box:

1. **Live rate shopping across many carriers.** Microsoft documents SPS as returning one shipping rate from the carrier for a packed container. A side-by-side comparison of live API rates from several carriers isn't described.
2. **A tracking portal for customers.** Status codes and tracking numbers arrive only through an integration, and Microsoft doesn't describe a tracking user interface.
3. **High-volume freight auditing** with rules beyond tolerance levels and reason codes.

For those, companies typically add a carrier integration or a separate transport system and keep Supply Chain Management as the system of record for loads and freight bills.

## Who should use Dynamics 365 Transportation Management?

Companies on [Dynamics 365 Supply Chain Management](https://www.m365.fm/entity/dynamics-365-supply-chain-management/) that ship regular lanes with known carriers get the most out of it: rates are stable, loads repeat, and the link to [warehouse work](https://www.m365.fm/entity/dynamics-365-warehouse-management/) and finance removes manual handoffs. Start with one carrier, one service, one rate master and one load template, run a load from order to reconciled invoice, and only then model the full network.

## Sources

- [Transportation management overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/transportation/transportation-management-overview)
- [Configure transportation management (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/configure-transportation-management-dyn365-supply-chain-mgmt/3-configuring)
- [Routing and transportation flows (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/configure-transportation-management-dyn365-supply-chain-mgmt/4-routing-flows)
- [Reconcile freight in transportation management (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/transportation/reconcile-freight-transportation-management)
- [Transportation management statuses (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/transportation/transportation-management-status)
- [Small parcel shipping (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/small-parcel-shipping)
