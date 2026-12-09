---
title: "Azure VPN Gateway: Site-to-Site vs Point-to-Site Compared"
summary: "Azure VPN Gateway site-to-site vs point-to-site: S2S joins a whole office network to Azure, P2S connects single devices. Requirements, SKUs and limits compared."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [azure-vpn-gateway, virtual-private-network, azure-virtual-network, azure-expressroute, azure-virtual-wan, microsoft-entra]
video: MVme1myD3d0
video_title: "Azure VPN Gateway Explained: Site-to-Site vs Point-to-Site"
video_date: 2026-11-28
keypoints:
  - "Azure VPN Gateway sends encrypted traffic between an Azure virtual network and other networks over the public internet."
  - "Site-to-site (S2S) is an IPsec/IKE tunnel to an on-premises VPN device that has a public IP address."
  - "Point-to-site (P2S) connects individual client computers over OpenVPN, IKEv2 or SSTP and needs no on-premises VPN device."
  - "P2S, multiple S2S connections, BGP and active-active all require a route-based VPN gateway."
  - "Since November 1, 2025, new gateways can't use the non-zone-redundant VpnGw1-5 SKUs; Microsoft recommends the AZ SKUs."
  - "SSTP can't be enabled after August 31, 2026, and existing SSTP connections stop working after March 31, 2027."
  - "All tunnels on one gateway share its aggregate throughput, so the SKU's headline number is not per connection."
faq:
  - q: "Can one Azure VPN gateway run site-to-site and point-to-site at the same time?"
    a: "Yes, as long as the gateway is route-based and not policy-based. Multiple connections and P2S both require the route-based VPN type. Keep in mind that every tunnel and every client shares the same aggregate gateway throughput."
  - q: "Is the Basic SKU still available for new VPN gateways?"
    a: "Yes. Microsoft states the Basic SKU isn't retiring, but it can only be created with PowerShell or Azure CLI and needs a Standard SKU public IP address. It has no BGP, no active-active, no RADIUS, no IPv6 and no OpenVPN, and Microsoft says it shouldn't be used for production."
  - q: "What happens to my existing VpnGw1 to VpnGw5 gateway?"
    a: "Microsoft set a migration window from September 2025 to September 2026 for moving non-zone-redundant VpnGw1-5 gateways to their AZ equivalents, and the old SKUs are scheduled for deprecation after September 2026. Microsoft says existing non-AZ gateways no longer allow configuration changes after the rollout, so migrate if yours still runs a non-AZ SKU. Microsoft expects no downtime when you migrate within the same SKU family."
  - q: "Can I convert a policy-based gateway to route-based?"
    a: "No. Microsoft Learn says you must delete the policy-based gateway and create a new route-based one. Since October 1, 2023, policy-based gateways can only be configured with PowerShell or CLI, not in the Azure portal."
  - q: "Do I still need SSTP for Windows clients?"
    a: "No. OpenVPN with the Azure VPN Client and IKEv2 both cover Windows. Microsoft no longer supports enabling SSTP after August 31, 2026, and existing SSTP connections will be suspended after March 31, 2027, so plan the move to IKEv2 or OpenVPN now."
---

Azure VPN Gateway site-to-site vs point-to-site comes down to what you connect. Site-to-site (S2S) links a whole network, such as an office or data center, to an Azure virtual network through an on-premises VPN device. Point-to-site (P2S) connects individual laptops or phones from anywhere. Both can run on the same route-based gateway and share its bandwidth.

My rule of thumb: S2S is about a location, P2S is about a login. If you are connecting a place, build S2S. If you are connecting people, build P2S.

## What is Azure VPN Gateway?

