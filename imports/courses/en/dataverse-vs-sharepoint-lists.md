# SEO metadata

| Field | Value |
|---|---|
| Meta title | Dataverse vs SharePoint Lists: How to Choose in 2026 (51 characters) |
| Meta description | Dataverse, SharePoint lists or Dataverse for Teams? Limits, delegation, cost and the 2027 Dataverse for Teams deadline, with a decision rule. (142 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/dataverse-vs-sharepoint-lists/` |
| Main keyword | Dataverse vs SharePoint lists |
| Search intent | Decision: "Should my Power App store its data in a SharePoint list or in Dataverse, and what do I do with Dataverse for Teams now?" Audience: makers, Power Platform admins, IT leads who own a budget |
| Secondary keywords | SharePoint list vs Dataverse for Power Apps, Dataverse for Teams deprecated, Dataverse for Teams upgrade, SharePoint list delegation, list view threshold Power Apps, migrate SharePoint list to Dataverse, Power Apps from SharePoint list |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,132 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Dataverse vs SharePoint lists 2026". Page one mixes a Microsoft Power Platform blog post from February 2025, Microsoft Learn's "Compare data sources" page, and partner and community blogs (wrvishnu.com, Syskit, spguides, dev.to, Infowise).

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Compare data sources" (updated October 16, 2026) | 700 | official comparison of Lists, Dataverse for Teams and Dataverse; deprecation banner | a table without a decision rule, no cost, no migration steps |
| wrvishnu.com "SharePoint List vs Dataverse: Essential 2026 Guide" (modified May 8, 2026) | 3,800 | broad comparison, scenario table, FAQ | presents Dataverse for Teams as current without deprecation; delegation limit given as 500 to 2,000 rows (Microsoft now documents up to 10,000); no migration process; no sources |
| syskit.com "What is Microsoft Dataverse and how does it compare..." | 2,000 | covers SQL as a fourth option | written before the Dataverse for Teams deprecation |

**Gaps this article fills:** Most ranking pages still recommend Dataverse for Teams as the free middle option. It is deprecated: no new environments since November 15, 2026, and environments that are not upgraded are removed in 2027. This article gives the current three-way comparison, the exact delegation rules that make list-based apps fail at scale, a cost calculation, a decision rule, a migration plan for Dataverse for Teams and a modernization path for existing lists. Table design inside Dataverse is left to unit 5; security roles to unit 7.

---

# Dataverse vs SharePoint Lists: Which One for Your Power App in 2026?

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Use a SharePoint list when the data is simple, the security is "everyone on this site sees this list" and your users only have Microsoft 365 licenses. Use Dataverse when you need real relationships, row or column security, auditing, an API, or free-text search and complex filters over large data, and budget the premium licenses for every user [11]. Do not start anything new on Dataverse for Teams. It is deprecated, and no new environments can be created since November 15, 2026 [3].

> **Key takeaways**
> - SharePoint lists are included with Microsoft 365 and hold up to 30 million items, but the list view threshold of about 5,000 items "can't be changed" in SharePoint Online [6].
> - The real limit for apps is delegation. On a SharePoint ID column only `=` delegates, and `Not` never delegates [9]. Nondelegable formulas silently scan only the first 500 rows by default [8].
> - Dataverse needs a standalone Power Platform license for every user who runs the app [11]. Power Apps Premium lists at $20 per user per month and rises to $22 on January 1, 2027 [12][13].
> - Dataverse for Teams environments that are not upgraded are suspended on September 15, 2027 and decommissioned on October 30, 2027 [4]. Inventory them now.
> - Upgrading a Dataverse for Teams environment needs free Dataverse capacity and premium licenses for its users [3].
> - A list is not a dead end. Index it, clean up its columns, put an app on it, and set a review date for the move to Dataverse.

> **About this unit:** This is unit 6 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit helps you choose the data store for an app and plan the end of Dataverse for Teams. The previous unit covers [Dataverse data modeling](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-data-modeling/). The next unit covers [Dataverse security layers](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-security-roles/).

## The decision in one sentence

Choose the cheapest store that will still hold your data correctly and securely in two years. "Correctly" means the app sees all rows, not the first 500. "Securely" means each person sees only what they should. "Cheapest" includes licenses, capacity and the cost of migrating later.

This unit has three videos. The first compares Dataverse with SharePoint lists and is honest about cost: Dataverse makes a solution more robust "than duct tape", but it brings capacity and licensing you must plan for up front. The second presents Dataverse for Teams as "the free database inside Microsoft Teams". **That video is outdated.** Dataverse for Teams is deprecated, and the sections below explain what to do instead. The third video shows how to modernize old SharePoint lists with Power Apps and Power Automate. One date in it needs a correction, covered further down.

## The three options as of December 2026

Microsoft's own comparison page lists three data options for Power Apps: Microsoft Lists, Dataverse for Teams and Dataverse [1]. Here they are with the numbers that matter for a decision.

| | SharePoint list (Microsoft Lists) | Dataverse | Dataverse for Teams |
|---|---|---|---|
| License for app users | Microsoft 365 | Standalone Power Platform license for every user [11] | Select Microsoft 365 plans [11] |
| Size | Up to 30 million items [6]; Microsoft notes "considerations for lists > 100k" [1] | "No specified limit on rows" [1]; billed by capacity [14] | "1 million rows or 2 GB" [2] |
| View threshold | About 5,000 items, cannot be changed in SharePoint Online [6] | None of that kind | None of that kind |
| Relationships | Lookup columns | One-to-many and many-to-many (unit 5) | Relational, inside one team |
| Security | Site roles and item permissions; 5,000 unique permissions recommended, 50,000 supported [6] | Roles, business units, auditing, field-level security and more [1] (unit 7) | Owner, member, guest; one business unit; no auditing, field-level security or record sharing [1][2] |
| API access | SharePoint REST and Microsoft Graph | Yes [2] | "No" [2] |
| Webhooks, server-side sync | SharePoint webhooks | Yes [2] | No [2] |
| Package and deploy | Package and deploy lists [1] | Unlimited [1] | "Single unmanaged solution per environment" [1] |
| Status | Supported | Supported | **Deprecated** [3] |

Two notes on this table. First, "Dataverse" here means a Dataverse database in a Power Platform environment, not the "limited set of Dataverse capabilities" that Microsoft 365 licenses include for services such as Project [11]. Second, the table compares the stores, not the apps. A model-driven app always needs Dataverse; a canvas app can use either. Unit 3 explains that choice: [canvas or model-driven](https://www.m365.fm/learn/course/power-platform-advanced/canvas-vs-model-driven-apps/).

## Where SharePoint lists really break: delegation

The list view threshold is the famous limit. For Power Apps, the more dangerous one is delegation, because it fails silently.

A canvas app sends a query to the data source when the query is delegable. When it is not, "Power Apps gets the first 500 records from the data source and then runs the actions in the query" [8]. You can raise that data row limit "to a maximum of 10,000 records" [8]. Microsoft's example: if a nondelegable `Filter` runs over a million records, "only the first 500 records are scanned. If the record you want is record 501 or 500,001, Filter doesn't find or return it" [8]. And "a user might think a partial answer is the complete answer" [8].

Dataverse and SharePoint are both delegable sources [8]. But the SharePoint connector delegates less. From Microsoft's SharePoint delegation table [9]:

| Operation | Number | Text | Yes/No | Date | Person, Choice, Lookup |
|---|---|---|---|---|---|
| `=` | Yes | Yes | Yes | Yes | Yes (subfield rules) |
| `<`, `>`, `<=`, `>=`, `<>` | Yes | **No** | No | Yes | Yes (subfield rules) |
| `StartsWith` | n/a | Yes | n/a | n/a | Not on Choice or Lookup subfields |
| `Sort`, `SortByColumns` | Yes | Yes | Yes | Yes | **No** |
| `IsBlank` | n/a | **No** | n/a | n/a | No |

And the notes that catch experienced makers [9]:

- "**Not** won't delegate."
- "SharePoint only supports the equal ('=') operation for delegation on an ID field." So `Filter(List, ID > 1000)` does not delegate, even though ID looks like a number.
- In a Person column, "only Email and DisplayName are delegable".
- System fields such as Name, Path, ContentType and VersionNumber "don't generally delegate".
- `Filter(..., IsBlank(Col))` does not delegate, but `Filter(..., Col = Blank())` does, with a small difference for empty strings.

Notice what is missing: there is no `Search` and no `in` row for SharePoint [9]. A search box that uses `Search()` or `"abc" in Title` over a large list will only search the first 500 to 10,000 rows.

**What this means in practice:** a SharePoint list works for apps as long as every gallery filter uses `=` on simple columns, `StartsWith` on text, or ranges on numbers and dates. As soon as users need free-text search, "not equal" filters on text, or sorting by person or choice, a large list will give wrong results without an error. That is often the real trigger for Dataverse, not the row count.

Delegation in Power Fx is covered in more depth in [unit 2](https://www.m365.fm/learn/course/power-platform-advanced/power-fx-in-power-automate/). Our post [Power Apps delegation warnings on large Dataverse tables](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/) shows the fixes on the Dataverse side.

## What it costs

Lists cost nothing extra. Dataverse costs licenses and capacity. Do the math before you decide, not after.

**Licenses.** "Accessing an environment with Dataverse requires all users to have a corresponding standalone Power Platform license for each service being utilized" [11]. Power Apps Premium is $20.00 per user per month, paid yearly, as of December 2026 [12]. Microsoft announced it rises to $22.00 on January 1, 2027; the tier with a 2,000-seat minimum goes from $12 to $14 [13]. For a few occasional users, the Azure-billed pay-as-you-go option can cost less than full licenses [12].

**Capacity.** Each Power Apps Premium license adds 250 MB of database and 2 GB of file capacity to the tenant pool [11]. Extra database capacity lists at $40.00 per GB per month [12]. When the tenant goes above 100%, creating, copying and restoring environments is blocked [14].

**Worked cost example.** A facilities team wants a room booking and issue app for 120 employees.

| | SharePoint list + canvas app | Dataverse + canvas app |
|---|---|---|
| Licenses per month in 2026 | $0 extra | 120 × $20 = $2,400 |
| Licenses per month from January 2027 | $0 extra | 120 × $22 = $2,640 |
| Per year from 2027 | $0 | $31,680 |
| Capacity added to the pool | none | 120 × 250 MB = 30 GB database |

$31,680 a year is real money for a booking app. Here the list is the right answer, if the design keeps every filter delegable and the data is not sensitive. Change one fact, such as "issues include health and safety incidents with names of injured staff", and the security requirement alone can justify Dataverse.

**Look for licenses you already pay for.** Many tenants have unassigned Power Apps Premium licenses, or users with Dynamics 365 licenses that include Dataverse. Microsoft's deprecation notice for Dataverse for Teams asks admins to make sure users have the Power Platform licenses they need after an upgrade [5]. Check for unassigned licenses before you buy more.

## Dataverse for Teams: what to do now

Dataverse for Teams was the free relational middle ground. That option is closing.

Microsoft's documentation states: "Microsoft Dataverse for Teams environments are deprecated. To keep your apps, flows, agents, and data, upgrade your Dataverse for Teams environment to Dataverse before it's decommissioned" [3].

### The dates

| Date | What happens | Source |
|---|---|---|
| November 15, 2026 | New Dataverse for Teams environments can no longer be created | [3][4] |
| September 15, 2027 | Environments not upgraded are suspended; their apps, flows, agents and data are no longer available | [4][5] |
| October 30, 2027 | Environments not upgraded are decommissioned | [3][4][5] |

Plan for September 15, 2027 as the real deadline, because users lose access from that day [5].

### Three paths per environment

Microsoft's notice describes upgrading, moving solutions into an existing Dataverse environment, or no action, which leads to decommissioning [5]. In practice that gives three paths. Choose one per environment:

| Path | When it fits | Cost |
|---|---|---|
| **Upgrade to Dataverse** | The app is business-critical, uses relationships, or many people rely on it | Premium licenses for all users, and capacity equal to the environment size [3] |
| **Rebuild on SharePoint lists** | Simple app, one or two tables, small team, no sensitive data | Rebuild effort; no license cost |
| **Retire** | The app was a test, is unused, or its owner left | Export data you must keep first |

### Upgrade checklist

1. **Inventory.** In the Power Platform admin center, open the environments list and filter on type Microsoft Teams. Record the team, owner, size, apps, flows and agents per environment. Microsoft's notice describes the same filter and suggests the **Last activity** column to find environments still in use [5].
2. **Decide per environment** using the three paths above. Many environments were created by one test app.
3. **Check capacity.** "The tenant must have at least as much available capacity as the size of the Dataverse for Teams environment that's being upgraded." If not, "the upgrade operation is blocked" [3].
4. **Check licenses.** After the upgrade, "any apps running on the environment require Microsoft Power Platform (Power Apps, Power Automate) licenses to be accessed" [3]. Budget them before you announce anything.
5. **Upgrade.** "A tenant admin will be allowed to upgrade a Dataverse for Teams environment to a Dataverse database environment" [3]. The admin reviews the implications, confirms and selects **Upgrade to production** [3].
6. **Review afterwards.** Several things change at once [3]:
   - The environment's "lifecycle is no longer tied to the lifecycle of that team. If the team is deleted, the upgraded environment remains."
   - "Team owners are assigned the System Admin roles on their environment." Review that list the same day; unit 7 explains why.
   - "The consumed capacity of the upgraded Dataverse for Teams environment starts counting toward the tenant's capacity."
   - Apps can now run inside and outside Teams, and makers find them in the Power Apps portal.
7. **Move it under governance.** Add the upgraded environment to your environment groups and data policies. Unit 8 covers that: [governance at scale](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/).

**Capacity check before step 3.** Each Dataverse for Teams environment has up to 2 GB "of combined database and file storage" [3]. Ten upgraded environments can add up to 20 GB to your tenant consumption. Compare that with the free capacity shown in the admin center before you upgrade the first one.

## SharePoint list or Dataverse: a decision rule

Choose a **SharePoint list** when all of these are true:

- the data fits one or two tables, with at most a lookup between them
- everyone with access to the site may see every row (or a handful of item permissions is enough, well under the 5,000 recommended [6])
- every gallery and filter in the app can be written with delegable operators [9]
- growth stays in the thousands of rows per year, not hundreds of thousands
- users only have Microsoft 365 licenses, and buying premium licenses is not justified

Choose **Dataverse** when any of these is true:

- you need row-level or column-level security, for example salary, health or HR case data
- you need several related tables with consistent validation across apps (unit 5)
- you need auditing of who changed what [1]
- users need free-text search or complex filters over large data
- other systems integrate through an API or webhooks [2]
- you plan a model-driven app or an agent that reads and writes the data later
- the process is business-critical and needs proper ALM with solutions ([unit 19](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/))

Choose **Dataverse for Teams**: never for new work [3].

**One budget step teams skip:** before you choose, list the premium connectors and features the app really needs. If the answer is "none, and the data is simple", a list plus a canvas app is enough. If the answer includes "Dataverse" anyway because of security, the license question is already decided.

**A middle path for existing data.** If the data must stay in SharePoint but a Dataverse app needs to see it, a virtual table can expose a SharePoint list inside Dataverse. SharePoint is one of the listed virtual connector providers [15]. It still needs a Power Apps or Dynamics 365 license; "Microsoft 365 or Teams licenses can't be used to create virtual tables" [15]. Use it as a bridge, not as a way to save licenses.

## Modernizing old SharePoint lists

The third video starts from a familiar picture: SharePoint sites that still feel like 2013, with workflows stuck in dark corners. It shows how to put a Power App on an existing list and replace old workflows with Power Automate.

**Correction to the video:** it says SharePoint 2013 workflows were turned off for new tenants on April 6, 2024. Our [retirement article](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-2013-workflows-retirement/) gives April 2, 2024 for new tenants and April 2, 2026 for the full retirement in existing tenants. If an old approval still "works" in someone's mind, check it. It stopped in April 2026.

### Steps for a list that becomes an app

1. **Index the columns you filter on.** "You can add indexes on up to 20 columns on a list or library" [7]. Do it early: "it's possible you may be blocked from creating an index for a column if the entire list exceeds the List View Threshold" [7]. Indexable types include single line of text, single-value Choice, Number, Currency, Date and Time, single-value Person, Lookup and Yes/No [7].
2. **Replace free-text status columns with Choice columns.** Apps and flows can then filter with `=`, which delegates [9].
3. **Generate the app.** In the list, select **Integrate** > **Power Apps** > **Create an app**, or in Power Apps choose **Start with data** > **SharePoint** [10]. Edits in the app update the list, and the list stays available in both Lists and SharePoint [10].
4. **Rewrite the main screen for delegation.** Microsoft warns that in generated apps, "generated counts and collection-backed results don't guarantee that every record in a large list is loaded" [10]. Replace counts over collections and any `Search()` or `in` filter with delegable patterns.
5. **Test with real volume.** Microsoft also advises: "Don't treat a notification alone as proof that a data operation succeeded" [10]. Test with more rows than the data row limit, not with ten sample items.
6. **Rebuild old workflows as cloud flows** with error handling and alerts ([unit 9](https://www.m365.fm/learn/course/power-platform-advanced/power-automate-error-handling/)).
7. **Set a review date.** If the list needs row-level security, passes about 100,000 items [1], or the app needs nondelegable search, plan the move to Dataverse.

Note that a generated canvas app "isn't the same as a customized list form hosted inside SharePoint" [10]. If users only need a better form on the list itself, customize the list form instead of building a standalone app.

### Moving a list to Dataverse later

When the review date comes, the move is a project, not a click:

1. Model the tables in Dataverse first, in a solution, with keys and relationships (unit 5).
2. Import the data. Dataverse supports one-time Excel and CSV imports and Power Query for bringing data in [16]. Map SharePoint lookups to Dataverse lookups through an alternate key on the old list ID.
3. Repoint the canvas app to the Dataverse table and fix formulas. Column names and types differ, especially Person and Choice columns.
4. Rebuild flows on the Dataverse connector.
5. Run both in parallel for a short period, then make the list read-only.

(The step order is our recommendation; the import options come from [16].)

## Worked example: three apps, three answers

An operations department in a 600-person company has three Power Apps, all built in 2023.

**App A: equipment loan list.** A SharePoint list with 3,800 items, one table, a canvas app with a search box using `Search()`. All 90 users may see all loans.
*Answer: stay on SharePoint, fix the app.* Add indexes on Status and Due Date, replace `Search()` with `StartsWith` on the equipment name, set a review date. No license cost.

**App B: incident register in Dataverse for Teams.** Three related tables (incident, person involved, corrective action), 1.1 GB, used by 40 people in one team. Contains names and injury descriptions.
*Answer: upgrade to Dataverse.* The data is relational and sensitive, so a rebuild on lists would lose both structure and security. The admin confirms 1.1 GB of free capacity, assigns 40 Power Apps Premium licenses (40 × $22 = $880 per month from January 2027 [13]), upgrades, then reviews the System Admin role list and adds a security role that hides injury details from most users (unit 7).

**App C: team lunch poll in Dataverse for Teams.** 200 rows, last used 14 months ago, owner left the company.
*Answer: retire.* Export the rows to Excel for the record, then let it go. No upgrade, no license.

The department finishes all three decisions in one afternoon, more than nine months before the September 15, 2027 deadline [4].

## Common mistakes

1. **Starting a new app on Dataverse for Teams** because an old video says it is free. No new environments can be created since November 15, 2026 [3].
2. **Trusting the row count instead of delegation.** A 3,000-row list breaks the moment a formula is nondelegable and the row limit is 500 [8].
3. **Raising the data row limit to 10,000 and calling it fixed.** That delays the problem and slows the app.
4. **Using `ID > x` or `Not(...)` in SharePoint filters.** Neither delegates [9].
5. **Upgrading Dataverse for Teams without a license budget.** The app stops working for unlicensed users after the upgrade [3].
6. **Forgetting the new System Admins.** Every team owner becomes System Admin of the upgraded environment [3].
7. **Choosing Dataverse for a simple tracker** and paying premium licenses for data that has no security or relational need.
8. **Choosing a list for HR or health data** and relying on item permissions that do not scale beyond the recommended 5,000 [6].

## Limits and licensing (as of December 2026)

- SharePoint lists: up to 30 million items; list view threshold about 5,000, fixed in SharePoint Online; 50,000 unique permissions supported, 5,000 recommended [6]; indexes on up to 20 columns [7].
- Canvas apps: data row limit 500 by default, up to 10,000 [8].
- Dataverse for Teams: 2 GB per environment ("1 million rows or 2 GB") [2][3]; no new environments since November 15, 2026; suspended September 15, 2027; decommissioned October 30, 2027 [4].
- Dataverse: standalone license for every user [11]; Power Apps Premium $20.00 per user per month, $22.00 from January 1, 2027 [12][13]; extra database capacity $40.00 per GB per month [12].
- Virtual tables over SharePoint need a Power Apps or Dynamics 365 license [15].

## FAQ

### Should I use a SharePoint list or Dataverse for Power Apps?

Use a SharePoint list for simple, non-sensitive data in one or two tables when every filter in the app can be delegated and users only have Microsoft 365 licenses. Use Dataverse when you need relationships, row or column security, auditing, an API or large data with search [1][9][11].

### Is Dataverse for Teams being retired?

Yes. It is deprecated. New environments cannot be created since November 15, 2026. Environments that are not upgraded are suspended on September 15, 2027 and decommissioned on October 30, 2027 [3][4].

### How do I upgrade Dataverse for Teams to Dataverse?

A tenant admin selects **Upgrade to production** on the environment in the Power Platform admin center. The tenant needs free capacity at least as large as the environment, and app users need Power Apps or Power Automate licenses afterwards [3].

### How many items can a SharePoint list have in Power Apps?

A list can hold up to 30 million items [6]. A canvas app can work with all of them only through delegable queries. Nondelegable queries process the first 500 rows by default, or up to 10,000 if you raise the limit [8].

### Why does my Power Apps filter on a SharePoint list miss records?

The formula is probably nondelegable. Common causes are `Not`, `<>` on text, `IsBlank`, `Search`, `in` and comparisons on the ID column, which delegates only `=` [9]. Power Apps then filters only the first rows [8].

### Is Dataverse included in Microsoft 365?

Only a limited set of Dataverse capabilities for specific Microsoft 365 services. To run apps or flows on Dataverse, every user needs a standalone Power Apps, Power Automate or Copilot Studio license [11].

### Can I use SharePoint list data in Dataverse without moving it?

Yes, with a virtual table that uses the SharePoint virtual connector provider. You need a Power Apps or Dynamics 365 license to create it [15].

## Conclusion and next steps

The choice between Dataverse and SharePoint lists is a choice about correctness, security and cost, in that order. Lists are free and fine for simple data, as long as every app query delegates. Dataverse costs premium licenses, and pays for them when the data is relational, sensitive, large or shared with other systems. Dataverse for Teams is no longer an option for new work, and every existing environment needs a decision well before September 15, 2027.

Next steps:

1. Run the Dataverse for Teams inventory in the Power Platform admin center this month and decide upgrade, rebuild or retire per environment.
2. Check your largest list-based apps for nondelegable formulas (the blue underline and yellow warning [8]).
3. Calculate license cost with the 2027 price before the next app goes into Dataverse.
4. If you chose Dataverse, model it properly with [unit 5](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-data-modeling/) and secure it with [unit 7](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-security-roles/).

For more on lists themselves, see [Microsoft Lists tips: views, formatting, rules and limits](https://www.m365.fm/community/u/mirko-p/blog/microsoft-lists-tips-views-rules-and-limits/) and [Turn SharePoint lists into apps and dashboards with Copilot](https://www.m365.fm/community/u/mirko-p/blog/turn-sharepoint-lists-into-apps-and-dashboards-with-copilot/). Term pages: [Dataverse](https://www.m365.fm/entity/dataverse/), [Microsoft Lists](https://www.m365.fm/entity/microsoft-lists/), [Dataverse for Teams](https://www.m365.fm/entity/dataverse-for-teams/) and [Delegation in Power Apps](https://www.m365.fm/entity/power-apps-delegation/). All units are on the [Power Platform Advanced course page](https://www.m365.fm/learn/course/power-platform-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Compare data sources: Lists, Dataverse for Teams and Dataverse (last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/teams/compare-data-sources (S)
2. Dataverse for Teams vs. Dataverse (last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/teams/data-platform-compare (S)
3. About the Microsoft Dataverse for Teams environment (last updated October 6, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/about-teams-environment (S)
4. Environments overview (last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/environments-overview (S)
5. Important changes (deprecations) coming in Power Platform: Microsoft Dataverse for Teams environments deprecation (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/important-changes-coming (S)
6. Manage large lists and libraries. Microsoft Support. https://support.microsoft.com/en-us/office/manage-large-lists-and-libraries-b8588dae-9387-48c2-9248-c24122f07c59 (S)
7. Add an index to a list or library column. Microsoft Support. https://support.microsoft.com/en-US/SharePoint/data-and-lists/add-an-index-to-a-list-or-library-column (S)
8. Understand delegation in a canvas app (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview (S)
9. Connect to SharePoint from a canvas app: delegable functions and operations (last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-sharepoint-online (S)
10. Create a canvas app with data from Microsoft Lists (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/app-from-sharepoint (S)
11. Power Platform licensing FAQs (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S)
12. Power Apps pricing. Microsoft. https://www.microsoft.com/power-platform/products/power-apps/pricing (S)
13. Power Apps Premium price update (announced September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
14. Dataverse capacity-based storage details (last updated November 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage (S)
15. Create virtual tables using virtual connector providers (last updated May 7, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/data-platform/create-virtual-tables-using-connectors (S)
16. What is Microsoft Dataverse? (last updated March 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-intro (S)

Competitor pages read for the analysis (not cited in the article): https://www.wrvishnu.com/sharepoint-list-vs-dataverse/ (S).

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 6 "Dataverse, lists or Dataverse for Teams?". Videos: -DC-SA3zwpg (Dataverse vs lists; German transcript read, "robuster als Klebeband" quoted in English), o1E63onmhT4 ("The Free Database Inside Microsoft Teams"; no transcript or summary in our data; flagged as outdated because of the deprecation [3]), PQDkCxtVd1c (SharePoint modernization; German transcript gives April 6, 2024 and April 2026 for 2013 workflows; corrected to April 2, 2024 and April 2, 2026 per our published blog post `sharepoint-2013-workflows-retirement`).
- Boundary: Dataverse table design only pointed to unit 5; security roles to unit 7; governance to unit 8; error handling to unit 9; ALM to unit 19. Beginner topics (what is Dataverse, Dataverse for Teams alternatives, app from a list) belong to the sister course Power Platform Foundations and are not linked (not live yet).
- Dates: [3] gives only November 15, 2026 and October 30, 2027. [4] and [5] give all three dates and say "suspended" on September 15, 2027. Message Center post MC1515294 (read only through a third-party mirror in round 1) was replaced by the Microsoft Learn page [5] in round A.
- Our recommendations without a Microsoft source: decision rule, cost example, the three-app worked example (illustrative), the list-to-Dataverse migration order, "plan for September 15, 2027 as the deadline". Paths: **Integrate > Power Apps > Create an app** now confirmed by [10]; "filter on type Microsoft Teams" and the **Last activity** column from [5].
- Example arithmetic: 120 × $20 = $2,400; 120 × $22 = $2,640; × 12 = $31,680; 120 × 250 MB = 30 GB; 40 × $22 = $880.
- Volatile: Dataverse for Teams dates [3][4][5], prices [12][13], delegation table [9], virtual table providers [15]. Recheck monthly until October 2027.
- [5] names upgrade, export into an existing Dataverse environment, or no action. "Rebuild on SharePoint lists" and "Retire" are our framing.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 6 section of `microsoft-power-platform-guide.md`, the German transcripts of -DC-SA3zwpg and PQDkCxtVd1c, and 16 sources opened today.
- New compared to the big guide: September 15, 2027 confirmed in [4] and [5] (not in [3]); upgrade path wording [3]; three paths per environment [5]; SharePoint delegation table [9]; data row limit up to 10,000 [8]; indexing limits [7]; app generation notes [10]; virtual tables over SharePoint [15]; "considerations for lists > 100k" [1].
- Internal links checked in repo data: course page (3x), units 2, 3, 5, 7, 8, 9, 19; blog posts `sharepoint-2013-workflows-retirement`, `fix-power-apps-delegation-warnings-large-dataverse-tables`, `microsoft-lists-tips-views-rules-and-limits`, `turn-sharepoint-lists-into-apps-and-dashboards-with-copilot` (all approved, publish: true); entities dataverse, microsoft-lists, dataverse-for-teams, power-apps-delegation, mirko-peters.
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,091.

### Round A: fact check 2026-12-04

- Re-verified: Dataverse for Teams dates and upgrade wording [3][4], comparison tables [1][2], delegation 500/10,000 [8], SharePoint delegation table and notes [9], list limits [6], app generation quotes [10], prices [12][13], license FAQ [11]. All correct.
- Replaced the third-party Message Center mirror (MC1515294) with Microsoft Learn "Important changes coming" [5], which confirms November 15, 2026, September 15, 2027 (suspended, apps and data no longer available) and October 30, 2027. Removed the unverifiable "recoverable deletion", "cannot be recovered" and unassigned-license claims; three paths now marked as our framing; one capacity quote corrected to the page wording [3].
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,121.

### Round B: critic/SEO/expert 2026-12-04

- Short answer: replaced "more than a few thousand rows a year" (contradicted the 30 million item limit and the decision rule) with free-text search and complex filters over large data.
- Expert: added the Azure-billed pay-as-you-go option as a cheaper route for occasional users [12]. Delegation table re-checked against [9], including the subfield rule for complex columns.
- SEO: meta title 51 and description 142 characters; keyword in H1, intro, decision-rule H2; 7 FAQ; course page 2x; prev (unit 5) and next (unit 7) links correct.
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,132.
