# SEO metadata

| Field | Value |
|---|---|
| Meta title | Build a Copilot Connector: Schema, ACLs and Ingestion (53 characters) |
| Meta description | Build a custom Microsoft 365 Copilot connector with the Graph connectors API: connection, schema, items, ACLs, limits, testing and when to go federated. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/ai-agent-engineering-professional/build-copilot-connectors/` |
| Main keyword | build a Copilot connector |
| Search intent | Practical, developer view: "How do I build my own Microsoft 365 Copilot connector for an internal system, how do schema, items and permissions work, what are the limits, and when should I build a federated MCP connector instead?" Audience: developers and architects who connect line-of-business systems to Microsoft 365 Copilot and agents |
| Secondary keywords | custom Copilot connector, Microsoft Graph connectors API, externalItem ACL, Copilot connector schema semantic labels, Agents Toolkit Copilot connector template, synced vs federated connector developer, Copilot connector limits, GraphConnectors declarative agent |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4308 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "build Microsoft 365 Copilot connector Microsoft Graph externalConnection schema" and "federated Copilot connectors build MCP server". Microsoft Learn holds nearly all top results: the Graph API overview, the schema, item and connection pages, two training modules (.NET and TypeScript) and the "Build your first connector" walkthrough. A Round B search for "how to build a custom Copilot connector tutorial" again returned only Microsoft Learn pages, mixed with Power Platform "custom connector" pages. That keyword overlap is a real trap for searchers, so the article now separates the two terms early.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Build your first Copilot connector" (November 2026) | 1,500 | current Toolkit template, admin consent, testing in Copilot Chat | GitHub sample only, no schema design or ACL guidance |
| learn.microsoft.com Graph pages on connections, schema and items | 1,000 to 2,500 each | authoritative API details | spread over many pages, some last updated in 2024 and 2025, no Copilot-first design advice |
| learn.microsoft.com training modules "Integrate external content with Copilot using Copilot connectors" | 4,000+ over many units | full exercises in .NET and TypeScript | long, exercise-driven, little on limits, licensing or federated connectors |
| learn.microsoft.com "Set up custom federated connectors" (October 2026) | 1,800 | admin steps for MCP-based connectors | admin view only, no design comparison with synced connectors |

**Gaps this article fills:** one developer page that covers the whole build: when to build a custom connector at all, schema design for Copilot (not just for search), ACLs with external groups, the limits that hit in production, the licensing matrix, scoping a connector to a declarative agent, and the choice between a synced and a federated connector. User setup and admin rollout of prebuilt connectors stay in the Copilot and admin course articles, linked below.

---

# Build a Copilot Connector: A Developer Guide to Schema, ACLs and Ingestion

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** To build a custom Copilot connector, you write an ingestion service against the Copilot connectors API in Microsoft Graph. It creates an external connection, registers a schema, and pushes your records as external items with content and an access control list [3][4]. The fastest start is the **Copilot connector** template in the Microsoft 365 Agents Toolkit, which provisions the Entra app, creates the connection and schema, and runs a full crawl [1]. If the data must stay in the source or change by the minute, build a federated connector on an MCP server instead [2][12].

> **Key takeaways**
> - A synced connector copies content into Microsoft Graph for semantic indexing. A federated connector queries an MCP server at request time and stores nothing in Graph [2].
> - Schema design decides answer quality. Put the rich text in `content`, map `title`, `url` and `iconUrl` as semantic labels, and keep searchable and refinable apart [2][5].
> - A schema holds at most 128 properties, and an item request body is limited to 30 MB [9].
> - Every item needs an ACL. `deny` beats `grant`, and external groups are better than expanding memberships into each item [6][8].
> - Semantic indexing does not help with count queries or multi-filter questions such as "bugs assigned to me with priority 1" [2].
> - Synced connector grounding in Copilot needs Microsoft 365 Copilot licenses or E7. Federated connectors need a Copilot add-on license for every user who queries them [10].
> - In a declarative agent, `GraphConnectors` without a `connections` list gives the agent access to every connector in the tenant [13].

> **About this unit:** This is unit 14 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit is about building your own connector as a developer. The previous unit covers [custom engine agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/custom-engine-agents/). The next unit covers [AI-ready content and context engineering](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-ready-content/).

## Why Copilot needs connectors, and when to build your own

Out of the box, Microsoft 365 Copilot reasons over Microsoft 365 content in Microsoft Graph. A ticket system, a legacy CRM or an internal wiki is invisible to it. [Copilot connectors](https://www.m365.fm/entity/copilot-connectors/) close that gap. They bring line-of-business data into Microsoft 365 Copilot, Microsoft Search, Copilot in Excel and the Researcher agent [2].

The three videos of this unit describe the gap from different angles. The first calls enterprise AI "blind" and argues that wrong answers often come from missing context, not from a broken model. The second explains synchronized and federated connectors. The third compares connectors with plugins for wikis, old CRMs and file shares. All three use the older name "Graph connectors"; Microsoft now calls them Copilot connectors [2]. The second video also says that Copilot only searches SharePoint and OneDrive by default. That is too narrow: Copilot works over Microsoft 365 data in Graph, which also includes mail, chats and meetings. The point stands, though: systems outside Microsoft 365 need a connector.

Before you write code, check three cheaper options:

1. **A prebuilt connector.** Microsoft and partners offer many connectors that an admin configures without code. How users and admins set them up is covered in the Copilot course article [Microsoft 365 Copilot connectors: how to connect your own data](https://www.m365.fm/learn/course/copilot-productivity-professional/connect-your-data-to-copilot/).
2. **A federated connector from the gallery**, if the vendor already offers an MCP server.
3. **An action instead of knowledge.** If users need to *do* something in the system, an API plugin or MCP tool fits better than an index. The extension types are compared in [unit 12](https://www.m365.fm/learn/course/ai-agent-engineering-professional/extend-microsoft-365-copilot/).

Do not confuse this with a Power Platform custom connector. That one wraps an API for flows and Copilot Studio actions; it does not index content for Copilot.

Build your own Copilot connector when the system is internal or niche, when you need control over which fields and records are indexed, or when the permission model needs custom mapping.

## Synced or federated: the developer's decision

Microsoft's developer overview compares the two models like this [2]:

| Capability | Synced connector | Federated connector |
|---|---|---|
| Data movement | Content synced into Microsoft Graph | None; fetched at query time |
| Semantic indexing | Yes | Not applicable |
| Schema | `externalItem` schema you register | Defined by the MCP server's tools |
| Typical use | Knowledge bases, document stores, LOB records | Dynamic or regulated content that must stay in the source |
| Authentication | Microsoft Entra app registration | MCP-supported methods such as OAuth 2.0 |
| Retrieval | Indexed search and synthesis | Real-time API calls |
| Availability | Commercial, GCC, GCCH, DoD | Varies |

What that means for your code:

- **Synced** means you own an ingestion pipeline: full crawls, incremental updates, deletes, permission sync and monitoring. In return, Copilot can find content by meaning, and citations open a preview of the item stored in Graph [2].
- **Federated** means you own an MCP server: tools, authentication, latency and rate limits. Nothing is stored in Graph, and citations point to what the server returns [2]. MCP server development itself is the topic of [unit 8](https://www.m365.fm/learn/course/ai-agent-engineering-professional/mcp-server-development/).

A simple rule that works in most projects (our recommendation): stable reference content that people search by topic goes synced; live status, counts and filters that change by the minute go federated.

## How a synced connector works

The Copilot connectors API in Microsoft Graph has four building blocks [3]:

1. **External connection.** The `externalConnection` resource "is a logical container for your external data that you can manage as a single unit" [3].
2. **Schema.** "A flat list of all the properties that you plan to add to the connection along with their attributes, labels, and aliases." You must register it before you ingest items [3].
3. **External items.** Each record becomes an `externalItem` with properties, content and an ACL [3][7].
4. **External groups.** An `externalGroup` represents a group from the source system that is not in Microsoft Entra ID, so you can mirror its permissions [3].

Items you ingest consume your item quota [3].

### Connection states

A connection moves through states, and each state allows different operations [4]:

| State | Meaning | What you can do |
|---|---|---|
| Draft | Empty connection, no schema yet | Create schema, delete |
| Ready | Schema registered, ready for ingestion | Update schema, create, update and delete items |
| LimitExceeded | Connection or tenant quota reached | Update and delete items, but no new items |
| Obsolete | A dependent feature was deprecated | Delete only |

Your pipeline should read the state before a crawl. A crawl that blindly posts new items into a connection in **LimitExceeded** produces a log full of errors and no new content.

## Step by step with the Agents Toolkit template

The quickest working start is Microsoft's walkthrough "Build your first Copilot connector" [1]. As of December 2026 it needs:

- Visual Studio Code with the Microsoft 365 Agents Toolkit and the Azure Functions extension,
- Node.js 18, 20 or 22,
- a Microsoft 365 Copilot license or a Microsoft 365 developer tenant with custom app upload enabled; testing in Copilot Chat needs a Copilot license,
- someone who can grant admin consent in Microsoft Entra (the page says Global administrator),
- the **Search Administrator** and **Cloud Application Developer** roles to see the connector in the admin center [1].

The steps:

1. In the Agents Toolkit, choose **Create a New Agent/App** and select **Copilot connector**. The sample, "Github Issues", reads issues from the GitHub API [1].
2. Set the source in `.env.local` with the `CONNECTOR_REPOS` value [1].
3. Press **F5**. The Toolkit creates a Microsoft Entra app and starts provisioning [1].
4. Follow the link in the terminal to the Entra admin center and select **Grant admin consent** [1].
5. The app creates the connection, registers the schema and runs a full crawl. Schema registration "might take up to 10 mins" [1].
6. In the Microsoft 365 admin center, go to **Settings** > **Search & Intelligence** > **Data sources**, find your connection ID and choose **Include connector results**. This is needed for Copilot Chat, not for a connector used only as declarative agent knowledge [1].
7. Check **Items indexed**, then ask Copilot Chat a question such as "What are the two latest GitHub Issues?" and look for external item citations [1].

Then make it yours. The template keeps the data code in `src/custom`, the schema in `src/references` and the models in `src/models`, with `[Customization point]` comments where you plug in your own source [1]. You can run it locally or deploy it as Azure Functions [1].

Note on admin paths: Microsoft's pages use different paths as of December 2026. The walkthrough uses **Settings** > **Search & Intelligence** > **Data sources** [1]. The connection management page says a search admin manages all connections under **Copilot** > **Agents and connectors** [4], and the federated connector page uses **Copilot** > **Connectors** [12]. Expect the admin center menu to differ from screenshots.

If you prefer .NET or Python, Microsoft lists other routes: the connector SDK, the raw API, and samples in .NET, Python and TypeScript [2].

## Designing the schema for Copilot

The schema is where most custom connectors win or lose. Microsoft's schema page describes the attributes like this [5]:

| Attribute | What it does | Rule of thumb |
|---|---|---|
| Searchable | Adds the value to the full-text index | Titles, short descriptions, keywords |
| Queryable | Lets users filter by the value | IDs, status, owner; not long text |
| Retrievable | Returns the value in results | Only what the answer or card needs; too many slow search |
| Refinable | Used as a filter in Microsoft Search | String or numeric only; searchable and refinable are mutually exclusive |
| Exact match (`isExactMatchRequired`) | Indexes the full string value | Only for properties that are not searchable |

**Aliases** are friendly names used in queries and filters. Use short synonyms your users really say, not generic words [5].

### Semantic labels

Semantic labels tell Microsoft 365 what a property means. The available labels are `title`, `url`, `createdBy`, `lastModifiedBy`, `authors`, `createdDateTime`, `lastModifiedDateTime`, `fileName`, `fileExtension`, `iconUrl`, `containerName` and `containerUrl` [5]. Rules [5]:

- A property must be **retrievable** before you can map it to a label.
- Each label maps to exactly one property.
- The data type must fit the label.

For Copilot, Microsoft recommends at least `title`, `url` and `iconUrl` [2]. Without `url`, users get an answer they cannot verify in the source.

### The `content` property carries the meaning

Semantic indexing works on **Title** and **Content** [2]. Put the content-rich text of the record into `content`, not into twenty small properties. `content` supports `text` and `html`; binary files, images and videos must be parsed to text first, and the compliance solution only supports `text` [6]. How to clean and structure such text so it works for AI is the topic of [unit 15](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-ready-content/).

Know what semantic indexing does *not* do. It helps with topic and keyword searches, approximate matches and contextual queries. It does not help with queries without a topic (such as "find bugs assigned to"), multi-parameter queries (topic plus assignee) or count queries [2]. If users need "how many open tickets does customer X have?", a federated connector or an action is the better tool.

### Schema changes later

Plan the schema before the first production crawl, because changes are limited [5]:

- You can add a property. Reingestion is not required but recommended.
- You cannot add a **refinable** attribute in a schema update.
- Adding or removing a search capability requires reingestion.
- Aliases that the system created for refinable properties cannot be removed.

A schema can hold at most **128 properties** per connection [9].

## Items and permissions

### What an item looks like

An `externalItem` has an `id`, an `acl`, `properties` and optional `content` [7]. The ID must be alphanumeric and at most 128 characters [7]. Use the primary key of the source or derive it from a few fields [6]. A create call is a `PUT` to the item URL [6][7]:

```http
PUT https://graph.microsoft.com/v1.0/external/connections/contosohr/items/TSP228082938
Content-type: application/json

