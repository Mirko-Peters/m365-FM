---
title: "Dynamics 365 Sales Outlook Integration: Which Add-in to Use"
summary: "Dynamics 365 Sales Outlook integration runs through two add-ins: App for Outlook for tracking, Sales agent for Copilot summaries and drafts. Pick one per team."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [dynamics-365-sales, outlook, exchange-online, dynamics-365-copilot, teams]
video: 5kuBgyJA08M
video_title: "Dynamics 365 Sales HQ   Sales Copilot, OutlookTeams Integration and Why This CRM Actually Helps You"
video_date: 2026-12-08
keypoints:
  - "Dynamics 365 App for Outlook adds a Dynamics 365 pane to Outlook to track emails and appointments and link them to records with Set regarding."
  - "The Sales agent adds a Sales pane to Outlook and Teams with AI record suggestions, CRM-enriched email summaries and suggested reply drafts."
  - "Microsoft installs the Sales agent in Outlook and Teams automatically for Sales Enterprise and Sales Premium users. The Sales agent in Microsoft 365 Copilot also needs a Microsoft 365 Copilot license."
  - "Both add-ins rely on server-side synchronization for Dynamics 365, which runs about every 15 minutes in the background."
  - "An email tracked with App for Outlook isn't shown as saved in the Sales agent. Saving it again there creates a duplicate record."
  - "Neither add-in supports shared mailboxes for tracking or saving activities."
faq:
  - q: "Can sellers use App for Outlook and the Sales agent side by side?"
    a: "Technically yes, but Microsoft Learn warns that activities tracked with App for Outlook don't show as saved in the Sales agent. If a seller then saves the same email with the Sales agent, Dynamics 365 gets a duplicate. Agree on one add-in for saving activities and train the team on it."
  - q: "Does the Sales agent work in classic Outlook for Windows?"
    a: "Yes, through the Sales pane. The combined experience inside Copilot in Outlook, such as Add Sales insights in the email summary or suggested drafts while replying, needs the new Outlook for Windows or Outlook on the web. In classic Outlook, the summary appears in the Key email info card of the Sales pane."
  - q: "Why does a tracked email show as Pending in App for Outlook?"
    a: "Pending means App for Outlook handed the item to server-side synchronization instead of creating it immediately. Microsoft says this happens, for example, with emails in compose mode and recurring appointments, and that it can take up to 15 minutes. If it stays pending, check the mailbox status in Dynamics 365."
  - q: "Which CRM data can the Sales agent use when drafting a reply?"
    a: "Microsoft Learn lists Contact, Lead, Account, Opportunity and Product records. Cases, events, notes, activity history and custom objects aren't used, even if they appear in the Sales pane. Each draft can reference only one connected record, so save and connect the email first."
  - q: "Do I need a Microsoft 365 Copilot license for the Sales agent in Outlook?"
    a: "It depends on the surface. Microsoft Learn says the Sales agent is installed automatically for users with Dynamics 365 Sales Enterprise or Sales Premium, and the Outlook Sales pane needs only Outlook access and that license. The Sales agent in Microsoft 365 Copilot needs a qualifying Microsoft 365 Copilot license, which is why the Dynamics 365 deployment guide asks for one per user. Installing the agent doesn't grant a Copilot license, and Microsoft notes that individual features might need additional licenses. Confirm the details in the Microsoft Product Terms."
---

Dynamics 365 Sales Outlook integration works through two different add-ins. Dynamics 365 App for Outlook tracks emails and appointments and links them to CRM records. The Sales agent adds a Sales pane with AI record suggestions, CRM-enriched email summaries and reply drafts. Both need server-side synchronization, and your team should save activities with only one of them.

App for Outlook is the long-standing tracking add-in. The Sales agent is newer, and its Microsoft Learn docs still sit under the microsoft-sales-copilot URL path. They are separate products and don't share an email's saved status.

## What does Dynamics 365 Sales Outlook integration include?

It includes two Outlook add-ins and the sync service behind them: App for Outlook, the Sales agent and server-side synchronization.

**Server-side synchronization** synchronizes emails, appointments, contacts and tasks between Dynamics 365 and Exchange. Both add-ins list it as a prerequisite. It runs in the background about every 15 minutes.

**Dynamics 365 App for Outlook** adds a Dynamics 365 pane to Outlook. **Track** creates a copy of the email or appointment in Dynamics 365. **Set regarding** tracks it and links it to an existing row, such as an opportunity. **Untrack** removes the copy again.

**The Sales agent** adds a **Sales** pane in Outlook and a Sales app in Teams that bring AI-generated CRM insights into both apps.

## App for Outlook vs Sales agent: what is the difference?

App for Outlook is a tracking tool. The Sales agent is a selling assistant that can also save activities.

| Question | Dynamics 365 App for Outlook | Sales agent |
|---|---|---|
| Main job | Track emails and appointments, Set regarding | Save activities, AI record suggestions, summaries, drafts |
| CRMs | Dynamics 365 apps and Dataverse, also on-premises v9 | Dynamics 365 Sales and Salesforce, not on-premises |
| How users get it | Admin adds it from Dynamics 365 settings or Marketplace | Installed automatically for Sales Enterprise and Sales Premium users |
| Licensing | No separate license named on Microsoft Learn | Outlook and Teams: Sales Enterprise or Sales Premium. In Microsoft 365 Copilot: also a Microsoft 365 Copilot license |
| Teams | No | Yes, share record cards in chats |
| AI features | No | Email summaries with sales insights, suggested reply drafts |
| Shared mailboxes | Not supported | Can't save activities |
| Prerequisite | Server-side sync, App for Outlook User role | Server-side sync for Dynamics 365 |

