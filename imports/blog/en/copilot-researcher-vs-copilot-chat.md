---
title: "Copilot Researcher vs Copilot Chat: When to Use Which"
summary: "Copilot Researcher vs Copilot Chat: use Researcher for cited, multi-source reports and Chat for quick drafts. Neither one is an audit trail on its own."
status: approved
publish: true
author: mirko-p
date: 2026-12-30
render: v2
topics: [copilot-researcher-agent, copilot-chat, copilot, gpt-5, microsoft-purview-audit, content-endorsement]
video: VsqpTzDtcQU
video_title: "GPT-5 vs. AI Agents: Why Your AI Strategy Might Fail Audits"
video_date: 2026-12-29
keypoints:
  - "Use Researcher for multi-source questions and reports to share. Use Copilot Chat for summaries, short replies and brainstorming."
  - "Researcher is a Microsoft Copilot agent for multi-step research that returns a structured report with source citations."
  - "Copilot Chat is built for quick questions, short replies and drafts. It also shows references where possible, but not for every statement."
  - "Microsoft Learn lists a maximum of 25 Researcher queries per user per month and run times from under 5 minutes to 45 minutes."
  - "Microsoft's Researcher FAQ says compliance officers can't review Researcher prompts and outputs through eDiscovery by default."
  - "Purview audit records for Copilot list the resources accessed, but they don't contain the text of prompts or responses."
faq:
  - q: "Can Researcher use only my work files and not the web?"
    a: "Yes. Microsoft Support says you choose before the run whether Researcher uses workplace resources, the web or both. If an admin has disabled web search for the tenant, Researcher doesn't use web data at all."
  - q: "Can I call Researcher from inside a Copilot chat?"
    a: "Yes, you can add it to a chat with @Researcher. Microsoft's FAQ says the model picker is disabled in that case and defaults to Auto. To choose the model yourself, open the Researcher agent directly."
  - q: "Do I need a paid license for Researcher?"
    a: "At work, yes. Microsoft Support lists business and enterprise users with a Microsoft 365 Copilot add-on license, plus Microsoft 365 Premium and Pro subscribers. If the agent is missing, your admin may not have enabled it."
  - q: "Does a citation in a Researcher report prove that the statement is true?"
    a: "No. A citation tells you where to look, not whether the source is current, approved or summarized correctly. Open the source, find the passage and compare it with the claim before you rely on it."
  - q: "Is Researcher better than Copilot Chat?"
    a: "Only for some tasks. Researcher is the better choice for multi-source questions that need citations. Copilot Chat is the better choice for summaries, short replies and drafts, because it answers faster and doesn't use up the 25 monthly Researcher queries."
---

Copilot Researcher vs Copilot Chat comes down to depth versus speed. Use Researcher when an answer must combine several sources and readers need citations. Use Copilot Chat for quick questions, drafts and brainstorming. Researcher takes minutes, is limited to 25 queries a month and needs a Microsoft 365 Copilot add-on license at work.

## Copilot Researcher vs Copilot Chat: what is the difference?

Copilot Chat is optimized for quick, conversational work. Researcher spends more time retrieving and analyzing, then writes a structured report.

