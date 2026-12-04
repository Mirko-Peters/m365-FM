# SEO metadata

| Field | Value |
|---|---|
| Meta title | Foundry Agent Service Threads: Conversations and Responses (58 characters) |
| Meta description | How Foundry Agent Service keeps agent state in 2026: threads became conversations, runs became responses. Code, retention, hosted agents and migration. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-service/` |
| Main keyword | Foundry Agent Service threads |
| Search intent | Practical and developer-facing: "How do I build an agent in Microsoft Foundry Agent Service and keep conversation state? What happened to threads, runs and run steps, how long is state stored, and how do I migrate classic code?" Audience: developers and architects building agents on Azure |
| Secondary keywords | Foundry Agent Service conversations, Foundry responses API agent, threads vs conversations Foundry, previous_response_id, prompt agent vs hosted agent, Foundry agent state retention 60 days, migrate Assistants API to Foundry agents, Foundry agents classic retirement, create_version PromptAgentDefinition, hosted agent session idle timeout |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,575 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Foundry Agent Service threads conversations tutorial" and "Microsoft Foundry Agent Service overview conversations responses threads runs migrate". Page one is almost entirely Microsoft Learn: the classic page "Threads, Runs, and Messages in the Foundry Agent Service (classic)", the new "Build with runtime components" page, the migration guide, the service overview, the hosted agents concept page, a training module on stateful agentic loops and two Microsoft Q&A threads from developers asking when they must move from "old Foundry" to "new Foundry".

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Threads, Runs, and Messages (classic)" | 1,200 | clear model, run statuses, 100,000 messages per thread | describes the retiring model; ranks first for "threads" |
| learn.microsoft.com "Build with runtime components" (updated November 2026) | 2,500 | agents, conversations, responses, retention, code | no mapping to the old terms a searcher typed, no design advice |
| learn.microsoft.com "Migrate to the new Foundry Agent Service" | 2,000 | concept mapping, code before and after, tool changes | no retirement date on the page itself |
| Microsoft Q&A threads on old vs new Foundry | short | real developer confusion | answers are partial and dated |

**Gaps this article fills:** People still search for "threads" because the classic docs and many videos use that word. No ranking page answers in one place what a thread is today, which object replaced it, how long state is kept, which of the three state patterns to pick, and what the March 31, 2027 retirement of classic agents means for running code. This article does that with Microsoft sources opened on December 4, 2026, adds a worked example and a decision table, and flags outdated statements in the two unit videos. Knowledge grounding and evaluation are left to the next unit.

---

# Foundry Agent Service Threads: How Conversations and Responses Keep Agent State

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** In the current Microsoft Foundry Agent Service, threads are called conversations and runs are called responses [3]. A conversation is a durable object with its own ID that stores messages, tool calls and tool outputs as items, and you reuse it across sessions [2]. You create an agent as a named, versioned definition and call it through the Responses API with a conversation ID, a `previous_response_id`, or no stored state at all [2]. Classic agents with threads and runs are deprecated and retire on March 31, 2027 [4].

> **Key takeaways**
> - Mapping: threads become conversations, runs become responses, messages become conversation items, assistants become versioned agents [3].
> - Agents no longer have a GUID `AgentID`. They are identified by name and version [2].
> - Three state patterns: a conversation object, chaining with `previous_response_id`, or stateless calls with `store=False` [2].
> - In the basic setup, conversation data lives in Microsoft-managed Cosmos DB for 60 days, then is deleted. In the standard setup you own the Cosmos DB account and can change the TTL [2].
> - The migration tool converts code, not data. Old threads and runs stay in the previous API [3].
> - Hosted agents keep session state across idle periods. Idle timeout is 2 to 240 minutes, 15 by default, and sessions are deleted after 30 days of inactivity [5].

> **About this unit:** This is unit 3 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. It covers how you build an agent in the Foundry Agent Service and how the service keeps conversation state. The previous unit explains [agents, automation and the agent harness](https://www.m365.fm/learn/course/ai-agent-engineering-professional/what-is-an-agent-harness/). The next unit covers [Foundry IQ and evaluations](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-evaluation/).

## What the videos cover and what is outdated

This unit has two videos. They were made at different points in the platform's history, and that shows.

"Microsoft Foundry Agent Service: Build AI Agents Without Coding" is the newer one. It explains the three building blocks of an agent (model, instructions, tools), the three agent types (prompt, voice, hosted), built-in tools, toolboxes, hosting, identity and evaluation. It also says plainly that threads became conversations and runs became responses. That matches the migration guide [3]. Two statements need care:

| Video says | Documentation says (December 2026) |
|---|---|
| The catalog has "more than 10,000 models" | Matches Microsoft Learn's current figure, covered in [unit 1](https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-foundry-azure-openai/). Treat it as a moving number. |
| An idle hosted agent sleeps and "you don't pay for the quiet hours" | "Idle time before suspension is billed" and "Allocation, not utilization, is billed" [5]. You stop paying for compute once the session is suspended, not the moment traffic stops. |

"How Azure AI Foundry Threads Make Your AI Enterprise Ready" is older. Its core message still holds: an agent platform should keep a persistent, inspectable record of every step, and that record is what makes agents auditable. The terms are outdated:

| Video says | Documentation says (December 2026) |
|---|---|
| Azure AI Foundry | The product is Microsoft Foundry. Pages for the old model live under "Foundry (classic)" [4]. |
| Threads, runs and run steps are the model | Classic agents are deprecated and retire on March 31, 2027 [4]. New agents use conversations, responses and items [2][3]. |
| Logic Apps and Azure Functions as tools | In the migration guide, Azure Functions has no new-agent equivalent [3]. Use functions, OpenAPI or MCP tools instead [1]. |
| Connected agents | Replaced by the A2A tool [3]. |

Watch the older video for the audit idea. Write new code with the model below.

## Foundry Agent Service building blocks: agent, conversation, response, item

The runtime components page defines four objects. Everything else in this unit builds on them.

**Agent.** "A persisted orchestration definition that combines AI models, instructions, code, tools, parameters, and optional safety or governance controls" [2]. Agents are stored as "named, versioned assets" and "don't have a GUID called `AgentID` anymore" [2]. Every change creates a version snapshot that you can compare or roll back to [1].

**Conversation.** "Conversations are durable objects with unique identifiers. After creation, you can reuse them across sessions" [2]. A conversation is the direct successor of the classic thread.

**Response.** "The output the agent produces when it processes input" [2]. A response is the successor of the classic run. You no longer create a run and poll until it leaves `queued` or `in_progress`. You make one call and get output items back [3].

**Item.** Conversations "store items, which can include messages, tool calls, tool outputs, and other data" [2]. This is the real change compared with threads. A classic thread stored messages [4]. A conversation stores the full trail, including what the agent called and what came back. The migration guide puts it this way: conversations support "streams of items, not just messages" [3].

The page gives a simple rule for when to use which: start with a response for a single interaction, add an agent for reusable behavior, add a conversation for persisted history, or use both [2].

### Old names, new names

| Classic (deprecated) | Current | What changed |
|---|---|---|
| Assistant or agent with `AgentID` | Agent, identified by name and version | Versioned definition, created with `create_version` [2][3] |
| Thread | Conversation | Stores items, not only messages [3] |
| Message | Conversation item | Added with `conversations.items.create()` [3] |
| Run | Response | One call returns output items; tool loops are managed explicitly [3] |
| Run step | Tool call and output items in the response | Tool calls appear as items such as `function_call` or `file_search_call` [2] |
| Run status polling | Optional background mode | Set `background=True` and poll only for long jobs [2] |

The last two rows are our reading of the documentation. The migration guide does not mention run steps at all [3]. The runtime page shows that tool calls appear in the response output next to the final message [2], which covers what run steps were used for.

## The three agent types and where state lives

The overview lists three agent types [1]:

- **Prompt agents** are "the fastest path. Define instructions, a model, and tools, and Foundry runs the agent for you with no code or infrastructure to manage" [1].
- **Voice-based prompt agents** are real-time voice agents with orchestration managed by Foundry. They are generally available, with some features still in preview [1].
- **Hosted agents** give "the most control. Bring your own code and framework, and Foundry runs it as a container with a managed endpoint, scaling, and identity" [1]. Supported frameworks include Agent Framework, LangGraph, the OpenAI Agents SDK and the Anthropic Agent SDK [1].

For state, the difference matters. A prompt agent keeps its state in conversations and responses, which the Agent Runtime manages [1][2]. A hosted agent has two kinds of state: the conversation history, which "persists independently of compute state", and the session's own files under `$HOME` and `/files`, which survive across turns and idle periods [5].

The capability reference lists Foundry Agent Service, prompt agents, hosted agents, the Responses API, agent identity and workflows without a preview marker, as of December 2026 [6]. The page only marks preview items, so read "no marker" as "not labeled preview", not as a formal GA statement.

## Build a prompt agent and keep state: step by step

The following steps use the Python SDK from the runtime components page [2] and the package version from the migration guide [3]. Replace endpoint and names with your own.

### Step 1: Install and connect

Install the current SDK: `pip install "azure-ai-projects>=2.3.0"` [3]. Sign in with `az login` so that `DefaultAzureCredential` works. You need a Foundry project and a model deployment.

```python
from azure.identity import DefaultAzureCredential
from azure.ai.projects import AIProjectClient
from azure.ai.projects.models import PromptAgentDefinition

