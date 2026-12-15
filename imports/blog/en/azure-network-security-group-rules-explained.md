---
title: "Azure Network Security Group Rules: How NSGs Filter Traffic"
summary: "Azure network security group rules allow or deny traffic by priority, first match wins. Learn default rules, subnet vs NIC order, service tags and pitfalls."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [network-security-group, azure-virtual-network, application-security-groups, azure-virtual-machines, azure-network-watcher]
video: gZqJKEi2xz4
video_title: "Azure Network Security Groups (NSGs) for Beginners: Full Guide"
video_date: 2026-12-10
keypoints:
  - "An Azure network security group (NSG) contains security rules that allow or deny inbound and outbound traffic for Azure resources in a virtual network."
  - "Custom NSG rules use priorities from 100 to 4096. Lower numbers are processed first, and processing stops at the first matching rule."
  - "Every NSG has six default rules at priorities 65000, 65001 and 65500 that cannot be removed but can be overridden by custom rules."
  - "NSGs are stateful: when a rule allows a connection, the return traffic for that flow is allowed without a separate rule."
  - "Inbound traffic is evaluated by the subnet NSG first and then the NIC NSG. Outbound traffic is evaluated by the NIC NSG first and then the subnet NSG."
  - "NSGs on the VPN gateway subnet are not supported, and NSG flow logs retire on September 30, 2027 in favor of virtual network flow logs."
faq:
  - q: "Does removing an NSG rule cut existing connections?"
    a: "No. Microsoft Learn states that when you remove a security rule that allowed a connection, existing connections remain uninterrupted. Rule changes apply only to new connections, so test a lockdown with a fresh connection instead of an open session."
  - q: "Can two NSG rules have the same priority?"
    a: "Not in the same direction. You can't create two security rules with the same priority and direction in one NSG. An inbound rule and an outbound rule can share a number because they are evaluated separately."
  - q: "Do I need an NSG if my VM uses a Standard public IP?"
    a: "Yes, if you want any inbound traffic to reach it. Standard SKU public IPs are secure by default and closed to inbound traffic, and an NSG rule is required to allow traffic. Basic SKU public IPs were retired on September 30, 2025."
  - q: "Which protocols can an NSG rule match?"
    a: "TCP, UDP, ICMP, ESP, AH or Any. ESP and AH are not available in the Azure portal, but you can use them through ARM templates."
  - q: "How many rules can an NSG hold?"
    a: "The NSG overview does not list a number. It points to the Azure subscription and service limits page, which documents the limits for rules, addresses, ranges and ports per network security group."
---

Azure network security group rules are allow or deny statements that filter inbound and outbound traffic for Azure resources in a virtual network. Each rule matches source, source port, destination, destination port and protocol. Azure checks custom rules by priority from 100 to 4096, lowest number first, and the first matching rule decides. If no custom rule matches, the default rules at priority 65000 and above apply.

## What is an Azure network security group?

An Azure network security group (NSG) is a resource that contains security rules which allow or deny inbound and outbound network traffic for several types of Azure resources in a [virtual network](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-virtual-network-vnet-basics/). You associate an NSG with a subnet, with a virtual machine's network interface (NIC), or with both.

An NSG evaluates the five-tuple: source, source port, destination, destination port and protocol. NSGs are also stateful. Azure keeps a flow record for each connection, so if you allow inbound traffic on port 443, the response goes back out without a separate outbound rule.

## How do Azure network security group rules work?

Azure processes NSG rules by priority, and processing stops at the first match. A rule at priority 100 is checked before a rule at priority 200, and if the 100 rule denies the traffic, the 200 rule is never reached.

Every rule has these properties:

| Property | What it holds |
|---|---|
| Name | Unique within the NSG, up to 80 characters |
| Priority | A number between 100 and 4096, lower is processed first |
| Source / destination | Any, an IP address, a CIDR block, a service tag or an application security group |
| Protocol | TCP, UDP, ICMP, ESP, AH or Any |
| Direction | Inbound or outbound |
| Port range | A single port or ranges such as `80, 10000-10005` |
| Action | Allow or Deny |

You can't create two rules with the same priority and direction. Augmented rules let one rule cover multiple IP addresses, ranges and ports.

My rule of thumb: number custom rules in steps of 100 (100, 200, 300). You can then insert a rule at 150 later without renumbering everything.

### Example: inbound rules for a web subnet

This illustrative set allows HTTPS from the internet and SSH only from an admin range (`203.0.113.0/24` is a placeholder).

| Priority | Name | Source | Destination port | Protocol | Action |
|---|---|---|---|---|---|
| 100 | Allow-HTTPS-Internet | Internet (service tag) | 443 | TCP | Allow |
| 200 | Allow-SSH-Admin | 203.0.113.0/24 | 22 | TCP | Allow |
| 65000 | AllowVNetInBound (default) | VirtualNetwork | Any | Any | Allow |
| 65001 | AllowAzureLoadBalancerInBound (default) | AzureLoadBalancer | Any | Any | Allow |
| 65500 | DenyAllInbound (default) | Any | Any | Any | Deny |

