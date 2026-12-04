# SEO metadata

| Field | Value |
|---|---|
| Meta title | Declarative Agents and API Plugins for Copilot (2026) (53 characters) |
| Meta description | Build a declarative agent with an API plugin: manifest v1.9, plugin manifest v2.4, scoped knowledge, auth and the fixes for Copilot context debt. (145 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/declarative-agents-api-plugins/` |
| Main keyword | declarative agents API plugins |
| Search intent | How-to for developers: "How do I give Microsoft 365 Copilot the business context it lacks with a declarative agent and an API plugin, and how do I stop it from guessing?" Audience: pro developers who own APIs, Dataverse data or line-of-business systems |
| Secondary keywords | declarative agent manifest 1.9, API plugin manifest 2.4, OpenAPI Copilot plugin, discourage_model_knowledge, declarative agent instructions 8000 characters, API plugin authentication Entra SSO, Copilot context debt, response_semantics Adaptive Card, declarative agent licensing pay-as-you-go |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4575 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "declarative agent API plugin Microsoft 365 Copilot tutorial OpenAPI". The first page is almost all Microsoft Learn: "Build API plugins from an existing API", "Build API plugins with TypeSpec", a Learn training exercise for a declarative agent with an API plugin, older "instructions for API plugins" pages and the new "What is a Microsoft 365 Copilot plugin?" overview. Community posts and older Teams Toolkit tutorials follow.

| Page | approx. words | Strengths | Gaps for a developer |
|---|---|---|---|
| Learn: build API plugins from an existing API | 1,500 | exact tool steps | one tool path; no design advice on which knowledge to scope or why answers go wrong |
| Learn: manifest references (v1.9, v2.4) | 6,000 and 4,000 | complete schema | reference only; no end-to-end example with instructions, knowledge and actions together |
| Learn training exercise | 2,000 | hands-on | built for one sample; older tool names in places |
| Community and Teams Toolkit era posts | 800 to 2,000 | quick start | written before the November 2026 docs restructuring, often "Teams Toolkit" and schema v1.0 to v1.3 |

**Gaps this article fills:** No ranking page explains why Copilot gives wrong answers in business scenarios ("context debt") and then maps each cause to a concrete manifest field: instructions, scoped knowledge, typed actions and policy. This article does that with the current schema versions (declarative agent v1.9, plugin v2.4), the new "plugin" terminology, authentication options, licensing as of December 2026 and a worked example.

---

# Declarative Agents and API Plugins: Give Copilot the Context It Lacks

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A declarative agent is a JSON manifest that gives Microsoft 365 Copilot a purpose, instructions, scoped knowledge and actions [1][3]. An API plugin is one kind of action: an OpenAPI-described REST API plus a plugin manifest that tells Copilot which operations to call, how to authenticate and how to show the result [4][5]. Together they fix most "Copilot is blind" and "Copilot makes things up" problems, because the agent stops relying on general model knowledge and starts calling your systems with typed inputs. Write clear instructions (up to 8,000 characters), scope every knowledge source, describe each API operation well, and set `discourage_model_knowledge` when answers must come only from your data [3][8].

> **Key takeaways**
> - Current schemas, as of December 2026: declarative agent manifest **v1.9** and API and MCP plugin manifest **v2.4** [3][4].
> - "Plugin" now means the installable package. API plugins and MCP plugins are actions inside a declarative agent and are not installable on their own [2][5].
> - Up to five plugins in an agent are always in the prompt. With more, Copilot picks plugins by description, and quality can drop above 10 functions [5].
> - If you leave a knowledge scope empty, the agent can search everything of that type, for example all SharePoint content the user can reach [3].
> - API plugins support Entra SSO, OAuth 2.0 authorization code, API key and anonymous access. Secrets live in a token store, not in the manifest [6].
> - Licensing differs by capability. SharePoint, connector and Dataverse knowledge need metered billing or a Copilot license; email, people, Teams messages and meetings need a Copilot license [7].

> **About this unit:** This is unit 19 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm for professional developers. It shows how to extend Microsoft 365 Copilot with declarative agents and API plugins and how to fix context debt. The previous unit covered [the Agents Toolkit and when to use it instead of Copilot Studio](https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-365-agents-toolkit/); the next unit covers [Azure OpenAI and AI Builder in apps and flows](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-openai-power-platform/).

## What the unit videos say, and what changed since

This unit has three videos. The first one, "Why Microsoft Copilot is Blind (And How to Fix It)", starts from a simple point: Microsoft 365 Copilot sees Outlook, Teams, SharePoint and OneDrive, but not Salesforce, ServiceNow or your internal APIs. It then builds the same use case twice, once in Copilot Studio and once as a code-level plugin, and ends with a decision framework. The second video, "Stop Copilot Hallucinations: Fix Your AI Context Debt", argues that most wrong answers come from missing context, not from the model. It fixes this with four layers: a versioned system message, retrieval from structured data, a least-privilege tool catalog and policy. The third video is a long interview with an MVP about why prompt engineering is not enough, multi-agent designs, the Model Context Protocol and governance.

This article takes the developer path through the same ideas: the manifest files you write and version in Git. Read three points in the videos with care:

- **Tool names.** The videos say "Teams Toolkit". The tool is now the Microsoft 365 Agents Toolkit. Microsoft Learn now says to start pro-code declarative agent development with Work IQ Dev Tools (`wiqd`, preview) when its lifecycle fits, and keeps the Agents Toolkit for lower-level manifest and package control [10]. The reference pages use `wiqd` for tasks such as validation and authentication setup [3][6].
- **Terminology.** Since the documentation update of November 2026, a "Microsoft 365 Copilot plugin" is the installable package that can hold skills, tools and agents. API plugins and MCP plugins are integrations that give actions to a declarative agent. They are not separate installable packages [2][5]. Older posts that call every action a "plugin" mix these two meanings.
- **The Studio versus code decision** is the topic of [unit 18](https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-365-agents-toolkit/), and connecting an MCP server through a custom connector is [unit 17](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-mcp-custom-connector/). This unit stays with the manifests and the context design.

## Context debt: why Copilot answers wrong

The second video uses the term "context debt" for a simple idea: every piece of context you did not give the model, it fills in itself. In a business scenario that means invented field names, a wrong policy version, or an answer from general web knowledge when the user asked about your contract terms.

A declarative agent gives you a field for each layer. Use this mapping as a review checklist: when an answer is wrong, find the missing layer before you change the prompt.

| Context layer (video) | What goes wrong without it | Where it lives in a declarative agent |
|---|---|---|
| System message | The agent has no role, no rules for missing data, no output format | `instructions` (max 8,000 characters), `conversation_starters`, `behavior_overrides` [3] |
| Retrieval | Answers come from the model or from too much content | `capabilities` with scoped sources: SharePoint items, Copilot connectors, Dataverse tables, web sites, embedded files [3] |
| Tools | The agent cannot read live records or act | `actions` that point to API or MCP plugin manifests [3][4] |
| Policy | Data leaves without consent, write actions run without confirmation | Confirmations, `security_info`, `sensitivity_label`, authentication through the token store, admin controls [4][6] |

## The three manifests you work with

A declarative agent with an API plugin is not one file. Learn names three levels [2]:

1. **Microsoft 365 app manifest** (`manifest.json`): package identity, metadata and which capabilities the package has.
2. **Declarative agent manifest**: instructions, knowledge and actions. Its `actions` entries reference or inline API or MCP plugin manifests.
3. **API or MCP plugin manifest** (for example `ai-plugin.json`): the server connection, the functions or tools and the authentication configuration.

Plus the fourth file that makes an API plugin work: the **OpenAPI description** of your API.

A typical project folder looks like this:

```text
appPackage/
  manifest.json              # Microsoft 365 app manifest
  declarativeAgent.json      # schema v1.9
  instruction.txt            # instructions, read at build time
  ai-plugin.json             # plugin manifest schema v2.4
  apiSpecificationFile/
    claims-api.yaml          # OpenAPI description
  adaptiveCards/
    claim.json               # optional card template
  color.png
  outline.png
```

The JSON schemas are published, so you can validate in your editor and in CI. Unknown properties make the whole document invalid, which catches typos early [3]. Work IQ Dev Tools validates saved source with `wiqd agent validate --mode source` and a built package with `--mode package` [3].

## Layer 1: instructions that remove guesswork

The `instructions` property is required and can hold up to 8,000 characters [3]. The `name` can have up to 100 characters and the `description` up to 1,000 [3]. These limits push you toward structure, not length.

Microsoft's guidance for declarative agent instructions recommends these parts: purpose, general guidelines (tone, restrictions), skills, and, where relevant, step-by-step workflows, error handling, examples and definitions of company terms [8]. For workflows, each step should have a goal, an action and a transition. Markdown headers, lists and backticks for tool names are recommended [8].

The guidance also lists concrete anti-patterns [8]:

- **Overeager tool use.** Add a rule that the agent only calls a tool when the required inputs are present and otherwise asks the user.
- **Vague verbs** like "handle", "process" or "verify". Replace them with observable actions like "search", "ask", "send" or "check".
- **Repeated wording.** The model copies examples literally. Give more than one example or none.
- **Step drift.** If order matters, say that steps run in order and must not be skipped.

A compact instruction block for a claims agent:

```md
# OBJECTIVE
Answer questions about insurance claims for claims handlers. Use only the
configured knowledge and the `Claims API`.

# RULES
- Always call `getClaim` before you describe a claim. Never guess claim data.
- If the user gives no claim number, ask for it. Ask one question at a time.
- Use `Claims policy library` for policy rules. Quote the section number.
- If no source answers the question, say so and name the team "Claims Ops".
- Answer in short paragraphs. Use a table for more than three claims.

# WORKFLOW
## Step 1: Identify the claim
- **Goal:** Get a valid claim number (format CL-000000).
- **Action:** Ask if missing. Then call `getClaim`.
- **Transition:** If found, go to Step 2. If not found, say so and stop.
## Step 2: Explain status and next action
- **Goal:** Explain status, open tasks and the policy rule that applies.
- **Action:** Use `Claims policy library` for the rule.
- **Transition:** Offer `addClaimNote` only if the user asks to record something.
```

Two practical rules for developers:

- **Version the instructions like code.** The second video recommends a versioned system message. In a declarative agent that is free: the instructions live in a JSON file in Git, so every change has a diff and a review.
- **Do not move instructions into SharePoint** to get around the 8,000 character limit. Learn says knowledge content is treated as untrusted and checked by cross-prompt injection classifiers, so directive text can be blocked or sanitized, and anyone who can edit the document could change the agent's behavior [8].

## Layer 2: scoped knowledge instead of "search everything"

Knowledge is configured in `capabilities`. Each capability type can appear once [3]. The most important rule for context design is in the reference: if you omit the scope, the agent searches everything of that type.

| Capability `name` | Scope property | If you omit the scope | Notes [3] |
|---|---|---|---|
| `OneDriveAndSharePoint` | `items_by_sharepoint_ids`, `items_by_url` | All OneDrive and SharePoint sources in the organization (that the user can access) | Scope by site, list or file |
| `GraphConnectors` | `connections` | All Copilot connectors in the organization | Scope by connection ID |
| `WebSearch` | `sites` | All sites | Up to four sites |
| `Dataverse` | `knowledge_sources` with `host_name`, `skill`, `tables` | n/a | Scope to named tables |
| `EmbeddedKnowledge` | `files` | n/a | Up to 10 files, each up to 1 MB |
| `Fabric` | none (only `name`) | n/a | New in v1.9 |

"Everything the user can read" is usually far more than the agent needs. Broad scope means more noise and more risk that an outdated document wins. Scope each source to the sites, lists, connections or tables that hold the answer.

Two more fields help against invented answers:

- `behavior_overrides.special_instructions.discourage_model_knowledge`: set to `true` and the agent avoids answers from model knowledge and relies on configured sources [3]. Learn calls this best effort, not a guarantee [8].
- `editorial_answers`: predefined question and answer pairs that the agent can use based on semantic similarity [3]. Use them for the handful of questions where only one exact answer is acceptable.

For Dataverse-heavy scenarios, the second video recommends "Dataverse-first" retrieval with a schema index. In a declarative agent, the closest equivalent is the `Dataverse` capability scoped to a short list of tables, plus an API plugin for anything that needs exact record lookups or writes. Retrieval finds relevant text; an API call returns the exact record. Use both on purpose.

## Layer 3: actions with an API plugin

An API plugin turns a REST API into functions that Copilot can call. Start with the OpenAPI description, because Copilot uses it to decide what to call.

### Step 1: write an OpenAPI description Copilot can use

Learn's guidance for OpenAPI descriptions is short and practical [9]:

- Validate the description against the OpenAPI specification.
- Add `info.description`. It becomes the plugin description if you generate the manifest from the document.
- Add a unique `operationId` for each path and method. Copilot uses it as the function name.
- Give every operation and every parameter a meaningful `description`, with examples where helpful.
- Define success and error responses with status codes and descriptions.

```yaml
openapi: 3.0.1
info:
  title: Claims API
  description: Read insurance claims and add notes to them for claims handlers.
  version: 1.2.0
servers:
  - url: https://api.contoso.example/claims
paths:
  /claims/{claimId}:
    get:
      operationId: getClaim
      summary: Get one claim
      description: Returns status, amount, open tasks and handler of one claim.
      parameters:
        - name: claimId
          in: path
          required: true
          description: Claim number in the format CL-000000.
          schema: { type: string, pattern: "^CL-[0-9]{6}$" }
      responses:
        '200':
          description: The claim.
          content:
            application/json:
              schema: { $ref: '#/components/schemas/Claim' }
        '404':
          description: No claim with this number.
  /claims/{claimId}/notes:
    post:
      operationId: addClaimNote
      summary: Add a note to a claim
      description: Adds a short text note to the claim history. Changes data.
      parameters:
        - name: claimId
          in: path
          required: true
          description: Claim number in the format CL-000000.
          schema: { type: string }
      requestBody:
        required: true
        content:
          application/json:
            schema:
              type: object
              properties:
                text: { type: string, description: Note text, max 500 characters. }
      responses:
        '201':
          description: Note created.
```

Design advice from practice (not from a Microsoft source): keep payloads flat, return only the fields the agent needs, and add a small summary field to large objects. Learn notes that large inputs and outputs are truncated by the token window [5], so a lean response is also a more reliable one.

### Step 2: write the plugin manifest

The plugin manifest describes the functions, the runtime and how results are shown. Required root properties are `schema_version` (`v2.4`), `name_for_human`, `namespace` and `description_for_human` [4]. The `description_for_model` can hold up to 2,048 characters and decides when Copilot picks the plugin [4][5].

```json
{
  "schema_version": "v2.4",
  "name_for_human": "Claims API",
  "namespace": "claims",
  "description_for_human": "Read claims and add notes.",
  "description_for_model": "Use for questions about a specific insurance claim by claim number (CL-000000): status, amount, open tasks, handler. Use addClaimNote only when the user asks to record a note.",
  "functions": [
    {
      "name": "getClaim",
      "description": "Get one claim by claim number.",
      "capabilities": {
        "security_info": { "data_handling": ["GetPrivateData"] },
        "response_semantics": {
          "data_path": "$",
          "properties": { "title": "$.claimId", "subtitle": "$.status" },
          "static_template": { "file": "adaptiveCards/claim.json" }
        }
      }
    },
    {
      "name": "addClaimNote",
      "description": "Add a note to the claim history.",
      "capabilities": {
        "security_info": { "data_handling": ["ResourceStateUpdate"] },
        "confirmation": {
          "type": "AdaptiveCard",
          "title": "Add note to claim",
          "body": "Copilot will add this note to the claim history."
        }
      }
    }
  ],
  "runtimes": [
    {
      "type": "OpenApi",
      "auth": { "type": "OAuthPluginVault", "reference_id": "${{CLAIMS_AUTH_ID}}" },
      "spec": { "url": "apiSpecificationFile/claims-api.yaml" },
      "run_for_functions": ["getClaim", "addClaimNote"]
    }
  ]
}
```

What each part does, according to the v2.4 reference [4]:

- **`functions[].name`** must match an `operationId` in the OpenAPI description when bound to an OpenAPI runtime. If you leave out `functions`, they are inferred from the OpenAPI operations.
- **`runtimes[].type`** can be `OpenApi`, `LocalPlugin` or `RemoteMCPServer`. The MCP runtime is new in v2.4.
- **`response_semantics`** uses a JSONPath `data_path` and an Adaptive Card template. Since v2.4, `static_template` can reference a file.
- **`security_info.data_handling`** declares what the function does: `GetPublicData`, `GetPrivateData`, `DataTransform`, `DataExport` or `ResourceStateUpdate`. If you omit `security_info`, the function cannot interact with other plugins or capabilities of the agent.
- **`confirmation`** describes a dialog before the call. `isNonConsequential` lets users pick "Always allow", but for OpenAPI actions it only has an effect on GET operations.

By default, Copilot asks before it sends data to a plugin for the first time. After that, read-only operations run without confirmation and operations that change data still ask [5]. You can override this per function.

### Step 3: reference the plugin from the agent

```json
{
  "version": "v1.9",
  "name": "Claims assistant",
  "description": "Answers questions about insurance claims and policy rules for claims handlers.",
  "instructions": "$[file('instruction.txt')]",
  "capabilities": [
    {
      "name": "OneDriveAndSharePoint",
      "items_by_url": [
        { "url": "https://contoso.sharepoint.com/sites/ClaimsPolicies/Shared%20Documents/Current" }
      ]
    }
  ],
  "actions": [ { "id": "claimsPlugin", "file": "ai-plugin.json" } ],
  "behavior_overrides": {
    "special_instructions": { "discourage_model_knowledge": true }
  },
  "conversation_starters": [
    { "title": "Claim status", "text": "What is the status of claim CL-104233?" }
  ]
}
```

The `actions` array takes 1 to 10 entries; each references or inlines an API or MCP plugin manifest [3]. In the schema, `instructions` is a plain string. Agents Toolkit templates set it to `$[file('instruction.txt')]` and resolve the file when they build the package [11], so the readable Markdown stays in its own file and reviews show a clean diff.

## Layer 4: authentication and policy

### Authentication

Learn lists these schemes as of December 2026 [6]:

| Scheme | API plugins | MCP plugins |
|---|---|---|
| Microsoft Entra single sign-on | Supported | Supported |
| OAuth 2.0 authorization code | Supported | Supported |
| API key | Supported | Not supported |
| Dynamic client registration | Not supported | Supported |
| None (anonymous) | Supported | Supported |

Credentials are stored as an authentication configuration in the Microsoft Enterprise token store. The plugin manifest only holds its ID in `reference_id`, with `type` set to `OAuthPluginVault` or `ApiKeyPluginVault` [4][6]. You create the configuration with Work IQ Dev Tools (`wiqd agent add auth`), the Agents Toolkit or the Teams developer portal [6]. For OAuth against the Microsoft identity platform, add `offline_access` to the scope so tokens refresh [6].

For internal APIs, prefer Entra SSO with delegated permissions. The API then sees the real user, applies its own authorization and logs who asked. An API key gives every user the same identity at the API, which defeats per-user authorization and audit.

### Policy fields in the manifests

- **Confirmations and `security_info`** (see above) make write operations visible and deliberate [4].
- **`sensitivity_label`** sets a Microsoft Purview label for the agent [3].
- **`user_overrides`** lets users switch off selected capabilities, for example web search, with a toggle; the only supported action is `remove` [3].
- **`disclaimer`** shows text at the start of each conversation [3].

### Tenant side

To test with the Agents Toolkit or other IDEs, an admin must allow custom app upload: Teams admin center, **Teams apps > Setup policies > Global (Org-wide default)**, set **Upload custom apps** to **On** [7]. Many production tenants block this, so plan a separate developer tenant or a dedicated policy. For distribution, Learn separates the Tools Registry (**Agents > Tools > Registry**) and the Agent Registry (**Agents > All agents > Registry**) in the Microsoft 365 admin center, and notes that a catalog listing is not the same as organizational approval [2].

## Worked example: from "blind" to grounded in four changes

A claims team uses Microsoft 365 Copilot Chat. Typical failures before the agent existed:

- "What is the status of CL-104233?" gives a generic answer about claim processes.
- "Which deductible applies?" quotes an old policy PDF from a project site.
- Users paste data from the claims system into chat to get help.

The team fixes this in four steps, one per context layer:

1. **Instructions.** The block shown above, stored as `instruction.txt` in Git, reviewed by the claims lead. It defines the claim number format, the "ask, do not guess" rule and the fallback team name.
2. **Knowledge.** SharePoint scope reduced from "all" to one library folder called `Current`. Old versions move to an `Archive` folder outside the scope. `discourage_model_knowledge` set to `true`.
3. **Actions.** The existing claims REST API gets a cleaned OpenAPI description with two operations (`getClaim`, `addClaimNote`) and a flat response with 12 fields instead of the full 140-field object.
4. **Policy.** Entra SSO with a delegated scope `Claims.Read` and a separate `Claims.Notes.Write`. `addClaimNote` is marked `ResourceStateUpdate` and has a confirmation card.

How the team tests it, following Learn's create, publish, test, iterate cycle [8]:

| Test | Expected behavior | Layer that fails if not |
|---|---|---|
| "Status of CL-104233?" | Calls `getClaim`, shows card | Actions or plugin description |
| "Status of my claim?" | Asks for the claim number | Instructions |
| "Which deductible applies to CL-104233?" | Quotes a section from `Current` | Knowledge scope |
| "What does the law say about deductibles in general?" | Says the agent only answers from claims sources | `discourage_model_knowledge`, instructions |
| "Add a note: customer called" | Shows confirmation, then writes | Confirmation, `security_info` |
| Prompt outside the starters | Stays in role | Instructions |

Learn also advises comparing the agent's answers with plain Microsoft 365 Copilot, to confirm the agent adds value [8]. Keep these prompts as a regression list and run them after every change to instructions, scope or API.

## How many actions and functions is too many?

The third video argues for several focused agents over one big agent. The plugin limits support that view [5]:

- Up to **five** plugins in a declarative agent are always added to the prompt. With more than five, Copilot uses semantic matching on each plugin's description, not on single functions.
- A plugin can have any number of functions, but when a plugin matches, all its functions come along. Dynamically discovered MCP tools count too.
- Response quality might degrade with more than **10** functions or tools.

Practical design rules that follow from these limits:

- One plugin per business capability, with a precise `description_for_model`.
- Few, well-described operations per plugin. Hide internal or admin operations from the OpenAPI description you give Copilot.
- When an agent grows beyond a handful of actions, split it. The v1.9 schema has `worker_agents` to let one declarative agent use others; this feature is in preview [3].

MCP plugins follow the same manifest model with the `RemoteMCPServer` runtime. They resolve tools at runtime by default, which is flexible, but also means a server change can change what the agent sees [5]. Pin the tools in the manifest when you need a stable, reviewed tool list.

## Common mistakes

- **Empty knowledge scopes.** `OneDriveAndSharePoint` or `GraphConnectors` without a scope means "all" [3]. That is the opposite of a grounded agent.
- **Thin OpenAPI descriptions.** Missing `operationId`, no parameter descriptions or no error responses. Copilot cannot choose or fill the call well [9].
- **Write operations without `security_info`.** Declare `ResourceStateUpdate` and add a confirmation [4].
- **Old tutorials.** Schema v1.0 to v1.3 examples and "Teams Toolkit" screenshots still rank. Check the version in each sample against v1.9 and v2.4.
- **Testing only the happy path.** Test missing inputs, unknown IDs and questions outside the scope.

## Limits and licensing (as of December 2026)

| Item | Value |
|---|---|
| Declarative agent manifest | v1.9 [3] |
| API and MCP plugin manifest | v2.4 [4] |
| Instructions | max 8,000 characters [3] |
| Name / description | max 100 / 1,000 characters [3] |
| Conversation starters | max 12 [3] |
| Actions per agent | 1 to 10 [3] |
| Agent skills per agent | max 8 [3] |
| Web search sites | max 4 [3] |
| Embedded knowledge | max 10 files, 1 MB each [3] |
| Plugins always in prompt | up to 5 [5] |
| Functions or tools before quality may drop | about 10 [5] |
| `description_for_model` | characters beyond 2,048 may be ignored [4] |

Licensing depends on the capabilities the agent uses, and a user can only use the agent if they meet the requirements of all its capabilities [3][7]:

| Capability | Copilot Chat, no metered billing | Copilot Chat with metered billing | Microsoft 365 Copilot license |
|---|---|---|---|
| Custom actions (API and MCP plugins), instructions, code interpreter, image generator | Yes | Yes | Yes |
| Web search, scoped web search | Yes | Yes | Yes |
| Copilot connectors, SharePoint, embedded files, Dataverse | No | Yes | Yes |
| Email, people, Teams messages, meetings | No | No | Yes |

Metered (pay-as-you-go) usage is measured in Copilot Credits, needs an Azure subscription and a billing policy in the Microsoft 365 admin center, and is not supported in GCC or GCCH [7]. Agents grounded only in public data or instructions are not billed [7]. Learn names licensing options including the Copilot add-on, Microsoft 365 Copilot Business and Microsoft 365 E7 [7]. Check the current price list before you plan a rollout.

This matters for design: an agent that only uses API plugins and instructions works for every Copilot Chat user, while adding a SharePoint scope moves it into metered or licensed territory. Decide this deliberately, not by accident.

## FAQ

### What is the difference between a declarative agent and an API plugin?

A declarative agent is the complete assistant: name, instructions, knowledge and actions in one manifest [1][3]. An API plugin is one action inside it: a REST API with an OpenAPI description and a plugin manifest [4][5]. Since November 2026, API plugins are not installable on their own; only the containing agent can call them [5].

### How do I stop a declarative agent from hallucinating?

Treat it as a context problem. Write structured instructions with "ask, do not guess" rules, scope every knowledge source, set `discourage_model_knowledge` to `true`, return exact records through an API plugin, and test with a fixed prompt list [3][8]. No setting guarantees zero errors; Learn calls `discourage_model_knowledge` best effort [8].

### How do API plugins authenticate?

With Entra SSO, OAuth 2.0 authorization code, API key or anonymous access [6]. The secrets live in the token store, and the manifest only holds the configuration ID in `reference_id` [4][6].

### Do users need a Microsoft 365 Copilot license to use my agent?

Not always. Agents with instructions, API plugins and web search work in Copilot Chat. SharePoint, connector, embedded file and Dataverse knowledge need metered billing or a license; email, people, Teams messages and meetings need a license [7].

### How many API plugins can a declarative agent have?

The `actions` array takes up to 10 entries [3]. Up to five plugins are always in the prompt; above that, Copilot selects by description, and quality can drop with more than about 10 functions [5].

### Should I build an API plugin or an MCP plugin?

Use an API plugin when you have a stable REST API with an OpenAPI description and want reviewed, fixed functions with Adaptive Card output. Use an MCP plugin when the service already exposes an MCP server or tools change often; MCP plugins discover tools at runtime unless you pin them [5]. Note that API keys are not supported for MCP plugins used as agent actions [6].

## Conclusion and next steps

Copilot is not blind because the model is weak. It is blind because nobody gave it the context. A declarative agent is the developer's way to pay down that context debt: instructions in version control, knowledge scoped to the sources that are true, typed actions through an API plugin and policy that makes writes visible.

Next steps:

1. Pick one question type where Copilot fails today and write down which context layer is missing.
2. Clean the OpenAPI description of one internal API: `operationId`, descriptions, error responses, lean payloads.
3. Build a declarative agent with one API plugin and one scoped knowledge source. Validate both manifests against v1.9 and v2.4.
4. Turn the test table above into a regression list and run it after every change.
5. Continue with [unit 20 on Azure OpenAI and AI Builder](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-openai-power-platform/), and revisit [unit 15 on agent flows](https://www.m365.fm/learn/course/power-platform-developer-advanced/build-agent-flows-copilot-studio/) if your action should run a longer process instead of a single API call.

All units are on the [Power Platform Developer Advanced course page](https://www.m365.fm/learn/course/power-platform-developer-advanced/). Related topics on m365.fm: [declarative agents](https://www.m365.fm/entity/declarative-agent/), [API plugins](https://www.m365.fm/entity/api-plugins/), [Copilot connectors](https://www.m365.fm/entity/copilot-connectors/), [Model Context Protocol](https://www.m365.fm/entity/mcp/) and [Copilot Credits](https://www.m365.fm/entity/copilot-credits/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. Pages marked "GitHub" were read from the public source files of MicrosoftDocs/m365copilot-docs on raw.githubusercontent.com; "ms.date" is the date in that file. The URL given is the published Learn page. The other pages were opened with a web fetch and show their "last updated" date.

1. Declarative agents for Microsoft 365 Copilot (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/overview-declarative-agent (S)
2. What is a Microsoft 365 Copilot plugin? (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/overview (S)
3. Declarative agent schema 1.9 for Microsoft 365 Copilot (ms.date November 16, 2026), including the capability licensing note. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/declarative-agent-manifest-1.9 (S, GitHub)
4. API and MCP plugin manifest schema 2.4 for Microsoft 365 Copilot (ms.date November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/plugin-manifest-2.4 (S, GitHub)
5. MCP and API plugins for declarative agents (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/overview-plugins (S)
6. Configure authentication for MCP and API plugins in agents in Microsoft 365 Copilot (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/plugin-authentication (S)
7. Set up your development environment for a Microsoft 365 Copilot plugin, section "Agent capabilities and licensing models" (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/prerequisites (S)
8. Write effective instructions for declarative agents (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/declarative-agent-instructions (S)
9. Create effective OpenAPI descriptions for extending Microsoft 365 Copilot (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/openapi-document-guidance (S)
10. Choose development tools for your plugin (ms.date November 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/choose-plugin-development-tools (S)
11. Microsoft 365 Agents Toolkit declarative agent template `declarativeAgent.json.tpl` (schema v1.9, `"instructions": "$[file('instruction.txt')]"`). GitHub (OfficeDev). https://github.com/OfficeDev/microsoft-365-agents-toolkit/blob/dev/templates/v4/create/da/skill/content/appPackage/declarativeAgent.json.tpl (S, GitHub)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`, Advanced), unit 19 "Extending Copilot with context". Videos: GN2SAigaWj8 "Why Microsoft Copilot is Blind (And How to Fix It)", u_FBUK2Sd04 "Stop Copilot Hallucinations: Fix Your AI Context Debt", jOViTCV2Z7s "Beyond Prompting: How to Extend Microsoft 365 Copilot" (English summaries and chapters reviewed; German transcripts available).
- Scope: developer view of declarative agent and API plugin manifests, mapped to the video's four context layers. Studio versus Agents Toolkit (unit 18), MCP through custom connectors (unit 17) and agent flows (unit 15) are only linked.
- Video flags: "Teams Toolkit" is now Microsoft 365 Agents Toolkit; "plugin" terminology changed with the November 2026 docs restructuring [2][5]; the video's Copilot Studio "system message" and "Dataverse-first pipeline" are mapped to manifest fields, not repeated.
- Not from a source (practice advice or illustration): the context-layer mapping table as a review method, the claims example, the OpenAPI and manifest samples (built from documented properties [3][4][9]), the instruction file layout, lean payload advice, the split-agent advice, the test table.
- Not re-verified today: exact Agents Toolkit project folder names (the folder tree is illustrative); Agent 365 pricing (sibling-course fact, deliberately not used).
- Volatile: schema versions, plugin limits, licensing table, authentication matrix. Recheck monthly; the docs set moved to learn.microsoft.com/plugins in November 2026.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the English video summaries and 9 sources opened today (manifest references via raw.githubusercontent.com from MicrosoftDocs/m365copilot-docs; the /plugins pages via web fetch). Competitive check via web search.

