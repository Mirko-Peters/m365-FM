---
title: "Dynamics 365 Sentiment Analysis: Real-Time Alerts and Routing"
summary: "Dynamics 365 sentiment analysis scores customer messages on a seven-point scale, alerts representatives and supervisors, and can steer routing in preview."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [sentiment-analysis, dynamics-365-contact-center, dynamics-365-customer-service, unified-routing, copilot-service-workspace]
video: EmEbj5Jqafs
video_title: "Dynamics 365 Sentiment Analytics How AI Agents Spot Angry Customers & Fix Contact Center Firefight"
video_date: 2026-10-29
keypoints:
  - "Real-time sentiment analysis in Dynamics 365 rates customers on seven levels, from Very positive to Very negative."
  - "The sentiment icon in the communication panel changes based on the six most recent customer messages and starts at Neutral."
  - "Admins enable it in the Copilot Service admin center under Operations > Insights > Sentiment analysis. It's on by default."
  - "Representative alerts and supervisor notifications trigger at Slightly negative, Negative or Very negative, depending on the threshold you pick."
  - "Sentiment prediction for routing is a preview feature that writes a Sentiment Category attribute you can use in route-to-queue rules."
  - "Microsoft says customers shouldn't use sentiment analysis to make employment decisions such as compensation, rewards or seniority."
faq:
  - q: "Does sentiment analysis read what the representative writes?"
    a: "The sentiment prediction model for routing uses only the messages provided by the customer and ignores chat strings sent by the representative. The real-time indicator in the communication panel is likewise based on the most recent customer messages. That keeps the score focused on how the customer feels."
  - q: "Which languages does Dynamics 365 sentiment analysis support?"
    a: "According to the admin documentation, multilingual sentiment scoring is enabled by default and covers conversations in more than 40 languages, including German, French, Spanish, Japanese and Arabic. Profanity detected in English is shown as Negative or Very negative."
  - q: "What sentiment does a representative see after a handoff from an AI agent?"
    a: "When a conversation is escalated from an AI agent, the sentiment icon reflects the messages already exchanged between the customer and the AI agent. The representative therefore doesn't start at Neutral and can see right away whether the customer is already frustrated."
  - q: "Can I use sentiment prediction for routing in production?"
    a: "Microsoft labels it a preview feature, and preview features aren't meant for production use and might have restricted functionality. Test it in a sandbox, check results in routing diagnostics and keep a fallback queue rule that doesn't depend on sentiment."
  - q: "Why don't supervisors get sentiment notifications?"
    a: "Threshold notifications reach a supervisor only when their presence is Available or Busy and they're assigned to a queue. Also check that the supervisor threshold isn't set to Don't send notifications and that sentiment analysis is turned on."
---

Dynamics 365 sentiment analysis measures how satisfied a customer is during a live conversation and shows it to representatives and supervisors in real time. It rates the customer on seven levels, from Very positive to Very negative, can raise alerts when sentiment drops below a threshold, and, as a preview feature, can feed unified routing so upset customers land in the right queue.

Below you'll find what each part of the feature does according to Microsoft Learn, how to turn it on in the Copilot Service admin center, how sentiment-based routing works, and where the limits are. Older Omnichannel Insights reports and retired smart assist features are mentioned only briefly.

## What is Dynamics 365 sentiment analysis?