{
  "acl": [
    { "type": "user", "value": "e811976d-83df-4cbd-8b9b-5215b18aa874", "accessType": "grant" },
    { "type": "externalGroup", "value": "14m1b9c38qe647f6a", "accessType": "deny" }
  ],
  "properties": {
    "title": "Error in the payment gateway",
    "priority": 1,
    "assignee": "john@contoso.com"
  },
  "content": { "value": "Error in payment gateway...", "type": "text" }
}
```

Details that cause failed calls [7]:

- The request payload is limited to 30 MB.
- `properties` must contain at least one property.
- `DateTime` values must use ISO 8601.
- Strings with non-ASCII characters need a type specifier, for example `"description@odata.type": "String"`.
- Collections need a type specifier, and a `Collection(DateTime)` must be sent as `Collection(DateTimeOffset)`.

The least privileged permission to create items is `ExternalItem.ReadWrite.OwnedBy`, delegated or application; `ExternalItem.ReadWrite.All` is the higher privileged option [7]. Use the `OwnedBy` variant, so your app can only touch connections it created. The API is not available in China operated by 21Vianet [7].

The 30 MB limit applies to the parsed text. Microsoft estimates that 30 MB is about 10,000 pages of parsed content [9].

### ACLs: how permissions carry over

Every item needs an ACL [7]. The ACL types are `user`, `group`, `everyone`, `everyoneExceptGuests` and `externalGroup`; the access types are `grant` and `deny` [8]. For Entra identities, the value is the object ID of the user, group or tenant; for external groups it is the external group ID [8].

Two rules matter in design:

- **`deny` takes precedence over `grant`.** If `Everyone` is granted and one user is denied, that user cannot see the item [6].
- **Do not expand groups into item ACLs.** Microsoft warns that each group membership change can then cause a high volume of item updates [6]. Sync the source system's groups as external groups instead, and reference them in the ACL.

External group limits as of December 2026: 100,000 external groups per tenant, and 10,000 external groups per user for search queries [9]. Group administration requests are throttled above 1,000 per second [9].

The first video of this unit calls connection, schema and ACLs the three pillars of live ingestion, and its governance advice (least privilege, Entra ID identities, a named business owner) matches the API rules above. Its "Event Reasoning Orchestration Model" is the video's own framework, not a Microsoft term.

### Activities and URL resolvers

Two optional features improve how Copilot uses your items:

- **User activities.** An activity has an actor, a time and a type, and you send it with `addActivities` [6]. Activities older than seven days do not surface in the Microsoft 365 app [6]. Microsoft recommends activities to improve ranking [2]. Each call is throttled at 20 activities [9].
- **URL to item resolvers.** With `activitySettings.urlToItemResolvers` you tell Microsoft 365 which URL pattern belongs to which item, so Copilot recognizes shared links [4]. You can define up to eight resolvers with priorities from one to eight [4].

### Throttling

When you exceed a limit, Graph returns HTTP 429 with a suggested wait time in the header [9]. Limits differ by request type, so reads can succeed while writes are throttled [9]. Build retries with backoff into the ingestion loop from day one.

## Make the connector findable for Copilot

Copilot decides when to use your connector partly from its name and description. Microsoft's guidance [11]:

- Use a short name that reflects the content.
- In the description, give an overview of the content type, its scope, the keywords users would search for (for example tickets, wiki, knowledge base, how-to) and alternative names people use for the system.

For connections you create through the API, you update name and description with the `externalConnection` update method [11]. The other Copilot recommendations for synced connectors, in one list [2]:

1. Semantic labels, at least `title`, `url` and `iconUrl`.
2. Rich text in `content`.
3. A URL to item resolver.
4. User activities.
5. A meaningful description.
6. An admin enables the connector for inline results.

## Using the connector in your agents

Once the connector is indexed, a declarative agent can use it as knowledge through the `GraphConnectors` capability (shown here from the manifest schema v1.9 reference) [13]:

```json
{
  "name": "GraphConnectors",
  "connections": [
    { "connection_id": "jiraTickets" }
  ]
}
```

Options per connection [13]:

- `additional_search_terms`: a KQL query that filters items by schema fields.
- `items_by_external_id` and `items_by_external_url`: limit the agent to specific items.
- `items_by_path`, `items_by_container_name`, `items_by_container_url`: filter by the matching semantic labels. `items_by_path` matches the `itemPath` label [13], which the schema page's label list does not show [5]; test it before you rely on it.

Two things to watch [13]:

- If you leave out `connections`, the agent can access **all** Copilot connectors in the organization. Always list them.
- Users can only switch `GraphConnectors` on or off as a whole, not per connector.

A custom engine agent from [unit 13](https://www.m365.fm/learn/course/ai-agent-engineering-professional/custom-engine-agents/) reaches connector content through Microsoft Graph APIs and the Retrieval API instead [2].

## When to build a federated connector instead

A custom federated connector starts with an MCP server that exposes tools such as `search`, `fetch`, `query`, or tools that create, update or delete data [12]. As of December 2026, an admin adds it in the Microsoft 365 admin center under **Copilot** > **Connectors** > **Gallery** > **Create a new connector** > **Connect to MCP server**, with display name, description and base URL [12].

What the developer has to deliver [12]:

- An MCP server URL with the tools.
- Authentication: Microsoft Entra SSO (with an SSO registration ID from the Teams Developer Portal), OAuth 2.0 with a third-party provider (with an OAuth client registration ID; the redirect URI is `https://teams.microsoft.com/api/platform/v1.0/oAuthRedirect`), or no authentication.
- If the server filters by source IP, it must allow Copilot's static egress IPs.
- Developer name, documentation website, privacy policy and terms of use.

