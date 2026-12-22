---
title: "Dynamics 365 Sales Teams Integration: What Still Works in 2026"
summary: "Dynamics 365 Sales Teams integration in 2026: Teams chat inside records, Teams calls and meetings, Power Automate cards, and what Microsoft has deprecated."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [dynamics-365-sales, teams, power-automate, adaptive-cards, microsoft-365-copilot-for-sales]
video: -P3Cr-40GOI
video_title: "Integrating Dynamics 365 Sales Data into Microsoft Teams   How to Keep Deals, Updates and Collaborat"
video_date: 2026-12-08
keypoints:
  - "Effective May 2026, Microsoft deprecated linking Dynamics 365 records to Microsoft Teams channels and recommends using Dynamics 365 directly in the browser."
  - "Effective January 2026, the Add to Dynamics 365 option for saving Teams chat messages to records is deprecated."
  - "Teams chat inside Dynamics 365 lets sellers start or connect Teams chats on a record. Dynamics 365 stores only the mapping between the record ID and the chat ID."
  - "The Teams dialer lets sellers make and receive calls in Dynamics 365 Sales, but it needs a phone system license, a PSTN connection and an assigned number."
  - "Teams meeting integration in Dynamics 365 Sales, including the meeting side panel, is documented as a preview and is not meant for production use."
  - "A Power Automate card posted to a channel with the wait-for-response action can be answered by any channel member, and the flow continues as soon as anyone responds."
faq:
  - q: "Do existing Dynamics 365 tabs in Teams channels stop working right away?"
    a: "No removal date is published. Microsoft's deprecation note says a deprecated feature keeps working and stays fully supported until it is officially removed, and that the notice can span a few years. Treat existing tabs as legacy and don't build new processes on them."
  - q: "Is Teams chat inside Dynamics 365 copied into the CRM?"
    a: "No. Microsoft Learn says Dynamics 365 stores only the mapping between the record ID and the connected chat ID. Teams messages are not copied unless a user adds the content to notes or tasks. Channel conversations stay in Teams and cannot be read from inside Dynamics 365."
  - q: "Can guest users work with Dynamics 365 records in Teams?"
    a: "No. The Teams integration overview says the integration is not available for guest users. It is also not supported for on-premises Customer Engagement, legacy web client apps, mobile devices, or when Dynamics 365 and Teams are in different tenants."
  - q: "Which apps does the Teams chat setting in Sales Hub affect?"
    a: "Microsoft Learn says Teams settings apply across all customer engagement apps, whether you turn them on from Sales Hub or from a custom app. You can choose Turn on for all Dynamics 365 apps or Turn on for selected Dynamics 365 apps when you enable chats."
  - q: "Where does the Sales agent fit in?"
    a: "The Sales agent, formerly Copilot for Sales, brings CRM insights from Dynamics 365 Sales or Salesforce into Outlook and Teams, including Teams meetings. It has its own licensing terms and needs a Microsoft 365 admin to install and set up. It is not available for Dynamics 365 Customer Engagement (on-premises)."
---

Dynamics 365 Sales Teams integration connects sales records with Microsoft Teams chats, calls, meetings and notifications. In 2026, the supported paths are Teams chat inside Dynamics 365, the Teams dialer, Teams meetings started from records (preview), and Power Automate cards for alerts and approvals. Microsoft deprecated linking records to Teams channels in May 2026 and the Add to Dynamics 365 chat action in January 2026.

Many guides still show the old pattern: an opportunity view pinned as a tab in a sales channel. It still runs, but it is on its way out. Below are the options, with the settings and limits Microsoft documents.

The integration is not available for guest users, on-premises Customer Engagement, mobile devices, or when Dynamics 365 and Teams are in different tenants.

## Which Dynamics 365 Sales Teams integration options are supported in 2026?

Three options are supported, one is in preview, and two older ones are deprecated.

| Option | Where you work | Status (December 2026) | Best for |
|---|---|---|---|
| Teams chat inside Dynamics 365 | Dynamics 365 record | Supported | Deal discussions tied to an opportunity or account |
| Teams dialer (Teams calls) | Dynamics 365 Sales | Supported | Calling customers from the record |
| Teams meeting integration | Teams meeting + Dynamics 365 | Preview | Notes and tasks during customer meetings |
| Power Automate adaptive cards | Teams chat or channel | Supported | Alerts and approvals triggered by Dataverse changes |
| Dynamics 365 tab / record linked to a channel | Teams channel | Deprecated (May 2026) | Existing setups only |
| Add to Dynamics 365 on chat messages | Teams chat | Deprecated (January 2026) | No longer usable |

My rule of thumb: keep the record as the place where data changes, and use Teams for the conversation and the notification around it. The deprecations point the same way.

## What did Microsoft deprecate in the Teams integration?

Microsoft deprecated two Teams features in Dynamics 365 Sales in 2026. The Dynamics 365 Sales deprecations page lists them:

- **Link Dynamics 365 records to Microsoft Teams channels**, effective May 2026. Microsoft recommends using Dynamics 365 directly in the browser instead.
- **Add chat message to Dynamics 365 record in Microsoft Teams**, effective January 2026. After the deprecation you can no longer use the **Add to Dynamics 365** option on Teams chat messages.

