# SEO metadata

| Field | Value |
|---|---|
| Meta title | ExpressRoute vs VPN: Azure Hybrid Connectivity Design (53 characters) |
| Meta description | ExpressRoute or VPN for Azure? Compare circuits, peering locations, resiliency models, VPN failover, encryption and real costs as of December 2026. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-expressroute-vs-vpn/` |
| Main keyword | ExpressRoute vs VPN |
| Search intent | Commercial and design: "Should we connect our data centers to Azure with ExpressRoute or a site-to-site VPN, and if ExpressRoute, how resilient does it need to be?" Audience: cloud and network architects who own the hybrid connectivity decision |
| Secondary keywords | Azure ExpressRoute resiliency, ExpressRoute Metro, ExpressRoute maximum resiliency, ExpressRoute peering location, ExpressRoute Direct, ExpressRoute VPN failover, ExpressRoute and VPN coexistence, ExpressRoute pricing, ExpressRoute FastPath, ExpressRoute encryption MACsec |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,574 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "ExpressRoute vs VPN" and "ExpressRoute vs VPN Azure which to choose". Page one shows Microsoft Learn training modules ("When to choose Azure ExpressRoute", "Choose a hybrid network architecture"), the Cloud Adoption Framework page "Connectivity to Azure", an older Azure blog post, a Tech Community quick comparison and community posts on dev.to and LinkedIn.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn training modules | clear basics: private line versus internet tunnel | no resiliency models, no cost math, no failover routing |
| Cloud Adoption Framework "Connectivity to Azure" | strong design recommendations (dual circuits, zone-redundant gateways) | a list, not a decision path; no prices; no worked example |
| Tech Community and dev.to comparisons | quick feature tables | often outdated VPN throughput numbers, no Metro, no Direct at 400 Gbps |

**Gaps this article fills:** Most comparisons stop at "private versus internet". This article treats the question as an architect does: where the circuit lands (peering location versus region), which of the three resiliency models fits the workload, how a VPN failover really behaves in BGP, what encryption you still have to add, and what each option costs with Microsoft retail prices as of December 2026. VPN Gateway SKUs, setup steps and point-to-site access are covered in the Azure Administration course and only linked here.

---

# ExpressRoute vs VPN: How to Design Private Connectivity to Azure

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Use a site-to-site VPN when an encrypted tunnel over the internet is good enough: branches, test environments, small data volumes and as a backup path. Use ExpressRoute when production workloads need predictable latency, more than a few gigabits per second or a private path that never touches the public internet [1][14]. For anything business critical, the real design question is not ExpressRoute or VPN, but which ExpressRoute resiliency model you choose: Microsoft recommends two circuits in two peering locations for maximum resiliency, and a VPN only as a backup for workloads that are not latency sensitive or bandwidth heavy [2][7].

> **Key takeaways**
> - ExpressRoute is a private Layer 3 connection through a connectivity provider, with two links to two Microsoft edge routers in every circuit [1]. A VPN is an IPsec tunnel over the internet with gateway throughput up to 10 Gbps on VpnGw5AZ [16].
> - There are three resiliency models: standard (one circuit, one peering location), high (ExpressRoute Metro, one circuit across two sites in one city) and maximum (two circuits in two peering locations) [2][3].
> - ExpressRoute Metro offers better resiliency "at the same cost as a standard Circuit" [3]. In some locations Microsoft no longer lets you create standard resiliency circuits at all [2].
> - ExpressRoute plus VPN works only active-passive. Azure prefers ExpressRoute for the same prefix, but a more specific prefix over VPN wins, and that is where most failover designs break [7][8].
> - ExpressRoute traffic is not encrypted by default. MACsec needs ExpressRoute Direct; IPsec over private peering works with any circuit [9].
> - A 1 Gbps Standard metered circuit lists at USD 436 per month plus USD 0.025 per GB outbound, before gateway and provider costs (Microsoft retail prices, Zone 1, as of December 2026) [17].

> **About this unit:** This is unit 13 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [network topology with Virtual WAN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-virtual-wan/). This unit decides how your on-premises network reaches that topology. The next unit covers [Private Link and private endpoints](https://www.m365.fm/learn/course/azure-architecture-professional/azure-private-link-private-endpoints/).

## ExpressRoute vs VPN: the decision in one table

The video for this unit, "Azure ExpressRoute Explained: Private Connection vs VPN", uses a highway picture: the VPN is an armored car on the public road, ExpressRoute is a private lane. That picture holds. The table below adds the numbers an architect needs.

| Criterion | Site-to-site VPN (VPN Gateway) | ExpressRoute |
|---|---|---|
| Path | IPsec tunnel over the public internet [16] | Private connection through a provider or directly at a peering location; does not use the public internet [1] |
| Bandwidth | Aggregate gateway benchmark from 650 Mbps (VpnGw1AZ) to 10 Gbps (VpnGw5AZ), shared by all tunnels [16] | Provider circuits 50 Mbps to 10 Gbps; ExpressRoute Direct ports of 10, 100 or 400 Gbps [1][5] |
| Latency | Varies with internet routing | Consistent; Microsoft names "consistent latencies" as a core benefit [1] |
| Encryption | Built in (IPsec) | Not by default; add MACsec (Direct only) or IPsec [9] |
| Redundancy | Active-standby or active-active gateway instances | Two links per circuit; site diversity only with Metro or a second circuit [1][2] |
| Lead time | Hours | Days to weeks, because the provider must provision the physical side [13] |
| Microsoft 365 traffic | Over the internet, as designed | Possible over Microsoft peering, but Microsoft recommends ExpressRoute for Microsoft 365 only in specific scenarios [10] |
| Typical role | Branches, test, backup path | Production data center connectivity, large data transfers, regulated workloads |

The video's points on cost, setup time and use cases still hold. Three numbers in it need correction. It says the largest VPN gateway SKU tops out at about 1.25 Gbps. That is the VpnGw3 (Generation1) benchmark; VpnGw5AZ now lists 10 Gbps aggregate [16]. It also says ExpressRoute goes up to 100 Gbps. ExpressRoute Direct now offers 400 Gbps ports in limited locations, with enrollment [5]. The video also quotes a 99.9 percent availability guarantee. Microsoft's own training module names a minimum of 99.95 percent for dedicated ExpressRoute connections [20]; check the current SLA document before you put a number in a design.

Microsoft's own landing zone guidance takes a clear position: "Use ExpressRoute as the primary connectivity channel for connecting an on-premises network to Azure", with VPNs "as a source of backup connectivity", and VPN gateways for branches or remote locations [14]. That is the default this article builds on. How to build a VPN gateway, choose its SKU and set up point-to-site access is covered in the Azure Administration course unit on [VPN Gateway and Bastion](https://www.m365.fm/learn/course/azure-administration-professional/azure-vpn-gateway-bastion/).

## The ExpressRoute building blocks you have to decide

An ExpressRoute design has five decisions. Each one has a cost and a resiliency consequence.

### 1. Peering location, not Azure region

An ExpressRoute circuit lands at a **peering location**, a colocation facility with Microsoft Enterprise Edge (MSEE) routers [3]. That is not an Azure region. A Standard circuit at a peering location reaches all Azure regions in the same geopolitical region: connect in Amsterdam and you reach North and West Europe [1]. Resiliency depends on how many peering locations you use, not on how many regions you reach.

Choose peering locations by three criteria:

1. **Distance to your data center** (latency and provider last-mile cost).
2. **Provider availability.** Not every provider is active at every location. Microsoft's Metro list marks several providers as "available in the future"; circuit creation fails until they are active [3].
3. **Diversity.** For maximum resiliency you need a second peering location, ideally reached through a different provider or physical path [2].

### 2. Private peering and Microsoft peering

A circuit can carry two independent peerings, each a pair of BGP sessions [11]:

- **Private peering** connects to your virtual networks. This is where almost all enterprise traffic flows.
- **Microsoft peering** connects to Microsoft public services, such as Azure public endpoints and Microsoft 365. Circuits configured since August 1, 2017 advertise no prefixes until you attach a route filter [10].

Be careful with Microsoft 365 over Microsoft peering. Microsoft says Microsoft 365 "was created to be accessed securely and reliably via the Internet" and recommends ExpressRoute for it only in specific scenarios; it also requires the Premium add-on and authorization [10]. The video lists Microsoft 365 as a normal use of Microsoft peering. For most organizations, keep Microsoft 365 on optimized internet breakout and use ExpressRoute private peering for Azure workloads. For PaaS services, the modern pattern is private peering plus private endpoints, which the next unit covers.

### 3. Provider circuit or ExpressRoute Direct

| | Provider circuit | ExpressRoute Direct |
|---|---|---|
| Physical connection | Provider runs the last mile and the cross-connect | You connect your routers directly to Microsoft at the peering location [5] |
| Bandwidth | 50 Mbps to 10 Gbps per circuit [11] | Dual 10, 100 or 400 Gbps ports; you carve circuits from the port capacity [5] |
| Encryption option | IPsec only | MACsec on the physical link plus IPsec [9] |
| Who manages layers | Provider | You, "full management of all layers" [5] |
| Onboarding | Order from provider | Register the `AllowExpressRoutePorts` feature and request ports [5] |

The video says ExpressRoute through a provider is the right choice for most companies, and that is a fair rule of thumb. Direct pays off when you need more than 10 Gbps, physical isolation for regulated industries, or many circuits for different business units on one port pair [5][14]. The landing zone guidance puts the threshold the same way: use Direct "for scenarios that require bandwidth higher than 10 Gbps or dedicated 10/100-Gbps ports" [14].

### 4. Circuit SKU and billing model

| SKU | Reach | Data billing |
|---|---|---|
| Local | One or two Azure regions in or near the same metro as the peering location [10] | Unlimited only; egress included in the port charge [1][15] |
| Standard | All regions in the geopolitical region [1] | Metered or unlimited |
| Premium (add-on) | All regions worldwide, except national clouds; higher route and VNet link limits [1] | Metered or unlimited, plus a higher circuit fee [15] |

Two rules matter for later changes. You can upgrade from Standard to Premium and from metered to unlimited, but Microsoft does not support a change from unlimited back to metered [11]. Start with metered unless you know your egress volume. Also note that Global Reach, which links two of your on-premises sites through their circuits, needs Premium circuits when the sites are in different geopolitical regions and is billed separately [12].

### 5. Gateway SKU and FastPath

The ExpressRoute virtual network gateway sits in the hub's GatewaySubnet and exchanges routes over BGP. Its SKU limits throughput, not the circuit:

| Gateway SKU | Throughput (estimate) | Max circuit connections | FastPath |
|---|---|---|---|
| ErGw1Az | 1,000 Mbps | 4 | No |
| ErGw2Az | 2,000 Mbps | 8 | No |
| ErGw3Az | 10,000 Mbps | 16 | Yes |
| ErGwScale | 1,000 Mbps per scale unit | 4 to 16, by scale units | Yes, from 10 scale units |

Source: Microsoft's gateway page and its performance table [4]. The video names the older Standard, High Performance and Ultra Performance SKUs. Plan with the availability zone (Az) SKUs or ErGwScale; Microsoft recommends zone-redundant gateways and offers a guided migration from non-zone SKUs [2][4].

Size the gateway on three numbers, not only bandwidth: the count of VMs and private endpoints that talk through it (2,000 for ErGw1Az, 11,000 for ErGw3Az), the flow count and the routes learned [4]. Private endpoints count toward the VM limit [4]. Use a /27 GatewaySubnet or larger, and /26 if you plan for 16 circuits [4].

**FastPath** sends traffic from on-premises straight to VMs and bypasses the gateway in the data path [6]. The landing zone guidance recommends it when you need low latency or more than 10 Gbps [14]. Check the feature table first: on provider circuits FastPath works for the hub VNet over IPv4 only; VNet peering, UDRs and Private Link (limited GA) over FastPath need ExpressRoute Direct [6]. That matters in hub-and-spoke designs, where most workloads sit in spokes. The FastPath page allows Azure DNS Private Resolver in the hub but not in spokes, while the resolver overview still lists FastPath as unsupported [6][18].

## Resiliency models: standard, high and maximum

This is the most important design decision in this unit, and the part the video gets right. Every circuit already has two links to two MSEE routers. That protects against a failed port or fiber, not against the loss of a whole peering location: a fire, a power cut or a construction crew cutting the main fiber [2][3].

| Model | Design | Protects against | Microsoft's position |
|---|---|---|---|
| Standard | One circuit, two links at one peering location ("single-homed") [2] | Link or router failure | "Least resilient"; not recommended for production [2] |
| High (ExpressRoute Metro) | One circuit split across two peering sites in the same metro [2][3] | Loss of one site in the city | Same cost as a standard circuit [3] |
| Maximum | Two circuits at two different peering locations [2] | Loss of a whole peering location, and with different metros, a metro event | Recommended for business and mission critical workloads [2] |

Three details change real designs:

1. **Standard is being phased out where Metro exists.** Microsoft states that users "will not be able to deploy standard resiliency ExpressRoute Circuits in some locations" where the provider supports high resiliency or Metro [2]. Check the Metro list for your city. In Europe it includes Amsterdam, Frankfurt, London, Paris, Zurich and others, each with its paired facilities [3].
2. **Maximum resiliency is only real if routes are advertised over both circuits.** Microsoft asks you to verify that on-premises routes reach Azure over both circuits and offers an "Evaluate ExpressRoute circuit resiliency" test [2].
3. **Resiliency is end to end.** Redundant circuits do not help if both terminate on one on-premises router or one provider path. Microsoft lists physical layer diversity, active-active operation of both links and BFD on your edge routers as recommendations [2].

Do not forget the Azure side. Deploy zone-redundant ExpressRoute gateways, and for disaster recovery plan gateways in a second region with circuits in multiple peering locations [2]. The landing zone guidance is blunt: "Don't explicitly use ExpressRoute circuits from a single peering location" [14]. The course unit on [SLAs, resilience and chaos testing](https://www.m365.fm/learn/course/azure-architecture-professional/azure-sla-resilience-chaos/) shows how to turn such a design into a measurable target.

### Traffic engineering with two circuits

With two circuits you have parallel paths. If stateful firewalls or NAT sit in the path, asymmetric routing can drop traffic, and load balancing across geo-redundant paths gives "inconsistent network performance" [19]. Pick one primary path per prefix and steer it:

- **From Azure to on-premises:** set a higher **connection weight** on the connection to the preferred circuit (the default is 0), or advertise routes with a longer AS path (AS path prepend) over the less preferred circuit [19].
- **From on-premises to Azure:** set BGP local preference on your edge routers [14][19].

## ExpressRoute plus VPN failover: how it really behaves

The video recommends a VPN as a cheaper failover for ExpressRoute, and so does Microsoft's Well-Architected guidance for ExpressRoute [15]. It works, but only if you understand four rules.

**Rule 1: It is active-passive only.** Unlike two ExpressRoute circuits, the ExpressRoute and VPN combination "can only" run active-passive [7]. Microsoft warns that a passive path "would often fail alongside the primary" because nobody maintains it [7].

**Rule 2: Equal prefixes prefer ExpressRoute; longer prefixes win.** "When a given route is advertised through both ExpressRoute and VPN, Azure will prefer routing over ExpressRoute" [7]. But Azure uses the longest prefix match first [8]. If your firewall advertises 10.1.11.0/25 over the VPN and your core router advertises 10.1.0.0/16 over ExpressRoute, Azure sends that /25 over the VPN, every day. Advertise the same prefixes, or less specific ones, over the VPN.

**Rule 3: Fix the on-premises side too.** Azure's preference only covers traffic from Azure. For traffic from on-premises, raise BGP local preference on routes learned over ExpressRoute; Microsoft's example sets 150 against a default of 100 [7].

**Rule 4: Only private peering fails over.** The VPN backup covers virtual networks on private peering. "There's no VPN-based failover solution for services accessible through Azure Microsoft peering" [8].

The coexistence configuration has its own requirements [8]:

- Route-based VPN gateway only, and not the Basic SKU.
- GatewaySubnet /27 or larger.
- For transit routing between ExpressRoute and VPN, keep the VPN gateway ASN at 65515 and use Azure Route Server.

Now the limit that the video does not mention: Microsoft states that a site-to-site VPN as backup "is not recommended when dealing with latency-sensitive, mission-critical, or bandwidth-intensive workloads"; use ExpressRoute multi-site resiliency instead [2][7]. Do the math. If your 2 Gbps circuit fails and the VPN gateway delivers 1.25 Gbps aggregate over the internet, the failover path carries the load for a file share, not for a database replication stream. Size the VPN gateway for the traffic you must keep running in failover, and document which traffic you will shed.

## Encryption: private is not encrypted

The video says correctly that ExpressRoute gives you a private path, not encryption. Microsoft says it plainly: "By default, traffic over an ExpressRoute connection isn't encrypted" [9]. If your compliance team requires encryption in transit on the network layer, you have two tools:

| Option | Layer | Works with | Notes |
|---|---|---|---|
| MACsec | Layer 2, physical link to Microsoft | ExpressRoute Direct only | You bring the key and store it in Key Vault; key changes interrupt traffic, so use a maintenance window and change one link at a time [9] |
| IPsec over private peering | Layer 3, end to end to your VNet | Any circuit | Uses an Azure VPN gateway (or Virtual WAN) over the circuit; throughput is then limited by the VPN gateway [9] |

MACsec and IPsec can run together [9]. If TLS at the application layer satisfies your regulators, record that decision instead of buying IPsec capacity.

## What it costs (as of December 2026)

Retail prices from the Azure Retail Prices API, queried December 8, 2026, in USD, for ExpressRoute Zone 1 (which includes Europe and North America) and gateways in West Europe [17]. Monthly gateway values use 730 hours. Provider fees, cross-connects and last-mile circuits come on top and often exceed the Azure charge, as the video points out.

| Item | Retail price |
|---|---|
| Circuit 50 Mbps Standard, metered | USD 55 per month |
| Circuit 1 Gbps Standard, metered | USD 436 per month |
| Circuit 1 Gbps Premium, metered | USD 1,186 per month |
| Circuit 1 Gbps Standard, unlimited | USD 5,700 per month |
| Circuit 1 Gbps Local (unlimited only) | USD 1,200 per month |
| Circuit 10 Gbps Standard, metered | USD 3,400 per month |
| Circuit 10 Gbps Local | USD 5,500 per month |
| Outbound data on metered circuits | USD 0.025 per GB |
| Gateway ErGw1AZ / ErGw2AZ / ErGw3AZ | USD 0.361 / 0.632 / 2.151 per hour (about 264 / 461 / 1,570 per month) |
| Gateway ErGwScale | USD 0.21 per scale unit per hour |
| VPN gateway VpnGw1AZ / VpnGw2AZ | USD 0.21 / 0.54 per hour (about 153 / 394 per month) |

How to read the table:

1. **Metered versus unlimited at 1 Gbps.** The gap is USD 5,264 per month. At USD 0.025 per GB that buys about 210 TB of outbound data per month. Only very heavy egress justifies unlimited, and you cannot switch back [11].
2. **Local is the egress bargain.** If your workloads sit in the region next to the peering location, Local at USD 1,200 includes all data transfer [1][17]. It cannot reach other regions, and Global Reach is not available on Local [10].
3. **Maximum resiliency doubles the circuit line.** Two 1 Gbps metered circuits cost USD 872 per month in Azure charges, plus two provider contracts. Metro gives site diversity in one city for the price of one circuit [3].

The course unit on [FinOps and Azure cost management](https://www.m365.fm/learn/course/azure-architecture-professional/finops-azure-cost-management/) shows how to tag and allocate these shared network costs to the workloads that use them.

## A decision path for architects

Work through these questions in order. Stop at the first clear answer.

1. **Is the traffic Microsoft 365 or SaaS?** Keep it on the internet with local breakout. ExpressRoute is not the default for Microsoft 365 [10].
2. **Is it a branch, a test environment or a small site?** Site-to-site VPN, or Virtual WAN for many branches [14].
3. **Do you need more than about 1 to 2 Gbps sustained, consistent latency, or a path that avoids the internet for compliance?** ExpressRoute.
4. **Is the workload business critical?** Maximum resiliency (two peering locations). If budget forces one circuit, use Metro where available, never single-homed [2][3].
5. **Do you need more than 10 Gbps or physical isolation?** ExpressRoute Direct [5][14].
6. **Do regulators require encryption on the network layer?** Add IPsec over private peering, or MACsec with Direct [9].
7. **Is a VPN backup enough?** Only for workloads that tolerate lower bandwidth and higher latency during failover [7].

Write each answer into an architecture decision record. The [landing zone design unit](https://www.m365.fm/learn/course/azure-architecture-professional/azure-landing-zone-design/) shows where the connectivity subscription lives.

## Worked example 1: a manufacturer with two data centers

**Situation.** A manufacturer with 3,000 employees runs ERP and MES systems in two data centers in Frankfurt and Munich. It moves SAP and its data platform to Germany West Central. Requirements: 2 Gbps sustained, no internet path for production data, failover within minutes, and audit evidence of the design.

**Design.**

1. **Circuits.** Two 2 Gbps Standard metered circuits, one through Frankfurt Metro and one through a second peering location, from two different providers. Frankfurt alone with Metro would cover a site failure in the city; the second location covers a metro-wide event [2][3].
2. **Gateways.** ErGw2Az matches 2 Gbps exactly and leaves no headroom. The team also counts what talks through the gateway: 1,800 VMs and 600 private endpoints exceed the 2,000 estimate for ErGw1Az [4]. They choose ErGwScale with a minimum of 4 scale units (about 4 Gbps and 8,000 resources), zone-redundant, in the hub. A second hub in a paired region gets its own gateway for disaster recovery [2].
3. **Routing.** Connection weight 100 on the Frankfurt circuit connection; on-premises, local preference 150 for routes learned from Frankfurt [7][19]. The Munich circuit is warm standby for the same prefixes.
4. **No VPN backup.** The data replication streams are bandwidth heavy, so Microsoft's guidance argues against a VPN as the failover path [7]. A small VpnGw1AZ connects two sales offices instead.
5. **Encryption.** Application traffic uses TLS. The compliance team signs off on TLS plus a private path, so no IPsec overlay is needed [9].
6. **Monitoring.** Network Insights for circuit availability and drops, Service Health alerts for circuit maintenance and Connection Monitor tests from both data centers [2].

**Result.** The Azure circuit charges are higher than the USD 872 per month that two 1 Gbps metered circuits would cost, and gateways and two provider contracts come on top. The team documents why a single Metro circuit was not enough: the business impact analysis requires survival of a full city outage.

## Worked example 2: a 400-person company that starts with VPN

**Situation.** A professional services firm with 400 people moves file servers and a line-of-business app to Azure. Peak traffic is 300 Mbps. Budget is tight.

**Design.**

1. Start with a zone-redundant VpnGw2AZ in active-active mode with two tunnels to two firewalls [16]. About USD 394 per month for the gateway [17].
2. Reserve a /27 GatewaySubnet now, so an ExpressRoute gateway can coexist later without re-addressing [8].
3. Define the trigger for ExpressRoute in writing: sustained use above 60 percent of tunnel throughput, a latency-sensitive workload, or a compliance requirement for a non-internet path.
4. When the trigger fires, add a 200 Mbps or 500 Mbps Metro circuit and keep the VPN as active-passive backup with identical prefixes [3][7].

## Common mistakes

| Mistake | Consequence | Fix |
|---|---|---|
| One circuit at one peering location for production | A single facility outage cuts all hybrid traffic | Metro at minimum, two locations for critical workloads [2][14] |
| Both circuits on one on-premises router or one provider path | Redundancy only on paper | Physical diversity end to end [2] |
| More specific prefixes advertised over the VPN | Production traffic silently uses the backup tunnel | Same or less specific prefixes over VPN [7][8] |
| Passive VPN never tested | It fails together with ExpressRoute | Scheduled failover tests [7] |
| Gateway sized on bandwidth only | Packet drops when VM and endpoint counts grow | Size on resources, flows and routes too [4] |
| Unlimited data chosen "to be safe" | High fixed cost, no way back to metered | Start metered, review egress monthly [11] |
| Assuming ExpressRoute is encrypted | Audit finding | IPsec overlay or MACsec, or a documented TLS decision [9] |
| Ordering the circuit when the migration starts | Weeks of delay while the provider provisions | Order early; the provider must reach "Provisioned" before peering works [13] |

## Limits to know (as of December 2026)

- Provider circuits: 50 Mbps to 10 Gbps. Direct: 10, 100 or 400 Gbps ports; 400 Gbps only in limited locations and with enrollment [5][11].
- A maximum of four circuits from the same peering location can connect to the same virtual network [4].
- Routes: up to 1,000 routes advertised by the gateway; keep total routes below 11,000 [4]. Premium raises private peering route limits from 4,000 to 10,000 [1].
- ExpressRoute gateways support a maximum TCP and UDP packet size of 1,400 bytes and no fragmented packets; FastPath is the workaround if fragmentation is required [4].
- Coexistence: route-based VPN gateway, no Basic SKU, GatewaySubnet /27 or larger [8].

## FAQ

### Is ExpressRoute faster than a VPN?

Usually, yes. ExpressRoute avoids the public internet and gives more consistent latency [1]. Raw throughput depends on the circuit and the gateway: an ErGw1Az gateway caps at about 1 Gbps even on a 10 Gbps circuit [4]. A VpnGw5AZ gateway can reach 10 Gbps aggregate, but over internet paths with variable latency [16].

### Can I use a VPN as a backup for ExpressRoute?

Yes, for private peering, in active-passive mode. Azure prefers ExpressRoute for identical prefixes, but the longest prefix wins, so advertise the same prefixes over both [7][8]. Microsoft does not recommend VPN backup for latency-sensitive, mission-critical or bandwidth-intensive workloads [7].

### What is ExpressRoute Metro?

Metro is the high resiliency model: one circuit with its two links at two different peering sites in the same city. It costs the same as a standard circuit [3]. In some locations Microsoft no longer allows new standard resiliency circuits where Metro is available [2].

### Is ExpressRoute traffic encrypted?

No, not by default [9]. Use MACsec on ExpressRoute Direct ports, IPsec over private peering on any circuit, or rely on TLS at the application layer if your policy allows it.

### How much does ExpressRoute cost per month?

As of December 2026, Microsoft lists a 1 Gbps Standard metered circuit at USD 436 per month plus USD 0.025 per GB outbound in Zone 1, and an ErGw1AZ gateway at USD 0.361 per hour [17]. Provider fees come on top.

## Conclusion and next steps

ExpressRoute versus VPN is rarely an either-or decision. Most enterprises run ExpressRoute for data center connectivity and VPN for branches and as a limited backup. The decisions that make or break the design are the resiliency model, the gateway size, the routing policy across parallel paths and the honest cost of each choice.

Next steps:

1. List the workloads that will cross the hybrid link and their bandwidth, latency and compliance needs.
2. Pick a resiliency model per workload class and check Metro availability in your city.
3. Size the gateway on resources, flows and routes, not only on megabits.
4. Write the routing policy for parallel paths (weights, local preference, prefixes).
5. Decide the encryption position with your compliance team and record it.

Continue with [unit 14 on Private Link and private endpoints](https://www.m365.fm/learn/course/azure-architecture-professional/azure-private-link-private-endpoints/), which makes PaaS services reachable over the private path you just designed. Look back at [unit 12 on Virtual WAN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-virtual-wan/) if many branches are part of your picture, and at [Azure Backup, Site Recovery and BCDR](https://www.m365.fm/learn/course/azure-architecture-professional/azure-backup-site-recovery-bcdr/) for the recovery targets your connectivity must support. Glossary entries on m365.fm: [Azure ExpressRoute](https://www.m365.fm/entity/azure-expressroute/), [ExpressRoute peering](https://www.m365.fm/entity/expressroute-peering/), [Azure VPN Gateway](https://www.m365.fm/entity/azure-vpn-gateway/), [hub-and-spoke network topology](https://www.m365.fm/entity/hub-and-spoke-network-topology/) and [Azure Network Watcher](https://www.m365.fm/entity/azure-network-watcher/). The full course is on the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read through their published source files in the MicrosoftDocs repositories on GitHub where learn.microsoft.com could not be fetched directly. "Last updated" dates as shown in the page metadata.

1. What is Azure ExpressRoute? (last updated August 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-introduction (S)
2. Design and architect Azure ExpressRoute for resiliency (last updated March 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/design-architecture-for-resiliency (S)
3. About ExpressRoute Metro (last updated August 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/metro (S)
4. About ExpressRoute virtual network gateways (last updated September 5, 2026; includes the gateway performance table). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-virtual-network-gateways (S)
5. About ExpressRoute Direct (last updated March 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-erdirect-about (S)
6. Azure ExpressRoute FastPath: features, availability and limitations (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/about-fastpath (S)
7. Using S2S VPN as a backup for ExpressRoute private peering (last updated March 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/use-s2s-vpn-as-backup-for-expressroute-privatepeering (S)
8. Configure ExpressRoute and site-to-site coexisting connections (last updated January 31, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-howto-coexist-resource-manager (S)
9. About encryption for Azure ExpressRoute (last updated January 31, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption (S)
10. ExpressRoute FAQ (last updated March 31, 2026; includes the Microsoft 365 note). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-faqs (S)
11. ExpressRoute circuits and peering (last updated August 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-circuit-peerings (S)
12. ExpressRoute Global Reach (last updated June 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-global-reach (S)
13. ExpressRoute workflows for circuit provisioning and circuit states (last updated January 31, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-workflows (S)
14. Connectivity to Azure, Cloud Adoption Framework (last updated March 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/connectivity-to-azure (S)
15. Architecture best practices for Azure ExpressRoute, Well-Architected Framework service guide (last updated November 21, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/service-guides/azure-expressroute (S)
16. About VPN Gateway SKUs (last updated June 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/vpn-gateway/about-gateway-skus (S)
17. Azure Retail Prices API, queries for ExpressRoute (Zone 1 circuits, West Europe gateways) and VPN Gateway (West Europe), December 8, 2026. Microsoft. https://prices.azure.com/api/retail/prices (S)
18. What is Azure DNS Private Resolver? (last updated June 22, 2026; FastPath restriction). Microsoft Learn. https://learn.microsoft.com/en-us/azure/dns/dns-private-resolver-overview (S)
19. Designing for disaster recovery with ExpressRoute private peering (last updated June 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/designing-for-disaster-recovery-with-expressroute-privatepeering (S)
20. What is Azure ExpressRoute? (training module "Introduction to Azure ExpressRoute", SLA statement). Microsoft Learn. https://learn.microsoft.com/en-us/training/modules/intro-to-azure-expressroute/2-what-is-azure-expressroute (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training modules "When to choose Azure ExpressRoute" and "Choose a hybrid network architecture", Tech Community "Azure VPN Gateway vs ExpressRoute quick comparison", dev.to "Azure VPN Gateway vs ExpressRoute".

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 13 "ExpressRoute or VPN?". Video: kOVUNf95TpQ "Azure ExpressRoute Explained: Private Connection vs VPN" (English summary and chapters read; German transcript read in full).
- Video statements flagged in the text: VPN maximum "about 1.25 Gbps" (outdated, VpnGw5AZ 10 Gbps [16]); ExpressRoute "up to 100 Gbps" (Direct now 400 Gbps ports [5]); "99.9 percent availability" (Microsoft training material states a minimum of 99.95 percent for dedicated connections [20]); gateway SKU names Standard/High/Ultra Performance (legacy; Az SKUs and ErGwScale current [4]); Microsoft 365 over Microsoft peering presented as normal use (Microsoft recommends it only in specific scenarios [10]). Correct and reused: three resiliency levels, VPN as cheaper failover, provider versus Direct, MACsec on Direct, two-step provisioning with service key.
- Boundaries: VPN Gateway SKUs in depth, point-to-site, Bastion and setup steps are in the Azure Administration Professional unit "VPN Gateway and Bastion" and only linked. Virtual WAN (unit 12) and Private Link (unit 14) only linked.
- Prices: Azure Retail Prices API via WebFetch (curl to prices.azure.com returned no response). ExpressRoute circuit prices from location "Zone 1"; gateway and VPN prices from West Europe. Monthly values computed with 730 hours. Break-even (about 210 TB) is our calculation.
- Our recommendation, not from a source: the seven-step decision path, the 60 percent trigger in worked example 2, both worked examples (illustrative), the sizing of the failover VPN.
- Volatile: Metro locations and providers, 400 Gbps Direct availability, standard resiliency restrictions, prices, FastPath feature matrix. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the video summary and German transcript of kOVUNf95TpQ and 19 sources opened today (18 Microsoft Learn pages, mostly through their MicrosoftDocs GitHub source files, plus the Azure Retail Prices API). No pre-written source article existed for this course.
- Internal links: course page (3x), units 12 (previous), 14 (next), 2, 5, 9, 10 of this course (slugs from `artikel-slugs.txt`, written in parallel); Azure Administration Professional unit "VPN Gateway and Bastion" (exists in repo); entities azure-expressroute, expressroute-peering, azure-vpn-gateway, hub-and-spoke-network-topology, azure-network-watcher, mirko-peters (verified in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,549.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Checked against current sources: ExpressRoute gateway SKUs and limits (ERGw1Az 1,000 / ERGw2Az 2,000 / ErGw3Az 10,000 Mbps, ErGwScale 1,000 Mbps per unit, VM/route limits, 1,400-byte packets) [4]; VPN SKU throughputs [16]; Metro "same cost", standard resiliency restrictions and VPN-backup warning [2][3][7]; FastPath matrix [6]; Local, Premium route limits [1][10]; all circuit, gateway and VPN prices re-queried in the Azure Retail Prices API (Zone 1 / West Europe), unchanged [17].
- Corrected: video SLA "99.9 percent" now contrasted with Microsoft's stated minimum of 99.95 percent for dedicated connections (Learn training module, new source [20]); "Two numbers" changed to "Three numbers" accordingly. The 1.25 Gbps VPN figure is now attributed to VpnGw3 (Generation1), not "old VpnGw2". DNS Private Resolver and FastPath: the FastPath page (June 2026) allows a resolver in the hub but not in spokes, while the resolver overview still says unsupported; sentence now states both [6][18].
- Open: the SLA document itself was not readable; recheck the current SLA for Metro and maximum resiliency.
- Word count (`wc -w`, H1 to end of conclusion): 4,563.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer before the first H2; keyword in H1, intro and two H2s; FAQ 5 questions; course page 2x; previous (unit 12) and next (unit 14) links correct.
- Meta title count corrected (53 characters, not 51).
- Expert: worked example 1 no longer picks ErGw2Az for 2 Gbps sustained (zero headroom); now ErGwScale with at least 4 scale units, about 4 Gbps and 8,000 resources [4]. Private Link over FastPath marked "limited GA" [6].
- FastPath and DNS Private Resolver sentence now worded identically to unit 14 [6][18].
- No em dashes, no exam codes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,574.
