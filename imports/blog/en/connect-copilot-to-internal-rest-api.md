---
title: "Connect Copilot to an Internal REST API: 5 Options Compared"
summary: "Connect Copilot to an internal REST API with a custom connector, REST API tool, HTTP node, API plugin or MCP server. Compare limits, sign-in and network access."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [rest-api, custom-connectors, api-plugins, mcp, copilot-studio, openapi]
video: ZUH8JkNquCI
video_title: "Copilot's Data Blindness   How to Build a Custom Enterprise Agent That Sees Your Real Systems"
video_date: 2026-12-05
keypoints:
  - "To call an internal REST API live, Copilot needs an agent that has a tool or plugin for it."
  - "In Copilot Studio, an agent can call a REST API through a custom connector, REST API tool (preview), HTTP request node or MCP server."
  - "Custom connectors can reach private APIs through Power Platform virtual network support or the on-premises data gateway."
  - "The REST API tool needs an OpenAPI v2 JSON file. Copilot Studio translates a v3 file to v2 automatically."
  - "API plugins for declarative agents don't support nested objects in request bodies or parameters, or API keys in custom headers."
  - "Azure API Management can expose operations of a managed REST API as MCP tools without a separate MCP server."
faq:
  - q: "Can Copilot call my API without an agent?"
    a: "Not with the options in this article. Custom connectors, REST API tools and HTTP nodes belong to a Copilot Studio agent. API plugins are custom actions of a declarative agent. MCP servers work with both, but still need an agent. Users open or mention that agent and ask their question there."
  - q: "Do users need a Microsoft 365 Copilot license for an agent with an API plugin?"
    a: "Not necessarily. Microsoft's requirements table lists custom actions in declarative agents as available in Copilot Chat even without usage-based billing, with usage limits. Knowledge such as SharePoint data or Copilot connectors needs usage-based billing or a Microsoft 365 Copilot license."
  - q: "How many API operations should one agent have?"
    a: "Fewer than the limits allow. A Copilot Studio agent with generative orchestration can have up to 128 tools, but Microsoft recommends 25 to 30. For declarative agents, Microsoft warns that response quality might degrade with more than 10 functions in a plugin."
  - q: "Does Copilot ask before it changes data through my API?"
    a: "It depends on the route. With API plugins, operations that modify data require confirmation by default, although developers can override this. In Copilot Studio, the tool setting Ask the end user before running is set to No by default, so you have to turn it on."
  - q: "Why is the Publish button unavailable after I added my API?"
    a: "A data policy violation is a common cause. Copilot Studio disables Publish when, for example, the HTTP connector is blocked, an endpoint is denied, or connectors sit in different data groups. Open the error banner's details or download the details file from the Channels page to see each violation."
---

To connect Copilot to an internal REST API, build an agent and give it a tool that calls the API. In Copilot Studio, that is a custom connector, a REST API tool, an HTTP request node or an MCP server. In a declarative agent, it is an API plugin. For most internal APIs, start with a custom connector.

