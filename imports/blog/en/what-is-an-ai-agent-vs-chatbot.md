---
title: "What Is an AI Agent? How It Differs From a Chatbot"
summary: "What is an AI agent? A system that uses a language model to reason about a goal, picks tools to act, and keeps context. A chatbot only answers when asked."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [ai-agent, agentic-ai, large-language-model, mcp, microsoft-agent-framework, copilot-studio]
video: N2F-P36BbX4
video_title: "What is an AI Agent? (And Why It's Not a Chatbot)"
video_date: 2026-10-20
keypoints:
  - "An AI agent uses a large language model to reason about a request, decides the next step, and acts through tools such as APIs, connectors or MCP servers."
  - "A chatbot answers what it is asked. An agent works toward a goal and can change things in other systems, for example by sending an email or updating a record."
  - "Three parts make an agent: a model that reasons, tools that act, and memory or session state that keeps context between steps."
  - "Microsoft Copilot Studio defines an agent as an AI assistant that follows instructions, draws on connected knowledge and uses tools to take action."
  - "Microsoft Agent Framework advises: if you can write a function to handle the task, do that instead of using an AI agent."
  - "Agents that act need governance: least-privilege permissions, an accountable owner, an inventory entry and human approval for consequential actions."
faq:
  - q: "Is ChatGPT or Microsoft 365 Copilot Chat an AI agent?"
    a: "The chat itself mostly answers questions, so it behaves like an assistant. It becomes agentic when it plans steps and calls tools that act for you. In Microsoft 365 Copilot, agents add knowledge and actions on top of Copilot, and some agents can take actions like sending emails or updating records."
  - q: "Can an AI agent work without anyone prompting it?"
    a: "Yes, if it has a trigger. Microsoft Learn describes custom engine agents that can trigger actions without direct user input, and Copilot Studio agents can be given their own account to work proactively. Declarative agents in Microsoft 365 Copilot rely on user-initiated interactions."
  - q: "Do AI agents remember previous conversations?"
    a: "Only if they are built to. Microsoft Agent Framework separates an agent session, which holds state for one conversation, from context providers, which supply memory across conversations. Without either, every request starts from scratch."
  - q: "Do I need to code to build an AI agent?"
    a: "No. Copilot Studio is a low-code studio for building agents and publishing them to Teams and Microsoft Copilot. Developers who need full control over models, tools and orchestration use Microsoft Agent Framework in .NET or Python, with Go in public preview."
  - q: "Are AI agents safe to give access to company data?"
    a: "They are as safe as the permissions you grant. Microsoft's Cloud Adoption Framework says agents should receive only the permissions their approved activities require and should respect delegated permissions when acting for users. Give each agent an owner and review its access periodically."
---

An AI agent is a software system that uses a large language model to reason about a goal, decide the next step and act through tools, while keeping context from earlier steps. A chatbot answers the question you typed. An agent works on the task you gave it, calls APIs or services to get it done and comes back with a result or a question.

The word "agent" is used loosely, and many chatbots simply get relabeled. The short test: if the software only replies, it's a chatbot. If it decides the steps itself and calls tools to get them done, for example to look up data or update a record, it's an agent. Below you'll find the building blocks, a side-by-side comparison and the rules Microsoft documents for when an agent is the right choice and when it isn't.

## What is an AI agent in simple terms?

In simple terms, an AI agent is software that uses a language model to decide what to do and tools to do it. The model reasons, tools carry out the steps, and session state or memory keeps track of what already happened.

Microsoft's own definitions line up with this. Copilot Studio describes an agent as "an AI assistant that handles conversations and completes tasks", one that follows instructions, draws on connected knowledge and uses tools to take action, "reasoning through a request and deciding the best next step." Microsoft Agent Framework describes agents as units that "use LLMs to process inputs, call tools and MCP servers, and generate responses."

In practice an agent runs a loop:

1. **Reason:** the model interprets what you need, not only what you typed.
2. **Plan:** it breaks the goal into steps, for example check the calendar, find a free slot, send the invite.
3. **Act:** it calls a tool for each step and reads the result.
4. **Check:** it decides whether the goal is met, needs another step or needs your input.

## What is the difference between an AI agent and a chatbot?

A chatbot is reactive and returns text. An AI agent is goal-driven and can change things in other systems.

| Question | Chatbot | AI agent |
|---|---|---|
| What starts it? | A user message | A user goal, or a trigger such as a new file or a schedule |
| What does it return? | An answer | A completed task, a result or a follow-up question |
| Who decides the steps? | The user, one message at a time, or a fixed script | The model, at runtime, within its instructions |
| Can it act in other systems? | No, or only through scripted paths | Yes, through tools, connectors, APIs and MCP servers |
| Memory | Often only the current chat | Session state plus optional long-term memory |
| Main risk | A wrong answer | A wrong action |

