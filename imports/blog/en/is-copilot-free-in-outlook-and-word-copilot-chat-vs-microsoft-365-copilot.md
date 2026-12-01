---
title: "Is Copilot Free in Outlook and Word? Copilot Chat vs Microsoft 365 Copilot"
summary: "What you get without a Copilot license in Outlook, Word, Excel and Teams: Copilot Chat (Basic), Microsoft 365 Copilot (Basic) and the paid Premium experience compared, how data access works, and six things admins should check first."
status: approved
publish: true
author: mirko-p
date: 2026-12-02
render: v2
topics: [copilot-chat, copilot, copilot-governance, outlook, word, sensitivity-labels, enterprise-data-protection, work-iq]
video: rXjldOuFVYc
video_title: "Microsoft Copilot is Now FREE: How to Use it in Outlook & Word"
video_date: 2026-11-22
keypoints:
  - "Copilot Chat (Basic) is included with eligible Microsoft 365 licenses and works in the Copilot app, in Edge and in Outlook and Teams."
  - "Without the add-on license, Copilot answers from web data. Work content is used only when you upload it, have it open in Outlook or Teams, or use a pay-as-you-go agent."
  - "Microsoft 365 Copilot (Basic) gives users without the add-on Copilot features inside Word, Excel, PowerPoint and OneNote, but no Microsoft Graph access."
  - "The paid Microsoft 365 Copilot (Premium) experience grounds answers in work data automatically through Microsoft Graph and Work IQ."
  - "Users signed in with Microsoft Entra accounts get Enterprise Data Protection in all three experiences."
faq:
  - q: "Is Microsoft Copilot free in Outlook and Word?"
    a: "Partly. Copilot Chat (Basic) is included with eligible Microsoft 365 licenses at no extra cost and is available in Outlook and Teams. Microsoft Learn also describes a Microsoft 365 Copilot (Basic) experience for users without the add-on license that offers Copilot capabilities inside Word, Excel, PowerPoint and OneNote, subject to fair use limits. The full experience that uses all your work data automatically needs the paid add-on license."
  - q: "Can free Copilot Chat read my emails and files?"
    a: "Not on its own. Microsoft Learn says Copilot Chat (Basic) and Microsoft 365 Copilot (Basic) users don't have access to Microsoft Graph. Work content is used only when you upload a file, work with content you have open in Outlook or Teams, or use a pay-as-you-go agent with access to organizational content."
  - q: "What does the paid Microsoft 365 Copilot license add?"
    a: "The Premium experience grounds answers in web and work data automatically through Microsoft Graph and Work IQ, gives the full Copilot experience in Word, Excel, PowerPoint and OneNote, includes agents that use work data and adds advanced management controls and analytics for admins."
  - q: "Is my company data protected when I use Copilot Chat?"
    a: "When users sign in with their Microsoft Entra work account, Copilot Chat (Basic), Microsoft 365 Copilot (Basic) and Premium are covered by Enterprise Data Protection. Microsoft Learn says prompts and responses are then protected by the same contractual terms as email in Exchange and files in SharePoint."
  - q: "Which licenses are eligible for the Microsoft 365 Copilot add-on?"
    a: "Microsoft Learn lists, among others, Microsoft 365 E3 and E5, Business Basic, Standard and Premium, Office 365 E1, E3 and E5, and several Exchange, SharePoint and Teams plans. Microsoft 365 E7 includes Copilot, and Microsoft Copilot Business is an add-on for organizations with up to 300 users."
---

"Copilot is now free" sounds simple, but in Microsoft 365 the answer depends on which Copilot you mean. There are three experiences with different data access: Copilot Chat (Basic), Microsoft 365 Copilot (Basic) and the paid Microsoft 365 Copilot (Premium). This article explains what each one can do in Outlook, Word and the other apps, how they use your data, and what admins should lock down before users start.

The licensing details below follow Microsoft Learn's Copilot overview and license options pages as of December 2026, linked at the end. Licensing changes often, so check those pages before you buy or assign licenses.

## The three Copilot experiences at a glance

| | Copilot Chat (Basic) | Microsoft 365 Copilot (Basic) | Microsoft 365 Copilot (Premium) |
|---|---|---|---|
| License | Included with eligible Microsoft 365 licenses | No add-on license | Microsoft 365 Copilot add-on |
| Web-grounded chat | Yes | Yes | Yes |
| Work data via Microsoft Graph | No (upload, open content or pay-as-you-go agent) | No (same options) | Yes, automatic via Graph and Work IQ |
| Copilot in Word, Excel, PowerPoint, OneNote | No | Yes, without full chat integration | Full experience |
| Agents | Web-data agents, pay-as-you-go work-data agents | Web-data agents, pay-as-you-go work-data agents | Agents using web and work data |
| Enterprise Data Protection | Yes | Yes | Yes |

