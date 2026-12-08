# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Migration Strategy: CAF Stages, 8 Rs and Wave Planning (60 characters) |
| Meta description | Build an Azure migration strategy with the Cloud Adoption Framework: assess workloads, pick the right R, plan waves and avoid a move that blocks AI. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-migration-strategy/` |
| Main keyword | Azure migration strategy |
| Search intent | Informational and decision-oriented: "How do I decide what to move to Azure, how (which R) and in which order, so the migration pays off and does not block later AI work?" Audience: cloud architects, migration leads, IT managers who own a data center exit |
| Secondary keywords | Cloud Adoption Framework migration scenario, 8 Rs of migration, cloud migration strategies Azure, 7 Rs of cloud migration, rehost vs replatform vs refactor, migration assessment, migration wave planning, rollback plan, Azure Catalyst, Azure Migrate business case, AI-ready migration |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,200 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure migration strategy" and "Azure migration strategy 7 Rs Cloud Adoption Framework rehost replatform refactor". Page one is Microsoft Learn (Cloud Adoption Framework "Select your cloud migration strategies", the older "5 Rs of rationalization" page, "Migrate to Azure", the App Modernization Guidance "6 Rs"), a Microsoft training module on migration frameworks, IBM's "7 Rs of cloud migration" and glossary pages from software vendors.

| Page | Strengths | Gaps |
|---|---|---|
| CAF migration scenario (reorganized December 2026) | rationalization, eight strategies, assessment, waves, cutover | decision-maker level, no worked example, no AI angle |
| Older CAF "Select your cloud migration strategies" and Migrate pages (2025) | detailed triggers and quotes | replaced by the December 2026 migration scenario, still ranking |
| App Modernization Guidance "6 Rs" (May 2025) | modernization view | different count of Rs, no mapping to CAF |
| IBM and vendor "7 Rs" pages | easy lists | generic, AWS-flavored terms, no Azure tooling, no 2026 changes |

**Gaps this article fills:** Microsoft uses three different R lists on its own sites. This article reconciles them, turns the CAF triggers into one decision sequence, ties every decision to assessment evidence, explains what the November 2026 rename of Azure Migrate to Azure Catalyst changes for planning, and shows how to avoid a "lift and shift" that leaves data and apps unready for AI. Tool steps (appliance, sizing math, replication) are in the Azure Administration course and only linked.

---

# Azure Migration Strategy: How to Assess, Choose the Right R and Plan Waves with the Cloud Adoption Framework

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** An Azure migration strategy decides, workload by workload, whether to retire, rehost, replatform, refactor, rearchitect, replace, rebuild or retain it, and in which order to move it [2]. The Cloud Adoption Framework (CAF) treats migration as a common scenario with four stages: planning, preparation, execution, and evaluation with decommissioning [5][9]. The decisions rest on an assessment of architecture, dependencies, code, data and compliance [3]. Azure Migrate, renamed Azure Catalyst in November 2026, supplies much of that evidence for free [10][11].

> **Key takeaways**
> - CAF lists eight strategies: three rationalization outcomes (retire, retain, replace) and five ways to migrate. Microsoft's App Modernization Guidance uses six Rs, and older CAF pages use five. The decision logic matters more than the count [2][12].
> - Rehosting does not fix existing performance or reliability problems. A workload with known problems carries them into Azure [2].
> - If a workload has a planned modernization in the next year or two, CAF suggests funding it as part of the migration [2].
> - Discovery tools miss things. CAF says automated discovery "might not identify every workload or business dependency", so validate with workload owners [1].
> - Plan in waves, group dependent workloads, keep early waves manageable and give near-term waves more detail than later ones [4].
> - Set rollback criteria and a fallback period for every wave before cutover [4][7].
> - Azure Catalyst is the new name for Azure Migrate; existing projects keep working [10].

> **About this unit:** This is unit 18 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Azure Integration Services](https://www.m365.fm/learn/course/azure-architecture-professional/azure-integration-services/). This unit is about the strategy behind a move to Azure. The next unit covers [platform engineering on Azure](https://www.m365.fm/learn/course/azure-architecture-professional/platform-engineering-azure/).

## Why migrations fail: the strategy gap

Most failed cloud migrations do not fail on the day of cutover. They fail in the spreadsheet months earlier, when somebody decided to "lift and shift everything by the end of the year". The servers arrive in Azure on time. The bill is higher than the data center, the old problems came along, and the applications still cannot share data with anything new.

The video in this unit, "Why Your Cloud Migration is an AI Disaster Waiting to Happen", puts the warning in its title. A migration that only moves virtual machines keeps the old data silos, the old integration and the old security model. When the business later asks for AI on that data, the team discovers it has to migrate a second time. Microsoft's own tooling now points in the same direction: Azure Catalyst is described as helping organizations move from understanding their estate to "planning and executing modernization on Azure and accelerating their path to AI" [10].

A migration strategy closes that gap. It forces three questions for every workload:

1. **Should this workload exist at all?** (retire, replace)
2. **How much should it change on the way?** (rehost, replatform, refactor, rearchitect, rebuild)
3. **When should it move, and with what?** (waves, dependencies, rollback)

The [Cloud Adoption Framework](https://www.m365.fm/entity/cloud-adoption-framework/) gives each of these a method. [Unit 1 of this course](https://www.m365.fm/learn/course/azure-architecture-professional/cloud-adoption-framework/) explains the framework as a whole; this unit applies its migration guidance. Note that CAF changed in December 2026: it removed the overarching Adopt methodology and moved migration, modernization and cloud-native guidance into "Common scenarios" that build on an Azure foundation [5][9].

## The CAF migration scenario in four stages

Since the December 2026 reorganization, CAF's migration guidance follows four stages [5]:

| Stage | What happens | CAF guidance |
|---|---|---|
| 1. Planning | Discovery, strategies, assessment, waves | Workload inventory, rationalization and strategy per workload, business case and assessment, migration roadmap [1][2][3][4] |
| 2. Preparation | Make workloads ready | Fix compatibility, prepare the Azure environment, validate, automate deployment and recovery, readiness review [6] |
| 3. Execution | Move and cut over | Cutover readiness, planned or near-zero downtime, validation, stabilization and handoff [7] |
| 4. Evaluation and decommissioning | Check results, switch off the old estate | Compare outcomes and costs, apply lessons to the next wave, decommission progressively [8] |

Three prerequisites sit in front of planning: migration drivers with measurable outcomes, a defined scope with explicit exclusions, and technical foundations, meaning an Azure landing zone with governance, security and management in place [1]. If the landing zone is not ready, every wave will invent its own network, identity and policy. That is how a migration produces technical debt at scale. See [unit 2 on landing zone design](https://www.m365.fm/learn/course/azure-architecture-professional/azure-landing-zone-design/).

CAF also asks you to assign roles before you plan: migration leads, workload owners, platform teams, migration delivery teams and operations teams. Partners can help, but "the organization should retain accountability for migration outcomes" [1]. Settle this before you pick a single R. It forces the conversation about who owns what after the move.

## The Rs: CAF's eight migration strategies

CAF decides in two steps [2]. Rationalization first decides whether a workload moves at all: retire, retain, replace or migrate. Strategy selection then picks one of five ways to migrate. Together these are the eight strategies (CAF's navigation calls them the "8 Rs"). The table condenses the triggers Microsoft gives.

| Strategy | What it means | Choose it when |
|---|---|---|
| **Retire** | Decommission obsolete, duplicate or low-value workloads | Limited current or future value, or migration costs more than it brings |
| **Rehost** | Like-for-like move "with minimal changes" | Stable, compatible, low-risk workload; short-term goals; datacenter exit; little Azure experience |
| **Replatform** | Move to a modern hosting environment "with minimal code changes" | PaaS reduces operations, licensing or DR effort; app can be containerized with moderate effort |
| **Refactor** | Improve the internal code structure without new features | High maintenance cost, technical debt, Azure SDKs can improve performance or observability |
| **Rearchitect** | Redesign the architecture for scalability and agility | Monolith must be split, components scale differently, architecture blocks future innovation |
| **Replace** | Use a SaaS product instead | Legacy system too inflexible, SaaS meets needs with little customization, TCO justifies it |
| **Rebuild** | New cloud-native solution in place of the old one | Legacy is too outdated to modernize; domain controllers are a common example |
| **Retain** | Keep the workload where it is | Stable, compliant, no near-term driver; regulatory or technical constraints block a move |

A few CAF points are worth repeating in every steering committee [2]:

- Rehosting "doesn't fix existing performance or reliability problems". A workload with known problems often fits replatform or refactor better.
- Rehosting builds operating experience with Azure before teams take on modernization.
- Large portfolios benefit from a default strategy. Many organizations set one default and ask workload owners to justify exceptions.

### Why the number of Rs keeps changing

Search results talk about 5, 6 or 7 Rs. Microsoft alone uses three lists:

| Source | Count | Strategies |
|---|---|---|
| CAF "Migration strategies" (December 2026) | 8 | Retire, Retain, Replace, then Rehost, Replatform, Refactor, Rearchitect, Rebuild [2] |
| App Modernization Guidance (2025) | 6 | Rehost, Replatform, Refactor, Rebuild, Retire, Retain [12] |
| Older CAF rationalization guidance | 5 | Rehost, Refactor, Rearchitect, Rebuild, Replace; the base the 6 Rs page says it builds on [12] |

The core is the same: get rid of it, keep it, move it as is, or change it on the way, with different depths of change. Use the CAF list of eight for architecture work, because it separates "replace with SaaS" from "rebuild" and "refactor code" from "rearchitect". Those are very different budgets.

## Our decision sequence for picking the R

CAF does not publish a decision tree. It gives the order (rationalize first, then select a strategy) and triggers per strategy, and it treats the choice as preliminary until assessment confirms it [2][3]. The sequence below is our recommendation, built from those triggers. Ask the questions in this order and stop at the first clear answer.

1. **Does the workload still deliver value?** If not, **retire** it. Validate that nothing critical depends on it [2].
2. **Is there a mature SaaS product that fits with little customization?** If yes, evaluate **replace**, including data migration, training and process change [2].
3. **Is there a hard constraint against moving now?** Regulation, a hardware dongle, a vendor that will not support Azure. If yes, **retain**, and revisit later. Consider [Azure Arc](https://www.m365.fm/learn/course/azure-architecture-professional/azure-arc-hybrid-architecture/) to manage it from Azure in the meantime.
4. **Is modernization planned in the next year or two, or does the workload have known performance or reliability problems?** If yes, do not rehost. Go to step 6 [2].
5. **Is it stable and compatible, and is speed the main driver?** **Rehost**, or **replatform** if a PaaS target removes real operational work with minimal code change [2]. For VMware estates, Azure VMware Solution is a rehost that keeps the hypervisor, and Azure Catalyst reports cover it next to VM rehosts [10].
6. **How deep is the change?** Code quality problems: **refactor**. Architecture limits scaling or innovation: **rearchitect**. Obsolete technology: **rebuild** [2].

Then check the answer against skills and time. CAF notes that more change brings more cloud value but "takes more time and more skills" [2]. If the team lacks either, rehost now and modernize in a later, funded wave.

## Assessment: the evidence behind every decision

A strategy is only as good as its inputs. CAF's assessment stage validates feasibility and cost before anyone approves a migration [3]. It asks for measured requirements rather than copying today's configuration into Azure [3]:

| Area | What to establish | Why it matters |
|---|---|---|
| Components and dependencies | Workload boundaries and dependencies | What must move together, and in which order |
| Performance and capacity | Utilization, peak demand, growth | Right-sizing instead of copying old servers |
| Infrastructure and software | OS and application compatibility | Blockers and required remediation |
| Security and compliance | Identity requirements, policies, data residency | Target architecture and region |
| Availability and recovery | Availability levels, recovery objectives | DR design |
| Connectivity | Network requirements, integrations | Data path and hybrid links |
| Migration constraints | Acceptable downtime, restrictions | Migration method per workload |

For code, CAF points to GitHub Copilot app modernization for .NET and Java, and to partner tools for other languages [3]. The assessment should separate changes required for migration from optional modernization [3].

Assessment ends with one of three outcomes per workload: keep the proposed strategy, change it, or defer the workload [3]. Approval then needs evidence on business value, financial justification, technical feasibility, readiness and risk acceptance, with "documented mitigation plans and accountable owners" for remaining risks [3]. And discovery has limits: automated tools "might not identify every workload or business dependency", so validate the data with workload owners [1].

### Where Azure Catalyst fits

Azure Catalyst (formerly Azure Migrate) is a free service that helps you "decide on, plan, and execute" a migration [11]. For strategy work, its value is evidence at scale:

- **Discovery** through an appliance, a Collector for air-gapped networks, or imported inventory [11]. Since November 2026, it can also analyze inventory exports from CMDBs and other tools (preview) [10].
- **Business case** with on-premises vs Azure total cost of ownership and year-over-year cash flow [11].
- **Decision Insights**, new in November 2026, generates a business case, application-aware assessments with target recommendations and proposed migration waves from the discovered inventory [10].
- **Reserved tags** (preview) record environment and migration intent, such as Migrate, Retain or Retire, and influence assessments and sizing [10].
- **Web app assessments** across App Service, Container Apps and AKS targets, with readiness, required code changes and effort (new targets in preview) [10].
- **GitHub Copilot modernization integration** (preview) adds code-level insight to support "refactor-versus-replatform decisions" [10].

The rename itself does not change your plan. Microsoft states that "existing projects and workflows continue to work as they do today" [10]. The new portal overview guides you through four stages: Discover, Decide, Plan and Execute [10].

Use these outputs as input, not as the answer. A tool can tell you a server is ready for an Azure VM. It cannot tell you that the application will be replaced by SaaS next year. The step-by-step tool walkthrough (appliance, sizing math, dependency analysis, replication) is in the Azure Administration course article [Azure Migrate (now Azure Catalyst) and Azure Lighthouse](https://www.m365.fm/learn/course/azure-administration-professional/azure-migrate-lighthouse/). We do not repeat it here.

## Turn the assessment into a business case

The strategy needs a budget, and the budget needs a business case that survives a CFO's questions. CAF suggests a three-to-five-year cost comparison of the current environment, the Azure environment, migration investment, transition costs and business benefits, and notes that a migration can be necessary even if operating costs rise [3]. Azure Catalyst's business case compares on-premises and Azure total cost of ownership, shows year-over-year cash flows, adds utilization-based insights on Azure targets and frames the shift from capital to operating expenditure [11]. That is a solid start, but three gaps are common in practice:

- **Parallel run costs.** During each wave you pay for both environments. CAF sets a fallback period that reflects "the cost of operating both environments" [4], so plan for the overlap.
- **License reuse.** Azure Hybrid Benefit for existing Windows Server and SQL Server licenses can lower Azure costs; Azure Catalyst reports include these savings [10]. CAF tells finance teams to reflect applicable pricing benefits [3].
- **Modernization value.** A pure TCO comparison favors rehosting, because refactoring costs money now and pays back later. Add the cost of migrating twice for workloads with modernization planned in the next year or two [2].

Present the business case per strategy, not as one number. Leadership can then see that retiring 40 servers saves money on day one, while replatforming the data estate buys future options.

## Plan the waves

CAF's roadmap guidance is short and practical [4]:

- **Group dependencies.** Migration groups hold workloads and components that must move together. "Uncertain dependencies might require further validation before groups are separated."
- **Prioritize.** Fixed business deadlines come first. Otherwise start with high-value workloads that need lower effort, such as lower-risk and representative ones. Complex critical workloads generally follow successful earlier waves. Low-value, high-effort workloads "warrant reconsideration".
- **Size the waves.** Early waves stay manageable; later waves can grow as the process becomes predictable.
- **Detail near-term waves.** "Near-term waves need more detail than later waves", which you refine as migration progresses.

Each wave also needs four decisions [4]:

| Decision | Options | CAF hint |
|---|---|---|
| Downtime method | Planned downtime or near-zero downtime | Downtime is simpler; near-zero downtime costs more in tooling and testing |
| Data path | ExpressRoute, VPN, encrypted internet, Azure Data Box | ExpressRoute if a circuit exists; Data Box for large data and low bandwidth |
| Failure plan | Rollback criteria, rollback feasibility, fallback period | Clear decision authority for each cutover |
| Roadmap approval | Formal sign-off | Material cost or duration changes trigger a review of the business case |

For the network side, see [ExpressRoute vs VPN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-expressroute-vs-vpn/).

## Prepare, execute, evaluate, decommission

**Prepare.** Resolve compatibility issues that block the approved Azure target, and keep optional modernization out of scope [6]. Prepare a workload landing zone and the resources that represent production, then validate connectivity, identity, functionality, performance, security and recovery against the assessment baseline, including business acceptance [6]. Use infrastructure as code to reproduce the tested configuration, and rehearse deployment and recovery procedures before production cutover [6]. A readiness review closes the stage [6].

**Execute.** Confirm the migration window, support coverage, production environment and change controls before you start [7]. Then follow either the planned-downtime sequence (stop, transfer, validate data, verify, cut over, validate) or the near-zero-downtime sequence with initial, ongoing and final synchronization [7]. "A completed cutover doesn't establish migration success": the workload must meet its acceptance criteria, then gets enhanced support until it is stable [7]. The source stays available for the approved fallback period [7].

**Evaluate.** After each wave stabilizes, compare business outcomes and Azure spending with the business case, check performance, security and operations, and feed lessons learned into the next wave [8]. Cost Management, Defender for Cloud and Azure Advisor help here [8]. Optional improvements belong in ongoing workload planning, not in an extended migration [8]. Cost control after the move is covered in [the FinOps unit](https://www.m365.fm/learn/course/azure-architecture-professional/finops-azure-cost-management/).

**Decommission.** Remove source resources progressively, once workloads meet acceptance criteria, the fallback period has ended, no dependencies remain, retained data is archived and workload owners approve [8]. Adjust licenses and contracts and track realized savings against the business case [8]. Until this step is done, you pay twice.

## Avoid a migration that blocks AI

The unit video's warning is easy to agree with and hard to act on. Here is how to translate it into decisions. The points are our recommendation, based on the CAF guidance cited.

**1. Make AI readiness an assessment criterion.** CAF's AI planning guidance says "data quality directly impacts AI model performance and determines which use cases you can implement successfully" and asks you to "document data sources, formats, quality, and accessibility" [13]. Add these columns to your migration assessment. You are already touching every database.

**2. Prefer platform services for data.** A database rehosted onto a VM keeps the old patching and backup routines and stays harder to connect to modern data and AI services. Replatforming to a managed database is often the cheapest moment to change this. Azure Catalyst reports can be tailored to a "PaaS (AI-ready)" strategy alongside VM and Azure VMware Solution rehosts [10].

**3. Do not rehost data silos.** If three applications each keep their own copy of customer data, migrating them one to one moves the silo to the cloud. Use the dependency map to find shared data and decide where the system of record should live.

**4. Fix identity and integration on the way.** Replace hardcoded accounts with managed identities. Point-to-point interfaces become APIs and messages ([unit 17](https://www.m365.fm/learn/course/azure-architecture-professional/azure-integration-services/)). AI agents need both: an identity they can be granted and APIs they can call.

**5. Count AI plans as modernization.** If AI features are planned on a workload in the next year or two, apply CAF's rule and fund that modernization now [2].

**6. Keep the landing zone AI-capable.** Model endpoints, private networking and governance belong in the platform, not in each project. The [AI gateway unit](https://www.m365.fm/learn/course/azure-architecture-professional/azure-ai-gateway/) covers the traffic side.

None of this means "refactor everything". Rehost remains the right answer for stable workloads with no data value and no change ahead [2]. The point is that the choice is made consciously, per workload.

## Worked example: a 300-server data center exit

**Situation.** A logistics company must leave its co-located data center within 18 months. It runs 300 servers: a Windows and SQL Server estate, a Java order platform, an old BizTalk integration hub, file servers and a dozen custom .NET apps. Leadership also wants AI-based delivery forecasting next year.

**Assessment.** The team deploys Azure Catalyst discovery, imports the CMDB export, tags environments and migration intent, and runs Decision Insights for a first business case and wave proposal [10]. Workload owners correct the dependency map in four workshops; they find two undocumented file shares used by the order platform [1].

**Decisions.**

| Workload group | Strategy | Reason |
|---|---|---|
| 40 servers with no owner or logins in 12 months | Retire | No business value [2] |
| HR and expense apps | Replace | SaaS available with little customization [2] |
| 120 stable Windows app servers | Rehost | Stable, compatible, deadline-driven [2] |
| SQL Server estate feeding forecasting | Replatform to managed databases | AI and analytics need the data next year [2][13] |
| Java order platform | Refactor | High maintenance cost; code tools find blockers early [2][3] |
| BizTalk hub | Rearchitect to Logic Apps and Service Bus | Product lifecycle and integration redesign (unit 17) |
| Domain controllers | Rebuild in Azure | CAF deploys new domain controllers instead of migrating them [2] |
| Two lab systems with licensed hardware | Retain, manage with Azure Arc | Hard constraint |

**Waves.** Wave 0 builds the landing zone. Wave 1 moves lower-risk, representative apps plus one database. Later waves grow and take on the complex workloads. Rollback criteria, a fallback period and roadmap approval exist before each wave [4].

**Result to measure.** Cost against the data center baseline, number of servers retired, and whether the forecasting team can access the replatformed data by the end of the project.

## Common mistakes

| Mistake | Better approach |
|---|---|
| "Lift and shift everything" as the strategy | Decide per workload; rehost is one of eight options [2] |
| Rehosting a workload with known problems | Rehosting doesn't fix them; replatform or refactor [2] |
| Trusting discovery data without owners | Validate dependencies in workshops [1] |
| Planning all waves in detail up front | Detail near-term waves, refine later ones [4] |
| Starting with the most complex critical workload | Start with lower-risk, representative workloads [4] |
| No rollback criteria | Define them before every wave [4] |
| Switching off the source too early | Keep it for the approved fallback period [4][8] |
| Never switching off the source | Decommission progressively with owner approval [8] |
| Migrating without a landing zone | Build the platform first [1] |
| Ignoring data and AI plans | Add data readiness to the assessment [13] |

## Limits and licensing (as of December 2026)

- **Azure Catalyst** is free for discovery, assessment and migration tooling; partner tools may charge [11]. Many 2026 features (CMDB import, reserved tags, wave planning, new web app targets, GitHub Copilot integration) are in preview [10].
- **CAF** is free guidance. It was reorganized in December 2026, and its new migration pages still say "Azure Migrate" [1][5]. Older CAF migration pages and assessments are being removed [5].
- **Azure Hybrid Benefit** savings depend on your existing license coverage; check eligibility before you count them [10].

## FAQ

### What are the 7 Rs of cloud migration in Azure?

Microsoft's Cloud Adoption Framework lists eight: retire, retain and replace as rationalization outcomes, then rehost, replatform, refactor, rearchitect and rebuild [2]. "7 Rs" lists usually merge or drop one of them. The App Modernization Guidance uses six [12].

### What is the difference between rehost and replatform?

Rehost moves a workload like for like with minimal changes, for example VM to VM. Replatform moves it to a modern hosting environment, such as a managed service or containers, with minimal code changes to reduce operations [2].

### When should I not lift and shift?

When the workload has performance or reliability problems, or when modernization is planned in the next year or two. CAF says rehosting does not fix existing problems [2].

### What is Azure Catalyst?

The new name of Azure Migrate since November 2026. It discovers, assesses and migrates servers, apps and data, and existing projects keep working [10][11].

### How do I plan migration waves?

Group dependent workloads, put fixed deadlines first, start with lower-risk representative workloads, keep early waves manageable and give near-term waves more detail [4].

### What should a migration rollback plan include?

Rollback criteria, decision authority, whether rollback is feasible without data loss, a fallback period for the source and tested recovery procedures [4][6].

### How do I make a cloud migration AI-ready?

Add data quality and accessibility to the assessment, prefer managed data platforms over rehosted databases where AI use is planned, break up data silos and fix identity and integration on the way [2][13].

## Conclusion and next steps

An Azure migration strategy is a set of deliberate, per-workload decisions backed by evidence. CAF gives you a four-stage method from planning to decommissioning and eight strategies with clear triggers [2][5]. Assessment, validated with owners, supplies the facts [3]. Azure Catalyst automates much of the discovery and planning, but the strategy stays with the architect [10][11]. The biggest risk is not a failed cutover; it is a successful migration that moves every old problem, including data silos that block AI.

Next steps:

1. Record drivers, scope, owners and a validated inventory for your top 20 workloads [1].
2. Run the decision sequence above and record the R and the reason per workload.
3. Add data readiness and the near-term modernization question to your assessment.
4. Define wave 1 in detail, including downtime method, data path, rollback criteria and approval.
5. Use the [Azure Migrate (now Azure Catalyst) walkthrough](https://www.m365.fm/learn/course/azure-administration-professional/azure-migrate-lighthouse/) for the tool steps, then continue with [unit 19 on platform engineering](https://www.m365.fm/learn/course/azure-architecture-professional/platform-engineering-azure/). All units are on the **[Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/)**.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page or in the source file metadata.

1. Migration readiness and discovery (last updated November 20, 2026). Microsoft Learn, Cloud Adoption Framework. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/readiness-discovery-inventory (S)
2. Migration strategies (last updated December 1, 2026). Microsoft Learn, Cloud Adoption Framework. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/rationalization-strategies (S)
3. Migration assessment (last updated November 20, 2026). Microsoft Learn, Cloud Adoption Framework. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/business-case-assessment (S)
4. Migration roadmap (last updated November 20, 2026). Microsoft Learn, Cloud Adoption Framework. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/roadmap-waves (S)
5. What's new in Microsoft's Cloud Adoption Framework (December 2026 reorganization; last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/whats-new (S)
6. Migration preparation (last updated November 20, 2026). Microsoft Learn, Cloud Adoption Framework. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/preparation-compatibility (S)
7. Migration execution (last updated November 20, 2026). Microsoft Learn, Cloud Adoption Framework. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/execution-cutover (S)
8. Migration evaluation and decommissioning (last updated November 20, 2026). Microsoft Learn, Cloud Adoption Framework. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/evaluation-decommission (S)
9. What is the Cloud Adoption Framework? (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/overview (S)
10. What's new in Azure Catalyst (last updated November 26, 2026; rename and November 2026 update, earlier 2026 updates). Microsoft Learn. https://learn.microsoft.com/en-us/azure/migrate/whats-new (S)
11. About Azure Catalyst (formerly Azure Migrate) (last updated October 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/migrate/migrate-services-overview (S)
12. The 6 Rs of application modernization (last updated May 19, 2025). Microsoft Learn, App Modernization Guidance. https://learn.microsoft.com/en-us/azure/app-modernization-guidance/plan/the-6-rs-of-application-modernization (S)
13. Plan for AI adoption (last updated October 15, 2026). Microsoft Learn, Cloud Adoption Framework. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/plan (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): CAF "Rationalize the digital estate" (5 Rs), Microsoft Learn "Migrate to Azure", Microsoft training module "Describe the Azure migration framework", IBM "The 7 R's of cloud migration", Domo "Cloud migration strategy" glossary.

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 18 "Migration strategy". Video: 0-yrv9yhD78 "Why Your Cloud Migration is an AI Disaster Waiting to Happen" (23:18). No English summary and no German transcript available; only the title was used to frame the AI section. Statements in the video could not be checked; recheck if a transcript appears.
- Boundaries: tool walkthrough (appliance, sizing, dependency analysis, replication, Lighthouse) is in the Azure Administration Professional unit 20 article and only linked; CAF as a whole is unit 1; landing zones unit 2; FinOps unit 5; Arc unit 7; integration and BizTalk unit 17; AI gateway unit 20.
- Rename: Azure Migrate is Azure Catalyst since November 2026 [10]; CAF pages still say Azure Migrate.
- Our recommendation, not from a source: the decision sequence (CAF has no decision tree), the six AI-readiness points (built on [2][6][10][13]), the worked example (illustrative), common mistakes table.
- Volatile: Catalyst preview features and naming, CAF page structure and R list. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from 13 sources opened today (Microsoft Learn: CAF pages via WebFetch, Azure Catalyst pages via raw.githubusercontent.com/MicrosoftDocs/azure-docs).
- Internal links: course page (3x), units 17 and 19 (prev/next), units 1, 2, 5, 7, 13, 20; Azure Administration Professional unit 20 (exists in repo); entities cloud-adoption-framework, mirko-peters (`data/entities.json`).
- No exam codes, no certification names, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 3,988.

### Round A: fact check 2026-12-08

- Confirmed: CAF was reorganized in December 2026. Microsoft removed the overarching Adopt methodology and moved migration into "Common scenarios" (CAF What's new, overview). The old Plan/Migrate pages cited in Round 1 (plan your migration, select-cloud-migration-strategy, assess, wave planning, adoption plan template, prepare, execute, optimize, decommission) are gone from the CAF source and replaced by a four-stage migration scenario: planning (discovery, strategies, assessment, waves), preparation, execution, evaluation and decommissioning.
- Corrected: five-step method replaced with the four stages; prerequisites and roles now from the readiness page; strategies now described as rationalization (retire, retain, replace) plus five migration strategies, still "8 Rs"; removed quotes no longer in CAF ("Don't rehost problematic workloads", "within two years", DHCP rebuild, domain controller quote, "remove options that conflict..."); two-year rule now "next year or two"; assessment table rebuilt on the seven new assessment areas with keep/change/defer outcomes and approval evidence; business case now includes CAF's three-to-five-year comparison; wave guidance rewritten (no more 25/50/75% checkpoints or "non-production first"); prepare/execute/evaluate/decommission section rewritten; Azure Hybrid Benefit claim now cited to Azure Catalyst reports; common mistakes, FAQ, limits and conclusion aligned. Sources 1 to 9 replaced with the December 2026 CAF pages (each opened); 10 to 13 unchanged and re-verified (Azure Catalyst rename and November 2026 features confirmed).
- Open: meta title still says "CAF Migrate" (Round B may want "CAF Migration"); competitive analysis was not re-searched; unit 1 (Cloud Adoption Framework) article should also reflect the Adopt removal.
- Word count (`wc -w`, H1 to end of conclusion): 4,213. No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Meta title changed from "CAF Migrate" to "CAF Stages, 8 Rs and Wave Planning" (60 characters) to match the December 2026 CAF structure; secondary keyword "Cloud Adoption Framework migrate" replaced with "Cloud Adoption Framework migration scenario" and "8 Rs of migration".
- Read through after the Round A rewrite: removed two steering-committee bullets that repeated the takeaways and the strategy table (near-term modernization, domain controllers); AI point 5 shortened; older CAF row now names its five Rs.
- Expert addition: Azure VMware Solution as the hypervisor-level rehost for VMware estates [10].
- Checked: short answer, FAQ (7), course page (2x), prev/next (units 17 and 19), tool steps only linked to azure-migrate-lighthouse.
- Open: competitive analysis not re-searched after the CAF reorganization.
- Word count (`wc -w`, H1 to end of conclusion): 4,200. No exam codes, no certification names, no em dashes, no YouTube links.