Admins need the Global Administrator or AI Administrator role, can roll out to selected users first, and changes can take up to 10 minutes to reach users [12]. The prebuilt-connector admin view is covered in the admin course article [SharePoint lists in Copilot Studio and Copilot connectors](https://www.m365.fm/learn/course/m365-administration-professional/copilot-connectors-sharepoint-lists/).

Choose federated when permissions must be checked by the source at the moment of the question, when data must not be copied, or when users ask for counts and live filters. Choose synced when users search by topic across many records and you want semantic indexing.

## Licensing as of December 2026

Microsoft's licensing page sets these rules [10]:

| License | Synced: Microsoft Search | Synced: Copilot grounding and agents | Federated |
|---|---|---|---|
| Microsoft 365 (any plan) | Yes | No | No |
| Microsoft 365 + Copilot add-on | Yes | Yes | Yes |
| Microsoft 365 E7 | Yes | Yes | Yes |
| Microsoft 365 + Copilot Studio | Yes | Agents only | No |
| Copilot pay-as-you-go | Yes | Agents only | No |

Further points [10]:

- Indexing synced connector data costs nothing extra for tenants with Microsoft 365 licenses.
- With Microsoft 365 Copilot licenses, connector grounding in Copilot is included.
- Semantic search needs at least one Microsoft 365 Copilot license in the tenant.
- Federated connectors need a Copilot add-on license for every user who queries the federated source.

Your own costs are the ingestion service: hosting (for example Azure Functions), storage for crawl state, and the source system's API limits.

## Worked example: an internal service catalog

This example is illustrative.

**Situation.** An IT department runs a home-grown service catalog with 4,000 services, each with a description, owner, support hours, a status field and a link. Some services are visible only to certain departments, managed by groups inside the catalog. Users ask Copilot "Who owns the VPN service and how do I request access?"

**Decision.** The questions are topic-based and the content changes weekly, so a synced connector fits. Status questions ("Is VPN down right now?") go to the catalog's status API as an action later.

**Schema.**

| Property | Type | Attributes | Label |
|---|---|---|---|
| `serviceName` | String | searchable, retrievable | `title` |
| `link` | String | retrievable | `url` |
| `icon` | String | retrievable | `iconUrl` |
| `owner` | String | queryable, retrievable | none |
| `category` | String | refinable, retrievable | none |
| `lastChanged` | DateTime | queryable, retrievable | `lastModifiedDateTime` |

The long description, support hours and request steps go into `content` as text.

**Permissions.** Each catalog department group is synced as an external group. Public services get `everyoneExceptGuests`. Restricted services get the external group and, where needed, a `deny` for a contractor group [6][8].

**Pipeline.** A nightly full crawl and an hourly incremental run in Azure Functions, built from the Agents Toolkit template [1]. The loop reads the connection state first, retries on 429 with backoff [9], and logs item counts per run.

**Agent.** An "IT help" declarative agent lists only this connection in `GraphConnectors` [13].

**Test.** Two users from different departments ask for the same restricted service. Only the authorized user gets an answer with a citation.

## Test checklist before go-live

This checklist follows the next steps Microsoft gives for the walkthrough (authentication, schema, indexing, freshness, permissions, failure tests, documentation) [1], with our own pass conditions.

- **Authentication:** expired secrets and revoked consent produce a clear error and an alert.
- **Schema:** every property has a reason; `title`, `url` and `iconUrl` are mapped.
- **Indexing:** item counts in the admin center match the source.
- **Freshness:** a change in the source shows up in Copilot within your agreed time.
- **Permissions:** a two-user test with different rights, plus a denied user, plus a guest.
- **Deletes:** a record deleted in the source disappears from Copilot.
- **Failure:** source down, 429 storm, connection in **LimitExceeded**.
- **Documentation:** connection ID, schema, environment, permissions, test evidence and owner are recorded [1].

## Common mistakes

- **Indexing everything.** Each field you index is a field you must secure and explain. Index what the questions need.
- **Granting `everyone` for a quick test and forgetting it.** Treat the ACL as code and review it.
- **Expanding group members into each item.** Use external groups [6].
- **Splitting the text into many small properties.** Semantic indexing works on title and content [2].
- **Expecting counts and filters from a synced connector.** Use federated connectors or actions for that [2].
- **No `url` label.** Users cannot open the source, and trust drops.
- **Using `ExternalItem.ReadWrite.All` by default.** `OwnedBy` is enough for your own connections [7].
- **Leaving `connections` out of a declarative agent.** The agent then sees every connector [13].
- **Ignoring the old naming.** "Graph connectors" in older posts and videos means the same API; check the dates on what you follow.

## FAQ

### How do I build a custom Microsoft 365 Copilot connector?

Use the Copilot connector template in the Microsoft 365 Agents Toolkit, or call the Copilot connectors API in Microsoft Graph directly. You create a connection, register a schema, and ingest items with content and ACLs [1][3].

### What is the difference between a synced and a federated Copilot connector?

A synced connector copies content into Microsoft Graph and indexes it semantically. A federated connector calls an MCP server at query time and stores nothing in Graph [2].

### Are Graph connectors and Copilot connectors the same?

Yes. Copilot connectors is the current name. The API still lives in Microsoft Graph under `external/connections` [2][6].

### What permissions does a Copilot connector app need?

To create items, the least privileged Graph permission is `ExternalItem.ReadWrite.OwnedBy`. An admin must grant consent in Microsoft Entra [1][7].

### How many properties can a Copilot connector schema have?

Up to 128 properties per connection, as of December 2026. An item request is limited to 30 MB [9].

### Do Copilot connectors respect source system permissions?

Only if you build it that way. Every item carries an ACL with users, groups, external groups or everyone, and `deny` overrides `grant` [6][8].

### Do I need a Microsoft 365 Copilot license for a custom connector?

For Microsoft Search, any Microsoft 365 license is enough. For Copilot grounding you need Copilot licenses or E7; Copilot Studio and pay-as-you-go cover agents only. Federated connectors need a Copilot add-on license per user [10].

### Can I limit an agent to one connector?

Yes. List the connection under `GraphConnectors` > `connections` in the declarative agent manifest, and optionally filter with KQL or item IDs [13].

## Conclusion and next steps

A custom Copilot connector is an ingestion service with three jobs: model the data well, keep it fresh, and carry the permissions over. The Agents Toolkit template gets you a working crawl in an afternoon. The real work is the schema design, the ACLs with external groups, and the failure handling that keeps the index honest. When users need live numbers or data that must not leave the source, build a federated connector on an MCP server instead.

Next steps:

1. Write down ten real questions users should answer with the new data, and decide synced or federated from them.
2. Run the Agents Toolkit **Copilot connector** template against a test tenant and replace the GitHub source with yours.
3. Continue with the next unit on [AI-ready content and context engineering](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-ready-content/), because good `content` text decides answer quality.
4. For live and write scenarios, revisit [unit 8 on MCP](https://www.m365.fm/learn/course/ai-agent-engineering-professional/mcp-server-development/).

All 20 units and the final test are on the [AI Agent Engineering Professional course page](https://www.m365.fm/learn/course/ai-agent-engineering-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He works with organizations on Microsoft 365, Copilot and agents, and explains in the show what changes for the people who build and run them.

# Sources

1. Microsoft Learn: Build your first Microsoft 365 Copilot connector (last updated 2026-11-16). https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/build-your-first-connector (S)
2. Microsoft Learn: Microsoft 365 Copilot connectors overview (developer) (last updated 2026-11-16). https://learn.microsoft.com/graph/connecting-external-content-connectors-overview (S)
3. Microsoft Learn: Use the Copilot connectors API in Microsoft Graph (last updated 2025-05-21). https://learn.microsoft.com/en-us/graph/connecting-external-content-connectors-api-overview (S)
4. Microsoft Learn: Create, update, and delete connections (last updated 2026-08-05). https://learn.microsoft.com/en-us/graph/connecting-external-content-manage-connections (S)
5. Microsoft Learn: Register and update the schema for a connector (last updated 2025-07-09). https://learn.microsoft.com/en-us/graph/connecting-external-content-manage-schema (S)
6. Microsoft Learn: Create, update, and delete items added by your application (last updated 2024-11-07). https://learn.microsoft.com/en-us/graph/connecting-external-content-manage-items (S)
7. Microsoft Learn: Create externalItem, Microsoft Graph v1.0 (last updated 2024-04-04) and externalItem resource type (last updated 2024-07-22). https://learn.microsoft.com/en-us/graph/api/externalconnectors-externalconnection-put-items?view=graph-rest-1.0 and https://learn.microsoft.com/en-us/graph/api/resources/externalconnectors-externalitem?view=graph-rest-1.0 (S)
8. Microsoft Learn: acl resource type (last updated 2025-12-03). https://learn.microsoft.com/en-us/graph/api/resources/externalconnectors-acl?view=graph-rest-1.0 (S)
9. Microsoft Learn: Copilot connectors API limits (last updated 2026-07-24). https://learn.microsoft.com/graph/connecting-external-content-api-limits (S)
10. Microsoft Learn: License requirements and pricing for Copilot connectors (last updated 2026-06-02). https://learn.microsoft.com/en-gb/MicrosoftSearch/licensing (S)
11. Microsoft Learn: Enhance Copilot discovery of connector content (last updated 2026-03-19). https://learn.microsoft.com/en-ie/microsoft-365/copilot/connectors/enhance-copilot-discovery (S)
12. Microsoft Learn: Set up custom federated connectors (last updated 2026-10-19). https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/set-up-custom-federated-connectors (S)
13. Microsoft Learn: Declarative agent schema v1.9, GraphConnectors object (last updated 2026-11-16). https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/declarative-agent-manifest (S)

(S) = opened and checked on 2026-12-04.

# Editorial notes

- No pre-written source article for this course. Researched from Microsoft Learn and the English summaries of all three unit videos (dXLr4couMoo "Graph Connectors for Copilot: Fix Your Blind Enterprise AI", SrBSvmxQaYM "Copilot Connectors: Synchronized vs Federated Explained", t5vJsZacwqY "Copilot Graph Connectors: Connect Wikis and Legacy CRMs").
- Outdated or imprecise in the videos: "Graph connectors" is now "Copilot connectors" [2]; SrBSvmxQaYM's "Copilot only searches SharePoint and OneDrive by default" is too narrow; dXLr4couMoo's "Event Reasoning Orchestration Model" and "Copilot sees about 10% of your business" are the video's own framing, not Microsoft statements; t5vJsZacwqY's "plugins, custom data sources" terminology predates the current extension types.
- Boundaries: user and admin setup of prebuilt connectors in `connect-your-data-to-copilot` (Copilot course unit 9) and `copilot-connectors-sharepoint-lists` (admin course unit 19), both linked once; extension types in unit 12; MCP server development in unit 8; content preparation in unit 15.
- Open points: admin center paths differ between [1], [4] and [12]; the semantic label `itemPath` used by `items_by_path` in [13] is not in the label list of [5]; the permission name for creating connections was not verified (only the item permission [7]); several Graph pages were last updated in 2024 and 2025; item quota numbers per license were not found on [3] or [10].
- Our recommendation, not from a source: synced/federated rule of thumb, schema table in the worked example, pass conditions in the test checklist.
- Competitive analysis limited: the session's web search budget ran out; no third-party tutorials checked.

## Review log

### Round 1: draft 2026-12-04

- Draft written from 13 Microsoft Learn sources (14 pages) opened today.
- Internal links: course page (3x), units 13 and 15 (prev/next), units 8, 12 (artikel-slugs.txt); Copilot course unit 9 and admin course unit 19 as given in the task; entities copilot-connectors, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4255.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Rechecked today: [9] (128 properties, 30 MB parsed text, 10,000 pages, external group limits, 1,000 requests/s, 20 activities, 429), [10] (licensing table incl. E7, federated license rule, semantic search), [12] (admin path, roles, auth options, redirect URI, egress IPs, 10 minutes), [13] (GraphConnectors options, all connectors if `connections` omitted, toggle).
- Resolved: `items_by_path` matches the `itemPath` semantic label per [13]; [5] does not list it. Text now says so. "v1.9 as of December 2026" softened to "schema v1.9 reference" ([13] does not say 1.9 is the latest).
- Still open: admin center path variants between [1], [4] and [12] (flagged in text); permission name for creating connections not verified. Not rechecked (fetch budget): [1]-[8], [11].

### Round B: critic/SEO/expert 2026-12-04

- Checked: short answer, meta title 53 and description 152 characters, keyword in H1 and intro, 8 FAQ, course page 2x plus "About this unit", prev (unit 13) and next (unit 15) links correct.
- Added: one-line distinction from Power Platform custom connectors (a Round B search showed both in the results for "custom connector"). Competitive analysis updated.
- Open: least privileged permission for creating connections and schema (likely `ExternalConnection.ReadWrite.OwnedBy`) not verified; fetch budget exhausted. Admin path variants remain flagged.
