---
title: "Fabric Activator Not Triggering? Causes and Fixes in Order"
summary: "Fabric Activator not triggering? Check that the rule runs, data arrives, the condition changes state, the action has rights and the capacity isn't throttled."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [fabric-data-activator, eventstream, fabric-real-time-intelligence, fabric-capacity, power-automate]
video: mZwBSBMr9bo
video_title: "Fabric Data Activator for Real Time AI Insights   How to Turn Live Data Streams into Instant, Automa"
video_date: 2026-12-08
keypoints:
  - "Fabric Activator rules are created in a Stopped state and evaluate nothing until you select Save and start or Start."
  - "A started Activator rule acts only on newly ingested data. It does not activate on data that was already there."
  - "Stateful conditions such as BECOMES fire only on entry into a new state, so a value that stays past the threshold does not fire again."
  - "Activator queries Power BI once per hour by default, so an alert on a report can arrive up to one hour after the change."
  - "Activator can silently fail to bind a rule to data when a field name is misspelled or a value type doesn't match."
  - "Activator pauses rule evaluation when the Fabric capacity has been overloaded for more than 24 hours."
faq:
  - q: "Can I make an Activator rule fire for data that is already loaded?"
    a: "Not by starting the rule. Microsoft Learn says a started rule runs against newly ingested data only. Use the preview to see how often the rule would have fired on past events, then send a new event that crosses the condition to test the live path."
  - q: "Who receives the Activator error emails?"
    a: "The people selected in the Activator item under Home > Settings > Notifications, in the Notification recipients field. Add a second person there, such as a team owner."
  - q: "Why does my Activator rule keep running after I deleted it?"
    a: "Microsoft Learn says back-end processing can take up to five minutes to finish after you delete a rule or an object. During that time the deleted rule might still monitor data and take actions."
  - q: "Can Activator send alerts to external or guest email addresses?"
    a: "No. Each recipient needs an internal address in the creator's domain or in another verified domain of the creator's Microsoft Entra tenant. For external recipients, I would first look at a Power Automate flow started by a custom action."
  - q: "What should I include in a support ticket for an Activator rule?"
    a: "Microsoft asks for the workspace and Activator name, the eventstream source details, rule IDs and conditions, approximate timestamps with the affected object keys, and the action configuration with the expected outcome. Sanitized sample events and screenshots of the rule preview help too."
---

Fabric Activator not triggering usually has one of five causes: the rule is stopped, no new data arrives, the condition never changes state, the action fails, or the Fabric capacity is throttled. Check in that order: confirm the rule shows **Running**, then use the rule preview to see whether past events would have fired it.

