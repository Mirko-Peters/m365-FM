# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Power Platform Guide: Apps, Dataverse, Governance (59 characters; alternative: "Power Platform Guide 2026: Power Apps, Dataverse, DLP", 53 characters) |
| Meta description | Microsoft Power Platform guide for 2026: Power Apps, Power Automate, Dataverse security, data policies, Managed Environments, error handling and Copilot. (153 characters) |
| Slug | `/learn/course/power-platform-advanced/microsoft-power-platform-guide/` (published URL: https://www.m365.fm/learn/course/power-platform-advanced/microsoft-power-platform-guide/; English only). Course page: https://www.m365.fm/learn/course/power-platform-advanced/ |
| Main keyword | Microsoft Power Platform (variants: Microsoft Power Platform guide, Power Platform guide, Power Apps and Dataverse guide). Chosen because searchers who type the broad product name want an overview first and practical next steps second; "Power Apps and Dataverse guide" is narrower and is covered as a secondary keyword |
| Secondary keywords | Power Apps licensing, Power Apps Premium price, Power Automate Premium, Power Fx, canvas vs model-driven apps, generative pages, Power Apps vibe, Power Pages pricing, Power Pages table permissions, Dataverse capacity, Dataverse vs SharePoint lists, Dataverse for Teams deprecation, Dataverse security roles, business units, column-level security, Power Platform data policies (DLP), Managed Environments licensing, default environment, environment routing, CoE Starter Kit, Power Automate error handling, try catch scope Power Automate, run history retention, Adaptive Cards in Teams, Office 365 connectors retirement, Copilot in Power Automate |
| Search intent | Informational and practical ("what is the Power Platform, which parts do I need, and how do I build and run it safely"). Secondary: commercial investigation (which license, what does it cost) and training intent (free course with certificate). Audience: makers who outgrew SharePoint lists and Excel, Microsoft 365 admins who inherited the Power Platform admin center, IT leads who must decide on licensing and governance |
| Target word count | 9,000 to 12,000 words (longest English competitor found: about 5,500 words). Actual H1 to end of "Conclusion and next steps" (`wc -w`): see review log |
| Language version | US English (`en-US`). New article, no German version yet: self-referencing canonical, no hreflang pair |

# Competitive analysis (google.com SERP, December 2026)

Analyzed on December 4, 2026: English results for "Microsoft Power Platform guide Power Apps Dataverse governance complete guide" and "Power Platform complete guide 2026 Power Apps Power Automate Dataverse governance best practices". NEURONwriter was not used for this draft. Pages were taken from web search results; the ones marked "fetched" were read. Word counts are estimates of the main text.

| Page (URL) | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com/power-platform (documentation hub) and /guidance | hub pages, many short articles | official and current; deep reference for every feature | fragmented across hundreds of pages; no order of work for a team that starts; no comparison of SharePoint lists, Dataverse and Dataverse for Teams in one place |
| epcgroup.net/blog/microsoft-power-platform-enterprise-guide (fetched) | 5,500 | clear pillar-by-pillar structure, governance failure patterns, licensing patterns by workload, FAQ; updated around October 2026 | consultancy sales page; no Dataverse security model (business units, roles, teams); no Dataverse for Teams deprecation; no February 2027 Managed Environments enforcement; no flow error handling; no list prices; some unsourced statistics |
| dev.to "Power Platform admin center complete guide for enterprise IT teams" (fetched) | 600 | frames the admin center as the control plane; short risk list | appears cut off after the first section; no maker side, no Dataverse security, no licensing numbers, no error handling |
| microsoft.com/powerplatformguide (fetched) | not a guide | ranks for "Power Platform guide" | now resolves to a Microsoft marketing home page with no Power Platform content |
| dev.to/sapotacorp "The complete Power Platform engineering guide: 30 production patterns" | not fetched | engineering patterns | not assessed |
| microsoft.com/power-platform (product pages) | not fetched | ranks for the head term | product marketing, not a how-to |

**Questions people ask (collected from the pages above, Microsoft Learn FAQs and course comments):** What is the Microsoft Power Platform? Is Power Apps included in Microsoft 365? How much does Power Apps Premium cost? What is the difference between canvas and model-driven apps? When should I use Dataverse instead of a SharePoint list? Is Dataverse for Teams going away? How does Dataverse security work? What is a data policy (DLP) in the Power Platform? Do I need Managed Environments? How long does Power Automate keep run history? How do I catch errors in Power Automate? Can Copilot build a flow for me? How do I send an Adaptive Card to Teams and wait for an answer?

**How this article beats the competition:** No page in the results walks a team from "what is in the box" to "how do we keep it running" in one place. The competitors either sell consulting or stop at a list of admin center menus. None reflects what changed in late 2026: Dataverse for Teams environments can no longer be created since November 15, 2026; unmanaged developer environments are suspended from December 15, 2026; Managed Environments start blocking unlicensed users in February 2027; Power Apps Premium list prices rise on January 1, 2027; the CoE Starter Kit is no longer maintained; and the Office 365 connectors in Teams stopped working in May 2026. This guide follows the first ten units of the free m365.fm course, gives stable admin center and maker paths, and adds worked examples, common mistakes, honest limits, a glossary and 15 FAQs. Every product claim cites Microsoft documentation checked on December 4, 2026, and volatile facts carry "as of December 2026".

---

# Microsoft Power Platform Guide: Apps, Automation, Dataverse and Governance

*Updated: December 2026 · Reading time: about 45 minutes (quick start: short answer, "Key takeaways" and the checklists in each unit)*

> **Short answer:** The Microsoft Power Platform is a set of low-code tools that share one identity, one admin center and, optionally, one database. Power Apps builds the screens, Power Automate moves the work, Power Pages opens data to people outside your company, Power BI shows the numbers, Copilot Studio adds agents, and Dataverse holds the data with real security. Microsoft 365 licenses let people build apps and flows with standard connectors. Dataverse, premium connectors, custom connectors and the on-premises gateway need standalone licenses [4]. Start with three decisions: where the data lives (SharePoint list or Dataverse), which environment the work belongs in, and which data policy applies. Then build flows that report their own errors. Everything else is easier after that.

> **Key takeaways**
> - Microsoft 365 licenses cover apps and flows with standard connectors. Anything that runs on Dataverse needs a standalone Power Apps, Power Automate or Copilot Studio plan [4].
> - As of December 2026, Power Apps Premium lists at $20.00 per user per month and rises to $22.00 on January 1, 2027. Power Automate Premium lists at $15.00 per user per month [1][2][3].
> - Canvas apps start from the screen. Model-driven apps start from the Dataverse data model and generate the screen for you [21]. AI can now draft both the data model and the app, but the generated code is your responsibility [25][26].
> - Dataverse for Teams is deprecated. No new environments since November 15, 2026; environments that are not upgraded are suspended on September 15, 2027 and decommissioned on October 30, 2027 [8][19].
> - Dataverse security has layers: business units, security roles, teams, record ownership and sharing, and column-level security. Privileges add up, so the broadest role wins [17][18].
> - Every licensed user is a maker in the default environment [8]. Data policies, environment routing and Managed Environments are how you keep that open door from turning into sprawl [9][10][6].
> - From February 2027, users without a premium license are blocked from opening apps in a managed environment [5].
> - Flows that fail for 14 days in a row are turned off, and run history is kept for 30 days [30]. Use try and catch scopes, a log and a notification, or nobody notices.
> - The Office 365 connectors in Teams stopped working in May 2026. Post Adaptive Cards through Power Automate or Workflows instead [35].

> **About the course:** This guide is the written companion to the first ten units of **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with 20 learning units, a final test and a certificate from M365.FM. Units 11 to 20 (AI Builder, business data and gateways, Copilot Studio, agent knowledge and governance, request for information actions, approvals with agents, agent flows, autonomous agents, ALM and custom connectors, and a Planner agent) are covered in the second article, the [Copilot Studio guide](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-guide/). The course is our own program. It is not a Microsoft certification and is not linked to any Microsoft exam.

## Table of contents

1. [Unit 1: Power Platform at a glance](#unit-1-power-platform-at-a-glance)
2. [Unit 2: Power Automate and Power Fx](#unit-2-power-automate-and-power-fx)
3. [Unit 3: Canvas or model-driven?](#unit-3-canvas-or-model-driven)
4. [Unit 4: AI-built apps and Power Pages](#unit-4-ai-built-apps-and-power-pages)
5. [Unit 5: Dataverse basics](#unit-5-dataverse-basics)
6. [Unit 6: Dataverse, lists or Dataverse for Teams?](#unit-6-dataverse-lists-or-dataverse-for-teams)
7. [Unit 7: Dataverse security layers](#unit-7-dataverse-security-layers)
8. [Unit 8: Governance at scale](#unit-8-governance-at-scale)
9. [Unit 9: Flows that never fail silently](#unit-9-flows-that-never-fail-silently)
10. [Unit 10: Adaptive Cards and Copilot in flows](#unit-10-adaptive-cards-and-copilot-in-flows)
11. [Three worked examples](#three-worked-examples)
12. [Common Power Platform mistakes](#common-power-platform-mistakes)
13. [Limits and honest critique](#limits-and-honest-critique)
14. [Glossary: Power Platform terms](#glossary-power-platform-terms)
15. [FAQ: Microsoft Power Platform](#faq-microsoft-power-platform)
16. [Conclusion and next steps](#conclusion-and-next-steps)

## Unit 1: Power Platform at a glance

Most teams meet the Power Platform by accident. Someone builds a flow that copies form answers into a list. Someone else builds an app on top of that list. A year later, the department runs on six tools that nobody planned. This unit gives you the map, so you can plan before it grows.

The first video walks through one expense approval across all tools: an app to submit the expense, a flow to route it, a report to see the totals and an agent that answers "what is still open?". The second video is a beginner's tour of Power Apps. It also covers where apps show up in Microsoft 365 and how Entra ID controls who can open them. One segment compares low-code with AI coding tools such as Claude Code. Treat that part as opinion, not product guidance.

### The parts and what each one is for

| Product | Job | Typical first use | Where you build it |
|---|---|---|---|
| Power Apps | screens for people to enter and find data | a request form that replaces an Excel sheet | make.powerapps.com |
| Power Automate | moves work between systems on a trigger | "when a form is submitted, create a list item and notify the manager" | make.powerautomate.com |
| Power Pages | websites for people outside your organization | a supplier or customer portal | make.powerpages.microsoft.com |
| Power BI | reports and dashboards | a monthly cost report | Power BI Desktop and service |
| Copilot Studio | agents that answer questions and take actions | an HR policy agent | copilotstudio.microsoft.com |
| Dataverse | the shared database with security and logic | tables for requests, approvals and customers | inside Power Apps (Tables) |

Two things tie the parts together. First, **connectors**: prebuilt wrappers around services such as SharePoint, Outlook, SQL Server or Salesforce. Second, **environments**: containers that hold apps, flows, agents and, if you add one, a Dataverse database. Every environment sits in one geographic region, and what you create there stays in that region [8].

Power BI and Copilot Studio are part of the family, but this article stays with apps, flows, data and governance. Copilot Studio is the main topic of the [second article](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-guide/).

### What Microsoft 365 already includes

This is the question every team asks first, and the answer has two halves.

- **Included:** Microsoft 365 users can run standalone apps and flows that extend Microsoft 365 with standard connectors. There is no limit on the number of apps [4].
- **Not included:** "A standalone Power Apps or Power Automate plan license is required to access all Premium, on-premises, and custom connectors" [4]. The SQL, Azure and Dynamics 365 connectors are premium. Gateways stay premium. A limited set of Dataverse capabilities exists inside Microsoft 365 for services such as Project, but you still need a standalone plan to run your own apps and flows on Dataverse [4].

In practice, a team can go far with SharePoint lists, Outlook, Teams and Approvals on Microsoft 365 licenses alone. The day you need Dataverse, SQL Server or your own API, you need premium licenses for everyone who runs the app.

### Prices as of December 2026

US list prices, annual commitment, from Microsoft's pricing pages [1][2][3][28]:

| Plan | Price | What it covers |
|---|---|---|
| Power Apps Premium | $20.00 per user per month; $22.00 from January 1, 2027 | unlimited apps and Power Pages sites for that user; adds 250 MB database and 2 GB file capacity to the tenant |
| Power Apps Premium (2,000-seat minimum) | $12.00; $14.00 from January 1, 2027 | same use rights for large volumes |
| Power Automate Premium | $15.00 per user per month | cloud flows, attended desktop flows, premium and custom connectors, Managed Environments; 250 MB database and 2 GB file capacity |
| Power Automate Process | $150.00 per bot per month | one bot for unattended desktop flows or a business-critical flow used by many people |
| Power Automate Hosted Process | $215.00 per bot per month | Process plus a Microsoft-hosted virtual machine |
| Dataverse database capacity add-on | $40.00 per GB per month | 1 GB packs, pooled across the tenant |
| Power Pages, authenticated users | $200.00 per site per month for 100 users | sign-in providers, 2 GB database and 16 GB file capacity |
| Power Pages, anonymous users | $75.00 per site per month for 500 users | no sign-in, 0.5 GB database and 4 GB file capacity |

The January 2027 increase applies to new purchases, renewals and co-terminations on or after that date. Existing subscriptions keep their price until the end of the term. Power Apps rights inside Microsoft 365 and Dynamics 365 are not affected [2]. Microsoft notes that web prices are for marketing and may differ from your actual list price [1].

A user who runs both apps and flows needs only one of Power Apps Premium or Power Automate Premium for Managed Environments purposes [5]. Do not buy both by reflex.

### Where to start: a one-week plan

1. **Day 1:** Open the Power Platform admin center (admin.powerplatform.microsoft.com) and list your environments under **Manage > Environments**. Note which have Dataverse.
2. **Day 2:** Count premium licenses in the Microsoft 365 admin center. Compare with the number of people who run apps on Dataverse or premium connectors.
3. **Day 3:** Check data policies under **Security > Data and privacy > Data policy** [11]. If there are none, read Unit 8 before you do anything else.
4. **Day 4:** Pick one process, such as expense approval, and draw it end to end: trigger, data, approver, report.
5. **Day 5:** Decide where its data lives (Unit 6) and in which environment it is built (Unit 8).

The course page for [Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/) lists the videos for each unit in order, if you prefer to watch first and read second.

## Unit 2: Power Automate and Power Fx

Power Automate and Power Fx are two different languages for two different jobs. Power Automate describes *what happens next* when something occurs. Power Fx describes *what a value should be* at any moment. People who mix up the two write flows that should be formulas and formulas that should be flows.

The first video explains triggers, actions, connectors and flow types and ends with a first flow and a short test routine. The second video explains Power Fx as "the Excel way to build apps". It has no German transcript in our archive, so we could not review every statement in it. Where it and this text disagree, the cited documentation wins.

### The anatomy of a cloud flow

| Part | What it is | Example |
|---|---|---|
| Trigger | the event that starts a run | "When an item is created" in a SharePoint list |
| Action | one step the flow performs | "Send an email (V2)", "Add a row" |
| Connector | the service wrapper that offers triggers and actions | SharePoint, Outlook, Dataverse, Teams |
| Connection | one account's sign-in to a connector | Priya's SharePoint connection |
| Dynamic content | outputs of earlier steps you can reuse | the item's Title, the approver's email |
| Expression | a function in the workflow language | `formatDateTime(utcNow(),'yyyy-MM-dd')` |

Flow types follow the trigger:

- **Automated cloud flows** start on an event, such as a new email or a new row.
- **Instant cloud flows** start on a button, in Power Apps, Teams or the mobile app.
- **Scheduled cloud flows** start on a recurrence. The minimum interval is 60 seconds and the maximum is 500 days [30].
- **Desktop flows** drive applications on a Windows machine. Attended mode runs while a user is signed in and needs Power Automate Premium. Unattended mode needs Power Automate Process [3][4].

### Build your first flow in the right order

1. Start in the solution you will deploy later, not in **My flows**. Solutions carry connection references and environment variables to test and production. The details are in [article 2](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-guide/) under ALM.
2. Name the flow with a pattern: `<Department> - <Process> - <Trigger>`, for example "Finance - Expense - On new request".
3. Add the trigger and set its filter early. A SharePoint trigger without a filter runs on every change, including the changes your own flow makes.
4. Rename every action as you add it ("Get manager", "Post approval card"). Expressions refer to action names, and renamed actions make the run history readable.
5. Test with **Test > Manually**, then **Test > Automatically** with recent trigger data. The video shows both.
6. Add error handling from Unit 9 before you share the flow.

Mind the hard limits from day one. A run can last at most 30 days, a flow can hold 500 actions, nesting stops at 8 levels, and an "Apply to each" loop processes 5,000 items on the Low performance profile and 100,000 on the others [30]. Request limits depend on the performance profile, from about 10,000 per 24 hours (Low) to 500,000 (High) [30]. A flow that hits throttling for 14 days in a row is turned off [30].

### Power Fx: formulas that stay true

Power Fx is "the low-code language used by Microsoft Power Platform". It is strongly typed, declarative and functional, and it follows Excel's types, operators and functions as closely as possible [24]. It started as the canvas app formula language. Microsoft says it is extracting the language for use in other products, such as automation and agents [24].

The mental model is the spreadsheet. In Excel, `=A1*B1` updates when A1 changes. In a canvas app, a label with `Text = "Total: " & Sum(Gallery1.AllItems, Amount)` updates when the gallery changes. You do not write "when X changes, recalculate Y". Formulas are "always live" with no compile step [24].

Five formulas you will write in your first week:

| Goal | Power Fx |
|---|---|
| Filter a gallery by search text | `Filter(Requests, StartsWith(Title, txtSearch.Text))` |
| Save a form | `SubmitForm(frmRequest)` |
| Show a success message | `Notify("Saved", NotificationType.Success)` |
| Look up one record | `LookUp(Employees, Email = User().Email)` |
| Patch one column | `Patch(Requests, ThisItem, {Status: "Approved"})` |

`Notify` and `LookUp` come straight from the documentation [24]. The others are standard canvas functions you will see in every template.

### Delegation: the Power Fx trap that hides data

When a formula can be translated into a query the data source understands, Power Apps sends the query to the source and gets back only matching rows. That is delegation. When it cannot, the app downloads rows and filters locally, but only up to the data row limit. The default is 500 rows, and you can raise it to at most 10,000 under **Settings > General > Data row limit** [22].

The danger is silent. Microsoft's own example, `Filter(Fruit, Left(Name, 1) = "A")`, works on 500 rows and "silently misses" matches beyond that on larger tables [22]. Power Apps marks non-delegable parts with a yellow triangle and a blue underline, but only for delegable sources: Dataverse, SharePoint, SQL Server and Salesforce [22]. For other sources you get no warning at all.

**Checklist before you publish a canvas app:**

- [ ] No yellow delegation triangles in the App checker
- [ ] Test once with the data row limit set to 1, which exposes non-delegable formulas [22]
- [ ] Use `StartsWith` instead of `Left` or `Mid` for text filters [22]
- [ ] Large tables live in Dataverse or SQL, not in Excel

Our post on [Power Apps delegation warnings on large Dataverse tables](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/) goes deeper.

### Power Fx or flow expression?

Cloud flows do not use Power Fx. They use the workflow expression language, with functions such as `formatDateTime`, `addDays` and `coalesce`. The rule of thumb is simple. If the result must be true *while a user looks at a screen*, write Power Fx in the app. If the result must happen *once, after an event*, write it in a flow.

## Unit 3: Canvas or model-driven?

Power Apps has two classic app types, and Microsoft describes the difference in one line each. Canvas apps "start with your user experience". Model-driven apps "start with your data model" and generate a responsive interface from it [21]. The two videos in this unit go through the same question from two sides and end with a four-question decision framework.

### Side by side

| | Canvas app | Model-driven app |
|---|---|---|
| Starting point | a blank screen or template | Dataverse tables, forms and views |
| Layout | pixel-level control | generated, responsive, consistent |
| Data sources | 200+ connectors: SharePoint, Excel, SQL, Dataverse [21] | Dataverse |
| Logic | Power Fx formulas in the app | business rules, business process flows, Power Fx in commands and columns |
| Mobile | designed per screen size | works on any screen by default |
| Best for | task apps, field apps, kiosk apps | case management, CRM-like work, many related tables |
| Licensing | standard connectors: Microsoft 365; Dataverse or premium connectors: premium license [4] | runs on Dataverse, so a standalone license for every user [4] |
| Effort per screen | high, you build each control | low, you configure forms and views |

### When each one wins

Choose a **canvas app** when:

- The job is narrow and visual: report a damage with a photo, check in at a site, scan a barcode.
- The data already lives in SharePoint lists or SQL, and moving it is not worth the cost.
- The app runs inside Teams as a tab. See our post on [integrating Power Apps with Teams](https://www.m365.fm/community/u/mirko-p/blog/how-to-integrate-power-apps-with-teams/).

Choose a **model-driven app** when:

- You have many related tables: customers, contracts, invoices, cases.
- Users need views, filters, charts and bulk edit without you building each one.
- Security must work per row and per column (Unit 7). Model-driven apps respect Dataverse roles everywhere because the forms read from Dataverse directly.
- You need guided stages. Business process flows are currently supported only in model-driven apps [16].

### The hybrid option

You do not have to pick one forever. Custom pages add a canvas-style page with full layout control to a model-driven app [21]. A common pattern is a model-driven app for back-office staff and a small canvas app for field staff, both on the same Dataverse tables. The video calls this the hybrid approach.

### Four questions to decide

1. **Where does the data live today, and where must it live in two years?** If the answer is Dataverse, model-driven is the default.
2. **How many tables and relationships?** One or two: canvas. Five or more with lookups: model-driven.
3. **Who uses it and on what device?** Field workers on phones: canvas. Office staff all day: model-driven.
4. **What do the users already have?** Microsoft 365 only, with standard connectors: canvas on SharePoint. Premium licenses: either.

### Licensing check before you build

The video says it plainly: model-driven apps always need a premium license, and a canvas app needs one as soon as it reads or writes Dataverse or uses a premium connector. That matches Microsoft's licensing FAQ [4]. Run this check before the first workshop, not after the pilot, when the budget is already spent.

## Unit 4: AI-built apps and Power Pages

The first video in this unit argues that you should stop building canvas apps by hand because AI now builds Dataverse-aware pages from a prompt. The title is provocative. Canvas apps are not retired, and nothing in Microsoft's documentation says they will be. What is true is that there are now several ways to let AI draft an app, and each has different rules. The second video introduces Power Pages, the product for external websites.

### Four AI routes to an app

| Route | What it creates | Status and requirements as of December 2026 |
|---|---|---|
| Copilot in Power Apps | an app and its data model from a description [21] | in the Power Apps maker portal |
| Plans (plan designer) | a full solution from a business scenario: tables, canvas and model-driven apps, Power Pages sites, flows and agents [21] | copilot-first tool in the maker portal |
| Generative pages | a page inside a model-driven app, as React and TypeScript code generated from a prompt [25] | model-driven apps only; up to six Dataverse tables per page; in-browser authoring only for environments in the United States, Great Britain, Australia or Singapore; US English prompts [25] |
| Power Apps vibe | a web app, data model and plan at vibe.powerapps.com [26] | preview, not for production; work content needs a Copilot license; canvas and model-driven apps are not supported in this experience [26] |

The video's main claim, that generative pages "understand structure", holds up: you name the Dataverse tables, and the page works with their columns and relationships [25]. Two warnings from the documentation belong next to the excitement. Generated code "isn't guaranteed to be production-ready or compliant", and the maker must validate it [25]. And only one maker should edit a generative page at a time, because collaboration is not supported [25].

### A safe way to use AI-built apps

1. Let AI draft the **data model** first. Review table names, column types and relationships before any screen exists. Fixing a column type later is expensive.
2. Generate in a **developer or sandbox environment**, never in the default environment.
3. Read the plan or the generated code like a pull request. Ask: where is the data written, who can see it, what happens on error?
4. Move the result into a **solution** and deploy it through your normal path (article 2 covers pipelines).
5. Test with a user who does **not** have the System Administrator role. Admins see every row and column, so they cannot test security (Unit 7).

### Power Pages: Dataverse for people outside your company

Power Pages is a "secure, enterprise-grade, low-code software as a service (SaaS) platform for creating, hosting, and administering modern external-facing business websites" [27]. Sites use the same Dataverse data as your apps and flows [27]. The video adds the history: the product was called Power Apps portals before 2022.

The key concept for security is **table permissions**. In Power Pages, access to Dataverse records is restricted by default. To open it, you create a table permission and link it to at least one web role. A permission without a role does nothing [29].

| Access type | Who sees what | Example |
|---|---|---|
| Global | all records of the table, for users in the role | a public product catalog |
| Contact | records linked to the signed-in user | "my support cases" |
| Account | records linked to the user's company account | "all orders from my company" |
| Self | only the user's own contact record | a profile page |
| Parent (child permission) | records related to a record the user can already see | the lines of an order |
| Custom (preview) | records that match a FetchXML filter | sites with enhanced authorization [29] |

The video mentions native Dataverse authorization in public preview. The documentation describes custom access as a preview feature for sites with enhanced authorization [29]. Check the status before you design around it.

**Power Pages checklist before going live:**

- [ ] Every table on the site has the narrowest access type that works (Contact or Account, not Global)
- [ ] Anonymous users have read-only permissions, if any
- [ ] Forms that write data use Contact or Account scope
- [ ] The trial site was converted to production. A trial runs 30 days, then the site is suspended, with seven days to convert [27]
- [ ] Licenses match traffic: authenticated packs of 100 users per site, anonymous packs of 500 [28]

Our explainer [What Is Microsoft Power Pages?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-power-pages-external-websites-explained/) covers the basics for non-technical readers.

## Unit 5: Dataverse basics

Dataverse is "a secure, cloud-based store for data used by business applications" [16]. That sentence undersells it. A SharePoint list stores rows. Dataverse stores rows plus the rules about them: types, relationships, validation, security and audit. The two videos in this unit are near-identical versions of one beginner's guide. Watch one. They follow a customer record across Dynamics 365, Power Apps, Power Automate and Power BI to show what "one shared data foundation" means.

### The vocabulary

Microsoft renamed the core terms in November 2020. You will still see the old ones in older videos, blogs and in API names [16].

| Current term | Old term | Meaning |
|---|---|---|
| Table | entity | a set of rows of one kind, such as Account |
| Row | record | one entry |
| Column | field, attribute | one typed value per row |
| Choice | option set, picklist | a fixed list of values |
| Yes/No | two options | a boolean |

**Standard tables** come with Dataverse and model common concepts such as Account and Contact. **Custom tables** hold what is unique to you [16]. Dynamics 365 apps such as Sales and Customer Service store their data in Dataverse, so a Power App can work with that data directly, with Dynamics business rules applied [16].

### What Dataverse adds over a list

| Capability | What it does | Where you set it |
|---|---|---|
| Typed columns | currency, date only, lookup, choice, file and more | Tables > Columns |
| Relationships | one-to-many and many-to-many lookups between tables | Tables > Relationships |
| Business rules | validation across columns that applies "regardless of which app creates the data" [16] | Tables > Business rules |
| Business process flows | guided stages in model-driven apps [16] | Solutions > New > Automation |
| Calculated and formula columns | values computed from other columns [16] | Columns |
| Security model | business units, roles, row and column security [16] | Unit 7 |
| Auditing | who changed what and when | environment and table settings |

### Capacity: the cost nobody budgets

Dataverse is billed by storage, in three types: **database**, **file** and **log** [7]. Database holds most tables. File holds attachments, images and file columns. Log holds audit records, plug-in trace logs and elastic tables [7].

Each premium license adds capacity to a tenant pool. Power Apps Premium and Power Automate Premium each add 250 MB of database and 2 GB of file capacity [1][3]. Extra database capacity lists at $40.00 per GB per month [1]. The default environment includes 3 GB database, 3 GB file and 1 GB log capacity; only usage beyond that counts against the tenant [7][8].

What happens when you run out [7]:

| Stage | Trigger | Effect |
|---|---|---|
| Early notice | above 85% | banners and weekly emails to admins and makers |
| Stage 1: Restricted | above 100% | create, copy, restore, convert and recover environment operations are blocked |
| Stage 2: Administration mode | after 30 days | affected sandboxes are limited to admins |
| Stage 3: Disabled | after 90 days | sign-in to affected sandboxes is blocked |

Production environments do not go into administration mode or become disabled [7]. But "restricted" already hurts: you cannot create a new environment, and each new environment needs at least 1 GB of available capacity [7]. A temporary extension of 25% for up to 45 days is possible, up to three times in 365 days [7].

**Capacity hygiene, monthly:**

- [ ] Check **Licensing > Capacity** in the Power Platform admin center (or **Resources > Capacity** in older views)
- [ ] Find the largest tables per environment. Audit logs and attachments are the usual suspects
- [ ] Set audit retention instead of keeping everything forever
- [ ] Store large files in SharePoint and keep a link in Dataverse, when the file does not need Dataverse security
- [ ] Delete old sandboxes and trials you no longer use

For a plain-language introduction, see our post [What Is Microsoft Dataverse? A Beginner's Guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## Unit 6: Dataverse, lists or Dataverse for Teams?

This is the decision that shapes every later unit, and it changed in late 2026. The first video compares Dataverse with SharePoint lists and is honest about cost: Dataverse makes a solution "more robust than duct tape", but it brings capacity and premium licensing that you must budget up front. The second video presents Dataverse for Teams as "the free database inside Microsoft Teams". **That video is now outdated.** Dataverse for Teams is deprecated, and you should not start new work on it (details below). The third video shows how to turn existing SharePoint lists into apps and flows without starting over.

### The three options as of December 2026

| | SharePoint list | Dataverse | Dataverse for Teams |
|---|---|---|---|
| License for makers and users | Microsoft 365 | standalone premium for everyone who runs the app [4] | selected Microsoft 365 plans [4] |
| Size | up to 30 million items per list; 5,000-item list view threshold that cannot be changed in SharePoint Online [23] | no fixed size; billed by capacity [7][20] | 2 GB per environment, about 1 million rows [19][20] |
| Relationships | lookup columns, limited | real relationships, many-to-many | relational, inside one team |
| Security | site and item permissions; 5,000 unique permissions recommended, 50,000 supported [23] | roles, business units, teams, row and column security (Unit 7) | owners, members, guests; one business unit; no auditing, column security or record sharing [20] |
| API access | Microsoft Graph and SharePoint REST | full Web API | none [20] |
| Delegation in canvas apps | yes, with limits [22] | yes, best support [22] | yes |
| Future | supported | supported | **deprecated**: no new environments since November 15, 2026; suspended September 15, 2027; decommissioned October 30, 2027 [8][19] |

### Dataverse for Teams: what to do now

Microsoft's guidance is direct: Dataverse for Teams environments are deprecated, and you should upgrade any environment you want to keep [19]. Here is the timeline from the documentation [8][19]:

- **November 15, 2026:** new Dataverse for Teams environments can no longer be created, regardless of Teams app permission policies.
- **September 15, 2027:** environments that were not upgraded are suspended.
- **October 30, 2027:** environments that were not upgraded are decommissioned.

**Upgrade checklist:**

1. Inventory: in the Power Platform admin center, filter **Manage > Environments** by type "Microsoft Teams". List the team, the owner and the size of each.
2. Decide per environment: upgrade, export the data, or let it go. Many were created by a single test app.
3. Check capacity. The tenant needs at least as much free Dataverse capacity as the environment uses, or the upgrade is blocked [19].
4. Check licenses. After the upgrade, users need Power Apps or Power Automate licenses to run the apps [19].
5. A tenant admin upgrades with **Upgrade to production** on the environment [19].
6. Afterwards, the environment no longer follows the team's lifecycle. Deleting the team no longer deletes the data. Team owners become System Administrators [19]. Review that role list right away.

The upgrade is where the "free" database stops being free. Budget the licenses before you announce the upgrade to the business.

### SharePoint list or Dataverse: a decision rule

Choose a **SharePoint list** when all of these are true:

- fewer than a few thousand rows a year, and simple filters on indexed columns
- one or two tables, with at most a lookup between them
- security is "people in this site can see everything in this list"
- users only have Microsoft 365 licenses

Choose **Dataverse** when any of these is true:

- you need row-level or column-level security, such as salary or health data
- you have many related tables and need consistent validation across apps
- you need auditing of who changed what
- you expect to build an agent or a model-driven app on the data later
- the process is business-critical and needs proper ALM

The first video adds a budget step that teams skip: list which premium connectors and features the app really needs before you choose. If none, a list plus a canvas app may be enough.

### Modernizing old SharePoint lists

The third video starts from a familiar picture: SharePoint sites that still feel like 2013. It shows how to put a Power App on top of an existing list and replace old workflows with Power Automate. One date in the video needs a correction. It says SharePoint 2013 workflows were turned off for new tenants on April 6, 2024. Our own [retirement article](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-2013-workflows-retirement/) gives April 2, 2024 for new tenants and April 2, 2026 for the full retirement in existing tenants. If an old approval still "works" in your mind, check it. It stopped in April 2026.

Practical steps for a list that becomes an app:

1. Add indexes to the columns you filter on, before the list grows past 5,000 items [23].
2. Replace free-text status columns with Choice columns. Apps and flows can then filter reliably.
3. Generate a canvas app from the list (**Integrate > Power Apps > Create an app** in the list toolbar) and rebuild the main screen with delegable filters (Unit 2).
4. Rebuild old workflows as cloud flows with error handling (Unit 9).
5. Set a review date: if the list needs row-level security or crosses 50,000 rows a year, plan the move to Dataverse.

Our post [Turn SharePoint Lists into Apps and Dashboards with Copilot](https://www.m365.fm/community/u/mirko-p/blog/turn-sharepoint-lists-into-apps-and-dashboards-with-copilot/) shows the Copilot route.

## Unit 7: Dataverse security layers

Dataverse security is a model, not a checklist. That is the thesis of the long first video (about 83 minutes, with a short sponsor segment at the start). Its point: a security model scales only when it is built on ownership and hierarchy. Every access request you approve one by one is a decision the model should already have made. The second video compares no-code and pro-code solutions from a governance angle and opens with a scenario every architect fears: an app that copies European customer data to a US tenant without anyone noticing.

### The layers in order

| Layer | Question it answers | Key facts |
|---|---|---|
| Environment and security group | who can enter at all? | an Entra security group on the environment limits who is added as a user [15] |
| Business units | which part of the organization owns this data? | one root business unit; child units below; every user belongs to exactly one [17] |
| Security roles | what may this person do with each table? | privileges Create, Read, Write, Delete, Append, Append To, Assign, Share; levels User, Business Unit, Parent: Child Business Unit, Organization [17] |
| Teams | how do we grant roles and ownership to groups? | owner teams, access teams, Entra group teams [17] |
| Record ownership and sharing | who owns this row, and which exceptions exist? | every row has an owner and an owning business unit; sharing handles exceptions [17] |
| Column-level security | which columns stay hidden even when the row is visible? | column security profiles with Read, Update, Create; optional masking [18] |

Two rules explain most surprises. First, **privileges are cumulative**. A user gets the broadest access from all roles and team memberships together [17]. You cannot take access away with a second role. Second, **System Administrators see everything**. Column-level security does not apply to them [18]. Test as a normal user, always.

### Environment access: the outer wall

To restrict an environment to a group, go to **Manage > Environments**, select the environment, choose **Edit**, and set the **Security group** [15]. Members with an eligible license are added as users. Members who leave the group are disabled. Associating a group with an environment that already has users disables everyone who is not a member [15]. Plan that change for a quiet hour.

What the security group does not do: it does not assign security roles. "Users can't access an environment until they have at least one role there" [15]. It also cannot be used on the default environment or on developer environments [15].

### Business units and the matrix model

Business units are security boundaries. In the classic hierarchical model, users see data in their own business unit, according to their roles [17]. In the modernized matrix model, you enable **Record ownership across business units**, and users can receive a role from each business unit whose data they need [17]. That fits organizations where a regional manager works with two subsidiaries.

A design rule from the video that we agree with: model business units on **data ownership**, not on the org chart. HR reorganizes every year. Who owns customer data in Germany changes far less often.

### Teams: assign roles to groups, not people

| Team type | Owns records? | Has security roles? | Use for |
|---|---|---|---|
| Default business unit team | can | yes | everyone in a business unit, managed by Dataverse [17] |
| Owner team | yes | yes | a department that owns its records together [17] |
| Access team | no | no | ad hoc access to specific shared records [17] |
| Microsoft Entra group team | yes | yes | role assignment driven by an Entra security group [17] |

Microsoft's recommended pattern: create a security group per business unit, create a group team for it, assign the business unit's role to that team, and add users to the group [17]. Joiners and leavers then follow HR processes in Entra, not tickets in Dataverse. Note that new users are created in the root business unit [17], so assign them to the right unit as part of onboarding.

### Sharing and record-level exceptions

Sharing grants access to single records for exceptions. Sharing with a team is more efficient than sharing with each user [17]. If you share hundreds of records every week, your roles or business units are wrong. Fix the model, not the symptom.

For canvas apps that need row filters beyond roles, our post [Record-Level Security for Canvas Apps in Dataverse](https://www.m365.fm/community/u/mirko-p/blog/canvas-apps-record-level-security-dataverse-beyond-roles/) collects the options.

### Column-level security step by step

1. In make.powerapps.com, go to **Solutions**, open an unmanaged solution, select the table, then **Columns**, select the column, open **Advanced options** and turn on **Enable column security** [18].
2. Optionally choose a **masking rule**, for example to show only the last four digits [18].
3. In the Power Platform admin center, go to **Manage > Environments**, select the environment, then **Settings > Users + permissions > Column security profiles** [18].
4. Create a profile, add users or teams, and set **Read**, **Update** and **Create** per column [18].

Three traps from the documentation [18]:

- If a secured column has no profile, only System Administrators can read it. Everyone else sees a lock icon.
- Calculated and prompt columns can leak a secured value. Secure the source and the derived column.
- Lookup, formula and primary name columns, columns in virtual tables, and system columns such as `createdon` cannot be secured.

### No-code or pro-code: governance is the same job

The second video's comparison is useful as a reminder that low-code does not mean low responsibility. A canvas app built in an afternoon, shared with "everyone", connected to a premium connector, with data in another region, is a data protection problem. A custom web app has the same risks, plus its own patching. The Power Platform gives you the controls in one place: environment regions [8], data policies (Unit 8) and Dataverse security. Use them before you compare platforms.

**Security model checklist:**

- [ ] Each production environment has a security group
- [ ] Business units follow data ownership; no more than you can explain on one slide
- [ ] Roles are assigned to Entra group teams, not to individuals
- [ ] At least two trusted non-admin users hold System Administrator in the default environment, so a lockout is not possible [8]
- [ ] Sensitive columns have profiles and, where useful, masking
- [ ] Tests run with an account that has no admin role

## Unit 8: Governance at scale

Governance is "the least exciting word in this whole conversation, and that is exactly why most people skip it", says the first video. Its picture sticks: a guardrail on a mountain road does not slow you down; it is the reason you can take the curve fast. The video explains environments, data policies and a Center of Excellence in plain words. The second video builds an AI governance, risk and compliance (GRC) agent with Microsoft Purview audit logs, Power Automate and Copilot Studio. It is a good preview of [article 2](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-guide/), and its flow pattern (scheduled pull, filter, store, report) is reused in Unit 9.

### Start with the default environment

The default environment is created automatically, one per tenant, and "all licensed users have the Environment Maker role" [8]. You cannot delete it, and you cannot back it up manually [8]. Power Platform administrators are no longer automatically System Administrators in its Dataverse database [8]. In other words: everyone can build there, and you have limited control.

Microsoft's guidance for the default environment [12]:

- Apply a **data policy** that keeps it for personal productivity: Microsoft 365 connectors yes, outbound connectors to other clouds no.
- Turn it into a **Managed Environment** to get sharing limits, usage insights, IP firewall for Dataverse and recommendations on the actions page.
- Track apps and flows that use connectors you **cannot block** and direct their makers to a better environment.
- Use the actions page to find apps with no valid owner and apps unused for 60 days.

### Environment strategy in one table

| Environment | For | Who creates | Data policy |
|---|---|---|---|
| Default | personal productivity | automatic | strict: Microsoft 365 only |
| Developer (managed) | each maker's own sandbox | environment routing or the maker | inherited from the environment group |
| Sandbox per solution | test and UAT | admins | same as production |
| Production per solution or department | business-critical apps | admins, on request | business connectors as approved |
| Trial | 30-day experiments [8] | can be restricted to admins [8] | strict |

Two dates matter as of December 2026. Unmanaged developer environments can no longer be created since November 15, 2026, and existing ones are suspended from December 15, 2026 [8]. To keep one, enable Managed Environments on it before that date [6]. Only managed developer environments continue, one per user [8].

### Environment routing

Environment routing sends makers to their own personal developer environment when they open Power Apps, Power Automate, Copilot Studio or Power Automate for desktop [9]. It is off by default.

1. Power Platform admin center > **Manage** > **Tenant settings** > **Environment routing** [9].
2. Under **Turn on environment routing for**, select the portals.
3. Select **New rule**, apply it to everyone or to security groups, and choose an **environment group**.
4. Save, and order the rules. The first matching rule wins [9].

Routed environments are managed by default and inherit the environment group's rules. The preset is strict: sharing limited to five individuals and no security groups, Solution Checker on **Warn**, usage insights on [9]. Building in a managed developer environment does not need a premium license; running the result does [9]. Routed developer environments do not count against your Dataverse quota [9].

### Data policies (DLP)

Data policies are "guardrails to help reduce the risk of users unintentionally exposing organizational data" [10]. Older documentation and most videos call them DLP policies; the admin center now says "data policies" [10].

Each policy sorts connectors into three groups [11]:

- **Business:** connectors that may handle company data. They can be used together.
- **Non-business:** personal-use connectors. They can be used together, but not with Business connectors.
- **Blocked:** cannot be used where the policy applies. Some core connectors, such as SharePoint, cannot be blocked [11].

New connectors that Microsoft adds later go to the **default group**. Microsoft recommends keeping Non-business as the default [11].

**Create a tenant policy:**

1. Power Platform admin center > **Security** > **Data and privacy** > **Data policy** > **+ New Policy** [11].
2. Name it, then classify connectors under **Assign connectors** and set the default group.
3. Add custom connectors if needed.
4. Choose the **scope**: all environments, all except some, or selected ones [11].
5. Review and create.

Tenant policies need the Power Platform Administrator role. Environment admins can create environment-level policies, but those cannot override tenant-wide ones [11].

**What happens to existing apps and flows:** blocked connectors stop makers from saving new resources. Existing apps, flows and agents that violate a policy are moved to a suspended or quarantined state, and connections to a fully blocked connector are disabled. Enforcement usually happens within an hour, in extreme cases up to 24 hours [10]. Announce policy changes before you save them.

**A starting set of policies:**

| Policy | Scope | Business | Blocked |
|---|---|---|---|
| Baseline | all environments | Microsoft 365 connectors you approve | social media, consumer storage, unknown HTTP |
| Default environment | default only | Microsoft 365 core | everything outside Microsoft 365 |
| Integration | selected production environments | SQL Server, Dataverse, approved SaaS | consumer services |

### Managed Environments: features and the license rule

Managed Environments add a governance layer to any environment type. Features include environment groups, sharing limits, weekly usage insights, pipelines, maker welcome content, Solution Checker, IP firewall, customer-managed keys, Lockbox, extended backup and default environment routing [6]. Enable them under **Manage > Environments**, select the environment, then **Enable Managed Environments**.

The license rule is the part that will surprise people in early 2027. Every user who runs an app in a managed environment needs Power Apps Premium, Power Automate Premium, a qualifying Dynamics 365 license, or the environment needs per-app capacity or pay-as-you-go [5]. The Developer Plan does not include Managed Environments [5][6].

The enforcement timeline as of December 2026 [5]:

| Date | What happens |
|---|---|
| March 2026 | admin notifications started in the Message Center and admin center |
| June 2026 | in-app notifications to unlicensed users started, escalating from informational to warning to error |
| February 2027 | unlicensed users are blocked from opening apps in managed environments with "You need a Power Apps license to use this app" |

Apps are not removed, and access returns once a license is detected [5]. License requests from users land in the Power Platform admin center under **Actions > Recommendations** and in the Microsoft 365 admin center under **Billing > Licenses > Requests** [5].

**Before February 2027:** export the users of every app in your managed environments, compare with premium licenses, and decide per app: license the users, move the app to an unmanaged environment, or retire it. Turning on Managed Environments for the default environment without this check can block hundreds of people at once.

### The CoE Starter Kit is no longer the answer

Many governance videos, including older parts of this course, recommend the Center of Excellence (CoE) Starter Kit. As of December 2026, Microsoft says the kit is "no longer actively maintained": no new features, no updates, issues no longer reviewed. It remains available [13]. Its core capabilities moved into the Power Platform admin center: **Inventory**, **Usage**, **Monitor** and **Actions** [13]. For automation, use the Power Platform CLI, the Power Platform API, the inventory API and the Power Platform for Admins V2 connector [13].

A Center of Excellence is still a good idea as a team and a routine. It just no longer needs to start with installing the kit.

### Governance routine

| Rhythm | Task |
|---|---|
| Weekly | read the usage insights digest; handle license requests |
| Monthly | check capacity (Unit 5); review apps and flows without valid owners in **Actions**; reassign orphaned flows |
| Quarterly | review data policies and connector lists; review security group membership of production environments |
| Before every renewal | compare premium licenses with real app users |

Orphaned flows are a classic. Our post [Orphaned Power Automate flows: find them and reassign ownership](https://www.m365.fm/community/u/mirko-p/blog/orphaned-power-automate-flows-reassign/) shows the steps.

## Unit 9: Flows that never fail silently

A flow you built last month stops working, and you hear nothing. The first person to notice is the one waiting for the result. That is the opening of the first video, and it describes most production incidents in the Power Platform. The video introduces try and catch in plain terms. The second video tackles the other half: Power Automate's run history is time-limited, so you need your own log, plus restart, dynamic approvers, reminders and escalation.

### Know the clock

| Fact | Value |
|---|---|
| Run history retention | 30 days from the run's start [30] |
| Maximum run duration | 30 days; pending steps such as approvals time out after 30 days [30] |
| Continuously failing flow | turned off after 14 days [30] |
| Flow not triggered | might be turned off after 90 days; not for premium-licensed or capacity-assigned flows; owners are warned 30 days before [30] |
| Consistently throttled flow | turned off after 14 days [30] |

The second video says the retention depends on the plan. The current limits page states 30 days [30]. Either way, 30 days is not an audit trail. If you must prove in March what happened in November, write it down yourself.

### The try, catch, finally pattern

Microsoft's guidance uses scopes and "run after" settings [31]:

1. Add a **Scope** named `Try` and put the main actions inside.
2. Add a second **Scope** named `Catch`. In its **Settings**, configure **Run after** so it runs only when `Try` **has failed** or **has timed out**.
3. Inside `Catch`, add a **Filter array** on `result('Try')` to get the failed actions and their error messages [31].
4. Build a link to the failed run with `workflow()`: parse its output and compose the URL from the environment name, the flow name and the run name [31].
5. Log the error and notify a person or channel (next section).
6. End `Catch` with a **Terminate** action set to **Failed** and a clear message [31]. Without it, the run shows as succeeded because `Catch` succeeded.
7. Optional: a `Finally` scope that runs after `Try` regardless of the result, for cleanup.

Two expressions to copy:

```text
Filter array, From:   @result('Try')
Filter array, Where:  @equals(item()?['status'], 'Failed')
```

```text
Run link (Compose):
https://make.powerautomate.com/environments/@{workflow()?['tags']?['environmentName']}/flows/@{workflow()?['name']}/runs/@{workflow()?['run']?['name']}
```

Microsoft's own example parses `workflow()` with **Parse JSON** first [31]. The short form above reads the same properties directly. Test the link once in your tenant before you rely on it.

### Retry policies

Many failures are transient: a timeout, a 429 throttling response, a short outage. Each action has a retry policy under **Settings**. Microsoft prefers exponential retry over fixed intervals [31]. Defaults depend on the performance profile: up to 12 retries over about an hour on Medium and High, up to 2 on Low [30]. You can configure up to 90 attempts with delays from 5 seconds to one day [30].

Do not retry what cannot succeed. A 400 "bad request" or a 403 "forbidden" fails the same way every time. Let it go to `Catch` and tell a human.

### Log outside the run history

| Option | Good for | Watch out |
|---|---|---|
| SharePoint list | small teams, no premium license | 5,000-item view threshold; index the date column [23] |
| Dataverse table | audit-grade logs, row security | capacity and premium licensing [4][7] |
| Application Insights | many flows, alerting on errors | needs Azure; Microsoft documents it as an alternative to custom logging [31] |

A minimal log row: flow name, run ID, run link, trigger time, status, failed action, error message, business key (for example the request number). With that, the second video's other patterns become possible: you can restart from the logged point, look up the current approver dynamically instead of hard-coding a name, and send reminders and escalations based on age.

Microsoft also warns that excessive custom logging and alerts can hurt performance [31]. Log failures and key business events, not every action.

### Notifications people actually read

Power Automate already emails flow owners for common failures such as broken connections and throttling [31]. That is not enough when the owner is on vacation or has left. Send failures to a shared Teams channel owned by the team that runs the process. Unit 10 shows how to make that message an Adaptive Card with a "View run" button.

### Ownership: the slowest silent failure

Flows run under the connections of the person who built them. When that person leaves, the flow keeps running until their account is disabled, then fails on every run. Plan ownership from the start:

- Put production flows in solutions with connection references.
- Give every production flow at least one co-owner, ideally a group.
- Use service accounts or a service principal for business-critical flows. Our post on [moving flows to a service principal](https://www.m365.fm/community/u/mirko-p/blog/migrate-power-automate-flows-to-service-principal-ownership/) walks through it.

**Production flow checklist:**

- [ ] Trigger has a filter condition
- [ ] Main logic sits in a `Try` scope; `Catch` runs on failed and timed out
- [ ] `Catch` logs, notifies a channel, and terminates as Failed
- [ ] Retry policy reviewed for every HTTP and premium connector action
- [ ] A log outside run history for business-critical runs
- [ ] Two owners; connections not tied to one person
- [ ] Approvals designed for the 30-day limit (see our post on [approvals beyond 30 days](https://www.m365.fm/community/u/mirko-p/blog/power-automate-approvals-beyond-30-day-limit-patterns/))

For a deeper treatment with child flows, see [Power Automate Try-Catch Error Handling and Logging Across Child Flows](https://www.m365.fm/community/u/mirko-p/blog/power-automate-try-catch-logging-nested-child-flows/).

## Unit 10: Adaptive Cards and Copilot in flows

The first video starts with a blunt diagnosis: most Teams notifications look like 2003 and ask nothing of the reader, so people mark them as read without looking. Its fix is the Adaptive Card, a small interactive form inside Teams. The second video explains Copilot in Power Automate: what it does, where it appears and where it stops.

### What an Adaptive Card is

Adaptive Cards are "a platform-agnostic way to share and display blocks of information" [34]. You write JSON, and Teams renders it as native UI. With the right action, the card can also collect input, and the flow waits for the answer [34].

The four Teams actions you need [34]:

| Action | Interactive? | Use for |
|---|---|---|
| Post your own adaptive card as the Flow bot to a user | only URL buttons | personal notices with a link |
| Post an adaptive card as the Flow bot to a Teams user, and wait for a response | yes | one person's decision |
| Post your own adaptive card as the flow bot to a channel | only URL buttons | team alerts, error notices |
| Post an adaptive card as the flow bot to a Teams channel, and wait for a response | yes | "first responder" decisions |

Rules to know before you design [34]:

- Only the **wait for a response** actions can collect data. Submit buttons on the other cards return an error.
- A wait-for-response card can be submitted only once. Later submissions are ignored.
- After submission, the card resets unless you set an **Update message**. Always set one, so nobody submits twice.

### Build a task card in six steps

1. Design the card in the Adaptive Cards Designer. Start with a title, a fact set (requester, amount, due date) and two buttons, Approve and Postpone.
2. Use the Teams host preview in the designer to see how it looks before anyone else does. The video makes this point well.
3. In the flow, add **Post an adaptive card and wait for a response**. Post as Flow bot, choose Chat with Flow bot, set the recipient.
4. Paste the card JSON and insert dynamic content for the facts.
5. Set **Update message** to "Thanks, your answer was recorded" and turn on **Should update card**.
6. After the action, read the submitted values from the dynamic content and branch on them.

Before testing, confirm which account the Teams connection uses, as the video advises. A card posted with the wrong connection lands in the wrong place or fails.

For a designer walkthrough with JSON examples, see [Adaptive Cards in Teams: How to Use the Designer](https://www.m365.fm/community/u/mirko-p/blog/adaptive-cards-in-teams-designer-and-examples/).

### Replace the old Teams connectors

If your alerts still come from an incoming webhook created as an Office 365 connector in a Teams channel, they have stopped. Microsoft disabled the Office 365 connectors in Teams progressively from May 18 to May 22, 2026, after several extensions. The recommended replacement is Workflows webhooks in the Workflows app in Teams, which run on Power Automate [35]. Two gaps remain: posts come from the default Flow bot with no custom icon or name, and old MessageCard payloads do not support HttpPost buttons; use Adaptive Cards for interactive elements [35]. Our post on [Teams connectors retirement and Workflows](https://www.m365.fm/community/u/mirko-p/blog/teams-connectors-retirement-and-workflows-replacement/) has the migration steps.

### Copilot in Power Automate

Copilot in cloud flows turns a description into a draft flow. Microsoft recommends prompts in the form "When X happens, do Y" [32]. It can [32]:

- create a flow from a description, with trigger, actions and connections
- edit a flow on request, for example "Instead of email, post a message in Teams"
- explain what a flow does and answer product questions
- suggest a flow description
- help troubleshoot errors from test runs or run history, in the new designer

**Outdated in the video:** the second video says Copilot cannot debug runtime errors and has no access to run history. As of December 2026, the documentation describes "Troubleshoot in Copilot", which helps identify and resolve errors from test runs or flow run history in the new designer [32]. The video's prices ($15 for Power Automate Premium, $20 for Power Apps Premium) were correct when recorded; Power Apps Premium rises to $22 on January 1, 2027 [2]. The video also mentions flows as plugins in Microsoft 365 Copilot in preview. We did not verify the current status of that feature; check before you plan around it.

Limits that still apply [32][33]:

- Copilot works only in the new designer, not the classic one.
- It is optimized for English; parts of the experience may answer in English.
- Personal Microsoft accounts are not supported.
- Some flows cannot be edited in the Copilot designer: flows with comments, flows using the older APIConnection format, the Power Apps V1 trigger, and solution flows that use connections instead of connection references [33].
- Outside the supported regions, an admin must allow data movement in the Power Platform admin center [33].

Licensing: a standalone Power Automate license, a seeded Microsoft 365 license, or a Power Apps or Dynamics license qualifies [33].

### How to use Copilot well

1. Describe the trigger and the outcome in one sentence, with names: "When a new item is created in the Expenses list on the Finance site, send the manager an Adaptive Card to approve or reject."
2. Check every connection Copilot sets up. Green checks mean configured; red marks need attention [32].
3. Ask Copilot to add the `Try` and `Catch` scopes, then review the run-after settings yourself.
4. Rename the actions Copilot created. Its names are generic.
5. Use "explain this flow" on flows you inherit. It is the fastest way to understand someone else's work.

Copilot is a drafting tool. It does not know your data policy, your naming rules or your error handling standard. Those stay your job. Beginners who want a step-by-step start can read [How to Use Power Automate: Build, Test and Fix Your First Flow](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/).

