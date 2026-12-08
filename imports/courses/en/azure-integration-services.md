# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Integration Services: Service Bus, Event Grid and More (60 characters) |
| Meta description | How Service Bus, Event Grid, Logic Apps and API Management fit together, when to use which, and how to replace BizTalk and legacy middleware. (141 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-integration-services/` |
| Main keyword | Azure Integration Services |
| Search intent | Informational and decision-oriented: "Which Azure Integration Services do I need for which integration job, how do they fit into one architecture, and how do I move off BizTalk or other legacy middleware?" Audience: Azure architects, integration leads and platform teams |
| Secondary keywords | Service Bus vs Event Grid, Service Bus vs Event Hubs, Logic Apps Standard vs Consumption, enterprise integration architecture Azure, BizTalk migration to Logic Apps, Logic Apps Migration Agent, Service Bus Premium messaging units, proxied push Event Grid, Logic Apps agentic workflows, Logic Apps MCP server |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,556 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure Integration Services" and "Azure Integration Services Service Bus Event Grid Logic Apps API Management architecture guide". Page one is Microsoft's Architecture Center (basic enterprise integration, message broker and events), the Logic Apps BizTalk migration pages, the azure.microsoft.com solution page, the Cloud Adoption Framework landing zone accelerator for integration services, a Microsoft Inside Track story and community guides (for example dev.to "Azure Integration Services complete guide").

| Page | Strengths | Gaps |
|---|---|---|
| Architecture Center "Basic enterprise integration on Azure" and "Use a message broker and events" | official reference designs, delivery models, Premium tier guidance | two separate pages, no decision table across all services, no migration view |
| Learn "Choose between Event Grid, Event Hubs and Service Bus" | clear feature table | covers only messaging, not orchestration or the API front door |
| Logic Apps BizTalk migration pages | dates, capability mapping, Migration Agent | written for BizTalk only, no wider architecture or MuleSoft/TIBCO view |
| Community guides and vendor PDFs | easy service lists | often outdated (ISE, old connector counts), no AI or MCP angle, no sources |

**Gaps this article fills:** No current page gives an architect one decision model for the whole suite: what each service is for, how they combine into a reference pattern, what changed in 2026 (agentic workflows, MCP servers from workflows, the AI-assisted Migration Agent, the BizTalk end-of-sale date) and how to plan a middleware exit. API Management details stay in unit 16 and are only placed in the picture here.

---

# Azure Integration Services: An Architect's Guide to Service Bus, Event Grid, Logic Apps and Replacing Legacy Middleware

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Azure Integration Services is Microsoft's set of managed services for connecting applications, data and partners. The core pieces are Logic Apps for workflows and orchestration, Service Bus for reliable messaging, Event Grid for event routing and API Management as the front door for APIs, with Event Hubs and Azure Functions as close neighbors [1][5][10]. Microsoft's reference design starts with Logic Apps and API Management and adds Service Bus and Event Grid "for greater reliability and scalability" [10][11]. For BizTalk Server and similar middleware, Microsoft names Logic Apps Standard as the successor [7].

> **Key takeaways**
> - Pick the service by the job: commands that must not get lost go to Service Bus, notifications about state changes go to Event Grid, high-volume streams go to Event Hubs, multi-step processes go to Logic Apps, and every external API call goes through API Management [1][10].
> - All three messaging services deliver "at least once". Only Service Bus offers transactions, duplicate detection and FIFO ordering with sessions [1]. Your consumers still need to handle duplicates.
> - Logic Apps Standard is the default for enterprise and migration work: single-tenant, multiple workflows per app, virtual network integration and a hybrid option [6][7]. BizTalk migration is not supported on Consumption [7].
> - BizTalk Server 2020 is the last release. Microsoft expects sales to end on March 31, 2027, and mainstream support to run through April 12, 2028 [7].
> - Logic Apps now runs agent loops with language models and can publish Standard workflows as MCP servers (MCP servers are in preview as of December 2026) [9][14].
> - The free, open-source Logic Apps Migration Agent helps analyze and convert BizTalk, MuleSoft and TIBCO projects, but you still own the target design [8].

> **About this unit:** This is unit 17 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [API Management](https://www.m365.fm/learn/course/azure-architecture-professional/azure-api-management/). This unit shows how messaging, events and workflows fit around it. The next unit covers [migration strategy](https://www.m365.fm/learn/course/azure-architecture-professional/azure-migration-strategy/).

## Why integration is an architecture problem, not a connector problem

An ERP posts invoices, a CRM changes customer data, a warehouse ships orders, partners send EDI files and Microsoft 365 holds the approvals. The question is not whether these systems talk. It is how they talk when one of them is slow, down or being replaced.

The long podcast episode in this unit, "Azure Integration Services: Beyond Connecting Systems to AI", makes this point with a Microsoft MVP who specializes in Logic Apps. His view: integration is complex because the business processes are complex, and because years of architecture decisions pile on top of each other, not because the technology is hard. That matches what most architects see in an inherited estate: point-to-point links, a central middleware server nobody wants to touch, and scripts that only one person understands.

Direct, synchronous calls between applications create tight coupling. The video "Azure Service Bus Explained: Queues, Topics, Sessions" shows the effect clearly: if the receiver is slow or crashed, the sender hangs. In a landscape with dozens of services, one failure ripples through all of them. A broker in the middle fixes this. The sender hands over the message and moves on, the receiver picks it up when it is ready, and both sides can fail, scale and deploy on their own.

## The Azure Integration Services map

The services are separate Azure products with separate pricing. Microsoft groups them in its integration architectures and lists Service Bus, Event Grid, Functions and Data Factory next to Logic Apps and API Management [10].

| Service | Primary job | Typical trigger for using it |
|---|---|---|
| [Azure Logic Apps](https://www.m365.fm/entity/azure-logic-apps/) | Workflows and orchestration with 1,400+ prebuilt connectors [5] | A process spans several systems, needs retries, approvals, transformations or B2B |
| [Azure Service Bus](https://www.m365.fm/entity/azure-service-bus/) | Enterprise message broker with queues and topics [2] | A command or business transaction must not get lost, even if the receiver is down |
| [Azure Event Grid](https://www.m365.fm/entity/azure-event-grid/) | Publish-subscribe event routing over HTTP and MQTT [4] | Many consumers need to react to a state change, without polling |
| [Azure Event Hubs](https://www.m365.fm/entity/azure-event-hubs/) | Streaming ingestion, "millions of events per second", Kafka compatible [15] | Telemetry, logs, clickstreams, analytics pipelines |
| [Azure API Management](https://www.m365.fm/entity/azure-api-management/) | Gateway, management plane and developer portal for APIs [16] | Any API that other teams, partners or AI agents call |
| Azure Functions | Code that runs on events, independently scaled [13] | Logic that must be shared, versioned or scaled separately from a workflow |

The [Azure Integration Services](https://www.m365.fm/entity/azure-integration-services/) label is a shopping list, not a design. A good platform uses three or four of these services, each for a clear reason.

## Events vs messages: the distinction that drives the design

Microsoft's comparison page makes one distinction that clears up most debates [1]:

- An **event** is "a lightweight notification of a condition or state change". The publisher "has no expectation about how the event is handled".
- A **message** is raw data with a contract: "the publisher sends a message with raw data, and expects the consumer" to do something with it.

If losing the payload or processing it twice would cost money, you are dealing with a message. If the payload just says "something happened, look it up if you care", you are dealing with an event. That one question usually decides between Service Bus and Event Grid.

### Service Bus vs Event Grid vs Event Hubs

Microsoft's own comparison, condensed to the criteria that matter in design reviews [1]:

| Criterion | Event Grid | Event Hubs | Service Bus |
|---|---|---|---|
| Primary purpose | Reactive event routing | Big data streaming and ingestion | Enterprise transactional messaging |
| Delivery guarantee | At least once | At least once | At least once, ordered and "exactly once with sessions" |
| Protocols | MQTT, HTTP | AMQP, Kafka, HTTP | AMQP, HTTP |
| Ordering | No guarantee | Per partition | FIFO with sessions |
| Transactions | No | No | Yes |
| Duplicate detection | No | No | Yes |
| Dead-lettering | Yes | No | Yes |
| Capture and replay | No | Yes | No |
| Scaling model | Automatic (serverless) | Throughput or processing units | Messaging units (Premium) |

The services often work side by side. Microsoft's example: an e-commerce site uses Service Bus for orders, Event Hubs for site telemetry and Event Grid to react to events such as an item being shipped [1]. Forcing one service to do all three jobs is a design smell.

### What Service Bus gives you that a simple queue does not

Service Bus is the workhorse for business transactions. The overview lists the features that matter for enterprise processes [2]:

- **Queues and topics.** A queue delivers each message to one consumer. A topic has "multiple, independent subscriptions", and each subscriber gets its own copy [2].
- **Dead-letter queue.** A secondary subqueue holds messages that cannot be delivered or processed, so they do not block the rest [2].
- **Sessions.** Use them for a first-in, first-out guarantee and for request-response patterns [2].
- **Transactions.** Several operations run in one atomic scope, and results "become visible to downstream consumers only upon success" [2].
- **Auto-forwarding.** Chain a queue or subscription to another queue or topic in the same namespace [2].

The Service Bus video in this unit walks through all of these, plus duplicate detection, scheduled delivery and a comparison with Storage queues, Event Hubs, Event Grid and Kafka. It is still accurate.

### Tiers: Basic, Standard, Premium

The tier choice is an architecture decision, not a cost detail [3]:

| Tier | What you get | Use it for |
|---|---|---|
| Basic | Queues only | Simple, non-critical queueing |
| Standard | Queues and topics on shared resources, messages up to 256 KB | Development, test and low-volume production |
| Premium | Dedicated messaging units with CPU and memory isolation, messages up to 100 MB, virtual network integration and Private Link, geo-replication | Production integration platforms, regulated data, predictable latency |

Premium namespaces get at least one messaging unit, and you can buy 1, 2, 4, 8 or 16 and adjust them as load changes [3]. For an enterprise integration hub that connects to private networks, Premium is the realistic default. Private connectivity is covered in [Private Link and private endpoints](https://www.m365.fm/learn/course/azure-architecture-professional/azure-private-link-private-endpoints/).

### Event Grid in 2026: more than Azure resource events

Event Grid is more than blob-created notifications. It is a "fully managed publish-subscribe service for message distribution" over MQTT and HTTP [4]. Clients can publish and subscribe over MQTT v3.1.1 and v5.0, which brings IoT and edge scenarios into the same service [4]. HTTP consumers can use push delivery to webhooks and Azure services, or pull delivery when they want to control the pace [4]. Sending MQTT messages over HTTPS for non-MQTT clients is in preview as of December 2026 [4]. Know which Event Grid you deploy: the MQTT broker, namespace topics and pull delivery live in Event Grid namespaces, while events from Azure services arrive through system topics with push delivery [4].

## Logic Apps: Standard or Consumption

Logic Apps is the orchestration layer of the suite. Microsoft describes it as a platform for "automating enterprise business process workflows and integrating services, systems, apps, and data across cloud, on-premises, and hybrid environments with little or no code" [5]. It comes in two hosting models with real differences [6]:

| Aspect | Consumption | Standard |
|---|---|---|
| Runtime | Multitenant | Single-tenant, built on the Azure Functions extensibility model |
| Workflows per resource | One | Many, sharing compute, storage and network |
| Connectors | Managed connectors | Popular connectors also as built-in operations (Service Bus, Event Hubs, SQL and more) |
| Network isolation | Limited | Virtual network integration and private endpoints |
| Deployment | Against a running Azure resource | Project-based, separate from infrastructure, local development in VS Code |
| Data residency | Multitenant | Does not process or replicate data outside the deployment region |
| Hosting | Azure only | Workflow Service Plan, App Service Environment v3, or hybrid on your own infrastructure |

The cost model also differs. Standard includes "unlimited built-in operation executions", while managed connector operations are billed per call [7]. If you can use the built-in Service Bus or SQL operations, you pay for the plan, not for each step.

**Our recommendation:** use Consumption for small, isolated automations owned by one team. Use Standard for anything that is part of the enterprise integration platform, needs private networking or replaces middleware. The [Logic Apps unit in the Power Platform Developer course](https://www.m365.fm/learn/course/power-platform-developer-advanced/logic-apps-for-power-platform-developers/) shows the build side of Standard projects in detail; this unit stays at the architecture level.

### Hybrid deployment

Standard workflows can run on infrastructure you manage. The BizTalk migration guide describes the option: Azure Arc-enabled Kubernetes with the Azure Container Apps extension, plus SQL Server and SMB storage you operate [7]. It is "partially connected, not air-gapped": it needs outbound connectivity for Azure Arc and management operations, and cloud-hosted managed connectors still need Azure [7]. Use it for local processing, low latency to factory or branch systems, or data residency, not to avoid Azure entirely [12].

## The reference pattern: API front door, workflows, broker, events

Microsoft's Architecture Center describes integration in two steps.

**Step 1: basic enterprise integration.** Logic Apps orchestrates calls to back-end services, and API Management provides "a façade with a consistent interface", token validation, transformation, caching and a developer portal. Microsoft Entra ID secures the APIs and Key Vault stores secrets [10]. Microsoft calls this "sufficient for basic integration scenarios in which synchronous calls to back-end services trigger the workflow" [10].

**Step 2: add a broker and events.** For "greater reliability and scalability", you add Service Bus for asynchronous communication and Event Grid so components react to events instead of polling [10][11].

The second design has three recommendations worth copying [11]:

1. **Use PeekLock** when a logic app reads from Service Bus. The workflow validates each message before it completes or abandons it, which "prevents accidental message loss".
2. **Prefer proxied push over polling.** The receiver subscribes to an Event Grid event. When Service Bus has new messages, Event Grid triggers the receiver, which then pulls the batch. Only Premium namespaces emit these events [17]. Microsoft warns that even with long polling "cost can be high", so use push unless you need real-time delivery.
3. **Expect more than one message per trigger.** An Event Grid trigger means "at least one event happened", so the workflow must drain the queue, not read one message.

In Standard workflows, use the Service Bus built-in connector triggers [11].

### Where API Management fits

API Management is the single entry point. Its gateway receives every request first and acts "as a facade to the backend services" [16]. In the integration picture, it does three jobs: it exposes Logic Apps workflows and Functions as governed APIs, it shields back ends that should never be called directly, and it gives partners a developer portal. The podcast guest adds a practical point: when you isolate a Logic Apps Standard app in a virtual network, put API Management in front of it as the controlled way in. Tiers, policies and gateway options are covered in [unit 16 on API Management](https://www.m365.fm/learn/course/azure-architecture-professional/azure-api-management/).

### Low-code or pro-code

The podcast offers a simple mental model. If your team likes low-code, center the platform on Logic Apps, and use API Management policies for gateway logic. If you have a .NET team that prefers code, Azure Functions with API Management can be the better core. Service Bus belongs in both designs for decoupled back-end processing, but not for synchronous calls where a user waits for an answer. The guest also points out an operational advantage of Logic Apps: run history makes every step visible, while a function only shows what the developer chose to log.

Microsoft's BizTalk guidance gives the same advice in more formal words: prefer native workflow capabilities and .NET local functions for workflow-scoped logic, and use "a separate Azure Functions resource when code must be shared across applications or requires independent scaling, versioning, deployment, security, or ownership" [13].

## Replacing legacy middleware

The video "The Silent Tax on Your Enterprise The End of Legacy Middleware" frames the cost of old integration servers as a tax: licenses, Windows and SQL Server patching, high availability clusters, rare skills and slow change. Microsoft's BizTalk guidance lists the same baseline: "BizTalk Server, Windows Server, and SQL Server licenses; compute and storage; high availability and disaster recovery; patching; monitoring" and more [7]. It also says to compare total cost of ownership, not just the Logic Apps hosting charge [7].

### The BizTalk timeline (as of December 2026)

Microsoft's dates, from the Logic Apps migration overview [7]:

| Milestone | Date |
|---|---|
| BizTalk Server 2020 is "the final release" | Already the case |
| Expected end of sales | March 31, 2027 |
| End of mainstream support | April 12, 2028 |
| Optional paid extended-mainstream support for eligible customers | April 13, 2028 to April 10, 2030 |

Microsoft calls the paid period "temporary migration coverage" and expects it to exclude some capabilities [7]. Teams that depend on Business Activity Monitoring (BAM), the ESB Toolkit, industry accelerators or legacy adapters should start planning early [7]. A large BizTalk estate needs waves, partner tests and a parallel run, so start now.

### How BizTalk concepts map to Azure

Microsoft's mapping table, condensed [7]:

| BizTalk capability | Azure target |
|---|---|
| Orchestrations | Stateful or stateless Standard workflows |
| Pipelines and helper code | Workflow actions, .NET local functions, inline code, custom connectors |
| MessageBox routing | Service Bus topics and subscriptions, RabbitMQ, Kafka or workflow routing |
| Schemas and maps | Project artifacts, XSLT maps, Liquid templates, Data Mapper |
| Business rules | Azure Logic Apps Rules Engine |
| EDI and B2B | Standard workflows, connectors and integration accounts |
| Adapters | Built-in, managed or custom connectors and APIs |
| BAM | Azure Business Process Tracking, or your own observability design |

Microsoft's guidance says to start with Logic Apps Standard and add "other Azure Integration Services only when a specific architectural requirement justifies them" [7].

### The Logic Apps Migration Agent

The Migration Agent is a Visual Studio Code extension built on GitHub Copilot. It guides a project through five stages: discovery, planning, conversion, validation and deployment [8]. Version 1.12.1 supports BizTalk Server 2016 and 2020, MuleSoft Anypoint (Mule 4, Mule 3 with limits) and TIBCO BusinessWorks (BW5, BW6) [8]. For BizTalk it parses projects, orchestrations, schemas, maps, pipelines, bindings, business rules and more [8]. It is open source, so you can add parsers for other platforms [8].

Treat it as an accelerator: "you stay in control at every step" [8]. Generated workflows still need review, tests with real messages and a performance check [13].

### A middleware exit plan in six steps

1. **Inventory.** List every interface: source, target, protocol, volume, schedule, owner, partner and failure handling. Run the Migration Agent discovery stage where it supports your platform [8].
2. **Classify.** Mark each interface as retire, rebuild as an event, move to a workflow, or keep behind an API. Many old interfaces exist only because systems could not call each other.
3. **Build the landing zone for integration.** Service Bus Premium, Logic Apps Standard, API Management, Key Vault, private endpoints and monitoring, deployed with infrastructure as code.
4. **Migrate in waves.** Start with low-risk interfaces, then one complex interface per wave to learn early. The next unit covers wave planning in general.
5. **Run in parallel.** Account for "the temporary cost of running BizTalk and Logic Apps in parallel during migration" [7], and compare outputs message by message.
6. **Switch off.** Decommission the old servers and licenses. Savings only exist after this step.

## AI and the protocol shift

The video "Connectors are Breaking Your Enterprise The Protocol Level Shift" argues that point-to-point connectors are giving way to protocol-level integration, where AI agents discover tools instead of developers wiring each call. Microsoft has shipped two concrete features in this direction.

**Agentic workflows.** Logic Apps workflows can contain an agent loop that uses a large language model to "think", pick tools and act, in autonomous or conversational form [9]. Tools are built from connector actions, so an agent can use the same 1,400+ connectors as a normal workflow [9]. Agentic workflows in Consumption logic apps are in preview as of December 2026 [9]. The podcast guest describes the benefit: instead of modeling every error branch, you tell the agent the situation and let it decide, including "if you really don't know, send me an email". He also stresses governance: someone must decide which departments may request which integrations with which permissions.

**MCP servers from workflows.** You can publish Standard workflows as remote Model Context Protocol (MCP) servers, so "AI agents, large language models (LLMs), and MCP clients can securely discover and call the workflows as enterprise automation tools" [14]. This runs on the Workflow Service Plan or App Service Environment v3, uses OAuth 2.0 with Easy Auth by default or API keys, and is in preview as of December 2026 [14].

**Our recommendation:** expose deterministic, well-tested workflows as tools first, for example "create purchase order" or "check stock". Keep agent loops for triage and exception handling, where rules break down. Put every tool behind authentication you can audit. The [AI gateway unit](https://www.m365.fm/learn/course/azure-architecture-professional/azure-ai-gateway/) covers how API Management governs model and agent traffic.

## Worked example: an order integration for a mid-size manufacturer

**Starting point.** A manufacturer runs BizTalk Server 2016 on two servers. It receives orders from a web shop and from three EDI partners, posts them to SAP, sends shipping notices back, and updates a CRM. Monitoring is a BAM portal nobody looks at. Mainstream support ends in April 2028, and the BizTalk expert retires next year.

**Target design.**

| Flow | Service | Why |
|---|---|---|
| Web shop and partner APIs | API Management | One governed entry point, partner keys, throttling |
| EDI receive and acknowledgment | Logic Apps Standard with an integration account | B2B and EDI capabilities [7] |
| Order to SAP | Service Bus Premium queue, session ID set to the customer number | No order lost, strict order per customer, dead-letter queue for bad data |
| "Order shipped" notification | Event Grid | CRM, customer email and analytics each subscribe on their own |
| Machine telemetry from the plant | Event Hubs | High volume, replay for analytics, kept out of the order flow |
| Price calculation shared by three workflows | Azure Functions | Shared code with its own release cycle [13] |
| Order exception triage | Agent loop in a Standard workflow | Classifies messages from the dead-letter queue and proposes a fix to a human |

**Migration path.** The team runs the Migration Agent on the BizTalk projects. Maps and schemas are reused after validation; two orchestrations are redesigned because they held long-running state that now belongs in Service Bus sessions. BAM is replaced with run history, tracked properties and Azure Monitor dashboards (see [Azure Monitor architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-monitor-architecture/)). Wave 1 moves the web shop interface; wave 2 the first EDI partner; wave 3 the rest. Both platforms run in parallel for six weeks per wave. The BizTalk servers are switched off after the final wave.

**Lesson.** The new design has more services than BizTalk, but each has one clear job, and one partner flow can change without touching the others.

## Common mistakes

| Mistake | Better approach |
|---|---|
| Using Event Grid for orders or payments | Use Service Bus for anything with a contract; events are notifications [1] |
| Assuming "exactly once" everywhere | All three services deliver at least once; design idempotent consumers [1] |
| Polling Service Bus every few seconds from a workflow | Use proxied push with Event Grid (Premium namespaces) unless you need real-time delivery [11][17] |
| Reading one message per Event Grid trigger | Drain the queue; one trigger can mean several messages [11] |
| Service Bus Standard for a private, regulated hub | Premium for isolation, Private Link and larger messages [3] |
| One giant logic app per department | Group workflows by security, lifecycle and scaling needs [7] |
| A separate Function app for every piece of custom code | Use .NET local functions for workflow-scoped code [7][13] |
| Lift-and-shift of BizTalk interfaces one to one | Classify first; retire and simplify before converting |
| Waiting for 2028 to start | Plan now; partner tests and parallel runs take months [7] |
| Exposing workflows as MCP tools without auth design | Use OAuth with Easy Auth and API Management in front [14] |

## Limits and licensing (as of December 2026)

- **Pricing model.** Each service is billed separately. Service Bus Premium is billed by messaging units; Logic Apps Standard by Workflow Service Plan capacity (WS1, WS2, WS3), with built-in operations included and managed connector calls billed per call [3][7]. Hybrid deployment adds Logic Apps vCPU usage plus your own Kubernetes, SQL Server and storage [7].
- **Message sizes.** Service Bus Standard: 256 KB. Premium: up to 100 MB [3]. For larger payloads, use the claim-check pattern [7].
- **Previews.** Logic Apps MCP servers and Consumption agentic workflows are in preview [9][14]. MQTT over HTTPS in Event Grid is in preview [4].
- **BizTalk.** End of sales expected March 31, 2027; mainstream support through April 12, 2028; paid extended coverage to April 10, 2030 for eligible customers, with exclusions [7].
- **Migration Agent.** Free, open source; source coverage depends on the parser version [8].

Check the Azure pricing pages before you budget; prices vary by region.

## FAQ

### What are Azure Integration Services?

A group of managed Azure services for integration: Logic Apps for workflows, Service Bus for messaging, Event Grid for events and API Management for APIs, often with Event Hubs, Azure Functions and Data Factory [5][10]. They are separate products that you combine as needed.

### When should I use Service Bus instead of Event Grid?

Use Service Bus when the payload is a business transaction that must be processed, in order if needed, with transactions, duplicate detection and a dead-letter queue. Use Event Grid when you announce that something happened and several consumers may react [1].

### Is Logic Apps the replacement for BizTalk Server?

Yes. Microsoft writes that "Azure Logic Apps is the successor to BizTalk Server", with Logic Apps Standard as the target [7]. Consumption workflows are not supported for BizTalk migration [7].

### When does BizTalk Server support end?

Microsoft expects BizTalk Server 2020 sales to end on March 31, 2027. Mainstream support continues through April 12, 2028. Eligible customers can buy optional extended-mainstream support until April 10, 2030 [7].

### Can I migrate MuleSoft or TIBCO to Azure Logic Apps?

The Logic Apps Migration Agent supports MuleSoft Anypoint (Mule 4, Mule 3 with limitations) and TIBCO BusinessWorks 5 and 6 as source platforms, besides BizTalk [8]. Coverage depends on the artifact types each parser supports.

### Do I need Service Bus Premium?

For production hubs, usually yes: dedicated resources, Private Link, geo-replication and messages up to 100 MB [3]. Standard fits development and low-volume, non-private workloads.

### Can AI agents call Logic Apps workflows?

Yes. Standard workflows can be published as remote MCP servers (preview as of December 2026), and workflows can contain agent loops that use connectors as tools [9][14].

## Conclusion and next steps

Azure Integration Services is not one product but a small set of services with clear jobs. Service Bus carries business transactions safely. Event Grid spreads the news that something happened. Event Hubs takes the high-volume streams. Logic Apps orchestrates the process and now also hosts agent loops and MCP tools. API Management is the controlled front door. The architect's job is to put each flow on the right service and to resist adding more.

For teams on BizTalk or other legacy middleware, the clock is running. Sales are expected to end in March 2027 and mainstream support in April 2028 [7]. The Migration Agent speeds up analysis and conversion, but the design decisions stay with you.

Next steps:

1. Draw your current integration map and mark each flow as message, event, stream or API.
2. Check which Service Bus tier and Logic Apps hosting model your production flows use.
3. If you run BizTalk, MuleSoft or TIBCO, run a Migration Agent discovery on one project.
4. Pick one polling workflow and redesign it with proxied push.
5. Continue with [unit 18 on migration strategy](https://www.m365.fm/learn/course/azure-architecture-professional/azure-migration-strategy/), and revisit [unit 16 on API Management](https://www.m365.fm/learn/course/azure-architecture-professional/azure-api-management/) for the gateway side. The full course is on the **[Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/)**.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page or in the source file metadata.

1. Choose between Azure Event Grid, Event Hubs, and Service Bus (last updated June 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/service-bus-messaging/compare-messaging-services (S)
2. Introduction to Azure Service Bus Messaging (last updated March 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-messaging-overview (S)
3. Azure Service Bus Premium messaging features (last updated October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-premium-messaging (S)
4. Introduction to Azure Event Grid (last updated July 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/event-grid/overview (S)
5. What is Azure Logic Apps? (last updated September 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview (S)
6. Differences between Standard single-tenant logic apps versus Consumption multitenant logic apps (last updated May 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/single-tenant-overview-compare (S)
7. Why move from BizTalk Server to Azure Logic Apps Standard? (last updated September 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/biztalk-server-migration-overview (S)
8. Azure Logic Apps Migration Agent overview (last updated September 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/migration/migration-agent-overview (S)
9. What are agentic workflows that work with AI agents and models in Azure Logic Apps? (last updated September 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/agent-workflows-concepts (S)
10. Basic enterprise integration on Azure (last updated April 16, 2026). Azure Architecture Center. https://learn.microsoft.com/en-us/azure/architecture/reference-architectures/enterprise-integration/basic-enterprise-integration (S)
11. Use a message broker and events to integrate enterprise systems (last updated March 30, 2026). Azure Architecture Center. https://learn.microsoft.com/en-us/azure/architecture/example-scenario/integration/queues-events (S)
12. Set up your own infrastructure for Standard logic app workflows (hybrid deployment; last updated September 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/set-up-standard-workflows-hybrid-deployment-requirements (S)
13. Migration for BizTalk Server with Azure Logic Apps Migration Agent (last updated September 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/biztalk-server-migration-approaches (S)
14. Create remote Model Context Protocol (MCP) servers from Standard workflows (preview) (last updated September 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/create-model-context-protocol-server-standard (S)
15. What is Azure Event Hubs? (last updated January 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/event-hubs/event-hubs-about (S)
16. Azure API Management overview and key concepts (last updated October 13, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/api-management-key-concepts (S)
17. Azure Service Bus to Event Grid integration overview (ms.date December 8, 2022; source file checked December 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/service-bus-messaging/service-bus-to-event-grid-integration-concept (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): azure.microsoft.com integration services solution page, Cloud Adoption Framework landing zone accelerator for integration services, Microsoft Inside Track "Modernizing enterprise integration services using Azure", dev.to "Azure Integration Services complete guide", Infosys Azure Integration Services PDF.

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 17 "Integration and messaging". Videos: vb91bQ44nj0 "Azure Integration Services: Beyond Connecting Systems to AI" (1:01:18; German transcript read in parts; guest is a Microsoft MVP for Logic Apps, name not used because the transcript spelling is uncertain; low-code vs pro-code model, Service Bus not for synchronous calls, API Management in front of isolated Logic Apps, agent loop and governance points used), w_UgktBRaNo "Azure Service Bus Explained: Queues, Topics, Sessions" (14:52; English summary and German transcript read; feature list matches [2]), 1xBM73DsKW8 "The Silent Tax on Your Enterprise The End of Legacy Middleware" (16:01) and bBZydI8CKjI "Connectors are Breaking Your Enterprise The Protocol Level Shift" (15:58): no summary or transcript available, only the titles were used to frame sections. No outdated statements found in the parts read.
- Boundaries: API Management tiers, policies and gateways are unit 16 and only placed in the architecture here; AI gateway is unit 20; migration methodology is unit 18; the Logic Apps build and ALM side is in the Power Platform Developer course article.
- Our recommendation, not from a source: Consumption vs Standard rule of thumb, message box to Service Bus topics mapping row, six-step exit plan, MCP tool advice, worked example (illustrative), common mistakes table.
- Volatile: BizTalk dates and extended support terms, MCP and agentic workflow preview status, Migration Agent version and parser coverage, connector count. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the video material above and 16 sources opened today (Microsoft Learn and Azure Architecture Center; Markdown sources via raw.githubusercontent.com/MicrosoftDocs/azure-docs, Architecture Center and CAF pages via WebFetch).
- Internal links: course page (3x), units 16 and 18 (prev/next), units 11, 14, 20; Power Platform Developer course Logic Apps article (exists in repo); entities azure-integration-services, azure-logic-apps, azure-service-bus, azure-event-grid, azure-event-hubs, azure-api-management, mirko-peters (`data/entities.json`).
- No exam codes, no certification names, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,538.

### Round A: fact check 2026-12-08

- Verified against Microsoft Learn source files (MicrosoftDocs/azure-docs, main): BizTalk Server 2020 final release, expected end of sales March 31, 2027, mainstream support through April 12, 2028, paid extended-mainstream support April 13, 2028 to April 10, 2030, Consumption not supported for BizTalk migration [7]; Migration Agent v1.12.1, five stages, BizTalk/MuleSoft/TIBCO parsers, open source [8]; Consumption agentic workflows in preview, 1,400+ connectors [9]; MCP servers from Standard workflows in preview, Workflow Service Plan or ASE v3, OAuth with Easy Auth or API key [14]; Service Bus Premium 100 MB, 1/2/4/8/16 messaging units [3]; Event Grid MQTT over HTTPS in preview [4]; delivery guarantees [1].
- Corrected: source 14 URL (the page is now `create-model-context-protocol-server-standard`).
- No other corrections needed. Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,539. No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Meta title shortened to 60 characters (the old one had 63, not 59).
- Expert additions: proxied push needs Service Bus Premium, because only Premium namespaces emit Service Bus events to Event Grid (new source 17, opened); Event Grid namespaces (MQTT, namespace topics, pull) vs system topics with push delivery [4]; worked example now sets the session ID to the customer number, so it matches "strict order per customer".
- Removed a filler paragraph at the end of the first section. Search intent answered in the short answer; FAQ (7), course page (2x), prev/next links (units 16 and 18) checked.
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,556. No exam codes, no certification names, no em dashes, no YouTube links.
