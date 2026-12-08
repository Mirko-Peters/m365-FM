---
title: "Load Planning in Dynamics 365: How to Build, Rate and Route Loads"
summary: "Load planning in Dynamics 365 Supply Chain Management: set up load templates, build loads in the load planning workbench, rate shop and route them to a carrier."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [dynamics-365-transportation-management, dynamics-365-supply-chain-management, dynamics-365-warehouse-management, dynamics-365-inventory-management, d365-finance-operations]
video: 9UO4UVNQlQA
video_title: "Mastering Load Planning in Dynamics 365 Supply Chain"
video_date: 2026-10-16
keypoints:
  - "A load groups order or shipment lines that travel together on one truck, trailer or container, and its load template sets the limits."
  - "Outbound loads are built in Transportation management > Planning > Outbound load planning workbench with Supply and demand > To new load."
  - "Rating and routing > Rate route workbench > Rate shop compares carrier options for the load. Assign applies the one you pick."
  - "The load building workbench proposes loads with the volume-based strategy and tries load templates in the order you list them."
  - "Release to warehouse in the outbound load planning workbench creates the shipments and, with automatic wave processing, the picking work for the planned load."
  - "Freight reconciliation later matches the carrier invoice against the freight bill within the tolerance set in the audit master."
faq:
  - q: "What is the difference between a load and a shipment in Dynamics 365?"
    a: "An outbound load is a set of shipments from a warehouse, usually tied to one vehicle such as a truck or container. When you release a load to the warehouse, the system groups its load lines into shipments and, with automatic wave processing, creates the work. Shipments aren't required for transportation planning, so you can plan from order lines directly."
  - q: "Can transfer orders and sales orders go on the same load?"
    a: "Yes. Transfer orders are part of the outbound scenario in transportation management and can be planned together with sales orders. The outbound load planning workbench has separate tabs for sales lines and transfer lines, and both can be added to the same load."
  - q: "Do I need route plans and hubs to rate a load?"
    a: "No. Microsoft Learn states that hubs, route plans and route guides aren't mandatory to rate and ship loads. They're mainly used when you have specific routing criteria or static routes, for example multi-stop routes. Without them, the rate route workbench still rate shops the carriers you set up."
  - q: "Can I use my own trucks instead of an external carrier?"
    a: "Yes. Transportation management supports your own fleet, with or without passing delivery charges to customers, and another legal entity acting as carrier. In the own-fleet case where charges are passed on, carrier invoice reconciliation isn't required. Transactions between legal entities must be handled manually, for example with a purchase order."
  - q: "How often does automatic freight matching run?"
    a: "The Match interval parameter in Transportation management parameters sets the schedule. When Automatically match and pay the freight invoice is turned on, Microsoft recommends a minimum interval of 120 seconds. With the parameter off but freight reconciliation enabled, you run the match and pay process manually."
---

Load planning in Dynamics 365 Supply Chain Management means grouping order or shipment lines into a load, a planned movement on one truck, trailer or container, checking it against a load template, and then rating and routing it to a carrier. You do this in the outbound or inbound load planning workbench in the Transportation management module.

## What do you need before you can plan loads in Dynamics 365?

You need an active shipping carrier with at least one carrier service, rating data for that carrier and a load template. The items and the warehouse you ship from must also be set up for transportation management, as in Microsoft's own walkthrough. A workable setup order:

1. **Engines and rating metadata.** In **Transportation management > Setup > Transportation management parameters**, select **Initialize base engine data**. Microsoft doesn't recommend building your own rating metadata for the shipped engines.
2. **Rate master.** In **Transportation management > Setup > Rating > Rate master**, pick the rating metadata ID and define the rate base, for example by weight breakpoints.
3. **Transportation mode.** Set up the modes you use (LTL, TL or parcel) under **Transportation management > Setup > Carriers > Mode**.
4. **Shipping carrier and services.** In **Transportation management > Setup > Carriers > Shipping carriers**, activate the carrier and carrier rating, assign the mode, link the rating profile and add at least one service.
5. **Load templates.** Covered in the next section.

