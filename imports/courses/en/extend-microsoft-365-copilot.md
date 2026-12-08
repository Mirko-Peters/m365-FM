# SEO metadata

| Field | Value |
|---|---|
| Meta title | Extend Microsoft 365 Copilot: Agents, Plugins, Connectors (57 characters) |
| Meta description | Declarative agents, skills, API and MCP plugins, synced and federated connectors: what each Microsoft 365 Copilot extension adds and when to use it. (148 characters) |
| Slug | https://www.m365.fm/learn/course/ai-agent-engineering-professional/extend-microsoft-365-copilot/ |
| Main keyword | extend Microsoft 365 Copilot |
| Search intent | Decision and orientation for developers and architects: which extension type (declarative agent, skill, API or MCP plugin, Copilot connector, plugin package, Copilot-powered app) solves which problem, how they fit together and what they cost as of December 2026 |
| Secondary keywords | Microsoft 365 Copilot extensibility, declarative agents, Copilot plugins, API plugin, MCP plugin, Copilot connectors synced vs federated, declarative agent manifest, Copilot skills, Work IQ Dev Tools, Agents Toolkit, Copilot agent licensing |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,339 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026. The web search budget for this session ran out during research, so the analysis covers the pages found in the first searches and opened today.

| Page | What it covers | Gaps |
|---|---|---|
| learn.microsoft.com "Ways to extend Microsoft 365 Copilot" (November 16, 2026) | Plugin path vs Copilot-powered app path, a capability table | Short; no limits, no licensing, no worked example, no governance steps |
| learn.microsoft.com "Microsoft 365 Copilot extensibility" hub (Teams platform docs, November 2026) | Link index for the plugin lifecycle | Navigation only, no substance |
| microsoft.com Inside Track "Powering AI value with Microsoft 365 Copilot extensibility at Microsoft" (December 2024, updated 2026, about 14 minutes) | How Microsoft itself uses retrieval, task and autonomous agents, plugins and Graph connectors | High level; no skills, no MCP, no limits, no licensing, no steps |
| learn.microsoft.com "Your Copilot agent options for Microsoft 365" (decision guide, localized copy) | Declarative agents, API plugins, message extensions, Graph connectors, custom engine agents | Uses old names (Teams Toolkit, Graph connectors, plugins as standalone), no date, no MCP, no skills |

**Gaps this article fills:** the November 2026 vocabulary (plugin as package, API and MCP plugins as actions, skills, synced and federated connectors) in one map, what each type adds to Copilot, the limits developers hit (manifest limits, five-plugin injection, ten-function guidance), the licensing table for licensed and pay-as-you-go users, a decision table, a worked service desk example and the admin controls that affect what developers ship. Custom engine agents (unit 13) and building connectors (unit 14) are only referenced.

---

# Extend Microsoft 365 Copilot: Declarative Agents, Plugins and Connectors Compared

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** You extend Microsoft 365 Copilot in two ways: you build a plugin that runs inside Copilot, or you build Copilot into your own app [1]. Inside Copilot, a declarative agent adds a focused role, a skill adds a reusable task recipe, an API or MCP plugin adds actions, and a Copilot connector adds external content, synced into Microsoft Graph or fetched live through MCP. A plugin package bundles them for installation and governance [1][2].

> **Key takeaways**
> - In Microsoft's current terms, a "plugin" is an installable package of skills, tools and optional agents. An "API plugin" or "MCP plugin" is an action inside a declarative agent [2].
> - Declarative agents run on Copilot's own orchestrator and models. You configure instructions, knowledge and capabilities instead of hosting a runtime [5].
> - Synced connectors index content into Microsoft Graph. Federated connectors fetch content in real time through MCP and store nothing [8].
> - Up to five plugins in a declarative agent are always injected into the prompt. Beyond five, Copilot picks by description, and quality can drop with more than ten functions [4].
> - Copilot asks before sending data to a plugin for the first time, and asks again for every action that modifies data unless you change the defaults [4].
> - Agents grounded only in instructions or public web data are free for Copilot Chat users. Agents grounded in tenant data are billed in Copilot Credits when pay-as-you-go is on [11].

