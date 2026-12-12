---
title: "Azure API Management Tiers Compared: Which One to Choose"
summary: "Azure API Management tiers compared: Consumption, Developer, classic Basic to Premium, and the v2 tiers: networking, scale, zones, and limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [azure-api-management, api-gateway, api-management-developer-portal, azure-virtual-network, availability-zones]
video: -yvwC_lAGpk
video_title: "Azure API Management Simply Explained"
video_date: 2026-10-20
keypoints:
  - "Azure API Management has three tier groups: classic (Developer, Basic, Standard, Premium), v2 (Basic v2, Standard v2, Premium v2), and the serverless Consumption tier."
  - "The Developer tier is for nonproduction use only. It has no SLA and can't be scaled by adding units."
  - "Multi-region deployment is available only in the classic Premium tier. Premium v2 and Standard v2 don't support it."
  - "Full virtual network injection is available in Developer, Premium, and Premium v2. Standard v2 can reach backends in a virtual network through VNet integration."
  - "There is no automated tooling to move an existing classic or Consumption instance to a v2 tier. v2 is for newly created instances only."
  - "The Consumption tier lacks rate-limit-by-key, quota-by-key, the built-in cache, and request logs in Azure Monitor and Log Analytics."
faq:
  - q: "Can I switch an Azure API Management instance between tiers later?"
    a: "Partly. Microsoft documents upgrades and downgrades within the classic tiers and between Basic v2 and Standard v2. You can't upgrade from or downgrade to the Consumption tier, and there is no automated tooling to move a classic instance to a v2 tier, so that move means a new instance."
  - q: "Is there downtime when I change the API Management tier?"
    a: "Only when you scale from or to the Developer tier. For other tier changes, Microsoft states the gateway keeps serving API requests without interruption. Infrastructure changes such as scaling can still take 15 minutes or longer."
  - q: "Which API Management tiers support the self-hosted gateway?"
    a: "The feature comparison lists the self-hosted gateway for the Developer and classic Premium tiers only. In the Developer tier it is limited to a single gateway node. The v2 tiers list the self-hosted gateway as currently unavailable."
  - q: "Does every API Management tier include the developer portal?"
    a: "No. The feature comparison shows the developer portal for every tier except Consumption. In the v2 tiers you enable the portal when you're ready to let API consumers discover your APIs."
  - q: "How much capacity does one API Management unit give me?"
    a: "Microsoft describes a unit as dedicated resources with an estimated throughput in API calls per second, meant for rough capacity planning, not as a hard limit. The maximum unit count depends on the tier, for example 10 for Standard v2 and 30 for Premium v2."
---

Azure API Management has eight tiers in three families: classic, v2, and Consumption. They differ mainly in networking, scale, resilience, and SLA, not in the core gateway. For production, pick Standard v2 when backends sit in one virtual network, Premium v2 for full network isolation and zone redundancy, and classic Premium only for multi-region or self-hosted gateways. Use Developer or Basic v2 for testing.

