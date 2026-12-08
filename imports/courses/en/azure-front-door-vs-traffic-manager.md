# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Front Door vs Traffic Manager: Routing, WAF, Price (56 characters) |
| Meta description | Front Door or Traffic Manager? DNS vs edge routing, failover timing, WAF, caching, tiers and prices as of December 2026, plus an architect's checklist. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-front-door-vs-traffic-manager/` |
| Main keyword | Azure Front Door vs Traffic Manager |
| Search intent | Decision: "Which global routing service do I put in front of my multi-region app, what does it cost, and when do I need both?" Audience: cloud architects and senior engineers who design internet-facing workloads across regions |
| Secondary keywords | Azure global load balancing, Front Door Standard vs Premium, Front Door pricing, Traffic Manager routing methods, Traffic Manager failover time, Front Door WAF, Front Door caching, Front Door Private Link origin, Front Door classic retirement, Traffic Manager in front of Front Door |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,564 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Azure Front Door vs Traffic Manager". Page one shows the Microsoft Learn "Best practices for Azure Front Door" page in many language versions, an old Azure blog post "Choose the best global distribution solution for your applications with Azure", the Learn training unit "Explore Azure Front Door", the Well-Architected service guide for Traffic Manager, the architecture guide for global web applications, the Azure Proactive Resiliency Library and a Slashdot comparison page.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Best practices for Azure Front Door" (October 19, 2026) | clear "use either, not both" rule, Traffic Manager in front of Front Door for mission-critical designs | no comparison table, no failover timing, no prices |
| Azure blog "Choose the best global distribution solution" | the original DNS vs proxy explanation | years old, still describes Front Door (classic) and old pricing |
| Well-Architected guide for Traffic Manager, architecture guide for global web apps | reliability recommendations | spread over many pages, no single decision, no cost model |
| Slashdot and similar comparison pages | feature lists | no depth, no retirement dates, no tier guidance |

**Gaps this article fills:** No page puts the two services side by side with the numbers an architect needs: how long DNS failover really takes, what Front Door Standard and Premium cost per month from the retail price list, which WAF and Private Link features need Premium, what the classic retirement on March 31, 2027 means, and what the October 2025 Front Door outages teach about designing for the failure of the global layer itself. Regional load balancing (Load Balancer and Application Gateway) is covered in the Azure Administration course and only linked here.

---

# Azure Front Door vs Traffic Manager: Global Routing, WAF, Caching and Tiers

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Use **Azure Front Door** for HTTP and HTTPS apps when you want a global entry point that terminates TLS near the user, caches content, runs a web application firewall (WAF) at the edge and fails over between regions within its own proxy layer [1][3]. Use **Azure Traffic Manager** when you only need DNS-based steering to healthy endpoints, for any protocol, with clients connecting directly to your servers [2][6]. Microsoft's guidance is to use one or the other for most solutions, and to put Traffic Manager in front of Front Door only for mission-critical designs that must survive a Front Door outage [3].

> **Key takeaways**
> - Traffic Manager answers DNS queries. It never sees your traffic, cannot cache, cannot run a WAF and cannot do sticky sessions [2][6].
> - Front Door is a reverse proxy at Microsoft's edge. It routes each HTTP request, caches, offloads TLS and filters attacks before they reach your region [1][10][12].
> - Failover speed differs. Traffic Manager needs failed probes plus the DNS time to live (TTL) to run out in client caches; with defaults that is about two minutes or more [5][6]. Front Door switches origins inside the proxy, so clients do not need to resolve a new name [7][8].
> - Front Door Standard costs $35 and Premium $330 per month base fee, plus data transfer and requests, as of December 2026 [16][18]. Managed WAF rules, bot protection and Private Link to origins need Premium [15][16].
> - Front Door (classic) retires on March 31, 2027. New classic profiles could not be created after spring 2025 [15][17].
> - The October 2025 Front Door outages showed that the global layer can fail too. For critical apps, plan a second path, such as Traffic Manager in front of Front Door [3][20].