Azure VPN Gateway is a managed service that sends encrypted traffic between an [Azure virtual network](https://www.m365.fm/entity/azure-virtual-network/) and on-premises locations over the public internet, or between Azure virtual networks over the Microsoft network.

The gateway is not a box you rack. Azure deploys two gateway instances into a subnet that must be named exactly `GatewaySubnet`. All SKUs except Basic need a gateway subnet of /27 or larger. Creating the gateway can take 45 minutes or more, depending on the SKU. You pay for the hourly compute of the gateway and for egress data transfer; check the official pricing page for current rates.

## Site-to-site vs point-to-site: what is the difference?

Site-to-site joins two networks with an IPsec/IKE tunnel. Point-to-site gives a single client computer a secure connection that the client itself starts.

| | Site-to-site (S2S) | Point-to-site (P2S) |
|---|---|---|
| Connects | An on-premises network to a VNet | One device to a VNet |
| On-premises requirement | VPN device with a public IP address | None, only a VPN client |
| Protocols | IPsec/IKE (IKEv1 or IKEv2) | OpenVPN, IKEv2, SSTP (retiring) |
| Authentication | Shared key, optional custom IPsec/IKE policy | Certificate, Microsoft Entra ID, or RADIUS |
| Gateway VPN type | Route-based (policy-based only on Basic, one tunnel) | Route-based only |
| Typical user | Branch office, data center | Remote workers, admins, small teams |
| Who sets it up | Network team, both ends | Azure admin plus client profiles |

Microsoft describes P2S as a useful alternative to S2S when only a few clients need access, and it needs neither a public-facing on-premises IP nor a VPN device. With S2S, every device on the office side can reach the Azure side under your existing routing rules.

A third pattern, VNet-to-VNet, uses the same IPsec/IKE tunnel between two Azure VPN gateways, in the same or different regions and subscriptions.

## Should you use site-to-site or point-to-site?

Use site-to-site when a whole location needs permanent access to Azure. Use point-to-site when individual people need access from wherever they are. You can also run both on one route-based gateway.

- **Choose S2S** if you have an office or data center with a VPN device and a public IP address, and every device there should reach the VNet without its own client.
- **Choose P2S** if only a few users or admins need access, there is no on-premises VPN device, or people work remotely.
- **Choose both** if offices connect over S2S and remote workers over P2S. Size the SKU for the combined load, because tunnels and clients share the gateway's aggregate throughput.

## Which authentication and protocol should you use for point-to-site?

For new P2S setups, use OpenVPN with Microsoft Entra ID authentication if your clients run the Azure VPN Client. Entra ID authentication only works with OpenVPN.

- **OpenVPN:** Windows, Linux, Android, iOS 11.0+ and macOS 13.0+. Works with Entra ID, RADIUS and certificates.
- **IKEv2:** Works with RADIUS and certificates, also on macOS 13.0+.
- **SSTP:** Windows only, maximum 128 connections on any SKU. Microsoft stopped supporting new SSTP enablement on August 31, 2026; existing SSTP connections stop working after March 31, 2027.

My recommendation: treat SSTP as a migration task, not an option. If you still run SSTP-only clients, move them to IKEv2 or OpenVPN before the 2027 cutoff. Entra ID authentication also means users sign in with their [Microsoft Entra](https://www.m365.fm/entity/microsoft-entra/) account instead of managing client certificates on every device.

## Which Azure VPN Gateway SKU should you choose?

Pick an AZ SKU. Since November 1, 2025, Microsoft no longer lets you create new gateways on the non-zone-redundant VpnGw1-5 SKUs. The migration window to the AZ SKUs ran until September 2026, and Microsoft lists the old SKUs as scheduled for deprecation after that. The legacy Standard and High Performance SKUs are a separate, older retirement.

| SKU | S2S tunnels | P2S IKEv2/OpenVPN | Aggregate throughput | BGP |
|---|---|---|---|---|
| Basic | 10 | IKEv2 only, no OpenVPN | 100 Mbps | No |
| VpnGw1AZ (Gen1) | 30 | 250 | 650 Mbps | Yes |
| VpnGw2AZ (Gen2) | 30 | 500 | 1.25 Gbps | Yes |
| VpnGw3AZ (Gen2) | 30 | 1,000 | 2.5 Gbps | Yes |
| VpnGw4AZ (Gen2) | 100 | 5,000 | 5 Gbps | Yes |
| VpnGw5AZ (Gen2) | 100 | 10,000 | 10 Gbps | Yes |

Two rules matter more than the table. First, all tunnels and P2S clients share the aggregate throughput, so ten offices on VpnGw1AZ don't each get 650 Mbps. Second, Basic is not retiring, but Microsoft says it has limited support and shouldn't be used for production. It can only be created with PowerShell or CLI, and it has no BGP, active-active, RADIUS or IPv6. If you need more than 100 S2S tunnels, Microsoft points you to [Azure Virtual WAN](https://www.m365.fm/entity/azure-virtual-wan/).

You can upgrade most gateway SKUs later. A resize across SKU families can cause downtime, so size with some headroom.

## Why must the gateway be route-based?

A route-based gateway is required for point-to-site, multiple S2S connections, BGP, active-active and ExpressRoute coexistence. A policy-based gateway exists only on Basic, uses IKEv1 and supports one S2S tunnel without P2S.

Since October 1, 2023, policy-based gateways can only be configured with PowerShell or CLI. You can't convert one to route-based; you delete it and create a new gateway. If old firewalls only speak policy-based VPN, Microsoft documents `PolicyBasedTrafficSelectors` on a route-based gateway instead.

## Should you enable active-active for site-to-site?

For production S2S, yes, if your VPN device supports it. A gateway runs active-standby unless you enable active-active. On failover, S2S tunnels see a brief interruption and P2S users are disconnected and must reconnect.

Active-active needs a route-based, non-Basic gateway and two Standard SKU static public IP addresses (a third if P2S is enabled). Microsoft states it costs the same as active-standby apart from the extra public IPs. With two on-premises devices you get a full mesh of four IPsec tunnels, which Microsoft calls the most reliable design option.

## When is ExpressRoute the better choice?

When you need a private connection that doesn't cross the public internet. [Azure ExpressRoute](https://www.m365.fm/entity/azure-expressroute/) runs through a connectivity provider, while S2S VPN traffic travels encrypted over the internet. Both can coexist on one VNet, and Microsoft documents S2S VPN as a secure failover path for ExpressRoute. That design needs two gateways, one of type Vpn and one of type ExpressRoute.

## What breaks a new VPN gateway most often?

Most first-time failures are configuration, not capacity. Check them in this order:

1. `GatewaySubnet` has no NSG and no 0.0.0.0/0 user-defined route, and BGP route propagation is enabled. Without propagation, the gateway won't function.
2. The shared key matches on both ends.
3. The peer IP addresses match in the local network gateway and on the device.
4. The local network definition doesn't include the device's own public IP.
5. For P2S, client profiles and certificates are current.

If Azure Virtual Desktop users sit behind the tunnel, also read the [AVD networking basics for VNets, DNS and UDP](https://www.m365.fm/community/u/mirko-p/blog/azure-virtual-desktop-networking-basics-vnets-dns-and-udp/).

## Sources

- https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways
- https://learn.microsoft.com/en-us/azure/vpn-gateway/about-gateway-skus
- https://learn.microsoft.com/en-us/azure/vpn-gateway/gateway-sku-consolidation
- https://learn.microsoft.com/en-us/azure/vpn-gateway/point-to-site-about
- https://learn.microsoft.com/en-us/azure/vpn-gateway/ikev2-openvpn-from-sstp
- https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpn-gateway-settings
- https://learn.microsoft.com/en-us/azure/vpn-gateway/about-active-active-gateways
- https://learn.microsoft.com/en-us/azure/vpn-gateway/design
- https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-troubleshoot-site-to-site-cannot-connect
- https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-vpn-faq
- https://learn.microsoft.com/en-us/azure/expressroute/expressroute-howto-coexist-resource-manager
