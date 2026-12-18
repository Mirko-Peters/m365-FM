---
title: "Azure Web Application Firewall: What It Is and How It Works"
summary: "Azure Web Application Firewall inspects HTTP requests and blocks attacks like SQL injection. Where it runs, how its rules decide, and what it cannot stop."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [azure-web-application-firewall, azure-application-gateway, azure-front-door, owasp, sql-injection, azure-ddos-protection]
video: ifQwIPq9QvA
video_title: "Azure Web Application Firewall   Simply Explained"
video_date: 2026-12-01
keypoints:
  - "Azure Web Application Firewall (WAF) provides centralized protection of web applications from common exploits such as SQL injection and cross-site scripting."
  - "Azure WAF is not a standalone product: it runs as a policy on Application Gateway, Application Gateway for Containers, Azure Front Door or Azure CDN (preview)."
  - "On Application Gateway, managed rules use anomaly scoring: Critical adds 5, Error 4, Warning 3 and Notice 2, and the blocking threshold is 5."
  - "Detection mode only logs matches and provides no protection; prevention mode blocks matched requests, with a 403 response on Application Gateway."
  - "On Azure Front Door, managed rule sets and bot protection require the Premium tier; Front Door Standard supports custom rules only."
  - "Azure WAF protects against layer 7 attacks but does not mitigate volumetric network-layer DDoS attacks, so pair it with Azure DDoS Protection."
faq:
  - q: "Does Azure Web Application Firewall protect Microsoft 365?"
    a: "No. Azure WAF attaches to Application Gateway, Front Door or Azure CDN in front of web apps you host and expose yourself. SharePoint Online, Teams and Exchange Online are run and secured by Microsoft, and you cannot put a WAF policy in front of them."
  - q: "Is Azure WAF the same as Azure Firewall?"
    a: "No. Azure WAF inspects HTTP requests at the application layer for attack patterns. Azure Firewall filters network traffic by addresses, ports and protocols across your virtual networks. They solve different problems and one does not replace the other."
  - q: "Which rule set should I choose for a new Azure WAF policy?"
    a: "Microsoft's networking design guide recommends Default Rule Set (DRS) 2.2 for new deployments. Existing policies often still run older CRS 3.x versions. Microsoft advises checking regularly for managed rule set updates and keeping exclusions as code, so you can reapply them after an upgrade."
  - q: "Can attackers bypass Azure WAF on Front Door?"
    a: "Yes, if the origin is still reachable directly. Microsoft advises configuring the origin to accept traffic only from the Front Door service tag. Without that lockdown, attackers can send requests straight to the origin IP address and skip the WAF entirely."
  - q: "Does Azure WAF help with PCI DSS?"
    a: "It can. Microsoft notes that PCI DSS requires a web application firewall in front of any application that processes payment card data. A WAF covers that control, but the rest of the PCI requirements still apply to your app and environment."
---

Azure Web Application Firewall (WAF) is a Microsoft service that reads incoming HTTP requests to your web applications and blocks the ones matching known attack patterns, such as SQL injection and cross-site scripting. It runs as a policy on Azure Application Gateway, Azure Front Door and a few other Microsoft hosts, not as a standalone product, and it protects only apps you host and expose yourself.

In short: Azure WAF evaluates your custom rules before Microsoft-managed rule sets. In detection mode, a match is only logged. In prevention mode, the request is blocked; on Application Gateway, the client gets a 403 response.

## What is Azure Web Application Firewall?

Azure WAF is centralized layer 7 protection for web apps. Microsoft describes it as protection "from common exploits and vulnerabilities", with SQL injection and cross-site scripting named among the most common attacks.

The key difference: a network firewall decides based on where traffic comes from and goes to. A web application firewall reads what the request says, including query strings, headers and bodies. A login form that receives database commands instead of a user name looks harmless at the network level and obviously malicious to a WAF.

