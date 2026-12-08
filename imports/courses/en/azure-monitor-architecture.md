# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Monitor Architecture: Workspaces, DCRs and Alerts (55 characters) |
| Meta description | Design Azure Monitor at scale: Log Analytics workspace topology, data collection rules with Azure Policy, and an alert design that teams trust. (143 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-monitor-architecture/` |
| Main keyword | Azure Monitor architecture |
| Search intent | Design and decision: "How many Log Analytics workspaces do we need, how do we roll out data collection across many subscriptions, and how do we design alerts that scale?" Audience: cloud architects and platform teams who own monitoring for an Azure estate with many subscriptions |
| Secondary keywords | Log Analytics workspace design, workspace topology, centralized logging Azure, data collection rules at scale, DCR Azure Policy, Azure Monitor Baseline Alerts, AMBA, alert design Azure, action group strategy, workspace replication, Azure Monitor Private Link Scope, multi-tenant monitoring |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,580 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure Monitor architecture" and "Log Analytics workspace design enterprise". Page one is almost entirely Microsoft: "Design a Log Analytics workspace architecture", "Azure Monitor enterprise monitoring architecture", the Well-Architected service guide for Log Analytics, the Sentinel sample workspace designs and a training module.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Design a Log Analytics workspace architecture" (May 27, 2026) | complete list of split criteria, multi-tenant strategies | no order of decisions, nothing on DCRs or alerts, no worked example |
| Learn "Azure Monitor enterprise monitoring architecture" (August 11, 2026) | management subscription pattern, where alert rules live | short, no data collection design, no tenant guidance |
| Learn "Best practices for Azure Monitor alerts" (April 24, 2026) | multi-resource rules, processing rules, cost tips | no layer model, no ownership model, no link to landing zones |
| Sentinel sample workspace designs | security view | operations data treated as an afterthought |

**Gaps this article fills:** Microsoft's guidance is spread over at least six pages in three doc sets (Azure Monitor, Cloud Adoption Framework, Azure Monitor Baseline Alerts). Nobody puts the three design questions in one place: where data lands (workspace topology), how it gets there at scale (data collection rules and Azure Policy), and who gets woken up (alert design). This article does that, adds resilience and private connectivity, and ends with a worked example for a three-region estate. Basics such as metrics vs logs, table plans, KQL and pricing are covered in the Azure Administration course and only linked here.

---

# Azure Monitor Architecture: Workspace Topology, Data Collection at Scale and Alert Design

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** A good Azure Monitor architecture starts with one Log Analytics workspace and adds more only when a real requirement forces it: a separate tenant, data residency, data ownership, a different retention need or a security team that must be separate [1]. The workspaces live in a central management subscription [2]. Data collection rules (DCRs) are cut by "observability scope" and rolled out with Azure Policy, so every new VM is covered without a ticket [6][7][8]. Alerts come in layers: Service Health and Resource Health, a policy-driven baseline from Azure Monitor Baseline Alerts (AMBA), then workload alerts owned by the workload team [4][12].

> **Key takeaways**
> - Microsoft's rule for workspace design: start with one workspace and "use the fewest number of workspaces to meet your requirements" [1]. Data volume alone is not a reason to split.
> - Sentinel changes the math. Once Sentinel is enabled, all data in that workspace is billed at Sentinel pricing, but combining data can reach a commitment tier [1][14].
> - Keep workspaces, log alert rules and metric alert rules in the management subscription, and block workspace creation for most users with Azure Policy [2].
> - Do not build one giant DCR. A VM can have up to 30 DCRs, so build small rules per scope and data type, and associate them by policy [6][7].
> - Workspace replication protects new data against a regional outage, but you switch over manually and Auxiliary tables are not replicated, as of December 2026 [10].
> - Alert design is an ownership problem. CAF asks for at least one action group per subscription, and AMBA deploys baseline alerts with DeployIfNotExists policies [3][4].

> **About this unit:** This is unit 11 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit is about designing monitoring for a whole estate. If you need the basics first (metrics vs logs, table plans, KQL, retention and pricing), read the Azure Administration unit on [Azure Monitor vs Log Analytics](https://www.m365.fm/learn/course/azure-administration-professional/azure-monitor-log-analytics/). The previous unit covered [SLAs, resilience and chaos testing](https://www.m365.fm/learn/course/azure-architecture-professional/azure-sla-resilience-chaos/); the next unit covers [network topology with Azure Virtual WAN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-virtual-wan/).

## Why monitoring needs an architecture, not just a workspace

In one subscription, Azure Monitor is a product you switch on. Across dozens of subscriptions, it becomes a platform service: who owns it, where data goes, who may read it, what it costs and what happens when a region fails.

The video for this unit, "Azure Monitor Explained: Metrics, Logs, Alerts and Costs", opens with this pain: one dashboard for VMs, one for apps, one for security, and no whole picture. Its answer, "one central view", is the right goal, but the video explains building blocks, not how to arrange them across subscriptions. The [admin article](https://www.m365.fm/learn/course/azure-administration-professional/azure-monitor-log-analytics/) uses the same video and corrects its statements on free retention, tier prices and dynamic thresholds.

The Cloud Adoption Framework (CAF) starts with an organizational decision, not a technical one. It offers two monitoring approaches [3]:

| Approach | Who does what | Best for | Trade-off |
|---|---|---|---|
| Centralized | One team manages all monitoring tasks | Startups or a small cloud footprint | Simple governance and cost control, but a possible bottleneck |
| Shared management | A central team monitors health, security, compliance, cost and shared services; workload teams monitor their workloads | Enterprises with many workloads | Faster response and clear accountability, but needs clear roles and coordination |

Source: CAF "Monitor your Azure cloud estate" [3].

Everything below assumes shared management: a platform team owns workspaces, collection baseline and platform alerts; workload teams own their telemetry and alerts. CAF's default is to "use Azure Monitor as your main monitoring solution" and to "aim to centralize monitoring data" [3]. The rest of this article is about when to deviate from that default.

## Workspace topology: start with one, justify every split

Microsoft's design guidance is unusually direct: "Your design should always start with a single workspace to reduce the complexity of managing multiple workspaces and in querying data from them." It adds that "the amount of data in your workspace doesn't impose performance limitations" [1]. So size is not a reason to split. Requirements are.

One boundary first: Prometheus and OpenTelemetry metrics don't land in Log Analytics but in an **Azure Monitor workspace**, a separate regional resource with a fixed 18-month retention. Microsoft gives the same advice there: start with one. A single query can't span several of them [17].

The table lists Microsoft's design criteria [1] with the decision each one drives. The right column is our short reading of it.

| Criterion | When it forces a new workspace | Our reading |
|---|---|---|
| Operational vs security data | Security team requires its own workspace, or the cost model favors separation | Decide this first; it doubles every other split |
| Microsoft Entra tenants | Almost always: most resources can only send to a workspace in the same tenant | One workspace (or pair) per tenant |
| Azure regions | Data must stay in a geography, or VM egress charges are significant | Split by geography, not by region |
| Data ownership | Subsidiaries or affiliates need clear separation | Common after mergers |
| Split billing | Cost reports and log queries are not granular enough for chargeback | Try reporting first; it is usually enough |
| Data retention | Different retention for the same table from different resources | Table-level retention covers most cases |
| Commitment tiers | Argues *against* splitting: volume in one workspace reaches a tier | The counterweight to every other row |
| Data access control | Rarely: resource-context and table-level RBAC handle most needs | Use RBAC before you split |
| Resilience | Critical data must survive a regional failure | Today, use workspace replication (see below) |

Microsoft notes that the criteria can conflict. A workspace per region can lower egress charges, while one workspace can reach a cheaper commitment tier. "Evaluate each of the criteria independently" and then weigh them [1].

### Operational and security data: one workspace or two?

This is the decision with the largest cost effect. Microsoft lists both options [1]:

- **Dedicated workspaces.** Operations and security own separate data. When Sentinel is enabled in a workspace, "all data in that workspace is subject to Microsoft Sentinel pricing even if it's operational data collected by Azure Monitor" [1]. Keeping operational data out of the Sentinel workspace avoids that.
- **Combined workspace.** Better visibility, one place for queries and workbooks, and a better chance to reach a commitment tier. Microsoft's example: 50 GB per day of operational data plus 50 GB of security data in one workspace reach the 100 GB per day tier, which gave a 15 percent discount for Azure Monitor and 50 percent for Sentinel in that example [1].

A workspace with Sentinel also gets three months of free retention instead of 31 days [1]. If you combine, protect security tables with table-level RBAC or force resource-context access [1]. If you use both Sentinel and Defender for Cloud, Microsoft suggests using the same workspace for both to keep security data in one place [1].

Commitment tiers start at 100 GB per day, save up to 30 percent compared with pay-as-you-go, and apply only to Analytics Logs ingestion, as of December 2026 [14]. Basic and Auxiliary ingestion are billed at flat per-GB rates [14]. That makes the commitment tier argument weaker if most of your volume will land in cheaper table plans anyway.

### Tenants, regions and residency

Tenants are the hardest boundary. "Most resources can only send monitoring data to a workspace in the same Microsoft Entra tenant", with VMs running the Azure Monitor Agent as the main exception [1]. So the rule is one workspace per tenant, or one pair if you separate security.

For regions, the question is residency, not proximity. Without a residency rule, "use a single workspace for all regions" [1]. Diagnostic settings don't incur egress charges; VM bandwidth charges are usually minor compared with ingestion [1].

### Access: resource-context and table-level RBAC

Splitting workspaces to control access is usually the wrong tool. Two built-in mechanisms cover most needs [1]:

- **Resource-context RBAC.** By default, users who can read an Azure resource can read that resource's logs in the workspace, without workspace permissions. Workload teams see their own data in a shared workspace.
- **Table-level RBAC.** Grant or deny specific tables, for example to keep security tables away from resource owners.

The enterprise monitoring architecture goes one step further: "Limit Log Analytics workspace permissions to the monitoring solution administrator. All the other roles should use Resource Based Access Control" [2]. The course unit on [Azure governance automation](https://www.m365.fm/learn/course/azure-architecture-professional/azure-governance-automation/) shows how to enforce such rules with policy.

### Where the workspaces live

Both Microsoft and CAF put the platform workspaces in a dedicated **management subscription** inside the landing zone [2][5]. Data sources in other subscriptions send to it. Two policy guardrails from the enterprise architecture keep it that way [2]:

1. "Use Azure Policy to disable workspace creation for most users in order to maintain the workspace strategy."
2. Use Azure Policy to configure diagnostic settings for infrastructure resources so they "always send resource logs to a centralized Log Analytics workspace."

CAF adds that workload teams can deploy their own workspaces for workload-specific data next to the central one, and may duplicate some logs [5]. That is supported, not a governance failure. See the unit on [Azure landing zone design](https://www.m365.fm/learn/course/azure-architecture-professional/azure-landing-zone-design/) for the management group and subscription layout.

## Three reference topologies

From these criteria, three patterns cover most real estates. The table compares them.

| Topology | Shape | Fits when | Watch out for |
|---|---|---|---|
| **A. Central** | One platform workspace (or one ops + one security) in the management subscription | One tenant, no residency rule, shared management | Sentinel pricing on operational data if combined |
| **B. Central per geography** | One workspace (or pair) per geography with residency rules, for example EU and US | Data must stay in a geography | Cross-workspace queries, duplicated alert rules per workspace set |
| **C. Distributed per tenant** | One workspace per tenant, central team reads across tenants | Several tenants, service providers, mergers | Query scale limits, more configuration drift |

For topology B, the enterprise architecture is explicit: "Create a separate set of alert rules for each set of workspaces, and place the rules in the same resource group as the workspaces" [2]. Plan the naming early. Microsoft recommends a "meaningful indicator in the name" of each workspace so its purpose is obvious [1].

### Multi-tenant designs

For several tenants, Microsoft describes three strategies [1]:

- **Distributed.** A workspace in each tenant, accessed through Azure Lighthouse or Entra B2B guests. This is "the only one available for monitoring Azure services other than virtual machines" [1]. The catch: querying across many workspaces "is slow and can't scale above 100 workspaces" [1].
- **Centralized.** One workspace in the provider's tenant. It works only for VMs with an agent and Azure PaaS services through Lighthouse delegation, not for SaaS connectors, and all customers share region, bill and retention [1].
- **Hybrid.** A workspace per tenant plus a central workspace that receives selected or summarized data, for example through data export, Logic Apps, the Logs Ingestion API or summary rules [1].

Summary rules are useful here. They aggregate data on a schedule with a KQL query and write the result to a custom Analytics table, and a workspace can have up to 100 active rules [15]. The central team gets daily statistics instead of raw logs. Unit 4 on [Azure Lighthouse and multi-tenant management](https://www.m365.fm/learn/course/azure-architecture-professional/azure-lighthouse-multi-tenant/) covers the delegation side.

## Resilience: workspace replication

The workspace is a regional resource. If its region fails, monitoring fails with it. Dual ingestion into two workspaces is the old pattern; Microsoft warns that alerts and workbooks "won't know to switch over to the alternate workspace" [1]. The current option is **workspace replication** [10]:

- A hidden secondary workspace in the same region group, for example West Europe to North Europe. Only logs ingested after you enable replication are copied.
- Switchover is manual. Microsoft avoids the word failover for this reason.
- Auxiliary tables are not replicated, and log search alert rules are not copied to the secondary region.
- DCRs must be associated with the workspace's data collection endpoint, or their data isn't replicated.
- You pay for replicating all billable data you ingest.

These points are as of December 2026 [10]. Our design rule: replicate the platform workspace that carries security and audit data, keep alert rules as infrastructure as code, and skip replication for workspaces full of verbose debug logs.

## Data collection rules at scale

A data collection rule says what to collect, how to transform it and where to send it [9]. In a small setup, an admin creates one DCR in the portal and ticks some VMs. At scale, that model fails twice: the DCR grows into a monster, and new VMs are not covered until someone remembers. The admin article explains [what a DCR is](https://www.m365.fm/learn/course/azure-administration-professional/azure-monitor-log-analytics/); here we cover how to organize them.

### Cut DCRs by observability scope

Microsoft's best practice article is clear: "it's not ideal and even not recommended to create a single DCR containing all the data sources, collection items, and destinations" [6]. Its reasoning: a VM can be associated with up to 30 DCRs, and every associated VM must download and process the whole configuration, even the parts it doesn't need [6].

The recommended cut [6]:

| Rule | Example |
|---|---|
| One DCR per observability scope | "Base OS for all servers", "SQL Server hosts", "Web tier of app X" |
| Separate DCRs per data source type inside a scope | Performance counters in one DCR, Windows events in another |
| Separate DCRs per destination | EU data to the EU workspace, US data to the US workspace, metrics to Azure Monitor Metrics |

The destination rule is the one architects need most. It makes data residency a property of the rule, not of the person who clicks.

A naming pattern that works in practice (our recommendation): `dcr-<scope>-<datatype>-<destination>`, for example `dcr-baseos-perf-law-plat-weu`. Give DCRs a clear owner. Microsoft notes that DCRs "need shared governance, to minimize both the creation of silos and unnecessary duplication of work" [6].

### Roll out agent and associations with Azure Policy

The scalable way to connect machines to DCRs is Azure Policy [7][8]:

1. **Built-in initiatives** install the Azure Monitor Agent and associate a DCR for Windows and Linux VMs, scale sets and Azure Arc-enabled servers [8]. For example, "Configure Windows machines to run Azure Monitor Agent and associate them to a Data Collection Rule" [7].
2. **Managed identity.** The agent policies for VMs and scale sets use a user-assigned managed identity, which Microsoft calls "the more scalable and resilient" option. Arc-enabled servers use a system-assigned identity [8].
3. **Assignment scope.** Assign the initiative once per DCR at the management group or subscription that matches the scope. New resources are covered as they are created [7].
4. **Remediation.** "The assignment won't be applied to existing resources until you create a remediation task" [7]. Plan a remediation run for brownfield estates.

For VM scale sets with flexible orchestration, Microsoft recommends exactly this pattern, because the policy installs the agent and associates the DCR on scale-out [7]. Arc-enabled servers on premises or in other clouds use the same mechanism, which is why unit 7 on [Azure Arc hybrid architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-arc-hybrid-architecture/) matters for monitoring.

CAF frames this as a general rule: "Enforce what you collect and where you send it with Azure Policy", use built-in policies for diagnostic settings, and use infrastructure as code for Azure Monitor resources, which it calls "the professional way to manage your resources" [3].

### Transformations as a design layer

DCRs can "filter or modify incoming data before delivery" [9]. For paths without their own DCR, a **workspace transformation DCR** applies directly to the workspace [9]. Keep it under platform change control, because it touches everyone's data.

### Private connectivity: one AMPLS per DNS

If your landing zone blocks public endpoints, monitoring traffic needs Azure Monitor Private Link Scope (AMPLS). The design rules are strict [11]:

- Private link changes DNS. Networks that share DNS are all affected, so "create only a single AMPLS object per DNS."
- In hub-and-spoke, use "a single private link connection set on the hub (main) network, and not on each spoke virtual network."
- A virtual network can connect to only one AMPLS; one AMPLS connects to up to 3,000 Log Analytics workspaces and 10,000 Application Insights components, and up to 10 private endpoints.
- "Private Only" access mode blocks traffic to Azure Monitor resources outside the AMPLS across all networks that share the DNS, regardless of subscription or tenant.

Limits are as of December 2026 [11]. The practical consequence: AMPLS is a network platform decision, made together with the DNS design in the next unit on [Virtual WAN topology](https://www.m365.fm/learn/course/azure-architecture-professional/azure-virtual-wan/) and unit 14 on [Private Link and private endpoints](https://www.m365.fm/learn/course/azure-architecture-professional/azure-private-link-private-endpoints/).

## Alert design

Alerts fail in two ways: nobody hears about a real problem, or everybody hears about everything and stops listening. The admin article lists alert types and a starter set; this section is about structure.

### A layered alert model

We recommend four layers, each with a different owner and deployment method. The layer model is ours; each layer maps to Microsoft guidance.

| Layer | What | Owner | How deployed |
|---|---|---|---|
| 1. Platform health | Service Health and Resource Health alerts | Platform team | Policy or IaC at the top management group |
| 2. Platform baseline | Alerts for connectivity, identity and management resources (firewalls, gateways, ExpressRoute, workspaces, Key Vault) | Platform team | AMBA policy initiatives |
| 3. Landing zone baseline | Baseline alerts for common workload resources (VMs, storage) | Platform team defines, workload team receives | AMBA landing zone initiative |
| 4. Workload | Application and business alerts, log search alerts | Workload team | Workload IaC pipeline |

For layer 1, Microsoft recommends both subscription-level and tenant-level Service Health alert rules "because events can be scoped at either level" [12]. CAF calls service health monitoring "the bare minimum for monitoring your cloud estate" [3]. Activity log, Service Health and Resource Health alerts are free of charge [12].

### Azure Monitor Baseline Alerts (AMBA)

AMBA is Microsoft's open guidance and policy set for "key alerts metrics and their thresholds" per Azure service, plus patterns such as Azure landing zones with policy definitions and initiatives [16]. CAF's landing zone monitoring guidance builds on it [4]:

- Baseline metric, activity log and log query alerts exist for ExpressRoute, Azure Firewall, virtual networks, Virtual WAN, Log Analytics workspaces, private DNS zones, Key Vault, VMs and storage accounts [4].
- Policies use the *DeployIfNotExists* effect to deploy alert rules, alert processing rules and action groups when a resource is created [4].
- Initiatives are assigned at the platform management groups (connectivity, identity, management) and the landing zones management group; Service Health and notification assets go to the intermediate root [4].
- Because alerts deploy only when resources exist, you avoid paying for rules on empty scopes [4].

For brownfield estates: import the AMBA policies, assign them, remediate [4]. If you deploy with Bicep or Terraform instead, the AMBA guidance on alerts, severity and thresholds "still applies" [4].

### Where alert rules live and how they scale

The enterprise architecture places log search, Prometheus and metric alert rules in the management subscription, next to the workspaces they query [2]. Two scale features reduce rule count:

- **Multi-resource metric alerts.** One rule can monitor many resources "provided the resources are of the same type and exist in the same Azure region" [13]. Alerts fire and resolve per resource. Each rule can watch up to 10,000 time series by default, as of December 2026 [13].
- **Alert processing rules.** Microsoft recommends them "to control behavior at scale", because they reduce the number of rules you need [12]. Use them to add action groups by scope or to suppress notifications during maintenance windows.

The trade-off of "one alert rule to monitor multiple resources" [12] is one threshold for all of them. Dynamic thresholds help where load differs [12].

### Action groups and routing

CAF follows "subscription democratization": "Configure at least one action group for each subscription" so relevant staff are notified, with email as the minimum channel [3][4]. In a shared model, that means:

- One action group per subscription, owned by the workload team, receiving layer 3 and 4 alerts.
- Platform action groups in the management subscription for layers 1 and 2.
- An ITSM route. The enterprise architecture recommends routing alerts to ITSM tools through action groups, with a secure webhook for ServiceNow ITOM or BMC Helix, and webhooks, Functions or Logic Apps for others [2].
- Log search alert rules that use managed identities, and the Monitoring Reader role for everyone who doesn't need to change configuration [12].

### Severity and cost

CAF asks for "a system in place to categorize the severity of each alert", with higher severity for business-critical resources such as shared services [3]. Write it down before the first rule ships. A simple model (ours): critical pages someone now, warning waits for the next working day, informational goes to a dashboard, not to a person. On cost, Microsoft advises minimizing log search alert frequency and the number of resources per metric alert [12].

## Worked example: a three-region estate

Situation (illustrative): one Entra tenant, 40 subscriptions in an Azure landing zone, about 900 VMs plus PaaS services in West Europe, North Europe and East US. EU personal data must stay in the EU. A security team runs Sentinel. Estimated ingestion: about 130 GB per day in the EU, 40 GB per day in the US.

1. **Topology.** Residency forces two geographies (topology B). In the EU, a combined workspace `law-plat-weu` with Sentinel, because the 100 GB per day tier is only reachable combined and the security team accepts table-level RBAC [1][14]. The US workspace stays pay-as-you-go. Workload teams that need verbose app logs get their own workspaces [5].
2. **Guardrails.** Policy blocks workspace creation outside approved subscriptions and sends diagnostic settings to the geography's workspace [2].
3. **Data collection.** Scoped DCRs (`dcr-baseos-perf-<dest>`, `dcr-baseos-events-<dest>`, `dcr-sql-perf-<dest>`), one set per geography [6], associated by built-in initiatives at the landing zones management group, with a remediation task for the 900 existing VMs [7][8].
4. **Resilience.** `law-plat-weu` replicates to North Europe without Auxiliary tables; alert rules live in Bicep, ready to redeploy [10].
5. **Alerts.** AMBA initiatives, Service Health at subscription and tenant level, one action group per subscription routed to the ITSM tool [2][4][12].

Result: two platform workspaces instead of one per subscription, a handful of DCRs instead of hundreds of ad hoc ones, and alert coverage that grows with new resources.

## Common Azure Monitor architecture mistakes

| Mistake | Better |
|---|---|
| One workspace per subscription or resource group | Start with one, split by requirement [1] |
| Sentinel enabled on the operations workspace without a cost check | Decide combined vs dedicated with real numbers [1] |
| One "collect everything" DCR | Cut by scope, data type and destination [6] |
| Policy assigned without remediation | Run a remediation task for existing VMs [7] |
| Alert rules clicked per resource in the portal | Multi-resource rules, processing rules, AMBA [4][12][13] |
| No action group in workload subscriptions | At least one per subscription [3] |
| AMPLS per spoke with shared DNS | One AMPLS per DNS, on the hub [11] |
| Assuming replication covers everything | Old data and Auxiliary tables are not protected [10] |

## Limits and costs to know (as of December 2026)

| Item | Limit or rule |
|---|---|
| Cross-workspace queries | Slow, no more than 100 workspaces [1] |
| DCRs per VM | Up to 30 [6] |
| Metric alert rule | 10,000 time series by default [13] |
| Summary rules | 100 active rules per workspace [15] |
| Commitment tiers | From 100 GB per day, Analytics Logs only, 31-day commitment period [14] |

Prices change. The workspace's Usage and estimated costs view estimates your charges at each commitment level [14].

## FAQ

### How many Log Analytics workspaces should an enterprise have?

As few as your requirements allow. Microsoft recommends starting with one and adding workspaces only for reasons such as separate tenants, data residency, data ownership, different retention or a separate security team [1]. Many enterprises end up with one or two per tenant and geography, plus optional workload workspaces.

### Should Sentinel and Azure Monitor share a workspace?

It depends on cost and security policy. Combined gives one view and can reach a commitment tier; dedicated avoids Sentinel pricing on operational data and gives the security team clear ownership [1]. Run both numbers with your real volumes.

### How do I deploy data collection rules to all VMs automatically?

Use the built-in Azure Policy initiatives that install the Azure Monitor Agent and associate a DCR. Assign them at the right scope and run a remediation task for existing machines [7][8].

### What is Azure Monitor Baseline Alerts (AMBA)?

A Microsoft-maintained set of recommended alerts and thresholds per Azure service, with Azure Policy initiatives that deploy them in Azure landing zones using DeployIfNotExists [4][16].

### Where should alert rules be created?

In the enterprise pattern, log search, Prometheus and metric alert rules for the platform live in the management subscription, in the same resource group as the workspaces they use [2]. Workload alerts stay with the workload team.

### Is Log Analytics workspace replication the same as failover?

No. Replication copies new data to a hidden secondary workspace, and you trigger the switchover manually. It does not copy old data or Auxiliary tables [10].

## Conclusion and next steps

An Azure Monitor architecture comes down to three decisions. First, where data lands: one workspace by default, split only for tenant, residency, ownership, retention or security reasons, and placed in a management subscription. Second, how data gets there: small DCRs by scope, data type and destination, deployed and associated by Azure Policy. Third, who is told: layered alerts with AMBA as the baseline, multi-resource rules, processing rules and at least one action group per subscription.

Next steps:

1. List your tenants, residency rules and security team requirements, and draw your workspace topology on one page.
2. Add the two guardrail policies: block workspace creation, enforce diagnostic settings.
3. Replace large DCRs with scoped ones and move associations to policy.
4. Assign AMBA initiatives in a test management group and tune thresholds.
5. Decide on workspace replication for the platform workspace.

Continue with unit 12 on [network topology with Virtual WAN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-virtual-wan/), where the hub network that carries your AMPLS and firewall logs is designed. Glossary entries on m365.fm: [Azure Monitor](https://www.m365.fm/entity/azure-monitor/), [Log Analytics](https://www.m365.fm/entity/log-analytics/), [Azure Monitor Agent](https://www.m365.fm/entity/azure-monitor-agent/), [Microsoft Sentinel](https://www.m365.fm/entity/microsoft-sentinel/), [Azure Policy](https://www.m365.fm/entity/azure-policy/) and [Azure landing zone](https://www.m365.fm/entity/azure-landing-zone/). The full course is on the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page or in its source file on GitHub (MicrosoftDocs).

1. Design a Log Analytics workspace architecture (last updated May 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/logs/workspace-design (S)
2. Azure Monitor enterprise monitoring architecture (last updated August 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/fundamentals/enterprise-monitoring-architecture (S)
3. Monitor your Azure cloud estate (Cloud Adoption Framework, last updated April 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/manage/monitor (S)
4. Monitor Azure platform landing zone components (Cloud Adoption Framework, last updated December 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/management-monitor (S)
5. Inventory and visibility considerations (Cloud Adoption Framework landing zone management design area, last updated December 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/management-platform (S)
6. Best practices for data collection rule creation and management in Azure Monitor (last updated January 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/data-collection-rule-best-practices (S)
7. Manage data collection rule associations in Azure Monitor (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/data-collection-rule-associations (S)
8. Use Azure Policy to install the Azure Monitor Agent (last updated July 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/agents/azure-monitor-agent-policy (S)
9. Data collection rules in Azure Monitor (last updated October 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/data-collection/data-collection-rule-overview (S)
10. Enhance resilience by replicating your Log Analytics workspace across regions (last updated May 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/logs/workspace-replication (S)
11. Design Azure Monitor private link configuration (last updated August 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/logs/private-link-design (S)
12. Best practices for Azure Monitor alerts (last updated April 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/best-practices-alerts (S)
13. Monitor multiple time series in a single metric alert rule (last updated July 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/alerts/alerts-metric-multiple-time-series-single-rule (S)
14. Azure Monitor Logs cost calculations and options (last updated September 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/logs/cost-logs (S)
15. Aggregate data in a Log Analytics workspace by using summary rules (last updated May 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/logs/summary-rules (S)
16. Azure Monitor Baseline Alerts (AMBA), repository README (no date shown). Microsoft, GitHub. https://github.com/Azure/azure-monitor-baseline-alerts (S)
17. Azure Monitor workspace overview (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/metrics/azure-monitor-workspace-overview (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Well-Architected Framework service guide "Azure Log Analytics", Microsoft Sentinel "Sample Log Analytics workspace designs", Microsoft Learn training module "Design for Azure Monitor Logs (Log Analytics) workspaces", ITOps Talk "Log Analytics workspace design deep dive".

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 11 "Monitoring design" ("Workspaces, data collection and alert design across subscriptions"). Video: iq25hgZzIz0 "Azure Monitor Explained: Metrics, Logs, Alerts and Costs" (English summary and full German transcript read). The same video is used in Azure Administration Professional unit 19; its outdated or misleading statements (free 90-day retention, tier prices, dynamic thresholds as new, agent shutdown wording) are already corrected in that article, so this article only links there instead of repeating.
- Boundaries: basics (metrics vs logs, table plans, retention, KQL, pricing details, starter alert set) stay in the admin article `azure-monitor-log-analytics`. This article covers topology, DCR organization at scale, resilience, AMPLS and alert design. Lighthouse (unit 4), landing zones (unit 2), governance automation (unit 3), Arc (unit 7), Private Link (unit 14) only linked.
- Video statement confirmed and used: "the Cloud Adoption Framework recommends Azure Monitor as your primary monitoring platform" matches [3] ("Use Azure Monitor as your main monitoring solution").
- Commitment tier example (15 percent Azure Monitor, 50 percent Sentinel at 100 GB/day) is Microsoft's example from [1]; text says "in that example" because tier discounts change.
- Our recommendation, not from a source: the reading column of the criteria table, the three reference topologies as named patterns, the four-layer alert model, the DCR naming pattern, the severity wording, the worked example (illustrative numbers).
- Volatile: commitment tier thresholds, workspace replication limits and region groups, AMPLS limits, AMBA scope. Recheck quarterly.
- AMBA GitHub Pages site returned an empty page via WebFetch; the repository README was used instead [16].

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary and German transcript of iq25hgZzIz0 and 16 sources opened today (Microsoft Learn pages via raw.githubusercontent.com/MicrosoftDocs/azure-monitor-docs and cloud-adoption-framework, plus WebFetch for the enterprise architecture, alert best practices and AMPLS design pages; AMBA README).
- Internal links: course page (3x), unit 10 (previous), unit 12 (next, 2x), units 2, 3, 4, 7, 14; Azure Administration unit 19 (3x); entities azure-monitor, log-analytics, azure-monitor-agent, microsoft-sentinel, azure-policy, azure-landing-zone, mirko-peters (verified in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,540.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Checked against current sources: workspace design criteria, tenant rule, 100-workspace query limit, Sentinel 15/50 percent example and three-month retention [1]; workspace replication (shadow secondary, manual switchover, region groups, Auxiliary tables, DCE association, alert rules not replicated, billing) [10]; commitment tiers from 100 GB/day, up to 30 percent, Analytics Logs only, 31-day period [14]; 30 DCRs per VM and single-DCR warning [6]; 100 summary rules [15]; 10,000 time series [13]; AMPLS limits and Private Only scope [11]; alert best practices [12]; AMBA README wording [16].
- No corrections needed. AMBA source: GitHub README confirmed ("key alerts metrics and their thresholds", patterns such as Azure landing zones); the GitHub Pages site exists but is not cited; CAF [4] backs the landing zone details.
- Word count (`wc -w`, H1 to end of conclusion): 4,540.

### Round B: critic/SEO/expert 2026-12-08

- Search intent: short answer gives the three design decisions before the first H2. Meta title 55, description 143 characters. Course page 2x, prev (unit 10) and next (unit 12) correct; admin article linked for basics.
- Expert: added the missing Azure Monitor workspace boundary (Prometheus and OpenTelemetry metrics, fixed 18-month retention, start with one, no cross-workspace query) with new source [17], opened today. Cut a filler sentence; mistakes H2 carries the keyword.
- Open: Sentinel's move to the Defender portal and the Sentinel data lake could affect the ops/security workspace split; not added (word cap), consider in a later update.
- Word count (`wc -w`, H1 to end of conclusion): 4580.
