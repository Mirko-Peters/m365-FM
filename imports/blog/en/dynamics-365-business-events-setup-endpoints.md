---
title: "Dynamics 365 Business Events: Setup, Endpoints and Limits"
summary: "Dynamics 365 business events send a JSON notice to Power Automate or Azure when a business action completes. How to activate them, pick endpoints, set limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [dynamics-365-business-events, d365-finance-operations, power-automate, azure-service-bus, azure-event-grid, event-driven-architecture]
video: yN5b-S4TE5c
video_title: "Dynamics 365 Business Events: Stop Polling, Start Automating"
video_date: 2026-12-06
keypoints:
  - "Business events in Dynamics 365 finance and operations apps notify external systems when a workflow or nonworkflow business action completes."
  - "The business events catalog is under System administration > Set up > Business events, and every event is inactive until you activate it."
  - "Supported endpoint types include Power Automate, Azure Service Bus queues and topics, Azure Event Grid, Azure Event Hubs, Azure Blob Storage, HTTPS and Dataverse."
  - "By default, up to 10 endpoints can subscribe to the same business event in one legal entity."
  - "Failed deliveries are retried 3 times with a 1,000 ms wait by default, and the default HTTPS adapter times out after 10 seconds."
  - "Each payload carries a control number for duplicate detection, and Microsoft does not guarantee delivery order."
faq:
  - q: "Do I need an Azure subscription to use Dynamics 365 business events?"
    a: "Only for the Azure endpoints. Service Bus, Event Grid and Event Hubs endpoints must be created in your own Azure subscription, and Microsoft notes they can add costs. Power Automate can subscribe directly through the finance and operations connector."
  - q: "Can I send a business event to only one legal entity?"
    a: "Yes. When you activate an event you can pick a legal entity. If you leave the Legal entity field blank, the event is active for all legal entities. For several specific companies, configure each one separately."
  - q: "What happens to the endpoint if I delete the Power Automate flow?"
    a: "If you delete the trigger or turn off the flow, the business event endpoint that Power Automate created is deleted automatically. You don't clean it up by hand, and you can't create Power Automate endpoints manually either."
  - q: "Why is my new event missing from the business events catalog?"
    a: "The catalog is built during database synchronization. If a newly deployed or custom event does not show up, select Manage > Rebuild business events catalog on the Business events page."
  - q: "Are business events the same as data events?"
    a: "No. Data events fire on create, update or delete (CUD) operations on OData-enabled data entities and require Power Platform integration. Business events announce a completed business action such as a confirmed purchase order. Both use the same endpoint configuration."
---

Dynamics 365 business events are lightweight JSON notifications that finance and operations apps send to external systems when a business action completes, such as a purchase order confirmation or a workflow approval. To use them, you activate the event in the catalog under **System administration > Set up > Business events** and attach an endpoint such as Power Automate or Azure Service Bus. The receiver then reacts without polling.

## What are Dynamics 365 business events?

A business event is a structured JSON message that tells another system a specific business action happened. It can come from a workflow action or a nonworkflow action, and it describes one moment, not the whole process.

Business events are not a data export mechanism and are not meant for large payloads. My rule of thumb: put a reference in the event (order number, legal entity) and let the receiver fetch details through the integration built for that purpose.