[Fabric Activator](https://www.m365.fm/entity/fabric-data-activator/) is the rules engine in Microsoft Fabric that watches data and starts an action when a condition is met.

## Why is my Fabric Activator not triggering?

| What you see | Likely cause | First fix |
|---|---|---|
| Rule title shows no **Running** label | Rule was saved but never started | Select **Start** |
| **Send me a test alert** is disabled | No past event meets the condition | Check threshold, field and data type |
| Test alert arrives, real alert doesn't | No new data since start or, in my reading, a value that was already past the threshold | Send a new event that crosses the condition |
| Power BI alert arrives late | Activator queries Power BI hourly by default | Change the query frequency in the data source settings |
| Rule fires, nothing is delivered | Recipient, Teams app, permission or rate limit | Look up the error code in the email |
| All rules went quiet together | Capacity overloaded (**CapacityLimitExceeded**) or deallocated (**WorkspaceCapacityDeallocated**) | Contact the capacity administrator |

Activator emails an error code when something breaks, so check your inbox first.

The rule preview narrows it down: no activations on past events point to the data or the condition.

## Is the Activator rule actually running?

Rules are created in a **Stopped** state and do nothing until you start them. After **Save and start**, the rule's title area shows **Running**.

- **Old data doesn't count.** A started rule runs against newly ingested data only.
- **Edits need an update.** After changing a running rule, select **Update**.

### Why does the test alert work but the real alert doesn't?

**Send me a test alert** finds a past event that meets the condition and always sends the alert to you, whatever the recipient field says. It doesn't prove that new data arrives or that the real recipient is reachable.

## Is new data reaching Activator?

Open the [eventstream](https://www.m365.fm/entity/eventstream/), confirm that events flow in, and compare the payload with your rule.

Activator might silently fail to bind a rule to data if the field name is misspelled or the value type doesn't match, for example text instead of a number. Check both in the eventstream's live sample view, and confirm the rule uses the right object key.

Data-layer error codes:

- **EventHubNotFound:** the eventstream was deleted or its connection to Activator was removed. Reconnect it.
- **PowerBiSourceNotFoundOrInsufficientPermission:** the semantic model was deleted or its permissions changed.
- **QueryEvaluationError:** the structure of the semantic model changed after you created the alert.

### Why does an Activator alert on a Power BI report not fire?

- **Owner:** only the user who created the Power BI ingestion can query its metric. If that person loses access, or the ingestion switches to another user's credentials, alerts might stop.
- **Filters:** Activator keeps the filters that were in place when you created the alert. Later changes have no effect.
- **Time axis:** each point is checked once. Activator ignores later corrections.

See also: [migrate Power BI alerts to Activator](https://www.m365.fm/community/u/mirko-p/blog/migrate-power-bi-alerts-to-activator/).

## Did the condition change state, or was it already true?

A stateful Activator rule fires when a condition becomes true, not while it stays true. Operators such as `BECOMES` track each object across events and fire only on entry into a new state.

Example: a freezer rule fires when the temperature increases above 5. A jump from 4 to 6 fires it. Later readings of 7 and 8 don't. My reading, not documented by Microsoft: if a freezer is already too warm at rule start, the rule can stay silent until the freezer cools down and warms up again.

Check **Occurrence** too: **When it has been true for** requires the condition to hold without a break.

Don't force an alert with a plain "less than" comparison: Microsoft lists stateless operators as a cause of alert spam.

## Why is my Fabric Activator alert delayed?

Microsoft calls Activator results near instantaneous, but says latency can reach 10 minutes in some cases. With the hourly default, a Power BI alert can take longer.

| Source of delay | Documented value |
|---|---|
| Wait time for late-arriving events | Two minutes by default, under **Advanced settings** |
| Rule processing before activation | Up to one minute |
| Aggregation | The full time window, for example four hours for a four-hour average |
| Power BI query interval | Once per hour by default |

Events that arrive after the wait time are dropped from the evaluation, so slow sensors may need a longer one. The wait time is also the rule's minimum latency.

## Why does the rule fire but no email, Teams message or flow arrives?

If the **Analytics** tab counts activations, the rule works and the action is the problem.

- **Recipient:** email to external and guest addresses isn't allowed. **UserNotFound** means Activator couldn't find the email or Teams recipient in your organization.
- **Teams:** an administrator can block the Activator app (**TeamsAppBlockedInTenant**), and a user can block the bot (**BotBlockedByUser**).
- **Fabric items:** **FabricItemExecutionNoPermissions** means a permission error on the pipeline, notebook or other item.
- **Power Automate:** check the run history of the flow for failed runs.

Microsoft Learn contradicts itself on Teams channels: the actions page lists them, the limitations page says they aren't supported. I would use a group chat for critical alerts until you have tested a channel. Only recently active group chats appear in the list, so post a message there first.

Activator might also throttle or cancel actions above its limits, such as 30 emails or 30 Teams messages per hour for each rule and recipient.

## Can Fabric capacity throttling stop Activator?

Yes. Activator pauses rule evaluation once your [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/) has been overloaded for more than 24 hours.

| Overload duration | Activator interface | Rule evaluation |
|---|---|---|
| 10 to 60 minutes | Delayed by 20 seconds | Continues |
| Over 60 minutes to 24 hours | Rejected, no test alerts | Continues |
| Over 24 hours | Rejected | Paused |

Item owners are notified when evaluation pauses. Once the capacity has recovered, reactivate your rules.

A single rule has its own ceiling: above 10,000 incoming events per second, Activator stops it.

## How do you catch an Activator rule that stops triggering?

Add a second rule that watches for missing data. The condition **No presence of data** activates when no new events arrive within the time you set.

Before a rule goes live, preview it on past events, send one real event across the threshold, and confirm that the actual recipient got the alert. Background: [Fabric Real-Time Intelligence explained](https://www.m365.fm/community/u/mirko-p/blog/fabric-real-time-intelligence-explained/).

## Sources

- [Troubleshoot Fabric Activator errors (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-troubleshooting)
- [Create a rule in Activator (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-create-activators)
- [Latency and accuracy considerations in Activator rules (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-latency)
- [Activator limitations (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-limitations)
- [How Fabric capacity throttling affects Activator (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-throttling-effects)
- [Detection settings in Activator (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-detection-conditions)
- [Fabric Activator rules (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-rules-overview)
- [Create an alert in a Power BI report (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/activator-get-data-power-bi)
- [Activator rule actions (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/real-time-intelligence/data-activator/rule-actions)
