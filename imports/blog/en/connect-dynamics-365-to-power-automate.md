---
title: "Connect Dynamics 365 to Power Automate: Which Connector to Use"
summary: "Connect Dynamics 365 to Power Automate with the right connector: Dataverse for Sales and Service, Fin & Ops Apps for Finance, or Business Central's own."
status: approved
publish: true
author: mirko-p
date: 2027-01-01
render: v2
topics: [power-automate, dynamics-365, dataverse, d365-finance-operations, dynamics-365-business-central, dynamics-365-business-events]
video: w4Pwe1cNPgw
video_title: "Stop Using D365 Silos: Connect Power Automate & Copilot"
video_date: 2026-12-31
keypoints:
  - "Dynamics 365 Sales and Customer Service connect to Power Automate through the Microsoft Dataverse connector."
  - "Finance and Supply Chain Management use the Fin & Ops Apps (Dynamics 365) connector, whose only trigger is When a Business Event occurs."
  - "Business Central has its own connector with triggers for created, modified and deleted records and for approval requests."
  - "The old Dynamics 365 connector was shut down for Power Automate flows as of October 31, 2022."
  - "All three current connectors are premium in Power Automate."
  - "Microsoft lists service principal authentication as not supported for the Fin & Ops Apps connector."
  - "Use dual-write, not a flow, when the same customer, product or order must stay in sync in both systems."
faq:
  - q: "Do I need a premium license to use Dynamics 365 in Power Automate?"
    a: "You need rights to premium connectors, because the Dataverse, Fin & Ops Apps and Business Central connectors are all premium. Qualifying Dynamics 365 licenses include Power Automate use rights, but only in the context of the licensed Dynamics 365 application. Check the current licensing guide before a flow serves other apps or unlicensed users."
  - q: "Can Power Automate connect to on-premises finance and operations apps?"
    a: "Not with the Fin & Ops Apps connector. Microsoft Learn says you can't use it to integrate with Dynamics 365 Finance + Operations (on-premises) environments. Plan a different integration method for those deployments."
  - q: "Can one flow use both Dynamics 365 Sales and Finance?"
    a: "Yes. A flow can start with a Dataverse trigger and then use a Fin & Ops Apps action, or the other way round. Each connector has its own connection, so the connected account needs suitable access in both systems."
  - q: "Can a flow write to Dataverse in another environment?"
    a: "Yes. The Microsoft Dataverse connector has actions for a selected environment, such as Add a new row to selected environment and Upsert a row in selected environment. Test the connection against a sandbox before you point it at production."
  - q: "Why can't I find my finance entity in the Fin & Ops Apps connector?"
    a: "The data must be in a data entity, and that entity must have public API enabled. Developers can find this property on the data entity object in Visual Studio. The connection also shows only the entities that the flow user can access."
---

To connect Dynamics 365 to Power Automate, choose the connector by app. Use Microsoft Dataverse for Sales and Customer Service, Fin & Ops Apps (Dynamics 365) for Finance and Supply Chain Management, and Dynamics 365 Business Central for Business Central. Then pick a trigger, sign in with an account that has access, and add actions.

## Which connector do you need to connect Dynamics 365 to Power Automate?

