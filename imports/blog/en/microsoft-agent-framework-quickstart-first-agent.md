---
title: "Microsoft Agent Framework Quickstart: Build Your First Agent"
summary: "Microsoft Agent Framework quickstart: install the Foundry package, sign in to Azure, create an agent in Python or C#, then add a tool, a session and approval."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [microsoft-agent-framework, ai-agent, microsoft-foundry, python, dotnet, mcp]
video: 6cU8ssSH0Fc
video_title: "AI Agents vs Chatbots: What’s the Real Difference?"
video_date: 2026-12-13
keypoints:
  - "The Microsoft Learn quickstart builds the first agent against a Microsoft Foundry project with a model deployment."
  - "Python installs with pip install agent-framework-foundry azure-identity. The .NET quickstart uses the Microsoft.Agents.AI.Foundry package with --prerelease."
  - "The Python sample signs in with AzureCliCredential after az login. The C# sample uses DefaultAzureCredential."
  - "Microsoft recommends a specific credential such as ManagedIdentityCredential instead of DefaultAzureCredential in production."
  - "An agent session keeps conversation history across calls, so the agent remembers earlier turns."
  - "Tools that change data can require human approval: approval_mode on the Python @tool decorator, ApprovalRequiredAIFunction in C#."
  - "Agent Framework does not load .env files automatically. Call load_dotenv() or set environment variables yourself."
faq:
  - q: "Do I need a Microsoft Foundry project to try Agent Framework?"
    a: "The official quickstart uses a Foundry project endpoint and a model deployment. The framework itself is not limited to Foundry: Microsoft Learn lists Anthropic, Azure OpenAI, OpenAI and Ollama among the supported providers. You then install the matching provider package instead of the Foundry one."
  - q: "What is the difference between agent-framework and agent-framework-foundry on PyPI?"
    a: "agent-framework-foundry installs agent-framework-core plus the Microsoft Foundry integration. The agent-framework metapackage installs agent-framework-core and many other optional integrations. For a first agent on Foundry, the smaller package is enough."
  - q: "Why does my agent ignore the values in my .env file?"
    a: "Agent Framework does not load .env files automatically. Call load_dotenv() from python-dotenv before you create the agent, or set the environment variables in your shell."
  - q: "Can I use Go instead of Python or C#?"
    a: "Yes, but Agent Framework for Go is in public preview and requires Go 1.26 or later. Microsoft Learn states that declarative agents, CodeAct and functional workflows are not implemented in Go yet."
  - q: "Where do I start if I already have Semantic Kernel or AutoGen code?"
    a: "Microsoft Learn publishes separate migration guides from Semantic Kernel and from AutoGen. Agent Framework is described as the direct successor to both, built by the same teams, so the concepts carry over while the code changes."
---

The Microsoft Agent Framework quickstart takes four steps: create a Microsoft Foundry project with a model deployment, sign in to Azure, install the Foundry package for Python or .NET, and create an `Agent` with instructions. From there you add tools, a session for memory and human approval for risky actions. The Python sample below is about 20 lines of code.

The quickstart at a glance:

