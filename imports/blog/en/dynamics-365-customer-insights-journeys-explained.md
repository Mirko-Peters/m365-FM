---
title: "Dynamics 365 Customer Insights Journeys: What It Does"
summary: "Dynamics 365 Customer Insights - Journeys orchestrates email, text and push messages in trigger-based and segment-based journeys tied to Sales and Service data."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [dynamics-365-customer-insights-journeys, dynamics-365-customer-insights-data, customer-segment, dynamics-365-sales, dynamics-365-customer-service]
video: X7feDXKyE00
video_title: "What is Dynamics 365 Customer Insights Journeys? Explained"
video_date: 2026-12-04
keypoints:
  - "Dynamics 365 Customer Insights - Journeys is Microsoft's journey orchestration app for email, text message and push notification communication."
  - "Trigger-based journeys react to a customer action such as a form submission; segment-based journeys target customers who share certain attributes."
  - "Business triggers react to Dynamics 365 changes such as Lead created, Opportunity created or Incident created, plus any Dataverse record change."
  - "The outbound marketing module was removed from all environments in May 2026, so real-time journeys are the only journey engine left."
  - "Consent is stored per email address or phone number, and commercial SMS always requires an explicit opt-in."
  - "Frequency caps count only commercial messages over rolling 24-hour, 7-day and 30-day windows; transactional messages are never capped."
faq:
  - q: "Is Customer Insights - Journeys the same as Dynamics 365 Marketing?"
    a: "Yes. Microsoft describes Customer Insights - Journeys as formerly Dynamics 365 Marketing, and many Microsoft Learn URLs still contain /marketing/. The old outbound marketing module from that era was removed from all environments in May 2026, so today the product runs on real-time journeys only."
  - q: "Do I need Customer Insights - Data to use Journeys?"
    a: "No. Journeys can target contacts and leads stored in Dataverse on its own. Customer Insights - Data adds unified profiles and segments built from many source systems, and Microsoft documents a segment and profile integration with Journeys for when you need a richer view than your CRM holds."
  - q: "Which text message providers does Customer Insights - Journeys support?"
    a: "Microsoft's tile reference names Azure Communication Services, Infobip, LINK Mobility, Telesign, Twilio and Vibes as text message providers. Other providers can be connected as custom channels through the Other channel tile. Commercial SMS always needs an explicit opt-in from the recipient."
  - q: "What happens when a message hits the frequency cap?"
    a: "The message is blocked and not sent, but the customer continues down the journey to the next step. Blocked messages show up in message analytics under delivery and interaction details, and you can export the affected recipients to a CSV file to review them."
  - q: "How long can a journey wait between two steps?"
    a: "The Wait time tile allows up to 90 days (12 weeks), whether you set a duration or a fixed date. The Wait for trigger tile also waits a maximum of 90 days for an interaction, a trigger or a segment membership before it moves the customer on."
---

Dynamics 365 Customer Insights - Journeys is Microsoft's app for planning and automating customer communication across email, text message and push notifications. It decides who enters a journey, which message they get and when, and it reacts in real time to actions such as form submissions, event registrations or new leads in Dynamics 365 Sales. The product was formerly called Dynamics 365 Marketing.

The difference from a classic email tool is context. Journeys runs on Dataverse next to Sales and Customer Service, so a journey can react to a new opportunity or an open case.

## What is Dynamics 365 Customer Insights - Journeys used for?

Customer Insights - Journeys is used to send each person the right next message, based on what they did and where they are in the relationship. Microsoft describes it as a way for business users to build trigger-based journeys "that reach customers across multiple touch-points, growing relationships from prospects, through sales and support."

Typical use cases:

- Confirm a demo request right after the form is submitted
- Invite a segment to an event, send reminders, then split attendees from no-shows
- Onboard new customers with setup guidance instead of another sales pitch

Customer Insights is the product family. Customer Insights - Data is the customer data platform that unifies profiles, and Journeys is the orchestration part. If you want the data side, see [what the Customer Insights Data CDP does](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-customer-insights-data-cdp-explained/).

## What is a journey in Customer Insights - Journeys?

A journey is a visual flow that defines who can enter, which steps follow and when each step runs. Each person takes their own route through the same plan.

The journey designer offers these tile groups, according to Microsoft's tile reference:

| Tile group | Tiles | What they do |
|---|---|---|
| Messaging actions | Email, Text message, Push notifications, Other channel | Send content on a channel |
| Condition actions | Wait time, Wait for trigger, Message series, Audience split, Attribute branch | Control timing and routing |
| AI-powered actions | A/B test, Channel optimization | Test variants or pick a channel |
| AI-powered conversations | Voice conversation, Text message conversation | Hand off to conversational agents |
| Connector actions | Activate a custom trigger, Create a record (preview) | Act on other systems |

