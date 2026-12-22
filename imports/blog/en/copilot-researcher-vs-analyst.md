---
title: "Copilot Researcher vs Analyst: Which Agent to Use When"
summary: "Copilot Researcher vs Analyst: Researcher builds cited reports from work data and the web, Analyst runs Python on your files. When to use which, and limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [copilot-researcher-agent, copilot, copilot-chat, python, claude]
video: C91xdBL1w_c
video_title: "Microsoft Copilot Agents: How to Use Researcher and Analyst"
video_date: 2026-12-07
keypoints:
  - "Researcher is a Microsoft 365 Copilot agent for deep, multi-step research that returns a structured report with source citations."
  - "Analyst is a Microsoft 365 Copilot agent for data analysis that writes, runs and verifies Python code on files you attach."
  - "Researcher reads Microsoft Graph work content, third-party content through connectors and the web. Analyst works on files you attach, such as Excel spreadsheets and CSV files."
  - "Researcher takes under five minutes for simple queries and 10 to 45 minutes for complex ones, according to Microsoft Learn."
  - "Microsoft Learn lists a maximum of 25 Researcher queries per user per month. The GA announcement describes 25 combined Researcher and Analyst queries."
  - "Both agents became generally available on June 2, 2025 for users with a Microsoft 365 Copilot license."
faq:
  - q: "Can I use Researcher and Analyst without a Microsoft 365 Copilot license?"
    a: "Microsoft's announcements tie both agents to a Microsoft 365 Copilot license. Microsoft Support says a missing agent usually means you lack the license or your administrator hasn't enabled it. Check with IT before you search the menus."
  - q: "Does Researcher send my company data to OpenAI or Anthropic?"
    a: "Microsoft Learn says Researcher operates within the Microsoft 365 commercial data processing boundary, follows DLP policies and isn't trained on tenant data. It also states that Researcher doesn't send user data to OpenAI. Anthropic models are only used if an admin allows them in the Microsoft 365 admin center."
  - q: "Can admins turn off Researcher and Analyst?"
    a: "Yes. Admins can block both agents in the Microsoft 365 admin center. Users can't disable, remove or unpin Researcher themselves. For web content, there is only the tenant-wide web search toggle, with no per-site allow or block list."
  - q: "Can Analyst create a PowerPoint deck from its results?"
    a: "Analyst returns a report with insights, charts and tables inside Copilot. For Researcher, Microsoft Learn says generating PowerPoint or PDF files is not available yet. Copy the tables and charts you need into your own deck and check the figures first."
  - q: "Is Researcher available in GCC or other government clouds?"
    a: "The Researcher FAQ on Microsoft Learn lists sovereign cloud availability as 'to be released soon', without a date, and doesn't name GCC, GCC High or DoD. If your tenant runs in a government cloud, check the current service description before you plan with these agents."
---

Copilot Researcher vs Analyst comes down to the kind of question you ask. Use Researcher when the question is about a topic and the answer has to come from documents, mail, meetings and the web. Use Analyst when the question is about numbers in files you already have. Researcher writes a cited report. Analyst calculates by running Python. Both are agents in Microsoft 365 Copilot and need a Microsoft 365 Copilot license.

## What is the difference between Copilot Researcher and Analyst?

Researcher is a reasoning agent for deep, multi-step research. Analyst is a reasoning agent for data analysis that writes and runs code. Both sit under **Agents** in the left navigation of Microsoft 365 Copilot. The short rule: Researcher answers "what is going on and why", Analyst answers "what do my numbers show".

Microsoft introduced both agents in March 2025 and made them generally available on June 2, 2025. Researcher combines OpenAI's deep research model with Microsoft 365 Copilot orchestration and deep search. Analyst is built on OpenAI's o3-mini reasoning model, post-trained on analytic tasks, and it "writes, executes, and verifies Python code within a controlled execution environment". You can watch that code while it runs.

| | Researcher | Analyst |
|---|---|---|
| Best for | Questions about a topic, market, customer or project | Questions about numbers in spreadsheets and data files |
| Sources | Microsoft Graph work content, connectors, the web | Files you attach (for example Excel and CSV) |
| How it works | Plans, searches, compares sources, drafts a report | Writes and runs Python, builds tables and charts |
| Output | Structured report with citations | Insights with charts and tables |
| Typical run time | Under 5 minutes (simple) to 10 to 45 minutes (complex) | Minutes, depending on data |
| Languages at GA | 37 | 8 |
| Not suited for | Spreadsheets, image input | Topic research without data |

## When should you use Researcher?

Use Researcher when the answer has to be assembled from many sources and you need to show where each claim came from. Microsoft Learn describes it as an agent "designed for deep, multi-step research tasks, unlike standard Copilot chat, which handles quick Q&A."

