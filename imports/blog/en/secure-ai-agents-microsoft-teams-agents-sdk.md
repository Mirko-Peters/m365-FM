---
title: "Secure AI Agents for Microsoft Teams: Agents SDK Checklist"
summary: "Secure AI agents for Microsoft Teams with the Agents SDK: validate JWTs, use managed identity, sign users in with OAuth and OBO, and keep state out of memory."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [microsoft-365-agents-sdk, azure-bot-service, managed-identity, oauth-2-0, teams, custom-engine-agent]
video: dUTmu0gqOvs
video_title: "How to Build Secure AI Agents for Microsoft Teams & M365"
video_date: 2026-10-26
keypoints:
  - "Every request to an Agents SDK messaging endpoint must carry a valid JWT issued by Azure Bot Service or a trusted Microsoft Entra tenant."
  - "Microsoft recommends managed identity for the agent's service connection in production; client secrets are documented for testing and development only."
  - "User authorization lets an agent sign users in through an Azure Bot OAuth connection and call Microsoft Graph with the user's own permissions."
  - "On-behalf-of exchange is configured per handler with OBOConnectionName and OBOScopes, or run at turn time with scopes chosen by the agent."
  - "MemoryStorage is for development only. Multi-instance agents need persistent state in Azure Blob Storage or Azure Cosmos DB."
  - "Outbound host validation is opt-in and disabled by default, so production agents that handle tokens must turn it on explicitly."
faq:
  - q: "Do I still need Azure Bot Service if I use the Microsoft 365 Agents SDK?"
    a: "In Microsoft's documented setup for Teams and Microsoft 365 Copilot, yes. The deployment guide puts the agent behind an Azure Bot resource with a messaging endpoint ending in /api/messages and the Microsoft Teams channel added. The Azure Bot resource also holds the OAuth connections that user authorization relies on."
  - q: "Can I keep using TeamsFx or the Bot Framework SDK for a new Teams agent?"
    a: "Microsoft says new development should not use TeamsFx. The SDK is deprecated, and its community-only support on GitHub was announced to run only until September 2026. The Agents SDK is described as the evolution of the Bot Framework SDK, and some Bot Framework features such as Adaptive Dialogs and LUIS have no Agents SDK equivalent, so plan alternatives before you migrate."
  - q: "Does a signed-in user token make my agent safe to call any tool?"
    a: "No. A user token only proves who the user is and what they may access. Your agent still decides which tool may run. Microsoft also notes that the outbound host validator does not protect model clients, retrieval clients or tool implementations, so those need their own destination allow lists and egress controls."
  - q: "Where can admins review what a Teams agent said to users?"
    a: "For custom engine agents, Microsoft states that prompts and responses in Copilot Chat and Teams are stored under Microsoft 365 product terms, and admins can view and manage them with Content Search or Microsoft Purview. That statement does not cover logs your agent writes on its own hosting, so plan retention and access for those yourself."
  - q: "Can the agent sign users in only for some messages?"
    a: "Yes. Per-route sign-in requests a token only on routes that name an auth handler and works in .NET, JavaScript and Python. Auto sign-in, which acquires a token on every incoming activity, is .NET only and can be narrowed with a predicate, for example to message activities."
---

To secure AI agents for Microsoft Teams built with the Microsoft 365 Agents SDK, lock down five layers: validate the JWT on every incoming request, give the agent a managed identity instead of a secret, sign users in so Graph calls run with their permissions, turn on outbound host validation, and store conversation state outside the process. Each layer below maps to a question a security review will ask.

