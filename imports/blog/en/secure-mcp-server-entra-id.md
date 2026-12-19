---
title: "Secure an MCP Server with Entra ID: OBO, Managed Identity, APIM"
summary: "To secure an MCP server with Entra ID, register it as an API, validate every token, use on-behalf-of for user data and put API Management in front."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [mcp, entra-id, azure-api-management, managed-identity, oauth-2-0, service-principal]
video: C8TU7Ch5GJ8
video_title: "Why MCP is the Future of Enterprise AI Security"
video_date: 2026-12-14
keypoints:
  - "A remote MCP server is an OAuth protected resource: Microsoft Entra ID issues the tokens, and the server or gateway must validate them on every request."
  - "Microsoft's guidance sets the MCP server's Application ID URI to its canonical endpoint, such as https://mcp.contoso.com/mcp, and exposes delegated scopes for clients."
  - "For v2 access tokens, the aud claim is the MCP server application's client ID GUID, not the endpoint URL."
  - "The on-behalf-of flow only works for user principals. App-only callers must use the client credentials flow instead."
  - "Microsoft states that access tokens issued to a middle tier must not be sent anywhere except their intended audience."
  - "Azure API Management can validate Entra tokens in front of an MCP server with the validate-azure-ad-token policy and inject backend tokens through credential manager."
  - "Graph Selected scopes such as Sites.Selected give an app no access until a specific site, list or file is explicitly granted."
faq:
  - q: "Can I just forward the user's token from the MCP server to Microsoft Graph?"
    a: "No. A token for your MCP server has your server as its audience, and Microsoft states that middle-tier tokens must not be sent anywhere except their intended audience. Exchange it with the on-behalf-of flow for a Graph token instead. Graph would reject a token issued for another audience anyway."
  - q: "What happens when Conditional Access requires MFA for the downstream API?"
    a: "The on-behalf-of exchange returns interaction_required. The MCP server should pass the claims challenge back to the client with HTTP 401 and a WWW-Authenticate header, so the user can sign in again interactively."
  - q: "Is an API Management subscription key enough to protect an MCP server?"
    a: "It tells you which subscription called, not which user. Microsoft documents subscription keys as one option, but keys are shared secrets that end up in client config files. For anything that touches user data, use Entra OAuth tokens and validate them at the gateway."
  - q: "Which API Management tiers support securing MCP servers?"
    a: "The Microsoft Learn page on securing MCP server access lists Developer, Basic, Basic v2, Standard, Standard v2, Premium and Premium v2. Check the specific policy pages too, because individual features can differ by tier."
  - q: "Should each AI agent get its own app registration or identity?"
    a: "Yes, where you can. A separate identity per agent or per MCP server lets you see in the logs which one called a tool, scope permissions to its job and revoke it without breaking other agents. Shared service principals hide exactly the information you need after an incident."
---

To secure an MCP server with Microsoft Entra ID, register the server as an API in Entra, require OAuth tokens and validate audience, issuer and scope on every call. Use the on-behalf-of flow when a tool acts on user data, a managed identity for fixed backend jobs, and Azure API Management as the gateway that enforces and logs it.