> **About this unit:** This is unit 12 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate. This unit maps the ways to extend Microsoft 365 Copilot and what each one adds. The previous unit covers [guardrails for autonomous agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-agent-guardrails/). The next unit covers [custom engine agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/custom-engine-agents/).

## Why Microsoft 365 Copilot needs extending

Out of the box, Microsoft 365 Copilot reasons over what Microsoft Graph knows: mail, chats, meetings, files in SharePoint and OneDrive. The second video of this unit calls that "Copilot blindness". Ask about an open ServiceNow incident, a Salesforce opportunity or a value in an internal API, and Copilot has nothing to ground on. It either says so or, worse, guesses.

The first video, a conversation with a Microsoft MVP, makes the second point: prompt engineering stops helping once the gap is data or action, not wording. A better prompt cannot make Copilot read a system it has no connection to, and it cannot make Copilot create a ticket.

So the question is not "how do I prompt better?" but "what is missing?":

| What is missing | Example | Extension type |
|---|---|---|
| Focus and a role | "Answer only HR policy questions, in this tone" | Declarative agent |
| A repeatable method | "Write a release note our way" | Skill |
| External content to search | Knowledge base articles in ServiceNow | Synced Copilot connector |
| Live or regulated data | Current order status that must stay in the source | Federated Copilot connector |
| The ability to do something | Create a ticket, update a record | API or MCP plugin (action) in a declarative agent |
| Full control of model, runtime and UI | Your own orchestration and hosting | Copilot-powered app or custom engine agent (unit 13) |

## The vocabulary changed in 2026

If you learned Copilot extensibility in 2024 or 2025, several words mean something else now. Both videos of this unit use the older terms.

- **Plugin** used to mean an API plugin or a Teams message extension that Copilot could call. As of November 2026, Microsoft defines a plugin as "an installable package that adds new capabilities to Microsoft 365 Copilot and other Microsoft AI experiences. It brings together the skills, tools, and optional agents needed for a job in one unit that people can find, install, share, and manage" [2].
- **API plugin and MCP plugin** now name actions inside a declarative agent: "An API plugin or MCP plugin is an integration that provides actions to a declarative agent" [2]. Only the containing agent can use them [4].
- **Graph connectors** are now **Copilot connectors**, in two models: synced and federated [8].
- **Teams Toolkit**, which the second video uses for code-level plugins, is now the **Microsoft 365 Agents Toolkit**, and Microsoft keeps it for existing Toolkit-based walkthroughs. For new declarative agent and plugin projects, Microsoft names the generally available **Work IQ Dev Tools** as the default route [11].
- **Azure AI Foundry**, mentioned in the first video, is now Microsoft Foundry.

Keep the new terms straight when you read older blog posts. Much of the confusion in projects comes from teams using the same word for different layers.

## The extension map: what each type adds

| Extension type | What it adds | Runs where | Who builds it |
|---|---|---|---|
| Declarative agent | Instructions, knowledge scope, built-in capabilities, actions | Copilot's orchestrator and models [5] | Makers (Agent Builder, Copilot Studio) or developers (Work IQ Dev Tools, Agents Toolkit) |
| Skill | Reusable instructions and resources for a task, in a `SKILL.md` directory [3] | Copilot Chat and declarative agents | Anyone who can write a good procedure |
| API plugin | REST API calls described by OpenAPI, as actions of a declarative agent [4] | Your API, called by Copilot | Developers |
| MCP plugin | Tools of an MCP server, as actions of a declarative agent [4] | Your MCP server | Developers |
| Synced Copilot connector | External content indexed into Microsoft Graph [8] | Microsoft Graph | Admins (prebuilt) or developers (custom) |
| Federated Copilot connector | External content fetched live through MCP, no indexing [8] | Your MCP server | Admins or developers |
| Plugin connector | A remote MCP server referenced at package level through `agentConnectors` [1] | Your MCP server | Developers |
| Plugin package | The installable bundle of skills, tools and agents [2] | Distribution and governance layer | Developers, published by admins |
| Copilot-powered app | Copilot capabilities in an app you host, with your own runtime and identity [1] | Your infrastructure | Developers |

