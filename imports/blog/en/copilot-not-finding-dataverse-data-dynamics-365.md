---
title: "Copilot not finding Dataverse data in Dynamics 365: checklist"
summary: "Copilot not finding Dataverse data in Dynamics 365 is usually a setting, a missing search index, an encryption key or a permission gap. Check them in order."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [dynamics-365, dataverse, model-driven-app, column-level-security, dataverse-security-roles, copilot-grounding]
video: 0_tzSW3U-60
video_title: "Copilot in Dynamics 365   How to Feed Your CRM and ERP Data into AI Without Breaking Compliance"
video_date: 2026-12-08
keypoints:
  - "Copilot chat in model-driven apps answers questions about the tables configured in the app, so data outside Dataverse is invisible to it."
  - "The environment setting for Copilot chat is enabled by default in Dynamics 365 licensed environments and disabled by default in Power Apps licensed environments."
  - "In environments with a customer-managed key or Customer Lockbox, Copilot answers are not based on your Dataverse data."
  - "Custom tables must be added to Dataverse search, and only Find columns of text, lookup and option set types are searchable."
  - "Dataverse search changes can take up to 15 minutes to appear, and a full sync can take an hour or more."
  - "Copilot responses are based only on data the signed-in user can access, and column-level security never hides data from system administrators."
faq:
  - q: "Can a better prompt fix Copilot answers that ignore my records?"
    a: "Rarely. If the table isn't indexed by Dataverse search or the user can't read the rows, no wording will bring the data back. Fix the index and the permissions first, then tune the question. Microsoft's own tip is to ask in everyday words, such as how many high priority tickets were created last month."
  - q: "Does Copilot chat work in the Power Apps mobile app?"
    a: "No. Microsoft lists Copilot for app users as not supported in the Power Apps mobile app. Test and support it in the browser version of the model-driven app."
  - q: "Can I turn Copilot chat off for one app but keep it for others?"
    a: "Yes. In the app designer, open the app for editing, go to Settings, then Upcoming, and set Copilot control to Default or Off. Save and publish the app. The environment setting still applies to every other app."
  - q: "Why does Copilot show an old value after I changed a record?"
    a: "Dataverse search syncs changes with a delay of up to 15 minutes. Updates to calculated fields and lookups don't sync automatically to the search index, so those values can stay stale longer than normal text columns."
  - q: "Do I need Dynamics 365 for Copilot chat in model-driven apps?"
    a: "In practice, yes. Microsoft is deprecating Copilot chat in model-driven apps for environments not enabled for Dynamics 365 apps, starting January 2026, and recommends Microsoft Copilot there. The feature is generally available in Dynamics 365 apps but remains a preview feature in Power Apps."
---

Copilot not finding Dataverse data in Dynamics 365 almost always has one of four causes: Copilot chat is off for the environment, the table isn't in the Dataverse search index, the environment uses a customer-managed key or Customer Lockbox, or the user simply can't read the rows. Work through these in that order before you touch a prompt.

