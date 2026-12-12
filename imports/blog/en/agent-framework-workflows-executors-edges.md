---
title: "Agent Framework Workflows: Executors, Edges and Checkpoints"
summary: "Agent Framework workflows are typed graphs: executors do the work, edges route messages, supersteps sync parallel steps and checkpoints let runs resume."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [microsoft-agent-framework, multi-agent-architecture, ai-agent, agent-harness, semantic-kernel]
video: LLxvoiKP3XA
video_title: "AI Agents Architecture   The Secret Architecture That Makes AI Agents Actually Work"
video_date: 2026-10-21
keypoints:
  - "A workflow in Microsoft Agent Framework is a directed graph of executors connected by edges that coordinates invocation, message routing and event streaming."
  - "An executor is a processing unit that receives typed messages and produces messages or outputs. It can be custom code or an AI agent."
  - "Edges come in five types: direct, conditional, switch-case, fan-out (multi-selection) and fan-in."
  - "Workflows run in supersteps: executors in one superstep run concurrently, and the next superstep starts only after all of them finish."
  - "Workflow builders validate the graph before execution, including type compatibility, reachability from the start executor and duplicate edges."
  - "Checkpoints are created at the end of each superstep and store executor state, pending messages, pending requests and shared state."
  - "Graph-based workflows and checkpointing are part of the stable Agent Framework 1.0 release for .NET and Python, announced on April 3, 2026."
faq:
  - q: "Can a workflow mix AI agents and normal code?"
    a: "Yes. Microsoft Learn describes executors as either custom logic components or AI agents that use LLMs to generate responses. A common design is to let an agent draft or classify, then pass its typed result to plain code executors that validate it and call the target system."
  - q: "Where should I store checkpoints in production?"
    a: "Microsoft Learn lists three providers: in-memory for tests and demos, file storage for single-machine workflows, and Azure Cosmos DB for production and distributed workflows. All three implement the same CheckpointStorage protocol, so you can swap them without changing workflow or executor code."
  - q: "Can I reuse one workflow instance for many requests?"
    a: "Microsoft advises against it because it can lead to unintended state sharing. Create a new workflow instance from the builder for each task or request. Stateful executors that are shared across runs must implement IResettableExecutor in C#, so the runtime can clear stale state between runs."
  - q: "Are checkpoints safe to load from anywhere?"
    a: "No. Microsoft Learn calls checkpoint storage a trust boundary and says never to load checkpoints from untrusted or potentially tampered sources. The Python file, Cosmos DB and Foundry checkpoint stores use pickle with a restricted unpickler by default, so treat the storage location like any other sensitive data store."
  - q: "Does a workflow pause on its own for user input?"
    a: "Only where you design it to. Approval-required tools pause the workflow and emit a request event, and handoff orchestrations return control to the user by default. Sequential, concurrent and group chat orchestrations need a RequestPort for free-form input."
---

Microsoft Agent Framework workflows are typed graphs that make multi-step AI agent processes predictable. Executors do the work, edges decide which message goes where, supersteps synchronize parallel branches, and checkpoints let a run survive a crash or a human pause. The model reasons inside an executor; the graph decides what happens next.

## What are Agent Framework workflows?

A workflow is a directed graph of executors and edges. Microsoft Learn says a workflow "ties executors and edges together into a directed graph and manages execution" and that it "coordinates executor invocation, message routing, and event streaming."

| Building block | What it does |
|---|---|
| Executor | Does the work on typed messages (code or AI agent) |
| Edge | Routes messages between executors |
| Workflow builder | Builds and validates the graph before the run |
| Superstep | One synchronized round of concurrent executors |
| Checkpoint | Saved state after each superstep, used to resume |
| Request and response | Pauses for human input or approval |

## When should you use a workflow instead of an agent?

Microsoft positions workflows next to agents, not instead of them. The framework overview recommends an agent when a task is open-ended or conversational, and a workflow when the process has well-defined steps, needs explicit control over execution order, or several agents and functions must coordinate. It also says: "If you can write a function to handle the task, do that instead of using an AI agent."

| Need | Agent | Workflow |
|---|---|---|
| Open-ended or conversational task | Yes | No |
| Autonomous tool use and planning | Yes | Inside an agent executor |
| Fixed order of steps | No | Yes |
| Several agents or functions coordinate | No | Yes |
| Resume after a crash or a long approval | Limited | Checkpoints |
| Type-checked routing between steps | No | Yes |

Microsoft declared graph-based workflows and checkpointing stable in the Agent Framework 1.0 release for .NET and Python on April 3, 2026.

## What is an executor in Agent Framework?

An executor is the unit of work in a workflow. Microsoft Learn defines executors as "autonomous processing units that receive typed messages, perform operations, and can produce output messages or events." Each executor has a unique ID and handles specific message types.

