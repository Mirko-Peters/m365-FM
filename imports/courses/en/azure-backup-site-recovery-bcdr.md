# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure BCDR Strategy: RPO and RTO Tiers, Multi-Region Design (59 characters) |
| Meta description | Design Azure business continuity: map flows to RPO and RTO tiers, pick a multi-region pattern, combine Backup and Site Recovery, and prove it with drills. (154 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-backup-site-recovery-bcdr/` |
| Main keyword | Azure BCDR strategy |
| Search intent | Informational and design-oriented: "How do I design business continuity and disaster recovery for an Azure workload, from RPO and RTO targets to a multi-region pattern and a tested runbook?" Audience: cloud architects and senior engineers who already know what Azure Backup and Site Recovery do |
| Secondary keywords | Azure disaster recovery design, RPO and RTO tiers, Azure multi-region architecture, active-active vs active-passive Azure, warm standby Azure, Azure Backup vs Site Recovery design, Azure DR runbook, Well-Architected disaster recovery |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4580 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure business continuity disaster recovery design RPO RTO multi-region" and "Azure BCDR strategy". Page one is dominated by Microsoft Learn: the Well-Architected guide "Develop a disaster recovery plan for multi-region deployments", the Well-Architected "Architecture strategies for disaster recovery", the Architecture Center data platform DR recommendations, a Learn training module on BCDR plans, plus a Tech Community blog on enterprise DR strategy and service-specific pages (SAP, Oracle).

| Page | Strengths | Gaps |
|---|---|---|
| Well-Architected "Develop a disaster recovery plan for multi-region deployments" | criticality tiers, four DR strategies, failover and failback runbook | no mapping from tiers to concrete Azure services and their measured RPO and RTO, no worked example with cost trade-offs |
| Well-Architected "Architecture strategies for disaster recovery" | principles, backup and replication guidance | abstract, no decision table, no pitfalls list |
| Architecture Center data platform DR recommendations | honest lessons (capacity contention, paper assessments) | data platform only |
| Vendor and community blogs | readable overviews | often mix up backup and replication, rarely cite current numbers |

**Gaps this article fills:** One page that goes from business numbers to a design: criticality tiers, a pattern per tier, a table of Azure mechanisms with the RPO and RTO Microsoft documents for them (as of December 2026), the forgotten dependencies of a second region, recovery plan design and a worked example with three flows. Operational setup of Azure Backup and Site Recovery is deliberately left to the two admin articles this page links to.

---

# Azure BCDR Strategy: RPO and RTO Tiers, Multi-Region Patterns and Recovery Design

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** An Azure BCDR strategy starts with business numbers, not services. Rate each user flow by criticality, give it a recovery time objective (RTO) and a recovery point objective (RPO), then choose one of four patterns per tier: active-active, warm standby, cold standby, or backup and restore [1]. Azure Backup, Azure Site Recovery and native data replication are the building blocks; which one you use depends on the RPO and RTO you signed up for, and only a drill proves you can meet them [1][2].

> **Key takeaways**
> - Microsoft's Well-Architected guidance defines four criticality tiers, from Tier 0 (RTO in seconds, RPO near zero) to Tier 3 (RTO hours to days). "Azure doesn't decide what's mission critical, *you do*" [1].
> - Backup and replication solve different problems. Replication gives you a fast copy, including the corruption. Backup gives you an older, clean copy. Every tier needs backup [1][2].
> - The RPO and RTO you can reach come from the mechanism: Azure SQL failover groups typically fail over in under 60 seconds, geo-restore takes minutes to hours, Site Recovery creates crash-consistent points every five minutes [4][6].
> - A second region is useless without its dependencies: identity, DNS, secrets, pipelines and enough capacity in the target region [12].
> - "A good guideline is to automate failover while managing failback through a controlled process" [1].
> - "A DR plan that's never tested stays theoretical and unproven" [1].

> **About this unit:** This is unit 9 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers the design side of business continuity: targets, tiers, patterns and recovery plans. If you need the hands-on mechanics of vaults, policies and replication, read the admin articles [Azure Backup explained](https://www.m365.fm/learn/course/azure-administration-professional/azure-backup-explained/) and [availability zones and Site Recovery](https://www.m365.fm/learn/course/azure-administration-professional/azure-availability-zones-site-recovery/) first. The previous unit covered [isolation with dedicated hosts](https://www.m365.fm/learn/course/azure-architecture-professional/azure-dedicated-host/).

## BCDR starts with business numbers

Most failed DR designs fail before anyone opens the portal. Someone enables Site Recovery on "the important VMs", someone sets a daily backup, and nobody asks what the business can tolerate.

Microsoft's definitions are the right starting vocabulary [1][3]:

| Term | Definition (Microsoft) | Design question it answers |
|---|---|---|
| RPO | "Amount of data loss that can be tolerated before incurring major losses" [1] | How old may the data be after recovery? |
| RTO | "Amount of time that it takes to restore essential access, data, and functionalities after a technology-related disaster" [1] | How long may the flow be down? |
| MTTR | "The time taken to restore a component after a failure is detected" [3] | How fast do we fix a single component? |
| Failover | "Process of shifting workloads from primary to standby environment during a disaster" [1] | Who triggers it, and how? |
| Failback | "Process of returning workloads to the original primary environment after incident resolution" [1] | How do we get home without losing data? |
| DR activation | "Formal decision to initiate disaster recovery procedures, typically requiring executive authorization" [1] | Who may declare a disaster? |

A disaster is not a blip. Microsoft separates disasters, which "affect multiple systems or services simultaneously", from transient faults that the platform heals on its own [1]. Your high availability design handles blips. Your DR design handles disasters. The numbers belong to the business. Microsoft's advice is to "confirm RTO and RPO targets based on real business consequences, not just technical opinions" [1]. If a product owner cannot say what one hour of checkout downtime costs, the RTO is a guess.

Ask these questions in a business impact workshop, per user flow and not per server:

1. What happens to revenue, customers, safety or compliance after 5 minutes, 1 hour, 1 day of downtime?
2. How much data can we re-create? Orders from a payment provider can be replayed. Notes typed by a nurse cannot.
3. Are there contractual or regulatory deadlines for restoring the service?
4. Which other flows depend on this one?
5. Who may declare a disaster, and who pays for the standby environment?

## Criticality tiers: four classes, four price points

The Well-Architected disaster recovery guide groups workloads into four tiers [1]. The table adds the Azure building blocks that typically fit each tier; that column is our mapping, not Microsoft's.

| Tier | SLO, RTO, RPO (Microsoft) [1] | Typical strategy [1] | Azure building blocks (our mapping) |
|---|---|---|---|
| Tier 0, mission critical | SLO above 99.99%, RTO in seconds, RPO near zero | Active-active, multi-region | Zone-redundant services in two or more regions, global load balancing, multi-region data replication |
| Tier 1, business critical | SLO around 99.95%, RTO and RPO in minutes | Active-active or warm standby | Zone redundancy plus a scaled-down second region, SQL failover groups, Site Recovery for remaining VMs |
| Tier 2, business operational | SLO around 99.9%, RTO and RPO in hours | Active-passive, warm or cold standby | Infrastructure as code for the second region, Site Recovery or geo-restore, geo-redundant backups |
| Tier 3, administrative | SLO below 99.9%, RTO hours to days, RPO in hours | Backup and restore | Azure Backup with a geo-redundant vault, archive tiers |

Microsoft's examples help the conversation: financial, healthcare and security systems for Tier 0, e-commerce and partner portals for Tier 1, reporting and internal dashboards for Tier 2, archives, sandboxes and training portals for Tier 3 [1].

Two rules make tiering work in practice:

- **Tier flows, not applications.** In one e-commerce system, checkout may be Tier 1 while the product recommendation engine is Tier 2. The Well-Architected checklist asks you to "identify and rate user and system flows" before you set targets [14].
- **Review tiers regularly.** Microsoft names "Mismatch between expectations and budget" and "Shared service dependencies can break your chain" as common problems [1]. A Tier 3 identity service under a Tier 1 flow makes the flow Tier 3.

## Four DR patterns and their trade-offs

Each tier maps to a pattern. Microsoft describes them like this [1]:

| Pattern | What runs in the second region | Recovery | Cost | Main risk |
|---|---|---|---|---|
| Active-active (hot) | "Two or more environments fully operational and serving live traffic simultaneously" | Zero or near-zero disruption | Highest | Data consistency across regions, complexity |
| Warm standby | "Partially provisioned environment running minimal services that can scale up quickly" | Minutes, after scale-out | Medium | Scale-out fails or is slow when everyone fails over at once |
| Cold standby | Nothing runs; "requires provisioning and data restoration when activated" | Hours | Low | Untested infrastructure code, long restore times |
| Backup and restore | Only backup data | Hours to days | Lowest | Restore time grows with data volume |

Active-active has two variants in Microsoft's guide: "at capacity", where each region shares the load and scales out to absorb the full load if the other fails, and "overprovisioned", where each region can carry 100% of traffic all the time [1]. The first is cheaper but depends on autoscale during a crisis.

Microsoft is explicit that backup is not one of the options but part of all of them: "Backup and restore strategies must be part of all recovery strategies" [1]. A hot standby replicates a ransomware encryption or a bad schema migration within seconds. Only a backup taken before the event brings the data back.

### Backup versus replication in one sentence each

Microsoft's glossary separates the concepts cleanly [2]:

- **Backup:** "A copy of data stored separately from the primary system to enable data recovery if loss, corruption, or disaster occurs."
- **Synchronous replication:** ensures "zero data loss but potentially higher latency".
- **Asynchronous replication:** allows "for some data loss but lower latency".

The design rule that follows: "use replication strategies based on RPO targets. For example, synchronous across availability zones for high-priority data, asynchronous across regions for lower priority" [2].

## Match Azure mechanisms to your recovery targets

The table below collects the RPO and RTO behavior Microsoft documents for common mechanisms, as of December 2026. Treat the numbers as design inputs and verify them in a drill; they are not guarantees.

| Mechanism | Documented RPO behavior | Documented RTO behavior | Use for |
|---|---|---|---|
| Azure SQL Database zone redundancy | 0 [4] | "Typically less than 30 seconds" [4] | Zone failure, Tier 0 to 1 |
| Azure SQL failover groups or active geo-replication | "Equal to or greater than 0", depends on changes not yet replicated [4] | "Typically less than 60 seconds" [4] | Region failure, Tier 0 to 1 |
| Azure SQL geo-restore | "Typically minutes or hours, dependent on size of database backup" [4] | "Typically minutes or hours, dependent on Azure storage replication" [4] | Region failure, Tier 2 to 3 |
| Azure Site Recovery (Azure VMs) | Continuous replication; crash-consistent points "in every five minutes", app-consistent points at the frequency you set [5][6] | Depends on recovery plan, boot order and scripts [7] | VM-based apps without native replication, Tier 1 to 2 |
| Azure Backup for Azure VMs | Scheduled snapshots per policy [8] | Restore time grows with data size; instant restore from snapshots is faster [8] | Corruption, deletion, ransomware, Tier 3 and all tiers as fallback |
| Azure Backup for SQL Server and SAP HANA in VMs | "15 minute RPO" through log backups [8] | Restore of individual databases [8] | Database point-in-time recovery |
| Azure Backup Cross Region Restore | GRS vault replicates to the paired region; secondary-region RPO for Azure VMs up to 36 hours worst case; items appear up to 48 hours after enabling [9] | Restore in the secondary region | Region failure for backup data |

### What the mechanisms tell you about design

- **Failover groups versus active geo-replication.** Failover groups fail over multiple databases together and keep the connection string unchanged after failover; active geo-replication does neither, but allows multiple replicas and a replica in the same region [4]. For a multi-database application, failover groups remove a whole class of runbook steps.
- **Site Recovery recovery points thin out.** After two hours, Site Recovery prunes recovery points and keeps one per hour, and fewer for longer retention periods [6]. If your RPO for logical corruption is "any point in the last three days", replication is the wrong tool. Use backups.
- **Site Recovery is DR, not backup.** Site Recovery protects "against planned and unplanned disruptions, ranging from zonal failures to regional outages" [5]. It replicates what the VM writes, good or bad.
- **Cross Region Restore needs planning.** It only works with a geo-redundant (GRS) Recovery Services vault, costs extra and takes up to 48 hours before items show up in the secondary region [9]. Decide the vault redundancy before the first backup.

The first video in this unit, "Azure Backup Explained: Protect VMs, SQL and On-Prem Data", says that your backup data in the vault is safe even if the whole Azure region fails. That is only true if the vault is geo-redundant, and restoring in the other region needs Cross Region Restore [9]. With a locally redundant vault, a region-wide disaster takes the backups with it. The video's statement that database backups can reach 15-minute recovery points matches Microsoft's documentation [8].

The second video, "Azure Site Recovery Simply Explained", introduces Site Recovery as a replication and failover service. The admin article on [availability zones and Site Recovery](https://www.m365.fm/learn/course/azure-administration-professional/azure-availability-zones-site-recovery/) covers enabling replication, churn limits and test failover step by step.

## The parts of a second region that people forget

A second region is more than a copy of your VMs and databases. Microsoft's data platform DR lessons list the components that quietly decide whether failover works [12]:

| Dependency | Why it breaks DR | Design answer |
|---|---|---|
| Identity management | Admins and apps must sign in during the outage | Global identity service, break-glass accounts, managed identities that exist in both regions |
| Networking topology | The secondary region needs its own hub, firewall rules, private DNS and on-premises routes | Deploy the landing zone network for both regions from the start |
| Secret and key management | Apps fail at startup if Key Vault in the primary region is unreachable | Secrets available in the secondary region, tested key rotation |
| Source repository and pipelines | You redeploy the secondary environment with the same pipelines | Pipelines that can target the second region, agents not only in the primary region |
| Traffic redirection | Users still go to the old endpoint | "DNS redirection or Azure Traffic Manager" [12], or Azure Front Door |
| Capacity | "In a major disaster, many customers might attempt to fail over to the same paired region simultaneously" [12] | Quota and capacity checks, on-demand capacity reservations for Tier 0 and 1, or active-active |

The capacity point is the one that architects underestimate most. Microsoft's own recommendation: "If these risks are unacceptable, consider either an active-active or active-passive DR strategy" [12]: capacity that already runs, not capacity you hope to get during a regional crisis.

Two more items belong on the list:

- **Data residency.** "A resilient architecture can still fail compliance requirements if failover or data movement crosses restricted boundaries" [10]. Choose the secondary region with your compliance team, not only by latency.
- **Global routing.** Azure Front Door provides "global HTTP load balancing with rapid failover", Traffic Manager "DNS-based global endpoint distribution" [10]. The choice between them is its own design decision and is covered in [unit 15 on Front Door versus Traffic Manager](https://www.m365.fm/learn/course/azure-architecture-professional/azure-front-door-vs-traffic-manager/). Remember that the global router itself is in the path of every request; the next unit shows what that means for the composite SLA.

The shared responsibility model sets the frame. Microsoft "is solely responsible for core platform reliability" and runs "full-region down drills" for its services. But you are "entirely responsible for selecting and using" regions, for "verifying whether backups are enabled", and for making sure "your applications are designed to be resilient to faults" [11]. Azure does not move your workload to another region for you. Region pairs don't change that. Geo-redundant storage can replicate to the paired region, but many newer regions, such as Italy North, Poland Central and Spain Central, have no pair and rely on availability zones [15]. There, check per service which geo-redundancy options exist before you pick the DR region. The admin article on [region pairs](https://www.m365.fm/learn/course/azure-administration-professional/azure-availability-zones-site-recovery/) covers the basics.

If you build landing zones as in [unit 2](https://www.m365.fm/learn/course/azure-architecture-professional/azure-landing-zone-design/), make the secondary region part of the platform design: hub network, policies, Log Analytics and identity components exist there before the first workload needs them.

## Recovery plans and runbooks

A DR design without an executable runbook is a diagram. Microsoft's guide names three plan components: a communication plan, a runbook and an escalation plan [1]. The runbook should be "versioned" and "stored in multiple formats, including offline or printable versions" [1].

### Failover: automate, but decide consciously

Microsoft's runbook sequence for failover is: detect the incident, assess severity, declare the outage (only for high or critical incidents), notify stakeholders, execute the runbook, prepare the secondary, check data integrity against the RPO, recover applications, cut over traffic, then close and document [1].

Two design choices matter:

1. **Who declares the disaster.** "DR activation" typically needs executive authorization [1]. Write down names and deputies. Microsoft also asks you to make activation criteria clear to avoid delays [1]. A good criterion is measurable: "checkout error rate above 20% for 15 minutes and the Azure status page confirms a regional incident".
2. **What is automatic.** PaaS failover can run without you; VM-based tiers usually need a human decision, because failing over too early can cost more data than waiting.

### Site Recovery recovery plans as orchestration

For VM-based workloads, Site Recovery recovery plans encode the order. A recovery plan "gathers machines into recovery groups for the purpose of failover" [7]. Machines in one group fail over in parallel; groups run in order, so "Group 2 machines start their failover only after all the machines in Group 1 have failed over and started" [7]. You can add Azure Automation runbooks or scripts, and "for tasks that can't be automated, you can insert pauses for manual actions" [7].

A typical three-tier recovery plan:

| Step | Content | Type |
|---|---|---|
| Group 1 | Domain controller or DNS VMs (if still VM-based) | Failover group |
| Script | Verify name resolution in the target network | Automation runbook |
| Group 2 | Database VMs | Failover group |
| Manual action | DBA confirms database consistency against RPO | Pause |
| Group 3 | Application and web VMs | Failover group |
| Script | Update DNS or Front Door origin, attach NSG | Automation runbook |

For SQL Server, Site Recovery has "native support for SQL Server Always On, to manage the failover of availability groups" [5]. If the database already replicates natively, let Site Recovery orchestrate it instead of replicating the disks a second time.

### Failback: controlled, not automatic

"Failback is just as important as failover" [1]. Microsoft's failback sequence starts with monitoring the primary's health and ends with a post-mortem. In between are a data synchronization review, a communication plan and an approved change request before anyone starts failback [1]. After hours in the secondary region, the secondary holds the newest data; rushing back can lose it.

## Worked example: tiering an order platform

**Situation.** A mid-sized retailer runs an order platform in West Europe. It has three main flows: web checkout (App Service, Azure SQL Database, Key Vault), a nightly reporting job (VM-based ETL into a reporting database), and a document archive for invoices (Blob Storage). Management asks for "DR for everything" and a budget estimate.

**Step 1: impact workshop.** Checkout loses revenue immediately; the business says 30 minutes of downtime and 1 minute of lost orders are the limit. Reporting can be a day late. The archive must not lose invoices but may be unavailable for two days.

**Step 2: tiers and targets.**

| Flow | Tier | RTO | RPO |
|---|---|---|---|
| Checkout | Tier 1 | 30 minutes | 1 minute |
| Reporting | Tier 2 | 24 hours | 24 hours |
| Invoice archive | Tier 3 | 48 hours | 24 hours for new uploads, zero tolerance for deleted history |

**Step 3: pattern per tier.**

- **Checkout: warm standby in a second region.** Zone-redundant App Service and Azure SQL in the primary region handle zone failures with an RTO typically under 30 seconds for the database [4]. A failover group replicates to the secondary region; the documented RTO is typically under 60 seconds and the RPO depends on unreplicated changes [4]. App Service runs in the secondary at minimal scale with autoscale. Front Door routes traffic. Key Vault secrets and managed identities exist in both regions.
- **Reporting: cold standby.** The ETL VMs are deployed by Bicep from the pipeline in the secondary region only when needed. Azure Backup protects the reporting database daily. Site Recovery would cost money every month for a flow that may be a day late, so it is not used.
- **Archive: backup and protection, no replication.** A geo-redundant storage account plus backup with soft delete and immutability (see the [admin backup article](https://www.m365.fm/learn/course/azure-administration-professional/azure-backup-explained/) for vault security) protects against deletion and ransomware. Replication alone would replicate a deletion.

**Step 4: runbook.** One runbook for checkout with a measurable activation criterion, one for reporting that is mostly "run the pipeline against the second region and restore the database", one for the archive that is a restore procedure.

**Step 5: the honest cost conversation.** The warm standby for checkout costs the secondary App Service plan, the secondary database and Front Door every month. The reporting cold standby costs almost nothing until used, except backups. Microsoft's cost guidance follows the same logic: lower baseline capacity in warm standby with autoscale for Tier 1, cold standby with automated provisioning for Tier 2, replicated backups and archive tiers for Tier 3 [1]. Cost governance for these decisions is covered in [unit 5 on FinOps](https://www.m365.fm/learn/course/azure-architecture-professional/finops-azure-cost-management/).

**What the example shows.** "DR for everything" would have meant three warm standbys. Tiering cut that to one.

## Prove the plan: drills and restore tests

Microsoft is blunt: "A DR plan that's never tested stays theoretical and unproven" [1], and "production drills are the only way to verify that your plan meets RTO and RPO targets in real conditions" [2]. The Architecture Center warns against paper-based assessments because they "can give a false sense of security because real failures rarely match theoretical scenarios" [12].

A practical test program has four layers:

| Test | What it proves | Suggested cadence (our recommendation) |
|---|---|---|
| Restore test | Backups are usable and restore time is known | Quarterly per tier; Microsoft recommends quarterly restore drills for cold standby [1] |
| Component failover | One component (for example a SQL failover group) meets its RTO and RPO | Quarterly for Tier 0 and 1 |
| Site Recovery test failover | The recovery plan boots in order in an isolated network | Twice a year and after major changes |
| Full regional drill | People, runbook, DNS, identity and capacity work together | Once a year for Tier 0 and 1 |

Microsoft also asks you to "test and verify both overall and component-level RTO and RPO separately from full DR drills", including scenarios such as "restoring from cold storage" [2]. Measure the real numbers and write them into the tier table. If the measured RTO for checkout is 45 minutes and the target is 30, you have a finding, not a success.

Unplanned failures need a different tool. A planned failover practices the transition; Azure Chaos Studio tests what happens when something breaks without warning [1]. The next unit, [SLAs and resilience testing](https://www.m365.fm/learn/course/azure-architecture-professional/azure-sla-resilience-chaos/), covers fault injection, composite SLA math and failure mode analysis.

## Common Azure BCDR strategy mistakes

| Mistake | Consequence | Better |
|---|---|---|
| One RPO and RTO for the whole company | Either everything is overpaid or critical flows are underprotected | Tier per flow [1] |
| Replication treated as backup | Corruption and ransomware replicate to the secondary | Backup in every tier [1][2] |
| Locally redundant backup vault for workloads that need regional recovery | Region failure takes backups with it | GRS vault and Cross Region Restore where the tier needs it [9] |
| Secondary region without identity, DNS, secrets | Failover "works", but nothing starts | Dependency list per flow [12] |
| No capacity plan | Scale-out fails during a regional event | Pre-provisioned or reserved capacity for Tier 0 and 1 [12] |
| Runbook only online, in the primary region | Nobody can read it during the disaster | Versioned, offline copy [1] |
| Automatic failback | Data written in the secondary is lost | Controlled failback with change request [1] |
| No drills | Real RTO unknown | Scheduled tests with measured results [1][2] |

## Limits and licensing (as of December 2026)

- **No separate BCDR license.** The design patterns in this unit use pay-as-you-go Azure services. Costs come from the standby resources and the protection services.
- **Azure Site Recovery** is billed per protected instance per month. Each protected instance is free for the first 31 days; storage, storage transactions and outbound data transfer apply from day one, and compute is billed only during test failover or failover [13]. The pricing page did not show a list price without sign-in on December 8, 2026; use the pricing calculator for your region.
- **Azure Backup** charges for protected instances and backup storage; Cross Region Restore "incurs extra charges" [9]. Details are in the [admin backup article](https://www.m365.fm/learn/course/azure-administration-professional/azure-backup-explained/).
- **Site Recovery recovery point retention** prunes points after two hours [6]. Long-term point-in-time recovery needs backups.
- **Azure SQL** RTO and RPO values are documented as typical values, not contractual commitments [4]. Check the current SLA document for contractual figures.

## FAQ

### What is the difference between RPO and RTO in Azure?

RPO is how much data you can lose, measured in time. RTO is how long the service can be down. Microsoft defines RPO as the "amount of data loss that can be tolerated" and RTO as the time "to restore essential access, data, and functionalities" [1]. A one-minute RPO with a four-hour RTO is a valid combination.

### Do I need both Azure Backup and Azure Site Recovery?

Usually yes. Site Recovery replicates VMs continuously for fast failover to another zone or region [5]. Azure Backup keeps older, separate copies to recover from deletion, corruption or ransomware [8]. Microsoft says backup and restore "must be part of all recovery strategies" [1].

### Which Azure DR pattern should I choose: active-active or active-passive?

Choose by tier. Active-active fits Tier 0 with RTO in seconds; warm standby fits Tier 1; cold standby or backup and restore fit Tier 2 and 3 [1]. Active-active costs the most and needs a data model that tolerates multi-region writes or fast failover.

### Does Azure fail over my workload to another region automatically?

Not in general. You are responsible for selecting regions and designing applications to recover [11]. Some PaaS services offer native failover you configure, such as Azure SQL failover groups [4].

### How often should I test my Azure disaster recovery plan?

Microsoft gives no fixed interval for all workloads but says to test restores and run drills regularly, and recommends quarterly restore drills for cold standby [1][2]. A good baseline is quarterly component tests and a yearly full drill for critical flows.

### What RPO can Azure Site Recovery achieve?

Site Recovery creates crash-consistent recovery points every five minutes and app-consistent points at the frequency you set [6]. The real RPO depends on replication lag and churn. Measure it in a test failover.

## Conclusion and next steps

An Azure BCDR strategy is a chain: business impact, criticality tier, RPO and RTO, pattern, mechanism, runbook, drill. Break any link and the design fails when it matters. Azure provides the building blocks; you decide what is mission critical, and you own the design and the tests.

Start this week:

1. Run a one-hour impact workshop for your three most important flows.
2. Assign each flow a tier and write down RPO and RTO.
3. List the dependencies of each flow in the secondary region: identity, DNS, secrets, pipelines, capacity.
4. Check that every tier has a backup, and that vault redundancy matches the tier.
5. Schedule the first restore test and one component failover test.

Next, continue with [unit 10 on SLAs and resilience testing](https://www.m365.fm/learn/course/azure-architecture-professional/azure-sla-resilience-chaos/), which shows how to calculate composite SLAs and how to test your design with Chaos Studio. Glossary entries on m365.fm: [disaster recovery](https://www.m365.fm/entity/disaster-recovery/), [recovery time objective](https://www.m365.fm/entity/recovery-time-objective/), [Azure Site Recovery](https://www.m365.fm/entity/azure-site-recovery/), [Azure Backup](https://www.m365.fm/entity/azure-backup/) and [Azure Well-Architected Framework](https://www.m365.fm/entity/azure-well-architected-framework/). The full course is on the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Dates are the page's "last updated" date or the `ms.date` in the Microsoft Docs source where the page was read from the public MicrosoftDocs/azure-docs repository on GitHub.

1. Develop a disaster recovery plan for multi-region deployments (last updated October 1, 2025). Microsoft Azure Well-Architected Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/design-guides/disaster-recovery (S)
2. Architecture strategies for disaster recovery (last updated November 19, 2025). Microsoft Azure Well-Architected Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/reliability/disaster-recovery (S)
3. Architecture strategies for defining reliability targets (last updated August 20, 2024). Microsoft Azure Well-Architected Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/reliability/metrics (S)
4. Business continuity in Azure SQL Database (last updated April 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-sql/database/business-continuity-high-availability-disaster-recover-hadr-overview (S)
5. About Site Recovery (ms.date September 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview (S, read from the GitHub source)
6. Common questions: Azure-to-Azure disaster recovery (ms.date September 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-common-questions (S, read from the GitHub source)
7. About recovery plans (ms.date January 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/site-recovery/recovery-plan-overview (S, read from the GitHub source)
8. About Azure VM backup (ms.date January 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-azure-vms-introduction (S, read from the GitHub source)
9. Create and configure a Recovery Services vault (Cross Region Restore section; ms.date December 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-create-recovery-services-vault (S, read from the GitHub source)
10. Reliability in Azure (last updated August 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/reliability/overview (S)
11. Shared responsibility for reliability (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/reliability/concept-shared-responsibility (S)
12. Disaster recovery recommendations for an Azure data platform (last updated July 3, 2026). Azure Architecture Center, Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/data-guide/disaster-recovery/dr-for-azure-data-platform-recommendations (S)
13. Azure Site Recovery pricing (billing model and 31-day free period; list price not rendered). Microsoft Azure. https://azure.microsoft.com/en-us/pricing/details/site-recovery/ (S)
14. Design review checklist for Reliability (last updated May 29, 2026). Microsoft Azure Well-Architected Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/reliability/checklist (S)
15. Azure region pairs and nonpaired regions (last updated October 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/reliability/regions-paired (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Learn training module "Develop a business continuity and disaster recovery plan", Tech Community "Designing an Azure disaster recovery strategy for enterprise", SAP and Oracle DR guides on Microsoft Learn, Azure blog "Expanding our DR scenarios to new zonal capabilities with Azure Site Recovery".

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 9 "Business continuity design" (modules[8]). Videos: Yp40n06AK_I "Azure Backup Explained: Protect VMs, SQL and On-Prem Data" (16:28; English summary and German transcript read) and xTVYMUF0HB4 "Azure Site Recovery Simply Explained" (14:10; no transcript and no summary available, only the title; statements in it could not be checked).
- Video checks (Yp40n06AK_I): 15-minute RPO for SQL and SAP HANA confirmed [8]; "backup data in the vault is safe if the whole region fails" qualified in the text (true only with a GRS vault, restore in the secondary region needs Cross Region Restore [9]).
- Boundaries: vault types, soft delete, immutability, MUA, backup costs belong to the admin article `azure-backup-explained`; zone concepts, region pairs, Site Recovery setup and churn limits belong to `azure-availability-zones-site-recovery`. This article only links to them. Composite SLA math, failure mode analysis and Chaos Studio belong to unit 10.
- Our recommendation, not from a source: the "Azure building blocks" column of the tier table, the dependency design answers, the sample recovery plan, the worked example, the test cadence table except the quarterly cold standby restore drill [1], the common mistakes table.
- Volatile: Site Recovery and Backup prices, Cross Region Restore lag, Azure SQL typical RTO values. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary and German transcript of Yp40n06AK_I, the title of xTVYMUF0HB4 and 14 sources opened today (Microsoft Learn pages via WebFetch, Microsoft Docs source files from the public MicrosoftDocs/azure-docs GitHub repository). No pre-written source article existed for this course.
- Internal links: course page (3x), units 8 (previous), 10 (next), 2, 5, 15; admin articles `azure-backup-explained` and `azure-availability-zones-site-recovery`; entities disaster-recovery, recovery-time-objective, azure-site-recovery, azure-backup, azure-well-architected-framework, mirko-peters (`data/entities.json`).
- No exam codes, no certification names, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4584.

### Round A: fact check 2026-12-08

- Checked against current sources: WAF disaster recovery guide [1] (tier table, quotes), Azure SQL business continuity RTO/RPO table and failover group comparison [4] (MicrosoftDocs/sql-docs source), Site Recovery five-minute crash-consistent points and two-hour pruning [6], 15-minute RPO for SQL/SAP HANA backup [8], Cross Region Restore requirements [9]. All BCDR table figures match.
- Corrected: "required for all strategies" is not on page [1]; replaced with Microsoft's wording "Backup and restore strategies must be part of all recovery strategies" (2x). "Quarterly backup restore drills" changed to "quarterly restore drills" to match [1].
- Added to the Cross Region Restore row: secondary-region RPO for Azure VM backups can be up to 36 hours in the worst case [9].
- Writer note confirmed: vault data survives a region failure only with a GRS vault; restore in the secondary region needs Cross Region Restore [9].
- Open: source [4] date (April 2, 2026) not verifiable today (Learn page blocked, GitHub source shows ms.date April 6, 2025); content unchanged.
- Word count (`wc -w`, H1 to end of conclusion): 4591.

### Round B: critic/SEO/expert 2026-12-08

- Search intent: short answer and takeaways before the first H2 answer "Azure BCDR strategy" directly; keyword in H1, intro, H2s ("BCDR starts with business numbers", "Common Azure BCDR strategy mistakes"). Meta title 59, description 154 characters. Course page linked 2x, prev (unit 8) and next (unit 10) links correct; admin articles linked, not repeated.
- Fixed: "Three rules" heading with only two bullets now "Two rules". Removed reader-facing note about the missing video transcript and a duplicated offline-runbook sentence; shortened conclusion.
- Expert: "reserved capacity" (ambiguous with billing reservations) changed to on-demand capacity reservations. Added nonpaired regions (Italy North, Poland Central, Spain Central rely on zones; check geo-redundancy per service before picking the DR region) with new source [15], opened today.
- Open: none new; source [4] date note from Round A stands.
- Word count (`wc -w`, H1 to end of conclusion): 4580.