Wait time and Wait for trigger each allow a maximum of 90 days. A journey ends when its scheduled end time passes, its recurrences finish or, for a one-time segment-based journey, all segment members have entered.

## Segment-based vs. trigger-based journeys: which do you need?

Use a segment-based journey when a group shares a date, and a trigger-based journey when a customer action should set the timing. Microsoft defines trigger-based journeys as ones that "react to customer action" and segment-based journeys as ones that "target customers that share certain attributes."

| | Segment-based journey | Trigger-based journey |
|---|---|---|
| Starts with | A segment of contacts or leads | A trigger raised by one person |
| Timing set by | The business (start date, recurrence) | The customer's action |
| Typical use | Event invitation, newsletter, product announcement | Form confirmation, demo follow-up, onboarding |
| Main risk | Outdated rules pull in the wrong people | Too many triggers cause message overload |

Triggers come in three kinds: interaction triggers (for example *Email Opened* or *Email Link Clicked*), custom triggers you define for website or app events, and business triggers from Dynamics 365. Out-of-the-box business triggers include *Lead created*, *Opportunity created*, *Incident created*, *Marketing form submitted* and *Marketing event registration created*, and you can build your own on any Dataverse record change.

My rule of thumb: one starts with a calendar, the other with a signal.

## How do segments and customer data drive a journey?

A segment is a group of people who meet rules you define. Microsoft calls them dynamic segments in real-time journeys, which is the key difference from an exported list that nobody updates.

Segments are only as good as the fields behind them. Before building a journey, check who maintains each field you filter on and whether every team uses it the same way. A wrong product or an outdated purchase in a record turns a well-built journey into a careless-looking message. If you need profiles combined from ERP, web and support systems, Microsoft offers a Customer Insights - Data segment and profile integration for Journeys. The [customer segment](https://www.m365.fm/entity/customer-segment/) entity page covers the concept in more depth.

## Which channels does Customer Insights - Journeys support?

Customer Insights - Journeys supports email, text message and push notifications out of the box, plus custom channels through the Other channel tile. Text messages go through providers such as Azure Communication Services, Infobip, LINK Mobility, Telesign, Twilio or Vibes.

Each channel has a job. Email carries detail people read later. A text message is for a short, time-sensitive reminder. Push only works when the person uses your app and allows notifications. My recommendation: assign one purpose to each channel per journey instead of sending the same text everywhere.

## How does Customer Insights - Journeys protect customers from too many messages?

It enforces consent per contact point and lets you cap commercial messages per channel. Consent is stored "for each email address or phone number, not for each contact record," and every message is sent under a compliance profile and a purpose.

- **Restrictive** purposes send only after an explicit opt-in; **nonrestrictive** purposes send unless the address opted out.
- The default Commercial purpose is nonrestrictive and the default Transactional purpose is disabled. Microsoft calls these product defaults, not legal recommendations.
- Commercial SMS and custom channel messages always require an opt-in.
- Frequency caps are set under **Settings** > **Customer engagement** > **Frequency cap**, per channel and business unit, over rolling daily, weekly and monthly windows. Only commercial messages count.

Add exit conditions too. Someone who booked a meeting should leave the "please book a meeting" path immediately.

## Where does Copilot fit in?

Copilot in Customer Insights - Journeys can create journeys from a natural-language description, build segments with query assist, draft emails from key points, recommend images and rewrite content. It speeds up the first draft. It doesn't know whether a segment rule catches the right people, so a person should still read every message and check every personalized field before publishing. For the wider picture, see [Dynamics 365 agents vs. Copilot](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-agents-vs-copilot-difference/).

## What happened to outbound marketing?

Outbound marketing is gone. Microsoft removed the module from all environments in May 2026, along with its services and UI reports. Its publicly documented tables remain, but they are no longer updated. Any guide that still shows outbound marketing journeys, segments or forms is outdated. Real-time journeys are the only journey engine in the product.

My recommendation for a first project: one audience, one goal, one path your team can explain without a whiteboard. Watch real behavior in the journey analytics, then change one thing at a time.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/marketing/overview
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/overview
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/journeys-overview
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-tile-reference
- https://learn.microsoft.com/en-us/dynamics365/marketing/real-time-marketing-triggers
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-email-text-consent
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/real-time-marketing-frequency-cap
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/copilot-overview
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/transition-faqs
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/ci-faq
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/segments-vs-lists
