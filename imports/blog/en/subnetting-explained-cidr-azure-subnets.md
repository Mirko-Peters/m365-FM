---
title: "Subnetting Explained: CIDR Notation and Azure Subnet Sizing"
summary: "Subnetting explained: how a subnet mask and CIDR prefix split an IP address, how many hosts each prefix holds, and how to size Azure subnets without overlap."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [subnetting, subnet-mask, azure-virtual-network, azure-vpn-gateway, azure-firewall]
video: XpwgDjqjQDg
video_title: "Subnetting Explained: How Your Home Router Actually Works"
video_date: 2026-12-06
keypoints:
  - "Subnetting is the practice of dividing one block of IP addresses into smaller blocks, each serving one group of devices."
  - "A subnet mask marks which bits of an IPv4 address name the network and which name the host. The CIDR prefix, such as /24, is the count of network bits."
  - "A block has 2 to the power of (32 minus prefix) addresses, so a /24 holds 256 addresses and a /26 holds 64."
  - "In a classic network the all-zeros and all-ones host addresses are reserved, so a /24 leaves 254 usable addresses."
  - "Azure reserves five addresses in every subnet, so a /24 leaves 251 usable addresses and the smallest supported subnet, a /29, leaves three."
  - "Azure virtual network address spaces must not overlap with on-premises ranges or with other virtual networks you want to connect or peer."
faq:
  - q: "Is a /24 the same as a subnet mask of 255.255.255.0?"
    a: "Yes. 255.255.255.0 in binary is 24 ones followed by 8 zeros, and the /24 prefix simply counts those ones. Both describe a block of 256 addresses where the first three octets are the network and the last octet is the host."
  - q: "Can I resize an Azure subnet after I create it?"
    a: "Only while it is empty. Microsoft's virtual network FAQ says you can add, remove, expand or shrink a subnet if no VMs or services are deployed in it. You can add, remove and modify the CIDR blocks of the virtual network itself, which is why leaving free space in the address range pays off."
  - q: "Which private IP ranges should I use for an Azure virtual network?"
    a: "Microsoft recommends the RFC 1918 ranges 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16. Azure also treats the RFC 6598 shared address space 100.64.0.0/10 as private. Other ranges might work but can have undesirable side effects."
  - q: "Why can a wrong subnet mask break only some connections?"
    a: "A host compares its own address and mask with the destination to decide whether to send traffic locally or to the default gateway. If the network uses a non-default mask but a client keeps the default mask for its address class, the client misjudges some nearby networks as local. Microsoft notes that communication then fails to some nearby networks but not to distant ones."
  - q: "Do I need subnetting to use Microsoft 365?"
    a: "No. Microsoft 365 is a service you reach over the internet, and you don't subnet it. Subnetting matters for your office network and for the Azure virtual networks that host your own applications."
---

Subnetting is the practice of dividing one block of IP addresses into smaller blocks, called subnets, so that each group of devices gets its own range. A subnet mask such as 255.255.255.0, or its short CIDR form /24, defines where the network part of an address ends. A /24 holds 256 addresses, 254 of them usable for hosts. Your home router already does this: it typically hands out addresses from one /24 block.

## What is subnetting and why is it used?

Subnetting splits a large address block into smaller, separate networks. Each subnet gets its own range, its own traffic boundary and, usually, its own security rules.

There are three practical reasons to split a network:

- **Less noise:** devices in one subnet hear each other's broadcast traffic. Splitting keeps chatty devices contained.
- **Separation:** if guest Wi-Fi and the file server sit in different subnets, reaching across becomes a routed, filterable step instead of an accident.
- **Manageability:** a new office or application tier gets a new block instead of a redesign.

A subnet is a logical decision, not a physical one. Two departments on the same switch can live in different subnets because the address and mask decide membership, not the cable.

## How does a subnet mask work?

A subnet mask tells a device which bits of an IPv4 address identify the network and which identify the host. An IPv4 address is 32 bits, written as four 8-bit octets with values from 0 to 255.

Microsoft's own beginner example uses 192.168.123.132 with the mask 255.255.255.0. In binary the mask is 24 ones followed by 8 zeros. The first 24 bits are the network, so the network ID is 192.168.123.0, and the last 8 bits are the host, so the host part is 132.

The mask does real work. A host compares its address and mask with the destination. If the destination is local, it sends the packet on the local subnet. If not, it forwards the packet to the default gateway, the router that links the subnet to other networks.

## What does CIDR notation like /24 mean?

CIDR notation writes the subnet mask as a slash and the number of network bits. 255.255.255.0 has 24 ones, so it is /24. A larger prefix means a smaller network: every extra bit halves the block.

To count hosts, take 2 to the power of (32 minus the prefix). That gives the total addresses in the block. Subtract two for the network and broadcast addresses in a classic network, or five in Azure. A /26, for example, holds 2^6 = 64 addresses and 62 usable hosts.

| CIDR prefix | Subnet mask | Total addresses | Usable (classic network) | Usable in Azure |
|---|---|---|---|---|
| /16 | 255.255.0.0 | 65,536 | 65,534 | 65,531 |
| /23 | 255.255.254.0 | 512 | 510 | 507 |
| /24 | 255.255.255.0 | 256 | 254 | 251 |
| /25 | 255.255.255.128 | 128 | 126 | 123 |
| /26 | 255.255.255.192 | 64 | 62 | 59 |
| /27 | 255.255.255.224 | 32 | 30 | 27 |
| /28 | 255.255.255.240 | 16 | 14 | 11 |
| /29 | 255.255.255.248 | 8 | 6 | 3 |

CIDR (Classless Inter-Domain Routing) replaced the old address classes. Under the class system, Class A used a default mask of 255.0.0.0, Class B 255.255.0.0 and Class C 255.255.255.0, with nothing in between. An organization that needed a few thousand addresses typically ended up with a Class B block of 65,536. With CIDR, a block can be any power-of-two size. Older documentation still says "Class C" when it means a /24.

### How do you split a /24 into smaller subnets?

You borrow host bits for the network. Each borrowed bit doubles the number of subnets and halves their size.

Microsoft's worked example applies 255.255.255.192 (/26) to 192.168.123.0. Two bits are borrowed, which gives four networks: 192.168.123.0, .64, .128 and .192. Each has 62 usable hosts, for example 192.168.123.1 to 192.168.123.62. A block must start on a multiple of its own size, so a /26 can only begin at .0, .64, .128 or .192.

My rule of thumb: block sizes always double (8, 16, 32, 64, 128, 256), so pick the smallest block that fits today's devices plus growth.

## How do you size subnets in an Azure virtual network?

Pick a private range for the virtual network, then carve subnets from it with the same CIDR math. Azure reserves five addresses in every subnet, so plan with the "Usable in Azure" column above.

For 192.168.1.0/24, Azure reserves:

- 192.168.1.0 for the network address
- 192.168.1.1 for the default gateway
- 192.168.1.2 and 192.168.1.3 to map the Azure DNS IP addresses
- 192.168.1.255 for the network broadcast address

The smallest supported IPv4 subnet is /29, which leaves three usable addresses. IPv6 subnets must be exactly /64. Microsoft recommends the RFC 1918 ranges 10.0.0.0/8, 172.16.0.0/12 and 192.168.0.0/16 for the address space. For the wider VNet picture, see [Azure Virtual Network (VNet): what it is and how it works](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-virtual-network-vnet-basics/).

Some Azure services need their own subnet with a fixed name and minimum size:

| Service | Required subnet name | Size requirement |
|---|---|---|
| VPN Gateway | GatewaySubnet | /27 or larger for all SKUs except Basic (as small as /29); never deploy anything else in it |
| Azure Bastion | AzureBastionSubnet | /26 or larger (not needed for the Bastion Developer offering) |
| Azure Firewall | AzureFirewallSubnet | /26, which Microsoft says is sufficient for all scaling scenarios |

My recommendation: reserve space for these subnets in the address plan before the first workload lands. A subnet can only be resized while nothing is deployed in it. For gateway options, see [Azure VPN Gateway: site-to-site vs point-to-site](https://www.m365.fm/community/u/mirko-p/blog/azure-vpn-gateway-site-to-site-vs-point-to-site/).

## Why do overlapping address ranges break hybrid networks?

Overlapping ranges make routing ambiguous: the same address exists in two places, so traffic can't reach the right one. Azure only lets you link a virtual network to other virtual networks and on-premises networks if the CIDR blocks don't overlap, and peering is refused outright when address spaces overlap.

Microsoft's best-practice list for virtual networks says to make sure address spaces don't overlap with your organization's other in-use ranges, and that subnets shouldn't cover the entire address space of the virtual network.

My advice: keep one address plan for on-premises, every Azure region and every environment, and never reuse 192.168.0.0/24 or 192.168.1.0/24 in Azure. Many home routers hand out addresses from these ranges, so remote users on point-to-site VPN are the first to collide.

## Does subnetting matter for Microsoft 365?

No, not directly. Microsoft 365 is a service you reach over the internet, so you don't subnet Teams, Outlook or SharePoint. Subnetting matters in the office network that connects to it and in the Azure networks behind your own apps. The [subnetting entity page](https://www.m365.fm/entity/subnetting/) and the [subnet mask entity page](https://www.m365.fm/entity/subnet-mask/) collect related topics.

## Sources

- [Understand TCP/IP addressing and subnetting basics (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/windows-client/networking/tcpip-addressing-and-subnetting)
- [Azure Virtual Network FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/virtual-network/virtual-networks-faq)
- [Azure Virtual Network concepts and best practices (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/virtual-network/concepts-and-best-practices)
- [VPN Gateway settings: gateway subnet (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpn-gateway-settings)
- [Azure Bastion configuration settings (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/bastion/configuration-settings)
- [Azure Firewall FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/firewall/firewall-faq)
