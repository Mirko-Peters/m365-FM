---
title: "Dataverse for AI Agents: Make Your Business Data Agent-Ready"
summary: "Dataverse for AI agents works when the data is agent-ready: searchable tables, clear descriptions, synonyms, glossary terms, security roles and auditing."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [dataverse, ai-agent, copilot-studio, copilot-grounding, ai-hallucination, ai-roi]
video: Tiu5RIhDjUg
video_title: "Why Your AI Strategy is Failing (and How Dataverse Fixes It)"
video_date: 2026-12-14
keypoints:
  - "A Copilot Studio agent can use up to 15 Dataverse tables per knowledge source, and Dataverse search must be turned on in the environment."
  - "Dataverse tables as knowledge require the agent's authentication to be set to Authenticate with Microsoft; No authentication and Authenticate manually aren't supported."
  - "Synonyms and glossary terms on a Dataverse knowledge source give the agent grounding data about what columns and business terms mean."
  - "For columns that contain numeric values, Microsoft says you need to provide a synonym so the AI understands what the column contains."
  - "Dataverse search respects security roles: users only get search results for records they have access to."
  - "Dataverse auditing logs create, update and delete operations, but it doesn't log retrieve or export operations."
  - "Since May 2026, Copilot Studio creates a Microsoft Entra Agent ID for each new agent, which adds audit logging in Microsoft Entra ID."
faq:
  - q: "Do I need Dynamics 365 to use Dataverse for AI agents?"
    a: "No. Dataverse is the data platform under Power Apps and Dynamics 365, and Copilot Studio can use Dataverse tables you have access to as knowledge. Dynamics 365 simply brings ready-made tables such as accounts, cases and orders."
  - q: "How long do glossary changes take to reach the agent?"
    a: "Microsoft states it can take up to 15 minutes for updated glossary terms and definitions to become available. Test the agent again after that window before you judge whether a change worked."
  - q: "Does indexing Dataverse for agents cost extra?"
    a: "It uses capacity. Dataverse search counts toward your storage entitlements, and Microsoft notes that creating a search index incurs extra Dataverse capacity costs. Index only the tables and columns your agents actually need."
  - q: "Can I use Dataverse virtual tables as agent knowledge?"
    a: "Only partly. For virtual tables, only those associated with the Finance and Operations data provider can be selected as Copilot Studio knowledge. Other virtual table data providers aren't supported."
  - q: "Is Dataverse knowledge the same as the Dataverse MCP server?"
    a: "No. Knowledge lets an agent search and answer from table data through Dataverse search. The Dataverse MCP server gives MCP clients such as Copilot Studio agents tools like search_data, read_query, create_record and update_record to query and change records. Many agents use knowledge for answers and tools for actions."
---

Dataverse for AI agents means grounding Copilot Studio and other agents in your governed business tables instead of copies, spreadsheets and prompt text. It only pays off when the data is agent-ready: Dataverse search turned on, the right tables indexed, columns explained with synonyms and glossary terms, and security roles and auditing in place.

Most disappointing agent projects don't fail on the model. They fail because each team grounds its agent in its own copy of the customer data, and nobody explains what the columns mean.

## Why do AI agents give wrong answers about business data?

Agents give wrong answers when they can't see or interpret the authoritative record. A language model fills gaps with fluent guesses, so a column called `cr_123_abc` or an internal acronym turns into a confident error.

Three patterns cause most of the damage:

- **Duplicate sources.** Sales, finance and service each ground an agent in their own export, so the same question gets three answers.
- **Missing meaning.** Tables exist, but nothing tells the agent what "opportunity revenue" or "overdue task" means in your company.
- **Missing boundaries.** The agent runs with broad permissions, so nobody can say who saw or changed what.

My rule of thumb: if two agents can answer the same business question from different data, you have a data problem, not an AI problem.

## Why use Dataverse as the source of truth for AI agents?

Dataverse already holds the canonical records many organizations run on: accounts, contacts, cases and orders, with relationships, business rules and security roles attached. Grounded there, every agent reads the same governed data.

