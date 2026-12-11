---
title: "What Is Semantic Kernel? And Should You Still Use It in 2026?"
summary: "Semantic Kernel is Microsoft's open-source SDK that connects app code to AI models. Keep it for existing apps and Java; start new agents on Agent Framework."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [semantic-kernel, microsoft-agent-framework, autogen, ai-agent, mcp, azure-openai, microsoft-foundry]
video: JCIeMwfY7XM
video_title: "Semantic Kernel Simply Explained"
video_date: 2026-11-29
keypoints:
  - "Semantic Kernel is an open-source development kit from Microsoft for C#, Python and Java that sits as middleware between your code and an AI model."
  - "The kernel is a dependency injection container that holds the AI services and plugins your app needs."
  - "Plugins expose your own functions to the model. You can import them from native code, an OpenAPI specification or an MCP server."
  - "The Stepwise and Handlebars planners are deprecated and removed. Function calling is now the way Semantic Kernel plans and runs tasks."
  - "Microsoft Agent Framework is the direct successor to Semantic Kernel and AutoGen and reached version 1.0 for .NET and Python on April 3, 2026."
  - "Existing Semantic Kernel projects are still supported, but most new features go to Agent Framework."
faq:
  - q: "Is Semantic Kernel free?"
    a: "Yes. The SDK is open source and free to use. You pay for the AI models and services it calls, such as Azure OpenAI, OpenAI or a vector database, not for the kit itself."
  - q: "Is the Semantic Kernel Agent Framework the same as Microsoft Agent Framework?"
    a: "No. The Semantic Kernel Agent Framework is the agent layer inside Semantic Kernel, with types such as ChatCompletionAgent. Microsoft Agent Framework is a separate, newer SDK with its own packages (Microsoft.Agents.AI and agent-framework) that succeeds Semantic Kernel and AutoGen."
  - q: "Does Semantic Kernel support MCP?"
    a: "Yes. Microsoft Learn lists three ways to import plugins: native code, an OpenAPI specification or an MCP server. Microsoft recommends starting with native code plugins, moving to OpenAPI specifications when you share plugins across languages, and creating an MCP server from your kernel when other applications need to consume your plugins as a service."
  - q: "Does Microsoft Agent Framework support Java?"
    a: "Not as of December 2026. The Agent Framework overview on Microsoft Learn lists .NET, Python and Go, with Go in public preview. Semantic Kernel remains the Microsoft agent SDK for Java."
  - q: "Is Semantic Kernel the same as Microsoft 365 Copilot?"
    a: "No. Microsoft 365 Copilot is a finished product people use at work. Semantic Kernel is a developer SDK you add to your own application to build AI features and agents."
---

Semantic Kernel is a free, open-source development kit from Microsoft that connects your C#, Python or Java code to large language models and lets the model call functions in your code. Its successor, Microsoft Agent Framework, reached version 1.0 on April 3, 2026. Short answer: keep Semantic Kernel for existing apps and Java code, and start new agent projects on Agent Framework.

## What is Semantic Kernel in plain terms?

Semantic Kernel is a library you install into an application you already build. It is not an app, not a chatbot and not a model.

Microsoft Learn describes it as "a lightweight, open-source development kit that lets you easily build AI agents and integrate the latest AI models into your C#, Python, or Java codebase." Elsewhere on the same page Microsoft calls it middleware, and that is the key idea. When the model wants to run a function, Semantic Kernel translates that request into a real function call in your code and passes the result back to the model.

Example: a customer asks about an order. The model can't read your order database, but Semantic Kernel lets it call your `GetOrderStatus` function and answer with real data.

A minimal Python version, based on the Microsoft Learn quick start (imports and the async main wrapper omitted; the `LightsPlugin` class holds functions marked with `@kernel_function`):

```python
kernel = Kernel()
chat = AzureChatCompletion(deployment_name="...", api_key="...", base_url="...")
kernel.add_service(chat)
kernel.add_plugin(LightsPlugin(), plugin_name="Lights")

settings = AzureChatPromptExecutionSettings()
settings.function_choice_behavior = FunctionChoiceBehavior.Auto()
history = ChatHistory()
history.add_user_message("Please turn on the lamp")
result = await chat.get_chat_message_content(chat_history=history, settings=settings, kernel=kernel)
```