The channel-linking feature is the one behind the Dynamics 365 tab, where you add the **Dynamics 365** app to a channel and pick a record or a view. Microsoft says a deprecated feature "continues to work and is fully supported until it's officially removed." No removal date is given. The same page lists the Sales Hub Dialer (preview) as removed effective July 2026 and points to the Teams dialer as the replacement.

If your sales channels rely on pinned records, file storage is part of the picture too. See [where Dynamics 365 Sales files live with Teams and SharePoint](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-sales-teams-sharepoint-document-storage-boundaries/).

## How do you turn on Teams chat in Dynamics 365 Sales?

An admin turns it on in Sales Hub. Then sellers start or connect Teams chats from any enabled record type.

1. In Sales Hub, select **Change area** > **App Settings**.
2. Under **General Settings**, select **Chat and collaborate**.
3. Turn on **Turn on Microsoft Teams chats inside Dynamics 365**.
4. Choose **Turn on for all Dynamics 365 apps** or **Turn on for selected Dynamics 365 apps**, then save.

The same switch is in the Power Platform admin center under **Environments** > your environment > **Settings** > **Integration** > **Teams integration settings**. Under **Connect chats to Dynamics 365 records**, you add record types and set **Join chat** and **Automatically name chats** for each.

On a record, sellers select the Teams chats and channels integration icon and choose **New connected chat**. They can also connect an existing chat from **Other chats**, which lists their top 200 Teams chats. A chat can be connected to several records. Users with write access to the record can see and join its connected chats.

Two facts matter for governance. Dynamics 365 stores only the link between the record ID and the chat ID, so no Teams messages are copied into the CRM. A record shared in a chat opens only for users who can view it in Dynamics 365.

## How do you call and meet in Teams from a sales record?

Use the Teams dialer for calls and the Teams meeting toggle for meetings. Both start from the record.

The **Teams dialer** is configured in Sales Hub under **App settings** > **General settings** > **Teams calls**. Prerequisites are a Teams license, a phone system with a valid license, a PSTN connection (Calling Plan, your own carrier or Direct Routing) and an assigned phone number. Turning it on stops other telephony systems connected through the Channel Integration Framework for those users.

For **meetings**, open the record's **Timeline**, select **Create a timeline record** > **Meeting**, turn on **Teams meeting**, and save. The record fills the **Regarding** field, and that adds the Dynamics 365 app to the meeting. The join link only works if the user who turns on Teams meeting is the organizer. The Teams meeting integration, including the in-meeting side panel and meeting notes and tasks, is documented as a preview, which Microsoft says is not intended for production use.

## How do you send Dynamics 365 deal updates to Teams with Power Automate?

Build a cloud flow with the Dataverse trigger **When a row is added, modified or deleted** on the opportunity table. Then post an adaptive card to the seller or the channel.

Set **Select columns** to the fields that matter, for example the estimated close date or the stage, so the flow does not fire on every save. Use a filter expression to limit it further. For decisions such as a discount approval, use **Post an adaptive card as the flow bot to a Teams user, and wait for a response**. Only the wait actions can collect data. Cards without a wait action support only URL buttons. For card layout, see [adaptive cards in Teams with the designer](https://www.m365.fm/community/u/mirko-p/blog/adaptive-cards-in-teams-designer-and-examples/).

One detail many demos skip: a card is not protected by Dynamics 365 security. It shows whatever the flow puts on it, and Dataverse actions run as the flow owner unless you set **Run as** to the row owner or modifying user. With the channel version of the wait action, any member of the channel can respond, and the flow continues as soon as the first person does.

My recommendation: send approval cards to named users, not channels. Show only the fields needed for the decision, and link back to the record for the rest.

## Where does the Sales agent fit in Teams?

The [Sales agent](https://www.m365.fm/entity/microsoft-365-copilot-for-sales/), the former Copilot for Sales, is the AI layer on top. Microsoft describes it as bringing CRM insights from Dynamics 365 Sales or Salesforce into Outlook and Teams, including capturing insights and action items from Teams meetings. It needs its own license and admin setup. For security role details, see [Sales agent and Dataverse security roles](https://www.m365.fm/community/u/mirko-p/blog/sales-agent-copilot-for-sales-dataverse-security-roles-setup/).

## Sources

- [Removed or deprecated features in Dynamics 365 Sales (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/deprecations-sales)
- [Overview of Microsoft Teams integration (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/teams-integration/teams-integration)
- [Configure Microsoft Teams chat in Dynamics 365 Sales (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/teams-integration/enable-teams-chat)
- [Use Teams chat in Dynamics 365 (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/teams-integration/using-teams-chat-in-dynamics)
- [Install and set up the Dynamics 365 app for Teams (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/teams-integration/teams-install-app)
- [Configure the Microsoft Teams dialer (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/configure-microsoft-teams-dialer)
- [Integrate Dynamics 365 and Microsoft Teams meetings (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/teams-integration/teams-meeting-integration)
- [Create a Microsoft Teams meeting (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/teams-integration/create-teams-meeting)
- [Overview of adaptive cards for Microsoft Teams (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/overview-adaptive-cards)
- [Trigger flows when a row is added, modified or deleted (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/dataverse/create-update-delete-trigger)
- [Welcome to Sales agent (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-sales-copilot/introduction)
