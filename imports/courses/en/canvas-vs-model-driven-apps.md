# SEO metadata

| Field | Value |
|---|---|
| Meta title | Canvas vs Model-Driven Apps: How to Choose (2026) (49 characters) |
| Meta description | Canvas vs model-driven apps in Power Apps: data, licensing, offline, security and custom pages compared, with a decision matrix for real projects. (146 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/canvas-vs-model-driven-apps/` |
| Main keyword | canvas vs model-driven apps |
| Search intent | Decision support: "Which Power Apps type should I build for this project, and what will the choice cost me later?" Audience: makers who already built a first app, solution architects, IT leads who approve Power Apps projects |
| Secondary keywords | model-driven app vs canvas app, when to use model-driven apps, custom pages in model-driven apps, Power Apps licensing model-driven, canvas app offline, business process flows, hybrid Power Apps architecture, generative pages vs custom pages |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,294 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "canvas vs model-driven apps Power Apps which to choose". The first page holds Microsoft Learn training modules ("Differentiate between canvas apps and model-driven apps", "Determine which type of app to make"), O'Reilly and Packt book chapters, several DEV Community posts, consultancy blogs (Hitachi Solutions, Withum) and the SSW rules page.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Microsoft Learn training units on app types | 400 to 800 | official definitions, short comparison | no licensing numbers, no offline detail, no custom page or generative page guidance, no decision for mixed projects |
| learn.microsoft.com "Model-driven app overview" | 1,200 | comparison table: data platform, design, UI control, responsiveness | written to explain model-driven apps, not to decide a project |
| dev.to/sapotacorp "Model-driven vs Canvas app: four questions before you commit" (2026) | 1,000 | practical four-question framing, hybrid pattern | no licensing, no custom pages, no generative pages, offline only in one sentence |
| Consultancy blogs (Hitachi, Withum, SSW) | 800 to 1,500 | feature lists, portal comparison | partly from the Power Apps portals era; no 2026 prices, no Fluent 2 or generative pages |

**Gaps this article fills:** The ranking pages describe the two app types but stop before the decision gets hard. None prices the choice with the January 2027 Power Apps Premium increase, explains when a canvas app silently becomes a premium app, compares offline support with Microsoft's actual conditions, or shows where custom pages and generative pages change the old "either or" question. This article adds a scored decision matrix, two worked examples with license math, a migration path from canvas to model-driven and a list of design mistakes that are expensive to undo. Data modeling (unit 5), security roles (unit 7) and AI-built apps (unit 4) are only linked.

---

# Canvas vs Model-Driven Apps: How to Pick the Right Power Apps Type

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Pick a canvas app when the screen is the product: a narrow task, a phone in the field, data spread over SharePoint, SQL or other connectors. Pick a model-driven app when the data is the product: many related Dataverse tables, staged processes, role-based security and users who work in the app all day [1]. If you need both, build a model-driven app and add custom pages for the parts that need full layout control [2]. Check licensing first: anything on Dataverse needs a premium license for every user [3].

> **Key takeaways**
> - Canvas apps start with the screen; model-driven apps start with the Dataverse data model. Microsoft calls model-driven apps "data model driven apps" for that reason [1].
> - Model-driven apps run on Dataverse only. Canvas apps use Dataverse "and many others using connectors" [1].
> - The license line is about data, not app type: Dataverse, premium, on-premises or custom connectors all require a standalone plan for each user [3]. Power Apps Premium rises from $20 to $22 per user per month on January 1, 2027 [4].
> - Custom pages bring canvas-style pages into model-driven apps and follow the model-driven license [2]. They are the default hybrid pattern.
> - Business process flows, generated forms and views, and automatic responsiveness are model-driven strengths [1][5]. Pixel control, device features and multi-source screens are canvas strengths.
> - Canvas apps on non-Dataverse sources hit the delegation limit (500 rows by default, 10,000 at most) and can return incomplete results without an error [8].

> **About this unit:** This is unit 3 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit helps you choose between canvas and model-driven apps for a real project. The previous unit covers [Power Automate and Power Fx](https://www.m365.fm/learn/course/power-platform-advanced/power-fx-in-power-automate/). The next unit covers [AI-built apps and Power Pages](https://www.m365.fm/learn/course/power-platform-advanced/power-apps-plan-designer-power-pages/).

## The real difference: where you start

Most people compare the two app types by how they look. That is the wrong axis. The two videos in this unit make the same point from two sides: the difference is where you start.

A **canvas app** starts with a blank screen. You place galleries, forms, buttons and images. You connect data sources and write Power Fx formulas on control properties. You decide every pixel, and you also build every form, every validation and every navigation step yourself.

A **model-driven app** starts with tables in Dataverse. Microsoft describes model-driven design as "an approach that focuses on adding components such as forms, views, charts, and dashboards to tables using an app designer tool" [1]. Relationships connect the tables so users can move between them "and ensures that data isn't repeated unnecessarily" [1]. The interface is generated from those components. As Microsoft puts it, "much of the layout is determined by the components you add" and the emphasis is "on quickly viewing your business data and making decisions instead of on intricate app design" [1].

Microsoft's own comparison table is the fastest summary [1]:

| Category | Model-driven app | Canvas app |
|---|---|---|
| Data platform | Dataverse only | Dataverse plus many others through connectors |
| Design experience | no-code, component focused | control properties with Power Fx expressions |
| UI control | limited, mostly customization | full control |
| Responsiveness | automatically responsive | only responsive if you design it that way |

"Dataverse only" is less strict than it sounds. Virtual tables show external data, such as SQL Server or SharePoint, as Dataverse tables, and "solutions, apps, flows, and more can use virtual tables as if they were native Dataverse tables" [11]. A model-driven app can therefore display data that stays in SQL Server. The users still access Dataverse, so the license rules below apply [3].

The consequence matters more than the table. In a canvas app, a new column in the data source means you touch every screen that should show it. In a model-driven app, you add the column to the form and the view, and every place that uses them updates. The ipyjoPcj3b0 video calls this the move from "design-first" to "data-first". It is the single best predictor of maintenance cost.

## Side by side for practitioners

The beginner comparison stops at layout and data sources. For a project decision you need more rows.

| Question | Canvas app | Model-driven app |
|---|---|---|
| Where can the data live? | SharePoint, Excel, SQL Server, Dataverse and other connectors | Dataverse only [1], including virtual tables over external sources [11] |
| Who builds forms and views? | you, screen by screen | the platform, from table forms and views |
| Large data sets | delegation rules apply; non-delegable queries see only the first 500 to 10,000 rows [8] | views and search run on Dataverse |
| Guided stages | build your own logic | business process flows, up to 30 stages per process [5] |
| Offline | native players on iOS, Android and Windows; built-in offline for Dataverse, `LoadData` and `SaveData` for other sources [7] | offline-first experience on mobile for Dataverse tables you enable [6] |
| Security | depends on the data source; Dataverse roles apply when the data is in Dataverse | Dataverse security roles, teams, business units, column security |
| UI modernization | Fluent 2 screen templates and modern controls [9] | header and navigation refresh (GA), display density options (preview) [9] |
| AI authoring (December 2026) | canvas authoring agent plugin generally available [9] | model app-builder skill (GA) and generative pages [9][10] |
| License for users | Microsoft 365 for standard connectors; premium for Dataverse, premium or custom connectors [3] | premium for every user, because the data is in Dataverse [3] |

Two rows deserve a closer look before you decide: offline and delegation. Both have caught teams that picked a canvas app on SharePoint because it looked cheaper.

### Offline: read the conditions, not the headline

The ipyjoPcj3b0 video says canvas apps "work offline on smartphones". That is true only under conditions. Microsoft states that offline for canvas apps works "while running the apps using the native Power Apps Mobile players on iOS, Android, and Windows" and that "Canvas apps running in web browsers can't run offline" [7]. If the app uses Dataverse, offline support is built in. If it does not, you build your own cache with collections and `LoadData` and `SaveData` [7]. That path has hard limits: about 30 to 70 MB of available memory, only 1 MB inside Teams, and no automatic merge of conflicts when the device comes back online [7].

Model-driven apps have an offline-first mode on mobile. The maker enables the tables that should be available offline in the app designer, and sync needs a connection to Dataverse [6].

The practical rule: serious offline work means Dataverse either way. A canvas app on SharePoint with homemade offline logic is a prototype, not a field app. Our blog post on [offline canvas apps with Dataverse sync and conflicts](https://www.m365.fm/community/u/mirko-p/blog/offline-canvas-apps-in-power-apps-dataverse-sync-and-conflicts/) goes deeper.

### Delegation: the quiet data bug

When a canvas app queries a source, Power Apps tries to delegate the query so the data source does the filtering. When it can't, Power Apps loads the first rows and filters them locally. The default limit is 500 records, and you can raise it "to a maximum of 10,000 records" [8]. Microsoft's warning is blunt: "If you're not careful, a user might think a partial answer is the complete answer" [8].

Model-driven apps do not have this class of problem in their views and forms, because Dataverse runs the query. Custom pages and canvas apps on Dataverse can still hit it with non-delegable formulas. Unit 2 explains delegation in Power Fx. For fixes on large tables, see [fix Power Apps delegation warnings](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/).

## Licensing: the decision people make by accident

This is the part teams discover after the pilot. The rules are short.

- Microsoft 365 users can run standalone apps that extend Microsoft 365 "using standard connectors". There is "no limit on the number of applications" [3].
- "A standalone Power Apps or Power Automate plan license is required to access all Premium, on-premises, and custom connectors" [3].
- "Accessing an environment with Dataverse requires all users to have a corresponding standalone Power Platform license for each service being utilized" [3].

Since a model-driven app cannot exist without Dataverse [1], every user of a model-driven app needs a premium license. A canvas app needs one the moment it touches Dataverse, a premium connector such as SQL Server, an on-premises gateway or a custom connector [3]. The app type does not decide the license. The data source does.

The current options, as of December 2026 [3][4]:

| Plan | Price | Use |
|---|---|---|
| Power Apps Premium | $20 per user per month; $22 from January 1, 2027 | unlimited apps and websites for that user |
| Power Apps Premium, 2,000-seat minimum | $12; $14 from January 1, 2027 | large rollouts |
| Power Apps per app | $5 per user per app per month | one app or one Power Pages site, stackable |
| Power Apps pay-as-you-go (preview) | billed through an Azure subscription per active user per month | one app, users who use it rarely |

The January 2027 increase applies to new purchases and renewals with a term starting on or after January 1, 2027. Existing subscriptions keep their price until the term ends, and Power Apps rights included in Microsoft 365 and Dynamics 365 are not affected [4].

Two details matter for the canvas versus model-driven decision:

1. **Custom pages do not change the license.** A custom page "follows the license for the model-driven app" and does not count toward app limits, because it is treated as a page, not an app [2].
2. **Embedded canvas components count as one app with the model-driven app.** The licensing FAQ states that "Embedded canvas components within the model-driven app are recognized as a single app" [3]. This matters for per app licensing.

## When a canvas app wins

Choose canvas when most of these are true:

- **The task is narrow and visual.** Report damage with a photo, check in at a site, scan a barcode, approve one request type. The video calls this the "daily bread" of canvas apps.
- **The data stays where it is.** The app reads a SharePoint list, a SQL table and an Excel tracker that nobody will migrate. One screen can combine them without moving any data.
- **The device shapes the design.** Phones on a factory floor need large touch targets and camera access. You design for that one form factor.
- **Branding is part of the requirement.** A kiosk, a visitor check-in or an event app must match a design system.
- **You need a prototype this week.** A canvas app is the fastest way to show a working idea before you invest in a data model.
- **Users have only Microsoft 365 licenses**, and the app can stay on standard connectors [3].

The cost is maintenance. The video is honest about it: canvas apps get messy as they grow, with hundreds of formulas spread over screens and nobody sure what a button does. Plan for it from the first screen: name controls, use components, keep formulas in named formulas or user-defined functions where you can, and keep one owner.

## When a model-driven app wins

Choose model-driven when most of these are true:

- **You build a system of record.** Accounts, contacts, contracts, cases, assets. Many tables with lookups and one-to-many relationships.
- **The process has stages.** Onboarding, claims, change requests. Business process flows guide users through stages, with up to 30 stages per process and up to five tables in a multi-table process [5]. In a canvas app you would build your own small workflow engine.
- **Security is part of the design.** Different roles see different rows and columns. Dataverse security roles, business units and column security apply in forms and views (unit 7).
- **Users work in the app all day on a desktop.** Views, filters, charts, bulk edit and search come without custom screens.
- **Auditing and compliance matter.** Dataverse auditing and the platform's consistent forms make reviews easier than a set of canvas screens with Patch formulas.
- **Several teams share the data.** One data model, several model-driven apps with different sitemaps, all on the same tables.

The cost is layout freedom. You cannot move a field two pixels to the left. For most back-office users, that consistency is the point. Where a part of the app really needs a custom layout, a custom page fills the gap.

## The hybrid pattern: custom pages and two apps on one data model

The question is rarely "canvas or model-driven" for the whole solution. Two hybrid patterns cover most real projects.

### Pattern 1: model-driven app with custom pages

A custom page is "a new page type within a model-driven app, which brings the power of canvas apps into model-driven apps" [2]. It can be a full page, a dialog or a side pane, built in Power Apps Studio with Power Fx, and it can use Dataverse "and all of the connectors for Power Apps" [2]. Microsoft recommends custom pages over embedded canvas apps "for tighter integration and better performance" [2].

Limits to plan for, as of December 2026 [2]:

- Do not exceed 25 custom pages in one model-driven app, or users wait longer after each publish.
- Existing standalone canvas apps cannot be reused as custom pages. The structure is different.
- Each custom page is a separate solution component, and one maker edits one custom page at a time.
- Custom pages in Teams model-driven apps and in the mobile app while online are still in public preview.

### Pattern 2: model-driven for the office, canvas for the field

Back-office staff use a model-driven app with views, business process flows and dashboards. Field staff use a small canvas app on their phones that shows only "my jobs today" and captures photos and signatures. Both apps run on the same Dataverse tables, so the security model applies to both. This is the hybrid approach both videos recommend, and it is the most common architecture we see in practice.

### Where generative pages fit

A newer, third kind of page exists inside model-driven apps: generative pages. You describe a page, and AI generates React code that works with up to six Dataverse tables [10]. Since September 2026 they can also sit inside a model-driven form, and connector support is in public preview [9]. For the canvas versus model-driven decision, the important point is this: generative pages live only in model-driven apps [10]. They add one more reason to put the data in Dataverse. How to use them safely, and where plans and Power Apps vibe fit, is the topic of [unit 4](https://www.m365.fm/learn/course/power-platform-advanced/power-apps-plan-designer-power-pages/).

## A decision matrix you can score

The ipyjoPcj3b0 video ends with a four-question framework. We turned it into a matrix you can fill in during a workshop. Score each row from 0 to 2 for model-driven. A total of 8 or more points to model-driven, 4 or less to canvas, anything in between to the hybrid pattern.

| # | Question | 0 points | 1 point | 2 points |
|---|---|---|---|---|
| 1 | Where does the data live in two years? | SharePoint, Excel or an external system that stays | mixed | Dataverse |
| 2 | How many related tables? | one or two | three or four | five or more with lookups |
| 3 | Is there a staged process? | no | informal steps | fixed stages with rules |
| 4 | Who uses it and how? | occasional users on phones | mixed | office staff all day |
| 5 | Do roles see different rows or columns? | no | a few exceptions | yes, by design |
| 6 | How important is pixel-level layout? | essential | nice to have | not important |
| 7 | Do all users already have premium licenses? | no, and no budget | some | yes |

This is our own heuristic, not a Microsoft rule. It works because it forces the team to talk about data, process and licenses before anyone opens a designer.

### Four questions for the first meeting

If you do not have time for the matrix, ask these four in the first meeting:

1. **Where does the data live today, and where must it live in two years?** If the answer is Dataverse, model-driven is the default.
2. **How many tables and relationships?** One or two: canvas. Five or more with lookups: model-driven.
3. **Who uses it and on what device?** Field workers on phones: canvas. Office staff all day: model-driven.
4. **What licenses do the users already have?** Microsoft 365 only: a canvas app on standard connectors. Premium: either.

## Worked example 1: equipment inspections for 60 technicians

**Scenario.** A manufacturer wants technicians to inspect 400 machines monthly. Each inspection has 20 checklist items, photos and a signature. Supervisors want a list of failed inspections. Data lives today in an Excel file on SharePoint. Technicians have Microsoft 365 E3 only. Halls have poor Wi-Fi.

**Scoring.** Data in two years: Dataverse would help, but Excel is today's reality (1). Tables: machines, inspections, checklist answers (1). Staged process: no (0). Users: phones in the field (0). Row security: no (0). Layout: large buttons and camera matter (0). Licenses: none (0). Total: 2. Canvas.

**But offline changes the picture.** Reliable offline needs the built-in Dataverse offline path [7]. A SharePoint list with `LoadData` and `SaveData` gives you 1 MB in Teams, 30 to 70 MB in the app, and no conflict resolution [7]. With 60 technicians working without signal for hours, that is a risk.

**Decision.** Canvas app on Dataverse with offline enabled, plus a small model-driven app for the two supervisors.

**License math (illustrative).** 62 users × $20 = $1,240 per month today. On renewal after January 1, 2027: 62 × $22 = $1,364 per month [4]. If only the canvas app is used, per app at $5 would be 62 × $5 = $310 per month, but the supervisors' second app needs a second per app license each [3]. The team chose per app licenses: 60 × $5 + 2 × $10 = $320 per month.

## Worked example 2: a contract management system that started as a canvas app

**Scenario.** A legal team built a canvas app on three SharePoint lists two years ago: contracts, parties and renewals. It now has 14 screens, 600 formulas and one maker who is about to leave. Users complain that searches "miss contracts". The team wants approval stages and wants HR contracts hidden from sales.

**Diagnosis.** The missing results are delegation: a non-delegable `Search` over a list larger than the configured row limit returns partial results without an error [8]. The new requirements (stages, row security) are model-driven strengths [1][5].

**Migration path.**

1. Create a solution and a publisher in a development environment (unit 19 covers pipelines).
2. Build the Dataverse tables: Contract, Party, Renewal, with lookups instead of text columns (unit 5).
3. Migrate the list data with a dataflow or a one-time flow. Keep the lists read-only for 30 days.
4. Build a model-driven app with a main form, three views and a business process flow with the stages Draft, Legal review, Signed, Active [5].
5. Rebuild only the one screen that users loved, the renewal calendar, as a custom page [2].
6. Set security roles and a business unit for HR so HR contracts stay out of sales views (unit 7).
7. Test as a normal user, not as a System Administrator.

**Result.** Fewer formulas to maintain, no delegation trap in views, stages and row security from configuration. The cost: 25 legal and sales users now need premium licenses, which was the trade-off the team accepted.

## Common mistakes and how to avoid them

| Mistake | Why it hurts | Better |
|---|---|---|
| Choosing by look and feel in the first demo | the first screen says nothing about year two | score data, process and licenses first |
| Building a canvas app on SharePoint "because it's free", then adding a SQL source | the app becomes premium for every user overnight [3] | decide the data platform before the first screen |
| Ignoring delegation warnings | users see partial results without an error [8] | delegable functions, Dataverse views, or a model-driven view |
| Promising offline on a browser-based canvas app | browsers can't run canvas apps offline [7] | native mobile player and Dataverse offline |
| Rebuilding stages with variables and screens | a homemade workflow engine nobody can maintain | business process flows in a model-driven app [5] |
| Embedding canvas apps in model-driven forms for new work | weaker integration and performance | custom pages [2] |
| One huge canvas app for everyone | slow, fragile, one owner | separate apps per role on one data model |
| Building in the default environment | no ALM, everyone is a maker | a solution in a development environment (unit 8) |

## Limits and licensing (as of December 2026)

- **Model-driven apps:** Dataverse only [1]. Every user needs a premium license (Power Apps Premium, per app or pay-as-you-go) [3].
- **Canvas apps:** free with Microsoft 365 on standard connectors; premium with Dataverse, premium, on-premises or custom connectors [3].
- **Price change:** Power Apps Premium goes from $20 to $22 per user per month, and the 2,000-seat tier from $12 to $14, for terms starting on or after January 1, 2027 [4].
- **Custom pages:** follow the model-driven license; keep to 25 or fewer per app; Teams and mobile online support in preview [2].
- **Business process flows:** up to 10 active processes per table, 30 stages per process, five tables in a multi-table process [5].
- **Delegation:** 500 rows by default, up to 10,000 [8].
- **Offline canvas apps:** native players only; 30 to 70 MB for collections, 1 MB in Teams [7].
- **Generative pages:** model-driven apps only, up to six Dataverse tables per page [10].

## FAQ

### What is the difference between canvas and model-driven apps?

Canvas apps start with a blank screen. You design every control and connect any of many data sources with Power Fx. Model-driven apps start with Dataverse tables, and forms, views and navigation are generated from components you configure [1].

### Do model-driven apps always need a premium license?

Yes. Model-driven apps cannot exist without Dataverse [1], and every user accessing an app on Dataverse needs a standalone Power Apps license, such as Power Apps Premium or per app [3].

### Can a canvas app use Dataverse?

Yes. Canvas apps can connect to Dataverse and many other sources [1]. As soon as they do, the users need a premium license, just like for a model-driven app [3].

### Which is better for mobile and offline use?

For phones, canvas apps give you layout control and device features. For offline, both rely on Dataverse for robust sync: canvas apps have built-in offline for Dataverse in the native players [7], and model-driven apps have an offline-first mode [6]. Browser-based canvas apps cannot run offline [7].

### Can I combine canvas and model-driven apps?

Yes. Use custom pages to add canvas-style pages to a model-driven app [2], or build a model-driven app for office staff and a canvas app for field staff on the same Dataverse tables.

### Are canvas apps being retired?

No. Microsoft keeps investing in canvas apps: in September 2026 it made the canvas authoring agent plugin generally available and added Fluent 2 screen templates [9]. Some videos, including the first video of unit 4, argue that you should stop building them by hand. That is an opinion, not a retirement.

### How do I move from a canvas app on SharePoint to a model-driven app?

Model the tables in Dataverse first, migrate the data, build forms and views, and rebuild only the screens that need custom layout as custom pages. Worked example 2 above shows the steps.

## Conclusion and next steps

Canvas versus model-driven is a data decision before it is a design decision. If your data, process and security belong in Dataverse, start with a model-driven app and add custom pages where users need freedom. If the job is a narrow task on a phone with data that will stay where it is, build a canvas app and watch delegation and offline limits. In both cases, decide the license before the pilot, because the January 2027 price change makes late surprises more expensive.

**Your next steps**

- [ ] Score your next app idea with the decision matrix above
- [ ] List every data source of your existing canvas apps and mark the premium ones
- [ ] Check your largest canvas app for delegation warnings
- [ ] Try one custom page in a model-driven app in a development environment
- [ ] Continue with unit 4 on [AI-built apps and Power Pages](https://www.m365.fm/learn/course/power-platform-advanced/power-apps-plan-designer-power-pages/), then unit 5 on [Dataverse data modeling](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-data-modeling/), or go back to the [course overview](https://www.m365.fm/learn/course/power-platform-advanced/)

Related reading on m365.fm: [Canvas apps and record-level security in Dataverse](https://www.m365.fm/community/u/mirko-p/blog/canvas-apps-record-level-security-dataverse-beyond-roles/) · [Modern data grid vs gallery](https://www.m365.fm/community/u/mirko-p/blog/power-apps-modern-data-grid-vs-gallery-when-to-use-which/) · Unit 7: [Dataverse security roles](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-security-roles/) · Glossary: [canvas app](https://www.m365.fm/entity/canvas-app/), [model-driven app](https://www.m365.fm/entity/model-driven-app/), [custom pages](https://www.m365.fm/entity/custom-pages/), [Power Apps delegation](https://www.m365.fm/entity/power-apps-delegation/), [Power Apps Premium](https://www.m365.fm/entity/power-apps-premium/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Overview of building a model-driven app (last updated January 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview (S)
2. Model-driven app custom page overview (last updated March 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-overview (S)
3. Power Platform licensing FAQs (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S)
4. Power Apps Premium price update (September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
5. Business process flows overview (last updated August 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/business-process-flows-overview (S)
6. Mobile offline overview (last updated May 29, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/mobile/mobile-offline-overview (S)
7. Develop offline-capable canvas apps (last updated March 18, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/offline-apps (S)
8. Understand delegation in a canvas app (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview (S)
9. Treacy, T.: What's new in Power Platform: September 2026 feature update (September 17, 2026). Microsoft Power Platform Blog. https://microsoft.com/en-us/power-platform/blog/power-apps/whats-new-in-power-platform-september-2026-feature-update (S)
10. Generative pages in model-driven apps (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/model-driven-apps/generative-pages (S)
11. Create virtual tables using virtual connector providers (last updated May 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-virtual-tables-using-connectors (S)

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 3 "Canvas or model-driven?". Videos: TI-e5weNV7M "Canvas vs Model Driven: Which Power Apps Path Should You Pick?" (no transcript or summary in our data, content not reviewed), ipyjoPcj3b0 "Canvas App vs Model-Driven App: Which Power App to Choose" (German transcript and English summary reviewed).
- Video flags: ipyjoPcj3b0 says canvas apps "work offline on smartphones" without conditions; Learn limits offline to native players and recommends Dataverse [7] (flagged in the text). Its branding example "customer portal" fits Power Pages better than a canvas app (not used).
- Boundaries: unit 2 (Power Fx, delegation basics) linked; unit 4 (generative pages, plans, vibe) only one paragraph; unit 5 (data modeling), unit 7 (security), unit 8 (environments), unit 19 (ALM) linked only.
- Not from a source: the scored decision matrix (our heuristic, said so in the text), both worked examples and their license math (illustrative), maintenance tips for canvas apps (named formulas, components), and the "most common architecture" remark.
- The Learn guidance page "Determining which type of app to make" (power-apps/guidance/planning/app-type) now redirects to the plans page; not cited.
- Example arithmetic: 62 × $20 = $1,240; 62 × $22 = $1,364; 62 × $5 = $310; 60 × $5 + 2 × $10 = $320. Assumes per app $5 list price from [3]; the per app price is not affected by the January 2027 change [4].
- Volatile: prices [3][4], custom page preview rows [2], September 2026 features [9], generative page limits [10]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 3 section of `microsoft-power-platform-guide.md`, the German transcript and summary of ipyjoPcj3b0, and 10 sources opened today.
- Re-verified today: model-driven definition and comparison table [1]; custom page limits, licensing and preview rows [2]; license quotes and per app price [3]; price change dates [4]; BPF limits [5]; offline conditions [6][7]; delegation limits (maximum is 10,000, not 2,000) [8].
- Internal links checked in repo data: course page (2x), units 2, 4, 5, 7 (slug list); blog posts offline-canvas-apps-in-power-apps-dataverse-sync-and-conflicts, fix-power-apps-delegation-warnings-large-dataverse-tables, canvas-apps-record-level-security-dataverse-beyond-roles, power-apps-modern-data-grid-vs-gallery-when-to-use-which (all approved, publish true in imports/blog/en); entities canvas-app, model-driven-app, custom-pages, power-apps-delegation, power-apps-premium, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Open: TI-e5weNV7M was not reviewed (no transcript in repo).
- Word count (`wc -w`, H1 to end of conclusion): 4218.

### Round A: fact check 2026-12-04

- Re-checked today: [2] custom page license, 25-page guidance, preview rows; [3] per app $5 per user per app, stackable, one Power Pages site, embedded canvas = one app, Dataverse access sentence; [4] price change; [5] BPF limits (10 active, 30 stages, 5 tables); [7] offline conditions and LoadData limits; [8] delegation maximum 10,000 (writer issue confirmed); [9] September 2026 features; [10] six tables, model-driven only.
- Corrections: display density marked preview and header refresh and model app-builder skill marked GA per [9]; pay-as-you-go marked preview per [3]; "Since 2026" for generative pages removed (start date not verified).
- Open: TI-e5weNV7M still not reviewed (no transcript).

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer; keyword in H1, intro and H2s; meta title 49 and description 146 characters; FAQ 7 questions; course page 2x; previous (unit 2) and next (unit 4) links correct.
- Expert: "Dataverse only" was misleading without virtual tables. Added a paragraph and a table note: virtual tables expose SQL Server, SharePoint and other sources to model-driven apps, still under the Dataverse license rules. New source [11] opened today (last updated May 7, 2026).
- Open: TI-e5weNV7M still not reviewed (no transcript).
- Word count (`wc -w`, H1 to end of conclusion): 4,294.
