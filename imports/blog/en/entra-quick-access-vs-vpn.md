---
title: "Entra Quick Access vs VPN: Can It Replace Your Company VPN?"
summary: "Entra Quick Access vs VPN: Quick Access can replace a remote-access VPN for private resources, but it is a transition step toward per-app access, not the end."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [entra-private-access, global-secure-access, virtual-private-network, conditional-access, zero-trust]
video: gKV62IsyGbI
video_title: "Microsoft Entra Quick Access: The End of the Company VPN?"
video_date: 2026-11-24
keypoints:
  - "Quick Access is the broad publishing mode of Microsoft Entra Private Access. It publishes wide IP ranges and wildcard FQDNs, like a traditional VPN."
  - "Microsoft calls Quick Access a transition state. After it replaces your VPN, per-app access adds segmentation and granular controls."
  - "It needs a private network connector on Windows Server 2016 or later, the Global Secure Access client, and users licensed for Entra ID P1 or P2 plus Private Access."
  - "Conditional Access can't be applied to Private Access traffic itself. Microsoft says to apply it at the app level, to Quick Access or per-app apps."
  - "Only the Global Secure Access client acquires Private Access traffic. Remote networks, AVD multi-session and IPv6 traffic are not covered."
  - "Application discovery shows which segments users reached through Quick Access in the last 30 days, which is the input for per-app access."
faq:
  - q: "Do I need to open inbound firewall ports for Quick Access?"
    a: "Microsoft's connector documentation lists only outbound ports: 443 for communication with the service and 80 for certificate revocation list downloads. The connector runs on a Windows server inside your network and opens the connection to Microsoft; the documentation describes no inbound listener."
  - q: "Can I run Quick Access and my old VPN side by side during the move?"
    a: "The Quick Access pages don't describe a coexistence setup, so test it with a pilot group. My recommendation: move one pilot group fully to the Global Secure Access client, confirm their apps work, then switch the VPN off for that group before the next one."
  - q: "Does Quick Access work from a branch office without the client?"
    a: "No. Microsoft states that Private Access traffic can only be acquired with the Global Secure Access client, and remote networks can't be assigned to the Private access traffic forwarding profile. Branch connectivity covers Microsoft traffic and Internet Access only."
  - q: "Is Private Access available in government clouds?"
    a: "Global Secure Access is available in the US Government Community Cloud (GCC). Microsoft lists GCC High, the Department of Defense cloud and other government or sovereign clouds as not yet supported."
  - q: "What happens to users when I move a segment out of Quick Access?"
    a: "Once the change has synced to clients (Microsoft says to allow 15 minutes), Quick Access no longer processes any traffic to that segment. The assignments and Conditional Access policies of the per-app application apply instead. If you create the app manually, assignments are not copied from Quick Access, so users lose access until you assign them. Apps created through application discovery inherit the Quick Access users and must be rescoped afterward."
---

Entra Quick Access can replace a remote-access VPN for private, on-premises resources. It publishes broad IP ranges and wildcard names, like a VPN, but each connection is tied to the user's identity and the Global Secure Access client instead of a network tunnel into your LAN. Microsoft calls it a transition state: the goal after the VPN is per-app access.

