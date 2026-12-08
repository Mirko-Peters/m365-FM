---
title: "Dynamics 365 Asset Management Explained: How It Works"
summary: "Dynamics 365 Asset Management is the maintenance module in Supply Chain Management: assets, functional locations, maintenance plans and work orders explained."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-asset-management, dynamics-365-supply-chain-management, predictive-maintenance, total-productive-maintenance]
video: DfWvXDmheKY
video_title: "Dynamics 365 Asset Management Explained: Maintenance Made Easy"
video_date: 2026-10-17
keypoints:
  - "Dynamics 365 Asset Management is an advanced module in Dynamics 365 Supply Chain Management for managing assets and maintenance jobs."
  - "An asset is any equipment, such as a machine or machine part, that requires maintenance, service or repair."
  - "Functional locations form a hierarchy. Asset costs follow the functional location where the asset is currently installed, including its financial dimensions."
  - "Maintenance plan lines are either time-based or counter-based, and a plan can mix both types."
  - "Work orders can be created manually, from maintenance requests, from the maintenance schedule, or automatically from plans and rounds with Auto create."
  - "Work order lifecycle states such as Created, Scheduled, In progress and Ended are configurable and grouped in lifecycle models."
faq:
  - q: "Do I need a separate license for Dynamics 365 Asset Management?"
    a: "Asset Management is a module of Dynamics 365 Supply Chain Management, so the Supply Chain Management license is the starting point. For the mobile app, Microsoft lists a Dynamics 365 Team Members license for filing maintenance requests and a Dynamics 365 Operations – Activity license for processing work orders. Check the current Dynamics 365 Licensing Guide, because Microsoft notes that terms can change."
  - q: "Is there a mobile app for maintenance technicians?"
    a: "Yes. Technicians can search assigned work orders, record progress, update checklists, register time and materials and add notes. Microsoft has released the Asset Management mobile app as an open-source sample on GitHub that you can customize, so plan who in your team owns and maintains that app."
  - q: "Can machine running hours update counters without manual entry?"
    a: "Yes, if the asset is related to a production resource. The periodic job Update asset counters reads production registrations and updates counters based on production hours or production quantity. Manual counter registrations remain possible for the same counter types."
  - q: "What happens to costs when an asset moves to another plant?"
    a: "When you install an asset on a new functional location, it automatically uses that location's financial dimensions. Repair costs posted after the move land on the new location, so reports show which plant or department actually carries the maintenance spend."
  - q: "Can a maintenance request trigger a work order automatically?"
    a: "No. A maintenance request is a note telling a planner that an asset might need work. It does not create a work order by itself. If the planner judges it valid, the Work order button on the request creates the work order."
---

Dynamics 365 Asset Management is the maintenance module of Dynamics 365 Supply Chain Management. It keeps one record per machine, vehicle or piece of production equipment, places it in a hierarchy of functional locations, plans preventive work by time or counters, and runs every repair as a work order that collects labor, parts and costs against the asset.

The module is built for physical equipment with downtime risk. It is not a tool for tracking laptops or software licenses. Below are the building blocks, how they connect and where teams usually go wrong.

## What is Dynamics 365 Asset Management used for?

Microsoft describes Asset Management as an advanced module for managing assets and maintenance jobs, used to service equipment such as machines, production equipment and vehicles across many industries. In practice, its value comes from replacing spreadsheets, paper service sheets and technician memory with one shared history per asset.

A typical breakdown touches maintenance, operations, purchasing and finance at once. Each group usually keeps its own part of the story. Asset Management gives them one record to work from. The module also integrates with other finance and operations apps, for example with procurement and with project management and accounting.

## What are assets and functional locations?

An **asset** is any equipment, such as a machine or machine part, that requires maintenance, service or repair. A **functional location** is the place where an asset does its job, structured as a hierarchy with sublocations.

Think of a plant, a packing area inside it and a conveyor line inside that area. The conveyor's motor is the asset installed on the line's functional location. Microsoft notes that the location structure is static, while assets move: you can install an asset on a different functional location when needed.

The asset record holds more than a name. From the asset page you reach its documents, attributes, spare parts, asset BOM, event history, lifecycle state log, faults, condition assessments, work orders, cost control and asset KPIs.

The cost rule matters most for finance: **asset costs always follow the functional location where the asset is currently installed**. When an asset is installed on a new location, it automatically uses that location's financial dimensions.

My rule of thumb: design the functional location hierarchy before you load a single asset. Microsoft shows two patterns, one by geography and one by customer, depending on whether you maintain your own equipment or service customer equipment. Fixing the hierarchy later is painful.

## How does preventive maintenance work in Dynamics 365 Asset Management?

