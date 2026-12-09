---
title: "Power Automate Personalized Emails From Dynamics 365 Data"
summary: "Power Automate personalized emails start from a Dataverse row change in Dynamics 365, read related data, branch on it and skip contacts you emailed recently."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [power-automate, power-automate-trigger, dataverse, dynamics-365-customer-service, dynamics-365-customer-insights-journeys]
video: HrqW_RZh91k
video_title: "Triggering Personalized Emails with Power Automate + D365"
video_date: 2026-10-30
keypoints:
  - "The Dataverse trigger When a row is added, modified or deleted starts a cloud flow on Create, Update or Delete of a row in a Dynamics 365 table."
  - "Select columns limits an Update trigger to changes in specific columns; lookup columns are not supported there and don't trigger the flow."
  - "Filter rows takes an OData expression, and the flow runs only when it evaluates to true after the change is saved in Dataverse."
  - "Power Automate evaluates the trigger for every update to a row, even when values don't change, so one record can start several runs."
  - "Exchange Online allows 10,000 recipients per mailbox per day and 30 messages per minute, and Microsoft says it isn't suited to bulk mail."
  - "My rule of thumb: Power Automate for one-to-one service emails, Customer Insights - Journeys for marketing journeys to many contacts."
faq:
  - q: "Can I wait a few days before sending the follow-up email?"
    a: "Yes. A Delay action inside the flow works for short waits, but a cloud flow run times out after 30 days. For longer waits, Microsoft documents the Delay until property of the Dataverse trigger, which takes an OData-style UTC timestamp and never expires."
  - q: "Which account sends the email?"
    a: "Send an email (V2) in the Office 365 Outlook connector uses the account of its connection. To send from a shared mailbox, use Send an email from a shared mailbox (V2); the connection account needs permission to access that mailbox. The action works only for Microsoft 365 shared mailboxes, not for mailboxes converted from personal ones, and new permissions can take about two hours to replicate."
  - q: "Why did my flow send the same email twice?"
    a: "Two common causes are documented. The Dataverse trigger runs for every update to a row, even when values stay the same, and an Outlook send that returns a 504 timeout may still have succeeded, so an automatic retry can send a duplicate. Narrow the trigger with Select columns and Filter rows and record a sent date on the row."
  - q: "Do I need Customer Insights - Journeys for personalized emails?"
    a: "Not for service emails to individual customers after a case or order event. For marketing emails to many contacts, Customer Insights - Journeys is the documented product. Its trigger-based journeys react to customer actions in real time."
---

Power Automate personalized emails from Dynamics 365 start with the Dataverse trigger **When a row is added, modified or deleted**. The flow reacts to a specific change, such as a resolved case, reads related data like product and case history, branches on that data and sends a tailored email only if the contact hasn't heard from you recently.

A generic "thanks for your submission" is easy to build. A message that names the product, the case type and the agent who helped takes a few more steps, all with standard Power Automate actions:

1. Trigger on the Dataverse change, narrowed with Select columns and Filter rows.
2. Read related data with **Get a row** and **List rows**.
3. Branch with **Condition** or **Switch**.
4. Check the date of the last automated email to this contact.
5. Send with **Send an email (V2)** from the Office 365 Outlook connector.
6. Write the send date back to the contact with **Update a row**.

## How do you trigger personalized emails with Power Automate from Dynamics 365?

Create an automated cloud flow and choose the Microsoft Dataverse trigger **When a row is added, modified or deleted**. Dynamics 365 Customer Service, Sales and other model-driven apps store their data in Dataverse, so this trigger sees changes to cases, orders, contacts and custom tables.

Configure five settings:

1. **Change type:** Create, Update or Delete. A follow-up after a resolved case is an Update.
2. **Table name:** for example Cases.
3. **Scope:** Organization (anyone in the environment), Business Unit, Parent: Child business unit, or User (rows you own). Customer-facing emails usually need Organization.
4. **Select columns:** a comma-separated list of unique column names. For Update, the flow runs only when one of these columns is included in the update, even if its value stays the same.
5. **Filter rows:** an OData expression. The flow runs only when it evaluates to true after the change is saved.

The flow owner needs user-level create, read, write and delete permissions on the **Callback Registration** table for the trigger to register. If you're new to cloud flows, start with [how to use Power Automate](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/).

## Which Dynamics 365 events are worth an email?

Only events that change what the customer needs next. Status changes, escalations, a resolved case or a repeat purchase carry meaning. A field edit by an agent usually doesn't.

