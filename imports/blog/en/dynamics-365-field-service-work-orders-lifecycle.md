---
title: "Dynamics 365 Field Service Work Orders: Lifecycle Guide"
summary: "Dynamics 365 Field Service work orders move from Unscheduled to Posted. How to create, schedule, complete and invoice them, plus the setup traps to avoid."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [dynamics-365-field-service, dynamics-365, dynamics-365-customer-service, dataverse]
video: DsKSdaDlqoY
video_title: "Dynamics 365 Field Service: How to Manage Work Orders Like a Pro"
video_date: 2026-12-04
keypoints:
  - "A work order in Dynamics 365 Field Service is the single record for one on-site job: customer, location, tasks, products, services and status."
  - "Work order system statuses are Unscheduled, Scheduled, In Progress, Completed, Posted and Canceled. Microsoft says not to change these option set values."
  - "Creating a booking sets the work order to Scheduled. Setting the booking to Traveling sets the work order to In Progress."
  - "Posted is set by a back-office worker after review and triggers invoices and actuals, depending on Field Service Settings."
  - "Incident types are reusable templates that add service tasks, products, services, characteristics and an estimated duration to a work order."
  - "The new Field Service mobile experience doesn't support working offline, so check which app your technicians use before rollout."
faq:
  - q: "What is the difference between a work order status and a booking status?"
    a: "The work order status describes the whole job, while the booking status describes one technician's visit. Work orders and bookings have independent lifecycles, but booking changes update the work order. With several bookings on one work order, the work order status depends on all of them."
  - q: "Can I add my own work order statuses?"
    a: "Not to the system status field. Microsoft says not to add, remove or edit the system status option set values. Use Work Order Substatus records for finer stages you define yourself, such as waiting for parts, or edit the labels if you must."
  - q: "Why didn't my work order create an invoice?"
    a: "Invoices are generated when the work order is set to Posted, and only for used work order products and services. Invoice and actual creation also depend on the configuration in Field Service Settings. A work order that stays at Completed creates no invoice."
  - q: "Do I need an incident type on every work order?"
    a: "No, the incident type is optional. Without a service task or incident type, the system uses the default booking duration as the estimated duration. For repeat jobs, an incident type saves typing and gives schedulers the skills and duration they need."
  - q: "Can a technician update work orders without signal?"
    a: "Yes, in the Field Service mobile app with an offline profile configured by an administrator. Data syncs automatically when the device reconnects. The new mobile experience doesn't support offline work, so plan for that if your crews work in basements or rural sites."
---

Dynamics 365 Field Service work orders follow a default lifecycle: a work order is created as Unscheduled, becomes Scheduled when a booking exists, In Progress when the technician starts traveling, Completed when all bookings are finished, and Posted when the back office reviews it and starts billing. Each step updates the same record, so the office always sees the current state of every job.

This guide explains each stage, which settings drive it, and where projects usually go wrong.

## What is a work order in Dynamics 365 Field Service?

A work order is the record that describes one piece of on-site work. It holds the service account, work order type, price list, location, tasks, products, services and status, so the dispatcher, the technician and the billing team all work from the same facts.

