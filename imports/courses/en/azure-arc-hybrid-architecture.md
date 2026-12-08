# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Arc Hybrid Architecture: When to Go Hybrid or Edge (56 characters) |
| Meta description | When to keep workloads on-premises or at the edge, how Azure Arc and Azure Local fit, which reference architectures to use and what the trade-offs are. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-arc-hybrid-architecture/` |
| Main keyword | Azure Arc hybrid architecture |
| Search intent | Decision and design: "Should this workload run in an Azure region, on-premises under Azure Arc, on Azure Local or at the edge, and how do I design it so that it survives outages and audits?" Audience: cloud and solution architects who own the hybrid part of an Azure estate |
| Secondary keywords | Azure hybrid options, Azure Local reference architecture, Azure Local baseline, Azure Arc reference architecture, hybrid cloud decision, edge architecture Azure, disconnected operations Azure Local, Well-Architected Azure Local, sovereign private cloud, Arc-enabled Kubernetes GitOps |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,512 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure Arc hybrid architecture", "Azure Architecture Center hybrid Azure Arc Azure Local reference architecture" and "when to use Azure Local vs Azure region". Page one is Microsoft Learn (Architecture Center "Azure hybrid options", "Azure Local baseline reference architecture", the Well-Architected service guide for Azure Local, the Arc reference architectures for Kubernetes and SQL Server), a Microsoft Learn training unit "When to use Azure Local", the Azure Local product page and partner blogs.

| Page | Strengths | Gaps |
|---|---|---|
| Architecture Center "Azure hybrid options" (September 2026) | best current option map with decision criteria, includes disconnected operations and IoT Operations | no worked example, no landing zone placement, no trade-off summary across pillars |
| Azure Local baseline reference architecture (November 2026) | very detailed platform design, networking, N+1, storage efficiency | 100,000+ characters, platform view only, does not say when not to use Azure Local |
| Well-Architected service guide for Azure Local (November 2026) | per-pillar recommendations and trade-offs | assumes the decision for Azure Local is already made |
| Arc reference architectures (Kubernetes, SQL Server, governance) | scenario-specific components | older pages, partly from 2022 to 2025, no cross-scenario view |
| Partner and vendor blogs | short explanations | often still use the name Azure Stack HCI, no sources, product focus |

**Gaps this article fills:** No single page takes an architect from "where should this run" to "which reference architecture applies" to "what does it cost me in each Well-Architected pillar". This article does that in one place, adds landing zone placement for hybrid resources, separates sovereignty from location, and gives a worked example with four kinds of sites. Day-to-day Arc onboarding, Arc and Azure Local pricing, ESUs and Entra Domain Services are covered in the Azure Administration course and only linked here.

---

# Azure Arc Hybrid Architecture: When to Choose Hybrid and Edge, and How to Design It

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Start every Azure Arc hybrid architecture with placement, not with products. Run a workload in an Azure region unless latency, data gravity, connectivity, sovereignty or local dependencies force it elsewhere [1]. Use Azure Arc to govern what must stay on existing servers and Kubernetes clusters, Azure Local when you need new validated on-premises infrastructure with Azure as the control plane, disconnected operations when the site may never connect, and Azure IoT Operations for industrial edge messaging [1][2][4]. Microsoft's own guidance is to "prefer Azure hosting when it meets the workload's placement and service requirements at better value" [3].

> **Key takeaways**
> - Microsoft's Architecture Center lists seven decision areas for hybrid: placement, sovereignty, connectivity, infrastructure, resiliency, cost and operations [1]. Use them as your intake form.
> - Classify each site as reliably connected, intermittently connected or disconnected before you pick a product [1].
> - Arc does not move or convert anything. "Azure Arc doesn't convert the underlying platform into Azure Local" [1].
> - The Azure Local baseline covers 2 to 16 machines and recommends at least three machines with N+1 capacity for most production deployments [2].
> - Running a workload locally "doesn't satisfy sovereignty, privacy, or regulatory requirements by itself" [1]. Sovereignty is about control, keys and access, not only about location.
> - Connected Azure Local must sync with Azure at least once every 30 days, as of December 2026 [1][2]. Plan for that dependency like any other.

> **About this unit:** This is unit 7 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit is about the architecture decision: when hybrid and edge make sense and how to design them. The hands-on side (onboarding servers, Arc and Azure Local pricing, ESUs) is in the Azure Administration course article [Azure Arc vs Azure Local](https://www.m365.fm/learn/course/azure-administration-professional/azure-arc-azure-local/). The previous unit covered [savings plans vs reservations](https://www.m365.fm/learn/course/azure-architecture-professional/azure-savings-plans-vs-reservations/); the next covers [isolation with dedicated hosts](https://www.m365.fm/learn/course/azure-architecture-professional/azure-dedicated-host/).

## Start with placement, not with products

Most hybrid projects start with a product question: "Should we buy Azure Local?" or "Should we Arc-enable everything?" That is the wrong first question. The right one is: "Which workloads, and which data, have a real reason not to run in an Azure region?"

The two videos in this unit, "Azure Arc Simply Explained" and "Azure Local Simply Explained", explain what each product is. This article assumes you know that: Arc projects resources that run outside Azure into Azure Resource Manager, and Azure Local is Microsoft's "distributed infrastructure solution that extends Azure capabilities to customer-owned environments" [5]. As an architect you need the step before and the step after: why a workload belongs outside a region, and how the design holds up over five years.

A good hybrid design has three properties:

1. **Every workload outside Azure has a written reason.** Latency, data gravity, disconnected operation, a regulator or a dependency that cannot move. "We always had it here" is not a reason. It is a migration backlog item.
2. **One control plane.** Servers, clusters and local infrastructure show up in Azure with the same RBAC, Policy, tags and monitoring as cloud resources [6].
3. **Failure modes are designed, not discovered.** You know what happens when the WAN fails, when Azure is unreachable for a week and when a whole local cluster is lost.

## The Azure hybrid option map

The Architecture Center page "Azure hybrid options" (last updated September 2026) is the best current starting point. It compares the options below [1]. Note that Azure Stack Hub and Azure Stack Edge do not appear on that page anymore; if your older design documents list them, check their status before you reuse those designs.

| Option | Where the workload runs | What Azure provides | When it fits [1] |
|---|---|---|---|
| Workload in an Azure region | Azure | IaaS, PaaS, SaaS | Default; check regional availability and data residency |
| ExpressRoute or VPN Gateway | Azure | Private or encrypted connectivity for on-premises users | Users stay on-premises, workloads move |
| Azure Arc-enabled servers | Existing servers or hypervisors | Inventory, governance, security, management | "Workloads remain on their current servers or hypervisor platform" |
| Arc-enabled Kubernetes, VMware vSphere, SCVMM | Existing clusters or virtualization platforms | Governance and lifecycle features that differ by resource type | You keep the platform, but want Azure governance |
| Azure Local, connected | New validated hardware on-premises | Azure as control plane for VMs, AKS and Arc-enabled services | Local compute for latency, resilience during WAN loss, local AI |
| Azure Local, disconnected operations | Validated hardware with a local control plane | Local portal, ARM, RBAC, Policy and selected services | Air-gapped or sovereign sites |
| Foundry Local on Azure Local (preview) | Local hardware | AI inference near local data | Local inference; preview, not for production |
| Azure IoT Operations on Arc-enabled Kubernetes | Edge Kubernetes clusters | Industrial and OT connectivity and messaging | New industrial edge solutions |
| Azure IoT Edge with IoT Hub | Devices and constrained edge hardware | Device-oriented edge runtime | Small devices; different architecture from IoT Operations |

Two quotes from the page are worth printing for every hybrid workshop. On Arc: "Azure Arc doesn't convert the underlying platform into Azure Local" [1]. On edge messaging: "We recommend Azure IoT Operations for new edge-connected solutions," and "Azure IoT Edge and Azure IoT Operations have different architectures and no direct migration path" [1]. The second one matters if you have an IoT Edge estate today. Moving to IoT Operations is a redesign, not an upgrade.

## Seven decision areas, turned into questions

The hybrid options page lists the criteria an architect should check [1]. Here they are as questions you can put into a workload intake form. The questions are our wording; the areas come from Microsoft.

| Decision area [1] | Questions to ask the workload owner |
|---|---|
| Workload and data placement | What latency does the user or machine need? How much data is produced locally per day? Which data types have residency rules? Which local systems does it call? |
| Sovereignty and regulatory controls | Who must control the keys? Which personnel may access the system? Must it run without any public cloud connection? |
| Connectivity and operational independence | Is the site reliably connected, intermittently connected or disconnected? How long must it run alone? |
| Infrastructure and scale | Do we reuse existing servers, or is new hardware due anyway? How many sites, how many machines per site? |
| Resiliency and recovery | What are RTO and RPO per workload? What is the failure domain: a machine, a rack, a site? |
| Ownership and cost | What is the five-year total cost including hardware refresh, facilities and support? |
| Operations and governance | Who owns hardware, platform, workloads, identity, security and network at each site? |

Two of these deserve more attention.

### Connectivity is a classification, not a feeling

Microsoft asks you to classify each site as "reliably connected, intermittently connected, or disconnected" [1]. Write the class next to every site in your design. The class decides the product:

- **Reliably connected.** Azure region first. If something must stay local, Arc for existing servers or connected Azure Local for new infrastructure.
- **Intermittently connected.** Connected Azure Local can ride through outages. During a connectivity loss, "host infrastructure and existing VMs continue to run," but cloud-dependent features stop [1]. Size the outage you must survive against the documented limits below.
- **Disconnected.** Disconnected operations for Azure Local, with a local control plane and its own eligibility rules [4].

The limits to design around, as of December 2026:

- Connected hyperconverged Azure Local must "sync with Azure at least once every 30 days" or it enters reduced functionality and "can't create VMs" [1].
- The Arc resource bridge "can't remain offline for more than 45 days" [2].
- AKS on Azure Local "can stop functioning if its certificates expire" [1].
- Azure IoT Operations can run offline "for a maximum of 72 hours" and "might degrade during that period" [1].

### Sovereignty is about control, not only location

"Running a workload locally doesn't satisfy sovereignty, privacy, or regulatory requirements by itself" [1]. Microsoft's sovereignty criteria are jurisdictional control, operational autonomy, key ownership, personnel access and the ability to run without a public cloud connection [1]. Map your regulatory text to these five points before you decide anything about hardware.

Disconnected operations exist for the hardest cases. Microsoft names three scenarios: sovereign and compliance requirements in sectors like government, healthcare and finance; remote locations such as oil rigs and manufacturing sites; and security needs where you want to avoid exposure to external networks [4].

## A decision path you can use

The following path is our recommendation, built on the options and criteria above. Walk through it per workload, not per site.

1. **Can it run in an Azure region at acceptable latency, cost and compliance?** Yes: put it there and connect users with ExpressRoute or VPN. This is covered in the unit on [ExpressRoute vs VPN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-expressroute-vs-vpn/).
2. **Must it stay where it is for now (hardware still has years left, dependency on a local system)?** Arc-enable the servers or clusters. Govern them like Azure resources. Put a migration or retirement date on each one.
3. **Must it run locally for years, and is new hardware due?** Connected Azure Local, sized with the baseline reference architecture [2].
4. **Must it run with no public cloud connection, by rule or by geography?** Disconnected operations for Azure Local, after checking eligibility [4].
5. **Is it an industrial edge workload (sensors, PLCs, OT protocols)?** Azure IoT Operations on Arc-enabled Kubernetes [1].
6. **Is it AI inference that must happen next to the data?** Azure Local with GPU capacity. Foundry Local on Azure Local is still in preview as of December 2026 [1].

If a workload lands in step 3 or 4, check step 1 again in two years. Region capabilities change, and so do regulations.

## Reference architectures from the Azure Architecture Center

Once the placement is clear, pick the reference architecture that matches. Do not design from a blank page.

### Governance for Arc-enabled servers

The Architecture Center scenario "Cloud-native governance and policy with Azure Arc-enabled servers" shows how Azure Policy and machine configuration supplement Group Policy on servers that run anywhere [9]. Architectural points:

- **Scope is different.** "Azure Policy is applied at the Azure resource level (subscription, resource group, or individual machine scope), whereas GPOs apply at domain/organizational unit (OU) levels" [9]. Your resource group design for Arc servers becomes your policy targeting design. If one resource group per department is how you want to target policy, design it that way from day one.
- **Evaluation is continuous.** "Azure Policy continually evaluates compliance, and provides a single dashboard showing all of your machines and their compliance status" [9].
- **Avoid two masters.** Microsoft recommends that "you avoid conflicting configurations" between GPOs and machine configuration [9]. Decide per setting which system owns it.
- **It does not show up where admins look.** "Azure Policy settings don't appear in RSoP or `gpresult` on the server" [9]. Document this in your operations handbook.

### Arc-enabled Kubernetes with GitOps

The reference architecture "Azure Arc hybrid management and deployment for Kubernetes clusters" registers clusters that run outside Azure and manages them next to AKS [7]. Key design choices from the page:

- GitOps configuration is delivered by "deploying the `microsoft.flux` extension to your cluster" [7]. This makes the Git repository, not a person with kubectl, the source of truth for every site.
- "Azure Policy provides centralized policy management and enforcement across all Arc-enabled Kubernetes clusters" [7].
- Onboard with "a service principal that has limited privileges" [7].
- Choose the Azure region "geographically closest to your on-premises resources" when you create the onboarding script [7].
- Plan cluster counts against subscription and resource group limits before you scale to hundreds of sites [7].

This pattern is also the foundation for Azure IoT Operations, which runs on Arc-enabled Kubernetes [1].

### SQL Server enabled by Azure Arc

The reference architecture for SQL Server shows Arc as a management layer for SQL Server instances on-premises and in other clouds [8]. Useful design facts:

- The Connected Machine agent "communicates outbound to Azure Arc over TCP port 443" [8]. No inbound ports, which simplifies the firewall discussion with the network team.
- SQL best practices assessment uses the Azure Monitor Agent and can be enabled at scale through an Azure Policy definition [8].
- Advanced data security requires Microsoft Defender for Cloud, which "has pricing implications" [8]. Arc itself does not make SQL Server security free.

### Azure Local baseline

The "Azure Local hyperconverged baseline reference architecture" (last updated November 2026) is the platform design for 2 to 16 physical machines hosting Azure Local VMs and AKS [2]. It is long. These are the decisions an architect must make from it:

| Decision | Baseline guidance [2] |
|---|---|
| Machine count | "For most production deployments, use at least three physical machines and reserve one machine's worth of CPU and memory capacity across the instance for an N+1 design" |
| Two machines | Two-way mirroring tolerates one machine or drive failure at a time; a cloud witness is configured for two-machine instances |
| Network | Four adapter ports per machine, two top-of-rack switches, dedicated RDMA storage ports at 10 Gbps minimum, 25 Gbps or higher recommended |
| Storage efficiency | Three-way mirror gives about 33% of raw capacity; nested two-way mirror about 25% |
| Workload availability | "This architecture doesn't by itself make a workload highly available" |
| Disaster recovery | "Platform clustering doesn't replace workload-level redundancy, backups, or disaster recovery" |

What the baseline does not cover is just as important: rack-aware, multi-rack, small form factor and disaggregated SAN-based deployments, and disconnected operations, are outside its scope [2]. Single-machine deployments are not covered because "a single-machine deployment has no destination for live migration or workload failover" [2]. If your branch design has one machine per store, you are outside the baseline and must accept that.

## Well-Architected trade-offs for hybrid

The Well-Architected service guide for Azure Local (last updated November 2026) and the baseline give per-pillar recommendations [2][3]. The table pulls out the trade-offs that change architecture decisions.

| Pillar | Recommendation | Trade-off you accept |
|---|---|---|
| Reliability | Separate local high availability from disaster recovery. A cluster, even a rack-aware one, "remains one Azure Local instance and one administrative and storage failure boundary" [3] | You need a second instance or Azure as a DR target (see the [BCDR unit](https://www.m365.fm/learn/course/azure-architecture-professional/azure-backup-site-recovery-bcdr/)). One cluster is never DR |
| Reliability | "Never store backup data on the same Azure Local instance as the protected workload" [3] | Backup storage off the cluster, which needs bandwidth or a second site |
| Reliability | N+2 with three-way mirror needs at least four machines and extra capacity [2] | Higher hardware and per-core licensing cost |
| Security | Keep Application Control in enforced mode, not audit mode as a workaround [3] | Some legacy agents and tools will not run until they are signed or allowed |
| Security | Trusted launch for Azure Local VMs, but back up the guest state protection key, because "Without the key, the VM can't start" [2] | Key management becomes part of VM operations. Azure Site Recovery does not support Trusted launch Azure Local VMs [2] |
| Security | Live-migration traffic is not encrypted; protect it with network-layer encryption such as IPsec [2] | More network configuration |
| Cost | Model the full lifecycle cost: facilities, validated hardware and support, networking, storage, platform and guest licensing, Azure services, backup and disaster recovery, operations and hardware refresh [3] | A full model often shows that a region is cheaper for workloads without a hard local requirement |
| Cost | "Don't place steady-state demand into compute or storage capacity reserved for failures, updates, repair, and growth" [3] | Lower utilization by design |
| Operational excellence | "Use Azure as the management plane"; do not update machines outside supported workflows [3] | Local admins lose habits and tools they used for years |
| Operational excellence | Apply solution updates within six months to remain supported [2] | A fixed update cadence across all sites |
| Performance | Use all-flash storage for high-performance or low-latency workloads [2] | Higher hardware cost |

Three trade-offs need a decision record:

1. **Switched or switchless storage network.** Switchless removes storage switches, but "increases NIC-port and cabling requirements and fixes the switchless machine count" [2]. Good for small sites that will not grow; a trap for sites that will.
2. **Strict or non-strict VM placement on rack-aware clusters.** Strict placement keeps zone locality for compliance, but the VM goes down if its zone fails; placement cannot be changed on an existing VM [3].
3. **Licensing tier.** "Any connected cluster with SAN-attached disks uses L2," and Azure Hybrid Benefit does not apply to L2 or L3 [3]. If you plan to reuse a SAN, model the price of that tier first. Current Azure Local prices are in the [administration article](https://www.m365.fm/learn/course/azure-administration-professional/azure-arc-azure-local/).

## Where Azure Arc and Azure Local resources live in your landing zone

Arc-enabled servers, Kubernetes clusters and Azure Local instances are Azure resources. They need a place in your management group and subscription design, as described in the unit on [Azure landing zone design](https://www.m365.fm/learn/course/azure-architecture-professional/azure-landing-zone-design/). The following pattern is our recommendation, not a Microsoft prescription:

- **Platform-owned infrastructure** (Azure Local instances, Arc resource bridges, management clusters) goes into a dedicated platform subscription, for example under a "Hybrid" or "Edge" management group. The platform team owns lifecycle, updates and capacity.
- **Arc-enabled servers** go into the subscription of the team that owns the workload, the same way an Azure VM would. Resource groups follow the policy targeting you need [9].
- **Policy assignments** live at management group level so that a server gets the same baseline whether it runs in Azure, on Azure Local or in a plant [9].
- **Tags** record site, connectivity class and planned exit date. The exit date turns "temporary hybrid" into something you can report on.

Automating these assignments as code is the subject of the unit on [governance automation](https://www.m365.fm/learn/course/azure-architecture-professional/azure-governance-automation/).

## Confidential and isolated workloads at the edge

Some hybrid decisions are really isolation decisions. If the reason to stay on-premises is "we do not want the cloud operator to see this data in memory," look at confidential computing before you buy hardware. As of December 2026, AMD SEV-SNP confidential VMs are available on Azure Local in public preview, and confidential VMs in Azure regions are generally available [10]. The comparison of isolation options (dedicated hosts, isolated VM sizes and confidential VMs) is the topic of the [next unit](https://www.m365.fm/learn/course/azure-architecture-professional/azure-dedicated-host/).

## Worked example: a retailer, a factory, a ship and headquarters

**Situation (illustrative).** A company has 1,000 VMware VMs at headquarters, 250 stores with a small server each, two factories with production lines and a research vessel that is at sea for weeks at a time. All sites have hardware between two and six years old.

**Step 1: intake.** Every workload gets the seven decision areas filled in [1]. 70% of headquarters workloads have no local requirement. They go into the migration plan (see the unit on [migration strategy](https://www.m365.fm/learn/course/azure-architecture-professional/azure-migration-strategy/)). Until they move, they are Arc-enabled for inventory and policy [6].

**Step 2: stores.** Stores are "intermittently connected". The point-of-sale app must run during WAN outages of up to a day. Store hardware is due for replacement. Options: connected Azure Local per store, or a cloud POS with offline mode. The cost model includes 250 sites times hardware, refresh and support [3]. A single machine per store is outside the baseline and has no failover target [2]. The company chooses the cloud POS with offline mode for new stores and keeps the current servers Arc-enabled until they reach end of life. Hybrid is not always the answer for many small sites.

**Step 3: factories.** Production lines need low latency and must keep running during WAN loss, which matches Azure Local's documented use cases [5]. Each factory gets a three-machine connected Azure Local instance with N+1 capacity [2]. Backups go to Azure, not to the same instance [3]. OT data uses Azure IoT Operations on AKS on Azure Local. Because IoT Operations can run offline for at most 72 hours [1], the factory runbook escalates a WAN outage after 24 hours.

**Step 4: the vessel.** Six weeks without connection exceeds the 30-day sync window for connected Azure Local [1]. The vessel is classified as disconnected. The company checks the disconnected operations eligibility: eligible agreement, Standard support or higher, a valid business need, trained staff or a partner, Premier Solutions hardware and a dedicated management cluster [4]. The extra management cluster changes the hardware budget, so this decision goes to the steering board with the cost.

**Step 5: one control plane.** All hybrid resources sit in the landing zone with management-group policies, and Flux deploys the same configuration to the factory clusters [7]. Monitoring is covered in the unit on [Azure Monitor architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-monitor-architecture/).

**Result.** One placement rule per workload, three different hybrid patterns, one governance model, and a documented reason for every on-premises system.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Choosing a product before classifying sites | The product does not match the connectivity class | Classify every site as connected, intermittent or disconnected first [1] |
| Treating "on-premises" as "sovereign" | Keys, personnel access and control plane may still be external | Map requirements to the five sovereignty criteria [1] |
| One Azure Local cluster as DR | A cluster is one failure boundary [3] | Second instance or Azure as DR target |
| Backups on the same instance | Loss of the instance loses the backup [3] | Store backups elsewhere |
| Using failure headroom for steady load | No capacity left during a machine failure or update [3] | Monitor reserved headroom as a hard limit |
| Planning IoT Edge to IoT Operations as an upgrade | No direct migration path [1] | Treat it as a redesign |
| Skipping updates at remote sites | Out of support after six months, certificate problems after a year [2][3] | One update ring per region with a fixed calendar |
| Arc as an end state for every server | Old hardware and OS remain risks | Tag each Arc server with an exit or refresh date |

## Limits and licensing to know (as of December 2026)

- **Connectivity:** connected hyperconverged Azure Local must sync at least once every 30 days [1]; the Arc resource bridge cannot stay offline for more than 45 days [2]; Azure IoT Operations runs offline for at most 72 hours [1].
- **Disconnected operations:** require Azure Local 2602 or later [1][4], an eligible agreement (not MOSA), Standard support or higher, a business need, Premier Solutions hardware and a dedicated management cluster [4]. Microsoft answers the prequalification form within 10 business days [4].
- **Baseline scope:** 2 to 16 machines; single-machine, rack-aware, multi-rack, small form factor and SAN-based designs are out of scope [2].
- **Licensing tier:** SAN-attached connected clusters use L2; Azure Hybrid Benefit does not apply to L2 or L3 [3].
- **Updates:** apply Azure Local solution updates within six months to stay supported, and within one year to keep resource bridge certificates valid [2][3].
- **Arc control plane:** management groups, tags, Resource Graph, RBAC, templates and extensions for Arc-enabled servers have no extra cost; services on top are billed [6].
- **Previews:** Foundry Local on Azure Local, confidential VMs on Azure Local, Defender for Cloud integration for Azure Local and Arc gateway after deployment are in preview [1][2][10].

## FAQ

### When should I use Azure Local instead of Azure?

Only when a workload has a documented reason to run on-premises: latency, data gravity, operation during WAN loss, local dependencies or regulatory control, and new hardware is due anyway [1][5]. Microsoft's Well-Architected guide says to prefer Azure hosting when it meets the requirements at better value [3].

### Is Azure Arc a hybrid cloud platform?

Arc is the control plane, not the platform. It lets you manage servers, Kubernetes clusters, Azure data services and SQL Server outside Azure with Azure tools [6]. It "doesn't convert the underlying platform into Azure Local" [1].

### Can Azure Local run without an internet connection?

Connected Azure Local keeps existing VMs running during an outage, but must sync with Azure at least once every 30 days [1]. For sites that must never connect, use disconnected operations, which run a local control plane and need Azure Local 2602 or later [4].

### What is the Azure Local baseline reference architecture?

It is the Architecture Center's workload-agnostic design for a highly available Azure Local platform of 2 to 16 machines, covering networking, storage, Arc, monitoring and Well-Architected considerations [2].

### Does keeping data on-premises make us sovereign?

Not by itself. Microsoft says running locally "doesn't satisfy sovereignty, privacy, or regulatory requirements by itself" [1]. Check jurisdiction, operational autonomy, key ownership, personnel access and the need to run disconnected.

### What should I use for industrial edge workloads?

For new edge-connected solutions Microsoft recommends Azure IoT Operations on Arc-enabled Kubernetes. IoT Edge remains for device-oriented scenarios, and there is no direct migration path between the two [1].

## Conclusion and next steps

Hybrid architecture is a placement decision first and a product decision second. Classify each site by connectivity, test each workload against the seven decision areas, and default to an Azure region. Use Arc to govern what stays, connected Azure Local for new local infrastructure with a real reason, disconnected operations for sites that must never connect, and IoT Operations for the industrial edge. Then pick the matching Architecture Center reference architecture and write decision records for the trade-offs.

Next steps:

1. Build a site register with connectivity class, hardware age and owner.
2. Add the seven decision areas to your workload intake form.
3. Put Arc resources and Azure Local instances into your landing zone with management-group policy.
4. For every on-premises workload, record the reason and a review date.

Continue with [unit 8 on isolation with dedicated hosts](https://www.m365.fm/learn/course/azure-architecture-professional/azure-dedicated-host/), or go back to [unit 6 on savings plans vs reservations](https://www.m365.fm/learn/course/azure-architecture-professional/azure-savings-plans-vs-reservations/). For hands-on steps, read the administration article [Azure Arc vs Azure Local](https://www.m365.fm/learn/course/azure-administration-professional/azure-arc-azure-local/). Glossary entries on m365.fm: [Azure Arc](https://www.m365.fm/entity/azure-arc/), [Azure Local](https://www.m365.fm/entity/azure-local/), [hybrid cloud](https://www.m365.fm/entity/hybrid-cloud/), [data sovereignty](https://www.m365.fm/entity/data-sovereignty/) and [Azure Well-Architected Framework](https://www.m365.fm/entity/azure-well-architected-framework/). The full course is on the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page or in the page's source file on GitHub (MicrosoftDocs).

1. Azure hybrid options (last updated September 11, 2026). Azure Architecture Center, Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/hybrid-considerations (S)
2. Azure Local hyperconverged baseline reference architecture (last updated November 3, 2026). Azure Architecture Center, Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/hybrid/azure-local-baseline (S)
3. Architecture best practices for Azure Local (last updated November 18, 2026). Azure Well-Architected Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/service-guides/azure-stack-hci (S)
4. Disconnected operations for Azure Local overview (ms.date February 23, 2026). Microsoft Learn, read from the MicrosoftDocs azure-stack-docs source file. https://learn.microsoft.com/en-us/azure/azure-local/manage/disconnected-operations-overview (S)
5. What is Azure Local? (ms.date November 18, 2025). Microsoft Learn, read from the MicrosoftDocs azure-stack-docs source file. https://learn.microsoft.com/en-us/azure/azure-local/overview (S)
6. Azure Arc overview (last updated August 26, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-arc/overview (S)
7. Azure Arc hybrid management and deployment for Kubernetes clusters (last updated August 18, 2026). Azure Architecture Center, Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/hybrid/arc-hybrid-kubernetes (S)
8. Optimize administration of SQL Server instances in on-premises and multicloud environments using Azure Arc (last updated August 18, 2026). Azure Architecture Center, Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/hybrid/azure-arc-sql-server (S)
9. Cloud-native governance and policy with Azure Arc-enabled servers (last updated August 20, 2025). Azure Architecture Center, Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/hybrid/azure-arc-hybrid-config (S)
10. Azure confidential computing offerings (ms.date November 23, 2026). Microsoft Learn, read from the MicrosoftDocs azure-docs source file. https://learn.microsoft.com/en-us/azure/confidential-computing/overview-azure-products (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training unit "When to use Azure Local", azure.microsoft.com Azure Local product page, Tech Community "Optimize Azure Local with the Well-Architected Framework", Tech Community Azure Arc blog "From fragmented sites to consistent governance", EPC Group "Hybrid estate reference architectures".

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 7 "Hybrid and edge architecture". Videos: f3TTbgQoNcc "Azure Arc Simply Explained" (17:24) and RVIbo9S9u9o "Azure Local Simply Explained" (17:12). Neither has an English summary in `data/video_seo/en.json.gz` nor a German transcript, so the article makes no claims about their content beyond the titles. Both videos are also used in the Azure Administration Professional unit 11.
- Boundaries: Arc onboarding, ports, Arc and Azure Local pricing, ESUs and Entra Domain Services are in the administration article `azure-arc-azure-local` and only linked. Isolation options are in unit 8; landing zones (unit 2), governance automation (unit 3), monitoring (unit 11), ExpressRoute vs VPN (unit 13) and migration strategy (unit 18) are only linked.
- Our recommendation, not from a source: the decision path, the intake questions (areas from [1]), landing zone placement pattern, the worked example (illustrative), the common mistakes table, "exit date" tags.
- The CAF "Azure Arc landing zone accelerator" URL now redirects to the general "What is an Azure landing zone?" page (checked today); therefore not cited.
- Volatile: 30-day sync, 45-day resource bridge limit, 72-hour IoT Operations offline limit, disconnected operations eligibility, preview status of Foundry Local and confidential VMs on Azure Local. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the video titles and 10 sources opened today. Sources [1], [2], [3], [6], [7], [8], [9] via WebFetch; [4], [5], [10] from the MicrosoftDocs GitHub source files (raw.githubusercontent.com). No pre-written source article existed for this course.
- Internal links: course page (3x), units 6 (previous), 8 (next), 2, 3, 11, 13, 18 (slugs from `artikel-slugs.txt`, written in parallel); Azure Administration Professional unit 11 (`azure-arc-azure-local`); entities azure-arc, azure-local, hybrid-cloud, data-sovereignty, azure-well-architected-framework, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,495.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked [1], [2], [3] via WebFetch and [4], [10] in the MicrosoftDocs source files.
- Confirmed as of December 2026: 30-day sync and "can't create VMs" [1]; 72-hour IoT Operations offline limit [1]; Arc resource bridge 45-day offline limit and one-year certificate update [2]; disconnected operations Azure Local 2602 or later, eligibility and 10 business days [1][4]; previews: Foundry Local on Azure Local [1], Defender for Cloud integration and Arc gateway after deployment (needs 2610 or later) [2], AMD SEV-SNP confidential VMs on Azure Local [10]; L2 licensing and Hybrid Benefit only for L1 [3].
- The lifecycle cost quote attributed to [3] did not match the page wording; replaced with a paraphrase of the current text.
- Word count (`wc -w`, H1 to end of conclusion): 4,501.

### Round B: critic/SEO/expert 2026-12-08

- Main keyword added to the short answer; H2s renamed to "The Azure hybrid option map" and "Where Azure Arc and Azure Local resources live in your landing zone".
- Added a link to unit 9 (BCDR) in the reliability trade-off on DR targets; Azure Local pricing, onboarding and ESUs stay linked to the administration article, not repeated.
- Checked: meta title 56, description 151 characters; prev (unit 6) and next (unit 8) links correct; course page twice; FAQ 6; no expert errors found.
- Open: the article makes no claims about the two videos beyond their titles (no transcript or summary in repo data). Possible addition later: private connectivity for Arc agents (Private Link Scope); source not reachable today.
- Word count (`wc -w`, H1 to end of conclusion): 4,512.
- No exam codes, no certification names, no em dashes, no YouTube links.
