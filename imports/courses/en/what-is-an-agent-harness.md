# SEO metadata

| Field | Value |
|---|---|
| Meta title | What Is an Agent Harness? Agents vs Automation (46 characters) |
| Meta description | When an AI agent beats classic automation, what an agent harness contains, and how Microsoft Foundry and Agent Framework provide one. (133 characters) |
| Slug | https://www.m365.fm/learn/course/ai-agent-engineering-professional/what-is-an-agent-harness/ |
| Main keyword | what is an agent harness |
| Search intent | Informational with a decision: developers and architects want to understand what an agent harness is, why it matters more than the prompt, and how to decide between an agent and deterministic automation before they build |
| Secondary keywords | AI agent harness, agent harness vs framework, AI agents vs automation, when to use an AI agent, agent loop, harness engineering, context compaction, tool approval, Microsoft Agent Framework harness, Microsoft Copilot harness Foundry |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3,942 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "what is an agent harness" and "AI agents vs automation". The pages below were opened and read.

| Page | What it covers | Gaps |
|---|---|---|
| cloud.google.com "What is an agent harness?" (about 1,200 words) | Execution loop, tool calls via MCP, state and memory, guardrails, context window management, error recovery | Google products only; no code; "when not to build an agent" is one FAQ line; no decision method |
| learn.microsoft.com "Agent harness" (Agent Framework, last updated October 28, 2026) | Microsoft's definition and the capabilities of the Harness Agent in .NET, Python and Go | Reference page for one SDK; no comparison with automation, no design checklist, no managed Foundry option |
| Search results for "AI agents vs automation" | Mostly vendor blogs contrasting RPA and agents in general terms | Rarely give a test for when to stay with automation; no link between that decision and the harness you will need |

**Gaps this article fills:** one page that connects the decision (agent or automation) with the engineering consequence (the harness you then need), Microsoft's own definitions and guidance, a component-by-component harness checklist, the three ways to get a harness in the Microsoft stack as of December 2026 (build it, Agent Framework's Harness Agent, the managed Microsoft Copilot harness in Foundry), and two worked examples. Coding details of Agent Framework, Agent Service and multi-agent patterns stay in units 3, 7 and 10.

---

# What Is an Agent Harness? When Agents Beat Automation and Why the Harness Matters

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** An agent harness is "the runtime scaffolding that turns a language model into an agent that can perform work" [1]. It runs the loop of model and tool calls, manages state and context, applies approval policies and keeps a multistep task moving [1]. The model supplies reasoning; the harness decides what the model sees, what it may do and when it stops. Build an agent only when the task needs reasoning over variable inputs. For fixed, predictable steps, classic workflow automation is cheaper and safer [3].

> **Key takeaways**
> - Microsoft's own rule: "If you can write a function to handle the task, do that instead of using an AI agent" [2].
> - Agents fit open-ended tasks that need planning and tool choice. Workflows fit well-defined steps that need explicit control [2][3].
> - A harness has the same parts everywhere: loop, context and compaction, tools, state and memory, approvals, guardrails and observability [1][5].
> - Most agent failures are harness failures: wrong context, too many tools, no stop condition, no approval, no trace.
> - In the Microsoft stack you can build the harness yourself, use Agent Framework's **Harness Agent**, or let Foundry run the **Microsoft Copilot harness** (preview) [1][4][5].
> - The managed harness is billed for sandbox compute from December 1, 2026, on top of model tokens [5].

> **About this unit:** This is unit 2 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit answers two design questions before any code: should this be an agent at all, and what system must surround the model. The previous unit covers [Azure OpenAI in Microsoft Foundry](https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-foundry-azure-openai/). The next unit builds agents in the [Foundry Agent Service](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-service/).

## Automation replays, agents decide

The first video of this unit starts with a simple contrast. Automation replays fixed rules. An agent observes, plans and acts, then looks at the result and adjusts. Both can call the same APIs. The difference is who chooses the next step: you, at design time, or the model, at run time.

That difference has costs. A Power Automate flow that copies an approved invoice into the ERP system takes the same path every time. You can test every branch. An agent that "handles invoices" may read an email, decide it is a dispute instead, look up the contract, and draft a reply. That is useful when inputs vary. It is a liability when they do not.

