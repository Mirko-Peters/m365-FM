---
title: "What Is Serverless Computing? Meaning, Limits and When to Use It"
summary: "Serverless computing is a cloud model where the provider runs and scales the servers and you supply only code or workflows. What it means, limits and fit."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [serverless-computing, azure-functions, azure-logic-apps, power-automate, event-driven-architecture, flex-consumption-plan]
video: BULAHWRaqyA
video_title: "Serverless Computing Explained: Why the Name is a Lie"
video_date: 2026-12-13
keypoints:
  - "Serverless computing is a cloud execution model that removes the need to manage servers. The servers still exist, but the provider runs, patches and scales them."
  - "Serverless code is event-driven: a trigger such as a timer, a new file, a queue message or an HTTP request starts it. In Azure Functions every function has exactly one trigger."
  - "Microsoft's serverless options range from Power Automate for business users to Azure Logic Apps for designer-first integration and Azure Functions for code-first logic."
  - "Microsoft Learn calls the Azure Functions Consumption plan legacy and recommends the Flex Consumption plan for new serverless function apps."
  - "An HTTP-triggered Azure function has at most 230 seconds to respond, regardless of the function app timeout setting."
  - "Serverless does not remove security work: under the shared responsibility model you always keep responsibility for data, endpoints, accounts and access management."
faq:
  - q: "Is serverless the same as PaaS?"
    a: "Not exactly. In PaaS you still often pick an instance size and pay while it runs. Serverless goes one step further: the platform scales instances on demand, can scale to zero when idle, and on plans like Flex Consumption bills mainly for executions and active memory."
  - q: "Is serverless always cheaper than a virtual machine?"
    a: "No. Serverless pricing favors bursty, occasional work. For steady load that runs all day, a VM or a Dedicated plan can cost less. Always check the current Azure Functions pricing page and model your own traffic in the Azure pricing calculator."
  - q: "How do I avoid cold starts in Azure Functions?"
    a: "On Flex Consumption you can configure always ready instances, and on the Premium plan at least one instance is kept warm. A Dedicated plan runs the host continuously, so cold start is not really an issue there. Each option adds a baseline cost."
  - q: "Can serverless functions run for hours?"
    a: "Not on the legacy Consumption plan, which caps a run at 10 minutes. Flex Consumption, Premium and Dedicated (with Always On) have an unbounded maximum timeout, but HTTP-triggered functions still have to respond within 230 seconds. For long multi-step work, Durable Functions or Logic Apps are the better tools."
  - q: "Do I need to write code to use serverless?"
    a: "No. A Power Automate cloud flow or a Logic Apps workflow already runs on demand in Microsoft's cloud without you managing a server. Azure Functions is the code-first option when a low-code step can't express the logic."
---

Serverless computing is a cloud execution model in which the provider runs, patches and scales the servers, and you only supply code or a workflow that runs when an event happens. The servers still exist. What disappears is your responsibility for them, and you pay for work done instead of for machines waiting idle. In Microsoft's cloud, Azure Functions, Azure Logic Apps and Power Automate all work this way.

## What does serverless computing actually mean?

Serverless computing means you never provision, size or patch a server yourself. Microsoft defines it as "a cloud execution model that removes the need to manage servers", and adds that servers are still running the code.

So the name is misleading. Someone in a Microsoft datacenter still replaces disks and installs updates. You simply don't see it. Two flavors are common:

- **Function as a Service (FaaS):** you write a small piece of code that does one job, such as resizing an image, and the platform runs it when an event arrives. Azure Functions is Microsoft's FaaS service.
- **Backend as a Service (BaaS):** instead of building a backend component, you use an existing managed service through its API.

