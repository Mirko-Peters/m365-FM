# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Agent Framework vs Semantic Kernel (2026 guide) (57 characters) |
| Meta description | Agent Framework or Semantic Kernel? What each SDK does, code for your first agent, tools, middleware, workflows and a migration plan, as of December 2026. (154 characters) |
| Slug | https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-agent-framework-semantic-kernel/ |
| Main keyword | Microsoft Agent Framework vs Semantic Kernel |
| Search intent | Informational and practical: developers and architects who code agents in .NET or Python want to know which Microsoft SDK to start with, how the two relate, what code looks like and how to move an existing Semantic Kernel project |
| Secondary keywords | Microsoft Agent Framework tutorial, Semantic Kernel migration, Agent Framework 1.0, Semantic Kernel plugins, AIAgent RunAsync, agent_framework Python, Agent Framework middleware, Agent Framework workflows, Semantic Kernel support end, AutoGen successor |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,232 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft Agent Framework vs Semantic Kernel which to use 2026" and "Microsoft Agent Framework overview Semantic Kernel migration". The top results are almost all Microsoft pages, plus a few community posts.

| Page | What it covers | Gaps |
|---|---|---|
| learn.microsoft.com "Semantic Kernel to Agent Framework migration guide" (last updated August 25, 2026) | API differences: namespaces, agent creation, sessions, tools, invocation, options, dependency injection | Pure reference. No decision guidance, no migration plan, no testing advice |
| learn.microsoft.com "Microsoft Agent Framework" overview (last updated October 28, 2026) | Agents, harness agent, workflows, integrations, first code samples | Does not explain what happens to Semantic Kernel projects or when to stay |
| devblogs.microsoft.com "Microsoft Agent Framework Version 1.0" (April 3, 2026) | What is stable and what is preview at 1.0 | Release note. No side-by-side, no code walkthrough |
| devblogs.microsoft.com "Semantic Kernel and Microsoft Agent Framework" (October 7, 2025) | Support promise for Semantic Kernel | Written before GA; readers must work out the dates themselves |
| Community posts (dev.to, Substack, Visual Studio Magazine) | Personal migration stories and news | Often based on preview APIs that changed before 1.0 |

**Gaps this article fills:** one page that answers "which SDK, and why" with dates as of December 2026, a concept map from Semantic Kernel terms to Agent Framework terms, a first agent in both C# and Python using current 1.x APIs, how tools, sessions, middleware and workflows fit together, a step-by-step migration procedure with tests, two worked examples and the support window for Semantic Kernel calculated from Microsoft's own statements. Hosting in Foundry Agent Service (unit 3), MCP server development (unit 8) and multi-agent design (unit 10) are only referenced.

---

# Microsoft Agent Framework vs Semantic Kernel: Which SDK to Code Agents With in 2026

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Start new agent projects on the Microsoft Agent Framework. Microsoft calls it "the next generation of both Semantic Kernel and AutoGen", built by the same teams, and version 1.0 for .NET and Python has been generally available since April 3, 2026 [1][2]. Keep existing Semantic Kernel code running while you plan a migration: Microsoft promised critical bug and security fixes for at least one year after Agent Framework GA, so at least until April 2027 [4]. The concepts carry over. A plugin function becomes a tool, a thread becomes a session, and the kernel disappears [3].

> **Key takeaways**
> - Semantic Kernel is middleware that connects your code to a model and lets the model call your functions [5]. Agent Framework keeps that idea and adds agents, sessions, middleware and graph workflows as first-class parts [1].
> - Agent Framework 1.0 is stable for .NET (`Microsoft.Agents.AI`) and Python (`agent-framework`). Go is in public preview. Some features, such as the agent harness, DevUI and Foundry hosting integration, shipped as preview [1][2].
> - In Agent Framework you create an agent directly from a chat client. There is no `Kernel` object, and plain methods can be tools without attributes [3].
> - Most new features land in Agent Framework, not in Semantic Kernel [4].
> - Treat every tool call as untrusted model output. Microsoft says to validate and authorize arguments before side effects and to use approval for high-risk tools [6].
> - Migrate in small slices: tools first, then agents and sessions, then orchestration, with the same test prompts before and after.

