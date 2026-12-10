---
title: "What Is an API Gateway? Azure API Management Explained"
summary: "What is an API gateway? A single entry point that routes, secures, throttles and transforms API calls. How Azure API Management does it and when you need one."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [api-gateway, azure-api-management, api-management-policies, microservices, azure-application-gateway]
video: C6ueYq-dQz0
video_title: "What is an API Gateway? (And Do You Actually Need One?)"
video_date: 2026-10-28
keypoints:
  - "An API gateway is a single entry point between clients and backend services that routes, secures, throttles and transforms requests."
  - "In Azure API Management, the gateway is the data plane. The management plane and the developer portal are the other two components."
  - "The API Management gateway verifies API keys, JWTs and certificates, enforces quotas and rate limits, transforms requests, caches responses and emits logs and metrics."
  - "Gateway behavior is set with policies, such as validate-jwt, rate-limit-by-key, json-to-xml and set-backend-service, applied at global, workspace, product, API or operation scope."
  - "A client that exceeds rate-limit-by-key receives 429 Too Many Requests, and the counters are tracked per gateway, not across the whole instance."
  - "The Azure Architecture Center advises pairing API Management with a load balancer such as Application Gateway or a reverse proxy."
faq:
  - q: "Is an API gateway the same as a reverse proxy?"
    a: "An API gateway is a specialized reverse proxy. The Azure Architecture Center describes gateway routing as using the gateway as a reverse proxy with layer-7 routing and a single endpoint for clients. A gateway adds API-specific work on top, such as key and token validation, quotas, request transformation and API analytics."
  - q: "Can I run the Azure API Management gateway on-premises?"
    a: "Yes, with the self-hosted gateway. It is a Linux-based container you can run on Docker, Kubernetes or Azure Arc-enabled Kubernetes, and the Learn page lists it for the Developer and Premium tiers. It needs outbound connectivity to Azure on port 443 for heartbeats and configuration updates."
  - q: "Are API Management rate limits exact?"
    a: "No. Microsoft states that rate limiting is never completely accurate because throttling is distributed. Counters are tracked separately on each gateway, including regional and workspace gateways, so a client can get slightly more calls than configured in a multi-region setup."
  - q: "Which API Management tier should I start with?"
    a: "Microsoft positions the Developer tier for nonproduction use and Basic v2 for development and testing. Standard v2, Premium v2 and the classic Basic, Standard and Premium tiers are for production. The Consumption tier is serverless and bills per execution, but it lacks rate-limit-by-key and quota-by-key."
---

An API gateway is a single entry point that sits between your clients and your backend services. Every request goes to the gateway first, which checks who is calling, applies limits, routes the call to the right service, optionally transforms the data and returns the response. In Azure, the gateway is the runtime component of Azure API Management.

The concept is simple. The real questions are when the extra layer pays off and what a managed gateway like API Management handles for you. This guide answers both with the documented features and limits.

## What is an API gateway and what problem does it solve?

An API gateway removes the need for clients to talk to each backend service directly. Without one, the Azure Architecture Center lists six problems: complex client code, tight coupling between client and backend, extra latency from many round trips, every public service handling authentication, SSL and rate limiting on its own, limited protocol choices and a larger attack surface.

Picture a banking app with separate services for accounts, payments, loans and fraud checks. Without a gateway, the mobile app knows four URLs and four sets of error handling, and every service team implements token checks in its own way. With a gateway, the app knows one address, and security rules live in one place.

Microsoft describes three patterns a gateway can implement:

| Pattern | What the gateway does | Use it when |
|---|---|---|
| Gateway routing | Acts as a reverse proxy with layer-7 routing and one endpoint | You want to decouple clients from services |
| Gateway aggregation | Combines several backend calls into one client request | One operation needs data from several services |
| Gateway offloading | Takes over cross-cutting work such as authentication, mutual TLS, IP filtering, throttling, logging and caching | You don't want each service to implement these concerns |

## What does the Azure API Management gateway do?

The API Management gateway (also called the data plane or runtime) proxies API requests, applies policies and collects telemetry. According to Microsoft Learn, it:

- Acts as a facade to backend services and routes calls to the right backend
- Verifies API keys and other credentials such as JWTs and certificates
- Enforces usage quotas and rate limits
- Optionally transforms requests and responses through policy statements
- Caches responses if configured
- Emits logs, metrics and traces for monitoring and troubleshooting

