---
title: "What Is Microsoft Graph API? Beginner's Guide With Examples"
summary: "Microsoft Graph API is one REST endpoint, graph.microsoft.com, for Microsoft 365, Entra ID and Intune data. Learn how calls, permissions and tools work."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [graph, microsoft-graph-permissions, graph-explorer, entra-id, exchange-web-services, power-automate]
video: GVJNGGwyWlc
video_title: "What is Microsoft Graph API? Explained for Beginners"
video_date: 2026-12-13
keypoints:
  - "Microsoft Graph API offers a single endpoint, https://graph.microsoft.com, for data in Microsoft 365, Microsoft Entra, Intune, Windows and other Microsoft cloud services."
  - "Every Graph request has the shape {HTTP method} https://graph.microsoft.com/{version}/{resource}?{query-parameters}."
  - "Microsoft recommends Graph v1.0 for all production apps and beta only for testing apps in development, because beta APIs can have breaking changes."
  - "Delegated permissions let an app act for a signed-in user and never reach more than that user can. Application permissions work without a user and need admin consent."
  - "Graph Explorer runs Graph queries in the browser against a sample tenant or your own tenant, without writing code."
  - "Microsoft's timeline started disabling Exchange Web Services in Exchange Online in October 2026 and lists April 2027 for full disablement. Microsoft Graph is the replacement."
  - "From December 31, 2026, changing the subject, body or recipients of non-draft messages through Graph requires a Mail-Advanced permission with admin consent."
faq:
  - q: "Is Microsoft Graph a database?"
    a: "No. Microsoft Graph is an API layer. The data stays in the services that own it, such as Exchange Online, SharePoint, Teams and Microsoft Entra ID. Graph gives you one endpoint and one request format to read and change that data, and it exposes relationships such as a user's manager or a group's members."
  - q: "Can Microsoft Graph reach data from outside Microsoft 365?"
    a: "Not directly. Graph exposes data stored in Microsoft cloud services. Microsoft 365 Copilot connectors, formerly Microsoft Graph connectors, bring external data such as Box, Jira or Salesforce into Microsoft Graph services for experiences like Microsoft Search. Microsoft Graph Data Connect works the other way and delivers Graph data to Azure data stores."
  - q: "Do I need to register an app to use Microsoft Graph?"
    a: "For your own production apps and unattended scripts, yes. The app registration in Microsoft Entra ID is the identity that receives tokens and the permissions an admin approves. For first tests you can skip it: Graph Explorer runs queries in the browser and asks you to consent to the permissions each query needs."
  - q: "What replaced Azure AD Graph?"
    a: "Microsoft Graph. Azure AD Graph was the older directory API for Azure Active Directory. Microsoft Learn's timeline ended extended access on August 31, 2025, with full retirement, so apps must use Microsoft Graph and its permissions instead."
  - q: "Should I use the beta endpoint if v1.0 is missing a feature?"
    a: "Only for testing. Microsoft says beta APIs can introduce breaking changes and should not be used in production apps. If a script needs a beta-only property, isolate that call, document it and check the Graph changelog before each update."
---

Microsoft Graph API is a single REST endpoint, `https://graph.microsoft.com`, that gives scripts, apps and flows access to data in Microsoft 365, Microsoft Entra ID, Intune, Windows and other Microsoft cloud services. You send standard HTTP requests with an access token from Microsoft Entra ID, and Graph returns users, mail, files, Teams data or security alerts as JSON. In short: one URL, one sign-in model and one request format for most Microsoft cloud data.

## What is Microsoft Graph API in simple terms?

Microsoft Graph API is the common front door to Microsoft cloud data. Microsoft Learn calls it "the gateway to data and intelligence in Microsoft cloud services like Microsoft Entra and Microsoft 365."

According to Microsoft Learn, Graph covers:

- **Microsoft 365 core services:** Outlook/Exchange, Calendar, OneDrive, SharePoint, Teams, Planner, OneNote, To Do, Excel, Bookings, Microsoft Search and Purview eDiscovery.
- **Enterprise Mobility + Security:** Microsoft Entra, Intune and threat protection services.
- **Windows services:** devices, activities, notifications and Universal Print.
- **Dynamics 365 Business Central** and **Partner Center** services.

The word "graph" describes the data model: resources link to each other. A user has a manager, belongs to groups, owns files and joins Teams channels. You can follow those links in one URL, for example `/me/manager` or `/groups/{id}/members`.

Key terms:

