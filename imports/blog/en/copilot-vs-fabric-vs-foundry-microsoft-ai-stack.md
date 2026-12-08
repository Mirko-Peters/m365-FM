---
title: "Copilot vs Fabric vs Foundry: Microsoft AI Stack Explained"
summary: "Copilot vs Fabric vs Foundry: Copilot assists you in Microsoft 365 apps, Fabric holds and analyzes company data, Foundry is where developers build AI apps."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [copilot, copilot-chat, fabric, copilot-in-fabric, microsoft-foundry, copilot-studio]
video: WxqFlLVGv9M
video_title: "Microsoft AI Explained: Copilot vs Fabric vs Azure AI"
video_date: 2026-11-23
keypoints:
  - "Microsoft 365 Copilot is an assistant inside Word, Excel, PowerPoint, Outlook and Teams that grounds answers in work data through Microsoft Graph."
  - "Microsoft Fabric is a software-as-a-service analytics platform that stores all workload data in OneLake, one logical data lake per tenant."
  - "Copilot in Fabric is enabled by default on paid Fabric capacities F2 or higher and is not available on trial capacities."
  - "Microsoft Foundry, formerly Azure AI Studio and Azure AI Foundry, is the Azure platform where developers build agents and AI apps on more than 10,000 models."
  - "Copilot Chat (Basic) primarily uses web data and uses organizational content only when you provide it with your prompt."
  - "Rule of thumb: use Copilot for daily work, Fabric for shared numbers, Foundry only when no ready-made product covers the job."
faq:
  - q: "Do I need an Azure subscription to use Microsoft Fabric?"
    a: "No. Microsoft states that you don't need an Azure account to use Fabric. Fabric runs as a SaaS service in the browser on Fabric capacities, not on an Azure subscription you manage yourself."
  - q: "Is Azure OpenAI gone now that Microsoft Foundry exists?"
    a: "The models are still there, but the resource model changed. Microsoft lets you upgrade an Azure OpenAI resource to a Foundry resource while keeping the endpoint, API keys and existing state. New projects start with a Foundry resource that groups agents, models and tools."
  - q: "Can Microsoft 365 Copilot answer questions about data stored in Fabric?"
    a: "Yes, through a Fabric data agent that you connect to Microsoft 365 Copilot. The data agent answers questions over Fabric data such as lakehouses, warehouses and semantic models. Without that connection, Microsoft 365 Copilot works from Microsoft Graph content like files, emails and meetings."
  - q: "Does Copilot in Fabric slow down my reports and refreshes?"
    a: "It can. Microsoft notes that Copilot in Power BI consumes your available Fabric capacity, and overconsumption can lead to throttling of other Fabric operations. On a small capacity, monitor Copilot usage next to your scheduled refreshes."
  - q: "Where does Copilot Studio fit between Copilot and Foundry?"
    a: "Copilot Studio is a graphical, low-code studio for building and managing agents and workflows. Its agents can work in Microsoft Teams, Microsoft Copilot, websites, mobile apps and other channels. It suits makers who need a custom agent without writing an application. Foundry is the better fit when developers need full control over models, code and hosting."
---

Copilot vs Fabric vs Foundry is not a choice between rival products. Microsoft 365 Copilot is the assistant inside the Office apps you use daily. Microsoft Fabric is the analytics platform where company data is stored, shaped and reported. Microsoft Foundry, formerly Azure AI Foundry, is the Azure platform where developers build their own agents and AI apps.

The confusion comes mostly from names. Azure AI Studio became Azure AI Foundry and is now Microsoft Foundry. Azure AI Services are now Foundry Tools. Copilot exists as a chat included with eligible Microsoft 365 licenses, a paid work version, a Copilot inside Fabric and a maker tool called Copilot Studio.

## What is the difference between Copilot, Fabric and Foundry?

Each product sits on a different layer. Copilot is for using AI in daily work. Fabric is for data and analytics. Foundry is for building AI.

| | Microsoft 365 Copilot | Microsoft Fabric | Microsoft Foundry |
|---|---|---|---|
| What it is | AI assistant in Microsoft 365 apps | SaaS analytics platform | Platform to build agents, models and apps |
| Typical user | Every knowledge worker | Analysts, data engineers, report authors | Developers and AI engineers |
| Where you work | Word, Excel, PowerPoint, Outlook, Teams, Copilot Chat | Fabric portal in the browser, Power BI | Foundry portal, SDKs, your own code |
| Data it uses | Microsoft Graph: files, emails, chats, meetings | OneLake, one data lake per tenant | Whatever you connect to your app or agent |
| AI inside | The product itself | Copilot in Fabric | More than 10,000 models from Microsoft, OpenAI, Anthropic, Meta and others |
| Needs an Azure subscription | No | No | Yes, it runs as an Azure resource |

My rule of thumb: if you consume answers, you are in Copilot. If you prepare the numbers others rely on, you are in Fabric. If you write code that calls a model, you are in Foundry.

## What does Microsoft 365 Copilot do with your work data?

Microsoft 365 Copilot grounds its answers in your organizational data through Microsoft Graph, which covers documents, emails, calendar, chats, meetings and contacts. It combines that content with your working context, such as the meeting you are in or last week's chat.

