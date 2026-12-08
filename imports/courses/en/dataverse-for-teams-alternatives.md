# SEO metadata

| Field | Value |
|---|---|
| Meta title | Dataverse for Teams Alternatives: Lists or Dataverse? (2026) (60 characters) |
| Meta description | Dataverse for Teams is deprecated. Compare Microsoft Lists and Dataverse, bring apps into Teams another way and plan your existing apps. (136 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/dataverse-for-teams-alternatives/` |
| Main keyword | Dataverse for Teams alternatives |
| Search intent | Informational and decision: "Dataverse for Teams is going away. Where should my team's app data live now, and what do I do with the app I already built?" Audience: team leads, business users and first-time makers who built or planned an app inside Teams |
| Secondary keywords | Dataverse for Teams deprecated, Dataverse for Teams retirement, Microsoft Lists vs Dataverse, Microsoft Lists in Teams, add Power Apps app to Teams, upgrade Dataverse for Teams, free database in Teams, where to store data for Power Apps |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4401 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Dataverse for Teams alternatives deprecated 2026". The first page holds Microsoft Learn (the deprecation notice in "Important changes coming", the Dataverse for Teams vs Dataverse comparison, a training module), a Message Center mirror of MC1515294, partner blogs (Forward Forever: "Dataverse for Teams is going away, how should you replace it", 2toLead on Power Platform retirement deadlines, HubSite 365), LinkedIn posts and our own glossary entry. Titles and snippets were reviewed; the Microsoft pages were read in full.

| Page type | Strengths | Gaps |
|---|---|---|
| Microsoft Learn deprecation notice and admin pages | exact dates, upgrade requirements, admin steps | written for admins; no help for a maker choosing where new data should live |
| Microsoft Learn comparison pages | feature tables for Lists, Dataverse for Teams and Dataverse | still describe Dataverse for Teams as an option next to the others; no decision for beginners |
| Partner blogs and retirement roundups | short timeline, call to action | mostly "upgrade or lose it"; little on Microsoft Lists as the free alternative; no cost example |
| Message Center mirrors, LinkedIn posts | fast news | no steps, no context |

**Gaps this article fills:** Most results tell admins how to upgrade. Few answer the beginner's question: "I wanted the free database inside Teams. What do I use now?" This article explains the two real alternatives (Microsoft Lists and Dataverse) in plain language, shows how to put an app into Teams without Dataverse for Teams, gives a five-question decision guide, two worked examples with license math at the 2027 price, and the maker's part of the cleanup. Dataverse table design stays in unit 6, building apps on lists in unit 8 and security roles in unit 9; they are only linked.

---

# Dataverse for Teams Alternatives: Microsoft Lists or Dataverse?

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Dataverse for Teams is deprecated: no new environments since November 15, 2026, and environments that are not upgraded stop working on September 15, 2027 [1]. For new work there are two real alternatives: Microsoft Lists when the data is simple and your users only have Microsoft 365 licenses, and Dataverse when you need related tables, finer security or more scale, with a premium license for every user [1][6]. Either way, you can still put the finished app into Teams [7].

> **Key takeaways**
> - Dataverse for Teams was a free, limited database inside one team: about 1 million rows or 2 GB, owner, member and guest roles, no API access [3][4].
> - The three dates to remember: creation ended November 15, 2026; environments that are not upgraded are suspended on September 15, 2027 and decommissioned on October 30, 2027 [1].
> - Microsoft Lists is the free alternative. A list holds up to 30 million rows, and Microsoft notes extra considerations above 100,000 [3]. Apps on lists run with Microsoft 365 licenses [6].
> - Dataverse is the powerful alternative. Every user of a Dataverse app needs a standalone Power Platform license [6]. Power Apps Premium lists at $20 per user per month and rises to $22 on January 1, 2027 [9][10].
> - "Inside Teams" is not a data decision anymore. Build the app on a list or in a Dataverse environment, then use **Add to Teams** [7].
> - If you already built something in Dataverse for Teams, tell your admin now. Upgrading needs capacity and licenses, so it takes planning [1][2].

> **About this unit:** This is unit 7 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. This unit helps you decide where your data lives. The previous unit explains [Dataverse for beginners](https://www.m365.fm/learn/course/power-platform-foundations/what-is-dataverse/). The next unit shows how to [turn a SharePoint list into an app](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharepoint-list/).

## Why this decision matters more than the app

Every Power App stores its data somewhere. Beginners often pick that place by accident. They open the tool they know, click "create" and only later find out what the choice means for licenses, security and growth.

Changing the data store later is the expensive part. Screens and formulas can be rebuilt in an afternoon. Moving thousands of rows, keeping their links intact and retraining people takes weeks. So the first question for any new app is not "what should it look like?" but "where does the data live, and who pays for it?"

Until recently, beginners in Teams had a tempting third answer. That answer is now closing, and this unit is about what replaces it.

This unit has three videos. The first compares Dataverse with SharePoint lists and is open about cost: Dataverse makes a solution sturdier, but you pay for licenses and capacity up front. The second presents Dataverse for Teams as "the free database inside Microsoft Teams". **That video is outdated.** The product it shows is deprecated, and you should not start anything new on it [1]. Watch it for background only. The third video is a tutorial for Microsoft Lists, the tool most teams should look at first.

## What Dataverse for Teams was

Dataverse for Teams was a built-in, low-code data platform for Microsoft Teams [5]. When someone in a team built their first app, flow or agent with the Power Apps app inside Teams, the platform quietly created an environment for that team [2]. That environment held real tables with relationships, like a small database.

Its selling points were simple. It came with most existing Teams licenses. It gave each team 2 GB of storage and up to about 1 million rows. Security followed Teams: owners, members and guests [5]. A tenant could have 5 of these environments, plus 1 more for every 20 licensed users [5].

It also had clear limits:

- **One team, one environment.** The environment's lifecycle was tied to the team. Delete the team and the environment went with it [4].
- **No API access.** Only apps, agents and flows inside the Teams client could reach the data [2][4].
- **Simple security.** One business unit, no auditing, no field-level security and no record sharing [4].
- **Canvas apps only.** No model-driven apps [4].
- **Mostly inside Teams.** Using it outside Teams required an upgrade to Dataverse [6].

Microsoft explains the deprecation with those limits. Dataverse for Teams "provides a subset of Microsoft Dataverse capabilities". It limits each environment to 2 GB, gives no direct API access and does not support custom connectors, desktop flows or AI Builder. Consolidating on Dataverse gives "one data platform with the full set of capabilities" [1].

## The deprecation timeline

Here are the dates from Microsoft's notice [1]:

| Phase | Date | What happens |
|---|---|---|
| Creation ends | November 15, 2026 | You cannot create new Dataverse for Teams environments, including by building a first app or agent in a team or installing an app from the Teams app catalog |
| Suspended | September 15, 2027 | Environments that are not upgraded are suspended. Their apps, flows, agents and data are no longer available |
| Decommissioned | October 30, 2027 | Environments that are not upgraded are decommissioned |

Three things are **not** affected [1]:

- environments that were upgraded to Dataverse before October 30, 2027
- the team itself and its channels, chats, SharePoint site and files
- apps, flows and agents that live in normal Dataverse environments and were added to Teams

That last point is the key for beginners. Teams is still a fine place to *use* apps. It is only no longer a place to *store* app data on its own.

For you as a maker, Microsoft's advice is short: ask your admin to upgrade any Dataverse for Teams environment you still use, and build new apps, flows and agents in a Dataverse environment, then add them to Teams [1]. This unit adds one more option for small, simple apps: Microsoft Lists.

## Dataverse for Teams alternatives at a glance

Microsoft's comparison page still lists three data options for Power Apps [3]. With Dataverse for Teams out of the picture for new work, two remain. Here they are side by side, in beginner terms.

| Question | Microsoft Lists | Dataverse |
|---|---|---|
| What is it? | A list in Microsoft 365, stored in a SharePoint site, with columns, rows, views and files | The Power Platform's database: tables, relationships, business rules and role-based security |
| License for app users | Microsoft 365 is enough for apps with standard connectors [6] | A standalone Power Platform license for every user [6] |
| How much data? | Up to 30 million rows; Microsoft notes considerations above 100,000 [3] | No specified row limit; you pay for capacity [3] |
| Data types | 15 [3] | 24, plus file, image, log and search features [3] |
| Relationships | Lookup columns between lists | Real relational tables [3] |
| Who sees what? | Site roles such as owners, members and visitors, plus customizable permissions [3] | Roles, business units, auditing, field-level and hierarchical security [3] |
| Where can people use it? | Lists, Teams and custom code [3] | Teams, Power Apps, Power Pages, Dynamics 365 and custom code [3] |
| Extra capabilities | Calculations and rollups [3] | Business rules, workflows, mobile offline, calculations and rollups [3] |
| App types | Canvas apps | Canvas and model-driven apps [4] |

A short way to remember it: **Lists is a well-organized table that everyone in the team can see. Dataverse is a database with rules about who may see and change each part.**

Excel files in OneDrive or SharePoint also appear in many beginner apps. They work for a personal prototype, but they are not a shared data store for a team app. Treat Excel as an import source, not as a home for live data. Microsoft's comparison lists "Create from/Export to Excel" as the way data moves into and out of Lists [3].

## Microsoft Lists: the free default

For most small team apps, Microsoft Lists is the right first stop. It comes with Microsoft 365, it lives in a SharePoint site that your team already has, and you can open the same list in the Lists app, in SharePoint and in Teams [3][8].

The third video in this unit is a Lists tutorial with a clear message: stop running team processes in messy spreadsheets. A list gives each column a fixed type, so a date stays a date and a status stays one of a few allowed values.

### What makes a list better than a spreadsheet

- **Typed columns.** Lists supports 15 data types, such as text, number, date, choice, person, lookup and yes/no [3]. Wrong input is blocked at the source.
- **One shared copy.** Everyone works on the same rows. No "final_v3.xlsx" on someone's desktop.
- **Calculations.** Lists supports calculated columns and rollups [3].
- **Permissions you already know.** A list uses the site's roles: owners, members, visitors and more, and you can customize permissions [3].
- **Easy exits.** You can create a list from Excel and export it back to Excel [3].

### How a list ends up in Teams

A team's SharePoint site is where its lists live. When you create or open a list in SharePoint, you are taken to Microsoft Lists, and the list stays available in both places [8]. Microsoft lists Teams as one of the clients for Lists [3]. In practice you add the list as a tab in a Teams channel, so the team sees it next to the conversation. Our guide [using lists in Teams](https://www.m365.fm/community/u/mirko-p/blog/using-lists-in-teams-a-complete-guide-for-better-collaboration/) walks through it.

Two small limits are worth knowing. Guests in a team can work with lists but cannot create or delete one [3]. And you cannot create or pin lists in the Power Apps mobile app [3].

### When a list is enough for an app

A list works well as the data behind a canvas app when:

- the data fits in one or two lists, joined by at most a lookup column
- everyone with access to the site may see every row
- the app's searches and filters can be handed to SharePoint to run (the next section explains why that matters)
- your users only have Microsoft 365 licenses, and paying for premium licenses is not justified

Unit 8 shows the steps: [Power Apps on a SharePoint list](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharepoint-list/).

### The one technical trap beginners should know

Canvas apps try to hand filters to the data source. This is called *delegation*. When a formula cannot be delegated, Power Apps works only on the first 500 rows by default, at most 10,000, and silently misses the rest [11]. SharePoint delegates fewer formulas than Dataverse [12]. If the app needs free-text search across thousands of rows, plan for Dataverse early, or design the app around filters SharePoint can handle. Unit 8 lists the SharePoint rules.

## Dataverse: when you need more than a list

Dataverse is not just a bigger list. It is a different kind of store. It keeps the data plus the rules about it: relationships between tables, validation, security and auditing [3][4]. Unit 6 explained the basics in [Dataverse for beginners](https://www.m365.fm/learn/course/power-platform-foundations/what-is-dataverse/).

### Signs you need Dataverse

Pick Dataverse when any of these is true:

- **Several related tables.** An order has order lines, a project has tasks and risks, an inspection has findings and photos. Lookups between lists get fragile fast.
- **People must see different rows or fields.** Salary, health, HR cases or customer contracts. Dataverse offers roles, business units, field-level and hierarchical security [3]. Unit 9 covers [who sees which data](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/).
- **You need an audit trail.** Dataverse has auditing and activity logging [4].
- **Other systems connect to the data.** Dataverse has an API, webhooks and SQL access for reporting tools [3][4].
- **You want a model-driven app or offline mobile use.** Both need Dataverse [3][4].

### What Dataverse costs

This is where beginners get surprised. "Accessing an environment with Dataverse requires all users to have a corresponding standalone Power Platform license for each service being utilized" [6]. Microsoft 365 includes only "a limited set of Dataverse capabilities" for services such as Project, not for your own apps [6].

As of December 2026, Power Apps Premium lists at **$20.00 per user per month**, paid yearly [9]. Microsoft announced that it rises to **$22.00 on January 1, 2027**, and the plan with a 2,000-seat minimum goes from $12 to $14 [10]. Each Power Apps Premium license also adds 250 MB of database and 2 GB of file capacity to your tenant. Extra database capacity lists at $40.00 per GB per month [9].

So a 25-person team app on Dataverse costs 25 × $22 = $550 per month from January 2027, or $6,600 per year at list price [10]. Some users may already have licenses through Dynamics 365 or an earlier purchase. Ask your admin before you assume new spend.

## A five-question decision guide

Answer these questions in order. Stop at the first "yes" that points to Dataverse.

| # | Question | If yes | If no |
|---|---|---|---|
| 1 | Must some people be blocked from some rows or fields? | Dataverse | next question |
| 2 | Do you need three or more related tables, or many lookups? | Dataverse | next question |
| 3 | Do you need an audit trail, an API, offline use or a model-driven app? | Dataverse | next question |
| 4 | Will users search free text across thousands of rows? | Dataverse, or redesign the search | next question |
| 5 | Is a premium license for every user approved? | either works; choose by need | Microsoft Lists |

Notice that "the app should run in Teams" is not on the list. Both options can run there [7]. And "Dataverse for Teams" is not an answer anymore for new work [1].

If you are unsure after question 5, start with a list and set a review date. A list that stays small and simple never needs to move. A list that grows into question 1 or 2 should move to Dataverse before it holds years of data.

## Putting your app into Teams without Dataverse for Teams

Many people liked Dataverse for Teams because the app lived right in the team. You keep that experience with any canvas app, whether it runs on a list or on Dataverse.

### Steps to add a canvas app to Teams

1. Build and publish the app in Power Apps (make.powerapps.com).
2. Go to **Apps**, select **More actions (...)** next to the app, then select **Add to Teams** [7].
3. Optional: add a description with **Edit details**, or more details under **Advanced settings** [7].
4. Select **Add to Teams** and open Teams when asked [7].
5. Select **Add**, or choose **Add to team** or **Add to chat** to put it in a specific place [7].

You can also start from the web player: play the app and use the **Add to Teams** button in the top-right corner [7].

### What can block you

- **Custom app policies.** Your organization must allow uploading custom apps. If **Add to Teams** fails, ask your Teams admin [7].
- **Shared Power Apps.** For the web player route, the organization must allow interaction with custom apps and shared Power Apps [7].
- **Licenses.** You need a valid Power Apps license to embed an app [7]. If the app uses Dataverse, every user needs the premium license described above [6].

Sharing still matters. Adding the app to a team does not give people access to the data. For a list, people need access to the SharePoint site. For Dataverse, they need a security role (unit 9).

## If you already built something in Dataverse for Teams

Maybe you followed the outdated video, or a colleague did, and an app now runs inside a team. Here is the maker's part of the work. The admin's part is in the same notice from Microsoft [1].

### Step 1: Find out if you are affected

If your team has an app or agent that you built with the Power Apps or Copilot Studio app inside Teams before November 2026, it most likely runs on Dataverse for Teams. Admins can see all of them in the Power Platform admin center under **Manage** > **Environments**, filtered by type **Microsoft Teams**, with a **Last activity** column that shows which are still used [1]. Ask your admin for that list.

### Step 2: Decide what the app is worth

Be honest about each app. Microsoft describes three outcomes: upgrade the environment, move its solution into an existing Dataverse environment, or do nothing and let it be decommissioned [1].

| Situation | Good choice |
|---|---|
| Business-critical, related tables, sensitive data | Ask the admin to **upgrade** to Dataverse [1][2] |
| Your company already has a Dataverse environment for this kind of work | **Export the solution** from Teams and import it there [1] |
| Simple app, one table, nothing sensitive, no premium licenses planned | Rebuild on **Microsoft Lists** (our suggestion) and retire the old one |
| Test app, unused, owner left | Export any rows you must keep, then **let it go** [1] |

### Step 3: Know what the upgrade needs

An upgrade is not just a button. Two conditions apply [1][2]:

- **Capacity.** The tenant needs at least as much free Dataverse capacity as the environment's size. If it does not, "the upgrade operation is blocked" [2].
- **Licenses.** After the upgrade, users need Power Apps, Power Automate or Copilot Studio licenses to use the apps, flows and agents [1].

Only a tenant admin, such as a Power Platform admin, can run the upgrade, with **Upgrade to production** in the admin center [1][2].

### Step 4: Know what changes after an upgrade

After an upgrade [1][2]:

- Apps can run inside and outside Teams.
- You find and edit your apps and flows in Power Apps and Power Automate, not in the Teams app.
- The environment no longer depends on the team. If the team is deleted, the environment stays.
- Team owners become System Administrators of the environment. That is a lot of power; your admin should review it.
- The environment's storage now counts against the tenant's Dataverse capacity.

### Step 5: Do not wait for the last month

Users lose access on September 15, 2027, not on the decommission date [1]. Licenses take time to approve. Rebuilds take time to test. Treat summer 2027 as too late.

## Worked example 1: the onboarding checklist

**The situation.** A 30-person sales team wants a new-hire onboarding tracker. Each new person gets about 20 tasks: laptop, accounts, training sessions, first customer visit. The team lead wanted to build it in Dataverse for Teams, as the second video shows. That option is gone.

**Walking through the guide.**

1. Must some people be blocked from rows? No. Everyone in the team may see onboarding progress.
2. Three or more related tables? No. One list of tasks, with a person column for the new hire and a choice column for status.
3. Audit, API, offline, model-driven? No.
4. Free-text search across thousands of rows? No. About 400 rows per year, filtered by new hire.
5. Premium licenses approved? No.

**Result: Microsoft Lists.** The team lead creates a list in the team's SharePoint site, adds it as a tab in the team's channel and, a week later, builds a simple canvas app on it with the steps from unit 8. The app filters with `=` on the person's email, which SharePoint can delegate [12]. Cost: no extra licenses.

## Worked example 2: the site inspection app

**The situation.** A facilities team of 25 runs an inspection app in Dataverse for Teams. It has three related tables (sites, inspections, findings), photos, and notes about injuries. About 900 MB of data. It must keep working after 2027.

**Walking through the guide.**

1. Blocked rows or fields? Yes. Injury notes must be visible only to the safety lead.

**Result: Dataverse.** Rebuilding on lists would lose the relationships and could not protect the injury notes. The team lead asks the admin to upgrade. The admin checks that the tenant has at least 900 MB of free Dataverse capacity [2] and confirms 25 Power Apps Premium licenses: 25 × $22 = $550 per month from January 2027 [10]. After the upgrade, the admin reviews who received the System Administrator role [1] and adds a security role that hides injury notes from most users (unit 9).

**What the two examples teach.** The data decided both outcomes, not the team's wish to work in Teams. Both apps end up inside Teams anyway.

## Common mistakes

1. **Following an old tutorial.** Videos and blog posts from 2021 to 2025 call Dataverse for Teams "the free database in Teams". New environments cannot be created since November 15, 2026 [1].
2. **Confusing "in Teams" with "on Dataverse for Teams".** Any canvas app can be added to Teams [7]. The data store is a separate choice.
3. **Choosing Dataverse for a simple tracker.** Paying $22 per user per month from 2027 [10] for data that has no security or relational needs.
4. **Choosing a list for sensitive data.** Site permissions are not row-level security. HR, health and salary data belong in Dataverse [3].
5. **Ignoring delegation warnings.** A list app that looks fine with 50 test rows can hide records at 600 [11].
6. **Using Excel as the shared store.** Fine for a prototype, fragile for a team. Import it into a list instead [3].
7. **Waiting for the decommission date.** Users lose access on September 15, 2027 [1].
8. **Upgrading without a license plan.** After the upgrade, unlicensed users cannot open the apps [1][2].

## Limits and licensing (as of December 2026)

- **Dataverse for Teams:** deprecated. No new environments since November 15, 2026; environments not upgraded are suspended on September 15, 2027 and decommissioned on October 30, 2027 [1]. Existing ones hold about 1 million rows or 2 GB [4].
- **Microsoft Lists:** up to 30 million rows, with considerations above 100,000 [3]; 15 data types [3]; apps on lists with standard connectors run under Microsoft 365 licenses [6].
- **Dataverse:** no specified row limit [3]; a standalone Power Platform license for every user [6]; Power Apps Premium $20.00 per user per month, $22.00 from January 1, 2027 [9][10]; each Power Apps Premium license adds 250 MB database and 2 GB file capacity; extra database capacity $40.00 per GB per month [9].
- **Canvas apps:** non-delegable queries work on the first 500 rows by default, up to 10,000 [11].
- **Add to Teams:** needs a Power Apps license and custom app uploads allowed by your Teams admin [7].

Prices are US list prices. Your contract may differ.

## FAQ

### Is Dataverse for Teams being discontinued?

Yes. It is deprecated. New environments cannot be created since November 15, 2026. Environments that are not upgraded to Dataverse are suspended on September 15, 2027 and decommissioned on October 30, 2027 [1].

### What replaces Dataverse for Teams?

Microsoft recommends building new apps, flows and agents in a Dataverse environment and adding them to Teams [1]. For simple apps without premium licenses, Microsoft Lists is the free alternative [3][6].

### Is Microsoft Lists free?

Lists is included with Microsoft 365. Canvas apps that use lists and other standard connectors run under Microsoft 365 licenses; premium, on-premises and custom connectors need a standalone license [6].

### Can I still build a Power App inside Teams?

You can build a canvas app in Power Apps and add it to a team, chat or the Teams app bar with **Add to Teams** [7]. What you can no longer do is create a new Dataverse for Teams environment [1].

### What happens to my Dataverse for Teams app if I do nothing?

It keeps working until September 15, 2027. Then the environment is suspended, and on October 30, 2027 it is decommissioned. Its apps, flows, agents and data are no longer available. The team, its chats and files are not affected [1].

### How do I upgrade Dataverse for Teams to Dataverse?

A tenant admin selects **Upgrade to production** on the environment in the Power Platform admin center. The tenant needs free capacity at least as large as the environment, and users need Power Platform licenses afterwards [1][2].

### Should I use SharePoint lists or Dataverse for a new Power App?

Use a list for simple, non-sensitive data in one or two tables when users only have Microsoft 365 licenses. Use Dataverse when you need related tables, row or field security, auditing, an API or large searchable data [3][6].

## Conclusion and next steps

Dataverse for Teams made app data feel free and easy, and for small teams it often was. That option is closing. What stays is a clearer choice: Microsoft Lists for simple shared data at no extra cost, and Dataverse for data with structure, rules and security, paid for per user. Teams remains the place where people use the app, whatever store sits behind it.

Make the data decision first, on paper, with the five questions. Then build. And if an older app already runs on Dataverse for Teams, raise it with your admin this month, not next summer.

**Your next steps:**

1. List the apps and agents your team runs inside Teams and ask your admin which ones use Dataverse for Teams.
2. For your next app idea, answer the five questions and write the answer down.
3. If the answer is Microsoft Lists, continue with [unit 8: Power Apps on a SharePoint list](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharepoint-list/).
4. If the answer is Dataverse, revisit [unit 6](https://www.m365.fm/learn/course/power-platform-foundations/what-is-dataverse/) for tables and columns, and [unit 9](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/) for security.
5. Track your progress on the [Power Platform Foundations course page](https://www.m365.fm/learn/course/power-platform-foundations/).

Related reading on m365.fm: [Microsoft Lists tips: views, rules and limits](https://www.m365.fm/community/u/mirko-p/blog/microsoft-lists-tips-views-rules-and-limits/) · [Model-driven apps or SharePoint lists: which fits best?](https://www.m365.fm/community/u/mirko-p/blog/model-driven-apps-or-sharepoint-lists-which-fits-best/) · Glossary: [Dataverse for Teams](https://www.m365.fm/entity/dataverse-for-teams/), [Microsoft Lists](https://www.m365.fm/entity/microsoft-lists/), [Dataverse](https://www.m365.fm/entity/dataverse/), [Delegation in Power Apps](https://www.m365.fm/entity/power-apps-delegation/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as given in the page metadata. Microsoft Learn pages were read from Microsoft's published documentation source because the session proxy blocked direct page loads.

1. Important changes (deprecations) coming in Power Platform: Deprecation of Microsoft Dataverse for Teams environments (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/important-changes-coming (S)
2. About the Microsoft Dataverse for Teams environment (last updated October 6, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/about-teams-environment (S)
3. Comparing Microsoft Lists, Dataverse for Teams, and Dataverse. Microsoft Learn. https://learn.microsoft.com/power-apps/teams/compare-data-sources (S)
4. How are Dataverse for Teams and Dataverse different? Microsoft Learn. https://learn.microsoft.com/power-apps/teams/data-platform-compare (S)
5. Overview of Microsoft Dataverse for Teams. Microsoft Learn. https://learn.microsoft.com/power-apps/teams/overview-data-platform (S)
6. Power Platform licensing FAQs (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq (S)
7. Embed a canvas app as personal app in Teams (last updated November 9, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/teams/embed-teams-app (S)
8. Create a canvas app with data from a list (last updated November 2, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/app-from-sharepoint (S)
9. Power Apps pricing. Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing (S)
10. Power Apps Premium price update. Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
11. Understand delegation in a canvas app (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/delegation-overview (S)
12. Connect to SharePoint from a canvas app: delegable functions and operations (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/connections/connection-sharepoint-online (S)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 7 "Dataverse, lists or Teams?". Videos: -DC-SA3zwpg "Dataverse vs SharePoint Lists: Which One Do You Actually Need?" (German transcript read), o1E63onmhT4 "The Free Database Inside Microsoft Teams (Dataverse for Teams)" (no transcript or summary in our data; flagged as outdated because of the deprecation [1]), 7CBdlFGbfas "Microsoft Lists Tutorial: Stop Using Messy Spreadsheets" (no transcript or summary in our data; described only by its title and theme).
- Boundary: sister course Power Platform Advanced unit 6 (`dataverse-vs-sharepoint-lists`) covers the same decision for practitioners (delegation tables, admin upgrade checklist, capacity math). This article stays at beginner level: plain comparison, Lists as default, Add to Teams, maker's part of the cleanup. Not linked (other course not live yet).
- Our recommendations without a Microsoft source: the five-question guide, "rebuild on Lists" as an option, "treat Excel as an import source", "treat summer 2027 as too late", both worked examples (illustrative).
- Example arithmetic: 25 × $22 = $550 per month; × 12 = $6,600.
- Not verified on an opened page in this session (WebFetch budget exhausted; support.microsoft.com not reachable by curl): adding a list as a Teams channel tab (stated generally, details deferred to our blog post), the SharePoint list view threshold (deliberately left out). Re-check when the budget allows.
- Source note: [3] lists Lists with "Up to 30M rows" and links considerations for lists above 100k. [4] says about 1 million rows or 2 GB for Dataverse for Teams; [6] says 1,000,000 records enforced as 2 GB.
- Volatile, recheck monthly until October 2027: Dataverse for Teams dates [1][2], prices [9][10], Add to Teams steps [7].

## Review log

### Round 1: draft 2026-12-04

- Draft written from 12 Microsoft sources opened today (Learn pages read from Microsoft's documentation source on GitHub; pricing pages read directly), the German transcript of -DC-SA3zwpg and the unit list of the course.
- Internal links checked in repo data: course page (3x), units 6, 8, 9; blog posts `using-lists-in-teams-a-complete-guide-for-better-collaboration`, `microsoft-lists-tips-views-rules-and-limits`, `model-driven-apps-or-sharepoint-lists-which-fits-best` (in `data/sidebar_related.json`); entities `dataverse-for-teams`, `microsoft-lists`, `dataverse`, `power-apps-delegation`, `mirko-peters` (in `data/entities.json`).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,484.

### Round A: fact check 2026-12-04

- WebFetch budget was used up; Learn pages re-read from Microsoft's published Markdown sources on raw.githubusercontent.com (MicrosoftDocs/power-platform, MicrosoftDocs/powerapps-docs). support.microsoft.com is blocked by the proxy.
- Re-verified: Dataverse for Teams dates November 15, 2026 / September 15, 2027 / October 30, 2027 and deprecation rationale quote [1]; Lists vs Dataverse comparison (15 vs 24 data types, 30M rows, considerations above 100k, roles, clients, guest limits, mobile footnote) [3]; Dataverse capacity per Premium license and licensing quotes [6].
- Word count (`wc -w`, H1 to end of conclusion): 4,496.
- Open issue "Lists as Teams tab": anchored the general claim to [3] (Teams is a client for Lists); the tab steps stay with our blog guide. Open issue "list view threshold": Microsoft's support article could not be opened (proxy), so 5,000 stays out of the article.

### Round B: critic/SEO/expert 2026-12-04

- Short answer cut from six to three sentences; dates, both alternatives and "Add to Teams" stay before the first H2.
- Keyword added to an H2 ("Dataverse for Teams alternatives at a glance").
- Delegation section shortened to the essentials with a pointer to unit 8, which owns the SharePoint delegation rules (removed repetition between neighbouring units). Delegation limit 500/10,000 re-checked in [11] source.
- Fixed meta title count (60 characters) and filled the "Actual" word count. Course page linked 2x; prev unit 6 and next unit 8 correct; 7 FAQ items.
- Word count (`wc -w`, H1 to end of conclusion): 4401.
- No exam codes, no em dashes, no YouTube links.
