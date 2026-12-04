# SEO metadata

| Field | Value |
|---|---|
| Meta title | SharePoint Lists in Copilot Studio and Connectors for Admins (60 characters) |
| Meta description | Use SharePoint lists as Copilot Studio knowledge and govern Copilot connectors as an admin: limits, permissions, inventory, rollout and monitoring. (147 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/copilot-connectors-sharepoint-lists/` |
| Main keyword | SharePoint lists in Copilot Studio |
| Search intent | Practical, admin view: "Can an agent in Copilot Studio use our SharePoint lists directly, what are the limits and prerequisites, and how do I keep the tenant's Copilot connectors under control once more of them exist?" Audience: Microsoft 365 and Power Platform admins, AI administrators, SharePoint admins |
| Secondary keywords | SharePoint list knowledge source, Copilot Studio list limit, 35,000 rows Copilot Studio, Dataverse search SharePoint list, Copilot connectors admin, connector access permissions everyone, connector staged rollout, self-serve sync connectors, connection state failed, Copilot connector inventory |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,546 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "SharePoint lists Copilot Studio knowledge source guide" and "Microsoft 365 Copilot connectors monitor connection status admin center". Microsoft Learn holds the top results with the knowledge source page, a troubleshooting page and the release plan entry. Community results are forum threads about lists that return no answer.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Add SharePoint as a knowledge source" | 2,500 | official steps, list limits, permissions, authentication | no admin prerequisites such as Dataverse search, no decision guide between lists, connectors and migration |
| learn.microsoft.com troubleshooting "SharePoint knowledge returns no response" | 1,800 | causes for silent failures, including lists and encrypted files | symptom driven, no planning view |
| techcommunity.microsoft.com forum threads on list errors | 300 to 800 | real user problems | unsolved or outdated, no sources |
| learn.microsoft.com connector admin pages (configure, monitor, access permissions) | 1,000 to 2,500 each | authoritative | spread over five pages, no single tenant view of all connectors and list-based agents |

**Gaps this article fills:** No ranking page joins the two halves of this unit: what an admin must prepare so list-based agents work, and how to keep an inventory of all the paths through which outside data now reaches Copilot. The article also corrects the numbers in the unit's list video. How to set up a first connector and how users connect is left to the Copilot course article on connecting data; agent controls in general are in unit 20.

---

# SharePoint Lists in Copilot Studio and Copilot Connectors: The Admin View

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Yes, an agent in Copilot Studio can use SharePoint lists directly as knowledge. The maker adds them under **Add knowledge** > **SharePoint**. Copilot Studio ingests the lists into Dataverse for indexing and keeps a real-time connection to the source, and each user only gets answers from lists they can read [1]. As of December 2026, makers select up to 10 lists at a time, Microsoft recommends no more than 10 per agent, and quality drops above 35,000 rows [1]. For an admin, the work is in the prerequisites (Dataverse search, authentication, no Restricted SharePoint Search) and in keeping every Copilot connector in the tenant on a short, owned list [3][8][9].

> **Key takeaways**
> - SharePoint list knowledge is still a preview feature in the release plan, with no general availability date as of December 2026 [2].
> - If Dataverse search is off in the agent's environment, list questions return no results and no error [3].
> - Restricted SharePoint Search blocks SharePoint knowledge in Copilot Studio. New enablement has been blocked since July 31, 2026 [1][13].
> - Files with encrypting sensitivity labels, Double Key Encryption or passwords can show as **Ready** and still give "no response" [3].
> - A connector set to "Everyone in the organization" cannot be changed later. You delete it and create it again [9].
> - Incremental crawls don't update permissions. Schedule full crawls [7].
> - Self-serve sync connectors for Confluence and Jira are in preview and let users index their own content after a seven-day admin review period [11].

> **About this unit:** This is unit 19 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers the paths through which data outside the Microsoft 365 core reaches Copilot and agents, from the admin's side. The previous unit covers [Copilot security and permissions](https://www.m365.fm/learn/course/m365-administration-professional/copilot-security-permissions/). The next unit covers [agent governance across tenants](https://www.m365.fm/learn/course/m365-administration-professional/agent-governance-multi-tenant/).

## Three ways outside data reaches Copilot

Out of the box, Copilot reaches Microsoft 365 content through Microsoft Graph. A CRM or ticket system stays invisible until it is connected. There are three ways to close that gap.

| Path | Where data lives | Who sets it up | Who sees it | Admin control point |
|---|---|---|---|---|
| SharePoint list as knowledge in a Copilot Studio agent | The list stays in SharePoint; Copilot Studio ingests it into Dataverse for indexing [1] | A maker in Copilot Studio | Users of that agent who can read the list [1] | Power Platform environment, data policies, Dataverse search [3][12] |
| Synced Copilot connector | Items are indexed into Microsoft Graph with an access control list [5] | An AI administrator in the Microsoft 365 admin center [6][7] | Copilot Chat, Copilot Search and agents, for users the ACL or the access setting allows [5][9] | **Copilot** > **Connectors** > **Your connections** [8] |
| Federated Copilot connector | Stays in the source; fetched live through the Model Context Protocol [5] | Microsoft or the admin enables it; each user signs in [10] | Users with a Copilot license inside the staged rollout [10] | **Agents** > **Settings** and **Your connections** [10] |

The three videos in this unit cover these paths. "Copilot Connectors: The Missing Link That Turns Microsoft 365 BizChat into a Real Business Copilot" explains why Copilot feels "half-blind" without your systems of record and walks through a six-step checklist. Two names in it are outdated: BizChat is now Microsoft 365 Copilot Chat, and the Teams Toolkit is now the Microsoft 365 Agents Toolkit [5]. "Stop Copilot's Blind Spots! How to Use Copilot Connectors" explains synchronized and federated connectors correctly but uses the older name Graph connectors. "Stop Migrating Data! Use SharePoint Lists with Copilot Studio" is the most useful for this article, but several numbers in it no longer match the documentation. The corrections are in the next section.

How users connect a federated connector and how to plan a first CRM connector is covered in the Copilot course article [Microsoft 365 Copilot connectors: how to connect your own data](https://www.m365.fm/learn/course/copilot-productivity-professional/connect-your-data-to-copilot/). This article stays with the tenant view.

## SharePoint lists as knowledge in Copilot Studio

Many teams keep reference data in lists: public holidays per country, product codes, approved suppliers, escalation contacts.

### How it works

Microsoft describes the mechanism in four statements [1]:

1. "The selected SharePoint lists are ingested into Dataverse and indexed to improve search results."
2. "When you add a SharePoint list as a knowledge source, you create a real-time connection to the source, so the most current data is used for queries and reasoning."
3. "Users authenticate by using their SharePoint credentials, which ensures they have permission to access the data before your agent provides a response."
4. "At a minimum, the user must have **Read** permissions to the SharePoint site or list to access the content." Without access, "the agent responds with 'no response.'"

The release plan adds that selecting a list makes "all rows and columns" available "based on the ACL restrictions specified for the SharePoint List" [2]. So the list owner, not the agent maker, decides who can get answers from the list.

### The maker's steps

The path, as documented on October 5, 2026 [1]:

1. Open the agent in Copilot Studio.
2. Select **Add knowledge** on the **Overview** or **Knowledge** page.
3. In the **Upload file** section, select **SharePoint**.
4. Select **Browse items** or paste the URL of a list.
5. Pick lists from **My Lists** or **Recent Lists**. A list with shared access that does not appear can be pasted by URL.
6. Select **Confirm selection**.
7. Add a name and a detailed description. The description helps generative orchestration decide when to use the list.
8. Select **Add to agent**.

Each list becomes its own knowledge source item [1]. Admins should ask makers for step 7 in writing. "Holidays" is a weak description. "Public holidays 2026 and 2027 for Germany, Austria and Switzerland, one row per day, column Country" lets the agent pick the right source.

### Limits as of December 2026

| Item | Current documentation | What the video says |
|---|---|---|
| Lists per selection | Up to 10 at a time [1] | Up to 15 per agent |
| Lists per agent | "For the best results, only use up to 10 lists per agent" [1] | 15 |
| Rows | "Lists that contain more than 35,000 rows affects quality and latency" [1] | Performance tied to the 5,000-item view threshold |
| Data movement | Lists are ingested into Dataverse and indexed [1] | "No migration to Dataverse" |
| Status | Public preview since May 2025, no GA date in the release plan [2] | Presented as available |

The video's core idea still holds: you no longer need a migration project to let an agent answer from a list, and permissions stay with SharePoint. The details changed. Data is indexed in Dataverse, so it counts as data in your Power Platform environment, and the practical ceiling is 10 lists and about 35,000 rows per list. The 35,000 number is a quality threshold, not a hard stop. A larger list still connects, but answers get slower and worse [1][3].

### Admin prerequisites that makers can't fix

Makers often report that "the agent works for me but not for others" or that it "just says nothing". Microsoft's troubleshooting page lists causes that only an admin can fix [3]:

- **Dataverse search is off.** "If Dataverse search is turned off in the environment, the list can't be queried and no results are returned." Turn it on in the environment where the agent runs.
- **Restricted SharePoint Search is on.** It blocks SharePoint as a knowledge source "regardless of app registration or agent configuration" [3]. Microsoft is retiring the feature; new enablement has been blocked since July 31, 2026, and Restricted Content Discovery is the named replacement [13]. Tenants that still have it on from earlier need a plan.
- **Authentication is not Microsoft.** Agents default to **Authenticate with Microsoft** in Teams, Power Apps and Microsoft Copilot [1]. With manual authentication, the Entra app registration needs `Sites.Read.All` and `Files.Read.All` and consent. Missing scopes give "no results, nor any errors or exceptions" [3]. Generic OAuth is not supported for SharePoint [1].
- **Guests.** "Generative answers from SharePoint sources aren't available to guest users in SSO-enabled apps" [1].
- **Encrypted content.** Sensitivity labels that apply encryption, Double Key Encryption and password-protected files can't be grounded, even when they show as **Ready** [3].
- **Renamed sites.** Renaming a site or folder can break the source link. An admin grants permissions on the new location and the maker updates the source [3].

The silent failure is the main trap. A user without permission gets nothing back, and "the system doesn't throw an error or exception" [3]. Microsoft's own test is simple: have the same user ask the same question in Microsoft 365 Copilot Chat. If Copilot Chat can't answer either, the problem is permissions or indexing, not the agent [3].

### Lists, files and the other SharePoint limits

Lists are one part of SharePoint knowledge. For agents with generative orchestration, Copilot Studio allows 25 SharePoint URLs as sources, and above 25 sources an internal model filters which ones it searches [4]. File limits depend on licensing in the same tenant [3][4]:

| Situation | Largest file generative answers process |
|---|---|
| No Microsoft 365 Copilot license in the tenant, semantic search off | 7 MB |
| Copilot license in the tenant, **Tenant graph grounding with semantic search** on | 200 MB |
| PDF, PPTX or DOCX through SharePoint or Copilot connectors with that setting | 512 MB |

Tenant graph grounding "requires the agent to share a tenant with a Microsoft 365 Copilot license" and at least one assigned Copilot license. For users without a Copilot license, turning it on "comes at an extra cost" [4]. Plan this with whoever owns the Copilot Studio budget.

### When to still move data out of a list

Lists as knowledge are good for reference data that people maintain by hand. They are a poor fit when:

- the list is far above 35,000 rows and can't be split by year, region or category [1][3];
- the agent needs relationships between several tables, row-level security beyond list permissions, or transactions;
- the data is written by many processes at once and needs validation;
- the content is encrypted by a label, which blocks grounding [3].

In those cases a Dataverse table, a proper application or a synced connector to the system of record is the better path. "Connect first, migrate later", the video's closing advice, is a sound rule. Decide on migration once you know how the agent is used.

## Copilot connectors from the tenant view

Connectors used to be a Microsoft Search topic. They now sit in the Copilot Control System, "managed within the Copilot Control System" next to Copilot and agent administration [15]. That changes who owns them.

### Roles and delegation

"To configure and deploy Copilot connectors, you must be an AI administrator in the Microsoft 365 admin center." Prebuilt synced connectors also need admin access to the external service, such as Confluence admin or Google Workspace Super Admin [6]. Microsoft recommends delegating connector management to AI Administrators through Entra roles and Graph API consent policies [14].

That second requirement matters. The person who can create a Salesforce connector in Microsoft 365 is often not the person who administers Salesforce. Agree on the pairing before anyone starts, and write down who approves a new source.

### The connections inventory

All tenant connectors are listed under **Copilot** > **Connectors** > **Your connections** [8]. The **More actions** menu can export the list as CSV [8]. The **Connection state** column has five values [8]:

| State | Meaning | Admin action |
|---|---|---|
| Syncing | A crawl is running | Wait. On-demand crawls are disabled in this state |
| Ready | No crawl running; **Last sync time** shows the last successful crawl | Check that the time is recent |
| Paused | An admin paused crawls; data stays searchable | Resume or delete; don't leave it paused for months |
| Failed | Critical failure; data indexed until then stays searchable | Fix the cause, then run a crawl |
| Delete failed | Data might still be indexed, item quota consumed and crawls running | Delete again |

Two details are easy to miss. A **Failed** connection still serves its old data, so users get stale answers without a warning [8]. And if delete detection can't run reliably, "items that aren't rediscovered during crawls for 28 days are automatically removed from the Microsoft 365 index" [8]. Permanent failures appear in service health under **Issues**, as a notification bar on the admin center home page, and admins can add up to two email addresses for these alerts [8].

### Access permissions: the setting you can't change

Each connection shows one of two permission settings in its details pane under **Permissions** [9]:

- **Only people with access to this data source**: the connector respects the source ACLs.
- **Visible to everyone**: every user in the organization can get every indexed item.

"Updating access permissions after you create the connection isn't currently supported" [9]. If a connection is set to everyone by mistake, Microsoft's fix is to delete it and recreate it with **Custom setup** and explicit permissions [9]. There is no filter for this setting; you open each connection.

Identity mapping decides whether "only people with access" works at all. By default, users are matched by email to `UserPrincipalName` or `Mail` in Entra ID, and **Map Identities** allows a custom formula [7]. Service accounts, shared mailboxes and users with different email formats in the source system are where mapping fails.

### Crawls and permission drift

"Incremental crawls don't support permission updates. Run full crawls periodically to maintain sync accuracy" [7]. Sync frequency ranges from 15 minutes to 12 hours, and some connectors don't support incremental crawls at all [7]. Microsoft recommends a full refresh for detecting deleted items and updating ACLs [7].

The practical rule: if someone loses access in the source system on Monday, the Copilot index may still show them the item until the next full crawl. For a CRM with sensitive opportunities, schedule a full crawl at least daily or weekly, depending on how fast access changes.

### Copilot visibility

A connection can keep crawling while its content is excluded from Copilot. Microsoft says: "When Copilot visibility is off, the connector still crawls the data source, but its content is excluded from Copilot Search and Copilot Chat results" [8]. This is a useful pilot switch. Index first, check the content with a few people, then let Copilot use it.

### Federated connectors: three switches deep

Federated connectors are controlled at three levels [10]:

1. **Agents** > **Settings** > **Agent and plugin access**: allow connectors built by Microsoft, by your organization and by external publishers. Clearing a type "sets that type's connectors' staged rollout to **No users**", including future connectors.
2. **Copilot connectors** > **Your connections**: enable or disable each connector, and use **Add staging** in the **Staged rollout** column to limit it to users or Entra groups. Staging "can't extend beyond the users allowed by **User access**."
3. **User access**: the tenant-wide ceiling for all agents and plugins.

"**Installed for** and agent sharing settings don't apply to federated connectors" [10]. If you rely on agent sharing settings to keep connectors away from people, that is a gap. Use staged rollout instead.

Where the publisher provides them, federated connectors also have tools that create, update or delete data in the source system on the user's behalf. These tools "default to **Needs approval**", a new or changed write tool from the publisher is set back to **Needs approval**, and admins can audit the activity in Microsoft Purview [10]. Researcher doesn't support write actions, so connectors stay read-only there [10]. The older connectors overview still calls federated connectors read-only with a note that write actions "will be available starting early October 2026" [5]; the federated connectors page [10] is the current reference.

If you build a custom federated connector on your own MCP server that filters by IP address, allow Microsoft 365 Copilot's static egress IPs [10].

### Self-serve sync connectors (preview)

A newer model lets users index their own external content. "Self-serve sync connectors are currently in preview and available to a limited set of customers" [11]. As of December 2026 they cover Confluence cloud and Jira cloud [11]:

- They are Microsoft-published only and appear in the admin center as "pre-enabled connectors that admins can make visible, hide, or disable for the tenant."
- "New self-serve sync connectors go through a seven-day admin review period before users can see them."
- Confluence: a user's personal space in full, and shared spaces for content created or modified in the past 90 days. Jira: work items from the past 90 days.
- Each user's index is scoped to that user. When the user disconnects or an admin disables the connector, "the indexed content is removed and synchronization stops."

For admins, the seven-day window is the decision point. If you don't want users to index Confluence on their own, hide or disable it during that window. If you do, tell users before it appears in **Settings** > **Sources**.

### Licensing in one paragraph

As of December 2026, Microsoft's prerequisites page says indexing synced connector data "incurs no extra cost for tenants with Microsoft 365 licenses". Copilot grounding on synced connectors and all federated connectors need the Microsoft 365 Copilot add-on or Microsoft 365 E7. A Copilot Studio license or Copilot pay-as-you-go gives agents access to synced connectors, but no Copilot grounding [6]. Semantic search needs at least one Copilot license in the tenant [6]. The full table is in the Copilot course article linked above.

## Agents and connectors meet in the data policy

Copilot Studio agents use both lists and connectors. Their tenant guardrails live in the Power Platform admin center under **Security** > **Data and privacy** > **Data policy** [12]. Two settings matter for this unit:

- **Endpoint filtering.** For SharePoint or public websites configured as knowledge sources, admins can allow or deny specific endpoints under **Configure connector** > **Connector endpoints** [12]. Use it to keep agents in a given environment on the sites that belong to that team.
- **Visible restrictions.** Blocked connectors and channels appear disabled to makers, with a reason on hover, and "the **Publish** button becomes unavailable" on a violation [12].

The full data policy baseline for agents is covered in unit 20 and the Copilot course. For lists, the minimum is: one environment per audience, Dataverse search on in that environment, and SharePoint endpoints limited to the sites the agent should use.

## A quarterly review of outside data paths

This checklist is our recommendation, built on the controls above.

1. **Export the connection list** from **Your connections** [8]. Compare it with last quarter.
2. **Check every connection's Permissions** setting [9]. Any "Visible to everyone" connection needs a named reason. Otherwise delete and recreate.
3. **Check states.** Nothing should be **Failed** or **Delete failed**. Nothing should be **Paused** longer than a month [8].
4. **Check the last full crawl** for connectors with sensitive data [7].
5. **Review federated connectors** in **Your connections** and their staged rollout groups [10].
6. **Review self-serve connectors** and decide visible, hidden or disabled [11].
7. **List Copilot Studio agents with SharePoint list knowledge** in your production environments. For each: an owner, the lists used, row counts and the date of the last review.
8. **Confirm Dataverse search** in every environment that hosts list-based agents [3].
9. **Check Restricted SharePoint Search** status and the plan to move to Restricted Content Discovery [13].
10. **Ask the pilot users one question:** what did Copilot or the agent show you this quarter that surprised you?

## Worked example: a holiday agent for HR

An HR team in a company with offices in Germany, Austria and Switzerland keeps three lists in its HR site: public holidays, regional bridge days and HR contacts per site. Employees ask HR the same questions every December.

**What the maker does.** In a Copilot Studio environment named "HR agents", the maker creates an agent, adds the three lists through **Add knowledge** > **SharePoint**, and writes a description for each [1]. The holiday list has 1,400 rows, well below the 35,000 threshold [1].

**What the admin does.**

1. Confirms Dataverse search is on in "HR agents" [3].
2. Confirms the agent uses **Authenticate with Microsoft** [1].
3. Checks the three lists: all employees have Read on holidays and bridge days. The contacts list has a column with private mobile numbers. The list owner moves those numbers to a separate list with restricted access, because the agent exposes "all rows and columns" a user can read [2].
4. Sets SharePoint endpoint filtering in the environment's data policy to the HR site only [12].
5. Records the agent in the agent inventory with owner, lists, review date (see unit 20).

**Test.** A user in Vienna asks "Is 8 December a holiday for me?" and gets the Austrian entry. A contractor with a guest account gets nothing, which is expected because SharePoint answers aren't available to guests in SSO-enabled apps [1].

## Worked example: a CRM connector visible to everyone

During the quarterly review, the admin of a sales organization opens the Salesforce connection's details and sees **Visible to everyone** [9]. The connector was set up a year ago for a demo.

1. The admin turns off Copilot visibility for the connection so content no longer appears in Copilot Chat and Copilot Search while the fix is prepared [8].
2. Permission can't be changed on an existing connection, so the admin deletes it [9].
3. The admin recreates it with **Custom setup**, chooses **Only users with access to the content**, and checks the identity mapping for sales staff whose Salesforce login differs from their UPN [7].
4. The connection goes to a staged rollout group of ten account managers first, and Copilot visibility is turned on only after two of them with different territories compare results.
5. Full crawls are scheduled daily so territory changes reach the index within a day [7].
6. The admin confirms the old connection does not sit in **Delete failed** [8].

## Common mistakes

- **Treating "no response" as an agent bug.** It is usually permissions, Dataverse search, authentication scopes or encryption [3].
- **Pointing an agent at a 100,000-row list.** It connects, but quality and latency suffer above 35,000 rows [1]. Split the list.
- **Leaving sensitive columns in a list.** The agent can use every column a user can read [2].
- **Setting a connector to everyone for a quick test.** It can't be changed afterwards [9].
- **Relying on incremental crawls only.** Permission changes don't arrive [7].
- **Using agent sharing settings to limit federated connectors.** They don't apply; use staged rollout [10].

## Limits and licensing as of December 2026

- SharePoint list knowledge: public preview since May 2025, no GA date in the release plan [2].
- Up to 10 lists per selection; 10 per agent recommended; quality threshold 35,000 rows [1].
- Lists require Dataverse search in the environment [3] and are blocked by Restricted SharePoint Search [1].
- No guest answers from SharePoint in SSO-enabled apps [1].
- Encrypted, DKE-protected and password-protected files are not grounded [3].
- Connector permissions can't be changed after creation [9].
- Connector setup requires the AI administrator role [6].
- Copilot grounding on connectors needs the Copilot add-on or E7; Copilot Studio license and pay-as-you-go give agents only [6].
- Federated connector write tools: create, update and delete where the publisher provides them, approval required at first, not in Researcher [10].
- Self-serve sync connectors: preview for a limited set of customers [11].

## FAQ

### Can Copilot Studio use a SharePoint list as a knowledge source?

Yes. Add it under **Add knowledge** > **SharePoint**, pick the list, add a description and add it to the agent. The list is ingested into Dataverse for indexing, and users only get answers from lists they can read [1].

### How many SharePoint lists can a Copilot Studio agent use?

You can select up to 10 lists at a time, and Microsoft recommends no more than 10 lists per agent for the best results, as of December 2026 [1].

### What is the row limit for SharePoint lists in Copilot Studio?

There is no hard stop documented, but "Lists that contain more than 35,000 rows affects quality and latency" [1]. Split larger lists.

### Why does my Copilot Studio agent say nothing about my SharePoint list?

Check, in order: the user's Read permission, Dataverse search in the environment, Restricted SharePoint Search, authentication scopes, encryption on the content, and whether the list was renamed [3].

### Does a SharePoint list in Copilot Studio copy data into Dataverse?

Yes. "The selected SharePoint lists are ingested into Dataverse and indexed to improve search results." The connection to the list stays real-time [1].

### Can I change a Copilot connector from "everyone" to "only people with access"?

No. "Updating access permissions after you create the connection isn't currently supported." Delete the connection and recreate it with explicit permissions [9].

### Who can create Copilot connectors in Microsoft 365?

An AI administrator in the Microsoft 365 admin center, plus admin access to the external service for prebuilt synced connectors [6].

## Conclusion and next steps

SharePoint lists in Copilot Studio remove a lot of migration work, but they are not free of admin work. The agent only answers when Dataverse search is on, authentication is right, Restricted SharePoint Search is off and the content isn't encrypted. Because the agent sees every column a user can read, the list itself is the security boundary. Copilot connectors widen the picture further. Each one is a new path for data, with its own permissions, crawl schedule and failure state.

Next steps for this week:

1. Export **Your connections** and check every connection's Permissions setting [8][9].
2. Turn on Dataverse search in every environment that hosts list-based agents [3].
3. Decide what to do with self-serve sync connectors before they become visible [11].
4. Put the quarterly review above on the calendar.

The last unit, [agent governance across tenants](https://www.m365.fm/learn/course/m365-administration-professional/agent-governance-multi-tenant/), takes these agents and connectors into the inventory and policy view, including organizations with more than one tenant. Related units: [information architecture for Copilot](https://www.m365.fm/learn/course/m365-administration-professional/information-architecture-for-copilot/) for how list and site structure affect answers, and [Copilot admin settings](https://www.m365.fm/learn/course/m365-administration-professional/copilot-admin-settings/) for the rest of the Copilot Control System. The full course is on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

Related reading on m365.fm: [Synced vs federated Microsoft Graph connectors](https://www.m365.fm/community/u/mirko-p/blog/synced-vs-federated-microsoft-graph-connectors-which-should-you-choose/), [Copilot Studio SharePoint knowledge works for the maker, not users](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-sharepoint-knowledge-works-for-maker-not-users/), [SharePoint list architecture beyond the 5,000-item limit](https://www.m365.fm/community/u/mirko-p/blog/conquering-the-5000-item-limit-sharepoint-list-architecture-that-scales/), and the glossary entries [Copilot connectors](https://www.m365.fm/entity/copilot-connectors/), [Federated connectors](https://www.m365.fm/entity/federated-connectors/), [Knowledge source](https://www.m365.fm/entity/knowledge-source/) and [Restricted content discovery](https://www.m365.fm/entity/restricted-content-discovery/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Add SharePoint as a knowledge source (Copilot Studio; last updated October 5, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/knowledge-add-sharepoint (S)
2. Add SharePoint lists as knowledge source (Power Platform release plan 2025 wave 1; public preview May 2025, GA not scheduled). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/release-plan/2025wave1/microsoft-copilot-studio/add-sharepoint-lists-as-knowledge-source (S)
3. SharePoint knowledge source returns no response (Copilot Studio troubleshooting). Microsoft Learn. https://learn.microsoft.com/en-us/troubleshoot/power-platform/copilot-studio/knowledge/sharepoint-no-response (S)
4. Knowledge sources overview (Copilot Studio; last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/knowledge-copilot-studio (S)
5. Microsoft 365 Copilot connectors overview (last updated October 6, 2026). Microsoft Learn. https://learn.microsoft.com/microsoftsearch/connectors-overview (S)
6. Prerequisites for deploying connectors (licensing and roles). Microsoft Learn. https://learn.microsoft.com/microsoftsearch/licensing (S)
7. Deploy connectors in the Microsoft 365 admin center (last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/microsoftsearch/configure-connector (S)
8. Monitor your connections (last updated August 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/MicrosoftSearch/manage-connector (S)
9. Review and manage access permissions in Copilot connectors (last updated November 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftsearch/manage-access-permissions (S)
10. Federated connectors overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/federated-connectors-overview (S)
11. Self-serve sync connectors overview (preview; last updated August 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/personal-sync-connectors-overview (S)
12. Configure data policies for Copilot Studio agents. Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention (S)
13. Restricted SharePoint Search (retirement notice; last updated July 6, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/restricted-sharepoint-search (S)
14. Copilot Control System: management controls. Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/copilot-control-system/management-controls (S)
15. Shekhar, G.: Scale with Ease: Simplified Setup and Management for Connectors (November 18, 2025). Microsoft Copilot Blog, Microsoft Tech Community. https://techcommunity.microsoft.com/blog/Microsoft365CopilotBlog/scale-with-ease-simplified-setup-and-management-for-connectors/4469704 (S)

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 19 "Copilot connectors and lists". Videos: kSKdmMhPvcM "Copilot Connectors The Missing Link That Turns Microsoft 365 BizChat into a Real Business Copilot" (BizChat now Copilot Chat; Teams Toolkit now Microsoft 365 Agents Toolkit), SrBSvmxQaYM "Stop Copilot's Blind Spots! How to Use Copilot Connectors" (older name Graph connectors; synced/federated explanation still correct), UDHqlFVqkx8 "Stop Migrating Data! Use SharePoint Lists with Copilot Studio" (15 lists, 5,000-item framing and "no migration to Dataverse" contradict current docs [1]; German transcript also says Copilot stores no credentials and uses the user's session, which matches [1]).
- Boundaries: first-connector planning, user connect steps and full licensing table are in the Copilot course article `connect-your-data-to-copilot` (linked, not repeated). Agent admin settings, Agent 365 and Copilot Studio data policy baseline are in `control-copilot-agents-risks` and unit 20. Oversharing and RCD in units 11 and 18.
- Deviation from the big guide (Unit 19): added Dataverse search prerequisite, guest and encryption limits, rename issue [3]; file size and tenant graph grounding [4]; connection states, Copilot visibility, 28-day removal [8]; unchangeable permissions [9]; federated control levels [10]; self-serve preview [11]; RSS retirement date [13].
- Our recommendation, not from a source: quarterly review, both worked examples (illustrative), crawl frequency advice, "one environment per audience".
- Volatile: list preview status and limits [1][2]; federated write tools ([10] current, [5] still has the October 2026 note); self-serve preview [11]; licensing [6]; RSS end date for existing tenants not published [13].
- Dates: [1] footer October 5, 2026, metadata November 5, 2026. [3], [6], [12], [14] showed no last-updated date in what was read.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 19 section of `microsoft-365-governance-guide.md`, English video summaries of all three videos and the German transcript of UDHqlFVqkx8.
- 15 sources opened today (14 Microsoft Learn, 1 Microsoft Tech Community). Re-verified from the guide: [1], [2], [5]. New: [3], [4], [6] to [15].
- Internal links checked in repo data: course page (3x), units 18, 20, 13, 17; Copilot course unit 9 `connect-your-data-to-copilot` (artikel-slugs.txt); blog keys in data/sidebar_related.json (synced-vs-federated-microsoft-graph-connectors-which-should-you-choose, copilot-studio-sharepoint-knowledge-works-for-maker-not-users, conquering-the-5000-item-limit-sharepoint-list-architecture-that-scales); entities copilot-connectors, federated-connectors, knowledge-source, restricted-content-discovery, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4,458.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-opened [1], [2], [5], [10]. Confirmed: 10 lists per selection and per agent, 35,000-row quality threshold, Dataverse ingestion, RSS block, guest limit [1] (page itself shows no preview label for lists); release plan still public preview May 2025, GA column empty [2].
- Corrected: federated connector write tools. [10] (November 16, 2026) describes create, update and delete tools where the publisher provides them, Needs approval by default, Purview audit, read-only in Researcher; [5] still carries the "early October 2026" note. Text, limits list and editorial note now follow [10], consistent with `copilot-context-engineering-mcp.md`.
- Word count (`wc -w`, H1 to end of conclusion): 4,546.

### Round B: critic/SEO/expert 2026-12-04

- Checked short answer against the main keyword, meta title (60) and description (147), 7 FAQs, two course page links, Updated line, About box and prev/next links (units 18 and 20): all correct.
- Overlap with `connect-your-data-to-copilot.md`: user setup and connector planning are linked, this unit stays with the tenant view. No text changes, so no net words added (close to the limit).
- Word count unchanged: 4,546.
