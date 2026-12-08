# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Apps Types Explained: Pick Your First App (2026) (54 characters) |
| Meta description | Power Apps types explained for beginners: canvas, model-driven and code apps, what each costs and how to pick the right one for your first project. (147 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/power-apps-types-explained/` |
| Main keyword | Power Apps types |
| Search intent | Beginner orientation: "What kinds of Power Apps exist, how do they differ, and which one should I build first?" Audience: business users and new makers who open make.powerapps.com for the first time, team leads who sponsor a first app |
| Secondary keywords | types of Power Apps, canvas app vs model-driven app for beginners, which Power App should I build, Power Apps app types explained, first Power Apps project, Power Apps license for my first app, what is a model-driven app, what is a canvas app |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4582 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Power Apps types explained" and "types of Power Apps canvas model-driven which to choose beginners". The first page holds Microsoft Learn training units ("Determine which type of app to make", "Differentiate between canvas apps and model-driven apps", "Create apps"), the Learn guidance page "Determining which type of app to make" in several locales, book chapters from O'Reilly and Packt, community webinar threads from 2020 and 2022 ("Canvas vs Model-Driven vs Portals Explained"), the SSW rules page and consultancy blogs (Withum, Hitachi Solutions).

| Page | approx. words | Strengths | Gaps for a beginner |
|---|---|---|---|
| Microsoft Learn training units on app types | 400 to 800 | official definitions, short comparison | no first-project guidance, no license check, no mention of code apps |
| Learn "Overview of building a model-driven app" | 1,200 | the official comparison table | written for model-driven makers; assumes you know Dataverse |
| Community webinars and book chapters | 1,000 to 3,000 | walkthroughs | from 2020 to 2023: still call Power Pages "portals", no Copilot, no generative pages, no code apps |
| Consultancy blogs (Withum, Hitachi, SSW) | 800 to 1,500 | feature lists | aimed at architects, no plain language, no 2026 prices |

**Gaps this article fills:** Most ranking pages either list features for architects or are several years old. None walks a beginner from "I have an idea" to "I know which button to press in make.powerapps.com", checks the license question before the first click, or places the newer options (code apps, generative pages, Copilot) in the picture without overwhelming the reader. This article gives plain definitions, a five-question decision path, the exact first steps for each type, two worked examples for typical first projects, and a short list of beginner mistakes. The deeper comparison for practitioners (scored matrix, offline details, migration) belongs to the sister course Power Platform Advanced and is not repeated here.

---

# Power Apps Types Explained: Which App to Build First

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Power Apps has two main app types for makers: canvas apps, where you design the screen first and connect almost any data, and model-driven apps, where you model your data in Dataverse first and the screens are generated for you [1][3]. A third type, code apps, is for professional developers who write web code with frameworks such as React or Vue [8]. For a first project, build a canvas app if the job is a small task on existing data, and a model-driven app if you need many related records, a process and different roles. Check the license before you start: Dataverse and premium connectors need a paid Power Apps license for every user [4].

> **Key takeaways**
> - Microsoft's own overview names two app types you build in the maker portal: canvas and model-driven [1]. Code apps are a developer option on top [8].
> - Canvas apps are "a blank design surface" where you drag and drop controls [2]. Model-driven apps cannot exist without a data model in Dataverse [3].
> - Model-driven apps are automatically responsive and accessible. Canvas apps are only responsive if you design them that way [3].
> - The license follows the data, not the app type. Standard connectors such as SharePoint are included with Microsoft 365. Dataverse, premium, on-premises and custom connectors need a standalone license [4].
> - Power Apps Premium costs $20 per user per month and rises to $22 for terms starting on or after January 1, 2027 [4][5].
> - A beginner's first app should solve one small, real problem. Pick the type by asking where the data lives and how the work flows, not by how the designer looks.

> **About this unit:** This is unit 3 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free video course for beginners on m365.fm with a final test and a certificate from M365.FM. This unit helps you choose the right app type for your first project. The previous unit covers [first flows and Power Fx](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-for-beginners/). The next unit covers [code apps](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-code-apps/) in more detail.

## What "Power Apps" actually means

Power Apps is not one app. Microsoft describes it as "a suite of apps, services, and connectors, as well as a data platform, that provides a rapid development environment to build custom apps for your business needs" [1]. When you open the maker portal at make.powerapps.com, you are not opening an app. You are opening a workshop that can produce different kinds of apps.

Microsoft's overview page puts it plainly: "With Power Apps, you can create two types of apps: canvas and model-driven" [1]. It also names the two designers behind them. Power Apps Studio "is the app designer you use to build canvas apps", and the app designer for model-driven apps "lets you define the sitemap and add components to build a model-driven app" [1].

Most confusion comes from three things that sound like more app types but are something else:

- **Code apps** are real apps, but you do not build them in the maker portal. Developers write them in their own code editor and push them to Power Platform [8]. Unit 4 covers them.
- **Power Pages** builds websites for people outside your organization. It used to be called Power Apps portals. Unit 5 covers it.
- **Copilot, plans and generative pages** are ways to build apps faster with AI. They still produce canvas apps, model-driven apps or pages inside model-driven apps [1][7]. Unit 12 covers them.

So for your first project, the real choice is between canvas and model-driven. The two videos of this unit focus on exactly that choice. One of them sums it up in a line worth remembering: the difference is not how the app looks, it is where you start.

## Canvas apps in plain words

Microsoft's definition is short: "Canvas apps are custom business applications you can create in Microsoft Power Apps without writing code. Think of a canvas as a blank design surface where you can drag and drop components to build exactly the user interface you need" [2].

You start with a screen and place controls on it: labels, text inputs, buttons, galleries that show a list of records and forms that edit one record. Then you connect a data source and write small Power Fx formulas on the control properties. Unit 2 introduced Power Fx, the formula language that works a lot like Excel.

### Where canvas apps get their data

Microsoft lists the main options [2]:

- **Dataverse** "as your primary data store for business applications with built-in security, logic, and data management"
- **SharePoint**, to "build apps on top of SharePoint lists to extend your existing collaboration workflows"
- **Excel** workbooks "stored in cloud storage like OneDrive or SharePoint"
- **SQL Server and Azure SQL** for "enterprise data scenarios"
- **Other connectors**: "hundreds of available connectors for services like Dynamics 365, Salesforce, and more"

This is why beginners like canvas apps: you can build on the SharePoint list your team already uses without moving any data.

### Where canvas apps run

Canvas apps run "on Windows, in a web browser, or on an iOS or Android device" [2]. You can also "embed apps directly in SharePoint, Power BI, and Microsoft Teams" [2]. That makes them a good fit for phones, for tablets on a shop floor and for small tools that live inside a Teams channel.

### What you have to build yourself

Freedom has a price. You build every screen, form, validation and navigation step yourself. As the unit video puts it: if you want a save button that checks required fields, you write that formula.

Microsoft's comparison table says the same thing in neutral words. Canvas apps give you "full control" of the user interface, but app consistency is "often low, given the significant control the designers have of the user experience", and they are "only responsive if designed in this way" [3]. In other words: a canvas app is as good as the person who builds it.

## Model-driven apps in plain words

A model-driven app works the other way round. Microsoft explains the name like this: "Although we call them model-driven apps, it's often easier to think of them as data model driven apps. This is because, without a data model housed within Microsoft Dataverse, you can't create a model-driven app" [3].

You start with tables in Dataverse. A table is like a list with columns, but with proper data types, relationships and security built in. Unit 6 explains Dataverse for beginners. Once your tables exist, you build the app by "adding components such as forms, views, charts, and dashboards to tables using an app designer tool" [3]. Relationships connect the tables "in a way that permits navigation between them and ensures that data isn't repeated unnecessarily" [3].

### What you get for free

Microsoft lists several things a model-driven app does without extra work [3]:

- It is "accessible and responsive automatically". The same app works on a desktop browser and on a phone.
- Navigation between related records is "automatic, provided relationships exist". Open a customer and you see the customer's orders. Open an order and you see its lines.
- Moving the app between environments is "simple". For canvas apps it is "potentially complex given that the datasources might need to be updated".
- Speed of creation is "rapid", once the data model exists.

### The real work: the data model

Microsoft is honest about where the time goes: "A large part of the time spent building the app is dedicated to modeling the business data and in some case to defining the business processes" [3]. The full making process has five areas: modeling business data, defining business processes, composing the app, configuring security roles and sharing the app [3].

For a beginner, a model-driven app feels slow on day one and fast on day thirty.

### What you cannot do

The user interface control is "limited, predominantly customization" [3]. You cannot move a field two pixels to the left. The unit video warns about teams that spent weeks forcing a model-driven form to look like a custom screen, only to see it break after an update. If pixel-perfect design matters, start elsewhere.

## The two types side by side

Here is Microsoft's own comparison, shortened for beginners [3]:

| Question | Canvas app | Model-driven app |
|---|---|---|
| Where is the data? | Dataverse and many other sources through connectors | Dataverse only |
| How do I build? | Place controls and write Power Fx | Configure forms, views and dashboards on tables |
| How much design control? | Full control | Limited, mostly customization |
| Does it fit phones automatically? | Only if you design it that way | Yes, automatically responsive |
| Navigation between related records | Only where you build it | Automatic when relationships exist |
| Accessibility | You design it in | Built in |
| How fast to build? | Depends on how complex your design is | Rapid once the data model exists |

The unit video offers an image: a canvas app is a house you build from scratch, plumbing included. A model-driven app is a finished office where you decide who sits where, but cannot move the walls.

## Where the newer options fit

Microsoft has added several newer ways to build apps. You do not need them all, but you should know where they sit.

**Copilot and plans.** The overview says "Power Apps and Microsoft Copilot let you describe the app you want and AI designs it" [1]. Plans in Power Apps is "a copilot-first development tool that lets you quickly create comprehensive business solutions" [1]. These tools still create canvas apps, model-driven apps and Dataverse tables. They speed up the start but do not remove the type decision (unit 12).

**Generative pages.** These are pages you describe in natural language and AI builds for you. Microsoft states that "generative pages are currently only supported in model-driven apps" and that "you can link up to six Dataverse tables to a single page" [7]. When you create them in make.powerapps.com, only US English is supported as a prompting language, and in-browser authoring requires an environment in the United States, Great Britain, Australia or Singapore [7]. As of December 2026, some parts such as connector support are still in preview [7].

**Embedded canvas and custom pages.** You can bring canvas-style screens into a model-driven app. A custom page brings canvas flexibility into a model-driven app as a full page, dialog or pane (generally available) [9]. For licensing, "embedded canvas components within the model-driven app are recognized as a single app" [4]. For a first project, pick one type.

**Code apps.** These are web apps written by developers in a code editor with frameworks such as React or Vue, and then run on Power Platform [8]. They need an admin to switch them on per environment and a premium license for every user [8]. The [next unit](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-code-apps/) explains them.

## Check the license before your first click

Many first projects stall after the demo because nobody checked the license. The rules depend on the data source, not on the app type.

What Microsoft 365 already gives you, as of December 2026 [4]:

- "There's no limit on the number of applications. Customers can continue to run standalone apps to extend and customize Microsoft 365 using standard connectors."
- SharePoint, Outlook, Teams and other standard connectors fall under this right.

What needs a paid Power Apps license, as of December 2026 [4]:

- "A standalone Power Apps or Power Automate plan license is required to access all Premium, on-premises, and custom connectors."
- "A standalone Power Apps, Power Automate, or Copilot Studio plan is still needed to run apps/flows/bots with Dataverse."

Because a model-driven app always runs on Dataverse [3], every user of a model-driven app needs a paid license. A canvas app on a SharePoint list does not. The same canvas app needs one the moment you add a Dataverse table or a premium connector such as SQL Server.

The current list prices, as of December 2026 [4][5]:

| Plan | Price | What the user gets |
|---|---|---|
| Power Apps Premium | $20 per user per month; $22 for terms starting on or after January 1, 2027 | build and run unlimited custom apps and access unlimited websites |
| Power Apps Premium, 2,000+ users | $12 per user per month; $14 from January 1, 2027 | the same, for large rollouts |
| Power Apps per app | $5 per user per app per month | one custom app or one Power Pages website, in one environment |
| Pay-as-you-go | billed per active user per month through an Azure subscription | one app, paid only for users who used it that month |

Three details for beginners:

1. The January 2027 increase applies to "new purchases, renewals, and co-terminations" with a term starting on or after January 1, 2027. "Existing subscriptions will retain their current price through the end of their subscription term" [5].
2. Power Apps rights included in Microsoft 365 plans and Dynamics 365 plans are not affected by the change [5].
3. Building is free. Microsoft states "You can build Power Apps for free", but "you need a license to play the apps you make" [1]. A 30-day trial exists [1]. "Starting November 15, 2026, signing up for the Developer Plan no longer creates a developer environment" [4]. Ask your admin where you should build.

## Five questions that pick your first app type

You do not need a scoring sheet for a first project. Answer these five questions in order. The first clear answer usually decides.

**1. Where does the data live today, and does it have to stay there?**
If the data sits in a SharePoint list, an Excel file in OneDrive or another system you cannot move, start with a canvas app. Canvas apps connect to all of these [2]. If the data does not exist yet, or it is in spreadsheets everybody wants to get rid of, you are free to put it in Dataverse.

**2. How many kinds of records are involved?**
One list of requests, one checklist, one log: canvas app. Customers, contacts, orders, order lines and invoices that point at each other: model-driven app. Navigation between related records is automatic there [3]. In a canvas app, you would build every link yourself.

**3. Is there a process with stages?**
If records move through clear stages with different people responsible (new, checked, approved, done), a model-driven app gives you structure for that. If the job is "fill in and submit", a canvas app is enough. Approval steps alone can also live in a flow, as unit 2 showed.

**4. Who uses it, and on what device?**
A small team on phones, maybe with the camera: canvas app. Office staff who work in the app for hours each day on a large screen: model-driven app. Model-driven apps are responsive automatically [3], but a canvas app designed for one phone task is often nicer to use on that phone.

**5. Can you pay for premium licenses?**
If the answer is no, you are limited to standard connectors, which means a canvas app on SharePoint or Excel [4]. That is fine for many first apps. Just be honest about it before you design something that needs Dataverse.

If the answers point in different directions, let questions 1 and 5 win for your very first app. A small canvas app that people use next week teaches you more than a model-driven app waiting for a license approval.

## How to start each type in make.powerapps.com

These are the first steps for each path. Menu labels in the maker portal change from time to time, so look for the words, not the exact position.

### Your first canvas app

1. Sign in at make.powerapps.com and check the environment name in the top right. Use the environment your admin gave you for learning or building, not a random one.
2. Choose how to start. Microsoft offers several ways [2]: build through conversation with Copilot, generate an app automatically from data, start from a blank canvas, or start from Dataverse, a SharePoint list or Excel data.
3. For a first app, start from your data. Microsoft's advice for generated apps: "After you generate an app automatically, customize its default appearance and behavior based on your users' workflows" [2]. You get a working list, detail and edit screen in seconds and can learn by changing it.
4. Give screens and controls clear names, for example `galRequests`.
5. Save, publish and share the app with two or three test users. Watch them use it.

### Your first model-driven app

1. Check that your environment has Dataverse and that you and your test users have a premium license or a trial [4].
2. Sketch the tables on paper first: what are the "things" (requests, customers, assets), which columns does each need, and how do they relate. Microsoft says this is where most of the time goes [3].
3. Create the tables in Dataverse. Add only the columns you need now.
4. Create a new model-driven app and add your tables. Then adjust the main form and the default view for each table. The app designer builds the navigation (the sitemap) for you [1].
5. Assign a security role and share the app. Unit 9 explains the basics of who sees which data.

### If you are not sure yet

Microsoft recommends a planning step for new makers: "If you're new to Power Apps and want to turn your ideas into a working solution, start with Planning a Power Apps project" [2]. You can also use plans in Power Apps to describe your scenario in natural language and let Copilot propose tables and app types [1]. Treat the proposal as a draft. You still own the decision.

## Worked example 1: a room booking tool for one office

**The situation.** A 25-person office books two meeting rooms in a shared Excel file, with weekly double bookings. The office manager wants a phone app. Everybody has Microsoft 365, nobody has a Power Apps license.

**The five questions.**

| Question | Answer | Points to |
|---|---|---|
| Where is the data? | Excel file, can move to a SharePoint list | canvas |
| How many record types? | one: bookings (rooms are just two choices) | canvas |
| Process with stages? | no, book and done | canvas |
| Who and which device? | everybody, mostly phones | canvas |
| Premium licenses? | no budget | canvas on standard connectors |

**The decision.** A canvas app on a SharePoint list. The office manager creates a list with columns for room, date, start, end and booked by. She starts a canvas app from the list, which gives her working screens right away [2]. She adds one formula on the save button that checks for overlapping bookings before saving.

**License math.** SharePoint is a standard connector, so the Microsoft 365 licenses cover all 25 users [4]. Extra cost: $0.

**What to watch.** The list will grow by a few hundred bookings each year. Canvas apps fetch only the first 500 records by default when a formula cannot be passed to the data source, and "a user might think a partial answer is the complete answer" [6]. She keeps filters simple (by date and room) and watches for the yellow warning triangle that Power Apps shows when a formula "can't be delegated" [6]. Unit 8 goes deeper into apps on SharePoint lists.

## Worked example 2: equipment loans for a school district

**The situation.** A school district lends laptops, cameras and projectors to 40 schools. Each item has a serial number and a repair history. Each loan has a requesting teacher, a school, an approval by the school's coordinator and a return date. The central IT team of six people manages everything in three spreadsheets. Coordinators at 40 schools should approve loans for their own school only.

**The five questions.**

| Question | Answer | Points to |
|---|---|---|
| Where is the data? | spreadsheets nobody wants to keep | free choice, Dataverse possible |
| How many record types? | items, loans, schools, repairs, all related | model-driven |
| Process with stages? | requested, approved, handed out, returned | model-driven |
| Who and which device? | IT team all day on desktops, coordinators a few minutes a week | model-driven |
| Premium licenses? | budget for the IT team and coordinators | model-driven possible |

**The decision.** A model-driven app on Dataverse. The IT team models four tables (Item, Loan, School, Repair) with relationships. Opening an item shows its loans and repairs without any extra work, because navigation follows the relationships [3]. Security roles restrict coordinators to their own school (unit 9).

**License math, as of December 2026.** 6 IT staff plus 40 coordinators = 46 users. All 46 only use this one app, so Power Apps per app at $5 per user per month costs $230 per month [4]. Power Apps Premium at $20 would cost $920, or $1,012 at $22 for a term starting in 2027 [4][5]. Per app is the cheaper choice here, as long as nobody needs a second premium app. The district checks the trial first and plans the purchase with the renewal date in mind.

**What to watch.** Start with the table sketch, not the forms. Most of the time goes into modeling the data [3], and a good sketch saves weeks of rework.

## Common beginner mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Picking the type by how the designer looks | Canvas feels familiar, model-driven feels stiff, so many start in canvas by habit | Ask where the data lives and how the work flows first |
| Building a canvas app on Dataverse without checking licenses | Every user suddenly needs a premium license [4] | Decide the data source and the license together |
| Building a customer-facing "portal" as a canvas app | Canvas apps are for people in your organization; external websites belong in Power Pages | See unit 5 before you promise external access |
| Forcing a model-driven form to look like a custom design | The UI control is "limited, predominantly customization" [3]; hacks break with updates | Accept the standard layout, or pick canvas |
| One huge canvas app for everything | Hundreds of formulas across screens nobody can maintain | One app per job; keep screens and names tidy |
| Ignoring delegation warnings | Searches silently miss records beyond the first 500 [6] | Fix the yellow triangles before you share the app |
| Promising offline use without checking | Offline support has conditions and works best with Dataverse | Read Microsoft's offline guidance first; the Advanced course covers it |

One unit video says canvas apps "work offline on smartphones" as if that were always true. Treat it as simplified. Built-in mobile offline is for Dataverse-based canvas apps and must be turned on; other sources need custom `LoadData` and `SaveData` work [10].

## Limits and licensing (as of December 2026)

- **Model-driven apps:** Dataverse only, so every user needs a premium license (Power Apps Premium, per app or pay-as-you-go) [3][4].
- **Canvas apps:** included with Microsoft 365 on standard connectors; premium with Dataverse, premium, on-premises or custom connectors [4].
- **Generative pages:** model-driven apps only, up to six Dataverse tables per page [7].
- **Code apps:** admin toggle per environment, premium license or equivalent for every user [8].

## FAQ

### What are the types of Power Apps?

In the maker portal you build two types: canvas apps and model-driven apps [1]. Developers can also build code apps in their own code editor and run them on Power Platform [8]. Power Pages, which builds external websites, is a separate product in the same family.

### What is the difference between a canvas app and a model-driven app?

A canvas app starts with the screen: you place controls and connect almost any data source [2]. A model-driven app starts with Dataverse tables, and its forms, views and navigation are generated from them [3]. Canvas gives design freedom; model-driven gives consistency and built-in responsiveness.

### Which Power App type is easiest for beginners?

A canvas app generated from an existing SharePoint list or Excel file is usually the easiest first step [2]. You get working screens right away and can learn by changing them. A model-driven app is easy to assemble too, but only after you have designed Dataverse tables.

### Do I need a premium license for a canvas app?

Not always. Canvas apps that use only standard connectors such as SharePoint are covered by Microsoft 365 [4]. As soon as the app uses Dataverse, a premium connector, an on-premises gateway or a custom connector, every user needs a standalone Power Apps license [4].

### Can I change the app type later?

Not with a button. Switching means rebuilding the app. If your data already lives in Dataverse, the rebuild is much easier because the tables stay.

### Is Copilot a new type of Power App?

No. Copilot and plans help you create apps by describing them in natural language [1]. The result is still a canvas app, a model-driven app or Dataverse tables. Generative pages add AI-built pages to model-driven apps [7].

### Are code apps better than canvas apps?

They are for a different audience. Code apps give developers full control with frameworks such as React or Vue [8], but you need to write and maintain code. For most business users, canvas and model-driven apps remain the right tools. Unit 4 explains when code apps make sense.

## Conclusion and next steps

The many names around Power Apps hide a simple choice. Canvas apps start with the screen and connect to almost any data. Model-driven apps start with the data model in Dataverse and generate a consistent app around it. Code apps are a developer option, and Copilot is a faster way to build either type. For your first project, look at where the data lives, how many kinds of records you have and whether you can pay for premium licenses. Then build something small that real people use next week.

**Your next steps**

- [ ] Write down one small problem in your team that an app could solve
- [ ] Answer the five questions above for it and pick canvas or model-driven
- [ ] Check with your admin which environment to use and whether you need a premium license or a trial
- [ ] Build the first version from your data in make.powerapps.com and share it with two test users
- [ ] Continue with unit 4 on [code apps](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-code-apps/), then read unit 6 on [Dataverse for beginners](https://www.m365.fm/learn/course/power-platform-foundations/what-is-dataverse/) and unit 8 on [apps on SharePoint lists](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharepoint-list/), or go back to the [course overview](https://www.m365.fm/learn/course/power-platform-foundations/)

Related reading on m365.fm: [Fix Power Apps delegation warnings](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/) · [Modern data grid vs gallery](https://www.m365.fm/community/u/mirko-p/blog/power-apps-modern-data-grid-vs-gallery-when-to-use-which/) · Unit 9: [who sees which data](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/) · Glossary: [canvas app](https://www.m365.fm/entity/canvas-app/), [model-driven app](https://www.m365.fm/entity/model-driven-app/), [Dataverse](https://www.m365.fm/entity/dataverse/), [Power Fx](https://www.m365.fm/entity/power-fx/), [generative pages](https://www.m365.fm/entity/generative-pages/), [Power Apps Premium](https://www.m365.fm/entity/power-apps-premium/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. What is Power Apps? (last updated November 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/powerapps-overview (S)
2. What are canvas apps? (last updated April 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/getting-started (S)
3. Overview of building a model-driven app (last updated January 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-driven-app-overview (S)
4. Power Platform licensing FAQs (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S)
5. New pricing for Power Apps Premium (September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
6. Understand delegation in a canvas app (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview (S)
7. Generative pages in model-driven apps (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/model-driven-apps/generative-pages (S)
8. Power Apps code apps overview (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/developer/code-apps/overview (S)
9. Overview of custom pages for model-driven apps (last updated March 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/model-app-page-overview (S, Round A)
10. Mobile offline for canvas apps overview (last updated June 5, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/mobile/canvas-mobile-offline-overview (S, Round A)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`, Beginner), unit 3 "Canvas or model-driven?". Videos: TI-e5weNV7M (no transcript or summary in repo data, content not reviewed), ipyjoPcj3b0 "Canvas App vs Model-Driven App: Which Power App to Choose" (German transcript and English summary reviewed).
- Distinct from the sister article `power-platform-advanced/canvas-vs-model-driven-apps` (practitioner, scored matrix, offline and migration detail). This beginner article targets "Power Apps types", places code apps, Power Pages and AI tools in the picture, and gives first steps. Not linked (other new course, not live).
- Video flags: ipyjoPcj3b0 says canvas apps "work offline on smartphones" without conditions (flagged as simplified in the text, no offline source cited because the offline page was not opened this session). Its "customer portal" branding example belongs to Power Pages (flagged in the mistakes table). Its claim that Dataverse audits every change by default was not used (not verified).
- Not from a source: the five-question decision path (our heuristic), both worked examples and their arithmetic (illustrative), naming tips, "default environment gets messy" advice.
- Arithmetic: 46 × $5 = $230; 46 × $20 = $920; 46 × $22 = $1,012.
- The custom pages overview could not be opened (shared fetch budget exhausted); custom pages are mentioned only by name, the licensing claim uses the embedded canvas sentence from [4].
- Menu labels in make.powerapps.com were not verified click by click; the text tells readers to look for the words.
- Volatile: prices [4][5], Developer Plan change [4], generative page preview rows and regions [7]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the German transcript and English summary of ipyjoPcj3b0 and 8 sources opened today.
- Verified today: two app types and build tools [1]; canvas definition, creation paths, data sources, run and embed options [2]; model-driven definition, comparison table, five making areas [3]; license quotes, per app, pay-as-you-go, Developer Plan change, embedded canvas as one app [4]; price change dates and scope [5]; delegation 500 default, 10,000 maximum, warning triangle [6]; generative page limits [7]; code apps prerequisites and license [8].
- Internal links checked in repo data: course page (3x), units 2, 4, 6, 8, 9 (slug list); blog posts fix-power-apps-delegation-warnings-large-dataverse-tables and power-apps-modern-data-grid-vs-gallery-when-to-use-which (status approved, publish true); entities canvas-app, model-driven-app, dataverse, power-fx, generative-pages, power-apps-premium, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Open: TI-e5weNV7M not reviewed (no transcript); custom pages page not opened.
- Word count (`wc -w`, H1 to end of conclusion): 4571.

