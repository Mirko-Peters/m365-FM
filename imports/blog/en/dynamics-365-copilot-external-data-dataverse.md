---
title: "Dynamics 365 Copilot External Data: Get It Into Dataverse"
summary: "Dynamics 365 Copilot external data must live in Dataverse: compare dataflows, the Web API and virtual tables, then index, secure and audit the data."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365, dataverse, dataverse-virtual-tables, power-platform-dataflows, column-level-security, dataverse-security-roles]
video: puF5F-2wXB0
video_title: "Connect Your Own Data to Microsoft Copilot: Full Guide"
video_date: 2026-11-23
keypoints:
  - "Copilot chat in model-driven Dynamics 365 apps answers questions about Microsoft Dataverse table data in the environment, so external data has to reach Dataverse first."
  - "Dataflows use Power Query to transform data from sources such as Salesforce, SharePoint or JSON files and load it into Dataverse on a schedule set in 30-minute increments."
  - "Virtual tables show external data in Dataverse without replication, but they don't support Dataverse search, auditing, column security or row-level security."
  - "Some generative AI experiences use Dataverse search data, and the Find columns of a table's Quick Find view define what goes into that index."
  - "Copilot adheres to existing data permissions, so security roles and column security profiles decide what a user's Copilot answer can contain."
  - "Column-level security never hides data from users with the system administrator role, so test Copilot answers with a normal user account."
faq:
  - q: "Does Copilot in Dynamics 365 use data I load into Azure Data Lake with a dataflow?"
    a: "Not through the Dataverse path. A dataflow set to Analytical entities only stores its tables in Azure Data Lake storage instead of Dataverse. Copilot chat in model-driven apps answers from Dataverse table data, so choose the default Dataverse destination for anything Copilot should see."
  - q: "Why does Copilot ignore my new custom table?"
    a: "Check Dataverse search first. The table must be part of the model-driven app, its Quick Find view must be the default view, and Track changes and Appear in search results must be on. The columns you want found belong in the Find columns of that Quick Find view."
  - q: "Can Copilot write imported data back to the source system?"
    a: "No. Microsoft lists Copilot chat in model-driven apps as read-only: users can retrieve Dataverse information but can't create or update data with it. Write-back to the source is a job for your integration, for example a plug-in or a flow."
  - q: "Does a customer-managed key change what Copilot can use?"
    a: "Yes. In environments with a customer-managed key or Customer Lockbox, Microsoft says questions and answers in Copilot chat won't use your data stored in Dataverse. Plan this before you invest in an integration meant to ground Copilot."
  - q: "Is my Dataverse data used to train the Copilot models?"
    a: "Microsoft states it doesn't use your customer data to train Copilot or its AI features unless you consent, and that Microsoft AI models don't learn from tenant data unless your tenant admin opts in. Data isn't shared with OpenAI."
---

Dynamics 365 Copilot external data has to be in Microsoft Dataverse before Copilot can use it. Copilot chat in model-driven Dynamics 365 apps answers questions about the Dataverse table data in your environment. Data that stays in your line-of-business systems isn't part of that. You bring the data in with a dataflow, the Dataverse Web API or a virtual table, then index, secure and audit it.

That explains the generic answers many teams see. If supplier terms, service metrics or ten years of deal history sit in a legacy ERP, Copilot can't reason about them. A better prompt won't change that. You need a deliberate data path with filters, permissions and a schema Copilot can read.

## Where does Dynamics 365 Copilot get its data?

Copilot chat in model-driven apps works on Dataverse table data, and it can also help users navigate the app. Microsoft says the feature is generally available in Dynamics 365 apps but still in preview in Power Apps. For model-driven apps in environments not enabled for Dynamics 365 apps, Copilot chat is deprecated starting January 2026, and Microsoft recommends Microsoft Copilot there.

Admins control it in the Power Platform admin center under **Manage** > **Environments** > *your environment* > **Settings** > **Product** > **Features**, with the setting **Allow users to analyze data using an AI-powered chat experience in canvas and model-driven apps**. Its **Default** value turns it on for Dynamics 365 licensed environments and off for Power Apps licensed ones.

Two conditions matter before you build anything:

- Data movement across regions must be allowed for generative AI features.
- In environments with a customer-managed key or Customer Lockbox, answers won't use your data stored in Dataverse.

Copilot in Dynamics 365 Sales follows the same pattern. It only gets information from records and files that the signed-in user can access.

## How do you get external data into Dataverse for Copilot?

You have three documented routes: dataflows copy and transform data on a schedule, the Web API pushes data from your own code, and virtual tables show external rows at runtime without copying them.

| Route | Data copied into Dataverse? | Freshness | Works with Dataverse search, auditing, column security? | Best for |
|---|---|---|---|---|
| Dataflow (Power Query) | Yes | Scheduled, in 30-minute increments, or manual | Yes, it's a normal table | Reference data, history, nightly ERP extracts |
| Dataverse Web API | Yes | Whatever your code does, including near real time | Yes | Event-driven sync from your own apps |
| Virtual table | No, read at runtime | Live | No | Showing live external rows in forms and views |