An executor can be plain code or an AI agent. In C# you derive from `Executor` and mark handlers with `[MessageHandler]`; in Python you subclass `Executor` and use `@handler` with type annotations. Executors send messages to connected executors with `send_message` (Python) or `SendMessageAsync` (C#) and produce workflow results with `yield_output` or `YieldOutputAsync`.

Types are enforced. In C#, the workflow validates sent messages and outputs against the declared types and throws an `InvalidOperationException` when an executor uses an undeclared type. A step can only hand over what it promised.

My rule of thumb: let an agent executor produce one typed result, such as a classification or a draft, and let code executors do the checks and the writes.

## How do edges route messages between executors?

Edges connect the output of one executor to the input of another. Agent Framework has five edge types:

- **Direct**: one-to-one, for linear pipelines.
- **Conditional**: a condition decides whether the message flows, for if/else routing.
- **Switch-case**: routes to one of several executors based on conditions.
- **Multi-selection (fan-out)**: one executor sends to several targets for parallel work.
- **Fan-in**: several executors send to one target for aggregation.

Conditions run at runtime, and the documented examples check the message type before they read its properties. In Python switch-case routing, the default target runs only when every case returns false, and a predicate that raises an exception fails the workflow instead of silently routing to the default. An error you can see beats a wrong branch you can't.

## How does a workflow run step by step?

Workflows use a modified Pregel model, which Microsoft describes as a Bulk Synchronous Parallel approach with superstep-based processing. In each superstep, the runtime collects pending messages, routes them along the edges, runs the target executors concurrently and waits at a synchronization barrier before the next superstep starts.

The barrier has a side effect: one slow executor on a fan-out branch holds back the next superstep. Measure slow calls, such as large document retrieval, before you add more parallel work.

Every run also streams events, such as executor invoked, completed and failed, superstep started and completed, and request info. Executors can also emit custom events for progress or metrics, which feeds [agent observability](https://www.m365.fm/entity/agent-observability/).

## What does the workflow builder validate before a run?

Workflow builders validate the graph before execution. According to Microsoft Learn, the checks depend on the SDK and the type metadata, and cover:

- **Type compatibility** between connected executors, where metadata is available.
- **Graph connectivity**, meaning every registered executor is reachable from the start executor.
- **Executor binding**, meaning required registrations are present.
- **Edge validation**, catching invalid connections and duplicate edges.

A successful build doesn't guarantee that every message delivery succeeds at run time, and it doesn't prove that your conditions pick the right branch. Test those with real inputs, as described in [how to test AI agents in a repeatable way](https://www.m365.fm/community/u/mirko-p/blog/test-ai-agents-repeatable-way/).

## How do checkpoints and human approval work in Agent Framework workflows?

Checkpoints are created at the end of each superstep, after all of its executors have finished. They store the state of all executors, pending messages for the next superstep, pending requests and responses, and shared state. You can resume on the same workflow instance or rehydrate a new instance, as long as it keeps the same topology and executor identities.

Human input uses the same mechanism. In C#, an executor sends a message to a `RequestPort`, which emits a `RequestInfoEvent`; in Python, an executor calls `ctx.request_info()`. The response is routed back to the executor that asked. When an agent calls a tool that requires approval, the workflow pauses and emits a request event. Pending requests are saved in the checkpoint and re-emitted after a restore, so an approval can wait without blocking a process in memory.

For the policy side of approvals, see [Copilot Studio agent guardrails for tool actions](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-guardrails-tool-actions/) and the broader view of the runtime in [what an AI agent harness is](https://www.m365.fm/community/u/mirko-p/blog/ai-agent-harness-what-it-is-microsoft/).

## What are common pitfalls with Agent Framework workflows?

- **Reused workflow instances share state.** Microsoft recommends a new instance from the builder for each task or request.
- **Executor state isn't saved by default.** An executor must override `OnCheckpointingAsync` (.NET) or implement `on_checkpoint_save` (Python) for its own state to persist.
- **Unstable agent IDs break restores.** In .NET, give each agent a stable `ChatClientAgentOptions.Id`, and never use user IDs, personal data or secrets as agent IDs.
- **Checkpoint storage is a trust boundary.** Never load checkpoints from untrusted sources.

My recommendation: mark every node that writes to an external system. Put a validation executor in front of it and, where the risk justifies it, an approval request.

## Sources

- [Microsoft Agent Framework workflows (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/workflows/workflows)
- [Executors (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/concepts/workflows/executors)
- [Edges (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/concepts/workflows/edges)
- [Events (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/concepts/workflows/events)
- [State management (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/concepts/workflows/state)
- [Checkpoints (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/workflows/checkpoints)
- [Human-in-the-loop (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/workflows/human-in-the-loop)
- [Microsoft Agent Framework overview (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/overview/agent-framework-overview)
- [Microsoft Agent Framework version 1.0 (Microsoft Dev Blogs)](https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/)