The [Microsoft 365 Agents SDK](https://www.m365.fm/entity/microsoft-365-agents-sdk/) handles channel plumbing, turn state and authentication helpers, but several protections are opt-in. Microsoft positions the Agents SDK for custom orchestration across multiple channels and the Teams SDK for collaborative agents in Teams channels and meetings. This checklist covers the Agents SDK: what Microsoft documents and where the defaults leave gaps.

## Why do custom Teams agents fail security reviews?

They usually fail because the agent acts as one powerful app identity, accepts unauthenticated traffic during a pilot, or loses context and logs under load. Security teams ask who accessed a file, under whose authority, and whether the endpoint can be spoofed.

| Risk | Typical DIY shortcut | Agents SDK control |
|---|---|---|
| Spoofed requests | Anonymous endpoint left on after testing | JWT validation, `ANONYMOUS_ALLOWED=false`, exact audience |
| Leaked credentials | Client secret in a config file | Managed identity or federated credentials |
| Over-privileged access | App permissions for all Graph calls | User authorization with OAuth and on-behalf-of |
| Token sent to attacker host | Replies to any service URL | Service URL claim check and outbound host validation |
| Lost context on scale-out | In-memory state | Blob Storage or Cosmos DB state |

My rule of thumb: if you can't answer "which identity made this call" for every Graph request, the agent isn't ready for production.

## How do you authenticate requests to a Teams agent's endpoint?

Require a valid JWT bearer token on the messaging endpoint. Microsoft's guidance says every request must carry a token issued by Azure Bot Service or a trusted Microsoft Entra tenant, and `ANONYMOUS_ALLOWED` must stay `false` in production.

The setup differs per language:

- **.NET:** add the `TokenValidation` section with the agent's client ID as audience and your tenant ID, then register `AddAgentAuthorization(b => b.AddAgentAspNetAuthentication())`. The startup check throws if the section or a GUID audience is missing, so the agent refuses to start without validation.
- **Node.js:** put `authorizeJWT(authConfig)` in front of `adapter.process`, after a bounded JSON parser.
- **Python:** use `jwt_authorization_decorator` or the matching middleware on `/api/messages`.

Set the audience to the exact client ID, never a wildcard, and turn on issuer validation. Token validation proves authentication, not permission. For agent-to-agent endpoints, also compare the `azp` or `appid` claim with an allow list of trusted application IDs (`AllowedCallers` in .NET).

Disable authentication only for local tests in the Microsoft 365 Agents Playground, which Agents Toolkit (formerly Teams Toolkit) uses for local debugging. Check that no local setting reaches the deployed configuration.

## Which identity should the agent itself use?

Use a managed identity. Microsoft calls it the recommended configuration for production and documents client secrets for testing and development only.

The service connection lives under `Connections` > `ServiceConnection` > `Settings` with an `AuthType` such as `UserManagedIdentity`, `SystemManagedIdentity`, `FederatedCredentials` or `Certificate`. Managed identity types only work when the agent runs on an Azure service with that identity assigned, and multitenant setups are supported for client secret and certificate only. If you need a secret during development, keep it in Azure Key Vault or environment variables and rotate it. Background on app identities is in [service principals in Entra ID](https://www.m365.fm/community/u/mirko-p/blog/service-principals-in-entra-id-best-practices-and-pitfalls/), and agent-specific identities are covered in [Agent 365 and Entra Agent ID explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/).

## How does a Teams agent act on behalf of the signed-in user?

Through user authorization. The agent signs the user in through an OAuth connection on the [Azure Bot Service](https://www.m365.fm/entity/azure-bot-service/) resource, and the SDK hands the agent a user token for that turn. Graph calls then return exactly what that user may see.

Each OAuth connection maps 1:1 to an auth handler, configured under `AgentApplication` > `UserAuthorization` > `Handlers` with `AzureBotOAuthConnectionName`. You have two ways to trigger sign-in:

- **Per-route sign-in** (.NET, JavaScript, Python): only routes that name a handler get a token.
- **Auto sign-in** (.NET only): a token for every incoming activity, which you can narrow with a predicate.

For downstream APIs, add on-behalf-of. Set `OBOConnectionName` and `OBOScopes` to exchange the token during sign-in, or set only the connection and call the exchange at turn time when scopes depend on tenant or role. Fetch the token right before use, for example with `GetTurnTokenAsync` in .NET, so the SDK can refresh it.

My recommendation: use per-route sign-in and give each tool its own handler and scopes. A read-calendar tool should never hold a mail-send scope, and anything that sends or deletes should ask the user to confirm first.

## How do you stop tokens from leaving your tenant?

Turn on outbound host validation. Each activity carries a service URL for replies, and a spoofed URL could send token-bearing replies to an attacker's host. The `CloudAdapter` compares the activity's host with the `serviceurl` claim, but only rejects mismatches when outbound validation is enabled. Otherwise it logs a warning and continues.

Outbound validation is disabled by default. Enable it with `OutboundHostValidator` settings, keep `IncludeDefaultMicrosoftHosts` on and add your own hosts. It does not cover model clients, retrieval clients or tool calls, so those need their own allow lists and network egress rules. Return generic error messages to clients and keep detailed, redacted diagnostics in server telemetry.

## How do you keep conversation state secure at scale?

Store state in Azure Blob Storage or Azure Cosmos DB. Microsoft describes agents as stateless across instances and marks `MemoryStorage` as development-only, and any turn can land on a different instance. In-memory state is lost on restart and is not shared between instances.

State comes in conversation, user and temp scopes, and user and conversation state are scoped per channel. Keep tokens out of state, store only what the next turn needs, and apply the same data protection to the storage account as to any system holding chat content.

## Does streaming change the security picture in Teams?

Only slightly. These limits come from the Teams platform streaming documentation, which covers the Teams SDK and the REST API rather than the Agents SDK. Streaming requests are rate-limited to one per second per stream, and Teams closes a stream 10 minutes after the first informative update or content chunk. Sensitivity labels, attachments, AI labels and feedback buttons render only after the stream closes, so put the final label on the closing message. Streaming is for replies to a user message and is not supported for proactive messages.

## What should you test before a Teams agent goes live?

Before go-live, run a fixed set of test prompts against the deployed agent, including requests for data the test user must not see. [Testing AI agents in a repeatable way](https://www.m365.fm/community/u/mirko-p/blog/test-ai-agents-repeatable-way/) explains how to build that set. If you are still choosing between Copilot Studio and pro code, start with [the three ways to build AI agents in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-ai-agents-in-microsoft-365-three-ways-compared/).

## Sources

- https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agents-sdk-overview
- https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/secure-your-agent
- https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/configure-authentication-msal
- https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agent-oauth-configuration
- https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/agent-application
- https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/state-concepts
- https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/bf-migration-guidance
- https://learn.microsoft.com/en-us/microsoft-365/agents-sdk/deploy-azure-bot-service-manually
- https://learn.microsoft.com/en-us/microsoftteams/platform/bots/streaming-ux
- https://learn.microsoft.com/en-us/microsoftteams/platform/toolkit/teams-toolkit-fundamentals
- https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/overview-custom-engine-agent
