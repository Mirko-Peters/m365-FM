# SEO metadata

| Field | Value |
|---|---|
| Meta title | Secure AI Agents for Microsoft Teams: Developer Guide (53 characters) |
| Meta description | Build a secure AI agent for Microsoft Teams: SDK choice, user sign-in and OBO, federated credentials, RSC scopes, Purview, Entra Agent ID and pitfalls. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/ai-agent-engineering-professional/secure-ai-agents-teams/` |
| Main keyword | secure AI agent for Microsoft Teams |
| Search intent | Practical and architectural: "How do I build a code-first AI agent for Teams and Microsoft 365 that passes a security review: identity, permissions, data protection and governance?" Audience: developers and architects building custom engine agents |
| Secondary keywords | Microsoft 365 Agents SDK authentication, Teams SDK vs Agents SDK, Agents SDK OAuth OBO, federated identity credential Azure Bot, Teams RSC permissions bot, Purview for custom AI agents, Entra Agent ID, Bot Framework retirement |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,589 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026. Searches for "Microsoft 365 Agents SDK authentication Teams" and "Teams app resource-specific consent bot" return Microsoft Learn reference pages almost exclusively: the Agents SDK overview, the OAuth configuration page, the federated credential page, the Teams SDK "Why an SDK?" page, the RSC pages and the Teams admin page on app permissions. Community answers (Microsoft Q&A, Tech Community) rank for single-tenant versus multitenant bot questions. The web search budget ran out before a separate search for the exact main keyword, so this analysis relies on those two result pages.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "What is the Microsoft 365 Agents SDK" | 900 | clear scope: plumbing layer, channels, turn state, AI-agnostic | no security, no auth, no Teams-specific guidance |
| learn.microsoft.com "Configure your agent to use OAuth" | 1,800 | handlers, auto sign-in, OBO settings, config keys | configuration only; no threat model, no least-privilege design |
| learn.microsoft.com "Add user authorization by using federated identity credential" | 1,500 | exact single-tenant setup, Teams SSO values | step list only; no reasoning about why or what to avoid |
| learn.microsoft.com "Resource-specific consent" | 1,200 | RSC model and examples | admin view; not tied to agent design |
| Microsoft Q&A threads on multitenant bot deprecation | 400 | real developer pain | no official answer, partly speculative |

**Gaps this article fills:** No ranking page puts identity, Teams permissions, data protection and governance into one security design for a code-first Teams agent. This article does that with a threat model, a layer-by-layer checklist, two worked examples and a security review pack. It flags the statements in the course video that no longer match the platform as of December 2026. Prompt injection defenses stay in unit 18, grounding quality in unit 20, Copilot Studio versus Foundry in unit 16.

---

# Secure AI Agents for Microsoft Teams: Identity, Permissions and Governance

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A secure AI agent for Microsoft Teams acts as the signed-in user when it reads Microsoft 365 data, asks only for the permissions it needs, and sends its prompts and responses through your compliance controls. In code, you build it with the Microsoft 365 Agents SDK (or the Teams SDK for Teams-only collaborative agents), use OAuth handlers with on-behalf-of token exchange, prefer federated credentials over client secrets, scope Teams access with resource-specific consent and connect Microsoft Purview through its APIs or middleware [1][2][3][5][8][10][11].

> **Key takeaways**
> - The Agents SDK is "the plumbing layer" between the user and your logic. It handles channels, turns and state, not your AI [1].
> - The Bot Framework SDK is archived. Support tickets for it "will no longer be serviced as of December 31, 2025" [5].
> - User tokens come from OAuth connections on the Azure Bot, one handler per connection, with optional on-behalf-of (OBO) exchange [2].
> - The single-tenant federated credential setup "supports only AAD v2 with Federated Credentials service provider" [3].
> - RSC limits an app to the team, chat or meeting where it is installed [8][9].
> - A custom agent does not inherit Purview automatically. You add the Purview APIs or the Agent Framework middleware [10][11].
> - Entra Agent ID is generally available; extending Entra security features to agents requires Microsoft Agent 365 (as of December 2026) [12][13].

> **About this unit:** This is unit 19 of 20 in **[AI Agent Engineering Professional](https://www.m365.fm/learn/course/ai-agent-engineering-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covers [prompt injection defense](https://www.m365.fm/learn/course/ai-agent-engineering-professional/prompt-injection-defense/). The next and final unit covers [grounding against hallucinations](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-grounding-hallucinations/).

## Why home-grown Teams agents fail the security review

The video of this unit, "Microsoft 365 Agent SDK: Build Secure AI Agents for Teams" (about 23 minutes), starts with a list of reasons why do-it-yourself agents break in Microsoft 365. The list is still accurate, and it doubles as the threat model for this article:

1. **Identity as a checkbox.** The agent runs as one app identity for everyone. It is either overprivileged or blocked, and the audit log can't tell you which person caused an access.
2. **Lost state.** A prototype works on one machine. Behind a load balancer, multi-turn context disappears and the agent contradicts itself.
3. **Hand-written channel adapters.** Teams, web chat and Copilot each expect their own message details. Custom adapters miss edge cases such as cards, attachments and streaming.
4. **Governance added later.** Prompts and responses never reach Purview, so DLP, retention and eDiscovery don't apply.
5. **Orchestrator sprawl.** Prompts, tools and model calls are spread across handlers, so a model swap means a rewrite.

Points 2, 3 and 5 are reliability problems, and an SDK solves them. Points 1 and 4 are security problems, and an SDK only gives you the hooks. You still design the identity model and wire up compliance yourself. That split is the core message of this unit.

## Pick the right SDK first

As of December 2026 there are three code-first paths for an agent that lives in Teams. Microsoft's own guidance is short and clear:

| Path | Use it when | Source |
|---|---|---|
| Microsoft 365 Agents SDK | You build an agent "with your choice of AI services, orchestration, and knowledge" and want it on several channels (Teams, Microsoft 365 Copilot, web, others) | [1][5] |
| Teams SDK (formerly Teams AI Library) | You build "a collaborative agent designed to work within Microsoft Teams" and want Teams-specific APIs, Adaptive Card support and built-in AI orchestration | [5][7] |
| Copilot Studio | You want a SaaS agent platform instead of code | [5] |
| Bot Framework SDK | Don't start here. It is archived, and support tickets ended on December 31, 2025 | [5] |

The Agents SDK is "the evolution of the Azure Bot Framework SDK" [4]. It supports C# (.NET 8), JavaScript (Node.js 18 and later) and Python (3.9 to 3.11) [1]. If you have an existing bot, check the migration guidance first: Adaptive Dialogs, LUIS, QnA Maker, the `bf` CLI and a few other pieces have no Agents SDK equivalent, and "bots requiring these functionalities can't migrate without implementing alternatives" [4].

The choice between the two SDKs is not a security choice. Pick by reach. The rest of this article uses the Agents SDK, because its OAuth and OBO configuration is documented in most detail.

## What the Agents SDK gives you, and what it doesn't

The SDK normalizes every incoming message into an `Activity`, routes it to your handler and translates your response back for the channel [1]. It tracks state across turns "without requiring developers to wire up their own persistence layer" [1]. It is "AI-agnostic by design" and names Azure AI Foundry (now Microsoft Foundry), OpenAI and Semantic Kernel as examples of what you can plug in [1].

Microsoft states that the SDK "isn't an AI model, an orchestration engine, or a no-code builder" and "doesn't decide what an agent says" [1]. For security, that means:

| Concern | SDK handles it | You handle it |
|---|---|---|
| Channel protocol, message format | Yes [1] | |
| Turn and conversation state | Yes, with a storage you choose [1] | Pick shared storage for scaled-out hosting; protect it like any data store |
| User sign-in and token retrieval | Yes, through OAuth handlers [2] | Decide which routes need which tokens and scopes |
| Least privilege | No | Scopes, RSC, admin consent decisions |
| Data loss prevention, audit, retention | No | Purview APIs or middleware [10][11] |
| Prompt injection and tool misuse | No | Unit 18 patterns, tool allowlists, confirmations |
| Grounding and citations | No | Unit 20 patterns |

The SDK gives you identity-aware turns, the precondition for governance. Purview enforcement for a custom agent is an integration you add [10][11].

## Layer 1: identity and sign-in

### Act as the user when you touch user data

A Teams agent that reads a SharePoint file with an app-only permission sees what the app can see, not what the user can see. That breaks permission trimming and blurs the audit trail.

The Teams admin documentation describes the default: "By default, bots don't have the ability to act on behalf of the user, but bots can ask users to sign in" [9]. The Agents SDK formalizes that sign-in:

> "An agent uses OAuth to sign users in and get tokens for downstream resources (such as Microsoft Graph) without handling credentials itself. Azure Bot Service manages the token exchange, and the agent retrieves the resulting user token during a turn." [2]

The setup has three parts [2]:

1. **OAuth connections on the Azure Bot resource**, each backed by a Microsoft Entra app registration. A bot can hold several connections.
2. **One handler per connection** in the agent configuration. The handler's `AzureBotOAuthConnectionName` names the connection. "There's a 1:1 relationship" between the two.
3. **Token use in code** through `AgentApplication.UserAuthorization` (.NET), `AgentApplication.authorization` (JavaScript) or `AgentApplication.auth` (Python).

A minimal .NET configuration looks like this [2]:

```json
"AgentApplication": {
  "UserAuthorization": {
    "DefaultHandlerName": "graph",
    "AutoSignIn": false,
    "Handlers": {
      "graph": {
        "Settings": {
          "AzureBotOAuthConnectionName": "graph-connection",
          "OBOConnectionName": "ServiceConnection",
          "OBOScopes": [ "api://contoso-expenses/.default" ]
        }
      }
    }
  }
}
```

The scope value is our example; use the scope your API exposes.

### Sign in per route, not on every message

In .NET, `AutoSignIn` defaults to true: "the agent attempts to acquire a token for every incoming activity" [2]. For most agents that's more than you need. A greeting, a help card or a general question doesn't need a Graph token. Two better options:

- Filter auto sign-in to message activities, as the documentation shows with a predicate [2].
- Use per-route sign-in, so that only handlers that call protected APIs request a token. That is the only mode in JavaScript and Python, and it is additive with auto sign-in in .NET [2].

Per-route sign-in also lets each route use its own connection, so each token carries only what that route needs.

### On-behalf-of for your own APIs

Your agent often calls your own API, which then calls Microsoft Graph or a database. Don't pass the user's Graph token to it. Use the on-behalf-of exchange instead. The documentation is precise about the precondition: OBO "relies on the initial user sign-in returning an exchangeable token", so the OAuth connection's scopes must include a scope that the downstream API exposes [2].

Two options [2]:

- **Configured OBO:** set `OBOConnectionName` and `OBOScopes`; the exchange happens automatically and the token you retrieve is already the OBO token.
- **Runtime OBO:** call `ExchangeTurnTokenAsync` (.NET), `authorization.exchangeToken` (JavaScript) or `auth.exchange_token` (Python) when scopes depend on tenant, role or feature flags.

Retrieve tokens "as late as possible so that the SDK can refresh the token if it's near expiry" [2]. Don't cache them in turn state.

### Federated credentials instead of secrets

The federated identity credential (FIC) page is the most common setup path [2][3]. In short [3]:

1. Register a **single-tenant** app in Microsoft Entra ID with the redirect URI `https://token.botframework.com/.auth/web/redirect` (public cloud, no data residency).
2. Add a federated credential with the issuer, subject and audience values from the documentation.
3. Expose an API. For a Teams bot the application ID URI format "is REQUIRED `api://botid-{appid}`", with a scope named `defaultScopes`, and the Microsoft 365 client applications authorized.
4. Add delegated Graph permissions. The page advises: "Avoid permissions marked as ADMIN CONSENT REQUIRED because they require both a user and a tenant admin to sign in."
5. Create the OAuth connection on the Azure Bot with the service provider **AAD v2 with Federated Credentials**. For Teams SSO, the token exchange URL is `api://botid-{appId}`.
6. Test the connection and decode the token to check that the `aud` claim begins with `api://`.

