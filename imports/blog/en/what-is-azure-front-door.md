---
title: "What Is Azure Front Door? Routing, WAF, Caching and Tiers"
summary: "What is Azure Front Door? A global layer 7 entry point that routes HTTP(S) traffic to the best origin, caches content at the edge and filters attacks with WAF."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-front-door, azure-web-application-firewall, azure-private-link, azure-traffic-manager, azure-application-gateway]
video: 8t24m4TBpMA
video_title: "Azure Front Door Explained: The Global Traffic Cop for Web Apps"
video_date: 2026-10-20
keypoints:
  - "Azure Front Door is Microsoft's global content delivery network and HTTP(S) load balancer for static and dynamic web content."
  - "Front Door picks an origin in a fixed order: healthy origins first, then priority, then latency sensitivity, then weight."
  - "Latency sensitivity defaults to 0 ms, priority ranges from 1 to 5 and weight from 1 to 1,000 with a default of 50."
  - "Front Door Standard supports custom WAF rules only. Managed rule sets, bot protection, mTLS and Private Link to origins need Premium."
  - "Front Door (classic) can't be used for new profiles and retires on March 31, 2027. New projects use Standard or Premium."
  - "Without Private Link, lock the origin down with the AzureFrontDoor.Backend service tag plus a check of the X-Azure-FDID header."
faq:
  - q: "What is the difference between Azure Front Door Standard and Premium?"
    a: "Standard covers delivery, routing, caching and custom WAF rules. Premium adds the Microsoft-managed WAF rule set, bot protection, Private Link connections to origins, mutual TLS and the WAF report in analytics."
  - q: "Is Azure Front Door a CDN or a load balancer?"
    a: "Both. Microsoft describes it as a cloud content delivery network for static and dynamic content, and it also load balances HTTP(S) requests across origins with health probes and routing rules. It is built for web traffic, so for other protocols look at Azure Load Balancer."
  - q: "Can I upgrade from Front Door Standard to Premium later?"
    a: "Yes. Microsoft states that a Standard profile can be upgraded to Premium in place. The opposite direction is harder: there's no downgrade tool from Premium to Standard, so you would have to re-create the profile."
  - q: "Does Front Door work with only one origin?"
    a: "Yes. A single origin still gets edge termination of TLS, caching, WAF and split TCP. Microsoft allows you to disable health probes only in origin groups with one origin, which reduces probe load on the application."
  - q: "How do I migrate from Front Door (classic)?"
    a: "Microsoft provides a zero-downtime migration tool that moves a Front Door (classic) profile to Front Door Standard or Premium. Plan it before March 31, 2027. After a successful migration you can't roll back to classic."
  - q: "Why do some requests show TCP_MISS in the X-Cache header?"
    a: "TCP_MISS means the edge had no cached copy and fetched the response from the origin. Check that caching is enabled on the route, that the request is a GET, and that the origin doesn't send private, no-cache or no-store, because Front Door never caches those."
---

Azure Front Door is Microsoft's global entry point for web applications: a cloud content delivery network and layer 7 load balancer that accepts HTTP(S) requests at an edge location near the user, filters them with a web application firewall, serves cached content and forwards the rest to the healthiest, fastest origin. New deployments use the Standard or Premium tier: Front Door (classic) can't be used for new profiles and retires on March 31, 2027.

## What is Azure Front Door used for?

Azure Front Door is used to put one global, secure front end in front of web apps, APIs and static sites that run in one or more regions. Microsoft describes it as "an advanced content delivery network (CDN) for the cloud" for static and dynamic web content.

Typical reasons to add it:

- **Global performance.** The client's TCP and TLS connection ends at a nearby edge location. Microsoft calls this split TCP: the short connection needs only short round trips, and the long connection to the origin can be kept open and reused for other users.
- **Multi-region availability.** Health probes take unhealthy origins out of rotation, so another region takes over without DNS changes on your side.
- **Edge security.** WAF rules, geo-filtering, rate limiting and built-in layer 3-4 DDoS protection stop bad traffic before it reaches your servers.
- **Caching.** Static files are served from the edge instead of the origin.

Front Door is built for HTTP(S) web traffic. It is not a replacement for a layer 4 balancer.

## How does Azure Front Door choose an origin?

Front Door routes each request through a fixed decision flow: it keeps only enabled, healthy origins, then the highest priority, then those inside the latency sensitivity range, and finally splits traffic by weight. An origin group is the set of backends (App Service, Storage, VMs, any public host) that Front Door can choose from.

The settings, as documented on Microsoft Learn:

| Setting | What it does | Range and default |
|---|---|---|
| Health probe | Marks an origin healthy only on 200 OK | GET or HEAD, HEAD is the default for new profiles, interval 30 seconds by default |
| Priority | Active/standby failover, 1 is the highest | 1 to 5 |
| Latency sensitivity | Treats origins within this many ms of the fastest as equal | Default 0 ms |
| Weight | Round-robin split among equal origins | 1 to 1,000, default 50 |
| Session affinity | Keeps a user on the same origin via cookies | Off unless enabled on the origin group |

Two details matter in practice. With the default latency sensitivity of 0 ms, weights only take effect when two origins have exactly the same latency, so a 90/10 canary split needs a higher sensitivity value. And if every origin fails its probe, Front Door falls back to round robin across all of them until one is healthy again.