Some features in all three are subject to fair use limits. In Word, Excel, PowerPoint, OneNote and the Copilot app, an in-product label shows users which experience they have.

## Copilot in Outlook

Copilot Chat is available in Outlook and Teams. In those apps it is aware of the content you have open, so you can open a long thread and ask it to summarize the decisions and open questions, or draft a reply in a more formal or shorter tone, without copying the text into a prompt.

What it does not do without the add-on is search your whole mailbox on its own. Questions like "what did the supplier promise last month" across all your mail need Microsoft Graph, and that is part of the Premium experience.

## Copilot in Word

With Microsoft 365 Copilot (Basic), users without the add-on license get Copilot capabilities inside Word, Excel, PowerPoint and OneNote, for example drafting, rewriting or summarizing the document in front of them. Microsoft notes that it does not include full chat integration. With Copilot Chat you can also upload a file into the prompt and work with it.

The paid experience adds automatic grounding: Copilot can pull in a project plan from OneDrive or notes from SharePoint because it reaches your work data through Microsoft Graph and Work IQ.

## Where users find Copilot Chat

- copilot.cloud.microsoft and the Microsoft Copilot app (web, desktop, mobile)
- Copilot Chat in Microsoft Edge, which can summarize the website or document you are viewing
- Copilot Chat in Outlook and Teams

Microsoft has renamed the Microsoft 365 Copilot Chat app to Microsoft Copilot Chat and is moving it to copilot.cloud.microsoft. Make sure proxies, firewalls, Conditional Access and tenant restrictions don't block *.cloud.microsoft. Microsoft advises against blocking the URL to stop personal accounts and recommends tenant restrictions instead.

## How Copilot uses your data

All three experiences respect user permissions: Copilot can only work with content the signed-in user can open. When users sign in with their Microsoft Entra account, **Enterprise Data Protection** applies, which Microsoft Learn describes as the same contractual terms that cover email in Exchange and files in SharePoint. Tell users to sign in with their work account, not a personal Microsoft account. The work experience shows a "Work" label and a green shield.

The permission model is also the risk. Once users have the Premium experience, Copilot finds in seconds what used to be hidden only by obscurity: old sites shared with everyone, broad sharing links and forgotten Teams files. Fixing oversharing is the most important preparation for a Copilot rollout.

## Admin checklist before you roll out

This checklist is our recommendation, based on the controls Microsoft provides.

1. **Fix oversharing.** Review SharePoint and OneDrive sharing, sites open to everyone and inactive sites before Premium licenses go out.
2. **Deploy sensitivity labels** in Microsoft Purview so confidential content is marked and protected.
3. **Set DLP policies** for sensitive information types and labels.
4. **Check audit logging** so Copilot interactions can be found in audit and eDiscovery.
5. **Decide on pay-as-you-go agents.** Copilot Chat users can reach work data through pay-as-you-go agents, so decide who may use them and set a budget.
6. **Publish a short usage policy**: what users may ask Copilot to do, when output must be reviewed and what may be shared outside the company.

## Which licenses can add Copilot

Microsoft Learn lists the eligible prerequisite plans for the add-on. Among them are Microsoft 365 E3 and E5, Business Basic, Standard and Premium, Apps for business and enterprise, F1 and F3, Office 365 E1, E3, E5 and F3, Teams Enterprise and Essentials, Exchange Online Plan 1 and 2 and Kiosk, and SharePoint and OneDrive plans. **Microsoft 365 E7 includes Copilot.** For organizations with up to 300 users, **Microsoft Copilot Business** is an add-on for eligible Business plans with an annual commitment.

## Bottom line

Copilot in Outlook and Word is partly included: chat with web data, help with the content in front of you, and in-app features without full chat integration. The experience that knows your whole working context through Microsoft Graph is still the paid add-on. Either way, your permissions and labels are the guardrails, so configure them first.

## Related

- [Copilot Chat](https://www.m365.fm/entity/copilot-chat/)
- [Copilot governance](https://www.m365.fm/entity/copilot-governance/)
- [Enterprise Data Protection](https://www.m365.fm/entity/enterprise-data-protection/)

## Sources

- [What is Microsoft Copilot? (Microsoft Learn)](https://learn.microsoft.com/copilot/plan/copilot-overview)
- [License options for Microsoft Copilot (Microsoft Learn)](https://learn.microsoft.com/copilot/plan/copilot-license-options)
