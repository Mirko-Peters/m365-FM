# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Governance Framework: Where Control Really Sits (55 characters) |
| Meta description | A Copilot governance framework for leaders: which admin center controls what, who decides, how automation and audit logs prove it, also across tenants. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/ai-transformation-leader/ai-governance-framework/` |
| Main keyword | Copilot governance framework |
| Search intent | Strategic and practical: "We have Copilot and agents. Who in our organization governs what, in which admin centers, and how do we prove it to auditors and the board, also if we run several tenants?" Audience: CIOs, IT and security leaders, AI program owners, governance and risk leads |
| Secondary keywords | AI governance framework Microsoft 365, Copilot governance model, Copilot Control System, Copilot controls admin center, Copilot governance PowerShell, Copilot audit log Search-UnifiedAuditLog, AI governance decision rights RACI, multi-tenant Copilot governance hub and spoke, Copilot governance evidence |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3802 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Copilot governance framework Microsoft 365 leaders". Assessment based on the result titles and snippets plus the pages opened for this article.

| Page | Strengths | Gaps |
|---|---|---|
| microsoft.com Inside Track "Shaping AI management at Microsoft with Agent 365 and Copilot controls" (March 9, 2026) | how Microsoft's own IT splits control planes for Copilot and agents | Microsoft's internal view; no decision rights, evidence or multi-tenant advice for customers |
| learn.microsoft.com Copilot controls overview and "Secure and govern Microsoft Copilot: Foundational deployment guidance" | official pillars, license tiers, blueprint downloads | product map, not an operating model; leaves out who decides what |
| Vendor blogs (SysKit "Copilot governance", dev.to "Copilot Control System") | practical checklists | tool-led; little on automation as evidence or on tenant boundaries |
| Older Inside Track posts on governance of generative AI at Microsoft | early lessons | predate Agent 365 and current admin center controls |

**Gaps this article fills:** No ranking page gives leaders one framework that answers four questions together: where each Copilot control actually lives (it is spread over at least six admin surfaces), who has the decision rights, how scripted changes and audit exports turn governance into evidence, and how the model extends to several tenants. Detailed single-tenant agent controls and the multi-tenant admin tooling are covered in other m365.fm articles and only linked here.

---

# Copilot Governance Framework: Where Copilot Is Really Governed

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Copilot is not governed in one place. The Copilot settings page in the Microsoft 365 admin center decides who gets which Copilot features, but data protection lives in Microsoft Purview, oversharing fixes in SharePoint, agent controls in Agent 365 and the Power Platform admin center, and meeting behavior in Teams [1][2]. A workable Copilot governance framework therefore has four parts: a control map that names the owner of each surface, clear decision rights, change control that leaves a trail, and evidence you can export on demand. With several tenants, the same framework runs per tenant under one central standard.

> **Key takeaways**
> - Microsoft's own Copilot settings page says that "controls that open another service require the permissions for that service" [1]. Governance follows those services, not the menu.
> - Microsoft groups Copilot controls into three pillars: security and governance, management controls, and measurement and reporting [2].
> - Foundational controls come with E3-level licenses plus SharePoint Advanced Management, which is included with the Copilot license; optimized controls need E5-level licenses [2][9].
> - Audit evidence comes from Purview Audit. Search jobs cover at most 180 days, and exports stop at 50,000 rows with Audit (Standard) [6].
> - Many Copilot settings have no documented API. Where one exists, such as limited mode for Teams meetings, use it, because a script is easier to repeat and review than a click [10].
> - Multi-tenant configuration management with baselines and drift detection is in preview as of December 2026 [8].

> **About this unit:** This is unit 16 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit explains where Copilot is really governed and how leaders build a governance framework around it, also across several tenants. The previous unit covers [the EU AI Act](https://www.m365.fm/learn/course/ai-transformation-leader/eu-ai-act-compliance/); the next unit covers [when AI goes wrong](https://www.m365.fm/learn/course/ai-transformation-leader/ai-incident-response/).

## The admin center is a front door, not the whole house

The first unit video, "Stop Using the M365 Admin Center for Microsoft Copilot", calls the Microsoft 365 admin center "a toy" compared with PowerShell. Its argument: a graphical console is convenient for single changes, but it does not enforce policy in bulk, does not make changes repeatable, and does not by itself produce the forensic evidence an auditor wants. The video shows licensing inconsistencies found by script, argues that "automation counts as compliance", and uses audit log exports to reconstruct what happened in a real case.

The core point holds. Two parts need an update as of December 2026:

- **The admin center has grown.** Microsoft's own IT describes the Microsoft 365 admin center as "becoming the place where controls come together", with Agent 365 adding an agent registry and observability there [3][4]. It is more than a dashboard now. It is still not where every control lives.
- **Not everything can be scripted.** Microsoft documents Graph APIs for some Copilot settings, such as limited mode for Teams meetings [10], but many settings on the Copilot page have no documented API. A "PowerShell for everything" rule cannot be met. A "script where possible, record where not" rule can.

The second video, "The Multi Tenant Copilot Trap", argues that "there is no global AI admin center" and that cross-tenant identity does not unify governance. As of December 2026, the Microsoft 365 admin center offers multi-tenant configuration management in preview [8]. The video's advice, a hub-and-spoke model with rollout gates, remains sound, and we return to it below.

For leaders the conclusion is simple: do not ask "which admin center governs Copilot?" Ask "who owns each control, and how do we know it is set the way we decided?"

## Where Copilot is actually controlled

The Copilot settings page in the Microsoft 365 admin center sits under **Copilot > Settings** and groups settings into **User access**, **Data access**, **Copilot actions** and **Other settings** [1]. Microsoft recommends a least-privileged role such as **AI Administrator** to manage them; Global Reader can view but not change [1]. Several entries on that page only link out to other services: the Microsoft Purview portal, the Power Platform admin center, the Teams admin center, Cloud Policy in the Microsoft 365 Apps admin center and Edge policies [1].

Microsoft's security and governance pillar of Copilot controls names an even wider set: Purview (Information Protection, DLP, DSPM for AI, Audit, eDiscovery, Data Lifecycle Management, Insider Risk Management, Communication Compliance, Compliance Manager), SharePoint Advanced Management, SharePoint features such as restricted content discovery and restricted access control, the Microsoft 365 admin center, Defender for Cloud Apps, Teams and Microsoft 365 Groups [2].

Here is the control map leaders need. It shows what each surface decides and who should own it. The ownership column is our recommendation.

| Governance question | Where it is controlled | Typical owner |
|---|---|---|
| Who gets Copilot, Frontier features, web search, image generation | Microsoft 365 admin center, Copilot settings [1] | AI administrator, on behalf of the AI program |
| Which data Copilot can reach | SharePoint and OneDrive permissions; SharePoint Advanced Management with data access governance reports; restricted content discovery [2][11][14] | Content owners, SharePoint admin |
| What happens to sensitive data in prompts and answers | Purview sensitivity labels, DLP for Microsoft 365 Copilot, DSPM for AI [5] | Information protection or compliance team |
| How long prompts and responses are kept | Purview Data Lifecycle Management, "Microsoft Copilot Experiences" location [5] | Records management |
| What happened, who did it | Purview Audit, eDiscovery [5][6] | Security operations, compliance |
| Which agents exist, who owns them, are they risky | Agent registry (Agent 365) in the Microsoft 365 admin center; Entra for agent access [4] | Agent platform owner |
| What Copilot Studio agents may connect to and publish where | Power Platform admin center data policies [12] | Power Platform admin |
| How Copilot behaves in meetings | Teams admin center; limited mode through Microsoft Graph [1][10] | Teams service owner |
| Whether risky AI apps and sessions are detected | Defender for Cloud Apps, Insider Risk Management [2][5] | Security |

Nine questions, at least six admin surfaces, and as many potential owners. That is why "the admin center" alone cannot be the governance answer. It is the place where access is granted; most of the risk is managed elsewhere.

Microsoft's own IT runs "two complementary control planes": Agent 365 for agents and Copilot controls for Microsoft 365 Copilot [3]. It applies the same four concepts to both: security, governance, management and observability [3]. That split is a useful starting point for your own framework.

## The four parts of a Copilot governance framework

A framework is not a list of settings. It is the way decisions get made, carried out and checked. For Copilot we use four parts.

### 1. Control map and owners

Start with the table above, adapted to your tenant. For each row, name one accountable owner and one deputy. Write down the current setting, the intended setting and the reason. That is your baseline. Without it, nobody can say whether a later change was drift or a decision.

### 2. Decision rights

Most Copilot governance failures are decision failures, not configuration failures. A setting gets changed because an admin was asked in a chat, not because someone with authority decided. Use a simple decision rights table.

| Decision | Decides | Consulted | Informed |
|---|---|---|---|
| Enable a new Copilot feature (for example, Frontier or a new agent type) for all users | AI steering group | Security, DPO, works council where needed | Help desk, champions |
| Allow web search or third-party AI providers in Copilot | CISO with DPO | Legal, AI program | All users |
| Approve an agent for organization-wide publishing | Agent platform owner | Data owner of the knowledge sources | Requesting team |
| Change retention for Copilot interactions | Records manager | Legal, DPO | Security operations |
| Pause Copilot or an agent during an incident | CISO or incident lead | AI program | Leadership |
| Exceptions to the standard for one tenant or business unit | Central governance board | Local IT lead | All tenant admins |

Our table, adapt it to your organization. The pause decision connects to unit 17 on [AI incidents](https://www.m365.fm/learn/course/ai-transformation-leader/ai-incident-response/).

### 3. Change control that leaves a trail

The first video's strongest argument is that automation is a form of compliance. A script that sets a policy can be reviewed, versioned and run again. A click in a console is hard to prove later. Purview Audit does record admin activities related to Copilot, such as **UpdateTenantSettings** [7], but the record shows that something changed, not why.

A practical rule set:

- **Script what has an API.** Microsoft Graph documents a get and update method for Copilot limited mode in Teams meetings, applied to an Entra group [10]. Store such scripts in a repository with reviews.
- **Record what has no API.** For settings only available in the admin center, use a change ticket with screenshot, approver and date.
- **Review the trail monthly.** Export Copilot admin events from the audit log and compare them with approved changes [6][7].
- **Prefer group-based scoping.** Settings applied to Entra groups, like limited mode [10], are easier to review than lists of individual users.

The principle: every change to a Copilot control should be traceable to a decision in the decision rights table.

### 4. Evidence on demand

Auditors, the board and regulators will ask for proof. The evidence base for Copilot is Purview.

**What is captured.** Purview Audit records user interactions with Microsoft Copilot, Cowork and other AI apps, with the **CopilotInteraction** record type for Microsoft-built Copilots. Records show who interacted, when and where, plus the files and sites accessed and their sensitivity labels [7]. Prompts and responses themselves are stored in user mailboxes and found with eDiscovery [5].

**How to get it out.** Microsoft documents three ways to search the audit log: the Purview portal, the **Search-UnifiedAuditLog** cmdlet in Exchange Online PowerShell, and the Office 365 Management Activity API. For programmatic downloads, Microsoft says to "use the Office 365 Management Activity API instead of a PowerShell script" [6].

**The limits leaders should know** [6]:

| Limit | Value |
|---|---|
| Maximum date range per search | 180 days |
| Export rows | up to 50,000 with Audit (Standard), up to 1,000,000 with Audit (Premium) |
| Parallel search jobs per user | 10 |
| Typical delay for core services | 60 to 90 minutes, not guaranteed |
| Broad searches in large tenants | can take up to 48 hours |

**How long it is kept.** Audit (Standard) retains records for 180 days. Audit (Premium) keeps Exchange, SharePoint, OneDrive and Entra records for one year and other records for 180 days by default. Longer retention needs E5-level licenses or add-ons and an audit log retention policy; ten years needs a separate add-on [9].

The governance implication: if you need Copilot evidence for more than six months, the decision must be made in advance. You cannot recover expired audit records. A large tenant also needs automated, scheduled exports, because a manual search capped at 50,000 rows will not cover a busy quarter.

## Foundational and optimized: what your licenses allow

Microsoft defines two levels for Copilot security and governance controls [2]:

- **Foundational:** controls in the Microsoft 365 admin center, SharePoint Advanced Management and Microsoft Purview with an A3/E3/G3 license.
- **Optimized:** controls in Microsoft Purview and Microsoft Defender for Cloud Apps with an A5/E5/G5 license.

SharePoint Advanced Management is "included with your Microsoft Copilot license" [11]. Microsoft's foundational blueprint has three pillars: remediate oversharing, set up guardrails, meet regulations [11].

For leaders, the licensing question is a governance question. If your organization has E3 plus Copilot, you can fix oversharing and set basic Purview controls, but some detection and longer audit retention need E5-level features [2][9]. Decide which risks you accept at the foundational level and write that decision down. Unit 8 on [data quality and governance](https://www.m365.fm/learn/course/ai-transformation-leader/ai-data-governance/) covers the SharePoint side in depth.

## Agents need their own lane

Copilot settings and agent governance overlap but are not the same. Microsoft's IT says agents "can run continuously, trigger processes automatically, and touch systems across organizational boundaries" and treats them as advanced workloads [3].

The agent lane in the framework has three surfaces:

1. **Agent 365 registry** in the Microsoft 365 admin center. It lists agents from Microsoft, partners and your own teams, with owner, usage and risk signals from Defender, Entra and Purview. Admins can review and approve agents before publishing and block risky ones [4].
2. **Power Platform admin center** for Copilot Studio. Data policies are enforced for all tenants, the old exemption for agents is no longer supported, and policies can block unauthenticated agents, specific channels and HTTP calls [12].
3. **Microsoft Entra**, which "controls what each agent can access" [4].

This article does not repeat the detail. The unit on [stopping agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/) covers Agent 365 and Copilot Studio governance, and the unit on [running Copilot agents](https://www.m365.fm/learn/course/ai-transformation-leader/ai-agent-operations/) covers daily operations. The framework point is ownership: one named agent platform owner who sits in the decision rights table next to the AI administrator.

## Governing Copilot across several tenants

Groups with several Microsoft 365 tenants face a structural problem. Copilot settings, Purview policies and agent registries are configured tenant by tenant. The second video calls separate, unaligned tenants "sovereign AI islands" and shows why manual per-tenant governance turns into drift.

### What Microsoft offers now

Multi-tenant configuration management in the Microsoft 365 admin center lets administrators "define, deploy, monitor, and maintain a desired configuration across the tenants they administer" [8]. It works with baselines, snapshots, a comparison of two tenants at a time, and drift review with a **Fix drifts** action [8]. Prerequisites: delegated access through GDAP, a tenant relationship through Microsoft Entra Tenant Governance (or Partner Center for partners), and the fine-grained permissions for each setting in the baseline [8]. As of December 2026, Microsoft labels the whole capability as preview [8].

Two warnings from the documentation matter for leaders. Delegated access "doesn't automatically provide permission to manage every configuration setting", and "fixing drift changes configuration in the governed tenant" [8]. Tooling does not replace the decision about what the baseline should be.

### The hub-and-spoke operating model

The video's recommendation fits the framework above:

- **Hub:** the central governance board owns the standard. That is the control map, the decision rights and the evidence requirements, written once.
- **Spokes:** each tenant's IT team applies the standard and fixes local gaps. Local exceptions go back to the hub.
- **Rollout gates:** a tenant expands Copilot only when it meets the hub's minimums. The video names audit logging, oversharing scans and label coverage.
- **Shared metrics:** every tenant reports the same few numbers, so the hub can compare.

The admin course article on [agent governance across tenants](https://www.m365.fm/learn/course/m365-administration-professional/agent-governance-multi-tenant/) explains the All tenants view, roles, baselines and cross-tenant agents in detail. For a leader, the takeaway is: decide the standard centrally, let the tool check it, and keep exceptions visible.

## Worked example: answering the board's three questions

A retail group with two tenants (headquarters and a recently acquired company) has 4,000 Copilot users. After a press report on AI data leaks, the audit committee asks three questions. Here is how the framework answers them.

**Question 1: "Who decided that Copilot may search the web?"**

The control map shows that web search is a Copilot setting under **Data access** in the admin center [1]. The decision rights table names the CISO and DPO as deciders. The change log holds the ticket from March with both approvals. The monthly audit export shows the **UpdateTenantSettings** event on that date and no other change since [7]. Answer given in one page.

**Question 2: "Can Copilot show payroll data to the wrong people?"**

Copilot only surfaces organizational data the user can at least view [13]. The SharePoint admin shows the oversharing review on the HR sites, done with the data access governance reports of SharePoint Advanced Management [11][14]. The compliance team shows the sensitivity label on payroll files and the DLP policy for the Microsoft 365 Copilot location that blocks processing of labeled files [5]. Open item: the acquired tenant has not finished its oversharing review. Under the rollout gate, its Copilot expansion is on hold.

**Question 3: "Could we reconstruct an incident from six months ago?"**

Both tenants run Audit (Standard), so records older than 180 days are gone [9]. The committee approves the E5 eDiscovery and Audit add-on for the 300 users in finance and HR and a one-year audit log retention policy for them, plus a weekly automated export to the security data store. The decision is logged with cost and owner.

Total effort: two days of preparation, because the control map and decision rights already existed. Without them, the same questions would have triggered weeks of searching.

## Common mistakes

- **Equating "Copilot settings" with "Copilot governance".** The settings page covers access to features. Data, retention, evidence and agents live elsewhere [1][2].
- **No named owner per surface.** When Purview, SharePoint and Teams each have different admins and no shared table, gaps go unnoticed.
- **Changes by chat request.** A setting changed without a decision cannot be defended later, even if the audit log shows it [7].
- **Assuming the audit log keeps everything.** Default retention is 180 days for Audit (Standard) [9].
- **Manual exports in a large tenant.** 50,000 rows per export and a 180-day search range run out fast [6].
- **Scripting purism.** Waiting for an API before governing a setting leaves it ungoverned. Record the change and move on.
- **Treating preview tooling as the governance model.** Multi-tenant baselines are preview as of December 2026 [8]. The standard must exist without them.
- **Mixing agent and Copilot governance in one queue.** Agents behave differently and need their own owner [3][4].

## Limits and licensing as of December 2026

- **Copilot settings page:** managed with roles such as AI Administrator; some controls require the permissions of the linked service [1].
- **Security and governance controls:** foundational with A3/E3/G3 plus SharePoint Advanced Management; optimized with A5/E5/G5 [2]. SharePoint Advanced Management is included with the Microsoft Copilot license [11].
- **Purview Audit:** Copilot and Microsoft AI app activity is included in Audit (Standard). Logs for non-Microsoft AI apps are billed pay-as-you-go and kept 180 days [7]. Retention beyond 180 days requires E5-level licenses or the E5 eDiscovery and Audit add-on; ten years requires a separate add-on; up to 50 retention policies per organization [9].
- **Audit search:** 180-day range, 50,000 export rows (Standard) or 1,000,000 (Premium) [6].
- **Graph APIs for Copilot settings:** available for some settings such as limited mode; not for the whole settings page [1][10].
- **Agent 365:** generally available for the commercial segment, licensed per user, with Microsoft E5 described as the best prerequisite [4].
- **Data access governance reports:** SharePoint admin center > **Reports** > **Data access governance**; the full set needs SharePoint Advanced Management, while E5 tenants without it get only activity reports, capped at 10,000 sites [14].
- **Copilot Studio data policies:** enforced for all tenants; managed in the Power Platform admin center [12].
- **Multi-tenant configuration management:** preview; needs GDAP, a Tenant Governance or Partner Center relationship, and per-setting permissions [8].

## FAQ

### Where is Microsoft 365 Copilot governed?

In several places. Feature access is in the Microsoft 365 admin center under Copilot > Settings [1]. Data protection, retention, audit and compliance are in Microsoft Purview [5]. Oversharing is fixed in SharePoint with SharePoint Advanced Management [11]. Agents are governed in Agent 365 and, for Copilot Studio, in the Power Platform admin center [4][12].

### What is the Copilot Control System?

It is the name Microsoft used for its set of Copilot controls; current Microsoft Learn pages simply say "Copilot controls". Microsoft Learn describes three pillars: security and governance, management controls, and measurement and reporting [2]. Microsoft's own IT calls it "a fabric of controls, insights, and guardrails" rather than a single product [3].

### Do I need PowerShell to govern Copilot?

Not for everything, but it helps. Scripts make changes repeatable and reviewable. Microsoft documents Search-UnifiedAuditLog for audit searches and the Office 365 Management Activity API for programmatic downloads [6]. Some Copilot settings have a Graph API, such as limited mode [10]; many do not [1].

### How long are Copilot audit logs kept?

180 days with Audit (Standard). Longer retention needs a retention policy and E5-level licenses or add-ons, up to ten years with a separate add-on [9].

### What license do I need for Copilot governance?

Foundational controls work with A3/E3/G3 plus SharePoint Advanced Management, which comes with the Copilot license. Optimized controls in Purview and Defender for Cloud Apps need A5/E5/G5 [2][11].

### Is there a global admin center for Copilot across tenants?

Partly. The Microsoft 365 admin center offers multi-tenant configuration management with baselines and drift detection, in preview as of December 2026 [8]. Copilot settings and Purview policies are still configured per tenant, so you need a central standard and local execution.

### Who should own Copilot governance?

No single admin. Use a governance board or AI steering group for decisions, named owners per admin surface, and an agent platform owner. The decision rights table in this article is a starting point.

## Conclusion and next steps

Copilot governance is real when three things are true: every control has an owner, every change traces back to a decision, and every claim can be backed by an export. The admin center is where Copilot is switched on. The framework is how you keep it under control.

Next steps:

1. Build your control map with the nine questions above and name an owner and deputy for each.
2. Agree the decision rights table with your AI steering group and publish it.
3. Ask IT for the current audit retention and an automated export of Copilot interactions and admin events.
4. Move scriptable settings into a reviewed repository; log the rest through change tickets.
5. If you run several tenants, write the hub standard first, then decide whether to pilot the multi-tenant preview.
6. Continue with unit 17 on [when AI goes wrong](https://www.m365.fm/learn/course/ai-transformation-leader/ai-incident-response/), where this evidence base becomes the starting point of an investigation.

The full course outline is on the **[AI Transformation Leader course page](https://www.m365.fm/learn/course/ai-transformation-leader/)**. For background terms, see the m365.fm entries on the [Copilot Control System](https://www.m365.fm/entity/copilot-control-system/), [Agent 365](https://www.m365.fm/entity/agent-365/), [Microsoft Purview Audit](https://www.m365.fm/entity/microsoft-purview-audit/) and [hub-and-spoke governance](https://www.m365.fm/entity/hub-and-spoke-governance/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page where available.

1. Manage Microsoft Copilot settings in the Microsoft 365 admin center (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-page (S)
2. Copilot controls: security and governance (last updated September 9, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/copilot-control-system/security-governance (S)
3. Shaping AI management at Microsoft with Agent 365 and Copilot controls (March 9, 2026). Microsoft Inside Track, Jason Kellington. https://www.microsoft.com/insidetrack/blog/shaping-ai-management-at-microsoft-with-agent-365-and-copilot-controls (S)
4. Overview of Microsoft Agent 365 (last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-agent-365/overview (S)
5. Microsoft Purview capabilities for Microsoft 365 Copilot and agents. Microsoft Learn. https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
6. Search the audit log (last updated June 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/audit-search (S)
7. Audit logs for Copilot and AI applications. Microsoft Learn. https://learn.microsoft.com/en-us/purview/audit-copilot (S)
8. Multi-tenant configuration management in the Microsoft 365 admin center (preview; last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/multi-tenant/configure-multi-tenant (S)
9. Manage audit log retention policies (last updated June 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/audit-log-retention-policies (S)
10. copilotAdminLimitedMode resource type (last updated August 8, 2025). Microsoft Learn, Microsoft Graph. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/api/admin-settings/resources/copilotadminlimitedmode (S)
11. Secure and govern Microsoft Copilot: Foundational deployment guidance (last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/secure-govern-copilot-foundational-deployment-guidance (S)
12. Configure data policies for agents (last checked December 4, 2026). Microsoft Learn, Copilot Studio. https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention (S)
13. Data, privacy, and security for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/plan/microsoft-365-copilot-privacy (S)
14. Data access governance reports, SharePoint Advanced Management (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/data-access-governance-reports (S)

# Editorial notes

- Course: AI Transformation Leader (`ai-transformation-leader`), unit 16 "Control beyond the admin center". Videos: 3FP6g4Q-Kjk "Stop Using the M365 Admin Center for Microsoft Copilot" ("admin center is a toy" overstated now that Agent 365 and Copilot controls consolidate there [3][4]; "PowerShell for everything" not possible, many settings have no API [1][10]); CXbapDxGRmE "The Multi Tenant Copilot Trap Mastering Global AI Governance" ("no global AI admin center" partly outdated since the multi-tenant configuration management preview [8]; hub-and-spoke and rollout gates still valid).
- Boundaries: EU AI Act duties in unit 15; agent sprawl and Agent 365 detail in unit 13; daily agent operations in unit 20; incident response in unit 17; SharePoint data governance in unit 8. Multi-tenant tooling detail lives in the admin course article `agent-governance-multi-tenant` (linked as a live related article, not repeated).
- Our recommendation, not from a source: four-part framework, control map ownership column, decision rights table, change control rules, worked example (illustrative company and numbers).
- Open points: (a) The three audit search methods are quoted from [6]; the Graph Audit Log Query API is not mentioned there and is left out. (b) Graph API version of limited mode: reference page opened is under the beta path. (c) Data access governance reports page could not be opened (WebFetch budget); oversharing tooling is cited from [2] and [11] only. (d) Rollout gate examples (audit logging, oversharing scans, label coverage) come from the video summary, not a Microsoft source.
- Volatile: preview status of multi-tenant configuration management; Agent 365 licensing; audit retention licensing; content of the Copilot settings page.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the English video summaries of 3FP6g4Q-Kjk and CXbapDxGRmE and the Microsoft Learn and Inside Track pages listed above.
- Internal links checked against repo data: course page and unit slugs from artikel-slugs.txt; entities copilot-control-system, agent-365, microsoft-purview-audit, hub-and-spoke-governance, mirko-peters in data/entities.json; admin course article URL given as a live related article in the task.

### Round A: fact check 2026-12-04

- Multi-tenant configuration management [8] reopened: still preview, no GA date; prerequisites, Fix drifts and both warnings confirmed. "Since November 2026" was not supported by the page and was changed to "As of December 2026".
- Audit search limits [6] reopened and confirmed (180 days, 50,000 / 1,000,000 rows, 10 jobs, 60 to 90 minutes, up to 48 hours, Management Activity API advice).
- Opened the data access governance reports page and added it as [14] (control map, worked example, limits). Open point (c) closed.
- Agent 365 facts [4] consistent with units 13 to 15. Still open: rollout-gate examples come only from the video; limited mode Graph API version.
- Word count (`wc -w`, H1 to end of conclusion): 3793.

### Round B: critic/SEO/expert 2026-12-04

- Short answer answers the intent; meta title 55, description 151 characters; 7 FAQs; course page 2x; prev (unit 15) and next (unit 17) links correct.
- H3 "What changed in late 2026" renamed to "What Microsoft offers now" (Round A removed the unsupported November date; the heading still implied it).
- FAQ on the Copilot Control System now notes that current Microsoft Learn pages say "Copilot controls", matching the article body and [2].
- Word count (`wc -w`, H1 to end of conclusion): 3802.