My rule of thumb: use priority for active/passive designs, raise latency sensitivity plus weights for canary releases, and point the probe at a lightweight health endpoint rather than a heavy home page.

## Azure Front Door Standard vs Premium: which tier do you need?

Front Door Standard covers delivery, routing, caching and custom WAF rules. Front Door Premium adds the security features that rely on Microsoft threat intelligence and private connectivity. The full list is on Microsoft's tier comparison page.

| Capability | Standard | Premium |
|---|---|---|
| Static and dynamic delivery, rules engine, WebSockets | Yes | Yes |
| Custom WAF rules (IP, geo, rate limit, headers) | Yes | Yes |
| Microsoft-managed WAF rule set | No | Yes |
| Bot protection (Bot Manager rule set) | No | Yes |
| Private Link connection to origin | No | Yes |
| Mutual TLS client authentication | No | Yes |
| WAF report in built-in analytics | No | Yes |

Microsoft states that Standard can be upgraded to Premium in place, while there's no downgrade tool from Premium to Standard. That makes Standard a reasonable starting point for many public websites.

My recommendation: choose Premium when the app handles personal or financial data, when you need managed WAF rules against SQL injection and cross-site scripting, or when the origin must have no public endpoint. For a marketing site or a documentation portal, Standard with custom rules is usually enough. Check current prices in the Azure pricing calculator for your region and traffic.

## What happened to Front Door (classic)?

Front Door (classic) is being retired. Microsoft states that you can't create new classic resources from April 1, 2025, that classic no longer supports new domain onboarding or managed certificates, and that it retires on March 31, 2027. Microsoft provides a migration path to Front Door Standard or Premium.

If an older guide or video shows classic screens, the concepts still apply, but configuration now lives in a Front Door profile with endpoints, routes, origin groups and rule sets.

## How does Azure Front Door protect your origin?

The WAF on Front Door inspects requests at the edge in detection or prevention mode. On Standard you write custom rules: IP allow and block lists, geographic access control, HTTP parameter matching, request size limits and rate limiting over one or five minutes. On Premium you add the Default Rule Set, which covers SQL injection, cross-site scripting, remote command execution and more, plus Bot Manager rules.

Edge filtering only helps if attackers can't bypass it. If your origin has a public IP, Microsoft recommends:

1. **Premium:** connect through Private Link and turn off public access on the origin. App Service and Azure Functions disable public internet access automatically when you use Private Link.
2. **Standard:** allow only the `AzureFrontDoor.Backend` service tag in your network rules and reject requests whose `X-Azure-FDID` header doesn't match your profile's Front Door ID. The service tag alone isn't enough, because other Azure customers share those IP addresses.

See [Azure Private Link](https://www.m365.fm/entity/azure-private-link/) and [Azure Web Application Firewall](https://www.m365.fm/entity/azure-web-application-firewall/) for the related building blocks.

## How does caching work in Azure Front Door?

Caching is configured per route, and when it's disabled Front Door doesn't cache, whatever the origin sends. Only GET requests are cacheable. Front Door honors `s-maxage` first, then `max-age`, then `Expires`, and never caches responses marked `private`, `no-cache` or `no-store`. Without a Cache-Control header, it picks a random duration between one and three days, and expiry can't exceed 366 days.

You can purge single paths, wildcards such as `/images/*` or everything. Microsoft's own best practice is to version assets and publish them as new URLs, and to purge only when needed. Uncached dynamic requests still benefit from split TCP and a reused connection to the origin.

## When should you not use Azure Front Door?

Front Door is built for internet-facing HTTP(S) apps, and Microsoft's load-balancing decision tree recommends it for apps that are global or deployed in multiple regions. For non-HTTP(S) traffic, for apps that aren't internet-facing and for internet-facing apps in a single region, the decision tree points to other services.

| Scenario | Better fit |
|---|---|
| Internet-facing web app or API, global or in multiple regions | Azure Front Door |
| Layer 4 traffic (TCP or UDP) that isn't HTTP(S) | Azure Load Balancer |
| App that isn't internet-facing | Azure Load Balancer |
| Internet-facing web app in a single region | Azure Application Gateway |

Microsoft calls the decision tree a starting point for a more detailed evaluation, and one workload can combine several services, for example Front Door with Application Gateway. The [Azure Well-Architected Framework](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-azure-well-architected-framework-five-pillars/) is a good lens for that decision: reliability and security gains have to justify the extra component and its configuration.

## Sources

- https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview
- https://learn.microsoft.com/en-us/azure/frontdoor/standard-premium/tier-comparison
- https://learn.microsoft.com/en-us/azure/frontdoor/routing-methods
- https://learn.microsoft.com/en-us/azure/frontdoor/health-probes
- https://learn.microsoft.com/en-us/azure/frontdoor/front-door-caching
- https://learn.microsoft.com/en-us/azure/frontdoor/front-door-traffic-acceleration
- https://learn.microsoft.com/en-us/azure/frontdoor/origin-security
- https://learn.microsoft.com/en-us/azure/frontdoor/classic-retirement-faq
- https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/afds-overview
- https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/load-balancing-overview
