# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft AI Strategy: Copilot, Fabric and Foundry (50 characters) |
| Meta description | How Copilot, Microsoft Fabric and Microsoft Foundry fit together, what each costs as of December 2026 and where sustainability data belongs. (141 characters) |
| Slug | https://www.m365.fm/learn/course/ai-transformation-leader/microsoft-ai-strategy/ |
| Main keyword | Microsoft AI strategy |
| Search intent | Informational with a planning decision: business and IT leaders who hear "Copilot", "Fabric" and "Foundry" in the same meeting want one clear map of the Microsoft AI offer, who uses which layer, what it costs and what to fund first |
| Secondary keywords | Copilot vs Fabric vs Foundry, Microsoft AI stack, Microsoft IQ, Work IQ Fabric IQ Foundry IQ, Azure AI Foundry renamed Microsoft Foundry, Copilot in Fabric, Dynamics 365 Sustainability, Microsoft Sustainability Manager, Microsoft AI landscape for leaders |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,587 (`wc -w`, H1 to Author box, 2026-12-04, after Round B) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Copilot vs Fabric vs Microsoft Foundry difference", "Microsoft AI strategy for business leaders Copilot Fabric Foundry" and (Round B) "Microsoft AI strategy for business leaders Copilot Fabric Foundry 2026". Most results for the main keyword are Microsoft blog posts and event coverage, not planning guides. The pages below were opened and read.

| Page | What it covers | Gaps |
|---|---|---|
| Microsoft AI Decision Framework, "Microsoft AI Stack" (microsoft.github.io, about 7,000 words, no date shown) | A six-rung ladder from "Use" to "Build custom engine", five planes of the stack, Microsoft IQ, commitment purchasing | Written for architects; deliberately leaves out prices, dates and status; no sustainability; no short leadership decision path |
| Daymark Solutions, "Understanding the differences: Copilot, Copilot Studio and Azure AI Foundry" (September 29, 2025, about 550 words) | Audience and use case of each tool | Old names (Azure AI Foundry); Fabric only mentioned; no costs; no decision criteria |
| Microsoft, "The platform approach to becoming Frontier" (blogs.microsoft.com, October 27, 2026, about 2,800 words) | Customer stories grouped under Copilot, Microsoft IQ and Agent 365; Foundry in many stories | Vendor showcase; Fabric only in passing; no prices, owners or funding order |
| Business press coverage of Ignite 2026 (rcpmag.com, techrepublic.com) | Microsoft's messaging and product news | News, not a map; no costs, no ownership model, no sequencing |

**Gaps this article fills:** one map of the three layers plus the Microsoft IQ context layer that now connects them, with the current names (Microsoft Foundry, Dynamics 365 Sustainability), the cost model of each layer as of December 2026 with Microsoft sources, who owns which layer in an organization, where sustainability data fits, a funding sequence for leaders, a worked example and a FAQ. The layers inside Copilot (Chat, Cowork, Autopilot) are left to unit 2; the business case is left to unit 3.

---

# Microsoft AI Strategy: Copilot, Fabric and Foundry Explained for Leaders

*Updated: December 4, 2026 · Reading time: about 16 minutes*

> **Short answer:** Microsoft's AI offer has three layers that build on each other, not three rival products. Copilot is the assistant people use inside Microsoft 365. Microsoft Fabric is the data platform where company data is stored, modeled and analyzed. Microsoft Foundry, formerly Azure AI Foundry, is where developers build their own AI apps and agents [1][3][7]. A good Microsoft AI strategy decides which layer each problem belongs to, funds the data layer early, and treats sustainability reporting as one more data domain in Fabric rather than a separate island.

> **Key takeaways**
> - Copilot helps people with daily work, Fabric holds and models business data, Foundry builds custom AI. Most organizations touch Copilot first, but the value of all three depends on the data layer [1][3][7].
> - Microsoft IQ is the new name for the shared context layer: Work IQ (how people work), Fabric IQ (business entities and data), Foundry IQ (policies and documents) and Web IQ [8].
> - The cost models differ. Copilot is mostly per user, Fabric is per capacity, Foundry is per use in Azure. As of December 2026 Microsoft 365 Copilot lists at $30 per user per month [2].
> - Azure AI Foundry is now Microsoft Foundry, and Azure AI Services are now Foundry Tools [7]. Old names in videos and slide decks are a common source of confusion.
> - Microsoft Sustainability Manager is now Dynamics 365 Sustainability, with Essentials at $4,000 and Premium at $12,000 per tenant per month as of December 2026 [11][12].
> - The first video of this unit is still accurate on the big picture. Its note that Copilot in Fabric needs a larger capacity is out of date (see below).

