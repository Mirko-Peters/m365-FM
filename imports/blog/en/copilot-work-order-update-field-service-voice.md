---
title: "Copilot Work Order Update in Field Service: Voice Setup Guide"
summary: "Copilot work order update in Field Service turns a technician's spoken or typed recap into suggested field changes. Setup steps, limits and fields covered."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [dynamics-365-field-service, dynamics-365-copilot, dataverse, copilot-studio]
video: UI3gLK54CN4
video_title: "Dynamics 365 Copilot for Field Service How to Automate Work Orders from Technician Voice Notes"
video_date: 2026-10-30
keypoints:
  - "Work order update with Copilot lets technicians describe completed work by text or speech in the new Field Service mobile experience."
  - "Copilot only suggests changes. The technician must review and confirm each update before it is saved to the work order."
  - "It updates seven predefined fields: booking status, booking times, service task completion, product quantity, product line status, service duration and service line status."
  - "The feature is in preview, off by default, needs a paid Field Service environment and is offered only in North America and United Kingdom regions."
  - "It needs an internet connection, isn't available offline and was evaluated by Microsoft in English only."
  - "An audio note on a booking is saved as a note linked to the booking. Only the Copilot Update action turns speech into suggested field changes."
faq:
  - q: "Does the Field Service Contractor license include Copilot work order update?"
    a: "Microsoft's Field Service pricing page lists AI assistance from Copilot in Dynamics 365 Field Service as part of the Dynamics 365 Field Service plan. The Field Service Contractor column is empty for that row. Check your licensing with your Microsoft partner before you plan a rollout for contractors."
  - q: "Can technicians use Copilot work order update offline?"
    a: "No. The FAQ states the feature requires an internet connection and isn't available offline. Technicians in basements or rural sites can still record an audio note and complete the fields by hand, or dictate the update once they have signal again."
  - q: "Can I add my own custom fields to the Copilot update?"
    a: "No. Microsoft states that Copilot updates only the fields in a predefined schema and lists seven supported fields. The feature works only in the new Field Service mobile experience. If you need custom fields filled from speech, that is a custom build, for example with Copilot Studio and Dataverse."
  - q: "Does Copilot work order update work in German or French?"
    a: "Microsoft evaluated the feature in English only and warns that responses in other languages may be inaccurate. Check Microsoft's report of Copilot features by geography and language for the current list before you plan a rollout outside English-speaking teams."
  - q: "Should I use the Copilot side pane chat in the Field Service web app?"
    a: "Microsoft recommends Microsoft Copilot in Field Service instead of the side pane chat for a more powerful experience. The mobile work order update is a separate feature and is documented separately."
---

Copilot work order update in Dynamics 365 Field Service lets a technician describe finished work by text or speech in the new mobile app. Copilot then suggests changes to booking status, times, service tasks, products and services, and saves them only after the technician confirms. It is a preview feature, off by default, and limited to North America and UK environments.

Demos of voice-driven field service often promise more, such as automatic parts ordering or IoT-driven troubleshooting. This guide covers only what Microsoft documents: what the update changes, how to turn it on, its limits, and where you still need your own automation.

## What does Copilot work order update in Field Service actually do?

It converts a short natural-language recap into suggested updates to a fixed set of work order fields. The technician opens a booking, selects the Copilot icon, selects **Update**, and types or speaks something like "Replaced the circulation pump, used one gasket kit, task done, 90 minutes."

Copilot proposes changes only within a predefined schema:

- Booking status
- Booking times
- Work order service task completion
- Work order product quantity
- Work order product line status
- Work order service duration
- Work order service line status

Nothing is written until the technician reviews the suggestions and confirms them. That review step is the design, not a workaround: Copilot recommends, the person decides.

## How is it different from audio notes and work order summary?

The Field Service mobile app has more than one way to capture spoken information, and they do different things. Only one of them writes to work order fields.

| Need | Feature | What happens to the speech | Status |
|---|---|---|---|
| Close a booking and log tasks, products, duration | Copilot work order update | Turned into suggested field changes, saved after confirmation | Preview, North America and UK |
| Keep a record of what the customer said or what you heard | Audio note on the booking | Saved as an audio note linked to the booking, no field suggestions | Standard mobile feature |
| Brief a technician before arrival or recap costs after the job | Work order summary with Copilot | No speech input, Copilot generates a summary on demand | On by default in the web app, admin enables it for mobile |
| Fill custom fields, order parts or trigger invoices from speech | Custom build (Copilot Studio, Dataverse, Power Automate) | Whatever you design | Your project |

