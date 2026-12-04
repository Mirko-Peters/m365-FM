# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Studio Guide: Agents, Agent Flows and Licensing (55 characters) |
| Meta description | Copilot Studio for makers and admins: grounding, agent flows, approvals, autonomous agents, ALM and Copilot Credits licensing. Free course guide. (146 characters) |
| Slug | `/learn/course/power-platform-advanced/copilot-studio-guide/` (published URL: https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-guide/; English only). Course page: https://www.m365.fm/learn/course/power-platform-advanced/ |
| Main keyword | Copilot Studio (variants: Copilot Studio agents, Copilot Studio guide, Copilot Studio agent flows) |
| Secondary keywords | Copilot Credits, Copilot Studio licensing, pay-as-you-go, AI Builder credits retirement, AI form fill assistance, smart paste, Link to Microsoft Fabric, on-premises data gateway, real-time knowledge connectors, grounding, generative orchestration, SharePoint lists as knowledge, data policies for agents, request for information action, multistage approvals, AI approvals, agent flows vs Power Automate, Workflows agent, Copilot Studio workflows, harness, event triggers, autonomous agents, GitHub Actions for Power Platform, connection references, environment variables, custom connectors, Planner connector, Planner agent |
| Search intent | Informational and practical ("how do I build and run this, and what does it cost"). Secondary: commercial investigation (Copilot Studio pricing, agent flows vs Power Automate licensing) and training intent (free Power Platform course with certificate). Audience: Power Platform makers, solution architects and Power Platform admins who already know apps, flows and Dataverse |
| Target word count | 9,000 to 12,000 words (longest competitor found: about 4,000 words). Actual H1 to end of "Conclusion and first steps" (`wc -w`): see review log |
| Language version | US English (`en-US`). New article, no German version yet: self-referencing canonical, no hreflang pair |

# Competitive analysis (google.com SERP, December 2026)

Analyzed on December 4, 2026: English results for "Copilot Studio guide 2026 build agents beginners tutorial", plus the Microsoft Learn pages that rank for "Copilot Studio licensing", "agent flows" and "request for information Copilot Studio". NEURONwriter was not used. Word counts are estimates of the main text.

| Page (URL) | approx. words | Strengths | Gaps |
|---|---|---|---|
| datacamp.com/tutorial/microsoft-copilot-studio (March 16, 2026) | 3,500 to 4,000 | clear beginner path, IT helpdesk example, mentions the $200 pack and pay-as-you-go | no per-action credit rates, no request for information, no multistage approvals, no autonomous triggers in depth, no ALM, no SharePoint lists, no gateway |
| docs.it.tamu.edu/m365/copilot/beginners-guide | about 30 visible | ranks for the query | content is behind a university sign-in |
| learn.microsoft.com/microsoft-copilot-studio/requirements-messages-management | reference | official credit rate table, enforcement at 125% | a reference table, no decision help, no cost examples |
| learn.microsoft.com/microsoft-copilot-studio/flows-overview and flows-request-for-information | reference | official steps and limits | one feature per page; no comparison with Power Automate licensing or the Workflows agent |
| m365.fm blog posts on Copilot Studio pricing, agent flows and gateways (own site) | varies | own content, practical | narrower; this guide links to them instead of competing |

**Questions people ask (from the pages above, Microsoft FAQ sections and comments on the course videos):** How much does Copilot Studio cost? What is a Copilot Credit? Are messages and Copilot Credits the same? Is Copilot Studio included with Microsoft 365 Copilot? What happens to AI Builder credits? Should I use agent flows or Power Automate? What is the Workflows agent? How do I connect Copilot Studio to an on-premises SQL Server? Can Copilot Studio use SharePoint lists? How do I stop a Copilot Studio agent from hallucinating? How do I build an approval with AI? What is an autonomous agent? How do I deploy agents with GitHub Actions? Can an agent create Planner tasks?

**How this article beats the competition:** No ranking page connects the maker steps with the cost model and the admin controls. The DataCamp tutorial explains the studio but stops before agent flows, human review, autonomous triggers and ALM. Microsoft Learn has every fact, but spread over dozens of pages with no comparison. This guide follows units 11 to 20 of the free m365.fm course, gives stable paths and checklists, shows credit calculations with the official rates, flags course videos that use old names ("messages", "AI data entry agent", "Power Platform Data Gateway") and marks volatile facts "as of December 2026". Every product claim cites a page checked on December 4, 2026.

---

# Copilot Studio Guide: AI Builder, Agent Flows, Autonomous Agents and ALM (Power Platform Advanced, Part 2)

*Updated: December 2026 · Reading time: about 45 minutes (quick start: short answer, "Key takeaways" and the 30-day plan in the conclusion)*

> **Short answer:** Copilot Studio is Microsoft's low-code tool for building agents and the automations they call. An agent answers from knowledge you ground it in, such as SharePoint, Dataverse or a database, and acts through tools, such as connectors and agent flows. Usage is billed in Copilot Credits: $200 per month buys a pack of 25,000 credits, and pay-as-you-go costs $0.01 per credit as of December 2026. Use for users with a Microsoft 365 Copilot license is not charged when the agent runs under that user's identity. Autonomous runs are always charged [1][2][3].

> **Key takeaways**
> - "Messages" are gone. Since September 1, 2025 the billing unit is the Copilot Credit. Pack sizes and the pay-as-you-go rate did not change [1].
> - AI Builder still works, but its credits are retiring. Seeded and add-on AI Builder credits reached end of life on November 1, 2026 (existing credits run until contract end). After that, AI Builder features draw on Copilot Credits [6].
> - Agent flows cost 13 Copilot Credits per 100 actions. A flow called by an agent while a Microsoft 365 Copilot licensed user chats is free; event-triggered and autonomous runs are not [2][24].
> - Converting a Power Automate cloud flow to an agent flow is one-way, because the billing changes [24].
> - The request for information action pauses an agent flow and asks a person for data in Outlook. The first answer wins [23].
> - Multistage and AI approvals are still in preview and do not support ALM: you rebuild them after import [25].
> - Event triggers make agents autonomous, but they run with the maker's credentials. Treat that as a security decision, not a setting [28].
> - Use solutions, environment variables and connection references from day one. GitHub Actions for Power Platform can then move the same tested artifact from dev to production [30][31].