> **About this unit:** This is unit 15 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The unit covers global routing for internet-facing apps: Front Door or Traffic Manager, WAF, caching, tiers and prices. The previous unit covers [Private Link and private endpoints](https://www.m365.fm/learn/course/azure-architecture-professional/azure-private-link-private-endpoints/); the next one covers [API Management](https://www.m365.fm/learn/course/azure-architecture-professional/azure-api-management/).

## Azure Front Door vs Traffic Manager: the decision in one table

Both services spread users across regions and both watch the health of your endpoints. They do it at different layers, and that one difference explains almost every row in the table below.

| Question | Azure Traffic Manager | Azure Front Door (Standard or Premium) |
|---|---|---|
| How it works | "A DNS-based traffic load balancer" [2] | Layer 7 reverse proxy at edge locations, "an advanced content delivery network (CDN)" [1] |
| Who carries the traffic | The client connects directly to your endpoint [6] | Front Door terminates the client connection and opens its own connection to the origin [3] |
| Protocols | Any. Health checks can use HTTP, HTTPS or TCP [5][6] | HTTP and HTTPS (WebSockets supported) [15] |
| Routing methods | Priority, Weighted, Performance, Geographic, Multivalue, Subnet [4] | Latency, Priority, Weighted, plus session affinity [7] |
| Failover speed | Probe failures plus DNS TTL plus client caching [5][6] | Inside the proxy; no new DNS answer needed [7][8] |
| Caching and compression | No | Yes [12] |
| TLS offload and managed certificates | No | Yes, free managed certificates [1] |
| WAF | No | Custom rules on Standard; managed rules and bot protection on Premium [10][15] |
| Private origin | No, endpoints must be reachable from the internet | Private Link to origins on Premium [13] |
| Sticky sessions | Not possible [6] | Cookie-based session affinity [7] |
| Non-Azure endpoints | Yes (external endpoints) [2] | Yes, any public origin [1] |
| Pricing model | DNS queries plus health checks per endpoint [19] | Base fee plus data transfer plus requests [16][18] |

Microsoft's own summary is short: "If you need content caching and delivery, TLS termination, advanced routing capabilities, or a web application firewall (WAF), consider using Azure Front Door. For simple global load balancing with direct connections from your client to your endpoints, consider using Traffic Manager" [3].

Regional load balancing inside each region is covered in the Azure Administration course unit on [Azure Load Balancer vs Application Gateway](https://www.m365.fm/learn/course/azure-administration-professional/azure-load-balancer-vs-application-gateway/).

## How Traffic Manager works: steering by DNS

The second video in this unit, "Azure Traffic Manager Explained: DNS Routing Methods", uses a good picture: Traffic Manager is a signpost, not a road. A client asks DNS for `app.contoso.com`. The name is a CNAME to a Traffic Manager profile. Traffic Manager looks at its routing method and the health of each endpoint and returns the address of one endpoint. From then on, the client talks to that endpoint directly. Traffic Manager "doesn't see the HTTP traffic between the client and the server" [6].

Three consequences follow. Any protocol works, because you can monitor endpoints with TCP [6]. There is no session awareness: the query comes from the user's resolver, so Traffic Manager "can't implement 'sticky' sessions" [6]. And failover depends on caches, because old DNS answers live until the TTL runs out [5].

### The six routing methods

| Method | What it does | Typical use |
|---|---|---|
| Priority | Returns the highest-priority healthy endpoint. Priority values range from 1 to 1000 and must be unique [4] | Active-passive disaster recovery |
| Weighted | Distributes by weight, 1 to 1000, default 1 [4] | Canary releases, migration to Azure, cloud bursting |
| Performance | Returns the endpoint in the region with the lowest latency for the user [4] | Active-active across regions |
| Geographic | Maps regions, countries or states to endpoints [4] | Data residency, localized content |
| Multivalue | Returns all healthy IPv4 or IPv6 endpoints [4] | Client-side retry across several addresses |
| Subnet | Maps source IP ranges to endpoints, with an optional fallback [4] | Different endpoint for corporate networks or partners |

A profile uses one routing method at a time. To combine methods, for example Performance between regions and Weighted inside a region, you nest profiles [4]. The video's example of 95 to 5 weighting for a canary release is realistic; the weight range of 1 to 1000 is confirmed by Microsoft [4].

Two traps: in Geographic routing, a matched endpoint in the Stopped state returns NODATA, and Traffic Manager does not look further up the region hierarchy [4]. In Subnet routing, ranges without a match return NODATA unless you define a fallback endpoint [4]. Both turn into "the site is down for some users" tickets.

### Health monitoring and real failover time

Traffic Manager probes every endpoint. The settings and their defaults [5]:

- **Probing interval:** 30 seconds (normal) or 10 seconds (fast probing, extra cost).
- **Tolerated number of failures:** 0 to 9, default 3.
- **Probe timeout:** 5 to 10 seconds at a 30-second interval; default 10 seconds.
- **Expected status codes:** 200 by default; you can define up to eight ranges such as 200-299.

Microsoft walks through the default timeline: with a 30-second interval, three tolerated failures and a 10-second timeout, the endpoint is marked Degraded "after a fourth consecutive failure" [5]. That is roughly 90 to 120 seconds of detection. Then Traffic Manager stops returning the endpoint, but "previous DNS responses that include this endpoint might still be cached by recursive DNS servers and DNS clients" until their TTL expires [5]. With the example TTL of 30 seconds, plan for about two to three minutes before most users move, and longer for clients that cache DNS aggressively.

You can set the TTL per profile from 0 seconds up to 2,147,483,647 seconds [6]. A lower TTL means faster failover but more billable DNS queries [6]. The video recommends 30 to 60 seconds, which is a reasonable middle ground. One small correction to the video: it describes a healthy answer as any status from 200 to 299. By default Traffic Manager expects 200 OK; 200-299 is a range you configure [5].

## How Front Door works: a proxy at the edge

The first video in this unit, "Azure Front Door Explained: Routing, WAF, Caching, Pricing", calls Front Door a global traffic cop. The more precise description: Front Door terminates the user's TCP and TLS connection at a nearby edge location, then forwards the request over Microsoft's network to the best origin [1][9]. Microsoft calls the technique split TCP: it breaks "a connection that would incur a high round-trip time into smaller pieces" [9].

The video's "more than 210 points of presence" matches Microsoft's March 2026 blog ("210+ edge sites") [21]; the overview page counts "118 edge locations across 100 metro areas" [1].

### Origins, origin groups and the routing decision

You configure **endpoints** (the host names users call), **routes** (which paths go where), **origin groups** and **origins** (your backends). For each request, Front Door decides in four steps [7]:

1. **Available origins:** only enabled origins that pass the health probe.
2. **Priority:** keep only the origins with the best priority (1 to 5, lower is better; values can be shared).
3. **Latency:** keep origins within the latency sensitivity range of the fastest one.
4. **Weights:** distribute among the rest by weight (1 to 1,000, default 50).

The video says the latency sensitivity defaults to 50 milliseconds. Microsoft's routing page says that "by default, the latency sensitivity property is set to 0 ms", which means requests always go to the fastest origin and weights only matter for origins with equal latency [7]. Check the value in your origin group; if you want weighted canary traffic between two regions, you need a sensitivity that puts both in range.

If Front Door cannot open a TCP connection to the chosen origin, it makes "a best-effort attempt to retry the request against another eligible origin" [7], so users often do not notice a single failed origin. Session affinity uses cookies and is set per origin group [7].

### Health probes at the edge

Every edge location probes your origins, so the probe volume can be high. Microsoft's estimate for the default 30-second interval is the number of edge locations times two requests per minute [8]. New profiles probe with HEAD by default, and Microsoft recommends HEAD to lower origin load [8]. A 200 OK is healthy; anything else is a failure [8]. If every origin in a group fails, Front Door routes round robin across all of them rather than returning nothing [8]. With a single origin, you can disable probes [3][8].

## WAF at the edge

The WAF on Front Door inspects every request at the edge, "close to the attack sources before they enter your virtual network" [10]. A policy contains custom rules and managed rule sets; custom rules run first [10]. An exception: the HTTP DDoS rule set is evaluated before custom rules, and an Allow rule does not bypass it [10].

What you can build with custom rules [10]:

- IP allow and block lists (IPv4 and IPv6)
- Geo filtering by country code
- Matches on query strings, headers, body or URI
- Request method and size constraints
- Rate limiting per client IP over one or five minutes; on Premium you can group by country, ASN or (in preview) JA4 fingerprint

Managed rule sets cover cross-site scripting, Java attacks, file inclusion, PHP injection, remote command execution and more [10]. With Default Rule Set (DRS) 2.0 or later the WAF uses anomaly scoring: matched rules add to a score, and the action applies when the score reaches the threshold of 5 [11]. DRS 2.2 runs at paranoia level 1 by default [11].

Three architect decisions follow:

1. **Tier.** Front Door Standard supports only custom rules. Managed rule sets and bot protection need Premium [10][15]. If your security baseline requires OWASP-style managed rules, the tier choice is made.
2. **Scope.** You can attach policies at profile, domain or route level. The most specific scope wins [10]. Start with a profile-wide baseline and add route policies only where an app needs different rules.
3. **Mode.** Run a new policy in Detection mode first, read the WAF logs, tune exclusions, then switch to Prevention [10]. The video gives the same advice.

The video's point that a WAF at the edge stops attacks "before they reach your servers" is right. It does not replace a regional WAF on Application Gateway for traffic that enters your network another way, for example from partners over VPN.

## Caching: speed and a privacy risk

Each edge site keeps its own cache. Only GET requests are cacheable [12]. How long Front Door keeps an object depends on headers: `Cache-Control: s-maxage`, then `max-age`. If the origin sends no `Cache-Control` header, Front Door "randomly determines a cache duration between one and three days", and the maximum is 366 days [12]. Responses marked `private`, `no-cache` or `no-store` are never cached, even if a rule says otherwise [12].

The query string setting decides your cache key [12]:

| Setting | Effect | Good for |
|---|---|---|
| Ignore Query String | One cached copy per path | Static files with cache-busting in the file name |
| Use Query String | One copy per unique URL | Images resized by parameters |
| Ignore or Include Specified Query Strings | Build the key from chosen parameters | Remove tracking or user IDs from the key |

Microsoft's warning is blunt: with misconfiguration "you can inadvertently cache user specific data that can be shared by multiple users resulting privacy incidents" [12]. Never cache authenticated API responses. Requests with an `Authorization` header are not cached unless the response explicitly allows it [12]. Use versioned file names instead of purges; when you must purge, you can purge single paths, wildcards or the root, and purges cover all query string variants [12]. The `X-Cache` response header (`TCP_HIT`, `TCP_MISS`, `CONFIG_NOCACHE`) tells you what happened [12].

## Lock the origin down

A global WAF is worthless if attackers can call your App Service directly. Microsoft says your origin should "block traffic that isn't sent through Azure Front Door" [3]. The options [13][14]:

- **Private Link (Premium only).** Front Door creates a private endpoint to your origin from a Front Door managed network; you approve it once at the origin. App Service and Functions then disable public access [13][14]. Private Link to origins is only available in Azure regions with availability zones, and not for App Service slots or Static Web Apps [13]. If you went through [unit 14 on private endpoints](https://www.m365.fm/learn/course/azure-architecture-professional/azure-private-link-private-endpoints/), the approval flow is the same idea.
- **Service tag plus header check.** Allow inbound traffic only from the `AzureFrontDoor.Backend` service tag, and reject requests whose `X-Azure-FDID` header does not match your profile ID [14]. The service tag alone is not enough, because every Front Door customer shares it.
- **Never hard-code Front Door IP ranges.** "Front Door's IP address space changes regularly" [14].

## Tiers, prices and the classic retirement (as of December 2026)

### Front Door Standard vs Premium

| Feature | Standard | Premium |
|---|---|---|
| Base fee (retail, per month) | $35 [16][18] | $330 [16][18] |
| Static and dynamic delivery, caching, rules engine | Yes | Yes [15] |
| Custom WAF rules | Yes, free | Yes, free [16] |
| Managed WAF rule sets, bot protection | No | Yes [15][16] |
| Private Link to origin | No | Yes, free [15][16] |
| Mutual TLS from clients | No | Yes [15] |
| Built-in reports | Yes | Yes, plus WAF report [15] |

The retail price list for pricing Zone 1 (North America and Europe) showed these meters on December 8, 2026 [18]:

| Meter | Standard | Premium |
|---|---|---|
| Base fee | $35.00 per month | $330.00 per month |
| Data transfer from edge to client, first 10 TB | $0.0825 per GB | $0.0825 per GB |
| Data transfer from edge to client, 10 to 50 TB | about $0.065 per GB | about $0.065 per GB |
| Data transfer from edge to origin | $0.02 per GB | $0.02 per GB |
| Requests, first 250 million | $0.009 per 10,000 | $0.015 per 10,000 |

The video's numbers ($35 and $330 base, about 8.25 cents per GB, about 2 cents to the origin, 0.9 and 1.5 cents per 10,000 requests) match the price list. Data transfer from an Azure origin to Front Door is free [16]. Prices in other zones are higher, and these are list prices before any discount.

### Traffic Manager prices

Traffic Manager is cheap by comparison. The retail price list showed $0.54 per million DNS queries for the first billion, $0.36 per Azure endpoint health check per month and $0.54 per external endpoint, with $1 per month per Azure endpoint for fast interval checks [19]. A profile with three Azure endpoints and 100 million queries a month costs about $55.

### Front Door (classic) is retiring

Front Door (classic) retires on March 31, 2027 [17]. You could not create new classic profiles from April 1, 2025, and classic stopped supporting managed certificates on August 15, 2025 [17]. Azure CDN Standard from Microsoft (classic) follows on September 30, 2027 [15]. Microsoft provides a zero-downtime migration tool, and there is no rollback to classic [17]. The German transcript of the video garbles these dates; use the ones above.

Most migrations save money, but request-heavy workloads and estates with many classic profiles can cost more, because each profile pays its own base fee [16]. Microsoft's example of 80 classic profiles costs 1.7 times more when migrated one to one; consolidating into four Premium profiles with several endpoints each brings it below the classic cost [16].

## Designing for the failure of the global layer

On October 9 and October 29, 2025, Front Door had major incidents. Microsoft's write-up says the October 29 outage came from incompatible configuration metadata that passed health checks, spread globally and overwrote the last known good snapshot; recovery took about 4.5 hours because hundreds of thousands of configurations had to be reloaded [20]. Microsoft then added configuration safeguards, isolated the data plane and set a target of recovering any or all edge sites in about 10 minutes, with that milestone planned for April 2026 and tenant isolation through a "micro cellular" design planned for June 2026 [20][21].

The video says rollback time went from 4 hours to 1 hour with 10 minutes planned by March 2026, and that future impact should stay under 1 percent of tenants. Microsoft's posts confirm the direction and the 10-minute target, but give March or April 2026 as the date and no tenant percentage [20][21]. The lessons-learned post, updated July 14, 2026, lists the configuration safeguards and recovery improvements as completed and tenant isolation for June 2026 without a completion status [20].

What this means for your design:

- **Most apps:** accept Front Door as a single global dependency. Its SLA is the same for Standard, Premium and classic [17].
- **Mission-critical apps:** Microsoft's pattern is to put Traffic Manager in front of Front Door. If Front Door is unavailable, Traffic Manager can route to "an alternative destination, such as Azure Application Gateway or a partner content delivery network" [3]. Never the other way round: "Traffic Manager should always be in front of Azure Front Door" [3].
- **The cost of the fallback path:** a second WAF configuration, second certificates and a tested runbook.

Resilience targets, SLAs and chaos testing are covered in [unit 10 on SLAs and resilience](https://www.m365.fm/learn/course/azure-architecture-professional/azure-sla-resilience-chaos/).

## Worked example 1: a global shop on Front Door Premium

A retailer runs its web shop in West Europe and East US, each region on App Service with Azure SQL. Requirements: fast pages for customers in Europe and North America, OWASP protection, no public origin, and blue-green releases.

1. **Profile and tier.** One Front Door Premium profile, because managed WAF rules and Private Link are required [15].
2. **Origin groups.** One group with both App Services, both priority 1, latency sensitivity 0 ms for normal operation [7]. A second group for the static assets in a Storage account.
3. **Routes.** `/static/*` to the storage group with caching on and "Ignore Query String"; `/*` to the app group with caching off, because the shop pages carry cart and login state [12].
4. **WAF.** Profile-level policy with DRS in Detection mode for two weeks, then Prevention. Rate limit rule on `/login` per client IP [10][11].
5. **Origin lockdown.** Private Link to both App Services, approved in each app's networking blade [13].
6. **Release.** Private Link does not support App Service slots [13], so the canary runs in its own App Service. Add it as an origin, set the latency sensitivity high enough to include it and give it weight 10 against 90 [7].
7. **Cost estimate** for 5 TB a month to clients, 50 million requests and a 90 percent cache hit rate on static content: $330 base, about $412 egress, $75 requests and about $10 edge-to-origin transfer: roughly $830 a month at list price [18]. The same traffic on Standard would be about $500, but without managed WAF rules or Private Link.

## Worked example 2: non-HTTP and hybrid with Traffic Manager

A manufacturer runs an MQTT broker for factory devices on VMs in two Azure regions and in its own data center. Devices connect over TCP port 8883.

- Front Door is out: it only handles HTTP and HTTPS [15].
- The global tier of Azure Load Balancer offers a static anycast IP and fast Layer 4 failover, but its backend pool holds only regional Azure load balancers, so the on-premises broker cannot join [22].
- Traffic Manager profile with **Priority** routing: on-premises endpoint as external endpoint, priority 1; West Europe priority 2; North Europe priority 3 [4].
- **TCP monitoring** on port 8883, fast probing at 10 seconds, tolerated failures 2, TTL 30 seconds [5][6].
- The team tests that device firmware honors the TTL; many embedded clients cache DNS until reboot.
- Cost: a few dollars a month [19].

This is where Traffic Manager still wins: any protocol, any endpoint, almost no cost.

## Common mistakes

| Mistake | Effect | Fix |
|---|---|---|
| Putting Traffic Manager behind Front Door | A pattern Microsoft explicitly advises against | Traffic Manager in front, or only one of them [3] |
| Expecting Traffic Manager to fail over in seconds | Users hit a dead region for minutes | Plan with probe interval, tolerated failures and TTL [5][6] |
| Choosing Standard, then needing managed WAF rules | Re-design late in the project | Decide security baseline first; upgrade Standard to Premium is supported, downgrade is not [15] |
| Origin still reachable from the internet | WAF and rate limits bypassed | Private Link, or service tag plus `X-Azure-FDID` check [13][14] |
| Caching dynamic pages | Users see each other's data | Cache only static paths; respect `Cache-Control` [12] |
| One Front Door profile per microservice | Base fee multiplies | Several endpoints in one profile [16] |
| Leaving classic profiles until 2027 | Forced migration under time pressure | Migrate now with the zero-downtime tool [17] |
| GET health probes to heavy pages | Probe load from every edge location | HEAD probes to a light health endpoint [8] |

## Limits and things to recheck (as of December 2026)

- **Preview features:** gRPC health probes, managed identities for origin authentication and JWT validation on Front Door [8][15].
- **Prices:** retail list prices for Zone 1 [18][19]. Confirm in the pricing calculator.
- **Weighted routing at low traffic:** Front Door "can't guarantee that the weights you configure are strictly followed" for very low request rates [7].

## FAQ

### What is the difference between Azure Front Door and Traffic Manager?

Traffic Manager is a DNS-based load balancer. It returns the address of a healthy endpoint, and the client then connects directly [2][6]. Front Door is a layer 7 reverse proxy at Microsoft's edge that terminates connections, routes each request, caches and runs a WAF [1][3].

### Can I use Azure Front Door and Traffic Manager together?

Yes, but only with Traffic Manager in front of Front Door, as a fallback path for mission-critical apps. Microsoft says to use one or the other for most solutions [3].

### How fast does Traffic Manager fail over?

With default settings, an endpoint is marked Degraded after the fourth consecutive failed probe at 30-second intervals, and clients keep cached DNS answers until the TTL expires [5]. Plan for about two minutes or more; fast probing and a low TTL shorten it.

### Is Azure Front Door Standard enough, or do I need Premium?

Standard is enough if custom WAF rules (IP, geo, rate limits) are sufficient and your origin can stay public behind a service tag and header check. You need Premium for managed WAF rule sets, bot protection, Private Link to origins and client mutual TLS [15][16].

### How much does Azure Front Door cost?

As of December 2026 the retail base fee is $35 per month for Standard and $330 for Premium, plus $0.0825 per GB to clients in Zone 1 for the first 10 TB and request charges of $0.009 (Standard) or $0.015 (Premium) per 10,000 requests [18].

### When is Azure Front Door (classic) retired?

On March 31, 2027. New classic resources could not be created from April 1, 2025 [17]. Migrate with Microsoft's zero-downtime tool.

## Conclusion and next steps

Front Door and Traffic Manager both answer the question "which region should this user reach?", but they do it at different layers. Traffic Manager answers with DNS: cheap, protocol-agnostic and slow to fail over. Front Door answers with a proxy at the edge: fast failover, caching, TLS offload and WAF, at a base fee of $35 or $330 a month plus traffic. For most web apps and APIs, Front Door is the default. Use Traffic Manager for non-HTTP workloads, for simple DNS steering, and in front of Front Door when the business cannot accept a Front Door outage.

Your next steps:

1. List your internet-facing apps and mark which are HTTP-only, which need a managed WAF and which need private origins.
2. Pick the Front Door tier from that list, not from the price.
3. Find every Front Door (classic) and CDN (classic) profile and plan its migration before March 31, 2027.
4. Lock every origin down with Private Link or the service tag plus `X-Azure-FDID` check.
5. For critical apps, write down what happens when the global layer is down, and test it.

Continue with [unit 16 on API Management](https://www.m365.fm/learn/course/azure-architecture-professional/azure-api-management/), which often sits right behind Front Door. Related units: [Azure Virtual WAN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-virtual-wan/) for the private side of the network, [Azure Monitor architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-monitor-architecture/) for WAF and access logs, and [backup and site recovery](https://www.m365.fm/learn/course/azure-architecture-professional/azure-backup-site-recovery-bcdr/) for the regional failover behind the global entry point. Glossary entries on m365.fm: [Azure Front Door](https://www.m365.fm/entity/azure-front-door/), [Azure Traffic Manager](https://www.m365.fm/entity/azure-traffic-manager/), [Azure Web Application Firewall](https://www.m365.fm/entity/azure-web-application-firewall/), [Azure Private Link](https://www.m365.fm/entity/azure-private-link/) and [Azure DDoS Protection](https://www.m365.fm/entity/azure-ddos-protection/). The full course is on the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read from their MicrosoftDocs source on GitHub; "last updated" is the page's `ms.date`.

1. What is Azure Front Door? (last updated August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview (S)
2. What is Azure Traffic Manager? (last updated October 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-overview (S)
3. Best practices for Azure Front Door (last updated October 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/frontdoor/best-practices (S)
4. Traffic Manager routing methods (last updated December 29, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-routing-methods (S)
5. Traffic Manager endpoint monitoring (last updated December 29, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-monitoring (S)
6. Traffic Manager frequently asked questions (last updated November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-faqs (S)
7. Traffic routing methods for origins, Azure Front Door (last updated August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/frontdoor/routing-methods (S)
8. Health probes, Azure Front Door (last updated November 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/frontdoor/health-probes (S)
9. Traffic acceleration, Azure Front Door (last updated February 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/frontdoor/front-door-traffic-acceleration (S)
10. Azure Web Application Firewall on Azure Front Door (last updated October 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/afds-overview (S)
11. Web Application Firewall DRS rule groups and rules, Azure Front Door (last updated September 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/web-application-firewall/afds/waf-front-door-drs (S)
12. Caching with Azure Front Door (last updated September 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/frontdoor/front-door-caching (S)
13. Secure your origin with Private Link in Azure Front Door Premium (last updated September 24, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/frontdoor/private-link (S)
14. Secure traffic to Azure Front Door origins (last updated October 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/frontdoor/origin-security (S)
15. Comparison between Azure Front Door and Azure Content Delivery Network (last updated October 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/frontdoor/front-door-cdn-comparison (S)
16. Compare pricing between Azure Front Door tiers (last updated September 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/frontdoor/understanding-pricing (S)
17. Azure Front Door (classic) retirement FAQ (last updated May 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/frontdoor/classic-retirement-faq (S)
18. Azure Retail Prices API, service "Azure Front Door Service", region "Zone 1". Microsoft. https://prices.azure.com/api/retail/prices?$filter=serviceName eq 'Azure Front Door Service' and armRegionName eq 'Zone 1' (S)
19. Azure Retail Prices API, service "Traffic Manager", region "Global". Microsoft. https://prices.azure.com/api/retail/prices?$filter=serviceName eq 'Traffic Manager' and armRegionName eq 'Global' (S)
20. Azure Front Door: Implementing lessons learned following October outages (December 18, 2025, updated July 14, 2026). Microsoft Community Hub, Azure Networking Blog. https://techcommunity.microsoft.com/blog/azurenetworkingblog/-/4479416 (S)
21. Azure Front Door: Resiliency Series, Part 2: Faster recovery (RTO) (March 17, 2026). Microsoft Community Hub, Azure Networking Blog. https://techcommunity.microsoft.com/t5/azure-networking-blog/azure-front-door-resiliency-series-part-2-faster-recovery-rto/ba-p/4503091 (S)
22. Global load balancer, Azure Load Balancer (last updated July 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/load-balancer/cross-region-overview (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn "Best practices for Azure Front Door" (other language versions), Azure blog "Choose the best global distribution solution for your applications with Azure", Learn training unit "Explore Azure Front Door", Well-Architected service guide for Azure Traffic Manager, Azure architecture guide for global web applications, Azure Proactive Resiliency Library page for Front Door, Slashdot "Azure Front Door vs Azure Traffic Manager".

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 15 "Front Door or Traffic Manager?". Videos: 8t24m4TBpMA "Azure Front Door Explained: Routing, WAF, Caching, Pricing" and 453EN2ldo_A "Azure Traffic Manager Explained: DNS Routing Methods" (English summaries and chapters from `data/video_seo/en.json.gz`, German transcripts read for numbers).
- Video statements checked: Front Door $35/$330 base, 8.25 cents per GB, about 2 cents edge to origin, 0.9 and 1.5 cents per 10,000 requests, first 250 million requests tier: all match [18]. "210+ points of presence": matches Microsoft's March 2026 blog [21], overview page says 118 edge locations in 100 metro areas [1]; both mentioned. Latency sensitivity "50 ms by default": Learn says 0 ms [7], flagged. Classic retirement dates garbled in the German transcript, corrected [17]. October 2025 outage: video's "4 h to 1 h, 10 minutes by March 2026, under 1 percent of tenants": Microsoft lists about 4.5 h recovery, 1 h with local cache, under 10 minutes planned for April 2026, no tenant percentage [20][21]; flagged. Traffic Manager: 30 s default and 10 s fast probing (correct [5]), weights 1 to 1000 (correct [4]), "200 to 299 healthy" (default is 200, range configurable [5]), flagged.
- Boundaries: regional load balancing is the Azure Administration course unit 13, linked once. Private endpoints are unit 14 (linked). API Management behind Front Door is unit 16. Resilience targets are unit 10.
- Our recommendation, not from a source: failover estimate "about two to three minutes" (derived from [5]), the two worked examples and their cost estimates (derived from [18][19]), the mistakes table.
- Volatile: prices, preview features (gRPC probes, managed identity to origin, JWT validation), status of Microsoft's post-outage milestones. Recheck quarterly.
- Traffic Manager price query returned a stored copy dated October 4, 2026 through WebFetch; prices unchanged in structure, recheck.

## Review log

### Round 1: draft 2026-12-08

- No source article existed for this course. Draft written from the English summaries and German transcripts of both videos, 17 Microsoft Learn pages (read via the MicrosoftDocs azure-docs GitHub source), the Azure Retail Prices API (WebFetch) and two Microsoft Azure Networking blog posts.
- Internal links: course page (3x), units 14 (previous), 16 (next), 9, 10, 11, 12 (slugs from `artikel-slugs.txt`, written in parallel); Azure Administration course unit 13 (azure-load-balancer-vs-application-gateway); entities azure-front-door, azure-traffic-manager, azure-web-application-firewall, azure-private-link, azure-ddos-protection, mirko-peters (verified in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,516.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Checked against current sources: latency sensitivity default 0 ms and weight behavior [7]; health probes (HEAD default, 200 OK only, round robin when all fail) [8]; Traffic Manager defaults (200 by default, up to eight ranges, 3 tolerated failures, 10 s timeout, Degraded after fourth failure) [5]; classic retirement March 31, 2027, no new classic from April 1, 2025, managed certificates ended August 15, 2025, CDN classic September 30, 2027 [15][17]; same SLA for all Front Door tiers [17]; best-practice quotes on Traffic Manager in front [3]; Front Door and Traffic Manager prices re-queried, unchanged [18][19].
- Corrected: post-outage status. The lessons-learned post (updated July 14, 2026) lists configuration safeguards and recovery improvements as completed, with a March 2026 date for the 10-minute target, while the Part 2 post said April 2026; tenant isolation is listed for June 2026 without a status. Text now says "March or April 2026" and reports the status instead of "could not confirm" [20][21].
- Open: completion of tenant isolation (micro cellular design) not confirmed.
- Word count (`wc -w`, H1 to end of conclusion): 4,529.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer; keyword in H1, intro and first H2; FAQ 6 questions; meta 56/151 characters; course page 2x; previous (unit 14) and next (unit 16) links correct.
- Expert gap closed: worked example 2 now explains why the global tier of Azure Load Balancer (anycast, Layer 4) is not an option for the hybrid MQTT case (backend pool holds only regional Azure load balancers); new source [22].
- No em dashes, no exam codes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,564.