The model never calls your API: a host calls an MCP server, and the server calls Graph, SharePoint or a line-of-business system. That server is where identity, scope and audit happen, or get skipped. For the basics, start with [MCP explained for Microsoft 365 admins](https://www.m365.fm/community/u/mirko-p/blog/mcp-explained-for-microsoft-365-admins/).

## Why is the MCP server the security boundary?

The MCP server is the last component you control before an action reaches a real system. The model only sees tool names, descriptions and schemas, so it can't enforce permissions.

Per Microsoft's Copilot Studio docs, an MCP server exposes:

- **Tools**: functions a language model can call to perform an action
- **Resources**: file-like data an agent can read for more context
- **Prompts**: predefined prompt templates for specific tasks

Tools carry the risk. A vague `search` tool invites guessing; a narrow `get_project_status(projectId)` has one clear permission to check. My rule of thumb: if you can't say which identity a tool runs as and what it may touch, it isn't ready.

## How do you register an MCP server in Microsoft Entra ID?

Treat the MCP server as an OAuth protected resource with its own app registration. Microsoft's Entra guide lists the steps:

1. Register an application for the MCP server.
2. Set the Application ID URI to the server's canonical endpoint, for example `https://mcp.contoso.com/mcp`.
3. Expose the delegated scopes MCP clients need, such as `mcp.access`.
4. Define app roles only if the server supports app-only access.
5. Publish protected resource metadata at `/.well-known/oauth-protected-resource`, and answer unauthenticated requests with `401` and a `WWW-Authenticate` header that points to it.

Grant only the permissions the server's tools and resources require. This matches the MCP authorization specification: an HTTP-based MCP server that supports authorization must implement OAuth 2.0 Protected Resource Metadata (RFC 9728), must only accept tokens issued for itself and must not pass the client's token through to upstream APIs.

### Which token claims must the MCP server check?

Check signature, issuer, audience, lifetime, tenant, client and permissions. For v2 access tokens, `aud` is the server application's client ID GUID, not the endpoint URL. In v1 tokens, `aud` can be the client ID or the resource URI used in the request, so check your token version. The `scp` claim holds the short scope value, such as `mcp.access`. In Microsoft's ASP.NET Core example, a missing or invalid token returns `401 Unauthorized`, and a valid token without the required scope or app role returns `403 Forbidden`.

On Azure App Service with built-in authentication, setting the `WEBSITE_AUTH_PRM_DEFAULT_WITH_SCOPES` app setting to the API scope enables the protected resource metadata endpoint.

## Which identity should an MCP tool use: OBO, managed identity or app-only?

Use the user's delegated identity when the tool reads or changes user data, and an application identity only for fixed, narrow backend jobs.

| Pattern | Whose authority | Fits | Main risk |
|---|---|---|---|
| On-behalf-of (OBO) | Signed-in user, through the MCP server | Mail, files, SharePoint content the user may already see | Server mishandles or forwards the user token |
| Managed identity | The Azure resource hosting the server | Fixed backend calls, such as reading one storage account or a reference database | Every user gets the identity's rights |
| Service principal, app-only | The application | Daemon jobs with no user, scoped with Selected permissions | Broad Graph permissions turn the tool into a privileged automation account |

### When should you use the on-behalf-of flow?

Use OBO when a tool should do no more than the user could alone. The MCP server sends the user's token to Entra with `requested_token_use=on_behalf_of` and gets a new token for the downstream API.

Per Microsoft, OBO only works for user principals; app-only callers need the client credentials flow. Tokens issued to a middle tier must go nowhere except their intended audience, so forwarding the client's token to Graph is wrong and fails the audience check anyway. For Copilot Studio clients, see [Copilot Studio custom connector on-behalf-of setup](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-custom-connector-on-behalf-of-authentication-setup/).

### What happens when Conditional Access requires MFA during OBO?

If a Conditional Access policy on the downstream API requires MFA, OBO fails with `interaction_required`. Per Microsoft's guidance, the MCP server returns `401` with a `WWW-Authenticate` header carrying the claims challenge, and the client gets a new token interactively. Retrying with the cached token won't help.

### When is a managed identity the right choice?

A [managed identity](https://www.m365.fm/entity/managed-identity/) fits when the backend call is the same for every user. Microsoft notes it removes the need to manage secrets and certificates, including the "temporary" client secret nobody rotates. The catch: the tool runs with the identity's rights, not the user's, so scope its role assignments tightly.

### How do you limit app-only Graph access?

Use the Graph Selected scopes. `Sites.Selected`, `Lists.SelectedOperations.Selected`, `ListItems.SelectedOperations.Selected` and `Files.SelectedOperations.Selected` give an application no access until a specific site, list, item or file is explicitly granted. Never give an MCP server `Sites.Read.All` because scoping felt like extra work.

## How does Azure API Management protect MCP servers?

[Azure API Management](https://www.m365.fm/entity/azure-api-management/) acts as the gateway in front of remote MCP servers: it checks the caller's token, injects backend credentials and centralizes logging. Microsoft documents two inbound options: Subscription keys in the `Ocp-Apim-Subscription-Key` header identify a subscription. Entra OAuth tokens, validated with the `validate-azure-ad-token` policy, identify the client and can be restricted to specific client application IDs.

For backend calls, credential manager uses `get-authorization-context` to fetch an OAuth token, for example with `identity-type="managed"`, and `set-header` to attach it. API Management forwards request headers to MCP tool invocations, with certain exclusions, so check what reaches the backend. For token limits and content safety on the same gateway, see [AI gateway in Azure API Management](https://www.m365.fm/community/u/mirko-p/blog/ai-gateway-azure-api-management-explained/).

## What should you check before you publish an MCP server?

- Own Entra app registration with a canonical Application ID URI
- `401` without a valid token, `403` without the right scope
- OBO for user data, and no token forwarded past its audience
- Managed identity and app-only permissions limited to named resources
- `interaction_required` passed back to the client, not swallowed
- Gateway logs that show which client and user called which tool

Start with one read-only tool behind OBO and API Management, and add write tools only once the logs answer "who did what". Not sure you need MCP at all? See [MCP vs API](https://www.m365.fm/community/u/mirko-p/blog/mcp-vs-api-do-enterprises-really-need-mcp/).

## Sources

- [Secure a Model Context Protocol server with Microsoft Entra ID (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/agent-id/secure-mcp-server-with-entra-id)
- [Secure access to MCP servers in API Management (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/api-management/secure-mcp-servers)
- [Access token claims reference (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity-platform/access-token-claims-reference)
- [MCP authorization specification (Model Context Protocol)](https://modelcontextprotocol.io/specification/2026-07-28/basic/authorization)
- [Microsoft identity platform and OAuth 2.0 On-Behalf-Of flow (Microsoft Learn)](https://learn.microsoft.com/entra/identity-platform/v2-oauth2-on-behalf-of-flow)
- [Agent OAuth flows: On-behalf-of flow (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/agent-id/agent-on-behalf-of-oauth-flow)
- [Configure authentication for an MCP server on App Service (Microsoft Learn)](https://learn.microsoft.com/azure/app-service/configure-authentication-mcp-server-vscode)
- [What are managed identities for Azure resources? (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview)
- [Overview of Selected permissions in Microsoft Graph (Microsoft Learn)](https://learn.microsoft.com/graph/permissions-selected-overview)
- [Extend your agent with Model Context Protocol (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-mcp)
