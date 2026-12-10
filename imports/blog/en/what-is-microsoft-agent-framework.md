---
title: "Microsoft Agent Framework: What It Is and When to Use It"
summary: "Microsoft Agent Framework is Microsoft's SDK for building AI agents and multi-agent workflows in .NET and Python, the successor to Semantic Kernel and AutoGen."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [microsoft-agent-framework, ai-agent, semantic-kernel, autogen, microsoft-foundry, hosted-agent]
video: lyrWkTbvx_M
video_title: "Microsoft Agent Framework: The Future of AI Agents Explained"
video_date: 2026-12-01
keypoints:
  - "Microsoft Agent Framework is Microsoft's development kit for building AI agents and multi-agent workflows in .NET and Python, with Go in public preview."
  - "Microsoft Learn calls Agent Framework the direct successor to Semantic Kernel and AutoGen, created by the same teams."
  - "Version 1.0 for .NET and Python was announced on April 3, 2026, with stable workflows, checkpointing, MCP support and declarative YAML agents."
  - "Agents handle open-ended tasks with tools. Workflows connect agents and functions through explicit execution paths."
  - "Built-in orchestration patterns are sequential, concurrent, handoff, group chat and magentic, with tool approval for human review."
  - "Agent Framework is the code layer. Microsoft Foundry can host the result as a hosted agent with a managed endpoint and its own Entra identity."
faq:
  - q: "Do I need Azure to use Microsoft Agent Framework?"
    a: "No. The 1.0 release ships connectors for Microsoft Foundry, Azure OpenAI, OpenAI, Anthropic Claude, Amazon Bedrock, Google Gemini and Ollama. Azure matters when you want Microsoft Foundry to host the agent with a managed endpoint, automatic scaling and a dedicated Entra identity."
  - q: "What does Microsoft Agent Framework cost?"
    a: "You install the framework as packages from NuGet, PyPI or Go modules. The running costs come from what your agents call: model inference, tools, storage and hosting. Check the pricing of each model provider and hosting service you use."
  - q: "Can Microsoft Agent Framework agents use MCP servers?"
    a: "Yes. Microsoft Learn says agents can call tools and MCP servers, and the framework provides MCP clients for tool integration. Microsoft also states that third-party servers are used at your own risk, so review what data each server receives."
  - q: "How do I move from Semantic Kernel to Agent Framework?"
    a: "Microsoft Learn has migration guides for Semantic Kernel and AutoGen. Agents are created directly from a chat client without a Kernel instance, functions are registered as tools without plugin classes, and the agent creates the session instead of the caller creating a thread."
  - q: "Can I publish an Agent Framework agent to Microsoft 365 Copilot and Teams?"
    a: "Yes, through Microsoft Foundry. Host the agent as a Foundry hosted agent, then publish it from the Foundry portal. You need the Foundry User role, and publishing to everyone in your organization requires approval by a Microsoft 365 admin."
---

Microsoft Agent Framework is Microsoft's development kit for building AI agents and multi-agent workflows in .NET and Python, with Go in public preview. It is the successor to Semantic Kernel and AutoGen, and version 1.0 for .NET and Python shipped on April 3, 2026. Developers get two building blocks: agents that reason and call tools, and workflows that coordinate agents and functions in explicit, repeatable steps.

Use it when you write the agent in code and need control over models, tools and orchestration. If a Copilot Studio agent or a no-code Foundry prompt agent can do the job, you probably don't need it. Microsoft Foundry can host the finished agent and publish it to Microsoft 365 Copilot and Teams.

## What is Microsoft Agent Framework used for?

Agent Framework is for agents written in code that need full control over models, tools, memory and orchestration. Typical cases are custom business agents, multi-step processes with several specialist agents, and agents that call your own APIs.

An **AI agent** is a program that uses a large language model to interpret a request, decide on steps and call tools to carry them out. A chatbot answers. An agent acts. Microsoft Learn describes Agent Framework agents as components that "use LLMs to process inputs, call tools and MCP servers, and generate responses."

The framework is model-agnostic. The 1.0 release ships first-party connectors for Microsoft Foundry, Azure OpenAI, OpenAI, Anthropic Claude, Amazon Bedrock, Google Gemini and Ollama, so the same agent logic can switch providers through configuration.

## Is Microsoft Agent Framework the successor to Semantic Kernel and AutoGen?

Yes. Microsoft Learn calls it "the direct successor, created by the same teams" and "the next generation of both Semantic Kernel and AutoGen."

It takes AutoGen's simple abstractions for single- and multi-agent patterns and combines them with Semantic Kernel's enterprise features: session-based state management, type safety, filters, telemetry and broad model support. Microsoft publishes migration guides for both. The concepts carry over, but the code changes: agents no longer depend on a `Kernel` instance, functions become tools without plugin classes, and the agent creates the session. The Python package is `agent-framework`; the .NET namespace is `Microsoft.Agents.AI`.

## What are the building blocks of Microsoft Agent Framework?

Four concepts cover most of the framework: agents, tools, memory and workflows.