An HTTPS request from the internet matches priority 100 and is allowed. SSH from any other internet address skips both custom rules and hits DenyAllInbound. SSH from inside the virtual network is still allowed by AllowVNetInBound, so add a deny rule with a priority number lower than 65000 if you want to block it.

### What are the default NSG rules?

Every NSG comes with six default rules. You can't remove them, but custom rules with a lower priority number override them.

| Direction | Rule | Priority | Action |
|---|---|---|---|
| Inbound | AllowVNetInBound | 65000 | Allow traffic from VirtualNetwork |
| Inbound | AllowAzureLoadBalancerInBound | 65001 | Allow health probes from AzureLoadBalancer |
| Inbound | DenyAllInbound | 65500 | Deny everything else |
| Outbound | AllowVnetOutBound | 65000 | Allow traffic to VirtualNetwork |
| Outbound | AllowInternetOutBound | 65001 | Allow traffic to Internet |
| Outbound | DenyAllOutBound | 65500 | Deny everything else |

The inbound defaults block internet traffic. The outbound defaults allow it, which many people forget: a compromised VM can reach any internet address unless you add outbound deny rules.

### What are service tags and application security groups?

A service tag represents a group of IP address prefixes from an Azure service, such as `Storage`, `Internet`, `VirtualNetwork` or `AzureLoadBalancer`. Microsoft manages the prefixes and updates the tag when addresses change.

An [application security group](https://www.m365.fm/entity/application-security-groups/) (ASG) groups VM network interfaces by role, such as `AsgWeb` or `AsgDb`, so rules target the role instead of IP addresses. All NICs in an ASG must be in the same virtual network, and if a rule uses ASGs as both source and destination, both groups must be in the same virtual network. You also can't specify multiple service tags or multiple ASGs in a single rule.

## Should you apply an NSG to the subnet or the network interface?

Choose one level, not both. Microsoft Learn recommends associating an NSG with either the subnet or the network interface, because rules at both levels can conflict and lead to filtering problems that are hard to troubleshoot.

If you do use both, the order matters:

- **Inbound:** Azure processes the subnet NSG first, then the NIC NSG. Both must allow the traffic.
- **Outbound:** Azure processes the NIC NSG first, then the subnet NSG.

The same order applies to traffic between VMs in the same subnet. If you add a deny-all rule to a subnet NSG, VMs in that subnet can no longer talk to each other.

A practical default: one NSG per subnet, and ASGs for differences between VMs inside that subnet. That gives you per-role rules without a second NSG layer.

## What are the most common NSG mistakes?

These are the mistakes that show up most often in NSG reviews:

1. **Sensitive ports open to Any or Internet.** RDP (3389), SSH (22) and SQL Server (1433) should only accept trusted source ranges. For admin access, consider [Azure Bastion instead of an open RDP port](https://www.m365.fm/community/u/mirko-p/blog/azure-bastion-vs-jump-box/).
2. **Ignoring outbound rules.** AllowInternetOutBound permits everything. For sensitive subnets, add outbound denies and allow only required destinations.
3. **Wide port ranges.** Open the exact ports the application needs, not 1-65535.
4. **Hard-coded IP addresses.** Use service tags and ASGs so rules survive redeployments.
5. **NSGs on the gateway subnet.** Microsoft states that NSGs on the VPN gateway subnet are not supported.
6. **Denying ports Azure services need.** Services such as App Service Environments and Virtual Machine Scale Sets deploy into subnets and break if required ports are denied.

## How do you troubleshoot Azure network security group rules?

Start with effective security rules. This view shows the combined rules applied to a network interface from both the subnet NSG and the NIC NSG.

If traffic still doesn't behave as expected, use IP flow verify in [Azure Network Watcher](https://www.m365.fm/entity/azure-network-watcher/). It tells you whether a specific flow is allowed or denied and which rule is responsible.

For ongoing visibility, use virtual network flow logs. Creating new NSG flow logs is no longer supported, and NSG flow logs retire on September 30, 2027. After that date, existing NSG flow log resources are deleted, while records already in Azure Storage follow their retention policies.

Before you change a rule in production, run IP flow verify for the exact source, destination and port you expect to change. It shows which rule decides that flow today.

## Sources

- https://learn.microsoft.com/en-us/azure/virtual-network/network-security-groups-overview
- https://learn.microsoft.com/en-us/azure/virtual-network/network-security-group-how-it-works
- https://learn.microsoft.com/en-us/azure/virtual-network/service-tags-overview
- https://learn.microsoft.com/en-us/azure/virtual-network/application-security-groups
- https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/public-ip-addresses
- https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpn-gateway-settings