Know this limit before you design a multitenant product: "Single Tenant Microsoft Entra Application supports only AAD v2 with Federated Credentials service provider. Support for multitenant apps is coming soon" [3]. Client secrets and certificates are still supported [2], but a federated credential means no secret sits in your configuration or pipeline. The sample OBO configuration uses `"AuthType": "FederatedCredentials"` with a managed identity client ID [2]. For non-US data residency, set the regional token service endpoint, for example `https://europe.api.botframework.com` [2].

## Layer 2: Teams permissions and resource-specific consent

### What a Teams bot can see without extra permissions

Before you add permissions, know the baseline [9]:

- Bots receive messages in channels and group chats "only... where users explicitly mention a bot by its name."
- Bots see basic profile data of team members (first name, last name, UPN, email) and the list of channel names and IDs. Microsoft notes that "this data leaves the corporate network."
- Bots "only have access to teams to which the bots are added or to users who add the bots app."
- File exchange works only in personal chat, and "sending and receiving files requires user approval for each file."
- A bot can send proactive messages to team members who never interacted with it.

A proactive message from an AI agent can carry data to people who didn't ask for it. Treat it like a tool call that needs checks.

### Use RSC instead of tenant-wide Graph permissions

Ideas like "summarize this channel" need more than mentions. Instead of a tenant-wide application permission, use resource-specific consent:

> "Resource-specific consent (RSC) is the permissions model for Teams that scopes certain agent and app permissions to the resources - teams, chats, meetings, and user personal scopes - where users install them." [8]

Examples are `ChannelMessage.Read.Group` ("Read and receive all of this team's channel messages") and `ChatMessage.Read.Chat` ("Read and receive all of this chat's messages") [8]. You declare them in the app manifest, not in Entra ID. "Such an app can't access the information of a chat or a team in which it isn't added" [9].

Three details that affect your design:

- Users consent to all RSC permissions of an app together; "users can't grant or deny permissions individually" [8]. Keep the list short, or the consent prompt becomes a reason to refuse.
- RSC permissions "are not declared or displayed in the Entra admin center" [8]. Admins review them in the Teams admin center under **Teams apps > Manage apps > [app] > Permissions** [9]. Tell your admins where to look.
- The RSC page lists who can consent per scope but also states that only administrators or resource owners can grant app-only RSC permissions [8]. The two statements on the page don't fully agree, so test consent with a normal team member before rollout.

### What admins see

In **Teams apps > Manage apps**, admins sort apps by a **Privilege level** of High, Medium or Low and can download the permissions as CSV [9]. One broad Graph permission can push your agent to "High" and into a long review.

Admin consent has a wide blast radius: "If you grant admin consent to such a permission in a Teams app, then all allowed users of your org can use the app" [9]. Combine admin-consented permissions with app availability policies, so only the pilot group gets the app.