The [Azure API Management](https://www.m365.fm/entity/azure-api-management/) gateway, policies, products, and subscriptions work in every tier. What changes is where the gateway can run, how far it scales and which network setups it supports. A wrong choice is expensive, because some moves between tiers require a new instance.

## Which Azure API Management tiers exist?

Microsoft groups the tiers into three families: classic, v2, and Consumption. Each family runs on a different platform and has its own feature set.

- **Classic:** Developer, Basic, Standard, and Premium. Microsoft calls Developer "an economical option for nonproduction use" and Basic, Standard, and Premium production-ready.
- **v2:** Basic v2 for development and testing; Standard v2 and Premium v2 for production. Microsoft says v2 instances deploy in minutes and scale faster than classic ones.
- **Consumption:** a serverless gateway that scales with demand and bills per execution, aimed at serverless compute, microservices, and variable traffic.

## How do the API Management tiers compare?

The Microsoft Learn feature comparison shows the real differences in networking, scale, and operations. This table condenses the rows that most often decide the choice.

| Feature | Consumption | Developer | Basic v2 | Standard | Standard v2 | Premium | Premium v2 |
|---|---|---|---|---|---|---|---|
| Intended use | Serverless, variable traffic | Nonproduction | Dev and test | Production | Production | Production | Production |
| VNet injection | No | Yes | No | No | No | Yes | Yes |
| Reach backends in a VNet | No | Yes | No | No | Yes | Yes | Yes |
| Multi-region | No | No | No | No | No | Yes | No |
| Max scale units | Automatic | 1 | 10 | 4 | 10 | 12 per region | 30 |
| Built-in cache | None | 10 MB | 250 MB | 1 GB | 1 GB | 5 GB | 5 GB |
| Self-hosted gateway | No | Yes (1 node) | No | No | No | Yes | No |
| Workspaces | No | No | Yes | No | Yes | Yes | Yes |
| Developer portal | No | Yes | Yes | Yes | Yes | Yes | Yes |

Classic Basic sits between Developer and Standard: production-ready, up to 2 units, 50 MB cache, no VNet support. Availability zones are supported in classic Premium, Premium v2, and, according to the current reliability guide, Standard v2.

## Which API Management tier should you use for production?

For most new production workloads, Standard v2 is the starting point, and Premium v2 is the step up for isolation. Classic Premium remains the only option for some enterprise scenarios.

**Standard v2** supports VNet integration, which lets the gateway reach backends isolated in one virtual network. The gateway, management plane, and developer portal stay publicly reachable, and the virtual network must be in the same region and subscription. If your backends are private but your API consumers are on the internet, this is usually enough.

**Premium v2** adds VNet injection for full isolation of inbound and outbound gateway traffic, without route tables or service endpoints, and scales to 30 units. Like Standard v2, it also supports inbound private endpoint connections to the gateway through [Azure Private Link](https://www.m365.fm/community/u/mirko-p/blog/azure-private-link-explained-private-endpoints/).

**Classic Premium** is still required for multi-region deployment and for a production self-hosted gateway, which runs the gateway on-premises or in other clouds. Neither feature is available in the v2 tiers today.

My recommendation: choose Standard v2 by default, Premium v2 when security requires a fully private gateway, and classic Premium only if you can name the multi-region or self-hosted requirement.

## What are the limits of the Consumption tier?

The Consumption tier trades control for zero idle infrastructure. It suits prototypes and bursty serverless APIs, but several features are missing.

- No `rate-limit-by-key`, `quota-by-key`, or LLM token limit policies.
- No built-in cache, only an external Redis-compatible cache.
- No request logs in Azure Monitor and Log Analytics.
- No developer portal and no VNet support.
- A 16 KiB policy document limit, a 2 MiB buffered payload, and a 30-second total request duration.

If you plan per-customer throttling or front AI models through the [AI gateway in API Management](https://www.m365.fm/community/u/mirko-p/blog/ai-gateway-azure-api-management-explained/), Consumption is the wrong choice because the key-based and token limit policies are not there.

## What do the v2 tiers not support yet?

Microsoft lists several features as currently unavailable in v2. The ones that block real projects are:

- Multi-region deployment and the self-hosted gateway
- Backup and restore of the instance
- Upgrade from classic tiers to v2
- Static IP and the free managed TLS certificate
- Developer portal reports and custom HTML widgets

Check this list before you commit, because Microsoft states there is no automated tooling to migrate an existing Consumption, Developer, Basic, Standard, or Premium instance to v2.

## Can you change the API Management tier later?

Yes, within limits. You can upgrade and downgrade between the classic tiers and between Basic v2 and Standard v2. You can't upgrade from or downgrade to Consumption, and moving from classic to v2 means building a new instance.

Downgrades can remove features. Downgrading from Premium to Standard or Basic can remove the virtual network and multi-region configuration. Scaling from or to the Developer tier causes downtime. Other tier changes keep the gateway serving requests. Plan for scaling operations to take 15 minutes or longer.

My rule of thumb: never put production traffic on the Developer tier "just for now". It has no SLA and can't add units, and moving off it causes downtime.

## How do you choose the right API Management tier?

Answer these five questions in order and stop at the first yes:

1. Is it a test or evaluation? Use Developer or Basic v2.
2. Do you need multiple regions or an on-premises gateway? Use classic Premium.
3. Must the gateway be fully private? Use Premium v2.
4. Are backends private but consumers public? Use Standard v2.
5. Low, unpredictable traffic and no key-based limits needed? Consider Consumption.

For prices, use the official API Management pricing page and the Azure pricing calculator, because prices change by region and over time.

## Sources

- [Feature-based comparison of the Azure API Management tiers](https://learn.microsoft.com/en-us/azure/api-management/api-management-features)
- [About API Management: key concepts and tiers](https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts)
- [API Management v2 tiers overview](https://learn.microsoft.com/en-us/azure/api-management/v2-service-tiers-overview)
- [Upgrade and scale an API Management instance](https://learn.microsoft.com/azure/api-management/upgrade-and-scale)
- [API Management gateways overview](https://learn.microsoft.com/en-in/azure/api-management/api-management-gateways-overview)
- [Reliability in Azure API Management](https://learn.microsoft.com/en-us/azure/reliability/reliability-api-management)