`FunctionChoiceBehavior.Auto()` lets the model pick and call the plugin functions on its own.

## What are the main parts of Semantic Kernel?

Five building blocks cover most Semantic Kernel projects.

| Part | What it does | What to know |
|---|---|---|
| Kernel | Dependency injection container for AI services and plugins | Lightweight. Microsoft recommends creating it as a transient service, one per use |
| Plugins | Groups of your functions exposed to the model | Import from native code, OpenAPI or an MCP server |
| Function calling | The model asks for a function by name, the kit runs it and returns the result | Replaced the old Stepwise and Handlebars planners |
| AI service connectors | One interface for many model providers | Azure OpenAI, OpenAI, Google (Gemini), Mistral, Anthropic, Bedrock, Ollama and more |
| Vector store connectors | Memory and retrieval (RAG) over vector databases | Still marked preview, breaking changes possible |

### The kernel

The kernel is the central object. When you invoke a prompt, it selects the best AI service, builds the prompt from your template, sends it, parses the response and returns it to your app. You can attach events and middleware at each step. For your own checks, Semantic Kernel has filters that run before and after function calls and prompt rendering, which Microsoft positions as the place for responsible AI rules such as PII redaction.

Because the plugin collection is mutable, Microsoft recommends creating a new kernel for each use. It's only a container, so this adds almost no overhead.

### Plugins and function descriptions

A plugin is a group of functions you expose to the model. Each function needs a clear description of its inputs, output and side effects. If the AI can't understand the description, it won't call the function correctly.

Microsoft Learn advises no more than 20 tools in a single API call, ideally no more than 10, and points to OpenAI's finding that tool selection gets worse once 10 to 20 tools are defined. My rule of thumb: if you're past 10 functions, split the work into smaller agents or load only the plugins a request needs.

### Function calling instead of planners

Early versions used planners that asked the model to write a plan in text. The Stepwise and Handlebars planners have been deprecated and removed in Python, .NET and Java. Function calling is now the primary way Semantic Kernel plans and runs tasks: the model requests a function, the kit runs it, and the loop repeats until the task is done.

## Which languages and models does Semantic Kernel support?

Semantic Kernel ships for C#, Python and Java, and version 1.0 and later come with a commitment to non-breaking changes. You install it with `dotnet add package Microsoft.SemanticKernel`, `pip install semantic-kernel`, or the Maven group `com.microsoft.semantic-kernel`.

The languages are not equal. Java has fewer chat connectors (Azure OpenAI, OpenAI, Google (Gemini) and OpenAI-compatible endpoints), no OpenTelemetry logging, and no text-to-image or audio modalities. Check the supported languages page first.

## Is Semantic Kernel being replaced by Microsoft Agent Framework?

Yes, for new work. Microsoft Learn calls Agent Framework "the direct successor, created by the same teams" and "the next generation of both Semantic Kernel and AutoGen." It combines AutoGen's agent abstractions with Semantic Kernel's enterprise features such as state management, filters and telemetry, and adds workflows for multi-agent orchestration.

Here is the current status:

| Item | Status as of December 2026 |
|---|---|
| Agent Framework for .NET and Python | Version 1.0 released April 3, 2026, described as production-ready with stable APIs |
| Agent Framework for Go | Public preview |
| Packages | Some provider packages (for example the .NET Foundry provider) still install with `--prerelease` |
| Semantic Kernel | Supported: critical bug and security fixes; some preview features still move to GA |
| New features | Mostly built for Agent Framework |
| Support promise | At least one year after Agent Framework is generally available |

Microsoft is pushing the move: the 1.0 announcement says "Now is the time to migrate." It hasn't published a hard end date for Semantic Kernel. If you count the 1.0 release as general availability, the promise runs until at least April 2027. That date is my reading, not a Microsoft statement.