This article covers your own APIs, such as pricing, product limits, entitlements or an ERP wrapper. For systems with ready-made connectors, read [how to connect Copilot to Salesforce and ServiceNow](https://www.m365.fm/community/u/mirko-p/blog/connect-copilot-to-salesforce-and-servicenow/).

## Which option should you use to connect Copilot to an internal REST API?

Choose by network, ownership and reuse.

| Option | Built in | API description | Best fit | Main catch |
|---|---|---|---|---|
| Custom connector | Copilot Studio / Power Apps | OpenAPI 2.0, under 1 MB | Reuse across agents, apps and flows; private networks | Must be shared across the organization |
| REST API tool | Copilot Studio | OpenAPI v2 JSON (v3 is translated) | Fast proof of concept | Preview, not meant for production |
| HTTP request node | Copilot Studio topic | None | One fixed call in a scripted topic | Not reusable, you handle headers yourself |
| API plugin | Declarative agent project | OpenAPI description | Developer-owned agent in source control | No nested objects in requests |
| MCP server | Copilot Studio or declarative agent | Tools come from the server | Several AI clients share the same tools | One more server to own and secure |

If no row clearly fits, start with a custom connector. It supports reuse and private networks and isn't in preview.

## Can Copilot access an API behind a firewall?

Yes, through a custom connector that uses either Power Platform virtual network support or the on-premises data gateway. The virtual network route reaches services behind private endpoints in Azure or hosted within your private network. The gateway runs inside your network and needs no inbound ports.

Without either setup, assume your API needs an endpoint that Microsoft's cloud can reach.

Check first:

- **Environment type:** production, default, sandbox and developer environments are supported. Trial and Dataverse for Teams environments aren't.
- **Managed Environment:** Copilot Studio requires one for virtual network support, and an admin must enable that support for the environment.
- **On-premises systems:** use ExpressRoute to bring them into the virtual network, or use the gateway.
- **Gateway limits:** custom connectors don't support API key authentication through the gateway, and only gateway admins can create connections for them.
- **Certificates (virtual network):** the endpoint must present a TLS certificate with the complete chain. You can't add your own root CA, so certificates from an internal CA aren't supported.

For HTTP request nodes, Microsoft's virtual network page documents one scenario: retrieving keys from Azure Key Vault. The Microsoft pages below for the REST API tool, API plugins and MCP servers don't describe a private network path, so plan for publicly reachable endpoints.

## How do you add a custom connector for your API in Copilot Studio?

Create the connector in Power Apps, then add its operations as agent tools.

1. Export an OpenAPI 2.0 file from your API and keep only the operations the agent needs.
2. In Copilot Studio, open the agent, go to **Tools** and select **Add a tool** > **New tool** > **Custom connector**. This opens the Power Apps portal.
3. Select **New custom connector**, choose the creation method and set up authentication.
4. Make the connector viewable and shared across your organization. The agent can't use it otherwise.
5. Return to the agent, add the operation as a tool, and write a description that says what it does and when to use it.
6. Choose the credentials, test with real questions and publish.

Generative orchestration picks tools by their description. "Gets limits" is too thin. "Returns maximum users and rate limit for a product ID and customer tier. Use for questions about plan limits or entitlements" gives the agent something to match.

## How should Copilot authenticate to your API?

Use the user's own identity when the API returns data that differs by person. In Copilot Studio, tools run with end user credentials by default, so users only get data they're allowed to see, provided your API enforces permissions per user.

**Maker-provided credentials** give every user the maker's access. That can fit shared reference data but is risky for customer or salary data, because the API can't tell users apart.

For an API protected by Microsoft Entra ID, [on-behalf-of authentication for a custom connector](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-custom-connector-on-behalf-of-authentication-setup/) passes the user's identity through.

Sign-in limits differ:

- **REST API tool and MCP server in Copilot Studio:** none, API key or OAuth 2.0. With an API key, the REST API tool prompts the user for the key at runtime.
- **API plugin:** API keys in custom headers, query parameters or cookies aren't supported. For OAuth, only the authorization code flow, with or without PKCE, works. See [secure API plugins with OAuth scopes](https://www.m365.fm/community/u/mirko-p/blog/secure-copilot-declarative-agent-api-plugins-oauth-scopes/).

## Should you use an API plugin or MCP server instead?

Choose an API plugin when developers own a declarative agent in source control. Choose an MCP server when several AI clients need the same tools.

**API plugin.** In Microsoft 365 Agents Toolkit, select **Create a New Agent/App** > **Declarative Agent** > **Add an Action** > **Start with an OpenAPI Description Document**. Microsoft now recommends starting with Work IQ Dev Tools where your scenario is supported and keeps the Toolkit steps for existing projects. Flatten your schema first: `oneOf`, `allOf`, `anyOf`, circular references and nested request objects aren't supported.

**MCP server.** Copilot Studio supports the Streamable transport and no longer supports SSE. If your API already runs in [Azure API Management](https://www.m365.fm/entity/azure-api-management/), you can select **MCP Servers** > **Create MCP server** > **Expose an API as an MCP server** and choose which operations become tools. This covers tools only, not MCP resources or prompts, and it isn't available in API Management workspaces.

## How should you prepare the API before Copilot calls it?

Recommended order:

1. **Start read-only.** Add write operations later, with user confirmation turned on.
2. **Return few fields.** Plugin token windows truncate large content, and Microsoft warns that connectors returning hundreds of results cause significant delays.
3. **Validate every input on the server.** Reject unknown product IDs instead of returning a near match.
4. **Return choices when a name is ambiguous.** Two candidates with IDs let the agent ask the user.
5. **Use clear errors.** "Product not found" helps the agent more than an empty 200 response.

Check governance next. Connectors that an agent uses together must be in the same data group of your data policy. Blocking Power Platform connectors also blocks the tools of connected MCP servers. For HTTP requests, admins can use endpoint filtering to allow only your API's address.

Test three cases before the pilot: a valid request, a nonexistent ID and a user without access.

## Sources

- [Use connectors in Copilot Studio agents (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-connectors)
- [Add tools to custom agents (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-tools-custom-agent)
- [Extend your agent with tools from a REST API, preview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-rest-api)
- [Make HTTP requests (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/authoring-http-node)
- [Integration patterns in Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/integrations)
- [Connect an agent to an existing MCP server (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/mcp-add-existing-server-to-agent)
- [Data policies for Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention)
- [Virtual network support for Power Platform (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/vnet-support-overview)
- [Virtual network support for Copilot Studio agents (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-network-isolation-vnet)
- [What is an on-premises data gateway? (Microsoft Learn)](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem)
- [Manage an on-premises data gateway in Power Apps (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/gateway-management)
- [Custom connector FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/custom-connectors/faq)
- [MCP and API plugins overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/overview-api-plugins)
- [Build API plugins from an existing API (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/build-api-plugins-existing-api)
- [Build API plugins with a new API (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/build-api-plugins-new-api)
- [Known issues for Copilot extensibility (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/known-issues)
- [Requirements for Copilot extensibility options (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/prerequisites)
- [Expose a REST API as an MCP server (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/api-management/export-rest-mcp-server)