My rule of thumb: for plain tracking, App for Outlook is enough. For sellers who live in Outlook and Teams and use Copilot, standardize on the Sales agent.

## How do you set up Dynamics 365 App for Outlook?

Turn on server-side synchronization, enable the mailboxes, assign the role and add the app:

1. Go to **Settings** > **Advanced Settings** > **Settings** > **Administration** > **System Settings**. On the **Email** tab, set **Process Email Using** to **Server-Side Synchronization**.
2. Under **Settings** > **Email Configuration** > **Mailboxes**, select the mailboxes, choose **Approve Email**, then **Test & Enable Mailbox**. The test result should change from **Not Run** to **Success**.
3. Under **Settings** > **Security** > **Users**, select **Manage Roles** and add **Dynamics 365 App for Outlook User**.
4. Under **Settings** > **Dynamics 365 App for Outlook**, add the app for eligible users or for selected users. The status changes to **Added to Outlook**.

Know the limits. App for Outlook isn't supported on shared mailboxes, on Outlook versions that use Internet Explorer or Legacy Edge WebView, or when Dynamics 365 and Exchange Online sit in different tenants.

## How do you save Outlook emails to Dynamics 365 with the Sales agent?

Open the email, open the **Sales** pane, select **Save**, connect it to a record and select **Save** again.

Under **Connect to a record**, the Sales agent suggests accounts and opportunities related to the email's contacts. You can also search any record type your admin added, or choose **Save to related contacts**. If your CRM allows it, pick attachments and email categories in the same step.

Details worth knowing:

- For an external email you haven't saved, a banner offers **Save this email**. It appears on up to two external emails per day.
- Replies to a saved email are saved automatically only when server-side sync is on and **No email messages** isn't selected in the user's Dynamics 365 personalization settings.
- A draft email is saved only after it's sent. Inline images in the email body can't be saved.

If server-side sync isn't enabled for a seller, the Sales agent prompts them to turn it on for their mailbox on the first save.

## What can Copilot in Outlook do with sales data?

With the Sales agent installed, Copilot in Outlook adds CRM context to email summaries and drafts replies from CRM data.

Select **Summary by Copilot** at the top of an email. If no CRM information shows, choose **Add Sales insights** to include the related contact, account and opportunity records. The email must have more than 1,000 characters, be in a supported language and not be encrypted.

When you reply to an external email, **Copilot suggested drafts from Sales** offers response categories. Pick one, review the text, use **Regenerate** if needed, then **Keep it**. Drafts use Contact, Lead, Account, Opportunity and Product data only.

Both need Copilot AI features turned on in the environment, users enabled for Copilot in Microsoft 365, and the new Outlook for Windows or Outlook on the web for the combined experience. Depending on the license, the summary and drafts appear in Copilot in Outlook or in the **Sales** pane. For a broader view of what this AI does well, read [Copilot in Dynamics 365 Sales: real value vs hype](https://www.m365.fm/community/u/mirko-p/blog/copilot-in-dynamics-365-sales-value-vs-hype/).

## How does the Teams side of the integration work?

In Teams, sellers share CRM records as cards. In a chat, select **More apps** (**...**), search for **Sales**, pick the record and send it. The card shows the record name, owner and key fields, plus an AI summary if Copilot features are on. Recipients need read access to see details.

Don't plan opportunity "deal rooms" on channel linking. Microsoft deprecated linking Dynamics 365 records to Teams channels effective May 2026, and adding Teams chat messages to records effective January 2026. For files, see [Dynamics 365 Sales with Teams and SharePoint](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-sales-teams-sharepoint-document-storage-boundaries/).

## Which Outlook integration should your sales team use?

Pick one add-in for saving activities. An email connected with App for Outlook isn't shown as saved in the Sales agent, and saving it there creates a duplicate.

My recommendation: for a team on Sales Enterprise or Sales Premium that uses the new Outlook, make the Sales agent the standard and hide App for Outlook from sellers. Keep App for Outlook for users outside Sales, such as Customer Service, and for on-premises setups. Check custom security roles first, as described in [Sales agent security roles](https://www.m365.fm/community/u/mirko-p/blog/sales-agent-copilot-for-sales-dataverse-security-roles-setup/).

## Sources

- https://learn.microsoft.com/en-us/dynamics365/outlook-app/
- https://learn.microsoft.com/en-us/dynamics365/outlook-app/deploy-dynamics-365-app-for-outlook
- https://learn.microsoft.com/en-us/dynamics365/outlook-app/support-info-deployment
- https://learn.microsoft.com/en-us/microsoft-sales-copilot/introduction
- https://learn.microsoft.com/en-us/microsoft-sales-copilot/install-sales-app
- https://learn.microsoft.com/en-us/microsoft-sales-copilot/deploy-sales-app-d365
- https://learn.microsoft.com/en-us/dynamics365/sales/faqs-sales-agent
- https://learn.microsoft.com/en-us/microsoft-sales-copilot/save-outlook-activities-crm
- https://learn.microsoft.com/en-us/microsoft-sales-copilot/use-server-side-sync
- https://learn.microsoft.com/en-us/microsoft-sales-copilot/email-summary-premium
- https://learn.microsoft.com/en-us/microsoft-sales-copilot/email-reply-premium
- https://learn.microsoft.com/en-us/microsoft-sales-copilot/share-crm-record-teams-conversation
- https://learn.microsoft.com/en-us/dynamics365/sales/deprecations-sales
