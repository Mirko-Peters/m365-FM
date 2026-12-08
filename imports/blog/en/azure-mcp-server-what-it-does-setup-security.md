---
title: "Azure MCP Server: What It Does, Setup and Security Limits"
summary: "Azure MCP Server lets AI agents manage Azure resources in natural language: what it exposes, how to set it up locally or remotely, and its security limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-mcp-server, mcp, github-copilot-agent-mode, azure-rbac, azure-api-management]
video: Fx-gtMVg6tE
video_title: "What is MCP? The HTTP for AI Agents Explained"
video_date: 2026-12-01
keypoints:
  - "Azure MCP Server is Microsoft's implementation of the Model Context Protocol for Azure: agents call Azure services and the Azure CLI as MCP tools."
  - "It authenticates with Microsoft Entra ID through the Azure Identity library and can reuse an existing local sign-in, such as the Azure CLI."
  - "The server grants no extra rights: the tools an agent can use reflect the caller's Azure RBAC permissions."
  - "The Read only start option blocks all write operations, and the Namespace option limits which service tools the server exposes."
  - "Microsoft says the local server is for developer use only and must not handle production data or production credentials."
  - "Microsoft's remote reference template runs the server in Azure Container Apps with a user-assigned managed identity that has the Subscription Reader role."
faq:
  - q: "Is Azure MCP Server free?"
    a: "The server itself has no license fee. It is an open-source server from Microsoft, published on GitHub and as packages on NuGet (Azure.Mcp), npm (@azure/mcp) and PyPI (msmcp-azure). You pay for the Azure resources it creates or queries and for the AI client you use, for example a GitHub Copilot subscription, which the overview lists as a prerequisite."
  - q: "Can Azure MCP Server delete or change resources?"
    a: "Yes, if your account has the rights and write tools are enabled. In VS Code, Copilot asks before a tool runs, and you can allow it once, for the session, for the workspace or always. Start the server with the Read only option set to true if an agent should only look, never change."
  - q: "Do I need Visual Studio Code to use Azure MCP Server?"
    a: "No. Microsoft documents setup for Visual Studio, Cursor, Windsurf, IntelliJ, Cline and Google Antigravity, plus GitHub Copilot CLI, the Copilot SDK and the Copilot cloud agent. In Visual Studio 2022 version 17.14.30 or later, the Azure MCP tools ship with the Azure development workload, so no extension is needed."
  - q: "Can a Copilot Studio agent use Azure MCP Server?"
    a: "Yes, through a self-hosted remote server. Microsoft's template deploys it to Azure Container Apps and connects it to Copilot Studio through a Power Apps custom connector with OAuth 2.0 and on-behalf-of login. The connector does not support users from multiple tenants."
---

Azure MCP Server is Microsoft's open-source server that lets AI agents work with Azure resources in natural language. It implements the Model Context Protocol (MCP), so clients such as GitHub Copilot agent mode can list storage accounts, query Log Analytics or run Azure CLI commands as tools, using your Microsoft Entra ID sign-in and your existing Azure RBAC permissions.