My rule of thumb: if the outcome is "the work order shows what was done", use Copilot work order update. If the outcome is "something else happens in the business", plan an automation on top of the Dataverse record, not inside the voice feature.

## How do you turn on Copilot work order update?

An administrator enables it per environment after checking three prerequisites.

1. **Paid environment.** Copilot isn't available in Field Service trial environments.
2. **New mobile experience.** The feature works only in the new Field Service mobile user experience, not in the older Unified Interface mobile app.
3. **Environment version.** Microsoft lists version 8.8.150.64 exactly, or 8.8.151.223 and later.

If your environment needs cross-region processing for generative AI, allow cross-region data movement: in the Power Platform admin center select **Manage** > **Environments**, pick the environment, select **Edit** next to **Generative AI features**, check **Move data across regions** and save. Review the data residency implications with your compliance team first.

Then switch the feature on: open the **Field Service Mobile** app module, go to **Settings**, select **Mobile settings** > **Features**, and turn on the **Work order update** toggle. Technicians then find it under the Copilot icon on a booking.

## What are the limits of Copilot work order update?

The FAQ names these limits you should plan around:

- **Preview.** Microsoft says preview features aren't meant for production use and may have restricted functionality.
- **Online only.** It requires an internet connection. A technician without signal can't use it on site.
- **English-only evaluation.** Responses in other languages may be inaccurate.
- **Regions.** It is offered only in environments in North America and the United Kingdom.

You also can't extend the field list. Parts that aren't already on the work order, custom inspection results or customer signatures stay manual or need separate tooling.

My recommendation: run a two-week pilot with five to ten experienced technicians who speak English on the job, and compare their records with a control group. Measure missing product lines and late booking status changes, not just typing time.

## How does a voice update connect to billing and inventory?

Through the data, not through Copilot. Once the technician confirms, the changes land in the same Dataverse tables as manual edits. Whatever already runs on those tables runs as before: your posting process, inventory adjustments, follow-up work orders, reports in Power BI.

That is good news for governance. You don't need a parallel process for AI-captured data. It is also a warning: if a booking status change triggers an invoice flow, a wrong confirmation by the technician triggers it too. Keep approval steps where money moves. If you want an agent to react to the confirmed record, event triggers on Dataverse rows are the documented route, explained in [Copilot Studio Dataverse event triggers](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-dataverse-event-triggers-and-event-grid/). For the underlying data model, start with [what Microsoft Dataverse is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## Which other Copilot features help field technicians?

Work order summary is the closest companion. Copilot generates a summary of status, priority and related activities that is tuned to the lifecycle stage: requirements when unscheduled, asset and work order history when scheduled or in progress, and a recap of costs and prices once completed. In the new mobile experience, an admin enables it in the Field Service Mobile settings, and technicians open it by swiping a booking or from its action menu in the agenda view. The summary isn't saved and only the person who generated it sees it.

Dispatchers in the web app also have Copilot form fill assistance, row summaries and Copilot help to find data in views. For chat, Microsoft recommends Microsoft Copilot in Field Service over the older side pane chat, so build training material around that. The broader product context is on the [Dynamics 365 Field Service](https://www.m365.fm/entity/dynamics-365-field-service/) entity page.

## Should you roll out Copilot work order update now?

For English-speaking teams in North America or the UK with reliable connectivity, yes, as a controlled pilot. The feature removes the fiddliest part of closing a booking on a phone, and the confirmation step keeps the technician accountable for the record. For multilingual teams, offline-heavy regions or processes that depend on custom fields, wait for general availability or plan a custom solution.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/field-service/work-order-update
- https://learn.microsoft.com/en-us/dynamics365/field-service/faqs-work-order-update
- https://learn.microsoft.com/en-us/dynamics365/field-service/copilot-overview
- https://learn.microsoft.com/en-us/dynamics365/field-service/get-work-done-mobile-app?tabs=vNext
- https://learn.microsoft.com/en-us/dynamics365/field-service/use-work-order-recap
- https://learn.microsoft.com/en-au/dynamics365/field-service/enable-work-order-recap
- https://learn.microsoft.com/en-us/dynamics365/field-service/copilot-side-pane
- https://www.microsoft.com/en-us/dynamics-365/products/field-service/pricing
