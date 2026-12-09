---
title: "SharePoint Lists in Copilot Studio: Use Them Without Migrating"
summary: "SharePoint lists work as Copilot Studio knowledge without rebuilding them in Dataverse. Copilot Studio still indexes them there; check search and row limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [copilot-studio, microsoft-lists, sharepoint, knowledge-source, dataverse, sharepoint-permissions]
video: UDHqlFVqkx8
video_title: "Stop Migrating Data! Use SharePoint Lists with Copilot Studio"
video_date: 2026-10-26
keypoints:
  - "Copilot Studio can add a SharePoint list as a knowledge source through Add knowledge > SharePoint, by browsing My Lists and Recent Lists or by pasting the list URL."
  - "Users sign in with their own credentials and need at least Read permission on the site or list. Without it, the agent gives no response."
  - "Microsoft Learn states that selected lists are ingested into Dataverse and indexed, with a real-time connection so queries use current data."
  - "Learn's quota page says list queries only return data from the first 2,048 rows. The SharePoint knowledge page adds that lists with more than 35,000 rows affect quality and latency."
  - "Dataverse search must be turned on in the environment, or a list knowledge source returns no results."
  - "Rule of thumb: keep reference lists in SharePoint, and move to Dataverse only for relational data, transactions or many thousands of active rows."
faq:
  - q: "Can a Copilot Studio agent update a SharePoint list it uses as knowledge?"
    a: "No. A knowledge source is read-only for answering questions. To create or change list items, add a tool or agent flow that uses the SharePoint connector, and keep a human approval in place for changes that matter."
  - q: "Can I add a single list view instead of the whole list?"
    a: "No. Microsoft Learn states that list views can't be selected as a knowledge source. If the agent should only see part of the data, split the list or control access with SharePoint permissions, because the agent answers per user."
  - q: "Does the agent read files in the Attachments column?"
    a: "No. Learn notes that the Attachments column doesn't support indexing or reasoning over attachments. The list is still indexed and no error appears, but answers never come from attachment contents. Put documents in a library and add that site as a separate source."
  - q: "Why can't I find a shared list in the Add knowledge dialog?"
    a: "My Lists only shows lists created in the Lists app, and Recent Lists only shows lists you opened. Open the shared list once in SharePoint, or paste its URL into the URL field of the dialog."
  - q: "Does using list knowledge cost extra?"
    a: "Learn states that all requests that involve knowledge are charged at the generative answers messaging rate. Where knowledge requires data ingestion, storage of the data and indexes counts against the customer's storage entitlements."
---

SharePoint lists in Copilot Studio can serve as agent knowledge directly, so you don't need to migrate a working list to Dataverse just to let an agent answer questions from it. You add the list under **Add knowledge** > **SharePoint**, users sign in with their own account, and the agent only answers from rows they are allowed to read. Behind the scenes, Copilot Studio ingests and indexes the list in Dataverse, and list queries only return data from the first 2,048 rows.

The video behind this article argues against migrating by reflex. I agree with the direction, but the Microsoft Learn documentation adds details the video skips: the Dataverse index, the row limits and the permission rules. This guide covers setup, data handling, access, limits and when migration still makes sense.

## How do you add SharePoint lists in Copilot Studio as knowledge?

Open the agent, select **Add knowledge**, choose **SharePoint** in the **Upload file** section, then browse for the list or paste its URL. Microsoft Learn describes these steps:

1. Open **Add knowledge** from the agent's **Overview** or **Knowledge** page, or from the properties of a generative answers node.
2. Select **SharePoint** in the **Upload file** section.
3. Select **Browse items**. The dialog shows **My Lists** (lists created in the Lists app) and **Recent Lists** (all other lists you opened recently). Or enter the URL of a specific list.
4. Select the lists and then **Confirm selection**.
5. Add a name and a detailed description. Learn stresses the description when generative orchestration is on, because the orchestrator uses it to pick the source.
6. Select **Add to agent**.

Each list becomes a separate knowledge source. A list shared with you that doesn't show up under Recent Lists appears after you open it once in SharePoint, or you paste its URL.

## Does Copilot Studio copy SharePoint list data?

