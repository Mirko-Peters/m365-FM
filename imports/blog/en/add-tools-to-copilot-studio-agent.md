---
title: "Add Tools to a Copilot Studio Agent: Types, Steps and Sign-In"
summary: "Add tools to a Copilot Studio agent from its Tools page: pick a connector, agent flow, prompt, REST API or MCP server, write a clear description, set sign-in."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [copilot-studio, ai-agent, connector, agent-flows, mcp, rest-api]
video: d8qzv_2ukhM
video_title: "Copilot Studio Plugins: Everything You Need to Know"
video_date: 2026-12-03
keypoints:
  - "Microsoft Learn calls the capabilities a Copilot Studio agent can invoke tools. Many makers still call them actions or plugins."
  - "Tool types in Copilot Studio include prebuilt connector, custom connector, agent flow, prompt, REST API, Model Context Protocol (MCP) and computer use."
  - "Generative orchestration uses a tool's description to decide when to call it, so the description should say what the tool does and when to use it."
  - "A tool runs with End user credentials by default. Maker-provided credentials make every user share the maker's connection."
  - "Ask the end user before running is set to No by default, so confirmation for tools that change data has to be switched on."
  - "An agent with generative orchestration can host up to 128 tools, but Microsoft recommends 25 to 30 for best results."
  - "An agent flow used as a tool needs the When an agent calls the flow trigger and must respond within the 100-second action limit."
faq:
  - q: "Why can't I see a connector in the Add a tool list?"
    a: "Microsoft Learn says your organization's policies might restrict which tools you can add, so contact your administrator. Also select See all: REST API and custom connector only show up in the full list. A custom connector must be shared across the organization before an agent can use it."
  - q: "Can a topic still call a tool if I turn off dynamic use?"
    a: "Yes. If you clear Allow agent to decide dynamically when to use the tool, the agent no longer picks the tool on its own. A topic can still call it explicitly, which is useful for steps that must always run in a fixed order."
  - q: "Does a REST API tool accept OpenAPI 3 files?"
    a: "The REST API tool works with an OpenAPI v2 JSON specification. If you upload a v3 file, Copilot Studio translates it to v2 automatically. The REST API tool is still marked as preview on Microsoft Learn, so don't rely on it for production yet."
  - q: "Do I need authentication for a prompt tool?"
    a: "Yes. Microsoft Learn states that prompts and tools that call Dataverse need authentication, because the agent runs tools in the user's context. If authentication is off, these tools don't run."
  - q: "Where do I delete a tool I no longer need?"
    a: "Delete it from the agent's own Tools page. You can't delete it from the main Copilot Studio Tools page, which lists shared tools across agents."
---

To add tools to a Copilot Studio agent, open the agent, go to its **Tools** page, select **Add a tool**, pick a tool type such as a connector, agent flow, prompt, REST API or MCP server, and save it. Then write a clear description, choose whose credentials the tool runs with, and test which tool fires in the test panel before you publish.

## What is a tool in Copilot Studio?

A tool in Copilot Studio is an external capability that an agent can call during a conversation to look up live data, create or update records, or run a workflow. Microsoft Learn now uses "tools" for what many people still call plugins or actions.

