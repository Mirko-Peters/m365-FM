# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft 365 Agents Toolkit vs Copilot Studio (2026) (53 characters) |
| Meta description | When to build Copilot agents with the Agents Toolkit instead of Copilot Studio: Copilot connectors, plugins, the atk CLI and licensing. Dec 2026. (145 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-365-agents-toolkit/` |
| Main keyword | Microsoft 365 Agents Toolkit vs Copilot Studio |
| Search intent | Decision and how-to for developers: "I need to extend Microsoft 365 Copilot with company data and actions. Which extensibility option fits (connector, plugin, agent), and when should I use the Microsoft 365 Agents Toolkit instead of Copilot Studio?" Audience: pro developers and Power Platform developers who are moving into Copilot extensibility |
| Secondary keywords | Microsoft 365 Agents Toolkit, Teams Toolkit renamed, atk CLI, Copilot connectors API, Graph connectors Copilot, synced vs federated connectors, Copilot extensibility options, custom engine agent vs declarative agent, Agents Playground, Work IQ Dev Tools |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4104 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Microsoft 365 Agents Toolkit vs Copilot Studio". The first page is mostly Microsoft Learn: the declarative agent tool comparison, "Choose between Agent Builder and Copilot Studio" (several language copies), a Learn training module on building declarative agents in VS Code, the Agents SDK decision page, the Agents Toolkit launch post from May 2025, an analyst report and community comparisons of Agent Builder and Copilot Studio.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn: declarative agent tool comparison | 1,500 | current tool matrix, includes Work IQ Dev Tools (preview) | only declarative agents; no connectors |
| Learn: Agent Builder vs Copilot Studio | 1,200 | decision questions | doesn't mention the Agents Toolkit |
| Learn: Agents Toolkit overview | 600 | what the toolkit builds | no decision against Copilot Studio |
| Launch post (May 2025) | 900 | rename from Teams Toolkit | dated |
| Community and analyst comparisons | 1,000 to 2,500 | opinions, screenshots | often still say "Teams Toolkit" and "Graph connectors" |

**Gaps this article fills:** No page puts the three extensibility layers (knowledge, actions, agents) next to the build tools and the licenses that make them work. This article adds an extensibility map, a decision table for Agents Toolkit vs Copilot Studio vs Agent Builder vs Agents SDK, the `atk` CLI lifecycle, a Copilot connectors API walkthrough with permissions and ACLs, the synced vs federated choice, a worked HR onboarding example and a licensing table as of December 2026. Declarative agent manifests and API plugins are unit 19 and only linked.

---

# Microsoft 365 Agents Toolkit vs Copilot Studio: Choosing How to Extend Copilot

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Use Copilot Studio when you want managed, low-code agents with Power Platform connectors, environments and data policies [6]. Use the Microsoft 365 Agents Toolkit (formerly Teams Toolkit) when you want source-controlled projects, direct control of manifests and packages, CI/CD, or a custom engine agent built with the Agents SDK [1][5]. Company knowledge usually comes from Microsoft 365 Copilot connectors, which both tools can use as a knowledge source [8]. Pick the data path first, then the build tool.

> **Key takeaways**
> - Copilot extensibility has three layers: knowledge (Copilot connectors), actions (plugins, connectors, MCP tools) and agents (declarative or custom engine) [5][8].
> - The Agents Toolkit runs in VS Code, Visual Studio and as the `atk` CLI (`npm install -g @microsoft/m365agentstoolkit-cli`) [1][4].
> - Copilot connectors come as synced (indexed with ACLs) or federated (live calls over MCP with the user's own credentials) [8][9].
> - Custom synced connectors use the Graph API: create a connection, register a schema, push items with ACLs. Least-privileged app permissions are `ExternalConnection.ReadWrite.OwnedBy` and `ExternalItem.ReadWrite.OwnedBy` [12][13].
> - As of December 2026, connector grounding in Copilot needs a Microsoft 365 Copilot license or E7; Copilot Studio and pay-as-you-go licenses cover agents only [10].
> - For pro-code declarative agents, Microsoft now says to start with Work IQ Dev Tools (preview) when its lifecycle fits, and to use the Agents Toolkit for lower-level manifest and package control [5].

> **About this unit:** This is unit 18 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed how to [connect an MCP server to Copilot Studio with a custom connector](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-mcp-custom-connector/). This unit maps the Copilot extensibility options and the build tools. The next unit goes deep on [declarative agents and API plugins](https://www.m365.fm/learn/course/power-platform-developer-advanced/declarative-agents-api-plugins/).

## Why Copilot misses company knowledge

The first video in this unit starts with a familiar complaint. Copilot answers well about mail, chats and files in Microsoft 365, but it knows nothing about the wiki, the old CRM or the file share where half of the company's process knowledge lives. The video compares three ways to close that gap: plugins, custom data sources and "Graph Connectors", and argues that connectors suit broad, ongoing access with existing permissions.

The second video asks the next question: once you know where the data comes from, do you build the agent in Copilot Studio or in "Teams Toolkit"? It walks through the four layers of an agent (model, orchestrator, grounding, skills), compares low-code and full-code, and ends with governance and credit costs.

Two names in the videos are out of date:

- **Graph connectors are now Microsoft 365 Copilot connectors.** The Graph documentation says so directly: "Microsoft 365 Copilot connectors (formerly Microsoft Graph connectors)" [11].
- **Teams Toolkit is now the Microsoft 365 Agents Toolkit.** Microsoft introduced it in May 2025 as "an evolution of Microsoft Teams Toolkit" [2]. The [Teams Toolkit](https://www.m365.fm/entity/teams-toolkit/) name still shows up in older tutorials and in some package names.

The documentation moved too. Since November 2026, the Copilot extensibility docs live under learn.microsoft.com/plugins, and a "plugin" there means the installable package. API plugins and MCP plugins are integrations that give actions to a declarative agent [17].

The reasoning in both videos still holds. This article updates the names, adds the developer details and puts the decision into one table.

## The extensibility map: knowledge, actions, agents

Before you choose a tool, place your requirement on this map. Most bad decisions come from treating a knowledge problem as an agent problem, or the other way round.

| Layer | Question it answers | Main options (December 2026) | Built with |
|---|---|---|---|
| Knowledge | "What can Copilot know?" | Synced Copilot connectors, federated Copilot connectors, SharePoint and OneDrive knowledge [8][9] | Admin center (prebuilt), Agents Toolkit or Graph API (custom) [8] |
| Actions | "What can Copilot do?" | API and MCP plugins (actions of a declarative agent), Power Platform connectors and workflows, MCP tools [5][15][17] | Agents Toolkit (manifests), Copilot Studio (tools) [5] |
| Agents | "Who packages instructions, knowledge and actions?" | Declarative agents on the Copilot stack, custom engine agents on your own stack [1] | Agent Builder, Copilot Studio, Agents Toolkit, Agents SDK [5] |

Three rules follow from the map (our guidance, based on the sources above):

1. **If the problem is "Copilot can't find it", start with a connector, not an agent.** Copilot connector content appears in Copilot Chat, Copilot Search and Microsoft Search, and custom agents can use it as a knowledge source [8]. An agent without the data doesn't help.
2. **If the problem is "Copilot can't do it", you need an action.** That is an API plugin, a connector tool or an MCP tool, depending on the build tool.
3. **If the problem is "users need a focused assistant with fixed instructions", you need an agent.** Then the tool question becomes real.

## Copilot connectors for developers

### Synced or federated

Microsoft now offers two connector families [8][9]:

| Aspect | Synced connector | Federated connector |
|---|---|---|
| Data | Indexed into Microsoft 365 [8] | Fetched live, nothing stored in Microsoft 365 [9] |
| Protocol | Graph connectors API (custom) or prebuilt [8] | Model Context Protocol [9] |
| Identity | Organization-level connection, or user-level for self-serve [8] | Each user's own credentials, OAuth 2.0 [9] |
| Permissions | ACL on each item [8] | Enforced by the source system [9] |
| Custom build | Yes [8] | Yes: admins add a custom federated connector for their own MCP server; partners can also submit to the Connectors Gallery [9][16] |
| Writes | Read-only | Write tools possible, each needs user approval by default [9] |
| Researcher agent | Yes | Read-only [9] |

Choose synced when you need broad search and grounding over a large, fairly stable corpus, such as a wiki or a ticket archive. Choose federated when data is sensitive, changes by the minute, or must never leave the source. The blog post [Synced vs federated Microsoft Graph connectors](https://www.m365.fm/community/u/mirko-p/blog/synced-vs-federated-microsoft-graph-connectors-which-should-you-choose/) has more scenarios.

Microsoft recommends a prebuilt connector where one exists. There are over 100, including Confluence, Salesforce, ServiceNow, Jira, SAP and network file shares [8]. The first video's examples of Salesforce and ServiceNow are prebuilt connectors. On-premises sources use the Microsoft Graph connector agent [8].

### Building a custom synced connector with the API

When no prebuilt connector exists, you build one with the Agents Toolkit or directly against the Copilot connectors API [8]. The API does four things: create and manage connections, register the schema, ingest items and sync external groups [11]. Here is the minimum sequence.

**1. Register an app** in Microsoft Entra ID with application permissions `ExternalConnection.ReadWrite.OwnedBy` and `ExternalItem.ReadWrite.OwnedBy`. Those are the least-privileged permissions for creating connections and writing items [13].

**2. Create the connection** with `POST https://graph.microsoft.com/v1.0/external/connections` and a body that contains an `id`, a `name` and a `description` [12]. The connection is the container you manage as a unit [11].

**3. Register the schema.** The schema is a flat list of properties with attributes such as searchable, queryable, retrievable and refinable, plus semantic labels and aliases [12]. Registration is asynchronous:

```http
PATCH https://graph.microsoft.com/v1.0/external/connections/contosowiki/schema
Content-Type: application/json

{
  "baseType": "microsoft.graph.externalItem",
  "properties": [
    { "name": "title", "type": "String", "isSearchable": true,
      "isRetrievable": true, "labels": ["title"] },
    { "name": "owner", "type": "String", "isQueryable": true,
      "isRetrievable": true,
      "description": "Team that owns the wiki page, as an email address" },
    { "name": "url", "type": "String", "isRetrievable": true, "labels": ["url"] }
  ]
}
```

The service answers `202 Accepted` with a `Location` header that points to an operation you poll [12]. The optional `description` (up to 200 characters) helps Copilot map queries to the right property; Microsoft recommends it for queryable properties [12]. Only retrievable properties can be mapped to labels [12]. Don't mark every large property as retrievable; Microsoft warns it can slow search [12].

**4. Push items with ACLs.** Each item needs a unique ID, an ACL, properties and content [12]:

```http
PUT https://graph.microsoft.com/v1.0/external/connections/contosowiki/items/page-4711
Content-Type: application/json

{
  "acl": [
    { "type": "group", "value": "<entra-group-id>", "accessType": "grant" }
  ],
  "properties": {
    "title": "Onboarding checklist for new sales staff",
    "owner": "hr-team@contoso.com",
    "url": "https://wiki.contoso.com/pages/4711"
  },
  "content": { "value": "Day 1: laptop, badge, CRM access ...", "type": "text" }
}
```

If the source uses its own groups, map them with the external groups API. Users who are not in Microsoft Entra ID must be translated to Entra users in the ACL [11][12]. This is how the first video's promise, "connectors respect existing permissions", works in code: Search and Copilot show an item only to users who have access in the source [8].

**5. Keep it in sync.** Update changed items with `PATCH`, delete removed ones and run a full crawl now and then [12]. Watch the connection state: `LimitExceeded` means you hit the connection or tenant quota and can't add items until you leave that state [12].

**6. Help the agent read your data.** If a declarative agent uses the connector, put the property descriptions from your schema into the agent's instructions. Microsoft says this helps the agent understand what each property means and how to answer with it [12].

The blog post [Building custom Copilot connectors: a step-by-step extensibility guide](https://www.m365.fm/community/u/mirko-p/blog/building-custom-copilot-connectors-a-step-by-step-extensibility-guide/) walks through a full ingestion job.

## What the Microsoft 365 Agents Toolkit is

The Agents Toolkit is a set of tools to scaffold, test, deploy and publish agents and apps for Microsoft 365 Copilot, Teams, Office and other channels [1]. It integrates with the Microsoft 365 Agents SDK, Azure AI Foundry (now Microsoft Foundry) and TypeSpec for Copilot [1].

| Format | Best for | Install |
|---|---|---|
| Visual Studio Code extension | TypeScript and JavaScript [1] | VS Code marketplace |
| Visual Studio workload | .NET [1] | Visual Studio installer |
| CLI | Terminal and CI/CD [1] | `npm install -g @microsoft/m365agentstoolkit-cli`, then `atk -h` [4] |

What you can build with it [1]:

- **[Declarative agents](https://www.m365.fm/entity/declarative-agent/)** that run on the Microsoft 365 Copilot stack and deploy to Copilot and SharePoint.
- **[Custom engine agents](https://www.m365.fm/entity/custom-engine-agent/)** built with the [Microsoft 365 Agents SDK](https://www.m365.fm/entity/microsoft-365-agents-sdk/), published to Copilot, Teams, the web, email, SMS and more.
- **Apps** for Teams, Outlook and Copilot, and Office Add-ins.

The Agents SDK itself is a framework for conversational agents in C# (.NET 8), JavaScript (Node.js 18+) and Python (3.9 to 3.11). It handles channels and conversation state, and it is AI-agnostic: you choose the model and the orchestration [7]. It is not a no-code builder [7].

### The atk lifecycle

The CLI mirrors what the IDE extensions do [4]. A typical sequence [3]:

```bash
atk doctor                      # check prerequisites
atk new                         # scaffold a project from a template
atk auth list                   # check signed-in Microsoft 365 and Azure accounts
atk provision --env dev         # run the provision stage in m365agents.yml
atk deploy --env dev            # run the deploy stage
atk validate                    # check the manifest and package
atk package                     # build the app package
atk preview --env dev           # open in Teams, Outlook or Microsoft 365
atk publish --env dev           # run the publish stage
```

The stages live in `m365agents.yml`; local stages live in `m365agents.local.yml` and run with `--env local` [3]. The default manifest path is `./appPackage/manifest.json` [3]. `atk env add` copies an environment, and `atk collaborator grant` gives a colleague access to the app [3].

For local testing without a tenant, the Microsoft 365 Agents Playground simulates Teams. It replaced the Teams App Test Tool; install it with `npm install @microsoft/m365agentsplayground`. It needs no developer tenant, no tunnel, no app registration and no custom app upload permission [1][18].

Three current notes for developers coming from older Teams Toolkit projects:

- **TeamsFx SDK is deprecated.** Microsoft says it is no longer supported for Copilot extensions, agents or modern Teams apps; community support on GitHub ran until September 2026. New projects should use the Teams SDK [3].
- **SPFx scaffolding is gone from the CLI.** Creating SPFx projects and `atk add spfx-web-part` are no longer supported; use the SharePoint Framework tooling directly [4].
- **CLI version requirements.** The CLI README asks for Node.js 20.19.0 or later in the 20.x line, or 22.12.0 or later [4].

## Agents Toolkit vs Copilot Studio: the decision

Microsoft's own guidance splits the choice by how much control you need [5][6]. Here is the combined view, with the second video's checklist folded in.

| Criterion | Agent Builder | Copilot Studio | Agents Toolkit | Agents SDK (custom engine) |
|---|---|---|---|---|
| Authoring | Natural language, no project [5] | Managed low-code [5] | Project files and manifests in VS Code or CLI [5] | Your code, your hosting [5][7] |
| External actions | Can't author actions that call external services [6] | Connectors, workflows, MCP tools [5][15] | API integrations via manifests, remote MCP for declarative agents [5] | Anything you code |
| Model and orchestration | Copilot | Copilot Studio harness | Copilot (declarative) or your own (custom engine) [1] | Your choice [7] |
| Lifecycle | Create, test, share, submit [5] | Dev, test, prod environments [5] | Provision, package, publish; CI/CD actions for GitHub and Azure DevOps [1][5] | Your pipeline |
| Source control | No [5] | A consideration [5] | Yes [5] | Yes |
| Governance hooks | Microsoft 365 admin controls | Power Platform environments and data policies [6] | Microsoft 365 admin controls and app catalog | Microsoft 365 controls plus your own |
| Channels | Microsoft 365 | Several, including external websites [6] | Copilot, Teams, Microsoft 365; more with the SDK [1] | Many [1] |

### When to choose the Agents Toolkit

Choose it when one or more of these is true (our guidance, built on [1][5]):

- The agent must live in Git, go through pull requests and deploy through pipelines.
- You need direct control of manifests and the app package, for example to ship the same agent to many tenants.
- You need a custom engine agent: your own model, orchestration or hosting.
- Your team already writes TypeScript or .NET and finds low-code slower than code.

### When to stay in Copilot Studio

- You need Power Platform connectors, agent flows and Dataverse in the same solution [5][6].
- You need managed environments and data policies that Power Platform admins already run. [Unit 14 on Copilot Studio environment strategy](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-environment-strategy/) covers that setup.
- You need an external channel such as a customer-facing website [6].
- The agent calls your MCP server, as in [unit 17](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-mcp-custom-connector/).

### When Agent Builder is enough

If the scenario works with instructions and SharePoint or OneDrive knowledge, start with Agent Builder. Needing users across several departments does not by itself require Copilot Studio [6]. If you later need actions, you can copy the agent to Copilot Studio, but the copy is a separate snapshot, not a synchronized upgrade [6].

### A note on Work IQ Dev Tools

Microsoft's tool comparison page ("Choose development tools for your plugin") now lists Work IQ Dev Tools (`wiqd`), a CLI and VS Code workflow for the declarative agent lifecycle with named environments, CI and evaluations of deployed agents [5]. For pro-code declarative agents, it says to start with Work IQ Dev Tools when its supported lifecycle fits, and to use the Agents Toolkit when you need lower-level control of the app package or capabilities outside that scope [5]. The new plugin docs point to it as the pro-code tool [17]. Two caveats as of December 2026: it is preview and its `wiqd plugin` command tree is alpha [5], and the federated connectors page calls it experimental and not production-ready [9]. Try it for new declarative agents, but keep a fallback in the Agents Toolkit for production pipelines.

The blog post [Choosing your AI development path: Copilot Studio vs Teams Toolkit](https://www.m365.fm/community/u/mirko-p/blog/choosing-your-ai-development-path-copilot-studio-vs-teams-toolkit/) covers the same decision from an architecture angle; read "Teams Toolkit" there as Agents Toolkit.

## Worked example: HR onboarding agent

The first video uses HR onboarding as its business example. Here is how a developer team would build it, step by step.

**Situation:** Onboarding steps live in a Confluence wiki. Equipment requests live in an old ticket system with a REST API. HR wants an agent in Copilot that answers "What do I need to do in week one?" and can open an equipment request.

**Step 1: Knowledge.** Confluence has a prebuilt connector, so the admin sets it up in the Microsoft 365 admin center [8]. The ticket archive has no prebuilt connector. The team builds a custom synced connector with the API from the section above, with one ACL group per department.

**Step 2: Action.** Opening a ticket is a write action. In a declarative agent, this is an API plugin described in the manifest, which unit 19 covers. In Copilot Studio, it would be a connector tool or an MCP tool.

**Step 3: Build tool.** The team chooses the Agents Toolkit, because the connector job and the agent sit in the same Git repository and deploy with the same pipeline. They run `atk new`, pick a declarative agent template, reference the connector as knowledge and add the API plugin.

**Step 4: Test.** `atk provision --env dev`, then `atk preview --env dev` in a test tenant. For quick checks without a tenant, the Agents Playground is enough for Teams-style tests [1].

**Step 5: Ship.** `atk validate`, `atk package`, `atk publish`. The app lands in the organization catalog, and admins approve it in the Microsoft 365 admin center [1].

**What would change in Copilot Studio:** the same agent could be built with the Confluence connector as knowledge and a custom connector for the ticket API. That path wins if HR also wants an approval flow in Power Automate or a web channel for contractors without Microsoft 365 accounts. [Unit 15 on agent flows](https://www.m365.fm/learn/course/power-platform-developer-advanced/build-agent-flows-copilot-studio/) shows that part.

## Governance and admin controls

Both paths end in the Microsoft 365 admin center, so plan the admin side early.

- **Connector controls.** Microsoft 365 admin center > **Copilot connectors** > **Your connections** is the single place for synced and federated connectors [9]. Admins can enable or disable connectors, restrict them to groups with **Staged rollout**, and allow or block whole publisher types under **Agents** > **Settings** > **Agent and plugin access** [9].
- **Who sees a federated connector.** All five must be true: publisher type allowed or connector turned on, connector enabled, user in **User access**, user in the staged rollout, and a Microsoft 365 Copilot license [9].
- **Write approvals.** Federated write, update and delete tools need user approval by default, with "Allow once", "Allow for conversation", "Always allow" and "Cancel" [9].
- **Auditing.** Federated connector activity can be audited in Microsoft Purview [9].
- **Network.** If your MCP server behind a federated connector filters by IP, allow the Microsoft 365 Copilot static egress addresses [9].
- **Power Platform side.** Copilot Studio agents also fall under Power Platform environments and data policies [6]. Toolkit-built declarative agents don't, so the app catalog and admin center become your main control points.

The second video spends a long chapter on agent sprawl. The practical fix for developers is simple: one repo per agent, one owner, one pipeline, and no agents published from a personal tenant.

## Common mistakes

- **Building an agent when the real gap is data.** Without a connector, the agent can't answer [8].
- **Searching for "Teams Toolkit" docs.** Many old pages describe the pre-rename tool and the deprecated TeamsFx SDK [2][3].
- **Marking every schema property retrievable.** It can increase search latency [12].
- **Forgetting ACLs.** An item with an `everyone` grant is visible to everyone in Copilot [12]. Map source permissions on purpose.
- **Ignoring the connector quota.** `LimitExceeded` stops ingestion until you leave that state [12].
- **Treating Agent Builder copies as upgrades.** A copy to Copilot Studio is a snapshot [6].
- **Ignoring the tool shift, or betting everything on it.** Microsoft now points pro-code declarative agents to Work IQ Dev Tools first, but it is still preview [5].
- **Using `ReadWrite.All` permissions.** `OwnedBy` is enough for your own connection [13].

## Limits and licensing (as of December 2026)

Connector licensing decides more architectures than any feature table [10]:

| License | Synced: Microsoft Search | Synced: Copilot grounding and agents | Federated |
|---|---|---|---|
| Microsoft 365 (any plan) | Yes | No | No |
| Microsoft 365 + Microsoft 365 Copilot | Yes | Yes | Yes |
| Microsoft 365 E7 | Yes | Yes | Yes |
| Microsoft 365 + Copilot Studio license | Yes | Agents only | No |
| Microsoft 365 Copilot pay-as-you-go | Yes | Agents only | No |

Further points from the same page [10]: indexing synced connector data costs nothing extra for tenants with Microsoft 365 licenses; with Microsoft 365 Copilot licenses, connector grounding in Copilot is included; semantic search needs at least one Copilot license in the tenant.

For agents built in Copilot Studio, consumption is billed in Copilot Credits. Tenant graph grounding costs 10 credits per message and an agent action 5 credits; both are zero-rated for Microsoft 365 Copilot licensed users in employee-facing agents under the stated conditions [14]. Credit packs and pay-as-you-go prices are covered in [unit 16 on agent flow licensing](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-agent-flow-licensing/).

The Agents Toolkit itself is free tooling. What you pay for is what the agent uses: Copilot licenses for users of declarative agents, Azure hosting and model costs for custom engine agents, and Copilot Studio credits when you mix in Copilot Studio.

## FAQ

### What is the Microsoft 365 Agents Toolkit?

It's Microsoft's pro-code tooling for agents and apps on Microsoft 365 Copilot, Teams and Office. It runs as a VS Code extension, a Visual Studio workload and the `atk` CLI, and it evolved from Teams Toolkit [1][2].

### Is Teams Toolkit the same as Microsoft 365 Agents Toolkit?

Yes. Microsoft introduced the Agents Toolkit in May 2025 as an evolution of Teams Toolkit [2]. The old TeamsFx SDK is deprecated for agent scenarios [3].

### Should I use Copilot Studio or the Agents Toolkit?

Use Copilot Studio for managed low-code agents with Power Platform connectors, environments and data policies. Use the Agents Toolkit for source-controlled projects, manifest control, CI/CD and custom engine agents [5][6].

### What are Microsoft 365 Copilot connectors?

They are the new name for Microsoft Graph connectors [11]. They bring external data to Copilot and Search, either indexed with ACLs (synced) or fetched live over MCP (federated) [8][9].

### Do Graph connectors respect permissions?

Yes. Each indexed item carries an ACL, and Search and Copilot show it only to users who have access in the source [8]. Federated connectors use each user's own credentials [9].

### Can I build a federated connector for my own system?

Yes. Admins add a custom federated connector in the Microsoft 365 admin center under **Copilot** > **Connectors** > **Gallery** > **Create a new connector** > **Connect to MCP server**, with Entra SSO, OAuth 2.0 or no authentication [16]. Users still need a Microsoft 365 Copilot license [9]. For your own MCP server inside a Copilot Studio agent, use the custom connector route from unit 17.

### Do I need a Copilot license to use Copilot connectors?

For grounding Copilot, yes: Microsoft 365 Copilot or E7. Copilot Studio and pay-as-you-go licenses cover agents only, and federated connectors need the Copilot license [10].

## Conclusion and next steps

Extending Copilot starts with the data, not the tool. Put your requirement on the map: knowledge, action or agent. Use prebuilt Copilot connectors where they exist and the Graph API with clean ACLs where they don't. Then pick the build tool. Copilot Studio fits managed, Power Platform-centered agents. The Microsoft 365 Agents Toolkit fits developer teams that want Git, pipelines, manifests and, if needed, their own engine. Check the license table before you promise anything, because connector grounding depends on the Copilot license.

Next steps:

1. List the three data sources your users miss most and check the connector gallery for prebuilt connectors.
2. Install the CLI with `npm install -g @microsoft/m365agentstoolkit-cli`, run `atk doctor` and scaffold a test project.
3. Continue with [unit 19 on declarative agents and API plugins](https://www.m365.fm/learn/course/power-platform-developer-advanced/declarative-agents-api-plugins/), which builds the manifest and the plugin from the worked example.

All units are on the [Power Platform Developer Advanced course page](https://www.m365.fm/learn/course/power-platform-developer-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. (S, GitHub) = opened today as the raw file on raw.githubusercontent.com, because WebFetch has an hourly limit; the date is the page's `ms.date` where it has one. Graph paths start with microsoftgraph/microsoft-graph-docs-contrib/main/.

1. Microsoft 365 Agents Toolkit overview (ms.date January 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/developer/overview-m365-agents-toolkit (S)
2. Introducing the Microsoft 365 Agents Toolkit (May 20, 2025). Microsoft 365 Developer Blog. https://devblogs.microsoft.com/microsoft365dev/introducing-the-microsoft-365-agents-toolkit/ (S)
3. Microsoft 365 Agents Toolkit CLI (ms.date May 16, 2025; last updated May 19, 2025; still online, but no longer in the MicrosoftDocs/msteams-docs source repo, so it may not be maintained; command names cross-checked with [4]). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftteams/platform/toolkit/microsoft-365-agents-toolkit-cli (S)
4. Microsoft 365 Agents Toolkit repository README and CLI package README. GitHub (OfficeDev). https://github.com/OfficeDev/microsoft-365-agents-toolkit (S, GitHub: OfficeDev/microsoft-365-agents-toolkit/dev/README.md and packages/cli/README.md)
5. Choose development tools for your plugin (formerly the declarative agent tool comparison; ms.date November 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/choose-plugin-development-tools (S)
6. Choose between Agent Builder and Copilot Studio (ms.date October 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/copilot-studio-experience (S)
7. Microsoft 365 Agents SDK overview (ms.date April 28, 2026; reached via the "choose agent solution" link). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/choose-agent-solution (S)
8. Microsoft 365 Copilot connectors overview (ms.date October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftsearch/connectors-overview (S)
9. Federated connectors overview (ms.date November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftsearch/federated-connectors-overview (S, en-us page)
10. Licensing requirements for Copilot connectors. Microsoft Learn. https://learn.microsoft.com/en-us/microsoftsearch/licensing (S)
11. Work with the Microsoft 365 Copilot connectors API (ms.date November 7, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/connecting-external-content-connectors-api-overview (S, GitHub: concepts/connecting-external-content-connectors-api-overview.md)
12. Create, update, and delete connections (ms.date July 22, 2025); Register and manage schema (ms.date November 7, 2024); Create, update, and delete items (ms.date November 7, 2024); Update schema API reference; property resource type. Microsoft Learn. https://learn.microsoft.com/en-us/graph/connecting-external-content-manage-connections, https://learn.microsoft.com/en-us/graph/connecting-external-content-manage-schema, https://learn.microsoft.com/en-us/graph/connecting-external-content-manage-items, https://learn.microsoft.com/en-us/graph/api/externalconnectors-externalconnection-patch-schema, https://learn.microsoft.com/en-us/graph/api/resources/externalconnectors-property (S, GitHub: concepts/connecting-external-content-manage-*.md, api-reference/v1.0/api/externalconnectors-externalconnection-patch-schema.md and api-reference/v1.0/resources/externalconnectors-property.md)
13. Permissions for Create externalConnection and Create externalItem (generated permission tables). Microsoft Learn. https://learn.microsoft.com/en-us/graph/api/externalconnectors-external-post-connections and https://learn.microsoft.com/en-us/graph/api/externalconnectors-externalconnection-put-items (S, GitHub: api-reference/v1.0/includes/permissions/externalconnectors-external-post-connections-permissions.md and externalconnectors-externalconnection-put-items-permissions.md)
14. Billing rates and management (ms.date November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
15. Connect your agent to an existing Model Context Protocol (MCP) server (ms.date November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent (S)
16. Set up custom federated connectors (ms.date October 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/set-up-custom-federated-connectors (S)
17. What is a Microsoft 365 Copilot plugin? (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/overview (S)
18. Test and debug your bot locally with IDE, section "Use Microsoft 365 Agents Playground" (ms.date November 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftteams/platform/bots/how-to/debug/locally-with-an-ide (S, GitHub: MicrosoftDocs/msteams-docs/main/msteams-platform/bots/how-to/debug/locally-with-an-ide.md)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`), unit 18 "Agents Toolkit and Copilot extensibility". Videos: t5vJsZacwqY "Copilot Graph Connectors: Connect Wikis and Legacy CRMs" and UFLWTp9lSbs "Copilot Studio vs Teams Toolkit: Which Should You Choose?" (English summaries and chapters reviewed).
- Video flags: "Graph Connectors" renamed to Microsoft 365 Copilot connectors [11]; "Teams Toolkit" renamed to Microsoft 365 Agents Toolkit [2]. The first video's "three ways" (plugins, custom data sources, Graph connectors) is mapped to the knowledge/actions/agents layers. Business value and ROI claims from the videos are not repeated (no source).
- Not from a source: the extensibility map table wording, the three rules after it, the combined decision table rows "Governance hooks" and "Model and orchestration" (summarized from [1][5][6][7]), the HR worked example, the common mistakes list and the governance advice in the last paragraph of that section.
- Schema and item JSON samples follow the shapes in [12]; the property set is ours. Attribute names (`isSearchable`, `isQueryable`, `isRetrievable`, `labels`, `description` max 200 characters) checked against the property resource reference [12].
- Not used: Copilot Studio credit pack prices (no primary source opened for this unit); linked to unit 16.
- Boundaries: MCP custom connector (unit 17), declarative agent manifests and API plugins (unit 19), agent flows (unit 15) only linked.
- Volatile: connector licensing table, Work IQ Dev Tools preview status and recommendation, custom federated connectors (no preview/GA label on [16]), federated connector write actions, TeamsFx deprecation, CLI Node.js requirements. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from sources [1] to [15], all opened today ([4], [11], [12], [13] via raw.githubusercontent.com, the rest via WebFetch).
- Internal links checked: course page (About box, conclusion), units 14, 15, 16, 17, 19 (slug list). Entities teams-toolkit, declarative-agent, custom-engine-agent, microsoft-365-agents-sdk, mirko-peters (data/entities.json). Blog posts synced-vs-federated-microsoft-graph-connectors-which-should-you-choose, building-custom-copilot-connectors-a-step-by-step-extensibility-guide and choosing-your-ai-development-path-copilot-studio-vs-teams-toolkit (data/sidebar_related.json, blog:mirko-p/...).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 3922.

### Round A: fact check 2026-12-04

- [5] moved and was renamed "Choose development tools for your plugin" (canonical URL updated). It now says to start pro-code declarative agents with Work IQ Dev Tools (preview) and to use the Agents Toolkit for lower-level control. Key takeaway, the Work IQ section and one common mistake aligned with unit 19; new source [17] for the "plugin" terminology.
- Corrected: custom federated connectors exist for a tenant's own MCP server [16]. Fixed the synced/federated table row and the FAQ answer.
- [9] re-read on the en-us page (ms.date 2026-11-16); admin paths, the five visibility conditions, approvals and the wiqd "experimental" callout confirmed.
- [10] licensing table re-checked (E7, Copilot Studio and pay-as-you-go rows confirmed). [14] billing rates confirmed (10 and 5 credits).
- [3] is still online but dated May 2025 and gone from the msteams-docs repo; noted in Sources.
- Open: [16] has no preview/GA label.

- Word count (`wc -w`, H1 to end of conclusion): 4085.

### Round B: critic/SEO/expert 2026-12-04

- Short answer answers the "vs" intent before the first H2; meta title 53 and description 145 characters confirmed; FAQ 7; course page linked twice; prev (unit 17) and next (unit 19) links correct.
- Expert fix: Agents Playground package was given as `@microsoft/teams-app-test-tool` (the old Teams App Test Tool). Corrected to `@microsoft/m365agentsplayground` with new source [18] (msteams-docs, ms.date 2026-11-23), which also confirms no tenant, tunnel, app registration or upload permission is needed.
- Open: the decision table cell "Source control: A consideration [5]" for Copilot Studio is vague; [5] could not be re-read in this round.
- Word count (`wc -w`, H1 to end of conclusion): 4104.