**Dataflows** connect to sources such as Salesforce, SharePoint or JSON files, clean and transform the data in the Power Query editor, and load it into Dataverse tables. **Map to Standard** maps source columns to Common Data Model tables. A dataflow has exactly one owner, the person who created it, and creating dataflows isn't available with Power Apps Developer Plan licenses.

**The Dataverse Web API** implements OData version 4.0 and supports create, read, update and delete through `GET`, `POST`, `PATCH` and `DELETE`. Use it when a source system should push changes as they happen.

**Virtual tables** connect to an external source at runtime "without the need for data replication." Built-in providers include SQL Server, SharePoint, Microsoft Fabric, Salesforce, Oracle Database, Snowflake, Azure Databricks and PostgreSQL. The catch for Copilot: virtual tables don't support Dataverse search, auditing or column security, and they are organization-owned without row-level Dataverse security.

My rule of thumb: if Copilot should reason over the data, copy it into a real Dataverse table with a dataflow or the Web API. Use virtual tables when people need to see live external rows, not as the main way to ground Copilot. Microsoft doesn't document how Copilot chat treats virtual tables, so this is my assessment based on the missing Dataverse search support, not an official rule.

## Real-time or scheduled sync: which do you need?

Scheduled sync is enough for most Copilot scenarios. Supplier lead times, contract terms and historic win rates change slowly, and a dataflow that refreshes nightly or every few hours keeps them current.

Pick the Web API when a decision depends on minutes, for example open service tickets or stock levels. It costs more to build and run, so reserve it for the tables where stale data leads to wrong advice.

## How do you make imported data searchable for Copilot?

Make the imported tables searchable and readable. Microsoft states that some generative AI experiences use Dataverse search data and that generative AI experiences are limited when Dataverse search is off. Users reach Copilot chat in a model-driven app through the Copilot icon once Dataverse search is enabled.

For each imported table:

1. Add the table to the model-driven app.
2. Set its Quick Find view as the default view. The **Find columns** of that view define the searchable fields in the Dataverse search index.
3. Turn on **Track changes** and **Appear in search results** under **Advanced options**.
4. Add the table under **Manage search index** in your solution.

Watch the budget: Dataverse search indexes 50 fields by default and allows up to 950 more searchable fields per organization. Lookups count as three fields and option sets as two.

Naming matters as much as indexing. A column called `PR_STS` means nothing to a model, while "Project status" with a clear description does. Rename cryptic source columns in the Power Query step, before the data lands. For the basics of tables and columns, see [What is Microsoft Dataverse?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## How do you keep sensitive fields out of Copilot answers?

Copilot adheres to existing data permissions and answers only from data the user can access. So you secure the data, not the prompt.

- **Filter at ingestion.** Load only the columns Copilot needs. Removing a salary column in Power Query is safer than hiding it later.
- **Security roles** decide which tables and rows a user reaches. See [Dataverse security roles](https://www.m365.fm/entity/dataverse-security-roles/).
- **Column-level security** hides single columns. Enable it per column, then grant access through column security profiles in the Power Platform admin center. Users without the system administrator role who aren't in a profile can't read the column.
- **Encryption** is built in: Microsoft says content is encrypted at rest and in transit, and connections use TLS.

There are two pitfalls. Column-level security doesn't apply to system administrators, so test with a normal user account. And columns in virtual tables can't be secured at all. If you need finer row rules than roles give you, the options are in [record-level security for Dataverse](https://www.m365.fm/community/u/mirko-p/blog/canvas-apps-record-level-security-dataverse-beyond-roles/).

My recommendation: give test and development environments their own, reduced data sets. Copying production permissions to test "because it's faster" is how sensitive data ends up in demo answers.

## How do you audit external data that Copilot uses?

Turn on Dataverse auditing at environment, table and column level. In Power Apps, open the table, select **Edit table properties** > **Advanced options** > **Audit changes to its data**, and enable auditing on sensitive columns too.

Auditing logs creates, updates, deletes, sharing changes and security role changes, so you can prove who changed imported data and when. It doesn't log retrieve or export operations. For read access, Microsoft points to Dataverse and model-driven apps activity logging and the **Read logs** option, which sends logs to Microsoft Purview in production environments.

## Sources

- [Add Copilot chat to model-driven apps (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-ai-copilot)
- [Configure Dataverse search (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/configure-relevance-search-organization)
- [Create and use dataflows in Power Apps (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-and-use-dataflows)
- [Create and edit virtual tables (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-virtual-entities)
- [Use the Dataverse Web API (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/webapi/overview)
- [Column-level security (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security)
- [Manage Dataverse auditing (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/manage-dataverse-auditing)
- [Copilot data security and privacy in Dynamics 365 and Power Platform (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/faqs-copilot-data-security-privacy)
- [Copilot in Dynamics 365 Sales overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/copilot-overview)
