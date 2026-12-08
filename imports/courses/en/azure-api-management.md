# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure API Management: Gateway, Policies, v2 Tiers, Prices (57 characters) |
| Meta description | How Azure API Management works: gateway, policies, products, tiers incl. v2, prices as of December 2026, and when you actually need an API gateway. (147 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-api-management/` |
| Main keyword | Azure API Management |
| Search intent | Informational with a decision: "What does Azure API Management do, which tier fits my design, what does it cost, and do I need an API gateway at all?" Audience: cloud architects and integration leads who design API platforms on Azure |
| Secondary keywords | Azure API Management tiers, API Management v2 tiers, Standard v2 vs Premium v2, API Management pricing, API Management policies, rate limiting API Management, self-hosted gateway, API Management workspaces, API Management virtual network, what is an API gateway |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,322 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure API Management" and "Azure API Management tiers v2 explained when do you need an API gateway". Page one is dominated by Microsoft: Learn "What is Azure API Management?", "Azure API Management v2 tiers", "API gateway in Azure API Management", the feature comparison page, the Azure pricing page and an Azure blog post on the self-hosted gateway.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "What is Azure API Management?" (October 13, 2025) | components, products, groups, workspaces, policy scopes | no tier decision, no prices, no "do I need it" |
| Learn "v2 tiers" (September 4, 2026) and feature comparison (June 5, 2026) | exact feature matrix, list of features missing in v2 | two pages that must be read together, no cost view, no architecture guidance |
| Azure pricing page | SLA, included calls, throughput estimates | prices render only with JavaScript; no guidance on which tier to pick |
| Blog posts and vendor explainers | readable introductions | often predate the v2 tiers and Premium v2 general availability |

**Gaps this article fills:** It answers the architect's questions in one place: when an API gateway is worth it, how the gateway, management plane and developer portal divide the work, how policies run, how classic, v2 and Consumption tiers differ in networking, regions and zones, what each tier costs per month from the retail price list as of December 2026, and which design traps (no upgrade path to v2, no multi-region in v2, rate limits that are not exact) bite later. The AI gateway features have their own unit in this course and are only introduced here.

---

# Azure API Management: Gateway, Policies, Tiers and When You Need an API Gateway

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Azure API Management is Microsoft's managed platform for publishing, securing and observing APIs. It has three parts: a **gateway** that proxies every API call and applies policies, a **management plane** where you define APIs, products and policies, and a **developer portal** where consumers find APIs and get keys [1]. You need it once several services or external consumers call your APIs and you want one place for authentication, rate limits, versioning and logging [1][2]. Pick the tier by networking and regions first: Standard v2 for most new production work, Premium or Premium v2 for full network isolation, classic Premium for multi-region and self-hosted gateways [3][4].

> **Key takeaways**
> - The gateway is the runtime. It accepts calls, applies policies, forwards to backends and collects telemetry. Every tier has one built-in managed gateway [2].
> - Policies change API behavior without touching backend code: JWT validation, rate limits, caching, transformation, routing. More than 75 policies ship out of the box [5].
> - There are three tier families: classic (Developer, Basic, Standard, Premium), v2 (Basic v2, Standard v2, Premium v2) and Consumption [1].
> - The v2 tiers deploy and scale faster but lack multi-region deployment, the self-hosted gateway and backup and restore. There is no upgrade path from classic to v2 [4].
> - As of December 2026, list prices in East US range from about $48 a month (Developer, no SLA) to about $2,800 per unit a month (Premium and Premium v2) [17][18].
> - You may not need API Management at all for one internal API with one client. The value grows with the number of APIs, consumers and teams.

> **About this unit:** This is unit 16 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The unit covers API Management: gateways, policies, tiers and when you need an API gateway. The previous unit covers [Front Door or Traffic Manager](https://www.m365.fm/learn/course/azure-architecture-professional/azure-front-door-vs-traffic-manager/); the next one covers [integration and messaging](https://www.m365.fm/learn/course/azure-architecture-professional/azure-integration-services/).

## Do you need an API gateway?

The second video in this unit, "What Is an API Gateway and Do You Need One?", uses a hotel reception as the picture: guests do not walk into every room to ask for service, they go to one desk. An API gateway is that desk for your services. It takes over five jobs that otherwise every service builds on its own: routing, central authentication, rate limiting, load balancing and data transformation. The video's advice is to consider a gateway from about three services or as soon as external clients call you, and to start with central authentication, then basic rate limiting. That is a sensible rule of thumb.

Microsoft lists the scenarios that API Management is built for [1]:

- **Unlocking legacy assets:** put a modern API in front of an old backend without migrating it.
- **API-centric app integration:** expose data and processes in a standard, self-describing way.
- **Multi-channel user experiences:** web, mobile and IoT clients reuse the same APIs.
- **B2B integration:** partners onboard themselves through the developer portal instead of point-to-point projects.

### When you can skip it

A gateway adds a hop, a cost and a component to operate. You can often skip it when:

- One app calls one backend API, both owned by the same team, and Microsoft Entra ID already authenticates the call.
- The API is internal and its only consumer is a Logic App or Function in the same subscription.
- You only need layer 7 routing and a WAF for a website. Front Door or Application Gateway does that without the API product features. See [unit 15 on Front Door](https://www.m365.fm/learn/course/azure-architecture-professional/azure-front-door-vs-traffic-manager/).

### When it pays off

| Signal | Why a gateway helps |
|---|---|
| Three or more APIs with different owners | One place for authentication, logging and policies [1][5] |
| External consumers (partners, customers, citizen developers) | Products, subscriptions, keys and a developer portal [1] |
| Backends you cannot change (legacy, SOAP, vendor APIs) | Transformation, caching and security in front of them [1][5] |
| Usage limits or monetization | Rate limits and quotas per subscription or key [7] |
| Versioning without breaking clients | Gateway routes `/v1` and `/v2` to different backends |
| Many AI apps calling model endpoints | Token limits and load balancing for LLM backends [14] |

The first video, "Azure API Management Explained: Gateway, Policies, Pricing", describes the problem as "chaos": 20, 50 or 100 APIs, each with its own login, log format and rate limit. That is the moment API Management turns from overhead into savings.

## The three components of Azure API Management

Microsoft describes API Management as "an API gateway, a management plane, and a developer portal" [1].

### The gateway (data plane)

"All requests from client applications first reach the API gateway", which forwards them to backend services and "acts as a facade" so you can change backends without breaking consumers [1]. The gateway is "responsible for proxying API requests, applying policies, and collecting telemetry" [2]. Note for capacity planning: "All requests to the API Management gateway, including those rejected by policy configurations, count toward configured rate limits, quotas, and billing limits" [2].

There are several gateway types [2]:

| Gateway | Where it runs | Available in |
|---|---|---|
| Built-in managed gateway | Azure, one per instance | All tiers |
| Managed workspace gateway | Azure, separate resource per workspace | Premium tiers |
| Self-hosted gateway | Your Kubernetes or Docker host, on premises or in another cloud | Developer and Premium (classic) [3] |

The self-hosted gateway is "a Linux-based Docker container" for hybrid and multicloud setups [1][10]. It needs outbound port 443 to Azure, sends a heartbeat every minute and checks for configuration updates every 10 seconds [10]. It runs your policies close to your backends while you manage everything from one instance in Azure.

### The management plane

This is where you work as API provider: portal, PowerShell, CLI, VS Code extension or REST API [1]. You import API definitions (OpenAPI, WSDL, OData, GraphQL, gRPC and more), package them into products, set policies and read analytics [1].

### The developer portal

"An automatically generated, fully customizable website with the documentation of your APIs" [16]. Consumers read documentation, test calls in an interactive console, subscribe to products and manage their keys [1]. Sign-in with Microsoft Entra ID is available in all tiers except Consumption and classic Basic [3]. APIs can also be exported to Power Platform for citizen developers [1].

## Products, subscriptions and groups

APIs reach consumers through **products**. A product bundles one or more APIs and is either open or protected; protected products require a subscription key [1]. Subscription approval can be automatic or require an admin [1]. **Groups** decide who can see which products: the built-in Developers and Guests groups, custom groups and Entra groups [1].

A typical design from the video: a free product with five calls per minute and a paid product with 100 calls per minute and premium endpoints. The rate limits live in product-level policies.

For large organizations, **workspaces** add a federated model: each team manages its own APIs, products and subscriptions in a workspace, while a central platform team runs the instance [1][11]. Workspaces are available in the v2 tiers and Premium [3]. In Premium, a workspace uses its own workspace gateway, which isolates runtime traffic between teams [2][11].

## Policies: the control engine

Policies are "a collection of statements that are run sequentially on the request or response of an API", defined in XML [5]. Each policy document has four sections [5]:

```xml
<policies>
  <inbound>   <!-- on the request -->      </inbound>
  <backend>   <!-- before forwarding -->   </backend>
  <outbound>  <!-- on the response -->    </outbound>
  <on-error>  <!-- if anything fails -->   </on-error>
</policies>
```

### Scopes and inheritance

You can apply policies at five scopes, from broad to narrow: global, workspace, product, API and operation [5]. The `<base />` element decides where the parent policies run. Microsoft's best practice: "include a `base` element at the beginning of each policy section to inherit policies from the parent scope", and there is a built-in Azure Policy definition to audit this [5]. Forgetting `<base />` is the most common way a team silently removes the global JWT check from its API.

Do not confuse API Management policies with Azure Policy. The first are "runtime rules executed inside the gateway", the second governs Azure resources [5].

### The policies architects use most

| Goal | Policy | Note |
|---|---|---|
| Authenticate callers | `validate-jwt`, `validate-azure-ad-token`, `validate-client-certificate` [6] | Prefer OAuth 2.0 with Entra ID over keys alone |
| Restrict networks | `ip-filter`, `check-header` [6] | `check-header` on `X-Azure-FDID` when Front Door is in front [15] |
| Protect backends | `rate-limit`, `rate-limit-by-key`, `quota`, `limit-concurrency` [6][7] | `by-key` variants are not in Consumption [2] |
| Call backends securely | `authentication-managed-identity`, `authentication-certificate` [6] | No secrets in code |
| Validate payloads | `validate-content`, `validate-parameters` [6] | Checks against the API schema |
| Transform | `set-body`, `xsl-transform`, JSON and XML conversion [5][6] | Modernize SOAP backends |
| Cache | `cache-lookup`, `cache-store` [8] | Built-in cache not in Consumption |
| Govern AI traffic | `llm-token-limit`, `llm-content-safety` [6][14] | Covered in unit 20 |

Policy expressions add C# snippets, for example `@(context.Deployment.Region)` to route to a backend in the same region [5][12].

Secrets for policies belong in **named values** backed by Azure Key Vault, not inline in XML. API Management integrates with Key Vault for secrets and certificates [1].

### Rate limits and quotas are not the same

Rate limits protect against "short and intense volume bursts"; quotas control usage "over a longer period of time", such as calls per month [7]. Two details matter for design:

- **Algorithms differ by tier.** Classic tiers use a sliding window; v2 tiers use a token bucket whose initial size equals the call limit [7]. A burst test gives different results on Standard and Standard v2.
- **Counting is not exact.** Microsoft documents accuracy limits for both rate limits and quotas across gateway nodes [7]. Do not sell a contract that promises "exactly 10,000 calls" without a margin.

### Caching

The built-in cache is shared by all units in a region and is volatile [8]. Its size depends on tier: 10 MB in Developer, 50 MB in Basic, 250 MB in Basic v2, 1 GB in Standard and Standard v2, 5 GB in Premium and Premium v2 [3]. Consumption has no built-in cache; use an external Redis-compatible cache instead [8]. For high-value caching, the external cache is the safer design because it survives gateway restarts.

## Azure API Management tiers: classic, v2 and Consumption

Microsoft groups the tiers into three families [1]:

- **Classic:** Developer (non-production), Basic, Standard, Premium.
- **v2:** Basic v2 (development and testing, with SLA), Standard v2 (production), Premium v2 (enterprise isolation and scale) [4].
- **Consumption:** serverless, billed per call, scales automatically [1].

Premium v2 is generally available; Microsoft's v2 overview lists all three v2 tiers as GA [4].

### Feature comparison

From Microsoft's feature table (June 2026) [3] and the v2 overview [4]:

| Feature | Consumption | Developer | Basic | Standard | Premium | Basic v2 | Standard v2 | Premium v2 |
|---|---|---|---|---|---|---|---|---|
| SLA | Yes | No | Yes | Yes | Yes | Yes | Yes | Yes |
| Max scale units | auto | 1 | 2 | 4 | 12 per region | 10 | 10 | 30 |
| Inbound private endpoint | No | Yes | Yes | Yes | Yes | No | Yes | Yes |
| Reach backends in a VNet (outbound integration) | No | via injection | No | No | via injection | No | Yes | Yes |
| Full VNet injection | No | Yes | No | No | Yes | No | No | Yes |
| Multi-region deployment | No | No | No | No | Yes | No | No | No |
| Availability zones | No | No | No | No | Yes | No | Yes (see note) | Yes |
| Self-hosted gateway | No | Yes (1 node) | No | No | Yes | No | No | No |
| Workspaces | No | No | No | No | Yes | Yes | Yes | Yes |
| Backup and restore | No | Yes | Yes | Yes | Yes | No | No | No |
| Built-in cache | No | 10 MB | 50 MB | 1 GB | 5 GB | 250 MB | 1 GB | 5 GB |

Note on zones: Microsoft announced zone redundancy for Standard v2 in August 2026, enabled at creation in supported regions [20], and the reliability guide from September 2026 lists it [13]. The feature table from June 2026 still shows zones only for Premium and Premium v2 [3]. Check your region before you rely on it.

### What the v2 tiers do not have

The v2 tiers "support most capabilities of the classic API Management tiers", but some are missing [4]:

- Multi-region deployment
- Self-hosted gateway
- Backup and restore of the instance
- Azure DDoS Protection
- Configuration through Git and direct Management API access
- Free managed TLS certificates
- Upgrade from classic tiers to v2

The last point is the one that hurts: "there's no automated tooling to migrate an existing API Management instance ... to a new v2 tier instance" [4]. Moving means building a new instance and re-deploying APIs, policies, products and subscriptions, ideally from infrastructure as code. Also note that the classic **stv2** compute platform is not the same as the v2 tiers; stv2 is the successor of stv1, which retired in 2024 [4].

### Networking choices

Networking usually decides the tier before features do [9]:

| Model | Tiers | What it gives you |
|---|---|---|
| Inbound private endpoint | Developer, Basic, Standard, Standard v2, Premium, Premium v2 | Private inbound access to the managed gateway only |
| Outbound VNet integration | Standard v2, Premium v2 | Gateway reaches backends in a delegated subnet; gateway, management plane and portal stay public |
| VNet injection, classic (external or internal mode) | Developer, Premium | Whole instance in your VNet; internal mode reachable only from the VNet |
| VNet injection, Premium v2 | Premium v2 | Gateway inbound and outbound isolated in a delegated subnet, without route tables or service endpoints |

The difference in one sentence from Microsoft: a Standard v2 instance integrated with a VNet "has a public IP address for inbound access", while Premium and Premium v2 support "full network isolation by deployment (injection) into a virtual network without exposing a public IP address" [4]. If your security baseline says "no public endpoint", Standard v2 alone is not enough. A private endpoint plus disabled public access can close the inbound side on Standard v2 [9]. Private endpoints and DNS are covered in [unit 14](https://www.m365.fm/learn/course/azure-architecture-professional/azure-private-link-private-endpoints/).

### Regions and zones

Only classic Premium supports multi-region deployment [3][13]. You add regional gateways to one instance; requests go "to the regional gateway with the lowest latency from the client" [13]. Two limits: the management plane and developer portal stay in the primary region, so if that region goes down, secondary regions keep serving API calls with the last configuration, but you cannot change anything [13]. And by default every regional gateway still calls the same backend URL; route to regional backends with a policy on `context.Deployment.Region` [12].

For Premium v2, the answer to "multiple regions" is several instances with a global router in front, typically Front Door [15].

## Azure API Management pricing (as of December 2026)

The Azure retail price list for East US showed these hourly unit prices on December 8, 2026 [18]. Monthly values use 730 hours. Included calls and SLA come from the pricing page [17].

| Tier | Price per unit | About per month | Included calls | Extra calls |
|---|---|---|---|---|
| Consumption | per call | n/a | 1 million per month | $0.035 per 10,000 ($3.50 per million) |
| Developer | $0.0658/h | $48 | n/a | n/a (no SLA) |
| Basic | $0.2016/h | $147 | n/a | n/a |
| Standard | $0.9407/h | $687 | n/a | n/a |
| Premium | $3.829/h | $2,795 (extra units about $1,398) | n/a | n/a |
| Basic v2 | $0.20548/h | $150 | 10 million | $0.03 per 10,000 |
| Standard v2 | $0.9589/h | $700 (extra units about $500) | 50 million | $0.025 per 10,000 |
| Premium v2 | $3.83562/h | $2,800 (extra units about $1,400) | unlimited | none |

Add-ons on the same list: a self-hosted gateway deployment in Premium costs about $250 a month, a workspace pack about $100 a month, and a Premium workspace gateway unit about $1,400 a month [18]. The pricing page says the first five workspaces are included and that the self-hosted gateway is free in Developer with one replica [17].

The pricing page shows an SLA of 99.95 percent for the production tiers and 99.99 percent for Premium and Premium v2 when units span two or more zones or regions [17]. It also lists estimated throughput per unit for the classic tiers: 500 requests per second for Developer, 1,000 for Basic, 2,500 for Standard and 4,000 for Premium [17]. Microsoft stresses that real throughput depends on policies, payload sizes and backend speed, so load test with your own policies [2].

How the video compares: it gives about $50 a month for Developer (matches) and about $2,700 per unit for Premium (the list price is about $2,795 in East US). In the German transcript, Developer seems to be described with virtual network support and a 99.95 percent SLA. The VNet part is right, but Developer has no SLA [3][17].

Scaling within a tier causes no downtime, except when you scale from or to Developer [19]. You cannot upgrade from or downgrade to Consumption [19].

## Choosing a tier: a decision path

1. **Is it production?** If not, Developer (classic features, about $48) or Basic v2 (v2 features, about $150, with SLA).
2. **Do you need a self-hosted gateway or multi-region active-active in one instance?** Premium (classic) [3].
3. **Do you need no public inbound endpoint and no public outbound path?** Premium v2 with VNet injection, or Premium (classic) in internal mode [4][9].
4. **Do backends sit in a VNet but the API may be public?** Standard v2 with outbound VNet integration [4].
5. **Spiky, low volume, serverless backends, no VNet?** Consumption, about $3.50 per million calls after the first million [17][18].
6. **Everything else:** Standard v2.

## Worked example 1: a partner API platform on Standard v2

An insurer wants to expose policy and claims APIs to 40 broker partners. Backends run on AKS and App Service in a spoke VNet. Expected volume: 30 million calls a month.

1. **Tier.** Standard v2: production SLA, outbound VNet integration to reach the private backends, 50 million calls included for about $700 a month [4][17][18].
2. **Front door.** Front Door Premium in front for WAF and global entry. A global `check-header` policy rejects requests without the right `X-Azure-FDID` value with 403 [15].
3. **Products.** "Broker Basic" (100 calls per minute, 200,000 calls per month quota) and "Broker Plus" (1,000 calls per minute). Subscriptions require admin approval [1][7].
4. **Security.** `validate-jwt` against the insurer's Entra tenant for partner apps, plus subscription keys for usage tracking. Backend calls use the managed identity of the API Management instance [6].
5. **Developer portal.** Branded, sign-in restricted to invited broker users [1][16].
6. **Observability.** Application Insights for end-to-end traces, Log Analytics for request logs [2].
7. **Check against the gaps.** No self-hosted gateway or multi-region needed, so the missing v2 features do not hurt [4].

Cost: about $700 for API Management plus Front Door. Consumption would cost about $100 for the calls, but cannot reach VNet backends [3].

## Worked example 2: hybrid factory APIs with a self-hosted gateway

A manufacturer has plant systems that must stay on premises for latency and regulatory reasons. Apps in Azure and in the plants call the same APIs.

- **Tier.** Premium (classic), because only classic Premium and Developer support the self-hosted gateway, and Developer has no SLA [3][17].
- **Gateways.** The managed gateway in Azure serves cloud apps. A self-hosted gateway on the plant's Kubernetes cluster serves local clients and calls local backends directly [10].
- **Connectivity.** Each plant gateway needs outbound port 443 to the instance's configuration endpoint [10]. Plan and test what happens to plant traffic when the internet link fails.
- **Logging.** The self-hosted gateway does not send resource logs to Azure Monitor; send metrics to Azure or keep logs locally [2].
- **Cost.** About $2,795 for the Premium unit plus about $250 per self-hosted gateway deployment per month at East US list prices [18].

## Common mistakes

| Mistake | Effect | Fix |
|---|---|---|
| Choosing a v2 tier, then needing a self-hosted gateway or multi-region | Rebuild on Premium (classic) | Check the v2 gap list before you start [4] |
| Planning to "upgrade later" from classic to v2 | No migration tool | Deploy APIs and policies as code from day one [4] |
| Missing `<base />` in API-level policies | Global JWT check silently skipped | Put `<base />` first; audit with Azure Policy [5] |
| Subscription keys as the only security | Keys leak and get shared | OAuth 2.0 with Entra ID plus keys for metering [6] |
| Developer tier in production | No SLA, downtime when scaling [3][19] | Basic v2 is the cheapest tier with an SLA |
| Standard v2 for a "no public endpoint" policy | Inbound stays public unless closed | Private endpoint, or Premium v2 injection [4][9] |
| Promising exact rate limits in contracts | Disputes about counts | Add margins; limits are approximate [7] |
| Secrets inline in policy XML | Secrets in source control | Named values from Key Vault [1] |

## FAQ

### What is Azure API Management used for?

To publish, secure and observe APIs in one place. The gateway applies policies such as authentication and rate limits, the management plane holds API definitions and products, and the developer portal lets consumers find APIs and get keys [1].

### What is the difference between Standard v2 and Premium v2?

Standard v2 can reach backends in one VNet through outbound integration, but keeps a public inbound endpoint unless you add a private endpoint. Premium v2 adds full VNet injection, up to 30 units, unlimited calls and a 99.99 percent SLA across zones. Both support availability zones [3][4][13][17].

### Can I upgrade API Management from Premium to Premium v2?

No. As of December 2026 there is no automated migration from classic tiers to v2. You create a new v2 instance and redeploy [4].

### How much does Azure API Management cost?

As of December 2026, East US list prices are about $48 a month for Developer, $150 for Basic v2, $700 for Standard v2 and about $2,800 per unit for Premium or Premium v2. Consumption is free for the first million calls, then $3.50 per million [17][18].

### Is API Management the same as an API gateway?

No. The gateway is one of its three components. API Management also includes the management plane and the developer portal, plus products, subscriptions and analytics [1][2].

### Does API Management support multiple regions?

Only the classic Premium tier supports multi-region deployment within one instance. If the primary region fails, other regions keep serving calls, but the management plane is unavailable [13].

### Do I need API Management if I already use Azure Front Door?

They do different jobs. Front Door routes and protects HTTP traffic globally; API Management adds API products, keys, policies per API and a developer portal. Many designs use Front Door in front of API Management [15].

## Conclusion and next steps

Azure API Management turns many APIs into one managed product: one gateway for authentication, limits and transformation, one place to define and version APIs, and one portal for consumers. It earns its cost once you have several APIs, several consumers or partners outside your company. Choose the tier by networking, regions and the self-hosted gateway first, then by price. Standard v2 is the default for new production work; Premium v2 is for full isolation and scale; classic Premium remains the only choice for multi-region in one instance and for self-hosted gateways.

Your next steps:

1. List your APIs, owners and consumers. If there are fewer than three and no externals, reconsider whether you need a gateway yet.
2. Write down networking requirements (public inbound allowed? private backends?) and map them to the networking table.
3. Check the v2 gap list against your needs before choosing a v2 tier.
4. Put APIs, products and policies in source control from the first day.
5. Start with central authentication and a basic rate limit, as the video recommends, and add policies as needs appear.

Continue with [unit 17 on integration and messaging](https://www.m365.fm/learn/course/azure-architecture-professional/azure-integration-services/), where API Management meets Service Bus and Logic Apps. For model endpoints, see [unit 20 on the AI gateway](https://www.m365.fm/learn/course/azure-architecture-professional/azure-ai-gateway/); for the network side, [unit 14 on private endpoints](https://www.m365.fm/learn/course/azure-architecture-professional/azure-private-link-private-endpoints/) and [unit 11 on Azure Monitor architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-monitor-architecture/) for logs and traces. Glossary entries on m365.fm: [Azure API Management](https://www.m365.fm/entity/azure-api-management/), [API gateway](https://www.m365.fm/entity/api-gateway/), [API Management policies](https://www.m365.fm/entity/api-management-policies/), [API Management developer portal](https://www.m365.fm/entity/api-management-developer-portal/), [Azure Key Vault](https://www.m365.fm/entity/azure-key-vault/) and [OAuth 2.0](https://www.m365.fm/entity/oauth-2-0/). The full course is on the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read from their MicrosoftDocs source on GitHub unless noted; "last updated" is the page's `ms.date`.

1. What is Azure API Management? (last updated October 13, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts (S)
2. API gateway in Azure API Management (last updated May 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/api-management-gateways-overview (S)
3. Feature-based comparison of the Azure API Management tiers (last updated June 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/api-management-features (S)
4. Azure API Management v2 tiers (last updated September 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/v2-service-tiers-overview (S)
5. Policies in Azure API Management (last updated May 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/api-management-howto-policies (S)
6. API Management policy reference (last updated August 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/api-management-policies (S)
7. Advanced request throttling with Azure API Management (last updated August 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/api-management-sample-flexible-throttling (S)
8. Add caching to improve performance in Azure API Management (last updated September 11, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/api-management-howto-cache (S)
9. Azure API Management with an Azure virtual network: networking options (last updated November 13, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/virtual-network-concepts (S)
10. Self-hosted gateway overview (last updated September 30, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/self-hosted-gateway-overview (S)
11. Federated API management with workspaces (last updated September 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/workspaces-overview (S)
12. Deploy an Azure API Management instance to multiple Azure regions (last updated September 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/api-management-howto-deploy-multi-region (S)
13. Reliability in Azure API Management (last updated September 10, 2026; read with WebFetch). Microsoft Learn. https://learn.microsoft.com/en-us/azure/reliability/reliability-api-management (S)
14. AI gateway in Azure API Management (last updated May 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/genai-gateway-capabilities (S)
15. Configure Front Door Standard/Premium in front of Azure API Management (last updated May 30, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/front-door-api-management (S)
16. Overview of the developer portal (last updated November 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/developer-portal-overview (S)
17. API Management pricing (SLA, included calls, cache, throughput estimates; prices themselves rendered as placeholders). Microsoft Azure. https://azure.microsoft.com/en-us/pricing/details/api-management/ (S)
18. Azure Retail Prices API, service "API Management", region "eastus", consumption prices. Microsoft. https://prices.azure.com/api/retail/prices?$filter=serviceName eq 'API Management' and armRegionName eq 'eastus' and priceType eq 'Consumption' (S)
19. Upgrade and scale an Azure API Management instance (last updated November 11, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/upgrade-and-scale (S)
20. Zonal redundancy in API Management Standard v2 (August 27, 2026). Microsoft Community Hub, Integrations on Azure Blog. https://techcommunity.microsoft.com/blog/IntegrationsonAzureBlog/zonal-redundancy-in-api-management-standard-v2/4550977 (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Azure blog "Manage your APIs with Azure API Management's self-hosted gateway v2", Microsoft Learn localized versions of the gateway overview, Azure pricing page (en-gb).

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 16 "API Management". Videos: -yvwC_lAGpk "Azure API Management Explained: Gateway, Policies, Pricing" and C6ueYq-dQz0 "What Is an API Gateway and Do You Need One?" (English summaries and chapters from `data/video_seo/en.json.gz`, German transcripts read for numbers).
- Video statements checked: Developer about $50 a month (matches $48 [18]); Premium "about $2,700 per unit" (list price about $2,795 in East US [18]), noted; Developer described with VNet support (correct [3]) and 99.95 percent SLA (wrong, Developer has no SLA [3][17]), flagged; v2 tiers Basic v2, Standard v2, Premium v2 (correct [4]); OAuth 2.0 with Entra ID as best practice (consistent with [6]); free/paid product example with 5 and 100 calls per minute (illustrative). Gateway video: generic concepts, "three or more services" rule of thumb kept as the video's advice.
- Discrepancy: availability zones for Standard v2 are listed in the reliability guide [13] and announced in August 2026 [20], but not yet in the feature table [3]; text now treats Standard v2 as zone-capable and names the table gap.
- Price conversions: hourly retail price x 730 hours. "Secondary unit" meters [18] interpreted as extra units, consistent with the pricing page's "50 percent of the first unit" note for Premium [17]. Self-hosted gateway "Gateway Unit" meter about $250 a month.
- Boundaries: Front Door details in unit 15, private endpoints in unit 14, Service Bus and Logic Apps in unit 17, AI gateway (token limits, semantic caching, model load balancing) in unit 20; only introduced here.
- Our recommendation, not from a source: "when you can skip it" list, decision path, worked examples and their costs, common mistakes table.
- Volatile: v2 feature gaps, Standard v2 zone support, prices, Isolated tier (in preview on the pricing page, not covered). Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- No source article existed for this course. Draft written from the English summaries and German transcripts of both videos, 16 Microsoft Learn pages (15 via the MicrosoftDocs azure-docs GitHub source, 1 with WebFetch), the Azure pricing page and the Azure Retail Prices API (WebFetch).
- Internal links: course page (3x), units 15 (previous), 17 (next), 11, 14, 20 (slugs from `artikel-slugs.txt`, written in parallel); entities azure-api-management, api-gateway, api-management-policies, api-management-developer-portal, azure-key-vault, oauth-2-0, mirko-peters (verified in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,295.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Checked against current sources: feature table (June 2026) row by row [3]; v2 unavailable features incl. free managed TLS certificates and no classic-to-v2 upgrade [4]; reliability guide (September 2026) lists zones for Premium, Premium v2 and Standard v2 [13]; pricing page SLAs (Developer none, 99.95 percent production tiers, 99.99 percent Premium and Premium v2 with two or more zones or regions) and included calls [17]; all East US unit and call prices re-queried, unchanged [18].
- Corrected: Standard v2 availability zones. Microsoft announced zone redundancy for Standard v2 on August 27, 2026 (new source [20]); table cell now "Yes (see note)", note rewritten, "zones" removed as a Premium-only reason in the short answer, FAQ on Standard v2 vs Premium v2 no longer lists zones as a Premium v2 difference.
- Developer tier has no SLA: confirmed [3][17].
- Open: the price list now has "Standard v2 Self-hosted Gateway" and "Premium v2 Self-hosted Gateway" meters, while the v2 overview still lists the self-hosted gateway as unavailable in v2; watch for a change.
- Word count (`wc -w`, H1 to end of conclusion): 4,312.

### Round B: critic/SEO/expert 2026-12-08

- Search intent (what it is, do I need it, which tier, cost) answered in the short answer; main keyword added to three H2s (components, tiers, pricing); FAQ 7 questions; meta 57/147 characters; course page 2x; previous (unit 15) and next (unit 17) links correct.
- Expert review: tier table, networking models, rate limit algorithms and worked examples consistent with sources; no content changes needed. Open issue from Round A (v2 self-hosted gateway meters in the price list) still stands.
- No em dashes, no exam codes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,322.
