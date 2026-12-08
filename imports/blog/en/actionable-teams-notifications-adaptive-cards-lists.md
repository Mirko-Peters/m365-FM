---
title: "Actionable Teams Notifications With Adaptive Cards and Lists"
summary: "Actionable Teams notifications: post an Adaptive Card from a Microsoft List with Power Automate so owners mark tasks done or snooze them right in the chat."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [adaptive-cards, microsoft-lists, power-automate, teams, power-automate-trigger, adaptive-card-designer]
video: htynOQQwWg8
video_title: "Fix Useless Teams Notifications with Adaptive Cards"
video_date: 2026-11-21
keypoints:
  - "Only cards posted with a Teams action that waits for a response can send data back to the flow. Other cards support only OpenURL buttons."
  - "A card from a wait-for-a-response action can be submitted only once. The run continues after the first response and later submissions are ignored."
  - "Microsoft recommends one to three primary actions per Adaptive Card in Teams, with a maximum of six."
  - "Teams messages and cards posted by Power Automate are limited to about 28 KB. Larger payloads fail with 'Request Entity too large'."
  - "Office 365 connectors in Teams were switched off between May 18 and May 22, 2026. Interactive alerts now run through Workflows or Power Automate."
  - "My rule of thumb: one list, typed columns, one trigger with a condition, and at most two buttons per card."
faq:
  - q: "Can several people respond to the same channel card?"
    a: "Anyone in the channel can respond, but the card accepts only one submission. Microsoft Learn says the run continues after the first response and later submissions are ignored. Configure the Update message so everyone sees that the item was already handled."
  - q: "Why does my card show an error when someone clicks a button?"
    a: "The card was probably posted with an action that does not wait for a response. Microsoft Learn states that such cards return an error for every button except OpenURL. Use the wait-for-a-response action whenever the click must reach the flow."
  - q: "Can I post an interactive card to a private channel?"
    a: "Not with the Teams connector today. Its reference lists posting a message or Adaptive Card to a private channel as not supported. Post to a standard channel or send the card to the item owner in a chat instead."
  - q: "Do I still need an incoming webhook for this?"
    a: "No. A list-driven card needs only a Power Automate flow with a SharePoint trigger and a Teams action. Connector-based incoming webhooks stopped working in May 2026. If an external system must post to Teams, use the Workflows trigger When a Teams webhook request is received."
  - q: "How do I keep a typo fix from sending another card?"
    a: "Add a trigger condition in the trigger's Settings tab so the flow only starts when a relevant value applies, for example a status column. If the list has versioning turned on, the SharePoint action Get changes for an item or a file (properties only) tells you which columns changed."
---

Actionable Teams notifications are Adaptive Cards that let people finish a task inside the message. Instead of a text ping, Power Automate posts a card that shows the task, owner and due date from a Microsoft List, plus one or two buttons. The click goes back to the flow, which updates the list item. No one has to open another app.

Static alerts fail for a simple reason: they inform but ask for nothing. Microsoft's own card guidance warns that channel users have less tolerance for what they perceive as noise. The fix has three parts: structured list data, a lean card with one or two buttons, and a flow with a wait-for-a-response action that sends it at the right moment.

## What makes a Teams notification actionable?

A notification is actionable when the recipient can decide and submit in the message itself. In Power Automate that means one specific family of Teams actions.

Only the wait-for-a-response actions send data back to the flow. Microsoft Learn describes the difference like this:

| Teams action in Power Automate | Buttons that work | Data returns to flow? | Use for |
|---|---|---|---|
| Post card in a chat or channel (no wait) | Only OpenURL | No | Pure information, links |
| Wait for a response, sent to a user | Action.Submit and inputs | Yes, the recipient's response | Personal tasks: mark done, snooze |
| Wait for a response, posted to a channel | Action.Submit and inputs | Yes, from any channel member | Team queues, shared approvals |

Cards posted without waiting return an error for every button except OpenURL. If a button should change anything, use the wait-for-a-response action.

## How do you structure a Microsoft List for Adaptive Cards?

Use typed columns, not free text. The card can only show and act on what the list stores cleanly.

A simple task tracker needs four columns:

- **Task name**: single line of text
- **Due date**: date
- **Owner**: person
- **Status**: choice (for example Open, Done, Snoozed)

