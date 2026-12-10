---
title: "What Is Azure Functions? Triggers, Bindings and When to Use It"
summary: "Azure Functions is Microsoft's serverless service that runs small pieces of code when an event fires. Triggers, bindings, plans, limits and when to use it."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-functions, serverless-computing, azure-functions-triggers-and-bindings, durable-functions, azure-logic-apps]
video: Mavl0RYFCnk
video_title: "Stop Paying for Idle Servers! Azure Functions Simply Explained"
video_date: 2026-10-20
keypoints:
  - "Azure Functions is Microsoft's serverless compute service: you deploy code, Azure runs and scales it when an event arrives."
  - "Every function must have exactly one trigger. Input and output bindings are optional and connect the function to other services declaratively."
  - "Microsoft Learn marks the Consumption plan as legacy and recommends the Flex Consumption plan for new serverless function apps."
  - "The legacy Consumption plan has a 5-minute default and 10-minute maximum timeout. Flex Consumption and Premium default to 30 minutes with no enforced maximum."
  - "An HTTP-triggered function has at most 230 seconds to respond, whatever the function app timeout is."
  - "Functions should be stateless and idempotent. For multi-step workflows with state, Microsoft points to Durable Functions or Logic Apps."
faq:
  - q: "Is Azure Functions the same as a function app?"
    a: "No. A function is one piece of code with one trigger. A function app is the Azure resource that holds one or more functions, shares one host.json configuration and is deployed and scaled as a unit. Because functions in one app share configuration and scale together, functions with very different load or configuration needs usually belong in separate function apps."
  - q: "Which languages does Azure Functions support?"
    a: "Microsoft Learn lists C#, Java, JavaScript, PowerShell, Python and Go. For other languages such as Rust, you can use custom handlers. Pick the language your team already maintains, since the triggers and bindings work the same way."
  - q: "Is Azure Functions free?"
    a: "Not automatically. On the serverless plans you pay for on-demand executions instead of idle servers, which makes small workloads cheap, but a bot or a traffic spike can still drive up executions. Check the current rates on the official Azure Functions pricing page and set a budget alert before you go live."
  - q: "How do I avoid cold starts in Azure Functions?"
    a: "Use the Flex Consumption or Premium plan if you need fewer cold starts and still want dynamic scale. In Flex Consumption you configure always ready instances. In Premium you keep one or more perpetually warm instances and can add a warmup trigger."
  - q: "Can an Azure Function run for an hour?"
    a: "Not on the legacy Consumption plan, which stops at 10 minutes. Flex Consumption, Premium, Dedicated and Container Apps have no enforced maximum, though platform updates and scale-in give only a grace period. For long jobs started over HTTP, return a response quickly and hand the work to a queue or the Durable Functions async pattern."
---

Azure Functions is Microsoft's serverless compute service: you write a small piece of code, attach it to an event such as an HTTP request, a timer or a new file, and Azure runs and scales it for you. Use it for short, event-driven, stateless jobs. Avoid it for always-on web apps, heavy compute or long stateful processes.

"Serverless" does not mean there are no servers. It means you don't manage the operating system, patching or scaling, and on the serverless plans you don't pay for a machine that sits idle. Below is what that looks like in practice, which plan to start with, and where Azure Functions stops being the right tool.

## What is Azure Functions in simple terms?

Azure Functions is a service that runs code in response to events. Microsoft describes it as "a serverless solution that allows you to build robust apps while using less code, and with less infrastructure and lower costs."

Three terms matter:

- **Function:** one piece of code that does one job, for example resizing an uploaded image.
- **Function app:** the Azure resource that holds one or more functions. All functions in it share the `host.json` configuration and are deployed together.
- **Hosting plan:** decides how the function app scales, how long a run may take and how you are billed.

Supported languages are C#, Java, JavaScript, PowerShell, Python and Go, plus custom handlers for languages such as Rust.

## How do Azure Functions triggers and bindings work?

A trigger decides when a function runs, and bindings decide what data flows in and out. Microsoft states that "a function must have exactly one trigger", while bindings are optional and a function can have several.

Common triggers:

- **HTTP:** a request to a URL runs the function. This is how you build a lightweight API or webhook.
- **Timer:** runs on a schedule written as a cron expression, for example every night at midnight.
- **Blob Storage:** runs when a file is added or changed in a storage container.
- **Queue Storage or Service Bus:** runs when a message arrives, which decouples a slow consumer from a fast producer.