In Copilot Studio, makers can use Dataverse data natively as knowledge, and results come back through retrieval-augmented generation in Dataverse. For background on the platform itself, see [What Is Microsoft Dataverse? A Beginner's Guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

| Grounding source | Single version of the record | Business meaning available | Access control at record level | Change audit |
|---|---|---|---|---|
| Exported Excel or CSV files | No, copies drift | Only in headers | No | No |
| Prompt instructions with pasted facts | No | Only what someone typed | No | No |
| SharePoint documents | Partly | Free text | Yes, per item permissions | Partly |
| Dataverse tables as knowledge | Yes | Synonyms, glossary, descriptions | Yes, security roles | Yes, Dataverse auditing |

## How do you make Dataverse data agent-ready?

Make the data searchable, explain it, and limit who sees it. I run these steps before connecting any agent.

| Step | What to set up | Why the agent needs it |
|---|---|---|
| 1 | Dataverse search and indexed tables | Agents can only find records in the search index |
| 2 | Up to 15 tables per knowledge source, with a description | The description tells the agent when to use the source |
| 3 | Synonyms and glossary terms | They explain cryptic columns and business terms |
| 4 | A clean data model | Relationships and choice values give answers structure |
| 5 | Security roles and auditing | Users see only their records, and changes are logged |

### 1. Turn on Dataverse search and index the right tables

Copilot Studio agents must use Dataverse search for Dataverse knowledge. Dataverse search is opt-out at the environment level, so check that nobody switched it off. Custom tables aren't searchable until you add them.

The table's Quick Find view defines which columns are indexed. Text, lookup and option set columns can be find columns; other data types are ignored. Dataverse search indexes 50 fields by default and can be configured up to 950 searchable fields.

### 2. Add tables to the agent with a clear description

In Copilot Studio, open the agent, select **Add knowledge** on the **Overview** or **Knowledge** page, choose **Dataverse**, pick the tables, review the name and description, then select **Add to agent**. You can add up to 15 tables per knowledge source. Microsoft recommends a detailed knowledge description, especially with generative orchestration, because the description helps the agent decide when to use that source. When an agent has more than 25 knowledge sources, generative orchestration filters sources before searching them, so vague descriptions hurt accuracy.

### 3. Add synonyms and glossary terms

Synonyms and glossary terms teach the agent your schema. Microsoft says they provide grounding data that improves responses, and numeric columns need a synonym so the AI understands their content.

Good glossary entries map business language to columns and filters:

- **Acronyms:** "VP" means the Vice President value in the JobTitle column of Contact.
- **Custom fields:** "Opportunity revenue" means the Custom Revenue column on Opportunity.
- **Rules:** "Overdue task" means a task with an open state and a scheduled end date before today.

Updated glossary terms can take up to 15 minutes to become available. My recommendation: write the glossary with the report owners, not only the makers who built the tables.

### 4. Fix the data model before the prompt

An agent can only respect structure that exists. Clean relationships, consistent choice values and meaningful display names beat another paragraph of instructions. See [Dataverse Data Model Design: Build Tables That Stay Fast](https://www.m365.fm/community/u/mirko-p/blog/dataverse-data-model-design-for-performance/) for the table design side.

## How do security roles apply when agents read Dataverse?

Dataverse knowledge runs as the signed-in user. Tables as knowledge require the agent's authentication to be set to Authenticate with Microsoft, and the agent only surfaces content the specific user can access. Dataverse search respects security roles, so users only get results for records they're allowed to see.

That is the main governance advantage over exported files: your existing [Dataverse](https://www.m365.fm/entity/dataverse/) role design keeps working. A weak role design also leaks through the agent, just as through an app.

## How do you audit what agents do in Dataverse?

Turn on Dataverse auditing at the environment, table and column levels for the data agents touch. Auditing logs create, update and delete operations, changes to sharing and security roles, and deletion of audit logs. It doesn't support retrieve or export operations; for reads, Microsoft points to separate activity logging.

Since May 2026, Copilot Studio creates a Microsoft Entra Agent ID for each new agent, which brings audit logging in Microsoft Entra ID. Existing agents with app registrations are migrated by Microsoft in a future update, or you can migrate them manually.

My recommendation: before an agent can update records, check that your audit trail can tell an agent action apart from a human one. If it can't, keep that agent read-only.

## How do you start with Dataverse for AI agents?

Pick one high-value question that gets inconsistent answers today, such as open case volume by customer. Ground one agent in the tables behind it, add synonyms and glossary terms, test with users in different security roles and compare answers with a trusted report. If your agents still invent facts after that, work through [Copilot Studio Agent Hallucinating? Grounding Fixes That Work](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-agent-hallucinating-grounding-fixes/).

## Sources

- https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-dataverse
- https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio
- https://learn.microsoft.com/en-us/power-platform/admin/configure-relevance-search-organization
- https://learn.microsoft.com/power-platform/admin/manage-dataverse-auditing
- https://learn.microsoft.com/microsoft-copilot-studio/admin-use-entra-agent-identities
- https://learn.microsoft.com/power-apps/maker/data-platform/data-platform-mcp
- https://www.microsoft.com/en-us/power-platform/blog/it-pro/agent-ready-data-management-dataverse/