Two separations are easy to miss:

1. **Power Platform connectors are a different model.** Microsoft states that "Power Platform connectors used in Copilot Studio are a separate integration model and aren't equivalent to Copilot connectors or plugin connectors" [1].
2. **The package is not the service.** "Publishing a plugin doesn't host its remote MCP server, and deploying an app doesn't publish a plugin" [1]. Each part keeps its own identity, authentication, deployment and governance.

## Declarative agents: the focused role

A declarative agent is the most common extension. It uses Microsoft 365 Copilot's managed orchestration and models: "You configure the agent's instructions, knowledge sources, and supported capabilities rather than implementing and hosting your own conversational runtime" [5].

### What you get for free

The platform "applies Microsoft 365 identity, data-access, and platform protections" [5]. A declarative agent sees only what the signed-in user can see. You don't build authentication for Microsoft 365 knowledge, and you don't host anything.

### What you don't get

Microsoft is clear on two points [5]:

- "Instructions guide model behavior; they aren't a substitute for application logic that must enforce a transaction, exact execution order, or recovery procedure."
- "Platform protections don't replace authorization checks in your services or evaluation of the agent's behavior." Also: "Retrieved content and tool responses can contain untrusted instructions."

If your scenario needs strict sequencing or your own model, a declarative agent is the wrong tool. Unit 11, [guardrails for autonomous agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-agent-guardrails/), explains why enforcement belongs in code.

### The manifest

Developers describe a declarative agent in a JSON manifest. As of December 2026 the latest schema is version 1.9 [6]. Version 1.9 added a top-level `agent_skills` property (up to 8 skill folders) and a `Fabric` capability to query and visualize Microsoft Fabric data [6][7]. The changelog says 1.9 also made `instructions` optional, but the 1.9 reference still marks it as required, so keep it in your manifest [6][7]. Version 1.8 added `EmailActions` and `MeetingActions` for write operations such as triage, supervised send and inbox rules [7].

Top-level properties include `name`, `description`, `instructions`, `capabilities`, `conversation_starters`, `actions`, `behavior_overrides`, `disclaimer` and `worker_agents` (preview) [6]. Capabilities include `WebSearch`, `OneDriveAndSharePoint`, `GraphConnectors`, `CodeInterpreter`, `Dataverse`, `TeamsMessages`, `Email`, `People`, `Meetings` and `EmbeddedKnowledge` [6].

A minimal manifest:

```json
{
  "version": "v1.9",
  "name": "Repairs agent",
  "description": "Helps track repair tickets",
  "instructions": "Look at ServiceNow and Jira tickets to help the user keep track of open items."
}
```

Limits worth knowing before you design (from the 1.9 reference, as of December 2026) [6]:

| Property | Limit |
|---|---|
| `name` | 100 characters |
| `description` | 1,000 characters |
| `instructions` | 8,000 characters |
| `conversation_starters` | 12 |
| `actions` | 1 to 10 |
| `WebSearch.sites` | 4 |
| `EmbeddedKnowledge.files` | 10 files, 1 MB each |
| Unknown properties | Make the whole manifest invalid |

The last row bites in CI pipelines. One typo in a property name and the package fails validation.

Makers don't need the manifest. Agent Builder in Copilot creates declarative agents without code, but it "doesn't support authoring actions that integrate external services". To add actions, copy the agent to Copilot Studio or use a pro-code tool [13]. Agents from Agent Builder also cannot be used in Teams group or one-to-one chats [13].