The right connector depends on where the app stores its data. Sales and Customer Service data lives in [Dataverse](https://www.m365.fm/entity/dataverse/), while finance and operations apps and Business Central have their own databases.

| App | Connector | Main triggers |
|---|---|---|
| Sales, Customer Service | Microsoft Dataverse | When a row is added, modified or deleted; When an action is performed |
| Finance, Supply Chain Management | Fin & Ops Apps (Dynamics 365) | When a Business Event occurs |
| Business Central | Dynamics 365 Business Central | When a record is created, modified, deleted or changed; approval requests; business events (preview) |

All three are premium connectors in Power Automate.

Don't follow older guides that use the connector simply called "Dynamics 365". Microsoft deprecated it on May 5, 2020, and shut it down for Power Automate flows as of October 31, 2022. Its replacement is Microsoft Dataverse.

For the data model, see [how Dynamics 365 and Dataverse connect](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-and-dataverse-how-they-connect/).

## How do you connect Dynamics 365 Sales or Customer Service?

Use an automated cloud flow with the Dataverse trigger **When a row is added, modified or deleted**.

1. In Power Automate, select **Create > Automated cloud flow**, then search for and select the trigger.
2. Sign in to Microsoft Dataverse when prompted, or pick an existing connection. The trigger fields stay empty until a connection is active.
3. Choose the **Change type**, for example Modified, and the **Table name**, for example Opportunities.
4. Set the **Scope**. **Organization** covers changes by anyone in the environment, while **User** covers only rows you own.
5. Fill in **Select columns** so that only updates containing those columns start the flow. This filter applies only to updates.
6. Add a **Filter rows** expression if only certain values matter, such as `firstname eq 'John'` on Contacts. It is evaluated after the change is saved.

The connection supports OAuth sign-in, a service principal or a client certificate. The flow maker needs user-level create, read, write and delete permissions on the **Callback Registration** table.

Lookup columns aren't supported in **Select columns**, and the flow runs even when a submitted value equals the old one.

## How do you connect Dynamics 365 Finance to Power Automate?

Use the Fin & Ops Apps connector and its trigger **When a Business Event occurs**. A business event is a notice that a process step has completed, such as a posted payment.

1. Select the **Instance**. The list shows environments in the Microsoft Entra tenant of the account you signed in with. If yours isn't listed, enter its URL without `https://`.
2. Select the **Category** and the **Business event**.
3. Select a **Legal entity**. A blank field subscribes to the event in all legal entities.
4. Save the flow. Saving creates the endpoint and activates the event.
5. Add **Parse JSON**, using the sample from **Download schema** in the event catalog to generate the schema.

To read or write finance data, use actions such as **Get a record**, **Create record** and **Update a record**.

If the environment has Microsoft Power Platform integration enabled, the Dataverse trigger **When an action is performed** can receive the same business events through the **Finance and operations** catalog.

Start with the Fin & Ops Apps trigger if you need to choose between several finance environments. The Dataverse route is tied to the one linked environment.

For endpoints and retries, see [Dynamics 365 business events](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-business-events-setup-endpoints/).

## How do you connect Business Central to Power Automate?

For Business Central online, open a page and select **Automate > Power Automate > Create automated flow**, or start in Power Automate with a Business Central trigger. Triggers such as **When a record is created (V3)** ask for environment, company, API category and table.

If more than 1,000 records are created or changed within 30 seconds, Business Central online sends one collection notification instead, and the flow isn't triggered.

## Example: how do you connect Dynamics 365 Sales and Finance with a flow?

Use two small flows: one hands a won deal to Finance, and one reports a payment back to Sales. I assembled this example from documented triggers and actions and haven't run it in a tenant.

**Flow 1: won deal to Finance**

1. Trigger: Dataverse, **When a row is added, modified or deleted**, on Opportunities, limited to the status column.
2. Condition: continue only if the opportunity is won.
3. Get the related account from Dataverse.
4. Use **Lists items present in table** (Fin & Ops Apps) to check whether the customer exists.
5. If not, use **Create record** on the Customers entity.
6. Notify the finance team in Teams.

**Flow 2: payment back to Sales**

1. Trigger: Fin & Ops Apps, **When a Business Event occurs**, with the payment event for your legal entity.
2. **Parse JSON** to read the event fields.
3. Find the matching account in Dataverse.
4. Create a task or note for the account owner.

## Why is your Dynamics 365 flow not working or running twice?

Common causes are an unsupported sign-in method, a trigger that is too broad, and business events that arrive twice or out of order.

| Pitfall | What to do |
|---|---|
| Service principal chosen for Fin & Ops Apps | Use OAuth sign-in. The option is shown, but Microsoft says it isn't supported |
| Flow runs several times for one row | Power Automate evaluates the trigger for every update, so narrow the columns and filter |
| Flow updates the row that triggers it | Exclude the columns it writes. See [Power Automate infinite loop](https://www.m365.fm/community/u/mirko-p/blog/power-automate-infinite-loop-fix/) |
| Same business event arrives twice | Store the control number from the payload and skip repeats |
| Events arrive out of order | Read the current record before acting, because order isn't guaranteed |

## When should you use dual-write instead of a flow?

Use dual-write when the same record must exist and stay current in both Dataverse and finance and operations apps. Use a flow when one event should cause a follow-up action.

| Need | Better fit |
|---|---|
| Accounts and customers identical in both systems | Dual-write |
| Notify, approve or create a task after an event | Power Automate |
| View finance data in a Dataverse app without copying it | Virtual tables |

My recommendation: if you need a second flow just to copy changes back, evaluate [dual-write](https://www.m365.fm/community/u/mirko-p/blog/set-up-dual-write-finance-operations-apps-dataverse-link-environments/).

## Sources

- [Microsoft Dataverse connector](https://learn.microsoft.com/en-us/connectors/commondataserviceforapps/)
- [Fin & Ops Apps (Dynamics 365) connector](https://learn.microsoft.com/en-us/connectors/dynamicsax/)
- [Application Connector for finance and operations apps](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/data-entities/fin-ops-connector)
- [Dynamics 365 Business Central connector](https://learn.microsoft.com/en-us/connectors/dynamicssmbsaas/)
- [Important changes and deprecations in Power Platform](https://learn.microsoft.com/en-us/power-platform/important-changes-coming)
- [Trigger flows when a row is added, modified or deleted](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger)
- [Create work orders using Power Automate: Dataverse trigger and sign-in steps](https://learn.microsoft.com/en-us/dynamics365/field-service/create-work-order-flow)
- [Business events in Power Automate](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/business-events/business-events-flow)
- [Business events and Power Automate: example](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/business-events/how-to/how-to-flow)
- [Business events overview](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/business-events/home-page)
- [Training: connect finance and operations data using Power Automate](https://learn.microsoft.com/en-us/training/modules/connect-power-platform-finance-operations/1-connect-flow)
- [Set up automated workflows in Business Central](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/powerplatform/automate-workflows)
- [Troubleshoot Business Central automated workflows](https://learn.microsoft.com/en-us/dynamics365/business-central/across-flow-troubleshoot)
- [Power Platform integration with finance and operations apps](https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/power-platform/overview)
- [Licensing overview for Power Platform](https://learn.microsoft.com/en-us/power-platform/admin/pricing-billing-skus)
- [Power Automate seeded licenses for Dynamics 365](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/deep-dive-on-specific-license)