Sentiment analysis is a built-in AI capability of [Dynamics 365 Contact Center](https://www.m365.fm/entity/dynamics-365-contact-center/) and Dynamics 365 Customer Service that scores customer satisfaction from the messages a customer sends. Microsoft describes its purpose as helping representatives "assess customer satisfaction, understand the urgency of an issue, and determine an appropriate response." Product coverage differs slightly between articles: the representative and routing pages list Contact Center embedded, Contact Center standalone and Customer Service, while the admin article for enabling sentiment analysis lists only Customer Service and Contact Center standalone, so check your own deployment.

The scale has seven values: Very positive, Positive, Slightly positive, Neutral, Slightly negative, Negative and Very negative. A representative sees the current value as an icon at the top of the communication panel in the Copilot Service workspace. When a conversation is accepted, the icon starts at Neutral and then changes based on the six most recent customer messages.

Two details matter in practice. First, if an AI agent handled the conversation before escalation, the icon is based on that earlier exchange, so the representative inherits the mood. Second, English profanity is shown as Negative or Very negative.

## Where do representatives and supervisors see customer sentiment?

Sentiment shows up for representatives, supervisors and routing, and each role uses it differently. The table summarizes what Microsoft documents.

| Feature | Who uses it | What it does | Status |
|---|---|---|---|
| Real-time sentiment indicator | Representative | Icon in the communication panel, based on the last six customer messages | Available, no preview label |
| Representative alerts | Representative | Alert when sentiment falls to or below a chosen level | Available, no preview label |
| Supervisor notifications and Ongoing conversations report | Supervisor | Notification at a threshold, sentiment column per live conversation | Available, no preview label |
| Sentiment prediction for routing | Admin, routing | Sentiment Category attribute used in classification and route-to-queue rules | Preview |

The first three help people react. Only sentiment prediction for routing changes where work goes. That distinction is the most common misunderstanding I see: the indicator alone doesn't reorder any queue.

## How do you enable sentiment analysis in Dynamics 365?

Sentiment analysis is enabled by default. To check or change it, open the Copilot Service admin center and follow these steps:

1. In the site map, select **Insights** under **Operations**.
2. In the **Sentiment analysis** section, select **Manage**.
3. Set **Monitor real-time customer sentiment** to **Yes** and select **Save**.

On the same page you set two thresholds. **Show alerts when a customer's sentiment decreases to or below** controls representative alerts. **Send notifications when a customer's sentiment decreases to or below** controls supervisor notifications. Both accept Slightly negative, Negative or Very negative, or an option to turn them off.

Supervisors receive threshold notifications only when their presence is Available or Busy and they're assigned to a queue. Microsoft also notes that specific licensing requirements apply to real-time sentiment and points to the Dynamics 365 Licensing Guide.

My rule of thumb: start representatives at Negative and supervisors at Very negative. Slightly negative fires so often that people stop looking, and a supervisor who is pinged for every mild complaint can't tell which conversation really needs help.

## How does sentiment-based routing work in unified routing?

Sentiment prediction for routing uses the customer's sentiment score as a factor when [unified routing](https://www.m365.fm/entity/unified-routing/) classifies a work item. The model uses only messages from the customer and writes the result to an output attribute called **Sentiment Category**, with the same seven values as the indicator.

Setup has three parts:

1. **Turn it on.** In the Copilot Service admin center, select **Routing**, then **Manage** for **Sentiment prediction for routing**, and set **Enable sentiment prediction for routing** to **Yes**. A **Dry run** lets you test a phrase such as "I am frustrated" and shows the category, a score from 0 to 100 and the keywords that influenced it.
2. **Classify.** In the workstream, create a work classification ruleset with the rule type **Machine learning model** and the type **Sentiment prediction**. For a case workstream, use the routed case's **Description** as input. For messaging, use a context variable filled by the AI agent or a pre-conversation survey question such as "How can we help you?".
3. **Route.** In the **Route to queues** ruleset, build conditions on **Sentiment Category**, for example sending Negative and Very negative work items to an escalation queue.

Routing diagnostics show how each work item was classified, including how the sentiment model was used. Each workstream allows 10 classification rulesets with up to 100 rule items each.

My recommendation: because the feature is in preview, pilot it on one workstream in a sandbox and keep a default route-to-queue rule that doesn't depend on sentiment. If the model is unavailable or wrong, work still lands somewhere sensible.

## What are the limits and pitfalls of sentiment analysis?

The biggest limit is input: the indicator only sees recent customer messages, and the routing model only sees what you feed it. A short pre-chat answer like "billing" carries almost no emotion, so ask an open question if you want a useful score.

Other points to plan for:

- **Language:** Multilingual scoring covers conversations in more than 40 languages and, according to the admin documentation, is on by default. Sentiment prediction for routing supports the languages of Azure AI Translator.
- **Reporting:** The Power BI template reports for Omnichannel Insights are deprecated and no longer available to download. Use the Ongoing conversations report for live sentiment.
- **Retired neighbors:** Case and knowledge suggestions in smart assist haven't been supported since June 2, 2025, and auto-summarization of ongoing conversations since April 16, 2025. Copilot-generated conversation summaries replace the latter.
- **Responsible use:** Microsoft states that customers shouldn't use the feature to make decisions that affect employment, such as compensation, rewards or seniority. Customers must tell end users their communications might be monitored, recorded or stored, and obtain consent where law requires it.

If you also plan to add Copilot agents to your service team, the [Copilot Service workspace](https://www.m365.fm/entity/copilot-service-workspace/) is where representatives see sentiment, summaries and Copilot answers side by side. Treat sentiment as a signal for attention, not as a verdict about the customer or the representative.

## Sources

- [Monitor real-time customer sentiment (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/oc-monitor-real-time-customer-sentiment-sessions)
- [Enable real-time customer sentiment with sentiment analysis (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/enable-sentiment-analysis)
- [Use sentiment prediction-based model in work classification, preview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/use-sentiment-prediction-for-routing)
- [Configure work classification rulesets (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/configure-work-classification)
- [Ongoing conversations report (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/realtime-ongoing)
- [Overview of Omnichannel real-time analytics dashboards (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/use/intro-realtime-analytics-dashboard)
- [Deprecations in Customer Service (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/customer-service/implement/deprecations-customer-service)