project = AIProjectClient(endpoint="your_project_endpoint", credential=DefaultAzureCredential())
```

### Step 2: Create a versioned agent

```python
agent = project.agents.create_version(
    agent_name="travel-policy-agent",
    definition=PromptAgentDefinition(
        model="gpt-5-mini",
        instructions="You answer questions about the company travel policy.",
    ),
)
print(agent.name, agent.version)
```

The pattern is taken from [2]. Each call to `create_version` with a changed definition creates a new version. Keep instructions in source control and treat each version like a release.

### Step 3: Create a conversation and send responses

```python
openai = project.get_openai_client(agent_name="travel-policy-agent")
conversation = openai.conversations.create()

first = openai.responses.create(
    conversation=conversation.id,
    input="Can I book business class to Singapore?",
)
second = openai.responses.create(
    conversation=conversation.id,
    input="And for a trip of six hours?",
)
print(second.output_text)
```

This is the "agent plus conversation" pattern from [2]. The second question works because the full conversation is passed to the model and the new response is appended to the same conversation [2].

### Step 4: Add items without calling the agent

You can add items to a conversation before you call the agent, for example a message from another system [2]:

```python
openai.conversations.items.create(
    conversation_id=conversation.id,
    items=[{"type": "message", "role": "user", "content": "Trip date: 12 March"}],
)
```

### Step 5: Inspect tool calls

Tool calls appear as items in `response.output`. The page shows item types `web_search_call`, `function_call`, `file_search_call` and `message` [2]. Loop over them and log the type, name and status. This is your replacement for reading run steps.

### Step 6: Check the result

The migration guide gives four checks that also work for new code: the code runs, `create_version()` returns an object with `id` and `version`, a response returns output items, and several responses in one conversation keep earlier context [3].

## Three ways to keep state, and when to use each

The runtime page describes three patterns [2]. Each has a clear use.

| Pattern | How it works | Good for | Watch out for |
|---|---|---|---|
| Conversation object | Create once, pass `conversation=<id>` on each response [2] | Chat apps, support agents, anything a user returns to | Retention rules and storage cost apply [2] |
| `previous_response_id` | Each response points to the one before it [2] | Short task chains, workflows that branch | You track the last response ID yourself |
| Stateless, `store=False` | Nothing is persisted; you send earlier turns as input [2] | Sensitive data, strict data residency, your own history store | You own history, truncation and audit |

The page notes that chaining without a conversation gives "more flexibility than the older thread-based pattern" [2]. It also mentions that you can fork a conversation at an earlier response ID, without giving details [2]. Do not build on forking until the documentation describes it fully.

### Context limits and truncation

A conversation can grow larger than the model's context window. The rule is: "The conversation itself is not truncated, but only a subset of it is used to generate the response" [2]. Two consequences follow. First, the stored record stays complete for audit. Second, the model may not see early turns in a long conversation. If an early detail matters, such as a customer number, repeat it in a later turn or keep it outside the conversation and pass it in the input.

The runtime page does not list item or size limits for conversations. It says limits "can depend on the model, region, and the tools you attach" [2]. The classic thread limit of 100,000 messages [4] belongs to the old model. Do not carry it over.

### Long jobs: streaming and background mode

For long answers, set `stream=True` and print deltas as they arrive [2]. For jobs that run longer than a user should wait, set `background=True` and poll the response until its status is no longer `queued` or `in_progress` [2]. The page does not give a polling interval. A few seconds is reasonable for most jobs. Neither mode changes how agents, conversations and responses relate [2].

## Retention, storage and audit

This is where threads and conversations differ most for an architect.

| Setup | Where conversation data lives | Retention |
|---|---|---|
| Basic setup | Microsoft-managed Azure Cosmos DB | 60 days, then automatic deletion; expired conversations return `404` [2] |
| Standard setup | The `run-state-v1` container in your own Azure Cosmos DB account | 60-day default TTL that you can change [2] |
| Responses with `store=False` | Not persisted | None [2] |

Three more facts from the same page: "Deleted conversation data can't be recovered", retention rules cover conversation data but not files or vector stores, and you should never put secrets in prompts or history [2]. Classic threads behaved differently: they persisted "until explicitly deleted" [4]. Code that assumed a thread would still be there after three months will break with the basic setup.

What this means in practice:

- If you need an audit trail longer than 60 days, use the standard setup and set the TTL, or export what you need to your own store.
- If you need data to disappear quickly, use `store=False` or delete conversations when the case closes.
- Bring-your-own Cosmos DB "for conversation state" is listed as a supported option in the overview [1].
- Files and vector stores need their own cleanup process, because conversation retention does not touch them [2].

For observability, the overview lists "end-to-end tracing, metrics, evaluations, and Application Insights integration" and says you can "inspect every model call, tool invocation, and decision with agent tracing" [1]. Tracing is built on OpenTelemetry and Azure Monitor Application Insights [7]. Use the conversation as the business record and traces as the technical record. A practical guide to the trace side is the m365.fm article on [tracing Foundry agents in Application Insights](https://www.m365.fm/community/u/mirko-p/blog/trace-foundry-agents-application-insights-tokens-latency/).

## Hosted agents: sessions, idle time and identity

Hosted agents add a compute layer under the conversation. The hosted agents page is specific [5]:

- Each session runs in a "per-session VM-isolated sandbox", and sessions are isolated from each other.
- Volume-backed sessions keep `$HOME` and `/files`, which enables "scale-to-zero with stateful resume".
- The idle timeout is configurable per agent version "from 2 through 240 minutes (4 hours), with a 15-minute default".
- A background response that is still running keeps the session active.
- "The platform permanently deletes a session after 30 days of inactivity."
- Scaling is per session. There is no replica count and no warm pool to size.
- Each agent endpoint serves one version and routes all traffic to it. Traffic splitting between versions is not supported.
- Languages are Python and C#.

Hosted agents can expose several protocols: Responses, Invocations (arbitrary JSON), Invocations over WebSocket, Activity for Microsoft 365 Agents SDK handlers, and A2A [5]. A2A v1.0 is generally available, but a request without a version gets v0.3, so set the `A2A-Version: 1.0` header (or the `a2a-version=1.0` query parameter) on each request [5]. Agent-to-agent design is covered later in the course in [A2A and MCP in Copilot Studio](https://www.m365.fm/learn/course/ai-agent-engineering-professional/a2a-protocol-copilot-studio/).

**Identity.** Each hosted agent "gets its own dedicated Microsoft Entra ID (agent identity) and dedicated endpoint", created at deploy time [5]. The project managed identity is used for platform operations and is "not the agent's runtime identity" [5]. If the agent reads your own storage or calls your APIs, assign RBAC roles to the agent identity, not the project. Mixing the two is a common cause of 401 and 403 errors; see the m365.fm write-up on [managed identity 401 errors with OpenAPI tools](https://www.m365.fm/community/u/mirko-p/blog/foundry-agent-managed-identity-401-errors-openapi-tool-fix/).

**Cost.** Billing is based on CPU and memory allocated to each session's sandbox while its compute runs, model and tool usage are billed separately, each session is billed separately, and idle time before suspension counts [5]. A short idle timeout lowers cost. A long one improves resume speed for users who come back after a coffee break.

## Tools in a stateful agent

State is only useful if the agent can act. The overview lists built-in tools (web search, file search, code interpreter and memory) and custom tools (functions, OpenAPI specs and MCP servers) [1]. Toolboxes put tools "behind one managed MCP-compatible endpoint that any agent or runtime can consume" and centralize authentication, governance and versioning [1].

Three points matter for state:

1. **Tool calls are part of the record.** Every call and output lands in the conversation as an item [2]. A support lead can later see which policy the agent looked up.
2. **Function tools need a loop.** With function calling, your code runs the function and sends the result back. The migration guide says "tool call loops are explicitly managed" in the new model [3].
3. **Memory is separate from the conversation.** The memory store is preview as of December 2026 and is created with `project.beta.memory_stores.create(...)`, with options for chat summaries and user profiles [2][6]. Use conversations for the current case and memory for facts that should carry across cases. Test memory carefully before you depend on it.

Tool authentication options include keys, Microsoft Entra (agent or project managed identity), OAuth identity passthrough (On-Behalf-Of) and unauthenticated access where appropriate [1]. MCP itself is covered in the unit on the [Model Context Protocol](https://www.m365.fm/learn/course/ai-agent-engineering-professional/mcp-server-development/).

## Migrating classic code with threads and runs

Classic agents "are now deprecated and will be retired on March 31, 2027" [4]. If you have code that calls `agents.threads.create` and polls `runs.get`, plan the move now.

### What the migration covers

- A migration tool on GitHub converts "agent definitions, thread creation, message creation, and run creation" [3].
- It "doesn't migrate state data like past runs, threads, or messages" [3]. The guide advises: "Start new conversations after migration" [3].
- Historical data stays reachable through the previous API "until it's deprecated" [3].
- `create_agent()` "was removed in v2.0.0" of the SDK [3].

### Code before and after

Before, you created a thread with messages:

```python
thread = client.agents.threads.create(
    messages=[{"role": "user", "content": "..."}],
)
```

After, you create a conversation with items [3]:

```python
conversation = openai.conversations.create(
    items=[{"type": "message", "role": "user", "content": "..."}],
)
```

Before, you created a run and polled. After, you call the agent by reference [3]:

```python
response = openai.responses.create(
    input="...",
    conversation=conversation.id,
    extra_body={"agent_reference": {"name": "my-agent", "type": "agent_reference"}},
)
```

The old `additional_instructions` parameter has no direct equivalent. The guide moves that text into the input and asks you to check if that fits [3].

### Tool changes to plan for

| Classic tool | New agents |
|---|---|
| Azure Functions tool | No new-agent equivalent [3] |
| Connected agents | Replaced by the A2A tool [3] |
| Deep Research tool | Replaced by the Deep Research model with Web Search [3] |
| MCP | Moved to GA [3] |
| Web Search | GA in new agents [3] |
| Image generation | Public preview [3] |

### A migration plan that works

1. Inventory every classic agent, the tools it uses and where threads are stored.
2. Decide what historical threads you must keep. Export them while the previous API still serves them [3].
3. Run the migration tool on a branch and review each change, especially tool loops.
4. Replace Azure Functions tools with function tools or an MCP server.
5. Pick the state pattern per agent (conversation, chain or stateless) and the setup (basic or standard) based on retention needs.
6. Run the four verification checks from the guide [3], then your own regression tests. The next unit shows how to automate those tests with evaluators.
7. Switch traffic and stop creating classic threads well before March 31, 2027 [4].

## Worked example: a travel policy agent for 3,000 employees

A company wants an agent that answers travel policy questions and books nothing. Employees often ask follow-up questions over a few days, for example before and after a manager approval.

**Design decisions:**

| Decision | Choice | Reason |
|---|---|---|
| Agent type | Prompt agent | No custom code, no container to run [1] |
| State pattern | One conversation per employee case | Users return after approval; history must survive between days [2] |
| Setup | Standard setup with own Cosmos DB, TTL 120 days | Finance wants a record through the quarter; basic setup deletes after 60 days [2] |
| Tools | File search over the policy PDF, one function tool to read the employee's grade | The function result appears as an item, so answers can be traced [2] |
| Identity | Function tool calls an internal API with the agent's Entra identity | Least privilege; no shared keys [1][2] |
| Versioning | Each policy update creates a new agent version | Roll back if the new instructions misbehave [1] |

**Flow.** The web app stores the conversation ID next to the employee's case number. On Monday the employee asks if business class is allowed to Singapore. The agent calls the function tool for the employee grade, reads the policy and answers. On Wednesday the employee comes back: "My manager approved it. Do I need anything else?" The app sends a response with the same conversation ID. The agent sees Monday's items, including the grade lookup, and answers about the booking process.

**What could go wrong.** In testing, a case with 40 turns lost the employee grade from the model context. The conversation was complete, but only a subset was sent to the model [2]. The fix was to pass the grade in the input of each new turn from the app, not rely on the first tool call. A second issue: the team first ran the basic setup and discovered after the pilot that early conversations returned `404`. That is the documented 60-day deletion [2].

**Grounding and tests.** The file search tool works for one PDF. When more sources arrive, the team plans to move to a Foundry IQ knowledge base and to add evaluators to the release pipeline. Both are the subject of the [next unit](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-evaluation/).

## Common mistakes

| Mistake | What happens | Fix |
|---|---|---|
| Following a classic tutorial for new code | Code uses `create_agent`, threads and runs, which are removed or deprecated [3][4] | Use `create_version`, conversations and responses |
| Assuming conversations live forever | Basic setup deletes after 60 days; old IDs return `404` [2] | Use standard setup with your TTL, or export |
| Expecting the migration tool to move history | Old threads stay in the previous API [3] | Export what you need before retirement |
| Treating the conversation as the model's memory | Long conversations are truncated for the model, not in storage [2] | Pass key facts in each turn or use memory carefully |
| Storing secrets in instructions or history | Secrets end up in stored items | Use connections and Key Vault [2] |
| Granting roles to the project identity for a hosted agent | Runtime calls fail with 401 or 403 [5] | Assign roles to the agent identity |
| Long idle timeout everywhere | Idle time before suspension is billed per session [5] | Start with the 15-minute default and measure |
| Using Azure Functions tools in new agents | No equivalent exists [3] | Function tools or MCP |
| Letting the client pick any conversation ID | Your app calls the service with its own identity, so one user could load another user's history | Store the conversation ID server side with the user or case and check ownership on every call |

## Limits and licensing (as of December 2026)

- **Pricing model.** Prompt agents: per-call inference plus tool usage. Hosted agents: inference plus tool usage plus container compute. Voice agents: Voice Live and model usage [1]. Current rates are on the Foundry pricing page.
- **Retention.** Basic setup 60 days; standard setup 60-day default TTL that you control [2].
- **Hosted agent sessions.** Sandbox sizes from 0.25 vCPU and 0.5 GiB up to 16 vCPU and 32 GiB, idle timeout 2 to 240 minutes, deletion after 30 days of inactivity, 31 regions listed [5].
- **Private networking.** Available for prompt agents; hosted agents support bring-your-own virtual network [1].
- **Preview items.** Memory, agent optimizer and the Microsoft Copilot harness are marked preview [1][6]. Some voice features are preview [1].
- **Classic agents.** Deprecated, retire March 31, 2027 [4].
- **Roles.** Foundry RBAC roles were renamed; for example, Foundry User was previously Azure AI User, with unchanged role IDs [8].

## FAQ

### What are threads in Foundry Agent Service?

Threads were the conversation sessions of classic agents. They stored messages and handled truncation [4]. In the current service, threads are called conversations and store items such as messages, tool calls and tool outputs [2][3].

### Are Foundry agent threads deprecated?

Yes. Classic agents, which use threads and runs, are deprecated and will be retired on March 31, 2027 [4]. New agents use conversations and responses [3].

### How long does Foundry keep conversation history?

In the basic setup, 60 days, then automatic deletion. In the standard setup, data lives in your own Cosmos DB with a 60-day default TTL that you can change [2].

### What is the difference between a conversation and previous_response_id?

A conversation is a stored object you reuse by ID. `previous_response_id` chains one response to the one before it without a conversation object [2]. Use conversations for chat that users return to, and chaining for short task flows.

### Can I migrate my old threads to conversations?

No. The migration tool converts code, not state. Past threads, runs and messages stay in the previous API, and the guide says to start new conversations after migration [3].

### Where did run steps go?

The migration guide does not mention run steps [3]. Tool calls now appear as items in the response output, for example `function_call` or `file_search_call` [2], and tracing records each model call and tool invocation [1].

### Do hosted agents keep state when they scale to zero?

Yes. Volume-backed sessions keep `$HOME` and `/files` across idle periods, and conversation history persists independently of compute [5]. Sessions are deleted after 30 days of inactivity [5].

## Conclusion and next steps

The word "threads" will keep showing up in search results, old videos and classic samples for a while. For new work, think in agents, conversations, responses and items. Pick the state pattern per agent: a conversation for anything users return to, chaining for short flows, and `store=False` when you must not persist data. Choose the basic or standard setup based on how long you must keep the record, because the 60-day default is a design decision, not a detail. If you have classic code, the March 31, 2027 date sets your schedule, and history does not move by itself.

Next steps:

1. Build the travel policy agent from the steps above in a test project and inspect the items in `response.output`.
2. Decide retention per agent and write it into your design document.
3. If you run classic agents, start the inventory and export plan now.
4. Continue with unit 4, [Foundry IQ and evaluations](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-evaluation/), to ground the agent in knowledge and test it before it ships. For the platform basics, revisit unit 1, [Microsoft Foundry and Azure OpenAI](https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-foundry-azure-openai/). A portal walk-through is in the m365.fm guide to [your first agent in the Foundry portal](https://www.m365.fm/community/u/mirko-p/blog/microsoft-foundry-portal-first-agent-step-by-step/).

All units, the final test and the certificate are on the **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)** course page.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and works as a Microsoft 365 consultant. On m365.fm he publishes explainers and free video courses on Microsoft 365, Copilot, the Power Platform and AI agents.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked in this session. Dates are the "last updated" dates shown on the pages.

1. What is Microsoft Foundry Agent Service? (last updated October 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/agents/overview (S)
2. Build with runtime components in Foundry Agent Service (last updated November 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/runtime-components (S)
3. Migrate to the new Foundry Agent Service (last updated October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/agents/how-to/migrate (S)
4. Threads, Runs, and Messages in the Foundry Agent Service (classic) (last updated March 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry-classic/agents/concepts/threads-runs-messages (S)
5. Hosted agents in Foundry Agent Service (last updated November 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/agents/concepts/hosted-agents (S)
6. Microsoft Foundry capability reference (last updated August 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/concepts/capability-reference (S)
7. Observability in Generative AI (last updated October 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/concepts/observability (S)
8. Microsoft Foundry architecture (last updated August 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/foundry/concepts/architecture (S)

# Editorial notes

- Course: AI Agent Engineering Professional (`ai-agent-engineering-professional`), unit 3 "Foundry Agent Service and threads". Videos: lO3hHUfVdac "Microsoft Foundry Agent Service: Build AI Agents Without Coding" (German transcript used; "10,000 models" not verified; idle billing statement corrected against [5]); WIX-kSDjXN4 "How Azure AI Foundry Threads Make Your AI Enterprise Ready" (English summary used; classic terms, Logic Apps and Azure Functions tooling flagged against [3][4]).
- No pre-written source article for this course. Researched from Microsoft Learn on 2026-12-04.
- Boundaries: Foundry basics and Azure OpenAI are unit 1; harness concept unit 2; Foundry IQ and evaluators unit 4 (linked, not covered); MCP unit 8; A2A unit 9; guardrails unit 11.
- Our interpretation, not a Microsoft statement: run steps map to tool call items in the response output plus tracing. The migration guide does not address run steps [3].
- Date mismatches on Microsoft pages: [1] footer 2026-10-26 vs updated_at 2026-11-24; [2] footer 2026-11-19 vs ms.date 2026-11-18; [3] footer 2026-10-06 vs updated_at 2026-11-24. Footer dates used.
- [3] gives no retirement date; the March 31, 2027 date comes from the classic page [4]. Recheck.
- Code snippets are adapted from [2] and [3]; comments removed so the parser does not read `#` lines as headings. The model name `gpt-5-mini` is from the sample on [2].
- Volatile, recheck: retention defaults [2], hosted agent limits and regions [5], preview labels [1][6], tool availability table [3], SDK minimum version [3].
- Worked example (company, TTL 120 days, 40-turn issue) is our own illustration, not a Microsoft case.

