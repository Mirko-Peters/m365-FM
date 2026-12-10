---
title: "What Is Azure Virtual WAN? Hubs, Routing Intent, When to Use It"
summary: "Azure Virtual WAN is a managed network service that joins branches, remote users and VNets through Microsoft-managed hubs. Here is when it beats hub and spoke."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-virtual-wan, hub-and-spoke-network-topology, azure-firewall, azure-firewall-manager, azure-expressroute, azure-vpn-gateway]
video: ppXcHzpQnkw
video_title: "Azure Virtual WAN   Simply Explained"
video_date: 2026-10-31
keypoints:
  - "Azure Virtual WAN is a networking service that brings networking, security and routing together behind one operational interface."
  - "A virtual hub is a Microsoft-managed virtual network. You can't deploy your own VMs or shared services inside it."
  - "Basic Virtual WAN supports site-to-site VPN only. Standard adds ExpressRoute, User VPN, transit between VNets and hubs, Azure Firewall and NVAs."
  - "In a Standard Virtual WAN, hubs form a full mesh automatically. You can upgrade Basic to Standard, but not back."
  - "Routing intent sends internet or private traffic through Azure Firewall, a supported NVA or a SaaS firewall, with at most one internet and one private traffic policy per hub."
  - "Each hub needs at least a /24 address range, Microsoft recommends /23 or larger, and the range can't be changed after creation."
faq:
  - q: "Can I put a domain controller or jump host inside the Virtual WAN hub?"
    a: "No. The virtual hub is a managed entity and doesn't allow custom resources such as virtual machines. Put shared services into a normal spoke VNet that you connect to the hub. Microsoft's migration guide does exactly this with the old customer-managed hub."
  - q: "Can one VNet connect to two virtual hubs for redundancy?"
    a: "No. Microsoft states that one virtual network can be connected to only one virtual hub. Redundancy comes from the hub side, for example ExpressRoute plus site-to-site VPN on the same hub, and from deploying hubs in more than one region."
  - q: "Does Virtual WAN prefer ExpressRoute or VPN when both reach the same on-premises network?"
    a: "Within a single hub, Azure always prefers the ExpressRoute connection over a VPN connection, so the VPN connection acts as the backup path. You can change this default with the virtual hub routing preference setting."
  - q: "Can I switch off routing intent later and go back to my old route tables?"
    a: "Not cleanly. Removing routing intent puts connections on the default label and doesn't restore earlier configurations, and changes to the defaultRouteTable can't be undone. Back up gateways, connections and route tables before you enable it."
  - q: "Do hubs in two different virtual WANs talk to each other?"
    a: "No. Virtual WANs are isolated from each other, can't share a hub, and their hubs don't communicate. If you want global any-to-any routing, keep all hubs in one Virtual WAN resource."
---

Azure Virtual WAN is a managed networking service that connects branch offices, remote users, on-premises data centers and Azure virtual networks through Microsoft-managed hubs. Instead of building VNet peerings, route tables and gateways region by region, you connect everything to a regional hub and Microsoft handles routing between hubs over its global network.

