---
title: "What Is Global Secure Access? Microsoft Entra SSE Explained"
summary: "Global Secure Access is Microsoft's Security Service Edge: Entra Private Access replaces VPN tunnels, Entra Internet Access secures web, SaaS and AI traffic."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [global-secure-access, entra-private-access, entra-internet-access, conditional-access, zero-trust, virtual-private-network]
video: urbvOFqOF2A
video_title: "Global Secure Access   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Global Secure Access is Microsoft's Security Service Edge (SSE) solution and the umbrella name for Microsoft Entra Internet Access and Microsoft Entra Private Access."
  - "Microsoft Entra Private Access is a Zero Trust Network Access (ZTNA) service that gives users access to specific private apps instead of a whole network segment."
  - "Microsoft Entra Internet Access is an identity-centric Secure Web Gateway that filters internet, SaaS and AI traffic by web category and FQDN."
  - "Using Private Access or Internet Access requires Microsoft Entra ID P1 or P2 for users. Both products are included in Microsoft Entra Suite and sold standalone."
  - "Private network connectors run on Windows Server 2016 or later and make outbound connections to the Global Secure Access service, mainly over port 443."
  - "The Global Secure Access client is available for Windows, macOS, iOS and Android."
faq:
  - q: "Is Global Secure Access the same as Microsoft Entra Private Access?"
    a: "No. Global Secure Access is the umbrella term and the admin center area. Private Access is one of its products, the ZTNA part for private apps. Internet Access is the other product, the Secure Web Gateway for internet and SaaS traffic."
  - q: "Can Global Secure Access run next to another SSE or VPN product?"
    a: "Microsoft states that the Global Secure Access client can coexist with other SSE solutions. Most organizations keep the old VPN for a while and move app groups over step by step. Plan which product handles which traffic so two clients don't compete for the same destination."
  - q: "What happens to file uploads that Purview cannot scan?"
    a: "Scan with Purview handles content up to 3 MB. If inspection can't complete, for example because a file is too large, the traffic is allowed. Check the PurviewStatus field in the traffic logs to see where this happens."
  - q: "Do guest users need Global Secure Access licenses?"
    a: "Guests are billed differently. Global Secure Access uses a Monthly Active User (MAU) model for users with userType Guest: a guest counts in a month when they sign in at least once to Private Access through the Global Secure Access client. The 50,000 free MAU allowance of Entra ID P1/P2 doesn't apply to Global Secure Access for guests, and the subscription must be linked in the resource tenant."
  - q: "Do I need the client on every device?"
    a: "For user-aware forwarding from laptops and phones, yes. Branch offices can also connect through remote networks. Remote networks require at least 50 combined licenses from Entra ID P1 and Internet Access."
---

Global Secure Access is Microsoft's Security Service Edge (SSE) solution in Microsoft Entra. It combines Microsoft Entra Private Access, a Zero Trust replacement for VPN access to internal apps, and Microsoft Entra Internet Access, a Secure Web Gateway for web, SaaS and AI traffic. Both use Entra ID and Conditional Access to decide every access request.

The short version: a VPN asks whether a device is on the right network. Global Secure Access asks who the user is, which device they use and which destination they want, and applies a policy to that exact route.

## How does Global Secure Access work?

Global Secure Access is also the area in the Microsoft Entra admin center where you manage both products. Microsoft describes SSE as an identity-aware, cloud-delivered network perimeter for a workforce that works from anywhere.

The service runs on Microsoft's wide area network, which spans 70 regions and more than 190 network edge locations. Security checks happen at those edge locations, not at a central firewall in your headquarters. A full-tunnel VPN, by contrast, sends traffic back to the company gateway first.