> **About the course:** This guide is the second written companion to **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with 20 learning units, short explainer videos, a final test and a certificate from M365.FM. It covers units 11 to 20. Units 1 to 10 (platform overview, Power Fx, app types, Power Pages, Dataverse, security, governance, reliable flows and Adaptive Cards) are in the [Microsoft Power Platform guide](https://www.m365.fm/learn/course/power-platform-advanced/microsoft-power-platform-guide/). The course is our own program. It is not a Microsoft certification and is not linked to any Microsoft exam.

## Table of contents

1. [How to use this guide](#how-to-use-this-guide)
2. [Copilot Credits in five minutes](#copilot-credits-in-five-minutes)
3. [Unit 11: AI Builder and AI data entry](#unit-11-ai-builder-and-ai-data-entry)
4. [Unit 12: Connect business data](#unit-12-connect-business-data)
5. [Unit 13: Copilot Studio basics](#unit-13-copilot-studio-basics)
6. [Unit 14: Agent knowledge and governance](#unit-14-agent-knowledge-and-governance)
7. [Unit 15: Request for information actions](#unit-15-request-for-information-actions)
8. [Unit 16: Approvals with agents](#unit-16-approvals-with-agents)
9. [Unit 17: Agent flows or Power Automate?](#unit-17-agent-flows-or-power-automate)
10. [Unit 18: Autonomous agents](#unit-18-autonomous-agents)
11. [Unit 19: ALM and custom connectors](#unit-19-alm-and-custom-connectors)
12. [Unit 20: Automate Planner with an agent](#unit-20-automate-planner-with-an-agent)
13. [Three worked examples](#three-worked-examples)
14. [Common mistakes and how to avoid them](#common-mistakes-and-how-to-avoid-them)
15. [Limits and honest critique](#limits-and-honest-critique)
16. [Glossary: Copilot Studio terms](#glossary-copilot-studio-terms)
17. [FAQ: Copilot Studio](#faq-copilot-studio)
18. [Conclusion and first steps](#conclusion-and-first-steps)

## How to use this guide

The ten units follow the path of a real project. Units 11 and 12 bring AI and business data into the platform you already know. Units 13 and 14 build and ground a first agent and put guardrails around it. Units 15 to 17 add people and processes: human input, approvals and the choice between agent flows and Power Automate. Units 18 to 20 move to agents that act on their own, ship them through ALM and finish with a complete Planner agent.

Each unit section starts with the course videos for that unit, embedded on this page. The text adds what a video cannot: current menu paths, limits, the cost model and the facts that changed after recording. Where a video uses an old name or an old price, the text says so.

You need the first half of the course. Dataverse tables, security roles, environment strategy and data policies are explained in the [Microsoft Power Platform guide](https://www.m365.fm/learn/course/power-platform-advanced/microsoft-power-platform-guide/). Its unit on reliable flows (error handling, run-after, retries) applies to every agent flow below. If you are new to Copilot itself, the sister course [Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/) covers the user side, including Agent Builder and SharePoint agents.

A word on names. Copilot Studio changes fast. In late 2026 the studio has a new default experience built on "harnesses", a Workflows page and a classic experience for agents built the older way [15][16]. Most course videos were recorded in the classic experience. The steps still work there. Where the new experience matters, this guide says so.

## Copilot Credits in five minutes

Almost every unit below touches cost. So start here.

**What a credit is.** "Copilot Credits are the unit that measures agent usage" [2]. Licenses and packs give your tenant a pool of credits. Each agent feature consumes a fixed number.

**The rate table as of December 2026** (standard harness, excluding bring-your-own-model setups) [2]:

| Agent feature | Copilot Credits | Microsoft 365 Copilot licensed user |
|---|---|---|
| Classic answer | 1 | No charge |
| Generative answer | 2 | No charge |
| Agent action | 5 | No charge |
| Tenant graph grounding for messages | 10 | No charge |
| Agent flow actions, per 100 actions | 13 | No charge |
| Text and generative AI tools (basic), per 10 responses | 1 | No charge |
| Text and generative AI tools (standard), per 10 responses | 15 | No charge |
| Text and generative AI tools (premium) | 10 per 1,000 tokens | No charge |
| Content processing tools, per page | 8 | No charge |

**How you buy them** [1][3]:

- **Prepaid capacity pack:** $200 per month (billed annually) for 25,000 Copilot Credits. Unused credits expire at month end.
- **Pay-as-you-go:** $0.01 per credit, billed monthly through an Azure subscription linked by a billing policy.
- **Copilot Credit Pre-Purchase Plan:** a one-year prepaid pool of commit units, each worth 100 credits, with discounts from 5% to 20% by volume.
- **Copilot Studio user license:** free, assigned in the Microsoft 365 admin center. You need a tenant prepaid credit pack before you can get it.

**The licensed-user rule.** Business-to-employee use of Copilot Studio agents is included in the Microsoft 365 Copilot license when the user is licensed and the agent runs under that user's identity. For agent flows, this applies only to runs started by the "When an agent calls the flow" trigger during that user's interaction. "Autonomous runs, other triggers" and agents on the Microsoft Copilot harness are charged [2]. Agents built in Copilot Studio for Teams environments don't consume credits at all [4].

**When credits run out.** Enforcement starts at 125% of prepaid capacity. Blocked agents stop answering, even mid-conversation. Environments on pay-as-you-go keep running, and the overage is billed. Agent flow enforcement is separate: only new flow runs are blocked [2].

**About the videos.** Several course videos still say "messages" or "message-based billing". Read that as Copilot Credits. Microsoft states that the quantity per pack and the pay-as-you-go rate did not change with the rename [1]. Our blog post [Copilot Studio pricing guide](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-pricing-guide-credits/) has more scenarios.

## Unit 11: AI Builder and AI data entry

This unit covers two ways to put AI into apps and flows without writing a model: AI Builder and the AI form fill features in model-driven apps.

The first video, "AI Builder for Beginners: Automate Tasks Without Coding" (13 minutes), explains prebuilt versus custom models, document processing and prediction, and what it costs. Its pricing chapter quotes an AI Builder add-on of "about one million credits for around $500 per month". That add-on is no longer sold to new customers (see below), so skip the budgeting part. The second video, "Stop Manual Data Entry! PowerApps AI Data Entry Agent" (23 minutes), demonstrates filling a form from pasted text and uploaded files. Microsoft Learn does not use the name "AI data entry agent". The features are called AI form fill assistance, smart paste and Files [8].

### What AI Builder is

AI Builder is "a Microsoft Power Platform feature for creating and using AI models that optimize business processes" in Power Apps and Power Automate [5]. Two kinds of models exist [5]:

| Model kind | What it does | Typical use |
|---|---|---|
| Prebuilt | Ready for common scenarios, no training | Read receipts, invoices, ID documents, extract text from images |
| Custom | Trained on your data; training is automatic | Read your own form layout, classify your text categories, predict an outcome |

The video's simple rule is sound: start from the task, not from the model. If a prebuilt model reads your invoice, use it. Train a custom document processing model only when your layout is unusual, for example a supplier that puts the due date in the footer.

Some AI Builder features are still in preview, and availability differs by region. Admins can enable or disable preview features in the Power Platform admin center [5]. Check region availability before you promise a feature to a team outside the US.

### The AI Builder credit change

This is the most important update since the video was recorded. As of December 2026 [6]:

| Date | What changed |
|---|---|
| November 1, 2025 | End of sale for AI Builder capacity add-ons for new customers |
| November 1, 2026 | End of life for AI Builder capacity add-ons and seeded credits; seeded customers get no new seeded credits with future premium licenses |
| After November 1, 2026 | Existing add-on and seeded credits stay usable until the license or contract term ends |

AI Builder features "consume AI Builder credits first, then fall back to Copilot Credits if those are exhausted or unavailable. If neither is available, usage is blocked" [6]. There is no automatic conversion of AI Builder credits. Customers with add-ons must turn off auto-renew themselves [6]. The features themselves are not retired: "AI Builder features continue to be supported in all contexts, funded by Copilot Credits" [6].

One inconsistency to know about: the Power Automate license page still lists 5,000 AI Builder credits per month for Premium, Process and Hosted Process licenses [7]. Read that as the legacy entitlement that runs until your contract ends.

**Admin checklist for the credit change**

- [ ] Find out whether your tenant has AI Builder add-ons or only seeded credits.
- [ ] Note the contract end date. That is the day AI Builder starts to draw Copilot Credits.
- [ ] Turn off auto-renew for AI Builder add-ons if you plan to move to Copilot Credits [6].
- [ ] Assign Copilot Credits (prepaid or pay-as-you-go) to the environments that run AI Builder models.
- [ ] List the flows that run document processing at volume. Content processing costs 8 credits per page in Copilot Studio [2]. Use your own run history to estimate pages per month.

### AI form fill assistance in model-driven apps

The second video's "data entry agent" is a set of Copilot features in model-driven apps [8]:

| Feature | What it does | Status as of December 2026 |
|---|---|---|
| Form fill suggestions | Suggests values based on app usage and existing data | Part of AI form fill assistance |
| Smart paste | Fills fields from text you copied | Preview |
| Files | Fills fields from an uploaded file (.txt, .docx, .csv, .pdf, .png, .jpg, .jpeg, .bmp) | Part of the form fill assist toolbar |
| Form fill with agents in Microsoft Copilot | Fills a main form from Copilot Chat | Preview, rolling out by region |

Status differs by product. The feature is generally available in Dynamics 365 apps and a "production ready preview" in Power Apps [8].

**Prerequisites and setup** [8]:

1. The app runs with the modern, refreshed look.
2. An admin turns on at least one AI form fill assistance setting. The new location is **Copilot** > **Settings** > **Power Apps** > **Data entry** in the Power Platform admin center (rolling out). The older switches under **Environment** > **Settings** > **Product** > **Features** are moving. Makers can also set them per app in the app designer.
3. The column has "Allow form fill assistance" enabled.
4. Users have a Power Apps premium license (for Power Apps) or a Dynamics 365 enterprise or premium license. Without it, the feature is hidden.

**Limits that matter in practice** [8]:

- Main forms and quick create forms only. Field types: text, numeric, choice and date (lookup only in Copilot Chat).
- Fields with column security are not supported.
- Files with sensitivity labels are not supported.
- Suggestions apply to the open tab and are not saved until the user accepts them.

The last point is the safety net. The user stays responsible for every value. Train users to read each suggestion before they select **Accept all suggestions**. The video's warning still holds: the AI follows your schema. If a column is called "Territory ID V3", do not expect good suggestions. Clean display names and descriptions first.

For a hands-on starting point, see our post on [building your first AI Builder app](https://www.m365.fm/community/u/mirko-p/blog/from-zero-to-mvp-building-your-first-ai-builder-app-in-minutes/).

## Unit 12: Connect business data

Agents and apps are only as useful as the data they can reach. This unit covers two paths: Dataverse and Dynamics 365 data into Microsoft Fabric, and on-premises data through the on-premises data gateway.

The first video, "Stop Exporting Dynamics 365 to Excel! Use Microsoft Fabric" (22 minutes), opens with a short conference promotion. Skip to the part about daily Excel exports and embedded Power BI. Its argument is still valid: every export creates a private copy that drifts. The second video, "How to Connect Copilot to SQL Server: Power Platform Data Gateway" (21 minutes), shows SQL data as knowledge and SQL actions as tools. Two notes: the product's official name is "on-premises data gateway", and the current Learn list of real-time knowledge connectors names Azure SQL, not on-premises SQL Server (details below).

### Path 1: Link Dataverse to Microsoft Fabric

Link to Microsoft Fabric "makes Dynamics 365 and Power Apps data available in Microsoft OneLake" without exports, ETL pipelines or partner tools [9]. Dataverse creates shortcuts into OneLake, and Fabric gets a lakehouse, a SQL endpoint and a Power BI dataset. Changes flow in automatically [9].

**How it works under the hood** [9]:

- Dataverse keeps an optimized replica in Delta Parquet format in Dataverse storage. Operational workloads are not affected.
- The replica stays in the environment's region. You need no storage account or Synapse workspace.
- It uses Dataverse database storage. Check environment storage capacity in the Power Platform admin center after you enable it.

**Steps** [9]:

1. In Power Apps (make.powerapps.com), open the environment.
2. Go to the **Link data** page and select **+ New link** > **Fabric link**. Or, from **Tables**, select **Analyze** > **Analyze in Fabric**.
3. All nonsystem tables with **Track changes** enabled are added. Add more later from **Manage tables**.
4. Open the generated lakehouse in Fabric and build reports or semantic models on top.

**Limits as of December 2026:** one environment links to a single Fabric workspace. Multiple links per environment are planned, not available [9]. Link to Fabric also works for Dynamics 365 finance and operations apps [9].

**When to use it.** Use the Fabric link when the question is analytical: trends, totals, history across many tables. Keep live, record-level questions in the app or in an agent that queries Dataverse directly. A sales manager wants today's pipeline in the app, not a dashboard refresh from last night.

### Path 2: The on-premises data gateway

The gateway is "a locally installed Windows client application that acts as a bridge" between on-premises data sources and Microsoft cloud services. It "requires no inbound ports", only outbound connections [10]. The traffic goes out to Azure Relay [11].

**Which services use it** (as listed on Learn): Azure Analysis Services, Azure Data Factory, Azure Logic Apps, Microsoft Fabric, Power Apps, Power Automate and Power BI [10]. Copilot Studio is not on that list. In practice an agent reaches on-premises data through a Power Platform connector or an agent flow that uses a gateway connection. Test this path in your tenant before you design around it.

**Gateway types** [10]:

| Type | Use it when |
|---|---|
| On-premises data gateway (standard) | Several users and services share connections to several sources |
| Personal mode | One Power BI author, not shared, Power BI only |
| Virtual network (VNet) data gateway | The source sits in an Azure virtual network; Microsoft-managed, no install |

**Admin checklist for a production gateway** [10][11]:

- [ ] Install on a server close to the data source, not on a laptop.
- [ ] Build a cluster. A cluster supports up to 10 members; services fail over to the next member.
- [ ] Store the recovery key in your password vault. You need it to restore, migrate or add members.
- [ ] Add at least two gateway admins.
- [ ] Run the Windows service with a valid Windows account. It cannot run under a Microsoft Entra ID account.
- [ ] Patch monthly. Microsoft releases an update every month and supports only the last six releases.
- [ ] Watch the limit of 1,000 data sources per cluster.

### Real-time knowledge connectors

Copilot Studio can also use Power Platform connectors as knowledge without copying the data. As of December 2026 this feature is in preview [12]. Listed connectors include Salesforce, ServiceNow, Azure SQL, Azure AI Search, SharePoint, Dataverse, Dynamics 365, Snowflake, Databricks, Zendesk, Confluence (Cloud only), Oracle Database, SAP OData and Google Sheets [12].

Two properties make this attractive for governance [12]:

- "Microsoft only indexes metadata, such as table names and column names, and there's no data movement between systems."
- "All runtime calls are authenticated using the authentication tokens of the users, so access controls configured in the source system are retained at runtime."

**The read and write split from the video.** The SQL video separates reading (knowledge) from writing (actions with confirmation). Keep that pattern. Give knowledge a read-only connection. Put writes into a tool or agent flow with explicit parameters, validation and a confirmation step. Use a separate SQL login with write rights only on the tables the tool needs. Our post [How to connect Copilot Studio to SQL Server using the data gateway](https://www.m365.fm/community/u/mirko-p/blog/how-to-connect-copilot-studio-to-sql-server-using-the-power-platform-data-gateway/) walks through it.

## Unit 13: Copilot Studio basics

This unit builds the first real agent and grounds it in a document so it stops guessing.

The first video, "Microsoft Copilot Studio: Build AI Agents Without Coding" (14 minutes), is the most current video in this half of the course. It explains agents, workflows and agent flows, the harness, Copilot Credits and the trial limit, and it matches the documentation as of December 2026. The second video, "Stop Your Copilot Studio Bot From Hallucinating: Grounding Guide" (19 minutes), grounds an agent in an expenses policy, sets a persona and runs a closed pilot. Its steps work in the classic experience. Setting names have changed slightly; see the table below.

### What Copilot Studio is, and what it is not

Copilot Studio is not the Copilot inside Word or Outlook. It is the workshop where you build agents that can appear in Teams, Microsoft 365 Copilot, SharePoint, a website or other channels. It grew out of Power Virtual Agents, so older tutorials show the same idea with an older engine.

In late 2026 everything you build "runs on a harness". A harness is "a runtime" that decides "when to call the model, what components to send it" and which tools to call [15]. There are three [15]:

| Harness | Best for | How it behaves | Billing |
|---|---|---|---|
| Microsoft Copilot | Complex, multi-step business processes, file work | "Reasons through a goal on its own, step by step"; retries and finds alternative paths | Copilot Credits, usage-based |
| Customer Conversation | Customer-facing chat and voice | Multi-agent, escalates to a human representative | Copilot Credits, usage-based |
| Standard | Rule-based agents and structured conversations | "Follows the topics and rules you define" | Standard harness licensing |

The standard harness is what the course videos call "Copilot Studio". To open it, select the three dots at the bottom of the side bar and then **Open classic experience**. This applies only to your current session; there is no tenant-wide default. New standard harness agents start from **Other ways to build** on the home page [16].

**Which harness for which unit?** Units 13 to 20 use the standard harness, because topics, agent flows, request for information and multistage approvals are documented there. Pick the Microsoft Copilot harness when the agent has to reason through longer tasks across several tools and files [15].

### Licenses you need to build and publish

| Situation | Can build and test | Can publish | Source |
|---|---|---|---|
| Trial license | Yes | No | [1] |
| Copilot Studio user license (free, needs a tenant credit pack) | Yes | Yes | [1] |
| Microsoft 365 Copilot license assigned | Yes | Yes | [4] |
| Copilot Studio for Teams (Teams environment) | Yes | Yes, to Teams; no credit consumption | [4] |

The first video's warning is worth repeating: a trial lets you build all weekend and then blocks the final publish. Check licenses before you promise a go-live date.

### Build a first agent in ten steps

This is the expenses-policy agent from the grounding video, written as stable steps.

1. Open Copilot Studio in a development environment, not the default environment (see Unit 19).
2. Create a new agent. Give it a name users will recognize, for example "Expenses Helper".
3. Write instructions in plain sentences: role, audience, tone, what it must not do. Example: "You answer questions about the travel and expenses policy for employees. Answer only from the expenses policy. If the policy does not cover the question, say so and link the finance contact page."
4. Add knowledge. Upload the policy document or add the SharePoint location that holds it.
5. Write a clear description for each knowledge source. Generative orchestration uses descriptions to choose sources [13].
6. Turn off **Allow ungrounded responses** in the **Knowledge** section of the **Generative AI** settings [13].
7. Decide on web search. **Use information from the web** searches "all public websites indexed by Bing". Turn it off for a policy agent [13].
8. Add three to five conversation starters that match real questions.
9. Test with the three-variation method from the video: ask each question in three different ways and compare the answers and citations.
10. Publish to a closed pilot group first, then widen.

### Grounding settings and what they do

| Setting | Where | What it does | Recommendation |
|---|---|---|---|
| Allow ungrounded responses | Generative AI > Knowledge | When off, "the agent blocks any response generated in a turn where it didn't use a knowledge source or tool" [13] | Off for policy, HR and finance agents |
| Use information from the web | Generative AI settings and Overview > Knowledge | Adds Bing web results in parallel [13] | Off unless the agent is meant to search the web |
| Tenant graph grounding with semantic search | Generative AI settings | Better SharePoint retrieval; "comes at an extra cost"; needs Microsoft 365 Copilot in the tenant and "Authenticate with Microsoft" [13] | On for SharePoint-heavy agents if budget allows |
| Content moderation | Agent, topic and prompt level | Default is High; topic level wins at runtime [13] | Keep High for employee-facing agents |
| Official source | Knowledge page | Marks a source as official; "isn't compatible" with generative orchestration [13] | Only for classic orchestration agents |

**About the video:** it calls the second setting "restricting critical topics to your sources". In the current settings, the closest switch is **Allow ungrounded responses**. Topics can still restrict a generative answers node to selected sources.

### Testing and channel surprises

The grounding video makes a point many makers learn the hard way: test-pane success is misleading. The test pane runs with your identity and your permissions. In Teams or SharePoint the agent runs as the user. A SharePoint source the maker can read may return "no response" for a user without Read access [17]. Our post [Copilot Studio SharePoint knowledge works for the maker but not for users](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-sharepoint-knowledge-works-for-maker-not-users/) covers the usual causes.

**Pilot checklist before you widen access**

- [ ] Ten real user questions tested by two non-makers, in the target channel.
- [ ] Every answer has a citation, or a clear "the policy doesn't say".
- [ ] Ungrounded responses off; web search decision documented.
- [ ] Owner and backup owner named.
- [ ] Cost estimate written down: who is licensed for Microsoft 365 Copilot and who is not.
- [ ] Analytics checked after the first week.

If you are still choosing between tools, read our comparison [Copilot Agent Builder vs Copilot Studio](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-vs-copilot-studio-which-to-choose/). Agent Builder is covered from the user side in [Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/).

## Unit 14: Agent knowledge and governance

This unit has two sides. Makers add structured knowledge from SharePoint lists. IT decides which agents may exist, where, and with which connectors.

The first video, "Stop Migrating Data! Use SharePoint Lists with Copilot Studio" (21 minutes), argues against copying list data into Dataverse just to use it in an agent. Its main idea holds. Three numbers in it are outdated (see the correction below). The second video, "Microsoft Copilot Studio: Agent Governance & Strategy for IT" (59 minutes), is a long strategy session. No summary or transcript of it was available for this guide, so this section relies on the Microsoft documentation and does not quote the video.

### SharePoint lists as knowledge

Many teams keep reference data in lists: holidays, product codes, office contacts. Copilot Studio can use them directly [17].

**Steps** [17]:

1. Open the agent and select **Add knowledge** (from **Overview**, **Knowledge** or the properties of a generative answers node).
2. In the **Upload file** section, select **SharePoint**.
3. Select **Browse items** to pick a list, or paste a list URL.
4. Select **Confirm selection**.
5. Enter a name and a detailed description. The description helps generative orchestration pick the right list.
6. Select **Add to agent**.

**What the documentation says as of December 2026** [17]:

- You can select up to 10 lists at a time, and Microsoft recommends no more than 10 lists per agent.
- Lists with more than 35,000 rows affect quality and latency.
- Selected lists "are ingested into Dataverse and indexed to improve search results". Each list becomes its own knowledge item.
- Users need at least Read permission on the list. Otherwise the agent returns "no response".
- Restricted SharePoint Search blocks SharePoint as a source.

**Correction to the video:** it speaks of up to 15 lists, the 5,000-item view threshold and "no migration to Dataverse". The current documentation says 10 lists per selection (10 per agent recommended), quality drops above 35,000 rows, and lists are ingested into Dataverse for indexing [17]. Permissions still follow the list.

**When to move to Dataverse anyway.** The video's "connect first, migrate later" rule is good advice. Move when you need relationships between tables, row-level security beyond list permissions, more than a few tens of thousands of rows, or transactional writes from several apps. The [Microsoft Power Platform guide](https://www.m365.fm/learn/course/power-platform-advanced/microsoft-power-platform-guide/) compares lists, Dataverse and Dataverse for Teams in detail.

### Other knowledge limits worth knowing

| Item | Limit as of December 2026 | Source |
|---|---|---|
| Knowledge sources per agent | 500 across all types | [14] |
| SharePoint file size for generative answers | Under 7 MB without a Microsoft 365 Copilot license in the tenant; up to 200 MB with it and tenant graph grounding | [14] |
| Uploaded file size | 512 MB per file | [14] |
| Public websites with generative orchestration | 25 | [13] |
| SharePoint URLs with generative orchestration | 25 | [13] |
| Knowledge source filtering | An internal model filters sources when there are more than 25 | [13] |

The 7 MB limit surprises many teams. A 40-page policy PDF with images can pass it. Split large files, or plan the license.

### Governance: the admin side

A maker can build an agent in an afternoon. IT's job is to make sure that agent sits in the right environment, uses approved connectors and has an owner. Four layers do that.

**Layer 1: Environments and zones.** Microsoft's Copilot Studio guidance uses three zones [19]:

| Zone | Who builds | Controls |
|---|---|---|
| 1: Citizen development | Anyone, with Agent Builder and SharePoint agents | Read-only, private, only Microsoft 365 and Power Platform connectors |
| 2: Partnered development | IT-approved makers in Copilot Studio | Admin-approved environments, IT approval to publish, ALM pipelines |
| 3: Professional development | Pro developers with Copilot Studio or Foundry | Strongest controls, standard ALM, Purview |

**Layer 2: Data policies for agents.** These are the Power Platform data loss prevention policies, extended to agents. Go to **Security** > **Data and privacy** > **Data policy** in the Power Platform admin center [18]. You need tenant admin or Environment Admin rights. Since early 2025 enforcement applies to all tenants, and the old exemption "is no longer supported" [18].

Copilot Studio adds its own connectors you can classify as Business, Non-business or Blocked [18]:

| Connector in the data policy | Blocking it means |
|---|---|
| Chat without Microsoft Entra ID authentication in Copilot Studio | Agents must require user sign-in |
| HTTP | No raw HTTP calls (endpoint filtering possible) |
| Skills with Copilot Studio | No Azure Bot Service skills |
| Direct Line, Teams + Microsoft 365, SharePoint, Facebook, WhatsApp, Omnichannel channels | No publishing to that channel |
| Microsoft Copilot Studio | No event triggers or automated evaluations with authenticated accounts |
| Application Insights in Copilot Studio | No telemetry export to Application Insights |

For knowledge, you allow or deny endpoints for SharePoint, public websites and HTTP under **Configure connector** > **Connector endpoints** [18]. Violations show up to makers in real time, and the **Publish** button is disabled until the agent complies [18].

**Layer 3: Agent inventory.** In the Microsoft 365 admin center, **Agents** > **All agents** lets admins block, delete, restore, reassign owners and approve publishing to the organization's store [22]. Agent 365 adds an agent registry with owner, usage and risk, cost tracking in Copilot Credits, and the option to block a risky agent immediately [20]. As of December 2026, Agent 365 is included with Microsoft 365 E7 and available as an add-on for E5, A5 and Business Premium [21].

**Layer 4: Identity.** Microsoft Entra Agent ID gives agents their own identities, with Conditional Access and logging [21]. Extending Entra security features to agents requires Agent 365 [21].

**A starter data policy for Copilot Studio (zone 2 environments)**

- [ ] Block "Chat without Microsoft Entra ID authentication" in all environments except a named public-site environment.
- [ ] Block HTTP, or allow it only with endpoint filtering to approved hosts.
- [ ] Block the Facebook and WhatsApp channels unless there is an approved customer scenario.
- [ ] Put Microsoft 365, Dataverse and approved line-of-business connectors in Business.
- [ ] Block the "Microsoft Copilot Studio" connector in the default environment, so event triggers only run where you planned them (Unit 18).
- [ ] Review the policy every quarter; new connectors arrive in the default group.

Use a tenant-scope policy for the baseline and environment-scope policies for exceptions [18]. Keep exceptions in writing, with an owner and an end date.

## Unit 15: Request for information actions

Automation fails quietly when it trusts bad input. The request for information action (RFI) lets an agent flow stop and ask a person.

The two videos in this unit, "Stop AI Chaos: Master the RFI Action in Microsoft Copilot Studio" and "Stop Breaking Co-Pilot Studio: Mastering RFI Actions", are two edits of the same episode (both 20 minutes, same chapters). Watch one. They use a visitor-access example and the phrase "human firewall". The concept is accurate. Steps and limits come from the documentation below.

### What the action does

The request for information action lets an agent flow "pause execution", "collect input from designated human reviewers before proceeding" and use that input in later steps [23]. As of December 2026, "all requests are currently sent via Outlook only" [23]. The reviewer fills in the fields in the email and selects **Submit**.

### Add an RFI step

1. In Copilot Studio, go to **Flows** (or **Workflows**) and open an agent flow, or create one with **New agent flow** and a trigger [23][24].
2. In the designer, select **Insert a new action** > **Human review** > **Request for information** [23].
3. Fill in **Title** (the email subject), **Message** (the note to the reviewer) and **Assigned to** (reviewer email addresses).
4. Select **Add an input** for each value you need. Name inputs without spaces (see known issue below).
5. Use the outputs as dynamic content in the next steps.
6. Save, publish and select **Test**.

**Input types** [23]: Text (with optional single-select or multi-select dropdowns), Yes/No, Email, Number and Date. Any input can be optional and can have placeholder text.

### Limits you must design around

| Limit (as of December 2026) | Design consequence |
|---|---|
| "The response from the first person to respond is used in the flow. Subsequent responses aren't processed." [23] | Do not assign a group when you need a specific person's answer. Use one accountable reviewer. |
| Requests "can't be sent to users outside of your tenant" [23] | Suppliers and customers need another channel, such as a form. |
| Outlook only [23] | Reviewers who live in Teams may miss it. Add a Teams notification step that points to the email. |
| Outputs may appear wrapped in `{{ }}` [23] | Name inputs without spaces. |
| No timeout is documented on the page [23] | Build your own reminder or escalation branch and test what happens when nobody answers. |

The documentation does not state licensing for RFI. Because it runs inside an agent flow, each run counts toward agent flow actions [24].

### RFI or AI prompt?

The videos frame it well: prompts interpret, RFIs verify.

| Use an AI prompt when | Use RFI when |
|---|---|
| Text is messy but the meaning is clear | A fact is missing and only a person knows it |
| A wrong guess costs little | A wrong value creates real cost (access, money, compliance) |
| You can validate the result automatically | Someone must take responsibility for the value |

**The AI plus RFI loop.** Let a prompt extract and check the data first. Route only incomplete or suspicious cases to RFI. Log the reviewer's answer in Dataverse with the flow run ID. This gives you an audit trail of who confirmed what, and it keeps humans out of the routine cases.

**Example: visitor access.** A visitor request arrives by email. A prompt extracts the name, company, date and host. If the host's email or the visit date is missing, the flow sends an RFI to the host with two inputs, `VisitDate` (Date) and `NeedsParking` (Yes/No). Only then does it create the badge record. Without RFI, the flow either fails or guesses.

## Unit 16: Approvals with agents

Approvals are where automation meets accountability. This unit builds a multistage approval with an AI stage, a manager stage and a conditional admin stage.

Both videos, "Build an AI-Powered Approval System in Microsoft Copilot Studio" and "AI Agent Flows: Automate Approvals in Microsoft Copilot Studio", are again two edits of one episode (both 21 minutes). They build an expense approval where an AI stage reviews the claim, the requester's manager approves, and claims of 150 or more go to an admin. The design is sound. Two things changed or need care: the feature is still in preview, and file handling has limits the video does not mention (below).

### What multistage approvals are

Multistage approvals "combine human and AI reviews to make approval decisions based on given instructions, documents, and images" and are available only in agent flows [25]. As of December 2026 they are in preview. "Preview features aren't meant for production use" [25].

Building blocks [25]:

| Block | What it does |
|---|---|
| Manual stage | People decide. Type "First to respond" or "Everyone must approve" |
| AI stage | The model returns Approve or Reject "with clear rationale based on your instructions" |
| Condition | Between stages: approve, reject, route or skip stages based on criteria |

Approvers respond in the Teams Approvals app, Outlook or the Power Automate portal [25].

### Build the expense approval

1. Create an agent flow with a trigger, for example when a row is added to an Expense Claims table in Dataverse.
2. Select **+** between nodes > **Add an action** > **Human review** > **Run a multistage approval** > **Set up the approval** [25].
3. Select **Create** > **AI stage**. Write instructions: "Approve if the receipt total matches the claimed amount, the date is within the last 60 days and the category is allowed by the travel policy. Otherwise reject and name the rule that failed."
4. Type **/** or select **Add content** to pass the claim fields and the receipt. Upload sample inputs, pick the model and select **Test** [25].
5. Add a **Manual stage** for the requester's manager. Use a step before the approval that looks up the manager (for example, the Office 365 Users connector) and pass the email into **Assigned to**.
6. Add a **Condition** after the manager stage: if the amount is 150 or more, route to an admin stage; otherwise finish.
7. Add a final **Manual stage** for the admin.
8. After the approval, write the outcome, the AI rationale and the approvers to the Dataverse row.
9. Test with at least five claims: clean, wrong amount, old date, missing receipt and exactly 150.

### Known limits (preview, as of December 2026)

- AI stage file inputs must be base64. If a connector does not return base64, convert with the Power Fx `string` function on the file [25].
- "File attachments aren't currently supported" [25].
- Do not assign the same approver to several stages; "doing so causes the flow to fail" [25].
- Responders from a different environment may cause failures [25].
- **ALM isn't supported.** Imported flows must recreate the multistage approval. Sharing isn't supported either [25].
- Without enough Copilot Credits in the environment, "your approval stalls and doesn't proceed" [25].
- The AI stage may return "Analysis failed" when instructions contradict each other or information is missing [25].

The video's "fixing the Dataverse file trigger" chapter is a workaround for the file handling above. If your files live in a Dataverse file column, download the content in a separate step and pass it as base64.

### Where AI must not decide alone

Microsoft is clear: "exercise care when implementing them for highly sensitive approvals such as financial transactions, legal decisions, personnel actions, or compliance-critical processes. For these scenarios, ensure that human approval stages are reached in the flow so that humans remain in ultimate control of important decisions" [25].

Practical rule for this course: an AI stage may reject with a reason or pass to a human. It should not be the final approver for money, people or legal commitments. Our post [AI-driven multi-stage approvals](https://www.m365.fm/community/u/mirko-p/blog/speed-up-your-business-the-power-of-ai-driven-multi-stage-approvals/) shows more patterns.

**Approval design checklist**

- [ ] Every path ends with a human for money, HR or legal decisions.
- [ ] AI instructions name the exact rules and the reason format.
- [ ] Unclear AI results go to a human stage, not to "approve" [25].
- [ ] No approver appears in two stages.
- [ ] Outcome, rationale and approver are stored with the record.
- [ ] You have a rebuild note for test and production, because ALM does not carry the approval [25].

## Unit 17: Agent flows or Power Automate?

By late 2026 a maker can automate the same process in four places: a Power Automate cloud flow, a Copilot Studio agent flow, a Copilot Studio workflow on the Microsoft Copilot harness, or the Workflows agent in Microsoft Copilot. This unit sorts them by purpose and cost.

The first video, "Power Automate vs Agent Flows: Stop Overpaying for Licensing" (20 minutes), compares per-user licensing with agent flow billing and works through cost per run. It says "message-based billing". Read that as Copilot Credits [1]. It also says agent flows "include premium connectors by default". The current agent flows page does not state that, so confirm it in the licensing guide before you build a budget on it. The second video, "Workflows Agent vs Power Automate: Which One Should You Use?" (29 minutes), tests the Workflows agent on five use cases. It was recorded when the agent was in the Frontier program, and it still is as of December 2026 [27]. Its "100-second window" for external actions is not in the documentation I checked; treat it as the video's observation.

### The four options side by side

| | Power Automate cloud flow | Agent flow (Copilot Studio, standard harness) | Workflow (Copilot Studio, Microsoft Copilot harness) | Workflows agent in Microsoft Copilot |
|---|---|---|---|---|
| Built in | Power Automate | Copilot Studio | Copilot Studio Workflows page | Copilot Chat, by describing the task |
| Behavior | Deterministic | Deterministic: "The same input always produces the same output" [24] | Consistent sequence, but results can vary when AI actions run [26] | AI-generated workflow from natural language [27] |
| Connectors | Standard, premium, custom (by license) [7] | Microsoft 365, third-party, custom [24] | Microsoft 365, third-party, custom [26] | Limited Microsoft 365 set only; no custom or non-Microsoft [27] |
| Human in the loop | Approvals | Approvals, multistage approvals, RFI [24][25][23] | Request information and other human actions [26] | Approvals connector [27] |
| Billing | Per user (Premium) or per flow (Process) [7] | Copilot Credits: 13 per 100 actions [2] | Copilot Studio capacity per action [26] | Frontier program; see licensing note below |
| Status (December 2026) | GA | GA | Documented, new | Frontier (early access) |

### What Power Automate costs, in license terms

Power Automate Premium is the user license "for all users" that need premium and desktop automation. Power Automate Process is a capacity license for one cloud flow or machine; it lets the flow "use premium and custom connectors, no matter what license the owning or triggering user has" [7]. "The premium connectors entitlement is needed to add a premium connector to a cloud flow and trigger it" [7]. Microsoft 365 licenses include a limited set of Power Automate capabilities [7]. Learn does not list prices; check the Power Automate pricing page for your agreement.

The first video's warning is real. One premium connector in a flow that 20 managers trigger can mean 20 premium licenses, or one Process license for that flow.

### What agent flows cost

- Each executed action consumes capacity: 13 Copilot Credits per 100 actions [2].
- Run from a topic: one classic answer plus the flow actions. Run by generative orchestration: one autonomous action plus the flow actions [24].
- Test runs consume nothing [24].
- "When an agent calls the flow" during a Microsoft 365 Copilot licensed user's chat: no charge [2].
- Event triggers and runs started from Power Automate: charged, and blocked when credits run out, even for licensed users [24].
- Usage shows in the Power Platform admin center under **Licensing** > **Copilot Studio** (**Agent flow actions**) [24].

**Converting a cloud flow.** Open the flow in Power Automate, select **Edit**, change the plan to **Copilot Studio**, save and confirm. The flow must be in a solution, and the environment needs Copilot Studio capacity. "Conversion is a one-way operation. You can't reverse it because the flow's billing changes" [24]. Cloud flows cannot be converted to the new workflow format [24].

**A hidden reason to convert.** Cloud flows triggered by Copilot Studio agents consume Power Platform requests: 250,000 per tenant every 24 hours on a standard subscription, a limit that does not grow when you buy more Copilot Studio packs. Converting the flow to an agent flow moves it to Copilot Credits instead [14].

### A cost comparison you can repeat

Take a flow with 40 actions per run that runs 2,000 times a month and uses one premium connector. Triggered by a Dataverse event, not by an agent.

- **As an agent flow:** 40 × 2,000 = 80,000 actions. 80,000 / 100 × 13 = 10,400 Copilot Credits. At pay-as-you-go $0.01, that is $104 per month [2][3]. In a prepaid pack, it uses 42% of one 25,000-credit pack.
- **As a cloud flow:** one Process license for the flow, or Premium for every user who owns or triggers it [7]. Compare with your price list.

The math changes with volume. A 200-action flow running 50,000 times a month costs 1,300,000 credits ($13,000 at pay-as-you-go). At that scale a Process license is usually cheaper. Run the numbers for each flow; do not convert a whole tenant on principle. Our post [Copilot Studio agent flows vs Power Automate cloud flows](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-flows-vs-power-automate-cloud-flows/) has more examples.

### The Workflows agent

The Workflows agent is "an agent in Microsoft Copilot that helps you automate work across Microsoft 365 using natural language" [27]. Open Copilot, select **Agents** and choose **Workflows Agent (Frontier)** [27].

What to know as of December 2026 [27]:

- You must be part of the Frontier program. Frontier features may change.
- Supported: Outlook, Teams, SharePoint list items, Planner (list my tasks), Approvals, Office 365 Users, Microsoft Copilot, Dataverse AI Prompt, plus Recurrence and AI actions.
- Workflows can't be shared, run only in English and can't use custom or non-Microsoft connectors.
- It may pick the wrong SharePoint site or Teams channel when names are ambiguous.
- Workflows live in a special "Microsoft Copilot workflows environment" in your tenant's region. Admins see them in Power Platform admin center inventory. That environment's DLP "is managed by default and isn't affected by your tenant's data policies".
- Admins control access in the Microsoft 365 admin center under **Copilot** > **Settings** > **Agents** and **Copilot** > **Agents**.

The page does not clearly state which license the Workflows agent needs beyond the Frontier program. The video's "message-based usage" claim could not be confirmed. Plan it as a personal productivity tool, not as a platform for shared business processes.

### Decision rules

1. **Personal, Microsoft 365 only, low risk** (remind me, summarize my mail into Planner): Workflows agent, if your tenant allows Frontier.
2. **Called by an agent during a licensed user's chat**: agent flow. It is free for that user [2].
3. **Event-driven, low to medium volume, premium connector, few users**: agent flow, after a cost check.
4. **High volume, many actions, existing Process license, desktop flows**: Power Automate.
5. **Reasoning across files and tools, results may vary**: Copilot Studio workflow on the Microsoft Copilot harness [15][26].

**Refactoring plan from the second video, in short:** keep stable high-volume cloud flows, move agent-called and approval-heavy flows to agent flows, retire flows nobody owns. Document each decision with the cost estimate.

## Unit 18: Autonomous agents

An autonomous agent acts without waiting for a user prompt. That changes cost, security and accountability.

The first video, "AI Agents vs. Power Automate: The Real Difference Explained" (24 minutes), explains goals, tools and dynamic decisions versus fixed sequences, and it ends with a hybrid model: "agents think, flows act". That model matches Microsoft's own split between agents and deterministic agent flows [24]. The second video, "Build an Autonomous AI Agent in Microsoft Copilot Studio" (24 minutes), builds an agent that reads an Excel request-for-information file from email, answers each row and mails the file back. It starts the agent from a Power Automate flow. In current Copilot Studio you can also start the agent with an event trigger directly (below).

### What makes an agent autonomous

"Autonomous agents in Microsoft Copilot Studio can act without waiting for a user prompt. They use the instructions, tools, and safeguards you define" [29]. The mechanism is the event trigger: "Unlike topic triggers, which require input from a user, event triggers allow an agent to act autonomously in response to the specified event" [28].

Examples of triggers [28]: an item created in SharePoint, a file created in OneDrive, a task completed in Planner, a recurrence (time passed), or a Dataverse row added, modified or deleted. The trigger sends a payload. The agent follows its instructions and the payload to choose tools and topics. Event triggers require generative orchestration [28].

### The security fact you must know

"Event triggers can only use the agent maker's credentials for authentication." These credentials "might allow users of an agent to use the agent to access data and systems" [28]. Copilot Studio warns you before you publish an agent with authenticated triggers [28].

This means: if you build a trigger with your own account, the agent can act with your rights. Use a dedicated service account with least privilege for production triggers, and never your admin account.

Other cautions from the same page [28]:

- "Trigger payloads can potentially contain sensitive information that an agent can output in other locations through actions."
- Frequent or endless recurrences can cause throttling.
- Triggers need solution-aware cloud flow sharing turned on in the environment.
- Admins can block triggers with data policies (block the "Microsoft Copilot Studio" connector, Unit 14) [18].

### Cost of autonomy

Each trigger payload "is processed like a message from a user" and counts toward Copilot Credits. Agent flows called during a trigger response use standard rates "even for users with a Microsoft 365 Copilot license" [28]. A recurrence every 10 minutes is 4,320 runs in a 30-day month. If each run uses one generative answer (2 credits) and one agent action (5 credits), that is 30,240 credits, more than one pack, before any flow actions [2]. Start with the slowest schedule that works.

### Design guardrails from Microsoft's guidance

Microsoft's guidance says: "Design autonomy around explicit permissions, decision boundaries, and human oversight" [29]. Its recommendations, turned into a checklist [29]:

- [ ] **Scope:** one task or domain, and a written line where the agent's authority ends.
- [ ] **Data:** accurate, relevant data and rules ("garbage in, garbage out").
- [ ] **Staged rollout:** test in a sandbox, then deploy in stages while monitoring.
- [ ] **Human oversight:** approval or confirmation before sensitive actions (Units 15 and 16).
- [ ] **Least privilege:** only the permissions the agent needs.
- [ ] **Input authenticity:** verify the triggering event is genuine, for example check the sender of an email.
- [ ] **Platform limits:** "Don't rely on instructions... to prevent unauthorized actions." Enforce limits in the platform.
- [ ] **Logging:** log triggers, decisions and actions, and alert on unusual access.

### The Excel RFI agent, rebuilt

The second video's pattern still works and shows the hybrid model well:

1. **Trigger:** a flow (or event trigger) fires when an email with an Excel attachment arrives in a shared mailbox. It filters for the subject and checks the sender domain.
2. **Stage:** the flow saves the file to a SharePoint library and keeps the file ID and the message ID.
3. **Hand-off:** the flow calls the agent with a short, structured instruction: "Answer the RFI in file X; reply to message Y."
4. **Reason:** the agent reads each row of a named table and answers from approved knowledge (internal documents only; web search off).
5. **Act:** an agent flow writes the answers back to the table and replies to the original email with the file.
6. **Guardrail:** if the table is missing or a row cannot be answered, the flow sends a clear failure message and an RFI to the owner (Unit 15).

Two lessons from the video's scaling chapter: use named Excel tables, not ranges, and batch row updates. Updating hundreds of rows one by one is slow and burns flow actions.

Our step-by-step post [Build an autonomous agent with Copilot Studio triggers](https://www.m365.fm/community/u/mirko-p/blog/build-autonomous-agent-copilot-studio-triggers-step-by-step/) goes deeper into trigger setup.

## Unit 19: ALM and custom connectors

Most broken deployments in the Power Platform have the same causes: missing connection references, hard-coded URLs and personal accounts. This unit fixes them with solutions, GitHub Actions and well-built custom connectors.

The first video, "Master Power Platform ALM with GitHub Actions: A Complete Guide" (23 minutes), opens with a conference announcement; skip the first minute. It covers the four pillars (source, build, test, deploy), service principals, environment secrets and environment variables. It is current. The second video, "Why Custom API Connectors Are Killing Your AI Strategy" (78 minutes), is an opinion piece. It argues that point-to-point custom connectors become technical debt and that Dataverse is turning into a context layer for AI. Treat its cost and percentage figures as the speaker's estimates, not measured data.

### The ALM rules for agents and flows

Microsoft's Copilot Studio ALM guidance, as of December 2026 [31]:

- Use at least three environments: development, test and production. Production is a production-type environment; development and test are sandboxes. Apply Managed Environments to test and production.
- Work only in solutions, with a custom publisher and prefix. Set a custom solution as your preferred solution.
- "Use environment variables for environment-specific settings, and connection references for environment-specific connections and credentials." For secrets, use the secret type backed by Azure Key Vault.
- "Export and deploy solutions as managed, unless you're setting up a development environment."
- "Promote the same tested artifact through every stage. Don't rebuild or edit the agent between test and production."
- Don't customize outside a development environment.

### What does not travel with a solution

This list saves hours of debugging. These settings must be configured in each target environment [31]:

- Application Insights settings
- Manual authentication settings
- Direct Line and web channel security
- Deployed channels, including Teams and Microsoft Copilot
- Sharing with makers and users
- The connections that connection references bind to

Add multistage approvals to this list: ALM isn't supported for them, so you recreate them after import [25]. Other known import issues: topic comments aren't exported, the agent icon may be missing, and a topic name with a period blocks export [31].

### Deployment options

| Option | Setup effort [31] | Good for |
|---|---|---|
| Pipelines in Power Platform | Low | Most maker teams; deploys as a service principal |
| GitHub Actions for Power Platform | Moderate (GitHub setup and scripts) | Teams already on GitHub; multi-environment |
| Azure DevOps (Power Platform Build Tools) | High | Full ALM control, enterprise release processes |

Note: the Copilot Studio CLI does not yet support service principal deployment from CI/CD, so use pipelines or Build Tools for unattended deployments [31].

### GitHub Actions for Power Platform

GitHub Actions for Power Platform are actions for "building, testing, packaging, releasing, and deploying apps, automation, bots, and other components" [30]. They can import and export solutions, deploy to downstream environments, provision or remove environments and run the solution checker [30].

**Prerequisites** [30]:

- A Dataverse environment with a database. Environments without a database are not supported.
- A GitHub account. The actions are free; GitHub includes 2,000 free action minutes per month.
- A connection secret for each target environment.
- Windows or Linux runners.

**Authentication** [30]: username and password (no multifactor authentication support) or a service principal with a client secret (supports MFA). Use the service principal. Register an app in Microsoft Entra ID, add it as an application user in each environment with a security role, and store the client secret as a GitHub environment secret.

**A typical pipeline**

1. **Export job** (on demand in dev): export the solution as unmanaged, unpack it and commit the source to a branch.
2. **Build job** (on pull request): pack the solution as managed and run the solution checker.
3. **Deploy to test** (on merge): import the managed solution with a deployment settings file that sets environment variables and connection references for test.
4. **Deploy to production**: same artifact, protected by a GitHub environment rule that requires an approver.
5. **Post-deploy steps**: bind connections, configure channels and recreate multistage approvals (the items that don't travel).

The action list is on the "Available GitHub Actions" page, and Microsoft's sample workflows are in the GitHub Actions lab [30]. See also our post [Why Power Platform ALM breaks and how to fix it](https://www.m365.fm/community/u/mirko-p/blog/why-power-platform-alm-breaks-and-how-to-fix-it/).

### Custom connectors that agents can use

A custom connector is a wrapper around a REST or SOAP API with its own triggers and actions [32]. Connectors created in Power Automate or Power Apps are available in Power Apps, cloud flows, "Copilot Studio agents and workflows" and Microsoft Copilot plugins [32]. That makes a well-described connector one of the best tools you can give an agent.

**Lifecycle** [32]:

1. **Build the API.** Public APIs can run on Azure Functions or App Service. Private APIs on your network go through the on-premises data gateway (Unit 12).
2. **Secure it.** Generic OAuth 2.0, OAuth 2.0 for named services (Microsoft Entra ID recommended), Basic or API key. OAuth connectors need a per-connector redirect URI; connectors created before February 2024 may need updating.
3. **Describe it.** Use an OpenAPI definition or a Postman collection, or start from scratch in the portal.
4. **Use it.** Create a connection and call the operations. If you change fields, republish the connector and recreate connections in the apps that use it.
5. **Share it** in your organization, or **certify** it with Microsoft to publish it to all customers.

**Make connectors agent-ready.** Agents choose tools by name and description. Give every operation a clear summary ("Create customer complaint"), describe each parameter in plain English, mark required fields, and return small, typed responses. Put custom connectors in solutions so connection references travel. Classify them in your data policies like any other connector [18].

**The second video's point, fairly stated.** Do not build a custom connector for every new AI tool. Prefer certified connectors, Dataverse virtual tables or real-time knowledge connectors where they exist [12]. Build a custom connector when you own the API and need actions that no standard connector offers.

## Unit 20: Automate Planner with an agent

The last unit puts everything together in one small, useful agent: create, list and update Planner tasks from plain language.

The video, "Stop Dragging Tasks! Automate Microsoft Planner with Copilot Studio" (24 minutes), builds the agent with three tools and deploys it to Teams and Microsoft 365 Copilot. The build steps are current. Two claims in its limits chapter could not be confirmed in the documentation checked for this guide: a cap of "about 10 Copilot sessions per user every 24 hours" in Teams environments, and missing semantic index features in developer tenants. Test both in your tenant instead of relying on them.

### Before you build: do you need a custom agent?

Microsoft already ships a Planner Agent in Microsoft 365 Copilot that answers questions about your work, creates and updates tasks and plans and writes status reports [34]. If that covers your need, use it. Build your own when you need fixed rules: a specific plan, bucket conventions, naming patterns, or a link to another system. The sister course [Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/) covers the built-in Planner Agent.

### The Planner connector

The Planner connector is a standard connector in Copilot Studio, Power Apps, Power Automate and Logic Apps [33]. Key facts as of December 2026 [33]:

| Item | Detail |
|---|---|
| Plans | "Supports basic plans only" (not premium plans) |
| Create a task | Group ID, plan ID and title required; bucket, dates and assignments optional. A preview version adds priority |
| List tasks | Group ID and plan ID required |
| Update a task / Update task details | Update fields; details covers description, references and checklist. Several older versions are deprecated |
| Triggers | New task created, task assigned to me, task completed |
| Throttling | 100 API calls per connection per 60 seconds |
| Connection | Not shareable; each user creates their own |

### Build the agent

1. **Think first.** Write down the three jobs: create tasks, list open tasks, update status or due date. Write down what the agent must never do, for example delete tasks.
2. **Create the agent** in a development environment inside a solution (Unit 19).
3. **Write instructions**, not tool logic. Example: "You help the marketing team manage the Campaigns plan. When a user asks to create tasks, create one task per item and use the bucket 'To do' unless the user names another bucket. Always confirm the due date in the user's time zone. Never delete tasks."
4. **Add the Create a task tool.** Set the group ID and plan ID as fixed values or environment variables. Let the agent fill title, due date and assignee.
5. **Add the List tasks tool.** Tell the agent in the tool description when to use it: "Use this to find tasks before updating them."
6. **Add the Update a task tool.** Use the current, non-deprecated version [33].
7. **Test multi-item requests.** "Create three tasks: review designs, update pricing, prepare the demo" should produce three calls. The video shows the model splitting the request on its own.
8. **Test failure cases:** a bucket that does not exist, an assignee outside the group, a date in the past.
9. **Publish** to Teams and Microsoft 365 Copilot. Approve the app in the Teams admin center if your tenant requires it.
10. **Monitor** usage and errors after the first week.

**Instructions versus tools.** The video makes the key distinction: instructions say when and why, tools say how. If the agent keeps choosing the wrong action, fix the tool description first, then the instructions.

### Cost and limits

Each tool call is an agent action: 5 Copilot Credits, unless the user has a Microsoft 365 Copilot license and the agent runs under their identity [2]. Ten users without Copilot licenses who each create 20 tasks a week make about 867 actions a month (10 × 20 × 52 / 12). That is about 4,333 credits, or about $43 at pay-as-you-go, plus the generative answers around them [2][3].

The connector's 100 calls per minute per connection is rarely a problem for one person [33]. It matters if you add an autonomous trigger that reacts to every completed task in a busy plan (Unit 18).

**Planner agent checklist**

- [ ] Basic plan, not a premium plan [33]
- [ ] Group and plan IDs in environment variables, not hard-coded
- [ ] No delete tool
- [ ] Tool descriptions say when to use each tool
- [ ] Tested with multi-item, wrong-bucket and past-date requests
- [ ] Owner, cost estimate and review date documented