- **Agents** get a name, instructions, a model client and tools. The Learn overview also lists a **Harness Agent**, an opinionated agent for long, multi-step tasks with planning and todo tracking, context compaction, file access, memory and tool approval.
- **Tools** are the agent's hands: your own functions, hosted tools or MCP servers. The Model Context Protocol (MCP) is an open standard for connecting agents to external tools and data.
- **Memory** has two levels. An agent session holds state for one conversation. Context providers add agent memory.
- **Workflows** are "functional and graph-based workflows that connect agents and functions through explicit execution paths." The 1.0 announcement calls the workflow engine stable and says checkpointing and hydration let long-running processes survive interruptions.

Middleware intercepts agent actions, for example to log or block a tool call. The 1.0 release also adds declarative agents: instructions, tools, memory and orchestration defined in version-controlled YAML files. DevUI, a browser-based local debugger that shows message flows and tool calls, is still a preview feature.

## Agents or workflows: which one do you need?

Use an agent for open-ended tasks and a workflow for processes with known steps. Microsoft's own advice goes one step further: "If you can write a function to handle the task, do that instead of using an AI agent."

| Situation | Best fit |
|---|---|
| Open-ended or conversational task | Agent |
| Autonomous tool use and planning | Agent |
| Well-defined steps in a fixed order | Workflow (sequential) |
| Independent checks on the same input | Workflow (concurrent) |
| Case that moves between specialists | Workflow (handoff) |
| Several agents debating one problem | Workflow (group chat) |
| A manager agent that plans and delegates | Workflow (magentic) |
| Deterministic logic with no judgment | A plain function, no agent |

For risky actions, orchestrations support human-in-the-loop through tool approval and request info. Approval-required tools pause the workflow for human review before execution. The [multi-agent orchestrator guide](https://www.m365.fm/community/u/mirko-p/blog/build-a-multi-agent-orchestrator-with-microsoft-foundry/) shows how to pick a pattern step by step.

My rule of thumb: start with one agent and two or three tools. Add a workflow only when you can write the steps down on paper.

## How does Microsoft Agent Framework fit with Foundry and Copilot Studio?

Agent Framework is where you write the agent. [Microsoft Foundry](https://www.m365.fm/entity/microsoft-foundry/) is where it can run, and Copilot Studio is the low-code alternative.

Foundry runs Agent Framework code as a [hosted agent](https://www.m365.fm/entity/hosted-agent/). You ship a container image or a zip file, and Foundry provides a managed endpoint, automatic scaling, a dedicated Microsoft Entra identity, session-level state persistence and end-to-end observability. The hosting integration means you don't implement the hosting protocol yourself. From the Foundry portal you can then publish the agent to Microsoft 365 Copilot and Teams. Organization-wide publishing needs a Microsoft 365 admin's approval.

| Option | Who builds | Best for |
|---|---|---|
| Microsoft Agent Framework | Developers in .NET, Python or Go | Custom logic, multi-agent workflows, any model provider |
| Foundry prompt agents | Developers and makers in the portal | Instructions plus model plus tools, no code |
| Copilot Studio | Makers, low code | Business agents with connectors and Teams publishing |

For a wider comparison including Agent Builder and the Microsoft 365 Agents SDK, see [How to Build AI Agents in Microsoft 365: 3 Ways Compared](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-ai-agents-in-microsoft-365-three-ways-compared/). For agent-to-agent calls across platforms, read [What Is the A2A Protocol?](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-a2a-protocol-agent2agent-explained/).

My recommendation: if a Copilot Studio agent or a Foundry prompt agent can do the job, use it. Reach for Agent Framework when you need code-level control, a non-Microsoft model or a workflow those tools can't express.

## What are the limitations of Microsoft Agent Framework?

Three points come straight from Microsoft's documentation:

1. **Third-party systems are your risk.** Microsoft states that using third-party servers, agents, code or non-Azure Direct models is at your own risk, and that you manage whether data leaves your Azure compliance and geographic boundaries.
2. **Go is not on par.** Go is in public preview and requires Go 1.26 or later. Declarative agents, CodeAct and functional workflows aren't implemented there.
3. **Configuration isn't loaded for you.** Agent Framework doesn't automatically load `.env` files. Call `load_dotenv()` or set environment variables yourself.

Responsible AI is also on you: Microsoft expects you to test your application and add your own mitigations such as metaprompts and content filters.

## Sources

- [Microsoft Agent Framework overview (Microsoft Learn)](https://learn.microsoft.com/agent-framework/overview/)
- [Microsoft Agent Framework 1.0 (Microsoft devblogs)](https://devblogs.microsoft.com/agent-framework/?p=5212)
- [Agent Framework orchestrations (Microsoft Learn)](https://learn.microsoft.com/agent-framework/workflows/orchestrations)
- [Semantic Kernel to Agent Framework migration guide (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-semantic-kernel/)
- [AutoGen to Agent Framework migration guide (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-autogen/)
- [Microsoft Foundry Agent Service overview (Microsoft Learn)](https://learn.microsoft.com/azure/foundry/agents/overview)
- [Publish agents to Microsoft 365 Copilot and Teams (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/publish-copilot)
