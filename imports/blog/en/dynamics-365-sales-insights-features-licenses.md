---
title: "Dynamics 365 Sales Insights: Features, Licenses and Changes"
summary: "Dynamics 365 Sales Insights is the set of AI features in Dynamics 365 Sales. Sales Enterprise covers the basics, Sales Premium the full set. See what changed."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [dynamics-365-sales-insights, dynamics-365-sales, predictive-lead-scoring, sales-forecasting, dynamics-365-sales-accelerator]
video: rCUr_IktmY8
video_title: "Dynamics 365 Sales Insights Simply Explained"
video_date: 2026-12-05
keypoints:
  - "Dynamics 365 Sales Insights is a group of features inside Dynamics 365 Sales, split by Microsoft into standard and premium features."
  - "The standard features are the assistant, auto capture and email engagement. They aren't available with the Sales Professional app."
  - "Sales Enterprise includes predictive scoring for 1,500 records per month and sales accelerator for 1,500 sequence-connected records per month. Sales Premium has no limit on either."
  - "Premium features aren't available by default. An administrator has to accept the terms under Sales Insights settings in Sales Hub."
  - "The standalone Sales Insights add-on license is being retired: existing customers can't renew it. The features live on inside Dynamics 365 Sales."
  - "Forecast snapshots have been deprecated since June 30, 2024. Microsoft points to the Forecast API as the alternative."
faq:
  - q: "Is Dynamics 365 Sales Insights the same as LinkedIn Sales Insights?"
    a: "No. Dynamics 365 Sales Insights is the group of AI features inside Dynamics 365 Sales. LinkedIn Sales Insights is a LinkedIn offering that Microsoft documents for importing lead-related data, in connection with the Microsoft Relationship Sales license."
  - q: "Does Sales Insights use extra Dataverse storage?"
    a: "Yes. Installing Sales Insights creates analytics tables for contacts, opportunities, leads, accounts and activity parties. They are stored as files in the managed data lake and count against your file storage quota. The size grows with the amount of data you have in Dataverse."
  - q: "Can I use Sales Insights with Dynamics 365 on-premises?"
    a: "Only to a small extent. For Dynamics 365 on-premises, Microsoft lists just the assistant with standard cards. Auto capture is listed only for Dynamics 365 combined with Exchange Online."
  - q: "Can I try the premium features before buying Sales Premium?"
    a: "Partly. The free 30-day Dynamics 365 Sales trial includes sales accelerator, conversation intelligence and predictive scoring with limited capacity. Microsoft says the trial app contains only some of the features, even though it comes with a premium license. With Sales Enterprise you can also set up sales accelerator, conversation intelligence and predictive scoring without upgrading, within that license's capacity."
  - q: "Why can't I find Sales Insights settings in my app?"
    a: "Microsoft lists four usual causes: your license doesn't include the feature, your security role is missing the rights, an administrator hasn't turned the feature on, or your organization uses a custom app. The documented menu paths apply to the out-of-the-box sales apps."
---

Dynamics 365 Sales Insights is the group of AI features inside Dynamics 365 Sales, such as the assistant, auto capture, predictive scoring and relationship analytics. It is not a separate CRM. Sales Enterprise includes the standard features and a limited share of the premium ones. The full set needs Sales Premium, and an administrator has to turn it on.

## What is included in Dynamics 365 Sales Insights?

Dynamics 365 Sales Insights includes three standard features (assistant, auto capture and email engagement) and a larger set of premium features.

| Feature | Tier | What it does |
|---|---|---|
| Assistant | Standard | Shows insight cards that help sellers track daily actions and communications |
| Auto capture | Standard | Finds customer-related emails and meetings in Exchange and suggests them for tracking |
| Email engagement | Standard | Shows how customers interact with emails sent from Dynamics 365 |
| Assistant studio | Premium | Lets you build custom cards with Power Automate, prioritize them and assign them by role |
| Notes analysis | Premium | Suggests next steps from what sellers enter in the timeline |
| Relationship analytics, who knows whom | Premium | Shows relationship health and colleagues who know the contact |
| Predictive lead and opportunity scoring | Premium | Scores open records based on past outcomes |
| Premium forecasting | Premium | Adds an AI prediction column to a forecast |
| Sales accelerator and sequences | Premium | Gives sellers a prioritized work list with planned steps |

Conversation intelligence, which analyzes recorded sales calls, is configured in the same settings area.

