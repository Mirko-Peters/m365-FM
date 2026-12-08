# SEO metadata

| Field | Value |
|---|---|
| Meta title | Multi-Agent Orchestration: Patterns for Production (50 characters) |
| Meta description | Multi-agent orchestration on Microsoft platforms: when to split agents, five patterns, Agent Framework, Copilot Studio, Foundry changes, production rules. (154 characters) |
| Slug | https://www.m365.fm/learn/course/ai-agent-engineering-professional/multi-agent-orchestration/ |
| Main keyword | multi-agent orchestration |
| Search intent | Informational and practical: developers and architects want to know when several agents beat one, which orchestration pattern to use, which Microsoft platform supports it as of December 2026, and how to keep a multi-agent system safe and observable in production |
| Secondary keywords | multi-agent system, agent orchestration patterns, Microsoft Agent Framework orchestrations, magentic orchestration, handoff pattern, group chat agents, Copilot Studio child agents vs connected agents, Foundry workflows retirement, planner operator reviewer, agent observability OpenTelemetry |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3,908 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Azure AI agent orchestration patterns", "Microsoft Agent Framework orchestration" and "Copilot Studio multi-agent orchestration". The pages below were opened and read.

| Page | What it covers | Gaps |
|---|---|---|
| learn.microsoft.com Azure Architecture Center "AI agent orchestration patterns" (last updated February 12, 2026) | Complexity ladder, five patterns with when to use and avoid, implementation considerations | Platform-neutral; no Copilot Studio steps; predates Agent Framework 1.0 orchestrations and the Foundry workflow retirement |
| jannikreinhard.com "Multi-Agent Orchestration in Microsoft Foundry: A Deep Dive" (August 11, 2026, about 2,500 to 3,000 words) | Agent Framework patterns with Python code, hosted agents, workflow retirement | Python only; Copilot Studio only in passing; thin on observability and testing |
| learn.microsoft.com Copilot Studio "Multi-agent orchestration patterns and best practices" (November 2026) | Inline vs connected agents, nine instruction rules | Copilot Studio only; no pro-code patterns |
| devblogs.microsoft.com "Agent Framework's orchestration patterns reach 1.0" (July 8, 2026) | Five patterns stable in .NET and Python, magentic guardrails | Announcement; no decision guide |

**Gaps this article fills:** one decision path from "do I need more than one agent" to a concrete pattern and platform; a platform map for December 2026 covering Copilot Studio, Agent Framework and the retiring Foundry options; the planner, operator and reviewer roles from the unit videos tied to Microsoft's guidance; a production checklist for state, retries, idempotency, identity, approvals, telemetry and cost; two worked examples; and the statements in the unit videos that are outdated.

---

# Multi-Agent Orchestration: Patterns That Survive Production

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Multi-agent orchestration means several specialized agents work on one goal under a defined coordination pattern: sequential, concurrent, group chat, handoff or magentic. Microsoft's advice is to use the lowest level of complexity that works, so start with one agent and split only for tool overload, separate permissions or reuse [1][9]. In December 2026, pro-code teams build orchestrations with Microsoft Agent Framework, where all five patterns are stable, and low-code teams use child and connected agents in Copilot Studio [3][10].

> **Key takeaways**
> - Microsoft's ladder: direct model call, then a single agent with tools, then multiagent orchestration only when one agent cannot handle the task reliably [1].
> - Copilot Studio suggests connected agents when the main agent has more than 30 to 40 choices of action, as a rule of thumb [10].
> - Agent Framework ships sequential, concurrent, handoff, group chat and magentic orchestration as stable 1.0 in .NET and Python [3].
> - Foundry retired its portal workflows on December 1, 2026, and classic connected agents are deprecated. New work goes to Agent Framework or the A2A tool [7][8].
> - Every agent in the chain needs least privilege and its own security trimming. A connected agent call is a powerful action [1][9].
> - Instrument every handoff. Agent Framework workflows emit OpenTelemetry spans per executor and message [6].
> - Multi-agent systems multiply model calls. Give simple roles smaller models and cap rounds and retries [1][3].