[Quick Access](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-configure-quick-access) is one way to use [Microsoft Entra Private Access](https://www.m365.fm/entity/entra-private-access/), which together with Internet Access forms [Global Secure Access](https://www.m365.fm/entity/global-secure-access/), Microsoft's Security Service Edge (SSE) solution.

## Entra Quick Access vs VPN: what is the difference?

A VPN decides access by network location, while Quick Access decides it by identity and app assignment.

| Question | Classic remote-access VPN | Entra Quick Access |
|---|---|---|
| What is trusted? | The device once it is on the network | The signed-in user assigned to the Quick Access app |
| What can users reach? | Usually the whole network segment | Only the application segments you publish (IP, CIDR, IP range, FQDN with ports) |
| Inbound exposure | VPN gateway listening on the internet | Connector makes outbound connections only (ports 443 and 80) |
| Protocols | Any | Any TCP or UDP port you publish |
| Policy | Network ACLs on the VPN | Conditional Access on the Quick Access app |
| Visibility | Who connected | Which segments users reached, through application discovery |
| Path to least privilege | Rebuild ACLs | Move segments into per-app apps |
| Clientless branch access | Site-to-site tunnels | Not supported for Private Access |

The difference that matters most is the last mile. A VPN usually drops the laptop into the network. Quick Access only forwards traffic that matches a published segment, through Microsoft's edge (70 regions and more than 190 edge locations, according to Microsoft) and back down through your connector.

## What do you need to replace a VPN with Quick Access?

Quick Access needs three parts: a connector inside your network, the Global Secure Access client on devices, and the list of application segments you publish.

- **Private network connector:** a lightweight agent on Windows Server 2016 or later. Private Access requires connector version 1.5.3417.0 or newer. Microsoft recommends more than one server for high availability; if a connector is unavailable, new requests go to other healthy connectors in the group. The connector is also offered on the Azure, AWS and GCP marketplaces (GCP in preview).
- **Global Secure Access client:** available for Windows, macOS, iOS and Android.
- **Application segments:** up to 500 per Quick Access app, as IPv4 address, CIDR range, IP-to-IP range or FQDN including wildcards like `*.contoso.com`.
- **Licenses and roles:** users need Microsoft Entra ID P1 or P2. Private Access is sold standalone and as part of the Microsoft Entra Suite. Configuration needs the Global Secure Access Administrator and Application Administrator roles.

Configuring Quick Access creates an enterprise application for you. Users must be assigned directly or through a group assigned to that app; nested groups are not supported. Private DNS suffixes let users type internal short names such as `https://benefits` instead of an FQDN segment per app.

Private Access builds on Microsoft Entra Application Proxy and extends it from web apps to any private resource, port and protocol. If you only publish a few web apps, compare it with [Application Proxy](https://www.m365.fm/entity/entra-application-proxy/) first.

## Where does Quick Access fall short of a VPN?

Quick Access does not cover every traffic pattern a VPN carries. Check Microsoft's known limitations before switching the VPN off.

- **Conditional Access on traffic:** applying Conditional Access policies to Private Access traffic isn't supported. Microsoft's workaround is to apply the policy at the application level, to the Quick Access app or a per-app app. If you target only "all resources" and assume the tunnel is covered, test it.
- **Client only:** Private Access traffic is acquired only by the Global Secure Access client. Remote networks (branch tunnels) can't use the Private access profile.
- **IPv6:** the client tunnels only IPv4 and sends IPv6 directly to the network. Microsoft recommends setting adapters to prefer IPv4.
- **Secure DNS:** DNS over HTTPS, DNS over TLS and DNSSEC are not supported by the client. FQDN-based rules tunnel traffic only once secure DNS is off.
- **Local subnet:** IP-based tunneling works only for ranges outside the device's local subnet.
- **Source IP:** the application server sees the edge IP address, not the device address, which can affect location-based logic.
- **Multi-session:** the Windows client doesn't support Azure Virtual Desktop multi-session or concurrent sessions on the same machine.
- **Outbound proxies:** if a browser or OS proxy is configured, exclude all tunneled FQDNs and IPs in the PAC file.

My rule of thumb: if a user group depends on multi-session hosts, IPv6-only resources or site-to-site connectivity, keep the VPN for that group until those cases are solved.

## Is Quick Access the end state after the VPN?

No. Microsoft describes Quick Access as a transition state in a Zero Trust journey: after it replaces your VPN, configure per-app access for segmentation and per-app controls.

A practical sequence looks like this:

1. **Replace:** publish broad ranges and wildcard FQDNs in Quick Access, move a pilot group, then switch the VPN off for them.
2. **Discover:** open **Global Secure Access > Applications > Application discovery**. It lists segments users reached through Quick Access in the last 30 days, with users, devices and transactions. Without Quick Access traffic the page stays empty, which is expected.
3. **Segment:** move sensitive systems such as finance, HR and admin tools into their own per-app apps with small assignments and their own Conditional Access policies. Segments defined in a per-app app take priority over overlapping Quick Access segments.
4. **Govern:** review who keeps access with [Entra access reviews](https://www.m365.fm/community/u/mirko-p/blog/entra-access-reviews-set-up-run-and-automate/), so narrow apps stay narrow.

Two details can cause outages during step 3. Assignments are not copied when you create a per-app app manually, so users who reached the segment through Quick Access are blocked until you assign them. Apps created from application discovery do inherit all Quick Access users, so rescope them after validation. Microsoft's per-app access guide also says to allow 15 minutes for a configuration change to sync to Global Secure Access clients.

My recommendation: don't delete Quick Access when you finish segmenting. Shrink it. Remove segments you moved into per-app apps, split subnets into smaller ranges where needed, and keep it as the catch-all for what isn't segmented yet.

## When should you keep the VPN for now?

Keep the VPN for users or scenarios that Quick Access can't carry yet: AVD multi-session hosts, branch sites without clients, IPv6-dependent resources, and tenants in GCC High, DoD or other sovereign clouds, where Global Secure Access isn't supported. GCC is supported.

For everyone else, Quick Access can replace the company VPN for remote access to private apps, provided you treat Quick Access as step one and plan the move to per-app access from the start. The identity layer underneath is the same [Microsoft Entra ID](https://www.m365.fm/entity/entra-id/) you already manage, as covered in [Azure AD vs Microsoft Entra ID](https://www.m365.fm/community/u/mirko-p/blog/azure-ad-vs-microsoft-entra-id-name-change-explained/).

## Sources

- [What is Global Secure Access? (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/global-secure-access/overview-what-is-global-secure-access)
- [Learn about Microsoft Entra Private Access (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-private-access)
- [How to configure Quick Access (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-configure-quick-access)
- [How to configure per-app access (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-configure-per-app-access)
- [Application discovery for Global Secure Access (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-application-discovery)
- [Configure private network connectors (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-configure-connectors)
- [Global Secure Access known limitations (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/global-secure-access/reference-current-known-limitations)