Partly. Learn states that "the selected SharePoint lists are ingested into Dataverse and indexed to improve search results", and that adding a list "creates a real-time connection to the source, so the most current data is used". So the list stays your system of record, and you don't rebuild columns, flows or forms. Copilot Studio still keeps an index in Dataverse.

That has two practical consequences. First, **Dataverse search** must be on in the environment. The troubleshooting article names it as a cause when a list source returns nothing. Second, environment storage matters: Learn says that storage for ingested data and indexes counts against your storage entitlements.

My recommendation: tell your governance team plainly that an index exists. "No copy at all" is not what the documentation says.

## Who can see list data through the agent?

Only users who can read the list. Learn states that users authenticate with their SharePoint credentials, need at least **Read** permission on the site or list, and get "no response" without it. Calls are made on behalf of the user chatting with the agent, and the `Sites.Read.All` and `Files.Read.All` scopes used for manual authentication don't give users more rights than they already have.

That is the strongest argument for keeping a list where it is: [SharePoint permissions](https://www.m365.fm/entity/sharepoint-permissions/) you already maintain keep working, instead of being rebuilt as Dataverse security roles. Two exceptions from Learn: guest users don't get generative answers from SharePoint sources in SSO-enabled apps, and Restricted SharePoint Search blocks SharePoint as a source. If answers work for you but not for colleagues, work through [this checklist for SharePoint knowledge that only works for the maker](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-sharepoint-knowledge-works-for-maker-not-users/).

## What are the limits for SharePoint lists in Copilot Studio?

The limits are tight, and two Learn pages don't fully agree on the number of lists. Plan with the stricter values.

| Limit | What Microsoft Learn says | Source page |
|---|---|---|
| Lists per agent | Up to 10 lists per selection; best results with up to 10 lists per agent | Add SharePoint as knowledge |
| Lists per agent (quota) | Up to 15 lists in total, up to 15 per Add knowledge session | Quotas and limits |
| Rows | Up to 35,000 rows across all 15 lists, as long as the total stays at or below 120,000 | Quotas and limits |
| Rows per query | Only the first 2,048 rows of data are returned | Quotas and limits |
| Large lists | More than 35,000 rows affects quality and latency | Add SharePoint as knowledge |
| Lookup columns | No more than 12 lookup columns in the default view | Quotas and limits |
| Attachments | Not indexed, no answers from attachment contents | Quotas and limits |
| List views | Can't be selected as a knowledge source | Quotas and limits |

The 2,048-row rule matters most. Learn says list queries only return data from the first 2,048 rows. So a list with 20,000 rows can be added, but you shouldn't count on correct answers to questions that depend on rows far beyond that point. For larger data, split the list into focused lists (for example by year or region) or use a structured data source.

## When should you still migrate a SharePoint list to Dataverse?

Migrate when the data is relational, transactional or large; keep the list when it is reference data that people edit by hand. [Dataverse](https://www.m365.fm/entity/dataverse/) gives you real table relationships, security roles, business rules and higher volumes. The list gives you zero rebuild effort and existing permissions.

My rule of thumb:

- **Keep the list** for holiday calendars, asset registers, FAQs, contact directories, change logs and status trackers with a few thousand rows.
- **Migrate** when you need relationships beyond lookup columns, when several apps write to the same records, when the list grows past a few thousand active rows that users ask about, or when the list has turned into a small ERP.

If you are unsure what Dataverse adds, start with [what Microsoft Dataverse is and when it fits](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## How do you get good answers from list knowledge?

Clean columns and a precise description do more than any setting. Give columns clear names, because the agent reasons over them. Keep the default view at 12 or fewer lookup columns. Delete test rows and duplicates. Write a source description that says what the list contains and which questions it answers, so generative orchestration picks it. Then test with two accounts: one with read access, one without. The second account should get no answer from the list.

## Sources

- [Microsoft Learn: Add SharePoint as a knowledge source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-sharepoint)
- [Microsoft Learn: Quotas and limits for Copilot Studio (SharePoint web app limits)](https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-quotas)
- [Microsoft Learn: Unstructured data as a knowledge source](https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-unstructured-data)
- [Microsoft Learn: SharePoint knowledge sources don't return results](https://learn.microsoft.com/en-us/troubleshoot/power-platform/copilot-studio/knowledge/sharepoint-no-response)
