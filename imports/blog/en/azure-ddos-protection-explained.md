---
title: "Azure DDoS Protection Explained: Free Baseline, Tiers and WAF"
summary: "Azure DDoS Protection adds tuned layer 3/4 mitigation, alerts and attack reports on top of Azure's free baseline. What each layer covers and when to pay."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [azure-ddos-protection, ddos-attack, azure-web-application-firewall, azure-application-gateway, azure-front-door, azure-virtual-network]
video: hGgOCJ861Zg
video_title: "Azure DDoS Protection   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Azure DDoS Protection is a paid Azure service that detects and mitigates DDoS attacks at network layers 3 and 4 for public IP addresses in a virtual network."
  - "Every Azure public IP gets DDoS infrastructure protection at no additional cost and without configuration, but it has no telemetry or alerting."
  - "Infrastructure protection uses a higher threshold than most applications can handle, so an attack can take down one app without threatening the platform."
  - "DDoS IP Protection is priced per protected public IP. DDoS Network Protection uses a plan priced per 100 protected IP addresses."
  - "Only DDoS Network Protection includes DDoS Rapid Response support, cost protection and the WAF discount for Application Gateway."
  - "Azure DDoS Protection does not inspect HTTP requests. Layer 7 floods need Azure Web Application Firewall on Application Gateway or Front Door."
faq:
  - q: "Is Azure DDoS Protection enabled by default?"
    a: "Only the infrastructure-level protection is on by default. It covers every Azure service with a public IP at no additional cost and needs no configuration. The paid tiers, DDoS IP Protection and DDoS Network Protection, must be enabled on a public IP or a virtual network."
  - q: "Do I need Azure DDoS Protection if my app is behind Azure Front Door?"
    a: "Microsoft Learn says Front Door has platform DDoS protection at no extra cost, and there is no public IP of yours for an attacker to target at layers 3 and 4. Budget for WAF and layer 7 controls instead. Origin public IPs you still expose need DDoS Network Protection and should accept traffic only from Front Door."
  - q: "Can one DDoS protection plan cover several subscriptions?"
    a: "Yes. Under one tenant, a single DDoS protection plan can be used across multiple subscriptions, so you need only one plan. DDoS IP Protection needs no plan at all because you enable it directly on each public IP resource."
  - q: "Which Azure resources can't Azure DDoS Protection protect?"
    a: "Microsoft lists Azure Virtual WAN, public IPs on a Standard NAT Gateway, multitenant PaaS services and API Management without virtual network integration as unsupported. Virtual machines in Classic (RDFE) deployments are not supported either. Protection is aimed at public IPs attached to resources such as VMs, load balancers, Application Gateway, Azure Firewall and VPN Gateway."
  - q: "How do I know if my public IP is under a DDoS attack?"
    a: "With a paid tier, the public IP exposes the metric \"Under DDoS attack or not\" (IfUnderDDoSAttack), which you can alert on in Azure Monitor. Enable diagnostic settings for the DDoSProtectionNotifications log to get attack start and stop events. The free infrastructure protection gives you no telemetry."
---

Azure DDoS Protection is a paid Azure service that detects and mitigates distributed denial of service attacks at network layers 3 and 4, with thresholds tuned to your own public IP addresses. Every Azure resource already gets free infrastructure protection, but that baseline protects the platform, not your application. The two paid tiers, DDoS IP Protection and DDoS Network Protection, add tuned mitigation, alerts and attack reports. HTTP floods at layer 7 still need a web application firewall.

## What is a DDoS attack?

A DDoS attack tries to exhaust an application's resources so legitimate users can't reach it. Microsoft Learn notes that any publicly reachable endpoint can be a target.

Attacks come in three broad types:

- **Volumetric attacks** flood the network link with traffic, often UDP floods.
- **Protocol attacks** abuse how connections are handled, for example TCP SYN floods that leave half-open connections.
- **Application layer attacks** send valid-looking HTTP requests at high rates against expensive pages or APIs.

Large attacks often combine vectors. On October 24, 2025, Azure DDoS Protection automatically mitigated a multi-vector attack measuring 15.72 Tbps and nearly 3.64 billion packets per second, aimed at a single endpoint in Australia. It came from more than 500,000 source IPs in the Aisuru IoT botnet.

## Is Azure's free DDoS infrastructure protection enough?

For a platform-scale flood, yes. For an attack sized to hurt one application, often not.

Azure DDoS infrastructure protection covers all Azure public IPs automatically, with no configuration, no enrollment and no additional cost. The catch is in the Azure DDoS FAQ: infrastructure protection "has a higher threshold than most applications have the capacity to handle, and doesn't provide telemetry or alerting". Traffic the platform sees as harmless can still overwhelm a single VM or gateway, and you won't get a signal that it happened.

My rule of thumb: if a public IP carries revenue or a service-level commitment, the free baseline is not your DDoS plan. It is the floor underneath it.

## How does Azure DDoS Protection work?

Azure DDoS Protection monitors traffic to your public IPs around the clock and mitigates automatically when an attack is detected. No application changes are needed.

The service learns each protected IP's normal traffic (adaptive tuning) and applies three auto-tuned mitigation policies per public IP: TCP SYN, TCP and UDP. Mitigation starts when traffic exceeds a policy threshold. During an attack you get attack analytics in five-minute increments and a summary afterward. Mitigation flow logs can stream to Microsoft Sentinel or another SIEM.

