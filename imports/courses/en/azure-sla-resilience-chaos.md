# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Composite SLA: SLA Math, Failure Modes, Chaos Studio (58 characters) |
| Meta description | Calculate an Azure composite SLA the right way, know its limits, run failure mode analysis and test resilience safely with Azure Chaos Studio. (142 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-sla-resilience-chaos/` |
| Main keyword | Azure composite SLA |
| Search intent | Informational with a practical follow-up: "How do I calculate the composite SLA of my Azure architecture, what does the number really mean, and how do I prove the design survives failures?" Audience: cloud architects, SRE and platform teams |
| Secondary keywords | composite SLA calculation, Azure SLA vs SLO, SLA service credits, failure mode analysis Azure, Well-Architected reliability pillar, Azure Chaos Studio, chaos engineering Azure, Chaos Studio Workspaces, resilience testing |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4558 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure composite SLA calculation Chaos Studio resilience testing" and "Azure composite SLA". Page one shows the Well-Architected page "Architecture strategies for defining reliability targets", the Learn article "How to read a service-level agreement", a Learn training unit on SLAs for SAP workloads, Azure blog posts on Chaos Studio ("Advancing Microsoft Azure resilience with Chaos Studio", "Proving application resilience on Azure with Chaos Studio") and the Chaos Studio product and pricing pages.

| Page | Strengths | Gaps |
|---|---|---|
| Well-Architected "defining reliability targets" | composite SLO example, downtime table, flow-based targets | no parallel (multi-region) formula, no link to testing |
| Learn "How to read a service-level agreement" | honest about credits, exclusions and composite SLA limits | no worked calculation |
| Azure blog posts on Chaos Studio | motivation and early feature tours | written for the classic experiment model, not Workspaces and Scenarios |
| Chaos Studio product and pricing pages | positioning, billing unit | no design method, price not shown without sign-in |

**Gaps this article fills:** It connects the three steps most pages treat separately: calculate a composite SLA (serial and parallel) and know why Microsoft calls the result an approximate upper limit, find the weak points with failure mode analysis, then turn the findings into chaos experiments. It explains both Chaos Studio models as of December 2026 (Workspaces with Scenarios and the legacy Experiments model) and how to run them safely. RPO, RTO tiers and DR patterns are in the previous unit and are only linked here.

---

# Azure Composite SLA: SLA Math, Failure Mode Analysis and Resilience Testing with Chaos Studio

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** An Azure composite SLA is the availability you get when several services must all work for a flow: multiply their SLA percentages for components in series, and use 1 minus the product of the failure probabilities for redundant components in parallel. Microsoft warns that this number is only "an approximate maximum limit" because it assumes independent failures and ignores each SLA's conditions [1]. Use it to compare designs, then find real weak points with failure mode analysis and prove them with fault injection in Azure Chaos Studio [3][8][9].

> **Key takeaways**
> - An SLA is a contract with service credits, not a promise that the service stays up. Credits "don't cover lost revenue, customer attrition, or reputational damage" [1].
> - Serial dependencies multiply: four services at 99.98%, 99.95%, 99.80% and 99.99% give about 99.72%, roughly two hours of downtime per month [2].
> - Redundancy in parallel raises availability, but a single global component in front of both regions caps the result.
> - Set your own service-level objectives (SLOs) per flow. "Sometimes, you need stricter SLOs than your service providers' SLAs combined" [1].
> - Failure mode analysis (FMA) finds the dependencies and failure points; chaos experiments prove whether your mitigations work [7][8].
> - Chaos Studio has two models in December 2026: Workspaces with Scenarios, the current model, and Experiments (classic), the legacy model [10].

> **About this unit:** This is unit 10 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. It covers composite SLAs, outages and Chaos Studio. Recovery targets, DR tiers and multi-region patterns are in the previous unit, [business continuity design](https://www.m365.fm/learn/course/azure-architecture-professional/azure-backup-site-recovery-bcdr/).

## SLA, SLO and SLI: three different numbers

Microsoft's Learn article on reading SLAs separates three numbers that architects often mix up [1]:

| Term | What it is | Who owns it |
|---|---|---|
| SLA (service-level agreement) | "A contractual commitment between a service provider and a customer" with "precise definitions, conditions, and exclusions" | Microsoft (for Azure services) |
| SLO (service-level objective) | "An internal reliability target that you set for your own workload" | You |
| SLI (service-level indicator) | The measured value, for example the share of successful checkout requests | You (from monitoring) |

The SLI is what you measure. "An SLA describes the *minimum* guarantee that the service provider commits to. An SLO reflects the reliability that your *users* actually need" [1].

### What an SLA really gives you

Microsoft's own article is unusually frank about the limits of SLAs [1]:

- **Credits, not uptime.** If the provider misses the level, "the customer receives compensation, usually in the form of service credits", typically "a percentage of the monthly service fee for the affected service".
- **No automatic payout.** Providers "don't usually apply them automatically". Claims have deadlines, commonly "30 to 60 days after the end of the billing month". Miss it and "you forfeit the credit".
- **Conditions.** "SLAs apply only when you meet specific preconditions, such as configuration requirements, deployment topologies, or operational behaviors." A single-instance deployment "might have a lower SLA than a multiple-instance deployment".
- **Exclusions.** "Planned maintenance, force majeure, customer-initiated actions, misconfiguration, exceeded quotas, malformed requests, and preview or unsupported features" are commonly excluded.
- **Measurement window.** SLAs "usually measure uptime over a billing period, not in real time. A service can experience an outage that lasts several minutes and still meet its SLA for the month."
- **Read the definitions.** "A premium tier SLA might define downtime more broadly (better coverage) rather than increase the uptime percentage."

The shared responsibility model adds one more point: "You're responsible for understanding and meeting these conditions; Microsoft doesn't monitor or enforce your eligibility" [3].

Microsoft publishes the contractual terms in the "Service Level Agreements (SLA) for Online Services" documents, which cover "Azure, Dynamics 365, Office 365, and Intune"; the most recent English version listed on December 8, 2026 is dated December 2026 [4]. Look up current percentages there instead of copying them from blogs.

## What a percentage means in minutes

Percentages hide how much downtime they allow. The Well-Architected reliability targets page gives this table [2]:

| Objective | Per week | Per month | Per year |
|---|---|---|---|
| 99% | 1.68 hours | 7.20 hours | 3.65 days |
| 99.9% | 10.10 minutes | 43.20 minutes | 8.76 hours |
| 99.95% | 5 minutes | 21.60 minutes | 4.38 hours |
| 99.99% | 1.01 minutes | 4.32 minutes | 52.56 minutes |
| 99.999% | 6 seconds | 25.90 seconds | 5.26 minutes |

An SLO of 99.99% allows about four minutes per month. If your failover takes ten minutes, one failover per month breaks the SLO, whatever the composite math says.

## Composite SLA math

A checkout request may pass through a global load balancer, an app tier, a cache, a database and a key store. The flow's availability combines all of them.

### Components in series: multiply

If every component must work for the flow to work, multiply the availabilities. Microsoft's reliability targets page says "a composite SLO value is a product distribution of the contributing factors" and gives the example "99.95% × 99.99999% = ~99.95%" [2].

Its worked example uses adjusted SLO values for four components: Azure Front Door 99.98%, Container Apps 99.95%, SQL Managed Instance 99.80% and Private Link 99.99%. The composite value is 99.72% [2]. In minutes, that is about 121 minutes of allowed downtime per month (0.28% of a 30-day month, our calculation). Four components that each look "highly available" add up to a flow that may be down for two hours a month.

In Microsoft's example the team adjusted the values to what it predicts, not just to the contractual SLA [2]. The weakest link dominates.

### Components in parallel: one minus the joint failure

If two independent copies can each serve the flow, the flow only fails when both fail. The formula is standard probability:

Availability (parallel) = 1 − (1 − A1) × (1 − A2)

Microsoft's page does not give this formula, but it states the effect: multi-region deployment "can improve SLOs because it adds a secondary region for failover purposes", and if you "can fail over between stamps, then your overall workload SLO is higher" [2].

### Worked example: one region versus two

Assume a regional stack with three components in series. The values are illustrative SLOs, not quotes from the SLA document:

| Component | Illustrative availability |
|---|---|
| Web tier | 99.95% |
| API tier | 99.95% |
| Database | 99.99% |

**One region (series):** 0.9995 × 0.9995 × 0.9999 ≈ 99.89%, about 47.5 minutes of downtime per month (our calculation, 30-day month).

**Two regions (parallel stacks):** 1 − (1 − 0.9989)² ≈ 99.9999%, a fraction of a minute per month. That looks wonderful, and it is wrong in two ways.

**Add the global router in series.** Both regions sit behind one global entry point, for example Front Door. With an illustrative 99.99% for the router: 0.999999 × 0.9999 ≈ 99.99%, about 4.4 minutes per month. The single shared component now dominates the whole design. Choosing and configuring that entry point is the topic of [unit 15 on Front Door versus Traffic Manager](https://www.m365.fm/learn/course/azure-architecture-professional/azure-front-door-vs-traffic-manager/).

**Add failover time.** The parallel formula assumes the switch is instant. If health probes, DNS and data failover take 15 minutes, every regional incident costs at least 15 minutes. With a warm standby that needs scale-out, it is more. This is where the RTO from the [business continuity unit](https://www.m365.fm/learn/course/azure-architecture-professional/azure-backup-site-recovery-bcdr/) meets the SLA math.

### Why Microsoft calls the result an upper limit

The Learn SLA article warns that a composite SLA that "multiplies SLA percentages together ... can provide an approximate maximum limit, but it's unreliable in practice. It assumes that all services fail independently, which rarely happens. It also ignores the unique definitions, conditions, and exclusions in each SLA" [1].

In practice, failures correlate. A regional networking problem can affect your app tier and database at the same time. A shared identity outage hits both regions. A bad configuration pushed by one pipeline lands everywhere. That is why the Well-Architected approach goes beyond platform numbers and estimates composite SLOs for several sources of failure: predicted platform availability, code and data, configuration, operations and external dependencies [2]. In its example the platform-based value is 99.68% per month and the team sets an overall composite SLO of 99.45%, "approximately four hours of downtime per month", while promising customers an SLA of 99.90% [2].

Use composite math to compare designs and find the weakest component. Do not use it as proof.

## Failure mode analysis: find the weak points

Composite math tells you that something will fail. Failure mode analysis tells you what. The Well-Architected checklist item RE:03 asks you to "use failure mode analysis (FMA) to identify potential failures in your workload" and to "identify dependencies and failure points, and develop mitigation strategies" [6].

Microsoft's FMA guidance follows this sequence [7]:

1. Start from user and system flows rated by criticality (checklist item RE:02 [6]).
2. Decompose the workload into component types: "ingress control, networking, compute, data, storage, supporting services (like authentication, messaging, and secret or key management), and egress control."
3. Overlay the flows on the architecture.
4. "Follow each flow step by step to identify dependencies, including third-party services and potential points of failure, and plan your mitigation strategies."
5. Prioritize by severity and likelihood and document the results.
6. Review regularly. "Chaos testing and real-world experiences help you refine your analyses over time."

### Dependencies: internal, external, strong, weak

Microsoft distinguishes internal dependencies, such as APIs or "Azure Key Vault", from external ones, such as "Microsoft Entra ID" and "Azure ExpressRoute" [7]. Then it asks you to "classify dependencies as either strong or weak" [7]. A strong dependency stops the flow when it fails. A weak one degrades it. The goal of many designs is to turn strong dependencies into weak ones: cache the product catalog so search works when the catalog API is down, queue orders so checkout continues when the ERP connector fails.

### A failure mode table

Microsoft's example table uses the columns Component, Risk, Likelihood, Effect/Mitigation/Note and Outage [7]. Here is a short example for a checkout flow (our rows, using Microsoft's failure mode categories: regional outage, zone outage, service outage, attack, misconfiguration, operator error, planned maintenance and overload [7]):

| Component | Risk | Likelihood | Effect / mitigation | Outage |
|---|---|---|---|---|
| App tier (zone-redundant) | Zone outage | Medium | Remaining zones take the load; needs capacity headroom | None if sized |
| Azure SQL | Regional outage | Low | Failover group to second region; RPO depends on replication lag | Partial, during failover |
| Key Vault | Unreachable from app | Low | Cache secrets at startup; alert | Full for new instances |
| Entra ID | Token issuance outage | Very low | Backup authentication system covers managed identities and recent sign-ins to supported apps, not service principals [17] | Partial |
| Recommendation API | Service outage | Medium | Hide recommendations, keep checkout | None (degraded) |
| Pipeline | Misconfiguration deployed to all regions | Medium | Staged rollout region by region | Potential full |

The recommendation API row is graceful degradation. Microsoft's example is the same idea: a failed microservice "might cause your recommendation engine to be unavailable, but the customers can still search for products and complete their transaction" [7]. The pipeline row is a correlated failure that no composite SLA captures.

### Detection belongs to the analysis

Microsoft treats failure detection as part of FMA: "monitoring your infrastructure, data, and application, and alerting when issues arise" [7]. For each row, write down which signal detects it. Alert design across subscriptions is the topic of the next unit, [monitoring design](https://www.m365.fm/learn/course/azure-architecture-professional/azure-monitor-architecture/).

## The reliability pillar as a checklist

The Well-Architected reliability pillar rests on five principles: design for business requirements, for resilience, for recovery, for operations ("Shift left in operations to anticipate failure conditions"), and keep it simple [5]. Its checklist has ten items, RE:01 to RE:10 [6]. The ones this course covers directly:

| Item | Recommendation (short) | Where in this course |
|---|---|---|
| RE:02 | Identify and rate flows | Unit 9 |
| RE:03 | Failure mode analysis | This unit |
| RE:04 | Reliability and recovery targets | Units 9 and 10 |
| RE:05 | Redundancy at different levels | Unit 9, network units 12 to 15 |
| RE:07 | Self-preservation and self-healing | This unit (degradation) |
| RE:08 | Test with chaos engineering principles | This unit |
| RE:09 | Tested, documented DR plans | Unit 9 |
| RE:10 | Measure health with reliability indicators | Unit 11 |

RE:08 says it plainly: "Test for resiliency and availability scenarios by applying the principles of chaos engineering" [6].

## SaaS outages and the limits of SLAs

The first video in this unit, "The Hidden Risks Lurking in Your Cloud SLAs, Microsoft 365 Outages & How to Prepare", widens the view from Azure to Microsoft 365. Its main theme matches Microsoft's own guidance: the SLA does not protect your business, your preparation does.

Microsoft 365 is covered by the same Online Services SLA documents as Azure [4], with the same mechanics: service credits, claim deadlines and exclusions [1]. For a SaaS service you cannot add a second region yourself. What you can do:

- **Classify SaaS dependencies in your FMA.** If your incident process depends on Teams and Teams is down, your FMA should show it as a strong external dependency.
- **Prepare an out-of-band communication path.** A phone bridge, SMS list or second chat tool that does not depend on the same identity and service.
- **Keep runbooks reachable offline.** Same rule as for Azure DR runbooks.
- **Remember your own share.** "Even with a full SaaS stack, you remain responsible for your accounts, identities, and data", as Microsoft's data platform guidance puts it [16].

## Azure Chaos Studio in December 2026

Chaos Studio is Microsoft's managed service for fault injection. "Azure Chaos Studio is a managed service for chaos engineering and Azure resilience testing" [9]. The Well-Architected testing guidance names it under Azure facilitation for chaos testing [8].

### Two models: Workspaces and Experiments (classic)

The service changed in 2026. Microsoft now describes two models [10]:

| | Workspaces with Scenarios | Experiments (classic) |
|---|---|---|
| Status | "Active development. New Chaos Studio features ship in the Workspaces model." | "Legacy model being replaced by Workspaces." Only critical fixes |
| Onboarding | Set a scope (subscription, resource group or service group); resources are discovered automatically | Enable a target and its capabilities on each resource |
| Test definition | Start from a Scenario template, customize in the designer | Assemble faults, steps and branches manually |
| Identity | Managed identity at Workspace level; permissions validated before a run | Managed identity and role assignments per experiment; missing permissions surface at run time |
| Regions | Can act on resources in any region from a supported Workspace region | Targets must be in supported regions |
| Reporting | Downloadable Scenario report with timeline and flow diagram | Run history with errors |

Release status is not consistent across Microsoft's pages. The comparison page, updated November 19, 2026, says "Both models are generally available" [10]. The overview, permissions and Scenario catalog pages still say "Chaos Studio Workspaces and Scenarios are in public preview" and that the preview "isn't meant for production use" [9][12][13]. As of December 2026, treat Workspaces as preview for production decisions until the pages agree, and check the current status before you rely on it.

The second video in this unit, "Azure Chaos Studio Explained: Chaos Engineering on Azure", describes the classic model: onboarding targets, enabling faults per target, and building experiments from steps, branches and actions. That model still works, and its concepts help you understand Scenarios, but Microsoft recommends Workspaces for new tests [10][11].

### Experiments (classic): steps, branches, actions

In the classic model, "an experiment is organized into *steps* that run one after the other. Each step has one or more *branches* that run at the same time" [11]. Each branch has actions: faults or time delays. Faults take parameters "such as the duration to run the fault or the amount of stress to apply" [11]. Selectors group target resources for reuse [11].

There are two kinds of faults [9]:

- **Service-direct faults** run "directly against an Azure resource through its management API, with no agent required", for example shutting down a VM, triggering a SQL Database failover or flushing a Redis cache.
- **Agent-based faults** run "inside a virtual machine or virtual machine scale set to inject in-guest failures like CPU pressure, memory pressure, or process kills".

You still need classic experiments for faults the Scenario catalog does not cover yet, such as certain agent-based faults, AKS Chaos Mesh faults, dynamic targeting or scheduled runs [10].

### Workspaces and Scenarios

A Workspace "connects to your Azure environment through a scope ... discovers the resources you deployed, and recommends Scenarios" [9]. The Scenario catalog lists ready outage patterns [13]. A selection:

| Scenario | What it does |
|---|---|
| Compute Zone Down | Shuts down VMs and scale set instances in a target zone |
| Zone Down | Shuts down scale sets in a zone and forces a Redis failover |
| Compute Zone Down + SQL DB Failover | Zone compute shutdown plus SQL Database geo-failover |
| DNS Outage | Denies outbound port 53 through an NSG rule |
| Microsoft Entra ID Outage | Denies outbound traffic to Entra ID service tags |
| Key Vault Public Endpoint Outage | Denies outbound traffic to the AzureKeyVault service tag |
| Cache Stampede | Flushes Azure Managed Redis and restarts MySQL and App Service together |
| Event-Driven Messaging Disruption | Disables Service Bus queues and Event Hubs entities |
| CPU Pressure, Physical Memory Pressure | Agent-based stress inside VMs or scale sets |

Entra ID, Key Vault and DNS are exactly the shared dependencies from the FMA table above, and they now have ready-made tests.

### Safety: identity, scope, exclusions, stop

The video stresses correctly that a CPU fault is real CPU load and a shutdown is a real shutdown. Microsoft's safety model has several layers:

- **Two-layer authorization.** "The person triggering the run must have permission to operate the Workspace, and the Workspace's identity must have permission to act on the target resources. Both checks must pass" [12].
- **Least privilege for the identity.** "The managed identity controls the blast radius of any Scenario run. You grant it roles on exactly the resources you intend to test" [12]. Required roles are specific, for example Virtual Machine Contributor for VM shutdown, Network Contributor for NSG rule injection and Cosmos DB Operator for an Azure Cosmos DB offline region [12]. Custom least-privilege roles are possible [12].
- **Scope and exclusions.** The Workspace scope is the discovery boundary [12]. Scenarios support resource exclusions to protect critical resources, such as a production database or a shared jumpbox [13].
- **Start in preproduction.** Microsoft's guidance: "Start with Chaos Studio Workspaces to discover resources and run Scenarios in a preproduction environment" [14], and move to production testing "only after you've exhausted insights from non-production environments and have safeguards in place to limit blast radius and roll back quickly" [8].
- **Stop and revert.** "If an experiment goes beyond scope or produces unexpected results, stop it" [8]. Several Scenarios revert automatically when the run ends, for example the NSG rule of the Key Vault outage is removed and messaging entities are re-enabled [13]. Not every Scenario documents a rollback, so plan the manual recovery step for those.

The video calls a careless production experiment a "resume-generating event". That phrase is not on Microsoft's current pages, but Microsoft does warn that fault injection in production "can be disruptive and can potentially cause downtime" [8].

## From FMA row to chaos experiment

Each experiment needs "a clear hypothesis, such as testing a given flow's ability to withstand the loss of a particular component" [8]. Use this template for every FMA row you want to test:

| Field | Example: zone loss for the web tier |
|---|---|
| FMA row | App tier, zone outage, mitigation "remaining zones take the load" |
| Hypothesis | If zone 2 fails, checkout success rate stays above 99% and p95 latency below 800 ms |
| Steady state | Checkout success rate and latency over the last hour, from monitoring |
| Fault | Compute Zone Down Scenario for zone 2 (or classic: VM shutdown via service-direct fault) |
| Blast radius | Scale set of the web tier only; database and jumpbox excluded |
| Stop condition | Success rate below 95% for 3 minutes |
| Observers | On-call engineer, product owner informed |
| Expected learning | Is there enough capacity in the remaining zones? Do alerts fire? |

The video walks through almost this exact experiment: a scale set with three VMs across three zones behind a load balancer, first CPU stress on two VMs, then an abrupt shutdown of zone 2. The load balancer removes the failed instance and the app stays up. But the remaining VMs now carry all the traffic, and latency rises. The lesson in the video is the right one: the hypothesis passed, yet the experiment found a capacity gap that needs more headroom or faster autoscale.

### Building a testing program

Microsoft's guidance gives the pieces of a testing program [8]:

- **Regular cadence.** "Run experiments on a regular cadence to catch regressions, validate new dependencies, and confirm that recent changes didn't introduce weaknesses."
- **Contain the blast radius.** "Target components you can recover quickly and set informed expectations about the effect of each fault injection."
- **Mitigations first.** "Make sure you have mitigation strategies in place before running experiments."
- **Tabletop exercises.** They "help you find gaps in your reliability testing before a real incident exposes them."

The video adds the vocabulary many teams use: shift left (run experiments in the CI/CD pipeline against test environments, see [unit 19 on platform engineering](https://www.m365.fm/learn/course/azure-architecture-professional/platform-engineering-azure/)), shift right (controlled experiments in production) and game days (scheduled team exercises). Microsoft's overview lists game days, business continuity testing, continuous validation in CI/CD and compliance evidence, naming DORA, as use cases [9]. Scenario reports with timelines are useful evidence for such frameworks [10].

## Common composite SLA and chaos testing mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Composite SLA presented as a guarantee | Ignores correlated failures and SLA conditions [1] | Present it as an upper limit and compare designs |
| Forgetting the global entry point | One shared component caps a multi-region design | Include it in series in every calculation |
| Ignoring failover time | Parallel formula assumes instant switch | Add measured RTO to the downtime budget |
| SLO equals sum of vendor SLAs | Users need what they need, not what vendors sign [1] | Set SLOs per flow |
| FMA without detection | Failures run unnoticed | One alert per FMA row [7] |
| First chaos test in production | Real outage | Preproduction first [8][14] |
| Broad roles for the chaos identity | Blast radius larger than planned | Least-privilege roles per target [12] |

## Limits and licensing (as of December 2026)

- **Chaos Studio billing:** pay-as-you-go "per action-minute", the time experiment actions run. The pricing page showed no list price without sign-in on December 8, 2026, and it notes that experiments can trigger charges in other services, for example autoscale deploying new resources [15].
- **Preview status:** Workspaces and Scenarios carry a public preview notice on several pages, "not covered by service-level agreements" [9][12][13], while the comparison page calls both models generally available [10]. Check before production use.
- **Agent-based Scenarios** need a managed identity, a supported OS and public outbound connectivity from the VM; Arm-based VM sizes are not supported [13].
- **Experiments (classic):** no new features, critical fixes only, no retirement date published as of December 2026 [10].
- **SLAs:** current terms are in the Online Services SLA documents, December 2026 version [4]. Preview features are commonly excluded [1].

## FAQ

### How do you calculate a composite SLA in Azure?

Multiply the availabilities of all components a flow needs in series, for example 99.95% × 99.99% ≈ 99.94%. For redundant copies in parallel, use 1 − (1 − A1) × (1 − A2). Microsoft calls the result an approximate maximum, not a guarantee [1][2].

### Does a multi-region deployment double my SLA?

No. Two regions in parallel raise the theoretical availability a lot, but shared components such as the global router, identity and your pipeline stay in series, and failover takes time. The shared components usually decide the result.

### What is the difference between an SLA and an SLO?

An SLA is a contract with service credits from the provider. An SLO is your internal target for your workload. "Sometimes, you need stricter SLOs than your service providers' SLAs combined" [1].

### What happens if Microsoft misses the SLA?

You can claim service credits, usually a percentage of the monthly fee for the affected service. Credits are not applied automatically, claims have deadlines, and they do not cover lost revenue [1].

### What is Azure Chaos Studio used for?

It injects real faults into Azure resources, such as VM shutdowns, zone outages, DNS or Entra ID blocks and CPU pressure, to test whether your workload survives them [9][13]. Use it to validate the mitigations from your failure mode analysis.

### Is Azure Chaos Studio safe to use in production?

Only with safeguards. Microsoft recommends starting in preproduction and moving to production only with blast radius limits and fast rollback [8][14]. Use least-privilege identities, resource exclusions and clear stop conditions [12][13].

## Conclusion and next steps

The composite SLA tells you which component is the weakest and whether a promised SLO is plausible. It does not tell you how the system behaves when a zone, DNS or Entra ID fails at 3 a.m. Failure mode analysis finds those cases, and Chaos Studio lets you test them before your customers do.

Start this week:

1. Calculate the composite availability of your most important flow, with the global entry point and failover time included.
2. Compare it with the SLO you promise; if it is lower, you found your first design task.
3. Run a one-hour FMA for that flow and add a detection signal to every row.
4. Create a Chaos Studio Workspace scoped to a preproduction resource group and run one Scenario.
5. Write down what you learned and schedule the next run.

Next, continue with [unit 11 on monitoring design](https://www.m365.fm/learn/course/azure-architecture-professional/azure-monitor-architecture/), because every SLO and every experiment depends on good signals. Glossary entries on m365.fm: [service-level agreement](https://www.m365.fm/entity/service-level-agreement/), [high availability](https://www.m365.fm/entity/high-availability/), [chaos engineering](https://www.m365.fm/entity/chaos-engineering/), [Azure Chaos Studio](https://www.m365.fm/entity/azure-chaos-studio/) and [availability zones](https://www.m365.fm/entity/availability-zones/). The full course is on the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Dates are the page's "last updated" date.

1. How to read a service-level agreement (SLA) (last updated April 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/reliability/concept-service-level-agreements (S)
2. Architecture strategies for defining reliability targets (last updated August 20, 2024). Microsoft Azure Well-Architected Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics (S)
3. Shared responsibility for reliability (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/reliability/concept-shared-responsibility (S)
4. Service Level Agreements (SLA) for Online Services (index page; most recent version December 2026). Microsoft Licensing. https://www.microsoft.com/licensing/docs/view/Service-Level-Agreements-SLA-for-Online-Services (S)
5. Reliability design principles (last updated September 30, 2025). Microsoft Azure Well-Architected Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/reliability/principles (S)
6. Design review checklist for Reliability (last updated May 29, 2026). Microsoft Azure Well-Architected Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/reliability/checklist (S)
7. Architecture strategies for performing failure mode analysis (last updated August 21, 2026). Microsoft Azure Well-Architected Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/reliability/failure-mode-analysis (S)
8. Architecture strategies for reliability testing (last updated May 29, 2026). Microsoft Azure Well-Architected Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/reliability/testing-strategy (S)
9. What is Azure Chaos Studio? (last updated September 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-overview (S)
10. Chaos Studio Workspaces vs. Experiments (classic) (last updated November 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-workspaces-vs-experiments (S)
11. Experiments (classic) overview (last updated September 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-chaos-experiments (S)
12. Permissions and identity in Chaos Studio Workspaces (last updated October 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-workspace-permissions (S)
13. Scenarios and outage templates for Chaos Studio Workspaces (last updated October 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-scenarios (S)
14. Chaos engineering and resilience in Azure (last updated September 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-chaos-engineering-overview (S)
15. Azure Chaos Studio pricing (billing per action-minute; list price not rendered). Microsoft Azure. https://azure.microsoft.com/en-us/pricing/details/chaos-studio/ (S)
16. Disaster recovery recommendations for an Azure data platform (last updated July 3, 2026). Azure Architecture Center, Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/data-guide/disaster-recovery/dr-for-azure-data-platform-recommendations (S)
17. Microsoft Entra backup authentication system (last updated July 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/architecture/backup-authentication-system (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Azure blog "Advancing Microsoft Azure resilience with Chaos Studio", Azure blog "Proving application resilience on Azure with Chaos Studio", Chaos Studio product page, Learn training unit "Understand service-level agreements" (SAP workloads).

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 10 "SLAs and resilience testing" (modules[9]). Videos: fks5w8jDwyw "The Hidden Risks Lurking in Your Cloud SLAs, Microsoft 365 Outages & How to Prepare" (18:42; no transcript and no summary available, only the title; statements in it could not be checked) and QymbNYEi950 "Azure Chaos Studio Explained: Chaos Engineering on Azure" (14:13; English summary and German transcript read).
- Video checks (QymbNYEi950): service-direct vs agent-based faults, steps/branches/actions, managed identity confirmed [9][11][12]. Flagged as outdated: the video presents the classic experiment model (target onboarding, fault enablement per target), which Microsoft now calls legacy; Workspaces and Scenarios are the current model [10]. "Resume-generating event" quote not found on current Microsoft pages; text says so. Video statement that resources stay in their current state after abort not confirmed; current Scenario pages document automatic reversion for some Scenarios [13], text describes that instead.
- Open issue: release status of Workspaces conflicts between [10] (GA) and [9][12][13] (public preview). Text states both and advises checking. Recheck in January 2027.
- Composite SLA values in the worked example are illustrative, labeled as such; Microsoft's 99.72% example is quoted from [2]; minute conversions and the parallel formula are our calculation (standard probability), labeled.
- Boundaries: RPO, RTO, DR tiers, multi-region patterns and drills belong to unit 9 (`azure-backup-site-recovery-bcdr`); alerting to unit 11; global routing to unit 15.
- Our recommendation, not from a source: FMA example rows (categories from [7]), RE mapping to units, SaaS preparation list, hypothesis template, first-quarter plan, common mistakes table.
- Volatile: Chaos Studio model status, Scenario catalog, pricing, SLA document version. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary and German transcript of QymbNYEi950, the title of fks5w8jDwyw and 16 sources opened today via WebFetch. No pre-written source article existed for this course.
- Internal links: course page (3x), units 9 (previous), 11 (next), 15, 19; entities service-level-agreement, high-availability, chaos-engineering, azure-chaos-studio, availability-zones, mirko-peters (`data/entities.json`).
- No exam codes, no certification names, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4592.

### Round A: fact check 2026-12-08

- Checked against current sources: SLA article quotes [1], reliability targets table, 99.72% example and 99.68/99.45/99.90 figures [2], Chaos Studio overview [9], Workspaces vs Experiments (classic) [10], Scenario catalog [13]. Composite math in the worked example recalculated (99.89%, 47.5 min; 99.9999%; 99.99%, about 4.4 min): correct.
- Workspaces status: conflict confirmed. Comparison page [10] (November 19, 2026) says "Both models are generally available"; overview [9], Scenario catalog [13], plus the Workspaces overview and limitations pages still carry the public preview notice. Text already states both and advises checking; kept. Experiments (classic) called "legacy model being replaced by Workspaces" [10]: confirmed.
- Corrected: resource exclusion sentence was a misquote; now paraphrased ("such as a production database or a shared jumpbox") [13].
- Open: recheck Workspaces GA/preview in January 2027.
- Word count (`wc -w`, H1 to end of conclusion): 4594.

### Round B: critic/SEO/expert 2026-12-08

- Search intent: short answer defines and explains the composite SLA calculation before the first H2. Meta title 58, description 142 characters. Course page 2x, prev (unit 9) and next (unit 11) correct. FAQ 6 real-search questions.
- Removed reader-facing transcript note and the "not defined on that page" meta remark; shortened the "resume-generating event" paragraph. Common mistakes H2 now carries the keyword.
- Expert: FMA Entra ID row said there is no mitigation for new sign-ins; corrected with the Entra backup authentication system (covers managed identities and recent sign-ins to supported apps, not service principals) and new source [17], opened today.
- Open: Workspaces GA vs preview conflict (Round A) stands; recheck January 2027.
- Word count (`wc -w`, H1 to end of conclusion): 4558.