## Review log

### Round 1: draft 2026-12-04

- Draft written from course data, the German transcript of lO3hHUfVdac, the English summary of WIX-kSDjXN4 and 7 Microsoft Learn sources opened today.
- Internal links: course page (3x), units 2 and 4 (previous, next), units 1, 8, 9; blog keys `blog:mirko-p/trace-foundry-agents-application-insights-tokens-latency`, `blog:mirko-p/foundry-agent-managed-identity-401-errors-openapi-tool-fix`, `blog:mirko-p/microsoft-foundry-portal-first-agent-step-by-step` (present in `data/sidebar_related.json`); entity `mirko-peters`. Links not tested live.
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,524.

### Round A: fact check 2026-12-04

- Re-opened sources 1 to 5 and 7. Confirmed: classic retirement "March 31, 2027", 100,000 messages and "persist until explicitly deleted" [4]; migration guide still gives no date, SDK `>=2.3.0`, `create_agent()` removed in v2.0.0, tool table and four checks [3]; runtime objects, 60-day retention, `run-state-v1`, truncation quote, item types, background mode, memory store call [2]; hosted agent idle timeout, 30-day deletion, billing quotes, sandbox sizes, 31 regions, identity split, no traffic splitting [5]; agent types, pricing model, networking, tools, auth options [1].
- Writer open issue (run steps): neither [2] nor [3] mentions run steps; the article already labels the mapping as our reading. Kept.
- Fixed: role rename was cited to [5], which does not mention it; now cited to the architecture page (new source 8). A2A sentence reworded: v1.0 is GA, unversioned requests get v0.3, header or query parameter.
- Not re-opened: source 6 (web fetch budget).

### Round B: critic/SEO/expert 2026-12-04

- Search intent ("threads") answered in the short answer; FAQ (7), course links (2), prev/next links checked; meta title 58, description 151 characters.
- Fixed inconsistency with unit 1: the video's "10,000 models" is Microsoft Learn's current figure, now stated with a link to unit 1.
- Expert gap filled: common mistake on conversation ownership (the app's identity calls the service, so the app must check which user owns a conversation ID). Our advice.
- Keyword added to the building blocks H2.
- Word count H1 to end of conclusion (`wc -w`): 4,575.