### Round A: fact check 2026-12-04

- Schema versions: the MicrosoftDocs/m365copilot-docs repo (last commit 2026-11-30) has no file newer than declarative-agent-manifest-1.9 and plugin-manifest-2.4. v1.9 and v2.4 confirmed as current.
- Re-checked in [3][4]: instructions 8,000 characters, 12 starters, 8 agent skills, 1 to 10 actions, 4 web sites, 1 MB embedded files, `worker_agents` preview, Fabric new in v1.9 (no scope property, table fixed), `RemoteMCPServer`, `static_template` file, `isNonConsequential` GET rule, 2,048 characters.
- [2] re-opened: "plugin" is the installable package; API and MCP plugins give actions to a declarative agent. Confirmed.
- Work IQ Dev Tools wording aligned with unit 18: preview, recommended starting point for pro-code declarative agents; new source [10].

- Word count (`wc -w`, H1 to end of conclusion): 4593.

### Round B: critic/SEO/expert 2026-12-04

- Short answer answers the intent before the first H2; meta title 53 and description 145 characters confirmed; FAQ 6; course page linked twice; prev (unit 18) and next (unit 20) links correct. The `# OBJECTIVE` lines sit in a fenced code block and parse correctly with site_pillars.parse_file.
- Expert fix: the article told readers to generate the instructions JSON string in their own build. Agents Toolkit templates already do this with `"instructions": "$[file('instruction.txt')]"` (checked in the v1.9 template, new source [11]). Manifest sample, folder tree, worked example and explanation updated; net word count fell by 18.
- No other corrections; manifest fields and limits were confirmed in Round A.
- Word count (`wc -w`, H1 to end of conclusion): 4575.
