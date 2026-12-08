# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Virtual WAN vs Hub and Spoke: Routing Intent Guide (56 characters) |
| Meta description | When to choose Azure Virtual WAN over a self-managed hub and spoke, how routing intent and secured hubs work, and how to size and migrate a hub. (144 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-virtual-wan/` |
| Main keyword | Azure Virtual WAN vs hub and spoke |
| Search intent | Decision: "Should our landing zone use a self-managed hub-and-spoke network or Azure Virtual WAN, and what changes for routing and firewall inspection?" Audience: cloud and network architects who design connectivity for several regions, branches and remote users |
| Secondary keywords | Azure Virtual WAN, virtual hub, routing intent, routing policies, secured virtual hub, Azure Firewall Manager, hub routing infrastructure units, Virtual WAN Basic vs Standard, migrate hub and spoke to Virtual WAN, Azure Virtual Network Manager, global transit network |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,318 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure Virtual WAN vs hub and spoke" and "Azure Virtual WAN routing intent". Page one is dominated by Microsoft: the Architecture Center pages "Hub-spoke network topology using Azure Virtual WAN" and "Hub-spoke network topology in Azure", the Virtual WAN FAQ, "Migrate to Azure Virtual WAN", a Microsoft Tech Community post on choosing the right hub, and vendor blogs (for example Check Point on migration).

| Page | Strengths | Gaps |
|---|---|---|
| Architecture Center, Virtual WAN hub-spoke (August 12, 2026) | components, routing policies, limitations | no head-to-head decision criteria, no sizing |
| Architecture Center, hub-spoke (April 10, 2026) | full self-managed design, Virtual Network Manager options | points to Virtual WAN without saying when |
| Virtual WAN FAQ | many hard limits | 60 KB of Q&A, no design order |
| Tech Community and vendor blogs | opinions, migration stories | often pre-2023 (before routing intent was GA), vendor bias |

**Gaps this article fills:** One decision table that combines the Cloud Adoption Framework thresholds with the hard limits from the FAQ and routing intent docs; a clear explanation of what routing intent changes and what it forbids (custom route tables); hub sizing with routing infrastructure units; a migration path; and corrections to numbers in the course video that have no Microsoft source. VNet basics (address space, subnets, peering, UDRs) are covered in the Azure Administration course and only linked here.

---

# Azure Virtual WAN vs Hub and Spoke: Choosing Your Network Topology, Routing Intent and Secured Hubs

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Both are hub-and-spoke designs. With a self-managed hub, you build the hub VNet, peerings, gateways, firewall and every route table yourself, and you keep full control. With Azure Virtual WAN, Microsoft runs the hub as a managed service: hubs are meshed automatically, branches, users and VNets get any-to-any transit, and routing intent sends traffic through a firewall with one setting instead of many UDRs [1][5][7]. The Cloud Adoption Framework points to Virtual WAN for several regions with global any-to-any needs, more than 30 branch sites, or VPN-to-ExpressRoute transit, and to the traditional hub for one or few regions, fewer than 30 tunnels and a need for full routing control [10].

> **Key takeaways**
> - Virtual WAN is still hub-and-spoke. The difference is who runs the hub and the routing, not the shape [1][14].
> - Standard Virtual WAN meshes all hubs automatically and supports VNet-to-VNet transit through the hub router. Basic supports site-to-site VPN only [1].
> - Routing intent uses at most two policies per hub (Internet and Private), each with one next hop. It can't be combined with custom route tables [5][14].
> - Size the hub: 2 routing infrastructure units (3 Gbps, 2,000 VMs) by default, up to 50 Gbps and 50,000 VMs, with a /23 hub range recommended, as of December 2026 [2][3].
> - Hub limits shape the design: 1,000 site-to-site connections, 100,000 point-to-site users, 600 directly connected VNet address spaces with routing intent [2][5].
> - Self-managed hubs are not legacy. Azure Virtual Network Manager now automates their connectivity and UDRs [13].

> **About this unit:** This is unit 12 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit compares the two Azure hub models and explains routing intent and secured hubs. VNet basics (address planning, subnets, peering, NSGs, UDRs, DNS) are covered in the Azure Administration unit on [Azure Virtual Network](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-network-vnet/). The previous unit covered [Azure Monitor architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-monitor-architecture/); the next unit compares [ExpressRoute and VPN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-expressroute-vs-vpn/).

## Why the hub decision matters

The network topology is one of the first decisions in an Azure landing zone, and one of the hardest to change. CAF calls it "a critical element of an Azure landing zone architecture because it defines how workloads communicate with one another" [10]. Re-homing hundreds of spokes later means downtime windows and route changes in every subscription.

The video for this unit, "Azure Virtual WAN Explained: Hubs, VPN, Routing", tells the story well: one region with a few VNets is easy, then a second and third region arrive, branches need connectivity, and peerings, route tables and firewall rules multiply. Its image is a highway system: Microsoft builds the highway, you build the on-ramps. That picture is accurate for Virtual WAN. Some numbers in the video need care, and we flag them below.

The admin article on [Azure Virtual Network](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-network-vnet/) explains why a hub exists at all: peering is not transitive, so spokes reach each other and on-premises through a hub. This article starts from there and asks who should run that hub.

## The two models side by side

Microsoft's Architecture Center states the choice plainly: "To implement a hub-spoke architecture, you can use a self-managed hub infrastructure or a Microsoft-managed hub infrastructure. For both methods, spokes connect to the hub via virtual network peering" [14].

| Aspect | Self-managed hub-and-spoke | Azure Virtual WAN (Standard) |
|---|---|---|
| Hub | Your own VNet with gateways, firewall, shared services [13] | Microsoft-managed virtual hub; you can't deploy your own resources in it [1][11] |
| Spoke connection | VNet peering you create and maintain [13] | Hub virtual network connection; one VNet connects to one hub [1] |
| Spoke-to-spoke | UDRs to a firewall or NVA, direct peering, or Virtual Network Manager mesh [13] | Transit through the hub router, no UDRs needed [1] |
| Multi-region | Peer hubs yourself; global any-to-any is manual work | Hubs are meshed automatically in Standard [1] |
| VPN to ExpressRoute transit | Needs Azure Route Server [12] | Built in (branch-to-branch setting) [1] |
| Firewall insertion | UDRs per spoke subnet | Routing intent or secured hub, no UDRs [5][6] |
| NVA choice | Any NVA you can run in a VNet [13] | Only NVAs jointly qualified by Microsoft and the vendor; one integrated NVA per hub [14] |
| Routing control | Full and granular | Simpler, with constraints (for example no custom route tables with routing intent) [5] |
| Shared services (DNS, Bastion, domain controllers) | In the hub VNet [12] | In a separate shared services spoke [11] |
| IPv6 | Supported in VNets | Not supported in the hub or its gateways [14] |

Read the table as a trade: Virtual WAN removes routing work and adds constraints. A self-managed hub keeps all options open and keeps all the work with you.

## When to choose which: the CAF criteria

CAF gives explicit decision criteria. Use **Virtual WAN** if any of these apply [10]:

- You deploy across several Azure regions and need global connectivity between VNets in those regions and multiple on-premises locations.
- You integrate a large branch network through SD-WAN, or need "more than 30 branch sites for native IPSec termination".
- You need transitive routing between VPN and ExpressRoute, for example remote users on point-to-site VPN reaching an ExpressRoute-connected datacenter through Azure.

Use a **traditional hub-and-spoke** if these apply [10]:

- One or several regions, some cross-region traffic, but no need for a full mesh across all regions.
- A low number of branches per region and "fewer than 30 IPSec site-to-site tunnels".
- You need "full control and granularity to manually configure your Azure network routing policy".

CAF's detailed traditional topology page adds more signals for the self-managed hub: ExpressRoute as the main hybrid method with fewer than 100 VPN connections per gateway, no need for VPN-to-ExpressRoute transit, and "a dependency on centralized NVAs and granular routing" [12]. A VPN gateway in a self-managed hub supports up to 100 site-to-site tunnels and 10 Gbps aggregate throughput [12].

The Architecture Center lists three typical Virtual WAN fits: centralized hybrid connectivity for many workload VNets, branch and remote-user connectivity at scale, and Azure landing zones where workload teams own subscriptions and the platform team provides connectivity as a shared service [14]. It lists the self-managed hub's benefits as cost savings, overcoming subscription limits, workload isolation and flexibility, including NVAs "that aren't supported by Virtual WAN" [13].

### Our decision checklist

The questions below are our condensed version of the criteria above. Two or more "yes" answers in the left column point to Virtual WAN.

| Question | Points to Virtual WAN | Points to self-managed |
|---|---|---|
| More than two regions with any-to-any traffic? | Yes | No |
| More than 30 branch sites or an SD-WAN rollout? | Yes | No |
| Remote users or branches must reach ExpressRoute sites through Azure? | Yes | No (or use Route Server) |
| Firewall from a vendor not qualified for the hub? | No | Yes |
| Need IPv6 in the hub, or NAT Gateway for egress in the hub? | No | Yes [14] |
| Small network team that wants less routing work? | Yes | No |
| Need custom route tables per spoke group plus central inspection? | Check carefully [5] | Yes |

The video's interview answer, "hub and spoke for controlled single-region deployments, Virtual WAN for large global connectivity", is a fair one-line summary of CAF.

## Inside Virtual WAN: what you actually deploy

A Virtual WAN design has four building blocks [1]:

- **Virtual WAN resource.** A container for hubs. Virtual WANs are isolated from each other; hubs in different virtual WANs don't communicate.
- **Virtual hub.** "A Microsoft-managed virtual network" and "the core of your network in a region". You can have several hubs in the same region.
- **Hub gateways.** Site-to-site VPN, point-to-site User VPN and ExpressRoute gateways live in the hub, so spoke VNets don't need their own gateways.
- **Hub virtual network connection.** Connects a spoke VNet to one hub.

### Basic or Standard

| Type | What it supports |
|---|---|
| Basic | Site-to-site VPN only; hubs are not meshed |
| Standard | ExpressRoute, User VPN (P2S), site-to-site VPN, inter-hub and VNet-to-VNet transit, Azure Firewall, NVA in the hub |

Source: Virtual WAN overview and FAQ [1][2]. You can upgrade from Basic to Standard but can't go back [1]. Basic also can't scale gateway throughput [1]. For any landing zone, plan Standard. The video says the same.

### Hub sizing: address range and routing infrastructure units

Two sizing decisions are made at hub creation:

**Address range.** The minimum is /24, but Microsoft recommends "a /23 address space or larger during hub creation" for future needs [2]. The hub range must not overlap with spokes or on-premises.

**Hub router capacity.** By default the hub router runs with 2 routing infrastructure units (RIUs): 3 Gbps aggregate throughput and 2,000 VMs across all connected VNets [3]. Each extra unit adds 1 Gbps and 1,000 VMs, up to 50 units for 50 Gbps and 50,000 VMs [3]. More facts as of December 2026 [3]:

- Scale-out can take up to 25 minutes.
- Autoscaling exists but isn't instantaneous, and won't go below your provisioned minimum. Set the minimum to your real workload.
- A single TCP flow above 1.5 Gbps may see performance degradation, regardless of RIUs.
- A hub accepts at most 10,000 routes from all connected resources.
- Hub pricing applies as soon as the hub exists, even without gateways.

The video says a hub handles "up to 50 Gbps through the hub router". That is the maximum after scaling, not the default. Plan RIUs explicitly.

### Connection limits per hub

| Limit | Value (as of December 2026) |
|---|---|
| Site-to-site VPN connections | 1,000 connections or 2,000 IPsec tunnels per hub [2] |
| Site-to-site VPN aggregate throughput | Up to 20 Gbps per hub [2] |
| ExpressRoute aggregate throughput | Up to 20 Gbps per hub [2] |
| Point-to-site users | Up to 100,000, depending on gateway scale units [2] |
| VNet address spaces with routing intent | 600 directly connected per hub, not adjustable [5] |

The video's figures of 1,000 site-to-site connections and 100,000 remote users match the FAQ [2]. For more capacity, CAF says to deploy additional hubs in the same region, in the same Virtual WAN and resource group [11]. For routing intent hubs, Microsoft advises deploying a new hub once directly connected address spaces exceed 90 percent (540) of the limit [5].

## Routing in Virtual WAN

### Default routing: association and propagation

Every hub has a Default route table. "By default, all connections associate and propagate to the Default route table" [4]. Two ideas control everything else [4]:

- **Association:** which route table a connection uses to look up its routes.
- **Propagation:** which route tables a connection advertises its prefixes into. The None route table means "propagate nothing".

Labels group route tables across hubs; the Default route table carries the built-in label "Default" [4]. With custom route tables, you can build isolation patterns, for example production and development spokes that can't reach each other but both reach shared services. This is powerful and the place where Virtual WAN designs get complicated again.

### Hub routing preference

When several on-premises paths advertise the same prefix, for example ExpressRoute primary with VPN backup, or two datacenters with overlapping ranges, the hub routing preference decides. The options are ExpressRoute (the default), VPN and AS Path [15]. To prefer routes learned through a remote hub over local ones, Microsoft's rule is to set AS Path and increase the AS path length of the local routes [15]. Decide this per hub during design, not during the first failover.

### Routing intent

Routing intent replaces most of that complexity when your goal is "inspect everything centrally". Microsoft describes it as "simple and declarative routing policies to send traffic to bump-in-the-wire security solutions like Azure Firewall, Network Virtual Appliances, or software-as-a-service (SaaS) solutions deployed within the Virtual WAN hub" [5].

| Policy | What it does |
|---|---|
| Internet Traffic Routing Policy | Advertises 0.0.0.0/0 to spokes, gateways and NVAs; internet-bound traffic goes through the hub's security solution, which breaks out to the internet directly [5] |
| Private Traffic Routing Policy | Sends all branch-to-branch, branch-to-VNet, VNet-to-branch and inter-hub traffic through the hub's security solution [5] |

Each hub has at most one policy of each type, each with a single next hop [5][14]. The video says it in one sentence: one setting instead of hundreds of route tables. That is accurate.

Design rules that follow from the docs (as of December 2026):

1. **Routing intent and custom route tables don't mix.** Routing intent manages associations and propagation for all connections, so "Virtual WANs with custom route tables and customized policies therefore can't be used with the Routing Intent constructs" [5]. If you need segmentation between spoke groups, do it in firewall rules, not in route tables.
2. **The default route doesn't cross hubs.** Internet traffic "must egress through the local security solution in the hub" [5]. A hub without its own firewall can't use another hub's firewall for internet egress [5]. Plan one secured hub per region that needs internet egress.
3. **Mixed estates behave differently.** If one hub is secured and another isn't, VNets and branches on the unsecured hub talk to each other directly, and only traffic to the secured hub is inspected [5].
4. **Only some NVAs qualify as next hop.** Routing intent works with Azure Firewall, qualified next-generation firewall NVAs (Microsoft names Check Point, Fortinet NGFW, Fortinet NGFW with SD-WAN and Cisco as eligible types) and SaaS security solutions [5].
5. **SD-WAN and firewall NVA in the same hub is not supported yet.** Deploy them in different hubs [5].
6. **Static routes in the default route table that point to a VNet connection can't be used** with routing intent; use BGP peering or static routes on the VNet connection instead [5].
7. **Non-RFC1918 ranges need extra configuration.** The Private Traffic policy creates routes for 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. If spokes or branches use other private ranges, for example public IP space used internally, add them as additional private prefixes in every hub with routing intent. They don't propagate between hubs [5].

### Secured virtual hubs and Firewall Manager

A **secured virtual hub** is "an Azure Virtual WAN Hub with associated security and routing policies configured by Azure Firewall Manager" [6]. It filters VNet-to-VNet, branch-to-branch, branch-to-VNet and internet traffic, and "there's no need to configure your own UDRs" [6]. Two points matter for design (as of December 2026) [6]:

- **Routing intent is required** to secure inter-hub and branch-to-branch traffic, "even within a single Virtual WAN hub".
- **Public IP limit:** up to 80 public IP addresses per hub firewall in standard deployments.

Firewall Manager is where central policy lives. One firewall policy, linked to every secured hub, gives you the "one policy that applies everywhere" the video describes. The Azure Firewall in a secured hub "is shared by every spoke virtual network and branch site connected to that hub" [14]. That shared model is efficient, but it also makes the hub firewall a capacity and change-management bottleneck. Treat its rule base like code.

The video also mentions Zero Trust principles: no direct internet access from spokes, everything inspected, micro-segmentation in spokes. Routing intent covers the first two. Micro-segmentation inside a spoke still needs NSGs and application security groups, as in any VNet.

## The self-managed hub in 2026

The video calls hub-and-spoke "the old way". That undersells it. The Architecture Center still documents the self-managed hub as a first-class design, last updated April 2026 [13], and the tooling around it has improved.

Key design points [13]:

- **Hub contents.** Azure Firewall as the "primary egress point" for spokes, VPN and ExpressRoute gateways shared by all spokes, Azure Bastion, and Azure Monitor as the log and metric sink.
- **Subnet sizing.** GatewaySubnet "at least /26", AzureFirewallSubnet "at least /26".
- **Spoke-to-spoke options.** UDRs to the hub firewall; direct peering or Virtual Network Manager direct connectivity, "recommended to minimize latency" between spokes of the same workload; or a VPN gateway with lower performance.
- **Automation.** Azure Virtual Network Manager can build hub-and-spoke and mesh connectivity configurations, including a global mesh across regions, and can automate UDR management.

For VPN-to-ExpressRoute transit or custom BGP advertisements in a self-managed hub, use Azure Route Server [12][13].

So the honest comparison in late 2026 is not "manual vs automated". It is "you operate the routing with good tools" vs "Microsoft operates the routing with fewer options". Virtual Network Manager even integrates with Virtual WAN for at-scale spoke onboarding [1].

## Cost: what you pay for

Virtual WAN pricing has several components: deployment hours, scale units, connection units, data processing units, routing infrastructure units and, if used, Azure Firewall in the secured hub [14]. Microsoft's pricing concepts page gives worked examples. That page was last updated in March 2025, and Microsoft says its prices are for example purposes only and subject to change [9]:

| Example flow (East US, from [9]) | Hourly | Per GB |
|---|---|---|
| Spoke VNet to spoke VNet via one Standard hub | Hub deployment hour $0.25/hr | 2 × $0.01 peering + $0.02 hub data processing = $0.04/GB |
| Spoke VNet to site-to-site branch | $0.561/hr (hub + VPN scale unit + connection unit) | $0.097/GB |

Check current prices on the Azure pricing page before you compare. Two structural points don't change with price lists:

- Spoke-to-spoke traffic through a Virtual WAN hub pays hub data processing on top of peering [9]. In a self-managed hub, the equivalent cost is your firewall or NVA processing.
- VNets connected to a hub in another region incur global peering charges [1].

The video claims Virtual WAN is about 21 percent cheaper at 200 VNets and has 15 to 25 percent lower latency for global deployments. We found no Microsoft source for either figure. Treat them as one example, not as a rule, and build your own model with the Azure pricing calculator, including the operational effort you save.

## Worked example: a retailer in three regions

Situation (illustrative, based on the video's first scenario): stores in Europe, Asia and North America, about 60 store sites with site-to-site VPN, 2,000 remote staff, an ERP in Azure in West Europe, an ExpressRoute-connected headquarters in Frankfurt, and 40 spoke VNets across three regions.

**Decision.** Three regions with any-to-any traffic, more than 30 branches and VPN-to-ExpressRoute transit: all three CAF triggers for Virtual WAN apply [10].

**Design.**

1. One Standard Virtual WAN in the connectivity subscription, all Virtual WAN resources in one resource group, as CAF recommends [11].
2. Three hubs (West Europe, Southeast Asia, East US), each with a /23 range and RIUs set to expected spoke VMs plus headroom [2][3].
3. Each hub secured with Azure Firewall, one Firewall Manager policy, routing intent with Internet and Private policies [5][6].
4. Stores connect to the nearest hub by site-to-site VPN or through an SD-WAN partner [11]. Remote staff use point-to-site VPN on the nearest hub.
5. ExpressRoute from headquarters to the West Europe hub, with a VPN gateway in the same hub as backup; the default hub routing preference already favors ExpressRoute [14][15].
6. DNS Private Resolver, Bastion and domain controllers in a shared services spoke, because customer resources can't run inside the hub [11][14].
7. One DDoS Network Protection plan in the connectivity subscription for all VNets [11].

**Traffic flows.** A store in Tokyo checking inventory in the ERP goes store → Southeast Asia hub firewall → West Europe hub firewall → ERP spoke, inspected in both hubs, as routing intent defines for inter-hub traffic [5]. Store internet traffic breaks out through the local hub firewall [5].

**Monitoring.** Virtual WAN Insights and AMBA alerts for Virtual WAN, firewall and ExpressRoute, as designed in [unit 11](https://www.m365.fm/learn/course/azure-architecture-professional/azure-monitor-architecture/) [11].

## Migrating from hub-and-spoke to Virtual WAN

Microsoft documents a seven-step migration [8]. In short:

1. Start from the existing self-managed hub-and-spoke.
2. Deploy Virtual WAN hubs next to it.
3. Connect remote sites (ExpressRoute and VPN) to Virtual WAN.
4. Test hybrid connectivity through Virtual WAN.
5. Move spokes: delete peerings to the old hub, connect spokes to the Virtual WAN hub, remove UDRs that were only for spoke-to-spoke traffic, decommission old gateways, then connect the old hub VNet to the Virtual WAN hub. Spoke applications are unreachable until steps a to c are complete [8].
6. The old hub becomes a shared services spoke.
7. Optimize on-premises connectivity to use Virtual WAN fully.

Plan step 5 per spoke with a maintenance window. Inventory every UDR before you start: UDRs for internet egress or inspection must be replaced by routing intent, not just deleted. The video's advice to migrate gradually and run MPLS in parallel until contracts end is sound and matches this staged approach.

## Common Virtual WAN design mistakes

| Mistake | Better |
|---|---|
| Choosing Virtual WAN Basic for a landing zone | Standard from the start; Basic is site-to-site VPN only [1] |
| Hub range of /24 | /23 or larger [2] |
| Leaving RIUs at the default for a busy hub | Set a minimum that matches spoke VMs and throughput [3] |
| Planning custom route tables and routing intent together | Pick one; segment with firewall rules under routing intent [5] |
| Expecting one regional firewall to serve internet egress for all hubs | The default route doesn't cross hubs; secure each egress hub [5] |
| Putting DNS servers or jump hosts "in the hub" | Use a shared services spoke [11] |
| Assuming every NVA can be a routing intent next hop | Check the qualified list [5] |
| Ignoring the 600 address space limit | Add a hub at 540 [5] |
| Non-RFC1918 spoke ranges under routing intent | Add them as private prefixes in every hub [5] |

## Limits and licensing (as of December 2026)

- Virtual WAN has no license. You pay per hub hour, scale units, connections, data processing and RIUs [9][14].
- No IPv6 in the hub or its gateways; NAT Gateway isn't supported in the hub [14].
- One integrated NVA per hub; two different third-party NVAs in the same hub aren't supported [14].
- Routing intent isn't available in Azure operated by 21Vianet, and is limited for NVAs in Azure Government [5].
- Hub-router maintenance interrupts active VNet-to-VNet and inter-hub flows; Microsoft suggests tuning application TCP timeouts [2].

## FAQ

### Is Azure Virtual WAN better than hub and spoke?

Not in general. Virtual WAN is a managed hub-and-spoke. It wins with many regions, many branches and VPN-to-ExpressRoute transit. A self-managed hub wins when you need full routing control, unsupported NVAs, IPv6 or a small single-region footprint [10][14].

### What is routing intent in Azure Virtual WAN?

A hub setting with up to two policies, Internet and Private, that send traffic through Azure Firewall, a qualified NVA or a SaaS security solution in the hub, without UDRs or custom route tables [5].

### What is a secured virtual hub?

A Virtual WAN hub with security and routing policies from Azure Firewall Manager. You need routing intent to inspect inter-hub and branch-to-branch traffic [6].

### Can I use custom route tables with routing intent?

No. Routing intent manages route table associations and propagation for all connections, so custom route tables and customized policies can't be combined with it [5].

### How big should a Virtual WAN hub address space be?

At least /24, and Microsoft recommends /23 or larger [2].

### Can I migrate from hub and spoke to Virtual WAN later?

Yes. Microsoft documents a staged migration in which the old hub becomes a shared services spoke. Each spoke needs a short outage during cutover [8].

### Do I still need UDRs with Virtual WAN?

Not for central inspection with routing intent or secured hubs [6]. You may still use them inside spokes, for example to isolate subnets [14].

## Conclusion and next steps

Azure Virtual WAN and a self-managed hub are two ways to run the same hub-and-spoke idea. Virtual WAN trades routing control for a managed, meshed, global transit network, and routing intent makes central inspection a one-setting decision. A self-managed hub keeps every option open, and with Virtual Network Manager it is easier to run than the video suggests. Use the CAF triggers (multi-region any-to-any, more than 30 branches, VPN-to-ExpressRoute transit) to decide, then size the hub deliberately.

Next steps:

1. Count regions, branches, remote users and VPN tunnels, and run them against the decision checklist.
2. If Virtual WAN: reserve a /23 per hub, decide routing intent vs custom route tables, and set RIU minimums.
3. If self-managed: plan Virtual Network Manager for connectivity and UDRs, and Route Server if you need transit.
4. Design DNS and a shared services spoke before the first workload lands.
5. Add Virtual WAN and firewall alerts to your monitoring baseline.

Continue with unit 13 on [ExpressRoute vs VPN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-expressroute-vs-vpn/), which covers the circuits that connect to these hubs, and unit 14 on [Private Link and private endpoints](https://www.m365.fm/learn/course/azure-architecture-professional/azure-private-link-private-endpoints/). For the landing zone context, see unit 2 on [Azure landing zone design](https://www.m365.fm/learn/course/azure-architecture-professional/azure-landing-zone-design/). Glossary entries on m365.fm: [Azure Virtual WAN](https://www.m365.fm/entity/azure-virtual-wan/), [Azure Firewall](https://www.m365.fm/entity/azure-firewall/), [Azure ExpressRoute](https://www.m365.fm/entity/azure-expressroute/), [Azure Virtual Network Manager](https://www.m365.fm/entity/azure-virtual-network-manager/) and [Azure Route Server](https://www.m365.fm/entity/azure-route-server/). The full course is on the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page or in its source file on GitHub (MicrosoftDocs).

1. What is Azure Virtual WAN? (last updated March 26, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-about (S)
2. Azure Virtual WAN FAQ (last updated May 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-faq (S)
3. About virtual hub settings (last updated August 24, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-wan/hub-settings (S)
4. About virtual hub routing (last updated December 10, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-wan/about-virtual-hub-routing (S)
5. How to configure Virtual WAN hub routing intent and routing policies (last updated August 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-wan/how-to-routing-policies (S)
6. What is a secured virtual hub? (last updated January 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/firewall-manager/secured-virtual-hub (S)
7. Global transit network architecture and Virtual WAN (last updated March 26, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-global-transit-network-architecture (S)
8. Migrate to Azure Virtual WAN (last updated October 25, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-wan/migrate-from-hub-spoke-topology (S)
9. About Virtual WAN pricing (last updated March 26, 2025; example prices). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-wan/pricing-concepts (S)
10. Define an Azure network topology (Cloud Adoption Framework, last updated August 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/define-an-azure-network-topology (S)
11. Virtual WAN network topology in an Azure landing zone (Cloud Adoption Framework, last updated October 8, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/virtual-wan-network-topology (S)
12. Traditional Azure networking topology (Cloud Adoption Framework, last updated August 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/traditional-azure-networking-topology (S)
13. Hub-spoke network topology in Azure (Azure Architecture Center, last updated April 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/networking/architecture/hub-spoke (S)
14. Hub-spoke network topology using Azure Virtual WAN (Azure Architecture Center, last updated August 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/networking/architecture/hub-spoke-virtual-wan-architecture (S)
15. About virtual hub routing preference (last updated March 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-wan/about-virtual-hub-routing-preference (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Tech Community "Choosing the right networking hub in Azure", Check Point blog "Migrating from hub and spoke network to Azure Virtual WAN", Azure China networking design guide "Virtual WAN".

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 12 "Network topology with Virtual WAN" ("Hub and spoke versus Virtual WAN and routing"). Video: ppXcHzpQnkw "Azure Virtual WAN Explained: Hubs, VPN, Routing" (English summary and full German transcript read).
- Video statements confirmed: Basic = site-to-site VPN only [1]; 1,000 site-to-site connections and 100,000 point-to-site users per hub [2]; 50 Gbps hub router (as maximum, not default; text clarifies) [1][3]; GCMAES256 recommendation (confirmed in [2], not used in text); staged migration with the old hub becoming a spoke [8]; routing intent as one setting for internet and private traffic [5].
- Video statements flagged: "21 percent cheaper at 200 VNets" and "15 to 25 percent lower latency" have no Microsoft source (text says so); "the old way" framing for hub-and-spoke is contradicted by current Architecture Center guidance [13]; "at least twelve peerings" for three regions was not used (depends on spoke count).
- Not used: point-to-site authentication with Microsoft Entra ID (video) because no source on it was opened today; automatic VPN failover for ExpressRoute replaced by the Architecture Center wording on BGP path preference [14].
- Boundaries: VNet basics, peering rules and UDR mechanics stay in the admin article `azure-virtual-network-vnet`; ExpressRoute vs VPN details in unit 13; Private Link DNS in unit 14.
- Our recommendation, not from a source: decision checklist, worked example (illustrative, based on the video scenario), common mistakes wording, "segment with firewall rules under routing intent".
- Volatile: RIU limits, address space limit, qualified NVA list, pricing examples (March 2025), routing intent availability by cloud. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary and German transcript of ppXcHzpQnkw and 14 sources opened today (azure-docs and cloud-adoption-framework source files on GitHub, WebFetch for the two Architecture Center pages).
- Internal links: course page (3x), unit 11 (previous, 2x), unit 13 (next, 2x), units 2 and 14; Azure Administration unit 12 (2x); entities azure-virtual-wan, azure-firewall, azure-expressroute, azure-virtual-network-manager, azure-route-server, mirko-peters (verified in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,153.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Checked against current sources: Basic vs Standard and one-way upgrade [1], RIU defaults, 25-minute scale-out, 1.5 Gbps single-flow note, 10,000 routes [3], FAQ limits (1,000 connections or 2,000 tunnels, 20 Gbps VPN and ExpressRoute, 100,000 P2S users, /23 recommendation, hub router maintenance) [2], routing intent rules (custom route tables, local egress, 600 address spaces not adjustable, 540 threshold, eligible NVAs, SD-WAN plus firewall NVA, cloud availability) [5], secured hub (routing intent required, 80 public IPs) [6], CAF thresholds [10][12], Architecture Center limitations [14]. All match.
- Routing intent is GA in Azure public cloud; not available in 21Vianet, limited for NVAs and not for SaaS in Azure Government [5].
- Pricing examples: [9] ms.date March 26, 2025; Microsoft labels the prices "for example purposes only" and "subject to change". Wording adjusted ("last updated in March 2025") instead of claiming the prices date from March 2025.
- Video claims "21 percent cheaper" and "15 to 25 percent lower latency": no Microsoft source found; text already flags them.
- Word count (`wc -w`, H1 to end of conclusion): 4,163.

### Round B: critic/SEO/expert 2026-12-08

- Search intent: short answer states the difference and the CAF decision triggers before the first H2. Meta title 56, description 144 characters. Course page 2x, prev (unit 11) and next (unit 13) correct; admin VNet article linked for basics.
- Expert: added routing intent rule 7 (Private Traffic policy covers RFC1918 only; other ranges must be added as private prefixes in every hub, they don't propagate) [5] plus a mistakes row; added a short "Hub routing preference" section (ExpressRoute default, VPN, AS Path) with new source [15], opened today; worked example now names the routing preference. Mistakes H2 carries the keyword.
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4318.
