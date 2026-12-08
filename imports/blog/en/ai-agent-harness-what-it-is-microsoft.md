---
title: "AI Agent Harness: What It Is and Why Prompts Aren't Enough"
summary: "An AI agent harness is the runtime that turns a model into an agent: it runs tool calls, manages context, enforces approvals and keeps long tasks moving."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [agent-harness, microsoft-agent-framework, copilot-studio, hosted-agent, prompt-engineering, context-engineering, agent-loop]
video: iyXoeAVWfMM
video_title: "Why Prompt Engineering is Dead: The AI Agent Harness"
video_date: 2026-10-20
keypoints:
  - "Microsoft Learn defines an agent harness as the runtime scaffolding that turns a language model into an agent that can perform work."
  - "A harness drives model and tool calls, manages conversation state and context, applies approval policies and keeps multistep tasks progressing."
  - "Microsoft Agent Framework ships a Harness Agent for .NET, Python and Go with todo tracking, compaction, file memory, tool approval and observability."
  - "In Agent Framework, Python's create_harness_agent is released, while background agents, file access and looping remain experimental."
  - "Copilot Studio offers three harnesses: the Microsoft Copilot harness, the Customer Conversation harness and the standard harness."
  - "In Copilot Studio, the harness you choose affects how an agent reasons, what it can do out of the box and how it's billed."
faq:
  - q: "Is prompt engineering really dead?"
    a: "No. Instructions still matter, and every harness passes them to the model. What changed is that a good prompt alone can't fix context overflow, missing tools or unsafe actions on long tasks. Those problems are solved in the harness, so treat the prompt as one input of the system, not the whole system."
  - q: "Do I need to code my own harness?"
    a: "Usually not. Copilot Studio gives you a managed harness that you pick per agent, and Agent Framework gives developers a ready Harness Agent they can configure. Build your own only when you need runtime behavior neither offers, and then host it, for example as a Foundry hosted agent."
  - q: "Can I run an Agent Framework harness agent in Microsoft Foundry?"
    a: "Yes. Foundry hosted agents run your own code as a container, and Microsoft Learn names Agent Framework, LangGraph, Semantic Kernel or custom code as options. Each deployed hosted agent gets its own Microsoft Entra agent identity and runs in a per-session, VM-isolated sandbox. The hosted agents article points to configuration guidance that lists limitations for skill and harness agents, so read it before you deploy."
  - q: "Can I switch a Copilot Studio agent to another harness later?"
    a: "The Learn harness overview I checked doesn't say. Treat the harness as a design decision you make before building, because it changes capabilities, file handling, publishing options and billing. If you're unsure, prototype the core scenario on each candidate harness first."
---

An AI agent harness is the runtime layer around a language model that turns it into an agent that can do work: it runs the loop of model and tool calls, manages conversation state and context, enforces approval rules and keeps a multistep task moving. The model decides what to do next. The harness makes that decision executable, safe and repeatable.

That is why long agent tasks rarely fail because of the prompt wording. They fail because the context overflows, a tool is missing or nobody stopped a risky action. Those are harness problems.

## What is an AI agent harness?

Microsoft Learn defines an agent harness, sometimes called an AI harness, as "the runtime scaffolding that turns a language model into an agent that can perform work." A short way to remember it: agent = model + harness.

A model on its own only produces text from what it sees in one call. Everything else an agent needs lives in the harness:

- **The agent loop:** call the model, run the tool it asked for, feed the result back, repeat until the goal is met or a limit is hit.
- **Context management:** keep the conversation within the model's context window by trimming or summarizing older parts.
- **Tools:** functions, MCP servers, file access, code or shell execution.
- **Memory and state:** session history, todo lists and files that survive between turns.
- **Guardrails:** approval gates, limits on looping and observability.

## Why isn't a better prompt enough for agents?

A prompt controls what the model is told in one call. It can't control what happens across fifty calls. On long tasks, three things break regardless of wording.

First, history grows. Agent Framework's compaction documentation puts it plainly: every LLM call includes the full conversation history, and without compaction conversations eventually exceed the context window, cost more and get slower. Second, the model can't act without tools that something else executes. Third, an agent that can send emails or change files needs rules that hold even when the model misreads a request.

The industry shifted in steps: prompt engineering (what should I say to the model), context engineering (what should the model see) and now harness engineering (what system runs around the model). Each step keeps the previous one. Good instructions still matter; they're just one input.

## What does a harness contain in Microsoft Agent Framework?