Related guides: [relationship intelligence](https://www.m365.fm/community/u/mirko-p/blog/what-is-relationship-intelligence-dynamics-365-sales/), [sales accelerator](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-sales-accelerator-explained/) and [predictive scoring](https://www.m365.fm/entity/predictive-lead-scoring/).

## Which license do you need for Sales Insights?

You need Sales Enterprise for the standard features and a limited share of the premium ones, and Sales Premium for everything. Microsoft states that the standard features aren't available with the Sales Professional app.

| Capability | Sales Enterprise | Sales Premium |
|---|---|---|
| Standard features | Included | Included |
| Predictive lead and opportunity scoring | 1,500 records per month | No limit |
| Sales accelerator | 1,500 sequence-connected records per month | No limit |
| Relationship insights and who knows whom | Basic, from Dynamics 365 data | Advanced, from Dynamics 365 and Exchange data |
| Notes analysis and premium (predictive) forecasting | Not listed as included | Included |
| Conversation intelligence | Included, see note | Included, see note |

**Note on conversation intelligence:** Microsoft's sources disagree. The Microsoft Learn capacity table says "No limit" for both licenses, while the pricing page lists "Included capacity" for both and says the base capacity varies by product. Check the current licensing guide before a large rollout.

Premium forecasting isn't available in GCC, France or India.

My recommendation: start with Sales Enterprise if you score fewer than 1,500 leads and opportunities a month. Move to Premium when you hit a capacity limit or need AI forecasting, notes analysis or Exchange-based relationship data.

## Is Dynamics 365 Sales Insights deprecated?

No. The Sales Insights features remain available inside Dynamics 365 Sales. What Microsoft is retiring is the standalone add-on, both the package and the license, and several individual parts.

| What changed | Since | What to use now |
|---|---|---|
| Sales Insights Add-on solution package | 2023 | The Sales Insights solution inside Dynamics 365 Sales |
| Sales Insights standalone add-on license | Volume Licensing reservations ended November 1, 2026; no renewal after the current term | Sales Premium, or Sales Enterprise if you don't need the full set |
| Exchange-based assistant cards, such as Missed Email and Upcoming Meeting Exchange | October 1, 2023 | Your own cards built with Power Automate |
| Snapshots in forecasting, including deal flow and trend charts | June 30, 2024 | Forecast API with a daily data sync |
| Templates for new assistant cards | August 1, 2024 | Power Automate flows; existing cards keep working |
| Native Exchange integration for relationship intelligence | April 2025 | Server-side synchronization for Exchange |

**The Power Automate connector is marked deprecated.** The connector page labels "Dynamics 365 Sales Insights" and its card actions as deprecated, while the Sales documentation still recommends Power Automate for custom cards. I would ask Microsoft before building many new cards.

## How do you enable Sales Insights in Dynamics 365?

An administrator accepts the terms in the Sales Hub app, separately for standard and premium features.

**Standard features**

1. Open Sales Hub and go to **Change area > Sales Insights settings**.
2. Under **Terms of service**, select **I agree**. The standard assistant is on by default.
3. For auto capture, go to **Productivity > Auto capture** and turn on **Enable basic auto capture**. It needs Exchange, Outlook, approved mailboxes and server-side synchronization.
4. For email engagement, select **Grant Permissions**, then **Set up**, and turn on the toggle.

**Premium features**

1. Assign the licenses to each user in the Microsoft 365 admin center, and check that Exchange and a mailbox are configured.
2. In **Sales Insights settings**, find **Supercharge your sales with Premium**.
3. Accept the terms and conditions and select **Get started**.

With Sales Enterprise there is a shorter way: go to **Change area > App Settings > Overview** and select **Quick setup** next to sales accelerator, conversation intelligence or lead and opportunity scoring.

If you use custom security roles, check the **Action card** and **Action card user settings** privileges first. Microsoft warns that users without read access lose many Dynamics 365 Sales features once the assistant is enabled.

## Sales Insights vs Copilot in Dynamics 365 Sales: what is the difference?

Sales Insights scores, ranks and reminds. Copilot in Dynamics 365 Sales summarizes records, drafts emails and answers questions in natural language. A Copilot summary does not replace a scoring model. For details, read [Copilot in Dynamics 365 Sales: real value vs hype](https://www.m365.fm/community/u/mirko-p/blog/copilot-in-dynamics-365-sales-value-vs-hype/).

## Which Sales Insights feature should you start with?

My recommendation: start with the problem that costs you the most deals.

| Your problem | Start with | Fix first |
|---|---|---|
| Follow-ups get forgotten | Assistant | Due dates on tasks and activities |
| Emails never reach the CRM | Auto capture | Server-side synchronization |
| Too many leads, no priority | Predictive scoring | Consistent qualified and disqualified outcomes |
| Deals go quiet unnoticed | Relationship analytics | Activity tracking by all sellers |
| Forecast relies on gut feeling | Premium forecasting | Estimated and actual values and close dates |

Predictive lead scoring needs at least 40 qualified and 40 disqualified leads created and closed in the training period. Premium forecasting needs more than 10 closed opportunities with complete values and dates.

Settle privacy first. Sales Insights tracks contact behavior, and Microsoft says to enable it only if that complies with your privacy policies. Email engagement also shares customers' email activity data with other Microsoft services.

My rule of thumb: enable one feature, let one team use it for a month, and expand only if sellers act on what it shows.

## Sources

- [Enable and configure Sales Insights (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/intro-admin-guide-sales-insights)
- [Digital selling capabilities in Sales Enterprise (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/digital-selling)
- [Removed or deprecated features in Dynamics 365 Sales (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/deprecations-sales)
- [MC1502773: Retirement of the Sales Insights standalone add-on (message center archive)](https://mc.merill.net/message/MC1502773)
- [Welcome to Dynamics 365 Sales (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/overview)
- [Licenses and storage FAQs (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/faq-licenses-storage)
- [Configure the assistant (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/configure-assistant)
- [Enable and configure auto capture (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/configure-auto-capture)
- [Configure email engagement (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/configure-email-engagement)
- [Configure notes analysis (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/configure-notes-analysis)
- [Set up conversation intelligence (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/prereq-sales-insights-app)
- [Configure predictive lead scoring (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/configure-predictive-lead-scoring)
- [Enable premium forecasting (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/configure-premium-forecasting)
- [Dynamics 365 Sales Insights connector, deprecated (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/assistantstudio/)
- [Dynamics 365 Sales trial FAQs (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/sales-trial-faq)
- [Dynamics 365 Sales pricing (Microsoft)](https://www.microsoft.com/dynamics-365/products/sales/pricing)
