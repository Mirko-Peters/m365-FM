---
title: "Exchange Hybrid Firewall Ports: Rules, Endpoints and Checks"
summary: "Exchange hybrid firewall ports: TCP 25 and TCP 443 in both directions, plus outbound port 80 for certificate lists. See the rule table, paths and Hybrid Agent."
status: approved
publish: true
author: mirko-p
date: 2027-01-02
render: v2
topics: [exchange-hybrid-deployment, exchange-server, exchange-online, entra-application-proxy]
video: 6d-ZouccGQw
video_title: "Exchange Hybrid Configuration: Why the Wizard Isn't Enough"
video_date: 2027-01-01
keypoints:
  - "A classic Exchange hybrid deployment needs TCP 25 and TCP 443 open in both directions between on-premises Exchange and Exchange Online."
  - "Free/busy, Autodiscover and mailbox moves share inbound TCP 443. They differ by URL path, not by port."
  - "Microsoft Learn lists pre-authentication as not supported for hybrid SMTP, Autodiscover, EWS and MRSProxy traffic."
  - "The Hybrid Agent removes the inbound 443 rule for free/busy and mailbox moves, but SMTP on TCP 25 doesn't pass through it."
  - "The Graph-based hybrid flow needs outbound TCP 443 from Exchange Server SE to the Microsoft Graph endpoint."
  - "Microsoft doesn't support restricting traffic between internal Exchange servers, or between them and domain controllers."
faq:
  - q: "Does Exchange hybrid need port 587, 993 or 995?"
    a: "Not for the hybrid connection. Microsoft lists 587, 993, 995 and 143 for SMTP client, IMAP and POP traffic to Exchange Online, and marks that endpoint set as optional. Hybrid mail flow between the two organizations uses TCP 25 with TLS."
  - q: "Can I use a custom port instead of TCP 25 for hybrid mail flow?"
    a: "Microsoft's hybrid port table lists only TCP 25 for SMTP in both directions, so plan for that port. If exposing Mailbox servers is the concern, Edge Transport servers in the perimeter network can handle hybrid mail transport instead."
  - q: "How often do I need to update the Microsoft 365 IP ranges in my firewall?"
    a: "Microsoft updates the endpoint data as needed at the beginning of each month and publishes new IP addresses and URLs 30 days before they become active. Urgent changes can appear mid-month. Microsoft recommends calling its REST-based web service from scripts and network devices instead of reading the web page."
  - q: "Do I need to open ports for AD FS in a hybrid deployment?"
    a: "Only if you use AD FS for federated sign-in. Microsoft lists TCP 443 to the /adfs/* path for that case. In the hybrid endpoint table, the pre-authentication column says two-factor for that path instead of no."
  - q: "Can I put the Hybrid Agent behind an outbound proxy?"
    a: "Yes, if the proxy doesn't require authentication. You configure it after installation with the ConfigureOutBoundProxy.ps1 script in the Microsoft Hybrid Service folder. Microsoft recommends letting the connectors bypass the proxy until that change is made, because a blocked registration makes the installation fail."
---

The Exchange hybrid firewall ports are TCP 25 for mail flow and TCP 443 for Autodiscover, free/busy and mailbox moves, both open in each direction between on-premises Exchange and Exchange Online. Exchange servers also need outbound port 80 for certificate trust lists. The Hybrid Agent can replace the inbound 443 rule, but not the SMTP rules.

## Which Exchange hybrid firewall ports do you need to open?

A classic hybrid deployment needs the first five rules below; the rest depend on your topology. They follow Microsoft's [hybrid prerequisites page](https://learn.microsoft.com/en-us/exchange/hybrid-deployment-prerequisites).

| Source | Target | Port and protocol | Purpose | When needed |
|---|---|---|---|---|
| Exchange Online | Mailbox or Edge Transport servers | TCP 25, SMTP/TLS | Mail from cloud to on-premises | Hybrid mail flow |
| Mailbox or Edge Transport servers | Exchange Online | TCP 25, SMTP/TLS | Mail from on-premises to cloud | Hybrid mail flow |
| Exchange Online | Mailbox servers that publish EWS and Autodiscover | TCP 443, HTTPS | Free/busy, MailTips, mailbox moves | Classic hybrid |
| Mailbox servers | Exchange Online | TCP 443, HTTPS | Free/busy lookups to the cloud | Classic and Hybrid Agent |
| Exchange servers | `ctldl.windowsupdate.com/*` and CRL endpoints | Port 80 | Certificate trust and revocation lists | Always |
| Exchange Server SE Mailbox servers | Microsoft Graph endpoint | TCP 443, HTTPS | Free/busy, photos, some MailTips | Graph-based hybrid flow |
| Hybrid Agent computer | Internet | TCP 443 and 80 | Outbound agent connection | Hybrid Agent |
| Hybrid Agent computer | Selected Exchange server | TCP 443, 80, 5985, 5986 | Proxying and remote PowerShell | Hybrid Agent |
| Mailbox servers | Edge Transport servers | TCP 50636, secure LDAP | EdgeSync | Edge subscription |

