---
title: "What Is Azure Application Gateway? How Layer 7 Routing Works"
summary: "Azure Application Gateway is a regional layer 7 load balancer that routes web requests by URL path and host name, ends TLS and can screen traffic with a WAF."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-application-gateway, azure-web-application-firewall, azure-load-balancer, azure-front-door, azure-virtual-network]
video: lqfyU6zcqaY
video_title: "Azure Application Gateway Explained: The Layer 7 Advantage"
video_date: 2026-11-23
keypoints:
  - "Azure Application Gateway is a web traffic load balancer that routes requests by HTTP attributes such as URL path and host header, not only by IP address and port."
  - "The current generation is the v2 family (Standard_v2 and WAF_v2). Application Gateway v1 retired on April 28, 2026, and is no longer supported."
  - "A request passes a listener, an optional WAF check and a routing rule, then goes round robin to a healthy server in the backend pool."
  - "The default health probe checks every 30 seconds, waits up to 30 seconds for a response and marks a server unhealthy after 3 consecutive failures. Status codes 200 to 399 count as healthy."
  - "Application Gateway needs a dedicated subnet. For v2, Microsoft highly recommends a /24 subnet."
  - "New v2 gateways created in the Azure portal are zone-redundant by default in regions that support availability zones."
faq:
  - q: "Is Azure Application Gateway the same as Azure Front Door?"
    a: "No. Application Gateway is a regional proxy that sits in your virtual network in front of servers in one region. Front Door is a global application delivery network with caching and site acceleration. Microsoft's architecture guidance notes that an effective setup often uses more than one load balancing service, for example Front Door combined with a regional Application Gateway."
  - q: "Can Application Gateway route to Azure App Service?"
    a: "Yes. Microsoft Learn lists multitenant backends such as Azure App Service and Azure Container Apps as valid backend pool members, next to NICs, virtual machine scale sets, IP addresses and FQDNs. Backend settings can override the host name, so the App Service receives the host it expects."
  - q: "How does my application see the real client IP address behind Application Gateway?"
    a: "The gateway opens a new connection to the backend, so the source address is the gateway. It inserts six headers into every forwarded request, among them x-forwarded-for, x-forwarded-proto and x-original-host. Read the client address from x-forwarded-for in your application or logs."
  - q: "What should I do if I still run an Application Gateway v1?"
    a: "Migrate to v2. Microsoft retired v1 on April 28, 2026, no longer supports it and tells remaining v1 customers to migrate to v2 now. Learn has a dedicated v1 to v2 migration guide."
  - q: "Does Application Gateway support WebSocket and HTTP/2?"
    a: "Yes. WebSocket is enabled by default with no setting to turn it off. HTTP/2 is available only on the client side of the listener and is disabled by default, so you have to switch it on."
---

Azure Application Gateway is a regional web traffic load balancer that makes routing decisions at layer 7, based on what the request asks for: the URL path and the host name. It sits inside your virtual network in front of your web servers, ends TLS, can block attacks with a web application firewall (WAF) and scales itself with traffic. Each request passes a listener, an optional WAF check and a routing rule, then goes to a healthy server in a backend pool.

## What does layer 7 mean for Azure Application Gateway?

Layer 7 means the gateway reads the HTTP request itself instead of only the IP address and port. Microsoft's own example: requests with `/images` in the URL go to servers built for images, `/video` requests go to servers built for video.