A person column gives the flow a real account to address, which a nickname in a text field never will. A choice column keeps values predictable, so a button value such as `done` maps to exactly one status. Avoid a catch-all notes column for process data. My recommendation: decide the column names before you design the card and keep a written mapping of card field to list column. More list design advice is in [Microsoft Lists tips: views, rules and limits](https://www.m365.fm/community/u/mirko-p/blog/microsoft-lists-tips-views-rules-and-limits/).

## How do you design the Adaptive Card?

Keep the card short and decision-ready. Show the task name, owner, due date and current status, then add one or two buttons.

Microsoft's Teams design guidance recommends one to three primary actions and allows up to six. It also says to set `"wrap": true` on each `TextBlock`, because text does not wrap by default and truncates on mobile. Build and preview the JSON in the [Adaptive Card Designer](https://www.m365.fm/entity/adaptive-card-designer/), then paste it into the flow and replace sample values with list tokens.

```json
{
  "$schema": "http://adaptivecards.io/schemas/adaptive-card.json",
  "type": "AdaptiveCard",
  "version": "1.4",
  "body": [
    { "type": "TextBlock", "text": "Task: @{triggerBody()?['Title']}", "weight": "Bolder", "wrap": true },
    { "type": "FactSet", "facts": [
      { "title": "Owner", "value": "@{triggerBody()?['Owner']?['DisplayName']}" },
      { "title": "Due", "value": "@{triggerBody()?['DueDate']}" }
    ] }
  ],
  "actions": [
    { "type": "Action.Submit", "title": "Mark done", "data": { "decision": "done" } },
    { "type": "Action.Submit", "title": "Snooze", "data": { "decision": "snooze" } }
  ]
}
```

Internal column names differ per list, so check the dynamic content picker rather than copying the expressions. The Microsoft Learn tutorial also warns to keep straight double quotes in the JSON. For schema limits and layout rules, see [Adaptive Cards in Teams: designer and examples](https://www.m365.fm/community/u/mirko-p/blog/adaptive-cards-in-teams-designer-and-examples/).

## Which trigger should send the card?

Use a trigger that matches a real decision point: a new item, a due date coming up, or a status change. Don't fire on every edit.

Without conditions, **When an item is created or modified** sends a new card every time someone fixes a comma. Two better patterns:

1. **New item**: the trigger fires on creation, and the owner gets the card once.
2. **Due soon**: a scheduled flow runs daily, reads open items due in the next two days, and posts one card per item.

For an event trigger, open the trigger card, select the **Settings** tab and fill in **Trigger conditions**. When a condition isn't met, the run history shows a skipped check instead of a run. Microsoft Learn also notes that expressions in triggers are evaluated at save time, so `utcNow()` in a trigger input becomes a fixed value. Put date logic in a scheduled flow or a later action. If you need to know which column changed, the SharePoint action **Get changes for an item or a file (properties only)** returns that, but the list must have versioning turned on. When a trigger stays silent, work through [why a SharePoint trigger is not firing](https://www.m365.fm/community/u/mirko-p/blog/power-automate-sharepoint-trigger-not-firing-no-run-history/).

## How does the flow handle the button click?

The wait-for-a-response action pauses the run until someone submits. Its outputs carry the submitted data, so a Condition on `decision` can set Status to Done or push the due date for Snooze.

Three behaviors from Microsoft Learn matter here:

- A card can be submitted only once. Later submissions are ignored.
- After submission the card resets unless you configure **Update message** and **Should update card**. Set both, so the card reads "Done by …" and nobody submits twice.
- In a channel, any member can respond. Send personal tasks to the owner in a chat instead.

My recommendation: always write the result back to the list. The list stays the single source of truth, and the next reminder run skips items that are already done.

## Why do actionable Teams notifications fail?

Most failures come from connector rules, not from the card JSON.

- **Workflows app blocked**: the Teams card actions require the Workflows app to be allowed in the Teams admin center.
- **Private channels**: posting a message or Adaptive Card there isn't supported by the connector.
- **Size**: messages are limited to about 28 KB, including text, images and mentions.
- **Throttling**: Flow bot operations such as posting an Adaptive Card allow 25 calls per 300 seconds per connection. A loop over 200 overdue items will hit it.
- **Government clouds**: the Flow bot poster option exists only in commercial tenants. Use the User option there.

Test with a pilot group before rollout, and add a guard, such as a "last reminded" date column, so a rerun doesn't send duplicates.

## Do Office 365 connectors or incoming webhooks still work for alerts?

No. Microsoft's developer blog set the final shutdown of Office 365 connectors in Teams for May 18 to May 22, 2026. After that, connector-based webhooks no longer function. The replacement is the Workflows app, built on Power Automate, with the trigger **When a Teams webhook request is received** for external systems. Microsoft notes that legacy MessageCard payloads still render in Workflows but don't support HttpPost action buttons, so interactive alerts need Adaptive Cards. Details are in [Teams connectors retirement and the Workflows replacement](https://www.m365.fm/community/u/mirko-p/blog/teams-connectors-retirement-and-workflows-replacement/).

My rule of thumb: if the alert needs a decision, build it from the list with a wait-for-a-response card. If it is only information, ask whether it needs to be sent at all.

## Sources

- [Microsoft Learn: Overview of adaptive cards for Microsoft Teams](https://learn.microsoft.com/power-automate/overview-adaptive-cards)
- [Microsoft Learn: Create your first adaptive card](https://learn.microsoft.com/power-automate/create-adaptive-cards)
- [Microsoft Learn: Microsoft Teams connector reference](https://learn.microsoft.com/en-us/connectors/teams/)
- [Microsoft Learn: SharePoint connector reference](https://learn.microsoft.com/en-us/connectors/sharepointonline/)
- [Microsoft Learn: Troubleshoot common problems with Power Automate triggers](https://learn.microsoft.com/en-us/troubleshoot/power-platform/power-automate/flow-run-issues/triggers-troubleshoot)
- [Microsoft Learn: Designing Adaptive Cards for your Teams app](https://learn.microsoft.com/en-us/microsoftteams/platform/task-modules-and-cards/cards/design-effective-cards)
- [Microsoft Learn: Retirement of Microsoft 365 Connectors and Custom Connectors in Teams](https://learn.microsoft.com/en-us/microsoftteams/m365-custom-connectors)
- [Microsoft 365 Developer Blog: Retirement of Office 365 connectors within Microsoft Teams](https://devblogs.microsoft.com/microsoft365dev/retirement-of-office-365-connectors-within-microsoft-teams/)
