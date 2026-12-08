# SEO metadata

| Field | Value |
|---|---|
| Meta title | Cloud Adoption Framework: Foundation, Scenarios, Pitfalls (57 characters) |
| Meta description | The Cloud Adoption Framework for Azure as of December 2026: foundation and common scenarios, strategy and planning decisions, and why strategies fail. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/cloud-adoption-framework/` |
| Main keyword | Cloud Adoption Framework |
| Search intent | Informational with a decision follow-up: "What is the Microsoft Cloud Adoption Framework, what does it ask us to decide, and how do we avoid the usual failures?" Audience: cloud architects, IT leads and platform owners who start or restart an Azure program |
| Secondary keywords | Microsoft Cloud Adoption Framework for Azure, CAF phases, CAF strategy, Azure adoption plan, cloud operating model, Azure charter, cloud governance team, CAF vs Well-Architected Framework, why cloud strategies fail, CAF Adopt phase removed |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,326 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Cloud Adoption Framework explained phases" and related queries. Page one is Microsoft Learn ("What is the Cloud Adoption Framework?"), the azure.microsoft.com CAF landing page, a Microsoft Learn training module, an IBM explainer on the Azure CAF and AWS pages for its own, unrelated framework of the same name.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "What is the Cloud Adoption Framework?" (November 20, 2026) | current two-part structure, links to every area | reference style, no worked example, no failure patterns |
| azure.microsoft.com CAF landing page | positioning, links to tools | marketing level, no decisions |
| Microsoft Learn training module on CAF | structured introduction | built on the older six-phase model with Adopt |
| IBM "Azure Cloud Adoption Framework" | neutral vendor view | still describes the older phase model, no December 2026 changes |
| AWS "What is a cloud adoption framework" | general concept | different framework, causes keyword confusion |

**Gaps this article fills:** Most explainers still teach "Strategy, Plan, Ready, Adopt, Govern, Manage". In December 2026 Microsoft removed the Adopt methodology and split the framework into a foundation and common scenarios. Several CAF assessments are being removed in January 2027. This article explains the current structure, the decisions in strategy and planning, how CAF relates to the Well-Architected Framework, and the concrete failure patterns from the second video with a fix for each. Landing zone design is unit 2 and is only introduced here.

---

# Cloud Adoption Framework for Azure: Foundation, Scenarios, Strategy and Why Cloud Strategies Fail

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** The Microsoft Cloud Adoption Framework (CAF) is "a decision-making framework that helps business and technology leaders make better and faster decisions for Azure" [1]. As of December 2026 it has two parts: a foundation that every organization needs (strategy, planning, architecture, governance, security, management) and common scenarios such as migration, AI, agents and sovereignty [1][2]. The separate Adopt phase is gone [2]. Cloud strategies rarely fail because Azure fails; they fail because outcomes, owners and money were never pinned to named workloads.

> **Key takeaways**
> - CAF is for organization-wide decisions. The Well-Architected Framework is for individual workloads. Microsoft says so directly [12].
> - The December 2026 restructure removed the overarching Adopt methodology and moved migration, modernization and cloud-native guidance into common scenarios [2]. Both unit videos still use the older six-phase model.
> - Strategy is now four decisions: Azure's role, technology preferences, success measures and an Azure charter [3].
> - Planning produces an operating model, named accountability, a funding and cost allocation approach, and a plan to close skill gaps [4].
> - Shared management, with one platform team and autonomous workload teams, is Microsoft's recommended operating model [4].
> - Several CAF assessments, including the Cloud Adoption Strategy Evaluator mentioned in the video, are deprecated and scheduled for removal in January 2027 [2].

> **About this unit:** This is unit 1 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers the framework that frames every later design decision. The next unit covers [Azure landing zone design](https://www.m365.fm/learn/course/azure-architecture-professional/azure-landing-zone-design/).

## What the Cloud Adoption Framework is, and what it is not

The first video in this unit, "Microsoft Cloud Adoption Framework Explained for Azure", uses an office building analogy: before departments move in, someone decides why the company is moving, plans which teams go first, installs the access control and wiring, writes the house rules and arranges facility management. That picture still works. CAF is the guidance for those company-level decisions, not a product you deploy.

Microsoft describes CAF as bringing "together proven practices and insights from across Microsoft to explain available options and their tradeoffs" [1]. The keyword is tradeoffs. CAF rarely says "always do X". It names the options, says when each fits and what it costs you.

Architects often mix up three Microsoft sources. They answer different questions:

| Source | Scope | Typical question | Owner in your organization |
|---|---|---|---|
| Cloud Adoption Framework | The whole Azure estate and the organization around it | "Who pays for shared networking? What is Azure's role next to on-premises?" | Cloud leadership, platform team, governance |
| Well-Architected Framework (WAF) | One workload | "How do we make this order system reliable and affordable?" | Workload team and its architect |
| Azure Architecture Center | Reference architectures and patterns | "What does a proven hub-and-spoke or AI chat design look like?" | Architects of both levels |

The WAF overview makes the boundary explicit: if you want to improve "a portfolio of workloads through centralized controls", WAF "might not fully apply" and you should "refer to Cloud Adoption Framework" [12]. WAF rests on five pillars: Reliability, Security, Cost Optimization, Operational Excellence and Performance Efficiency [12]. CAF itself now points detailed workload design to the Architecture Center and WAF [2]. In practice, CAF sets the frame (landing zone, policies, funding, operating model) and WAF shapes each workload inside it.

## The December 2026 restructure: from six phases to foundation plus scenarios

If you learned CAF before late 2026, you learned a lifecycle: Strategy, Plan, Ready, Adopt, Govern, Manage, often with Secure and Organize as cross-cutting methodologies. Both videos in this unit still use that model. It is now outdated; the unit description on the course page already uses the new structure.

Microsoft's What's new page for December 2026 states that the framework "now has two main areas", Foundation and Common scenarios, and that "we removed the overarching Adopt methodology and moved its migration, modernization, and cloud-native guidance into Common scenarios" [2]. The overview page (November 20, 2026) lists the foundation as six areas, each with one key decision [1]:

| Foundation area | Key decision (Microsoft's wording) [1] | What you produce |
|---|---|---|
| Strategy | How to navigate Azure adoption? | Azure's role, technology preferences, success measures, charter |
| Planning | How to prepare for Azure adoption? | Operating model, accountability, funding, skilling and support plan |
| Architecture (Ready) | How to design an Azure landing zone? | Platform landing zone and a way to hand out workload landing zones |
| Governance | How to govern usage of Azure? | Risk list, governance policies, enforcement and monitoring |
| Security | How to secure our estate on Azure? | Security responsibilities, posture and incident process |
| Management | How to manage and grow with Azure? | Operations baseline, monitoring, protection, cost control |

The common scenarios are Agents, AI, Azure VMware Solution, Cloud-native, Migration, Modernization, Sovereignty and Unified data platform [1]. Each builds on the same foundation.

Three related changes matter if you use older CAF material:

1. **Organize is deprecated.** The separate Organize methodology was deprecated with a removal date of November 30, 2026 [2]. The second video's advice to create separate teams for cloud strategy, adoption, governance and operations comes from that older guidance. The older "Define your team" article now carries a deprecation notice with removal on December 30, 2026 [14]. The current planning guidance talks about a platform team and workload teams instead [4].
2. **Assessments are going away.** Microsoft deprecated the Cloud Adoption Strategy Evaluator, Cloud Governance, Cloud Journey Tracker, Developer Velocity Assessment and the Strategic Migration Assessment and Readiness Tool, with removal planned for January 2027. Removal "will also delete saved progress and previous results" [2]. The second video recommends the Strategy Evaluator; export any results now.
3. **Terminology changed.** "Application landing zones" are now "workload landing zones" since October 2026 [2]. The first video uses the old term.

The old motivation catalog is also deprecated and scheduled for removal on December 30, 2026 [13]. Its examples (reduce business risk, accelerate innovation, enhance agility and efficiency) are still useful as a brainstorming list, but the current strategy article asks for fewer, prioritized motivations with measures [3].

## Strategy: four decisions, not a vision statement

The current strategy article states its outcome plainly: a "clear Azure adoption strategy that aligns Azure investments with business priorities and defines how leaders measure success" [3]. It does that through four decisions.

### 1. Azure's role

Azure's role "tells teams where to build and run workloads by default" [3]. Microsoft names four options and the trade-off of each:

| Role | When it fits [3] | Main trade-off [3] |
|---|---|---|
| Cloud-only | Startups, organizations without existing infrastructure | Ongoing consumption costs that need active management |
| Multi-cloud | Existing investments or requirements justify several providers | Operational complexity, skills and vendor relationships across platforms |
| Hybrid | Established organizations with existing systems | Running both environments raises cost and complexity |
| On-premises-first | Regulation or investments favor own infrastructure | Capital expenditure, slower provisioning, less access to new capabilities |

The architect's job here is to make the default explicit. For hybrid, Microsoft asks whether new workloads go to Azure by default ("cloud-first") and whether either environment serves as disaster recovery for the other [3]. For multi-cloud, the strategy should define which cloud is the default per workload category and whether clouds serve distinct purposes or redundancy [3]. Leaving these open guarantees a debate in every project meeting.

### 2. Technology preferences

Preferences are broad defaults, "such as a preference for platform as a service (PaaS) over infrastructure as a service (IaaS)" [3]. Two warnings from Microsoft are worth quoting in your own strategy:

- Do not assume that PaaS or SaaS moves every responsibility to Microsoft, "because your organization always keeps responsibility for its data and identities" [3].
- Moving workloads with minimal changes lowers migration risk, but it "doesn't fix existing performance or reliability problems" [3].

State the preference and its reason, and leave the workload architecture to the workload team [3].

### 3. Success measures

The strategy should "set at least one measure for each business motivation", record a baseline, name an owner and review results on a set cadence [3]. Microsoft adds a point that finance teams often miss: "Leaders shouldn't measure cost alone", because cost-only decisions can undermine business goals [3].

### 4. The Azure charter

The charter is the announcement that turns leadership decisions into direction for teams. It states the decision, the prioritized motivations and the outcome that proves success for each [3]. Microsoft warns against announcing before business and technical stakeholders agree on goals, "because early alignment prevents miscommunication and costly rework later" [3].

### A strategy line that survives the kickoff meeting

The second video, "Why Your Azure Cloud Strategy Fails (And How to Fix It)", proposes a simple test: can a technical lead, a finance analyst and a business sponsor read the strategy and point to the same service, the same workload and the same expected result? Its formula ties every motivation to four things: a workload, an Azure service, a metric and a review cadence. That matches Microsoft's requirements for measures, owners and reviews [3]. A practical template:

> *Motivation* (priority 1: reduce operating cost) → *workload* (payroll database) → *target service* (a managed database service, chosen by the workload team) → *measure* (maintenance hours per month, baseline 60) → *owner* (head of finance IT) → *review* (quarterly operations review).

Compare that with "future-proof our data layer". Only one of them tells anyone what to build.

## Planning: operating model, accountability and money

The planning article's outcome: "an agreed cloud operating model, documented accountability for cloud activities, and a financial management approach", plus a plan to close capability gaps "before production adoption" [4].

### Operating model

Microsoft recommends **shared management**: a platform team runs the platform landing zone and implements organizational policies through platform controls; workload teams manage their own resources within those standards and "should make workload-specific decisions without requiring central approval for routine activities" [4]. Two alternatives exist [4]:

| Model | Fits | Risk |
|---|---|---|
| Central team runs everything | Small organizations with a few workloads | Becomes a bottleneck as workloads grow |
| Shared management (recommended) | Most organizations | Needs clear platform and workload boundaries |
| Business units with their own platform teams | Large or highly regulated organizations | "Standards drift unless governance stays central" |

This choice drives landing zone design in unit 2. A central-only model needs fewer, larger subscriptions; shared management needs subscription vending and policy-driven guardrails.

### Accountability

Planning assigns owners for overall Azure adoption, financial management, governance, security, management, the platform, each workload and enterprise integration [4]. Three details make this concrete:

- **Separate governance from enforcement.** "Governance ownership should remain distinct from technical enforcement." The platform team translates approved policies into controls; it should not decide policy by implementation choice [4].
- **Every workload needs an owner before production.** "Shared management shouldn't create uncertainty about who responds when a workload experiences a problem" [4].
- **Integration has two sides.** When Azure workloads connect to Microsoft 365, Fabric or on-premises systems, each system's team owns its standards, and both sides coordinate changes [4].

### Money: funding, allocation and FinOps

Azure's consumption pricing changes finance processes, not only IT. Microsoft lists decisions that should exist before significant spending starts [4]:

| Decision | Options [4] | Practical default |
|---|---|---|
| Who pays | Central funding, distributed funding, combined funding | Combined: central budget for shared platform, workload owners pay their consumption |
| How costs are attributed | Showback (reports only) or chargeback (costs move to team budgets) | Showback first, chargeback once attribution is reliable |
| Who sees the bill | Finance sees totals, workload owners see their share, invoices reconcile | Billing access set up before the first production workload |
| How spend is managed | Financial reviews, cost optimization, accountable owners | Monthly review per workload with forecast versus actual |

Microsoft also asks finance to review accounting and tax treatment and to align existing maintenance contracts with migration schedules to avoid "unnecessary overlapping costs or premature termination fees" [4]. FinOps in depth is [unit 5 of this course](https://www.m365.fm/learn/course/azure-architecture-professional/finops-azure-cost-management/).

### Skills and support

The goal "isn't to make every team an Azure expert" but to give each team enough expertise for its responsibilities [4]. Microsoft recommends sandbox environments for hands-on learning and a deliberate decision on external help: temporary assistance with knowledge transfer, or ongoing managed services with service levels. Either way, "your organization should retain accountability for its Azure environment regardless of who performs the work" [4].

## Architecture (Ready): the landing zone in one paragraph

The architecture area answers one question: how to design an Azure landing zone [1]. A landing zone has a platform landing zone (shared governance, security and services, usually one per Microsoft Entra tenant) and workload landing zones (one per workload, holding its development, test and production subscriptions) [9]. The decisions there, such as how many subscriptions, which topology, which implementation option and how to vend subscriptions, are the subject of [unit 2 on landing zone design](https://www.m365.fm/learn/course/azure-architecture-professional/azure-landing-zone-design/). The point for this unit: the landing zone implements the operating model you chose in planning. If planning is vague, the landing zone becomes a political fight, which is exactly what the second video describes.

## Governance, security and management as ongoing disciplines

These three areas are not phases you finish. They run for as long as you use Azure.

### Governance

CAF's governance guidance starts with a small, cross-functional cloud governance team with executive sponsorship and the authority to "define cloud governance policies and take corrective measures for noncompliance" [5]. Its core loop is: engage stakeholders, assess risks, document policies, enforce them and monitor compliance [5]. Microsoft's example RACI makes the governance team accountable for assessing risks and enforcing policy while platform and workload teams are responsible for the actual work [5].

Risk assessment is the step most teams skip. CAF proposes a risk list with fields such as probability, impact, priority, management strategy (mitigate, accept, avoid or transfer), enforcement, owner and closure date [6]. A risk list gives policy a reason: "deny public IP addresses on databases" becomes a mitigation for a named risk with an owner, not an arbitrary rule. Automating these policies with Azure Policy is [unit 3, governance at scale](https://www.m365.fm/learn/course/azure-architecture-professional/azure-governance-automation/). The admin-level mechanics are in the [Azure Policy vs RBAC article](https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/) of the Azure Administration Professional course.

### Security

The Secure methodology applies "across every methodology phase" and centers on four themes: modernize security posture, prepare for and respond to incidents, apply the confidentiality, integrity and availability triad, and sustain posture over time [7]. For posture tracking, Microsoft points to secure score in Microsoft Defender for Cloud, coupled with risk-based metrics such as exposure of high-privilege identities [7]. The planning article adds the accountability split: the security function sets requirements, the platform team implements platform controls, workload teams own workload security [4].

### Management

The management guidance splits responsibilities between a central platform function and workload teams across compliance, security, resource management, deployment, development, monitoring, cost, reliability and performance [8]. Two examples show the pattern: the platform team defines reliability requirements (SLO, RPO, RTO) per workload priority and runs central disaster recovery solutions, while workload teams design to meet them; the platform team allocates budgets and monitors overall spend, while workload teams optimize their design and respect the budget [8]. Monitoring architecture and business continuity have their own units later in this course.

## Common scenarios: where migration, AI and sovereignty now live

Each common scenario assumes the foundation is in place and adds only the decisions specific to its goal. Because Adopt is gone, migration guidance now sits in the Migration scenario. Microsoft reorganized it into one sequence from readiness and discovery through planning, preparation, execution, and evaluation with decommissioning [2]. The first step covers prerequisites, roles, skills and a workload inventory [10]. The CAF page still names Azure Migrate as the discovery tool for on-premises servers and databases at no extra cost [10]. That service was renamed: "Azure Migrate is now Azure Catalyst," Microsoft wrote in November 2026, adding that existing projects and workflows "continue to work as they do today" [11]. Catalyst now offers a guided journey in four stages, Discover, Decide, Plan and Execute, and "Decision Insights" that generates a business case, assessments and proposed migration waves from discovered inventory [11]. The second video's advice to base business cases on a migration assessment rather than slides still applies; the tool has a new name.

Migration strategy is [unit 18 of this course](https://www.m365.fm/learn/course/azure-architecture-professional/azure-migration-strategy/); the hands-on tooling is covered in the [Azure Migrate (now Azure Catalyst) and Lighthouse article](https://www.m365.fm/learn/course/azure-administration-professional/azure-migrate-lighthouse/) of the administration course. AI gateways are [unit 20](https://www.m365.fm/learn/course/azure-architecture-professional/azure-ai-gateway/).

## Why cloud strategies fail, and how to fix each failure

The second video argues that Azure itself is almost never the reason. It names a set of recurring failures. Each one maps to a current CAF decision:

| Failure pattern (video) | What it looks like | CAF fix |
|---|---|---|
| Buzzword strategy | "Digital transformation", "innovation at scale", no workload named | Success measures per motivation with baseline and owner [3] |
| Business case without numbers | Savings promised without an assessment or pricing model | Financial planning with documented assumptions, known versus uncertain costs [4]; assessment data from Azure Catalyst [11] |
| Strategy dies in SharePoint | Document never reopened after kickoff | Named owner and review cadence for every measure [3] |
| Scope creep | "We'll migrate all current and future workloads" | Prioritized motivations in the charter [3]; start with a visible, bounded workload |
| Turf wars | Network and security argue over who owns identity; developers wait | Operating model and named accountability before production [4] |
| Governance arrives late | Policies only after an audit finding | Governance team and risk list early, policies enforced by the platform [5][6] |

The video's scope advice deserves emphasis: pick workloads that are visible, valuable and low on integration effort, migrate one, validate the landing zone and governance model against it, then expand. That is the same "start small and expand" logic that drives landing zone design in unit 2.

The video's people advice is also sound, with one correction. It recommends a Cloud Center of Excellence with at least security and identity, network operations and finance at the table, and three named owners for identity and access, billing and patching. Keep the named owners. Note that the specific team structure it cites comes from the deprecated Organize guidance [2]; the current framework expresses the same idea as a platform team, workload teams and a governance function with clear accountability [4].

## Worked example: one-page strategy and plan for a mid-sized manufacturer

The company: 1,800 employees, two data centers, a hardware refresh due in 18 months, Microsoft 365 already in use. The CIO wants "cloud". Here is how a CAF-aligned start looks in four weeks. The numbers are illustrative.

**Week 1, strategy decisions (one page):**

- Azure's role: hybrid, cloud-first for new workloads. Plant floor systems stay on-premises; Azure is the disaster recovery site for the ERP database.
- Technology preference: PaaS where practical; lift and shift allowed for the first wave to meet the hardware deadline.
- Motivations in priority order: avoid the hardware refresh, improve recovery for ERP, speed up release of the customer portal.
- Measures: data center capital spend avoided (baseline: refresh quote), ERP recovery time objective (baseline: 24 hours, target: 4 hours), portal release frequency (baseline: quarterly). Each with an owner and a quarterly review.

**Week 2, operating model and accountability:** shared management. A four-person platform team, workload teams for ERP, portal and reporting. Owners named for Azure overall (CIO), billing (finance controller), identity and access (security lead), patching (operations lead). Governance team of five with the CFO as sponsor.

**Week 3, money:** combined funding. The platform budget is central; ERP and portal pay their consumption. Showback reports monthly from Cost Management; chargeback is deferred to year two. Finance reviews depreciation impact and the timing of the data center maintenance contract.

**Week 4, readiness:** risk list with ten entries (for example, data residency, public exposure of databases, uncontrolled spend), skills gaps for the platform team, a partner engaged for landing zone setup with knowledge transfer written into the contract, and a discovery project in Azure Catalyst for the first wave.

What is deliberately not in the plan: migrating everything, rebuilding analytics and a new VDI platform in the same year. Those go into later waves once the first measures show results.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Teaching the six-phase model as current | Teams look for an Adopt phase that no longer exists | Use foundation plus scenarios [1][2] |
| Using CAF to design a single workload | CAF is portfolio guidance | Use WAF and the Architecture Center for workload design [12] |
| Cost as the only success measure | Cheap but useless outcomes | Pair cost with value measures [3] |
| No decision on shared platform funding | Firewalls and monitoring have no budget owner | Fund shared services explicitly, even with distributed funding [4] |
| Platform team decides policy | Implementation choices become rules | Governance defines, platform enforces [4] |
| Waiting for the perfect strategy | Months of workshops, no workload moved | One page of decisions, then a first workload |
| Relying on deprecated assessments | Saved results disappear in January 2027 | Export results now and keep your own records [2] |

## Limits and status to know (as of December 2026)

- CAF is free guidance. There is no license; costs come from the Azure resources you deploy.
- The framework changes often. Microsoft's roadmap lists further work on region selection, the landing zone architecture guidance and monitoring guidance [2]. Check the What's new page before you base a design document on a specific article.
- The public CAF GitHub repository no longer accepts external pull requests and "won't be accessible after December 2026" [2]. Feedback goes through the Microsoft Learn page feedback option.
- Several product-specific CAF scenarios were removed in 2026, including SAP, Oracle, Azure Arc and Azure Virtual Desktop. Microsoft points to product documentation, the Architecture Center and WAF instead [2].
- The deprecated assessments listed above are scheduled for removal in January 2027 [2].

## FAQ

### What are the phases of the Microsoft Cloud Adoption Framework?

As of December 2026 CAF no longer uses a single phase sequence. It has a foundation of six areas (Strategy, Planning, Architecture or Ready, Governance, Security, Management) and eight common scenarios such as Migration, AI and Sovereignty [1]. The former Adopt phase was removed in December 2026 [2].

### What is the difference between the Cloud Adoption Framework and the Well-Architected Framework?

CAF covers organization-wide decisions across all workloads: strategy, funding, operating model, landing zones and governance. WAF covers the design of a single workload along five pillars. Microsoft refers you to CAF when you want to improve a portfolio of workloads through centralized controls [12].

### Is the Cloud Adoption Framework only for migrations?

No. Migration is one of eight common scenarios. Others are AI, agents, cloud-native, modernization, Azure VMware Solution, sovereignty and unified data platform [1]. The foundation applies to all of them.

### Is the Cloud Adoption Strategy Evaluator still available?

It is deprecated. Microsoft plans to remove it, together with other CAF assessments, in January 2027, and removal deletes saved progress and results [2].

### Who should own the cloud adoption strategy?

Microsoft recommends assigning overall accountability for Azure adoption to "someone with authority to align cloud investments with business objectives" [4]. Each success measure also needs a named owner [3].

### What is the recommended cloud operating model in CAF?

Shared management: a platform team manages the platform landing zone and shared resources, and workload teams manage their own resources within platform standards [4].

### Why do most cloud strategies fail?

In practice the causes are organizational: vague goals without measures, business cases without numbers, unclear ownership, scope that grows until nothing ships, and governance that arrives after the first incident. Each has a direct counter in CAF's strategy and planning decisions [3][4].

## Conclusion and next steps

The Cloud Adoption Framework is a set of decisions, not a document template. As of December 2026 it asks you to settle the foundation once (Azure's role, preferences, measures, operating model, accountability, funding, landing zone, governance, security, management) and then pursue scenarios such as migration or AI on top of it. The videos in this unit explain the ideas well but use the older six-phase vocabulary; map them to the current structure as shown above.

Start this week:

1. Write a one-page strategy: Azure's role, two or three preferences, prioritized motivations with measures, baselines and owners.
2. Decide the operating model and name the owners for Azure overall, billing, identity and access, and operations.
3. Decide who funds shared platform services, and start with showback.
4. Export any results from deprecated CAF assessments before January 2027.
5. Pick one visible, bounded workload for the first wave.

Next, continue with [unit 2 on Azure landing zone design](https://www.m365.fm/learn/course/azure-architecture-professional/azure-landing-zone-design/), where the operating model becomes management groups, subscriptions and guardrails. Glossary entries on m365.fm: [Cloud Adoption Framework](https://www.m365.fm/entity/cloud-adoption-framework/), [Azure Well-Architected Framework](https://www.m365.fm/entity/azure-well-architected-framework/), [Azure landing zone](https://www.m365.fm/entity/azure-landing-zone/), [FinOps](https://www.m365.fm/entity/finops/) and [Azure Migrate](https://www.m365.fm/entity/azure-migrate/). All units are on the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Dates are the "last updated" date on the page or, for pages read from the MicrosoftDocs GitHub source, the `ms.date` in the page metadata.

1. What is the Cloud Adoption Framework? (ms.date November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/overview (S)
2. What's new in Microsoft's Cloud Adoption Framework (ms.date November 24, 2026; December 2026 reorganization, November 2026 deprecations, October 2026 terminology). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/whats-new (S)
3. Strategy for Azure adoption (ms.date November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/strategy/azure-adoption-strategy (S)
4. Planning for Azure adoption (ms.date November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/plan/azure-adoption-planning (S)
5. Build a cloud governance team (ms.date May 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/build-cloud-governance-team (S)
6. Assess cloud risks (ms.date May 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/assess-cloud-risks (S)
7. Secure overview (ms.date September 12, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/secure/overview (S)
8. Ready your Azure cloud operations (ms.date April 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/manage/ready-cloud-operations (S)
9. What is an Azure landing zone? (ms.date July 24, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/ (S)
10. Migration readiness and discovery (ms.date November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/migration/readiness-discovery-inventory (S)
11. What's new in Azure Catalyst (ms.date November 26, 2026; rename from Azure Migrate). Microsoft Learn. https://learn.microsoft.com/en-us/azure/migrate/whats-new (S)
12. What is the Azure Well-Architected Framework? (last updated March 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/what-is-well-architected-framework (S)
13. Determine your motivations, mission, and objectives (deprecated, removal December 30, 2026; ms.date February 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/strategy/motivations (S)
14. Define your team (deprecated, removal December 30, 2026; ms.date February 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/strategy/define-your-team (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): azure.microsoft.com Cloud Adoption Framework page, Microsoft Learn training module "Introduction to the Cloud Adoption Framework", IBM "Microsoft Azure Cloud Adoption Framework (CAF)", AWS "What is a cloud adoption framework".

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 1 "Cloud Adoption Framework". Videos: humZmjjy4sA "Microsoft Cloud Adoption Framework Explained for Azure" (18:51; English summary and chapters read; office building analogy reused) and 4_8MDIAhtfg "Why Your Azure Cloud Strategy Fails (And How to Fix It)" (20:06; no English summary; German transcript read in large parts: strategy, business case, forgotten strategy, scope creep, people and CCoE).
- Outdated in the videos (flagged in text): six-phase model with Adopt (removed December 2026), "application landing zones" (now workload landing zones), Cloud Adoption Strategy Evaluator (deprecated, removal January 2027), separate teams for strategy/adoption/governance/operations (deprecated Organize guidance), Azure Migrate (now Azure Catalyst).
- The course unit text in `data/courses.json` was updated on December 8, 2026 to "Foundation and scenarios: strategy, planning, landing zones, governance, security and management, and why cloud strategies fail." The article matches it.
- Boundaries: landing zone design (unit 2), governance automation (unit 3), FinOps (unit 5), migration strategy (unit 18) only linked. Admin-level Policy and Catalyst articles linked, not repeated.
- CAF pages were read from raw.githubusercontent.com/MicrosoftDocs/cloud-adoption-framework (ms.date); WAF overview via WebFetch.
- Our recommendation, not from a source: the strategy line template, the "practical default" column in the money table, the worked example (illustrative), the failure-to-fix mapping.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary of humZmjjy4sA, the German transcript of 4_8MDIAhtfg and 14 sources opened today (all Microsoft Learn; CAF pages read from the MicrosoftDocs GitHub source).
- Internal links: course page (3x), next unit 2 (no previous unit), units 3, 5, 18, 20 of this course (slugs from `artikel-slugs.txt`); Azure Administration Professional units azure-policy-vs-rbac and azure-migrate-lighthouse (files present in `imports/courses/en/`); entities cloud-adoption-framework, azure-well-architected-framework, azure-landing-zone, finops, azure-migrate, mirko-peters (`data/entities.json`).
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Verified against the MicrosoftDocs cloud-adoption-framework source (December 8, 2026): What's new (ms.date November 24, 2026) confirms the December 2026 reorganization into Foundation and Common scenarios and the removal of the Adopt methodology [2]; overview lists six foundation areas and eight scenarios including Azure VMware Solution [1].
- Re-verified: Cloud Adoption Strategy Evaluator and four other assessments deprecated, removal January 2027, saved results deleted [2]; Organize removal November 30, 2026 [2]; motivations and define-your-team removal December 30, 2026 [13][14]; workload landing zone rename October 2026 [2]; SAP, Oracle, Arc and AVD articles removed and GitHub repo closing [2]; all quoted strategy and planning sentences [3][4]; WAF portfolio sentence and five pillars [12]; Azure Catalyst rename, four-stage journey and Decision Insights [11]; "no extra cost" discovery [10].
- No corrections needed. Course unit text in `data/courses.json` (modules[0]) still says "adopt"; not edited, replacement text proposed in the Round A report.
- Word count (`wc -w`, H1 to end of conclusion): 4,280.

### Round B: critic/SEO/expert 2026-12-08

- Course description in `data/courses.json` now uses "Foundation and scenarios"; removed the claim that the unit description still uses the six-phase model and updated the editorial note.
- Meta title, meta description and H1 now name "Foundation" and "Scenarios" (current structure as the main differentiator); H2 renamed to "Common scenarios".
- Migration scenario aligned with unit 18 (azure-migration-strategy): one sequence from readiness and discovery through planning, preparation, execution, and evaluation with decommissioning [2] (re-read on the MicrosoftDocs What's new source today).
- No exam codes, certification names, em dashes or YouTube links. Word count (`wc -w`, H1 to end of conclusion): 4,326.
