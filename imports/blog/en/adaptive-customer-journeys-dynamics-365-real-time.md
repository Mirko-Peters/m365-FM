---
title: "Adaptive Customer Journeys in Dynamics 365: Real-Time Setup"
summary: "Adaptive customer journeys in Dynamics 365 use real-time journeys: triggers start them, Wait for trigger and attribute branches route people, exits stop them."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [dynamics-365-customer-insights-journeys, dynamics-365-customer-insights, power-automate, dataverse]
video: NJwV6N0mqqc
video_title: "Dynamics 365 Marketing Automation How to Turn Static Email Sequences into Adaptive Journeys That R"
video_date: 2026-10-30
keypoints:
  - "The product formerly known as Dynamics 365 Marketing is documented today as Dynamics 365 Customer Insights - Journeys, and Microsoft Learn states the outbound marketing module was removed in May 2026."
  - "Real-time journeys are either trigger-based, reacting to a customer action, or segment-based, reaching a defined audience for a business event."
  - "A Wait for trigger tile is a two-way Yes/No branch that waits up to 90 days; when the time limit passes, the customer takes the No branch."
  - "An attribute branch splits customers into more than two paths, evaluates them in priority order and doesn't wait, so one customer never goes down two branches at once."
  - "Website or app actions reach journeys through custom triggers, which use a generated JavaScript snippet containing an ingestion key you must protect."
  - "Journey analytics shows inflow, processing, processed and exit counts per step plus exit reasons, which is where duplicate or stuck paths become visible."
faq:
  - q: "Can I still use my old outbound marketing journeys and emails?"
    a: "No. Microsoft Learn says outbound marketing emails, forms, journeys, templates and lead scoring models can't be used in real-time journeys, and the module was removed in May 2026. Asset library items and marketing lists remain usable, so rebuild the journey logic in real-time journeys."
  - q: "How long can a real-time journey wait for a customer to react?"
    a: "Microsoft Learn documents a maximum of 90 days for a Wait for trigger tile and for waiting on segment membership. If the customer doesn't act within the time limit you set, they continue on the No branch."
  - q: "Can a journey react to someone leaving a form half finished?"
    a: "Microsoft Learn lists Marketing form submitted as a default trigger but no built-in trigger for a started or abandoned form. If your site can detect that moment, a developer can raise a custom trigger with the generated JavaScript snippet and you can start or branch a journey on it."
  - q: "Should I use a trigger for an event that affects every contact at once?"
    a: "No. Microsoft warns that raising a trigger for every contact or lead likely exceeds the fair use policy for triggers. Update an attribute so the contacts enter a segment, and run a segment-based journey instead."
---

Adaptive customer journeys in Dynamics 365 are built as real-time journeys in Dynamics 365 Customer Insights - Journeys. A trigger starts the journey when a customer acts, Wait for trigger and attribute branch tiles route each person by what they did, and an exit trigger or goal stops the journey once the customer converts. Static email sequences become paths instead of a fixed schedule.

One naming note first. The product formerly known as Dynamics 365 Marketing is documented today as Dynamics 365 Customer Insights - Journeys, and Microsoft Learn states that the outbound marketing module "was removed in May 2026". Everything below refers to real-time journeys, the only journey type left.

## What makes a customer journey adaptive instead of static?

A journey is adaptive when the next step depends on a customer signal, not on the calendar. A static sequence treats the person who read every page like the person who never opened anything.

Real-time journeys give you three building blocks for this, all documented on Microsoft Learn:

- **Triggers** start or end a journey when something happens, such as Email Opened, Email Link Clicked, Marketing form submitted, Lead created or a custom trigger from your website.
- **Conditions** check what happened next, mainly through the Wait for trigger tile.
- **Branches** route each person down one path, either a Yes/No split or a multi-way attribute branch.

| Static email sequence | Adaptive real-time journey |
|---|---|
| Fixed send dates for the whole audience | Entry when each customer triggers an event |
| Same follow-up for openers and non-openers | Wait for trigger splits into Yes and No branches |
| One message type, usually email | Email, text message, push notification or a custom channel |
| Runs to the end for everyone | Exit trigger removes people who converted |
| Success measured by opens | Goal and per-step inflow and exit counts |

## Which type of real-time journey should you choose?

Choose trigger-based when customers act at different times; choose segment-based when a business event applies to a defined audience. You set this under **Choose the type of journey**.