## Layer 3: data protection with Purview

### The gap

A custom engine agent that calls its own model sends nothing to Purview unless you make it. The video's warning that custom bots "ignore Purview signals" describes this default.

### Three integration options

Microsoft's developer guidance names three ways in [10]:

| Option | What you do | What you get |
|---|---|---|
| Native integration in Microsoft Foundry | An Azure admin turns on the Purview setting per subscription; "There's no action your developers need to take" | Audit and related governance for model use in Foundry |
| Purview APIs in Microsoft Graph | Your code calls compute protection scopes and process content | Runtime governance, DLP, and with sensitivity label APIs also oversharing protection |
| Agent Framework middleware | Add the Purview policy middleware to the agent pipeline | Interception of prompts and responses with DLP enforcement |

The support matrix on the same page shows the difference: Foundry native integration supports governance of runtime data but not leak protection or oversharing prevention; the Agent Framework supports governance and leak protection; only the Purview APIs cover all three [10].

### The Agent Framework middleware in practice

If you write the agent logic with the Microsoft Agent Framework (unit 7), the middleware is the shortest route [11]:

- Packages: `Microsoft.Agents.AI.Purview` (.NET) and `agent-framework-purview` (Python). Go support is "coming soon" [11].
- It blocks sensitive content inline based on DLP policies and logs interactions for Audit, Communication Compliance, Insider Risk Management, eDiscovery and Data Lifecycle Management [11].
- It needs an Entra app registration with the Graph permissions `ProtectionScopes.Compute.All`, `ContentActivity.Write` and `Content.Process.All`, and Purview policies scoped to that app ID [11].
- It needs a Microsoft 365 E5 license and pay-as-you-go billing set up (as of December 2026) [11].

Three behaviors to plan around [11]:

1. **Fail closed.** "Policy evaluation fails closed when the middleware can't resolve a user ID, tenant, or application location." There is an `ignore_exceptions` switch, but it "bypasses enforcement for every error". Leave it off in production.
2. **No incremental streaming.** Streamed responses are buffered and checked in full, so "streaming therefore doesn't deliver content incrementally while Purview middleware is attached." Use a typing indicator or a short status message instead.
3. **Placement.** `PurviewChatPolicyMiddleware` checks every model call, including tool calls; `PurviewPolicyMiddleware` checks once per run. Place Purview last in the middleware list.