> **About this unit:** This article is unit 1 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The course is our own program and not a Microsoft certification. Next unit: [Copilot, Cowork and Scout](https://www.m365.fm/learn/course/ai-transformation-leader/microsoft-copilot-roadmap-for-leaders/).

## Why leaders mix up Copilot, Fabric and Foundry

The three names show up in the same vendor presentations, all carry the label "AI", and Microsoft has renamed them several times. The first video of this unit makes the point well: the names changed faster than the explanations. Azure AI Studio became Azure AI Foundry, then Microsoft Foundry [7]. Copilot split into a free chat, a paid work version and a studio for building your own agents [1].

Teams spend weeks debating whether to "start with Fabric or Foundry" when the real question is which business problem they want to solve first. Budget gets approved for licenses that nobody uses, while the data work that would make those licenses useful has no owner.

The fix is a simple mental model: one company, one cloud, three layers with three different jobs. The video uses three people on the same morning. A sales lead asks Copilot what she missed in a meeting. An analyst opens Fabric to build the weekly sales report. A developer in another team uses Foundry to build a chatbot that answers customer questions. Same technology vendor, three different uses.

## The three layers of a Microsoft AI strategy at a glance

| | Copilot | Microsoft Fabric | Microsoft Foundry |
|---|---|---|---|
| **Job** | Assistant inside the apps people already use | "An analytics platform that supports end-to-end data workflows" [3] | Platform to "build AI agents, models, and apps" [7] |
| **Main users** | Every knowledge worker | Data engineers, analysts, Power BI authors | Developers and AI engineers |
| **Typical output** | A summary, a draft, a finished task | A lakehouse, a semantic model, a report, a data agent | A custom agent or AI feature inside your own app |
| **Where it runs** | Microsoft 365 apps, the Copilot app, Teams, Outlook [1] | SaaS platform; "You don't need an Azure account to use Fabric" [3] | Azure, governed with Microsoft Entra, role-based access and Azure Policy [7] |
| **Cost model (as of December 2026)** | Free chat with eligible plans; paid license per user; usage-based billing for advanced features [1][2] | Capacity (F SKUs), pay as you go per second or reserved for a year [5] | Consumption in Azure for models and services you deploy [7] |
| **Typical owner** | Workplace or digital workplace team, with HR and change | Data and analytics team (CDO, BI lead) | Engineering or product team |

Read the table from left to right as a rising level of effort and control. Copilot is ready to use but you shape it only within Microsoft's limits. Fabric needs data work, but it gives you your own governed data estate. Foundry gives you the most control and needs real engineering.

### Copilot: the assistant people already talk to

Copilot is the layer most people meet first. Microsoft Learn now distinguishes three experiences [1]:

- **Copilot Chat (Basic):** "the standalone baseline experience included with eligible Microsoft 365 licenses". It "primarily uses web data and has limited use of organizational content" [1].
- **Microsoft 365 Copilot (Basic):** users without the add-on license who can still use Copilot in Word, Excel, PowerPoint and OneNote [1].
- **Microsoft 365 Copilot (Premium):** users with the add-on license, with access to organizational data "through Microsoft Graph and Work IQ" and the full experience in the Office apps [1].

The difference between free and paid is the one the video calls the catch in the small print. The free chat mainly works with web data. People can paste or upload work content, but it does not automatically reach your mail, meetings and files. The paid license does [1].

Microsoft also renamed the app: "The Microsoft 365 Copilot Chat app is now called Microsoft Copilot Chat" [1]. Copilot Studio, the low-code tool to "create agents and connect to other data sources", sits in the same family but is licensed separately [1]. Which Copilot layer fits which kind of work (Chat, Cowork, Autopilot) is the topic of [unit 2](https://www.m365.fm/learn/course/ai-transformation-leader/microsoft-copilot-roadmap-for-leaders/).

### Microsoft Fabric: where business data lives

Fabric is the data platform. Microsoft Learn lists its components: Power BI, Databases, Data Factory, Industry Solutions, Real-Time Intelligence, Data Engineering, Data Science, Data Warehouse and Fabric IQ (preview) [3]. All of them run "over a shared compute and storage model" [3].

At the center is OneLake, which "serves as a single store for all organizational data" [3]. Shortcuts give "zero-copy access to external data sources, such as Azure Data Lake Storage, Amazon S3, and Google Cloud Storage, without ETL or data migration" [3]. For a leader this matters: data from several clouds can be used in one place without a big migration project first.

Fabric has AI of its own. "Fabric includes Copilot features that assist with tasks such as authoring queries, pipelines and code, generating summaries and insights" [3]. Fabric data agents "answer natural language questions for a specific domain" and can be published "across Microsoft 365, Foundry, Copilot Studio, and custom apps" [4]. This is the link that the first video describes as the most important part of the picture: the data that Fabric prepares becomes the material that Copilot and custom agents answer from.

### Microsoft Foundry: the workshop for custom AI

Foundry is for building. Microsoft Learn says it "unifies agents, models, and tools under a single management grouping with built-in enterprise-readiness capabilities including tracing, monitoring, evaluations, and customizable enterprise setup configurations" [7]. It offers access to "more than 10,000 models from Microsoft, OpenAI, Anthropic, Meta, and others" [7], an agent service for prompt agents and hosted agents, built-in tools and memory, and observability [7].

The rename is official. Microsoft's own "Evolution of Foundry" table lists the change from "Azure AI Studio / Azure AI Foundry" to "Microsoft Foundry", and from "Azure AI Services" to "Foundry Tools" [7]. If a partner proposal still says "Azure AI Foundry" or "Azure OpenAI Studio", it is not wrong in substance, but ask whether the architecture was checked against the current platform.

Foundry is not a place for business users to work in every day. It is the right layer when you need an AI feature inside your own product, a customer-facing agent, your own model choice, or controls that Copilot does not give you. Whether a given agent belongs in Copilot Studio or Foundry is the topic of [unit 18](https://www.m365.fm/learn/course/ai-transformation-leader/ai-platform-selection/).

## Microsoft IQ: the glue between the layers

Microsoft now describes a fourth piece that connects the three layers. "Microsoft IQ is a unified intelligence layer for enterprise AI, one where every agent and Copilot interaction is grounded in a shared, continuously evolving understanding of the organization" [8]. It has four parts [8]:

| Part | What it provides (Microsoft's words) | Where it comes from |
|---|---|---|
| **Work IQ** | "live understanding of how employees work, with context on people, collaboration, and workflows" | Microsoft 365: mail, meetings, chats, files |
| **Fabric IQ** | "the live state of the business, so agents understand business entities and their relationships, properties, actions, and rules" | Fabric: OneLake, semantic models, ontologies |
| **Foundry IQ** | "curated institutional knowledge on the context of policies, authoritative documents, and reusable knowledge bases" | Foundry knowledge bases |
| **Web IQ** | "fresh, real-world intelligence from across the web" | The public web |

For a leader the message is simple. Copilot can only give good answers about the business if the business is described somewhere in a form that machines understand. Work IQ covers how people collaborate. Fabric IQ covers what the business is: customers, products, orders, plants, and the rules between them. Fabric IQ "provides structured grounding for copilots and agents, so answers reflect your enterprise language as defined in your ontology (preview)" [4].

As of December 2026, the Fabric IQ workload itself is labeled preview, and so are ontology, semantic views and Graph. Power BI semantic models, which many organizations already have, are not labeled preview [4]. That gives a practical starting point: well-built semantic models are useful today and are the first step toward the ontology layer later.

## Where sustainability data fits

The second video of this unit covers Microsoft Cloud for Sustainability. It is placed in this unit on purpose. Sustainability reporting is a good test case for a Microsoft AI strategy, because the problem is mostly data, not AI.

### What the product is called now

Names changed again here. Microsoft's training material uses "Microsoft for Sustainability" as the umbrella and "Microsoft Sustainability Manager" as the core product [9]. The documentation hub and the price page now say "Dynamics 365 Sustainability" [10][11]. An analysis by Directions on Microsoft from October 28, 2026 sums it up: "Microsoft Sustainability Manager is now Dynamics 365 Sustainability with the same tiers, features, and costs" [12]. The video still uses "Microsoft Cloud for Sustainability". Treat these as the same product line.

### What it does

Sustainability Manager is meant to "automate data capture, unification, standardization, and analysis" and to "automate manual processes for emissions, water, and waste data management" [9]. It applies "prebuilt and custom calculation models to quantify emissions across greenhouse gas (GHG) Scopes 1, 2, and 3, as well as water and waste impacts" [9]. Microsoft lists reporting frameworks such as CSRD, GRI, IFRS and SASB [9]. Copilot in Dynamics 365 Sustainability is listed as preview, with features to analyze documents, create calculation models, create reports and query data [10].

The 2026 release wave adds a link to Dynamics 365 Finance: "a green ledger view that unifies financial and sustainability insights" [13]. That is a hint for leaders: Microsoft sees emissions data next to financial data, not in a side tool.

### How it connects to Fabric

Microsoft names "Azure Synapse Link with Microsoft Fabric" to "connect Microsoft Sustainability Manager with your Microsoft Fabric workspace to deliver insights and ML models across data warehouses and analytics systems" [9]. In other words, the emissions data that Sustainability Manager collects and calculates can flow into the same Fabric estate as sales, finance and operations data. Once it is there, the same semantic models, data agents and Copilot experiences can use it.

This is the strategic point. If sustainability data sits in a separate tool that nobody else can query, it stays a compliance exercise. If it lands in Fabric, a CFO can ask about cost and emissions per plant in one question, and a procurement lead can see supplier emissions next to spend.

### What it costs (as of December 2026)

| Plan | List price | Notes from Microsoft |
|---|---|---|
| Dynamics 365 Sustainability Essentials | $4,000 per tenant per month, paid yearly | "Requires tenant and per-user licenses." Includes 10 GB of Dataverse capacity [11] |
| Dynamics 365 Sustainability Premium | $12,000 per tenant per month, paid yearly | Includes 25,000 AI Builder credits and 50 GB of Dataverse capacity; product carbon footprint and Copilot "require the Premium plan" [11] |

The video's prices of $4,000 and $12,000 per month still match the price page [11]. Directions on Microsoft adds that "costs are unchanged and still driven by Dataverse storage" [12]. Plan for storage growth if you load detailed supplier or activity data. The customer results named in the video (Emirates NBD, ELO) come from Microsoft case material and were not checked again for this article.

## How the cost models differ

Leaders often compare the three layers by asking "how much does it cost per user". Only Copilot fits that question. The other two are priced in different units, and that changes who should hold the budget.

| Layer | Unit of cost | What drives the bill | Who should own the budget |
|---|---|---|---|
| Copilot Chat | Included with eligible Microsoft 365 plans [2] | Nothing extra for chat; agents with work data are pay as you go [1][2] | Workplace team |
| Microsoft 365 Copilot | Per user per month: $30 billed yearly for enterprise; Copilot Business $18 under a promotion that runs until December 31, 2026, originally $21 [2] | Number of licensed users | Business units, through the workplace team |
| Copilot usage-based features | Consumption under spending policies [1] | Tasks run in Cowork, Code, Autopilot and pay-as-you-go agents | Business units, with a central cap |
| Microsoft Fabric | Capacity: F2 up to F8192; pay as you go per second or a yearly reservation [5] | Size of the capacity and how much work runs on it | Data and analytics team |
| Microsoft Foundry | Azure consumption for deployed models and services [7] | Calls, tokens and hosted resources per solution | The product or project that builds the solution |

Three details matter for budgeting:

1. **Power BI viewers.** On Fabric capacities smaller than F64, "each user viewing Power BI content must have Pro, PPU, or an individual trial". From F64 up, users with a free license can view content with a viewer role [5]. A small capacity can look cheap until you add viewer licenses.
2. **Copilot in Fabric runs on the same capacity.** Microsoft opened Copilot and AI capabilities to paid SKUs from F2 up as of April 30, 2026, using "the resources you already have" in your existing capacity [6]. That is convenient, but it also means AI use competes with your data jobs on the same capacity. The video's warning about this is still valid.
3. **Copilot at scale.** The video's arithmetic is right: at $30 per user per month, 1,000 users cost $360,000 per year before any usage-based features [2]. Whether that pays off is the question of [unit 3](https://www.m365.fm/learn/course/ai-transformation-leader/copilot-roi-business-case/).

### What the videos say and what changed

| Statement in the videos | Status as of December 2026 |
|---|---|
| Azure AI Studio became Azure AI Foundry and then Microsoft Foundry | Correct [7]; Azure AI Services are now Foundry Tools [7] |
| Free Copilot chat mainly uses the web; the paid version reaches your documents, mail and meetings | Correct [1] |
| Microsoft 365 Copilot costs about $30 per user per month as an add-on | Correct for the enterprise list price [2] |
| Copilot in Fabric is only on by default on larger paid capacities and not in the trial | Out of date: paid SKUs from F2 up have access [6]; trial availability was not confirmed in the sources |
| "Microsoft Cloud for Sustainability" with Essentials and Premium | Now Dynamics 365 Sustainability; same tiers and prices [11][12] |

## A funding sequence for your Microsoft AI strategy

There is no single right order for every organization. But the three layers depend on each other in a predictable way, and that suggests a sequence that avoids the most expensive mistakes. This is our recommendation, not a Microsoft guideline.

**Step 1: Make Copilot Chat available and learn from it.** Chat comes with eligible plans [2]. It shows quickly which teams find AI useful and which questions people ask. Pair it with basic guidance on what may be pasted into a prompt.

**Step 2: License Microsoft 365 Copilot for roles with clear work patterns.** Start with groups whose work is mostly mail, meetings and documents, and who have a manager willing to measure. [Unit 5](https://www.m365.fm/learn/course/ai-transformation-leader/ai-personas-use-cases/) shows how to pick these roles from personas and tasks.

**Step 3: Fix the information layer in Microsoft 365.** Run this in parallel with step 2 and finish it before licenses go beyond the pilot groups. Copilot answers from what people can access. If permissions are too wide or content is outdated, Copilot shows that. This is the topic of [unit 7](https://www.m365.fm/learn/course/ai-transformation-leader/ai-knowledge-management-strategy/) and [unit 8](https://www.m365.fm/learn/course/ai-transformation-leader/ai-data-governance/).

**Step 4: Build one governed data domain in Fabric.** Pick one domain where business questions are frequent and data is scattered: sales pipeline, supply chain, or emissions. Build a clean semantic model with business definitions. This is the foundation for Fabric IQ and data agents later [4].

**Step 5: Use Foundry only for problems the first two layers cannot solve.** Typical cases: a customer-facing agent, an AI feature inside your own product, or a process that needs a specific model and full control of evaluation [7].

The sequence is not strictly linear. A product company may start with Foundry because its customers need an AI feature. But in most organizations, funding Foundry projects before the data layer is in order produces impressive demos that cannot reach real data.

### Who owns which layer

| Decision | Owner | Partner |
|---|---|---|
| Which roles get Copilot, and how success is measured | Business unit leaders | Workplace team, HR |
| Copilot settings, spending policies, agent approvals | IT and the AI or workplace team | Security, compliance |
| Data domains, definitions, semantic models | Chief data officer or BI lead | Business data owners |
| Fabric capacity size and cost allocation | Data platform team | Finance |
| Custom AI solutions in Foundry | Product or engineering lead | Security, legal, data team |
| Sustainability data and reporting | Sustainability lead | Finance, data team |

The table looks obvious, but in practice the middle rows are often empty. Copilot has a sponsor, Foundry projects have engineers, and nobody owns the business definitions that both need.

## Worked example: a manufacturer's first AI year

A mid-sized manufacturer with 2,000 employees and eight plants asks: "Where should our AI money go next year?" The people and numbers are fictional; the prices are list prices as of December 2026.

**The starting point.** Copilot Chat is on for everyone. Sales and finance ask for Microsoft 365 Copilot. The sustainability team prepares its first CSRD report with spreadsheets from eight plants. A developer team wants to build a service agent for dealers.

**The decisions.**

1. **Copilot.** The company licenses 300 users in sales, finance and management at $30 per user per month: $108,000 per year [2]. Everyone else stays on Copilot Chat. A pilot group tests Cowork under a spending policy (unit 2 explains how).
2. **Fabric.** The data team starts on a small F capacity for one domain: plant energy and production data. They plan an upgrade to F64 once the report audience grows, because below F64 every report viewer needs Pro or PPU [5].
3. **Sustainability.** Instead of building its own emission calculations, the company evaluates Dynamics 365 Sustainability Essentials at $4,000 per tenant per month [11] and connects it to the Fabric workspace [9]. Emissions per plant then sit next to energy cost and output in one semantic model.
4. **Foundry.** The dealer agent is postponed by one quarter. It needs product and stock data that is not yet in Fabric. When the domain is ready, the agent can use a Fabric data agent as its source instead of its own copy of the data [4].

**The result after a year.** The plant managers ask Copilot about energy cost per unit and get answers based on the same numbers as the CSRD report. The dealer agent starts later than planned, but with clean data. The biggest lesson: the data domain, not the AI tool, was the long pole.

## Common mistakes

- **Treating the three layers as competitors.** Teams run a "Copilot vs Foundry" evaluation when the real question is which problem to solve. Copilot and Foundry often work on the same data in Fabric.
- **Buying licenses before data is ready.** Copilot reaches what users can access. Without cleanup, it surfaces old or overshared content.
- **Funding Fabric as an IT project only.** Without business owners for definitions, the semantic model reflects table names, not the language of the business. Fabric IQ depends on that language [4].
- **Starting Foundry projects without an owner for operations.** Foundry includes tracing, monitoring and evaluations [7], but someone has to look at them after go-live.
- **Using old names in decisions.** "Azure AI Foundry", "Microsoft Cloud for Sustainability" and "Microsoft 365 Copilot Chat app" all have newer names [1][7][12]. Align the vocabulary before you compare offers.
- **Keeping sustainability data in a separate silo.** Microsoft connects Sustainability Manager to Fabric [9] and to Dynamics 365 Finance [13]. A separate island makes the data hard to use beyond the annual report.
- **Underestimating capacity sharing.** Copilot and data agents in Fabric use the same capacity as your pipelines [6]. Watch capacity use when you turn AI features on.

## Limits and licensing notes as of December 2026

- Copilot Chat is included with eligible Microsoft 365 plans; agents with access to work data are pay as you go [1][2].
- Microsoft 365 Copilot lists at $30 per user per month billed yearly; Copilot Business at $18 under a promotion that runs between July 1 and December 31, 2026, originally $21 [2]. Check the price for 2027 before you sign.
- Cowork, Code and Autopilot are billed by usage on top of the Copilot license [1]. Unit 2 covers their status.
- Fabric capacities range from F2 to F8192. Pay as you go is billed per second with a one-minute minimum; a yearly reservation lowers the cost [5]. Microsoft is retiring Power BI Premium per-capacity SKUs and points to F SKUs instead [5].
- Fabric IQ, ontology, semantic views and Graph are preview [4].
- Microsoft Foundry runs in Azure and is governed with Entra identity, role-based access, content filters, network isolation and Azure Policy [7].
- Dynamics 365 Sustainability Essentials costs $4,000 and Premium $12,000 per tenant per month, paid yearly, plus per-user licenses; Copilot in the product needs Premium and is listed as preview in the documentation [10][11].

**Unit 1 checklist**

- [ ] I can explain Copilot, Fabric and Foundry in one sentence each
- [ ] I know which of the three my organization uses today and who owns each
- [ ] I know the cost unit of each layer (user, capacity, consumption)
- [ ] I picked one data domain where Fabric would make Copilot answers better
- [ ] I know where our sustainability data lives and whether it can reach Fabric

## FAQ

### What is the difference between Copilot, Fabric and Foundry?

Copilot is the AI assistant inside Microsoft 365 apps for everyday work. Fabric is the analytics platform that stores and models company data in OneLake. Microsoft Foundry is the platform where developers build their own AI agents, models and apps [1][3][7].

### Is Azure AI Foundry the same as Microsoft Foundry?

Yes. Microsoft renamed Azure AI Studio and Azure AI Foundry to Microsoft Foundry, and Azure AI Services to Foundry Tools [7].

### Do I need Microsoft Fabric to use Copilot?

No. Microsoft 365 Copilot works with Microsoft 365 data through Microsoft Graph and Work IQ [1]. Fabric becomes important when you want Copilot or agents to answer questions about structured business data, for example through Fabric data agents [4].

### What is Microsoft IQ?

Microsoft IQ is Microsoft's name for the shared context layer that grounds Copilot and agents. It has four parts: Work IQ, Fabric IQ, Foundry IQ and Web IQ [8].

### Is Copilot in Fabric included in every Fabric capacity?

Microsoft opened Copilot and AI capabilities to paid capacities from F2 up. It uses the capacity you already have, so AI use competes with your other Fabric workloads [6].

### What happened to Microsoft Cloud for Sustainability?

The core product, Microsoft Sustainability Manager, is now called Dynamics 365 Sustainability, with the same tiers and prices [11][12]. Microsoft's training material uses "Microsoft for Sustainability" as the umbrella name [9].

### Where should a Microsoft AI strategy start?

In most organizations: with Copilot Chat for everyone, Microsoft 365 Copilot for roles with clear work patterns, and one governed data domain in Fabric. Use Foundry for problems the first two layers cannot solve. This is our recommendation based on how the layers depend on each other.

## Conclusion and next steps

Copilot, Fabric and Microsoft Foundry are three layers of one stack. Copilot is where people feel AI. Fabric is where the business is described in data. Foundry is where you build what Microsoft does not ship. Microsoft IQ now names the context that connects them [8], and sustainability data is one more domain that belongs in the same data estate, not beside it. A Microsoft AI strategy that works funds the data layer early, gives each layer an owner, and uses the current product names when it compares offers.

**Next steps**

- [ ] Draw your own version of the layer table with the tools you already have and the owner of each
- [ ] Check which Fabric capacity you run and whether report viewers need Pro or PPU licenses
- [ ] Ask your sustainability lead where emissions data lives today and whether it can reach Fabric
- [ ] Watch both videos of unit 1 on the [course page](https://www.m365.fm/learn/course/ai-transformation-leader/), reading "Cloud for Sustainability" as Dynamics 365 Sustainability
- [ ] Continue with unit 2, [Copilot, Cowork and Scout](https://www.m365.fm/learn/course/ai-transformation-leader/microsoft-copilot-roadmap-for-leaders/), to see the layers inside Copilot and how to plan for them

**Further reading on m365.fm:** [Microsoft 365 Copilot vs Fabric AI vs Azure AI: choosing the right layer](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-copilot-vs-fabric-ai-vs-azure-ai/) · Episodes: [Azure AI vs Copilot vs Fabric AI simply explained](https://www.m365.fm/show/episodes/azure-ai-vs-copilot-vs-fabric-ai-simply-explained/), [Microsoft Cloud for Sustainability simply explained](https://www.m365.fm/show/episodes/microsoft-cloud-for-sustainability-simply-explained/) · Glossary: [Microsoft Fabric](https://www.m365.fm/entity/fabric/), [OneLake](https://www.m365.fm/entity/onelake/), [Fabric IQ](https://www.m365.fm/entity/fabric-iq/), [Work IQ](https://www.m365.fm/entity/work-iq/), [Microsoft Foundry](https://www.m365.fm/entity/microsoft-foundry/), [Microsoft Cloud for Sustainability](https://www.m365.fm/entity/microsoft-cloud-for-sustainability/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened on December 4, 2026 and marked (S). "Last updated" dates are the ones shown on the pages at that time.

1. What is Microsoft Copilot? Copilot overview with license comparison (last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/copilot-overview (S)
2. Microsoft 365 Copilot Chat (US price page with Microsoft 365 Copilot and Copilot Business prices). Microsoft. https://www.microsoft.com/en-us/microsoft-365-copilot/chat (S)
3. What is Microsoft Fabric? (last updated March 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/microsoft-fabric-overview (S)
4. What is Fabric IQ? (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/iq/overview (S)
5. Microsoft Fabric licenses (last updated August 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/enterprise/licenses (S)
6. Copilot and AI capabilities now accessible to all paid SKUs in Microsoft Fabric. Microsoft Fabric Updates Blog. https://blog.fabric.microsoft.com/en-us/blog/copilot-and-ai-capabilities-now-accessible-to-all-paid-skus-in-microsoft-fabric (S)
7. What is Microsoft Foundry? (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/what-is-foundry (S)
8. Microsoft IQ documentation (last updated October 27, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-iq/ (S)
9. Microsoft for Sustainability capabilities (training module, last updated March 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/training/modules/cloud-sustainability-overview/capabilities (S)
10. Dynamics 365 Sustainability documentation (updated October 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/industry/sustainability/sustainability-manager-overview (S)
11. Dynamics 365 Sustainability pricing. Microsoft. https://www.microsoft.com/dynamics-365/products/sustainability/pricing (S)
12. Dynamics 365 Sustainability: new name, same product (October 28, 2026). Directions on Microsoft. https://www.directionsonmicrosoft.com/reports/dynamics-365-sustainability-new-name-same-product/ (S)
13. Sustainability Manager, 2026 release wave 1 plan (last updated August 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/dynamics365/release-plan/2026wave1/enterprise-resource-planning/sustainability-manager/ (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- No pre-written source article for this course. Researched from Microsoft Learn and microsoft.com first; video summaries from data/video_seo/en.json.gz (fn0_vbZIv2s) and the German transcripts of both videos (WxqFlLVGv9M has no English summary yet).
- Video WxqFlLVGv9M ("Microsoft AI Explained: Copilot vs Fabric vs Azure AI"): still correct on the rename to Microsoft Foundry, free vs paid Copilot, $30 list price and the 1,000-user arithmetic. Outdated: Copilot in Fabric only on larger paid capacities [6].
- Video fn0_vbZIv2s ("Microsoft Cloud for Sustainability Simply Explained"): name is now Dynamics 365 Sustainability [11][12]; Essentials $4,000 and Premium $12,000 per tenant per month still match [11]. Customer figures (Emirates NBD, ELO) not re-verified and not repeated as fact.
- Conflict noted: the Fabric Copilot capacity page says a Copilot capacity must be at least F2 or P1, while the Fabric blog [6] mentions F64 for the Copilot capacity. The article only states that Copilot is available on paid SKUs from F2 up [6] and avoids the Copilot capacity detail. The blog [6] shows no clear date (related list suggests February 25, 2026).
- The Microsoft IQ quote [8] contains a dash in the original; it is rendered with a comma to follow the no-dash style rule.
- Not stated in sources and therefore phrased carefully: Foundry pricing is described only as Azure consumption; Copilot in Fabric trial availability left open.
- Our recommendations without a Microsoft source: the funding sequence, the ownership table, the worked example (fictional company), the common mistakes.
- Kept out to avoid overlap with neighbouring units: Chat, Cowork and Autopilot (unit 2), ROI and business case (unit 3), information architecture (unit 7), Copilot Studio vs Foundry (unit 18).
- Volatile, recheck: Copilot Business promotion ends December 31, 2026 [2]; Fabric IQ preview status [4]; Dynamics 365 Sustainability Copilot preview [10].
- Internal links checked in repo data: entities fabric, onelake, fabric-iq, work-iq, microsoft-foundry, microsoft-cloud-for-sustainability, mirko-peters; episodes azure-ai-vs-copilot-vs-fabric-ai-simply-explained and microsoft-cloud-for-sustainability-simply-explained (data/sidebar_related.json); blog mirko-p/microsoft-365-copilot-vs-fabric-ai-vs-azure-ai.

### Round A: fact check 2026-12-04

- Re-opened: [1] (Nov 30, 2026: Chat Basic, Premium via Graph and Work IQ, Chat app rename, Copilot Studio), [2] ($30, $31.50 monthly, Copilot Business $18 from $21, July 1 to Dec 31, 2026), [5] (F2 to F8192, per second with one-minute minimum, F64 viewer rule, P SKU retirement), [6] (F2 and above from April 30, 2026; added the date), [8] (Microsoft IQ quotes, four parts; no preview status shown), [10] (Copilot in Dynamics 365 Sustainability preview), [11] ($4,000 and $12,000, 10 GB and 50 GB Dataverse, 25K AI Builder credits, Premium-only features). All confirmed.
- Fabric Copilot capacity conflict: the Learn page (last updated Oct 20, 2026) says a Fabric Copilot capacity "must reside on at least an F2 or P1 SKU"; the blog [6] says it "remains at F64". The Learn page is newer; the article still avoids the Copilot capacity detail, which is correct.
- Rename to Dynamics 365 Sustainability: no Microsoft page found that states the rename; Microsoft's docs [10] and price page [11] use only the new name. [12] stays as a labeled third-party analysis.
- Not re-opened (fetch budget): [3], [4], [7], [9], [13].

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 answers "how do Copilot, Fabric and Foundry fit together and what to fund first"; kept.
- SEO: main keyword added to two H2s ("The three layers of a Microsoft AI strategy at a glance", "A funding sequence for your Microsoft AI strategy"). Meta title 50 and description 141 characters. Course page linked twice; next unit link correct (unit 1 has no previous unit).
- Competitive analysis: one more search; added Microsoft's October 27, 2026 blog "The platform approach to becoming Frontier" (customer stories, no prices or funding order).
- Expert: step 3 (oversharing and content cleanup) now runs in parallel with step 2 and must finish before licenses go beyond the pilot groups; this removes a conflict with "Buying licenses before data is ready". "Since autumn 2026" for Microsoft IQ changed to "now" (the Work, Fabric and Foundry IQ parts are older than the umbrella name; date not sourced).
- Cut filler (paragraph on the label "AI", two lead-in phrases) to stay under 4,600 words. Word count now measured H1 to Author box including the further reading line.
- Final word count: 4,587.