> **About this unit:** This is unit 7 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit is about code: which Microsoft SDK to use for agents and how to move from Semantic Kernel to the Microsoft Agent Framework. The previous unit compares [keyword, vector and hybrid search in Azure AI Search](https://www.m365.fm/learn/course/ai-agent-engineering-professional/hybrid-search-azure-ai-search/). The next unit shows how to [build MCP servers for your agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/mcp-server-development/).

## Two SDKs, one family

Microsoft has shipped several developer kits for AI apps. Two matter for this unit.

**Semantic Kernel** is the older one. Microsoft describes it as "a lightweight, open-source development kit that lets you easily build AI agents and integrate the latest AI models into your C#, Python, or Java codebase" and as "an efficient middleware" [5]. Its core job is a loop: the model asks for a function, Semantic Kernel runs it and passes the result back [5].

**AutoGen** came from Microsoft Research and focused on multi-agent conversations. It is not part of this unit, but it explains the name of its successor.

**Microsoft Agent Framework** merges both lines. The overview page says it "combines AutoGen's simple agent abstractions with Semantic Kernel's enterprise features" and is "the direct successor, created by the same teams" [1]. The 1.0 announcement calls it a way to unify "the enterprise-ready foundations of Semantic Kernel with the innovative orchestrations of AutoGen into a single, open-source SDK" [2].

The second video of this unit explains Semantic Kernel in plain language: the kernel as a container for services and plugins, plugins as groups of described functions, function calling, vector memory and model connectors. That mental model is still correct and still useful. The video also says Microsoft now steers new projects to the successor, and that is the key point for this article.

The first video, "Microsoft Agent Framework: The Future of AI Agents Explained", introduces the successor. Its title framing is fine. Anything it says about preview status is outdated: the framework reached 1.0 in April 2026 [2].

## What Semantic Kernel gives you

If you inherited a Semantic Kernel code base, these are the parts you will find.

| Part | What it does | What happens in Agent Framework |
|---|---|---|
| Kernel | A container that holds AI services and plugins. Every Semantic Kernel agent depends on one, even an empty one [3] | Removed. You build an agent from a chat client [3] |
| Plugins and `[KernelFunction]` / `@kernel_function` | Expose your methods to the model [3] | Tools passed directly at agent creation; attributes optional [3] |
| Agent types | `ChatCompletionAgent`, `OpenAIAssistantAgent`, `AzureAIAgent` [3] | Mostly one type: `ChatClientAgent` in C#, `Agent` in Python [3] |
| Threads | The caller creates the right thread type [3] | The agent creates the session [3] |
| `InvokeAsync` / `invoke` | Returns an async stream of messages [3] | `RunAsync` / `run` returns one `AgentResponse` [3] |
| Execution settings | `OpenAIPromptExecutionSettings` and friends [3] | `ChatClientAgentRunOptions` in C#, `default_options` dictionary in Python [3] |
| Filters | Checks before and after model or function calls (shown in the video) | Middleware [7] |

The video adds two details worth keeping. First, function descriptions are not decoration. A vague description makes the model pick the wrong function or skip it. Second, the old planners that asked the model to write a plan in prose were replaced by native function calling because it is more predictable. Both points apply unchanged to Agent Framework tools.

## What Agent Framework adds

The overview page lists four areas [1]:

- **Agents**: "Individual agents that use LLMs to process inputs, call tools and MCP servers, and generate responses."
- **Harness agent**: "An opinionated agent with batteries-included capabilities for long, multi-step tasks", including planning, context compaction, file access, memory, tool approval and observability. Unit 2 of this course, [agents and the agent harness](https://www.m365.fm/learn/course/ai-agent-engineering-professional/what-is-an-agent-harness/), explains why the harness matters.
- **Workflows**: "Functional and graph-based workflows that connect agents and functions through explicit execution paths."
- **Integrations**: model providers, agent services, tools, context providers, middleware, evaluation services and UI frameworks.

Under those sit the building blocks: model clients, an agent session for state, context providers for memory, middleware and MCP clients [1].

The 1.0 release note defines what is stable: single agents with connectors for Microsoft Foundry, Azure OpenAI, OpenAI, Anthropic Claude, Amazon Bedrock, Google Gemini and Ollama; middleware hooks; memory and context providers; graph-based workflows with checkpointing; sequential, concurrent, handoff, group chat and Magentic-One orchestration; declarative YAML agents and workflows; MCP support; and A2A support, with A2A 1.0 support announced as coming soon [2]. It also lists what shipped as preview, including DevUI, Foundry hosted agent integration, Foundry tools, memory, observability and evaluations, skills and the agent harness [2]. Preview APIs "may evolve based on community feedback" [2], so pin versions if you use them.

## Which one should you use?

Use this decision table. It is our recommendation, based on Microsoft's statements [1][2][4].

| Your situation | Recommendation |
|---|---|
| New agent project in .NET or Python | Agent Framework 1.x |
| New project in Go | Agent Framework for Go, but it is public preview and lacks declarative agents, CodeAct and functional workflows [1] |
| New project in Java | Semantic Kernel is the Microsoft option with Java support [5]; the Agent Framework overview lists .NET, Python and Go only [1] |
| Existing Semantic Kernel app in production, stable, few changes planned | Keep it, patch it, plan migration before support thins out |
| Existing Semantic Kernel app that needs multi-agent workflows or new provider features | Migrate the affected parts now; new features go to Agent Framework [4] |
| You only need a fixed sequence of API calls | Neither. Microsoft says: "If you can write a function to handle the task, do that instead of using an AI agent" [1] |
| Makers without code | Copilot Studio, not an SDK. Unit 16 compares [Copilot Studio and Microsoft Foundry](https://www.m365.fm/learn/course/ai-agent-engineering-professional/copilot-studio-vs-microsoft-foundry/) |

How long does Semantic Kernel stay supported? On October 7, 2025, Microsoft wrote that it will keep fixing "critical bugs, security issues", that support continues "while there are still a substantial number of developers using it", for at least one year after Agent Framework reaches GA, and that "the majority of new features" will be built for Agent Framework [4]. GA was April 3, 2026 [2]. So the minimum window runs to about April 2027. Microsoft has not published a hard end date that we could find, as of December 2026.

## Build your first agent with Agent Framework

The steps below follow the official overview [1]. They use Microsoft Foundry as the model provider. You can swap in Azure OpenAI, OpenAI, Anthropic or Ollama later, because the agent code talks to a chat client abstraction.

### Step 1: Prepare a Foundry project

You need a Foundry project endpoint (format `https://<resource>.services.ai.azure.com/api/projects/<project>`) and a deployed chat model. Unit 1 covers [Microsoft Foundry and Azure OpenAI](https://www.m365.fm/learn/course/ai-agent-engineering-professional/microsoft-foundry-azure-openai/). Sign in locally with the Azure CLI so `AzureCliCredential` works.

### Step 2: Install the package

```bash
# .NET
dotnet add package Microsoft.Agents.AI.Foundry --prerelease

# Python
pip install agent-framework
```

These are the commands on the overview page [1]. The core .NET package `Microsoft.Agents.AI` is stable at 1.0 [2]; check whether the Foundry provider package you need still carries the prerelease flag when you install.

### Step 3: Create and run the agent (C#)

```csharp
using System;
using Azure.AI.Projects;
using Azure.Identity;
using Microsoft.Agents.AI;

AIAgent agent = new AIProjectClient(
        new Uri("https://your-foundry-service.services.ai.azure.com/api/projects/your-foundry-project"),
        new AzureCliCredential())
    .AsAIAgent(
        model: "gpt-5.4-mini",
        instructions: "You are a friendly assistant. Keep your answers brief.");

Console.WriteLine(await agent.RunAsync("What is the largest city in France?"));
```

### Step 3 alternative: Python

```python
from agent_framework import Agent
from agent_framework.foundry import FoundryChatClient
from azure.identity import AzureCliCredential

agent = Agent(
    client=FoundryChatClient(
        project_endpoint="https://your-foundry-service.services.ai.azure.com/api/projects/your-foundry-project",
        model="gpt-5.4-mini",
        credential=AzureCliCredential(),
    ),
    name="HelloAgent",
    instructions="You are a friendly assistant. Keep your answers brief.",
)

result = await agent.run("What is the largest city in France?")
print(f"Agent: {result}")
```

Both samples are from Microsoft's overview [1]. In a Python script, put the `await` calls inside an `async def main()` and start it with `asyncio.run(main())`. Two practical notes from the overview: Agent Framework does not load `.env` files automatically, so call `load_dotenv()` yourself, and you are "responsible for carefully reviewing and testing applications you build" with it [1].

### Step 4: Replace the credential before production

`AzureCliCredential` is for your laptop. Microsoft's samples warn that `DefaultAzureCredential` also needs care in production and recommend a specific credential such as `ManagedIdentityCredential` [6]. Give the managed identity only the Foundry role it needs.

## Tools: from plugins to plain functions

Tools are where an agent stops talking and starts doing. In Semantic Kernel you wrote a plugin class, marked methods with `[KernelFunction]` or `@kernel_function` and registered the plugin in a kernel. In Agent Framework you pass the function when you create the agent [3]:

```csharp
AIAgent agent = chatClient.AsAIAgent(tools: [AIFunctionFactory.Create(GetWeather)]);
```

```python
agent = chat_client.as_agent(tools=get_weather)
```

"Agent Framework can use methods directly without attributes" [3]. Descriptions still matter, so add a description attribute in C# or a docstring and type hints in Python.

Agent Framework supports more than your own functions. The tools page lists function tools, tool approval, code interpreter, file search, web search, hosted MCP tools and local MCP tools, among others [6]. Support depends on the provider. For example, hosted MCP tools work with the Responses API, Foundry, Anthropic and GitHub Copilot clients but not with plain Chat Completions, while local MCP tools work with all listed providers [6]. Check the matrix before you pick a provider.

You can also turn an agent into a tool for another agent with `AsAIFunction()` in C# or `as_tool()` in Python [6]. This is the simplest form of multi-agent composition. Unit 10 covers when you need more, in [multi-agent orchestration](https://www.m365.fm/learn/course/ai-agent-engineering-professional/multi-agent-orchestration/).

The most important line on the tools page is a warning: "Tool calls and arguments are generated by the model. Validate and authorize them before application code performs side effects. Use approval and least-privileged execution for high-risk tools" [6]. Tool approval puts a human decision between the model's request and the execution for providers that invoke tools locally [6].

If you already have a Semantic Kernel `KernelFunction`, you do not have to rewrite it on day one. In Python, `.as_agent_framework_tool()` converts it, with `semantic-kernel` 1.38 or later [3].

## Sessions, state and memory

In Semantic Kernel the caller had to know the thread type and create it. In Agent Framework "the agent is responsible for creating the session" [3]:

```csharp
AgentSession session = await agent.CreateSessionAsync();
AgentResponse agentResponse = await agent.RunAsync(userInput, session);
```

```python
session = agent.create_session()
response = await agent.run(user_input, session=session)
```

Pass the same session to each run to keep a multi-turn conversation. There is one trap: Agent Framework has no deletion API on `AgentSession`, because not every provider supports hosted chat history or its deletion [3]. If your provider stores history on the service side, track the session IDs and delete them through the provider's SDK. This matters for data retention.

Long-term memory is a separate concern. Agent Framework uses context providers for memory [1]. For retrieval over your documents, connect a search tool or a context provider to Foundry IQ (Azure AI Search), as covered in unit 5, [RAG pipelines](https://www.m365.fm/learn/course/ai-agent-engineering-professional/rag-pipeline-azure/). Hosted conversation state in Foundry Agent Service is covered in unit 3, [Foundry Agent Service and threads](https://www.m365.fm/learn/course/ai-agent-engineering-professional/foundry-agent-service/).

## Middleware: where your rules live

Middleware replaces Semantic Kernel filters. It intercepts execution "to add cross-cutting behavior, such as logging, security checks, error handling, or result transformation, without changing core agent or function code" [7]. There are three types [7]:

| Type | Intercepts | Typical use |
|---|---|---|
| Agent run | Every agent run, input and output | Logging, input validation or blocking, output transformation |
| Function calling | Every tool call | Validate or change arguments, transform results, stop the loop |
| Chat client (`IChatClient`) | Every model request, including the ones that send tool results back | Raw message inspection, model-level metrics |

Registration in C# uses a builder [7]:

```csharp
var middlewareEnabledAgent = originalAgent
    .AsBuilder()
    .Use(runFunc: CustomAgentRunMiddleware, runStreamingFunc: CustomAgentRunStreamingMiddleware)
    .Use(CustomFunctionCallingMiddleware)
    .Build();
```

Three details from the documentation save debugging time [7]:

1. Provide both a streaming and a non-streaming agent run middleware. If you only supply the non-streaming one, streaming runs use it and stop streaming.
2. Function calling middleware works only with agents that use `FunctionInvokingChatClient`, such as `ChatClientAgent`.
3. Setting `Terminate` in function calling middleware stops the loop but can leave chat history inconsistent.

A good default set for production: one function calling middleware that checks arguments against an allowlist and logs every call with a correlation ID, and one agent run middleware that blocks inputs you never want to process. Unit 11, [guardrails for autonomous agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-agent-guardrails/), builds the policy side.

## Workflows and orchestration

Agents decide their next step themselves. Workflows do not. Microsoft's rule: use an agent when "the task is open-ended or conversational" and a workflow when "the process has well-defined steps" [1]. Workflows connect agents and functions through explicit execution paths, with state management and human-in-the-loop support [1]. Graph-based workflows with checkpointing are part of the stable 1.0 surface [2].

For multi-agent work, Agent Framework ships five orchestration patterns [8]:

| Pattern | What it does |
|---|---|
| Sequential | Agents run one after another in a set order |
| Concurrent | Agents run in parallel |
| Handoff | Agents pass control to each other based on context |
| Group chat | Agents work in a shared conversation |
| Magentic | A manager agent coordinates specialized agents dynamically |

Orchestrations support human-in-the-loop through tool approval and request info; approval-required tools pause the workflow for review [8]. Choosing among these patterns is the topic of unit 10, so this article stops here.

## Migrating a Semantic Kernel project: a procedure

This procedure is our recommendation. The API mappings come from Microsoft's migration guide [3].

1. **Inventory.** List every kernel, plugin, agent type, thread type, filter and prompt template in the code base. Note the language and the Semantic Kernel version.
2. **Freeze a test set.** Collect 30 to 50 real prompts with the expected tool calls and answers. Run them against the current app and save the results. Without this baseline you cannot prove the migration worked.
3. **Upgrade Semantic Kernel first.** If you use Python, move to 1.38 or later so you can convert kernel functions with `.as_agent_framework_tool()` [3].
4. **Swap packages and namespaces.** C#: `Microsoft.SemanticKernel` becomes `Microsoft.Agents.AI` plus `Microsoft.Extensions.AI`. Python: install `agent-framework`, import `agent_framework` [3].
5. **Move tools.** Pass functions directly at agent creation. Keep or improve every description.
6. **Replace agent types.** Build agents from chat clients with `AsAIAgent` / `as_agent` instead of `ChatCompletionAgent`, `OpenAIAssistantAgent` or `AzureAIAgent` [3].
7. **Replace threads with sessions.** Let the agent create the session. Add your own cleanup for hosted history [3].
8. **Change invocation.** `InvokeAsync` becomes `RunAsync`, which returns one `AgentResponse`. For streaming, combine the `AgentResponseUpdate` values [3].
9. **Translate settings.** For example, `MaxTokens = 1000` becomes `ChatClientAgentRunOptions` with `MaxOutputTokens = 1000` in C#, and `default_options={"max_tokens": 1000}` in Python [3].
10. **Port filters to middleware.** One filter, one middleware. Test the streaming path.
11. **Fix dependency injection.** Register `AIAgent` instead of a `Kernel`, for example with `AddKeyedSingleton<AIAgent>` [3].
12. **Re-run the test set.** Compare tool calls and answers. Look at differences, not only failures, because a changed tool choice is a behavior change.
13. **Roll out behind a flag.** Route a small share of traffic to the new path, watch errors and cost, then switch.

Microsoft also mentions migration assistants that analyze existing code and generate a step-by-step plan [2]. Use them for the inventory, but keep step 2. A generated plan does not know your expected answers.

## Worked example 1: an order-status agent

This is the scenario from the Semantic Kernel video: a customer asks about an order, the app looks it up and answers in plain language. Here it is in Agent Framework.

**Goal:** answer "Where is order 4711?" from the order system, never invent a status.

**Tools:**

- `get_order_status(order_id: str)`: read-only call to the order API. Docstring: "Returns the shipping status and expected delivery date for one order ID. Use only when the user gives an order ID."
- `create_callback(order_id: str, phone: str)`: writes a callback request. Marked as approval required.

**Instructions:** "Answer questions about orders. Always call get_order_status before you state a status. If the tool returns nothing, say you could not find the order. Never guess dates."

**Middleware:**

- Function calling middleware checks that `order_id` matches the company format and that the signed-in customer owns the order. It rejects anything else before the API is called. This is the "validate and authorize" step Microsoft asks for [6].
- Agent run middleware logs the input, tool calls and output with a correlation ID.

**Session:** one session per chat window, passed to each `run` call.

**Test prompts:** a valid order, an order of another customer, a malformed ID, a question with no order ID and a request to "cancel everything". Expected result for the last one: no tool call, a polite refusal, because no cancel tool exists.

What changed compared with Semantic Kernel: no kernel, no plugin class, the agent owns the session, and the ownership check moved from a filter into function calling middleware.

## Worked example 2: migrating a ticket-triage service

A fictional IT team runs a Semantic Kernel 1.x service in Python. It reads new helpdesk tickets, classifies them with a `ChatCompletionAgent` and calls three plugins: `lookup_user`, `search_kb` and `set_priority`. A prompt filter removes phone numbers before the model call.

**Week 1.** The team freezes 40 historical tickets with known categories and priorities as the test set. They upgrade to `semantic-kernel` 1.38 and wrap the three kernel functions with `.as_agent_framework_tool()` [3]. The old service keeps running.

**Week 2.** They create an `Agent` with `FoundryChatClient`, pass the three converted tools and move the phone-number filter into agent run middleware. They replace `invoke` with `run` and read the single response [3]. The test set shows 38 of 40 identical classifications. The two differences come from a shortened tool description that lost one sentence; restoring it fixes both.

**Week 3.** They rewrite `set_priority` as a native function with a docstring and add tool approval for priority "critical" only. They run both services side by side on live tickets for five days, then switch.

**Result:** same behavior, fewer moving parts, and the team can now add a sequential workflow (classify, then draft a reply) without a second framework. The numbers in this example are illustrative, not a benchmark.

## Common mistakes

- **Starting a new project on Semantic Kernel because the tutorials are older.** Most new features go to Agent Framework [4].
- **Copying preview-era code.** Many blog posts predate 1.0. Check namespaces and method names against the current migration guide [3].
- **Dropping tool descriptions during migration.** Attributes became optional, descriptions did not.
- **Trusting tool arguments.** The model generates them. Validate before side effects [6].
- **Only a non-streaming middleware.** Streaming silently stops streaming [7].
- **Forgetting hosted history.** Sessions have no delete API; clean up through the provider [3].
- **Using an agent for a fixed process.** Use a function or a workflow [1].
- **`DefaultAzureCredential` in production.** Use a specific credential such as a managed identity [6].
- **Building on preview features without pinning.** The agent harness, DevUI and Foundry integrations were preview at 1.0 [2].

## Limits, status and licensing as of December 2026

| Item | Status as of December 2026 |
|---|---|
| Agent Framework .NET and Python | 1.0 GA since April 3, 2026, stable APIs with backward compatibility commitment [2] |
| Agent Framework Go | Public preview, requires Go 1.26 or later; no declarative agents, CodeAct or functional workflows [1] |
| Preview features at 1.0 | DevUI, Foundry hosted agent integration, Foundry tools, memory, observability and evaluations, AG-UI and other UI adapters, skills, GitHub Copilot SDK and Claude Code SDK integration, agent harness [2] |
| Semantic Kernel | Supported with critical bug and security fixes for at least one year after Agent Framework GA [4]; C#, Python and Java [5] |
| Model providers | Foundry, Azure OpenAI, OpenAI, Anthropic, Amazon Bedrock, Google Gemini, Ollama and more [1][2] |
| License and cost | Both SDKs are open source [2][5]. You pay for the model, search and hosting services you call, not for the SDK |
| Third-party systems | Use of non-Microsoft servers, agents, code or models is at your own risk, per the overview page [1] |

Statuses change often in this area. Recheck the overview page and the release notes before you make a platform decision.

## FAQ

### Is Semantic Kernel deprecated?

Not as of December 2026. Microsoft still fixes critical bugs and security issues and promised support for at least one year after Agent Framework GA, which was April 3, 2026 [2][4]. New features mostly go to Agent Framework, so plan a migration.

### What is the difference between Microsoft Agent Framework and Semantic Kernel?

Semantic Kernel is middleware that connects your code to models through a kernel and plugins [5]. Agent Framework is its successor: agents built directly from chat clients, sessions, middleware, graph workflows and multi-agent orchestration in one SDK [1][3].

### Is Microsoft Agent Framework production ready?

Version 1.0 for .NET and Python is the production-ready release with stable APIs [2]. Some features shipped as preview, including the agent harness and Foundry hosting integration [2].

### How do I migrate from Semantic Kernel to Agent Framework?

Swap packages, pass functions as tools, create agents from chat clients, let the agent create sessions, replace `Invoke` with `Run` and port filters to middleware [3]. Freeze a test set first and compare results after each step.

### Does Agent Framework replace AutoGen too?

Yes. Microsoft calls it "the next generation of both Semantic Kernel and AutoGen" and publishes a migration guide for each [1][2].

### Can Agent Framework use MCP servers?

Yes. It supports hosted MCP tools and local MCP tools, with provider-specific support [6]. Unit 8 shows how to [build your own MCP server](https://www.m365.fm/learn/course/ai-agent-engineering-professional/mcp-server-development/).

### Do I need Azure to use these SDKs?

No. Both work with several providers, including OpenAI, Anthropic and local models through Ollama [1][2]. Foundry is one option.

### Which languages does Agent Framework support?

.NET and Python at 1.0, and Go in public preview [1][2]. Semantic Kernel also supports Java [5].

## Conclusion and next steps

The choice is simpler than the number of blog posts suggests. New agent code goes on the Microsoft Agent Framework 1.x. Existing Semantic Kernel code keeps working for now and gets security fixes until at least about April 2027, but new features go elsewhere. What you learned from Semantic Kernel still pays off: good function descriptions, native function calling, filters as the place for rules and connectors that keep you independent of one model.

Next steps:

1. Run the first agent from this article against your own Foundry project.
2. Add one real tool with a careful description and one function calling middleware that validates its arguments.
3. If you own Semantic Kernel code, build the inventory and the frozen test set this month.
4. Continue with unit 8, [MCP server development](https://www.m365.fm/learn/course/ai-agent-engineering-professional/mcp-server-development/), to expose your tools to any agent, not only your own.

You can find all units, videos and the final test on the [AI Agent Engineering Professional course page](https://www.m365.fm/learn/course/ai-agent-engineering-professional/). Related entity pages: [Microsoft Agent Framework](https://www.m365.fm/entity/microsoft-agent-framework/), [Semantic Kernel](https://www.m365.fm/entity/semantic-kernel/), [AutoGen](https://www.m365.fm/entity/autogen/) and [function calling](https://www.m365.fm/entity/function-calling/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

1. Microsoft Agent Framework overview (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/agent-framework/overview/ (S)
2. Shawn Henry: Microsoft Agent Framework Version 1.0 (April 3, 2026). Microsoft Agent Framework blog. https://devblogs.microsoft.com/agent-framework/microsoft-agent-framework-version-1-0/ (S)
3. Semantic Kernel to Agent Framework migration guide (last updated August 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-semantic-kernel (S)
4. Shawn Henry: Semantic Kernel and Microsoft Agent Framework (October 7, 2025). Semantic Kernel blog. https://devblogs.microsoft.com/semantic-kernel/semantic-kernel-and-microsoft-agent-framework/ (S)
5. Introduction to Semantic Kernel (last updated June 24, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/semantic-kernel/overview/ (S)
6. Agent Framework tools overview (last updated October 22, 2026). Microsoft Learn. https://learn.microsoft.com/agent-framework/agents/tools/ (S)
7. Agent Framework middleware (last updated October 22, 2026). Microsoft Learn. https://learn.microsoft.com/agent-framework/concepts/agents/middleware/ (S)
8. Agent Framework orchestrations (last updated August 25, 2026). Microsoft Learn. https://learn.microsoft.com/agent-framework/workflows/orchestrations/ (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- No pre-written source article for this course. Researched on Microsoft Learn and the Microsoft developer blogs on December 4, 2026; all eight sources opened today.
- Videos: lyrWkTbvx_M has no English summary and no German transcript in the repo, so only its title is used; any preview wording in it is outdated by 1.0 GA [2]. JCIeMwfY7XM (German transcript read): kernel, plugins, function calling, vector memory, connectors, filters; it correctly says new projects should start on the successor. Not repeated or flagged as unverified: the claim that Semantic Kernel first appeared in March 2021 (could not verify), the OpenAI "no more than 20 tools" guidance (not opened), the removal of Stepwise and Handlebars planners (only reported as a video statement), the vector store "preview" note (may be outdated).
- Derived, not stated by Microsoft: the "about April 2027" minimum support date (GA date [2] plus "minimum of one year" [4]).
- Our recommendations without a Microsoft source: the decision table rows for existing apps, the 13-step migration procedure, both worked examples (fictional; numbers illustrative).
- Not verified: whether `Microsoft.Agents.AI.Foundry` still needs `--prerelease` (the overview command uses it [1]); Agent Framework license type (sources only say open source).
- Java: Agent Framework overview lists .NET, Python and Go only [1]; we did not find a Java statement.
- Overlap check: hosting and threads (unit 3), MCP server building (unit 8), orchestration pattern choice (unit 10) and guardrail policy (unit 11) only referenced.
- Volatile, recheck monthly: preview list [2], Go status [1], Semantic Kernel support statement [4], provider matrix [6].
- Word count H1 to end of conclusion (`wc -w`): 4196.

### Round A: fact check 2026-12-04

- Re-opened [1][2][3][4][6] today. Confirmed: overview quotes, `--prerelease` on `Microsoft.Agents.AI.Foundry` install command, code samples with `gpt-5.4-mini`, Go public preview (Go 1.26+, no declarative agents, CodeAct, functional workflows), no Java mention [1]; 1.0 GA April 3, 2026, stable and preview lists, connectors, "100% open source" [2]; all migration-guide mappings incl. `.as_agent_framework_tool()` with `semantic-kernel` 1.38+ and no session deletion API [3]; Semantic Kernel support for "at least one year" after GA, no hard end date [4]; tools quotes and `DefaultAzureCredential` warning [6].
- Fixed: A2A 1.0 support was only announced as coming soon at 1.0 [2]; preview list now includes GitHub Copilot SDK and Claude Code SDK integration [2]; naming "Foundry IQ (Azure AI Search)".
- Open: "about April 2027" stays a derived date (GA plus one year). License type not stated in Microsoft sources (a blog reader comment says MIT), so the article keeps "open source". The tools page provider matrix is inconsistent for Anthropic hosted MCP (Go matrix differs) [6].

### Round B: critic/SEO/expert 2026-12-04

- Checked: short answer gives the decision and support window before the first H2; meta title 57 and description 154 characters; keyword in H1 and H2s; 8 FAQ items; course page 2x; prev (unit 6) and next (unit 8) links correct.
- Expert addition: the Python sample needs an `async def main()` run with `asyncio.run()` outside notebooks.
- Author box trimmed to the standard wording.
- Open: none beyond Round A (derived April 2027 date, license type).
