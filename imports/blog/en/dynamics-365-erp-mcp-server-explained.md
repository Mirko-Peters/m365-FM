---
title: "Dynamics 365 ERP MCP Server: What It Is and How It Works"
summary: "The Dynamics 365 ERP MCP server lets AI agents use finance and operations data, forms and actions under the user's own security roles. Here is how it works."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-erp-mcp-server, erp-analytics-mcp, d365-finance-operations, copilot-studio, mcp]
video: WKNdxMxvWLw
video_title: "Dynamics 365 MCP Server: The Future of AI in ERP Explained"
video_date: 2026-10-21
keypoints:
  - "The Dynamics 365 ERP MCP server is a Model Context Protocol server that lets AI agents read data and run business logic in finance and operations apps without custom APIs."
  - "The original static ERP MCP server had 13 fixed tools and was retired on October 1, 2026. The dynamic server exposes 22 generic data, form and action tools."
  - "The dynamic server requires version 10.0.47, 10.0.46 PQU-2 or 10.0.45 PQU-7 on a Tier 2 or higher sandbox or a Unified Developer Environment."
  - "Every tool response is filtered by the authenticated user's security roles, and the MCP server never grants more access than the finance and operations client."
  - "Only clients on the Allowed MCP clients list can connect. Copilot Studio, Visual Studio Code, Microsoft Cowork and the Finance Agent are allowed by default."
  - "The separate ERP Analytics MCP server (preview) queries Business performance analytics data with two tools: a schema lookup and a DAX query."
faq:
  - q: "Can I add the ERP MCP server to the Copilot sidecar in finance and operations apps?"
    a: "Microsoft says this isn't yet supported, and Microsoft support doesn't guarantee help with errors in that scenario. Build the agent in Copilot Studio or another allowed client instead."
  - q: "Does the agent need its own finance and operations license?"
    a: "Currently not. Microsoft Learn says the agent identity is exempt from finance and operations user licenses when you assign it the System agent role and the agent is built in Copilot Studio or accesses finance and operations through a Dynamics 365 ERP MCP server. The System agent role grants no permissions, so you add the roles the agent actually needs."
  - q: "Can I connect Claude or another non-Microsoft MCP client?"
    a: "Yes, if you register the client application in Microsoft Entra ID and add its client ID to the Allowed MCP clients form with Allowed set to true. Microsoft points out that data handling and retention then depend on that client's own policies, so review them before you allow it."
  - q: "Does the ERP MCP server work in languages other than English?"
    a: "Only US English (en-us) is supported. MCP metadata and guidance are always in English, and dates, times and numbers use ISO format regardless of the user's locale."
  - q: "Can the agent upload attachments to ERP records?"
    a: "Not through the form tools. Document viewer, DocuUpload and FileUpload controls are listed as unsupported. Microsoft documents a separate approach in Files with Dynamics 365 ERP MCP, where returning files to the client is still in preview."
---

The Dynamics 365 ERP MCP server is Microsoft's Model Context Protocol server for Dynamics 365 finance and operations apps. It lets an AI agent in Copilot Studio, Visual Studio Code or another allowed client find data, open forms, set values and invoke actions in the ERP, without custom connectors or APIs, and always under the connected user's security roles.

That makes it the main integration path for agents in Finance and Supply Chain Management. It also means the agent is exactly as powerful as the identity it runs as, which is where most of the planning work goes.

## What is the Dynamics 365 ERP MCP server?

It is a native MCP server built into finance and operations apps. An MCP-compatible agent connects to it, discovers the available tools and calls them in a structured way.

