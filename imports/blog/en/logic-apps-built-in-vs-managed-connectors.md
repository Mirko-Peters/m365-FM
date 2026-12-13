---
title: "Logic Apps Built-in vs Managed Connectors: Which to Use"
summary: "Logic Apps built-in vs managed connectors: built-in runs in your Standard app with VNet access and free operations; managed runs in shared, throttled clusters."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [azure-logic-apps, connector, on-premises-data-gateway, azure-service-bus, azure-virtual-network]
video: bBZydI8CKjI
video_title: "Connectors are Breaking Your Enterprise   The Protocol Level Shift"
video_date: 2026-12-03
keypoints:
  - "Built-in connectors run natively in the same process as the Azure Logic Apps runtime. Managed connectors run in shared connector clusters in multitenant Azure."
  - "In Logic Apps Standard, built-in connectors can use VNet integration to reach private resources. Shared managed connectors can't benefit from VNet integration."
  - "The Standard model includes unlimited free built-in operations, while managed connector operations are metered per call at Standard or Enterprise connector pricing."
  - "The managed SQL Server connector is throttled at 100 API calls per connection every 10 seconds for CRUD operations in the shared environment."
  - "Service provider-based built-in connectors such as Service Bus, Event Hubs, Blob Storage, SQL Server and SAP exist alongside their managed versions."
  - "My rule of thumb: high-volume or private-network workflows use built-in connectors; managed connectors are for SaaS systems without a built-in option."
faq:
  - q: "Can I use built-in and managed connectors in the same Logic Apps workflow?"
    a: "Yes. A Standard workflow can mix both. In the designer, built-in connectors appear under the In app group and managed connectors under the Shared group, so check the label before you add an action that has both versions."
  - q: "Do I still need the on-premises data gateway in Logic Apps Standard?"
    a: "For managed connectors that reach on-premises systems, yes: Microsoft requires the gateway for those connections. Built-in connectors in Standard can use VNet integration to reach resources over a private network instead, so with a private network connection to your datacenter, those connectors may not need the gateway."
  - q: "Why does my managed connector return 429 errors?"
    a: "A 429 means the connection hit its throttling limit in the shared environment. Logic Apps resends requests that end in 408, 429 or 5xx according to the retry policy, by default up to 4 retries at exponentially increasing intervals. Spread load across connections, lower concurrency, or switch to the built-in version if one exists."
  - q: "Can I build my own built-in connector?"
    a: "Only for Standard workflows. Microsoft lets you create a custom built-in connector with the same extensibility model used by service provider-based connectors such as Service Bus and SQL Server. For Consumption workflows you can only create custom managed connectors."
---

Logic Apps built-in vs managed connectors comes down to where the connector runs. Built-in connectors run inside the Azure Logic Apps runtime, so in Logic Apps Standard they can use your VNet integration and count as free operations. Managed connectors are Microsoft-hosted wrappers in shared multitenant clusters, billed per call and throttled per connection. Pick built-in wherever one exists, and use managed connectors for SaaS services that have no built-in version.

For each action, the question is simple: does the call run in your own runtime or in a shared cluster you don't control?

## What is the difference between built-in and managed connectors in Logic Apps?

A built-in connector is an operation that runs natively in the Azure Logic Apps runtime. A managed connector is deployed, hosted and managed by Microsoft in Azure and mostly acts as a proxy or wrapper around the target service's API.

In the designer, built-in connectors appear in the **In app** group and managed connectors in the **Shared** group. In Standard, the shared connector clusters exist separately from the single-tenant runtime.

| Aspect | Built-in (In app) | Managed (Shared) |
|---|---|---|
| Where it runs | Same process as the Logic Apps runtime | Shared connector clusters in multitenant Azure |
| Private network access (Standard) | Can use VNet integration | Can't use VNet integration; backend must allow the managed connector outbound IPs |
| Billing in Standard | Unlimited free built-in operations | Metered per call at Standard or Enterprise connector pricing |
| Connection secrets | Stored in app settings or local.settings.json | Stored as Azure API connections, authenticated with managed identity or Microsoft Entra app registration |
| Throttling | No shared connector quota; bound by your app's compute and the target service | Per-connection limits in the shared environment |
| On-premises access | Over your private network | Through the on-premises data gateway |
| Custom connectors | Custom built-in connectors (Standard only) | Custom managed connectors |

Some connectors exist in both versions. Microsoft informally calls these in-process versions "service providers," or service provider-based built-in connectors. They are based on the Azure Functions extensibility model and include Azure Service Bus, Event Hubs, Blob Storage, Cosmos DB, Key Vault, SQL Server, SAP, IBM MQ, SFTP and SMTP.

## Are managed connectors slower or less reliable?