| Event in Dynamics 365 | Trigger setup | Email that fits |
|---|---|---|
| Case resolved | Update on Cases, Select columns: status column, Filter rows on the resolved value | Short tip tied to the case type, feedback request a few days later |
| Case escalated | Update on Cases, Select columns: escalation column | Personal note from the named owner, no survey |
| First order from a contact | Create on your order table, condition on order count | Onboarding guide for the product bought |
| Repeat order | Create on your order table, condition on order count above a threshold | Account perks or advanced resources |
| Low satisfaction score | Update on the table that stores the score, Filter rows on the low range | Task for a human agent instead of an automated email |

Keep Select columns tight. Microsoft warns not to include columns that are present in every update, such as the primary key, because then every update triggers the flow. Lookup columns are not supported in Select columns, so use text, number, date/time or choice columns.

My recommendation: map events to a customer need on paper first. If you can't name the need, don't build the trigger.

## How do you personalize the email body with Dataverse data?

Use the trigger output for the row itself and **Get a row** or **List rows** for related data. The trigger gives you the case title, case type and customer ID. **Get a row** on Contacts adds the name and preferred language. **List rows** with Filter rows such as `_customerid_value eq <id>` returns the customer's earlier cases, and **Row count** limits how many come back.

Then branch with a **Condition** or **Switch** action:

- First case for this customer: a friendly onboarding link instead of a technical FAQ.
- Several cases on the same product: an invitation to a training session or a call with a specialist.
- Case type "billing": the finance team as sender, not general support.

Put the owner's name in the signature and reference the actual product. Insert these values as dynamic content into the subject and body of **Send an email (V2)**, which sends from the account of its connection. For a team address, **Send an email from a shared mailbox (V2)** sends from a Microsoft 365 shared mailbox that the connection account has permission to access. For the basics of tables and columns, see [what Microsoft Dataverse is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## How do you stop the flow from sending too many emails?

Record when you last emailed a contact and check that date before every send. Power Automate has no built-in frequency cap, so you build one.

A pattern that works:

1. Add a date/time column such as *Last automated email* to Contacts.
2. After the send, use **Update a row** to write the current time into that column.
3. Before the send, add a Condition: skip if the column is within the last 7 days, unless the contact is flagged as VIP with its own cadence.

Don't add this column to Select columns of a Contacts trigger, or the update you just made starts the flow again.

Also plan for duplicates. Microsoft documents that the trigger is evaluated for every update to a row, even when values don't change, which can produce several runs for one record. The Office 365 Outlook connector notes that a 504 timeout doesn't mean the send failed, so a retry can deliver the same email twice. The sent-date check above also protects you here. When a flow stops firing altogether, the checks in [Power Automate trigger not firing](https://www.m365.fm/community/u/mirko-p/blog/power-automate-sharepoint-trigger-not-firing-no-run-history/) apply to Dataverse triggers too.

## What are the sending limits for Power Automate emails?

The Office 365 Outlook connector allows 300 API calls per connection per 60 seconds, and each email counts as one call regardless of the number of recipients. Exchange Online limits a mailbox to 10,000 recipients per day and 30 messages per minute.

Microsoft states that Exchange Online isn't suited to bulk mailing. For high-volume email to external recipients it recommends Azure Communication Services email.

## When should you use Customer Insights - Journeys instead?

Use [Dynamics 365 Customer Insights - Journeys](https://www.m365.fm/entity/dynamics-365-customer-insights-journeys/) when the emails are marketing, go to many contacts and should follow a journey rather than a single event. Its trigger-based journeys react to customer actions such as a form submission or a purchase. For business events such as a billing cycle being ready, Microsoft recommends segment-based journeys, because a trigger would fire for every contact or lead.

| Need | Power Automate flow | Customer Insights - Journeys |
|---|---|---|
| One-to-one service follow-up after a case | Good fit | Possible, often too heavy |
| Marketing newsletter or campaign | Not suited (Exchange limits) | Built for it |
| Branching on Dataverse data | Condition and Switch actions | Journey branches |
| Business event for all contacts | Not suited | Segment-based journey |

My rule of thumb: if a human from your team could plausibly have written the email to one customer, Power Automate is fine. If it goes to a list, use Customer Insights - Journeys.

## How do you close the feedback loop?

Treat the customer's answer as the next trigger. A low score from a survey stored in Dataverse should start a flow that creates a task or reopens the conversation with a named agent, not another automated email. A high score can start a review or referral request, again with the frequency check in place.

Measure which flows lead to replies, and switch off the ones that don't.

## Sources

- https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger
- https://learn.microsoft.com/en-us/power-automate/dataverse/overview
- https://learn.microsoft.com/en-us/power-automate/dataverse/list-rows
- https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/optimize-power-automate-triggers
- https://learn.microsoft.com/en-us/power-automate/limits-and-config
- https://learn.microsoft.com/en-us/connectors/office365/
- https://learn.microsoft.com/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-trigger-based-journey