API Management has two more components. The management plane is where API providers configure the service. The developer portal is an automatically generated, customizable website that documents your APIs for consumers. See the [Azure API Management entity page](https://www.m365.fm/entity/azure-api-management/) for related topics.

## How do API Management policies control the gateway?

Policies are statements that run in sequence on the request or response of an API. You can apply them at global, workspace, product, API or operation scope. They map to the four core gateway jobs: routing, security, traffic management and transformation.

| Gateway job | API Management policy | What it does |
|---|---|---|
| Routing | `set-backend-service` | Changes the backend URL. It can also load balance across a backend pool and apply circuit breaker rules. |
| Security | `validate-jwt`, `check-header`, `ip-filter` | Checks tokens, required headers and caller IP addresses |
| Traffic management | `rate-limit-by-key`, `quota-by-key` | Limits call rate or call volume per key, for example per IP address |
| Transformation | `json-to-xml`, `xml-to-json`, `set-header` | Converts body formats and adds or changes headers |

The transformation policies cover a classic modernization case: a legacy backend that only accepts XML and a new mobile app that sends JSON. The gateway converts in both directions, and neither side has to change. More on policy design is on the [API Management policies entity page](https://www.m365.fm/entity/api-management-policies/).

Two details matter in practice. A client that exceeds `rate-limit-by-key` gets `429 Too Many Requests`. And Microsoft states that rate limiting is never completely accurate, because counters are tracked separately on each gateway, including regional and workspace gateways. With the optional `increment-condition` attribute you decide which requests count, for example only successful responses.

## Which API Management gateway types and tiers exist?

Every API Management instance includes one built-in managed gateway. Microsoft groups the managed gateways into classic (Developer, Basic, Standard, Premium), v2 (Basic v2, Standard v2, Premium v2) and Consumption, which is serverless and bills per execution.

Two options extend this:

- **Self-hosted gateway:** a containerized version of the managed gateway for on-premises or other clouds, listed for the Developer and Premium tiers. It sends a heartbeat to Azure every minute and checks for configuration updates every 10 seconds over outbound port 443.
- **Workspace gateway:** a standalone gateway that isolates runtime traffic for one workspace, available only in the Premium tier.

Feature gaps exist between gateways. The Consumption tier doesn't support `rate-limit-by-key`, `quota-by-key` or the LLM token limit policy, and it has no built-in cache. Check the gateway feature comparison before you choose a tier.

## Do you actually need an API gateway?

You need an API gateway once several clients call several services, or once you expose APIs to external consumers. With one or two internal services, the extra hop and the extra component to run often cost more than they save.

My rule of thumb:

- **One or two services, internal clients only:** skip the gateway for now. Handle auth in the service with a shared library.
- **Three or more services, or any external consumers:** use a gateway. Duplicated security logic is where inconsistencies creep in.
- **APIs you want to productize** with keys, quotas and a developer portal: Azure API Management fits directly.

Also note what API Management is not. The Azure Architecture Center states that API Management doesn't perform load balancing and recommends pairing it with Azure Application Gateway or a reverse proxy. Backend pools in `set-backend-service` spread API calls across backends, but they don't replace a load balancer in front of the gateway. For global edge routing, Azure Front Door is the separate choice. If you are deciding whether AI agents should reach your APIs through MCP or directly, read [MCP vs API: Do enterprises really need MCP?](https://www.m365.fm/community/u/mirko-p/blog/mcp-vs-api-do-enterprises-really-need-mcp/).

## Where should you start with an API gateway?

Start by moving authentication to the gateway. Pick one API, add a `validate-jwt` policy, and remove the token-checking code from that service. Then add a simple `rate-limit-by-key` policy keyed on the caller IP or subscription, so one runaway client can't take the backend down.

My recommendation: add transformation and caching only when a concrete need appears. A gateway full of business logic becomes the new monolith. Keep the gateway for cross-cutting concerns and keep business rules in the services. The reliability and security pillars in the [Azure Well-Architected Framework](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-azure-well-architected-framework-five-pillars/) are a good checklist for the gateway itself, since every request now depends on it.

## Sources

- https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts
- https://learn.microsoft.com/en-us/azure/api-management/api-management-gateways-overview
- https://learn.microsoft.com/azure/api-management/self-hosted-gateway-overview
- https://learn.microsoft.com/en-us/azure/api-management/api-management-policies
- https://learn.microsoft.com/en-us/azure/api-management/rate-limit-by-key-policy
- https://learn.microsoft.com/azure/architecture/microservices/gateway