The typical symptom: Copilot answers, but in generic terms and without the records you know exist. Copilot chat in model-driven apps answers questions about the [Dataverse](https://www.m365.fm/entity/dataverse/) tables configured in the app. If your data still sits in an ERP or a legacy CRM, start with [getting external data into Dataverse for Copilot](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-copilot-external-data-dataverse/). This checklist assumes the data is already there.

## Which checks fix Copilot not finding Dataverse data?

Match what you see to the most likely cause:

| Symptom | Likely cause | Where to check |
|---|---|---|
| No Copilot icon in the app | Copilot chat setting off, or the app's Copilot control set to Off | Admin center: Settings > Product > Features; app designer: Settings > Upcoming |
| Copilot answers, but never from your data | Customer-managed key or Customer Lockbox on the environment | Environment encryption and Lockbox settings |
| Copilot features missing or limited in your region | Data movement across regions not allowed | Environment page, Generative AI features card |
| Standard tables work, custom tables don't | Table not added to Dataverse search | Dataverse search settings, table advanced options |
| Some columns are ignored | Column isn't a Find column, wrong data type, or a related table field | The table's Quick Find view |
| Works for you, not for colleagues | Security roles or column security | Test with a non-admin account |
| Recent changes missing | Index sync delay | Wait and retest |

## Is Copilot chat turned on for the environment?

Copilot chat for app users isn't enabled by default everywhere. An admin controls it per environment in the [Power Platform admin center](https://www.m365.fm/entity/power-platform-admin-center/).

Go to **Manage** > **Environments**, select the environment, then **Settings** > **Product** > **Features**. The setting is **Allow users to analyze data using an AI-powered chat experience in canvas and model-driven apps**. Its Default value means enabled for a Dynamics 365 licensed environment and disabled for a Power Apps licensed environment. Set it to **On** if you want it regardless of licensing.

A maker can also switch Copilot off for a single [model-driven app](https://www.m365.fm/entity/model-driven-app/) under **Settings** > **Upcoming** > **Copilot control** in the app designer. If one app has no Copilot and the others do, look there.

Also check the region. On the environment page, the **Generative AI features** card has a **Move data across regions** checkbox. Microsoft says that without it no data leaves the region, and some features won't work, depending on in-region capacity. A Power Platform or Dynamics 365 administrator must give that consent. The checkbox isn't shown for environments in US or government cloud regions.

## Why does Copilot ignore Dataverse data with a customer-managed key?

Microsoft states that in environments with a customer-managed key or Customer Lockbox, questions and answers won't use your data stored in Dataverse. Copilot still replies, so the problem looks like poor answer quality rather than missing data.

My recommendation: confirm the encryption setup before anyone spends a week on prompt engineering.

## How do you make a custom table searchable for Copilot?

Dataverse search matters here. Microsoft says some generative AI experiences use Dataverse search data, and that turning Dataverse search off limits those experiences for makers and users.

Dataverse search is opt-out, so it's usually on. System tables such as Account and Contact are indexed by default. With Dynamics 365 apps allowed, tables such as Case, Lead and Opportunity are indexed too. Custom tables are not. For a table to be searchable it must meet all of these conditions:

- It's selected as a searchable table in the Dataverse search settings.
- **Track changes** and **Appear in search results** are both **On** in the table's advanced options.
- The table is included in the model-driven app.
- The Quick Find view is the default view for the table.

The Quick Find view then decides what goes into the index. Its **Find columns** define the searchable fields, and only text, lookup and option set columns count. Find columns of other data types are ignored, and so are related table fields. The organization limit is 1,000 searchable fields. Because 50 are indexed by default, you can configure up to 950 more.

My rule of thumb: if Copilot can't answer a question about a column, first check whether global search finds a record by that column's value. If search can't find it, Copilot won't either.

Naming matters too. A column called `PRJSTS` means nothing to a user asking in plain language. Clear display names and option set labels help the question match the field. For a broader schema checklist, see [making Dataverse data agent-ready](https://www.m365.fm/community/u/mirko-p/blog/dataverse-for-ai-agents-make-data-agent-ready/).

## How long does Dataverse search take to index new data?

Changes can take up to 15 minutes to appear in the search service. A full sync takes an hour or more for an average-size organization and a couple of days for a large one.

Two details catch people out. Updates to calculated fields and lookups don't sync automatically. And if you turn Dataverse search off, the index is removed within 12 hours. Switching it back on after that starts a fresh full sync. Don't toggle it to troubleshoot.

## Why does Copilot find data for admins but not for users?

Copilot answers are based only on data the signed-in user can access. If a salesperson's [security role](https://www.m365.fm/entity/dataverse-security-roles/) doesn't grant read access to a table, Copilot can't use those rows for that person.

[Column-level security](https://www.m365.fm/community/u/mirko-p/blog/dataverse-column-level-security-setup-profiles-masking/) works the same way for single columns. If a column has security enabled and no profile is assigned, only system administrators can read it. Microsoft is explicit that column-level security doesn't apply to the system administrator role. So an admin testing Copilot sees everything, and the test proves nothing.

My recommendation: keep one non-admin test account per business role and run every Copilot check with it. A missing answer for a role that shouldn't see the data is the compliance control working, not a bug.

## What can't Copilot chat in model-driven apps do?

Some reports of Copilot "not working" are features it doesn't have:

- It's read-only. Users can retrieve Dataverse information but can't create or update records.
- Record summarization belongs to Copilot in Dynamics 365 Sales, not to Copilot for app users.
- It isn't supported in the Power Apps mobile app.
- It may be subject to usage limits or capacity throttling.

It's generally available in Dynamics 365 apps but remains a preview feature in Power Apps. Microsoft is also deprecating Copilot chat for model-driven apps in environments not enabled for Dynamics 365 apps, starting January 2026, and recommends Microsoft Copilot there.

## Sources

- [Add Copilot chat to model-driven apps (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-ai-copilot)
- [Configure Dataverse search (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/configure-relevance-search-organization)
- [Turn on copilots and generative AI features: data movement across regions (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/geographical-availability-copilot)
- [Copilot data security and privacy in Dynamics 365 and Power Platform (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/faqs-copilot-data-security-privacy)
- [Column-level security (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/field-level-security)
- [FAQ for Copilot chat in model-driven apps (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/common/faqs-copilot-model-driven-app)