Protected resource types include public IPs attached to IaaS VMs, Standard Load Balancer, Application Gateway (including WAF), Azure Firewall, Azure Bastion, VPN Gateway and network virtual appliances. Azure Virtual WAN, public IPs on a Standard NAT Gateway, multitenant PaaS services and Classic (RDFE) VMs are not supported.

## What is the difference between DDoS IP Protection and Network Protection?

Both tiers share the same core mitigation, metrics, alerts and flow logs. They differ in scope, pricing model and extras.

| Layer | What it protects | Visibility | Extras | How you pay |
|---|---|---|---|---|
| Infrastructure protection | Azure platform, all public IPs | No telemetry or alerts | None | Included |
| DDoS IP Protection | Individual public IPs you select | Metrics, alerts, flow logs | None | Per protected IP |
| DDoS Network Protection | All public IPs in protected virtual networks | Metrics, alerts, flow logs | Rapid Response, cost protection, WAF discount | Plan per 100 protected IPs |
| Azure WAF | HTTP(S) traffic at layer 7 | WAF logs | HTTP DDoS ruleset, rate limits, bot rules | Front Door or Application Gateway pricing |

**DDoS Network Protection** uses a DDoS protection plan linked to virtual networks. Once enabled, all public IPs in that virtual network are protected automatically without per-resource configuration, and one plan can serve several subscriptions in a tenant. It adds DDoS Rapid Response (access to the Microsoft DDoS response team during active attacks), cost protection (service credits for compute and data-transfer scale-out costs caused by documented attacks, claimed through support) and a WAF discount: Application Gateway WAF is billed at the Standard v2 rate instead of the higher WAF rate.

**DDoS IP Protection** needs no plan. You enable it on each public IP resource. It does not protect Basic tier public IPs.

Microsoft's FAQ gives the break-even point: below 15 public IP resources, IP Protection is more cost-effective; above 15, Network Protection is. Check current amounts on the Azure DDoS Protection pricing page.

My recommendation: start with IP Protection on the few public IPs that matter. Move to Network Protection once you pass 15 IPs, run Application Gateway with WAF, or want Microsoft engineers on call during an attack.

## Does Azure DDoS Protection stop layer 7 attacks?

No. Azure DDoS Protection works at layers 3 and 4 and does not inspect HTTP requests. Microsoft Learn says web applications need a WAF for layer 7 protection.

Azure Web Application Firewall runs on Azure Front Door and Application Gateway. For application DDoS, Microsoft recommends:

- **HTTP DDoS ruleset** (preview on Front Door Premium and Application Gateway WAF v2): it baselines normal traffic and blocks clients that drive an abnormal surge. On Application Gateway, baselines are learned for at least 24 hours and offending IPs are blocked for 15 minutes.
- **A catch-all rate limit rule** as the lowest-priority rate limit rule, plus tighter limits on sign-in or expensive API paths.
- **Bot Manager managed ruleset**, JavaScript challenge for general traffic and CAPTCHA for high-value flows such as sign-in and checkout.

Placement matters. Front Door has platform DDoS protection at its edge and exposes no public IP of yours at layers 3 and 4. Application Gateway has a public IP in your virtual network, so Microsoft recommends enabling DDoS Network Protection on that virtual network. Lock down origins so only Front Door or Application Gateway can reach them.

## How do you monitor Azure DDoS Protection?

Monitoring requires a paid tier. On each protected public IP, alert on the metric **Under DDoS attack or not** (IfUnderDDoSAttack) in Azure Monitor. Then add a diagnostic setting that sends **DDoSProtectionNotifications** (attack start and stop) and **DDoSMitigationFlowLogs** (dropped and forwarded traffic) to a Log Analytics workspace. Don't rely on the DDoSMitigationReports category. Microsoft is retiring it: the service stops emitting it around mid-August 2026, and the old pipeline is fully deprecated by September 2026. Both dates are approximate. Rebuild those views from DDoSMitigationFlowLogs, which gains attack ID and source geo fields. New to workspaces? Start with [what Log Analytics is](https://www.m365.fm/community/u/mirko-p/blog/what-is-log-analytics-azure-monitor-beginners-guide/).

DDoS Protection is one part of availability design. Spread instances across zones and behind a [Standard Load Balancer with health probes](https://www.m365.fm/community/u/mirko-p/blog/azure-load-balancer-distribution-mode-health-probes/), and check the reliability and security pillars of the [Azure Well-Architected Framework](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-azure-well-architected-framework-five-pillars/). Microsoft notes that a single VM behind a public IP is supported but not recommended, because mitigation might not start instantly.

## Sources

- https://learn.microsoft.com/azure/ddos-protection/ddos-protection-overview
- https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-sku-comparison
- https://learn.microsoft.com/azure/ddos-protection/ddos-faq
- https://learn.microsoft.com/en-us/azure/web-application-firewall/application-ddos-protection
- https://learn.microsoft.com/azure/ddos-protection/monitor-ddos-protection-reference
- https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-view-diagnostic-logs
- https://learn.microsoft.com/en-us/azure/ddos-protection/ddos-protection-reference-architectures
- https://learn.microsoft.com/en-us/azure/ddos-protection/types-of-attacks
- https://learn.microsoft.com/en-us/azure/networking/design-guide/ddos
- https://learn.microsoft.com/azure/networking/security/zero-trust-ddos-protection
- https://techcommunity.microsoft.com/blog/azureinfrastructureblog/-/4470422
- https://azure.microsoft.com/pricing/details/ddos-protection/
