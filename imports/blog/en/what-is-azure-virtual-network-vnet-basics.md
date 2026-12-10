---
title: "Azure Virtual Network (VNet): What It Is and How It Works"
summary: "An Azure virtual network (VNet) is your private network in one Azure region. Learn address spaces, subnets, NSGs, routes and peering, and what to plan first."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-virtual-network, subnetting, network-security-group, user-defined-routes, virtual-network-peering, hub-and-spoke-network-topology]
video: 2VkS3wD5no8
video_title: "Azure Virtual Network (VNET) Explained for Beginners"
video_date: 2026-10-20
keypoints:
  - "An Azure virtual network (VNet) is the building block for your private network in Azure. Each VNet belongs to exactly one region but spans all its availability zones."
  - "Microsoft recommends the RFC 1918 ranges 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16 for VNet address spaces."
  - "Azure reserves five IP addresses in every subnet: the first four and the last. A /24 subnet leaves 251 usable addresses."
  - "Network security groups filter traffic by source, destination, port and protocol. Rules run from priority 100 to 4096, lowest number first."
  - "Each subnet can have zero or one route table. User-defined routes win over system routes with the same prefix."
  - "VNet peering is not transitive, and peered VNets must have nonoverlapping address spaces."
  - "For API versions released after March 31, 2026, subnets in new VNets are private by default and need an explicit outbound method."
faq:
  - q: "Do PaaS services like App Service or Azure SQL Database run inside my VNet?"
    a: "Not by default. Many PaaS services run outside your VNet and are reached over public endpoints. You bring them into your private address space with private endpoints or VNet integration, which is a separate design decision from creating the VNet itself."
  - q: "Can I change a VNet's address space after deployment?"
    a: "Yes. Microsoft's FAQ says you can add, remove and modify the CIDR blocks of a VNet. A subnet, however, can only be expanded, shrunk or removed while no VMs or services are deployed in it, so plan subnet sizes before workloads land."
  - q: "What is the smallest subnet I can create in Azure?"
    a: "The smallest IPv4 subnet is /29. With five reserved addresses, that leaves three usable IPs, which is too small for most workloads. IPv6 subnets must be exactly /64."
  - q: "Does a VM in a new VNet still reach the internet without a public IP?"
    a: "It depends on how the VNet was created. The Azure portal already defaults to private subnets, and API versions released after March 31, 2026 do the same, so VMs need a NAT gateway, a Standard load balancer with outbound rules, a Standard public IP or a route to a firewall. Older templates and existing VNets keep default outbound access."
  - q: "Should I attach an NSG to the subnet or to the network interface?"
    a: "Microsoft recommends choosing one, not both. With both, inbound traffic is checked by the subnet NSG first and outbound traffic by the NIC NSG first, and a deny in either stops the flow, which makes troubleshooting harder."
---

An Azure virtual network (VNet) is your own private, isolated network inside one Azure region. Microsoft calls it "the fundamental building block for your private network in Azure." You choose its IP address space, split it into subnets, filter traffic with network security groups, steer traffic with route tables and connect it to other networks through peering or gateways.

Most beginner VNet mistakes are planning errors: clashing address ranges, subnets too small to grow, or public IPs on servers that never needed them. This guide covers the parts of a VNet and the decisions you should make before the first resource lands.

## What is an Azure virtual network and what does it contain?

A VNet is a regional container for private IP addressing, security and routing. Resources such as virtual machines get a private IP from one of its subnets and talk to each other over that private network.

