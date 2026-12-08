---
title: "AI GRC Agent: Build One With Purview and Power Automate"
summary: "An AI GRC agent pulls Purview audit data on a schedule, filters and parses it in Power Automate and lets a prompt write the compliance summary for review."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [governance-risk-compliance, microsoft-purview-audit, audit-logs, power-automate, ai-builder, office-365-management-activity-api]
video: l9d4Wd7tsSI
video_title: "How to Build an AI GRC Agent with Purview & Power Automate"
video_date: 2026-10-26
keypoints:
  - "An AI GRC agent is a scheduled flow that collects audit evidence, filters it, and has a language model draft a compliance summary for a human to approve."
  - "Microsoft recommends the Office 365 Management Activity API for downloading audit data programmatically. The portal export stops at 50,000 rows in Audit Standard."
  - "Audit records for core services such as Exchange, SharePoint, OneDrive and Teams typically arrive 60 to 90 minutes after the event."
  - "Audit Standard keeps records for 180 days. Audit Premium keeps Entra ID, Exchange, OneDrive and SharePoint records for one year by default."
  - "The Run a prompt action in Power Automate can return JSON, which keeps the model's findings in fields your flow can route and store."
  - "Rule of thumb: filter in the flow first and send only the few relevant records to the model, never the raw log."
faq:
  - q: "Do I need Audit Premium for an AI GRC agent?"
    a: "No. Audit Standard is enabled by default and includes access to the Office 365 Management Activity API and the Audit Search Graph API. Premium matters when you need Entra ID, Exchange, OneDrive or SharePoint records older than 180 days. For API bandwidth, Microsoft says E5, A5 and G5 organizations get about twice as much as other organizations."
  - q: "Which role does the account behind the flow need?"
    a: "To search the audit log in the Purview portal, Microsoft requires the Audit Logs or View-Only Audit Logs role. An API-based flow authenticates through its own app registration, so grant only read access to audit data and document who owns that app."
  - q: "Can the agent react in real time to a risky event?"
    a: "Not reliably. Core services usually deliver audit records 60 to 90 minutes after an event and other services can take longer. For near real-time reactions use alert policies, and keep the AI GRC agent for daily or weekly reporting."
  - q: "How do I stop the model from inventing findings?"
    a: "Pass it only filtered records, ask for JSON with fixed fields, and require every finding to quote the record ID or operation it is based on. A person then approves the report before it reaches executives."
  - q: "What happens if the flow is throttled?"
    a: "Microsoft Learn says a flow that exceeds a limit slows down and resumes when the sliding window is below the limit. A flow that is throttled consistently is turned off after 14 days, so watch the run history."
---

An AI GRC agent built with Purview and Power Automate is a scheduled cloud flow that pulls Microsoft Purview audit records, filters them to the activities your controls care about, parses the JSON, and asks a language model to write a short governance, risk and compliance summary. A person reviews the draft before it goes to management.

The goal is not a chatbot. It is a repeatable evidence pipeline that replaces the weekly CSV export and the spreadsheet that follows it. This guide covers the audit source to use, the five flow steps, the filter and parse actions, the prompt design and the limits to plan for.

## What is an AI GRC agent?

An AI GRC agent is an automation that collects compliance evidence, applies rules to it and produces a readable report without anyone starting it. In the Microsoft stack, Purview Audit is the evidence source, Power Automate is the pipeline, and the **Run a prompt** action is the AI step.

Three parts do different jobs:

- **Deterministic filtering** decides which records matter. This must be rules, not AI.
- **The prompt** turns a small set of matching records into plain language and a risk rating.
- **A human approval** decides what is reported. The agent prepares, a person signs off.

