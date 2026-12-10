---
title: "What Is Azure ExpressRoute? How It Works and When VPN Is Enough"
summary: "Azure ExpressRoute is a private connection from your network to Microsoft's cloud that skips the public internet. Learn how it works and when a VPN is enough."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-expressroute, expressroute-peering, azure-vpn-gateway, virtual-private-network, hybrid-cloud]
video: kOVUNf95TpQ
video_title: "Azure ExpressRoute Simply Explained"
video_date: 2026-10-31
keypoints:
  - "Azure ExpressRoute extends an on-premises network into the Microsoft cloud over a private connection that doesn't cross the public internet."
  - "Every ExpressRoute circuit has two connections to two Microsoft Enterprise edge routers, but both sit in one peering location by default."
  - "Provider circuits come in sizes from 50 Mbps to 10 Gbps. ExpressRoute Direct offers dual 10, 100 or 400 Gbps ports."
  - "Traffic over ExpressRoute isn't encrypted by default. MACsec is only available on ExpressRoute Direct; IPsec can run over private peering."
  - "An ExpressRoute circuit is billed from the moment its service key is issued, so order it only when the provider is ready."
  - "My rule of thumb: start with a site-to-site VPN and move to ExpressRoute when latency, bandwidth or compliance demand it."
faq:
  - q: "Can I use ExpressRoute and a site-to-site VPN at the same time?"
    a: "Yes. Microsoft states that ExpressRoute can coexist with site-to-site VPNs. Microsoft does not recommend a VPN as the backup for latency-sensitive, mission-critical or bandwidth-intensive workloads; for those it recommends ExpressRoute circuits in multiple peering locations."
  - q: "Can I reduce the bandwidth of an existing ExpressRoute circuit?"
    a: "No. You can increase the bandwidth of a circuit if the physical port has capacity, but you can't reduce it. To go smaller, you create a new circuit, move the connections and delete the old one."
  - q: "Can I connect two of my own offices through ExpressRoute?"
    a: "Yes, with ExpressRoute Global Reach. It links your ExpressRoute circuits so traffic between your on-premises sites runs over Microsoft's global network. Throughput is capped by the smaller circuit, routing isn't transitive, and Global Reach isn't available on the Local SKU."
  - q: "Does ExpressRoute make Microsoft 365 faster?"
    a: "Not automatically. Microsoft states that Microsoft 365 was created to be accessed securely and reliably via the internet and recommends ExpressRoute for it only in specific scenarios. Using Microsoft 365 over Microsoft peering also needs the Premium add-on and authorization from Microsoft 365."
  - q: "How long does it take to get an ExpressRoute circuit working?"
    a: "Creating the circuit resource in Azure is only the first step. The overall timeline depends on your connectivity provider, which has to provision the circuit on its side. You should configure peering only after the provider status in Azure shows Provisioned."
---

Azure ExpressRoute is a private connection that extends your on-premises network into the Microsoft cloud through a connectivity provider, without crossing the public internet. Microsoft says it offers more reliability, faster speeds and more consistent latency than typical internet connections. It is not a VPN: it is a dedicated circuit with its own routing, redundancy and billing model.

Most teams don't need the definition as much as the decision: ExpressRoute or a site-to-site VPN? Below you'll find the building blocks, the security and resiliency limits, a side-by-side comparison with VPN, and the provisioning steps.

## How does Azure ExpressRoute work?

ExpressRoute has three parts: a circuit, the peerings on that circuit, and a gateway in your Azure virtual network. Routes are exchanged dynamically with BGP.

- **Circuit:** the logical connection you order in Azure. Each circuit has two connections to two Microsoft Enterprise edge routers (MSEEs), and Microsoft requires dual BGP sessions, one to each router.
- **Azure private peering:** connects to virtual machines and other services inside your virtual networks. Microsoft calls it a trusted extension of your core network into Azure.
- **Microsoft peering:** connects to Microsoft online services such as Microsoft 365, Azure PaaS services and PSTN services. It only accepts public IP addresses owned by you or your provider.
- **ExpressRoute virtual network gateway:** the router in your virtual network that connects to the circuit. Sizes range from Standard (ErGw1AZ, about 1,000 Mbps) to Ultra Performance (ErGw3AZ, about 10,000 Mbps), plus a scalable ErGwScale SKU.

**FastPath** is an optional feature that sends traffic directly to your virtual machines and bypasses the gateway. It needs Ultra Performance, ErGw3AZ or ErGwScale with at least 10 scale units. Provider circuits support it for IPv4 to the hub network only; features such as UDR and Private Link over FastPath need ExpressRoute Direct.

## Provider circuit or ExpressRoute Direct?

Most organizations order a circuit through a connectivity provider. ExpressRoute Direct gives you physical ports at a Microsoft peering location and is meant for very high throughput or physical isolation.

| | Provider circuit | ExpressRoute Direct |
|---|---|---|
| Bandwidth | 50 Mbps to 10 Gbps | Dual 10, 100 or 400 Gbps ports |
| Who manages the physical link | Connectivity provider | You, at the colocation facility |
| MACsec encryption | Not available | Available, off by default |
| FastPath | IPv4 to hub network | IPv4 and IPv6, more scenarios |
| Enrollment | Service key to provider | Subscription must be enrolled first |

