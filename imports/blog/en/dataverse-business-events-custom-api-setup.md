---
title: "Dataverse Business Events: How to Create and Trigger Them"
summary: "Dataverse business events let one named action, such as an invoice approval, trigger several flows. Build one with a custom API and a catalog, no plug-in."
status: approved
publish: true
author: mirko-p
date: 2026-12-24
render: v2
topics: [dataverse, dataverse-custom-api, power-automate, event-driven-architecture, azure-service-bus]
video: G6rmdaWq1oI
video_title: "Stop Building Workflows  The New Way to Orchestrate Business Logic"
video_date: 2026-12-05
keypoints:
  - "A custom Dataverse business event is a custom API that subscribers react to after the operation completes successfully."
  - "A custom API used only as a business event needs no plug-in, so you can create it in Power Apps without writing server code."
  - "The Power Automate trigger When an action is performed works with actions that sit in both a catalog and a category."
  - "Microsoft recommends the Async Only step type for business events, so subscribers can't cancel or change the operation."
  - "Unique name, binding type, step type and the function setting of a custom API can't be changed after saving."
  - "Microsoft calls it a misuse to transfer or export data through Dataverse business events."
faq:
  - q: "Are Dataverse business events the same as Dynamics 365 finance and operations business events?"
    a: "No. Finance and operations apps have their own business events catalog, where you activate events and assign endpoints. Dataverse business events are Dataverse messages, custom APIs or table events that you organize with Catalog and CatalogAssignment records. With Power Platform integration, finance and operations events can also be picked in the Dataverse trigger."
  - q: "Do I need a developer to create a custom business event?"
    a: "Not for the event itself. You can create the custom API, its parameters and the catalog with forms in Power Apps. You need a developer if the API must run its own logic, because that logic normally lives in a plug-in, or if an external application has to call Dataverse."
  - q: "Why is my custom API missing from the When an action is performed trigger?"
    a: "Check three things. The API must be assigned to a second-level catalog, it must be an action and not a function, and your role must be able to read it. The Environment Maker role can see catalog data. Other roles need the Read privilege on the Custom API, Process and SDK Message tables."
  - q: "Can I restrict who is allowed to raise the event?"
    a: "Yes. Set Execute Privilege Name on the custom API to an existing privilege. Microsoft has no supported way to create a new privilege just for an API. Its workaround is to create a custom table and use one of the privileges generated for that table."
  - q: "Can I use a custom process action instead of a custom API?"
    a: "Yes, but Microsoft prefers custom APIs. A custom process action can be disabled in the user interface, which silently stops the events that subscribers wait for. It also can't require a specific privilege or be marked as private."
---

Dataverse business events are named moments, such as "invoice approved" or "incident detected", that Dataverse announces to subscribers once the operation has succeeded. To create your own, define a custom API without a plug-in, add it to a catalog, and start your flows with the **When an action is performed** trigger. Each flow then reacts independently.

## What are Dataverse business events?

A Dataverse business event is a message that subscribers can respond to asynchronously. Microsoft lists Power Automate flows, Azure Service Bus, Azure Event Hubs, webhooks and Dataverse plug-ins as ways to receive event data.

There are two kinds:

- **Table events.** A cataloged table exposes the Create, Update and Delete operations it supports. User-owned tables add GrantAccess, ModifyAccess and RevokeAccess. In Power Automate, Create, Update and Delete don't appear in the action trigger, because the row trigger already covers them.
- **Custom events.** You define a [Dataverse custom API](https://www.m365.fm/entity/dataverse-custom-api/), which creates a new message and an endpoint to call it.

Notifications go out only when the operation completes successfully.

This is a different feature from [Dynamics 365 business events](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-business-events-setup-endpoints/) in finance and operations apps, which have their own catalog and endpoint setup.

## When should you use a business event instead of a row trigger?

Use the row trigger when one flow cares about one table change. Use a business event when several systems or teams need the same moment, or when that moment isn't a single row change.

| Situation | Better choice |
|---|---|
| Send one email when a status column changes | Row trigger: **When a row is added, modified or deleted** |
| Several teams react to "invoice approved" | Custom business event |
| Something happened in an external system, such as a store purchase | Custom business event, raised through the Dataverse Web API |
| Subscribers must be able to block or change the operation | Synchronous plug-in, not a business event |
| Copy large amounts of data to another system | A data integration tool, not a business event |
| Many events go to an external application | Azure Service Bus, which queues them |

With row triggers, every flow has to know that `status = 3` means "approved". With a business event, that rule exists once, and the event name states the result.

My rule of thumb: if you are about to copy the same trigger filter into a third flow, define an event instead.

## How do you create a custom business event in Dataverse?

To create a custom Dataverse business event, you need three things: a custom API, a two-level catalog and an assignment that connects them. Keep all three in the same solution. The example is an `OnInvoiceApproved` event from a publisher with the prefix `contoso`.

### Step 1: Create the custom API

1. Open your solution at make.powerapps.com and select **New > More > Other > Custom API**.
2. Enter a name, a display name, a description and the values below, then save.
3. Select **New > More > Other > Custom API Request Parameter** for each value that subscribers need, for example `InvoiceId` as a Guid.

| Field | Value for a business event | Locked after saving |
|---|---|---|
| Unique Name | `contoso_OnInvoiceApproved` | Yes |
| Binding Type | Global, if no table applies | Yes |
| Is Function | No | Yes |
| Allowed Custom Processing Step Type | Async Only | Yes |
| Plugin Type | Empty | No |

Microsoft recommends starting the name with `On` when the action exists only for subscribers. Don't add response properties to an event that reports something from an external system: without synchronous logic, nothing can fill them.

If a locked field has the wrong value, you have to delete the record and create it again. A request parameter's type and optional setting are locked too.

### Step 2: Create the catalog and category

1. In the solution, select **New > Catalog** and create the root catalog, which represents your solution. Leave **Parent Catalog** empty.
2. Create a second catalog, for example "Finance Events", with the first one as its parent. This is the category.
3. Select **New > Catalog Assignment**, enter a name that starts with your publisher prefix and has no spaces, choose your custom API as the object, and select the second-level catalog.

The parent of a catalog and the object of an assignment can't be changed after saving.

### Step 3: Subscribe with Power Automate

1. Create a cloud flow with the Microsoft Dataverse trigger **When an action is performed**.
2. Choose your **Catalog** and **Category**.
3. Set **Table name** to **(none)**, because the action is global.
4. Select the **Action name**.

The request parameters appear as dynamic content with the prefix *ActionInputs*. Create one flow per reaction.

## How do you raise a Dataverse business event?

You raise a Dataverse business event by calling its custom API. Inside Power Automate, use the Dataverse action **Perform an unbound action** and pick the API. An external application sends an authorized POST request to the Web API:

```http
POST [Organization URI]/api/data/v9.2/contoso_OnInvoiceApproved HTTP/1.1
Authorization: Bearer [access token]
Accept: application/json
Content-Type: application/json; charset=utf-8
OData-MaxVersion: 4.0
OData-Version: 4.0

{ "InvoiceId": "cc1e2c4a-e577-ec11-8d21-000d3a554dcd" }
```

External applications typically authenticate with an application user in the environment, not with a person's account. The caller also has to handle transient errors such as network failures and [service protection limits](https://www.m365.fm/community/u/mirko-p/blog/dataverse-service-protection-limits-in-logic-apps-standard/). If the call never reaches Dataverse, no event exists and no subscriber will notice.

## What are the limits and pitfalls of Dataverse business events?

The main pitfalls of Dataverse business events are oversized payloads, vague events and unreliable webhook delivery.

- **Too much data.** Microsoft recommends lightweight events: send what describes the event, and let the subscriber look up the rest. Webhook payloads over 256 KB lose their input parameters.
- **Too generic.** An event called `OnInvoiceChanged` forces every subscriber to filter. Microsoft advises events specific enough that subscribers don't have to decide whether to respond.
- **Too many.** Catalog only high-value events, not every table and action.
- **Fragile webhooks.** A Dataverse webhook request times out after 60 seconds. Dataverse makes one more attempt, and only after a 502, 503 or 504 error. See [polling vs event-driven integration](https://www.m365.fm/community/u/mirko-p/blog/polling-vs-event-driven-integration/).
- **Editable contracts.** In managed solutions, set the **Is Customizable** managed property to false for the API and each parameter, so that nobody changes what subscribers depend on.

## How do you move an existing flow to Dataverse business events?

Move one reaction at a time and keep the old flow running until its replacement has proven itself. My recommendation:

1. Pick one process where a delay costs money, such as incident escalation.
2. Name the moment in business language and agree on it with the teams that react to it.
3. Raise the event from the existing flow at the point where the moment is confirmed.
4. Move one reaction, for example the Teams post, into its own subscriber flow, and remove that step from the old flow.
5. Give each subscriber flow an owner, and pass an ID in the event so you can match its runs.

Keep a single flow where steps depend on each other in a fixed order.

## Sources

- [Microsoft Dataverse business events (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/business-events)
- [Catalog and CatalogAssignment tables (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/catalog-catalogassignment)
- [Create and use custom APIs (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-api)
- [Create a custom API in Power Apps (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/create-custom-api-maker-portal)
- [Custom API table columns (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/customapi-table-columns)
- [Custom API request parameter columns (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/customapirequestparameter-table-columns)
- [Compare custom process action and custom API (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/custom-actions)
- [Trigger flows with actions (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/dataverse/action-trigger)
- [Perform bound or unbound actions (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/dataverse/bound-unbound)
- [Use Web API actions (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/use-web-api-actions)
- [Business events in Microsoft Power Automate, finance and operations (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/business-events/business-events-flow)
- [Use webhooks for server events in Dataverse (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/use-webhooks)