Hubs, route plans and route guides are not required to rate and ship loads. Add them later if you have static routes or [multi-stop runs](https://learn.microsoft.com/en-us/dynamics365/supply-chain/transportation/plan-freight-transportation-routes-multiple-stops).

Start small: get one carrier, one service and one rate master working end to end in a test company before you model your full carrier network. Most early load planning problems turn out to be missing rating data, not workbench issues.

## How do you set up a load template?

Go to **Transportation management > Setup > Load building > Load template**, select **New**, and enter the template ID, equipment, dimensions and capacity limits. A load template describes one type of vehicle or container.

| Field | What it controls |
|---|---|
| Load height, width, depth | Physical dimensions of the load |
| Max. allowed load volume | Volume limit for all lines on the load |
| Max. allowed load weight | Weight limit for the goods |
| Maximum allowed gross weight | Limit including tare and loading weight (equipment plus goods) |
| Maximum number of freight pieces allowed | Piece count limit |
| Stack load on floor | Floor loading, stacked floor to ceiling and wall to wall |

My rule of thumb: create one template per equipment type you actually book (for example small van, 40-foot container, full trailer), not one per carrier. Planners pick a template when they create the load, so a short, clearly named list matters more than precision.

## How do you create a load in the outbound load planning workbench?

Open **Transportation management > Planning > Outbound load planning workbench**, select the order lines, then choose **Supply and demand > To new load** and pick a load template. The lines are now one load that warehouse and transport see the same way.

Step by step:

1. Open the workbench. It's also under **Warehouse management > Loads > Outbound load planning workbench**, and you can open it from the **Sales orders**, **Transfer orders** and **Outbound shipment orders** pages.
2. Choose the tab for the source, such as **Sales lines** or **Transfer lines**.
3. Mark the lines that should travel together.
4. On the Action Pane, open **Supply and demand** and select **To new load**.
5. In **Load template ID**, select the template and select **OK**.
6. Review the load in the lower section, then select **Release > Release to warehouse**. Because the lines are already on the load, release creates the shipments and, with automatic wave processing, the warehouse work.

Planning can start from orders or from shipments, and transfer orders can be planned together with sales orders. Loads you build manually this way can be released only from the outbound load planning workbench.

To keep the workbench usable, set up **Load planning filters** under the **Filters** tab, for example to show only fully reserved transfer order lines, and use **Set as default**.

## How do you rate and route a load?

With the load selected, choose **Rating and routing > Rate route workbench > Rate shop**, select the option you want in the list and select **Assign**. The rating behind the list comes from the carriers and rate masters you set up, and the planner, not the system, picks the option that fits the delivery promise. For static or multi-stop routes, route plans define the stops and route guides set which loads, equipment and limits apply to each route.

Worth doing early: give each rate master an owner and review it whenever a carrier contract changes, or outdated rates resurface as reconciliation differences.

## When should you use the load building workbench instead?

Use the load building workbench at **Transportation management > Planning > Load building workbench** when you want the system to propose loads from many lines instead of grouping them by hand. It suits recurring shipments and helps cut half-full loads.

| | Load planning workbench | Load building workbench |
|---|---|---|
| Who groups lines | Planner | System proposal, planner reviews |
| Template choice | One template per load | Sequence of templates, tried in order |
| Strategy | None | Volume-based (out of the box) |
| Result | Load created immediately | **Propose loads**, then **Create loads** |

The only strategy that ships is the volume-based load building strategy. It uses the height and weight maximums from the load template, or values you override. You create it under **Transportation management > Setup > Load building > Load building strategies**, and its parameters set the percentage of volume and weight capacity to use. On the **Load templates sequence** FastTab, list the smallest container first so the smallest suitable one is chosen. Fuller loads mean fewer trips, which is the transportation waste in [the 8 wastes of lean](https://www.m365.fm/community/u/mirko-p/blog/8-wastes-of-lean-downtime-examples/).

## How are inbound loads created?

Inbound loads can be built manually in **Warehouse management > Loads > Inbound load planning workbench** from purchase order or inbound shipment order lines, or created automatically. The automatic options sit in **Warehouse management > Setup > Warehouse management parameters** on the **Loads** tab: at purchase order entry, or at receiving in the Warehouse Management mobile app. Loads are also created when advanced shipping notices are imported.

A planned inbound load tells receiving what is due before the truck arrives. For warehouse-side setup, see [Dynamics 365 Warehouse Management](https://www.m365.fm/entity/dynamics-365-warehouse-management/).

## What happens after the load is planned?

When the load is confirmed, the rate engine calculates the rates and they go onto a freight bill. At ship confirm, freight charges are apportioned to the source documents as miscellaneous charges. When the carrier invoice arrives, freight reconciliation matches it against that freight bill.

To use it, go to **Transportation management > Setup > Transportation management parameters**, and on the **General** tab, **Freight reconciliation** FastTab, set **Enable freight reconciliation** to *Yes*. You then match manually on the **Freight bill and invoice matching** page, or turn on **Automatically match and pay the freight invoice** and set a **Match interval**. Automatic matching follows the freight bill type and the audit master, whose minimum and maximum tolerance levels decide whether a difference is accepted or blocked. On the **Vendor invoice** tab of the same page, **Write vendor invoice journal** creates a journal for differences between freight bill and invoice, and **Post journal** posts it after approval by the user in **Workflow user**.

## Related

- [Dynamics 365 Transportation Management](https://www.m365.fm/entity/dynamics-365-transportation-management/)
- [Dynamics 365 Supply Chain Management](https://www.m365.fm/entity/dynamics-365-supply-chain-management/)

## Sources

- [Plan loads and shipments by using the outbound load planning workbench (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/tasks/use-load-planning-workbench-plan-loads-shipments)
- [Load templates (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/transportation/tasks/load-template)
- [Load building workbench (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/transportation/tasks/load-building-workbench)
- [Release to warehouse process (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/release-to-warehouse-process)
- [Warehouse handling of outbound loads (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/outbound-load-handling)
- [Create or modify an inbound load (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/warehousing/create-or-modify-an-inbound-load)
- [Transportation management overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/transportation/transportation-management-overview)
- [Configure transportation management (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/configure-transportation-management-dyn365-supply-chain-mgmt/3-configuring)
- [Routing and transportation flows (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/configure-transportation-management-dyn365-supply-chain-mgmt/4-routing-flows)
- [Reconcile freight in transportation management (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/supply-chain/transportation/reconcile-freight-transportation-management)
