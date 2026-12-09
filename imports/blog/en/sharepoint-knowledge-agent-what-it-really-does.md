---
title: "SharePoint Knowledge Agent: What It Really Does Now"
summary: "The SharePoint knowledge agent is now Copilot in SharePoint: it answers questions, builds rules and autofills metadata, but it still needs human review."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [sharepoint-knowledge-agent, sharepoint-autofill-columns, sharepoint-governance, copilot-credits, sharepoint-managed-metadata]
video: Wj96s6123TY
video_title: "Stop! The SharePoint Knowledge Agent Isn't What You Think"
video_date: 2026-10-26
keypoints:
  - "Microsoft now calls the SharePoint knowledge agent Copilot in SharePoint. Only PowerShell parameters such as KnowledgeAgentScope keep the old name."
  - "General availability of Copilot in SharePoint began rolling out on September 30, 2026, so features can arrive in tenants at different times."
  - "Everyday features such as asking questions, simple rules and Autofill metadata are included with a Microsoft 365 Copilot license."
  - "Advanced work, such as large-scale document review, real-time Autofill and scheduled AI automations, uses Copilot Credits through usage-based billing."
  - "Restricted Content Discovery hides Copilot in SharePoint and AI actions on a site without changing who can access the site."
  - "Microsoft's autofill columns documentation warns that AI-generated column values might be incorrect, so every suggested column needs a human check before it becomes your schema."
faq:
  - q: "Is the SharePoint knowledge agent still in preview?"
    a: "Microsoft's Learn page says general availability of Copilot in SharePoint began rolling out on September 30, 2026, and that capabilities might appear in a tenant after that date. Weekly preview usage limits are removed at GA, although daily service protection limits can still apply in rare cases."
  - q: "Can I still turn the knowledge agent on or off with PowerShell?"
    a: "The preview cmdlet parameters, such as Set-SPOTenant -KnowledgeAgentScope, are retiring. Microsoft says existing settings were honored until November 1, 2026. After that, control it per site with Site AI settings and Restricted Content Discovery."
  - q: "Does Copilot in SharePoint work in government clouds?"
    a: "No. Microsoft states that GCC, GCC High, DoD, Office 365 air-gapped clouds and Microsoft 365 operated by 21Vianet don't currently support Copilot in SharePoint. Plan a manual metadata process for those tenants."
  - q: "Which column types can autofill columns not fill?"
    a: "The autofill columns documentation in the Microsoft 365 document processing (Syntex) section lists Person or Group, Location, Image and Lookup columns as unsupported. Text, Multiple lines of text, Number, Yes/No, Date and time, Choice, Hyperlink, Currency and Managed metadata columns are supported, with managed metadata term sets of up to 100 terms. The Copilot in SharePoint page doesn't say whether these limits also apply to its Autofill metadata, so test them in your tenant."
---

The SharePoint knowledge agent is the AI assistant inside SharePoint that Microsoft now calls Copilot in SharePoint. It answers questions about site content, creates simple rules and fills metadata columns from file content. It does not organize SharePoint on its own: every column, rule and answer still needs an owner who checks it before people rely on it.

In short, it proposes and you decide. Most rollout problems start when teams expect it to organize everything by itself. This article covers the current name and status, what the license includes, where the agent is weak, and how to keep it from inflating your metadata.

## What is the SharePoint knowledge agent called now?

Microsoft now describes the feature as **Copilot in SharePoint**. The Learn page says it "brings agentic capabilities into SharePoint so teams can ask questions, run workflows, and create sites, pages, interactive reports, and Office files" from SharePoint content using natural language.

The old name survives in one place. The PowerShell parameters, such as `KnowledgeAgentScope`, keep the preview naming for compatibility. General availability began rolling out on September 30, 2026, so some tenants see new capabilities later than others. Copilot in SharePoint runs on a Microsoft-managed reasoning model from OpenAI, which you can't configure. For background on the entity itself, see [SharePoint Knowledge Agent](https://www.m365.fm/entity/sharepoint-knowledge-agent/).

## What does the SharePoint knowledge agent really do?