Researcher uses [Microsoft Graph](https://www.m365.fm/entity/graph/), connectors and the web. That means it can read the files, emails, meetings and chats you already have permission to open, plus third-party content through connectors such as Salesforce, ServiceNow or Confluence. Its reports cite their sources. Web search isn't required: you can scope a request to work content.

Good Researcher tasks are a briefing before a vendor meeting, a summary of everything your organization has decided on a project, or a market overview with sources.

My recommendation: name the sources in the prompt ("use the project mails from Q3 and the steering committee decks"). Researcher only sees what you can see, so a thin report often means the content isn't where you think it is.

### What are Critique and Council in Researcher?

Critique and Council are multi-model modes in Researcher. In Critique, one model plans, retrieves and drafts the report and a second model reviews and refines the draft. Microsoft Support describes a GPT draft followed by a second reasoning pass with Claude. Microsoft announced Critique as the default when **Auto** is selected in the model picker. Council runs an OpenAI and an Anthropic model in parallel. Each writes a full report, and a judge model summarizes where they agree and differ.

Both modes are available in the Frontier program, not generally available, and may change. Both use Anthropic models. Microsoft Support says an admin must first allow access to Anthropic models in the Microsoft 365 admin center before you can use Critique. For the wider model picture, see [Microsoft 365 Copilot models: GPT-5, Claude and Auto](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-copilot-models-gpt-5-claude-auto/).

## When should you use Analyst?

Use Analyst when you have the data and need statistics, trends, outliers or a forecast. Microsoft Support says Analyst consolidates data from multiple files, calculates statistics, identifies trends and outliers, and returns a report with charts and tables.

To start, open **Agents**, select **Analyst**, type your question, then select **+** and **Attach content** to add files from OneDrive or your device. Microsoft's own example prompt is "Compare sales data by region and quarter and highlight key trends". Microsoft Support names Excel spreadsheets, CSV files and databases as sources. Microsoft's Analyst engineering post says the model was trained on Excel, CSV, TSV, JSON, JSONL, XML, SQLite and PowerPoint data.

The multi-file part is the practical difference. Analyst can combine several files, for example four regional exports, and reason over the whole set instead of one workbook at a time.

My rule of thumb: if you would otherwise write a pivot table across several exports, use Analyst. If you need one formula in one workbook, stay in Excel.

## Can you use Researcher and Analyst together?

Yes. The two agents answer different halves of the same business question. Researcher explains the context, Analyst finds the pattern in your own data.

An example: deals keep slipping in one region. Researcher collects what your mail, meeting notes and the web say about competitors in that market. Analyst takes the CRM export and shows which product and which deal size the losses cluster around. Together you get the reason and the evidence.

## What are the limits of Researcher and Analyst?

Both agents are slower than Copilot Chat and both can be wrong. Microsoft Learn calls source citations a core design principle of Researcher, so check the claims that matter before you forward a report.

Limits from the Researcher FAQ on Microsoft Learn:

- A maximum of **25 queries per user per month**. The GA announcement describes this as 25 combined Researcher and Analyst queries.
- Researcher can't process images as input and can't generate PowerPoint or PDF files yet.
- Researcher has no memory between sessions yet and can't be extended with Copilot Studio.
- There is no dedicated reporting tool for Researcher and Analyst. Admins see usage metrics, not conversation content.
- Admins can block both agents, but web search is controlled only by the tenant-wide toggle, with no per-site list.
- Sovereign cloud availability is listed as "to be released soon".

On data protection, Microsoft Learn says Researcher stays within the Microsoft 365 commercial data processing boundary, follows DLP policies and isn't trained on tenant data.

My recommendation: keep quick questions in [Copilot Chat](https://www.m365.fm/entity/copilot-chat/) and save the 25 agent queries for work that would cost you an afternoon. For an overview of the other Microsoft-built agents, see [Microsoft 365 Copilot agents worth using at work](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-copilot-agents-worth-using-at-work/).

## Sources

- [Microsoft Copilot Researcher agent FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/faq-researcher)
- [Introducing Researcher and Analyst in Microsoft 365 Copilot (Microsoft 365 Blog)](https://www.microsoft.com/en-us/microsoft-365/blog/2025/03/25/introducing-researcher-and-analyst-in-microsoft-365-copilot/)
- [Researcher and Analyst are now generally available in Microsoft 365 Copilot (Microsoft 365 Blog)](https://www.microsoft.com/en-us/microsoft-365/blog/?p=276953)
- [Get started with Analyst in Microsoft Copilot (Microsoft Support)](https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-analyst-in-microsoft-365-copilot)
- [Agents built by Microsoft (Microsoft Support)](https://support.microsoft.com/en-us/microsoft-365-copilot/agents-built-by-microsoft)
- [Use Critique with Researcher agent (Microsoft Support)](https://support.microsoft.com/en-us/microsoft-365-copilot/use-critique-with-researcher-agent-in-microsoft-365-copilot)
- [Introducing multi-model intelligence in Researcher (Microsoft Tech Community)](https://techcommunity.microsoft.com/blog/microsoft365copilotblog/introducing-multi-model-intelligence-in-researcher/4506011)
- [Analyst agent in Microsoft 365 Copilot (Microsoft Tech Community)](https://techcommunity.microsoft.com/blog/microsoft365copilotblog/analyst-agent-in-microsoft-365-copilot/4397191)
