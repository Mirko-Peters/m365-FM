# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Automate vs Logic Apps: When to Switch (2026 Guide) (57 characters) |
| Meta description | Send personalized Dynamics 365 emails with Power Automate, learn its limits, and know when a workflow belongs in Azure Logic Apps. A beginner guide. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/power-automate-vs-logic-apps/` |
| Main keyword | Power Automate vs Logic Apps |
| Search intent | Decision plus first steps: "I send emails from Dynamics 365 with Power Automate. How do I make them personal without spamming people, and when should this workflow move to Azure Logic Apps instead?" Audience: new makers and Dynamics 365 or Microsoft 365 power users |
| Secondary keywords | Power Automate Dynamics 365 email, personalized email Power Automate, Dataverse trigger filter rows, Power Automate request limits, Logic Apps Consumption vs Standard, when to use Logic Apps, Power Automate send email limit, hybrid Power Automate Logic Apps |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,586 (H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Power Automate vs Logic Apps compare Microsoft Learn". The first page holds the Microsoft 365 community docs page "Power Automate vs Logic Apps", Microsoft Learn's "Power Automate migration to Azure Logic Apps (Standard)" and "Choose the right integration and automation services in Azure", the Power Automate FAQ, two Tech Community threads, a DEV Community post, Turbo360 and Directions on Microsoft comparisons, and a TrustRadius product comparison.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Microsoft Learn compare and migration pages | 800 to 2,500 | official capability table, security and CI/CD arguments | written for architects; no request limits per license; no migration steps |
| Community docs, DEV, Turbo360 | 800 to 1,500 | plain feature lists | several from 2020 to 2023; no 2026 limits or licensing transition |
| Forum threads and review sites | 200 to 800 | real opinions | anecdotal, no decision rule |

**Gaps this article fills:** None of the top pages starts where many beginners start: a Dynamics 365 email flow that grew. This article shows how to make a Dataverse-triggered email personal and safe (filter columns, branching, a simple frequency cap), explains the current Power Platform request limits by license in plain words, and then gives a beginner decision checklist for Power Automate, Logic Apps or both. It avoids deep architecture (VNETs, deployment slots), which belongs to the sister course Power Platform Advanced. Failed flows and run history are unit 10.

---

# Power Automate vs Logic Apps: Personalized Dynamics 365 Emails and When to Switch

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Use Power Automate when a person or a business event starts the work, the volume is moderate, and the flow belongs to a team in Microsoft 365 or Dynamics 365. A personalized follow-up email after a Dynamics 365 case closes is a good Power Automate job. Move the heavy part to Azure Logic Apps when the workflow runs at high volume, must keep running when its creator leaves, needs network isolation or Git-based deployment, or keeps hitting Power Automate's request limits [1][2][4]. Many teams use both: Power Automate for the human touchpoint, Logic Apps for the bulk processing.

> **Key takeaways**
> - Power Automate and Logic Apps share a designer style and many connectors. Microsoft calls Logic Apps the service with "the same great features of Power Automate, plus" Azure Resource Manager, the Azure portal, Visual Studio and more connectors [3].
> - Your license sets a flow's daily request budget. As of December 2026, a Microsoft 365 license gets the "Low" profile, about 10,000 Power Platform requests per 24 hours, and every action counts, including retries [4].
> - For personalized emails, the Dataverse trigger **When a row is added, modified or deleted** with **Select columns** and **Filter rows** is your main tool. It stops a flow from firing on every small edit [5].
> - Exchange Online is not built for bulk mail: 10,000 recipients per day and 30 messages per minute per mailbox [9]. Marketing journeys belong in Dynamics 365 Customer Insights - Journeys.
> - Logic Apps bills by execution (Consumption) or by hosting plan (Standard), not per user [11].

> **About this unit:** This is unit 11 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. In this unit you learn to send personalized emails from Dynamics 365 and to recognize when a workflow belongs in Logic Apps. The previous unit showed how to keep [flows that keep working](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-flows-stop-working/). The next unit covers [Copilot and the new AI tools for makers](https://www.m365.fm/learn/course/power-platform-foundations/copilot-in-power-apps/).

## Two videos, one question: how far can a flow go?

This unit has two videos. The first one is about email. It starts with a familiar picture: a customer closes a support case or buys something, and Dynamics 365 sends the same "Thank you for your order" message to everyone. The video argues that these one-off emails get ignored, and that a short sequence of relevant messages works better. It walks through richer triggers, segmentation, branching, suppression rules and feedback loops.

The second video asks what happens when such a flow grows. It describes a small HR onboarding flow that works for ten hires a month and breaks when hundreds arrive at once. Its answer is Azure Logic Apps for the heavy lifting, with Power Automate kept for the parts people click.

Both videos use numbers we could not verify: studies (Campaign Monitor, Gartner), "22% more repeat customers", "40% fewer unsubscribes", and a batch that went "from 90 minutes to under 10". Treat them as illustrations, not benchmarks.

## Part 1: personalized emails from Dynamics 365 with Power Automate

Dynamics 365 Sales, Customer Service and the other customer engagement apps store their data in Dataverse. That means a cloud flow can react to almost any change in a Dynamics 365 record. You do not need a special Dynamics connector. You use the Microsoft Dataverse connector.

### Pick a trigger that means something

The trigger is **When a row is added, modified or deleted** from the Microsoft Dataverse connector. It "runs a flow whenever a row of a selected table and scope changes or is created" [5]. You set three things:

| Setting | What it does | Beginner tip |
|---|---|---|
| **Change type** | Added, modified, deleted, or a combination | For follow-ups, "Modified" is usually right: a case changes status, an order changes stage |
| **Table name** | The table to watch, for example Cases (incident) or Orders | One flow per table keeps things readable |
| **Scope** | Whose rows count: User, Business Unit, Parent: Child business unit, or Organization [5] | Use Organization for a team process, otherwise the flow only sees your own rows |

The video's main idea is to listen for richer signals than "case created" or "opportunity won". Examples it gives: a case that was escalated, handed to a new agent, or flagged for review; a custom field an agent fills in after a call; a third purchase instead of the first. In Dataverse terms these are column changes, so the trigger's filters are where personalization starts.

### Filter so the flow fires only when it should

Two filters keep your flow quiet until something relevant happens [5]:

- **Select columns.** A comma-separated list of column names. The flow runs only when one of these columns is part of the update. Microsoft warns that the flow runs "even when the values included are the same as existing values", that lookup columns are not supported here, and that you should not include columns that are always present in an update, such as the primary key [5].
- **Filter rows.** An OData expression that must be true after the change is saved. Microsoft's example is `firstname eq 'John'` [5]. For a closed case you could filter on the status column having the resolved value.

Without these filters, every save of a record can start a run. Microsoft notes that "When multiple updates occur to a single row in a table, Power Automate evaluates the trigger for each update, even if the updated values are the same", which "can result in multiple flow runs" [5]. Several runs can mean several emails to the same customer.

Two more trigger settings are useful for email sequences:

- **Delay until.** A time stamp that holds the trigger until a set UTC time. Microsoft points out that this property "never expires", unlike the normal Delay until action [5]. That makes it handy for "check in three days after the case closed".
- **Run as.** Each Dataverse action can run as the flow owner, the user who changed the row, or the row owner. The flow owner needs the privilege **Act on Behalf of Another User**, which the Delegate role includes [5].

### Build the personal part with data and branches

The video's example is a closed support case. A generic flow sends "Thanks for contacting us". A better flow reads more data first:

1. **Get the context.** Use **Get a row by ID** to read the customer (contact) and the related product. Use **List rows** to count earlier cases or orders for this customer.
2. **Branch on who the customer is.** A **Condition** or **Switch** action splits first-time customers from repeat customers, or one case type from another. The video suggests an onboarding link for a first case and technical tips for a repeat customer.
3. **Fill the email with dynamic content.** Name, product, case title, the agent who solved it. The Send an email (V2) action accepts "static text or values from previous actions by using dynamic content" [6].
4. **Format it properly.** In the new designer, the **Body** field has rich text controls. In the classic designer you can paste HTML through the **</>** button, or design the email in Outlook first and copy its HTML [7].
5. **Choose the sender.** Use **Send an email (V2)** for your own mailbox, or **Send an email from a shared mailbox (V2)** so replies land in a team mailbox. The shared mailbox route needs send permissions from the mailbox admin [6]. If the email should appear on the case timeline in Dynamics 365, create an **Email** row with the Dataverse connector and send it with the bound action **SendEmail** instead; the sender's mailbox must be set up for server-side synchronization.

You do not need AI for this. A few well-chosen columns and one or two conditions make an email feel written for one person.

### Add guardrails against over-mailing

Personalization without limits turns into spam. The video recommends two guardrails, and both are easy in Power Automate:

- **Suppression rule.** Before sending, check when this contact last got an automated email. The simplest way for beginners is a custom date column on the contact, for example "Last automated email". The flow reads it, skips the send if it is less than seven days old, and updates it after each send.
- **Frequency cap.** Count automated emails in the last seven days. If you track sends as rows in a small log table, **List rows** with a date filter gives you the count. The video's example cap is "no more than two automated emails per seven days".

Add one rule of your own: no survey while a major incident is open for this customer.

### Close the loop with feedback

The email video ends with listening. A survey score can trigger the next step: a low score creates a task for a team lead, a high score sends a thank-you. If survey answers land in Dataverse, watch the score column and branch on its value. The video also suggests A/B tests and a Power BI report on reply and unsubscribe rates once the basic flow runs well.

### When Power Automate is the wrong email tool

Two limits matter before you send to hundreds of customers.

**Exchange Online sending limits.** As of December 2026, a mailbox can send to 10,000 recipients per day, up to 1,000 recipients per message, and 30 messages per minute [9]. Microsoft states that "Exchange Online isn't suited to accommodate bulk-mailing scenarios" and that senders of "legitimate bulk commercial email (for example, customer newsletters) should use third-party providers that specialize in these services". It also points to Azure Communication Services email for high-volume sending [9].

**Connector limits.** The Office 365 Outlook connector allows 300 API calls per connection per 60 seconds, and one email counts as one call regardless of the number of recipients [8]. Microsoft also warns about a quiet risk: if **Send an email (V2)** returns a 504 timeout and the default retry runs, "duplicate emails are possible" [8].

So a rule of thumb: Power Automate with Outlook is fine for service follow-ups, approvals and internal notices. Newsletters and marketing campaigns belong in a marketing tool. Inside Dynamics 365 that is **Customer Insights - Journeys**, which handles segments, consent and journeys. The two can work together: a custom trigger in a journey can also start a Power Automate flow that begins with the Dataverse trigger **When an action is performed** [10]. Note that the journey does not expose the contact ID directly, so Microsoft's guide passes it as a trigger attribute and runs the flow "once for every contact in the journey" [10].

## Part 2: Power Automate vs Logic Apps

Now to the second video. Power Automate is easy to start with, and that is its strength. The question is what happens when a flow becomes business-critical or high-volume.

### What the two services have in common

Microsoft describes both as "*designer-first* integration platforms" that "integrate with various software-as-a-service (SaaS) and enterprise applications" with "similar workflow designers". Their connectors "share some overlap", and each also has its own [1]. They even share the same expression language for things like `formatDateTime()` and `concat()`, which you met in [your first flows](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-for-beginners/).

The difference is who they are for. Microsoft's own wording: "Power Automate empowers business users, office workers, and citizen developers to build simple integrations without having to work with IT or developers or to write code", while "Azure Logic Apps supports integrations ranging from little-to-no-code scenarios to more advanced, codeful, and complex workflows", such as B2B processes [1]. It adds that "a business workflow can also grow from simple to complete over time" [1]. That growth is exactly the moment this unit is about.

### Side-by-side comparison

| Topic | Power Automate | Azure Logic Apps (Standard) |
|---|---|---|
| Built for | "Workflow automation for citizen developers and business users" [2] | Enterprise integration, high volume, developers and IT |
| Where you build | make.powerautomate.com, Teams, SharePoint, Power Apps | Azure portal or Visual Studio Code [2] |
| Who owns it | A user (plus co-owners) | An Azure resource; access is assigned at resource level, so "if the workflow creator leaves, you don't lose access" [2] |
| Scale | "Suitable for lower-scale automation, limited by shared resources" [2] | "Large scale workflows with high throughput and low latency" [2] |
| Triggers people use | Buttons, Power Apps, Teams, SharePoint, approvals | Requests, schedules, events, connectors; Microsoft lists flow buttons and similar user triggers only for Power Automate [2] |
| Security extras | Environment, DLP policies | Virtual network integration, private endpoints, managed identity [2] |
| Versioning and deployment | Solutions and pipelines; "Limited versioning" in Microsoft's table [2] | "Full Git integration using CI/CD pipelines" [2] |
| Billing | Per user or per flow license [13] | Per execution (Consumption) or hosting plan (Standard) in your Azure subscription [11] |

### Limit 1: the request budget your license gives you

The second video calls throttling a "silent killer". The facts behind it are on the Power Automate limits page [4]. Every action in a flow is a Power Platform request: "from initializing variables to a simple compose action". "Both successful and failed actions count toward the limits. Retries and requests from pagination also count" [4].

Your license decides your **performance profile** [4]:

| Profile | Typical licenses (simplified) | Requests per 24 hours (approx.) |
|---|---|---|
| Low | Microsoft 365 plans, Power Apps per app, Power Automate Plan 1, Dynamics 365 Team Member, trials | 10,000 |
| Medium | Power Automate Premium, Power Apps per user, Dynamics 365 Enterprise and Professional plans | 200,000 |
| High | Power Automate Process license, per flow plan | 500,000 |
| Unlimited Extended | Pay-as-you-go flows, Dynamics in context flows running under a service principal | 10,000,000 |

There is also a cap of 100,000 requests per five minutes, and a loop limit: an **Apply to each** handles at most 5,000 items on Low and 100,000 on the other profiles [4].

A note on the video: it mentions "5,000 actions per day". That number is out of date. As of December 2026, the Low profile allows about 10,000 requests per 24 hours, and Microsoft says these are "approximations", "not guarantees" [4].

One change is coming that beginners should know about. Microsoft is in a licensing transition period, which "ends for cloud flows that run under user licenses in a phased rollout starting April 2027". After that, "a user's flows share the user's action limit, so splitting a workload across more flows doesn't add capacity" [4]. A Process license gives a flow its own capacity, and you can stack several on one flow, each adding 250,000 actions per day [4].

Quick arithmetic: 25 actions inside an **Apply to each** over 400 rows use about 10,000 requests, a whole day's Low budget.

### Limit 2: cost grows with people, not runs

Power Automate Premium is listed at $15.00 per user per month, paid yearly, and the Process plan at $150.00 per bot per month, as of December 2026 [13].

Logic Apps bills differently [11]:

- **Consumption** (multitenant): you pay per execution of each operation. There is an "initial number of free built-in operations" per Azure subscription. Managed connector calls follow Standard or Enterprise connector pricing. Retries count: "an action that executes with 5 retries is metered and billed as 6 executions". A **For each** loop over 10 items with one action counts as 11 executions [11].
- **Standard** (single-tenant): you pay for a hosting plan and pricing tier, "billed for reserved capacity and dedicated resources whether or not you use them". Built-in operations are unlimited and free; managed connector calls are billed per call [11].

So Consumption is cheap for rare runs and can surprise you when a loop runs over thousands of items. Standard is predictable once volume is steady.

## A beginner decision checklist

Answer these questions for your workflow. Each "yes" in the right column is a reason to involve Logic Apps or your IT integration team.

| Question | Stay in Power Automate | Consider Logic Apps |
|---|---|---|
| Who starts it? | A person: a button, a Power Apps screen, a Teams message, an approval | A system: a schedule, a queue, another application |
| How many runs and items? | Dozens to a few hundred runs per day, small loops | Thousands of items per run, nightly batches |
| Is your daily request budget a problem? | Well under your profile's limit [4] | Close to or above it, even with a Premium license |
| Who must own it in a year? | A team with co-owners | IT, independent of any one person [2] |
| Network and secrets | Cloud services with standard connectors | Private networks, managed identity, Key Vault [2] |
| Deployment | Solutions within Power Platform | Git and CI/CD pipelines with test and production [2] |
| Customer-facing marketing volume | No | Use a marketing tool instead (see Part 1) |

The second video gives its own rule of thumb: more than 20 conditions, triggers from several sources, calls to external services, or sensitive data mean you have outgrown the "hobby phase". That is a reasonable warning sign, but it is the video's opinion, not a Microsoft rule. Use the table above with your own numbers.

## The hybrid model: Power Automate in front, Logic Apps behind

The second video's best advice is not "move everything". It is a split of duties: Power Automate where people interact, Logic Apps for the heavy processing.

1. **The Logic App starts with a Request trigger.** That gives it an HTTP endpoint that another workflow can call.
2. **Power Automate calls it.** For Consumption logic apps, Microsoft documents a ready path: in the Azure portal, open the logic app's **Overview** page and select **Export** > **Export to Power Apps**. This creates a custom connector in the Power Platform environment you choose. The export only works when the workflow starts with the **Request** trigger, and only for Consumption workflows in multitenant Azure Logic Apps [12]. You then add that custom connector as an action in your flow [12].
3. **The Logic App does the bulk work** and returns a short result, such as a count of processed items.
4. **Power Automate tells the person.** A Teams message, an approval or an email with the summary.

The video's example: a flow starts when a SharePoint item is submitted for approval, sends only IDs and metadata to a Logic App endpoint secured with Microsoft Entra ID, and the Logic App processes hundreds of approvals in parallel, updates Dataverse and sends a summary back. The user sees one clean confirmation.

Custom connectors and the connectors you are allowed to combine are governed by your admin's data policies. [Unit 18](https://www.m365.fm/learn/course/power-platform-foundations/power-platform-dlp-policies/) explains DLP policies, and [unit 19](https://www.m365.fm/learn/course/power-platform-foundations/citizen-developer-program/) covers custom connectors.

## Moving a flow to Logic Apps: what to expect

The second video says you can "export the definition from Power Automate, import it into Logic Apps" and let Azure scale it. Be careful with that. Microsoft's current migration guide (last updated July 2025) lists the benefits of Logic Apps Standard but does not describe a one-step export or a migration tool [2]. What it does describe is testing [2]:

- **Connections:** "Manually recreate connections. Follow with rigorous security and functionality testing, especially for services such as SQL Server and Azure Key Vault."
- **Functional testing:** "Make sure that migrated flows retain their original logic and produce consistent outputs."
- **Security validation:** confirm the workflow meets your security policies.
- **Performance testing:** confirm the high-volume workflow now performs as needed.

In practice, plan a migration as a careful rebuild with your IT or Azure team, using the old flow as the specification. Your job as a beginner is to recognize the signs early and bring the right people in.

## Worked example 1: the case follow-up that stopped spamming

**Situation.** A service team uses Dynamics 365 Customer Service. A flow sends "Thanks, your case is closed" whenever a case changes. Customers complain about three identical emails for one case.

**Cause.** The trigger watches all modifications. Agents save the case several times while closing it, and each save starts a run [5].

**Fix, step by step:**

1. Set **Change type** to Modified and **Scope** to Organization.
2. In **Select columns**, enter only the status column, so other edits do not start the flow [5].
3. In **Filter rows**, keep only resolved cases (`statecode eq 1`).
4. Add **Get a row by ID** for the customer, and **List rows** to count earlier resolved cases.
5. Add a **Condition**: first case gets a "getting started" link, repeat customers get two tips about their product.
6. Check a "Last automated email" date on the contact. If it is less than seven days ago, stop.
7. Send from the team's shared mailbox with **Send an email from a shared mailbox (V2)** [6], then update the date.

**Result.** One email per closed case, never more than one per week per customer, with content that fits the customer's history. The flow uses only a handful of actions per run, well within a Medium profile's budget [4].

## Worked example 2: the nightly sync that outgrew its flow

**Situation.** A finance analyst built a scheduled flow that reads 3,000 invoice lines from an ERP export every night, checks each line and writes it to Dataverse. It runs under a Microsoft 365 license.

**Check the numbers.** The flow has eight actions inside the loop. 3,000 × 8 = 24,000 requests per night, more than twice the Low profile's approximate 10,000 per 24 hours [4]. The loop stays under the Low profile's 5,000-item **Apply to each** cap [4], so the request budget is the real limit. The flow works in testing with 100 lines and slows down or fails in production.

**Options:**

| Option | What it means | Good when |
|---|---|---|
| Premium license for the owner | Medium profile, about 200,000 requests per day [4] | Volume is stable and a person owns the flow anyway |
| Process license on the flow | High profile, its own capacity, stackable [4] | The flow is business-critical and must not share the owner's budget |
| Logic App for the batch | Pay per execution or hosting plan [11], resource-level access [2] | IT will own it, volume grows, or Git deployment and monitoring are needed |

**Decision.** The team keeps a small Power Automate flow that sends the analyst a morning summary, and IT builds the nightly batch as a Logic App. This is the hybrid model from the video, chosen for ownership and volume, not because Power Automate is "bad".

## Common mistakes

- **Triggering on every change.** No **Select columns**, no **Filter rows**, and customers get duplicates [5].
- **Using Outlook for newsletters.** Exchange Online is not meant for bulk commercial email [9].
- **Ignoring retries.** Retries count toward request limits [4] and can send duplicate emails after a 504 [8].
- **Counting runs instead of actions.** A loop multiplies actions. Request limits count actions [4].
- **Splitting a big flow into many small flows to get more capacity.** After the transition period, a user's flows share one action limit [4].
- **Moving to Logic Apps without an owner.** Someone must run the Azure subscription. Decide that first.

## Limits and licensing (as of December 2026)

- **Power Automate requests per 24 hours:** about 10,000 (Low), 200,000 (Medium), 500,000 (High), 10,000,000 (Unlimited Extended) [4].
- **Licensing transition:** ends for cloud flows under user licenses in a phased rollout starting April 2027 [4].
- **Outlook connector:** 300 calls per connection per 60 seconds; 49 MB maximum email size [8].
- **Exchange Online:** 10,000 recipients per day, 30 messages per minute [9].
- **Power Automate Premium:** $15.00 per user per month, paid yearly; Process $150.00 per bot per month [13].
- **Logic Apps:** Consumption per execution with an initial free built-in allowance; Standard per hosting plan [11].
- **Dynamics 365 users:** Enterprise and Professional plans fall in the Medium profile [4].

## FAQ

### What is the difference between Power Automate and Logic Apps?

Both build workflows with a visual designer and connectors. Power Automate is made for business users and personal or team automation. Logic Apps is an Azure service for enterprise integration with Azure management, Git deployment, network isolation and higher scale [1][2][3].

### When should I use Logic Apps instead of Power Automate?

When the workflow runs at high volume, keeps hitting request limits, must not depend on one person's account, needs private networking or managed identity, or must be deployed through CI/CD [2][4].

### Can Power Automate call a Logic App?

Yes. A Consumption logic app that starts with the Request trigger can be exported as a custom connector with **Export** > **Export to Power Apps**, then used as an action in a flow [12].

### How many emails can Power Automate send per day?

Power Automate sends through your mailbox, so Exchange Online limits apply: 10,000 recipients per day and 30 messages per minute [9]. The Outlook connector also allows 300 calls per minute per connection [8].

### How do I send personalized emails from Dynamics 365 with Power Automate?

Use the Dataverse trigger **When a row is added, modified or deleted** with filters, read related rows, branch with conditions, and fill **Send an email (V2)** with dynamic content [5][6].

### How do I stop a Dataverse flow from triggering too often?

Use **Select columns** so only specific column updates start the flow, and **Filter rows** with an OData expression [5].

### Is Logic Apps cheaper than Power Automate?

It depends on volume. Consumption bills every execution, including retries and loop items [11]; Power Automate costs per user or per flow [13].

## Conclusion and next steps

Power Automate is a good place to start, and for many Dynamics 365 emails it is all you need. Make the trigger precise, read a little more data, branch on who the customer is, and cap how often you write. Then keep an eye on volume. When a flow becomes a nightly batch, a business-critical integration or an orphan waiting to happen, Logic Apps is the next step, usually next to Power Automate rather than instead of it.

Next steps:

1. Open your busiest Dataverse flow and add **Select columns** and **Filter rows**.
2. Add a "last automated email" check before every customer email.
3. Find your license's performance profile and estimate one run's actions.
4. If a flow is close to the limit, talk to IT about a Process license or a Logic App.
5. Keep newsletters in a marketing tool, not in Outlook.

The next unit, [New AI tools for makers](https://www.m365.fm/learn/course/power-platform-foundations/copilot-in-power-apps/), shows how Copilot builds apps and formulas for you. To see where Power Automate fits in the whole platform, revisit [Power Platform at a glance](https://www.m365.fm/learn/course/power-platform-foundations/what-is-microsoft-power-platform/). All units are on the [course page](https://www.m365.fm/learn/course/power-platform-foundations/).

Related on m365.fm: [Azure Logic Apps](https://www.m365.fm/entity/azure-logic-apps/) · [Power Automate](https://www.m365.fm/entity/power-automate/) · [Dynamics 365 Customer Insights - Journeys](https://www.m365.fm/entity/dynamics-365-customer-insights-journeys/) · [Dataverse long-running work and webhook callbacks in Azure Logic Apps](https://www.m365.fm/community/u/mirko-p/blog/dataverse-webhooks-and-long-running-work-in-logic-apps/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page or in its `ms.date` metadata. Sources marked (GitHub) were read from the public Microsoft Learn source files on raw.githubusercontent.com/MicrosoftDocs because the shared web fetch budget was used up; the URL given is the published Learn page.

1. Choose the right integration and automation services in Azure (last updated September 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-functions/functions-compare-logic-apps-ms-flow-webjobs (S)
2. Power Automate migration to Azure Logic Apps (Standard) (last updated July 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/power-automate-migration (S, also GitHub)
3. Frequently asked questions about Power Automate (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/frequently-asked-questions (S)
4. Limits of automated, scheduled, and instant flows (last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/limits-and-config (S, GitHub)
5. Trigger flows when a row is added, modified, or deleted (last updated May 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger (S, GitHub)
6. Create flows for popular email scenarios (last updated August 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/email-top-scenarios (S, GitHub)
7. Customize email in flows (last updated January 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/email-customization (S, GitHub)
8. Office 365 Outlook connector reference. Microsoft Learn. https://learn.microsoft.com/en-us/connectors/office365/ (S)
9. Exchange Online limits (last updated November 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits (S)
10. Trigger journeys or Power Automate flows with custom triggers, Customer Insights - Journeys (last updated October 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-custom-actions (S)
11. Usage metering, billing, and pricing for Azure Logic Apps (last updated July 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-pricing (S, GitHub)
12. Call Consumption logic app workflows from Power Apps (last updated March 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/call-from-power-apps (S, GitHub)
13. Power Automate pricing (US). Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing/ (S)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 11 "Emails, Dynamics 365 and Logic Apps". Videos: HrqW_RZh91k "Personalized Emails with Power Automate and D365" and G22qnegrSAE "Power Automate vs Azure Logic Apps: When to Migrate". German transcripts and English summaries from `data/video_seo/en.json.gz` reviewed. Both videos open with an ad for a community event (not used).
- Video flags (in the text): "5,000 actions per day" is outdated, Low profile is about 10,000 per 24 hours [4]; "export the definition and import into Logic Apps" is not described in Microsoft's current migration guide [2]; statistics (Campaign Monitor, Gartner, 22%, 40%, 90 to 10 minutes, 30% cost) not verified and marked as illustrations; ">20 conditions" checklist presented as the video's opinion.
- Boundaries: failed flows and run history are unit 10 (linked); DLP unit 18 and custom connectors unit 19 (linked); VNET, deployment slots and Standard hosting tiers left to the sister course.
- Not from a source: suppression and frequency cap design (custom date column, log table), both worked examples (illustrative), the 25 × 400 and 3,000 × 8 arithmetic, the decision checklist rows (built from [2][4][9]).
- Not verified: the Customer Insights - Journeys overview page (consent features) could not be opened because the web fetch budget ran out, so consent is mentioned only in general terms. The HTTP connector's license tier is not stated in the text for the same reason.
- Volatile: request limits and transition period [4], connector limits [8], Exchange limits [9], prices [11][13].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the German transcripts of both videos and the sources above, all opened today. WebFetch budget ran out midway; sources 2, 4, 5, 6, 7, 11, 12 read from the MicrosoftDocs GitHub source files (noted in Sources).
- Internal links checked: course page (3x), units 1, 2, 10, 12, 18, 19 (slug list); entities azure-logic-apps, power-automate, dynamics-365-customer-insights-journeys, mirko-peters (data/entities.json); community post dataverse-webhooks-and-long-running-work-in-logic-apps (approved, publish true in imports/blog/en).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4583.
- Open: Customer Insights - Journeys consent details not verified (see above).

### Round A: fact check 2026-12-04

- Fallback: the shared WebFetch budget was used up (rate limit on the first fetch), so Learn sources were read via curl from the MicrosoftDocs source files on raw.githubusercontent.com (power-automate-docs, powerapps-docs, power-platform).
- Confirmed on the limits page [4]: performance profiles (Low includes Microsoft 365 plans, about 10,000 requests per 24 hours as transition-period approximations), 100,000 per 5 minutes, Apply to each 5,000/100,000, transition period ending in a phased rollout from April 2027, Process stacking adds 250,000 actions per day. Prices consistent with unit 1 ($15 Premium, $150 Process).
- No corrections needed.
- Word count (H1 to end of conclusion): 4588.
- Open: Customer Insights - Journeys consent page still not opened (WebFetch limit, no public GitHub source found); the text names consent only in general terms, which is safe. Exchange Online limits [9] not reopened.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer gives the decision rule before the first H2. Keyword in H1, intro and the Part 2 H2. Meta lengths fine.
- Expert additions: Dataverse Email row plus bound action SendEmail when the email must show on the Dynamics 365 case timeline (needs server-side synchronization); concrete filter `statecode eq 1` for resolved cases. Fixed worked example 2, which presented the 5,000-item loop cap as a problem for 3,000 lines.
- Cut: a filler sentence, a repeated Logic Apps ownership quote, a pricing caveat.
- Links: course page 2x, previous unit 10 and next unit 12 correct; FAQ 7 questions.
- Word count (H1 to end of conclusion): 4586.
- Open: Customer Insights - Journeys consent page still not opened (from Round A).
