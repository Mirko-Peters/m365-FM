# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Landing Zone Design: Decisions and Trade-offs (51 characters) |
| Meta description | Azure landing zone design as of December 2026: design principles, the key decisions per design area, topology, IaC options, vending and brownfield. (147 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-landing-zone-design/` |
| Main keyword | Azure landing zone design |
| Search intent | Decision-oriented: "Which decisions do we have to make to design an Azure landing zone, what are the options and trade-offs, and how do we start without over-engineering?" Audience: cloud architects, platform team leads, consultants |
| Secondary keywords | Azure landing zone design areas, platform landing zone vs workload landing zone, landing zone design principles, subscription democratization, landing zone archetypes, hub and spoke vs Virtual WAN landing zone, ALZ accelerator Bicep vs Terraform, subscription vending design, brownfield landing zone, minimum viable landing zone |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,514 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure landing zone design areas platform vs workload landing zone" and related queries. Page one is dominated by Microsoft Learn: "What is an Azure landing zone?", "Azure landing zone design areas", "Azure landing zone design principles", the Architecture Center page "Deploy Azure landing zones", training modules on enterprise-scale architecture and older Tech Community posts.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "What is an Azure landing zone?" | current platform and workload definitions, reference diagrams | no decision help, no costs |
| learn.microsoft.com design areas and design principles | official structure, impact of deviation per principle | spread over many pages, no consolidated decision record |
| Architecture Center "Deploy Azure landing zones" (October 6, 2026) | list of platform options and workload landing zone architectures | catalog, no guidance on when to pick what |
| Training modules and Tech Community posts | step-by-step learning | often use "application landing zone" and older hierarchy |

**Gaps this article fills:** No single page turns the design areas into a set of decisions with options and trade-offs. This article does that, adds the cost reality of the connectivity hub, compares the implementation options, covers brownfield alignment and applies the video's "minimum viable landing zone" advice with corrections. The management group tree, the eight-area overview table and the accelerator phases are already explained in the Azure Administration Professional course and are linked, not repeated.

---

# Azure Landing Zone Design: The Decisions, Options and Trade-offs Behind a Good Foundation

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Azure landing zone design means making a small set of organization-wide decisions before workloads arrive: tenants, billing, identity, subscription model, management groups, network topology, security and management baselines, policy and automation. Microsoft calls the result "a proven and flexible architecture for governing, securing, and scaling a multi-subscription Azure environment", split into one platform landing zone and many workload landing zones [1]. Good designs follow five principles and deviate only with a known trade-off [2]. Start small, but make the hard-to-change decisions first.

> **Key takeaways**
> - The platform landing zone is shared and usually exists once per Microsoft Entra tenant. Each workload gets its own workload landing zone with all of its environments [1].
> - Five design principles drive everything: subscription democratization, policy-driven governance, a single control plane, an application-centric model and alignment with Azure-native services [2].
> - Some decisions are cheap to change later (policy assignments, archetypes). Others are expensive (tenant, IP address plan, topology, subscription boundaries). Spend design time on the expensive ones.
> - Microsoft recommends the IaC accelerator with Bicep or Terraform over the portal accelerator [4]. The portal option is not supported for sovereign cloud deployments [14].
> - The connectivity hub is the biggest fixed cost. Azure Firewall Standard alone lists at USD 1.25 per hour in West Europe, about USD 912 per month before capacity units and data, as of December 2026 [17].
> - "Application landing zones" are called "workload landing zones" since October 2026 [13]. The unit video uses the old term.

> **About this unit:** This is unit 2 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [the Cloud Adoption Framework](https://www.m365.fm/learn/course/azure-architecture-professional/cloud-adoption-framework/); the next covers [governance at scale with Azure Policy](https://www.m365.fm/learn/course/azure-architecture-professional/azure-governance-automation/).

## Where landing zone design sits, and what this unit assumes

In the Cloud Adoption Framework, the landing zone is the answer to the architecture question "How to design an Azure landing zone?" [13]. It implements the operating model you chose in planning. Microsoft's recommended model is shared management, where a platform team manages the platform landing zone and workload teams manage their own resources within its standards [15]. If that decision is not made yet, go back to [unit 1](https://www.m365.fm/learn/course/azure-architecture-professional/cloud-adoption-framework/) first. A landing zone designed without an operating model becomes a negotiation in every project.

This unit takes the architect's view. The mechanics are covered elsewhere on m365.fm:

- The reference management group tree (Platform with Security, Management, Identity and Connectivity; Workload landing zones with Corp, Online and Local; Sandbox; Decommissioned) and its design rules are in [Azure management groups and subscriptions](https://www.m365.fm/learn/course/azure-administration-professional/azure-management-groups-subscriptions/).
- The overview table of the eight design areas, the accelerator's four phases and policy rollout are in [Azure Policy vs RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/).
- Address space, peering and DNS basics are in [Azure Virtual Network explained](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-network-vnet/).

The unit video, "Azure Landing Zone Explained: 8 Design Areas in Plain English", walks through all eight areas with a building analogy and ends with a "minimum viable landing zone". Its explanations are accurate in substance. Two points are outdated or need nuance, and both are flagged below.

## Platform versus workload landing zone: an ownership decision

Microsoft's current definitions [1]:

- **Platform landing zone:** "The centralized foundation that establishes governance, security, and shared resources for all your Azure workloads." It has a management group hierarchy, centralized resources as needed, and a repeatable way to distribute workload landing zones. "Most organizations should have only one platform landing zone per Microsoft Entra tenant."
- **Workload landing zone:** "Each workload has a single workload landing zone" that contains all its environments, such as development, test and production, each made of one or more subscriptions [1].

The design question is not "what are these?" but "what goes into the platform?". Microsoft's rule is short: "Only centralize capabilities that provide clear governance, operational, or economic benefits across multiple workloads" [1]. A useful test per candidate service:

| Candidate | Centralize when | Keep in the workload when |
|---|---|---|
| Hub network, firewall, gateways | Several workloads need hybrid connectivity or shared egress inspection | Only one workload needs it, or workloads are internet-only |
| Log Analytics for platform logs | Always for activity logs and security data | Workload telemetry with its own retention and access needs |
| Domain controllers | Workloads still need Active Directory | All workloads use Microsoft Entra ID only |
| Private DNS zones for private endpoints | Private endpoints are used across workloads | Never; scattered zones break name resolution |
| Key vaults, app gateways, databases | Rarely | Almost always |

The video's main warning still applies: putting a shared firewall or ExpressRoute gateway into an application subscription spreads shared services across the estate and leaves nobody responsible. The video also describes application landing zones as short-lived and disposable. Microsoft's model is more nuanced: the workload landing zone lives as long as the workload; individual subscriptions inside it, such as a test environment, may come and go [1].

## The five design principles and the price of deviating

Microsoft calls the principles "intentionally aspirational" and asks you to understand "the tradeoffs associated with deviation" [2]. That makes them a good checklist for design reviews.

| Principle | What it means [2] | Impact of deviating [2] |
|---|---|---|
| Subscription democratization | Subscriptions are the unit of management; separate environments by subscription; self-service vending; several subscription types | Workload teams wait for subscriptions; central operations may conflict with delegated control |
| Policy-driven governance | Azure Policy provides guardrails independent of deployment tooling | "Increased operational and management overhead" to stay compliant |
| Single control and management plane | Use Azure Resource Manager, avoid custom portals and abstraction layers | "Increased integration complexity" with multivendor tooling |
| Application-centric service model | Treat old and new, IaaS and PaaS applications alike; avoid pure VM lift-and-shift thinking | More policy complexity and duplicated exceptions |
| Alignment with Azure-native design and roadmaps | Prefer Azure-native services; let roadmaps inform the target | Dependency on third-party feature support and integration |

Deviations are allowed. A bank may keep central operations for production because regulators expect it. Write down which principle you deviate from, why, and which impact you accept. That single page saves hours when the next architect asks why the design looks different from the reference.

## The design areas as a decision record

Microsoft groups the eight design areas into environment areas (billing and tenant, identity and access, resource organization, network topology) and compliance areas (security, management, governance, platform automation and DevOps) [3]. It recommends evaluating them in sequence and notes that the compliance areas are "the focus for iterative refinement" as requirements change [3]. That suggests a practical split by how hard a decision is to reverse:

| Design area | Key decision | Typical options | Cost of changing later |
|---|---|---|---|
| Billing and tenant | Which tenant and agreement host Azure | Corporate tenant (default), separate tenants for specific needs | High: subscriptions and identities move |
| Identity and access | How admins and workloads get access | Entra groups with PIM, workload identities per subscription | Medium |
| Resource organization | Subscription model and management group archetypes | Per workload and environment, archetypes such as Corp, Online, Local | Medium for subscriptions, low for archetypes |
| Network topology | Hub and spoke or Virtual WAN, IP plan, DNS | Customer-managed hub, Microsoft-managed Virtual WAN | High: readdressing and re-peering |
| Security | Baselines and security tooling location | Dedicated security subscription, Defender plans | Low to medium |
| Management | Central logging, backup and update baseline | One platform workspace plus workload telemetry | Low to medium |
| Governance | Which rules are enforced where | Audit first, deny for critical rules | Low (assignments change easily) |
| Platform automation | How the platform is deployed and updated | IaC accelerator (Bicep or Terraform) or portal | Medium: switching tools later is a migration |

The rest of this unit covers the high-cost decisions in more depth. Governance automation is [unit 3](https://www.m365.fm/learn/course/azure-architecture-professional/azure-governance-automation/), monitoring architecture is [unit 11](https://www.m365.fm/learn/course/azure-architecture-professional/azure-monitor-architecture/).

## Decision 1: one tenant or several

Management groups, Azure Policy and most other governance resources work within a single Microsoft Entra tenant [10]. Microsoft's guidance is unambiguous: a single tenant "should be the default starting point for all organizations", ideally the existing corporate tenant that already runs Microsoft 365 [10]. More tenants bring multiple identities per admin, services that only accept identities from their own tenant, no central configuration, and possible duplicate Entra ID P1 or P2 licensing [10].

Create more tenants only when a requirement cannot be met in the corporate tenant, for example a regulated subsidiary or a strict separation for a SaaS product, and document the reason [10]. Managing several tenants as a service provider is [unit 4 on Azure Lighthouse](https://www.m365.fm/learn/course/azure-architecture-professional/azure-lighthouse-multi-tenant/).

## Decision 2: subscriptions and landing zone archetypes

### Subscription boundaries

Subscriptions "serve as boundaries for scale, quota, cost, governance, security, and identity controls" [11]. The design principles add that subscriptions should also separate environments such as development, test and production [2]. Microsoft also states that "you don't need a separate subscription for each region", because subscriptions are global; primary and secondary region resources of one workload can share a subscription [11].

Platform subscriptions follow the same logic: dedicated subscriptions for management (Log Analytics, automation), security (Microsoft Sentinel), identity (domain controllers) and connectivity (hub, private DNS, ExpressRoute) "when they're required" [11]. A small estate can merge them; a large one keeps them separate to separate access and cost.

### Archetypes

A landing zone archetype describes "what needs to be true" for a subscription at a given scope: policy assignments, RBAC assignments and centrally managed resources [7]. The subscription's position in the management group tree decides which archetype it gets. The reference design ships with Corp (connected to the corporate network through the hub), Online (direct internet, possibly no virtual network) and Sandbox (isolated, less restrictive) [7].

When a new requirement does not fit, Microsoft calls the area under the workload landing zones group "the most common and safest place" to add an archetype [7]. Its example: a PCI management group with the PCI regulatory initiative assigned, into which only cardholder workloads move [7]. Two design rules follow:

1. **Archetypes express rule sets, not departments.** A new management group is justified when a set of workloads needs different policies, not when a new business unit appears.
2. **Changes under Platform are riskier.** Policies there affect shared services every workload depends on [7].

### Subscription vending

Vending is the platform's "official front door" for subscriptions [6]. As an architect you design the intake and the automation, not just the pipeline. Microsoft's guidance gives a clear list [6]:

- **Intake:** anticipated budget, subscription owner, networking expectations, business criticality and confidentiality classification. Integrate the request with your IT service management tool.
- **Networking:** never overlapping IP addresses in one routing domain; use an IP address management tool; the platform team creates virtual networks that peer to the hub, workload teams may create subnets.
- **Placement:** pick the management group by governance needs and check quota limits first; automation must cope with workloads needing several subscriptions.
- **Configuration:** IaC with the subscription vending Bicep or Terraform modules; cost tags; production versus DevTest offer; owner, Entra groups with PIM for elevated access, workload identities.
- **Handoff:** a budget from the intake data that the workload team adjusts, then autonomy for the workload team while the platform keeps governance.

Programmatic subscription creation needs a commercial agreement (EA, MCA or MPA) and the matching billing role; configuration can be automated regardless [6]. Platform engineering on top of vending is [unit 19](https://www.m365.fm/learn/course/azure-architecture-professional/platform-engineering-azure/).

## Decision 3: network topology, and what the hub costs

Microsoft offers two topologies for the landing zone [9]:

| Criterion [9] | Traditional hub and spoke | Virtual WAN |
|---|---|---|
| Who manages routing | You, with full control | Microsoft-managed service |
| Regions | One or several, some cross-region traffic, no full mesh needed | Several regions with global connectivity needs |
| Branches | Few per region, fewer than 30 IPsec site-to-site tunnels | SD-WAN or more than 30 branch sites |
| Transitive routing VPN to ExpressRoute | Build it yourself | Required and built in |

Choose hub and spoke when you need fine-grained routing control and a small branch footprint. Choose Virtual WAN when global transit and many branches dominate. Both are covered in depth in [unit 12 on Virtual WAN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-virtual-wan/) and [unit 13 on ExpressRoute vs VPN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-expressroute-vs-vpn/).

The topology decision is also a budget decision. The reference connectivity subscription contains Azure DDoS Protection, Azure DNS, VPN or ExpressRoute gateways and Azure Firewall [1]. Retail list prices in West Europe from the Azure retail prices API, in USD, as of December 2026:

| Component | Meter | List price | About per month (730 hours) |
|---|---|---|---|
| Azure Firewall Basic | Deployment | 0.395 per hour [17] | 288 |
| Azure Firewall Standard | Deployment | 1.25 per hour [17] | 912 |
| Azure Firewall Premium | Deployment | 1.75 per hour [17] | 1,278 |
| Azure Firewall Standard / Premium | Capacity unit | 0.07 / 0.11 per hour each [17] | depends on load |
| Azure Firewall Standard and Premium | Data processed | 0.016 per GB [17] | depends on traffic |
| DDoS Network Protection | Plan | 4.032258 per hour [18] | 2,944 |

Prices are before discounts and vary by region and currency. The point for design: a two-region hub with Premium firewalls and a DDoS plan costs several thousand dollars per month before the first workload runs. Decide per component whether the risk it addresses justifies it at your size, and record the decision. For DDoS the choice is not only plan or nothing: every public IP already gets infrastructure protection at no additional cost, DDoS IP Protection is billed per protected IP, and Network Protection is priced per 100 protected IP addresses and adds cost protection [20]. With only a few public endpoints, IP Protection is often the cheaper option. FinOps for these shared costs is [unit 5](https://www.m365.fm/learn/course/azure-architecture-professional/finops-azure-cost-management/).

## Decision 4: how you build and run the platform

Microsoft lists two options for the platform landing zone [4]:

| Option | Fits | Trade-off |
|---|---|---|
| IaC accelerator with Azure Verified Modules, Bicep or Terraform (recommended) | Teams that can run pipelines in Azure DevOps or GitHub | Needs IaC and pipeline skills; best long-term manageability |
| Portal accelerator | Organizations "without IaC expertise or those who prefer a visual approach" | "Less flexibility and scalability"; updates and version control are hard; move to IaC when possible |

Between Bicep and Terraform, pick what your platform team already runs. Bicep is Azure-only and close to the platform; Terraform fits teams that manage other clouds or SaaS with the same tool. Both build on the same verified modules [4]. The administration course covers [Bicep and ARM templates](https://www.m365.fm/learn/course/azure-administration-professional/azure-bicep-arm-templates/) and [Terraform on Azure](https://www.m365.fm/learn/course/azure-administration-professional/terraform-on-azure/).

The Architecture Center lists platform variants beyond the standard options: a sovereign landing zone, partner implementations and Enterprise Policy as Code (EPAC) for policy management [14]. It also notes that the portal option is "Not supported" for sovereign cloud deployments, and that only the Bicep and Terraform options can be modified to accommodate such changes [14]. If sovereignty is likely, IaC is the only realistic path.

One organizational change: in June 2026 Microsoft announced that the Azure Migrate product team now owns the platform landing zone accelerator, with "no impact on users or the guidance" [13]. Azure Migrate has since been renamed Azure Catalyst [19]. Expect the accelerator's documentation and roadmap to move closer to migration tooling.

## Greenfield, brownfield and enhance: pick your on-ramp

Microsoft describes three on-ramps to the same target architecture [5]:

- **Start (greenfield):** begin with the reference architecture and work through the design areas.
- **Align (brownfield):** an existing environment needs changes to reach the target.
- **Enhance:** the environment is aligned; you add controls or features.

Most organizations are brownfield. The transition guidance contains the facts architects need for a migration plan [8]:

- Moving a subscription between management groups does not change resource IDs, but it changes inherited RBAC and policy. Assess both before and after.
- Inherited RBAC on a moved subscription can take up to 30 minutes to refresh in the token cache.
- After a move, existing resources are only audited. A `DeployIfNotExists` policy shows them as noncompliant and "isn't automatically remediated"; a `Deny` policy does not remove them. Plan remediation tasks.
- Moving resources between resource groups or subscriptions changes resource IDs, locks both resource groups during the move and is not supported by every resource type. Peered virtual networks need peering disabled and re-enabled.

A safe brownfield pattern: deploy the new hierarchy alongside the old, assign policies in audit mode, move one subscription at a time, remediate, then switch critical rules to deny. Microsoft also publishes alignment scenarios for a single subscription without management groups, for existing management groups, and for regional organizations [8].

## The minimum viable landing zone: right idea, two corrections

The video's practical advice is to avoid building the full enterprise hierarchy on day one and to start with a minimum viable landing zone: a management group hierarchy, a few core policies (allowed regions, encryption, mandatory tags), a hub and one spoke, and central logging in a Log Analytics workspace. Then move a real workload into it, learn from friction and iterate. That matches Microsoft's "journey" framing and the idea that compliance areas are refined over time [3][5]. It also gives three good first actions: deploy the accelerator in a test tenant, start policies in audit mode, and plan IP ranges and the management group tree before deploying anything.

Two corrections:

1. **"It costs nothing."** The accelerator itself is free, but what it deploys is not, depending on the options you select. A firewall or DDoS plan in the connectivity subscription starts billing hourly (see the table above). In a test tenant, deploy without them or delete the test deployment promptly.
2. **Minimum is not the same as temporary.** Decisions that are expensive to change, such as tenant, IP plan, topology and subscription boundaries, should be made for the target size even in a minimal start. Only the cheap decisions (policy count, number of archetypes, optional services) should start small.

## Workload landing zones: where the Architecture Center takes over

The platform tells workloads where they live and which rules apply. How each workload is built is a Well-Architected question. The WAF overview states that its guidance targets individual workloads, while portfolio-level central controls belong to CAF [16]. For common workload types, the Architecture Center lists landing zone architectures for API Management, hybrid and adaptive cloud, Data Factory, a Microsoft Foundry chat workload, Virtual Machines, Azure VMware Solution and mission-critical workloads [14]. CAF itself removed its AKS and ARO architecture articles in October 2026 and points to the accelerator repositories, the Architecture Center and WAF [13].

The handshake to design explicitly: which platform services a workload consumes (hub connectivity, private DNS, central logs), which it brings itself, and who changes what. CAF's planning guidance asks for a process for requesting shared capabilities and an exception process with named approvers [15].

## Keeping the design current

A landing zone is a product with releases, not a project. Microsoft lists reasons to update: security, avoiding configuration drift, adopting new Azure features and staying aligned with the community-supported implementation [12]. Custom landing zone policies are periodically superseded by built-in policies and should be part of the platform update cycle [12]. With IaC, updates are pull requests; with the portal accelerator, they are manual work. Plan a quarterly platform release and a changelog for workload teams.

## Worked example: design decisions for a 4,000-employee retailer

Situation: one Microsoft 365 tenant, 30 existing Azure subscriptions created ad hoc, two data centers, 120 stores with SD-WAN, a new e-commerce platform and a payment workload with PCI scope. Shared management was agreed in planning. The figures are illustrative.

| Decision | Choice | Reason and accepted trade-off |
|---|---|---|
| Tenant | Corporate tenant only | No requirement justifies a second tenant [10] |
| On-ramp | Align (brownfield) | Existing subscriptions are moved, not rebuilt [5][8] |
| Archetypes | Corp, Online, Sandbox plus PCI under workload landing zones | PCI rules apply only to payment workloads [7] |
| Subscriptions | Per workload and environment; no regional subscriptions | Environment isolation; subscriptions are global [11] |
| Topology | Virtual WAN in two regions | 120 SD-WAN branches exceed the 30-tunnel guidance [9] |
| Firewall | Premium in the secured hubs | TLS inspection for PCI traffic; higher fixed cost accepted |
| DDoS | Network Protection for the e-commerce public endpoints | Revenue impact of outage outweighs about USD 2,900 per month [18] |
| Implementation | IaC accelerator with Terraform | Team already runs Terraform for SaaS; portal ruled out |
| Vending | ITSM form, Terraform vending module, IPAM integration | Platform team of five must serve about 60 subscriptions [6] |
| Deviation | Central operations for PCI production | Deviates from subscription democratization for one archetype; documented |

Order of work: management groups and policies in audit mode; connectivity hub; move ten low-risk subscriptions; remediate; e-commerce as the first new workload landing zone; PCI archetype last, with policies in deny from the start.

## Common mistakes

| Mistake | Consequence | Better |
|---|---|---|
| Copying the org chart into management groups | Policies duplicated per department | Archetypes by rule set [7] |
| Environment management groups (dev, test, prod) | Same policies in three places | Separate environments by subscription [2] |
| One subscription per region | More subscriptions, no benefit | Subscriptions are global [11] |
| Shared services inside a workload subscription | Nobody owns the firewall | Keep shared services in the platform [1] |
| Starting with deny everywhere | Teams blocked, exceptions pile up | Audit first, deny for critical rules |
| Choosing the portal accelerator "for now" | Updates become manual, later IaC migration | Use IaC if any team member can run pipelines [4] |
| Ignoring hub cost in the business case | Platform budget surprise in month one | Price the connectivity subscription explicitly [17][18] |
| Treating the landing zone as a one-off project | Drift and outdated custom policies | Quarterly platform releases [12] |

## Limits, licensing and pricing (as of December 2026)

- Landing zone guidance, the accelerators and Azure Verified Modules are free; you pay for deployed resources such as firewalls, gateways, DDoS plans, Log Analytics ingestion and Defender plans.
- Firewall and DDoS prices above are retail list prices in USD for West Europe from the Azure retail prices API; agreement discounts and other regions differ [17][18].
- Management groups and Azure Policy operate within one Microsoft Entra tenant [10].
- Programmatic subscription creation requires an EA, MCA or MPA agreement and the matching billing role; the DevTest offer is not available under MPA [6].
- The portal accelerator is not supported for sovereign cloud deployments [14].
- CAF says it is working on new landing zone architecture guidance and region selection guidance; check the What's new page before finalizing a design [13].

## FAQ

### What are the design areas of an Azure landing zone?

Eight: Azure billing and Microsoft Entra tenant, identity and access management, resource organization, network topology and connectivity, security, management, governance, and platform automation and DevOps. Microsoft groups the first four as environment areas and the last four as compliance areas [3].

### What is the difference between a platform landing zone and a workload landing zone?

The platform landing zone holds shared governance, security and services and usually exists once per tenant. A workload landing zone holds one workload with all its environments and inherits the platform's guardrails [1].

### Is an application landing zone the same as a workload landing zone?

Yes. Microsoft renamed application landing zones to workload landing zones in October 2026 and dropped separate data landing zone categories. The architecture and intent did not change [13].

### Should I use hub and spoke or Virtual WAN for my landing zone?

Hub and spoke fits when you want full routing control, have one or a few regions and fewer than 30 site-to-site tunnels. Virtual WAN fits global connectivity across regions, SD-WAN or more than 30 branches, and transitive routing between VPN and ExpressRoute [9].

### Bicep or Terraform for the Azure landing zone accelerator?

Both are supported and use Azure Verified Modules [4]. Choose the language your platform team already operates. Avoid the portal accelerator for long-term use, because updates and version control are hard without IaC [4].

### Can I apply a landing zone to an existing Azure environment?

Yes, through the Align on-ramp [5]. Move subscriptions into the new hierarchy step by step; existing resources are audited after the move but not remediated automatically, so plan remediation [8].

### How much does an Azure landing zone cost?

The framework and accelerators are free. Costs come from deployed resources. The connectivity hub dominates: Azure Firewall Standard lists at about USD 912 per month per instance before capacity units and data, and DDoS Network Protection at about USD 2,944 per month in West Europe, as of December 2026 [17][18].

## Conclusion and next steps

Azure landing zone design is a short list of decisions with long consequences. Settle the expensive ones first: tenant, subscription model, IP plan and topology, implementation tool. Keep the cheap ones small at the start: number of policies, archetypes, optional services. Use the five design principles as a review checklist and document every deviation with its accepted impact. Price the hub before you promise savings.

Start this week:

1. Write a one-page decision record with the table structure from this unit.
2. Decide which shared services the platform really owns.
3. Choose hub and spoke or Virtual WAN with the criteria above, and price the connectivity subscription.
4. Choose your on-ramp. For brownfield, list subscriptions in the order you will move them.
5. Deploy the IaC accelerator in a test tenant, without paid network options, and watch policy inheritance.

Next, continue with [unit 3 on governance at scale](https://www.m365.fm/learn/course/azure-architecture-professional/azure-governance-automation/), where the archetypes get their policies, initiatives and remediation. If you skipped it, [unit 1 on the Cloud Adoption Framework](https://www.m365.fm/learn/course/azure-architecture-professional/cloud-adoption-framework/) explains the operating model this design implements. Glossary entries on m365.fm: [Azure landing zone](https://www.m365.fm/entity/azure-landing-zone/), [subscription vending](https://www.m365.fm/entity/subscription-vending/), [sovereign landing zone](https://www.m365.fm/entity/sovereign-landing-zone/), [hub-and-spoke network topology](https://www.m365.fm/entity/hub-and-spoke-network-topology/) and [Azure Virtual WAN](https://www.m365.fm/entity/azure-virtual-wan/). All units are on the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Dates are the "last updated" date on the page or, for pages read from the MicrosoftDocs GitHub source, the `ms.date` in the page metadata.

1. What is an Azure landing zone? (ms.date July 24, 2025; platform and workload landing zone definitions, reference architecture). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/ (S)
2. Azure landing zone design principles (ms.date September 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-principles (S)
3. Azure landing zone design areas and conceptual architecture (ms.date September 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-areas (S)
4. Platform landing zone implementation options (ms.date December 12, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/implementation-options (S)
5. Journey toward the target architecture (ms.date December 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/landing-zone-journey (S)
6. Subscription vending (ms.date December 11, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/subscription-vending (S)
7. Tailor the Azure landing zone architecture to meet requirements (ms.date December 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/tailoring-alz (S)
8. Transition an existing Azure environment to the Azure landing zone reference architecture (ms.date December 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/enterprise-scale/transition (S)
9. Define an Azure network topology (ms.date August 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/define-an-azure-network-topology (S)
10. Azure landing zones and multiple Microsoft Entra tenants (ms.date December 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/multi-tenant/overview (S)
11. Subscription considerations and recommendations (ms.date December 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/resource-org-subscriptions (S)
12. Keep your Azure landing zone up to date (ms.date December 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/keep-azure-landing-zone-up-to-date (S)
13. What's new in Microsoft's Cloud Adoption Framework (ms.date November 24, 2026; October 2026 terminology change, June 2026 accelerator ownership, roadmap). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/whats-new (S)
14. Deploy Azure landing zones (last updated October 6, 2026). Microsoft Learn, Azure Architecture Center. https://learn.microsoft.com/en-us/azure/architecture/landing-zones/landing-zone-deploy (S)
15. Planning for Azure adoption (ms.date November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/plan/azure-adoption-planning (S)
16. What is the Azure Well-Architected Framework? (last updated March 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/what-is-well-architected-framework (S)
17. Azure retail prices API, Azure Firewall, westeurope, consumption (queried December 8, 2026). Microsoft. https://prices.azure.com/api/retail/prices?$filter=serviceName eq 'Azure Firewall' and armRegionName eq 'westeurope' and priceType eq 'Consumption' (S)
18. Azure retail prices API, Azure DDOS Protection, westeurope (queried December 8, 2026). Microsoft. https://prices.azure.com/api/retail/prices?$filter=serviceName eq 'Azure DDOS Protection' and armRegionName eq 'westeurope' (S)
19. What's new in Azure Catalyst (ms.date November 26, 2026; rename from Azure Migrate). Microsoft Learn. https://learn.microsoft.com/en-us/azure/migrate/whats-new (S)
20. Azure DDoS Protection SKU comparison. Microsoft Learn. https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-sku-comparison (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training modules "Design areas for Azure landing zones" and "Enterprise-scale organization", Tech Community posts "Enterprise-scale for Azure landing zones" and "Building workload-specific Azure landing zones", Well-Architected landing zone integration pages for Azure VMware Solution and Azure Virtual Desktop.

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 2 "Landing zone design". Video: OHeZEhR-6tw "Azure Landing Zone Explained: 8 Design Areas in Plain English" (16:23; English summary and chapters read; German transcript read for design areas 7 and 8, platform vs application zones and the closing advice).
- The same video is also used in the Azure Administration Professional unit 3 article (azure-policy-vs-rbac), which already covers the eight-area table, hierarchy names and accelerator phases. This article deliberately takes the decision angle and links there instead of repeating.
- Outdated or nuanced in the video (flagged in text): "application landing zones" (now workload landing zones, October 2026); application landing zones described as disposable (workload landing zone lives as long as the workload); "deploying the accelerator costs nothing" (resources such as firewall and DDoS plan bill hourly).
- Prices: retrieved through WebFetch from the retail prices API (curl returned no JSON); stored copies dated December 1 (Firewall) and October 20, 2026 (DDoS). Monthly figures are hourly price × 730, rounded. Firewall capacity unit meters (effective November 2025) are listed but not totaled because unit counts depend on load.
- CAF pages were read from raw.githubusercontent.com/MicrosoftDocs/cloud-adoption-framework (ms.date); Architecture Center and WAF pages via WebFetch.
- Our recommendation, not from a source: cost-of-change column, centralize test table, Bicep vs Terraform tie-breaker, brownfield sequence, the worked example (illustrative), quarterly platform releases.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary and German transcript of OHeZEhR-6tw and 19 sources opened today (Microsoft Learn first; two Azure retail prices API queries).
- Internal links: course page (3x), previous unit 1, next unit 3, units 4, 5, 11, 12, 13, 19 of this course (slugs from `artikel-slugs.txt`); Azure Administration Professional articles azure-management-groups-subscriptions, azure-policy-vs-rbac, azure-virtual-network-vnet, azure-bicep-arm-templates, terraform-on-azure (files present in `imports/courses/en/`); entities azure-landing-zone, subscription-vending, sovereign-landing-zone, hub-and-spoke-network-topology, azure-virtual-wan, mirko-peters (`data/entities.json`).
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Prices re-checked through the Azure retail prices API (WebFetch; direct curl blocked; Firewall copy dated December 1, 2026): Basic 0.395, Standard 1.25, Premium 1.75 per hour; capacity units 0.07 and 0.11 per hour; data processed 0.016 per GB (Standard and Premium); DDoS Network Protection plan 4.032258 per hour [17][18]. All match. New Firewall meters effective November 2026 (Premium AI Security and add-ons) are not needed for this unit.
- Re-verified on the MicrosoftDocs source: platform and workload definitions and "one platform landing zone per tenant" [1]; design principles and deviation impacts [2]; design area grouping [3]; 30-tunnel guidance [9]; transition facts (30-minute token refresh, DINE not auto-remediated) [8]; June 2026 accelerator ownership note [13]; Architecture Center sovereign "Not supported" and workload landing zone list [14].
- No corrections needed.
- Word count (`wc -w`, H1 to end of conclusion): 4,457.

### Round B: critic/SEO/expert 2026-12-08

- Expert addition in the hub cost section: DDoS IP Protection (per protected IP) versus Network Protection (per 100 IPs, cost protection) and free infrastructure protection; new source [20] (SKU comparison, opened today).
- Search intent, keyword placement, FAQ (7), course page links (2), previous and next unit links checked; no other changes.
- No exam codes, certification names, em dashes or YouTube links. Word count (`wc -w`, H1 to end of conclusion): 4,514.