1. Create a Microsoft Foundry project and deploy a model.
2. Sign in with `az login` (Python) or any credential that `DefaultAzureCredential` finds (C#).
3. Install `agent-framework-foundry` and `azure-identity`, or `Microsoft.Agents.AI.Foundry` with `--prerelease`.
4. Create an `Agent` with a chat client and instructions, then call `run` or `RunAsync`.
5. Next steps: add a tool, a session for multi-turn memory and approval for risky tools.

## What do you need before the Microsoft Agent Framework quickstart?

You need a Microsoft Foundry project with a deployed model, an Azure credential, and Python or the .NET SDK. Microsoft's quickstart samples call the model through the Foundry project endpoint.

Microsoft Agent Framework is Microsoft's framework for building AI agents and multi-agent workflows in .NET, Python and Go. Microsoft Learn calls it "the direct successor" to Semantic Kernel and AutoGen, created by the same teams. If you are new to the concept, read [what an AI agent is and how it differs from a chatbot](https://www.m365.fm/community/u/mirko-p/blog/what-is-an-ai-agent-vs-chatbot/) first. In short, a chatbot only answers, while an agent reasons, calls tools and acts.

| Item | Python | C# / .NET |
|---|---|---|
| Package | `agent-framework-foundry` plus `azure-identity` | `Microsoft.Agents.AI.Foundry` (`--prerelease`) |
| Sign-in used by the sample | `AzureCliCredential` after `az login` | `DefaultAzureCredential` |
| Configuration | `project_endpoint` and `model` in code | `AZURE_OPENAI_ENDPOINT`, optional `AZURE_OPENAI_DEPLOYMENT_NAME` |
| Run call | `await agent.run(...)` | `await agent.RunAsync(...)` |
| Streaming | Not shown in the quickstart | `agent.RunStreamingAsync(...)` |

Go is also available, but it is in public preview and needs Go 1.26 or later.

## How do you install Microsoft Agent Framework?

You install it as packages, with no separate server. For Python:

```bash
pip install agent-framework-foundry azure-identity
```

`agent-framework-foundry` pulls in `agent-framework-core` with the Foundry integration. The bigger `agent-framework` metapackage adds many optional integrations you don't need for a first test. For .NET:

```bash
dotnet add package Microsoft.Agents.AI.Foundry --prerelease
```

One trap: Agent Framework does not load `.env` files on its own. If you keep the endpoint in a `.env` file, call `load_dotenv()` before you create the agent.

## How do you create your first agent in Python?

You create an `Agent` with a chat client and instructions, then call `run`. Sign in with `az login` first, because the sample uses your Azure CLI credentials.

```python
import asyncio
from agent_framework import Agent
from agent_framework.foundry import FoundryChatClient
from azure.identity import AzureCliCredential

async def main() -> None:
    agent = Agent(
        client=FoundryChatClient(
            project_endpoint="https://your-account.services.ai.azure.com/api/projects/your-project",
            model="<your-model-deployment>",
            credential=AzureCliCredential(),
        ),
        instructions="You are a friendly assistant. Keep your answers brief.",
    )
    print(await agent.run("What is the largest city of France?"))

if __name__ == "__main__":
    asyncio.run(main())
```

Save it as `hello_agent.py` and run `python hello_agent.py`. The `model` value is the name of your deployment in Foundry, not the model family name.

### What does the same agent look like in C#?

In C#, you turn an `AIProjectClient` into an `AIAgent` with `AsAIAgent`, passing the model, instructions and a name. `RunAsync` returns the answer, and `RunStreamingAsync` streams it as it is generated. The sample reads the endpoint from `AZURE_OPENAI_ENDPOINT` and falls back to `gpt-4o-mini` if no deployment name is set.

My recommendation: set the deployment name explicitly. A silent fallback to a model you didn't deploy produces a confusing error on the first run.

## How do you add a tool to an Agent Framework agent?

You give the agent a function and register it in `tools`. The model reads the function's description and decides when to call it.

In C#, you describe the method and its parameters with `[Description]` attributes and pass it as `tools: [AIFunctionFactory.Create(GetWeather)]`. In Python, the sample uses the `@tool` decorator. Tools can also be MCP servers. Microsoft Learn describes agents as components that "call tools and MCP servers", so an existing MCP server can become a tool without custom integration code.

My rule of thumb: start with one read-only tool. A tool that only reads data can't do harm if the model calls it at the wrong time.

## How do you make the agent remember earlier messages?

You create an agent session and pass it to every run. Without a session, each call starts from scratch.

```csharp
AgentSession session = await agent.CreateSessionAsync();
Console.WriteLine(await agent.RunAsync("My name is Alice and I love hiking.", session));
Console.WriteLine(await agent.RunAsync("What do you remember about me?", session));
```

The session holds the conversation history for one conversation. For memory beyond the chat history, such as user preferences, Agent Framework uses context providers, which step 4 of the quickstart (Memory & Persistence) covers.

## How do you require human approval before a tool runs?

You mark the tool as approval-required, and the run returns an approval request instead of a final answer. Your app asks the user, then passes the decision back in a new run with the same session.

- **Python:** `@tool(approval_mode="always_require")`. Check `result.user_input_requests` and answer with `to_function_approval_response(True)` or `False`.
- **C#:** wrap the function in `ApprovalRequiredAIFunction`. Look for `ToolApprovalRequestContent` in the response and answer with `CreateResponse(true)` or `false`.

Microsoft advises checking for approval requests after every run until all calls are approved or rejected. My recommendation: put approval on every tool that sends, deletes, pays or changes records, from day one.

## What should you change before production?

Replace `DefaultAzureCredential` with a specific credential. Microsoft Learn warns that it is convenient for development but can cause latency, unintended credential probing and fallback security risks, and suggests `ManagedIdentityCredential` instead.

Once the single agent works, decide whether you need more. Microsoft's guidance is simple: use an agent for open-ended tasks and a workflow when the process has well-defined steps or several agents must coordinate. The [Agent Framework workflows guide](https://www.m365.fm/community/u/mirko-p/blog/agent-framework-workflows-executors-edges/) covers executors, edges and checkpoints. For positioning against Copilot Studio and Foundry, see [Microsoft Agent Framework: what it is and when to use it](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-agent-framework/) and the [Microsoft Agent Framework entity page](https://www.m365.fm/entity/microsoft-agent-framework/).

Microsoft Learn also adds: "If you can write a function to handle the task, do that instead of using an AI agent."

## Sources

- https://learn.microsoft.com/en-us/agent-framework/overview/
- https://learn.microsoft.com/agent-framework/get-started/your-first-agent
- https://learn.microsoft.com/en-us/agent-framework/get-started/add-tools
- https://learn.microsoft.com/en-us/agent-framework/get-started/multi-turn
- https://learn.microsoft.com/en-us/agent-framework/get-started/memory
- https://learn.microsoft.com/en-us/agent-framework/agents/tools/tool-approval