The value shows up once a network spans several regions or dozens of sites. For a single region with a few VNets, a classic [hub-and-spoke topology](https://www.m365.fm/entity/hub-and-spoke-network-topology/) is still the simpler choice.

## What is Azure Virtual WAN made of?

Azure Virtual WAN consists of one virtualWAN resource that contains regional virtual hubs, plus the connections you attach to those hubs.

- **Virtual WAN resource:** the overlay for your whole network. Virtual WANs are isolated from each other and can't share a hub.
- **Virtual hub:** a Microsoft-managed virtual network, usually one per region (several per region are possible). It holds the hub router and the gateways.
- **Hub virtual network connection:** links a spoke VNet to a hub. One VNet can connect to only one hub.
- **Gateways and sites:** site-to-site VPN, User VPN (point-to-site) and ExpressRoute gateways. A VPN site represents the on-premises device.
- **Hub route tables:** optional custom routing with association and propagation.

Unlike a customer-managed hub VNet, the virtual hub doesn't accept your own VMs or shared services. Put those into a spoke VNet that you connect to the hub.

## Basic vs Standard: which Virtual WAN type do you need?

Basic supports site-to-site VPN only. Standard adds everything else, and you can upgrade from Basic to Standard but not back.

| Capability | Basic | Standard |
|---|---|---|
| Site-to-site VPN | Yes | Yes |
| User VPN (point-to-site) | No | Yes |
| ExpressRoute | No | Yes |
| VNet-to-VNet and inter-hub transit through the hub | No | Yes |
| Hubs automatically meshed | No | Yes |
| Azure Firewall or NVA in the hub | No | Yes |
| Adjustable gateway scale units | No | Yes |

My rule of thumb: plan with Standard from day one. Basic only makes sense for a pure branch-to-Azure VPN with no transit needs.

## How does a virtual hub route traffic?

The virtual hub router learns the address spaces of connected VNets and branches and distributes routes automatically. In a Standard Virtual WAN, all hubs are connected in a full mesh, so a VNet in Europe can reach a branch connected to an Asian hub without any peering you configure.

Limits from Microsoft's FAQ to plan around:

- The hub router supports up to **50 Gbps** for VNet-to-VNet traffic and is sized for a total of **2,000 VM workloads** across all connected VNets. For more, raise the hub's minimum routing capacity (routing infrastructure units).
- A hub supports up to **1,000 site-to-site connections or 2,000 IPsec tunnels**.
- User VPN scales up to **100,000 users** per hub, depending on the gateway scale unit.
- The hub address space must be at least **/24**. Microsoft recommends **/23 or larger**, and you can't change it later.

That last point is the most common mistake I see. A /24 looks generous until you add NVAs, whose usable IP addresses depend on the hub size, or Azure Firewall, for which Microsoft requires at least a /22 to scale to maximum throughput.

## How do branches, users and data centers connect?

Each location type uses its own gateway in the hub, and all of them end up in the same routing domain.

- **Branches** connect with site-to-site VPN over IPsec/IKE (IKEv1 or IKEv2), using any VPN device that meets Azure's requirements or a Virtual WAN partner device that automates the setup.
- **Remote users** connect with User VPN over IKEv2 or OpenVPN. Microsoft Entra ID authentication works only with the OpenVPN protocol and the Azure VPN Client. Manually registered Azure VPN Client apps for Entra authentication retire on March 31, 2028 in Azure Public Cloud, so use the Microsoft-registered client for new setups.
- **Data centers** connect with [ExpressRoute](https://www.m365.fm/entity/azure-expressroute/). Within one hub, Azure prefers ExpressRoute over VPN, and VPN can serve as the backup path. Virtual WAN can also run IPsec over ExpressRoute to encrypt that traffic.

## What is routing intent in Azure Virtual WAN?

Routing intent is a per-hub policy that sends internet traffic, private traffic or both through a security solution in the hub: Azure Firewall, a supported next-generation firewall NVA or a SaaS firewall. It replaces the user-defined routes you would otherwise maintain in every spoke subnet.

- The **internet traffic policy** advertises 0.0.0.0/0 to spokes and branches and sends that traffic through the hub's firewall.
- The **private traffic policy** covers branch-to-branch, branch-to-VNet, VNet-to-VNet and inter-hub traffic.

A hub with a firewall is called a secured virtual hub and is managed through [Azure Firewall Manager](https://www.m365.fm/entity/azure-firewall-manager/). The pitfalls are in the details:

1. Routing intent can't coexist with custom route tables. Only the default and none route tables remain.
2. Inter-hub inspection only works when routing intent is enabled on **all** hubs, otherwise routing becomes asymmetric.
3. The default route doesn't cross hubs, so every hub needs its own local firewall for internet egress.
4. A hub supports up to **600** address spaces across its directly connected VNets. Microsoft recommends a new hub once you exceed 90% (540) of that limit.
5. Private Endpoints cause asymmetric routing unless you enable route table network policies on their subnets.
6. Removing routing intent doesn't restore your old route tables. Back them up before you switch.

My recommendation: decide on routing intent before you build custom route tables. Retrofitting it means throwing those tables away.

## When should you use Virtual WAN instead of hub and spoke?

Use Virtual WAN when the network spans several regions, many branches or many remote users, and you want Microsoft to run transit routing. Use customer-managed hub and spoke when you need full control in one region.

| Situation | Better fit |
|---|---|
| One region, a handful of VNets, small team | Hub and spoke |
| Domain controllers or custom appliances must sit in the hub | Hub and spoke (or a shared services spoke with Virtual WAN) |
| Several regions with any-to-any connectivity | Virtual WAN |
| Many branches replacing MPLS with VPN or ExpressRoute | Virtual WAN |
| One firewall policy across all regions | Virtual WAN with secured hubs |
| Fine-grained custom routing per spoke | Hub and spoke |

For global inbound traffic to apps, Virtual WAN is the wrong layer. That job belongs to DNS-based routing such as Azure Traffic Manager.

## How do you migrate from hub and spoke to Virtual WAN?

Microsoft documents a staged migration. With a Standard Virtual WAN, deploy a hub per region, connect them to existing ExpressRoute circuits and VPN sites, and test with one new spoke. Then move spokes one at a time: delete the peering to the old hub, connect the VNet to the virtual hub and remove the old user-defined routes. Applications in that spoke are unreachable between those steps, so plan a short window per spoke.

Finally, decommission the old gateways and connect the former hub VNet as a shared services spoke.

## Sources

- https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-about
- https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-faq
- https://learn.microsoft.com/en-us/azure/virtual-wan/how-to-routing-policies
- https://learn.microsoft.com/en-us/azure/virtual-wan/migrate-from-hub-spoke-topology
- https://learn.microsoft.com/en-us/azure/virtual-wan/virtual-wan-point-to-site-azure-ad