Preventive maintenance runs through **maintenance plans** and **maintenance rounds**. Scheduling them creates maintenance schedule lines, and lines with Auto create turn into work orders automatically.

A maintenance plan defines when a planned job is carried out on an asset. Each plan line is one of two types:

- **Time:** recurring work on a fixed interval, for example a monthly belt check.
- **Counter:** work based on asset counter registrations, for example every 1,000 running hours or 25,000 km, or when a temperature passes a threshold.

A plan can combine both. Counters can be filled manually or, for assets related to a production resource, automatically from production hours or production quantity through **Asset management > Periodic > Assets > Update asset counters**.

A **maintenance round** groups several assets that need the same job at regular intervals, such as lubrication or a safety inspection across a row of machines. That is the classic morning route through a packing area.

| Building block | Use it when | Creates |
|---|---|---|
| Maintenance plan, time line | The manufacturer gives a fixed interval | Schedule lines, optional auto work orders |
| Maintenance plan, counter line | Wear depends on usage (hours, km, quantity, temperature) | Schedule lines when the counter interval is reached |
| Maintenance round | Many assets need the same routine check | One scheduled job set across the assets |
| Maintenance request | Someone spots a possible problem | Nothing until a planner creates a work order |
| Manual work order | A breakdown or urgent repair | The work order directly |

My recommendation: start with counter lines on your most critical assets. Calendar intervals over-maintain lightly used machines and under-maintain ones that run around the clock.

Two settings help keep schedules clean. **Suppress overlapping maintenance jobs** deletes schedule entries that fall on the same date, so only the most comprehensive job is created. **Tolerance days** widen that window.

## How does a work order work in Dynamics 365 Asset Management?

A work order is the job ticket for maintenance. It holds one or more work order jobs, each tied to an asset, and it collects time, materials and other consumption so costs land on the right asset and project.

Work orders start in five ways: from maintenance plans and from maintenance rounds with Auto create, from the maintenance schedule, from a maintenance request, or manually. A **maintenance request** is only a note to a planner. It never creates a work order on its own.

Each work order moves through **lifecycle states** such as Created, Scheduled, In progress and Ended. These states are configurable under **Asset management > Setup > Work orders > Lifecycle states** and decide whether jobs can be added, scheduling is allowed or journals can be posted. States are grouped in lifecycle models, which attach to work order types such as Maintenance or Corrective.

Work orders also carry maintenance checklists and fault records. For parts, you can create a purchase order or purchase requisition directly from a work order job. A red exclamation-point symbol warns that delivery might be delayed compared with the work order's start date. Afterwards, **Cost control** compares budget with actual costs and **Hour control** compares forecasted with actual hours.

## Who needs Dynamics 365 Asset Management, and what doesn't it replace?

It fits organizations that already run Supply Chain Management and depend on machines, vehicles, production lines or building equipment: manufacturers, warehouses, transport and utilities.

It doesn't replace technicians, safety rules or judgment. A counter crossing a limit tells you something changed. A trained person still decides whether it's a worn bearing, a loose fitting or a sensor fault. If you're starting a maintenance program from scratch, pair the system with a method like [total productive maintenance](https://www.m365.fm/community/u/mirko-p/blog/total-productive-maintenance-first-90-days/). If you're connecting shop floor data to the ERP, read the [smart factory ERP integration guide](https://www.m365.fm/community/u/mirko-p/blog/smart-factory-software-erp-integration-guide/) first.

A practical check: if your technicians mainly repair customer-owned equipment at customer sites, check whether invoicing work orders through project management and accounting is enough or whether a dedicated service app fits better. Asset Management is strongest on equipment you operate yourself.

## Common pitfalls when rolling out Asset Management

- **Messy master data.** Duplicate assets or missing serial numbers break history and cost reports from day one.
- **Lifecycle models copied without thought.** Each state controls posting and scheduling, so test them with real jobs.
- **No closing discipline.** If technicians skip notes and consumption, the next person starts from zero and cost reports stay incomplete.
- **Too many plans at once.** Start with the [predictive maintenance](https://www.m365.fm/entity/predictive-maintenance/) candidates that cause the most downtime, then expand.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/overview/functional-locations-and-objects
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/objects/introduction-to-objects
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/preventive-and-reactive-maintenance/maintenance-plans
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/preventive-and-reactive-maintenance/maintenance-rounds
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/work-orders/automatic-update-of-asset-counters
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/work-orders/introduction-to-work-orders
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/setup-for-work-orders/work-order-lifecycle-states
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/manage-maintenance-requests/maintenance-request-overview
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/work-orders/procurement
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/asset-management/asset-management-mobile-app/asset-management-mobile-app-overview