Microsoft's Cloud Adoption Framework puts the test in one sentence: "Strong candidates need an agent's ability to reason over variable inputs and choose among actions. Weak candidates follow fixed and predictable steps. Conventional workflow automation handles those steps at lower cost and risk" [3].

The Agent Framework documentation is even shorter: "If you can write a function to handle the task, do that instead of using an AI agent" [2]. It contrasts the two like this [2]:

| Use an agent when | Use a workflow when |
|---|---|
| The task is open-ended or conversational | The process has well-defined steps |
| You need autonomous tool use and planning | You need explicit control over execution order |
| A single model call, possibly with tools, is enough | Multiple agents or functions must coordinate |

The last row surprises people. In Agent Framework, a "workflow" is the structure that connects agents and functions through explicit execution paths [2]. So the choice is not "agent or no AI". You can have a deterministic workflow with one agent step in the middle, where only the messy part gets reasoning.

## A decision test before you build

Microsoft's decision tree for agent use cases runs in this order [3]:

1. Does the business case justify an agent? If not, use code or nongenerative AI models.
2. Is it static question and answer or content generation without reasoning? Then you do not need an agent.
3. Does a ready-made SaaS agent meet the requirements? Then use it.
4. Otherwise build: on infrastructure you manage, on Microsoft Foundry (pro-code) or in Copilot Studio (low-code).
5. Start with a single agent unless the use case crosses security or compliance boundaries, involves several teams or is expected to grow; then consider multi-agent [3].

We turn that into five questions you can answer in a design review. This scoring is our own teaching tool, built on the Microsoft guidance above.

| Question | Points toward automation | Points toward an agent |
|---|---|---|
| Can you draw every path on a whiteboard? | Yes | No, inputs vary too much |
| Is the input structured (form, API payload)? | Yes | No: email, chat, documents, images |
| Does the next step depend on judgment? | No | Yes |
| What does a wrong action cost? | High, and hard to undo | Low, or a human reviews it |
| Do you need the same answer every time for audit? | Yes | Some variation is acceptable |

If three or more answers point to automation, build automation. If the answers are mixed, use a workflow with an agent step and a human approval. Only when most answers point to an agent should the model choose the path.

The first video ends with the same advice: when a process is fixed and repeatable, plain automation wins. It also maps use cases to SharePoint agents, Copilot Studio, Azure AI Foundry, Semantic Kernel and AutoGen. Two of those names are out of date: Azure AI Foundry is now Microsoft Foundry (see unit 1), and Microsoft calls Agent Framework "the next generation of both Semantic Kernel and AutoGen" [2]. Unit 7, [Agent Framework and Semantic Kernel](https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-agent-framework-semantic-kernel/), covers the code side.

## From prompts to context to harness

The second video traces three phases: prompt engineering, then context engineering, then harness engineering. Its dates are rough, and the idea is what counts. A prompt is one request. Context is everything the model sees for that request. A harness is the system that assembles the context, runs the model in a loop, executes tools and decides when to stop.

Microsoft's Foundry team describes the gap well. A model can reason about a task, but completing it requires "the right context, tools, execution environment, and controls, and an agent loop that brings them together" [5]. That loop and those controls are the harness.

Why it matters more than the prompt:

- **The prompt runs once; the harness runs every turn.** In a ten-step task, the model sees ten different contexts. The harness builds each one.
- **Tools are chosen by description.** The harness decides which tools are visible. Fifty vaguely described tools confuse the model, whatever the prompt says.
- **Long tasks overflow the context window.** Without compaction, the agent forgets its goal halfway.
- **Actions have consequences.** Approval rules and guardrails live in the harness, not in the prompt.
- **You cannot fix what you cannot see.** Traces are a harness feature.

Google's explainer makes a useful distinction too: orchestration frameworks help you write agent code, while a harness is the runtime environment the agent lives in [8]. Microsoft's Agent Framework blurs that line by shipping a Harness Agent inside the framework [1], so do not get stuck on the label. Ask what the runtime does.

## Anatomy of an agent harness

Microsoft defines the harness as the layer that "drives model and tool calls, manages conversation state and context, applies approval policies, and can keep the agent progressing through a multistep task" [1]. Here are the parts, with what each must answer.

