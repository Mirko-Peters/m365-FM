---
title: "Dynamics 365 Sales Teams Integration: Setup Guide for 2026"
summary: "Set up Dynamics 365 Sales Teams integration in 2026: turn on connected Teams chat, the Teams dialer and meeting integration, then add Power Automate cards."
status: review
publish: false
author: mirko-p
date: 2026-12-21
render: v2
topics: [dynamics-365-sales, teams, power-automate, adaptive-cards]
video: "-P3Cr-40GOI"
video_title: "Integrating Dynamics 365 Sales Data into Microsoft Teams – How to Keep Deals, Updates and Collaboration ..."
video_date: 2026-12-08
keypoints:
  - "Teams chat inside Dynamics 365 is turned on in Sales Hub under App Settings > General Settings > Chat and collaborate."
  - "Teams settings apply across all customer engagement apps, so enabling chat in Sales Hub also enables it in other supported apps."
  - "Dynamics 365 stores no Teams data except the mapping between the record ID and the connected chat ID."
  - "Linking Dynamics 365 records to Teams channels is deprecated effective May 2026; Microsoft recommends using Dynamics 365 in the browser instead."
  - "Adding Teams chat messages to Dynamics 365 records with Add to Dynamics 365 is deprecated effective January 2026."
  - "The Teams dialer needs a Teams license, a phone system, PSTN connectivity and an assigned phone number."
  - "Teams meeting integration in Sales Hub is still a preview and is not intended for production use."
  - "The Teams connector in Power Automate limits a message or adaptive card to roughly 28 KB and does not support posting to private channels."
faq:
  - q: "Does Dynamics 365 Sales Teams integration work for guest users?"
    a: "No. Microsoft Learn lists guest users as not supported for the Teams integration. The same note excludes Dynamics 365 Customer Engagement (on-premises), Microsoft Dataverse environments, legacy web client or legacy apps, Dynamics 365 and Teams in different tenants, and mobile devices. Plan external collaboration through other channels."
  - q: "Do I need an extra license for Teams chat in Dynamics 365?"
    a: "The Teams collaboration page for Sales says anyone in an organization can view and collaborate on Dynamics 365 records from within Teams at no extra cost, and the page is framed around the Sales Enterprise license. Teams calling is different: the dialer needs a phone system license, PSTN connectivity and a phone number."
  - q: "Will the Teams dialer break my existing telephony integration?"
    a: "It can. Microsoft warns that when you enable the Teams dialer, other telephony systems connected through the Channel Integration Framework stop working for users who have the dialer enabled. Enable it for a pilot security role first and test with those users."
  - q: "Can sellers see channel conversations inside Dynamics 365?"
    a: "No. Microsoft Learn states that channel conversations can't be accessed from within Dynamics 365, only from Teams. Connected chats are visible from the record, and the Other chats list shows your top 200 Teams chat conversations."
  - q: "Should I still pin Dynamics 365 views as tabs in Teams channels?"
    a: "The install page for the Dynamics 365 app in Teams still describes adding a record or view as a tab. Because record-to-channel linking is deprecated effective May 2026, my recommendation is not to build new processes on channel tabs. Use connected chats from the record and Power Automate cards instead."
---

To set up Dynamics 365 Sales Teams integration in 2026, turn on three features in Sales Hub under **App Settings**: connected Teams chats on records, the Teams dialer and Teams meeting integration (still in preview). Then add Power Automate flows that post adaptive cards into Teams. Skip record-to-channel linking and the Add to Dynamics 365 chat action, because both are deprecated.

The deal record stays the system of record. Teams is where people talk about it. If you mainly care about files, read [where Dynamics 365 Sales files live with Teams and SharePoint](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-sales-teams-sharepoint-document-storage-boundaries/) first.

## Which Dynamics 365 Sales Teams integration features are current in 2026?

Connected chat, the Teams dialer and meeting integration are current; channel linking and saving chat messages to records are deprecated.

| Feature | Status (December 2026) | Where you turn it on | Use it for |
|---|---|---|---|
| Teams chat in Dynamics 365 (connected chats) | Supported | Sales Hub > App Settings > Chat and collaborate | Deal discussions tied to a record |
| Teams dialer | Supported | Sales Hub > App Settings > Teams calls | Calling customers from Dynamics 365 |
| Sales Hub Dialer (preview) | Deprecated and removed effective July 2026 | n/a | Nothing; use the Teams dialer |
| Teams meeting integration | Preview | Sales Hub > App Settings > Teams Meetings (preview) | Records before, during, after meetings |
| Link records to Teams channels | Deprecated effective May 2026 | n/a for new designs | Nothing new |
| Add to Dynamics 365 on chat messages | Deprecated effective January 2026 | n/a | Nothing new |
| Power Automate + adaptive cards | Supported (Teams connector) | Power Automate | Approvals, alerts, quick actions |

For channel linking, Microsoft recommends Dynamics 365 in the browser instead. Deprecated features keep working until removal, but don't build anything new on them.

## What do you need before you set up the Teams integration?

Dynamics 365 and Teams must be in the same tenant. Microsoft Learn lists these scenarios as not supported for the Teams integration:

- Guest users
- Dynamics 365 Customer Engagement (on-premises)
- Microsoft Dataverse environments
- Legacy web client or legacy apps
- Dynamics 365 and Teams in different tenants
- Mobile devices

