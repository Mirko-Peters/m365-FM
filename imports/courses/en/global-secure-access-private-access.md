# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Entra Private Access: Replace Your VPN Safely (55 characters) |
| Meta description | How Microsoft Entra Private Access in Global Secure Access replaces a VPN: Quick Access, per-app apps, connectors, Conditional Access, limits, licensing. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/global-secure-access-private-access/` |
| Main keyword | Microsoft Entra Private Access |
| Search intent | Informational and practical: "What is Microsoft Entra Private Access, how does it replace our VPN, and how do I set up Quick Access and per-app access without surprises?" Audience: identity and network admins who run a VPN today and own a Microsoft Entra tenant |
| Secondary keywords | Global Secure Access, Quick Access vs per-app access, Entra Private Access VPN replacement, private network connector, Global Secure Access client, Private Access Conditional Access, private DNS Global Secure Access, Security Service Edge Microsoft, Entra Private Access licensing |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,139 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Microsoft Entra Private Access Quick Access VPN replacement". Page one is Microsoft Learn (the Private Access concept page, the VPN replacement tutorial, the Private Access deployment guide, the Quick Access quickstart), Microsoft Tech Community blog posts, a Microsoft PDF quick start guide and the Global Secure Access GitHub pages.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com concept and how-to pages | official steps, roles, segment types, port list | split across a dozen pages; limits sit on a separate page that most readers never open |
| learn.microsoft.com VPN replacement tutorial and deployment guide | end-to-end lab, phased approach | lab-oriented; little on how to decide what goes into Quick Access versus per-app apps |
| Tech Community blog posts | announcements and the "why" behind ZTNA | marketing level, often dated, no limits or licensing caveats |
| Microsoft quick start PDF | short checklist | no troubleshooting, no Conditional Access caveat |

**Gaps this article fills:** The official material explains each piece on its own. Nobody puts the setup order, the decision between Quick Access and per-app access, the Conditional Access caveat (policies apply to the app, not to the traffic), the client and DNS pitfalls and the license picture as of December 2026 on one page. This article does that and adds a phased migration example for a mid-sized company. Conditional Access design, PIM and Microsoft Entra Internet Access web filtering are covered elsewhere in the course or only touched here.

---

# Microsoft Entra Private Access: How Global Secure Access Replaces Your VPN

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft Entra Private Access is the part of Global Secure Access that gives users access to private apps, file shares and servers without a VPN. A small client on the device sends only the traffic for resources you define to Microsoft's network, and a connector inside your network forwards it to the resource [1][2]. Quick Access publishes broad IP ranges and domains to replace the VPN fast; per-app access then splits sensitive systems into their own apps with their own users and Conditional Access policies [2][3][4]. You need a Microsoft Entra ID P1 or P2 license plus Private Access or the Microsoft Entra Suite, as of December 2026 [1][7].

> **Key takeaways**
> - Global Secure Access is the umbrella for Microsoft Entra Internet Access and Microsoft Entra Private Access, Microsoft's Security Service Edge (SSE) solution [1].
> - Three parts make Private Access work: the Global Secure Access client, the private network connector on Windows Server, and application segments that define what is private [2][3][5].
> - Microsoft calls Quick Access a transition state. Use it to replace the VPN, then move sensitive resources to per-app access [3].
> - Conditional Access does not apply to Private Access traffic as such. You attach policies to the Quick Access app or to each per-app enterprise app [8][9].
> - Users must be assigned directly or through a directly assigned group. Nested groups are not supported [3][4].
> - Common blockers are secure DNS in browsers, Group Policy NRPT rules, IPv6, multi-session virtual desktops and local-subnet IP addresses [9].

> **About this unit:** This is unit 19 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers Global Secure Access with a focus on Private Access and Quick Access as a VPN replacement. The previous unit covered [Microsoft Entra Permissions Management](https://www.m365.fm/learn/course/identity-access-professional/entra-permissions-management/), and the next unit covers [External ID and Verified ID](https://www.m365.fm/learn/course/identity-access-professional/entra-external-id-verified-id/).

## Why the classic VPN no longer fits

A VPN asks one question: is this device on the network? Once the tunnel is up, the device usually sees far more than the user needs. A contractor who has to fix one internal booking page gets the same network view as a full-time engineer, unless someone writes and maintains firewall rules per person. Most teams never do.

Zero Trust turns the question around. Microsoft describes Global Secure Access as built on the Zero Trust principles "least privilege, verify explicitly, and assume breach" [1]. Access depends on who the user is, the state of the device and the risk of the sign-in, not on the network the user happens to sit in. You already apply this idea to cloud apps with [Conditional Access](https://www.m365.fm/entity/conditional-access/). Private Access extends it to the file server, the old intranet site and the SSH host that will never move to the cloud.

The third video of this unit, "Microsoft Entra Quick Access: The End of the Company VPN?", makes the same point with a contractor example and with an audit question: "Who could reach the payroll system last month?" A network key cannot answer that. An identity decision leaves a sign-in record per app. That audit trail is one of the most underrated reasons to move.

## Global Secure Access in one picture

Global Secure Access is "the unifying term used for both Microsoft Entra Internet Access and Microsoft Entra Private Access" and the place in the Microsoft Entra admin center where you manage both [1]. The service runs on Microsoft's wide area network, which Microsoft describes as "spanning 70 regions and 190+ network edge locations" [1].

| Component | What it protects | Typical use |
|---|---|---|
| Microsoft Entra Private Access | Private apps and resources in your data centers, branch networks and clouds, on any port and protocol | VPN replacement, per-app access to internal systems [1][2] |
| Microsoft Entra Internet Access | Internet and SaaS traffic through an identity-aware Secure Web Gateway | Web content filtering, TLS inspection, threat intelligence [1] |
| Microsoft Entra Internet Access for Microsoft services | Microsoft 365 and other Microsoft services through the Microsoft traffic profile | Universal Tenant Restrictions, compliant network check, source IP restoration [1] |

Private Access has a history you should know. Microsoft writes that it "builds on the capabilities of Microsoft Entra application proxy and extends access to any private resource, port, and protocol" [1]. Application proxy published web apps. Private Access tunnels TCP and UDP traffic, so it also covers SMB file shares, RDP, SSH and line-of-business protocols [1][3]. Both services use the same connectors [5].

The first two videos of the unit, "Global Secure Access Simply Explained" and "Microsoft Entra Private Access Simply Explained", introduce this structure. Keep in mind that Microsoft has added features since they were recorded, such as multiple Private Access profiles and Intelligent Local Access, which are described below.

## How Private Access works: client, cloud, connector

The third video describes the traffic path in one sentence: it leaves the device, goes through the client, travels to Microsoft's edge, comes back through your connector and lands on the internal resource. Each of those parts has its own rules.

### The Global Secure Access client

The client runs on Windows, macOS, iOS and Android [1]. It decides per connection whether traffic belongs in the tunnel or goes directly to the internet. For Private Access this matters a lot: "Private Access traffic can only be acquired with the Global Secure Access client. Remote networks can't be assigned to the Private access traffic forwarding profile" [9]. A branch office tunnel does not help you here. Every device that needs private resources needs the client.

On Windows, the device must be Microsoft Entra joined, Microsoft Entra hybrid joined or Microsoft Entra registered (registered is preview and carries only Private Access traffic), and it must run a 64-bit Windows 10 (LTSC 2021 or newer) or Windows 11. Windows on Arm needs its own installer [10]. You can deploy the client with Intune and you can stop standard users from turning it off [10].

### The private network connector

The connector is "a lightweight agent" on Windows Server inside your network. It opens only outbound connections to the service, so you do not open inbound firewall ports [5]. Requirements as of December 2026:

- Windows Server 2016 or later, with network access to the resources you want to publish [6].
- TLS 1.2 enabled on the server before installation [6].
- Outbound ports 80 and 443 to the service URLs [5].
- Minimum connector version 1.5.3417.0 for Private Access. Microsoft recommends a reinstall if you have an older connector from application proxy [3].

Connectors live in connector groups. Connectors in one group act as one unit for load balancing and failover, and Microsoft recommends "at least two connectors in each group for high availability" [5]. The connector is stateless and pulls its configuration from the cloud every few minutes. It updates itself as long as the updater service runs, one connector per group at a time. With only one connector, an update means downtime [5].

Sizing is about requests, not users. Microsoft states that "an average machine can handle 2,000 requests per second" for standard web traffic and that CPU and network quality drive performance [5]. If the connector uses Kerberos constrained delegation, the response time of your domain controllers also counts [5].

### Application segments

An application segment defines what is private: a destination, a port and a protocol [4]. Destinations can be an IPv4 address, an FQDN, a wildcard FQDN such as `*.contoso.com`, an IP range in CIDR notation or an IP-to-IP range. You can list several ports and port ranges per segment, for example `400-500, 80, 443` [3]. Common ports from Microsoft's own table:

| Port | Protocol |
|---|---|
| 22 | SSH |
| 80 | HTTP |
| 443 | HTTPS |
| 445 | SMB file sharing |
| 3389 | Remote Desktop |

Source: [3]. An app holds up to 500 segments [3][4].

### Traffic forwarding profiles

The service evaluates traffic "first through the Microsoft access profile, then through the Private access profile, and finally through the Internet access profile". Traffic that matches none of them is not forwarded [7]. Every tenant has a default Private Access profile. You can also create custom Private Access profiles to give different users different app sets, separate desktop and mobile, roll out gradually or exclude sensitive apps from a broad profile. During preview you can create up to 10 custom profiles (as of December 2026) [7].

## Quick Access vs per-app access

This is the core design decision of the unit. Both create an enterprise application that acts as a container for private resources, uses a connector group and takes user assignments and Conditional Access policies [2].

| | Quick Access | Per-app access (Global Secure Access app) |
|---|---|---|
| Purpose | "The primary group of FQDNs and IP addresses that you want to secure" [2] | A subset of private resources with its own policies [2] |
| Typical content | Whole subnets, wildcard domains, everything users reached through the VPN | One ERP system, one HR platform, one admin jump host |
| Users | Broad group, often all VPN users | Small, named group per app |
| Conditional Access | One baseline policy for everything | Stricter policy per app, for example a compliant device plus phishing-resistant MFA |
| Microsoft's guidance | "Use Quick Access as a transition state in your Zero Trust journey" [3] | The target state for "application segmentation and per-app granular controls" [3] |

Microsoft lists three signals that you need per-app access: a different set of Conditional Access policies for a subset of users, a few resources that need different access policies, or resources you want to secure only for a limited time [2].

To find out what belongs in a per-app app, use **Global Secure Access > Applications > Application discovery**. It lists the segments users actually reach through Quick Access, sorted by number of users, and lets you add selected segments to a new or existing app [15]. It shows data only after users have traffic flowing through Quick Access [15].

Overlap needs care. Microsoft says to avoid overlapping app segments between Global Secure Access apps, with one exception: a per-app segment may overlap a Quick Access segment [4][9]. This is what makes the migration work. You publish `10.20.0.0/16` in Quick Access, then create a per-app app for `erp.contoso.local` on 443, and the more specific app wins for that system. Note that user assignments do not move automatically to the new app [4]. Assign the right group before you narrow access.

The video puts it well: broad access is quick to set up and easy to understand, narrow access takes longer but is much easier to justify when an auditor asks why someone could reach a system. You will run both side by side for a while.

## Step by step: set up Quick Access

Roles: Global Secure Access Administrator and Application Administrator for Quick Access, Conditional Access Administrator for the policies [3][8]. Use PIM to activate them only for the change window, as shown in [unit 16 on PIM](https://www.m365.fm/learn/course/identity-access-professional/entra-pim-just-in-time/).

1. **Install connectors.** On two Windows Server 2016+ machines with TLS 1.2 enabled, download and register the connector. Check status in **Global Secure Access > Connect > Connectors** [5][6].
2. **Create a connector group.** Put both connectors in a group close to the resources. Create location-based groups if your resources sit in different regions [5].
3. **Create the Quick Access app.** Go to **Global Secure Access > Applications > Quick access**, enter a name (Microsoft suggests "Quick Access"), select the connector group and save [3].
4. **Add application segments.** Select **Add Quick Access application segment**, choose the destination type, enter ports and apply. Start with the subnets and domains your VPN exposes today [3].
5. **Add private DNS suffixes.** On the **Private DNS** tab, enable private DNS and add suffixes such as `contoso.local`. This lets users type short or internal names and resolve them through your internal DNS servers [3].
6. **Assign users and groups.** Select **Edit application settings > Users and groups** and assign a pilot group. "Nested groups are not supported" [3].
7. **Create a Conditional Access policy.** From **Global Secure Access > Applications > Enterprise applications**, open the app, select **Conditional Access > New policy**. The app is preselected as target resource [8].
8. **Enable the Private Access traffic forwarding profile.** Go to **Global Secure Access > Connect > Traffic forwarding** and enable the profile for the pilot users [3][4].
9. **Deploy the client** to pilot devices, then test a file share, an internal web app and an RDP session.

Private DNS also enables single sign-on to Kerberos resources when you configure Kerberos authentication to domain controllers through it [3]. If users still get password prompts for file shares, this is the setting to check first.

### Conditional Access for private apps

Microsoft's example policy for a Quick Access app includes all users, excludes break-glass accounts and requires MFA plus a compliant or hybrid joined device. It starts in report-only mode [8]. That fits most organizations as a baseline. For per-app apps, raise the bar: an [authentication strength](https://www.m365.fm/entity/authentication-strength/) that requires phishing-resistant MFA for admin hosts, a short sign-in frequency for finance systems.

The important caveat comes from the known limitations page: "Applying Conditional Access policies to Private Access traffic isn't currently supported. To model this behavior, apply a Conditional Access policy at the application level for Quick Access and Global Secure Access apps" [9]. If you build a policy for the traffic profile and assume private resources are covered, you may believe you enforce MFA when you do not. The video flags the same trap. Always target the apps. For the full Conditional Access design, see [unit 8 on Conditional Access](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/).

### Intelligent Local Access

Without extra configuration, Private Access sends all traffic through the cloud service, even when the user sits in the office next to the server. Microsoft calls this backhauling and says it adds latency [11]. Intelligent Local Access fixes it. The client uses DNS probes to detect that it is on the corporate network, and you choose which Private Access apps bypass the cloud in that case [11]. Configure it in **Global Secure Access > Connect > Private networks** with a name, a DNS server, an FQDN and the IP it must resolve to, then select the Quick Access or per-app app as target resource [11]. Roles: Global Secure Access Administrator or Privileged Role Administrator [11].

## Worked example: retiring the VPN at a 1,200-user manufacturer

Starting point: one VPN appliance, 900 remote-capable users, an on-premises file server, an ERP system on 443, a time-tracking web app, RDP jump hosts for IT and a few SSH hosts in a production network. The example is illustrative.

**Weeks 1 and 2: foundation.**
- Install four connectors: two in the main data center, two in the production site, each pair in its own connector group.
- License a pilot group of 50 users with Private Access or the Microsoft Entra Suite.
- Deploy the Global Secure Access client with Intune to pilot devices. Disable secure DNS in Edge and Chrome by policy and set IPv4 preferred [9][10].
- Check Group Policy for NRPT rules (`gpresult /h GPReport.html`) and clean them up, because they break private DNS [9].

**Weeks 3 and 4: Quick Access pilot.**
- Quick Access app with the data center subnets, `*.corp.contoso.com` and the ports the VPN allows today.
- Private DNS suffix `corp.contoso.com`.
- Conditional Access in report-only: MFA plus compliant device. Switch to on after one week of clean sign-in logs.
- Pilot users test file shares, the time-tracking app and RDP from home.

**Weeks 5 to 8: per-app access for sensitive systems.**
- ERP app: `erp.corp.contoso.com` on 443, assigned to the finance and purchasing groups, policy with phishing-resistant MFA.
- Admin app: jump host IPs on 3389 and SSH hosts on 22, assigned only to the IT operations group, policy with phishing-resistant MFA and compliant device. Admin roles come from PIM.
- Production network: a separate connector group in the production site, its own per-app app, a vendor group with time-bound access through access packages from [unit 17 on ID Governance](https://www.m365.fm/learn/course/identity-access-professional/entra-id-governance/).

**Weeks 9 to 12: rollout and VPN shutdown.**
- Roll out the client and licenses to all remote users in waves.
- Enable Intelligent Local Access for office users so they do not backhaul.
- Keep the VPN for a short fallback period with a shrinking group. Then remove it.

What success looks like: every private resource is reachable only through an assigned app; the VPN group is empty; you can answer "who could reach ERP" from app assignments and sign-in logs.

## Common mistakes

| Mistake | What happens | Fix |
|---|---|---|
| Assigning a parent group with nested groups | Users in child groups get no access | Assign users directly or the exact group [3] |
| Policy on the traffic profile only | Private resources may not get the MFA you expect | Target the Quick Access and per-app apps [9] |
| One connector per group | Downtime during updates or server failures | At least two connectors per group [5] |
| Secure DNS left on in browsers | FQDN rules are ignored, traffic goes direct | Disable DNS over HTTPS by policy [9] |
| Group Policy NRPT rules | Private DNS stops working | Remove or clean up NRPT GPOs [9] |
| Overlapping per-app segments | Unclear routing between apps | Overlap only with Quick Access, never between per-app apps [4][9] |
| Quick Access as the final state | Broad network access remains, just without a VPN | Plan per-app access from day one [3] |
| Expecting branch tunnels to carry private traffic | Office devices without the client cannot reach private apps | Install the client everywhere [9] |

## Limits to know (as of December 2026)

From Microsoft's known limitations page, last updated November 30, 2026 [9]:

- **Client only.** Private Access traffic needs the Global Secure Access client. Remote networks cannot carry it.
- **Local subnet.** Tunneling by IP address works only for ranges outside the device's local subnet.
- **Secure DNS.** The client does not support DNS over HTTPS, DNS over TLS or DNSSEC, nor DNS over TCP port 53. FQDN-based rules need secure DNS disabled.
- **NRPT.** Group Policy NRPT rules override the client's local rules and break private DNS.
- **IPv6.** The client tunnels only IPv4 and sends IPv6 directly. Set adapters to IPv4 preferred.
- **Virtualization.** No client on a host that runs Hyper-V with an external virtual switch; no multi-session Azure Virtual Desktop or other multi-session hosts. Single-session virtual machines and Azure Virtual Desktop are supported.
- **Source IP.** Resources see the Microsoft edge address, not the user's address. This can confuse services that rely on geolocation.
- **Clouds.** Global Secure Access is available in GCC, but not in GCC High, the Department of Defense cloud or other sovereign clouds.

The third video mentions that the client picks up rule changes after a few minutes. Plan short waits after configuration changes before you start troubleshooting. For client troubleshooting, the client has a built-in health check and diagnostics view [9].

## Licensing (as of December 2026)

Microsoft's overview page states [1]:

- Microsoft Entra Private Access and Microsoft Entra Internet Access are generally available, included in the Microsoft Entra Suite and sold standalone.
- Users need Microsoft Entra ID P1 or P2 in addition.
- Internet Access for Microsoft services (the Microsoft traffic profile) is included in Microsoft Entra ID P1 or P2.
- Most Global Secure Access services are licensed per user.

The Private Access profile requires "Microsoft Entra ID P1 or P2 (prerequisite)" and "Microsoft Entra Private Access or Microsoft Entra Suite" [7]. Quick Access, per-app access, app discovery, private DNS and single sign-on across private apps are all Private Access features [1]. Microsoft's licensing page adds that Private Access and Internet Access are also included in Microsoft 365 E7 [14].

Prices: the Microsoft Entra pricing page lists Microsoft Entra ID P1 at $7.00, P2 at $10.00 and the Microsoft Entra Suite at $12.00 per user per month, paid yearly [12]. The price for Private Access on its own is in flux as of December 2026. The third video quotes $5 per user per month, which was the standalone list price for Private Access (and for Internet Access). Newer versions of the pricing page instead show one "Microsoft Entra Global Secure Access" license that bundles Private Access and Internet Access at $10.00, while Learn still describes Private Access as sold standalone [1][12]. Copies of the pricing page we checked did not agree, so treat both figures as list prices to confirm, and get a quote from your Microsoft partner before you budget. If you need both Private Access and ID Governance or Verified ID, compare against the Suite. Guest users are billed per monthly active user through External ID, with no free allowance [1][13].

## FAQ

### What is Microsoft Entra Private Access?

It is Microsoft's Zero Trust Network Access service. It gives users access to private apps and resources on any port and protocol without a VPN, based on identity and Conditional Access. It is one half of Global Secure Access; the other half is Internet Access [1].

### Is Microsoft Entra Private Access a VPN replacement?

Yes, that is the main use case. Microsoft's licensing table lists "VPN replacement with an identity-centric ZTNA" as a Private Access feature [1]. Quick Access gives users the same reach as the VPN, and per-app access then narrows it [3].

### What is the difference between Quick Access and per-app access?

Quick Access is one app with broad ranges and domains, meant as a transition. Per-app access creates separate enterprise apps for specific resources, each with its own users and Conditional Access policies [2][3].

### Does Microsoft Entra Private Access need an on-premises server?

It needs at least one Windows Server for the private network connector, ideally two per connector group. The server runs Windows Server 2016 or later and needs a network path to your resources. It can sit in your data center or be a virtual machine in a cloud network [5][6].

### Can I apply Conditional Access to Private Access traffic?

Not to the traffic itself. Microsoft says to apply policies at the app level, to the Quick Access app and to each per-app app [9].

### Why doesn't private DNS work on my device?

The usual causes are secure DNS in the browser, Group Policy NRPT rules that override the client's rules, and DNS over TCP. Microsoft documents mitigations for each [9].

### Does Private Access work for guests?

Yes. Guests in workforce tenants are billed per monthly active user through External ID when they sign in to Private Access tunnels with the client, with no free allowance (as of December 2026) [13].

### Which license do I need for Quick Access?

Microsoft Entra ID P1 or P2 plus Microsoft Entra Private Access or the Microsoft Entra Suite [1][7]. As of December 2026, Private Access may be sold on its own or as part of a combined Global Secure Access license; check the current offer with your partner [12].

## Conclusion and next steps

Microsoft Entra Private Access swaps the network key of a VPN for an identity decision per app. The client sends only defined traffic, the connector reaches your resources without inbound ports, and Conditional Access decides per app. Quick Access gets you off the VPN quickly. Per-app access is where the security gain comes from. Know the limits before the pilot: client only, no traffic-level Conditional Access, secure DNS, NRPT and IPv6.

Start this week:

1. List what your VPN exposes today: subnets, domains, ports.
2. Install two connectors in one connector group.
3. Create the Quick Access app for a pilot group with a report-only policy.
4. Pick the three most sensitive systems and plan them as per-app apps.
5. Check browsers, GPOs and IPv6 on pilot devices against the limits list.

Next, continue with [unit 20 on External ID and Verified ID](https://www.m365.fm/learn/course/identity-access-professional/entra-external-id-verified-id/), which moves from private networks to external users. For the broader context, revisit [unit 1 on identity as the new perimeter](https://www.m365.fm/learn/course/identity-access-professional/identity-is-the-new-perimeter/). Glossary entries on m365.fm: [Global Secure Access](https://www.m365.fm/entity/global-secure-access/), [Microsoft Entra Private Access](https://www.m365.fm/entity/entra-private-access/), [Microsoft Entra Internet Access](https://www.m365.fm/entity/entra-internet-access/), [Microsoft Entra Application Proxy](https://www.m365.fm/entity/entra-application-proxy/) and [Zero Trust](https://www.m365.fm/entity/zero-trust/). The full course is on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Microsoft Entra, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read from their published source files in the MicrosoftDocs/entra-docs repository; "last updated" dates are the `ms.date` values of those files.

1. What is Global Secure Access? (last updated April 15, 2026). Microsoft Learn. https://learn.microsoft.com/entra/global-secure-access/overview-what-is-global-secure-access (S)
2. Learn about Microsoft Entra Private Access (last updated March 12, 2026). Microsoft Learn. https://learn.microsoft.com/entra/global-secure-access/concept-private-access (S)
3. How to configure Quick Access for Global Secure Access (last updated March 25, 2026). Microsoft Learn. https://learn.microsoft.com/entra/global-secure-access/how-to-configure-quick-access (S)
4. How to configure per-app access using Microsoft Entra Private Access (last updated April 29, 2026). Microsoft Learn. https://learn.microsoft.com/entra/global-secure-access/how-to-configure-per-app-access (S)
5. Microsoft Entra private network connectors (last updated March 12, 2026). Microsoft Learn. https://learn.microsoft.com/entra/global-secure-access/concept-connectors (S)
6. How to configure private network connectors for Microsoft Entra Private Access and application proxy (last updated May 26, 2026). Microsoft Learn. https://learn.microsoft.com/entra/global-secure-access/how-to-configure-connectors (S)
7. Global Secure Access traffic forwarding profiles (last updated September 20, 2026). Microsoft Learn. https://learn.microsoft.com/entra/global-secure-access/concept-traffic-forwarding (S)
8. Apply Conditional Access policies to Private Access apps (last updated March 25, 2026). Microsoft Learn. https://learn.microsoft.com/entra/global-secure-access/how-to-target-resource-private-access-apps (S)
9. Known limitations for Global Secure Access (last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/entra/global-secure-access/reference-current-known-limitations (S)
10. Install the Global Secure Access client for Microsoft Windows (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/entra/global-secure-access/how-to-install-windows-client (S)
11. Enable Intelligent Local Access (last updated June 3, 2026). Microsoft Learn. https://learn.microsoft.com/entra/global-secure-access/enable-intelligent-local-access (S)
12. Microsoft Entra plans and pricing. Microsoft. https://www.microsoft.com/security/business/microsoft-entra-pricing (S)
13. Global Secure Access licensing for guest users (last updated April 9, 2026). Microsoft Learn. https://learn.microsoft.com/entra/global-secure-access/reference-licensing-guest-users (S, Round A)
14. Microsoft Entra licensing (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/entra/fundamentals/licensing (S, Round A)
15. Application discovery for Global Secure Access (last updated April 16, 2026). Microsoft Learn. https://learn.microsoft.com/entra/global-secure-access/how-to-application-discovery (S, Round B)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn "Tutorial: VPN replacement with Private Access", Microsoft Learn "Global Secure Access deployment guide for Private Access", Microsoft Tech Community "Replace VPN access with identity-driven security", Microsoft quick start guide PDF "Replace legacy VPN with an identity-centric ZTNA".

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 19 "Global Secure Access" ("Private Access and Quick Access as a VPN replacement"). Videos: urbvOFqOF2A "Global Secure Access Simply Explained" (17:21), 45pQseecjkQ "Microsoft Entra Private Access Simply Explained" (13:21), gKV62IsyGbI "Microsoft Entra Quick Access: The End of the Company VPN?" (14:37). No English summaries for any of the three; German transcript only for gKV62IsyGbI (read in full). The first two videos were not reviewed in detail.
- Video claims checked against sources: 70 regions and 190+ edge locations [1]; Windows Server 2016+ [6]; 500 segments [3]; ports 443/445/3389/22 [3]; nested groups not supported [3]; Quick Access as transition state [3]; Conditional Access not applied to Private Access traffic [9]; client-only acquisition, IPv6, secure DNS, local subnet, multi-session AVD, GCC only [9]. Prices P1 $7, P2 $10, Suite $12 confirmed [12]; the video's $5 is the earlier standalone Private Access price; the combined Global Secure Access license at $10 is newer (flagged in text). Microsoft 365 E7 including Private Access and Internet Access confirmed in Round A [14]. The "about 5 minutes" client refresh is softened to "a few minutes" (no Microsoft source found).
- Boundaries: Conditional Access design (unit 8), PIM (unit 16), ID Governance access packages (unit 17) are only linked. Internet Access web filtering and TLS inspection are only named.
- Our recommendation, not from a source: the decision table wording, the worked example (illustrative), the common mistakes table.
- Volatile: custom Private Access profiles (preview, 10 max), pricing, guest licensing, client platform limits. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of gKV62IsyGbI and 12 sources opened today (11 Microsoft Learn source files from MicrosoftDocs/entra-docs via raw.githubusercontent.com, 1 microsoft.com pricing page via WebFetch). No pre-written source article existed for this course.
- Internal links: course page (3x), units 1, 8, 16, 17, 18 (previous), 20 (next) from `artikel-slugs.txt` (written in parallel); entities conditional-access, authentication-strength, global-secure-access, entra-private-access, entra-internet-access, entra-application-proxy, zero-trust, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 3,923.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Pricing: Microsoft now sells a combined "Microsoft Entra Global Secure Access" license (Private Access plus Internet Access, about $10.00 per user per month), reported from November 2026. The video's $5 is the earlier standalone Private Access price. Cached copies of the pricing page conflict (one shows Internet Access and Private Access at $5.00 each, the writer's copy showed Global Secure Access at $10.00; live page returns 403). Text rewritten to say both and to confirm with a partner. Open: recheck the pricing page live.
- Custom Private Access profiles: preview with up to 10 profiles confirmed [7].
- Guests: GSA guest MAU billing with no free allowance confirmed; FAQ answer rewritten, source [13] added.
- Added: Entra registered Windows devices are preview and carry only Private Access traffic [10]; Private Access and Internet Access included in Microsoft 365 E7 [14].
- Confirmed: 70 regions and 190+ edge locations, connector 1.5.3417.0, 500 segments, nested groups, GCC only, multi-session limits.

### Round B: critic/SEO/expert 2026-12-08

- Meta description was 158 characters (labelled 155); rewritten to 153.
- Pricing paragraph rewritten to be cautious and clear: P1/P2/Suite prices unchanged; standalone Private Access $5 (video, earlier list price) versus combined "Microsoft Entra Global Secure Access" license at $10 presented as conflicting list prices to confirm with a partner; removed the unsupported "since late 2026". Licensing FAQ got the same caveat.
- Expert gap closed: added Application discovery (Applications > Application discovery) as the tool to move from Quick Access to per-app apps, new source [15]. Intelligent Local Access confirmed GA in [11] (no preview label).
- FAQ "Does Global Secure Access need an on-premises server?" answered "Yes" but then said "can run in the cloud"; reworded to "needs a Windows Server for the connector, on premises or a cloud VM".
- Checked: course page linked 2x; prev (unit 18) and next (unit 20) links correct.
- Open: recheck the live Entra pricing page for the Global Secure Access SKU and price.
- Word count (`wc -w`, H1 to end of conclusion): 4,139. No exam codes, no certification names, no em dashes, no YouTube links.