Field Service works alongside [Dynamics 365 Customer Service](https://www.m365.fm/entity/dynamics-365-customer-service/): a service agent records the problem in a case, and Field Service takes over when fixing it needs a visit. You can create a work order directly from a case, so nobody retypes the customer details.

## How do you create a work order in Field Service?

You create a work order from the work order form, the Get Started page, a case, an agreement, an opportunity, Power Automate or the Dataverse Web API. At a minimum, Microsoft lists these required fields:

- **Service Account**, if the selected work order type requires one
- **Work Order Type**
- **System Status**, set to Unscheduled
- **Price List**
- **Taxable**, if taxes are enabled

The service account supplies defaults such as service address, billing account, price list, tax settings and service territory. The work order location comes from a manually entered service address first, then the functional location, then the account address.

**Agreements** cover planned maintenance. Microsoft describes them as records that automatically generate work orders and invoices with predefined details, frequencies and date ranges. One recurrence creates one work order; multiple booking setups with different recurrences create multiple work orders.

## What are incident types and why should you use them?

An incident type is a reusable template for a common job. Applying it fills the work order with products, services, service tasks, characteristics and an estimated duration. Characteristics are the skills a technician needs, and they help schedulers find the right person.

You can add several incident types to one work order, for example when one machine has two faults. Each one adds to the duration, service tasks, products, services and characteristics. If a work order has no incident type or service task, its estimated duration is the default booking duration.

My rule of thumb: build an incident type for every job your team does more than a few times a month. Without one, durations are guesses and the schedule board can't match skills.

## What are the Dynamics 365 Field Service work order statuses?

Work orders have six system statuses, and bookings have their own statuses that drive them. The table shows the default flow from Microsoft Learn.

| Stage | Work order system status | What triggers it |
|---|---|---|
| Created | Unscheduled | Default for a new work order |
| Booked | Scheduled | A booking is created (booking status Scheduled) |
| On the way | In Progress | Booking status changes to Traveling |
| On site | In Progress | Booking status In Progress |
| Work done | Completed | All related bookings are completed or canceled |
| Billed | Posted | A back-office worker reviews and posts the work order |
| Stopped | Canceled | The work order itself is canceled |

Microsoft training content and the agreements article use longer labels, such as Open-Completed and Closed-Posted, for the same statuses. In the status mapping table, a canceled booking maps to Unscheduled, so canceling a visit doesn't cancel the work order.

Microsoft says not to add, remove or edit the system status values. Use **Work Order Substatus** records for finer stages, for example a waiting-for-parts step you define yourself. Booking statuses, in contrast, are ordinary records you can modify.

The **Status completes work order** setting on a booking status decides whether that booking status marks the work order as Completed. If it's off, the status mapping table applies instead.

## How do you schedule and dispatch work orders?

Dispatchers schedule work orders on the schedule board, which shows resource availability, bookings and unscheduled requirements. There are three ways to place a job:

1. **Manual booking or drag and drop** onto a technician's timeline.
2. **Find availability**, which opens the schedule assistant and lists available and matching resources.
3. **Resource Scheduling Optimization**, an add-on that suggests or books resources and can optimize a single resource's schedule.

Microsoft also offers the **Scheduling Operations Agent** in preview. It optimizes the schedules of one or more technicians. In interactive mode, a dispatcher selects up to five resources and reviews a suggested schedule before applying it. The agent never moves bookings marked Do Not Move. As a preview feature, it isn't meant for production use.

My recommendation: start with the schedule assistant and clean characteristics before you buy optimization. An optimizer can't fix missing skill data.

## What happens when the technician completes the work?

The technician updates the booking status in the mobile app, works through service tasks, and records used products and services. When all bookings are done, the work order becomes Completed.

At Completed, any work order product with **Convert to Customer Asset** set to Yes becomes a customer asset linked to the service account. Customer assets keep the service history of past and present work orders, and functional locations record where the asset sits, such as building, floor or room.

Plan for offline work. The Field Service mobile app downloads data defined in an offline profile and syncs automatically when the device reconnects. Microsoft notes that the new mobile experience doesn't support working offline.

## How do work orders turn into invoices?

A back-office worker reviews the completed work order and sets it to **Posted**. Posting generates invoices for used work order products and services for the billing account, creates actuals for time and costs, and fills the Closed By and Closed On fields. Field Service Settings control whether invoices and actuals are created.

The same applies to agreements. Even if an agreement generates its own invoices, agreement work orders still create invoices on completion and Posted status.

Common pitfalls:

- Work orders left at Completed, so nothing gets billed.
- Products added but not marked as used, so they don't appear on the invoice.
- Custom statuses added to the option set instead of substatuses.

For voice-driven updates on mobile, see [Copilot work order update in Field Service](https://www.m365.fm/community/u/mirko-p/blog/copilot-work-order-update-field-service-voice/). More on the product: [Dynamics 365 Field Service](https://www.m365.fm/entity/dynamics-365-field-service/).

## Sources

- [Work order lifecycle and system statuses (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/field-service/work-order-status-booking-status)
- [Create a work order (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/field-service/create-work-order)
- [Create work order templates with incident types (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/field-service/configure-incident-types)
- [Use the schedule board in Field Service (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/field-service/schedule-work-order)
- [Scheduling Operations Agent overview (preview) (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/field-service/soa-overview)
- [Set up agreements to automatically generate work orders and invoices (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/field-service/set-up-customer-agreements)
- [Customer assets (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/field-service/assets)
- [Work offline and update offline data (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/field-service/work-offline-mobile-app)
