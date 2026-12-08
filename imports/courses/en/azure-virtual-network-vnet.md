# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Virtual Network (VNet): Subnets, Peering and DNS (54 characters) |
| Meta description | Plan an Azure virtual network: address space, subnets, NSGs, routing, peering and Azure DNS zones, with the 2026 outbound access change. (136 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-network-vnet/` |
| Main keyword | Azure virtual network |
| Search intent | Informational with a practical follow-up: "What is an Azure virtual network, how do I plan address space and subnets, and how do peering and DNS work?" Audience: Azure admins who deploy VMs and services and need a network that will still work in two years |
| Secondary keywords | Azure VNet, Azure subnet reserved IP addresses, VNet peering, hub and spoke Azure, network security group rules, user-defined routes, Azure private DNS zone, autoregistration, Azure DNS delegation, alias record, default outbound access retirement |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,518 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Azure virtual network VNet subnets peering DNS explained guide". Page one is dominated by Microsoft Learn (the VNet FAQ, the training module "Introduction to Azure virtual networks", the fundamentals module on virtual networking), plus the Azure China design guide, book excerpts from Manning, Microsoft Press and Packt, and community notes.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn VNet FAQ | precise answers, current | a question list, no planning order |
| Learn training module "Introduction to Azure virtual networks" | structured, covers DNS and peering | training style, no worked address plan, little on 2026 changes |
| Book excerpts (Manning, Microsoft Press, Packt) | step-by-step labs | often older; some still show Basic public IPs and default internet access |
| Community notes | short summaries | no sources, no limits |

**Gaps this article fills:** One article that goes from address plan to DNS in the order an admin actually builds it, with a worked /16 plan, the subnet math including the five reserved addresses, NSG default rules, route selection, peering rules and cost, and Azure DNS (public zones, private zones, autoregistration, alias records, Private Resolver). It also flags two 2025/2026 changes many guides miss: Basic public IPs are retired and new VNets now default to private subnets. Load balancing is unit 13 and VPN Gateway and Bastion are unit 14, so they are only mentioned.

---

# Azure Virtual Network (VNet) Explained: Address Space, Subnets, Peering and DNS

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** An Azure virtual network (VNet) is your private network in one Azure region and one subscription. You give it a private address space, split it into subnets, filter traffic with network security groups, steer it with route tables, and connect VNets with peering [1][2][9]. Names are resolved by Azure DNS: private DNS zones for names inside your VNets, public zones for your internet domains [10][11]. Plan the address space first, because overlaps block peering and hybrid connections later [2][3].

> **Key takeaways**
> - A VNet lives in one region and one subscription and spans availability zones. Connect regions with peering [2][3].
> - Azure reserves five addresses in every subnet. A /24 gives you 251 usable addresses, the smallest subnet is /29 [3].
> - Since September 30, 2025, Basic public IPs are retired. Standard public IPs are always static [6].
> - For the API released after March 31, 2026, new VNets use private subnets by default. VMs need an explicit outbound method such as a NAT gateway to reach the internet [5].
> - Peering is not transitive, is free to create, and charges for data transfer [3]. Hub-and-spoke solves the transit problem.
> - Private DNS zones are global resources. A VNet can be linked to only one zone with autoregistration enabled, and autoregistration works only for VMs [11][12].

> **About this unit:** This is unit 12 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers the network every Azure workload sits in: VNets, subnets, peering and Azure DNS zones. The previous unit covered [hybrid with Azure Arc and Azure Local](https://www.m365.fm/learn/course/azure-administration-professional/azure-arc-azure-local/); the next one compares [Load Balancer and Application Gateway](https://www.m365.fm/learn/course/azure-administration-professional/azure-load-balancer-vs-application-gateway/).

## Azure virtual network building blocks at a glance

The first video in this unit, "Azure Virtual Network (VNet) Explained for Beginners", uses a building analogy: the VNet is the plot, subnets are the rooms, NSGs are the door staff, route tables are the navigation system and peering is the road between buildings. That picture holds. Here are the parts with their scope:

| Building block | What it does | Scope |
|---|---|---|
| Virtual network | Private network with your own address space | One region, one subscription [2] |
| Address space | One or more CIDR blocks the VNet may use | Per VNet; can be changed later [3] |
| Subnet | Part of the address space where you deploy resources | Per VNet |
| Network security group (NSG) | Allow or deny rules for traffic | Associated with subnets or NICs [7] |
| Route table | User-defined routes that override system routes | Associated with subnets [8] |
| Peering | Private connection between two VNets | Same or different regions and subscriptions [3][9] |
| Private DNS zone | Name resolution inside linked VNets | Global resource [11] |
| Public IP | Internet-facing address for a resource | Regional; Standard SKU [6] |

Microsoft's best practices are short and worth printing [2]:

- "Ensure address spaces don't overlap" with your other network ranges.
- "Your subnets shouldn't cover the entire address space of the virtual network. Plan ahead and reserve some address space for the future."
- "Use a few large virtual networks instead of multiple small ones to reduce management overhead."
- "Secure your virtual networks by assigning Network Security Groups (NSGs) to the subnets beneath them."

## Plan the address space before you deploy anything

### Which ranges to use

Microsoft recommends the private ranges from RFC 1918 [3]:

| Range | CIDR | Typical use |
|---|---|---|
| 10.0.0.0 to 10.255.255.255 | 10.0.0.0/8 | Most enterprise Azure plans |
| 172.16.0.0 to 172.31.255.255 | 172.16.0.0/12 | Often free when 10.x is used on-premises |
| 192.168.0.0 to 192.168.255.255 | 192.168.0.0/16 | Small labs; collides with home routers in VPN scenarios |

Azure also treats the shared address space 100.64.0.0/10 (RFC 6598) as private [3]. Microsoft's concepts page also allows public ranges in a VNet address space [2], but don't use public ranges you don't own: traffic to the real owners of those addresses breaks.

### The overlap rule

The video says it clearly, and it is the most expensive mistake in Azure networking: if your on-premises network uses 10.0.0.0/16 and you give a VNet the same range, the two can never be connected cleanly. Peered VNets also cannot overlap. Get the list of every range in use (on-premises, branch offices, other clouds, partner networks, VPN client pools) before you pick a single CIDR.

A practical approach:

1. Reserve one large block for Azure, for example 10.40.0.0/13, and never use it anywhere else.
2. Give each region a /16 from that block.
3. Give each VNet a /20 to /22 from the regional /16, based on expected size.
4. Record every allocation in one place: a spreadsheet, an IPAM tool or Azure Virtual Network Manager.

### Can you change it later?

Yes, with limits. You "can add, remove, and modify the CIDR blocks that a virtual network uses" [3]. Even peered VNets can be resized "without incurring any downtime on the currently peered address space"; afterwards you must sync the peering, and Microsoft recommends running sync after every resize [9]. Subnets are stricter: you can add, remove, expand or shrink a subnet only "if no VMs or services are deployed in it" [3].

So the video's warning that address space changes are hard is now partly outdated for the VNet itself, but still true for subnets with resources in them.

## Subnets: size them with the reserved addresses in mind

Azure "reserves the first four addresses and the last address, for a total of five IP addresses within each subnet" [3]. For 192.168.1.0/24 these are [3]:

| Address | Reserved for |
|---|---|
| 192.168.1.0 | Network address |
| 192.168.1.1 | Default gateway |
| 192.168.1.2 and .3 | Mapping the Azure DNS IPs into the VNet |
| 192.168.1.255 | Broadcast address |

The smallest IPv4 subnet is /29 and the largest is /2. IPv6 subnets must be exactly /64 [3].

| Prefix | Total addresses | Usable in Azure |
|---|---|---|
| /29 | 8 | 3 |
| /28 | 16 | 11 |
| /27 | 32 | 27 |
| /26 | 64 | 59 |
| /25 | 128 | 123 |
| /24 | 256 | 251 |
| /23 | 512 | 507 |
| /22 | 1,024 | 1,019 |

The video gets this right: "you plan for 256 but get 251". Add the needs of the service you deploy: some services need their own dedicated subnet with a minimum size, and scale sets or AKS nodes consume addresses quickly. Always leave room for growth.

### How to split a VNet into subnets

Segment by function and security level, not by team:

- **Web or front-end tier.** Only this tier receives traffic from load balancers or gateways.
- **Application tier.** Accepts traffic only from the web tier.
- **Data tier.** Accepts traffic only from the application tier.
- **Management.** Jump hosts, build agents, monitoring collectors.
- **Platform subnets.** Gateways, firewalls and Bastion use dedicated subnets; they are covered in [unit 14 on VPN Gateway and Bastion](https://www.m365.fm/learn/course/azure-administration-professional/azure-vpn-gateway-bastion/).

## Outbound internet access changed in 2026

The video says Azure never gives a resource a public IP unless you ask. For inbound access that is right. For outbound access it was not the whole story, and it changed again in 2026.

**Default outbound access.** "When you deploy a virtual machine (VM) in a virtual network without an explicitly defined outbound connectivity method, Azure automatically assigns it an outbound public IP address" [5]. That IP is "owned by Microsoft and can change without notice" [5]. Microsoft recommends against relying on it, for security (it "contradicts Zero Trust principles"), clarity and stability [5].

**The 2026 default.** "For the API version released after March 31, 2026, subnets in new virtual networks have `defaultOutboundAccess` set to `false` by default" [5]. These are private subnets: VMs in them cannot reach public endpoints without an explicit method. "The Azure portal already defaults to private subnets" [5]. Existing VNets are not changed [5].

Explicit outbound methods Microsoft lists [5]:

| Method | Use when |
|---|---|
| NAT gateway on the subnet | Default choice for predictable outbound IPs from many VMs |
| Standard load balancer with outbound rules | VMs are already in a load balancer backend pool |
| Public IP on the VM | A single VM that must be reachable directly; avoid for most workloads |
| UDR to a firewall or network virtual appliance | Central inspection of all internet traffic in a hub |

Admin consequence: if a new VM cannot download updates, reach Windows activation or install an extension, check whether its subnet is private before you open a support case. Plan outbound connectivity as part of the subnet design.

## Public IPs: Standard only, and always static

The video explains static versus dynamic public IPs and suggests dynamic for testing. That is outdated. "On September 30, 2025, Basic SKU public IPs were retired" [6]. The Standard SKU (v1 or v2) uses static allocation only and is "closed to inbound traffic" by default; you open it with an NSG [6]. In regions with availability zones, Standard IPs are zone-redundant by default, and Standard v2 IPs are always zone-redundant [6].

Keep the video's main rule: private by default, public only where something must be reached from the internet. A database or back-end API never needs a public IP. Use a public IP prefix when you need a contiguous block of addresses, for example for partner allow-lists.

## Network security groups: rules, priorities and defaults

An NSG rule has a priority, source and destination, ports, protocol, direction and action [7]. The key mechanics:

- Priority is "a number between 100 and 4096. ... lower numbers have higher priority. Once traffic matches a rule, processing stops" [7].
- Sources and destinations can be IP addresses, CIDR blocks, service tags or application security groups [7].
- Rules are evaluated on the five-tuple: source, source port, destination, destination port, protocol [7].

Every NSG starts with default rules. "You can't remove the default rules, but you can override them by creating rules with higher priorities" [7]:

| Direction | Name | Priority | Effect |
|---|---|---|---|
| Inbound | AllowVNetInBound | 65000 | Allow VirtualNetwork to VirtualNetwork |
| Inbound | AllowAzureLoadBalancerInBound | 65001 | Allow Azure Load Balancer probes |
| Inbound | DenyAllInbound | 65500 | Deny everything else |
| Outbound | AllowVnetOutBound | 65000 | Allow VirtualNetwork to VirtualNetwork |
| Outbound | AllowInternetOutBound | 65001 | Allow to Internet |
| Outbound | DenyAllOutBound | 65500 | Deny everything else |

Note what this means: by default, every subnet in a VNet (and in peered VNets, because they are part of the VirtualNetwork tag) can reach every other subnet. Tier isolation only exists if you write rules for it.

You can associate an NSG with a subnet, a NIC or both. Use subnet NSGs as the standard and NIC NSGs only for exceptions; two layers that disagree are hard to troubleshoot. For SSH (22) or RDP (3389), never allow the Internet tag. Use Bastion or a VPN instead (unit 14).

Azure platform services such as DHCP, DNS and health monitoring use the virtual IPs 168.63.129.16 and 169.254.169.254 [7]. Don't block them with deny-all outbound rules.

## Routing: system routes and user-defined routes

"Azure automatically creates a route table for each subnet within an Azure virtual network and adds system default routes to the table" [8]. These routes let traffic flow within the VNet, to peered VNets and to the internet without any setup. "You can't create system routes, and you can't remove system routes, but you can override some system routes with custom routes" [8].

To override, create a route table with user-defined routes (UDRs) and associate it with subnets [8]. Next hop types for UDRs include [8]:

| Next hop type | Effect |
|---|---|
| Virtual appliance | Send traffic to an IP of a firewall or NVA |
| Virtual network gateway | Send traffic to the VPN gateway |
| Virtual network | Keep traffic inside the VNet |
| Internet | Send traffic to the internet |
| None | Drop the traffic |

**How Azure picks a route.** "Azure selects a route based on the destination IP address by using the longest prefix match algorithm" [8]. Example from Microsoft: with routes for 10.0.0.0/24 and 10.0.0.0/16, traffic to 10.0.1.5 uses the /16 route, because 10.0.1.5 isn't in the /24 [8].

**Typical UDR:** 0.0.0.0/0 with next hop "Virtual appliance" and the private IP of the hub firewall, associated with every spoke subnet. All outbound internet traffic then goes through the firewall. Remember to keep the route for the firewall's own subnet pointing to the internet, or you create a loop.

## VNet peering and hub-and-spoke

VNet peering connects two VNets "making them appear as one for connectivity purposes" [9]. "Traffic between the virtual networks is kept on the Microsoft backbone network. No public internet, gateways, or encryption are required" [9]. Latency between peered VNets in the same region "is the same as the latency within a single virtual network" [9].

Rules every admin should know:

| Rule | Detail |
|---|---|
| Regions | Same region or global peering across regions; not from public Azure to national clouds [3] |
| Subscriptions | Peering works across subscriptions and regions [3] |
| No overlap | Peered address spaces must not overlap |
| Not transitive | "Transitive peering is not supported. You must manually peer VNetA to VNetC" [3] |
| Downtime | None for resources when you create the peering [9] |
| Cost | "There's no charge for creating a virtual network peering connection. Data transfer across peering connections is charged" [3] |
| Gateway transit | A spoke can use the VPN or ExpressRoute gateway in a peered hub; traffic to the gateway incurs peering charges [9] |
| Subnet peering | Peer only selected subnets instead of the whole address space [9] |
| Limit | 650 peerings per VNet [4] |

Each peering has two sides. If a peering shows **Initiated**, "you created only one link"; you need a link from VNet A to B and from B to A before the state becomes **Connected** [3].

### Hub-and-spoke

Because peering is not transitive, large estates use a hub VNet with shared services (firewall, VPN or ExpressRoute gateway, DNS resolver, Bastion) and spokes for workloads. Each spoke peers only with the hub. Spoke-to-spoke traffic goes through the hub firewall, which needs UDRs in the spokes. The video describes this design, and it remains the standard pattern. Larger organizations may move to Azure Virtual WAN; see the Azure Architecture Professional unit on [Azure Virtual WAN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-virtual-wan/).

## Azure DNS: public zones, private zones and resolvers

The second video, "Azure DNS Explained: Zones, Records and Delegation", explains the lookup chain from resolver to root, TLD and authoritative name server. Azure DNS sits at the last step as a managed authoritative host. Microsoft groups Azure DNS into several services [10]:

| Service | Purpose |
|---|---|
| Azure Public DNS | Hosts your internet domains with Azure credentials, APIs and billing |
| Azure Private DNS | Resolves names inside your VNets "without the need to configure a custom DNS solution" |
| Azure DNS Private Resolver | Resolves private zones from on-premises and on-premises names from Azure, without DNS VMs |
| DNS Resolver Policy | Filters and logs DNS queries at the VNet level, with a threat intelligence feed |
| Azure Traffic Manager | DNS-based load balancing across regions |

### Private DNS zones and autoregistration

To resolve a private zone from a VNet, "you must link the virtual network with the zone" [11]. The zone is stored "as a global resource", so you can link it to VNets in different regions [11]. VNets linked to the same zone resolve each other's records even without peering [11].

Autoregistration creates A records for VMs automatically. You enable it with the **Enable auto registration** checkbox when you create the virtual network link [12]. Limits [11][12]:

- "Autoregistration works only for virtual machines." Internal load balancers and other resources need manual records.
- "A specific virtual network can be linked to only one private DNS zone when automatic registration is enabled." Many VNets can link to one zone.
- Autoregistration doesn't create reverse (PTR) records.
- Conditional forwarding needs Azure DNS Private Resolver.

The video's description of auto-registration matches these rules.

**Split-horizon DNS** is supported: a private zone and a public zone can have the same name and return different answers inside the VNet and on the internet [11].

### Public zones and delegation

To host contoso.com in Azure DNS, you create the zone, read the four name servers Azure assigned (for example `ns1-37.azure-dns.com` and its .net, .org and .info partners) and set them as NS records at your registrar [14]. Azure DNS "assigns name servers from a pool each time a zone is created", so copy them from the zone's **Overview** page, not from another zone [14]. You must fully control the domain, including its NS records [14]. Azure DNS hosts zones; buying the domain still happens at a registrar.

### Records you will use

| Record | Use |
|---|---|
| A / AAAA | Name to IPv4 / IPv6 address |
| CNAME | Alias to another name; cannot exist at the zone apex or next to other records of the same name [13] |
| MX | Mail routing |
| TXT | Verification, SPF and other text values |
| SRV | Service location |
| CAA | Which certificate authorities may issue certificates for the domain [13] |
| NS / SOA | Created automatically at the apex [13] |

TTL is set per record set, between 1 and 2,147,483,647 seconds [13]. Wildcard record sets use the name `*` [13].

### Alias records

Alias records let a record set point at an Azure resource instead of a fixed value. An A or AAAA alias can point to a Standard public IP and changes automatically when the IP changes; aliases can also point to Azure Front Door endpoints and to other record sets in the same zone [15]. They help prevent dangling DNS records when a resource is deleted [15]. Because a CNAME can't live at the apex, an alias is how you point `contoso.com` itself at an Azure resource. For new Traffic Manager configurations Microsoft now suggests Traffic Manager linked records instead of aliases [15].

### Hybrid name resolution with Private Resolver

DNS Private Resolver lives in a VNet. Inbound endpoints give on-premises DNS servers an IP to forward Azure private zone queries to; outbound endpoints with forwarding rulesets send queries for on-premises domains from Azure to your DNS servers [16]. Resolution between Azure and on-premises "requires Azure ExpressRoute or a VPN" [16]. Put the resolver in the hub and link its ruleset to the spokes.

### Custom DNS servers in the VNet

You can set custom DNS servers on a VNet, up to 20 [4]. Domain controllers, including Entra Domain Services from [unit 11](https://www.m365.fm/learn/course/azure-administration-professional/azure-arc-azure-local/), need this. VMs pick up DNS changes after a restart or DHCP lease renewal.

## Worked example: an address and DNS plan for one region

**Situation.** A company moves 60 VMs to West Europe: an ERP application (web, app, database), a file server, two domain-joined legacy apps and shared management tools. On-premises uses 10.0.0.0/14 and 192.168.0.0/16. A second region is planned in two years.

**Address plan.**

| VNet | Address space | Subnets |
|---|---|---|
| vnet-hub-weu | 10.40.0.0/22 | Firewall /26, VPN gateway /27, Bastion /26, DNS resolver inbound /28, outbound /28 |
| vnet-erp-weu | 10.40.16.0/20 | web /24, app /24, data /25, private endpoints /25, reserve the rest |
| vnet-shared-weu | 10.40.32.0/21 | management /25, legacy apps /25, Domain Services /27, reserve the rest |
| Future: second region | 10.41.0.0/16 | Not yet used |

No range overlaps on-premises. Each VNet keeps unused space for growth [2].

**Security and routing.**

- NSG on each ERP subnet: web allows 443 from the load balancer and gateway subnet only; app allows its port from web only; data allows SQL from app only. A custom deny rule at priority 4000 blocks other VirtualNetwork traffic, because the default AllowVNetInBound would otherwise allow it [7].
- Route table on all spoke subnets: 0.0.0.0/0 to the hub firewall [8]. The subnets are private, so outbound only works through the firewall [5].

**Peering.** Hub to ERP and hub to shared, with gateway transit from the hub so the spokes use the hub VPN gateway to on-premises [9]. ERP and shared do not peer with each other; traffic between them flows through the firewall.

**DNS.** A private zone `corp.azure.contoso.com` linked to both spokes with autoregistration, and to the hub without it [12]. Private Resolver in the hub forwards `contoso.local` to on-premises DNS, and on-premises DNS forwards `corp.azure.contoso.com` to the inbound endpoint [16]. The public zone `contoso.com` stays at Azure Public DNS with an alias record to the ERP public IP [15].

## Build steps in the portal

1. **Azure portal > Virtual networks > Create.** Choose subscription, resource group, region and name.
2. **IP addresses tab.** Replace the default range with your planned address space and add subnets. Keep private subnets enabled unless you have a reason not to [5].
3. **Network security groups > Create**, add rules, then under **Subnets** associate the NSG.
4. **Route tables > Create**, add routes, then associate subnets.
5. **Virtual network > Peerings > Add.** Configure both directions and gateway transit if you use a hub gateway [9].
6. **Private DNS zones > Create**, then **Virtual network links > Add** for each VNet; tick **Enable auto registration** only for the workload VNet [12].
7. Verify with Network Watcher next hop and effective security rules on a test VM NIC.

For repeatable builds, write the same design in Bicep or Terraform, as covered in [unit 5 on Bicep and ARM templates](https://www.m365.fm/learn/course/azure-administration-professional/azure-bicep-arm-templates/).

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Using 10.0.0.0/16 because it is the default | Overlaps with on-premises or other VNets; peering and VPN fail | Central IP plan before the first VNet [2] |
| Sizing subnets to the exact VM count | No room for scale-out or upgrades | Add the five reserved addresses and growth buffer [3] |
| Expecting VNet A to reach C through B | Traffic fails | Peering is not transitive; use hub-and-spoke with a firewall [3] |
| Relying on default outbound access | Breaks in new private subnets, IP can change | NAT gateway or firewall [5] |
| Assuming the default NSG isolates tiers | All subnets can talk | Explicit allow and deny rules [7] |
| Opening RDP or SSH to the internet | Brute-force attacks | Bastion or VPN (unit 14) |
| Two private zones with autoregistration for one VNet | Not possible | One registration zone per VNet, many resolution links [12] |

## Limits to know (as of December 2026)

Per region per subscription, from the networking limits table [4]:

| Resource | Limit |
|---|---|
| Virtual networks | 1,000 |
| Subnets per VNet | 3,000 |
| Peerings per VNet | 650 |
| Private IP addresses per VNet | 65,536 |
| Total private addresses for a group of peered VNets | 128,000 |
| DNS servers per VNet | 20 |
| NSGs | 5,000 |
| Rules per NSG | 2,000 |

Also: a VNet cannot span regions [3]; multicast, broadcast and GRE are blocked [3]; you cannot reserve a private IP for a VM that doesn't exist yet [3].

## FAQ

### What is an Azure virtual network?

A private network in one Azure region and subscription with your own address space, divided into subnets. Resources in it talk privately, and you control traffic with NSGs, route tables and peering [1][2].

### How many IP addresses does Azure reserve in a subnet?

Five: the first four and the last address. A /24 subnet has 251 usable addresses, and the smallest subnet is /29 [3].

### Is Azure VNet peering transitive?

No. If A peers with B and B with C, A cannot reach C through B. Peer A and C directly or route through a hub firewall [3].

### Does VNet peering cost money?

Creating a peering is free. Data transfer across peerings is charged, including traffic through a gateway in a peered VNet [3][9].

### Can I change the address space of an Azure VNet?

Yes. You can add, remove and modify CIDR blocks, even on peered VNets without downtime, followed by a peering sync [3][9]. A subnet can only be resized when nothing is deployed in it [3].

### Why can't my new Azure VM reach the internet?

For the API released after March 31, 2026, new VNets use private subnets without default outbound access. Add a NAT gateway, a load balancer outbound rule, a public IP or a route to a firewall [5].

### What is the difference between Azure public and private DNS zones?

Public zones answer internet queries for domains you delegate to Azure DNS. Private zones answer only inside linked VNets and can register VM names automatically [10][11][12].

## Conclusion and next steps

An Azure virtual network is the foundation for every workload you deploy, and most network problems start with a rushed address plan. Pick non-overlapping ranges, size subnets with the reserved addresses in mind, keep subnets private and give them explicit outbound paths, write NSG rules that actually isolate tiers, and use hub-and-spoke because peering is not transitive. Then put Azure DNS on top: private zones for your VNets, public zones with alias records for your domains, and Private Resolver for hybrid name resolution.

Start this week:

1. Export every address range in use on-premises and in Azure and look for overlaps.
2. Check which of your subnets still rely on default outbound access.
3. Review NSG rules on one production VNet against the default rules table above.
4. List your private DNS zones and their VNet links, with and without autoregistration.

Next, continue with [unit 13 on Load Balancer or Application Gateway](https://www.m365.fm/learn/course/azure-administration-professional/azure-load-balancer-vs-application-gateway/), which builds on the subnets and NSGs from this unit. For private access to PaaS services, see the Azure Architecture Professional unit on [Private Link and private endpoints](https://www.m365.fm/learn/course/azure-architecture-professional/azure-private-link-private-endpoints/). Glossary entries on m365.fm: [Azure Virtual Network](https://www.m365.fm/entity/azure-virtual-network/), [virtual network peering](https://www.m365.fm/entity/virtual-network-peering/), [network security group](https://www.m365.fm/entity/network-security-group/), [hub-and-spoke network topology](https://www.m365.fm/entity/hub-and-spoke-network-topology/), [Azure NAT Gateway](https://www.m365.fm/entity/azure-nat-gateway/), [Azure DNS](https://www.m365.fm/entity/azure-dns/), [Azure private DNS zone](https://www.m365.fm/entity/azure-private-dns-zone/) and [Azure DNS alias record](https://www.m365.fm/entity/azure-dns-alias-record/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown in the page's source file on GitHub (MicrosoftDocs/azure-docs).

1. What is Azure Virtual Network? (last updated July 17, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview (S)
2. Azure Virtual Network concepts and best practices (last updated July 28, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-network/concepts-and-best-practices (S)
3. Azure Virtual Network frequently asked questions (last updated July 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq (S)
4. Azure subscription and service limits: networking limits, Azure Resource Manager (include last updated October 16, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits#azure-resource-manager-virtual-networking-limits (S)
5. Default outbound access in Azure (last updated July 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access (S)
6. Public IP addresses in Azure (source dated February 4, 2025; retirement note for September 30, 2025 included). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/public-ip-addresses (S)
7. Network security groups overview (last updated July 15, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview (S)
8. Azure virtual network traffic routing (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview (S)
9. Azure Virtual Network peering (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview (S)
10. Azure DNS overview (last updated July 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/dns/dns-overview (S)
11. What is an Azure Private DNS zone? (last updated December 16, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/dns/private-dns-overview (S)
12. What is the autoregistration feature in Azure DNS private zones? (last updated February 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/dns/private-dns-autoregistration (S)
13. Overview of DNS zones and records (last updated December 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/dns/dns-zones-records (S)
14. Tutorial: Host your domain in Azure DNS (last updated June 7, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/dns/dns-delegate-domain-azure-dns (S)
15. Azure DNS alias records overview (last updated October 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/dns/dns-alias (S)
16. What is Azure DNS Private Resolver? (last updated June 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/dns/dns-private-resolver-overview (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training module "Introduction to Azure virtual networks", Microsoft Learn "Describe Azure virtual networking", Azure China networking design guide "VNets and subnets", Manning "Microsoft Azure in Action" chapter 4 preview, Microsoft Press Store "Implement Virtual Networks", Packt exam-preparation book excerpt, KodeKloud notes.

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 12 "Virtual networks and DNS". Videos: 2VkS3wD5no8 "Azure Virtual Network (VNet) Explained for Beginners" (17:35) and gJ_-pvkt4jg "Azure DNS Explained: Zones, Records and Delegation" (15:58). English summaries and German transcripts read. Outdated statements flagged in the text: dynamic public IPs for testing (Basic SKU retired [6]), "Azure never gives a resource a public IP unless you ask" (true for inbound, but default outbound access existed and new VNets are private by default since the API after March 31, 2026 [5]), "changing the address space is complicated" (VNet resize now possible even when peered [9]). Correct statements confirmed: five reserved addresses, non-transitive peering, overlap rule, NSG default rules.
- Boundaries: Load Balancer and Application Gateway (unit 13), VPN Gateway and Bastion (unit 14), Private Link (Azure Architecture Professional unit 14) and Virtual WAN (Azure Architecture Professional unit 12) are only linked.
- Our recommendation, not from a source: the /13-per-Azure IP plan approach, subnet tier pattern, worked example (illustrative), common mistakes, the firewall-subnet loop warning, portal click paths (standard portal flow, not quoted from a fetched page), the note that VMs pick up DNS server changes after restart or lease renewal.
- Usable address table computed from the five reserved addresses rule [3].
- Volatile: default outbound access timeline, Standard v2 public IP behavior, Traffic Manager linked records recommendation. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summaries and German transcripts of both videos and 16 sources opened today (all Microsoft Learn), read from the MicrosoftDocs/azure-docs GitHub source files of the Learn pages (raw.githubusercontent.com). No pre-written source article existed for this course.
- Internal links: course page (3x), units 5, 11 (previous), 13 (next), 14; Azure Architecture Professional units 12 and 14 (slugs from `artikel-slugs.txt`, written in parallel); entities azure-virtual-network, virtual-network-peering, network-security-group, hub-and-spoke-network-topology, azure-nat-gateway, azure-dns, azure-private-dns-zone, azure-dns-alias-record, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,516.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked against the azure-docs GitHub sources of [3], [5], [6], [9] and the networking limits include [4]: default outbound access text ("For the API version released after March 31, 2026, subnets in new virtual networks have `defaultOutboundAccess` set to `false` by default"; portal already defaults to private subnets; existing VNets unchanged), Basic public IP retirement on September 30, 2025, Standard (v1 or v2) static only, Standard v2 always zone-redundant, peered VNet resize without downtime plus sync after every resize (modify prefix, add or delete ranges, also cross-tenant), non-transitive peering, peering cost, gateway transit charges, subnet peering, limits (1,000 VNets, 3,000 subnets, 650 peerings, 65,536 private IPs, 128,000 for peered groups, 20 DNS servers, 5,000 NSGs, 2,000 rules).
- No corrections needed. Sources support what they are cited for.
- Consistency: Domain Services DNS note matches unit 11.
- Word count (`wc -w`, H1 to end of conclusion): 4,517.

### Round B: critic/SEO/expert 2026-12-08

- Search intent: the short answer defines a VNet and its parts and gives the first planning rule. OK.
- SEO: meta title 54 characters, description 136, keyword in H1 and intro; first H2 renamed to "Azure virtual network building blocks at a glance" to carry the keyword; 7 FAQ; course page linked 3x; prev (unit 11) and next (unit 13) links correct; entity links exist.
- Expert: address plan checked (no overlap with 10.0.0.0/14 or 192.168.0.0/16; firewall /26, gateway /27, Bastion /26, resolver /28 subnets valid; spoke subnets fit their /20 and /21). No wrong statements found.
- Overlap: Domain Services DNS note consistent with unit 11; gateway and Bastion only linked to unit 14.
- No exam codes, no em dashes, no YouTube links. Word count (`wc -w`, H1 to end of conclusion): 4,518.