The idea that ties both together is **event-driven** execution. An event is something happening: a file lands in a folder, a message arrives, a timer fires. No event, no run, and on consumption-style plans no compute bill. If events are new to you, read [polling vs event-driven integration](https://www.m365.fm/community/u/mirko-p/blog/polling-vs-event-driven-integration/).

## How does serverless computing scale and bill?

Serverless scales by adding instances when events pile up and removing them when the burst ends. Billing follows executions and resource use, not uptime.

In Azure Functions, a trigger defines how a function is invoked, and Microsoft Learn states that "a function must have exactly one trigger". Bindings to other services are optional. You describe the condition, and the platform watches for it.

On the Flex Consumption plan, a function app can scale out to 1,000 on-demand instances per function group (always ready instances don't count toward that limit). Billing on that plan is based on the number of executions, the memory of instances while they actively execute functions, plus any always ready instances you configure. Two details people miss:

- Each function app needs a General Purpose Azure Storage account, which Microsoft bills separately.
- In always ready billing there are no free grants, and you also pay a baseline for the memory of every always ready instance, even when it is idle.

Put simply, serverless means renting moments of work instead of machines. That is great when work is rare and spiky, and a trap when work is constant.

## Serverless computing vs virtual machines: which should you pick?

Pick serverless for short, triggered, occasional jobs. Pick a [virtual machine](https://www.m365.fm/community/u/mirko-p/blog/what-is-an-azure-virtual-machine/) or a dedicated plan for steady, long-running or stateful workloads that need full control.

| Question | Serverless (e.g., Azure Functions Flex Consumption) | Virtual machine |
|---|---|---|
| Who patches the OS? | Microsoft | You |
| How does it scale? | Automatically, per event, down to zero | You size it or configure scale sets |
| What do you pay for? | Executions and active memory (plus always ready instances) | Running time, busy or idle |
| Cold start? | Possible after idle periods, reduced by always ready instances | No, it is always on |
| Long runs | Unbounded timeout, but HTTP responses within 230 seconds | No platform limit |
| State between runs | None, design functions stateless | Kept on the machine |
| Best fit | File processing, scheduled cleanup, webhooks, small APIs | Constant load, legacy apps, custom OS needs |

The fit test is two questions. Does the job sit idle until something kicks it off? Can it finish quickly? Two yes answers point to serverless. Any no points to another tool.

## Which Microsoft services are serverless?

Power Automate, Azure Logic Apps and Azure Functions are the three serverless options most Microsoft 365 teams meet. They are building blocks that can call each other, not competitors.

Microsoft Learn positions them this way:

- **Power Automate:** "codeless automation workloads for business users, office workers, and citizen developers." A flow that fires when a file lands in SharePoint is already serverless. See [what Power Automate is](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-automate/).
- **Azure Logic Apps:** designer-first orchestration for enterprise processes, with 1,400+ prebuilt connectors. A Logic Apps workflow can call Azure Functions.
- **Azure Functions:** code-first logic in C#, Java, JavaScript, PowerShell, Python or Go, with managed connectors for services such as Microsoft 365, Teams and SharePoint. A deeper look is in [what is Azure Functions](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-functions-when-to-use/).

My recommendation: start low-code and add code only where it earns its place. A flow that calls one function for the tricky step is easier to support than a chain of ten functions.

## What are the limits of serverless computing?

Serverless has five limits worth knowing before you commit: cold starts, statelessness, lock-in, limited visibility and hard time limits.

1. **Cold starts.** On plans that scale to zero, Microsoft Learn notes that "some requests might have more latencies at startup". Flex Consumption improves this and supports always ready instances. Premium keeps at least one instance warm.
2. **Statelessness.** Each run starts fresh. Functions should fetch what they need and save what they produce. For stateful, multi-step work, use Durable Functions or Logic Apps.
3. **Lock-in.** Triggers, bindings and tooling differ between clouds, so moving later is real work.
4. **Visibility.** There is no machine to log into. You work through logs and metrics, and one user action can start several functions.
5. **Hard time limits.** An HTTP-triggered function has 230 seconds to respond. The legacy Consumption plan has a 5-minute default and a 10-minute maximum timeout.

Plan choice matters too. Microsoft Learn calls the Consumption plan legacy and says new serverless function apps should use Flex Consumption. Hosting on Linux in a Consumption plan retires on September 30, 2028.

## What mistakes do beginners make with serverless?

The most common mistakes are assuming serverless is always cheaper, splitting work into too many tiny functions, running without monitoring and forgetting security.

Security is the one I see ignored most. Serverless is a platform service, so Microsoft manages the operating system and runtime. Under the shared responsibility model you always own your data, endpoints, accounts and access management. Keys, permissions and public endpoints are your job.

To keep cost under control, use Azure Monitor metrics to see what your function apps actually do, and set a budget alert in [Microsoft Cost Management](https://www.m365.fm/entity/microsoft-cost-management/) on day one. The same pay-per-use model that saves money can surprise you when a loop gets stuck or an endpoint gets hammered.

To start without overthinking it, automate one boring weekly chore you already do by hand, watch it run for a week, and only then move on to the next.

## Sources

- [What is serverless computing? (Microsoft Azure)](https://azure.microsoft.com/en-us/resources/cloud-computing-dictionary/what-is-serverless-computing)
- [Azure Functions overview](https://learn.microsoft.com/en-us/azure/azure-functions/functions-overview)
- [Azure Functions hosting options](https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale)
- [Azure Functions triggers and bindings](https://learn.microsoft.com/en-us/azure/azure-functions/functions-triggers-bindings)
- [Estimate consumption-based costs in Azure Functions](https://learn.microsoft.com/en-us/azure/azure-functions/functions-consumption-costs)
- [What is Azure Logic Apps?](https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview)
- [Shared responsibility in the cloud](https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility)