### Label-aware retrieval

If your agent retrieves from Azure AI Search, turn on Purview sensitivity label indexing. Azure AI Search then "checks the document label metadata at query time, applies access filters based on Microsoft Purview policies, and returns only the results that the requesting user is allowed to access" [10]. This works only if the search call carries the user's identity, which brings you back to Layer 1.

## Layer 4: agent identity and governance with Entra Agent ID

Agents that act on their own, such as scheduled summaries, need an identity of their own. Microsoft Entra Agent ID provides it:

> "Microsoft Entra Agent ID is an identity and security framework that extends Microsoft Entra capabilities to AI agents." [12]

What it adds [12][13]:

- **Agent identities and blueprints.** Blueprints are templates that create individual agent identities "with parent-child relationships, enabling consistent security policies across large numbers of agents" [12].
- **Protocols.** OAuth 2.0, Model Context Protocol and agent-to-agent (A2A) [12].
- **Protections.** Conditional Access, Identity Protection, identity governance, network controls and sign-in and audit logs for agents [12]. New Conditional Access templates include "Block access for high-risk agent identities", an autonomous agent access policy and an on-behalf-of agent access policy [13].

As of December 2026, "Microsoft Entra Agent ID is now generally available"; blueprint instance modes and local agent authentication are still in preview [13]. "Agent ID is available for all Microsoft Entra customers", but "extending Microsoft Entra security features to agents requires Microsoft Agent 365", which is included in Microsoft 365 E7 and available as an add-on to E5, A5 and Business Premium [12].

For a Teams agent, the practical rule is: delegated work runs with the user's token through the OAuth handlers; autonomous work runs with an agent identity that has its own owner, sponsor and Conditional Access policy. Never let the autonomous identity serve interactive user requests.

## Layer 5: hosting, state and operations

Security reviews also look at the boring parts. Teams calls one public messaging endpoint [6]: serve it over HTTPS and keep the SDK's inbound request validation on. Use dev tunnels only in development tenants. Turn state can hold conversation snippets and tool outputs, so put it in an encrypted shared store with a retention period [1]. Log correlation IDs, routes and tool calls, never raw tokens. For EU data residency, set the regional token service endpoint [2].

## The security checklist for a Teams agent

Use this list in design review and again before pilot. Each line maps to a layer above.

| # | Check | Layer |
|---|---|---|
| 1 | New project on the Agents SDK or Teams SDK, not the archived Bot Framework SDK | SDK |
| 2 | Single-tenant app registration unless you ship a multitenant product | Identity |
| 3 | Federated credential or managed identity, no client secrets in config | Identity |
| 4 | Per-route sign-in; auto sign-in off or filtered | Identity |
| 5 | OBO for downstream APIs; no forwarding of Graph tokens | Identity |
| 6 | Delegated scopes only where possible; no admin-consent scopes without a reason | Permissions |
| 7 | RSC instead of tenant-wide Teams data permissions | Permissions |
| 8 | Privilege level in Teams admin center is Low or Medium | Permissions |
| 9 | Purview APIs or middleware wired in, fail-closed | Data protection |
| 10 | Retrieval is permission-trimmed (user identity or label indexing) | Data protection |
| 11 | Autonomous actions run under an Entra agent identity with an owner and sponsor | Governance |
| 12 | Proactive messages and write actions need confirmation | Governance |
| 13 | Prompt injection defenses from unit 18 in place | Governance |
| 14 | Turn state encrypted and time-limited; tokens never stored | Operations |
| 15 | App availability limited to the pilot group | Operations |

## Worked example 1: the expense assistant in Teams

**Scenario.** Finance wants a Teams agent that answers "what's left on my travel budget?" and files expense drafts. The budget sits in a line-of-business API; receipts go to a SharePoint library.

**Design.**