| | Copilot Chat | Researcher |
|---|---|---|
| Best for | Summaries, short replies, brainstorming | Multi-source questions, reports to share |
| Citations | References to sources where possible | Citations are a core design principle |
| Speed | Built for quick answers | Under 5 minutes for simple queries, 10 to 45 for highly complex ones |
| Monthly limit | No published number; [fair use limits](https://support.microsoft.com/microsoft-365-copilot/limits-for-features-copilot-chat) apply to some features | 25 queries per user per month |
| Sources | Basic: the web plus content you add to the prompt. Microsoft 365 Copilot (Premium): web and work data | Microsoft Graph, connectors and the web |
| License at work | Basic: eligible Microsoft 365 license | Microsoft 365 Copilot add-on |
| Prompts and outputs in eDiscovery | Yes, searchable | Not by default, according to the Researcher FAQ |

The model is not the deciding factor. The "GPT-5" label in the video title is dated, because Copilot now routes prompts between several models. See [which models Microsoft 365 Copilot uses](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-copilot-models-gpt-5-claude-auto/).

## When should you use Researcher instead of Copilot Chat?

Use Researcher when you need several sources, a report you can share and citations a reader can follow. Stay in Copilot Chat for quick summaries, short replies and light back-and-forth work. Microsoft Learn divides the two the same way.

The video calls the agent mandatory for five scenarios. I found no Microsoft page that says so. My recommendation for each:

| Task | Start with | What counts as evidence |
|---|---|---|
| Policy or governance document | Researcher | The cited regulation, Learn page or internal policy |
| Financial or regulatory report | The source system | Reconciled figures, not AI text |
| Training or knowledge article | Chat for the draft, Researcher for the facts | The checked source pages |
| Entra access review | Entra logs and access reviews | The log entries themselves |
| Market analysis | Researcher | The original publications |

My rule of thumb: if someone may have to prove the statement later, use Researcher to find the sources, then keep the sources.

## What is the Researcher agent in Microsoft 365 Copilot?

Researcher is an agent built by Microsoft for complex, multi-step research. It draws on the web and on the files, emails, meetings and chats you can already access, and it delivers a report with cited sources.

To start it, select **+** in the chat box and then **Insights** > **Research a topic**, or open it under **Agents**. Choose workplace resources, the web or both. Researcher may ask clarifying questions first. Your answers set the scope.

For numbers in spreadsheets, see my comparison of [Researcher and Analyst](https://www.m365.fm/community/u/mirko-p/blog/copilot-researcher-vs-analyst/).

## Can you trust Copilot Chat answers without citations?

Not without a check. Copilot Chat can write fluently even when its evidence is thin. Microsoft's transparency note names this risk: Copilot may produce ungrounded content, which "appears correct but isn't present in source materials".

The video compares Copilot to a "gifted intern" who is "entirely undocumented", with no citation trail and no retrieval log. That goes too far. Microsoft documents both:

- **References:** answers based on business documents include references to the sources "where possible".
- **Audit records:** Microsoft Purview Audit logs who used Copilot, when, and which files or sites it accessed.

The real gap is narrower. A list of accessed files doesn't show which sentence rests on which file. If a statement has no reference, treat it as unconfirmed.

## Is a Researcher report an audit trail?

No. A Researcher report is easier to check than a chat answer, but it isn't a compliance record.

The video describes confidence weights, reference IDs, Purview cross-checks and an XML-like log that auditors can replay. I found none of this in Microsoft's Researcher documentation. The FAQ says something close to the opposite: by default, compliance officers **can't** e-discover or review Researcher prompts and outputs. Admins can see usage metrics, but not the conversation. The only exception is feedback that a user submits with the session data.

For Copilot interactions in general, prompts and responses are stored in a hidden mailbox folder that eDiscovery can search. Audit records leave out the text. The Researcher FAQ also says the agent follows Copilot's data handling and retention policies, so the documentation isn't fully clear. Test it in your own tenant before you rely on either statement. For the general controls, see [Copilot privacy controls and audit logs](https://www.m365.fm/community/u/mirko-p/blog/copilot-privacy-controls-labels-permissions-audit/).

If a report supports a decision, I recommend saving these items in a governed SharePoint library:

1. The prompt, the chosen sources and the run date.
2. The finished report.
3. The cited documents in the version you checked.
4. The name of the reviewer and the result.

## How do you use Copilot Chat and Researcher together?

Draft in Copilot Chat, research the critical claims in Researcher and let a person approve the result. This order is my recommendation, based on the workflow in the video:

1. **Draft.** Let Chat create the outline and mark every number, date, quote and rule in it.
2. **Bundle.** Put related claims into one Researcher request. Checking them one at a time quickly uses up 25 queries a month.
3. **Check.** Open the citations for the claims that matter. Also look for missing caveats.
4. **Polish.** Return to Chat for tone and length, then compare the facts again, since rewriting can change them.

A prompt for step 2, as an untested example:

```
Check the claims below. For each one, give the source, the exact passage
that supports or contradicts it, and the date of the source.
Write "not found" if there is no source. Don't fill gaps.
```

The video also proposes a Power Automate validation queue. I found no documented way to do this with Researcher, which Microsoft says you can't customize.

## Can you use Copilot Chat or Researcher output in Power BI reports?

Only after a person has traced it to a source. Otherwise an unverified claim gets reused as fact, whichever tool wrote it.

- **Load data from systems, not from AI summaries.**
- **Label the status.** If AI text must be stored, add columns for source link, reviewer and review date, and filter out unreviewed rows.
- **Don't mistake endorsement for a fact check.** **Promoted** can be set by content owners and workspace members with write permissions. **Certified** is reserved for reviewers the Power BI administrator has authorized.

Researcher can supply the citation, but only your review process can supply the approval.

## Sources

- [Researcher agent (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/copilot/researcher-agent)
- [Researcher agent FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/faq-researcher)
- [Get started with Researcher (Microsoft Support)](https://support.microsoft.com/microsoft-365-copilot/get-started-with-researcher-in-microsoft-365-copilot)
- [Copilot overview and licenses (Microsoft Learn)](https://learn.microsoft.com/copilot/plan/copilot-overview)
- [Microsoft 365 Copilot transparency note (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-transparency-note)
- [Validate Copilot output (Microsoft Support)](https://support.microsoft.com/en-us/Microsoft-365-Copilot/validate-copilot-output)
- [Data protection and auditing for Microsoft Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/copilot/plan/architecture-data-protection-auditing)
- [Audit logs for Copilot and AI applications (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/audit-copilot)
- [Retention for Copilot and AI apps (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/retention-policies-copilot)
- [Endorsement in Power BI (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-endorsement-overview)