The vocabulary is the hard part, and the video makes this point well. "Plugin" in Microsoft 365 Copilot can mean a whole package. In Copilot Studio, the thing that does the work is the tool. If you want the bigger picture of plugins, Graph grounding and Copilot connectors, read [Copilot plugins, Graph grounding and connectors explained](https://www.m365.fm/community/u/mirko-p/blog/copilot-plugins-graph-grounding-and-connectors-explained/). This article covers only the build step: getting a tool onto an agent.

## Which tool types can you add to a Copilot Studio agent?

You can add prebuilt connectors, custom connectors, agent flows, prompts, REST APIs, MCP servers and computer use. Pick the type by where the logic lives.

| Tool type | What it does | Use it when |
|---|---|---|
| Prebuilt connector | Calls a Microsoft or third-party service through a Power Platform connector | A ready-made connector exists for the system |
| Custom connector | Calls your own service through a connector you define | No prebuilt connector exists; it must be shared across the organization |
| Agent flow | Runs a flow of one or more actions | You need several steps, conditions or approvals |
| Prompt | Runs instructions on a model you choose, with inputs | You need a repeatable AI step like classify or summarize |
| REST API (preview) | Calls selected endpoints from an OpenAPI v2 spec | You have an API spec and want no connector work |
| Model Context Protocol | Connects to an MCP server and uses its tools and resources | The system already offers an MCP server |
| Computer use | Operates apps and websites through the user interface | No API exists at all |

My rule of thumb: prebuilt connector first, agent flow second, everything else only when those two can't do the job. The video gives the same advice for beginners, because prebuilt connectors skip the hardest questions.

## How do you add a tool to a Copilot Studio agent step by step?

You add a tool from the agent itself, not from the global Tools page. The steps on Microsoft Learn are:

1. In Copilot Studio, select **Agents** and open your agent.
2. Go to the agent's **Tools** page and select **Add a tool**.
3. Select **See all** if you need REST API or custom connector, which aren't in the short list.
4. Pick the tool type and configure it. The steps depend on the type. For a prompt, for example, you write the instructions, select a model and add inputs.
5. Select **Save**, then **Add and configure**, and complete the type-specific settings.
6. Select **Save** and **Add and configure** once more to finish. The tool now appears on the agent's **Tools** page.

For an MCP server, the path is **Add a tool** > **New tool** > **Model Context Protocol**, and the wizard asks for **Server name**, **Server description** and **Server URL**. Copilot Studio supports only the Streamable transport. SSE transport hasn't been supported since August 2025.

For an agent flow, the flow needs the **When an agent calls the flow** trigger and a **Respond to the agent** action with **Asynchronous response** set to **Off**. It must answer within the 100-second action limit. Long steps can go after the response action. Agent flows as tools are not supported in Dataverse for Teams environments.

## Why does the tool description matter so much?

Generative orchestration reads the description to decide when to call the tool. A vague description means the tool never fires, or fires at the wrong time.

Microsoft Learn's guidance is short: "Say what the tool does and when to use it." The orchestrator also weighs the tool name, the conversation so far, the user's request and the inputs and outputs. The agent even uses the description to phrase follow-up questions for missing inputs.

My recommendation: write the description as a sentence a colleague would understand, including one example request. "Returns the remaining amount of a project budget. Use when the user asks how much budget is left for a project." beats "Budget API".

The same logic applies to quantity. An agent with generative orchestration can host up to 128 tools, but Microsoft recommends 25 to 30 for best results. More tools mean more descriptions competing for the same request.

## How do you set authentication for a Copilot Studio tool?

You choose between **End user** credentials, the default, and **Maker-provided** credentials in the tool's **Authentication** setting. This is the decision people get wrong most often.

- **End user:** each user signs in, and the tool only returns data that user may see.
- **Maker-provided:** the tool runs with your connection, so every user shares your access.

Maker-provided credentials are convenient for a shared, read-only resource. For anything personal or sensitive they turn the agent into a way around permissions. Prompt tools and tools that call Dataverse need authentication turned on, or they don't run.

The REST API tool supports **None**, **API key** and **OAuth 2.0**. MCP servers support the same three, with three OAuth 2.0 types: **Dynamic discovery**, **Dynamic** and **Manual**. For on-behalf-of sign-in with a custom connector, see the [Copilot Studio custom connector OBO setup guide](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-custom-connector-on-behalf-of-authentication-setup/).

## Which tool settings should you check before you publish?

Check these settings before you test: when the tool runs, whether it asks first, how inputs are filled and what happens with the result.

- **Allow agent to decide dynamically when to use the tool** is on by default. Turn it off if only a topic should call the tool.
- **Ask the end user before running** is set to **No** by default. Switch it on for tools that create, change or delete data.
- **Inputs** use **Dynamically fill with AI** by default, and the agent asks if it can't find a value. Set **Custom value** to pass a fixed value, a variable or a Power Fx formula instead.
- **After running** defaults to **Don't respond**. The alternatives are a generative AI response, a specific response or an adaptive card.

My recommendation: turn on confirmation for every write tool from day one. The [Copilot Studio agent guardrails guide](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-guardrails-tool-actions/) covers the other controls for risky actions.

Then test in the test panel. Ask vague or clumsy questions, watch which tool fires and adjust the description until the matching works. Only then publish. More on the product itself is on the [Copilot Studio entity page](https://www.m365.fm/entity/copilot-studio/).

## Sources

- https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-tools-custom-agent
- https://learn.microsoft.com/microsoft-copilot-studio/agents-experience/tools-overview
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-flow-create
- https://learn.microsoft.com/microsoft-copilot-studio/agent-extend-action-rest-api
- https://learn.microsoft.com/en-za/microsoft-Copilot-studio/mcp-add-existing-server-to-agent
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/library-add-actions