- **SDK:** Agents SDK in C#, because the same agent should later appear in Microsoft 365 Copilot.
- **Identity:** single-tenant app with a federated credential. Two OAuth handlers: `graph` with delegated `Files.ReadWrite.All` (needed for a SharePoint library; `Files.ReadWrite` covers only the user's own files, and delegated access stays trimmed to what the user can reach) and `expenses` with an OBO connection to `api://contoso-expenses/.default`.
- **Sign-in:** per route. The help and policy questions need no token. The budget route asks for `expenses`; the upload route asks for `graph`.
- **Permissions:** no RSC needed, because the agent works in personal chat only. No admin-consent scopes.
- **Data protection:** Agent Framework middleware with `PurviewPolicyMiddleware`, so a user who pastes a credit card number into chat gets blocked by DLP before the prompt reaches the model.
- **Governance:** filing an expense draft shows an Adaptive Card summary and needs a click to confirm.

**What the reviewer sees:** no secrets, every data access tied to a user, and Purview audit events for each interaction.

## Worked example 2: the channel summary agent

**Scenario.** A project team wants a daily summary of its channel, posted every morning, plus on-demand summaries when someone mentions the agent.

**Design.**

- **SDK:** Teams SDK, because the agent only lives in Teams and uses channel-specific features.
- **Permissions:** RSC `ChannelMessage.Read.Group` in the manifest. The agent can read the channels of teams where it is installed and nothing else [8][9]. No tenant-wide Graph permission.
- **On-demand summaries:** triggered by an @mention, so the bot receives the message by default [9].
- **Daily summary:** runs as an autonomous job with the app-only RSC grant of the Teams app. RSC is granted to the app ID in the manifest, so if you move the job to an Entra agent identity from a blueprint (with the project lead as sponsor and a Conditional Access policy for autonomous agents), check that this identity actually holds the read permission [8][12][13].
- **Data protection:** Purview APIs in Microsoft Graph, because the summary job is not built on the Agent Framework [10].
- **Guardrail:** summaries go only into the same channel. The agent can't post them to other teams or chats.

**Trade-off:** an RSC consent covers the whole team, so check with the owner whether sensitive channels belong in scope.

## Common mistakes

1. **One app identity for everything.** Use delegated tokens through OAuth handlers.
2. **Auto sign-in on every activity.** Users get prompts for "hello". Sign in per route.
3. **Forwarding the Graph token** to your API. Use OBO [2].
4. **Wrong Teams app ID URI.** Teams SSO needs `api://botid-{appid}` [3].
5. **Client secrets in pipelines.** Use federated credentials [2][3].
6. **Tenant-wide chat permissions** for a one-team feature. Use RSC [8].
7. **Assuming Purview "just works"** for custom engine agents [10][11].
8. **Turning off fail-closed** to fix a flaky test [11].
9. **Starting on the Bot Framework SDK** because a sample used it [5].
10. **Testing only in a developer tenant.** Consent and app policies differ in a governed tenant. Pilot there.

## Statements in the video, checked

The video is a solid conceptual overview, but some statements need context as of December 2026:

- **"Agent SDK".** Now Microsoft 365 Agents SDK; Teams-only agents point to the Teams SDK [1][5].
- **Governance "by default".** Purview needs the APIs or middleware (Layer 3) [10][11].
- **Defender for Cloud.** The video mentions it as part of the compliance story. We found no Agents SDK documentation that ties the two together; treat it as general Azure hosting hygiene.
- **Missing: Entra Agent ID.** The video predates the GA of Entra Agent ID [13]. Use it for agents that act on their own.

## Limits and licensing (as of December 2026)

- **Bot Framework SDK:** archived, no support tickets since December 31, 2025 [5].
- **Single-tenant federated credentials:** only the "AAD v2 with Federated Credentials" provider; multitenant support "coming soon" [3].
- **Purview middleware:** Microsoft 365 E5 and pay-as-you-go billing required; Go support not yet available [11].
- **Entra Agent ID:** available to all Entra customers; Entra security features for agents require Microsoft Agent 365 [12]. Parts are still in preview [13].
- **Copilot Studio as an alternative:** SharePoint, Dataverse and connector knowledge use the agent user's Entra ID, so answers are permission-trimmed for each user [14]. If the low-code platform covers your case, unit 16 explains when it is the better choice.

## FAQ

### Should I use the Teams SDK or the Microsoft 365 Agents SDK?

Use the Teams SDK for collaborative agents that live only in Teams and need Teams-specific APIs. Use the Microsoft 365 Agents SDK when the agent should run on several channels, including Microsoft 365 Copilot, with your own choice of AI services [5][7].

### Is the Bot Framework SDK still supported?

No. Microsoft archived the Bot Framework SDK on GitHub and stopped servicing support tickets on December 31, 2025. Existing bots can migrate to the Agents SDK, with some features such as Adaptive Dialogs and LUIS needing alternatives [4][5].

### How does a Teams agent access Microsoft Graph as the user?

Create an OAuth connection on the Azure Bot, map it to a handler in the agent configuration, and retrieve the user token during the turn. For your own APIs, use the on-behalf-of exchange with a scope that the API exposes [2].

### What is the app ID URI for Teams SSO in an agent?

For a Teams bot it must be `api://botid-{appid}`, with a scope such as `defaultScopes` and the Microsoft 365 client applications authorized. The same value goes into the token exchange URL of the OAuth connection [3].

### How do I let a Teams agent read channel messages without tenant-wide permissions?

Declare the RSC permission `ChannelMessage.Read.Group` in the app manifest. The agent can then read messages only in teams where it is installed [8][9].

### Does Purview DLP apply to a custom engine agent?

Not automatically. Send prompts and responses to Purview through the Purview APIs in Microsoft Graph, or add the Purview middleware if you use the Agent Framework. The middleware needs E5 and pay-as-you-go billing (as of December 2026) [10][11].

### Do AI agents need their own identity in Entra ID?

Agents that act on their own should. Entra Agent ID provides identities, blueprints, Conditional Access and audit logs for agents; the Entra security features require Microsoft Agent 365 [12][13].

## Conclusion: from echo agent to reviewed agent

The video recommends growing an echo agent into a multichannel agent. Add security at each step, not at the end:

1. **Echo agent:** Agents SDK or Teams SDK, single-tenant registration, federated credential, deployed behind HTTPS.
2. **Signed-in agent:** OAuth handler per protected route, OBO for your API, delegated scopes only.
3. **Teams-aware agent:** RSC where the agent needs team or chat data, privilege level checked in the Teams admin center.
4. **Governed agent:** Purview APIs or middleware, fail-closed, label-aware retrieval.
5. **Autonomous agent:** Entra agent identity with an owner and sponsor, Conditional Access, confirmations for write actions.

Pair this with the injection defenses from [unit 18](https://www.m365.fm/learn/course/ai-agent-engineering-professional/prompt-injection-defense/) and the guardrails from [unit 11](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-agent-guardrails/). If you are still deciding how the agent should surface in Microsoft 365 Copilot, [unit 13 on custom engine agents](https://www.m365.fm/learn/course/ai-agent-engineering-professional/custom-engine-agents/) covers the packaging side. For background on agent identities, read [Agent 365 and Entra Agent ID explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/) and the entity pages for the [Microsoft 365 Agents SDK](https://www.m365.fm/entity/microsoft-365-agents-sdk/) and [Microsoft Purview](https://www.m365.fm/entity/purview/).

Next, continue with the final unit, [grounding against hallucinations](https://www.m365.fm/learn/course/ai-agent-engineering-professional/ai-grounding-hallucinations/): a secure agent that invents answers still fails in production. Then take the final test on the [course page](https://www.m365.fm/learn/course/ai-agent-engineering-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and works as a Microsoft 365 consultant. On m365.fm he publishes explainers and free video courses on Microsoft 365, Copilot, AI agents and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026 (S). Dates are the "last updated" dates shown on the pages.

1. What is the Microsoft 365 Agents SDK (last updated April 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview (S)
2. Configure your agent to use OAuth (last updated July 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-au/microsoft-365/agents-sdk/agent-oauth-configuration (S)
3. Add user authorization by using federated identity credential (last updated May 14, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/agents-sdk/azure-bot-user-authorization-federated-credentials (S)
4. Azure Bot Framework SDK to Microsoft 365 Agents SDK migration guidance (last updated April 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/bf-migration-guidance (S)
5. What is the Bot Framework SDK? (Azure AI Bot Service overview, no date shown). Microsoft Learn. https://learn.microsoft.com/azure/bot-service/bot-service-overview (S)
6. Why an SDK? (Teams SDK; last updated November 11, 2026). Microsoft Learn. https://learn.microsoft.com/microsoftteams/platform/teams-sdk/why (S)
7. Agents in Teams overview (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/microsoftteams/platform/agents-in-teams/overview (S)
8. Resource-specific consent for your Teams app (last updated November 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftteams/resource-specific-consent (S)
9. Understand the permissions of and the information accessed by Teams apps (last updated May 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftteams/app-permissions (S)
10. Secure AI apps and agents with Microsoft Purview (developer guidance; last updated November 26, 2025). Microsoft Learn. https://learn.microsoft.com/purview/developer/secure-ai-with-purview (S)
11. Microsoft Purview integration (Agent Framework; last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/agent-framework/integrations/purview (S)
12. What is Microsoft Entra Agent ID (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-in/Entra/agent-id/what-is-microsoft-entra-agent-id (S)
13. What's new in Microsoft Entra Agent ID (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/agent-id/whats-new-agent-id (S)
14. Knowledge sources overview (Copilot Studio; last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio (S)

# Editorial notes

**Course context:** Unit 19 of 20 of "AI Agent Engineering Professional" (`ai-agent-engineering-professional`, slug `secure-ai-agents-teams`, video dUTmu0gqOvs, embedded by the site before the first H2). Main keyword "secure AI agent for Microsoft Teams". Previous unit 18 (prompt-injection-defense), next unit 20 (ai-grounding-hallucinations). Also linked: units 11, 13; unit 16 and 7 mentioned without link. No exam codes, no YouTube links.

**Video flags (dUTmu0gqOvs):** name "Agent SDK" updated; "governance by default" corrected (Purview needs integration [10][11]); channel list aligned with [1]; Defender for Cloud claim not confirmed in Agents SDK docs; Entra Agent ID added.

**Assumptions and open points:** The OBO scope `api://contoso-expenses/.default` and both worked examples are our illustrations. The exact date of the multitenant Azure Bot creation deprecation was not confirmed on an official page (only Q&A threads), so the article recommends single tenant without a date. The RSC page has an internal inconsistency on who can grant app-only RSC; flagged in the text. Competitive analysis is based on the Learn result pages; the web search budget ran out before a search on the exact main keyword. The SDK's inbound token validation statement in Layer 5 is general knowledge, not quoted from a source.

**Internal links (verified against repo data, not live HTTP):** course page (3x), units 18 (2x), 20 (3x), 11, 13; entities microsoft-365-agents-sdk, purview, mirko-peters (data/entities.json); blog key agent-365-and-entra-agent-id-explained (data/sidebar_related.json).

## Review log

### Round 1: draft 2026-12-04

- Draft written December 4, 2026 from the video summary in `data/video_seo/en.json.gz`, the German transcript of dUTmu0gqOvs and 14 Microsoft sources opened today with WebFetch.
- Style: plain US English, no em dashes, volatile facts dated "as of December 2026".
- Word count (`wc -w`, H1 through conclusion): 4590.
- Pending reviews: fact checker, SME (Teams and Agents SDK developer).

### Round A: fact check 2026-12-04

- Rechecked today: Agents SDK overview quotes and language versions [1]; federated credential page (single tenant only, "multitenant coming soon", `api://botid-{appid}`, admin consent advice, redirect URI) [3]; Bot Framework archive and December 31, 2025 support end, SDK recommendations [5]; RSC consent statements and the table/prose contradiction (confirmed, text already flags it) [8]; Purview Agent Framework middleware (packages, Go coming soon, permissions, E5 plus pay-as-you-go, fail closed, buffered streaming, place last) [11]; Entra Agent ID GA, preview parts, Conditional Access templates, Agent 365 licensing (E7, add-on to E5/A5/Business Premium) [12][13]. All matched; no corrections needed.
- Open: multitenant Azure Bot creation end date still without an official source (article gives no date, fine). [2], [4], [6], [7], [9], [10], [14] not rechecked (fetch budget), including the Teams admin center path for app permissions. Word count 4,590 (close to the 4,600 cap).

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer; keyword in H1, short answer and title. Meta title 53, description 151 characters (counts corrected). FAQ 7 questions. Course page 3x, unit 18 (previous) and unit 20 (next) correct.
- Expert fixes: worked example 1 used delegated `Files.ReadWrite`, which covers only the user's own OneDrive files; changed to `Files.ReadWrite.All` for a SharePoint library (delegated, still user-trimmed). Worked example 2: RSC is granted to the Teams app ID, so the autonomous job uses that grant; moving it to an Entra agent identity requires checking that identity's permissions.
- Trimmed the duplicated video-statement bullets and one quote paragraph to stay under 4,600. Word count 4,589.