The SharePoint knowledge agent reads library content and turns it into answers, metadata and simple automation. Microsoft splits its capabilities into everyday work, which is included with the Microsoft 365 Copilot license, and advanced work, which uses [Copilot Credits](https://www.m365.fm/entity/copilot-credits/).

| Task | Included with Microsoft 365 Copilot license | Needs Copilot Credits |
|---|---|---|
| Ask questions, find content, catch up | Yes | Only across large or unbounded content sets |
| Metadata | Autofill metadata | Real-time Autofill metadata |
| Automation | Simple rules, approvals, deterministic workflows | Multistep AI workflows, scheduled AI automations |
| Pages, libraries, lists | Create and edit | Create and edit at scale, entire sites and solutions |
| Files | Create HTML, Word, Excel, PowerPoint files | Generate or edit images |
| Analytics | No | Performance analytics for sites, pages, news and documents |

No opt-in step is required for the included features. Advanced work needs an admin spending policy in the Microsoft 365 admin center under **Copilot** > **Cost management**, with **Advanced work in SharePoint** selected. Users with credits are asked to approve credit use before advanced work starts, and the prompt `/cost` shows credits used and remaining.

My recommendation: give credits to content managers and site managers first, as Microsoft suggests, and keep everyone else on the included tier until you see how the agent behaves on your libraries.

## How does autofill metadata work, and where does it fail?

Each autofill column holds a prompt. The service extracts, summarizes or generates a value from each file and saves it to a library column. It is useful for broad classification, such as document type or review date pulled from a policy header. The Copilot in SharePoint page only lists "Use Autofill metadata" as included and "Use real-time Autofill metadata" as a credit-based capability. Site-wide, real-time Autofill also needs usage-based billing enabled for the site.

Microsoft documents detailed limits only for autofill columns in its Microsoft 365 document processing (Syntex, pay-as-you-go) documentation. The Copilot in SharePoint page doesn't say whether the same limits apply to its Autofill metadata, so treat them as a guide and test them in your tenant:

- It recommends no more than 10 autofill columns per library and files of no more than 65 pages.
- Encrypted files aren't analyzed.
- Document changes are captured only if the file is reprocessed, which the user must do manually.
- Person or Group, Location, Image and Lookup columns aren't supported.
- Subsites and libraries such as Site Pages and Site Assets aren't supported.
- "AI-generated content might be incorrect. Be sure to check the column results."

The real weakness is your existing data. If documents call the same field "Policy owner", "Owner" and "Owner policy", the agent turns that mess into structured columns. AI-generated metadata amplifies whatever consistency, or inconsistency, is already in the content. Read [why managed metadata matters for search and Copilot](https://www.m365.fm/community/u/mirko-p/blog/managed-metadata-why-it-matters-for-search-and-copilot/) before you let anyone accept column suggestions at scale.

My rule of thumb: never let the agent create a column that a site owner can't name the purpose of in one sentence.

## Can the SharePoint knowledge agent replace Power Automate rules?

Only for simple cases. The included tier covers simple rules, approvals and deterministic workflows. Multistep AI workflows and scheduled automations move into the credit-based advanced tier.

Simple rules are fine for "notify me when a file is added". The risk is how easy they are to create. A rule written in plain language can depend on a metadata column that someone just created in the same chat, with no review of naming or ownership. Ten departments doing that produce ten slightly different columns and ten rules nobody monitors. For anything that sends data outside the team, moves files or changes ownership fields, keep a documented Power Automate flow with a named owner.

## Is the SharePoint knowledge agent safe for sensitive content?

Copilot in SharePoint works with the user's existing access, so it is only as safe as your permissions. Microsoft states that agents in SharePoint respond based on each user's access permissions. If a manager can open an old compensation file, a broad question can surface it.

Microsoft documents three controls:

- **Restricted Content Discovery:** on a flagged site, Copilot in SharePoint and AI actions don't appear. The policy leaves site access unchanged but keeps the content out of Copilot and organization-wide search. See [Restricted Content Discovery in SharePoint](https://www.m365.fm/community/u/mirko-p/blog/restricted-content-discovery-sharepoint-guide/).
- **Restricted access control:** limits a site to a named group, so only that group sees its content in Copilot.
- **Purview DLP with sensitivity labels:** a policy with the **Content contains** > **Sensitivity labels** condition can exclude items from processing.

Site owners also get **Settings** > **Site AI**, where they choose the agent on the global header, hide the Copilot button on site pages for visitors and enable advanced document processing. The older tenant-wide PowerShell opt-in is retiring, with existing settings honored until November 1, 2026. Who can build agents on a site is a separate question, covered in [SharePoint agents access](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-agents-access-who-can-create-and-reach/).

## How should you roll out the SharePoint knowledge agent?

Start small and treat every accepted suggestion as a schema change.

1. **Pick pilot libraries** with clean, consistent documents and an active owner.
2. **Fix permissions first** and flag sensitive sites with Restricted Content Discovery.
3. **Agree on naming** for AI-created columns, for example a prefix, so they stand out in audits.
4. **Review column and rule changes** on a fixed schedule and delete duplicates early.
5. **Set credit limits** in the spending policy before you allow advanced work.

My recommendation: expand to the next site only after the pilot library has gone a full month without new duplicate columns. The agent saves real time on tagging and finding content, but the supervision work doesn't disappear. It moves to whoever approves the suggestions.

## Sources

- [Get started with Copilot in SharePoint (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/copilot-in-sharepoint-get-started)
- [Overview of autofill columns (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/syntex/autofill-overview)
- [Manage access to agents in SharePoint (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/manage-access-agents-in-sharepoint)
- [Restricted content discovery (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery)
- [Restricted access control (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/restricted-access-control)