If you are new to the protocol itself, read [MCP explained for Microsoft 365 admins](https://www.m365.fm/community/u/mirko-p/blog/mcp-explained-for-microsoft-365-admins/) first. This article stays on the Azure side: what the server exposes, how to set it up, and where Microsoft draws the security lines.

## What is Azure MCP Server?

Azure MCP Server is an MCP server that wraps Azure services, the Azure CLI and the Azure Developer CLI (azd) as tools an AI agent can call. It is not a separate Azure service you provision or buy.

An MCP client sends a request ("show me the storage accounts in my subscription"), the agent picks a tool, and the server makes the Azure call with your credentials. Microsoft lists GitHub Copilot agent mode, the OpenAI Agents SDK and Semantic Kernel as compatible clients. Supported editors include Visual Studio Code, Visual Studio, Cursor, Windsurf, IntelliJ, Eclipse and Cline.

The main benefit is fewer integrations. Instead of one SDK and one authentication pattern per service, an agent gets one server with one sign-in.

## Which Azure services can Azure MCP Server access?

The tools reference lists more than 60 namespaces. Each namespace groups the tools for one service or task. Examples:

- **Data and storage:** `storage`, `cosmos`, `sql`, `postgres`, `mysql`, `redis`, `kusto`
- **Operations:** `monitor`, `applicationinsights`, `resourcehealth`, `applens`, `workbooks`
- **Apps and config:** `appconfig`, `appservice`, `functionapp`, `aks`, `acr`, `keyvault`
- **Governance and cost:** `policy`, `role`, `advisor`, `quota`, `pricing`
- **Design and deploy:** `deploy`, `bicepschema`, `azureterraformbestpractices`, `wellarchitectedframework`

Microsoft also documents an Azure Skills Plugin with 26+ reusable skills, such as azure-prepare, azure-deploy and azure-diagnostics, built to work with the Azure MCP Server and the Foundry MCP Server.

My rule of thumb: the troubleshooting namespaces (`monitor`, `resourcehealth`, `applicationinsights`) pay off first. Asking an agent for the last day of errors beats writing KQL by hand.

## How do you install Azure MCP Server in VS Code?

Install the Azure MCP Server extension, sign in to Azure, and switch GitHub Copilot to agent mode. The prerequisites are an Azure subscription, Visual Studio Code, and the GitHub Copilot extension.

1. Install the **Azure MCP Server** extension (`ms-azuretools.vscode-azure-mcp-server`).
2. Sign in with `az login` and check the subscription with `az account show`. If you are already signed in through local tooling such as the Azure CLI, Copilot does not prompt again; otherwise it opens a browser sign-in.
3. Open GitHub Copilot, select **Agent Mode** and refresh the tools list.
4. Try a read-only prompt such as "List my Azure resource groups".

Tools are disabled by default in supported hosts. Once enabled, they stay enabled across sessions. When a tool runs, Copilot asks for permission: **Continue**, **Current session**, **Current workspace** or **Always allow**.

For headless or CI scenarios, Microsoft publishes the server as NuGet `Azure.Mcp`, npm `@azure/mcp`, PyPI `msmcp-azure` and as a Docker container. For the wider Copilot customization order, see [GitHub Copilot instructions, skills, MCP and custom agents](https://www.m365.fm/community/u/mirko-p/blog/github-copilot-instructions-skills-mcp-and-custom-agents-setup/).

## How does Azure MCP Server handle authentication and permissions?

It authenticates with Microsoft Entra ID through the Azure Identity library and inherits your [Azure RBAC](https://www.m365.fm/entity/azure-rbac/) roles. The server adds no permissions of its own.

Microsoft states that tool availability reflects your Azure subscription permissions. A caller with broad subscription access can invoke a broad set of tools. That is the part many demos skip: if you work as Owner, so does your agent.

Three start options control exposure:

| Option | What it does | Default |
|---|---|---|
| `Read only` | Blocks all write operations | false |
| `Namespace` | Limits which namespaces the server exposes | all |
| `Mode` | `namespace`, `consolidated`, `all` or `single` tool layout | namespace |

Microsoft also lists a "Disable user confirmation" option and marks it as not recommended.

My recommendation: give agents their own working identity with Reader or a narrow data role, start the server read only, and enable write tools per task.

## Local or remote: which Azure MCP Server setup fits?

Run it locally for individual developers and self-host it remotely when an agent platform must reach it. The two models differ more than most demos suggest.

| | Local server | Self-hosted remote server |
|---|---|---|
| Runs on | Developer workstation or container | Azure Container Apps (Microsoft template) |
| Transport | STDIO (default) | HTTP with the MCP streamable protocol |
| Identity for Azure calls | Your signed-in user | Managed identity of the container app (Subscription Reader by default) |
| Typical client | VS Code, Visual Studio, Copilot CLI | Copilot Studio, Microsoft Foundry |
| Microsoft guidance | Developer use only, no production data | Put behind API Management for token checks and auditing |

Some tools are marked "Local required" and only run in local STDIO mode.

In the Copilot Studio template, users sign in to a Power Apps custom connector with on-behalf-of login, but the server makes its tool calls with the container app's managed identity. Azure authorizes that identity, not the individual user, so plan RBAC for that identity. The template enables only the storage tools.

## What security risks should you check before using Azure MCP Server?

Treat every MCP tool description and response as untrusted input. Microsoft's security guidance names tool poisoning, prompt injection, spoofed endpoints, confused-deputy access and silent tool changes after approval ("rug pull").

The controls Microsoft recommends:

- Prefer the official Microsoft-maintained server and connect only to endpoints you provisioned.
- Treat the server as an OAuth 2.1 resource server: validate issuer, audience and expiry on every token, and use PKCE.
- Place remote servers behind [Azure API Management](https://www.m365.fm/entity/azure-api-management/) for token validation, rate limiting and request logging for audit.
- Prefer managed or workload identities over secrets, and keep any unavoidable secrets in Azure Key Vault.
- Keep an inventory of approved servers, for example in Azure API Center, to spot shadow servers.

Whether you need MCP at all for a given integration is a separate question. [MCP vs API: do enterprises really need MCP?](https://www.m365.fm/community/u/mirko-p/blog/mcp-vs-api-do-enterprises-really-need-mcp/) walks through that decision.

## Sources

- [Azure MCP Server overview (Microsoft Learn)](https://learn.microsoft.com/azure/developer/azure-mcp-server/overview)
- [Get started with Azure MCP Server (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/get-started)
- [Get started with Azure MCP Server in Visual Studio Code (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/get-started/tools/visual-studio-code)
- [Azure MCP Server tools (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/tools/)
- [Azure MCP Server security considerations (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/security)
- [Deploy a self-hosted Azure MCP Server for Copilot Studio (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/developer/azure-mcp-server/how-to/deploy-remote-mcp-server-copilot-studio)
