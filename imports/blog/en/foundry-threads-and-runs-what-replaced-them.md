---
title: "Foundry Threads and Runs: What Replaced Them and What Changed"
summary: "Foundry threads and runs are the classic agent API. Conversations and responses replace them, and Agents (classic) retire on March 31, 2027."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [foundry-agent-service, agent-threads, agent-runs, agent-run-steps, microsoft-foundry, agent-observability]
video: WIX-kSDjXN4
video_title: "How Azure AI Foundry Threads Make Your AI Enterprise Ready"
video_date: 2026-10-27
keypoints:
  - "Threads and runs belong to Agents (classic) in Foundry Agent Service, which Microsoft deprecated and will retire on March 31, 2027."
  - "In the new API, threads became conversations, messages became items, runs became responses and classic agents became versioned agents."
  - "A conversation stores items, including messages, tool call items and tool output items, while a classic thread stored only messages."
  - "In the basic setup, conversations and responses are deleted after 60 days. In the standard setup, you can change the TTL of your own Azure Cosmos DB container."
  - "Microsoft's migration tool converts code, not data. Existing threads, runs and messages are not migrated to the new format."
  - "Tracing records inputs, outputs, tool calls and token usage in Application Insights, which is where the audit trail lives now."
faq:
  - q: "Can I still create threads in Microsoft Foundry today?"
    a: "Yes, through the classic API, but Microsoft marks Agents (classic) as deprecated with retirement on March 31, 2027. New projects should start with conversations and responses. In the Python SDK, create_agent() was already removed in azure-ai-projects 2.0.0."
  - q: "Do my old threads move to conversations when I migrate?"
    a: "No. The migration guide says the tool migrates code constructs such as agent definitions, thread creation and run creation, but not state data like past threads, runs or messages. Historical data stays reachable through the previous API until it is deprecated, so export anything you must keep before the retirement date."
  - q: "Is there still a run status like queued or requires_action?"
    a: "Classic runs were polled through statuses such as queued, in_progress, requires_action, completed, failed, cancelled and expired. In the new API, responses.create() returns output items in one call, and the caller handles tool call loops explicitly instead of reacting to requires_action."
  - q: "What happens if a conversation gets longer than the model's context window?"
    a: "Microsoft Learn says the model automatically truncates the input context. The conversation itself is not truncated, only a subset of it is used to generate the response. The full history stays stored until its retention period ends."
  - q: "Can I stop Foundry from storing responses at all?"
    a: "Yes. If you set store to false, the service does not persist the response. Your application then has to carry the context forward itself by passing previous output items as input to the next request. Learn names zero-data-retention environments as one use case."
---

Foundry threads and runs are the object model of Agents (classic) in Foundry Agent Service, and Microsoft has replaced them. Threads became conversations, runs became responses and messages became items. Agents (classic) are deprecated and retire on March 31, 2027, so new code should use conversations and the Responses API. The audit idea behind threads still holds under new names.

Older tutorials and videos, including mine, still show threads, runs and run steps. The concept they teach is sound: an agent should leave a record of what it was asked, what it did and what it answered. This article maps the old terms to the current ones and shows where that record lives today.

## What replaced threads and runs in Microsoft Foundry?

Conversations replace threads, and responses replace runs. Microsoft's migration guide states the mapping directly and adds that assistants and classic agents became the new agents, which you create as versions with `create_version()`. Messages became items because a conversation now holds a stream of items, not just messages.

| Classic concept | Current concept | What changes in practice |
|---|---|---|
| Thread | Conversation | Durable object with a unique ID, reusable across sessions |
| Message | Item (`type: message`) | Items also include tool calls and tool outputs |
| Run | Response | One call returns output items, no status polling |
| Run steps | Tool call and tool output items, plus traces | My own mapping, not named in the migration guide; see below |
| Assistant / classic agent | Agent version | Named and versioned; Learn's example returns the ID `code-agent:1` |

The classic Learn page for threads still carries the notice: "Agents (classic) are now deprecated and will be retired on March 31, 2027." The new runtime components page mentions threads only as "the older thread-based pattern, where state was tightly coupled to thread objects."

## What were threads and runs in Azure AI Foundry?

A thread was a conversation session between an agent and a user. It stored messages, handled truncation to fit the model's context and accepted up to 100,000 messages. Threads persisted until someone deleted them explicitly, and in the standard setup they were stored in your own Azure Cosmos DB account.

A run invoked the agent on the thread. Your code polled the run status, which moved through `queued`, `in_progress`, `requires_action`, `completed`, `failed`, `cancelled` or `expired`. `requires_action` meant the agent was waiting for function call results.

