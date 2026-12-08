---
title: "Copilot in Dynamics 365 Sales: Real Value vs Hype"
summary: "Copilot in Dynamics 365 Sales summarizes records, drafts emails and preps meetings from your CRM data. It saves time on routine work, not on judgment calls."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [dynamics-365-sales, copilot, predictive-lead-scoring, sales-qualification-agent, azure-openai]
video: G943AkGjj0E
video_title: "Copilot in Dynamics 365 Sales Productivity or Hype"
video_date: 2026-10-30
keypoints:
  - "Copilot in Dynamics 365 Sales is built into the Sales Hub app and works only with Dynamics 365 Sales data the signed-in user can access."
  - "Microsoft Learn lists seven feature areas: record summaries, embedded form summaries, recent changes, SharePoint content answers, meeting preparation, email assistance and account news."
  - "Recent-changes prompts only appear when an admin turns on auditing and grants sellers access to audit history."
  - "Lead prioritization comes from predictive lead scoring, a separate model that needs at least 40 qualified and 40 disqualified closed leads."
  - "Microsoft says the Sales agent in Microsoft 365 Copilot will become the preferred way to access Copilot assistance in Dynamics 365 Sales."
  - "My rule of thumb: Copilot is only as good as the notes and fields behind it, so fix data quality before you judge the tool."
faq:
  - q: "Is Copilot in Dynamics 365 Sales turned on by default?"
    a: "It is on by default only if your organization is in a region with an Azure OpenAI Service endpoint, has consented to cross-region data movement and uses the monthly release channel for the sales app. Otherwise an admin consents to data movement in the Power Platform admin center and turns Copilot on in Sales Hub. If Copilot was turned off before, it stays off."
  - q: "Does Copilot in Dynamics 365 Sales use my CRM data to train models?"
    a: "No. Microsoft's FAQ states that customer data is not used to train Azure OpenAI or any other language models. Data goes to Azure OpenAI Service through Microsoft's plug-ins and services over an encrypted data flow, and for account news only the account name is sent to Bing."
  - q: "Can I turn Copilot on for Sales Hub only and keep it off in other apps?"
    a: "Yes. In Sales Hub under App Settings > Copilot, set All apps to Off and switch it on for Sales Hub under Individual apps. Copilot can't be turned on at all in apps like Customer Service Hub, Field Service or the Dynamics 365 Outlook app."
  - q: "Do summary customizations carry over to the Sales agent?"
    a: "No. Microsoft's FAQ says customizations such as summary fields must be reconfigured for the Sales agent, and welcome card customization is not supported there. Plan that work before you move sellers over."
---

Copilot in Dynamics 365 Sales is an AI assistant built into the Sales Hub app that summarizes leads, opportunities and accounts, lists recent record changes, drafts customer emails and prepares sellers for meetings. It is worth turning on for routine catch-up and first drafts. It does not replace a seller's judgment on complex deals, because it only sees what is written in the CRM.

The video behind this article asks a fair question: productivity or hype? My answer: both, depending on what you expect and how clean your data is. Below is what Microsoft actually documents, where it helps, and where people expect too much.

## What does Copilot in Dynamics 365 Sales actually do?

Copilot in Dynamics 365 Sales offers a chat pane with predefined prompts plus summaries embedded in lead and opportunity forms. Microsoft Learn lists seven feature areas.

| Feature | What it does | Works well for | Watch out for |
|---|---|---|---|
| Record summarization | Summarizes leads, opportunities and accounts | Handovers, quick deal reviews | Only uses fields and related records it can read |
| Opportunity summary widget | Shows a summary on the opportunity form above **Up next** | Daily pipeline checks | Admin must turn it on if missing |
| Recent changes | Lists changes to admin-configured fields | Monday catch-up | Needs auditing and audit access |
| Information assistance | Answers from SharePoint documents | Finding product or pricing documents | Admin configures the SharePoint folders |
| Meeting preparation | Summarizes opportunity info before meetings | Customer calls in the next 7 days | Opportunities only, needs Outlook access |
| Email assistance | Drafts and adjusts emails in the rich text editor | Blank-page problem | Tone and context need a human check |
| News updates | Summarizes recent news about accounts | Account research | Sends the account name to Bing |

Copilot can only retrieve information from records and files the signed-in user has access to. That is good for security, and it explains many "Copilot missed it" complaints: if the seller can't see a record, neither can Copilot.

## How good are Copilot opportunity summaries?

Copilot opportunity summaries reliably pull structured facts: estimated revenue, estimated close date, key contact, account name, closed opportunity history, plus product, quote and competitor insights when that data exists.

What they can't do is read between the lines. If the real reason a deal stalls lives in a phone call nobody logged, the summary reports a neutral status. For account summaries, the leads, opportunities and cases sections show up to 10 records each, limited to records you can read.

My recommendation: use summaries for handovers, vacation cover and short sales cycles. On large strategic deals, treat the summary as a checklist of facts, not as the story of the deal.

## Is Copilot email drafting in Dynamics 365 worth using?

