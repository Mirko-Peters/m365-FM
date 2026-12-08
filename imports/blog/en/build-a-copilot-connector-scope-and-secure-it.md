---
title: "Build a Copilot Connector: Pick the Route, Scope and Secure It"
summary: "Build a Copilot connector the safe way: choose gallery or custom, expose only needed fields, set item ACLs and least-privilege Graph permissions, then pilot it."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [copilot-connectors, copilot-chat, teams-toolkit, microsoft-graph-permissions, microsoft-search]
video: kSKdmMhPvcM
video_title: "Copilot Connectors: The Missing Link That Turns Microsoft 365 BizChat into a Real Business Copilot"
video_date: 2026-10-29
keypoints:
  - "Prebuilt Copilot connectors are added in the Microsoft 365 admin center under Copilot > Connectors > Gallery by an AI administrator."
  - "Custom synced connectors are built with the Microsoft 365 Agents Toolkit (previously Teams Toolkit), the Connector SDK or the Copilot connector APIs in Microsoft Graph."
  - "Deployed connectors are tenant-wide unless external item security is restricted, so every item needs an ACL that matches the source system."
  - "The least privileged application permissions are ExternalConnection.ReadWrite.OwnedBy for the connection and ExternalItem.ReadWrite.OwnedBy for items."
  - "A connector schema supports up to 128 properties, and a single external item can be up to 30 MB."
  - "Incremental crawls don't update permissions, so prebuilt connectors need periodic full crawls to keep access current."
faq:
  - q: "Do I need a Copilot license to build a Copilot connector?"
    a: "To build one, Microsoft's walkthrough accepts a Microsoft 365 Copilot license or a Microsoft 365 Developer tenant with custom app uploading enabled. To test the connector in Microsoft 365 Copilot Chat, you need a Microsoft 365 Copilot license."
  - q: "Which admin roles does a custom connector project need?"
    a: "A Global administrator has to grant admin consent for the app in the Microsoft Entra admin center. To see the connector in the Microsoft 365 admin center, Microsoft lists the Search Administrator and Cloud Application Developer roles. Prebuilt gallery connectors need an AI administrator."
  - q: "Can I change the connector schema after I publish it?"
    a: "Partly. You can add new properties, assign or remove semantic labels and add or remove aliases (except aliases the system created for refinable properties). You cannot add a refinable attribute in a schema update, and adding or removing a search capability requires reingestion of the items."
  - q: "What happens if I send an item update with a new ACL?"
    a: "The existing ACL collection is overwritten with the one in the request. Always send the complete list of grant and deny entries, not only the entry you want to add."
  - q: "Is a synced connector the right choice for live numbers?"
    a: "Not always. Synced connectors index content into Microsoft Graph on a schedule. Federated connectors fetch content in real time over MCP without indexing it, but they don't support semantic indexing. Pick by how fresh the answer must be."
---

To build a Copilot connector safely, decide first whether a prebuilt gallery connector covers your system. If it doesn't, build a custom synced connector with the Microsoft 365 Agents Toolkit or the Microsoft Graph connector APIs. In both cases, expose only the fields people need, attach an ACL to every item and pilot with a small group.

A Copilot connector brings content from an external system into Microsoft 365 so Copilot can use it in answers, either by indexing it into Microsoft Graph (synced) or by fetching it at query time (federated).

Microsoft 365 Copilot Chat, which many people still call BizChat, answers well from mail, chats and files. It goes vague when the answer lives in a CRM, ERP or project tracker. A Copilot connector closes that gap, but a badly scoped one can also show data to people who should never see it.

## Which system should your first Copilot connector cover?

Start with data people need every day and currently fetch by leaving Copilot. Rank candidates by three questions: how often is the data needed, does it remove a context switch, and how sensitive is it?

A quick test with any team lead: "When Copilot can't answer, which system do you open next?"

| Candidate | Frequency | Context switch removed | Exposure risk | Verdict |
|---|---|---|---|---|
| Project status from a tracker | Daily | High | Low | Start here |
| CRM pipeline (stage, value, owner) | Weekly or daily | High | Medium, needs per-region ACLs | Second, with strict field scoping |
| Open invoices from the ERP | Weekly | Medium | High | Only after a governance review |
| Monthly board report archive | Monthly | Low | Medium | Later |

My rule of thumb: the first connector should be boring, frequent and low risk. It builds trust faster than an impressive demo on sensitive data.

## Should you use a prebuilt or a custom Copilot connector?

Use a prebuilt connector whenever one exists, and build a custom one only for systems the gallery doesn't cover. Microsoft lists more than 100 connectors, including Azure services, Box, Confluence, Google services, Salesforce and ServiceNow.

| Route | Who builds it | Where | Fits when |
|---|---|---|---|
| Prebuilt gallery connector | AI administrator | Microsoft 365 admin center, **Copilot** > **Connectors** > **Gallery** | A gallery connector exists for the source |
| Agents Toolkit template | Developer | Visual Studio Code, **Copilot connector** template | Custom API, fast start with generated code |
| Connector SDK or Graph APIs | Developer | Your own service | Full control over crawling, schema and ACLs |