## How do conversations differ from threads?

A conversation stores items, not just messages. Learn lists message items, tool call items (records of tool invocations the agent attempted), tool output items (for example, retrieval results) and output items.

That is the main gain for auditing. In the classic model, the thread held the dialogue and the run steps held what happened in between. In the current model, the conversation itself records the tool calls and their outputs next to the messages, so the next turn and the reviewer see the same context.

Two more differences matter:

- **Context handling.** If a conversation exceeds the model's context size, the model truncates the input. Learn is explicit: "The conversation itself is not truncated, but only a subset of it is used to generate the response."
- **Retention.** Classic threads persisted until deleted. Current conversations have a retention period (next section).

## How long does Foundry keep conversation history now?

In the basic setup, Foundry stores conversations, items and responses in Microsoft-managed Azure Cosmos DB for 60 days and then deletes them. Requests for expired conversations return `404`.

In the standard setup, conversation data sits in the `run-state-v1` container of your own Azure Cosmos DB account. The default TTL is 60 days, and because you own the resource, you can change it. Learn warns that deleted conversation data can't be recovered.

If you set `store` to `false` on a response, the service does not persist it. Your application then passes previous output items as input to the next request.

My rule of thumb: if compliance needs the agent's history beyond 60 days, decide this before go-live. Either use the standard setup and set the TTL yourself, or copy the history into your own store. Don't rely on the default.

## Where do run steps live in the new Foundry API?

The migration guide doesn't name a direct replacement for run steps. My own mapping, not an official one: the step-by-step record now comes from two places, the tool call and tool output items in the conversation, and agent tracing.

Foundry tracing captures user inputs and agent outputs, tool calls and results, token consumption and duration. Traces are stored in Azure Monitor Application Insights and follow OpenTelemetry semantic conventions, with spans such as `invoke_agent` and `execute_tool`. Tracing is generally available for prompt, hosted and external agents; workflow agents are in preview. Retention follows your Application Insights configuration, not the 60-day conversation rule. The setup steps are in [how to trace Foundry agents in Application Insights](https://www.m365.fm/community/u/mirko-p/blog/trace-foundry-agents-application-insights-tokens-latency/).

My recommendation: treat traces as your run-step log and lock them down like production logs. Learn notes that traces can contain user inputs, model outputs and tool arguments, so apply the same access controls and redaction you use elsewhere.

## How do you migrate code from threads to conversations?

Replace thread creation with `conversations.create()`, message creation with conversation items, and the run polling loop with one `responses.create()` call that references the agent. Conversations and responses run on the OpenAI client you get from the project client (`get_openai_client()` in Python).

Microsoft lists four minimum steps:

1. Compare your tools with the availability table. Azure Functions, Connected Agents (A2A tool recommended instead) and Deep Research (Deep Research model with Web Search tool recommended instead) are not available in the new agents.
2. Migrate the agent definition with `create_version()`.
3. Replace threads with conversations and runs with responses.
4. Verify state, tool calls, outputs and error handling.

The guide installs at least `azure-ai-projects` 2.3.0 for Python, `@azure/ai-projects` 2.8.0 for JavaScript and `com.azure:azure-ai-agents` 2.2.0 for Java; for .NET it names the `Azure.AI.Projects` package without a version. A migration tool on GitHub (aka.ms/agent/migrate/tool) converts code constructs such as agent definitions, thread, message and run creation, but it doesn't migrate past threads, runs or messages. Historical data stays reachable through the previous API until it's deprecated.

## What does this mean for an enterprise audit trail?

The audit trail now has three parts: versioned agent definitions, conversations with items, and traces in Application Insights. Together they answer who asked, which agent version answered, which tools ran and with which results.

My recommendation: export classic threads you need for compliance before March 31, 2027, start new workloads on conversations, and connect tracing from day one. If you build your first agent in the new portal, follow [the step-by-step Foundry agent guide](https://www.m365.fm/community/u/mirko-p/blog/microsoft-foundry-portal-first-agent-step-by-step/). More on the service itself is on the [Foundry Agent Service](https://www.m365.fm/entity/foundry-agent-service/) entity page.

## Sources

- [Migrate to the new Foundry Agent Service (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate)
- [Foundry Agent Service runtime components (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/runtime-components)
- [Threads, runs, and messages in Foundry Agent Service, classic (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry-classic/agents/concepts/threads-runs-messages)
- [Agent tracing overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/observability/concepts/trace-agent-concept)
- [Foundry Agent Service overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/agents/overview)