A layer 4 load balancer such as [Azure Load Balancer](https://www.m365.fm/entity/azure-load-balancer/) only sees TCP or UDP flows. It can't split traffic by path or site name, end TLS or inspect a request body. Application Gateway is a proxy: it terminates the client connection and opens a new one to the backend. Microsoft's architecture guidance also notes that, as a terminating load balancer, it offers layer 4 load balancing for TCP and TLS.

## Which Application Gateway SKUs exist today?

The current generation is the v2 family. Use **Standard_v2** for routing and TLS, and **WAF_v2** when you also need the web application firewall. A **Basic** SKU is in preview for apps with lower traffic and SLA requirements, with limits of 5 listeners, 5 backend pools, 5 servers per pool and 5 rules.

Microsoft announced the deprecation of Application Gateway v1 (Standard and WAF) on April 28, 2023. Version 1 retired on April 28, 2026, and Microsoft no longer supports it.

## How does Azure Application Gateway route a request?

A request passes DNS, a listener, an optional WAF check, a routing rule and a backend pool.

1. **DNS.** The client resolves the gateway's domain name, and DNS returns the gateway's frontend IP. A gateway can have a public IP, a private IP or both. On v2 the frontend IP (VIP) is static for the lifecycle of the deployment, even after a restart.
2. **Listener.** A listener accepts a request when its protocol, port, host name and IP address match. A basic listener serves one site. A multi-site listener routes by host name and supports up to five host names per listener, including wildcards.
3. **WAF check.** If a WAF is attached, the gateway checks headers and body against the rules before routing.
4. **Routing rule.** One rule binds one listener to a backend pool and backend settings. A basic rule sends everything to one pool. A path-based rule picks a pool by URL path and falls back to a default pool when no path matches. Rules can also redirect (for example HTTP to HTTPS) or rewrite headers, URL path and query string.
5. **Backend pool.** The gateway sends the request round robin to a healthy server, opening a new TCP session based on the backend settings.

Because the backend sees the gateway as the source, Application Gateway inserts six headers into every forwarded request: `x-forwarded-for`, `x-forwarded-port`, `x-forwarded-proto`, `x-original-host`, `x-original-url` and `x-appgw-trace-id`.

## How do health probes decide which servers get traffic?

Health probes remove failing servers from rotation and add them back once they respond. Every gateway instance probes the backends independently.

| Default probe setting | Value |
|---|---|
| Probe URL | `<protocol>://127.0.0.1:<port>/` from the backend settings |
| Interval | 30 seconds |
| Timeout | 30 seconds |
| Unhealthy threshold | 3 consecutive failures (on v2 each retry waits the interval) |
| Healthy response | HTTP status 200 to 399 |

Custom probes let you set the host name, path, interval, accepted status codes and a string that must appear in the response body. Microsoft warns that a wrong custom probe path commonly causes unhealthy backends and 502 Bad Gateway errors.

My rule of thumb: point the probe at a lightweight health endpoint that checks the app's real dependencies. Use MinServers with caution: a value above 0 keeps that many servers marked healthy even when their probes fail.

## How do TLS termination and the WAF protect your app?

TLS termination ends the encrypted connection at the gateway, so certificates live in one place and backends don't do the cryptography. If traffic must stay encrypted to the backend, end-to-end TLS is supported. Microsoft states that v2 offers up to five times better TLS offload performance than the Standard and WAF (v1) SKUs.

The [Azure Web Application Firewall](https://www.m365.fm/entity/azure-web-application-firewall/) on WAF_v2 is based on the OWASP Core Rule Set and protects against SQL injection, cross-site scripting, command injection, HTTP request smuggling and HTTP protocol violations.

- **Detection mode** logs threats and blocks nothing.
- **Prevention mode** blocks the request. The client gets a 403 and the connection closes.

With anomaly scoring, each matched rule adds points by severity: critical 5, error 4, warning 3, notice 2. A score of 5 blocks, so one critical match is enough while a single warning is not. Microsoft recommends running a new WAF in detection mode for a short period in production. Microsoft states that one Application Gateway instance can host up to 40 websites that use a WAF.

## How does Application Gateway scale and stay available?

Autoscaling on v2 adds and removes instances with load. The minimum instance count ranges from 0 to 100, the maximum defaults to 10 if you don't set one, and each instance handles up to 10 capacity units. For high availability, every gateway is always created with at least two instances, even if the portal shows one.

A new instance can take about three to five minutes to provision, and on scale-in the gateway drains existing connections on the removed instance for five minutes. My recommendation: set the minimum to cover your normal peak instead of relying on scale-out during a spike.

New Standard_v2 and WAF_v2 gateways created in the Azure portal are zone-redundant by default, spread across two or more [availability zones](https://www.m365.fm/entity/availability-zones/), but only in regions that support zones. Application Gateway also needs a dedicated subnet in your [virtual network](https://www.m365.fm/entity/azure-virtual-network/): other application gateways may share it, but no other resource may be deployed there. For v2, Microsoft highly recommends a /24 subnet so the gateway has room for autoscaling and maintenance upgrades.

## When should you use Application Gateway instead of another Azure load balancer?

Pick Application Gateway when you have HTTP(S) apps in one region and need path or host routing, TLS offload or a WAF close to your servers.

| Service | Scope | Layer | Best fit |
|---|---|---|---|
| Azure Load Balancer | Regional or global | 4 (TCP/UDP) | Non-HTTP(S) traffic |
| Azure Application Gateway | Regional | 7 (plus TCP/TLS proxy) | Web apps in one region, WAF, TLS offload |
| [Azure Front Door](https://www.m365.fm/entity/azure-front-door/) | Global | 7 | Global web apps with caching and acceleration |
| [Traffic Manager](https://www.m365.fm/entity/azure-traffic-manager/) | Global | DNS | DNS-level routing across regions |

These services are not rivals. Microsoft's guidance says an effective setup often uses more than one. For an internet-facing, multi-region web app that needs no performance acceleration but does need TLS offload or per-request layer 7 processing, its decision flow combines Front Door with Application Gateway.

In practice, let the gateway route and block known attack patterns, but keep business rules about what a user may do in the application.

## Sources

- https://learn.microsoft.com/en-us/azure/application-gateway/overview
- https://learn.microsoft.com/en-us/azure/application-gateway/overview-v2
- https://learn.microsoft.com/en-us/azure/application-gateway/how-application-gateway-works
- https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-components
- https://learn.microsoft.com/en-us/azure/application-gateway/features
- https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-probe-overview
- https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-autoscaling-zone-redundant
- https://learn.microsoft.com/en-us/azure/application-gateway/configuration-infrastructure
- https://learn.microsoft.com/en-us/azure/reliability/reliability-application-gateway-v2
- https://learn.microsoft.com/en-us/azure/web-application-firewall/ag/ag-overview
- https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/load-balancing-overview