[Bindings](https://www.m365.fm/entity/azure-functions-triggers-and-bindings/) replace boilerplate SDK code. An input binding hands your function a blob or table row as a parameter. An output binding takes your return value and writes it to a queue, a table or Azure Cosmos DB. You declare the connection, the runtime opens it and moves the data. A typical example: a blob trigger fires on a new profile photo, the function compresses it, and an output binding saves the smaller copy.

## Which Azure Functions hosting plan should you start with?

For new serverless apps, start with Flex Consumption. Microsoft Learn now marks the classic Consumption plan as legacy (Windows only for new apps) and tells you to use Flex Consumption instead. Many tutorials and videos still recommend Consumption, so check the plan before you click Create.

| Plan | Scales to zero | Default / max timeout | Best for |
|---|---|---|---|
| Flex Consumption (recommended) | Yes, optional always ready instances | 30 min / unbounded | New serverless apps, variable load, VNet access |
| Premium | No, at least one warm instance | 30 min / unbounded | Near-continuous load, no cold starts, more CPU and memory |
| Dedicated (App Service plan) | No | 30 min / unbounded with Always On | Existing App Service capacity, predictable billing |
| Container Apps | Configurable | 30 min / unbounded | Custom container images, GPU, running next to microservices |
| Consumption (legacy) | Yes | 5 min / 10 min | Existing Windows apps not yet migrated |

Flex Consumption runs on Linux only, scales out to up to 1,000 instances per function group and lets you choose 512 MB, 2,048 MB or 4,096 MB instance memory. Microsoft gives September 30, 2028, as the retirement date for hosting on Linux in the Consumption plan. Apps still on the end-of-life v3 runtime there stopped running after September 30, 2026.

## When should you use Azure Functions?

Use Azure Functions when the job is short, starts from an event and needs no memory between runs.

My rule of thumb: if you can describe the job in one sentence ("compress images when they are uploaded", "post a summary every night"), it is a good candidate. Microsoft's own scenarios match that:

- processing file uploads
- scheduled cleanup tasks
- REST endpoints built on HTTP triggers
- stream processing from IoT devices or Event Hubs
- reacting to database changes
- integration glue between SaaS services

## When is Azure Functions the wrong choice?

Azure Functions is the wrong choice when the work is long, stateful or runs all the time.

- **Long jobs on the legacy plan:** a run that exceeds the timeout ends with a timeout error and the language worker process restarts. Microsoft recommends refactoring large functions into smaller ones that return fast.
- **Slow HTTP responses:** an HTTP-triggered function has at most 230 seconds to respond, on every plan, because of the Azure Load Balancer idle timeout. Put the payload in a queue and return immediately.
- **Stateful multi-step processes:** functions should be stateless and idempotent. For orchestration, Microsoft points to [Durable Functions](https://www.m365.fm/entity/durable-functions/) or Logic Apps. I compare that boundary in [Dataverse webhooks and long-running work in Logic Apps](https://www.m365.fm/community/u/mirko-p/blog/dataverse-webhooks-and-long-running-work-in-logic-apps/).
- **Always-on web apps or sustained heavy compute:** App Service, Container Apps or virtual machines fit better.
- **No custom code needed:** Logic Apps gives you a visual designer and connectors.

## What mistakes do beginners make with Azure Functions?

Most problems come from treating a function like a small server. These are the mistakes I see most often:

1. **Leaving HTTP functions anonymous.** Unless the access level is `anonymous`, requests need an access key. Microsoft is clear that keys only make access harder. Real protection comes from authenticating clients, for example with Microsoft Entra ID through App Service authentication.
2. **Sharing one storage account across production function apps.** Microsoft recommends a separate storage account per function app, especially with Durable Functions and Event Hubs triggers.
3. **Copying files instead of running from a package.** Run from package avoids file locking problems, doesn't restart the app on deploy and can reduce cold starts.
4. **Skipping Application Insights.** Functions has built-in integration with it. Without it, failed or slow runs go unnoticed. If you query the data, [Log Analytics in Azure Monitor](https://www.m365.fm/community/u/mirko-p/blog/what-is-log-analytics-azure-monitor-beginners-guide/) explains the basics.
5. **Non-idempotent timer and queue functions.** Message-based bindings retry on failure, so a function must be safe to run twice.
6. **Assuming serverless is always cheap.** A bot hammering an HTTP endpoint is billed like real traffic. My recommendation: set an Azure budget alert on day one.

## How do you get started with Azure Functions?

Create a function app on the Flex Consumption plan, add an HTTP-triggered function from the Azure portal or Visual Studio Code, and turn on Application Insights. Then change the access level away from anonymous before anyone else gets the URL.

## Sources

- https://learn.microsoft.com/en-us/azure/azure-functions/functions-overview
- https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale
- https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings
- https://learn.microsoft.com/en-us/azure/azure-functions/functions-best-practices
- https://learn.microsoft.com/en-us/azure/azure-functions/performance-reliability
- https://learn.microsoft.com/en-us/azure/azure-functions/security-concepts
