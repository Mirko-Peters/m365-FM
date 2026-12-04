---
title: "Azure Traffic Manager Routing Methods: Which One to Use"
summary: "The six Azure Traffic Manager routing methods compared: Priority for failover, Performance for latency, Weighted, Geographic, MultiValue and Subnet."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-traffic-manager, azure-dns, azure-front-door, high-availability, azure-load-balancer]
video: 453EN2ldo_A
video_title: "Azure Traffic Manager   Simply Explained"
video_date: 2026-10-31
keypoints:
  - "Azure Traffic Manager is a DNS-based traffic load balancer. Clients connect to the chosen endpoint directly, so Traffic Manager never sees the traffic."
  - "Traffic Manager offers six routing methods: Priority, Weighted, Performance, Geographic, MultiValue and Subnet. Each profile uses exactly one."
  - "Priority values and weights are integers from 1 to 1000. A lower priority value means higher priority, a higher weight means more traffic."
  - "Performance routing uses the Internet Latency Table and the IP of the user's recursive DNS resolver, not physical distance or endpoint load."
  - "Geographic routing maps each region to only one endpoint and still returns that endpoint when it is unhealthy, so use nested profiles for failover."
  - "Health probes run every 30 seconds by default (10 seconds with fast probing) and tolerate 3 failures by default before an endpoint is Degraded."
  - "Nested profiles combine routing methods by adding a child profile as an endpoint of a parent profile, up to 10 levels deep."
faq:
  - q: "Does Azure Traffic Manager support sticky sessions?"
    a: "No. Traffic Manager works at the DNS level and never sees HTTP traffic, so it can't track individual clients. If your app needs session affinity, handle it in the application or in a regional service such as Application Gateway behind Traffic Manager."
  - q: "Can I use Traffic Manager for my root domain like contoso.com?"
    a: "Yes. DNS standards don't allow a CNAME at the apex of a domain, so Microsoft recommends Traffic Manager Linked Records in Azure DNS, which return IP addresses without a CNAME to trafficmanager.net. An Azure DNS alias record is also supported."
  - q: "Does an HTTPS health probe check that my certificate is valid?"
    a: "No. Traffic Manager's HTTPS probe only checks that a TLS certificate is present. It doesn't validate server certificates or SNI certificates and doesn't support client certificates. Monitor certificate expiry separately."
  - q: "How many endpoints does a MultiValue profile return?"
    a: "You configure a maximum return count, up to 10. Each DNS response contains no more than that number of healthy endpoints. All endpoints must be External endpoints given as IPv4 or IPv6 addresses."
  - q: "Can I change the routing method of an existing profile?"
    a: "Yes, you can switch a profile to another routing method at any time, and Microsoft states the change applies within one minute. Switching to Geographic routing requires a region mapping on every endpoint first."
---

Azure Traffic Manager has six routing methods, and each decides which endpoint a DNS query gets back: Priority for active-passive failover, Performance for lowest latency, Weighted for percentage splits, Geographic for data residency, MultiValue for returning several IP addresses, and Subnet for routing by source IP range. Each profile uses one method, and nested profiles combine them.

## What is Azure Traffic Manager?

Azure Traffic Manager is a DNS-based traffic load balancer that sends users to public-facing endpoints inside or outside Azure, including on-premises. It answers DNS queries with the best healthy endpoint and then steps aside.

Microsoft is explicit: clients connect to the selected endpoint directly, and Traffic Manager isn't a proxy or a gateway. In a typical setup your vanity name (for example `app.contoso.com`) is a CNAME to `contoso.trafficmanager.net`. Traffic Manager applies the routing method, checks endpoint health, and returns the chosen endpoint. Endpoints can be Azure endpoints, external endpoints, or nested profiles.

Traffic Manager therefore adds no hop to the data path, but it also can't offload TLS, cache content or keep sessions sticky. For web traffic that needs optimized global routing and quick global failover, Microsoft points to [Azure Front Door](https://www.m365.fm/entity/azure-front-door/) instead.

## Which Azure Traffic Manager routing method should you use?

Pick the method by the question you need answered: failover order (Priority), speed (Performance), traffic share (Weighted), user location (Geographic, Subnet) or several IP addresses per answer (MultiValue).

| Method | Picks the endpoint by | Typical use | Watch out for |
|---|---|---|---|
| Priority | Lowest priority value (1–1000) that is healthy | Active-passive disaster recovery | Backup must carry the full load |
| Weighted | Random choice by weight (1–1000) | Canary releases, A/B tests, gradual migration | DNS caching skews small test groups |
| Performance | Lowest latency from the DNS resolver's IP | Global apps where speed matters | Ignores endpoint load |
| Geographic | Region of the DNS query source | Data residency, localized content | Returns the endpoint even if it's unhealthy |
| MultiValue | Returns all healthy endpoints, up to the configured maximum | Client-side retry across IPs | External IPv4/IPv6 endpoints only |
| Subnet | Source IP range (CIDR or range) | Office users to staging, partner networks | No fallback endpoint means NODATA |