Copilot connectors come in two models. **Synced** connectors index content into Microsoft Graph and support semantic indexing. **Federated** connectors fetch content in real time over Model Context Protocol (MCP) without indexing it into Microsoft Graph. For the difference between connectors, API plugins and Copilot Studio connectors, see [Copilot plugins, Graph grounding and connectors explained](https://www.m365.fm/community/u/mirko-p/blog/copilot-plugins-graph-grounding-and-connectors-explained/).

## How do you build a custom Copilot connector step by step?

A custom synced connector has four parts: an Entra app registration, an external connection, a schema and the ingested items with their ACLs. The Agents Toolkit (previously Teams Toolkit) generates all four.

Before you start, you need a Microsoft 365 Copilot license or a Microsoft 365 Developer tenant with custom app uploading enabled, plus a Global administrator who can grant admin consent. Testing in Copilot Chat requires a Microsoft 365 Copilot license.

1. **Define the business question.** Write down the one question Copilot should answer, for example "Which deals over a set value are stuck in negotiation?"
2. **Create the project.** In Visual Studio Code, choose **Microsoft 365 Agents Toolkit** > **Create a New Agent/App** > **Copilot connector**, and give it a tenant-wide unique connection ID.
3. **Grant consent.** Press F5. The toolkit creates the Entra app, and a Global administrator selects **Grant admin consent** in the Microsoft Entra admin center.
4. **Register the schema.** Schema registration is a long-running operation and can take up to 10 minutes.
5. **Ingest items with ACLs.** Replace the sample GitHub API in `src/custom` with your source and map each record to the schema.
6. **Enable results.** In the Microsoft 365 admin center, go to **Settings** > **Search & Intelligence** > **Data sources** and choose **Include connector results**. This step isn't needed if the connector only serves as knowledge for a declarative agent.

## How do you scope the connector schema?

Expose only the fields that answer the business question. The schema is the boundary: what isn't in it, Copilot can't see.

For a CRM pipeline, index stage, value, owner and close date, and leave out free-text rep notes. Those notes often hold customer details nobody planned to share in a chat. Microsoft's schema guidance adds practical rules:

- A schema can define up to 128 properties.
- Map the `title` label first (Microsoft calls it the most important one), then `lastModifiedDateTime`, `lastModifiedBy`, `url`, `fileName` and `fileExtension`.
- Mark only the properties you need as retrievable, because too many large retrievable properties increase search latency.
- Put unstructured text in the `content` property so Copilot can match it semantically.
- Plan refinable properties up front. You can't add a refinable attribute in a later schema update. If you already hit this, see [Copilot connector property not refinable](https://www.m365.fm/community/u/mirko-p/blog/copilot-connector-property-not-refinable-for-search-filters/).

## How do you secure a Copilot connector?

Secure it on two levels: least-privilege app permissions for the connector itself, and an ACL on every item for the people who query it.

**App permissions.** The least privileged application permissions are `ExternalConnection.ReadWrite.OwnedBy` to create the connection and `ExternalItem.ReadWrite.OwnedBy` to write items. The `.All` variants reach every connection in the tenant, which a single connector doesn't need.

**Item ACLs.** Each external item carries an ACL with entries of type `user`, `group`, `everyone`, `everyoneExceptGuests` or `externalGroup`, each set to `grant` or `deny`. Microsoft states that deployed connectors are tenant-wide unless external item security is restricted. A regional sales lead should get a grant for their own territory's group, not `everyone`.

Two traps catch most teams:

- An item update that includes `acl` overwrites the whole existing ACL. Send the complete list every time.
- For prebuilt connectors, incremental crawls don't update permissions. Schedule full crawls so removed access actually disappears.

My recommendation: test with real users from two different roles who run the same prompt. If both get the same answer from restricted data, your ACL mapping is wrong.

## How do you roll out and monitor the connector?

Deploy to a pilot group first, then widen. Microsoft's admin center guidance recommends deploying to a subset of users before a broader rollout and adding a description of what the content holds and how people refer to it.

Check **Items indexed** for your connection in the admin center, then test a prompt in Copilot Chat and confirm the citations point to your external items. Also document the connection ID, schema, permissions, test evidence and connector owner, so the next admin knows who to ask. If content shows in search but not in Copilot, work through [this checklist](https://www.m365.fm/community/u/mirko-p/blog/copilot-connector-content-in-search-but-not-in-copilot/).

Keep it small: one workflow, the minimum fields, correct ACLs. Once that runs cleanly for a few weeks, add the next system.

## Sources

- [Build your first synced Copilot connector](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/build-your-first-connector)
- [Microsoft 365 Copilot connectors overview](https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/overview-copilot-connector)
- [Deploy Copilot connectors in the Microsoft 365 admin center](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/deployment-overview)
- [Copilot connectors API overview](https://learn.microsoft.com/graph/api/resources/connectors-api-overview?view=graph-rest-1.0)
- [Manage the connector schema](https://learn.microsoft.com/en-us/Graph/connecting-external-content-manage-schema)
- [Copilot connectors API limits](https://learn.microsoft.com/graph/connecting-external-content-api-limits)
- [acl resource type](https://learn.microsoft.com/en-us/graph/api/resources/externalconnectors-acl)
- [Create externalConnection](https://learn.microsoft.com/en-us/graph/api/externalconnectors-external-post-connections)
- [Update externalItem](https://learn.microsoft.com/en-us/graph/api/externalconnectors-externalitem-update)
- [Microsoft 365 Agents Toolkit overview](https://learn.microsoft.com/en-us/microsoftteams/platform/toolkit/agents-toolkit-fundamentals)