Microsoft Agent Framework ships an opinionated, batteries-included Harness Agent for research, coding, data analysis and other long-running work. Learn says it composes existing Agent Framework building blocks rather than defining a separate runtime, in five layers: chat client, chat pipeline, agent and context providers, middleware and decorators, and the application UX.

| Harness capability | What it does | Default in Agent Framework |
|---|---|---|
| Todo tracking and plan/execute modes | Breaks work into steps and tracks progress | Enabled by default |
| Context compaction | Truncates, slides, collapses or summarizes older history | On when token limits or a custom strategy are supplied (.NET, Python) |
| Session file memory | Stores working files for the session | Enabled by default; shared file access is opt-in |
| Tool approval | Standing approvals and auto-approval rules | Enabled by default |
| Observability | OpenTelemetry tracing of agent activity | Enabled by default |
| Bounded looping | Re-invokes the agent based on evaluators or predicates | Optional |
| Background agents | Parallel delegation to named child agents | Optional (.NET, Python) |

You create one with `AsHarnessAgent` in .NET, `create_harness_agent` in Python or `harness.AgentConfig` in Go, and switch off parts you don't need, for example `disable_compaction` in Python. Learn marks `create_harness_agent` as released, while background agents, file access and looping remain experimental, and the compaction framework itself is experimental. Agent Framework for Go is in public preview. For the framework as a whole, see the [Microsoft Agent Framework entity](https://www.m365.fm/entity/microsoft-agent-framework/).

## How does a harness keep agents safe?

The harness is where safety rules become code. In Agent Framework, a tool marked as approval-required doesn't run until a person approves it: in Python you set `approval_mode="always_require"` on the tool, in .NET you wrap the function in `ApprovalRequiredAIFunction`. The agent run then ends with a request for input instead of a final answer, and your application collects the decision.

Learn adds a warning worth reading twice: standing approvals persist in the session and aren't bound to the tool instance that created them, so a replacement tool with the same name, including an MCP tool, can match a saved rule. Review saved rules when the tool set changes, and start a new session when an approval shouldn't carry forward.

My rule of thumb: require approval for every tool that sends, deletes or writes outside the agent's own sandbox, and log everything else. Pair this with input protection such as [Foundry guardrails and Prompt Shields](https://www.m365.fm/community/u/mirko-p/blog/foundry-guardrails-prompt-shields-block-prompt-injection/), and test behavior before release with a [repeatable agent test set](https://www.m365.fm/community/u/mirko-p/blog/test-ai-agents-repeatable-way/).

## Which agent harness should you use in Microsoft 365 and Azure?

Pick by who builds the agent and how much runtime control you need. Copilot Studio gives makers a managed harness; Agent Framework gives developers a configurable one; Foundry hosted agents run your own harness code on Microsoft-managed infrastructure.

In Copilot Studio, Learn calls the harness "the engine that carries out the work behind the scenes" and offers three:

| Copilot Studio harness | Best for | How it works |
|---|---|---|
| Microsoft Copilot harness | Complex, multi-step business processes | Reasons through a goal on its own, step by step, retries and finds alternative paths, creates and edits Word, Excel, PowerPoint and PDF files |
| Customer Conversation harness | Customer-facing, contact-center-style voice and chat | Multi-agent architecture with specialized sub-agents that can escalate to a human representative |
| Standard harness | Rule-based agents and structured conversations | Follows the topics and rules you define |

The choice affects billing too: Learn states that different harnesses use different pricing. Agents on the Microsoft Copilot and Customer Conversation harnesses use Copilot Credits; the standard harness has its own licensing page.

For pro-code teams, Foundry hosted agents accept Agent Framework, LangGraph, Semantic Kernel or custom code as a container. Each deployed hosted agent gets its own Microsoft Entra agent identity and runs in per-session, VM-isolated sandboxes. Compute is deprovisioned after an idle timeout you set between 2 and 240 minutes (15 by default), and session state is restored on resume. The broader comparison is in [how to build AI agents in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-ai-agents-in-microsoft-365-three-ways-compared/).

My recommendation: start with the managed harness that fits the scenario, and move to a custom harness only when you can name the runtime behavior you're missing.

## Sources

- [Agent Harness concepts (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/concepts/harness)
- [Microsoft Agent Framework overview (Microsoft Learn)](https://learn.microsoft.com/agent-framework/overview/)
- [Compaction in Agent Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/concepts/agents/conversations/compaction)
- [Tool approval in Agent Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/agents/tools/tool-approval)
- [Copilot Studio harnesses overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/harnesses-overview)
- [What is Copilot Studio? (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/fundamentals-what-is-copilot-studio)
- [Hosted agents in Foundry Agent Service (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents)