- **Endpoint:** the base address, `https://graph.microsoft.com`.
- **Resource:** the object you work with, such as `users`, `messages` or `drive`.
- **Access token:** proof from Microsoft Entra ID of who is calling and with which permissions.
- **SDK:** a client library (PowerShell, C#, JavaScript, Python and others) that builds the requests for you.

## What can you do with Microsoft Graph API?

Each everyday task is a single request against the same endpoint:

| Task | Example request |
|---|---|
| Read your own profile | `GET /v1.0/me` |
| List users in the tenant | `GET /v1.0/users` |
| Read your mailbox | `GET /v1.0/me/messages` |
| List files in your OneDrive | `GET /v1.0/me/drive/root/children` |
| List the members of a group | `GET /v1.0/groups/{id}/members` |
| Send an email | `POST /v1.0/me/sendMail` |

Admins use the same calls for reports, user lifecycle scripts and license or group cleanups. Developers use them to build apps that show a user's files, meetings or chats. Power Platform makers use them when a prebuilt connector action is missing.

## How does a Microsoft Graph API request work?

A Graph request is an HTTP method plus a URL. Microsoft documents the shape as `{HTTP method} https://graph.microsoft.com/{version}/{resource}?{query-parameters}`.

Query parameters such as `$filter` and `$select` narrow the result. If you are new to URLs, methods and status codes, read [What is a REST API?](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-rest-api-microsoft-graph-examples/) first.

| Method | What it does in Graph | Example |
|---|---|---|
| GET | Read data from a resource | List users or read a message |
| POST | Create a resource or run an action | Create a user, send mail |
| PATCH | Update a resource, or upsert it | Change a user's job title |
| PUT | Replace a resource with a new one | Replace an existing item |
| DELETE | Remove a resource | Delete a group |

### What is the difference between v1.0 and beta?

`v1.0` holds generally available APIs, and Microsoft says to use it for all production apps. `beta` holds preview APIs that can have breaking changes, so Microsoft recommends it only for testing apps in development.

My rule of thumb: if a production script depends on beta, treat it as a known risk with an owner, not a quiet default.

## How do Microsoft Graph permissions work?

Graph checks two things on every call: who you are (authentication by Microsoft Entra ID) and what the token allows (authorization through permissions). Permission names follow the pattern `{resource}.{operation}.{constraint}`, for example `User.Read` or `Mail.ReadWrite`.

There are two permission types:

| | Delegated permissions (scopes) | Application permissions (app roles) |
|---|---|---|
| Signed-in user | Yes, the app acts on behalf of the user | No user, the app acts as itself |
| Reach | Limited to what the user can access | Any data the permission covers, tenant-wide |
| Who can consent | Users for their own data, admins for all users | Only admins |
| Typical use | Apps and interactive scripts | Background jobs, scheduled runbooks |

Microsoft Learn states that in delegated access the app "can't access anything the signed-in user couldn't access." Application permissions are different: Microsoft's example is that an app granted the `Files.Read.All` application permission "can read any file in the organization." Only a Privileged Role Administrator or Global Administrator can consent to application permissions.

My recommendation: start with delegated permissions and the narrowest scope that works. Microsoft itself calls the delegated model the recommended approach whenever it meets the requirement. For a step-by-step method, see [least privilege Graph permissions](https://www.m365.fm/community/u/mirko-p/blog/least-privilege-graph-permissions-how-to-choose/).

## How can non-developers use Microsoft Graph API?

Three entry points work without a development project:

- **[Graph Explorer](https://www.m365.fm/entity/graph-explorer/):** a browser tool that runs Graph queries against a sample tenant without sign-in, or against your own tenant after sign-in. It shows the response, the required permissions and code snippets in C#, JavaScript, Java, Go and PowerShell.
- **Power Automate and Power Apps:** prebuilt connectors cover common mail, file and Teams actions with drag-and-drop configuration. The Office 365 Groups connector's "Send an HTTP request V2" action sends raw Graph requests, but only for the `/groups` segment. The premium HTTP with Microsoft Entra ID connectors can send requests to other Graph endpoints.
- **Microsoft Graph PowerShell:** cmdlets such as `Get-MgUser` wrap Graph calls. See [Microsoft Graph PowerShell SDK explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-graph-powershell-sdk-explained/).

Microsoft recommends signing in to a developer sandbox tenant instead of production in Graph Explorer, because write requests change real data. My rule of thumb: run every new query in Graph Explorer with GET first, check the permissions tab, then build the flow or script.

## Why does Microsoft Graph matter in 2026?

Microsoft Graph matters because older Microsoft 365 APIs are being switched off and Graph is the replacement. Two deadlines affect many tenants right now.

**Exchange Web Services (EWS):** Microsoft Learn's timeline lists October 2026 as the month EWS in Exchange Online starts to be disabled globally for all organizations, and April 2027 as the month it is fully disabled. Scripts, backup tools and add-ins that still use EWS against Exchange Online must move to Graph. The announcement covers Exchange Online only.

**Sensitive mail properties:** from December 31, 2026, apps that change the subject, body, recipients and some other properties of non-draft messages need `Mail-Advanced.ReadWrite`, `Mail-Advanced.ReadWrite.All` or `Mail-Advanced.ReadWrite.Shared`. All three require admin consent. Drafts stay editable with `Mail.ReadWrite`.

My recommendation: export your Entra ID enterprise apps, filter for Exchange and `Mail.ReadWrite` permissions, and ask each vendor for their Graph and Mail-Advanced plan now.

## Sources

- [Overview of Microsoft Graph (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/overview)
- [Use the Microsoft Graph API (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/use-the-api)
- [Overview of Microsoft Graph permissions (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/permissions-overview)
- [Use Graph Explorer to try Microsoft Graph APIs (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/graph-explorer/graph-explorer-overview)
- [Office 365 Groups connector reference (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/office365groups/)
- [HTTP with Microsoft Entra ID connector (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/http-connectors/3-azure)
- [Migrate your apps from Azure AD Graph to Microsoft Graph (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/migrate-azure-ad-graph-overview)
- [Deprecation of Exchange Web Services in Exchange Online (Microsoft Learn)](https://learn.microsoft.com/en-us/exchange/clients-and-mobile-in-exchange-online/deprecation-of-ews-exchange-online)
- [Graph API updates to sensitive email properties (Microsoft 365 Developer Blog)](https://devblogs.microsoft.com/microsoft365dev/graph-api-updates-to-sensitive-email-properties/)
