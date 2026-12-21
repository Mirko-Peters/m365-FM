---
title: "Dynamics 365 Sales Outlook Integration and Teams: What to Use"
summary: "Dynamics 365 Sales Outlook integration: use the Sales agent with Copilot licenses; keep App for Outlook for existing setups. Teams record linking is deprecated."
status: review
publish: false
author: mirko-p
date: 2026-12-21
render: v2
topics: [dynamics-365-sales, outlook, teams, microsoft-365-copilot-for-sales, dynamics-365-copilot]
video: 5kuBgyJA08M
video_title: "Dynamics 365 Sales HQ – Sales Copilot, Outlook/Teams Integration and Why This CRM Actually Helps You"
video_date: 2026-12-08
keypoints:
  - "Dynamics 365 App for Outlook is an Outlook add-in that requires server-side synchronization of incoming email and the Dynamics 365 App for Outlook User security role."
  - "Microsoft's Sales agent FAQ says the App for Outlook is not being invested in and that enablement features are moving to the Sales agent."
  - "The Sales agent requires a Microsoft 365 Copilot license and works with Dynamics 365 Sales and Salesforce Sales Cloud."
  - "An email connected with App for Outlook is not shown as saved in the Sales agent; saving it again there creates a duplicate record in the CRM."
  - "Linking Dynamics 365 records to Teams channels is deprecated effective May 2026, and adding Teams chat messages to records is deprecated effective January 2026."
  - "Copilot in Dynamics 365 Sales works inside the Sales app only and keeps no chat history across sessions, while the Sales agent works across Microsoft 365 apps."
faq:
  - q: "Can sellers use App for Outlook and the Sales agent at the same time?"
    a: "Technically both can be present, but Microsoft Learn warns that an email or meeting connected with App for Outlook isn't shown as saved in the Sales agent. Saving it again with the Sales agent creates a duplicate record in the CRM. My recommendation: pick one tool per user group for tracking emails and meetings."
  - q: "Does the Sales agent work with shared mailboxes?"
    a: "No. The Learn article on saving Outlook activities says you can't save activities from shared mailboxes with the Sales agent. Dynamics 365 App for Outlook is not supported on a Microsoft 365 shared mailbox either, so shared sales inboxes need server-side synchronization rules instead."
  - q: "Why does a meeting fail to save to Dynamics 365 from Outlook?"
    a: "The Sales agent can save a meeting to Dynamics 365 only if the meeting time is within the working hours of all participants. Dynamics 365 might also require server-side synchronization for the user's mailbox; if it isn't set up, the pane shows a notice with a Turn on option."
  - q: "Is meeting recap in Teams available without Exchange Online?"
    a: "No. The Sales agent FAQ states that meeting recap and meeting preparation aren't available to users who don't have Exchange Online. Meeting insights also need the Sales agent Teams app in version 1.0.9 or higher."
  - q: "How long does it take for a tracked email to appear in Dynamics 365?"
    a: "Tracking relies on server-side synchronization, which Microsoft describes as an asynchronous background service that runs approximately every 15 minutes between Exchange and Dynamics 365 apps. A short delay after tracking is normal and not an error."
---

Dynamics 365 Sales Outlook integration comes in two forms: the Dynamics 365 App for Outlook add-in and the Sales agent in Microsoft 365 Copilot, which runs in Outlook and Teams. If your sellers have Microsoft 365 Copilot licenses, use the Sales agent, because that is where Microsoft invests. App for Outlook still works but gets no new investment.