My rule of thumb: ask "what happens after the reply?" If nothing changes outside the chat window, you're usually looking at a chatbot or an assistant. If an email is sent, a record is updated or a file is created, you're looking at an agent.

## What are the building blocks of an AI agent?

Every agent combines a model, instructions, tools and state. Microsoft Agent Framework provides building blocks for each of these parts.

- **Model:** the large language model that reasons and generates responses. Agent Framework supports providers such as Microsoft Foundry, Azure OpenAI, OpenAI, Anthropic and Ollama.
- **Instructions:** who the agent is, what it should do and what it must not do.
- **Tools:** functions, APIs or external services the agent can call. The [Model Context Protocol (MCP)](https://www.m365.fm/entity/mcp/) connects agents to servers that expose tools, resources and prompts. Copilot Studio supports MCP tools and resources, and Agent Framework includes "MCP clients for tool integration."
- **Memory:** Agent Framework provides "an agent session for state management" and "context providers for agent memory." The session covers one conversation. Context providers carry facts and preferences across conversations.
- **Workflows:** when one agent isn't enough, workflows "connect agents and functions through explicit execution paths."

Microsoft 365 Copilot uses different words for the same idea: knowledge (instructions and data sources) and actions (actions, triggers and workflows), driven by an orchestrator and foundation models.

## When should you use an AI agent and when not?

Use an agent when the task is open-ended and needs judgment. Don't use one when a function or a fixed process does the job.

Microsoft Agent Framework puts it bluntly: "If you can write a function to handle the task, do that instead of using an AI agent." Its overview recommends an agent when the task is open-ended or conversational and needs autonomous tool use and planning, and a workflow when the process has well-defined steps and needs explicit control over execution order.

My recommendation: start with the most deterministic option that works. Put an agent in front only where inputs vary, for example free-text requests, messy documents or questions that span several systems. Let the agent call your existing flow or API as a tool, so the judgment sits in the agent and the risky step stays predictable.

## Which kinds of AI agents does Microsoft offer?

Microsoft offers low-code, Microsoft 365 and pro-code options. The choice usually follows who builds the agent.

| Option | Built by | What it is |
|---|---|---|
| Declarative agent in Microsoft 365 Copilot | Makers and IT | Copilot with custom instructions, knowledge and actions. Uses Copilot's orchestrator and models and relies on user-initiated interactions. |
| Copilot Studio agent | Makers, low code | A graphical, low-code studio to build and manage agents and workflows and publish them to Teams, Microsoft Copilot, websites and other channels. |
| Custom engine agent | Developers | Full choice of models and orchestration. Can trigger actions without direct user input. |
| Microsoft Agent Framework | Developers | Framework for agents and graph-based multi-agent workflows in .NET and Python, Go in public preview. Direct successor to Semantic Kernel and AutoGen. |
| Foundry Agent Service | Developers and platform teams | Managed platform in Microsoft Foundry to build, deploy and scale agents. Each agent can have a dedicated Microsoft Entra identity, with end-to-end tracing. |

The platform choice is covered in detail in [how to build AI agents in Microsoft 365: 3 ways compared](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-ai-agents-in-microsoft-365-three-ways-compared/).

## How do you govern AI agents safely?

Treat an agent like a new employee with system access: give it an identity, minimal rights, an owner and a supervisor for big decisions.

Microsoft's Cloud Adoption Framework says autonomous agents "should receive only the permissions their approved activities require" and that agents acting for users "should respect delegated permissions." It also asks that every agent be discoverable through an approved inventory with an accountable owner and a risk classification, and notes that agents making consequential business decisions "might require additional oversight and human approval."

The tooling exists. In Foundry Agent Service, each agent can have a dedicated Microsoft Entra identity. Agent Framework supports tool approval: when a function is marked as requiring approval, the run returns an approval request instead of calling it and only continues after a person approves or rejects the call. For tenant-wide identity and inventory, see [Agent 365 and Entra Agent ID explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/). Before rollout, [test AI agents in a repeatable way](https://www.m365.fm/community/u/mirko-p/blog/test-ai-agents-repeatable-way/) so you know how they behave with real phrasings.

My recommendation: start with one narrow agent that reads and prepares, and keep a human approval on anything that sends, deletes or pays.

## Sources

- https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio
- https://learn.microsoft.com/agent-framework/overview/
- https://learn.microsoft.com/en-us/agent-framework/agents/tools/tool-approval
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-mcp
- https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/agents-overview
- https://learn.microsoft.com/en-us/azure/foundry/agents/overview
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai-agents/governance-security-across-organization