| Part | Question it answers | Microsoft example |
|---|---|---|
| **Agent loop** | How many model and tool rounds, and when to stop? | Function invocation with a per-request iteration limit; optional bounded looping driven by evaluators [1] |
| **Context management** | What does the model see on this turn? | Compaction when token limits or a custom strategy are set [1] |
| **Tools** | What can the agent do, and with which identity? | Function tools, web search, shell tools, MCP servers [1][2] |
| **State and memory** | What persists between turns and sessions? | Agent session and context providers [2]; session file memory [1] |
| **Planning** | How does the agent keep track of a long task? | Todo tracking and plan and execute modes [1] |
| **Approvals** | Which actions need a human yes? | Standing approvals and auto-approval rules [1] |
| **Guardrails** | What input, tool traffic and output is blocked? | Foundry guardrails on user input, tool call, tool response and output [6] |
| **Observability** | What happened, step by step? | OpenTelemetry-based agent observability [1]; tracing and evaluations in Foundry [4] |
| **Delegation** | Can parts of the task go to sub-agents? | Background agents (experimental in Python) [1]; built-in subagents in the managed harness [5] |

The first video uses a different lens: five "organs" of perception, memory, reasoning, learning and action. That is a teaching model, not a Microsoft definition. One caution on "learning": a deployed agent does not change its model weights while it works. What looks like learning is memory, updated instructions or a better evaluation loop that you run. Design it that way on purpose.

### The loop and its stop conditions

Every agent needs a hard limit on rounds, a time budget and a cost budget. Agent Framework exposes an iteration limit on function invocation [1]. Without one, a model that keeps calling a failing tool can burn tokens until a quota error stops it. Unit 1 explained why retries without backoff make throttling worse.

### Context and compaction

Each tool result is appended to the history and sent back to the model. After 30 rounds, the original instruction is buried. Compaction summarizes or trims older content to stay inside the token budget [1]. Decide what must never be compacted: the goal, the constraints and the identity of the user.

### Tools and identity