Two rules matter most. First, Copilot only surfaces organizational data that the user has at least view permissions for. Second, prompts, responses and data accessed through Microsoft Graph aren't used to train foundation models.

Not every Copilot reaches your work data. Microsoft distinguishes between Copilot Chat (Basic), which is included with eligible Microsoft 365 licenses and primarily uses web data, and Microsoft 365 Copilot (Premium), which uses both web and organizational data and pulls it in automatically. Basic users can still upload a file with the prompt or work with content open in Teams and Outlook. The Microsoft 365 Copilot Chat app is now called Microsoft Copilot Chat.

My recommendation: before rolling out the Premium license, run an oversharing review. Copilot exposes permission problems you already had.

## What is Microsoft Fabric and where does Copilot in Fabric fit?

Microsoft Fabric is an analytics platform delivered as software as a service that covers data ingestion, transformation, real-time processing, analytics and reporting. All workloads store and read data in OneLake, so a sales number in one report matches the same number in another.

Fabric bundles Power BI, Data Factory, Data Engineering, Data Science, Data Warehouse, Real-Time Intelligence, databases, industry solutions and Fabric IQ (preview). Governance and discovery are centralized in the OneLake catalog, and Microsoft Purview adds information protection, data loss prevention and audit for supported Fabric data. Microsoft states plainly that you don't need an Azure account to use Fabric. For a longer introduction, see [What is Microsoft Fabric?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/).

[Copilot in Fabric](https://www.m365.fm/entity/copilot-in-fabric/) is not a separate product. It is Copilot applied to data work in each workload:

- **Data Factory:** generates code to transform data and explains complex steps.
- **Notebooks:** code completion, notebook-wide assistance and a Fix with Copilot feature (preview) for failed cells and Spark jobs.
- **Data Warehouse:** natural language to SQL, code completion and quick actions.
- **Power BI:** creates report pages, summarizes a page and generates synonyms for Q&A.
- **Real-Time Intelligence:** translates questions into KQL queries.

## What are the limits of Copilot in Fabric?

Copilot in Fabric requires a paid capacity and shares it with your other workloads. It is enabled by default for tenants with paid Fabric capacities F2 or higher, or a P SKU in supported regions.

The limits that catch teams:

1. The underlying Azure OpenAI service isn't available on trial SKUs, so a Fabric trial can't test Copilot.
2. Copilot consumes your Fabric capacity. Heavy use can lead to throttling of refreshes and other Fabric operations.
3. Several Copilot experiences are still in preview and can change.

If business users should ask Fabric data questions from Microsoft 365 Copilot, the bridge is a Fabric data agent. The setup is described in [Connect Microsoft 365 Copilot to a Fabric data agent](https://www.m365.fm/community/u/mirko-p/blog/connect-microsoft-365-copilot-to-fabric-data-agent/).

## When do you need Microsoft Foundry instead of Copilot?

You need Microsoft Foundry when no finished product covers the job and a developer has to build an agent or AI app, for example a support agent that answers from internal manuals and writes into your ticket system.

Foundry unifies agents, models and tools under one Azure resource with projects. Foundry Agent Service lets you build declarative prompt agents in the portal or SDK, or deploy hosted agents that run your own code with a managed endpoint, scaling, identity and observability. Its enterprise controls include Microsoft Entra identity, role-based access control, content filters, network isolation and Azure Policy. For observability, it adds tracing, evaluation and monitoring dashboards (preview).

Teams coming from Azure OpenAI can upgrade their resource to a Foundry resource and keep the endpoint, API keys and existing state. If you want to try it, start with [your first agent in the Foundry portal](https://www.m365.fm/community/u/mirko-p/blog/microsoft-foundry-portal-first-agent-step-by-step/).

Between Copilot and Foundry sits Copilot Studio, a graphical, low-code studio for building and managing agents and workflows that work in Teams, Microsoft Copilot, websites and other channels. It is often the faster answer when a business team wants a custom agent.

## Copilot, Fabric or Foundry: which should you start with?

Start where your work already happens. For most people that is Microsoft 365 Copilot.

| If your day is mostly... | Start with | Next step |
|---|---|---|
| Documents, email, meetings | Microsoft 365 Copilot | Copilot Studio for simple agents |
| Reports, spreadsheets, data models | Fabric and Power BI | Copilot in Fabric, data agents |
| Code, APIs, integrations | Microsoft Foundry | Foundry Agent Service, evaluations |

My recommendation: don't learn the three as competitors. Follow one number through the stack. It lands in Fabric, an analyst builds the report with Copilot in Fabric, a manager asks Microsoft 365 Copilot about it, and a developer uses Foundry only for the gap the standard tools leave.

## Sources

- https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
- https://learn.microsoft.com/en-us/copilot/overview
- https://learn.microsoft.com/en-us/fabric/fundamentals/microsoft-fabric-overview
- https://learn.microsoft.com/en-us/fabric/fundamentals/copilot-fabric-overview
- https://learn.microsoft.com/en-us/azure/ai-foundry/what-is-azure-ai-foundry
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio
