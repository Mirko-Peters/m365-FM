---
title: "Microsoft 365 VPN Split Tunneling: What to Send Around the VPN"
summary: "Microsoft 365 VPN split tunneling routes the Optimize endpoints for Teams, SharePoint and Exchange Online directly, while other traffic stays in the VPN."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [virtual-private-network, microsoft-365, teams, zero-trust, entra-private-access]
video: wXNEIxFQDgA
video_title: "Stop Using Your Work VPN for Microsoft 365? (The Truth)"
video_date: 2026-11-29
keypoints:
  - "Microsoft recommends a VPN split tunnel that sends the Optimize category of Microsoft 365 endpoints directly to the service instead of through the corporate VPN."
  - "Optimize endpoints cover Exchange Online, SharePoint and Teams, are currently about 20 IP subnets and carry around 70-80% of Microsoft 365 traffic volume."
  - "Microsoft recommends configuring the split tunnel with the published IP ranges, not FQDNs, because FQDN or AppID rules may not cover key scenarios."
  - "Learn's route example for Teams media uses the IP subnets 52.112.0.0/14, 52.122.0.0/15 and 2603:1063::/38."
  - "The exception is users in China connecting to the worldwide Microsoft 365 service, where cross-border congestion makes direct egress performance variable."
  - "Microsoft says implementation can take as little as a few hours, depending on the VPN platform and network architecture."
faq:
  - q: "Does split tunneling for Microsoft 365 send all internet traffic outside the VPN?"
    a: "No. Microsoft's recommended model is a forced tunnel with a few trusted exceptions. Only the Optimize endpoints go direct. All other traffic, including general internet browsing and consumer services such as OneDrive.live.com, keeps its current routing through the VPN and existing policies still apply."
  - q: "Can I keep Teams signaling in the VPN and only split out media?"
    a: "Yes. Microsoft Learn says Teams signaling runs over HTTPS, is not as latency sensitive as media and is marked as Allow, so it can safely stay in the VPN. The media streams are what you route direct with the Optimize IP subnets."
  - q: "Does split tunneling work for Teams in the browser?"
    a: "In Microsoft Edge, yes. Microsoft Learn states that Microsoft Edge 96 and later supports VPN split tunneling for peer-to-peer traffic, for example for Teams web clients, with an extra step on the WebRtcRespectOsRoutingTableEnabled policy. Learn does not cover other browsers."
  - q: "How often do the Optimize IP ranges change?"
    a: "Microsoft describes the Optimize endpoints as having a low rate of change, but they do change. Pull them from the Microsoft 365 IP address and URL web service instead of typing them in by hand, and review your VPN configuration whenever the list is updated."
  - q: "Is split tunneling still needed if we use a cloud secure web gateway?"
    a: "Microsoft says cloud secure web gateways can work well if they are highly available, performant and close to users. Even then, Microsoft still strongly recommends sending Optimize-marked Microsoft 365 traffic directly to the service."
---

Microsoft 365 VPN split tunneling means routing the small, published set of Optimize endpoints for Teams, SharePoint and Exchange Online directly to Microsoft over the user's local internet connection, while all other traffic stays in the corporate VPN. Microsoft recommends it because a forced tunnel hairpins latency-sensitive cloud traffic through on-premises equipment that was never sized for it.

In practice, you add the Optimize IP ranges as exclusions in your VPN client policy. The VPN keeps carrying internal systems and general internet traffic, and the high-volume Microsoft 365 traffic takes the direct path.

## Why does a work VPN slow down Microsoft 365?

A forced tunnel sends every connection back into the on-premises network first, so Microsoft 365 traffic has to cross the VPN concentrator, proxies and firewalls before it reaches the internet. That adds latency and load.

Microsoft Learn describes how traffic has flipped. Many customers report that around 80% of their network traffic used to go to internal sources. In 2020 that share dropped to around 20% or lower. A VPN built for the old pattern now carries mostly cloud traffic. Microsoft calls this a network hairpin: traffic bound for a destination is first sent to an intermediate location. Its connectivity principles say the shortest, most direct route between the user and the closest Microsoft 365 endpoint offers the best performance.