Tools are where an agent touches the world. Keep the tool list short, write precise descriptions and give each tool the narrowest permission. Foundry lets each agent have its own Microsoft Entra identity [4], so actions can be audited per agent instead of hiding behind one service account. Foundry toolboxes share a curated tool set through one managed MCP endpoint with central authentication and versioning [4]. Unit 8 covers [MCP server development](https://www.m365.fm/learn/course/ai-agent-engineering-professional/mcp-server-development/).

### Approvals and guardrails

Agent Framework turns on standing approvals and auto-approval rules by default [1]. Use them for anything that writes, sends, pays or deletes. Foundry guardrails can scan tool calls and tool responses for agents, which helps against indirect prompt injection; those two intervention points are in preview as of December 2026 [6]. Unit 11, [guardrails for autonomous agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-agent-guardrails/), goes deeper.

### Observability

A trace should show every model call, every tool call with arguments, every approval and the final answer. Agent Framework enables observability by default [1]; Foundry adds end-to-end tracing, metrics, evaluations and Application Insights [4]. Unit 4 builds on these traces for [evaluations](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-evaluation/).

## Three ways to get an agent harness in the Microsoft stack

As of December 2026 you have three realistic options for pro-code agents.

### Option 1: write your own loop

You call the model with the OpenAI client from unit 1, parse tool calls, run them, append results and loop. This is fine for learning and for very small agents. You own every missing piece: compaction, approvals, retries, tracing, state. Most teams underestimate that list.

### Option 2: Agent Framework's Harness Agent

Microsoft Agent Framework includes a Harness Agent, described as an opinionated agent "with batteries-included capabilities for long, multi-step tasks," including planning, context compaction, file access and memory, tool approval and observability [2]. It exists in three languages [1]:

| Language | Entry point | Status note |
|---|---|---|
| .NET | `HarnessAgent` in package `Microsoft.Agents.AI.Harness` | Check package prerelease status |
| Python | `create_harness_agent` | Released; background agents, file access and looping experimental; shell tools from a pre-release package |
| Go | `agent/harness` package | Framework Go support is in public preview [2] |

You run it where you want: on your servers, in containers, or as a hosted agent in Foundry Agent Service, which accepts code built with Agent Framework, LangGraph, the OpenAI Agents SDK, the Anthropic Agent SDK or your own code [4].

### Option 3: the managed Microsoft Copilot harness in Foundry

Since October 28, 2026, Foundry Agent Service offers the **Microsoft Copilot harness** in public preview. Microsoft describes it as "a fully managed way to build agents that reason, use tools, and complete complex, long-running tasks" [5]. Microsoft runs the loop and the sandbox. You bring knowledge, procedures packaged as skills, and tools, including MCP tools with explicitly configured authentication and approvals [5]. Agents can work with files and code and delegate bounded tasks to built-in subagents [5]. The resource remains a prompt agent [4].

Things to know before you choose it, as of December 2026 [5]:

- You select the harness when you create the agent. You cannot switch an existing agent to it later.
- You can create such agents in the Foundry portal, with the Azure Developer CLI or with Foundry Toolkit for Visual Studio Code.
- Billing for sandbox compute and memory started on December 1, 2026: USD 0.0994 per vCPU-hour and USD 0.0118 per GiB-hour, with prices that may differ by region and agreement. Model inference and other tools are billed separately.
- It is offered in 22 regions, and some Responses API options, such as `store: false` and `previous_response_id`, are not supported [9].
- It is a preview, so it comes without an SLA [4].

### Which option when

| Situation | Recommended option |
|---|---|
| Learning, a prototype with two tools | Own loop, then switch |
| Long, multistep tasks, custom code, your own hosting or framework choice | Agent Framework Harness Agent, optionally as a hosted agent |
| Long-running tasks, minimal infrastructure, acceptance of preview terms | Microsoft Copilot harness in Foundry |
| Business users build agents in Microsoft 365 | Not this unit: Copilot Studio (see unit 16) |

The recommendation column is ours, based on the capabilities and status Microsoft documents.

## Design your harness: a checklist

Use this before the first line of agent code. Each item maps to a part of the anatomy table.

1. **Goal and done criteria.** Write one sentence for what the agent must achieve and how you know it is finished.
2. **Stop conditions.** Maximum rounds, maximum minutes, maximum tokens per run.
3. **Tool inventory.** List each tool, what it does, its identity and whether it reads or writes. Remove anything not needed for the goal.
4. **Approval matrix.** For every write tool: auto-approve, approve once per session, or approve every time.
5. **Context budget.** What always stays in context (goal, policy, user), what is compacted, what is fetched on demand.
6. **State.** What lives in the session, what is stored across sessions, and where it is stored. Unit 1 showed that some APIs store history in your resource.
7. **Guardrails.** Which risks to detect at input, tool call, tool response and output [6].
8. **Failure behavior.** What happens on a tool error, a filtered response, a 429 or a timeout: retry, ask the user or stop.
9. **Traces and evaluation set.** Turn tracing on and collect 20 to 50 real test cases before go-live.
10. **Owner.** A named person or team who owns the agent, its identity and its changes.

## Worked example 1: invoice intake, automation with one agent step

A fictional manufacturer receives 4,000 supplier invoices per month by email.

Scoring with the five questions: most invoices follow a standard path (automation), but about 15 percent are disputes, credit notes or wrong recipients (judgment needed). The answers are mixed, so the design is a workflow with one agent step.

| Step | Type | Why |
|---|---|---|
| 1. Receive email, store attachment | Deterministic flow | Same every time |
| 2. Extract fields from PDF | Document processing model | Structured output, no planning |
| 3. Match to purchase order | Code | Clear rules; must be auditable |
| 4. Non-matching cases: classify and draft a reply | Agent | Variable inputs, needs judgment |
| 5. Send reply or post correction | Human approval, then flow | Writes to supplier and ERP |

The agent has three tools: read the contract, look up supplier history, draft an email. None of them writes. Its loop limit is eight rounds. Its output is a recommendation plus a draft, which a clerk approves. Guardrails scan tool responses because supplier emails are untrusted input [6]. The 85 percent of normal invoices never touch a model.

The lesson: the agent is small because the harness around it (workflow, approval, guardrail, trace) does most of the safety work.

## Worked example 2: a research agent that needs a real harness

An engineering team wants an agent that answers "Which of our 40 internal services still call the deprecated payment API, and what would the migration take?" The task is open-ended: search repositories, read code, check owners, write a report. Scoring points clearly to an agent.

Harness decisions:

- **Option:** Agent Framework Harness Agent in Python, because the team already uses Python and wants to run it as a hosted agent later [1][4].
- **Planning:** todo tracking on, so the agent lists services first and works through them [1].
- **Context:** compaction on, with the goal and the output format pinned. Each service gets a short summary instead of full file contents.
- **Tools:** code search (read), repository file read (read), owner lookup (read), report write to a single folder (write, approval once per session).
- **Stop conditions:** 60 rounds, 30 minutes, a token budget agreed with the platform team.
- **Observability:** traces exported to Application Insights [4]; five known answers used as a regression test.

On the first run, the agent stalled at service 23 because a tool returned a 2 MB file. The fix was in the harness, not the prompt: a size limit on the file-read tool and a summary step. This kind of failure is exactly why the harness matters more than the wording of the instructions.

## Common mistakes

- **Building an agent for a fixed process.** If you can write the function, write it [2].
- **No stop condition.** The loop runs until quota or patience runs out.
- **Too many tools.** Each extra tool adds tokens and wrong choices. Start with three to five.
- **Ignoring run cost.** An agent run can make dozens of model calls; a deterministic flow makes none. Estimate tokens per run times runs per month before you choose the agent.
- **Write tools without approval.** Use approval rules for anything irreversible [1].
- **Treating the prompt as the control layer.** "Never delete files" in the instructions is a wish. A read-only tool is a control.
- **No traces at launch.** Without traces, every bug report becomes guesswork.
- **Shared service identity.** One account for all agents hides who did what; give each agent its own identity [4].
- **Ignoring preview terms.** The managed harness and agent guardrails are preview as of December 2026 [5][6]. Plan for change.

## Limits and status as of December 2026

| Topic | Status as of December 2026 |
|---|---|
| Agent Framework Harness Agent | Available in .NET, Python and Go; several Python features experimental [1] |
| Agent Framework Go support | Public preview [2] |
| Microsoft Copilot harness in Foundry Agent Service | Public preview since October 28, 2026 [5] |
| Managed harness billing | Sandbox compute and memory billed from December 1, 2026 (USD 0.0994 per vCPU-hour, USD 0.0118 per GiB-hour); model tokens extra [5] |
| Managed harness regions | 22 regions [9] |
| Switching an existing agent to the managed harness | Not supported; choose at creation [5] |
| Foundry agent guardrails, tool call and tool response scanning | Preview [6] |
| Foundry toolbox memory | Preview [7] |
| Semantic Kernel and AutoGen | Succeeded by Agent Framework; migration guides exist [2] |

The second video says Agent Framework is Semantic Kernel under a new name. That is imprecise: it is the successor of both Semantic Kernel and AutoGen, built by the same teams [2]. The video also names a Microsoft "claw-style" agent called Hermes and quotes Foundry customer and token numbers. We could not verify those in Microsoft documentation and do not repeat them. Its point that agents can be published to Microsoft 365 Copilot and Teams is correct: Agent Service lists Teams, Microsoft Copilot and the Entra Agent Registry as channels [4].

## FAQ

### What is an agent harness in AI?

It is the runtime around a language model that runs the loop of model and tool calls, manages state and context, applies approvals and keeps a multistep task moving [1].

### What is the difference between an agent harness and an agent framework?

A framework is a library for writing agents. A harness is the runtime behavior: loop, context, tools, approvals, observability. Agent Framework ships a ready Harness Agent, so in Microsoft's stack the framework can give you the harness [1][2].

### When should I use automation instead of an AI agent?

When the steps are fixed and predictable. Microsoft says conventional workflow automation handles those "at lower cost and risk" [3], and "if you can write a function to handle the task, do that" [2].

### What is context compaction?

Shrinking older conversation and tool output so a long task fits the model's token budget. Agent Framework enables it when you set token limits or a custom strategy [1].

### What is the Microsoft Copilot harness in Foundry?

A managed agent harness in Foundry Agent Service, in public preview since October 28, 2026. Microsoft runs the loop and the sandbox; you provide knowledge, skills and tools [5].

### Do AI agents learn on their own?

Not in the sense of changing the model while they work. Improvement comes from memory, updated instructions, better tools and evaluation loops that you design.

### Is prompt engineering dead?

No, but it is a small part of the work. Instructions still matter. The larger share of quality comes from context, tools, approvals and the loop around the model [5].

## Conclusion and next steps

An agent is a model plus a harness. The model decides; the harness decides what the model sees, what it may touch, when it must ask and when it stops. Before you build, run the decision test: if the steps are fixed, automate them. If only one step needs judgment, put a small agent inside a workflow. If the task is truly open-ended, invest in the harness first and the prompt second.

Next steps:

1. Take one planned use case and score it with the five questions above.
2. Fill in the ten-point harness checklist for it.
3. Pick a harness option: your own loop for a spike, the Harness Agent for code you host, or the managed Copilot harness if preview terms are acceptable.
4. Continue with unit 3, [Foundry Agent Service and threads](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-service/), to build and host the agent.

All units are on the **[AI Agent Engineering Professional course page](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened on December 4, 2026 and marked (S). "Last updated" dates are the ones shown on the pages at that time.

1. Agent harness (Microsoft Agent Framework) (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/agent-framework/concepts/harness (S)
2. Microsoft Agent Framework overview (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/agent-framework/overview/ (S)
3. Business plan for AI agents (Cloud Adoption Framework) (last updated November 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-nz/azure/cloud-adoption-framework/ai-agents/business-strategy-plan (S)
4. What is Foundry Agent Service? (last updated October 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/agents/overview (S)
5. Microsoft Copilot harness in Foundry (October 28, 2026). Microsoft Foundry Blog. https://devblogs.microsoft.com/foundry/microsoft-copilot-harness-in-foundry/ (S)
6. Guardrails and controls overview in Microsoft Foundry (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/guardrails/guardrails-overview (S)
7. What is Microsoft Foundry? (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/what-is-foundry (S)
8. What is an agent harness? Google Cloud. https://cloud.google.com/discover/agent-harness (S)
9. Foundry Agent Service limits, quotas, and regions, section "Microsoft Copilot harness (preview)" (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/agents/concepts/limits-quotas-regions (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- No big source article for this course. Written from Microsoft Learn research (sources 1 to 7), the Google Cloud explainer (8, used for the framework vs harness distinction), the English summaries of CoLjjMNqoLc and iyXoeAVWfMM and the German transcripts of both.
- Videos: CoLjjMNqoLc maps use cases to "Azure AI Foundry", Semantic Kernel and AutoGen; updated to Microsoft Foundry and Agent Framework as successor [2]. Its five "organs" are presented as a teaching model; "learning" is qualified. iyXoeAVWfMM calls Agent Framework the former Semantic Kernel (imprecise, corrected with [2]); "Hermes" claw-style agent, "over 70,000 customers", "100 trillion tokens" and "1,400 data sources" not verified and not repeated; publishing to Copilot and Teams confirmed [4].
- Our recommendations without a Microsoft source: the five-question scoring table, the "which option when" table, the ten-point harness checklist, both worked examples (fictional organizations and numbers).
- Not verified: .NET Harness package prerelease status (page names the package but gives no status line); managed harness regions and prices (blog points to a Learn page not opened).
- Volatile, recheck monthly: Copilot harness preview and billing [5], Agent Framework language status [1][2], guardrail preview [6].
- Agent Service details (unit 3), Agent Framework coding (unit 7), MCP (unit 8), multi-agent (unit 10) and guardrails in depth (unit 11) are only linked, not repeated.
- Word count H1 to end of conclusion (`wc -w`): 3854.

### Round A: fact check 2026-12-04

- Re-opened sources 1, 2, 4, 5 and 6. Confirmed: harness definition and defaults, Python status line [1]; agent vs workflow table, "write a function" rule, Harness Agent description, Go public preview, successor of Semantic Kernel and AutoGen [2]; Copilot harness as preview option, prompt agent resource, preview without SLA, channels, identity [4]; blog date, preview, billing from December 1, 2026, no switching of existing agents [5].
- Writer open issue (regions and prices): added prices from the blog [5] (USD 0.0994 per vCPU-hour, USD 0.0118 per GiB-hour, may vary by region and agreement) and the 22 regions plus unsupported options from the Learn limits page (new source 9).
- Writer open issue (.NET package status): the harness page still names `Microsoft.Agents.AI.Harness` without a status; table keeps "check package prerelease status".
- Source 6: locale swapped from en-my to en-us; page date now November 17, 2026.
- Not re-opened: sources 3, 7 and 8 (web fetch budget).

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer; FAQ (7), course links (2), prev/next links checked; meta title 46, description 133 characters.
- Keyword added to the options H2. Google distinction now cited [8]. Awkward tool sentence rewritten.
- Expert gap filled: added "ignoring run cost" to common mistakes (our advice, no source needed).
- No overlap with units 1 and 3 beyond short cross-links.
- Word count H1 to end of conclusion (`wc -w`): 3,942.