My rule of thumb: start with Priority for a two-region setup, use Performance once you run active-active in three or more regions, and add nested profiles only when one method can't express what you need.

### How does Priority routing handle failover?

Priority routing sends all traffic to the healthy endpoint with the lowest priority value and moves to the next one only when that endpoint fails. Values are integers from 1 to 1000, and two endpoints can't share a value.

The trap is capacity: an undersized passive region just moves the outage. Test failover by disabling the primary endpoint.

### How does Performance routing pick the fastest endpoint?

Performance routing returns the endpoint with the lowest latency according to the Internet Latency Table, which tracks round-trip times between IP ranges and Azure datacenters. Closest means lowest latency, not shortest distance.

Traffic Manager uses the IP of the recursive DNS resolver as a proxy for the user, not the user's own IP. Performance routing also doesn't monitor load, so a busy region keeps getting new users. Put [Azure Load Balancer](https://www.m365.fm/entity/azure-load-balancer/) or Application Gateway inside each region to spread the load across servers.

### When should you use Weighted routing?

Use Weighted routing when you want to control the share of traffic per endpoint. For each query, Traffic Manager picks an available endpoint at random, with probability based on its weight (1 to 1000, default 1).

A canary release with weight 5 on the new version and 95 on production sends roughly 5% of DNS answers to the new build. Note that the minimum weight is 1, not 0. To take a canary out completely, disable the endpoint. And because resolvers cache answers, a small user base won't split precisely.

### How does Geographic routing work, and what's the catch?

Geographic routing maps the location of the DNS query to an endpoint, using a hierarchy of state or province (only for Australia, Canada and the USA), country or region, regional grouping, and World. The most specific match wins, and each region maps to only one endpoint.

The catch: Geographic routing returns the mapped endpoint even when it's unhealthy. Queries from unmapped regions get NODATA unless World is mapped. Microsoft strongly recommends nested profiles with at least two endpoints in each child, and mapping World to one endpoint.

### What are MultiValue and Subnet routing for?

MultiValue returns all healthy endpoints in one response, capped by a maximum return count of up to 10, so clients can retry another IP without a new DNS lookup. All endpoints must be External and given as IPv4 or IPv6 addresses.

Subnet routing maps source IP ranges, usually the caller's DNS resolver, to specific endpoints. Ranges can't overlap. An endpoint without a range acts as the fallback, and Microsoft highly recommends having one.

## How does Traffic Manager endpoint monitoring work?

Traffic Manager probes each endpoint over HTTP, HTTPS or TCP and removes endpoints that fail from DNS answers. By default it probes every 30 seconds, tolerates 3 failures and expects status code 200.

| Setting | Options | Default |
|---|---|---|
| Probing interval | 30 or 10 seconds (fast probing) | 30 seconds |
| Tolerated failures | 0–9 | 3 |
| Probe timeout | 5–10 s (30 s interval), 5–9 s (10 s interval) | 10 s / 9 s |
| Expected status codes | Up to 8 ranges, HTTP/HTTPS only | 200 |
| Custom headers | Up to 8 header:value pairs | None |

With the defaults, Microsoft's example marks an endpoint Degraded after the fourth consecutive failure. Clients keep using it until their cached DNS answer expires, which is why the profile's TTL matters. Shorter TTLs mean faster failover but more DNS queries. If all endpoints are Degraded, Traffic Manager makes a best-effort attempt and answers as if they were online.

My recommendation: point the probe at a lightweight health path that confirms the app can serve requests, not at a heavy home page. Set expected status codes deliberately, because a login redirect (301 or 302) fails the default check of 200.

## When do you need nested Traffic Manager profiles?

You need nested profiles when one routing method isn't enough. A child profile becomes an endpoint of a parent, so you can run Performance across regions and Weighted inside one region, or Performance at the top with a Priority child profile for an ordered regional failover. Nesting goes up to 10 levels.

The parent doesn't probe the child directly. The child's health comes from its endpoints, and **MinChildEndpoints** (default 1) sets how many must be healthy. Raise it if you want the parent to fail over to another region before the child falls back to a test endpoint.

For broader multi-region design, see [designing a multi-region Azure Virtual Desktop deployment](https://www.m365.fm/community/u/mirko-p/blog/designing-a-multi-region-azure-virtual-desktop-deployment/) and the reliability pillar in [the Azure Well-Architected Framework](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-azure-well-architected-framework-five-pillars/).

## Sources

- https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-overview
- https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-how-it-works
- https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-routing-methods
- https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-monitoring
- https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-nested-profiles
- https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-faqs