> **About this unit:** This is unit 10 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit is about planning, coordinating and running several agents without breaking production. The previous unit covers [A2A and MCP in Copilot Studio](https://www.m365.fm/learn/course/ai-agent-engineering-professional/a2a-protocol-copilot-studio/). The next unit covers [guardrails for autonomous agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-agent-guardrails/).

## Do you need more than one agent?

The honest first answer is often no. The Azure Architecture Center describes three levels and says to "use the lowest level of complexity that reliably meets your requirements" [1]:

1. **Direct model call.** "If prompt engineering can solve the problem, you don't need an agent" [1].
2. **Single agent with tools.** "Often the right default for enterprise use cases" [1]. Set iteration limits so the agent cannot loop on tool calls.
3. **Multiagent orchestration.** Justified when "a single agent can't reliably handle certain tasks due to prompt complexity, tool overload, or security requirements" [1].

Agent Framework adds a sharper rule: "If you can write a function to handle the task, do that instead of using an AI agent" [4]. Its overview also separates agents from workflows. Use an agent when the task is open-ended and needs planning. Use a workflow when the process has well-defined steps and you need explicit control over order, or when several agents or functions must coordinate [4].

Copilot Studio gives the same advice in its own words: "start with one agent. Then only split into multiple agents when you clearly see a need for modularity or a boundary a single agent shouldn't cross" [9]. It names three reasons to split [9]:

- The subtask needs its own suite of tools or knowledge.
- The subtask needs different governance rules or access controls.
- The subtask can be reused by many main agents, like a service.

And it names a measurable trigger. When routing quality drops, often when the main agent has more than 30 to 40 choices of action across tools, topics and agents, consider connected agents [10]. That number is a rule of thumb, not a hard limit.

### What splitting costs

Splitting is not free. Copilot Studio lists longer execution time from context switching and more complexity in maintaining several agents [9]. The overview adds a bigger testing, management and governance surface [10]. The Architecture Center warns that "Multiagent orchestrations multiply model invocations" [1]. Before you draw five boxes on a whiteboard, write down which of the three reasons applies to each box. If none does, merge it back.

## Roles: planner, operator, reviewer

The first video of this unit argues for three roles in IT operations: a **planner** that turns intent into steps, an **operator** that runs tools, and a **reviewer** that checks guardrails, approvals and grounding. Each agent gets a short instruction set, the minimum memory it needs and a narrow toolbox. They pass messages or short summaries, not whole transcripts.

This is a teaching model, not a Microsoft product feature. It maps well to Microsoft's guidance:

| Role | Job | Microsoft guidance it reflects |
|---|---|---|
| Planner | Break the goal into steps, pick specialists | Magentic manager builds and revises a plan [3] |
| Operator | Call tools with typed inputs, nothing else | Least privilege per agent [1] |
| Reviewer | Check output against criteria, escalate | Maker-checker loops need acceptance criteria, an iteration cap and a fallback [1] |
| Human | Approve sensitive actions | Approval-required tools pause the workflow [2] |

The second video adds a useful split for the operator side: the language model **proposes**, an **executor** carries out the action with idempotency keys, timeouts and postcondition checks, and a **validator** decides whether the action may run at all. Unit 11 builds that validator as a pre-execution gate in code, which moves safety out of the prompt. The before-and-after numbers shown in that video come from one demo setup. Treat them as illustration, not as benchmarks.

## The five multi-agent orchestration patterns

Agent Framework and the Architecture Center use the same five names [1][2]. The table combines their guidance.

| Pattern | How it works | Use when | Avoid when | Watch out for |
|---|---|---|---|---|
| Sequential | Agents run one after another in a fixed order [2] | Clear linear dependencies such as draft, review, polish [1] | Steps could run in parallel or need backtracking [1] | Early failures propagate [1] |
| Concurrent | Agents run in parallel [2] | Independent subtasks, multiple perspectives, latency matters [1] | Agents build on each other or change shared state [1] | Conflicting results need resolution [1] |
| Group chat | Agents work in a shared conversation [2] | Ideation, validation, maker-checker review [1] | The manager cannot tell when the task is done [1] | Loops; keep to three or fewer agents [1] |
| Handoff | Agents pass control based on context [2] | The right specialist only becomes clear during processing [1] | The right agent is known from the input [1] | Infinite handoffs, unpredictable paths [1] |
| Magentic | A manager agent plans and coordinates specialists [2] | Open-ended problems with no fixed path [1] | Deterministic, time-sensitive or simple tasks [1] | Slow to converge, hard-to-predict cost [1] |

Three practical notes:

- **Handoff is often overused.** If you can route from the input, "use deterministic routing or a simpler dispatcher" [1]. A classifier plus a switch is cheaper and easier to test.
- **Group chat needs a stop rule.** Without objective completion criteria, agents talk forever. The three-agent limit is a good default [1].
- **Magentic needs caps.** Agent Framework exposes `max_round_count`, `max_stall_count` and `max_reset_count` for the manager [3]. Set all three. The manager can reset and replan when the team stalls [3], and each reset costs tokens.

## Multi-agent orchestration on Microsoft platforms, December 2026

The platform question changed a lot in 2026. The unit videos still name Azure AI Foundry and Semantic Kernel. Here is the current picture.

### Microsoft Agent Framework: the pro-code default

Agent Framework is the successor to Semantic Kernel and AutoGen, built by the same teams. It "combines AutoGen's simple abstractions for single- and multi-agent patterns with Semantic Kernel's enterprise-grade features" and adds graph-based workflows for long-running and human-in-the-loop scenarios [4]. Migration guides exist for both predecessors [4].

On July 8, 2026, Microsoft announced: "Sequential, concurrent, group chat, handoff, and magentic orchestration are now stable in both SDKs," meaning .NET and Python [3]. Orchestration builders produce ordinary workflows that you can run, stream and compose [3]. Go is in public preview [4].

Workflows come with production features: agents as workflow participants, workflows exposed as agents, declarative workflows, human-in-the-loop, checkpoints and resuming, observability and visualization [5]. Orchestrations support human-in-the-loop "through tool approval and request info"; approval-required tools pause the workflow for review before execution [2]. Unit 7 covers the framework itself: [Agent Framework and Semantic Kernel](https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-agent-framework-semantic-kernel/).

### Microsoft Foundry: what is retiring

Two Foundry options for multi-agent work are retired or on their way out:

- **Portal workflows.** Microsoft announced: "Microsoft Foundry is retiring workflows on December 1, 2026. If you're looking to build new workflows, use Microsoft Agent Framework" [7]. Since that date, the visual designer and in-portal execution are not supported. Foundry keeps running YAML-based definitions deployed as a hosted agent, so export your YAML [7]. Microsoft's migration table: Agent Framework for code-first or YAML orchestration, Azure Logic Apps for a fully visual designer, and an A2A endpoint for a simple one-agent-calls-another handoff [7].
- **Connected agents (classic).** "Agents (classic) are now deprecated and will be retired on March 31, 2027" [8]. Classic connected agents allowed a maximum depth of 2, could not call local functions, and did not guarantee citations [8]. The new Foundry Agent Service does not offer them; Microsoft names the A2A tool or workflows as replacements [11].

If your team built on either, plan the move now. The A2A tool in Foundry, with protocol 1.0, is generally available as of December 2026 [11]. Unit 9 covers [A2A setup and authentication](https://www.m365.fm/learn/course/ai-agent-engineering-professional/a2a-protocol-copilot-studio/).

### Copilot Studio: child and connected agents

Copilot Studio offers two patterns under generative orchestration [9][10]:

- **Child (inline) agents** live inside the main agent and share its context. Use them for a single task, for example create a ticket or check a status, when one team owns the solution [9][10].
- **Connected agents** are separate agents with "their own orchestration, tools, and knowledge" [9]. They can be Copilot Studio agents in the same environment, A2A agents, or, in public preview, Foundry, Fabric data and Agents SDK agents [10].

Use connected agents when multiple teams own parts, you need separate publishing or a different model, or you want independent ALM and reuse [10]. One reuse rule surprises people: an agent that has connected agents cannot itself be a connected agent of a second main agent [10].

### Which platform for which team

| Situation | Recommended starting point |
|---|---|
| Makers, Microsoft 365 users, mostly knowledge and simple actions | Copilot Studio with child agents, connected agents when you split by team [9][10] |
| Developers, custom tools, strict control over order and retries | Agent Framework workflows and orchestrations [2][3] |
| Existing Foundry workflows or classic connected agents | Migrate to Agent Framework, Logic Apps or the A2A tool [7][8] |
| Agents on several platforms or vendors | A2A between them, one platform as the front door [10][11] |

Unit 16 compares the platforms in depth: [Copilot Studio or Foundry](https://www.m365.fm/learn/course/ai-agent-engineering-professional/copilot-studio-vs-microsoft-foundry/).

## Instructions that keep Copilot Studio agents in line

Copilot Studio's multi-agent guidance is unusually concrete. Its nine rules apply to any orchestrator, so they are worth adopting even in code [9]:

1. **One voice per turn.** "Ensure only one agent talks to the user per turn." The parent combines all findings into one response.
2. **Subagents know they are subagents.** "Subagents don't inherently know they're part of an orchestration." Tell them not to reply to the user.
3. **Direct language.** Use MUST, NEVER, ONLY. The platform does the same in its system instructions.
4. **One knowledge source per subagent.** Overlapping sources make the first subagent win. With only one source, use one agent.
5. **Distinct descriptions.** "The parent agent uses subagent descriptions to decide routing." "This agent can help with questions" is not a description.
6. **The parent defines the pattern.** Invoke, wait, combine, respond, in that order.
7. **Repeat "no direct reply" in the delegated task.** A safety net.
8. **Test domain mismatches.** Ask about the weather when your agents handle HR and IT, and check the parent handles "both found nothing".
9. **Ask, do not inform.** With "inform", the user's reply goes back to the parent planner as a brand-new query.

Context passing needs attention too. A connected Copilot Studio agent receives conversation history by default; clear **Pass conversation history to this agent** to send only the explicit task [12]. Microsoft says to "confirm that setting rather than assuming the history is passed automatically" [9]. And a changed connected agent must be published before the main agent sees the change; its description in the main agent does not sync [12].

## Production engineering checklist

Patterns get you a diagram. The following keeps the diagram alive at 3 a.m. Most points come from the Architecture Center's implementation guidance [1]; the rest from Agent Framework and Copilot Studio.

### State and context

- Context windows grow fast in multi-agent runs. Use "compaction techniques, such as summarization or selective pruning, between agents" [1].
- For long-running work, "persist shared state externally rather than relying only on in-memory context," scoped to the minimum [1].
- Use workflow checkpoints so a run can resume after an interruption [1][5].

### Reliability

- "Implement timeout and retry mechanisms," degrade gracefully, and "Surface errors instead of hiding them" [1].
- Validate each agent's output before passing it on, because malformed or off-topic answers cascade [1].
- Consider circuit breakers for agent dependencies [1].
- Make every write action idempotent, so a retry does not create a second ticket or delete twice. The second unit video calls idempotency "not negotiable", and it is the only safe basis for retries.

### Security and identity

- Authenticate and secure the network between agents. Follow least privilege for agents and orchestrators [1].
- "Security trimming must be implemented in every agent in the pattern" [1]. A subagent must not return data the user could not see.
- Apply content safety "at multiple points in the orchestration, including user input, tool calls, tool responses, and final output" [1].
- In Copilot Studio, "Treat a connected agent call like any other powerful action." If the parent cannot delete records but the connected agent can, the parent must not call it where deletion could happen without approval [9].
- Give agents their own identities. Microsoft Entra Agent ID supports agent identities and blueprints for consistent policies across many agents; Entra security features for agents require Microsoft Agent 365 [13].

### Human participation

- Decide where a person must approve. Persist state at those checkpoints so the run can resume "without a replay of prior agent work" [1].
- Scope approval gates to sensitive tool invocations, not every step [1]. In Agent Framework, use approval-required tools [2].

### Observability and testing

- "Instrument all agent operations and handoffs" and track metrics per agent [1].
- Agent Framework workflows emit OpenTelemetry spans such as `executor.process`, `edge_group.process` and `message.send`, with delivery status values like `dropped condition false` or `buffered` [6]. Those statuses tell you why a message never reached an agent.
- Sensitive data capture is off by default. "Only enable this in secure environments" [6].
- In Copilot Studio, log connected agent calls and "correlate the parent and connected sessions" [9].
- Because answers vary, "use scoring rubrics or language-model-as-judge evaluations rather than exact-match assertions" [1]. Unit 4 covers [evaluations in Foundry](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-evaluation/).

### Cost

- Give each agent a model that fits. "Agents that perform classification, extraction, or formatting can often use smaller, less expensive models" [1].
- Monitor tokens per agent and per run [1].
- Cap rounds and resets for magentic and group chat [1][3].

## Worked example 1: Intune stale device cleanup

The first unit video demonstrates an Intune device cleanup. Here is a version built on December 2026 tooling. The organization is fictional.

**Goal.** Retire Windows devices that have not checked in for 90 days, without retiring a device that belongs to someone on parental leave.

**Pattern.** Sequential with a human approval, plus a reviewer loop. A magentic manager would be overkill: the path is known.

| Step | Agent or executor | Tools and rights | Output |
|---|---|---|---|
| 1 | Collector (function, no model) | Read-only Microsoft Graph device query | List of stale devices |
| 2 | Planner agent | No tools; small model | Proposed actions with reasons |
| 3 | Reviewer agent | Read-only HR status lookup | Flags devices of people on leave |
| 4 | Human approval | Approval-required tool [2] | Approved list |
| 5 | Operator executor | Retire action only, idempotency key per device | Result per device |
| 6 | Reporter | Writes a summary to the IT channel | Audit record |

**Why it works.** Step 1 is a function, following "If you can write a function, do that" [4]. Only step 5 can change anything, and it runs after approval. The reviewer has a clear acceptance rule and a cap of two rounds [1]. A checkpoint after step 4 means the approval survives a restart [1][5]. Telemetry shows which device was dropped at which edge [6].

## Worked example 2: HR and IT help in Copilot Studio

A fictional retailer has one employee help agent in Copilot Studio. Questions are about HR policies and IT problems.

1. **Do they need two agents?** HR and IT have different knowledge sources and owners, and IT wants to reuse its agent in a second app. Two reasons from the list apply [9].
2. **Structure.** A parent agent, a connected HR agent searching only HR policies, a connected IT agent searching only the IT knowledge base [9].
3. **Descriptions.** "Searches HR policy documents for employee-related questions." "Searches IT knowledge base for technical support questions." [9]
4. **Parent instructions.** "You are the only agent that communicates with the user. Invoke both agents when needed, wait for both, combine the findings into one response."
5. **Subagent instructions.** "You are a subagent. NEVER reply to the user directly. ONLY return your findings."
6. **History.** HR does not need the full IT conversation, so the maker clears **Pass conversation history to this agent** for HR [12].
7. **Test.** The maker asks about the weather and checks the parent answers once that neither agent covers it [9].
8. **Release.** IT publishes its agent separately; the HR team updates the local description when IT changes scope, because it does not sync [12].

The IT agent cannot later become a connected agent in another main agent if it gets its own connected agents, so the IT team keeps it a leaf agent [10].

## Common mistakes

- **One agent per department by default.** Split only for tools, governance or reuse [9].
- **Two subagents on the same knowledge base.** The first one wins and the second is wasted [9].
- **Several agents talking to the user.** Duplicate or conflicting messages follow [9].
- **Handoff where a switch would do.** Deterministic routing is cheaper and testable [1].
- **No caps on group chat or magentic runs.** Costs and latency grow without bound [1][3].
- **Building new work on Foundry portal workflows or classic connected agents.** The first is retired, the second retires March 31, 2027 [7][8].
- **Passing whole transcripts between agents.** Compact context and scope state [1].
- **Trusting the subagent's permissions.** Each agent must trim to the user's rights [1].
- **Retries without idempotency.** The second attempt creates the duplicate.
- **Telemetry with sensitive data on in a shared workspace.** It is off by default for a reason [6].

## Limits and licensing as of December 2026

| Item | Status as of December 2026 |
|---|---|
| Agent Framework orchestrations | Five patterns stable (1.0) in .NET and Python [3]; Go public preview [4] |
| Foundry portal workflows | Preview feature, retired December 1, 2026; YAML continues as hosted agent [7] |
| Foundry classic connected agents | Deprecated; retirement March 31, 2027; max depth 2 [8] |
| Foundry A2A tool | Protocol 1.0 GA, 0.3 preview [11] |
| Copilot Studio connected Foundry, Fabric and SDK agents | Public preview [10] |
| Copilot Studio action count | Routing may degrade above 30 to 40 choices (rule of thumb) [10] |
| Copilot Studio citations | Might not always be kept when outputs pass between agents [10] |
| Entra Agent ID | Available to all Entra customers; Entra security for agents needs Agent 365 (included in E7 or an add-on) [13] |

Copilot Studio notes that connected agents "can bypass plan limits" but does not say which limits, so do not plan capacity on that sentence [9]. Model and platform usage costs depend on your licensing and are not covered here. Measure tokens per agent in a test run before you scale [1].

## FAQ

### What is multi-agent orchestration?

It is the coordination of several specialized agents toward one goal using a defined pattern, such as sequential, concurrent, group chat, handoff or magentic [1][2].

### When should I use multiple agents instead of one?

When one agent cannot handle the task reliably because of prompt complexity, too many tools, or security boundaries [1]. Copilot Studio adds reuse and separate ownership as reasons [9][10].

### What is magentic orchestration?

A manager agent turns a goal into a plan, assigns work to specialists, checks progress each round and revises the plan. It can reset and replan when the team stalls [3].

### What replaces connected agents in Microsoft Foundry?

In the new Foundry Agent Service, the A2A tool or workflows. Foundry portal workflows were retired on December 1, 2026, so Microsoft points new workflow work to Agent Framework [7][11].

### What is the difference between child and connected agents in Copilot Studio?

Child agents live inside the main agent and share its context. Connected agents are separate agents with their own orchestration, tools and knowledge, and need explicit context and governance [9].

### Is Semantic Kernel still the way to build multi-agent systems?

Agent Framework is the successor to Semantic Kernel and AutoGen, with migration guides for both. Its orchestrations are stable in .NET and Python [3][4].

### How do I monitor a multi-agent system?

Instrument every agent and handoff. Agent Framework workflows emit OpenTelemetry spans per executor, edge group and message [6]. Correlate parent and subagent sessions [9].

## Conclusion and next steps

Multi-agent orchestration is a tool for real boundaries: too many tools, different permissions, different owners. It is not a way to make a demo look impressive. Start with one agent, split only for a named reason, pick the simplest pattern that fits, and put safety into code: validators, executors, approvals, idempotent actions and telemetry on every handoff.

Your next steps:

1. Write down your agents and the reason each one exists. Merge the ones without a reason [9].
2. Pick a pattern per workflow with the table above [1].
3. Move off Foundry portal workflows and classic connected agents if you use them [7][8].
4. Add caps, timeouts, idempotency keys and one human approval for the riskiest action.
5. Turn on workflow telemetry and look at one trace end to end [6].

Continue with unit 11, [guardrails for autonomous agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-agent-guardrails/), which goes deeper on gates, memory and governance. The full course is at **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

1. AI agent orchestration patterns (last updated February 12, 2026). Microsoft Learn (Azure Architecture Center). https://learn.microsoft.com/azure/architecture/ai-ml/guide/ai-agent-design-patterns (S)
2. Microsoft Agent Framework workflows: orchestrations (last updated August 25, 2026). Microsoft Learn. https://learn.microsoft.com/agent-framework/workflows/orchestrations (S)
3. Agent Framework's orchestration patterns reach 1.0 (July 8, 2026). Microsoft Agent Framework blog. https://devblogs.microsoft.com/agent-framework/agent-frameworks-orchestration-patterns-reach-1-0 (S)
4. Microsoft Agent Framework overview (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/agent-framework/overview/ (S)
5. Microsoft Agent Framework workflow capabilities. Microsoft Learn. https://learn.microsoft.com/agent-framework/workflows (S)
6. Workflow observability (last updated November 10, 2026). Microsoft Learn (Agent Framework). https://learn.microsoft.com/mt-mt/agent-framework/workflows/observability (S)
7. Build a workflow in Microsoft Foundry (preview) (last updated July 31, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/agents/concepts/workflow (S)
8. Connected agents (classic) (last updated February 27, 2026). Microsoft Learn (Microsoft Foundry classic). https://learn.microsoft.com/en-us/azure/foundry-classic/agents/how-to/connected-agents (S)
9. Multi-agent orchestration patterns and best practices (last updated November 4, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/multi-agent-patterns (S)
10. Add other agents overview (last updated November 18, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/microsoft-copilot-studio/authoring-add-other-agents (S)
11. Connect to an A2A agent endpoint from Foundry Agent Service (last updated October 28, 2026). Microsoft Learn (Microsoft Foundry). https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/tools/agent-to-agent (S)
12. Connect to an existing Copilot Studio agent (last updated October 30, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-agent-copilot-studio-agent (S)
13. What is Microsoft Entra Agent ID? (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id (S)
14. Multi-Agent Orchestration in Microsoft Foundry: A Deep Dive (August 11, 2026). Jannik Reinhard. https://jannikreinhard.com/microsoft-foundry-multi-agent-orchestration/ (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- No pre-written source article for this course. Written from Microsoft Learn research on December 4, 2026, the English video summaries of PU1lAGC6A3Y and LLxvoiKP3XA and their German transcripts.
- Scope split: A2A setup and authentication stay in unit 9; framework basics in unit 7; guardrail depth in unit 11; evaluations in unit 4. This article links instead of repeating.
- Videos: PU1lAGC6A3Y builds on "Azure AI Foundry plus Semantic Kernel"; now Microsoft Foundry and Agent Framework as successor [4]. Planner, operator and reviewer roles presented as a teaching model. LLxvoiKP3XA before-and-after metrics come from one demo and are labeled illustrative; the validator and executor model is presented as our course model, not a Microsoft feature.
- Important current facts: Foundry portal workflows retire December 1, 2026 (three days before this draft) [7]; classic agents retire March 31, 2027 [8].
- Source [6] is the mt-mt locale URL (the en-us URL did not appear in search results); content is English. Replace with the en-us URL in a later round if possible.
- Open: Copilot Studio billing and the meaning of "can bypass plan limits" [9] not sourced (web search budget used up). Source [5] shows no update date.
- Own content without a Microsoft source: role table mapping, platform choice table, both worked examples (fictional organizations).
- Volatile, recheck monthly: [2], [3], [4], [7], [8], [10], [11], [13].
- Word count H1 to end of conclusion (`wc -w`): 3906.

### Round A: fact check 2026-12-04

- Re-opened [7], [8], [9], [10] (earlier in this round, via unit 9), [11], [13]. Confirmed: workflow retirement text and migration table [7]; classic retirement March 31, 2027, depth 2, no local functions, no guaranteed citations [8]; split reasons, costs, quotes and "can bypass plan limits" [9].
- Fixed: Foundry portal workflows are now described as retired (December 1, 2026 is past); "Both are retiring" corrected; "bypass plan limits" sentence now warns not to plan on it because [9] gives no detail; Agent 365 row aligned with unit 9 and 11 (E7 or add-on).
- Open: the 30 to 40 choices rule of thumb is attributed to [10] but was not confirmed in this round (fetch budget); [6] still the mt-mt locale URL because the en-us fetch was blocked by the budget, swap in Round B; [1], [2], [3], [4], [5] not re-opened.

### Round B: critic/SEO/expert 2026-12-04

- SEO: keyword added to two H2s ("The five multi-agent orchestration patterns", "Multi-agent orchestration on Microsoft platforms, December 2026"); meta lengths corrected (description 154); course page twice; prev/next correct; FAQ 7.
- Verified the 30 to 40 choices rule of thumb on [10] (quote under "When to consider breaking your agent into multiple connected agents").
- Repetition: removed the three-part pre-execution check from the roles section; unit 11 owns the gate and is linked instead.
- Open: [6] still the mt-mt locale URL; the en-us fetch was refused because the shared web fetch budget was exhausted.
- Word count H1 to end of conclusion (`wc -w`): 3908.