## Skills: reusable task recipes

Skills are the newest extension type. A skill provides "reusable instructions for a task, packaged in a directory that contains `SKILL.md`" [2]. Skills in Copilot Chat became generally available in November 2026, can be selected by the user or chosen automatically by Copilot and can be distributed in plugin packages [7]. Declarative agents reference them through `agent_skills` in manifest 1.9 [7].

Use a skill when the knowledge is a method, not data: how your team writes a change request, the checklist for a supplier review, the format for a board summary. A skill keeps your agent instructions short, because the procedure lives in its own file and is loaded when needed.

One governance limit: "You can't block a single skill inside a plugin package today" [10]. Admins block the whole package or nothing.

## Actions: API plugins and MCP plugins

Actions let a declarative agent do things. Microsoft defines them as "custom actions that enable declarative agents in Microsoft 365 Copilot to interact with Model Context Protocol (MCP) servers or REST APIs that have an OpenAPI description" [4].

### API plugin or MCP plugin?

| | API plugin | MCP plugin |
|---|---|---|
| Backend | REST API with an OpenAPI description | MCP server |
| Tool list | Always defined in the manifest | Discovered at runtime by default; can be pinned in the manifest [4] |
| Best when | You already have a stable REST API | You already run an MCP server, or the same tools serve several AI clients |
| Tooling | Kiota can generate the plugin manifest from OpenAPI [4] | MCP server plus plugin manifest |