Providers connect you through an IP VPN (any-to-any) network, a point-to-point Ethernet link or a virtual cross-connection through a provider at a colocation facility. With managed layer 3 services such as MPLS, the provider configures and manages BGP routing for you.

My recommendation: stay with a provider circuit unless you can name a concrete reason for Direct, such as sustained multi-gigabit transfers or a regulator that asks for link-level encryption.

## Is Azure ExpressRoute more secure than a VPN?

It is more private, but not encrypted by default. Microsoft states that traffic over an ExpressRoute connection isn't encrypted by default. A site-to-site VPN encrypts traffic with IPsec, but that traffic travels over the internet.

If you need encryption on ExpressRoute, you have two documented options:

1. **MACsec** encrypts the physical link at layer 2. It is only available on ExpressRoute Direct, because the key belongs to one customer.
2. **IPsec over private peering** builds an encrypted tunnel between your on-premises VPN device and an Azure VPN gateway, running across the ExpressRoute circuit. In Virtual WAN this is called VPN over ExpressRoute.

The two can be enabled independently. If your compliance team asks "is it encrypted?", answer with the actual design, not with "it's private".

## How resilient is a single ExpressRoute circuit?

A single circuit survives a failed link, but not a failed site. Microsoft documents three resiliency levels:

- **Standard resiliency:** one circuit, two connections, one peering location. Microsoft calls this the least resilient option and doesn't recommend it for business or mission-critical workloads.
- **High resiliency (ExpressRoute Metro):** one circuit split across two sites in the same metro area.
- **Maximum resiliency:** two circuits in two distinct peering locations, which removes single points of failure in Microsoft's network path.

Microsoft also says a site-to-site VPN is not a recommended backup for latency-sensitive, mission-critical or bandwidth-intensive workloads. A VPN can still be a sensible fallback for less critical traffic, since ExpressRoute and site-to-site VPN can coexist.

## Azure ExpressRoute vs site-to-site VPN: which one do you need?

Choose a site-to-site VPN when internet-grade latency is acceptable and you want to connect without waiting for a provider. Choose ExpressRoute when you need predictable latency, very high bandwidth or a path that stays off the internet.

| Question | Site-to-site VPN | Azure ExpressRoute |
|---|---|---|
| Path | Public internet, IPsec tunnel | Private circuit via provider |
| Bandwidth | Up to a 10 Gbps aggregate benchmark (VpnGw5AZ) | 50 Mbps to 10 Gbps, Direct up to 400 Gbps ports |
| Encryption | Built in (IPsec) | Not by default |
| Setup time | Fast, no third party involved | Depends on provider work at the peering location |
| Good fit | Dev/test, branch offices, first migration steps | Production, data center replication, large transfers |

VPN gateways are faster than many people think. Generation2 VpnGw3AZ benchmarks at 2.5 Gbps and VpnGw5AZ at 10 Gbps, so bandwidth alone is rarely the deciding factor. Consistent latency and staying off the internet usually are.

My rule of thumb: if nobody can describe what breaks when latency spikes for a few seconds, start with a VPN.

## How do you provision an ExpressRoute circuit?

Provisioning is a two-step process: you create the circuit in Azure, then the provider connects it physically.

1. Create the circuit in the Azure portal and choose provider, peering location and bandwidth.
2. Copy the **Service Key** from the circuit's Overview page and give it to your provider. The circuit is billed from the moment the service key is issued.
3. Wait until **Provider status** changes from Not provisioned to Provisioning to **Provisioned**.
4. Configure peering, unless your layer 3 provider does it for you.
5. Link your virtual network to the circuit through the ExpressRoute gateway.

Two limits to plan for: you can raise a circuit's bandwidth later but never lower it, and Microsoft peering for Microsoft 365 needs the Premium add-on plus authorization from Microsoft 365. Microsoft only recommends ExpressRoute for Microsoft 365 in specific scenarios.

If you're designing the Azure side at the same time, the [Azure Virtual Desktop networking basics](https://www.m365.fm/community/u/mirko-p/blog/azure-virtual-desktop-networking-basics-vnets-dns-and-udp/) cover virtual networks and DNS, and [SAP on Azure explained](https://www.m365.fm/community/u/mirko-p/blog/azure-meets-sap-sap-on-azure-explained/) shows a typical workload that relies on a stable hybrid connection. More on the service itself is on the [Azure ExpressRoute entity page](https://www.m365.fm/entity/azure-expressroute/).

## Sources

- https://learn.microsoft.com/en-us/azure/expressroute/expressroute-introduction
- https://learn.microsoft.com/en-us/azure/expressroute/expressroute-faqs
- https://learn.microsoft.com/en-us/azure/expressroute/expressroute-circuit-peerings
- https://learn.microsoft.com/en-us/azure/expressroute/design-architecture-for-resiliency
- https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-encryption
- https://learn.microsoft.com/en-us/azure/expressroute/about-fastpath
- https://learn.microsoft.com/en-us/azure/expressroute/expressroute-howto-circuit-portal-resource-manager
- https://learn.microsoft.com/en-us/azure/expressroute/expressroute-prerequisites
- https://learn.microsoft.com/en-us/azure/vpn-gateway/about-gateway-skus