See [governance, risk and compliance](https://www.m365.fm/entity/governance-risk-compliance/) for the wider concept.

## Which Purview audit source should an AI GRC agent use?

Use the Office 365 Management Activity API for scheduled, programmatic collection. Microsoft recommends it for downloading audit data programmatically, and it delivers audit content as blobs grouped by content type, such as Audit.Exchange, Audit.SharePoint, Audit.AzureActiveDirectory, Audit.General and DLP.All.

Microsoft Learn describes these ways to reach the unified audit log:

| Access route | Good for | Limit to know |
|---|---|---|
| Purview portal search | Ad hoc investigations | Export capped at 50,000 rows (Standard) or 1,000,000 rows (Premium) |
| Search-UnifiedAuditLog cmdlet | Scripted searches | Runs in Exchange Online PowerShell, not natively in a flow |
| Audit Search Graph API | Search jobs through Microsoft Graph | Job-style: an auditLogQuery has a status (notStarted, running, succeeded); you list its records afterwards |
| Office 365 Management Activity API | Recurring downloads into a pipeline | Baseline of 2,000 requests per minute per organization; first content blobs can take up to 12 hours after you create a subscription |

Retention sets your look-back window. Audit Standard keeps records for 180 days. Audit Premium keeps Microsoft Entra ID, Exchange, OneDrive and SharePoint records for one year by default. Roles, search fields and export caps are covered in [Microsoft Purview Audit: search, export and retention](https://www.m365.fm/community/u/mirko-p/blog/microsoft-purview-audit-search-export-retention/).

My recommendation: if your report has to cover a full quarter, check retention and licensing before you design anything else. The agent can't report on records that have already expired.

## How do you build an AI GRC agent in Power Automate?

Build a scheduled cloud flow with a **Recurrence** trigger, an HTTP call to the audit API, data operations to filter and reshape, a **Run a prompt** step, and a store plus approval at the end.

Before you start, check four prerequisites that come up later in this guide: Audit Standard (enabled by default), read access to audit data for the account or app behind the flow, the right license for the flow owner if the HTTP action is marked Premium (a flow owned by a service principal needs a Process license or another option from the licensing FAQ), and credits for the prompt step.

A practical layout:

1. **Recurrence.** Daily or weekly. Leave a gap of a few hours behind "now", because core services typically deliver audit records 60 to 90 minutes after the event and other services can take longer.
2. **Collect.** Call the API with the HTTP action. Check whether the designer marks it as Premium for your license. Microsoft says that if a scheduled flow uses a premium connector, only the owner needs a Premium license. If a service principal owns the flow, a Premium license isn't enough: the flow needs a Process or Per-flow license, a flow group with a Process license, or a designated licensed user.
3. **Filter and parse.** Keep only the operations tied to your controls (next section).
4. **Summarize.** Run a prompt over the filtered records.
5. **Store and approve.** Write results to a SharePoint list or Dataverse table, then send an approval before anything is published.

Run the flow under a service account or service principal, not a personal account. A compliance pipeline that stops when one admin leaves fails the very audit it supports. The migration steps are in [moving flows to service principal ownership](https://www.m365.fm/community/u/mirko-p/blog/migrate-power-automate-flows-to-service-principal-ownership/).

## How do you filter audit logs and parse JSON in Power Automate?

Use **Parse JSON** to turn the API response into fields, **Filter array** to keep only relevant operations, and **Select** to reduce each record to the properties the report needs.

The details of each audit record sit in the `AuditData` JSON. Tips based on Microsoft's data operations documentation:

- **Parse JSON** accepts a schema or generates one with **Use sample payload to generate schema**. Use a sample with every record type you expect, because the generator only knows what it sees.
- **Filter array** reduces the number of items but can't reshape them, and its text matching is case-sensitive. Match operation names exactly as Microsoft's audit activities reference spells them.
- **Select** reshapes each object but can't change the number of items.

My rule of thumb: the model should never see the raw log. If your filter leaves hundreds of records, tighten the filter or summarize counts with data operations first. Smaller inputs cost fewer credits and make the output easier to check. More patterns are in [parsing nested JSON arrays in Power Automate](https://www.m365.fm/community/u/mirko-p/blog/power-automate-parse-json-arrays-and-expressions-what-learn-documents/).

## How do you turn audit data into an executive report with AI?

Pass the filtered records to the **Run a prompt** action, ask for JSON output with fixed fields, and build the report from those fields.

Microsoft Learn notes that JSON output makes responses with several elements easier to process in cloud flows. Useful fields are `control`, `finding`, `severity`, `evidence_record_ids` and `recommended_action`. JSON formats must use field keys, so a bare array of strings isn't supported.

Model choice matters for a nightly job. The default model is GPT-4.1 mini in the Mini category, which Microsoft describes as good for most tasks with faster processing. Prompts consume credits, and AI Builder credits are used first if you have them. Experimental and preview models can vary in latency and quality, so keep them out of a pipeline that produces audit evidence.

| Step | Rules or AI? | Why |
|---|---|---|
| Choosing which events count | Rules | Must be repeatable and explainable to an auditor |
| Grouping and counting | Rules | Data operations are exact |
| Explaining what a pattern means | AI | Plain language for non-technical readers |
| Rating severity | AI, then human | Model proposes, reviewer confirms |
| Publishing the report | Human | Accountability stays with a person |

## What are the limits of an AI GRC agent?

An AI GRC agent reports on what the audit log contains, after the audit log contains it. It isn't a real-time control.

- **Delay.** Audit records are not instant, and in large tenants broadly scoped search jobs can take up to 48 hours to complete.
- **Coverage.** Microsoft notes that mailbox audit events for some users may not show up in audit log searches in the Purview portal or through the Office 365 Management Activity API. Test your key operations before you trust a "no findings" report.
- **Throttling.** A flow that exceeds a limit slows down. A flow throttled consistently for 14 days is turned off.
- **Run history.** Microsoft Learn lists run retention at 30 days, and the run history view covers 28 days. Store the report and its inputs elsewhere if auditors need older evidence.

My recommendation: start with one control, such as external sharing or admin role changes, and run the agent next to your manual process for a few cycles. When both reports agree, retire the spreadsheet.

## Sources

- [Learn about auditing solutions in Microsoft Purview (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
- [Search the audit log (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/audit-search)
- [Audit log activities (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/audit-log-activities)
- [Office 365 Management Activity API reference (Microsoft Learn)](https://learn.microsoft.com/en-us/office/office-365-management-api/office-365-management-activity-api-reference)
- [Use your prompt in Power Automate (Microsoft Learn)](https://learn.microsoft.com/en-us/ai-builder/use-a-custom-prompt-in-flow)
- [JSON output (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/process-responses-json-output)
- [Change the model version and settings (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/prompt-model-settings)
- [auditLogQuery resource type (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/resources/security-auditlogquery?view=graph-rest-1.0)
- [Power Automate licensing FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/faqs)
- [Use data operations in Power Automate (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/data-operations)
- [Limits and configuration in Power Automate (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/limits-and-config)
- [Troubleshoot cloud flow failures (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/fix-flow-failures)