Not by design, but they add a hop and a shared quota. Every managed connector call leaves your runtime, goes to a shared cluster and comes back, and each connection has its own throttling limits.

The managed SQL Server connector is a good example. Microsoft lists 100 API calls per connection per 10 seconds for CRUD operations and 125 concurrent calls per connection in the shared environment. When a workflow exceeds that, the connector returns HTTP 429. Logic Apps then resends the request. For most operations, the default policy sends up to 4 retries at exponentially increasing intervals and covers 408, 429 and 5xx responses.

Retries help with single failures. Under a real burst they add traffic against a limit that is already exhausted. If you hit this pattern with Dataverse, the same mechanics apply; see [Dataverse service protection limits in Logic Apps Standard](https://www.m365.fm/community/u/mirko-p/blog/dataverse-service-protection-limits-in-logic-apps-standard/).

My rule of thumb: if a workflow runs more than a few hundred actions against one system per minute, look up that connector's throttling table before you go live.

## Do managed connectors keep data inside my virtual network?

No. Microsoft states that shared managed connectors "can't benefit from these VNet integration capabilities". When VNet integration is enabled on a Standard logic app, the backend has to allow traffic from the outbound IP addresses for managed connectors in your region.

Built-in connectors are different. They run in the same cluster as the runtime and can use VNet integration to reach resources over a private network. For a private SQL Server, Service Bus namespace or storage account, the built-in connector is the version that keeps the call on your network path. The setup for Dataverse is covered in [Connect Logic Apps Standard to Dataverse with VNet integration and private endpoints](https://www.m365.fm/community/u/mirko-p/blog/connect-logic-apps-standard-to-dataverse-vnet-private-endpoints/).

For on-premises systems, managed connectors need the [on-premises data gateway](https://www.m365.fm/entity/on-premises-data-gateway/). That is one more component to patch and monitor. With Standard and a private network connection to your datacenter, built-in connectors that reach the system over that network may make it unnecessary.

## How do built-in and managed connectors affect cost?

In the Standard model, built-in operations are free and managed connector calls are billed. Microsoft states that the Standard model "includes unlimited free built-in operations" and meters managed connector operations per call at Standard or Enterprise connector pricing.

Consumption works differently. It includes an initial number of free built-in operations per subscription and meters managed connector operations per execution. Standard and Enterprise pricing tiers apply to managed connectors in both models; SAP, IBM MQ and IBM 3270 are examples of Enterprise connectors.

A Standard app on a Workflow Standard plan (WS1, WS2 or WS3) already pays for compute, so moving a high-volume step from a managed to a built-in connector removes per-call charges for that step.

## When should you use built-in vs managed connectors?

Use a built-in connector whenever one exists for the target service. Use a managed connector when no built-in version exists, which is the case for most SaaS services such as Office 365, SharePoint, Salesforce and OneDrive.

Managed connectors are also fine for low-volume work such as a daily report or an approval email, where throttling limits rarely matter.

My recommendation:

1. Default to the built-in version for Azure services (Service Bus, Event Hubs, Storage, Key Vault, SQL Server) in Standard workflows.
2. Put a queue in front of bursty workloads. Microsoft's queue-based load leveling pattern uses a queue as a buffer so demand peaks don't hit the service directly. An [Azure Service Bus](https://www.m365.fm/entity/azure-service-bus/) queue with the built-in trigger is the usual choice.
3. Keep managed connectors for SaaS endpoints, and give high-volume flows their own connections instead of sharing one.

## Do Logic Apps connectors need a protocol-level shift?

The video behind this article argues that connectors are a trap for enterprises: REST and JSON connectors are the wrong transport for high-throughput and AI agent traffic. It points to gRPC, persistent streams and queues instead. For service-to-service code you write yourself, that is a fair discussion. For Logic Apps, the actionable part is narrower: move hot paths from shared clusters into your own runtime, buffer bursts with a queue, and stop polling where an event-based trigger exists.

Audit one high-volume workflow this week. Find the managed connector with the most calls, check whether a built-in version exists, and measure run duration and 429 counts before and after the switch. If the workflow is still on Power Automate, [migrating to Logic Apps](https://www.m365.fm/community/u/mirko-p/blog/migrate-power-automate-to-logic-apps-when-worth-it/) may be the first step.

## Sources

- https://learn.microsoft.com/en-us/azure/connectors/introduction
- https://learn.microsoft.com/en-us/azure/connectors/built-in
- https://learn.microsoft.com/en-us/azure/connectors/managed
- https://learn.microsoft.com/en-us/azure/connectors/compare-built-in-azure-connectors
- https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-pricing
- https://learn.microsoft.com/en-us/connectors/sql/
- https://learn.microsoft.com/en-us/azure/logic-apps/error-exception-handling
- https://learn.microsoft.com/en-us/azure/architecture/patterns/queue-based-load-leveling