Chat needs no extra license. The dialer has its own calling prerequisites, covered below.

## How do you turn on Teams chat in Dynamics 365 Sales?

You enable connected Teams chat once in Sales Hub, then pick the record types and naming rules. A connected chat is a Teams chat linked to one Dynamics 365 record, so anyone on that record can find the conversation.

1. In Sales Hub, select **Change area** > **App Settings**.
2. Under **General Settings**, select **Chat and collaborate**.
3. Turn on **Turn on Microsoft Teams chats inside Dynamics 365**.
4. Choose **Turn on for all Dynamics 365 apps** or **Turn on for selected Dynamics 365 apps**, then save.
5. Add record types such as opportunity and configure **Join chat** and **Automatically name chats**.

The same switch exists in the Power Platform admin center under the environment's **Settings** > **Integration** > **Teams integration settings**. Teams settings apply across all customer engagement apps, so turning on chat in Sales Hub turns it on for every supported app in the environment.

### What data does Dynamics 365 keep from Teams chats?

Very little. Microsoft states that Dynamics 365 doesn't store Teams data except the mapping between the record ID and the connected chat ID. The chat history stays in Teams, under Teams retention and compliance rules.

Practical rule: decisions that change the deal (amount, close date, stage) go into the record, not only into the chat. The chat explains why. The record says what.

## How do you set up the Teams dialer and meeting integration?

Turn on the Teams dialer under **App Settings** > **General settings** > **Teams calls**, and meeting integration under **Teams Meetings (preview)**. Both keep calls and meetings tied to the record. Don't confuse the Teams dialer with the older Sales Hub Dialer (preview). Microsoft deprecated and removed that one effective July 2026 and points to the Teams dialer instead.

The dialer needs a Teams license, a phone system with a valid license, a PSTN connection (Calling Plan, own carrier or Direct Routing) and an assigned phone number. Users need read access to **Note** and to **Teams Dialer Admin settings**. You can restrict the dialer to specific security roles. Those roles must be associated with the root business unit, or users won't see the dialer. One warning matters for existing call centers: enabling the dialer stops other telephony systems connected through Channel Integration Framework for those users.

Meeting integration lets sellers access and update records before, during and after Teams meetings. Also turn on **Sync calendars**, which relies on server-side synchronization. Otherwise, meetings created in Dynamics 365 don't reach Outlook and Teams calendars. Microsoft notes a delay of up to 15 minutes. As a preview, the feature is not intended for production use.

## How do Power Automate and adaptive cards fit into the integration?

Power Automate covers what the built-in features don't: deal alerts in a channel, discount approvals, or creating a lead from a Teams card. The [Power Automate](https://www.m365.fm/entity/power-automate/) Teams connector provides the actions.

| Action | What it does | Typical sales use |
|---|---|---|
| Post adaptive card and wait for a response | Posts a card and pauses the flow until any user responds | Discount or deal-desk approval |
| Post adaptive card in a chat or channel | Posts a card without waiting | Stage change or big-deal alert |
| Update an adaptive card in a chat or channel | Updates an existing card | Show the final decision on the card |
| Reply with an adaptive card in a channel | Replies to a channel message | Follow-up in the same thread |

Know the limits before you design cards. A message or card is capped at roughly 28 KB, posting to private channels isn't supported, and Flow bot operations are throttled to 25 calls per 300 seconds per connection. The Flow bot poster works only in commercial tenants; GCC, GCCH and DoD need the User option. The Workflows app must be allowed in the Teams admin center.

My recommendation: put four things on a sales card (opportunity name, value, stage and owner) plus one or two buttons. Everything else is a link to the record. [Adaptive cards](https://www.m365.fm/entity/adaptive-cards/) that look like spreadsheets get ignored. For the approval pattern itself, see [Teams approvals and Power Automate approval workflows](https://www.m365.fm/community/u/mirko-p/blog/teams-approvals-and-power-automate-approval-workflows/).

### Who can see deal data that a flow posts to Teams?

Everyone in the chat or channel can read the card, whether or not they have access to the record in Dynamics 365. The flow reads Dynamics 365 with its own connection, so Dataverse security does not filter what lands in Teams.

Only post deal values to chats or channels whose membership matches the record's security. Let the flow write changes back with an identity you can audit.

## Sources

- [Integrate Microsoft Teams with Dynamics 365 customer engagement apps (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/teams-integration/teams-integration)
- [Removed or deprecated features in Dynamics 365 Sales (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/deprecations-sales)
- [Configure Microsoft Teams chat in Dynamics 365 Sales (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/teams-integration/enable-teams-chat)
- [Use Microsoft Teams chat in Sales Hub (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/teams-integration/using-teams-chat-in-dynamics)
- [Configure Microsoft Teams dialer (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/configure-microsoft-teams-dialer)
- [Enable Microsoft Teams meeting integration in Sales Hub (preview) (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/teams-integration/enable-teams-meeting-integration)
- [Collaborate using Microsoft Teams with the Dynamics 365 Sales Enterprise license (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/digital-selling-teams-collab)
- [Install the Dynamics 365 app in Microsoft Teams (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/teams-integration/teams-install-app)
- [Microsoft Teams connector reference (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/teams/)