Edge Transport servers also need TCP 25 to and from internal Mailbox servers.

### Which IP addresses should the rules allow?

Use Microsoft's published list. In the [Microsoft 365 endpoint list](https://learn.microsoft.com/en-us/microsoft-365/networking/urls-and-ip-address-ranges?view=o365-worldwide), ID 1 covers Exchange Online on TCP 443 and 80 plus UDP 443, ID 10 covers mail on TCP 25, and ID 56 includes `login.microsoftonline.com` and `graph.microsoft.com`.

Automate the import and name each rule after its endpoint ID.

## Which URL paths do Autodiscover, EWS and mailbox moves use?

All three use TCP 443, so publish the right paths, not extra ports.

| Path | Used for |
|---|---|
| `/autodiscover/autodiscover.svc` and `/autodiscover/autodiscover.svc/wssecurity` | Autodiscover |
| `/ews/exchange.asmx/wssecurity` | Free/busy, MailTips, message tracking |
| `/ews/mrsproxy.svc` | Mailbox migrations |

MRSProxy is the Exchange endpoint that Exchange Online connects to when it moves a mailbox in either direction. Microsoft says to enable it on all external-facing Exchange servers.

The video mentions federation endpoints, but federation trust configuration is [no longer available in the wizard](https://learn.microsoft.com/en-us/exchange/hybrid-configuration-wizard), which configures OAuth instead.

## Does Exchange hybrid support pre-authentication?

No. Microsoft's endpoint table says pre-authentication, where a perimeter device authenticates a request before forwarding it, isn't supported for hybrid SMTP, Autodiscover, EWS or MRSProxy traffic.

Microsoft's [migration troubleshooting guide](https://learn.microsoft.com/en-us/exchange/troubleshoot/move-or-migrate-mailboxes/troubleshoot-migration-issues-in-exchange-hybrid) describes the fix:

1. Create a publishing rule without pre-authentication.
2. Apply it to the Autodiscover, EWS and MRSProxy paths listed above.
3. Place it above all other Exchange-related rules.
4. Make sure intrusion detection doesn't treat migration traffic as a denial of service attack.

My rule of thumb: limit the source to Microsoft's published ranges.

## Can you use TLS inspection with Exchange hybrid?

Plan without it:

- **SMTP:** Microsoft supports firewalls that pass TCP 25 [without modification](https://learn.microsoft.com/en-us/exchange/edge-transport-servers). Messages modified in transit no longer count as internal and go through spam filtering and other policies.
- **Outbound HTTPS:** Microsoft recommends [bypassing TLS decryption and deep packet inspection](https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-network-connectivity-principles) for required Microsoft 365 endpoints.
- **Inbound HTTPS:** With [Extended Protection](https://learn.microsoft.com/en-us/exchange/plan-and-deploy/post-installation-tasks/security-best-practices/exchange-extended-protection) enabled, SSL offloading isn't supported. SSL bridging, where a device decrypts and re-encrypts traffic, works only if it uses the same certificate as Exchange.

## Can the Hybrid Agent replace inbound firewall ports?

Yes for TCP 443 (free/busy and mailbox moves), no for TCP 25. The [Hybrid Agent](https://learn.microsoft.com/en-us/exchange/hybrid-deployment/hybrid-agent) is built on the same technology as [Microsoft Entra application proxy](https://www.m365.fm/entity/entra-application-proxy/) and connects outbound, so these features need no inbound 443 rule.

| Requirement | Classic hybrid | Hybrid Agent |
|---|---|---|
| Inbound TCP 443 | Required | Not needed for free/busy and moves |
| TCP 25 for hybrid mail | Required | Still required |
| Message tracking and multi-mailbox search | Supported | Not through the agent |
| Hybrid Modern Authentication | Supported | Not supported |

Free/busy requests from on-premises users to cloud users bypass the agent, so every Mailbox server still needs outbound 443. Microsoft also says not to enable Extended Protection on the front-end EWS directory of servers published through the agent.

Microsoft doesn't support the agent in government clouds (GCC, GCC High) or the China cloud (Gallatin).

My recommendation: choose the agent for a short migration and classic for the features in the last two rows. Also compare [Exchange hybrid and cloud-only](https://www.m365.fm/community/u/mirko-p/blog/exchange-hybrid-vs-cloud-only/).

## Does Microsoft Graph need extra firewall ports in Exchange hybrid?

No extra port, but a new outbound destination: the Microsoft Graph endpoint on TCP 443. Since October 31, 2025, free/busy, MailTips and photos from on-premises to the cloud require a [dedicated Exchange hybrid app](https://learn.microsoft.com/en-us/exchange/hybrid-deployment/deploy-dedicated-hybrid-app) if you use OAuth, because EWS access through the shared service principal is blocked.

Exchange Server SE with the May 2026 Hotfix Update can use Graph for these calls. Limits:

- It works only in the worldwide Microsoft 365 cloud.
- MailTips support covers automatic replies only.
- Move to Archive still depends on EWS.

Microsoft began disabling EWS in Exchange Online in October 2026 and lists [April 2027](https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-ews-exchange-online) for full disablement. Allow Graph now, but keep the inbound 443 rule: Microsoft's port table still lists it for EWS and Autodiscover on your servers.

## How do you test the hybrid firewall ports?

Test from outside and inside. The Hybrid Configuration wizard configures both Exchange organizations, not your firewall.

1. Run the [Microsoft Remote Connectivity Analyzer](https://testconnectivity.microsoft.com/) before the wizard to check inbound access.
2. On an Exchange server, test outbound connections. The commands come from Microsoft Learn; I haven't run them:

```powershell
Test-NetConnection -ComputerName login.microsoftonline.com -Port 443
Test-NetConnection -ComputerName graph.microsoft.com -Port 443
```

3. Check TCP 25 with [Telnet](https://learn.microsoft.com/en-us/exchange/mail-flow/test-smtp-telnet).
4. Test mail and free/busy in both directions and move a test mailbox. Repeat after every firewall change.

Don't filter internal traffic. Microsoft [doesn't support restricting traffic](https://learn.microsoft.com/en-us/exchange/plan-and-deploy/deployment-ref/network-ports) between internal Exchange servers, or between them and domain controllers.

If the wizard stops with an error code, use the [HCW error list](https://www.m365.fm/community/u/mirko-p/blog/exchange-hybrid-configuration-wizard-fails-hcw-errors/). If the ports are open but calendars stay empty, continue with [free/busy and OAuth troubleshooting](https://www.m365.fm/community/u/mirko-p/blog/troubleshoot-exchange-hybrid-free-busy-oauth-token-errors/).

## Sources

- [Microsoft Learn: Use Telnet to test SMTP communication](https://learn.microsoft.com/en-us/exchange/mail-flow/test-smtp-telnet)
- [Microsoft Learn: Hybrid deployment prerequisites](https://learn.microsoft.com/en-us/exchange/hybrid-deployment-prerequisites)
- [Microsoft Learn: Microsoft Hybrid Agent](https://learn.microsoft.com/en-us/exchange/hybrid-deployment/hybrid-agent)
- [Microsoft Learn: Deploy dedicated Exchange hybrid app](https://learn.microsoft.com/en-us/exchange/hybrid-deployment/deploy-dedicated-hybrid-app)
- [Microsoft Learn: Hybrid Configuration wizard](https://learn.microsoft.com/en-us/exchange/hybrid-configuration-wizard)
- [Microsoft Learn: Microsoft 365 URLs and IP address ranges](https://learn.microsoft.com/en-us/microsoft-365/networking/urls-and-ip-address-ranges?view=o365-worldwide)
- [Microsoft Learn: Network ports for clients and mail flow in Exchange](https://learn.microsoft.com/en-us/exchange/plan-and-deploy/deployment-ref/network-ports)
- [Microsoft Learn: Edge Transport servers with hybrid deployments](https://learn.microsoft.com/en-us/exchange/edge-transport-servers)
- [Microsoft Learn: Troubleshoot migration issues in Exchange hybrid](https://learn.microsoft.com/en-us/exchange/troubleshoot/move-or-migrate-mailboxes/troubleshoot-migration-issues-in-exchange-hybrid)
- [Microsoft Learn: Extended Protection in Exchange Server](https://learn.microsoft.com/en-us/exchange/plan-and-deploy/post-installation-tasks/security-best-practices/exchange-extended-protection)
- [Microsoft Learn: Microsoft 365 network connectivity principles](https://learn.microsoft.com/en-us/microsoft-365/enterprise/microsoft-365-network-connectivity-principles)
- [Microsoft Learn: Deprecation of EWS in Exchange Online](https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-ews-exchange-online)