Yes, as a first draft. Copilot email assist sits in the rich text editor. Select **Copilot** > **Draft with Copilot**, pick a prompt, then choose **Keep it**, **Start over**, **Discard**, **Adjust** or **Translate**. **Adjust** offers length (Short, Medium, Long) and tone (Friendly, Professional, Formal).

The trap is speed. A draft built from a CRM record that is a week out of date can promise the wrong next step to a key customer. Admins must also turn on the generative AI feature for emails in the model-driven app feature settings, and Microsoft documents adding the Copilot control to the rich text editor.

My rule of thumb: never send a Copilot draft to a customer without reading it. That one minute of review protects the relationship.

## Does Copilot in Dynamics 365 Sales score and prioritize leads?

Not directly. Lead ranking in Dynamics 365 Sales comes from [predictive lead scoring](https://www.m365.fm/entity/predictive-lead-scoring/), a separate machine learning model. It requires Advanced Sales Insights features, and the organization must have created and closed at least 40 qualified and 40 disqualified leads in the training period. With a Dynamics 365 Sales Enterprise license you can enable it through quick setup with 1,500 scored records per month. You can also let the model retrain automatically every 15 days.

Lead summaries change when the [Sales Qualification Agent](https://www.m365.fm/entity/sales-qualification-agent/) is enabled: it adds research such as suggested actions, company overview, stakeholders and competitor insights.

Any score reflects logged engagement. Auto-replies, bounced emails and unlogged meetings distort it. My recommendation: keep a short human review before a scored lead becomes an opportunity, and don't run two competing scoring systems.

## How do you turn on Copilot in Dynamics 365 Sales?

Admins turn Copilot on in Sales Hub under **Change area** > **App Settings** > **General Settings** > **Copilot**, with an **All apps** setting and per-app overrides under **Individual apps**. Prerequisites:

- The organization is in a region where Copilot in Dynamics 365 Sales is available.
- Without a local Azure OpenAI Service endpoint, consent to cross-region data movement in the Power Platform admin center.
- A Power Platform admin has turned on Copilot in Dynamics 365 Sales in the Power Platform admin center.
- Data loss prevention policies allow the connectors Copilot needs.
- Users are in the allowed Microsoft Entra groups.
- Auditing is on for leads, opportunities and accounts if you want recent-changes prompts.

Then configure which fields feed summaries and recent changes. This step decides quality more than anything else. If summaries are built on fields nobody maintains, sellers will see empty or stale answers and stop using Copilot.

## Copilot in Dynamics 365 Sales or the Sales agent?

Microsoft Learn says that, as capabilities continue to evolve, the Sales agent in Microsoft 365 Copilot "will become the preferred way to access Copilot assistance in Dynamics 365 Sales." No retirement date for the in-app Copilot is published. The Sales agent works across Teams, Outlook, Word and Excel, with Dynamics 365 Sales and Salesforce, and keeps chat history across sessions. Copilot in Dynamics 365 Sales works inside the Sales app only.

My recommendation: use in-app Copilot today if your sellers live in Sales Hub, but configure summary fields with a later move in mind. For more context on what any Copilot can't do, see [Copilot limitations: what Microsoft says it can't do](https://www.m365.fm/community/u/mirko-p/blog/copilot-limitations-what-microsoft-says-it-cant-do/). If your team wants relationship health scores rather than summaries, read [relationship intelligence in Dynamics 365 Sales](https://www.m365.fm/community/u/mirko-p/blog/what-is-relationship-intelligence-dynamics-365-sales/).

## Is Copilot in Dynamics 365 Sales worth turning on?

Yes, for most teams that work in Sales Hub, as long as expectations match what it does. Copilot in [Dynamics 365 Sales](https://www.m365.fm/entity/dynamics-365-sales/) is a background helper, not a sales strategy. It removes the blank page, the click-through of activity logs and the hunt for what changed. It does not know what was never written down.

- **Turn it on** if your sellers work in Sales Hub every day and keep notes and key fields current.
- **Fix data first** if summary fields are empty or stale, because Copilot only reports what the CRM contains.
- **Don't expect lead ranking** from Copilot itself: that comes from predictive lead scoring and its own data requirements.
- **Plan ahead** if you expect to move to the Sales agent, because summary customizations must be reconfigured there.

In short: productivity for routine work, hype if you expect it to judge deals. Teams with clean, current CRM notes get the most out of it.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/sales/copilot-overview
- https://learn.microsoft.com/en-us/dynamics365/sales/sales-copilot-faq
- https://learn.microsoft.com/en-us/dynamics365/sales/copilot-summarize-records
- https://learn.microsoft.com/en-us/dynamics365/sales/enable-setup-copilot
- https://learn.microsoft.com/en-us/dynamics365/sales/copilot-stay-ahead
- https://learn.microsoft.com/en-us/dynamics365/sales/copilot-ask-questions
- https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/use-copilot-email-assist
- https://learn.microsoft.com/en-us/dynamics365/sales/configure-predictive-lead-scoring