Dynamic tool discovery is convenient and risky at the same time. If the MCP server owner adds a delete tool, your agent can see it at the next run. Pin the tool set in the manifest for production agents whose behavior must not change silently. Unit 8, [Model Context Protocol](https://www.m365.fm/learn/course/ai-agent-engineering-professional/mcp-server-development/), shows how to build the server side.

### How Copilot chooses an action

The orchestrator reads the plugin manifest and the operation and parameter descriptions [4]. Good descriptions are not documentation; they are routing logic. Three limits shape your design [4]:

- Up to five plugins in a declarative agent manifest are always injected into the prompt. With more than five, Copilot uses semantic matching on each plugin's description.
- A matched plugin returns all of its functions. Response quality might degrade with more than ten.
- Large inputs and outputs are truncated by the token window. Keep payloads small.

The practical rule: few plugins, few functions each, short and distinct descriptions, small responses. A plugin with 40 operations generated from a full ERP API will perform worse than one with six well-named operations.

### Authentication and confirmation

If the MCP server or API needs authentication, "the plugin requests a token or API key from the token store", which prompts the user to sign in if needed [4]. Your service must still check authorization itself [5].

Copilot protects users with confirmation prompts: "Copilot asks the user before sending any data for the first time to a plugin." After that, read-only tools run without asking, while tools that modify data ask each time. Users can allow sharing once or always, and developers can override the defaults [4]. Think twice before you turn confirmation off for a write action.

## Copilot connectors: bringing content in

Connectors answer "what does Copilot know?", not "what can it do?". There are two models [8]:

| | Synced connector | Federated connector |
|---|---|---|
| Data movement | Content synced into Microsoft Graph | None; query-time fetch through MCP |
| Semantic indexing | Yes | Not applicable |
| Schema | `externalItem` schema | Defined by MCP server tools |
| Use cases | Knowledge repositories, document stores, line-of-business systems | Dynamic data, regulated content that must stay in the source |
| Authentication | Entra ID app registration | MCP-supported methods (OAuth 2.0 or service-specific) |
| Availability | Commercial, GCC, GCCH, DoD | Varies by connector |

Synced connectors show results across Copilot, Microsoft Search, Copilot in Excel and the Researcher agent [8]. They don't help with every query. Microsoft lists "find bugs assigned to", queries with several parameters and requests for counts as cases that don't benefit from semantic indexing [8]. For those, an action or a federated connector is a better fit.

Two developer warnings from the documentation [8]:

- "Deployed connectors are tenant-wide unless external item security is restricted." Map access control lists carefully, or every Copilot user may see every item.
- "The authentication guidance for MCP and API plugins doesn't automatically apply to Copilot connectors."

Unit 14, [building Copilot connectors](https://www.m365.fm/learn/course/ai-agent-engineering-professional/build-copilot-connectors/), covers the build. For an admin view on a common source, see [Copilot connectors for SharePoint lists](https://www.m365.fm/learn/course/m365-administration-professional/copilot-connectors-sharepoint-lists/).

## Plugins: packaging it all

Once you have an agent, a few skills and a connector or MCP server, the plugin package makes them installable and governable as one unit. Three manifests describe three layers [2]:

| Manifest | Describes |
|---|---|
| Microsoft 365 app manifest (`manifest.json`) | The package's identity, metadata and capabilities |
| Declarative agent manifest | Instructions, knowledge and actions |
| API or MCP plugin manifest (`ai-plugin.json`) | The API or MCP connection, functions, tools and auth |

Two rules from Microsoft [2][9]:

- Actions stay inside the agent. "When a plugin package includes that agent, its API and MCP actions remain available through the agent; they don't become independently available capabilities of the package."
- External services stay external. "The running server isn't part of the plugin package." The package holds connection information; the server owner hosts and operates it.

Before you build, check the Copilot Plugin Catalog for an existing plugin. Microsoft's own build-or-reuse sequence is: reuse as-is, reuse with configuration, extend, and only then build new [3]. For each component, record an owner, target experiences, identities and permissions, data sources, availability needs and governance constraints [3].

Support differs by product. "A shared package doesn't guarantee the same experience everywhere" [1]. Test in each target host, such as Copilot Chat, Agent Builder, Copilot Studio and Copilot Cowork.

## When to leave Copilot's runtime

Everything above runs on Copilot's orchestrator. Microsoft's alternative path is to build Copilot into your own app, where "you control the experience, runtime, hosting, identity, and service lifecycle" [1]. Choose it when you need your own model, deterministic orchestration, your own UI, or users who don't use Microsoft 365 Copilot. Unit 13, [custom engine agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/custom-engine-agents/), covers that path, and unit 16 compares [Copilot Studio and Microsoft Foundry](https://www.m365.fm/learn/course/ai-agent-engineering-professional/copilot-studio-vs-microsoft-foundry/).

## How to extend Microsoft 365 Copilot: decision table

| Requirement | First choice | Avoid |
|---|---|---|
| Users need a focused assistant for one domain | Declarative agent | A custom engine agent you have to host |
| A procedure people repeat often | Skill | Long agent instructions that copy the procedure |
| Large external knowledge base, mostly static | Synced connector | An action that searches the source on every question |
| Data must not leave the source system | Federated connector | Syncing it into Graph |
| Create, update or delete records | API or MCP plugin as an action, with confirmation | Instructions asking Copilot to "update the system" |
| Same tools used by Copilot and other AI clients | MCP plugin | Separate integrations per client |
| Strict process order, own model, own UI | Copilot-powered app or custom engine agent | A declarative agent with long instructions |
| Distribute and govern a bundle | Plugin package | Sideloaded single parts |

## Choosing the build tool

| Tool | Good for | Notes as of December 2026 |
|---|---|---|
| Agent Builder | Makers, declarative agents with knowledge and skills | No actions to external services [13] |
| Copilot Studio | Low-code agents with connectors, flows and MCP | Requires generative AI features enabled in the Power Platform admin center [11] |
| Work IQ Dev Tools | Recommended for new declarative agent and plugin projects | Node.js 24.15 or later; check with `wiqd doctor` [11] |
| Microsoft 365 Agents Toolkit | Existing Toolkit-based projects and walkthroughs | Needs custom app upload enabled for testing [11] |

For local testing, an admin must turn on custom app upload: Teams admin center, **Teams apps > Setup policies > Global (Org-wide default)**, set **Upload custom apps** to **On** [11]. Test accounts for agents grounded in organizational data need a Microsoft 365 Copilot Developer license, assigned under **Billing > Licenses** [11]. Use a development or test tenant [11].

The second video compares Copilot Studio and the code path in one use case and recommends a hybrid for many teams: Studio for fast declarative setup, code for strict schemas and Entra identity. That advice still holds; only the tool names changed.

## Worked example: a service desk assistant

A fictional IT department runs ServiceNow. Employees ask Copilot "why is my laptop request delayed?" and get nothing useful.

**Step 1: Knowledge.** The knowledge base articles change weekly and are not sensitive. A synced Copilot connector indexes them into Microsoft Graph, with external item security restricted to employees instead of left tenant-wide by default [8].

**Step 2: Live data.** Ticket status changes by the minute and must stay in ServiceNow. The team uses a federated connector through the vendor's MCP server, so citations point to live content and nothing is stored in Graph [8].

**Step 3: Focus.** A declarative agent "IT Help" gets instructions under 2,000 characters, the connector as knowledge and four conversation starters [6].

**Step 4: Action.** Employees should be able to add a comment to their own ticket. The team adds an MCP plugin with two pinned tools, `get_my_tickets` and `add_ticket_comment`. The comment tool modifies data, so Copilot asks for confirmation each time [4]. ServiceNow checks that the user owns the ticket [5].

**Step 5: Method.** A skill "Escalate a hardware issue" describes the escalation steps and required fields, referenced through `agent_skills` [7].

**Step 6: Package and govern.** Agent, skill and plugin connection go into one plugin package. The admin scopes it to the IT pilot group under **Agents > Tools > Plugins > Users** [10].

**Result:** Copilot answers from current articles, shows live ticket status, adds comments with consent and follows the team's escalation method. Nothing runs outside Microsoft 365 except the existing ServiceNow MCP server.

## What admins can and cannot do with your extension

Developers should know the controls, because they decide whether an extension can ship. Paths in the Microsoft 365 admin center as of December 2026 [10]:

| Task | Path |
|---|---|
| Change who can use a plugin | **Agents > Tools > Plugins >** plugin **> Users** |
| Set allowed publisher categories | **Agents > Settings > Agent and plugin access** |
| Approve access requests | **Agents > Tools > Requests** |
| Block a plugin | **Agents > Tools > Plugins** |
| Manage individual MCP tools | **Agents > Tools > Registry >** MCP server **> Tools** |

The limits matter more than the paths [10]:

- "Blocking a plugin that contains an agent also blocks that agent."
- "Blocking or uninstalling a plugin doesn't necessarily stop a remote service, revoke consent, remove indexed connector data, or prevent another plugin from using the same MCP server or connector."
- Individual MCP tool controls are rolling out and apply only to supported MCP servers registered on Agent 365.

Design for that. If your MCP server must be switchable, give it its own kill switch and its own credentials, not just a plugin package.

## Common mistakes

- **Using "plugin" for everything.** Say package, action or connector, and people stop building the wrong thing.
- **Generating one action per API operation.** More than ten functions per plugin degrades quality [4].
- **Leaving MCP tool discovery dynamic in production.** Pin tools when behavior must be stable [4].
- **Syncing data that must stay in the source.** Use a federated connector [8].
- **Forgetting external item security.** Synced connectors are tenant-wide unless restricted [8].
- **Expecting instructions to enforce process order.** They don't [5].
- **Testing only in Copilot Chat.** Support varies by host [1].
- **Confusing Power Platform connectors with Copilot connectors.** They are separate models [1].

## Limits and licensing as of December 2026

| Item | Status as of December 2026 |
|---|---|
| Declarative agent manifest | Latest schema 1.9; `worker_agents` in preview [6][7] |
| Skills in Copilot Chat | Generally available since November 2026 [7] |
| Plugin injection | Up to five plugins always injected; quality may drop above ten functions [4] |
| Agent Builder | No actions to external services; not usable in Teams group or one-to-one chats [13] |
| Licensed users | Full Copilot and agent access, including tenant-grounded agents; license required for authoring agents in Copilot Studio [11] |
| Copilot Chat users with pay-as-you-go | Agents grounded in public data or instructions are free; tenant-grounded agents are billed in Copilot Credits [11] |
| Users without license or pay-as-you-go | No agent authoring or advanced agent experiences [11] |
| Government clouds | Usage-based billing not supported in GCC or GCCH [11] |
| Microsoft 365 Copilot APIs | No extra cost for licensed users; not available for unlicensed users [12] |
| Shared credit pool | Cowork, Copilot Studio agents and Work IQ API can draw from one tenant pool [12] |

Costs vary by product and distribution route. Record the licensing and billing model per component, because one plugin can mix several [12].

## FAQ

### What are the ways to extend Microsoft 365 Copilot?

Build a plugin that runs inside Copilot (declarative agents, skills, API or MCP actions, Copilot connectors), or build Copilot into your own app with your own runtime [1].

### What is the difference between a declarative agent and a plugin?

A declarative agent is a focused assistant with instructions, knowledge and actions on Copilot's orchestrator. A plugin is the installable package that can contain agents, skills and tools [2].

### Are Copilot plugins deprecated?

The word changed meaning. API plugins and MCP plugins still exist as actions inside declarative agents. "Plugin" now names the installable package [2].

### Should I use a synced or a federated Copilot connector?

Synced for large, mostly static content that benefits from semantic search. Federated for live or regulated data that must stay in the source; it fetches through MCP and stores nothing in Microsoft Graph [8].

### How many actions can a declarative agent have?

The manifest allows up to ten entries in `actions`. Up to five plugins are always injected; beyond that Copilot selects by description, and more than ten functions per plugin can reduce quality [4][6].

### Can users without a Microsoft 365 Copilot license use agents?

Yes, with limits. Agents grounded in instructions or public data are free. Agents grounded in tenant data need pay-as-you-go billing in Copilot Credits [11].

### Do I need code to extend Copilot?

Not for declarative agents with knowledge and skills; Agent Builder and Copilot Studio work without code. Custom API or MCP actions, custom connectors and Copilot-powered apps need developers [11][13].

## Conclusion and next steps

Extending Microsoft 365 Copilot is a design choice per gap. Missing focus calls for a declarative agent. A missing method calls for a skill. Missing content calls for a synced or federated connector. A missing capability to act calls for an API or MCP plugin. The package ties them together for installation and governance. Learn the 2026 vocabulary first; most failed projects start with a team building the right thing in the wrong layer.

Next steps:

1. List the gaps your users hit and map each to one row of the decision table.
2. Check the Copilot Plugin Catalog before you build anything [3].
3. Set up a test tenant with custom app upload and a Copilot Developer license [11].
4. Start with one declarative agent and one connector. Add actions only where people need to act.
5. Keep plugins small, descriptions sharp and MCP tools pinned.

Continue with unit 13, [custom engine agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/custom-engine-agents/), or return to the [AI Agent Engineering Professional course page](https://www.m365.fm/learn/course/ai-agent-engineering-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened on December 4, 2026 and marked (S). "Last updated" dates are the ones shown on the pages at that time.

1. Ways to extend Microsoft 365 Copilot (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/overview (S)
2. What is a plugin? (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/overview (S)
3. Choose capabilities for your Microsoft 365 Copilot plugin (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/choose-plugin-components (S)
4. MCP and API plugins for declarative agents (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/overview-plugins (S)
5. Declarative agent architecture (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/declarative-agent-architecture (S)
6. Declarative agent schema 1.9 for Microsoft 365 Copilot (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/declarative-agent-manifest-1.9 (S)
7. What's new in Microsoft 365 Copilot extensibility (last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/whats-new (S)
8. Copilot connectors as plugin capabilities (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/overview-copilot-connector (S)
9. MCP servers as plugin capabilities (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/plugin-type-mcp-servers (S)
10. Govern plugin access and connections (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/manage (S)
11. Prerequisites, agent capabilities and licensing models (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/prerequisites (S)
12. Plan licensing and cost for Microsoft 365 Copilot extensibility (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/extensibility/cost-considerations (S)
13. Agent Builder overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/agent-builder (S)

# Editorial notes

## Review log

### Round 1: draft 2026-12-04

- Written without a pre-written source article. Research on Microsoft Learn on December 4, 2026; video summaries of jOViTCV2Z7s and GN2SAigaWj8 from `data/video_seo/en.json.gz`, German transcript of GN2SAigaWj8 checked for licensing claims.
- Web search budget ran out during research; competitive analysis limited to pages found in the first searches. Recheck the SERP for "extend Microsoft 365 Copilot" next round.
- Big change found: since November 2026 Microsoft uses "plugin" for the installable package (skills, tools, agents); API and MCP plugins are actions inside declarative agents [2][4]. Article built around that vocabulary.
- Video flags: GN2SAigaWj8 uses Teams Toolkit and "plugins" in the old sense; current pages say Agents Toolkit and recommend Work IQ Dev Tools [11]. jOViTCV2Z7s says Azure AI Foundry (now Microsoft Foundry). The guest's name in the auto summary looks garbled and is not used. Video SLA numbers (5-second timeout, 2 percent errors, 3-second P95) not repeated.
- Manifest limits were taken from the 1.8 reference page in Round 1; Round A switched [6] to the 1.9 reference.
- Teams Toolkit to Agents Toolkit rename is inferred from the current prerequisites page wording, not from a rename notice.
- Our recommendations without a direct Microsoft source: the "what is missing" table, the decision table, the worked example (fictional) and the "pin MCP tools in production" rule (based on [4]).
- Volatile, recheck monthly: licensing table [11], skills GA [7], manifest version [6], MCP tool controls rollout [10].
- Word count (`wc -w`, H1 to end of conclusion): 4311.

### Round A: fact check 2026-12-04

- Re-opened [4], [7], [11] and the 1.9 manifest reference. Confirmed: five-plugin injection, more than 10 functions, dynamic MCP tools with optional pinning, confirmation behavior, token store, Kiota [4]; skills GA November 2026, 1.8 and 1.9 changes [7]; licensing table, GCC/GCCH, custom app upload path, Developer license path, Node.js 24.15, `wiqd doctor` [11].
- Fixed: [6] now the 1.9 reference (same limits as 1.8); example manifest set to v1.9; added `agent_skills` limit of 8; flagged the conflict that the changelog calls `instructions` optional while the 1.9 reference marks it required; Teams Toolkit named as Microsoft 365 Agents Toolkit, Work IQ Dev Tools stated as GA default route [11].
- Not re-opened (fetch budget): [1], [2], [3], [5], [8], [9], [10], [12], [13].

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer cut from seven to four sentences; still names both paths and every extension type before the first H2.
- Competitive analysis: SERP for "extend Microsoft 365 Copilot" checked (mostly Learn training modules and archived Teams pages); Microsoft Inside Track article opened and added.
- SEO: keyword added to two H2s ("Why Microsoft 365 Copilot needs extending", "How to extend Microsoft 365 Copilot: decision table"); meta lengths corrected (title 57, description 148); course page twice; prev/next correct; FAQ 7.
- Expert: no wrong statements found.
- Open: [1], [2], [3], [5], [8], [9], [10], [12], [13] not re-opened in Rounds A or B (fetch budget).
- Word count H1 to end of conclusion (`wc -w`): 4339.