Centralized is the point. You should still fix input handling in your code, but a WAF blocks a known weakness once for every app behind it. The managed rules trace back to the [OWASP](https://www.m365.fm/entity/owasp/) Core Rule Set, extended with Microsoft Threat Intelligence.

## Where does Azure WAF run?

Azure WAF is a policy you attach to a service that already handles your web traffic. Microsoft lists four hosts:

| Host | Scope | Best fit | Notes |
|---|---|---|---|
| Azure Application Gateway | Regional | App runs in one Azure region | Up to 40 websites with WAF per gateway |
| Azure Front Door | Global edge (192+ PoPs) | Multi-region apps, global load balancing, CDN acceleration | Managed rules and bot protection only in Premium |
| Application Gateway for Containers | Regional | Containerized workloads | Listed by Microsoft as a supported host |
| Azure Content Delivery Network | Global | Static content delivery | Still in preview |

Microsoft's design guide also describes a layered option: Front Door provides first-line global protection, while a WAF on Application Gateway applies region-specific rules closer to the workload. For the hosts themselves, see [What is Azure Application Gateway](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-application-gateway-how-it-works/) and [What is Azure Front Door](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-front-door/).

My rule of thumb: for one region, use Application Gateway with WAF. For users across continents, use Front Door Premium, because it stops bad requests at the edge.

Watch the tier: Front Door Standard supports custom rules only. If you buy Standard expecting the managed rule sets, you get much less protection than you assumed.

## How does Azure Web Application Firewall work?

Azure WAF evaluates two kinds of rules: custom rules you write and managed rule sets Microsoft maintains. When both exist, custom rules run first. On Front Door, one exception applies: the HTTP DDoS rule set is evaluated before custom rules.

**Custom rules** carry a priority number, and a smaller number means higher priority. Each rule ends in an action such as Allow, Block or Log. On Front Door, a match on a higher-priority rule stops evaluation of lower-priority rules, except with Log, which continues.

**Managed rules** cover a long list: SQL injection, cross-site scripting, command injection, HTTP request smuggling, response splitting, remote file inclusion, protocol violations, crawlers and scanners. Microsoft recommends DRS 2.2 for new deployments; older policies still run CRS 3.x.

### What is anomaly scoring in Azure WAF?

Anomaly scoring means a rule match adds points instead of blocking on its own. On Application Gateway, a Critical match adds 5, Error 4, Warning 3 and Notice 2. The blocking threshold is 5.

So one Critical match blocks a request in prevention mode, while one Warning match does not. This reduces false alarms from a single weak signal. The flip side: one overly eager Critical rule can still push legitimate requests over the threshold.

## Detection mode vs prevention mode: which one for production?

Production belongs in prevention mode. Detection mode logs what the WAF would block, but Microsoft is explicit that it "provides no protection".

| Mode | What happens on a match | Use it for |
|---|---|---|
| Detection | Request is logged and passes through | Initial tuning, testing rule changes |
| Prevention | Request is blocked (403 response on Application Gateway) | All production workloads |

The recommended path still starts in detection. Turn the policy on, let it watch real traffic, and read the logs for false positives: legitimate requests the WAF would have blocked. Fix those with **exclusions**, which tell the WAF to skip one specific part of a request (for example a token or form field) while checking everything else. Then switch to prevention.

My recommendation: plan one to two weeks of clean detection logs before you enforce, and keep exclusions in code (Bicep, Terraform, Azure CLI or PowerShell) as Microsoft advises. Tuning never ends, because new endpoints bring new request patterns.

## How does Azure WAF handle bots and request floods?

Azure WAF has a bot protection rule set that sorts traffic into good, bad and unknown bots. By default, bad bots are blocked, verified search engine crawlers are allowed and unknown bots are logged.

For floods of valid-looking requests, use **rate limiting**. On Front Door, you set a threshold of requests per client IP over a one-minute or five-minute window; Premium can also group counts by country/region or ASN. Size the threshold from your own traffic; a limit that is too low throttles real users at peak hours.

## What can't Azure Web Application Firewall protect against?

Azure WAF has three clear limits:

1. **It is not DDoS protection.** WAF handles layer 7 attacks but does not mitigate volumetric network-layer attacks. Front Door offers platform-level protection against network-level DDoS attacks; for other web workloads, Microsoft recommends pairing WAF with [Azure DDoS Protection](https://www.m365.fm/community/u/mirko-p/blog/azure-ddos-protection-explained/).
2. **It can't fix logic flaws.** Broken access control, where your app shows the wrong record to the wrong user, is a code problem and not a request pattern.
3. **It fails if the origin is open.** Configure your origin to accept traffic only from the Front Door service tag; otherwise attackers skip the WAF and hit the origin IP directly.

It also does not protect your Microsoft 365 tenant. SharePoint Online, Teams and Exchange Online are secured by Microsoft; Azure WAF stands in front of the web apps, forms and APIs you publish yourself.

## How do you monitor Azure WAF?

Send WAF logs through diagnostic settings to Log Analytics, a storage account or an event hub. Microsoft Sentinel can import them through the Azure WAF connector, and the Azure Monitor workbook for WAF visualizes blocked requests and triggered rules without writing queries.

Check the workbook after every release and every unusual traffic week. That is when new false positives and attack patterns appear first.

## Sources

- [What is Azure Web Application Firewall? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/web-application-firewall/overview)
- [Azure WAF on Azure Application Gateway (Microsoft Learn)](https://learn.microsoft.com/azure/web-application-firewall/ag/ag-overview)
- [Azure WAF on Azure Front Door (Microsoft Learn)](https://learn.microsoft.com/azure/frontdoor/waf-overview)
- [Best practices for Azure WAF on Application Gateway (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/web-application-firewall/ag/best-practices)
- [Web Application Firewall for Azure networks: design guide (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/networking/design-guide/web-application-firewall)
