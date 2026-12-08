# SEO metadata

| Field | Value |
|---|---|
| Meta title | Fabric Activator: Real-Time Alerts, Rules and Actions (53 characters) |
| Meta description | How Fabric Activator turns Power BI and eventstream data into alerts and actions: rules, conditions, Teams, Power Automate, limits and capacity cost. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-activator-real-time/` |
| Main keyword | Fabric Activator |
| Search intent | Practical and informational: "What is Fabric Activator, how do I set up real-time alerts and automated actions on my data, and what will it cost and break?" Audience: Power BI and Fabric developers, analytics engineers and Fabric admins |
| Secondary keywords | Activator rules, Fabric real-time alerts, Power BI set alert, Activator Power Automate, eventstream Activator destination, Activator capacity consumption, Activator limitations, Data Activator |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,559 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Fabric Activator real-time alerts tutorial Power BI rules". Page one is almost entirely Microsoft Learn: the Activator documentation hub, "What is Fabric Activator?", the Power BI alert article, the Real-Time Dashboard alert article and the sample-data tutorial. Several older Learn URLs still use the former name "Data Activator".

| Page | Strengths | Gaps |
|---|---|---|
| Learn "What is Fabric Activator?" (April 2026) | architecture, objects, rules, action targets | long, abstract, no decision help on which source to use |
| Learn "Create an alert in Power BI report" | click path for Set alert and Open in Activator | no design advice, no cost view |
| Learn limitations, latency and capacity pages | hard numbers | scattered across three pages, nobody connects them to a design |
| Older "Data Activator" pages and blog posts | early examples | outdated name, preview-era screens, preview items were deleted in March 2025 |

**Gaps this article fills:** Microsoft documents each Activator feature on its own page. Nobody puts the pieces into one working order: pick the source, model the object, choose a condition that does not spam, pick the action, then check the limits and the capacity bill. This article does that, with a cost calculation from Microsoft's published meter rates, a worked example for a cold-chain scenario and a list of the traps that show up only after go-live (owner-bound Power BI alerts, Teams channel support, stopped rules that still cost money). Git and deployment of Fabric items is unit 16, Copilot is unit 18; both are only linked.

---

# Fabric Activator: Real-Time Alerts and Automated Actions on Your Data

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Fabric Activator is the no-code rules engine in Microsoft Fabric Real-Time Intelligence. It watches data from eventstreams, Power BI reports, Real-Time Dashboards, KQL querysets and Fabric or Azure events, evaluates your conditions per business object, and fires an action when a condition is met: an email, a Teams message, a Power Automate flow or a Fabric item such as a pipeline or notebook [1]. You start it from the **Set alert** button in a Power BI report or by adding an Activator destination to an eventstream [7][11]. It runs on your Fabric capacity, and every active rule costs capacity units even when no data arrives [6].

> **Key takeaways**
> - Activator closes the gap between seeing a change and acting on it. It does not replace your reports. It reacts to them and to streams.
> - Think in objects, not rows: events are grouped by an ID such as a device or store, and each rule is evaluated per object [1].
> - Prefer state changes ("becomes", "decreases below") over plain filters ("is less than"). Microsoft itself warns that stateless filters can be too noisy [2].
> - Actions go beyond notifications: pipelines, notebooks, dataflows, Spark jobs, User Data Functions, copy jobs and Power Automate flows [1][9]. External APIs are reached through Power Automate or code, not directly.
> - Hard limits matter: 10,000 events per second per rule, 500 rules per Activator item, 30 emails or Teams messages per rule, recipient and hour [5].
> - Cost: each active rule bills 0.02222 CU hours per hour, plus per-event ingestion and computation, as of December 2026 [6]. Stopping a rule does not stop that charge. Only deleting the rule does.

> **About this unit:** This is unit 17 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Git integration and PBIP](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-git-integration-pbip/). The next unit covers [Copilot in Microsoft Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/copilot-in-microsoft-fabric/).

## Why reports alone are not enough

A Power BI report tells you what happened at the last refresh. Someone still has to notice the change, decide and act. The video in this unit, "Fabric Data Activator: Real-Time Automation Explained", calls this the missing link in the data loop: the slowest part is the human who must notice and act.

Microsoft describes [Fabric Activator](https://www.m365.fm/entity/fabric-data-activator/) as "a no-code event detection engine that transforms data streams into automated actions" [1]. It monitors sources "with low latency (subsecond for stateless rules on streaming data)" and starts actions when thresholds are met or patterns are detected [1]. In practice that means three kinds of jobs:

- **Notify the right person**, with context, when something changes that they own.
- **Start a process** in Fabric, such as a pipeline that quarantines bad data or a notebook that scores a model.
- **Hand off to another system** through Power Automate, such as a ticket in a service desk or a task in Microsoft To Do [8].

Two notes on the video. It uses the old name "Data Activator"; the item is now called Activator and became generally available in November 2024 [5]. It also talks about "Synapse pipelines" and about Activator "sending an API call" to a supplier. In current Fabric, you trigger a Fabric pipeline, and calls to outside systems go through a Power Automate custom action or a User Data Function [1][8][9]. The idea holds. The plumbing is different.

## How Activator thinks: events, objects, properties, rules

Activator has its own vocabulary. If you skip it, your first rules will fire too often or not at all.

| Concept | What it means | Example |
|---|---|---|
| Event | One record that arrives, with a timestamp, a payload and an ID field [1] | `{"PackageID": "PKG123", "Temperature": 25}` |
| Object | The business thing you monitor, built by grouping events on an ID column [1] | Package, freezer, store, customer account |
| Object instance | One specific object [1] | Package PKG123 |
| Property | A field of the object that you track over time [1] | Temperature, stock level |
| Rule | A condition plus an action, evaluated per object [2] | "Temperature rises above 8 °C, then email the driver" |
| Action | What happens when the rule fires [1] | Email, Teams, Power Automate, Fabric item |

The key design idea is that "rules are scoped to objects, meaning all evaluation logic is object-aware and independent across instances" [1]. A rule on `bikepoint_id` runs a separate evaluation for each bike station. That is why one rule can watch thousands of devices without you writing a loop.

### Three types of rules

Microsoft distinguishes three rule types [2]:

1. **Rules on events.** You get an activation for every incoming event, or for every event where a column meets your condition. Good for "tell me each time a failure event arrives".
2. **Rules on object events.** You bundle columns into an object and react when an event for that object arrives, or when an object event meets a condition. You also see which instance fired.
3. **Rules on properties.** You monitor the state of a property over time, for example whether the temperature of a package stays within a range.

### Stateless and stateful

A **stateless** rule checks each event on its own, such as `value < 50`. A **stateful** rule remembers the previous state per object, such as `DECREASES`, `BECOMES` or `EXIT RANGE` [2]. Stateful rules "only fire on entry into a new state, preventing repeated firings in unchanged conditions" [2].

This difference decides whether users trust the alerts. Microsoft says stateless filters "might be too noisy" and recommends `DECREASES` or `BECOMES` "to reduce false positives and spam" [2]. The video makes the same point: alerts that all look the same get ignored.

## Where Fabric Activator gets its data

Activator treats every source as a stream of events [1]. The sources fall into two groups, and the group decides how fast and how expensive your rule is.

| Source | How data arrives | Typical latency driver |
|---|---|---|
| Eventstream | Pushed, event by event, from Event Hubs, IoT Hub, custom endpoints and others [1] | Near real time; aggregation windows and late-arrival wait add delay [4] |
| Fabric events | Workspace item events, for example item created or job failed [1] | Event delivery |
| Azure events | For example Blob Storage create or delete events [1] | Event delivery |
| Power BI report | Periodic query of the semantic model behind a visual; "a slow-moving eventstream" [1] | Query frequency and model refresh [10] |
| Real-Time Dashboard and KQL queryset | Periodic KQL query [10] | Query frequency [10] |
| Warehouse SQL query (preview) | SQL query on a schedule, conditions on the result set [1] | Schedule |

Power BI, KQL querysets and Real-Time Dashboards are **query sources**. Activator runs a query on a schedule that you set under **Manage Source > Run query every** [10]. Querying more often makes rules react faster, and "the more often you query your data, the more capacity you use" [10]. A Power BI alert cannot be faster than the semantic model behind it. If the model refreshes once a night, a five-minute query frequency only wastes capacity.

Some sources are not supported: alerts on reports with Dynamic M parameters, alerts from the Fabric or Power BI Capacity Metrics app and alerts from a SQL analytics endpoint [5]. For Power BI, Activator supports common visuals such as column, bar, line, area, pie, donut, gauge, card and KPI, plus map visuals that use the Location field (not latitude and longitude) [5].

## Path 1: create an alert from a Power BI report

This is the fastest way in, and it is where most Power BI teams start. Before you begin, check three prerequisites [7]:

- The workspace runs on a Fabric capacity.
- You have edit access to the report.
- A Fabric admin has enabled the tenant setting **All Power BI users can see "Set alert" button to create Fabric Activator alerts**.

Then follow these steps [7]:

1. Open the report in the Power BI service in **editing view**. The button does not show in reading view.
2. Select **Set alert** on the ribbon, or open a visual's **More options (...)** and select **Add alert**.
3. Under **Select save location**, pick the workspace and either an existing Activator item or **Create a new activator item**. One Activator item can hold many alerts, so group related alerts together.
4. Pick the measure. The visual it belongs to is highlighted.
5. Choose the condition. **Changes** fires when the value changes, increases or decreases by an amount or a percentage. **Becomes** fires when the value becomes greater than, less than or equal to a value, or enters or leaves a range.
6. Under the action, choose **Teams** or **Email** and the recipients. Select **Apply**.

Two details cause tickets later. Power BI uses the filters active when you created the alert; changing them afterwards "has no effect on the alert logic" [7]. And if a visual shows several series, such as sales per store, the rule applies to each series separately [7].

### When to open the alert in Activator

The report's alert pane offers only basic conditions and notifications. For more, select **Open in Activator** at the bottom of the Alerts window. There you can set finer conditions and add Power Automate actions [7]. Be aware that this is a one-way door. Once you change a rule in the Activator editor, it becomes an advanced alert and "you can't update them in the Power BI report user interface anymore" [7].

### The owner problem

The metric that Activator creates during Power BI setup is owned by the user who created the alert, and only that user can query it. If that person loses access, ingestion can stop and alerts may no longer fire. To move the alert to someone else, you must recreate the ingestion and its rules [5]. Document every alert owner and add alert review to your leaver process.

## Path 2: rules on streaming data with an eventstream

For data that changes every second, such as sensors, clicks or transactions, use an eventstream as the source. Eventstream is the Fabric item that ingests, transforms and routes events without code [1]. Activator is one of its destinations [11].

Prerequisites [11]:

- A workspace in Fabric capacity or trial license mode, with Contributor or higher permissions.
- Each event is a JSON dictionary.
- One key in that dictionary is a unique object ID, such as `PackageID`.

Steps [11]:

1. Open the [eventstream](https://www.m365.fm/entity/eventstream/) in **Edit mode**.
2. Select **Add destination > Activator**.
3. Enter a destination name, pick the workspace, and select an existing Activator or **Create new**.
4. Select **Save**, then **Publish**.
5. In **Live** view, select the Activator destination, then **Add rule**, and define the condition and action.

For anything beyond a simple condition, open the Activator item itself. There you assign events to objects, choose the ID column and pick the properties you want to monitor [1].

## Conditions and summarizations without noise

The **Definition** pane of a rule has three settings that work together: **Summarization**, **Condition** and **Property filter** [3].

**Summarization** turns raw events into one value per rolling window. You choose an operation (Average, Minimum, Maximum, Sum or Total), a **Window size** and a **Step size**. Both can range from 10 seconds to 24 hours [3]. Note the difference between Sum, which adds up values, and Total, which counts events [3].

**Conditions** come in groups [3]:

| Group | Examples | Use it for |
|---|---|---|
| Numeric change | Increases above, Decreases below | Crossing a threshold, fires once per crossing |
| Numeric state | Is greater than, Is between | Every event in a state (noisy) |
| Text change / state | Changes to, Contains | Status fields such as "Failed" |
| Logical change / state | Becomes true, Becomes false | Flags from upstream checks |
| Common change | Changes | Any change of a field |
| Heartbeat | No presence of data, Object first appearance | A sensor or feed that goes silent; a new customer or device |

The **heartbeat** conditions are underrated. "No presence of data" fires when no new events arrive within a set time [3]. That catches the failure nobody sees on a dashboard: the feed that stopped.

Values in a condition can be literals or references to another property on the same data, using the `@` key [3]. That lets you compare stock with a per-store reorder point instead of hard-coding one number for all stores.

Rules support AND and OR logic, so you can build conditions like "temperature decreases AND status becomes critical" [2].

## Actions: from a Teams message to a pipeline run

When a rule fires, Activator "sends information about what happened and continues monitoring without waiting for the action to complete" [1]. Your action targets, as of December 2026 [1][9]:

| Action | Good for | Watch out for |
|---|---|---|
| Email | People outside Teams-heavy teams | Internal addresses or verified domains only; no guests or external addresses [5] |
| Teams message | Fast attention from a person or group chat | Group chats must be recently active; channels are listed in the overview but the limitations page says channels are not currently supported [1][5] |
| Power Automate flow (custom action) | Tickets, ERP, CRM, line-of-business apps | Flow runs are capped at 10,000 per rule per hour [5] |
| Fabric pipeline or dataflow | Move, reload or quarantine data | Lifecycle tools and parameter types [5][9] |
| Notebook or Spark job definition | Scoring, diagnostics, heavier logic | Capacity use of the job itself |
| User Data Function | Custom business logic in code | Not supported with Git and deployment pipelines yet [5] |
| Copy job | Copy data between sources and destinations | Copy jobs take no parameters [9] |
| Publish business event (preview) | Event-driven chains | Preview status |

### Custom actions with Power Automate

A custom action is a reusable link between Activator and a Power Automate flow [8]. A person who knows [Power Automate](https://www.m365.fm/entity/power-automate/) builds it once. After that, other Activator users can use it in any rule without knowing Power Automate [8]. The flow:

1. In a rule's **Definition** pane, go to **Action > Type > New custom action**.
2. Name it, for example "Create service ticket", and define **input fields** such as asset ID, severity and message.
3. Select **Copy** to copy the connection string, then **Open flow builder**.
4. In Power Automate, paste the connection string into the Activator trigger step, then add your actions.
5. Read your input fields with `triggerBody()?['customProperties/NAME_OF_INPUT_FIELD']` [8].
6. Save the flow, return to Activator and select the custom action in your rule.

This is how the video's supplier order and Dynamics 365 work order examples work today: the flow carries the call, with its connector and authentication.

### Fabric items with parameters

To start a pipeline, notebook, dataflow, Spark job, function or copy job, choose the action type and pick the item from the OneLake catalog pop-up [9]. In preview, you can pass parameter values: select **Edit action** and enter the parameter name and type exactly as defined in the item. Activator accepts string, boolean and number parameters, and all parameter types for User Data Functions [9]. Numbers must use a dot as decimal separator. `123,45` is read as 0, which is an easy bug for teams in German or French locales [9].

Use **Test action** before you select **Start**. **Stop** only appears while a rule is active [9].

## Latency: what "real time" really means

Activator results are "near instantaneous", but latency "can be up to 10 minutes" in some cases [4]. Three factors drive it [4]:

- **Late arrival tolerance.** Events can arrive late or out of order. The setting **Wait time for late-arriving events** (in **Advanced settings** of the rule definition) defaults to two minutes. A rule with a wait time has at least that much latency.
- **Backend processing.** Comparing with previous events or processing large volumes can add up to one minute.
- **Aggregation.** A rule that averages over four hours can only fire when the window completes. An event at 12 PM that meets the condition fires the rule at 4 PM.

You choose between completeness and speed. The video adds a point no setting fixes: if the system you call processes in 15-minute batches, your fast trigger still waits for the next batch. Measure latency from the event to the result.

## Limits to know (as of December 2026)

| Limit | Value | Source |
|---|---|---|
| Incoming events per rule | 10,000 per second; above that, Activator stops the rule | [5] |
| Rules per Activator item | 500 | [5] |
| Email per Activator item | 500 per hour | [5] |
| Email per rule and recipient | 30 per hour | [5] |
| Teams per Activator item | 500 per hour | [5] |
| Teams per rule and recipient | 30 per hour | [5] |
| Teams per recipient | 100 per hour | [5] |
| Teams per tenant | 50 per second | [5] |
| Power Automate flow runs | 10,000 per rule per hour | [5] |
| Fabric item activations | 50 per user per minute | [5] |
| Object cardinality | Profile carefully above 10,000 unique objects | [2] |

If an action exceeds a limit, Activator "might throttle or cancel the action" [5]. A rule that fires on every event for 2,000 stores hits the 500 emails per hour cap within minutes.

### Git and deployment pipelines

Activator items work with Git integration and deployment pipelines, except when they use Azure Blob Storage events or Power BI as a source, or User Data Functions as an action. In those cases deploy or commit fails with an error [5]. If you followed unit 16 and run every workspace through Git, put Power BI-based alerts in a separate workspace that is not Git-connected, or document them as manual configuration.

## Fabric Activator capacity and cost

Activator bills against your [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/) in capacity units (CU). Microsoft publishes four background meters, as of December 2026 [6]:

| Operation | Unit | CU hours |
|---|---|---|
| Rule uptime | per rule, per hour | 0.02222 |
| Event ingestion | per event | 0.000011111 |
| Event computations | per computation | 0.00000278 |
| Storage | per GB per hour | 0.00177 |

All events are kept for 30 days and count as Fabric storage [6]. Interactive work in the editor, such as exploring data, costs "a fraction of the background operation cost" [6]. You see the usage in the Capacity Metrics app, aggregated per Activator item [6].

The most important sentence on Microsoft's capacity page is this one: "Pausing or stopping a rule doesn't stop the event listener. The event listener continues to run and incur capacity consumption until the rule is removed" [6]. Test rules that you stopped and forgot still bill rule uptime. Delete them.

### What this means in numbers

Our calculation from the meter rates above, not a Microsoft example. An F2 capacity has 2 CU, which is 48 CU hours per day.

- One active rule: 0.02222 × 24 = about 0.53 CU hours per day, with no data at all.
- 50 active rules: about 26.7 CU hours per day. That is more than half of an F2 before a single event arrives.
- Add 100 sensors that each send one event every 10 seconds: 864,000 events per day × 0.000011111 = about 9.6 CU hours for ingestion. If two rules evaluate each event, that is 1,728,000 computations × 0.00000278 = about 4.8 CU hours.

Total for this scenario: about 41 CU hours per day, or roughly 85 percent of an F2, shared with your refreshes and queries. Rates "are subject to change at any time" [6], so recheck before you size. The lesson matches the video's advice to start with rare, high-value conditions: the number of active rules and the event volume drive the bill, not the number of alerts that fire. Capacity sizing itself is covered in [Microsoft Fabric pricing and capacity](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/).


## Worked example: a cold-chain alert for a food distributor

A food distributor runs 120 refrigerated trucks. Each truck sends temperature, door status and GPS position every 30 seconds through Azure Event Hubs. The goals: warn the driver early, open a service ticket when a cooling unit fails, and catch trucks whose sensor goes silent.

**Step 1: source.** The Event Hubs feed goes into an eventstream. The payload is a JSON dictionary with `TruckID` as the object ID. Activator is added as a destination [11].

**Step 2: object.** In Activator, the team creates the object "Truck" with `TruckID` as key and the properties `TempC`, `DoorOpen` and `Region` [1].

**Step 3: rules.**

| Rule | Summarization | Condition | Action |
|---|---|---|---|
| Temperature warning | Average over 5 minutes, step 1 minute | Numeric change: increases above 6 | Teams message to the driver's group chat |
| Cooling failure | Average over 15 minutes, step 5 minutes | Numeric change: increases above 8 | Custom action "Create service ticket" (Power Automate) |
| Sensor silent | none | Heartbeat: no presence of data for 10 minutes | Email to the fleet control mailbox |
| Door left open | none | Logical change: becomes true, AND temperature increases above 5 | Teams message to the driver |

The averages stop a single spike, for example when the door opens at a delivery, from firing the rule. The change conditions fire once per crossing, not once per event [2][3].

**Step 4: test.** Each rule is saved, the action is checked with **Test action**, and then the rule is started [9]. The team watches for one week with the Teams action pointed at a test chat.

**Step 5: check the limits and cost.** 120 trucks every 30 seconds is 345,600 events per day, far below 10,000 events per second. With four rules, rule uptime is about 2.1 CU hours per day, ingestion about 3.8 and computations about 3.8 (four rules per event), our estimate from [6]. That fits on a small capacity next to other workloads. The cooling-failure rule can fire at most once per crossing, so the 10,000 flow runs per hour limit is not an issue [5].

**Step 6: operations.** The team documents the rule owner and deletes the test rules.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| "Is greater than" on every event | Fires on each event; users mute the channel; limits throttle actions [2][5] | Use change conditions or summarization |
| Alerts on a report that refreshes daily with a 5-minute query frequency | Capacity cost without faster results [10] | Match query frequency to refresh |
| Stopping test rules instead of deleting them | Rule uptime keeps billing [6] | Delete what you do not need |
| One person owns all Power BI alerts | Ingestion stops when that user leaves [5] | Spread and document owners; recreate alerts before an owner leaves |
| Sending to guests or external addresses | Activator does not allow it [5] | Use Power Automate for external notifications |
| Treating Activator as a workflow engine | It fires and forgets; it does not wait for results [1] | Put multi-step logic in a pipeline or flow |

## FAQ

### What is the difference between Data Activator and Fabric Activator?

They are the same product. "Data Activator" was the preview name. The item is now called Activator and became generally available in November 2024. Items created during the preview became read-only in January 2025 and were deleted in March 2025 [5].

### Do I need a Fabric capacity for Power BI alerts with Activator?

Yes. The **Set alert** button that creates Activator alerts needs a workspace with Fabric capacity, edit access to the report and the tenant setting for the button [7]. Classic data alerts on Power BI dashboards are a separate feature [7].

### Can Fabric Activator call an external API?

Not directly. Use a Power Automate custom action, which can call almost any system through a connector or HTTP step, or a User Data Function with your own code [1][8][9].

### Why does my Activator rule fire so often?

Most likely you used a state condition such as "is greater than", which fires for every matching event. Switch to a change condition such as "increases above", or add a summarization window. Activator suppresses repeated firing only for stateful rules [2][3].

### How fast is Fabric Activator?

Stateless rules on streaming data respond in subsecond time [1]. Aggregation windows, the late-arrival wait (two minutes by default) and backend processing add latency, in some cases up to 10 minutes [4]. Query sources such as Power BI are only as fast as their query frequency and refresh [10].

### How much does Fabric Activator cost?

There is no separate license. It consumes Fabric capacity: rule uptime per rule and hour, event ingestion, event computations and storage, as of December 2026 [6]. Use the Capacity Metrics app to see the real numbers per Activator item.

### Can Activator send messages to a Teams channel?

The limitations page says Teams channels are not currently supported and private channels are not possible, while group chats work if they were recently active [5]. The overview page lists channels as a target [1]. Test it in your tenant, and use a Power Automate flow to post to a channel if needed.

## Conclusion and next steps

Fabric Activator turns Fabric from a place where you look at data into a place where data starts work. Events become objects, rules watch objects, actions run when a state changes. Quality comes from design: change conditions instead of filters, summarization against spikes, heartbeat rules for silent feeds and a short, owned list of active rules. Cost comes mainly from rule uptime and event volume.

Next steps:

1. Pick one report with a clear owner and one measure that matters. Create a **Set alert** rule with a **Becomes** condition and a Teams message to yourself.
2. Open it in Activator and look at the objects and the query frequency. Align the frequency with the model refresh.
3. If you have streaming data, add an Activator destination to an eventstream and build one heartbeat rule.
4. Check the Capacity Metrics app after a week and delete stopped test rules.

Continue with the next unit, [Copilot in Microsoft Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/copilot-in-microsoft-fabric/), or go back to [governance with domains and lineage](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-governance-domains-lineage/) to see how Activator items fit into your workspace structure. Pipelines that Activator can start are explained in [Fabric Data Factory pipelines](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-data-factory-pipelines/). The full course overview is on the [Fabric Analytics Professional course page](https://www.m365.fm/learn/course/fabric-analytics-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, Microsoft Fabric and Power BI.

# Sources

1. What is Fabric Activator? (last updated April 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-introduction (S)
2. Fabric Activator rules (last updated March 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-rules-overview (S)
3. Detection settings in Activator (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-detection-conditions (S)
4. Latency in Activator (last updated April 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-latency (S)
5. Activator limitations (last updated April 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-limitations (S)
6. Understand Activator capacity consumption, usage reporting, and billing (last updated January 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-capacity-usage (S)
7. Create an alert in Power BI report (last updated February 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-get-data-power-bi (S)
8. Trigger custom actions (Power Automate flows) (last updated March 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-trigger-power-automate-flows (S)
9. Trigger Fabric items (last updated March 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-trigger-fabric-items (S)
10. Query frequency for query data sources (last updated February 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-query-frequency (S)
11. Add a Fabric activator destination to an eventstream (last updated March 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/real-time-intelligence/event-streams/add-destination-activator (S)

Competitor pages seen in search results for the competitive analysis (not cited separately): Microsoft Learn Activator documentation hub, "Create Activator alerts for a Real-Time Dashboard", the Activator sample-data tutorial and older "Data Activator" Learn URLs.

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 17 "Activator and real-time alerts". Video: 3glR-ezdLFA "Fabric Data Activator: Real-Time Automation Explained" (English summary and German transcript read in parts).
- Outdated or imprecise in the video (flagged in text): product name "Data Activator"; "Synapse pipeline" (now Fabric pipelines); direct "API call" to a supplier or Dynamics 365 (in current Fabric through Power Automate custom actions or User Data Functions). The video's advice on capacity, batch-based downstream systems and starting with rare, high-value conditions matches the docs.
- Sources were read today as the Microsoft Learn source files from raw.githubusercontent.com/MicrosoftDocs/fabric-docs (main branch, ms.date used as "last updated"); learn.microsoft.com blocks curl.
- Conflict in Microsoft's docs: the overview [1] lists Teams channels as a target, the limitations page [5] says channels are not currently supported. Both stated in the text.
- Our calculation, not from a source: the F2 cost example and the cold-chain worked example numbers (derived from the meter rates in [6]). The cold-chain scenario is illustrative.
- Boundaries: Git and deployment details are unit 16; capacity sizing is unit 6; pipelines unit 8. Copilot is unit 18.
- Volatile: meter rates, action limits, preview features (warehouse SQL rules, parameter passing, publish business event). Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary and German transcript of 3glR-ezdLFA and 11 Microsoft Learn sources read today. No pre-written source article existed for this course.
- Internal links: course page (3x), units 16 (previous), 18 (next), 6, 8, 15 (slugs from `artikel-slugs.txt`; written in parallel); entities fabric-data-activator, eventstream, power-automate, fabric-capacity, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,558.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Re-read sources [1] to [11] (fabric-docs source files, ms.date unchanged). Confirmed: GA November 2024 and preview item deletion, all action limits, 10,000 events per second, 500 rules per item, four meter rates and the stopped-rule warning, latency (two-minute default wait, up to 10 minutes), Power BI prerequisites, Git/deployment exceptions, preview labels (warehouse SQL rules, parameter passing, publish business event).
- Teams channels: the overview [1] still says "individual, group, or channel"; the limitations page [5] still says "Teams channels aren't currently supported". Text keeps both statements and the advice to test; no change.
- Recalculated the F2 and cold-chain numbers from [6]: correct.
- Fixed: the FAQ sentence on classic dashboard alerts cited [5]; now cites [7], which links dashboard alerts as a separate feature, and the unsupported "own limits" was removed.
- Parser check passed. Word count (H1 to end of conclusion): 4,554.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer before the first H2; no overlap with units 16 and 18 beyond links. Prev (unit 16) and next (unit 18) links correct; course page linked twice.
- SEO: meta description count corrected to 149 characters; main keyword added to two H2s ("Where Fabric Activator gets its data", "Fabric Activator capacity and cost").
- Expert: the "team-owned account" advice for Power BI alert ownership replaced with spreading and documenting owners and recreating alerts before an owner leaves (shared accounts conflict with most security policies). Cost math rechecked.
- Parser check passed. Word count (H1 to end of conclusion): 4,559.