On the Teams side, two [Dynamics 365 Sales](https://www.m365.fm/entity/dynamics-365-sales/) features are deprecated in 2026: adding chat messages to records and linking records to Teams channels.

## App for Outlook vs Sales agent: which should you use?

Use the Sales agent if your sellers have Microsoft 365 Copilot licenses. Keep App for Outlook only where users lack those licenses or where your process depends on it today.

The reason is stated in Microsoft's own FAQ: the App for Outlook "is strictly an enablement app that bridges the gap between Outlook and DV data. The app isn't being invested in", and Microsoft is "bringing critical enablement features to the Sales agent". That is not a retirement notice. The Dynamics 365 Sales deprecations page has no entry for App for Outlook, so it keeps working.

| Option | Where it runs | License or prerequisite | Status (Dec 2026) |
|---|---|---|---|
| Dynamics 365 App for Outlook | Outlook add-in (Windows desktop with Edge WebView2, Mac, iOS, Android, web) | Server-side sync, **Dynamics 365 App for Outlook User** role | Supported, no new investment |
| Sales agent in Microsoft 365 Copilot | Outlook, Teams, other Microsoft 365 apps, Dynamics 365 Sales | Microsoft 365 Copilot license, CRM configured by admin | Preferred path |
| Copilot in Dynamics 365 Sales | Inside the Sales app only | See the Dynamics 365 licensing guide | Several features deprecated |
| Teams channel linking | Teams channel tab | Dynamics 365 Teams integration | Deprecated May 2026 |

My rule of thumb: decide per user group, not per tenant.

## What does Dynamics 365 App for Outlook require?

App for Outlook requires server-side synchronization of incoming email, the **Dynamics 365 App for Outlook User** security role, and a supported Outlook client. Without the role, users see the error "You haven't been authorized to use this app".

Admins deploy it under **Settings > Advanced Settings > Settings > Dynamics 365 App for Outlook**. You have three options: add it automatically to all eligible users, select **Add app for eligible users**, or push it to selected users with **Add App to Outlook**.

App for Outlook has these limits:

- It is not supported on a Microsoft 365 shared mailbox.
- It is not supported when Dynamics 365 apps and Exchange Online sit in different tenants.
- It doesn't run on Outlook versions that use Internet Explorer or Legacy Edge WebView.

Server-side synchronization runs as a background service approximately every 15 minutes, so tracked items don't appear instantly.

## How does the Sales agent work in Outlook?

The [Sales agent](https://www.m365.fm/entity/microsoft-365-copilot-for-sales/) in Microsoft 365 Copilot adds a **Sales** pane to Outlook where sellers summarize threads, draft replies, and save emails and meetings to Dynamics 365 or Salesforce. It requires a Microsoft 365 Copilot license.

Saving works from the highlight card (open the **Sales** pane, select **Save**), from a related record card (**More actions > Save and connect email**), or from the **Save this email** banner. The agent suggests related accounts and opportunities; some opportunity suggestions need English content.

Microsoft documents these rules:

- Activities from shared mailboxes can't be saved.
- A meeting saves to Dynamics 365 only if it falls within the working hours of all participants.
- For recurring meetings, **Save series** saves the whole series (Dynamics 365 only).
- Attachments save only within the file types and size limits your CRM admin allows; inline images and files pasted into the body never save.
- Supported clients include Outlook for Windows version 2206 (Build 15330.20196) and Outlook for Mac 16.78.

The trap in mixed environments: an email connected with App for Outlook isn't shown as saved in the Sales agent, and saving it there creates a duplicate in the CRM. My recommendation: when you move a team to the Sales agent, remove App for Outlook for that team in the same change window.

Roles are covered in [Sales agent Dataverse security roles](https://www.m365.fm/community/u/mirko-p/blog/sales-agent-copilot-for-sales-dataverse-security-roles-setup/).

## What does the Dynamics 365 Sales Teams integration still do?

This matters for the Outlook decision because Teams no longer offers a fallback for saving conversations to records. In Teams, the Sales agent provides meeting recaps that highlight action items, key tasks, conversation KPIs, and sales-related keywords. Channel-based record linking is deprecated.

Microsoft's deprecations page lists two Teams changes:

- **Effective January 2026**, adding chat messages from Teams to Dynamics 365 records is deprecated. The **Add to Dynamics 365** option in chat messages no longer saves them.
- **Effective May 2026**, linking Dynamics 365 records to Teams channels is deprecated. Microsoft recommends using Dynamics 365 directly in the browser.

Deprecated means the feature still works and is supported until it is officially removed. That notice period can span a few years. Don't build new processes on it. File storage behind those channels is explained in [Dynamics 365 Sales with Teams and SharePoint](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-sales-teams-sharepoint-document-storage-boundaries/).

Meeting recap and preparation need Exchange Online. For calling, the Sales Hub Dialer (preview) was deprecated and removed from all environments effective July 2026; Microsoft points to the Teams dialer instead.

## Is Copilot in Dynamics 365 Sales the same as the Sales agent?

No. Copilot in Dynamics 365 Sales is built into the Sales app, works only with Dynamics 365 Sales, and keeps no chat history across sessions. The Sales agent works across Microsoft 365 apps, supports Salesforce too, and keeps history across sessions and apps.

Microsoft calls the Sales agent "the evolution of the Copilot experience for sales teams" and says it will become the preferred way to get Copilot assistance in Dynamics 365 Sales. Several in-app features are already deprecated or removed: the full-screen Copilot view (September 2025), the document summary (October 2025), and Copilot for email in the side pane (removed in phases from January 2025, replaced by Copilot email assist).

If you migrate, glossary and synonyms carry over. Summary fields must be reconfigured in the Sales agent configuration, custom topics need declarative agents, and the welcome card can't be customized. For an honest look at what the in-app Copilot delivers, see [Copilot in Dynamics 365 Sales: real value vs hype](https://www.m365.fm/community/u/mirko-p/blog/copilot-in-dynamics-365-sales-value-vs-hype/).

## How do you move from App for Outlook to the Sales agent?

Plan the switch in this order:

1. Confirm server-side synchronization works for every seller mailbox.
2. Check Microsoft 365 Copilot license coverage per user group.
3. Configure CRM tables, attachment saving, and security roles for the Sales agent.
4. Remove App for Outlook for the migrated group to avoid duplicates.
5. Replace Teams channel linking with the Sales agent and the browser app.

My recommendation: pilot with one sales team for two to four weeks and count duplicate activities before you widen the rollout.

## Sources

- [Sales agent in Microsoft 365 Copilot FAQ (Microsoft Learn)](https://learn.microsoft.com/microsoft-sales-copilot/sales-copilot-faq)
- [Save Outlook emails and meetings to the CRM (Microsoft Learn)](https://learn.microsoft.com/id-id/microsoft-sales-copilot/save-outlook-activities-crm)
- [Deploy Dynamics 365 App for Outlook (Microsoft Learn)](https://learn.microsoft.com/en-ca/dynamics365/outlook-app/deploy-dynamics-365-app-for-outlook)
- [System requirements and limits for App for Outlook (Microsoft Learn)](https://learn.microsoft.com/en-ca/dynamics365/outlook-app/support-info-deployment)
- [Removed or deprecated features in Dynamics 365 Sales (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/deprecations-sales)
- [Copilot in Dynamics 365 Sales overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/copilot-overview)
- [Copilot in Dynamics 365 Sales vs Sales agent FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/sales-copilot-faq)
- [Sales agent FAQ: supported clients and Teams meeting recaps (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-sales-copilot/sales-m365-copilot-faq)