With polling, a warehouse system asks every few minutes whether an order is confirmed. With business events, Dynamics 365 sends the notice once, when the confirmation happens. The pattern behind it is [event-driven architecture](https://www.m365.fm/entity/event-driven-architecture/).

## Business events vs data events

| | Business events | Data events |
|---|---|---|
| Fires when | A business action completes (for example, a confirmed purchase order) | A create, update or delete (CUD) happens on an OData-enabled data entity |
| Catalog | Business events catalog | Data event catalog |
| Prerequisite | Activation and an endpoint | Power Platform integration enabled, plus activation and an endpoint |
| Schema | **Download schema** in the catalog | No schema download; build it from the listed fields |

## How do you set up Dynamics 365 business events?

Setup takes four steps: find the event in the catalog, check its payload, activate it, and assign an endpoint.

1. **Open the catalog.** Go to **System administration > Set up > Business events**. Filter by category, business event ID or name; workflow events sit in the **Workflow** category.
2. **Check the payload.** Each event shows a description and its data fields. Select **Download schema** to get the JSON schema for the developer or flow maker.
3. **Activate the event.** Events are inactive by default; select the event, then **Activate**. A blank **Legal entity** field means all legal entities; for specific companies, configure each one separately.
4. **Assign an endpoint.** Without an endpoint, an activated event is not delivered. Active events appear on the **Active events** tab.

If an event you expect is missing, the catalog may be out of date. It is built during database synchronization, and you can rebuild it with **Manage > Rebuild business events catalog**.

### How does Power Automate subscribe to business events?

Power Automate uses the trigger **When a Business Event occurs** in the finance and operations connector. You pick the instance, category, business event and optionally a legal entity. When you save the flow, the subscription is added, the endpoint is created and the event is activated automatically.

The alternative is the Dataverse connector trigger **When an action is performed** with the catalog set to **Finance and operations**. That path requires Microsoft Power Platform integration for the environment. Either way, Power Automate endpoints can't be created manually, and deleting the trigger or turning off the flow deletes the endpoint.

## Which endpoint should you use for business events?

Choose the endpoint by who acts next: people, one system, many systems or a high-volume stream.

| Endpoint | Best fit | Watch out for |
|---|---|---|
| Power Automate | Teams alerts, emails, approvals for people | Created only from a flow, removed with the flow |
| Service Bus queue | One business system processing each message in its own time | Queue lives in your Azure subscription |
| Service Bus topic | Several systems each receiving their own copy | Subscription filters needed per receiver |
| Event Grid | Routing notices to many Azure handlers with filters | Payload sent as a JSON string unless you turn on **Send object in Event Grid data field** |
| Event Hubs | High-volume event streams read by several consumers | Overkill for simple alerts |
| HTTPS | A custom app that receives the message directly | 10-second default HTTP timeout |

Azure endpoints (Service Bus, Event Grid, Event Hubs) must be created in your own Azure subscription and can add costs. Endpoint configuration uses an application secret in Microsoft Entra ID, so track the secret's expiry date in the **SecretExpiryDate** field.

For Service Bus and Event Grid, Microsoft documents filtering on **Category**, **Business event ID** and **Legal entity**. For deeper comparisons, see [Azure Service Bus queues vs topics](https://www.m365.fm/community/u/mirko-p/blog/azure-service-bus-queues-vs-topics/) and [What is Azure Event Grid](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-event-grid/).

Azure Blob Storage and Dataverse are also supported endpoint types.

My recommendation: start with Power Automate for a people-facing handoff, then move to Service Bus once another system must process the event without a person in the middle.

## What limits apply to Dynamics 365 business events?

The defaults live on the **Business events parameters** page and can be changed there.

- **Endpoints allowed per event:** 10 by default, the maximum number of endpoints subscribing to the same event in a legal entity.
- **Retry count:** 3 by default, with a **Wait time between retries** of 1,000 milliseconds.
- **HTTP timeout:** 10 seconds by default for requests from the default HTTPS adapter. Entering 0 uses the default.
- **Processing threads:** at most 4 per Batch AOS instance, with a configurable **Bundle size** per thread.
- **Key vault secret cache interval:** 5 minutes by default for secrets used by business events.

The HTTPS timeout affects custom apps most. A receiver that finishes its work before answering can time out and trigger a retry, even though it succeeded. Accept the message, respond quickly, then process.

## How do you handle failed or duplicate business events?

When all retries fail, the event goes to the error log, visible on the **Active events**, **Inactive events** and **Errors** tabs. From there you can **Resend** the event, which runs outbound processing again including retries, or **Download payload** to inspect what the receiver should have received. After replacing a deleted endpoint, you can resend errors to the new one.

Two delivery facts shape receiver design:

- **Duplicates are possible.** Every payload has a control number for duplicate detection. It is not sequential, so gaps are normal.
- **Order is not guaranteed.** Events can arrive in a different order than they were emitted.

My rule of thumb: store processed control numbers and skip repeats, and never assume "approved" arrives after "submitted".

## How do you restrict who can see and activate business events?

Role-based security for business events is off by default. Enable the **Business events catalog security** feature in **Feature management**, map events to roles on the catalog's **Security** tab, then select **Enable** on the **Security** menu. The feature alone enforces nothing. Nonadmin users then see only events assigned to their roles. Privileges such as **BusinessEventsCatalogView** and **BusinessEventsCatalogMaintain** separate viewing the catalog from activating events.

For the wider product context, see [What is Dynamics 365 Finance](https://www.m365.fm/community/u/mirko-p/blog/what-is-dynamics-365-finance/) and the [Dynamics 365 business events entity page](https://www.m365.fm/entity/dynamics-365-business-events/).

## Sources

- [Business events overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/business-events/home-page)
- [Manage business event endpoints (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/business-events/managing-business-event-endpoints)
- [Business events and Power Automate (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/business-events/business-events-flow)
- [Data events (Microsoft Learn)](https://learn.microsoft.com/dynamics365/fin-ops-core/dev-itpro/business-events/data-events)
