# SEO metadata

| Field | Value |
|---|---|
| Meta title | AI GRC Agent with Purview: Build It and Govern It (49 characters) |
| Meta description | Build an AI GRC agent on Purview audit data via Power Automate and Copilot Studio, and stop permissions drift with Entra Agent ID, least privilege and DLP. (155 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/ai-grc-agent-purview/` |
| Main keyword | AI GRC agent |
| Search intent | How-to and informational: "How do I build an AI agent that turns Purview audit data into compliance reports, and how do I keep agents and permissions from expanding our attack surface?" Audience: security, compliance and data protection practitioners |
| Secondary keywords | Purview audit log API, Graph audit log query, automated compliance reporting, Copilot Studio compliance agent, Power Automate audit log, permissions drift Microsoft 365, agent attack surface, Entra Agent ID sponsor, Sites.Selected, agent risk scoring |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4337 (`wc -w`, H1 to end of conclusion incl. glossary line) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "AI GRC agent Microsoft Purview Copilot Studio Power Automate audit log compliance report" and related queries. Page one is mostly Microsoft Learn pages on Purview protections for Copilot Studio, plus m365.fm's own video page. Vendor GRC platforms rank for "AI GRC" in general but not for the Microsoft build.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn: Purview for Copilot Studio agents | which Purview controls apply to agents | nothing on using audit data to build reporting; nothing on agent identity |
| Graph and Purview audit API reference pages | exact endpoints, filters, permissions | no end-to-end design, no thresholds, no guidance on identities or error handling |
| Vendor AI GRC platforms | dashboards, frameworks | not about Microsoft 365 data or how to govern your own agents |

**Gaps this article fills:** It joins the two halves of this unit. First, it explains how permissions drift and unmanaged agents widen the attack surface, with current controls (Entra Agent ID is generally available, Agent 365 is the agent registry). Second, it gives a build plan for a GRC agent that reads Purview audit data through the Microsoft Graph audit log query API, scores events with deterministic rules in Power Automate and lets Copilot Studio write the narrative. It corrects two points in the build video: use an app or agent identity, not a user service account without MFA, and do not count on a generic "Purview connector."

---

# AI GRC Agent with Purview: Shrink the Attack Surface and Automate Compliance Reporting

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** An AI GRC agent in Microsoft 365 is a scheduled pipeline, not a chatbot. Power Automate pulls Purview audit records through the Microsoft Graph audit log query API, applies risk thresholds you define, stores the results, and calls a Copilot Studio agent only to write the summary [7][8][12]. Before you build it, fix what feeds the risk: drifting permissions and agents with broad Graph access and no owner. Give every agent an Entra Agent ID with a sponsor, use Selected scopes instead of tenant-wide permissions, and register agents in Agent 365 [1][2][4][6].

> **Key takeaways**
> - Microsoft 365 rarely fails loudly. Permissions, flows and agents drift until Copilot or an attacker finds the gap.
> - Microsoft Entra Agent ID is generally available. Every agent identity and blueprint requires at least one sponsor [2][3].
> - Microsoft says regular user accounts and traditional service principals are not recommended for AI agents [1].
> - Selected scopes such as `Sites.Selected` give an app access only after an explicit assignment, unlike `Files.Read.All` [6].
> - The Graph endpoint `POST /security/auditLog/queries` runs audit searches asynchronously; the least privileged permission depends on the workload you query [8].
> - Let rules decide risk and let the language model describe it. The model never sets the score.

> **About this unit:** This is the final unit, 20 of 20, in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [data quality and the EU AI Act](https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-quality-compliance/). This unit closes the course with two practical tasks: shrinking the attack surface that agents and drifting permissions create, and building an agent that reports on compliance for you.

## How permissions drift expands the attack surface

The three videos of this unit tell one story from three angles.

The video on Microsoft 365 governance debt describes "silent failure": platforms decay long before anything breaks. SharePoint lists grow without schema rules, item-level permissions break inheritance one exception at a time, flows run without trigger conditions or error handling, and nobody notices until a report is wrong or a file leaks. Its answer is discipline: naming and schema rules, no item-level permission breaks, deterministic apps, trigger conditions, try-catch scopes and a governance backbone of DLP, environments and service principals.

The video on Copilot agents and Graph permissions calls agents "shadow IT 2.0." A maker builds a Copilot Studio bot or a flow, grants broad delegated Graph permissions because least privilege "would have taken an hour longer," and moves on. The agent has no human sponsor, no access review and no lifecycle. When the maker leaves, the agent keeps running.

The third video builds the GRC agent. It is the constructive answer: if drift is silent, make it visible every day.

Why does this matter more with AI? Microsoft 365 Copilot shows users only data they have at least view permissions for, so every permission that drifted open is now reachable by a prompt ([unit 16](https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-access-risks/) explains this). Agents add a second path: their own identities, often with more access than any single user.

### Where drift hides

| Drift pattern | Why it grows risk | Control that finds or limits it |
|---|---|---|
| Sharing links and "Everyone except external users" grants | Content reachable far beyond the team | Data access governance reports for sharing links and EEEU [14] |
| Broken permission inheritance on items | Exceptions nobody tracks | Permission state reports, site access reviews [15] |
| Ownerless sites | Nobody confirms who should have access | Site ownership policy [14] |
| App registrations with `Sites.Read.All` or `Files.Read.All` | One credential reads every site | `Sites.Selected` and other Selected scopes [6] |
| Agents running as user accounts or plain service principals | No sponsor, no agent-aware audit, no lifecycle | Entra Agent ID with blueprints and sponsors [1][2] |
| Flows mixing business and personal connectors | Data leaves through a connector nobody reviewed | Power Platform data policies with Business, Non-Business and Blocked groups [11] |
| Agents nobody can list | Unknown attack surface | Agent 365 agent registry [4] |

A note on older guidance: articles from 2023 and 2024 often recommend Microsoft Entra Permissions Management for permission drift. Microsoft retired that product on October 1, 2025 [16]. Plan with the controls above instead.

## A reference architecture for managed agents

The agents video proposes a reference architecture. Most of it now maps to generally available products as of December 2026. Here it is, updated.

### 1. One identity per agent, with a sponsor

Microsoft Entra Agent ID gives AI agents their own identity type. An **agent identity blueprint** holds authentication settings and configuration for one or more agent identities; policies such as Conditional Access applied to a blueprint take effect for its agent identities, and disabling a blueprint stops all of them from authenticating [1][17].

Microsoft is direct about the alternatives. Traditional service principals have "no enforced sponsorship, no agent-aware audit entries, and no blueprint-managed lifecycle." Assigning regular user accounts to agents "causes failures across every Zero Trust enforcement layer" [1].

The administrative model separates three roles [2]:

| Role | Responsibility | Can do |
|---|---|---|
| Owner | Technical administration | Change authentication properties, add owners and sponsors, re-enable, restore or hard-delete identities |
| Sponsor | Business accountability, including access reviews and retention decisions | Disable, soft-delete, change sponsors; no technical settings |
| Manager | Human manager for an agent's user account | Operational ownership of agent users |

"At least one sponsor is required for each agent identity and agent identity blueprint" [2]. Groups and guest users can be sponsors, and Entra now has lifecycle workflow templates that transfer sponsorship when a sponsor changes roles or leaves, "to prevent orphaned agents" [2][3]. Entra Agent ID reached general availability; some features, such as blueprint instance modes and local agent authentication, are still in preview as of December 2026 [3].

### 2. One registry for all agents

Microsoft is converging agent registry experiences under Microsoft Agent 365. Use Agent 365 "to discover and manage all agents" and Entra "to manage agent identities (Agent ID), apply identity governance and Conditional Access policies" [4]. Agent 365 became generally available on May 1, 2026, at $15 per user per month standalone or as part of Microsoft 365 E7 at $99 per user per month [5][18]. It is licensed per user, not per agent: "Agents do not require their own licenses" [5].

### 3. Least privilege for Graph and SharePoint

The agents video recommends application roles over broad delegated access and site-scoped permissions. The Graph documentation explains why Selected scopes are safer. When an administrator consents to a Selected scope, the app gets nothing until someone assigns it to a specific resource; for other scopes such as `Files.Read.All`, "as soon as the scope is consented, the application can access the resources it represents" [6]. Selected scopes now exist at four levels [6]:

| Scope | Grants access to |
|---|---|
| `Sites.Selected` | A specific site collection |
| `Lists.SelectedOperations.Selected` | A specific list |
| `ListItems.SelectedOperations.Selected` | Specific files, list items or folders |
| `Files.SelectedOperations.Selected` | Specific files or library folders |

A practical rule: no agent gets a `*.Read.All` or `*.ReadWrite.All` scope on SharePoint or mail without a written exception, an expiry date and a sponsor's approval.

### 4. Data policies for connectors

Power Platform data policies sort connectors into **Business**, **Non-Business** and **Blocked** groups. Connectors in different groups cannot share data in one app or flow, and new policies put all connectors in Non-Business by default [11]. The HTTP connectors can also be classified, which matters because an HTTP action is how most "quick" agents reach external endpoints [11]. Put HTTP in Blocked or Business deliberately, not by accident. The [DLP unit for Fabric and Power Platform](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dlp-fabric-power-platform/) goes deeper.

### 5. Purview on the agent's interactions

Purview supports Copilot Studio agents with auditing, data classification, sensitivity labels, DLP, Insider Risk Management, communication compliance, eDiscovery, Data Lifecycle Management and Compliance Manager [13]. The details have limits. DLP support is a policy scoped to the Microsoft 365 Copilot location when the knowledge source is SharePoint; label-based encryption works only for the SharePoint knowledge source; agents published to non-Microsoft channels need pay-as-you-go billing [13]. Insider Risk Management offers a **Risky AI usage** policy template that detects prompt injection attacks [13].

The video also suggests endpoint and browser DLP and Global Secure Access in audit mode before you allowlist agent traffic. That order is sound: observe first, block second. The details of those controls are covered in [unit 5 on DLP for Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/) and [unit 18 on DSPM for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dspm-for-ai/).

## The agent register and a risk score

You cannot govern what you cannot list. The agents video proposes an agent register with these fields: name, agent ID, blueprint, sponsor, connectors, Graph scopes, data touchpoints and review date. It scores each agent in six categories from 0 to 5 points. Here is a version you can use, with categories adapted from the video:

| Category | 0 points (low risk) | 5 points (high risk) |
|---|---|---|
| Identity | Entra Agent ID with blueprint and Conditional Access | Runs as a user account or shared credential |
| Ownership | Active sponsor and owner, review date set | No sponsor, maker left the company |
| Permissions | Selected scopes or narrowly scoped app roles | Tenant-wide read or write on mail or sites |
| Data | Only public or general content | Highly confidential or regulated data |
| Egress | Business connectors only, no HTTP | HTTP or third-party endpoints without review |
| Monitoring | Audit records reviewed, alerts defined | No logging beyond defaults, nobody looks |

Add the points. Anything above 20 gets a fix this month; anything above 25 gets disabled until its sponsor signs a remediation plan. The thresholds are a starting point, not a standard. The register itself belongs in the same place as your GRC data, which leads to the build.

## Building the AI GRC agent step by step

The build video replaces manual GRC reporting in Excel with three layers: Purview provides the audit data, Power Automate extracts, filters and scores events on a schedule, and Copilot Studio turns the results into a readable report. Its key claim is that most compliance monitoring is pattern recognition, not judgment. The architecture holds up. Two details need correcting, and both are covered below.

### Step 1: Decide what the report must answer

Start with questions, not data. Five questions cover most monthly GRC reports in Microsoft 365:

| Question | Audit record types to query (Graph `recordTypeFilters` values) [8] |
|---|---|
| Who shared content externally? | `sharePointSharingOperation` |
| Did anyone change app permissions on SharePoint? | `sharePointAppPermissionOperation` |
| Were sensitivity labels removed or downgraded? | `mipLabel`, `sensitivityLabelAction` |
| How many DLP matches hit SharePoint and Exchange? | `complianceDLPSharePoint`, `complianceDLPExchange` |
| Did anyone change Power Platform data policies? | `powerPlatformAdminDlp` |

Send these values in camelCase, as the Create auditLogQuery page lists them; the enumeration page shows the same members in PascalCase [8][19]. For Copilot and AI app interactions, unit 18 explains the relevant audit record types. In Purview, Copilot interactions use the record type `CopilotInteraction` [20], but the Graph record type reference does not list a Copilot value as of December 2026 [19], so test such a filter before you rely on it. Add one question per control you want to prove, and stop at about ten. A report nobody reads is not evidence.

### Step 2: Give the pipeline the right identity

This is the first correction to the video. It suggests a service account with an audit log reader role that "can authenticate without MFA interruptions." Do not build that. A user account excluded from MFA is exactly the kind of identity attackers look for, and Microsoft says regular user accounts are not recommended for agents [1].

Use an app identity instead:

- For the data pipeline, an app registration (or an Entra Agent ID if the pipeline is part of an agent) with an application permission from the audit query family.
- Pick the least privileged permission for the workloads you query. For `POST /security/auditLog/queries`, Microsoft lists `AuditLogsQuery-Entra.Read.All` as least privileged, and workload-specific permissions such as `AuditLogsQuery-SharePoint.Read.All` and `AuditLogsQuery-Exchange.Read.All`, with `AuditLogsQuery.Read.All` as the broadest [8].
- Use a certificate, not a client secret, store it in Azure Key Vault, and assign a sponsor and owner as for any agent.

People who check results in the Purview portal need the **Audit Logs** or **View-Only Audit Logs** role [9].

### Step 3: Query the audit log with the Graph API

The second correction: the video says you can start "with the built-in Purview connector" or an HTTP action against the audit API. Microsoft's audit search page names the Office 365 Management Activity API and the `Search-UnifiedAuditLog` cmdlet for programmatic access, not a connector [9]. Plan for the HTTP route. The Graph audit log query API is the newer option and the one described here.

The flow works asynchronously [7][8]:

1. **Create a query.** `POST https://graph.microsoft.com/v1.0/security/auditLog/queries` with `displayName`, `filterStartDateTime`, `filterEndDateTime`, and filters such as `recordTypeFilters`, `operationFilters` or `userPrincipalNameFilters` [8].
2. **Wait for completion.** Poll the query until `status` is `succeeded`; other values are `notStarted`, `running`, `failed` and `cancelled` [7].
3. **Read the records.** Get the `records` relationship and follow paging links [7].
4. **Check completeness.** If `isRecordCountLimitExceeded` is `true`, the query hit its record limit; split the time range and run again [7].

Plan for three constraints. Audit records for core services usually appear 60 to 90 minutes after the event, so query yesterday, not the last hour [9]. The API has tenant-level daily submission and concurrency limits, with a higher allocation for tenants with more eligible licenses [8]. And retention decides how far back you can look: 180 days for Audit (Standard), one year by default for Entra, Exchange and SharePoint activity of E5 users [9].

### Step 4: Parse, filter and store

Audit records carry a nested `auditData` object. The video's advice is practical: generate the **Parse JSON** schema from a real sample record, and expect some fields to be arrays even when they hold one value. Then reduce the data:

- Keep only the fields the report needs: time, user, operation, object, workload, label or DLP rule.
- Write one row per event into a SharePoint list or a Dataverse table. The video's rule of thumb holds: SharePoint for simple volumes, Dataverse when you need relationships or larger tables.
- Never store full document content or prompt text in the GRC store. It is a metadata store with its own permissions, label and retention.

### Step 5: Apply risk thresholds with rules, not the model

This is the heart of the design. Thresholds live in Power Automate conditions or a configuration list, for example:

| Rule | Threshold | Risk level |
|---|---|---|
| External sharing by one user | More than 20 sharing events in 24 hours | High |
| Label removal or downgrade on highly confidential content | Any | High |
| App permission change on a SharePoint site | Any outside a change ticket | High |
| DLP matches on one site | More than 10 in a week | Medium |
| Power Platform data policy change | Any | Medium, review by second admin |

The video gives a typical example: a user escalated permissions five times in 24 hours and crossed the policy threshold. Counting and comparing are deterministic. The same input always gives the same score, and an auditor can check the logic. Store the score and the rule that produced it with each finding.

### Step 6: Build error handling in from day one

A silent failure is worse than no report, because an empty report looks like "no issues." The video makes this point with its own mistake: the flow ran fine, but the service account lacked the audit role, so every report came back clean.

Microsoft's Power Automate guidance gives the patterns [10]:

- Put the main actions in a **Try** scope and add a **Catch** scope that runs only if Try fails, using **Run after** settings.
- Configure an **exponential retry policy** on HTTP actions for transient failures; Microsoft prefers exponential over fixed intervals [10].
- Use the `workflow()` function to log the run ID and flow name with each error [10].
- Log every run, success or failure, to an "automation health" list. Alert when a run fails or returns zero records on a weekday.

A zero-record result should never be silently accepted. Treat it as a finding until proven otherwise.

### Step 7: Let Copilot Studio write the narrative

Only now does the AI part start. Create a Copilot Studio agent and connect the pipeline as an agent flow with the trigger **When an agent calls the flow**, or let a scheduled agent flow call the summary step [12]. Pass the agent a compact JSON summary: counts per rule, top users and sites, deltas to last month. Do not pass raw audit records.

Prompt guardrails from the video, which hold up well:

- "Use only the data provided. Do not add facts, users or numbers that are not in the input."
- "Report every high-risk finding. Do not merge or drop findings."
- "If a value is missing, write 'no data' instead of estimating."
- A fixed report structure: summary, high-risk findings, trends, open actions.

Version the prompt like code, with a change log, and test new versions against last month's data before you publish them. The video's suggestion of separate prompts for the executive summary and the technical appendix is a good pattern.

Budget the runs. Agent flows consume Copilot Studio capacity for each action, and when an environment has no Copilot Credits, new agent flow runs are blocked; autonomous runs are charged even for users with Microsoft 365 Copilot licenses [12].

### Step 8: Publish with a human sign-off

Post the report to a Teams channel and store the PDF or page in a SharePoint library with a retention label. A named compliance owner reviews and signs off before the report goes to management. The agent drafts; a person is accountable.

### Step 9: Govern the GRC agent like any other agent

The GRC agent reads sensitive metadata about your whole tenant. Register it in Agent 365, give it an Entra Agent ID with a sponsor, score it in the register, apply retention to its interactions and include it in your Purview audit scope [2][4][13]. It is the first agent your auditors will ask about.

## Worked example: the monthly GRC report at a mid-size company

*Illustrative scenario.* A 2,500-user company has run a manual GRC report for two years: an analyst exports audit logs on the first workday of each month, filters them in Excel and writes a summary. It takes three days, and in August the analyst was on leave.

**Week 1.** The compliance lead defines six questions from the Step 1 table plus Copilot interactions with highly confidential files. The security team registers an app with `AuditLogsQuery-SharePoint.Read.All`, `AuditLogsQuery-Exchange.Read.All` and `AuditLogsQuery-Entra.Read.All`, a certificate in Key Vault and two sponsors from compliance [2][8].

**Week 2.** A scheduled flow runs daily at 06:00 for the previous day. It creates the query, polls until `succeeded`, reads the records and writes metadata rows to a Dataverse table. Try and Catch scopes and exponential retries are in place [10]. The first run reveals the gap the video warned about: one query returned zero rows because a filter used a wrong record type name. The automation health alert catches it on day two.

**Week 3.** Rules score the events. The first month shows 14 high-risk findings: 9 external sharing bursts, 3 label downgrades and 2 app permission changes on SharePoint sites without a ticket. The two permission changes trace back to a maker's flow with `Sites.FullControl.All`. It is replaced with `Sites.Selected` for the one site it needs [6].

**Week 4.** A Copilot Studio agent writes the summary from the JSON. The compliance owner checks three findings against the audit log by hand, signs off and posts the report. Time per month drops from three days to about two hours of review. The register now lists 23 agents; four score above 20 and get remediation plans.

## Common mistakes

- **Letting the model decide risk.** The model summarizes; rules score. Otherwise you cannot explain a score to an auditor.
- **Using a user account without MFA for the pipeline.** Use an app or agent identity with a certificate [1].
- **Treating "no findings" as good news.** Check run health and record counts every day.
- **Querying too broadly.** `AuditLogsQuery.Read.All` when you only need SharePoint widens the pipeline's own attack surface [8].
- **Ignoring the record limit.** Check `isRecordCountLimitExceeded` and split time ranges [7].
- **Building the register once.** Agents appear weekly. Tie the register to Agent 365 and review it monthly [4].
- **Forgetting sponsors leave.** Use the Entra sponsor lifecycle templates so agents do not become orphans [3].
- **Pasting prompts or document text into the GRC store.** Keep it to metadata.

## Limits and licensing (as of December 2026)

- **Audit retention:** 180 days for Audit (Standard); one year by default for Entra ID, Exchange and SharePoint activity of users with E5 or eligible add-ons; longer with audit retention policies [9]. Your report cannot look further back than your retention.
- **Audit query API:** tenant-level daily and concurrency limits; the allocation grows with eligible licenses [8]. Records for core services appear typically 60 to 90 minutes after the event [9].
- **Entra Agent ID:** generally available; blueprint instance modes, local agent authentication and some creation experiences are in preview [3].
- **Agent 365:** $15 per user per month standalone or included in Microsoft 365 E7 at $99 per user per month; licensed per user, agents need no license; information workers need Microsoft 365 E5 as a prerequisite [5][18].
- **Copilot Studio agent flows:** consume Copilot Studio capacity per action; runs can be blocked when an environment has no Copilot Credits [12].
- **Purview for Copilot Studio agents:** pay-as-you-go billing needed for agents published to non-Microsoft channels; DLP and encryption coverage tied to SharePoint knowledge sources [13].
- **SharePoint Advanced Management** reports and policies that support Copilot deployment are available when at least one user has a Microsoft Copilot license [15].

## FAQ

### What is an AI GRC agent?

An automated pipeline that collects governance, risk and compliance evidence, scores it against rules and uses an AI model to write the report. In Microsoft 365 that usually means Purview audit data, Power Automate for logic and Copilot Studio for the summary.

### How do I get Purview audit logs into Power Automate?

Call the Microsoft Graph audit log query API with an HTTP action: create a query with `POST /security/auditLog/queries`, poll until the status is `succeeded`, then read the records [7][8]. The Office 365 Management Activity API is the older option for programmatic downloads [9].

### Which permissions does the audit log query API need?

Application or delegated permissions from the `AuditLogsQuery` family. `AuditLogsQuery-Entra.Read.All` is listed as least privileged; workload-specific permissions exist for SharePoint, OneDrive, Exchange, Endpoint and CRM, and `AuditLogsQuery.Read.All` covers everything [8].

### Should an AI agent use a service account?

No. Microsoft says regular user accounts and traditional service principals are not recommended for AI agents. Use Microsoft Entra Agent ID with a blueprint and at least one sponsor [1][2].

### What replaced Microsoft Entra Permissions Management?

Microsoft retired Entra Permissions Management on October 1, 2025 and named a partner product as an alternative [16]. For Microsoft 365 permission drift, use SharePoint Advanced Management reports, site access reviews, Selected Graph scopes and Entra access reviews for agents.

### Is Microsoft Agent 365 generally available?

Yes. Agent 365 became generally available on May 1, 2026. It costs $15 per user per month standalone or is included in Microsoft 365 E7 [5][18].

### Can Copilot Studio decide which compliance events are high risk?

It can, but it should not. Keep thresholds in deterministic rules so the same input always gives the same score, and use Copilot Studio to describe the results [12].

## Conclusion and next steps

The attack surface of Microsoft 365 grows quietly: one sharing link, one broken inheritance, one agent with `Sites.Read.All` at a time. You shrink it with identity (Entra Agent ID and sponsors), scope (Selected permissions and data policies) and visibility (Agent 365 and Purview). An AI GRC agent keeps that visibility running every day instead of once before an audit, as long as rules make the decisions and people sign off.

Next steps:

1. Export every app registration and flow with tenant-wide Graph or SharePoint permissions and replace them with Selected scopes where possible.
2. Start the agent register with the six-category score and assign a sponsor to every agent.
3. Move new agents to Entra Agent ID and review Agent 365 for agents you did not know about.
4. Build the audit pipeline for two questions first, with Try/Catch scopes and a health log.
5. Add the Copilot Studio summary with versioned prompts and a named human reviewer.
6. Register and govern the GRC agent itself.

This was the last unit. Review the whole path on the [course page](https://www.m365.fm/learn/course/data-security-compliance-professional/), take the final test, and revisit [unit 7 on automation that deletes data](https://www.m365.fm/learn/course/data-security-compliance-professional/ai-automation-data-loss-incident/) and [unit 14 on SharePoint agents and data leaks](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-agent-data-security/) for two more agent failure modes. For admin-level permission audits, see the [SharePoint permission audit article](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-permission-audit/) in M365 Administration Professional.

**Glossary on m365.fm:** [Governance, risk and compliance](https://www.m365.fm/entity/governance-risk-compliance/) · [Agent ID](https://www.m365.fm/entity/agent-id/) · [Agent sponsor](https://www.m365.fm/entity/agent-sponsor/) · [Agent 365](https://www.m365.fm/entity/agent-365/) · [Microsoft Graph permissions](https://www.m365.fm/entity/microsoft-graph-permissions/) · [Microsoft Purview Audit](https://www.m365.fm/entity/microsoft-purview-audit/) · [Copilot Studio](https://www.m365.fm/entity/copilot-studio/) · [Governance debt](https://www.m365.fm/entity/governance-debt/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened on December 4, 2026. (S) = opened in this session. Dates are the page date (ms.date or "Last updated"). Pages marked "via source file" were read from Microsoft's public documentation repositories on GitHub (MicrosoftDocs/entra-docs, microsoftgraph/microsoft-graph-docs-contrib, MicrosoftDocs/power-automate-docs, MicrosoftDocs/power-platform) because learn.microsoft.com is rate limited; the canonical Learn URL is given.

1. Microsoft Entra Agent ID key concepts (November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/agent-id/key-concepts (S, via source file)
2. Administrative relationships in Microsoft Entra Agent ID: owners, sponsors and managers (April 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/agent-id/agent-owners-sponsors-managers (S, via source file)
3. What's new in Microsoft Entra Agent ID (published October 23, 2026, updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/agent-id/whats-new-agent-id (S)
4. Agent Registry convergence with Microsoft Agent 365 (April 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/agent-id/agent-registry-convergence (S, via source file)
5. Microsoft Agent 365 licensing FAQ (E7 list price $99, standalone $15, prerequisites). Microsoft Licensing. https://www.microsoft.com/licensing/faqs/122 (S)
6. Overview of Selected permissions in OneDrive and SharePoint (November 7, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/permissions-selected-overview (S, via source file)
7. auditLogQuery resource type (September 18, 2026). Microsoft Graph v1.0 reference. https://learn.microsoft.com/en-us/graph/api/resources/security-auditlogquery?view=graph-rest-1.0 (S, via source file)
8. Create auditLogQuery, including permissions and request body (September 18, 2026). Microsoft Graph v1.0 reference. https://learn.microsoft.com/en-us/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0 (S, via source file)
9. Search the audit log (June 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/audit-search (S)
10. Use robust error handling, Power Automate guidance (November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/error-handling (S, via source file)
11. Connector classification in data policies (November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/dlp-connector-classification (S, via source file)
12. Agent flows overview, Copilot Studio (November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview (S)
13. Use Microsoft Purview to manage data security and compliance for Microsoft Copilot Studio (May 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/ai-copilot-studio (S)
14. Get ready for Microsoft 365 Copilot and agents with SharePoint Advanced Management (November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices (S)
15. SharePoint Advanced Management licensing: features in Microsoft 365 Copilot licenses (August 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-licensing (S)
16. What's new archive for Microsoft Entra: Permissions Management end of sale and retirement. Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/whats-new-archive (S, via source file)
17. Agent identity blueprints in Microsoft Entra Agent ID. Microsoft Learn. https://learn.microsoft.com/en-us/entra/agent-id/agent-blueprint (S, via source file)
18. Microsoft Agent 365, now generally available, expands capabilities and integrations (May 1, 2026). Microsoft Security Blog. https://www.microsoft.com/en-us/security/blog/2026/05/01/microsoft-agent-365-now-generally-available-expands-capabilities-and-integrations/ (S)
19. auditLogRecordType enumeration (last updated October 6, 2026). Microsoft Graph v1.0 reference. https://learn.microsoft.com/en-us/graph/api/resources/security-auditlogrecordtype?view=graph-rest-1.0 (S)
20. Audit logs for Copilot and AI applications (August 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/audit-copilot (S)

# Editorial notes

- Course: Data Security and Compliance Professional (`data-security-compliance-professional`), unit 20 "Attack surface and an AI GRC agent". Videos: 6qQFkhrPtds (Copilot agents and Graph permissions: shadow IT 2.0, reference architecture, risk scoring, playbook), CdOrHNDx-m4 (Microsoft 365 governance debt: silent drift in SharePoint, Power Apps, Power Automate, AI), l9d4Wd7tsSI (AI GRC agent with Purview, Power Automate and Copilot Studio).
- Corrections to video l9d4Wd7tsSI, flagged in the text: (1) the service account "without MFA interruptions" is replaced with an app or agent identity with a certificate [1][8]; (2) a "built-in Purview connector" for audit search could not be verified in Microsoft documentation; the article uses the Graph audit log query API [7][8] and names the Office 365 Management Activity API [9]. Video 6qQFkhrPtds: its architecture is now backed by GA products (Entra Agent ID [3], Agent 365 [5][18]); "Global Secure Access in audit mode first" kept as the video's advice without product detail. Video CdOrHNDx-m4: no dated claims.
- The six-category risk score is adapted from the video; categories, point thresholds (20/25) and the worked example numbers are illustrative.
- Boundaries: Copilot DLP is unit 5, DSPM and Copilot audit record types are unit 18, Power Platform DLP depth is unit 4, permission inheritance and Copilot is unit 16. Only linked. Entra Permissions Management retirement added because older guides still recommend it.
- Agent 365 pricing: GA date and $15 from Microsoft's May 1, 2026 post [18]; $99 for E7, $15 standalone and the E5 prerequisite for information workers from Microsoft's licensing FAQ [5] (re-opened in Round B). The Redmondmag source was dropped. Copilot record type: `CopilotInteraction` in Purview [20]; not in the Graph enumeration [19] (see Round A log).
- Volatile: Agent ID preview features [3], Agent 365 pricing [5], audit query limits [8], agent flow billing [12]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Sources [1] to [18] opened today (WebFetch or Microsoft documentation source files on GitHub).
- Internal links: course page (3x), unit 19 (previous), units 4, 5, 7, 14, 16, 18; M365 Administration Professional article sharepoint-permission-audit; entities governance-risk-compliance, agent-id, agent-sponsor, agent-365, microsoft-graph-permissions, microsoft-purview-audit, copilot-studio, governance-debt, mirko-peters (all in data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4278. No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Agent 365 GA: opened Microsoft's Security Blog post of May 1, 2026 [19] ("General availability starts today for Agent 365"; "available in Microsoft 365 E7 or standalone at USD15 per user per month"). Added to the GA and price citations; $99 for E7 is not on [19] and stays with [6].
- Copilot audit record type: [21] (learn.microsoft.com, August 26, 2026) confirms record type and operation `CopilotInteraction` (Microsoft 365 Copilot, Cowork, Security Copilot). The Graph `auditLogRecordType` page [20] (October 6, 2026) has no Copilot interaction member (only CopilotSessionSharing, Dragon Copilot and Security Copilot agent identity values), so the article now says so and advises testing.
- Open: [20] lists the five record types in the question table in PascalCase (`SharePointSharingOperation`, `MIPLabel` ...), the table uses camelCase; JSON serialization casing not verified, test the query.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered before the first H2; SEO table, FAQ (7), course page (2x), previous unit link (19) checked; no next unit (final unit).
- Agent 365 pricing now rests on Microsoft only: re-opened the licensing FAQ [5] (E7 list price $99, standalone $15, E5 prerequisite for information workers). The Redmondmag source was removed and sources [7] to [21] renumbered to [6] to [20] (earlier log entries keep the old numbers).
- Record type casing (Round A open point) closed: the Create auditLogQuery source file in microsoftgraph/microsoft-graph-docs-contrib lists `recordTypeFilters` values in camelCase (`sharePointSharingOperation`, `mipLabel`, `sensitivityLabelAction`, `complianceDLPSharePoint`, `complianceDLPExchange`, `powerPlatformAdminDlp`, `sharePointAppPermissionOperation`), matching the table; the enum page uses PascalCase member names. One sentence added in Step 1. Word count 4337.