Real-time media suffers first. If Teams calls stutter only when users are on the VPN, the tunnel is the likely cause. My [Teams slow performance checklist](https://www.m365.fm/community/u/mirko-p/blog/fix-slow-performance-in-microsoft-teams-checklist/) covers the other causes.

## What is Microsoft 365 VPN split tunneling?

Split tunneling is a VPN configuration where a tightly scoped set of endpoints is split out of the forced tunnel and sent directly to the Microsoft 365 service through the user's local interface.

Microsoft publishes its endpoints in categories such as Optimize and Allow. Split tunneling targets **Optimize**. According to Learn, Optimize endpoints are:

- Microsoft-owned and managed, hosted on Microsoft infrastructure
- Dedicated to core workloads: Exchange Online, SharePoint and Microsoft Teams
- Published as IP ranges with a low rate of change, currently 20 IP subnets
- High volume or latency sensitive, around 70-80% of Microsoft 365 traffic volume
- Secured by controls in the service rather than inline on the network

That ratio is the reason the change pays off: a handful of routes removes most of the Microsoft 365 load from the VPN.

## Which VPN model does Microsoft recommend for Microsoft 365?

Microsoft's guidance moves customers from a full forced tunnel to model 2, a forced tunnel with a small number of trusted exceptions. Learn calls it achievable with relatively little effort and with "enormous benefits" to performance.

| Model | What goes through the VPN | When it fits |
|---|---|---|
| 1. Forced tunnel | 100% of traffic, including Microsoft 365 | Legacy setups. High VPN load, poor Microsoft 365 performance |
| 2. Forced tunnel with a few trusted exceptions | Everything except the Optimize endpoints | The quick win Microsoft focuses on |
| 3. Forced tunnel with broad exceptions | Everything except whole services (for example all Microsoft 365) | After model 2, done iteratively |
| 4. Selective tunnel | Only corporate network services, internet goes direct | Organizations well on the path to [Zero Trust](https://www.m365.fm/entity/zero-trust/) |
| 5. No VPN | Nothing, internal apps are published through modern access services | Advanced variant of model 2 |

My recommendation: do model 2 now, because it is small, reversible and measurable. Plan models 4 and 5 as a separate identity and Zero Trust project, for example with [Microsoft Entra Private Access](https://www.m365.fm/entity/entra-private-access/), not as a VPN setting change.

## How do you configure split tunneling for Microsoft 365?

You pull the Optimize IP ranges from Microsoft's endpoint web service and add them as exclusions in your VPN client policy. The exact steps depend on the VPN product.

1. **Get the Optimize IP ranges.** Learn shows this PowerShell query against the web service:

```powershell
(invoke-restmethod -Uri ("https://endpoints.office.com/endpoints/WorldWide?clientrequestid=" + ([GUID]::NewGuid()).Guid)) | ?{$_.category -eq "Optimize" -and $_.ips} | select -unique -ExpandProperty ips
```

2. **Add them as split tunnel exclusions** using your vendor's guide. Learn links guides for the Windows 10 VPN client, Cisco AnyConnect, Palo Alto GlobalProtect, F5 BIG-IP APM, Citrix Gateway, Pulse Secure and Check Point.
3. **Test on one client first.** Learn's manual test adds the routes with `New-NetRoute` to the internet-facing interface, and you confirm the route table with `route print`. `Remove-NetRoute` rolls it back.
4. **Measure before and after** with the Teams network assessment tool.

Use IP ranges, not domain names. Microsoft says FQDN or AppID-based split tunnel configurations may not fully cover key Microsoft 365 scenarios and may conflict with IP-based routing rules. Learn's route example for Teams media uses `52.112.0.0/14`, `52.122.0.0/15` and `2603:1063::/38`. FQDNs still have a place in PAC files for proxy bypass.

## Is it secure to send Microsoft 365 traffic outside the VPN?

Yes, for the Optimize endpoints. Microsoft's position is that the needed controls live in the service, not on the network path.

Learn names Conditional Access, data loss prevention in Teams and SharePoint, malware scanning of SharePoint uploads, Exchange protection with Microsoft Defender for Office 365, and tenant restrictions. Tenant restrictions still work because authentication traffic is neither high volume nor especially latency sensitive, so it can keep going through the VPN to your on-premises proxy. Teams media is encrypted with SRTP, with the session key exchanged over the TLS-secured signaling channel.

My rule of thumb: if a security tool only works because it decrypts Microsoft 365 traffic in the tunnel, it is the tool that needs rethinking. Microsoft's connectivity principles advise bypassing TLS decryption and deep packet inspection for Microsoft 365 domains, because these are known to cause connectivity issues.

## When should Microsoft 365 traffic stay in the VPN?

Keep it in the tunnel for users in China who connect to the worldwide Microsoft 365 service. Microsoft calls this the one caveat, because cross-border congestion makes direct internet egress performance variable. Most customers there egress through an authorized MPLS circuit or similar.

Consumer endpoints such as OneDrive.live.com are not part of the Optimize set and keep using the VPN.

## How do you check that split tunneling is working?

Run `route print` on a test client and confirm the Optimize routes point to the internet-facing interface. A `tracert` to a Teams endpoint such as `worldaz.tr.teams.microsoft.com` should show a path through the local ISP to an IP in the Teams ranges. If media still crosses the tunnel after the routes are in place, Learn recommends a firewall rule that blocks the Teams IP subnets or ports from using the VPN. A Wireshark trace filtered on UDP during a call should show traffic to an IP in the Teams Optimize range.

## Sources

- [Optimize Microsoft 365 connectivity for remote users using VPN split tunneling](https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-vpn-split-tunnel)
- [Implementing VPN split tunneling for Microsoft 365](https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-vpn-implement-split-tunnel)
- [Common VPN split tunneling scenarios for Microsoft 365](https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-vpn-common-scenarios)
- [Securing Teams media traffic for VPN split tunneling](https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-vpn-securing-teams)
- [Microsoft 365 network connectivity principles](https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-network-connectivity-principles)