### Round A: fact check 2026-12-04

- Reopened via raw.githubusercontent.com/MicrosoftDocs (shared WebFetch budget exhausted): [4] (per app $5, embedded canvas as one app, Developer Plan quote with November 15, 2026 date, confirmed), [6] (500/10,000), canvas overview [2] (ms.date April 15, 2026).
- Added custom pages with source [9] (page type for full pages, dialogs or panes; runtime and authoring GA).
- Canvas offline claim now sourced [10]: built-in mobile offline is for Dataverse-based canvas apps and must be turned on; other sources need LoadData/SaveData.
- Consistency with units 1, 2 and 4 checked: prices, Developer Plan change, delegation limits, code apps license.
- No exam codes, no em dashes, no YouTube links added.
- Word count (`wc -w`, H1 to end of conclusion, Round A recount): 4596.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer before the first H2; meta title 54 and description 147 characters; course page linked 3 times; previous (unit 2) and next (unit 4) links correct.
- Added FAQ "What is the difference between a canvas app and a model-driven app?" (top related search; FAQ now 7).
- Short answer: code apps are not limited to React or Vue [8]; now "web code with frameworks such as React or Vue".
- Cut to stay under the cap: repeated price and delegation bullets in "Limits and licensing" (already in the price table and example 1), the Developer Plan "not for production" quote (unit 1 territory), one filler sentence on generative pages.
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion, Round B recount): 4582.