Microsoft's examples for trigger-based journeys are customers selecting a website link, submitting a form, visiting a store or making a purchase. Segment-based journeys fit events like a billing cycle being ready. Microsoft also warns about a design issue: raising a trigger for every contact or lead at once likely exceeds the fair use policy for triggers. In that case, update an attribute so contacts enter a segment, then run a segment-based journey.

My rule of thumb: if the sentence starts with "when a customer…", use a trigger. If it starts with "all customers who…", use a segment.

## Which triggers can start or route a Dynamics 365 journey?

Microsoft Learn groups the triggers catalog into three types:

1. **Interaction triggers** from your messages, such as Email Opened and Email Link Clicked.
2. **Business triggers** from Dataverse records, such as Contact created, Lead created, Opportunity created, Marketing event registration created and Marketing form submitted.
3. **Custom triggers** you define for any customer action or business event.

Website and app behavior goes through custom triggers. When you create one with **When a customer interacts with a website/app**, the app generates a JavaScript snippet that developers add to the site, for example to a checkout button. The snippet contains an ingestion key; anyone holding it could send false triggers, so treat it like a secret. Once integration is verified, the trigger shows as **Ready to use**.

Journeys can also raise signals themselves: the **Activate a custom trigger** connector action fires a custom event when a customer reaches the tile, and other journeys or Power Automate flows connected to that event start immediately. If you are new to flows, my [Power Automate beginner guide](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/) covers the basics, and the Dataverse side is explained in [What is Microsoft Dataverse](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## How do you build adaptive customer journeys in Dynamics 365 step by step?

Start with one trigger, one wait, one branch and one exit.

1. **Pick the entry trigger.** Under **Choose the trigger**, select the event. With **+Add condition** you can filter entry on up to 29 trigger attributes, for example a cart total above a threshold.
2. **Send the first message.** Use **+Add an action** and choose Email, Text message, Push notifications or Other channel.
3. **Wait for a reaction.** Add a Wait for trigger tile, set **Branch off this** to the previous message and wait for Email opened with a time limit. The Yes branch holds people who reacted in time. The No branch holds everyone else after the limit, which can be at most 90 days.
4. **Change channel on the No branch.** Microsoft's own example sends a text message to people who didn't open the email within one day.
5. **Split high-intent customers.** Use **Branch based on a specific value** (attribute branch) to route on trigger, segment or audience attributes.
6. **Set exit and goal.** Set the journey exit to a trigger such as Purchase completed, and define a goal so analytics can report progress.
7. **Publish.** All email, text and push content must be **Ready to send** and the triggers published before the journey can go live.

For classic reminder sequences, the **Series** tile is a shortcut: it sends messages in order and exits early when the customer meets the exit condition. It needs at least one Wait tile inside, otherwise the series exits immediately.

## Why do customers get duplicate messages from a journey?

Most duplicates come from overlapping paths, not from bugs. A customer who matches two conditions in separate journeys gets both journeys' messages.

Inside one journey, an attribute branch evaluates branches in priority order, and the same customer won't go down multiple branches simultaneously. So put your strictest condition (for example, "visited pricing and opened the demo email") first. The attribute branch is evaluated at the moment the customer enters the tile and doesn't wait. If it reads a dynamic segment, Microsoft recommends a wait of about two hours or more before the branch, because segment membership can lag.

Across journeys, use exit triggers. If a sales handoff journey starts on a high-intent trigger, add that same trigger as the exit of your nurture journey. My recommendation: write down every entry trigger and every exit trigger in one list before you publish a second journey for the same audience.

## How do you measure an adaptive journey in journey analytics?

Open journey analytics and read it per step, not per email. The Sankey view shows how many customers took each path, with line widths proportional to volume.

Step analytics shows **Inflow**, **Processing**, **Processed** and **Exit** for every tile, plus exit reasons you can export to Excel. A large exit count after a Wait for trigger tile tells you where engagement drops. Channel analytics adds delivery, open and click rates per message, and delivery details list blocked and bounced messages with reasons. Journey and channel analytics display interaction data for the last 12 months only.

Read more about the product on the [Customer Insights - Journeys entity page](https://www.m365.fm/entity/dynamics-365-customer-insights-journeys/).

## Sources

- [Create a trigger-based journey (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-trigger-based-journey)
- [Customer Insights - Journeys triggers (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-triggers)
- [Create custom triggers (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-custom-triggers)
- [Add an action in a journey (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/add-action)
- [Multiple journey branches (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-multiple-branches)
- [Enhanced journey reminders (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-enhanced-journey-reminders)
- [Journey analytics (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-analytics)
- [Notes about outbound marketing removal (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/transition-overview)
