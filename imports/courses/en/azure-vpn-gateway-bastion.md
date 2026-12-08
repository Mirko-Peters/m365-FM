# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure VPN Gateway vs Bastion: Sites, Users and VM Access (56 characters) |
| Meta description | When to use Azure VPN Gateway (site-to-site, point-to-site) or Azure Bastion for VM access, with SKUs, subnets, Entra ID sign-in and retirements in 2026. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-vpn-gateway-bastion/` |
| Main keyword | Azure VPN Gateway vs Azure Bastion |
| Search intent | Decision with a practical follow-up: "How do I connect my offices and remote admins to Azure, and how do I reach VMs without public IPs? Do I need VPN Gateway, Bastion or both?" Audience: Azure administrators who build hybrid connectivity or secure VM management access |
| Secondary keywords | Azure site-to-site VPN, Azure point-to-site VPN, VPN Gateway SKUs, GatewaySubnet, active-active VPN gateway, Azure Bastion SKUs, AzureBastionSubnet, Bastion Entra ID authentication, Bastion session recording, private-only Bastion, SSTP retirement, VPN Gateway vs ExpressRoute |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,393 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Azure VPN Gateway vs Azure Bastion". Page one shows the Microsoft Learn overview of VPN Gateway, the Azure networking design guide page "Developer and admin access to Azure VMs", the Cloud Adoption Framework page "Plan for virtual machine remote access", the Learn training unit "When to use Azure Bastion", an old Microsoft Q&A thread on Bastion vs point-to-site, a Microsoft Tech Community post on Bastion, and comparison sites such as Slashdot.

| Page | Strengths | Gaps |
|---|---|---|
| Learn VPN Gateway overview and design guide | correct current positioning, Bastion SKU table, SSTP warning | split across many pages; no worked example; no troubleshooting order |
| Cloud Adoption Framework remote access page | governance view | little on SKUs, subnets and NSGs |
| Q&A thread and comparison sites | the real question users ask | old answers, no current SKUs, no Entra ID sign-in, no retirements |
| Tech Community Bastion post | recent feature news | product view only, no VPN context |

**Gaps this article fills:** People search "VPN Gateway vs Bastion" because both promise "private access to Azure". This article separates the two jobs (network connectivity versus VM management access), shows when you need one, the other or both, and gives the admin details older guides miss: AZ SKUs only for new gateways, non-AZ retirement in September 2026, SSTP retirement, the gateway and Bastion subnet rules, Entra ID sign-in through Bastion (RDP in the portal still in preview), session recording limits, a troubleshooting order and two worked examples. Load balancing is unit 13; Azure Files is unit 15.

---

# Azure VPN Gateway vs Azure Bastion: Connect Sites and Users, Reach VMs Without Public IPs

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Azure VPN Gateway connects **networks and devices** to an Azure virtual network through encrypted tunnels: offices with site-to-site, single users with point-to-site, and virtual networks with each other [1]. Azure Bastion gives administrators **RDP and SSH to VMs** over TLS on port 443, from the portal or a native client, without public IPs on the VMs [10]. Use VPN Gateway when people or systems need the whole network. Use Bastion when admins only need to log on to VMs. Many environments run both, and Bastion can even reach on-premises machines over a VPN [17][19].

> **Key takeaways**
> - VPN Gateway is network connectivity. It runs on Azure-managed VMs in a subnet that must be named **GatewaySubnet**, /27 or larger, and takes 45 minutes or more to create [3].
> - New gateways use AZ SKUs (VpnGw1AZ to VpnGw5AZ) or Basic. You can no longer create non-AZ VpnGw1-5 gateways, and they were scheduled to retire in September 2026 [2][4][8].
> - Basic is for dev and test only: no BGP, no RADIUS, no IPv6, 100 Mbps, and PowerShell or CLI only [2].
> - SSTP for point-to-site is retiring: no new enablement since August 31, 2026, and no SSTP connections after March 31, 2027 [7]. Use OpenVPN or IKEv2. Entra ID sign-in for VPN works only with OpenVPN [6].
> - Bastion is VM access. It needs **AzureBastionSubnet**, /26 or larger, and a Standard static public IP, except Developer and private-only Premium [12].
> - Entra ID sign-in through Bastion is generally available for SSH but still **public preview for RDP in the portal**, as of December 2026 [14]. Session recording needs Premium and does not work together with Entra ID RDP in the portal yet [15].

> **About this unit:** This is unit 14 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit shows how to connect sites and users to Azure and how to reach VMs without public IPs. The previous unit covers [Load Balancer or Application Gateway](https://www.m365.fm/learn/course/azure-administration-professional/azure-load-balancer-vs-application-gateway/); the next one covers [Azure Files or NetApp Files](https://www.m365.fm/learn/course/azure-administration-professional/azure-files-vs-netapp-files/).

## VPN Gateway vs Bastion: two different jobs

The confusion comes from the word "access". VPN Gateway and Bastion solve different problems.

| Question | Azure VPN Gateway | Azure Bastion |
|---|---|---|
| What it connects | Networks and devices to a virtual network [1] | An admin's browser or RDP/SSH client to one VM at a time [10] |
| Protocols carried | Any IP traffic: SMB, SQL, HTTP, AD, RDP | RDP and SSH only [10] |
| Who uses it | Offices, data centers, remote workers, other VNets | Administrators and developers |
| Client software | VPN device or VPN client | Browser; native RDP/SSH client with Standard or Premium [10] |
| Identity | Pre-shared key (S2S); certificate, Entra ID or RADIUS (P2S) [6] | Azure RBAC plus VM credentials or Entra ID [14] |
| Subnet | GatewaySubnet, /27 or larger [3] | AzureBastionSubnet, /26 or larger [12] |
| Public IP | Standard SKU public IP on the gateway [2] | Standard static public IP, except Developer and private-only [12] |
| Billing | Hourly per gateway SKU plus egress [1] | Hourly per SKU plus egress after 5 GB; Developer free [11] |

Microsoft's design guide puts it the same way: Bastion is for browser-based RDP or SSH without public IPs, and point-to-site VPN is for "full virtual network access for an admin team, not just RDP and SSH" [19]. It names a third option, Just-in-Time VM access, which opens management ports only on request for VMs that still have public IPs [19].

The two videos in this unit follow this split. "Azure VPN Gateway Explained: Site-to-Site vs Point-to-Site" covers tunnels, SKUs, routing and troubleshooting. "Azure Bastion Explained: Secure RDP and SSH Without Public IPs" covers the jumpbox problem, Bastion's architecture, Entra ID sign-in and SKUs. Both are mostly accurate; this article flags the points that changed.

## Azure VPN Gateway: how it works

Microsoft describes VPN Gateway as a service to "send encrypted traffic between an Azure virtual network and on-premises locations over the public Internet" and between virtual networks "over the Microsoft network" [1]. A VPN gateway is "composed of two or more Azure-managed VMs" deployed to the gateway subnet [3]. You never patch them. You do wait: creation "can take 45 minutes or more" [3].

### Connection types

| Type | Connects | Typical use |
|---|---|---|
| Site-to-site (S2S) | An on-premises VPN device to the gateway with IPsec/IKE [1] | Office or data center, always on |
| Point-to-site (P2S) | One client device with OpenVPN, IKEv2 or SSTP [1] | Remote admins, developers, small teams |
| VNet-to-VNet | Two Azure gateways [1] | Linking VNets across regions or tenants (peering is usually simpler, see unit 12) |
| ExpressRoute coexistence | S2S VPN as a failover path for ExpressRoute [1] | Backup for a private circuit |

The video's memory aid works: one place, site-to-site; one person, point-to-site; Azure to Azure, VNet-to-VNet.

### Gateway SKUs as of December 2026

Microsoft lists these SKUs for new gateways, all zone-redundant except Basic [2]:

| SKU | S2S tunnels | P2S IKEv2/OpenVPN connections | Aggregate throughput benchmark | BGP |
|---|---|---|---|---|
| Basic | 10 | IKEv2 only, OpenVPN not supported | 100 Mbps | No |
| VpnGw1AZ (Gen1) | 30 | 250 | 650 Mbps | Yes |
| VpnGw2AZ (Gen2) | 30 | 500 | 1.25 Gbps | Yes |
| VpnGw3AZ (Gen2) | 30 | 1,000 | 2.5 Gbps | Yes |
| VpnGw4AZ (Gen2) | 100 | 5,000 | 5 Gbps | Yes |
| VpnGw5AZ (Gen2) | 100 | 10,000 | 10 Gbps | Yes |

Four facts from the SKU page change how you size [2]:

1. **The throughput is shared.** "All VPN tunnels share the available gateway bandwidth" [1]. Many P2S users can slow S2S traffic, and "a single P2S or S2S connection can have a much lower throughput" [2]. The video makes the same point, and it is the most important sizing rule.
2. **Basic is a lab SKU.** It "shouldn't be used for production purposes", has no IPv6 or RADIUS, and "can only be configured using PowerShell or Azure CLI" [2].
3. **A Standard public IP is mandatory** for new gateways [2].
4. **More than 100 S2S tunnels** means Virtual WAN, not VPN Gateway [2].

**Non-AZ SKUs are gone for new builds.** Since November 1, 2025 you cannot create VpnGw1-5 gateways without availability zone support [4]. Microsoft's what's new page lists September 2026 as the non-AZ retirement [8]. Existing non-AZ gateways "will no longer allow configuration changes" after the rollout, and the fix is to migrate to the matching AZ SKU, which is expected to cause no downtime within the same SKU family [4]. The video already advises building on AZ SKUs, which is correct. Its statement that a later upgrade needs a temporary shutdown applies to moving between SKU families; Microsoft says cross-family migration "might" cause downtime consistent with a resize [4].

### Route-based, not policy-based

A route-based gateway uses routing tables and supports multiple tunnels, P2S, BGP and active-active. A policy-based gateway runs only on Basic, uses IKEv1 and allows one S2S tunnel and no P2S [2]. Since October 1, 2023 you cannot create a policy-based gateway in the portal, and you "can't convert a policy-based gateway to route-based"; you must delete and recreate it [3]. The video states both points correctly. If an old firewall only speaks policy-based VPN, Microsoft offers "PolicyBasedTrafficSelectors" on a route-based gateway instead [2].

### High availability: active-standby, active-active, dual redundancy

Every gateway has two instances, active-standby by default. On planned maintenance, S2S connectivity "should be restored within 10 to 15 seconds"; unplanned failover takes "about 1 to 3 minutes in the worst case", and P2S users are disconnected and must reconnect [5].

In **active-active** mode each instance has its own public IP and both build tunnels to your on-premises device; on a failure the other tunnel already carries traffic [5]. The cost is "the same as active-passive" [1]; you pay for the second public IP. The most reliable design combines an active-active gateway with two on-premises VPN devices for "a full mesh connectivity of 4 IPsec tunnels" [5]. BGP is supported on every SKU except Basic [2] and lets both sides learn routes automatically, so a new Azure subnet appears on-premises without manual edits.

### Point-to-site: protocols and sign-in

P2S supports three tunnel types [6]:

- **OpenVPN:** TLS-based, works on Windows, macOS, Linux, iOS and Android, passes most firewalls on TCP 443.
- **IKEv2:** standards-based IPsec, used for example from macOS.
- **SSTP:** Windows only, proprietary TLS. **Retiring.** The SSTP retirement page says that from August 31, 2026 "Microsoft no longer supports enabling the SSTP protocol on VPN gateways", and from March 31, 2027 "existing SSTP-enabled gateways can no longer be used to establish SSTP connections" [7]. SSTP is also capped at 128 concurrent connections on every SKU [7].

The video still presents SSTP as a normal choice for Windows. That is outdated. Plan OpenVPN or IKEv2 for everything new, and migrate SSTP clients before March 2027.

Authentication options are certificate, Microsoft Entra ID or RADIUS [6]. Entra ID gives you Conditional Access and MFA for VPN, but "is supported only for the OpenVPN protocol" and clients "must use the Azure VPN Client" [6]. Microsoft also retired the Azure VPN Client for Linux (preview) on August 31, 2026 [8]; check the current Linux client guidance before you roll out OpenVPN to Linux users.

### VPN Gateway or ExpressRoute?

ExpressRoute extends your network "into the Microsoft cloud over a private connection with the help of a connectivity provider" [9]. Because it does not use the public internet, Microsoft says it offers "more reliability, faster speeds, consistent latencies, and higher security" [9]. It costs more and needs a provider. Start with VPN Gateway unless you need predictable private bandwidth. The two can coexist, with S2S VPN as a failover path [1], as the video recommends.

## Azure Bastion: how it works

Microsoft describes Bastion as "a fully managed PaaS service that provides secure and seamless RDP/SSH connectivity to your virtual machines directly over TLS from the Azure portal, or via the native SSH or RDP client" [10]. The VMs need "no public IP address, agent, or special client software" [10]. Your browser talks to Bastion over 443; Bastion talks RDP or SSH to the VM's private IP inside the virtual network.

The Bastion video explains the problem it replaces: jumpbox VMs with public IPs and open RDP ports, scanned every day, needing patches, antivirus and baselines. That argument holds. Bastion is a managed service, so the host itself is no longer yours to patch.

### SKUs as of December 2026

| Feature | Developer | Basic | Standard | Premium |
|---|---|---|---|---|
| Dedicated host, AzureBastionSubnet | No (shared) | Yes | Yes | Yes |
| VMs in peered VNets | No | Yes | Yes | Yes |
| Concurrent connections | 1 VM at a time | 40 RDP / 80 SSH (2 instances) | Up to 1,000 RDP / 2,000 SSH (2 to 50 instances) | Same as Standard |
| Native client (Azure CLI), file transfer | No | No | Yes | Yes |
| Shareable links, IP-based connection, custom ports | No | No | Yes | Yes |
| Session recording | No | No | No | Yes |
| Private-only (no public IP) | No | No | No | Yes |
| Hourly charge | Free | Paid | Paid | Paid |

Source for the table: the Bastion SKU comparison [11]. Microsoft notes that "the cost difference between Standard and Premium is marginal" and recommends Premium for production [11]. You can upgrade a SKU (about 10 minutes) but not downgrade; that needs delete and recreate [11]. Outbound data is free for the first 5 GB a month [11].

The video quotes hourly prices for each SKU, including a Premium price slightly below Standard. That part is wrong. The Azure Retail Prices API lists, for East US as of December 2026, $0.19 per hour for Basic, $0.29 for Standard and $0.45 for Premium, each with two instances; extra scale units cost $0.14 (Standard) or $0.22 (Premium) per hour [20]. Premium costs more than Standard, so weigh session recording and private-only against the difference. Prices vary by region.

### Subnet, public IP and NSG

For Basic, Standard and Premium [12]:

- A subnet named exactly **AzureBastionSubnet**, **/26 or larger**. Older /27 deployments keep working, but /26 has been the minimum since November 2, 2021.
- A **Standard**, **Static** public IP, unless you deploy private-only Premium.
- No user-defined routes: "UDR isn't supported on an Azure Bastion subnet" [18].

If you put an NSG on AzureBastionSubnet, it needs these rules [13]:

| Direction | Source | Destination | Ports | Purpose |
|---|---|---|---|---|
| Inbound | Internet (or your IP ranges) | Any | 443 | Users connect |
| Inbound | GatewayManager | Any | 443 | Control plane |
| Inbound | AzureLoadBalancer | Any | 443 | Health probes |
| Inbound | VirtualNetwork | VirtualNetwork | 8080, 5701 | Bastion host communication |
| Outbound | Any | VirtualNetwork | 22, 3389 | Sessions to VMs |
| Outbound | Any | AzureCloud | 443 | Logs and metering |
| Outbound | VirtualNetwork | VirtualNetwork | 8080, 5701 | Bastion host communication |
| Outbound | Any | Internet | 80 | Session and certificate validation |

On the **VM subnet**, allow 3389 or 22 inbound from the AzureBastionSubnet range [13], and remove any rule that allows RDP or SSH from the internet. That last step is the point of the whole exercise.

### Sign in with Entra ID instead of local accounts

The video calls Entra ID integration the feature that "changes everything", because local VM passwords were the remaining weak spot. With it you sign in with your organizational identity and get MFA and Conditional Access [14]. The current status matters, as of December 2026:

- **SSH in the portal:** generally available.
- **RDP in the portal:** **public preview** [14].
- Portal connections need Basic or higher; native client connections need Standard or higher [14].
- Windows VMs need Windows 10 20H2 or later, Windows 11 21H2 or later, or Windows Server 2022 or later, with the **AADLoginForWindows** extension. Linux VMs need **AADSSHLoginForLinux** [14].
- Roles: **Virtual Machine Administrator Login** or **Virtual Machine User Login**, plus **Reader** on the VM, its NIC, the Bastion resource and, for peered setups, the target VNet [14].

The video lists the two login roles but not the Reader roles. Missing Reader on the NIC or Bastion is a common reason why the Entra ID option does not appear: if any requirement is missing, "the option doesn't appear" [14]. Entra guest users cannot use Entra authentication to VMs through Bastion [18].

### Session recording and private-only

**Session recording** (Premium) records graphical sessions to a storage account. Limits as of December 2026 [15]: it records all sessions on that Bastion host, it does not work with native client connections, it cannot be used together with Entra ID RDP in the portal, and immutable storage policies and blob versioning must be off. Viewers need **Storage Blob Data Reader**.

**Private-only** (Premium) deploys Bastion without a public IP; users reach it over ExpressRoute private peering or VPN [16]. You must choose it at deployment and cannot convert an existing Bastion; on-premises clients need IP-based connection enabled [16].

### Bastion over VPN: reaching on-premises machines

With Standard or Premium, **IP-based connection** lets Bastion connect to a machine by IP "over an ExpressRoute circuit or VPN site-to-site connection", including on-premises servers that are not Azure resources [17]. This is where the two services meet. The video mentions it briefly; for hybrid estates it is one of Bastion's most useful features.

## Setting it up: admin paths

### Site-to-site VPN in the portal

1. On the hub VNet, add a subnet named **GatewaySubnet**, /27 or larger [3]. Do not attach an NSG or a 0.0.0.0/0 route; keep BGP route propagation enabled [3].
2. **Virtual network gateways > Create.** Gateway type **VPN**, an AZ SKU, Generation 2 for VpnGw2AZ and up, active-active if you have two public IPs. Start it and wait 45 minutes or more [3].
3. **Local network gateways > Create:** the public IP of your office device and its address ranges, or BGP settings.
4. On the gateway, **Connections > Add:** type **Site-to-site (IPsec)**, the local network gateway and a strong pre-shared key.
5. Configure the on-premises device with the same key and IPsec/IKE settings, then check the connection status.

### Point-to-site with Entra ID

1. On the gateway, open **Point-to-site configuration**.
2. Set a client address pool that does not overlap Azure or on-premises ranges.
3. Tunnel type **OpenVPN (SSL)**, authentication type **Microsoft Entra ID** with your tenant values [6].
4. Download the VPN client profile and import it into the Azure VPN Client.
5. Create a Conditional Access policy for the VPN app that requires MFA.

### Bastion in the portal

1. Add **AzureBastionSubnet**, /26 or larger, to the hub VNet [12].
2. **Bastions > Create**, SKU Standard or Premium, a new Standard static public IP (or private-only for Premium).
3. Enable the features you need: native client, IP-based connection, session recording.
4. Assign roles and install the Entra login extension on the VMs [14].
5. Remove public IPs and internet RDP/SSH rules from the VMs.

## Worked example 1: a 600-user company with two offices

**Situation.** Headquarters with 450 users and a branch with 150. Azure hosts a file server, an ERP app and domain controllers in a hub-and-spoke network. Twenty IT admins and contractors manage the VMs. Today two VMs have public IPs for RDP. Security wants MFA on every admin login and a record of contractor sessions.

**Connectivity.**

| Need | Design |
|---|---|
| Both offices to Azure, always on | VpnGw2AZ, active-active, BGP, one S2S connection per office |
| 30 laptop users who need ERP from home | P2S, OpenVPN, Entra ID, Conditional Access with MFA |

The team sizes for shared throughput: two offices plus up to 30 P2S users stay well within VpnGw2AZ's 1.25 Gbps benchmark, with room to grow [2].

**VM management.**

| Need | Design |
|---|---|
| Admin RDP and SSH to all spokes | Bastion Premium in the hub, peered spokes |
| MFA on admin sign-in | Entra ID for SSH (GA); Entra ID RDP tested as preview, local admin accounts kept as fallback for now [14] |
| Contractor session records | Session recording on Premium, for contractor sessions only, because recording and Entra ID RDP in the portal cannot be combined yet [15] |
| Reach two on-premises servers | IP-based connection over the S2S VPN [17] |

The team solves the recording conflict with a second, recording-enabled Premium Bastion in a separate hub VNet used only by contractors, who sign in with local accounts. Because "Bastion records ALL sessions" on a recording-enabled host [15], keeping two hosts separates the use cases cleanly.

**Cleanup.** Both public IPs are removed from the VMs. The VM subnet NSGs allow 3389 and 22 only from the AzureBastionSubnet range.

## Worked example 2: a tunnel that will not come up

**Symptom.** A new S2S connection shows "Not connected" after the office firewall was configured.

The video gives a good troubleshooting order, and it matches Microsoft's requirements. Work through it top down:

1. **Subnet.** Is the subnet named exactly GatewaySubnet? Is there an NSG or a 0.0.0.0/0 route on it? Both are unsupported [3].
2. **Route propagation.** Is BGP route propagation enabled on the gateway subnet? "If BGP route propagation is disabled, the gateway won't function" [3].
3. **Keys and policies.** Does the pre-shared key match exactly? Do IKE version and IPsec/IKE parameters match on both sides? A Basic policy-based gateway only does IKEv1 [2].
4. **Address ranges.** Do Azure and on-premises ranges overlap? Overlaps break routing.
5. **P2S only.** Expired client certificates or an outdated client profile; download and import the profile again.
6. **Let Azure diagnose.** Run **VPN troubleshoot** in Network Watcher on the gateway or connection. It works for route-based gateways and S2S or VNet-to-VNet connections, not for policy-based gateways or P2S [21].

In this case step 3 found it: the firewall proposed IKEv1, but the connection was set to IKEv2 only.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Using VPN Gateway only to give admins RDP | Full network access for a few logins, more attack surface | Bastion for RDP/SSH; P2S only for those who need the network [19] |
| Basic gateway in production | No BGP, limited support, 100 Mbps | VpnGw1AZ or higher [2] |
| GatewaySubnet /29 or with an NSG | Can't create other SKUs; gateway may fail | /27 or larger, no NSG, propagation on [3] |
| New P2S with SSTP | Stops working by March 31, 2027 | OpenVPN or IKEv2 [7] |
| Sizing by one tunnel's speed | Users disappointed | All tunnels share the aggregate [1] |
| AzureBastionSubnet /27 for a new deployment | Deployment fails | /26 or larger [12] |
| Bastion deployed, VM public IPs left in place | Same exposure as before | Remove public IPs and internet RDP/SSH rules |
| Only "Virtual Machine User Login" assigned | Entra option missing in Bastion | Add Reader on VM, NIC, Bastion and VNet [14] |
| Expecting session recording with every login type | Native client and Entra RDP sessions not recorded | Plan around the limits [15] |

## Limits, retirements and pricing (as of December 2026)

- **Non-AZ VPN SKUs:** no new creation since November 1, 2025; retirement was scheduled for September 30, 2026, so migrate any that remain to AZ SKUs now [4][8].
- **Legacy Standard and HighPerformance VPN SKUs:** retirement was scheduled for June 2026; migrate any that remain [8].
- **Basic public IPs on VPN gateways:** deprecation moved to end of June 2026 [8]; new gateways need a Standard public IP [2].
- **SSTP:** no new enablement since August 31, 2026; connections end March 31, 2027 [7]. Microsoft's design guide gives March 31, 2026 for the first date [19]; the dedicated retirement page [7] is newer and is used here.
- **Bastion Entra ID RDP in the portal:** public preview [14].
- **VPN pricing:** hourly compute per SKU plus egress; traffic between VNets in the same region is free; active-active costs the same as active-standby [1].
- **Bastion pricing:** hourly per SKU, Developer free, first 5 GB of outbound data free [11]. East US list prices: Basic $0.19, Standard $0.29, Premium $0.45 per hour [20].

## FAQ

### What is the difference between Azure VPN Gateway and Azure Bastion?

VPN Gateway connects networks and devices to an Azure virtual network through encrypted tunnels, so any protocol can flow [1]. Bastion only brokers RDP and SSH sessions to VMs over TLS 443, without public IPs on the VMs [10].

### Do I need a VPN to use Azure Bastion?

No. Users reach Bastion over the internet on port 443 from the portal or a native client [10]. You only need VPN or ExpressRoute for private-only Bastion or to reach on-premises machines with IP-based connection [16][17].

### Which VPN Gateway SKU should I choose?

For production, an AZ SKU from VpnGw1AZ upward, sized by total throughput and tunnel count because all tunnels share the bandwidth [1][2]. Basic is for dev and test only [2].

### Can I still create a policy-based VPN gateway?

Only on the Basic SKU and only with PowerShell or CLI; the portal stopped offering it on October 1, 2023, and you cannot convert it to route-based later [2][3].

### Is SSTP still supported for Azure point-to-site VPN?

Only on gateways where it was already enabled, and only until March 31, 2027. Since August 31, 2026 you cannot enable it [7]. Move to OpenVPN or IKEv2.

### Can I sign in to Azure VMs through Bastion with Entra ID and MFA?

Yes for SSH (generally available) and in public preview for RDP in the portal, as of December 2026. You need the Entra login extension on the VM and the VM login role plus Reader roles [14].

### What subnet size does Azure Bastion need?

A subnet named AzureBastionSubnet with /26 or larger for Basic, Standard and Premium [12]. The Developer SKU needs no subnet [11].

### How long does it take to create an Azure VPN gateway?

45 minutes or more [3]. Plan it into change windows.

## Conclusion and next steps

VPN Gateway and Bastion are not competitors. VPN Gateway extends your network: offices, remote users and other VNets reach Azure as if they were on the same network. Bastion narrows access: admins reach a VM's console and nothing else, with no public IP on the VM. Most organizations need both, and Bastion can use the VPN to reach on-premises machines too.

Do this next:

1. Check your VPN gateways for non-AZ or legacy SKUs and Basic public IPs and migrate them.
2. Find P2S configurations with SSTP and plan the move to OpenVPN with Entra ID before March 2027.
3. Deploy Bastion in the hub, remove public IPs from VMs and close RDP/SSH from the internet.
4. Test Entra ID sign-in through Bastion and assign the login and Reader roles.
5. Decide whether you need Premium for session recording or private-only access.

Continue with [unit 15 on Azure Files or NetApp Files](https://www.m365.fm/learn/course/azure-administration-professional/azure-files-vs-netapp-files/), where the VPN you just built carries SMB traffic from your offices. Related units: [virtual networks and DNS](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-network-vnet/) for the hub-and-spoke foundation, [Azure RBAC explained](https://www.m365.fm/learn/course/azure-administration-professional/azure-rbac-explained/) for the login roles, and [Azure virtual machines](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-machines-guide/) for the VMs you manage. Glossary entries on m365.fm: [Azure VPN Gateway](https://www.m365.fm/entity/azure-vpn-gateway/), [Azure Bastion](https://www.m365.fm/entity/azure-bastion/), [Azure ExpressRoute](https://www.m365.fm/entity/azure-expressroute/), [Azure Virtual WAN](https://www.m365.fm/entity/azure-virtual-wan/), [Conditional Access](https://www.m365.fm/entity/conditional-access/) and [Zero Trust](https://www.m365.fm/entity/zero-trust/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read from their published source in the MicrosoftDocs GitHub repository (azure-docs); "last updated" is the page's ms.date.

1. What is Azure VPN Gateway? (last updated June 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpngateways (S)
2. About gateway SKUs (last updated June 11, 2026; SKU table include June 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/vpn-gateway/about-gateway-skus (S)
3. About VPN Gateway configuration settings (last updated March 31, 2025; gateway subnet route and NSG note). Microsoft Learn. https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-about-vpn-gateway-settings (S)
4. VPN Gateway SKU consolidation and migration (last updated August 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/vpn-gateway/gateway-sku-consolidation (S)
5. Design highly available gateway connectivity (last updated March 31, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/vpn-gateway/vpn-gateway-highlyavailable (S)
6. About point-to-site VPN (last updated August 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/vpn-gateway/point-to-site-about (S)
7. SSTP protocol retirement and connections migration (last updated August 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/vpn-gateway/ikev2-openvpn-from-sstp (S)
8. What's new in Azure VPN Gateway? (last updated May 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/vpn-gateway/whats-new (S)
9. What is Azure ExpressRoute? (last updated August 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-introduction (S)
10. What is Azure Bastion? (last updated February 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/bastion/bastion-overview (S)
11. Choose the right Azure Bastion SKU to meet your needs (last updated November 24, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/bastion/bastion-sku-comparison (S)
12. About Bastion configuration settings (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/bastion/configuration-settings (S)
13. Working with NSG access and Azure Bastion (last updated February 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/bastion/bastion-nsg (S)
14. Configure Microsoft Entra ID authentication for Azure Bastion (last updated August 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/bastion/bastion-entra-id-authentication (S)
15. Configure Bastion session recording (last updated April 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/bastion/session-recording (S)
16. Deploy Bastion as private-only (last updated March 31, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/bastion/private-only-deployment (S)
17. About Azure Bastion IP-based connection (last updated March 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/bastion/connect-ip-address (S)
18. Azure Bastion FAQ (last updated December 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/bastion/bastion-faq (S)
19. Developer and admin access to Azure VMs (Azure networking design guide; last updated June 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/networking/design-guide/developer-admin-access (S)
20. Azure Retail Prices API, service "Azure Bastion", region East US (retail list prices, queried December 8, 2026). Microsoft. https://prices.azure.com/api/retail/prices?$filter=serviceName%20eq%20%27Azure%20Bastion%27%20and%20armRegionName%20eq%20%27eastus%27 (S)
21. VPN troubleshoot overview (last updated September 23, 2025). Microsoft Learn, Azure Network Watcher. https://learn.microsoft.com/en-us/azure/network-watcher/vpn-troubleshoot-overview (S, opened December 8, 2026 in Round B)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Cloud Adoption Framework "Plan for virtual machine remote access", Microsoft Learn training unit "When to use Azure Bastion", Microsoft Q&A "Azure Bastion vs Azure VPN point-to-site", Microsoft Tech Community "Azure Bastion: enterprise-grade secure access made simple", Slashdot comparison page.

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 14 "VPN Gateway and Bastion" (modules[13], guide slug `azure-vpn-gateway-bastion`). Videos: MVme1myD3d0 "Azure VPN Gateway Explained: Site-to-Site vs Point-to-Site" (13:59; German transcript read) and l9Lh_b41OlY "Azure Bastion Explained: Secure RDP and SSH Without Public IPs" (11:34; English summary and German transcript read).
- Video statements checked: 45 minutes creation, GatewaySubnet name, Basic 100 Mbps/10 tunnels/no BGP, VpnGw1AZ 650 Mbps/30 tunnels, VpnGw5AZ 10 Gbps/100 tunnels, policy-based not in portal since late 2023 and not convertible, active-active same price, dual redundancy with 4 tunnels, route propagation must be on, no NSG on GatewaySubnet: all confirmed [2][3][5][1]. SSTP presented as a normal option: outdated, flagged [7]. "Upgrade requires temporary shutdown": only for cross-family changes [4], clarified. Bastion video: /26 and 64 addresses (the German transcript reads "/20", likely a transcription slip; docs say /26 [12]); Entra ID sign-in presented as complete: RDP in the portal is still public preview [14], flagged; Reader roles missing in video, added; SKU features correct [11]; hourly prices (Basic about $0.19, Standard $0.29, Premium $0.27): Basic and Standard confirmed, Premium is $0.45 per the Retail Prices API [20], corrected in Round A.
- SSTP date conflict: design guide [19] says enablement ended March 31, 2026; dedicated retirement page [7] (newer, August 27, 2026) says August 31, 2026. Article uses [7] and notes the difference. Recheck.
- Boundaries: VNets, peering and hub-and-spoke are unit 12; RBAC basics unit 2; load balancing unit 13. Not repeated.
- Our recommendation, not from a source: both worked examples (illustrative, including the two-Bastion workaround), the common mistakes table, the "do this next" list.
- Volatile: SKU retirements, SSTP timeline, Entra ID RDP preview status, Bastion and VPN prices. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- No source article existed for this course. Draft written from the German transcripts of MVme1myD3d0 and l9Lh_b41OlY, the English summary of l9Lh_b41OlY and 19 Microsoft Learn pages opened today via the MicrosoftDocs azure-docs GitHub source. One WebFetch to the Azure Bastion pricing page returned no figures (prices load with JavaScript).
- Internal links: course page (3x), units 13 (previous), 15 (next), 12, 2, 7 (slugs from `artikel-slugs.txt`, written in parallel); entities azure-vpn-gateway, azure-bastion, azure-expressroute, azure-virtual-wan, conditional-access, zero-trust, mirko-peters (verified in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,297.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- SSTP retirement checked: the dedicated page [7] (August 27, 2026) says no new enablement from August 31, 2026 and no connections after March 31, 2027; the design guide [19] still says March 31, 2026 for the first step. Article keeps [7] and notes the conflict. Confirmed.
- Bastion Entra ID: RDP in the portal still public preview, SSH GA, Reader roles and OS versions as stated [14]; session recording limits confirmed [15]; Bastion SKU limits, /26 subnet and "marginal" quote confirmed [11][12]. VPN SKU table, non-AZ consolidation dates and what's new rows confirmed [2][4][8].
- Corrected: video's Bastion Premium price. Azure Retail Prices API (East US): Basic $0.19, Standard $0.29, Premium $0.45 per hour, extra scale units $0.14/$0.22; new source [20]. Non-AZ retirement wording changed to past (scheduled September 30, 2026).
- Open: Retail API lists new Bastion meters "RDP Vision Recording" and "SSH Vision Data Processed" (from November 2026) with no matching docs found; not mentioned in the article.
- Word count (`wc -w`, H1 to end of conclusion) after Round A: 4,353. No exam codes, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer before the first H2; main keyword added to the first H2. Meta title 56, meta description 153 characters; FAQ 8; course page linked 2x; prev (unit 13) and next (unit 15) links correct.
- Expert additions: troubleshooting step 6 with Network Watcher VPN troubleshoot (route-based S2S and VNet-to-VNet only), new source [21]; the IKE example now describes a connection set to IKEv2 only (route-based VpnGw SKUs accept IKEv1). Legacy SKU line reworded as a past scheduled date.
- No overlap with units 13, 15, 16 found. Open: Round A notes on SSTP date conflict and new Bastion meters remain.
- Word count (`wc -w`, H1 to end of conclusion) after Round B: 4,393. No exam codes, no em dashes, no YouTube links.