### What changes when you migrate?

The ideas carry over, the code doesn't. According to the migration guide, agents in Agent Framework no longer depend on a `Kernel` instance; you create them from a chat client. There is no plugin concept: you pass functions as a list of tools. Threads become sessions, and the packages change to `Microsoft.Agents.AI` in C# and `agent-framework` in Python. In Python, existing `KernelFunction` objects can be turned into Agent Framework tools with `.as_agent_framework_tool()`, which needs semantic-kernel 1.38 or higher.

## When should you use Semantic Kernel instead of Agent Framework?

Use Semantic Kernel when you maintain an existing Semantic Kernel app, or when you need Java. Start new agent projects on Agent Framework.

| Situation | My recommendation |
|---|---|
| Existing Semantic Kernel app in production | Stay, plan migration on your normal release cycle |
| New agent project in .NET or Python | Start with Agent Framework |
| Java codebase | Semantic Kernel, since Agent Framework lists .NET, Python and Go |
| Multi-agent orchestration | Agent Framework workflows |
| No code at all | Copilot Studio, not an SDK |

Microsoft's own post on the topic says it is "perfectly fine" to keep using Semantic Kernel for existing projects or when you need to ship quickly. My recommendation: don't rewrite a working app just because a successor exists. Migrate when you next rework the agent logic anyway, and write new plugins as plain, well-described functions so they move over with little effort.

If you build multi-agent systems, our guide to [building a multi-agent orchestrator with Microsoft Foundry](https://www.m365.fm/community/u/mirko-p/blog/build-a-multi-agent-orchestrator-with-microsoft-foundry/) covers the Agent Framework patterns. For agent-to-agent calls, see [what the A2A protocol is](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-a2a-protocol-agent2agent-explained/). If you're still choosing between low-code and pro-code, start with [three ways to build AI agents in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-ai-agents-in-microsoft-365-three-ways-compared/).

## Related

- [Semantic Kernel](https://www.m365.fm/entity/semantic-kernel/)
- [Microsoft Agent Framework](https://www.m365.fm/entity/microsoft-agent-framework/)
- [AutoGen](https://www.m365.fm/entity/autogen/)

## Sources

- [What is Semantic Kernel? (Microsoft Learn)](https://learn.microsoft.com/semantic-kernel/overview/)
- [Understanding the kernel (Microsoft Learn)](https://learn.microsoft.com/en-us/semantic-kernel/concepts/kernel)
- [What is a plugin? (Microsoft Learn)](https://learn.microsoft.com/en-us/semantic-kernel/concepts/plugins/)
- [Planning (Microsoft Learn)](https://learn.microsoft.com/en-us/semantic-kernel/concepts/planning)
- [Vector store connectors, preview (Microsoft Learn)](https://learn.microsoft.com/en-us/semantic-kernel/concepts/vector-store-connectors)
- [Supported languages (Microsoft Learn)](https://learn.microsoft.com/en-us/semantic-kernel/get-started/supported-languages)
- [Microsoft Agent Framework overview (Microsoft Learn)](https://learn.microsoft.com/agent-framework/overview/)
- [Semantic Kernel to Agent Framework migration guide (Microsoft Learn)](https://learn.microsoft.com/en-us/agent-framework/migration-guide/from-semantic-kernel/)
- [Semantic Kernel and Microsoft Agent Framework (Microsoft devblogs)](https://devblogs.microsoft.com/semantic-kernel/semantic-kernel-and-microsoft-agent-framework/)
- [Filters (Microsoft Learn)](https://learn.microsoft.com/en-us/semantic-kernel/concepts/enterprise-readiness/filters)
- [Quick start guide (Microsoft Learn)](https://learn.microsoft.com/en-us/semantic-kernel/get-started/quick-start-guide)
- [Semantic Kernel Agent Framework (Microsoft Learn)](https://learn.microsoft.com/en-us/semantic-kernel/frameworks/agent/)
- [Microsoft Agent Framework 1.0 (Microsoft devblogs)](https://devblogs.microsoft.com/agent-framework/?p=5212)