[Model Context Protocol](https://www.m365.fm/entity/mcp/) is an open standard that describes tools to an AI model: what they do, which inputs they take and what they return. If you want the general background first, read [MCP explained for Microsoft 365 admins](https://www.m365.fm/community/u/mirko-p/blog/mcp-explained-for-microsoft-365-admins/).

The [Dynamics 365 ERP MCP server](https://www.m365.fm/entity/dynamics-365-erp-mcp-server/) groups its tools into three categories:

- **Data tools** create, read, update and delete records through data entities, for example `data_find_entity_type`, `data_get_entity_metadata` and `data_update_entities`.
- **Form tools** operate application forms the way a user does: `form_open_menu_item`, `form_set_control_values`, `form_click_control`, `form_save_form` and others.
- **Action tools** find and invoke X++ classes that implement `ICustomAPI`, through `api_find_actions` and `api_invoke_action`.

The server updates its context with every tool call, so Microsoft says extensions and personalizations in the environment are automatically available to agents. Custom controls are not supported, though. For standard create, read, update and delete work, Microsoft calls data tools more efficient than form tools and suggests steering the agent through its instructions.

## Static vs dynamic ERP MCP server: what changed?

The static server is gone. Microsoft retired it on October 1, 2026, and the dynamic server is the current product.

| | Static ERP MCP server | Dynamic ERP MCP server |
|---|---|---|
| Foundation | Dataverse connector framework | Native MCP server in finance and operations |
| Tools | 13 fixed tools for specific business tasks | 22 generic data, form and action tools |
| Reach | Only the scenarios Microsoft built | Any form, entity or custom API the user's role allows |
| Status | Retired October 1, 2026 | Current |

Many early demos, including parts of the video above, still show the static tool list. If an agent you built in 2025 stopped working this fall, check whether it still pointed at the static server.

## What do you need to use the Dynamics 365 ERP MCP server?

You need a supported version, the feature turned on, an allowed client and a supported environment type.

1. **Version:** 10.0.47, 10.0.46 PQU-2 or 10.0.45 PQU-7. In 10.0.48, `data_find_entities_sql` replaces the OData-based `data_find_entities`.
2. **Feature:** "Dynamics 365 ERP Model Context Protocol server" in Feature management. It is on by default, but verify it.
3. **Allowed MCP clients:** The agent platform's Microsoft Entra client ID must be on the **Allowed MCP clients** form with **Allowed** set to true. Microsoft Copilot Studio, Visual Studio Code, Microsoft Cowork and the Finance Agent are allowed by default.
4. **Environment:** Tier 2 or higher, or a Unified Developer Environment. Cloud-hosted environments are not supported.

For any other client, register the application in Microsoft Entra ID first and then add its client ID to that form. The setup pattern resembles the [Business Central MCP server](https://www.m365.fm/community/u/mirko-p/blog/business-central-mcp-server-setup-and-connection-guide/), but the version and environment rules differ.

## How does security work with the ERP MCP server?

The MCP server does not have its own permission model. Finance and operations security decides everything, and every request needs an authenticated user.

The security role of the authenticated user decides which forms, entities and actions show up in tool responses. Explicit calls to anything outside that role are rejected. Validations, workflows and server-side rules still run, because the server calls standard APIs and never the database directly. A posting the client would reject is rejected through MCP as well.

The ERP MCP server supports two identity patterns:

- **Chat agents** run on behalf of the person chatting, so every action is attributed to that user.
- **Autonomous agents** run as their own identity. Assigning that identity the **System agent** role exempts it from user licensing but grants no permissions, so you add only the roles the task needs.

Some system admin forms are blocked for agents, including security configuration, user setup, Microsoft Entra ID applications and Feature management.

My recommendation: create a dedicated, narrow role for each autonomous agent instead of reusing a human role. A smaller role also limits the forms, entities and actions the agent has to choose from, which Microsoft says improves orchestration.

## What is the ERP Analytics MCP server?

The [ERP Analytics MCP server](https://www.m365.fm/entity/erp-analytics-mcp/) is a separate preview server that lets agents ask questions of Business performance analytics data in natural language.

It has two tools: `get-bpa-dataset-schema` reads tables, columns, measures and relationships, and `execute-dax-query` runs the DAX query the agent writes. Row-level security follows the user's role. It requires finance and operations 10.0.38 or later, Business performance analytics 2.4.3224 or later, the Basic user role and the Business performance analytics user role. The underlying data models refresh twice a day, so it suits trend questions, not live balances.

Combining both servers is the most useful pattern in my view: the analytics server could find a vendor with many overdue invoices, and the ERP server could then put that vendor on hold.

## What are the limitations of the ERP MCP server?

The dynamic server works, but Microsoft documents these gaps:

- Only en-us is supported, and dates and numbers use ISO format.
- Calendar, organization chart, list view, availability view, image, radio button, time edit, HTML editor and custom controls are not supported.
- Advanced grid filters support only the "matches" operator.
- Form tabs start closed, so the agent must open them first.
- Requests fail during servicing downtime.
- Using the server in the Copilot sidecar of finance and operations apps isn't yet supported.

Tool calls are billed in Copilot Credits. In Copilot Studio, they count as agent actions. Other clients pay per tool call, but users with Finance Premium or Supply Chain Management Premium licenses are exempt from that tool execution charge. Billing rules can change, so check the Microsoft Learn page before a rollout.

My rule of thumb: start with read-only questions, then low-risk updates, and keep a human approval on postings, payments and supplier changes until the agent has run cleanly for several weeks.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/copilot/copilot-mcp
- https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/copilot/mcp/mcp-security
- https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/copilot/mcp/mcp-attachments
- https://learn.microsoft.com/en-us/dynamics365/finance/business-performance-analytics/erp-analytics-mcp-overview
- https://learn.microsoft.com/en-us/dynamics365/finance/business-performance-analytics/business-performance-analytics-home-page
- https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-register-app
