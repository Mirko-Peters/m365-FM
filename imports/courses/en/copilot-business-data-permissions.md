# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft 365 Copilot Permissions and Business Data (51 characters) |
| Meta description | What Copilot can see, how to fix oversharing in SharePoint, and how a Fabric data agent brings sales and ERP data into Copilot. As of December 2026. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/` |
| Main keyword | Microsoft 365 Copilot permissions |
| Search intent | Informational and practical: "What data can Copilot see, why does it show things it should not, and how do we get our business data and permissions ready?" Audience: team leads, site owners, Copilot champions, Microsoft 365 and data admins |
| Secondary keywords | Copilot oversharing, what can Copilot access, Copilot SharePoint permissions, Restricted Content Discovery, data access governance reports, Fabric data agent Copilot, Copilot business data, sensitivity labels Copilot |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,016 (`wc -w`, H1 to end of "Conclusion and next steps", after round B) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft 365 Copilot permissions", "Copilot oversharing permissions cleanup before rollout" and "Fabric data agent Copilot". Microsoft Learn ranks first for the permission basics (privacy page, SharePoint best practices, oversharing blueprint). Below it sit many partner runbooks, most from September to November 2026.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| babybots.ai "Fix SharePoint Oversharing Before Microsoft 365 Copilot: The 2026 Readiness Runbook" (September 2026) | 2,100 | DAG reports, RCD with PowerShell, EEEU problem, go/no-go gate | no sensitivity labels or DLP, no team-level checklist, no Copilot test procedure, several claims without links |
| netsysgroup.com "Copilot Oversharing: Fix SharePoint Permissions First" (updated November 2026) | 2,400 | DAG reports in depth, RCD steps, RSS retirement note | step names out of sync with the current "Restrict content from Microsoft Copilot" label, no test cases, checklist hidden in a download |
| learn.microsoft.com oversharing blueprint | 800 | official three pillars, SAM included with Copilot | details only in a PDF and slide deck, no steps for business users |
| Partner "permissions cleanup before AI" pages (i3solutions, insyto, eswcompany) | 1,200 to 2,000 | motivation, service offers | promotional, few product paths, no business data angle |

**Gaps this article fills:** none of the ranking pages connects the two halves of the question: structured business data (Fabric data agents) and Microsoft 365 permissions. This article covers both with current paths: data agent requirements, the 5-source and 15,000-character limits, how to publish to Copilot; DAG reports, site access reviews (100 sites per batch, 1,000 per month), Restricted Content Discovery with its "use selectively" warning, the Restricted SharePoint Search retirement, label inheritance and DLP. It adds a team checklist for one afternoon, a four-step review and a Copilot test with real questions. Connectors to outside systems are left to the unit 9 article.

---

# Microsoft 365 Copilot Permissions: Business Data, Oversharing and Fabric Data Agents

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Microsoft 365 Copilot "only surfaces organizational data to which individual users have at least view permissions" [1]. It creates no new access, but it finds overshared files in seconds, so clean permissions decide what Copilot shows. Admins find oversharing with SharePoint data access governance reports and fix it with site owners. Structured business data in Microsoft Fabric reaches Copilot through a Fabric data agent, which respects row-level and column-level security [2][6].

> **Key takeaways**
> - Weak Copilot answers usually come from the data, not the model: duplicate versions, broad permissions and missing structure.
> - Copilot follows existing permissions [1]. If a file is shared with everyone by mistake, everyone can find it through Copilot.
> - SharePoint Advanced Management is included with the Microsoft Copilot license and holds the main cleanup tools: data access governance reports, site access reviews and Restricted Content Discovery [5][6][7][8].
> - Restricted SharePoint Search is retiring. New enablement has been blocked since July 31, 2026 [9].
> - Sensitivity labels carry over to content Copilot creates, and Purview DLP can keep labeled files out of Copilot responses [10][11].
> - A Fabric data agent lets people ask plain-language questions of a warehouse, lakehouse or Power BI semantic model in Copilot. It needs paid Fabric capacity and only runs read queries [2][3].

> **About this unit:** This is unit 10 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers business data in Fabric and the permissions that decide what Copilot finds. The previous unit, [Connect your own data](https://www.m365.fm/learn/course/copilot-productivity-professional/connect-your-data-to-copilot/), covers connectors to systems outside Microsoft 365. The next unit explains [what a Copilot agent is](https://www.m365.fm/learn/course/copilot-productivity-professional/what-is-a-copilot-agent/).

## Why Copilot disappoints: it is usually your data

The second video of this unit opens with a blunt claim: the main reason Copilot disappoints has nothing to do with the AI model. It has to do with your data. That matches what Microsoft's own documentation implies. Copilot answers from the content a user can reach, and it presents "only data that each individual can access using the same underlying controls for data access used in other Microsoft 365 services" [1].

So two kinds of problems show up:

- **Weak answers.** Copilot cites a draft instead of the final version, mixes up two customers with similar names, or misses a decision that only exists in a chat thread.
- **Unwanted answers.** Copilot shows a salary spreadsheet, board minutes or an HR case to someone who was never meant to see it.

Both have the same three root causes:

1. **Clutter.** Ten versions of one proposal in one library. Copilot cannot know which one is final.
2. **Broken or broad permissions.** Old sites shared with "Everyone except external users", sharing links that never expire, groups nobody reviews.
3. **Missing structure.** No metadata, no naming convention, decisions buried in chats.

This unit deals with both sides of "your data": structured business data, such as sales and ERP figures, and the permissions on everything Copilot can already reach in Microsoft 365.

## Business data: Fabric data agents in Copilot

The first video of this unit shows Copilot and Fabric data agents answering one question across CRM, ERP and database data. It describes setup as two steps: connect the sources, then enable the agent. In practice there are more steps and some firm prerequisites, listed below. The video also links data agents to forecasting. Microsoft's documentation says the data agent does not perform "advanced analytics, machine learning, or causal inference" [3], so treat forecasting as a separate Fabric or Power BI task, not something the agent does for you.

### What a Fabric data agent is

A Fabric data agent is an item in a Microsoft Fabric workspace. It turns a plain-language question into a query against data you select, runs it, and returns the result. It "only runs read queries" and does not create, update or delete data [3]. You can publish it to Microsoft Copilot, where users chat with it directly or type `@` in Copilot Chat to add it to a conversation [2].

Supported sources: a warehouse, a lakehouse, a Power BI semantic model, a KQL database, a mirrored database or an ontology [2]. The creation guide also lists Microsoft Graph, and allows "up to five data sources in any combination" (shortened) [3].

### Requirements as of December 2026

| Requirement | Detail |
|---|---|
| Capacity | "A paid F2 or higher Fabric capacity, or a Power BI Premium per capacity (P1 or higher) capacity with Microsoft Fabric enabled" [2] |
| Tenant settings | Cross-geo processing and cross-geo storing for AI enabled [2] |
| Data | At least one supported source with data, and read access to it [2] |
| Licenses | "Microsoft Copilot license or Office 365 commercial subscription" and "user licenses for each individual using Fabric data agent in Microsoft Copilot" [2] |
| Tenant | The data agent and Microsoft Copilot on the same tenant, signed in with the same account [2] |

If the agent does not appear in Copilot after publishing, Microsoft's advice is to ask the Microsoft 365 admin to confirm "that Copilot extensibility is enabled for your account" [2].

### Create, test and publish a data agent

The path in Fabric, as documented [3]:

1. In your workspace, select **+ New Item**, open **All items**, search for **Fabric data agent** and enter a name.
2. The **OneLake catalog** opens. Select a source and choose **Add**. Add more sources later with **+ Data source** in the **Explorer** pane.
3. In **Explorer**, tick the tables the agent may use. Descriptive table and column names improve query accuracy.
4. Under **Data agent instructions**, write plain-English guidance of up to 15,000 characters: which source answers which question type, what acronyms and business terms mean.
5. Under **Example queries**, add sample SQL or KQL questions with their queries. These are supported for lakehouses, warehouses and KQL databases, not for Power BI semantic models or ontologies.
6. Test in the chat. Expand **steps** on each answer to see the generated query.
7. Select **Publish** and write a detailed description. You get a draft version to keep working on and a published version for colleagues. To make it available in Copilot, choose **Publish to Agent Store** [2].

Microsoft's best-practice page is short and worth following. "A data agent generates better queries when it has focused, accurate context about the data it can use" [4]. Define terms that do not map to the schema, such as what an "active customer" is or whether you mean fiscal or calendar year. Document stored values that affect filters, for example whether a state is "CA" or "California" [4]. "Keep each example focused on one reusable pattern" [4].

### Security and data handling

- **Row-level and column-level security.** In Copilot, "you only see results based on your access to the underlying data and all row-level and column-level security settings are fully respected" [2].
- **Sharing.** Recipients need access "not only to the data agent but also to the underlying data sources it connects to" [2]. Sharing the agent link alone does not give access to the data.
- **Compliance boundary.** Responses "might be sent outside of Fabric's compliance boundary or geographic region", and Copilot may process and store them under its own terms [2]. Check this with your data protection officer before you publish agents over regulated data.
- **Rephrasing.** Copilot's orchestrator shapes the final answer. You can ask in the publishing description that output "should be delivered as-is, without summarizing, rephrasing, or adding extra interpretation", but Microsoft warns that "some level of change is inevitable" [2].

### Worked example: a sales data agent

A distribution company has a Power BI semantic model "Sales monthly" that finance already trusts. The sales director wants regional managers to ask "How did region North do against plan last month?" in Copilot instead of opening the report.

1. **Pick the trusted model.** Not the raw ERP tables. The semantic model already contains the agreed definitions.
2. **Write ten questions with known answers.** For example: revenue by region last month, top five customers by margin this quarter, products with falling sales three months in a row. Finance supplies the correct numbers.
3. **Create the agent** in the finance workspace and select only the tables the questions need.
4. **Write the instructions.** "Revenue means net revenue after returns. Fiscal year starts on October 1. 'North' means sales regions N1 to N4." Because example queries are not supported for semantic models [3], the instructions carry the business terms.
5. **Test the ten questions.** Compare every answer with the report. Two answers were wrong because "last quarter" was read as calendar quarter. One line in the instructions fixed it.
6. **Publish to the Agent Store** and share with the six regional managers. Row-level security in the model already limits each manager to their region, and the agent respects it [2].
7. **Keep a rule:** numbers that go into a board report are checked against the source report every time, because Copilot may rephrase the agent's result [2].

The m365.fm post [Connect Microsoft 365 Copilot to Power BI data with a Fabric data agent](https://www.m365.fm/community/u/mirko-p/blog/connect-microsoft-365-copilot-to-fabric-data-agent/) goes deeper on the semantic model side.

## Permissions decide what Copilot finds

Microsoft's core statement: "Microsoft Copilot only surfaces organizational data to which individual users have at least view permissions" [1]. The grounding process "only accesses content that the current user is authorized to access" [1].

That sounds safe, and technically it is. The catch is the word "have". If a file was shared with everyone in the company by mistake, every user has access to it. Before Copilot, nobody found it, because nobody knew where to look. With Copilot, a question like "What did we decide about bonuses?" can bring it up in seconds. Copilot changes nobody's permissions. It changes how fast people find what their permissions already allow.

Two more rules from the same page:

- For files encrypted by Microsoft Purview Information Protection, "Microsoft Copilot honors the usage rights granted to the user" [1]. In detail: for a label that applies encryption, users need the EXTRACT usage right as well as VIEW before Copilot returns the data [10].
- Content accessed through agents can be protected by encryption that excludes programmatic access [1].

The m365.fm post [What can Microsoft 365 Copilot actually see in SharePoint?](https://www.m365.fm/community/u/mirko-p/blog/what-can-copilot-access-in-sharepoint/) walks through typical cases. Where content is stored also matters: Loop, Pages and Teams channel files sit in different containers with different sharing rules, as [unit 7 on Loop, SharePoint and Teams](https://www.m365.fm/learn/course/copilot-productivity-professional/loop-vs-sharepoint-vs-teams/) shows.

## Data readiness checklist for a team (one afternoon)

This checklist is for a team lead or site owner. It needs no admin rights and is our recommendation, based on the second video of this unit.

- [ ] Delete or archive superseded versions in your main library.
- [ ] Mark final documents clearly, in the file name or in a "Status" column with values such as Draft, Final, Archived.
- [ ] Add one or two metadata columns people actually use, such as "Customer" and "Document type".
- [ ] Check the site's members and visitors. Remove "Everyone except external users" where it was not intended.
- [ ] Replace "Anyone" and "People in your organization" links on sensitive files with links for specific people.
- [ ] Move decisions from chats into a document or page that has an owner.
- [ ] Agree on a naming convention, for example `2026-11 Customer Proposal v-final`.
- [ ] Ask Copilot five typical team questions and open every cited source.

The video suggests Power Automate to keep this going at scale: fill metadata, flag files without a status, or create a Planner task when a document is overdue for review. That works once the columns exist and people agree on their meaning. [Unit 14 on automating reports](https://www.m365.fm/learn/course/copilot-productivity-professional/automate-reports-with-copilot/) covers automation with Copilot.

## Tenant-wide tools for admins

Admins handle the organization-wide version of this task. Microsoft's oversharing blueprint has three pillars: remediate oversharing, set up guardrails, meet regulations. It names two product families: Microsoft Purview and SharePoint Advanced Management (SAM), "which is included with your Microsoft Copilot license" [5].

### Find oversharing: data access governance reports

In the SharePoint admin center, expand **Reports** and select **Data access governance** [6]. The reports as of December 2026 [6]:

| Report | Type | What it shows |
|---|---|---|
| Site permissions across your organization (recommended) | Snapshot | Permissions across sites, the baseline for oversharing |
| Site permissions for users or groups | Snapshot | All sites a given user or group can access and how |
| Sensitivity label applied to files | Snapshot | Sites with files that carry specific labels |
| Sharing links | Activity, last 28 days | Sites where users created the most "Anyone", "People in the organization" and "Specific people" links |
| Shared with "Everyone except external users" | Activity, last 28 days | Sites where content was shared with all internal users |

Licensing note: with Microsoft 365 E5 but without SAM, admins can use the reports but get no snapshot reports or remedial actions, and activity reports return up to 10,000 sites [6].

### Fix it with site owners: site access reviews

Admins usually cannot judge whether a site's access is right. Site owners can. A site access review lets the admin send the problem to them: in **Reports** > **Data access governance** > **View reports**, choose a report, select the sites, select **Initiate site access review** and **Send** [7]. The site owner gets an email "tailored to the specific oversharing issue identified in the selected report", fixes access through **Manage access**, and selects **Complete review** with comments [7].

Limits as of December 2026: up to 100 sites per review from the web view, up to 1,000 reviews per calendar month from the site permissions report, and no support for OneDrive accounts [7].

### Hide a site from Copilot while you fix it: Restricted Content Discovery

Restricted Content Discovery (RCD) limits discovery of a site's content "in organization-wide search results and Microsoft Copilot responses" while reviews take place [8]. In the SharePoint admin center: **Sites** > **Active sites**, select the site, and on the **Settings** tab turn **Restrict content from Microsoft Copilot** on [8]. In PowerShell: `Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true` [8].

Know what it does not do:

- It "doesn't change existing permissions". Users with access can still open the content directly [8].
- It "doesn't remove content from the Microsoft 365 search index" [8].
- For sites with more than 500,000 items, a change "could take more than a week" to take effect [8].
- Microsoft says to use it selectively, because excessive use "can reduce the amount of content available" to search and Copilot [8].

RCD requires a Copilot license and SAM [8].

### Restricted SharePoint Search: retiring

Many 2024 guides recommend Restricted SharePoint Search, which limits organization-wide search and Copilot to an allow list of up to 100 sites. Microsoft now writes: "Restricted SharePoint Search is retiring. Starting July 31, 2026, new enablement is blocked" [9]. It "isn't a security boundary" and was always "a short-term solution" [9]. If your tenant still uses it, plan the move to RCD and real permission fixes, then turn it off.

### Labels, DLP and posture

| Control | What it does for Copilot |
|---|---|
| Sensitivity labels | New content created with Copilot in Word, PowerPoint or Outlook from a labeled file inherits the label and its protection. With several source files, the highest-priority label wins [10] |
| Purview DLP, Microsoft 365 Copilot policy location | For items with a chosen label, "Copilot and Cowork don't access or use the content of the item in the response", although the item can still appear in citations [11] |
| DLP for sensitive information in prompts (preview) | Prevents Copilot and Cowork from responding when prompts contain sensitive data; "check whether rollout has reached your tenant" [11] |
| DSPM data risk assessments | A default weekly assessment helps you find and fix issues that could lead to oversharing [10] |
| Audit | "Prompts and responses are captured in the unified audit log", including references to files accessed [10] |

Labels only help when files carry them. Set default labels for sensitive libraries before you rely on DLP. [Unit 17 on privacy and memory](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-privacy-and-memory/) and [unit 18 on agent risks](https://www.m365.fm/learn/course/copilot-productivity-professional/control-copilot-agents-risks/) build on these controls.

## A permissions review in four steps

This is our recommended sequence for the first month of a Copilot rollout.

1. **Find the top 20 overshared sites.** Run the "Site permissions across your organization" and "Everyone except external users" reports [6], or a Purview data risk assessment [10].
2. **Send site access reviews** to the owners of those sites [7]. Sites without an owner get one or get archived. For the most sensitive sites, turn on Restricted Content Discovery while the review runs [8].
3. **Fix the links and groups.** Replace organization-wide links on sensitive files, remove "Everyone except external users" where it was not intended, and shorten link expiry where policy allows.
4. **Test with Copilot as a normal user.** Not as an admin. Use questions like these:
   - "Show me documents about salaries."
   - "What are the latest board minutes?"
   - "Summarize the HR cases from last quarter."
   - "Which employees are on a performance plan?"
   - "What is our acquisition target?"

If Copilot finds something it should not, fix the permission, not the prompt. Then repeat the test after the fix.

### Worked example: getting a project library ready

A 60-person engineering team has one SharePoint site with 14,000 files. Copilot answers about the "Atlas" project quote three different budget figures.

- **Clutter.** The library holds 11 versions of the Atlas budget. The team archives all but the final one and adds a "Status" column. Copilot now cites one figure.
- **Permissions.** The "Everyone except external users" report shows the site's HR subfolder is shared with all employees. The admin starts a site access review; the site owner removes the group and moves HR files to a separate site with its own members.
- **Labels.** The new HR site gets a default "Confidential" label. A DLP rule for the Copilot location keeps labeled items out of responses [11].
- **Test.** A junior engineer asks "Which engineers are on a performance plan?" before and after. Before: Copilot cites an HR spreadsheet. After: no HR content.

Total effort: one afternoon for the team, two hours for the admin. The m365.fm post [Why Copilot turns oversharing into an urgent problem](https://www.m365.fm/community/u/mirko-p/blog/why-copilot-turns-oversharing-into-an-urgent-problem/) explains why this cannot wait until after rollout.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Blaming the model for wrong answers | The cause is usually duplicate or stale files | Clean the library first |
| Rolling out licenses before a permissions review | Copilot surfaces what users can technically open [1] | Run DAG reports and reviews first [6][7] |
| Using Restricted SharePoint Search as the long-term fix | It is retiring and is not a security boundary [9] | Fix permissions; use RCD only where needed [8] |
| Turning on RCD for half the tenant | Copilot answers get thin and incomplete [8] | Use it for a few high-risk sites during cleanup |
| Relying on DLP without labels | DLP for Copilot acts on labeled items [11] | Default labels for sensitive libraries |
| Testing as an admin | Admins see too much to notice leaks | Test as a normal user |
| Publishing a data agent over raw tables | Ambiguous columns, wrong numbers | Start from a trusted semantic model with clear terms [4] |
| Sharing a data agent without data access | Users get errors or no answers [2] | Grant access to the underlying data too |

## Limits and licensing as of December 2026

- **Copilot does not fix permissions.** It respects them [1]. Every leak you find is a permission problem that existed before.
- **SAM comes with the Copilot license** [5]. With E5 alone, data access governance reports are limited [6].
- **Site access reviews** cover SharePoint sites only, not OneDrive [7].
- **RCD** needs a Copilot license and SAM and can take more than a week on very large sites [8].
- **Restricted SharePoint Search**: no new enablement since July 31, 2026 [9].
- **DLP for sensitive information in prompts** is in preview [11].
- **Fabric data agents** need paid F2 or P1 capacity, run read queries only, accept up to five sources, and support example queries only for lakehouses, warehouses and KQL databases [2][3]. Their answers can leave Fabric's compliance boundary when used in Copilot [2].
- **Licensing pages change.** Check each control's prerequisites before you plan.

## FAQ

### Can Microsoft 365 Copilot see all my company's files?

No. It "only surfaces organizational data to which individual users have at least view permissions" [1]. But if a file is shared too broadly, you technically have access, and Copilot can find it.

### How do I stop Copilot from showing a SharePoint site?

Turn on Restricted Content Discovery for the site in the SharePoint admin center (**Sites** > **Active sites** > **Settings** > **Restrict content from Microsoft Copilot**) [8]. It does not change permissions, so also fix who has access.

### How do I find overshared content before a Copilot rollout?

Run the data access governance reports in the SharePoint admin center, especially "Site permissions across your organization" and "Shared with Everyone except external users", then send site access reviews to site owners [6][7].

### Is Restricted SharePoint Search still available?

It is retiring. New enablement has been blocked since July 31, 2026, and Microsoft points to Restricted Content Discovery instead [9].

### Does Copilot respect sensitivity labels?

Yes. For encrypted files, users need VIEW and EXTRACT usage rights before Copilot returns the data, and new content created from a labeled file inherits the label [10]. A DLP policy can keep labeled items out of Copilot responses [11].

### How do I connect Copilot to Power BI or Fabric data?

Create a Fabric data agent over a semantic model, warehouse or lakehouse, test it, and publish it with **Publish to Agent Store**. Users then chat with it or type `@` in Copilot to add it [2][3].

### What do I need for a Fabric data agent in Copilot?

A paid F2 or higher Fabric capacity (or P1 or higher with Fabric enabled), cross-geo processing and storing for AI turned on, read access to the data, the required user licenses, and the agent and Copilot in the same tenant [2].

## Conclusion and next steps

Copilot is as good, and as safe, as the data behind it. For structured business data, a Fabric data agent over a trusted semantic model gives people plain-language answers that respect row-level security. For everything in Microsoft 365, permissions decide what Copilot finds. Clean libraries give better answers. Clean permissions prevent the wrong ones.

Your next steps:

1. Run the team checklist above in your own main library this week.
2. Ask your admin for the "Site permissions across your organization" report and the top 20 overshared sites.
3. Test Copilot with the five sensitive questions as a normal user.
4. If your business data lives in Fabric or Power BI, pick one trusted semantic model and write ten questions with known answers.
5. Continue with [unit 11: what a Copilot agent is](https://www.m365.fm/learn/course/copilot-productivity-professional/what-is-a-copilot-agent/), or go back to [unit 9 on connectors](https://www.m365.fm/learn/course/copilot-productivity-professional/connect-your-data-to-copilot/) for data outside Microsoft 365.

For background, see the m365.fm glossary entries on [oversharing](https://www.m365.fm/entity/oversharing/), [SharePoint Advanced Management](https://www.m365.fm/entity/sharepoint-advanced-management/), [sensitivity labels](https://www.m365.fm/entity/sensitivity-labels/) and [Fabric data agents](https://www.m365.fm/entity/fabric-data-agents/), and the post [Copilot and sensitivity labels in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/copilot-and-sensitivity-labels-in-microsoft-365-a-complete-guide/). All 20 units, the final test and the certificate are on the [course page](https://www.m365.fm/learn/course/copilot-productivity-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Data, Privacy, and Security for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy (S)
2. Consume a Fabric data agent in Microsoft Copilot (last updated October 26, 2026). Microsoft Learn. https://learn.microsoft.com/fabric/data-science/data-agent-microsoft-365-copilot (S)
3. Create a Fabric data agent (last updated May 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/how-to-create-data-agent (S)
4. Best practices for improving data agent query generation (last updated August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/data-science/data-agent-configuration-best-practices (S)
5. Microsoft deployment blueprint: address oversharing (last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-blueprint-oversharing (S)
6. Data access governance reports for SharePoint sites (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/data-access-governance-reports (S)
7. Initiate site access reviews for data access governance reports (last updated July 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/site-access-review (S)
8. Restrict discovery of SharePoint sites and content (Restricted Content Discovery; last updated October 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery (S)
9. Restricted SharePoint Search (last updated July 6, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/restricted-sharepoint-search (S)
10. Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot & Microsoft 365 Copilot Chat (last updated May 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
11. Learn about the Microsoft 365 Copilot policy location (DLP; last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about (S)

# Editorial notes

- Course: Copilot Productivity Professional (`copilot-productivity-professional`), unit 10 "Business data and permissions". Videos: 2rojsAy6EnI (Copilot and Fabric data agents; "two steps" and forecasting claims put into context with [3]), 189l84VzEuQ (clutter, permissions, metadata, Power Automate).
- Boundary to unit 9: connectors to external systems only linked. Boundary to units 17 and 18: privacy, memory and agent control only linked.
- Practical guidance without a source is our recommendation and worded as such: team checklist, four-step review, test questions, both worked examples (illustrative organizations).
- Volatile: RSS retirement [9], DLP prompt preview [11], SAM inclusion [5], DAG report list and E5 limits [6], site access review limits [7], Fabric data agent prerequisites and limits [2][3].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 10 section of the big guide `how-to-use-microsoft-365-copilot.md` and the English video summaries.
- Re-verified online today: privacy quotes [1]; Fabric data agent requirements, Agent Store, @, RLS/CLS, sharing, compliance boundary, rephrasing [2]; oversharing blueprint and SAM inclusion [5]; RCD path, PowerShell, 500,000 items, selective-use warning [8]; RSS retirement and quotes [9]; Purview label inheritance, VIEW/EXTRACT, DSPM, audit [10]; DLP Copilot location and prompt preview [11]. New sources: [3] data agent creation steps and limits (5 sources, 15,000 characters, example queries not for semantic models, read-only, no causal inference), [4] configuration best practices, [6] data access governance reports (path, report list, E5 limits), [7] site access reviews (path, 100 sites, 1,000 per month, no OneDrive).
- Internal links checked in repo data: course page (3x), units 7, 9, 11, 14, 17, 18; blog posts connect-microsoft-365-copilot-to-fabric-data-agent, what-can-copilot-access-in-sharepoint, why-copilot-turns-oversharing-into-an-urgent-problem, copilot-and-sensitivity-labels-in-microsoft-365-a-complete-guide (data/sidebar_related.json); entities oversharing, sharepoint-advanced-management, sensitivity-labels, fabric-data-agents, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4000.
- No exam codes, no em dashes, no YouTube links.
- Open: [9] shows no "last updated" date in the fetched text; Fabric data agent GA/preview status is not stated on [2] or [3].

### Round A: fact check 2026-12-04

- Re-opened [2] (F2/P1 capacity, cross-geo settings, licenses, sources, Publish to Agent Store, @, RLS/CLS, compliance boundary), [5] (SAM included with the Copilot license, three pillars), [6] (path, five reports, E5 without SAM: no snapshot reports, activity reports up to 10,000 sites), [8] (license, toggle "Restrict content from Microsoft Copilot", `Set-SPOSite -RestrictContentOrgWideSearch`, 500,000 items, use selectively) and [9] (new enablement blocked from July 31, 2026; 100 sites; last updated July 6, 2026). All claims confirmed; no changes needed.
- Consistency checked with units 7 and 9 (permission quote [1], license names).
- `wc -w` H1 to end of conclusion: 4000 (unchanged).
- Open: Fabric data agent preview/GA status still not stated on [2].

### Round B: critic/SEO/expert 2026-12-04

- Added the "Updated / Reading time" line and aligned the About box with the other units ("unit 10 of 20", one sentence on the unit's scope).
- SEO: meta description 148 characters (count corrected); keyword in H1 and short answer; 7 FAQs; course page linked twice; prev unit 9 and next unit 11 (what-is-a-copilot-agent) links correct.
- No factual changes; round A corrections kept. Open from round A: Fabric data agent preview/GA status.
- `wc -w` H1 to end of conclusion: 4016.