| Building block | What it does | Key fact from Microsoft Learn |
|---|---|---|
| Address space | Defines the IP range of the VNet | RFC 1918 ranges recommended; CIDR blocks can be added or changed later |
| Subnet | Splits the address space into segments | Five addresses reserved per subnet; smallest IPv4 subnet is /29 |
| [Network security group](https://www.m365.fm/entity/network-security-group/) | Allows or denies traffic | Rules use source, destination, port and protocol; priority 100 to 4096 |
| Route table | Overrides default routing | Zero or one route table per subnet |
| [Peering](https://www.m365.fm/entity/virtual-network-peering/) | Connects two VNets privately | Not transitive; address spaces must not overlap |

A VNet lives in exactly one region and spans all availability zones there. A VNet in West Europe can't host resources in another region; for that you create a second VNet and connect the two. Microsoft states there's no charge for the VNet itself; the resources inside it and data transfer across peerings are billed separately.

One correction to a common myth: not every Azure service sits inside a VNet. Virtual machines do. Many PaaS services are reached over public endpoints unless you add private endpoints or VNet integration. For a hands-on example, see [connecting Logic Apps Standard to Dataverse with VNet integration and private endpoints](https://www.m365.fm/community/u/mirko-p/blog/connect-logic-apps-standard-to-dataverse-vnet-private-endpoints/).

## How do you choose an address space for an Azure virtual network?

Pick a private range that doesn't overlap with any network you might ever connect to, and make it bigger than you think you need. Microsoft recommends the RFC 1918 ranges:

- 10.0.0.0/8
- 172.16.0.0/12
- 192.168.0.0/16

The prefix length sets the size. A /16 holds 65,536 addresses; a /24 holds 256. Overlap is the error that hurts later: if your data center uses 10.0.0.0/16 and your VNet uses the same range, routing between them breaks, and peering two overlapping VNets isn't allowed at all.

My rule of thumb: keep a simple IP plan (a spreadsheet is enough) that lists every on-premises range, every VNet and every partner network before you create anything.

## How do subnets work in a VNet?

A subnet is a slice of the VNet's address space. You group resources by tier or function, for example web, application, data and management, so you can apply security rules and routes to each group.

Azure reserves five addresses in every subnet. For 192.168.1.0/24 these are .0 (network address), .1 (default gateway), .2 and .3 (Azure DNS mapping) and .255 (broadcast). So a /24 gives you 251 usable IPs, and a /29 only three.

You can add a subnet at any time if its range doesn't overlap and the VNet has free space. Resizing or removing a subnet only works while nothing is deployed in it. My recommendation: give each application tier its own subnet from day one and leave unallocated space in the VNet for subnets you'll need later, such as a gateway or firewall subnet.

## What are private and public IP addresses in a VNet?

Every resource in a VNet gets a private IP that is reachable only from inside the VNet or from connected networks. A public IP is a separate resource you attach when something must be reachable from the internet.

Two updates many older tutorials miss:

1. **Basic SKU public IPs were retired on September 30, 2025.** Standard public IPs only support static allocation, so the old "static or dynamic" choice no longer applies to new deployments.
2. **New subnets are becoming private by default.** For API versions released after March 31, 2026, subnets in new VNets have `defaultOutboundAccess` set to false, and the Azure portal already behaves this way. VMs there need an explicit outbound method, such as a NAT gateway (Microsoft's recommended option), a Standard load balancer with outbound rules, a Standard public IP or a firewall route. Existing VNets aren't changed.

Only front-end resources that users actually reach should carry a public IP. Databases and back-end APIs should not.

## How do network security groups filter VNet traffic?

An NSG is a list of allow and deny rules based on source, destination, port and protocol, processed from the lowest priority number to the highest. Once traffic matches a rule, processing stops. NSGs are stateful, so return traffic for an allowed connection is permitted automatically.

The default rules allow traffic within the VNet and from the Azure load balancer and deny all other inbound traffic. Outbound, they allow traffic to the VNet and the internet. You can't delete these defaults, only override them with rules of higher priority.

You can associate an NSG with a subnet or a network interface. Microsoft advises picking one, not both. A typical pattern: the web subnet allows TCP 443 from the internet, the data subnet allows SQL traffic only from the app subnet. Never open SSH (22) or RDP (3389) to the whole internet. When your rules get more complex than port filtering, compare NSGs with [Azure Firewall](https://www.m365.fm/entity/azure-firewall/).

## How does routing work in an Azure virtual network?

Azure creates system routes for every subnet automatically: traffic within the VNet, to peered VNets and to the internet works without extra configuration. You override them with user-defined routes in a route table associated with a subnet.

Azure picks routes by longest prefix match. If several routes share the same prefix, a user-defined route beats a BGP route, which beats a system route. The classic use case is a 0.0.0.0/0 route with next hop "Virtual appliance" pointing to a firewall, so all outbound traffic gets inspected. Other next hop types are Virtual network gateway, Virtual network, Internet and None, which drops the traffic.

## How do you connect VNets with peering?

VNet peering links two VNets so their resources talk over private IPs. Traffic stays on the Microsoft backbone, and latency between VMs in peered VNets in the same region equals latency inside one VNet. Global peering connects VNets in different regions.

Peering isn't transitive: if A peers with B and B with C, A can't reach C through B. At scale, the standard answer is a [hub-and-spoke topology](https://www.m365.fm/entity/hub-and-spoke-network-topology/): a hub VNet holds shared services such as a firewall or VPN gateway, spokes peer only with the hub, and spoke-to-spoke traffic goes through an appliance in the hub. For a workload-specific example, see [Azure Virtual Desktop networking basics](https://www.m365.fm/community/u/mirko-p/blog/azure-virtual-desktop-networking-basics-vnets-dns-and-udp/). For the broader design principles behind these choices, read [the Azure Well-Architected Framework explained](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-azure-well-architected-framework-five-pillars/).

## What should you plan before creating your first VNet?

Use this checklist before the first resource lands. Most of these are hard to change once workloads run in the VNet.

| Decision | What to settle | Why it matters |
|---|---|---|
| Address space | A private range that overlaps with no on-premises, partner or other VNet range | Overlapping VNets can't be peered, and routing to overlapping networks breaks |
| Subnet layout | One subnet per tier, plus unallocated space for later subnets such as a gateway or firewall subnet | Subnets can only be resized or removed while they're empty |
| Outbound internet access | NAT gateway, Standard load balancer with outbound rules, Standard public IP or a firewall route | VNets created in the portal or with API versions released after March 31, 2026 get private subnets without default outbound access |
| Public IPs | Only on front-end resources users actually reach | A public IP lets internet resources communicate inbound to that resource |
| NSG placement | Subnet or network interface, not both | Two NSGs on one path make troubleshooting harder |
| Connectivity | Peering for a few VNets, hub-and-spoke once you have many | Peering isn't transitive |

## Sources

- https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview
- https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq
- https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-ip-addresses-overview-arm
- https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access
- https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview
- https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works
- https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-udr-overview
- https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview
- https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-manage-peering