The design follows [Zero Trust](https://www.m365.fm/entity/zero-trust/): verify explicitly, use least privilege and assume breach. A familiar network or an encrypted tunnel grants no broad permission.

## What are the components of Global Secure Access?

Global Secure Access has three parts, each with its own traffic forwarding profile. The Global Secure Access client for Windows, macOS, iOS and Android acquires traffic based on the profiles you enable.

| Part | What it secures | Main features | License |
|---|---|---|---|
| Internet Access for Microsoft services | Traffic to supported Microsoft services | Compliant network check, Universal Tenant Restrictions, source IP restoration | Entra ID P1 or P2 |
| Entra Internet Access | Internet, SaaS and AI destinations | Web category and FQDN filtering, TLS inspection, threat intelligence, content filtering, Shadow AI discovery | Internet Access or Entra Suite, plus Entra ID P1/P2 |
| Entra Private Access | Private apps in data centers and other clouds | Quick Access, per-app access for TCP and UDP, App Discovery, private DNS, SSO for private apps | Private Access or Entra Suite, plus Entra ID P1/P2 |

## How does Entra Private Access replace a VPN?

[Entra Private Access](https://www.m365.fm/entity/entra-private-access/) is Microsoft's Zero Trust Network Access (ZTNA) service. You define the FQDNs and IP ranges that count as private, and users with the client reach those resources without a [VPN](https://www.m365.fm/entity/virtual-private-network/).

There are two ways to publish resources. Quick Access is the primary group of FQDNs, IP addresses and ranges you always want to tunnel. Per-app access creates separate apps for a subset of resources, for example when one group needs a stricter Conditional Access policy. Each configuration becomes an enterprise application, so you assign users and groups as you would for a SaaS app.

A private network connector brokers the traffic. It runs on Windows Server 2016 or later inside your network and makes outbound connections to the service: port 443 for all service communication and port 80 for certificate revocation list (CRL) downloads. No inbound ports are needed. Microsoft recommends more than one connector server for high availability.

In the office, Intelligent Local Access lets the client detect the corporate network through DNS probes and send traffic to selected Private Access apps directly over the local network.

I compared the Quick Access route with a classic VPN in more detail in [Entra Quick Access vs VPN](https://www.m365.fm/community/u/mirko-p/blog/entra-quick-access-vs-vpn/).

## What does Entra Internet Access do?

[Entra Internet Access](https://www.m365.fm/entity/entra-internet-access/) is an identity-centric Secure Web Gateway for SaaS apps and other internet traffic. It applies the same web rules at home, in a branch office or on hotel Wi-Fi, because the check follows the user and not the network.

Filtering policies are grouped into security profiles, and security profiles are linked to Conditional Access policies. Within a profile, policies have priorities from 100 (highest) to 65,000 (lowest). A baseline profile applies to all Internet Access traffic as a catch-all.

Network content filtering goes further. Basic filtering allows or blocks file types. With Scan with Purview, Microsoft Purview DLP inspects files and text sent to AI and cloud apps and can block a sensitive upload. This needs TLS inspection, a Purview license and a matching DLP policy of type Inline web traffic. Two limits matter: content above 3 MB isn't scanned, and when inspection can't complete, the traffic is allowed.

## How does Conditional Access work with Global Secure Access?

[Conditional Access](https://www.m365.fm/entity/conditional-access/) is the decision engine. Microsoft calls this Universal Conditional Access, because controls such as MFA, a compliant device or an acceptable sign-in risk apply to network traffic and not only to cloud apps.

One detail trips up many admins: Universal Conditional Access applies to the Internet Access and Microsoft traffic profiles, but you can't target the Private Access tunnel as a whole. You must target each Private Access enterprise application, including Quick Access, individually.

A second pitfall: if you block the Internet Access target resource for noncompliant devices, users can't bring their devices back to compliance. Microsoft's mitigation is a custom bypass in the Internet Access forwarding profile for the Intune network endpoints and any destinations your custom compliance discovery scripts use.

## Which license do you need for Global Secure Access?

Global Secure Access is licensed mostly per user, and every Private Access or Internet Access user needs Entra ID P1 or P2. Internet Access for Microsoft services is already included in Entra ID P1 or P2. Private Access and Internet Access are sold standalone and are both included in Microsoft Entra Suite.

Remote networks, which connect branch offices without a client, require at least 50 combined licenses from Entra ID P1 and Internet Access.

My rule of thumb: if you need both products, compare Entra Suite with two standalone licenses. Plan guest access separately, because guests who use Private Access are billed per monthly active user.

## Where should you start with Global Secure Access?

Start with Private Access for one VPN use case. Pick one user group, one private app and one business owner. Then answer three questions: who needs the app, which exact FQDN or port they need, and which sign-in and device checks apply.

1. Enable the Microsoft traffic profile first if you already have Entra ID P1. It needs no extra license and gives you traffic logs (in preview) and the compliant network check.
2. Start with a narrow Quick Access scope, use App Discovery to see which private resources users really reach, then move them into per-app access with their own policies.
3. Add Internet Access after that, starting with web category filtering, and plan TLS inspection with your works council or legal team before you turn it on.
4. Keep the VPN until the last app group has moved. If your users already split-tunnel Microsoft 365 traffic, see [Microsoft 365 VPN split tunneling](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-vpn-split-tunneling/).

## Sources

- https://learn.microsoft.com/entra/global-secure-access/overview-what-is-global-secure-access
- https://learn.microsoft.com/en-us/entra/global-secure-access/concept-private-access
- https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-configure-connectors
- https://learn.microsoft.com/en-us/entra/global-secure-access/enable-intelligent-local-access
- https://learn.microsoft.com/en-us/entra/global-secure-access/concept-internet-access
- https://learn.microsoft.com/en-us/entra/global-secure-access/how-to-network-content-filtering
- https://learn.microsoft.com/entra/global-secure-access/concept-universal-conditional-access
- https://learn.microsoft.com/en-us/entra/global-secure-access/concept-clients
- https://learn.microsoft.com/en-us/entra/global-secure-access/reference-licensing-guest-users
