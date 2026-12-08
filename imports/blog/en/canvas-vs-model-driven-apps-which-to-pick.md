---
title: "Canvas vs Model-Driven Apps: Which Power Apps Type to Pick"
summary: "Canvas vs model-driven apps: pick canvas for a custom UI over many data sources, model-driven for relational Dataverse data and guided business processes."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [power-apps, canvas-app, model-driven-app, dataverse, power-apps-delegation, power-apps-premium]
video: TI-e5weNV7M
video_title: "Canvas vs Model Driven: Which Power Apps Path Should You Pick?"
video_date: 2026-12-01
keypoints:
  - "A canvas app starts from a blank screen that the maker designs; a model-driven app starts from Dataverse tables and generates the interface."
  - "Model-driven apps use Microsoft Dataverse only, while canvas apps can combine SharePoint, Excel, SQL Server, Dataverse and many other connectors."
  - "Model-driven apps are responsive and accessible automatically; a canvas app is only responsive if the maker designs it that way."
  - "Business process flows and Dataverse role-based and row-level security are built into model-driven apps."
  - "Non-delegable canvas formulas only see the first 500 records by default (maximum 10,000), which returns wrong results without an error."
  - "Custom pages bring canvas-style screens into a model-driven app, so you can combine both types in one solution."
faq:
  - q: "Can I convert a canvas app into a model-driven app?"
    a: "There is no direct conversion. Microsoft also states that existing standalone canvas apps aren't supported as custom pages because their structure is different. Plan to rebuild the data-heavy part as a model-driven app and move single screens into custom pages."
  - q: "Do model-driven apps work on phones and offline?"
    a: "Yes. Microsoft documents that model-driven apps run on mobile devices and can run in offline mode. Canvas apps also run on iOS and Android through the Power Apps mobile app and support offline scenarios, but you design the phone layout yourself."
  - q: "Can I build a model-driven app with only a Microsoft 365 license?"
    a: "Not for production use. Microsoft's licensing FAQ says a standalone Power Apps plan is still needed to run apps with Dataverse, and model-driven apps require Dataverse. The Power Apps Developer Plan is for learning and building, not for production use."
  - q: "How many custom pages can I add to a model-driven app?"
    a: "Microsoft recommends not exceeding 25 custom pages in a model-driven app. More pages can increase the wait time for the first launch after the last publish."
  - q: "Which app type is better for learning Power Apps?"
    a: "Canvas is the gentler start because you see every control you place and learn Power Fx along the way. Model-driven apps teach Dataverse data modeling, which carries over to Power BI, Fabric and Copilot. My recommendation: learn both, and invest most of your time in the data model."
---

Canvas vs model-driven apps: choose a canvas app when the user experience matters most, such as a custom layout, a phone-first screen, or data from several sources such as SharePoint and SQL Server. Choose a model-driven app when your data is relational, lives in Dataverse and follows a defined business process with many records.

Both are Power Apps, both can run on the same Dataverse database, and you can combine them. The real difference is where you start. A canvas app starts with a screen, a model-driven app starts with the data. Almost every other difference follows from that one split.

## What is the difference between canvas and model-driven apps?

A **canvas app** is a Power Apps app built on a blank design surface, where the maker places and styles every control and writes the logic in Power Fx. A **model-driven app** is a Power Apps app generated from Dataverse tables, relationships, forms, views, charts and dashboards. Microsoft puts it this way: with model-driven apps "much of the user interface is determined for you."

| Consideration | Canvas apps | Model-driven apps |
|---|---|---|
| Starting point | Blank screen | Dataverse data model |
| Data sources | SharePoint, Excel, SQL Server, Dataverse and many more connectors | Microsoft Dataverse only |
| Design control | Complete, every element on every screen | Layout generated from components |
| Responsive design | Only if the maker designs for each screen size | Automatic on desktop and mobile |
| Business process flows | Not built in | Built in, stage-based |
| Security | Sharing grants app access; each data source's own permissions control the data | Dataverse security roles and record-level security |
| Navigation | Follows the formulas you write | Follows table relationships |
| Typical use | Inspections, requests, task-focused apps | Onboarding, sales processes, case management |

My rule of thumb: if you can sketch the app as one or two screens, start with canvas. If you describe it as "these records relate to those records and move through stages", start with model-driven.

## When should you use a canvas app?

Use a canvas app when the experience is the point or when the data sits outside Dataverse. A warehouse inspection app is the classic case: pick a location, tick a checklist, attach a photo, submit.

Canvas apps connect to a wide range of Microsoft and third-party sources in one app. Sharing the app doesn't share the data: users also need permissions on each data source, such as the SharePoint list or Dataverse security roles. You write logic in [Power Fx](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-fx-low-code-formula-language-explained/), an Excel-like formula language. Canvas apps run in a browser and on iOS and Android through the Power Apps mobile app, and they can be embedded in SharePoint sites, Power BI reports, model-driven apps and Microsoft Teams.

The cost of that freedom is responsibility. When you create from blank you choose Responsive, Tablet or Phone size, and nobody adds a mobile layout or accessibility for you later.

## When should you use a model-driven app?

Use a model-driven app when work follows a clear process across related records. Microsoft names onboarding new employees, managing a sales process and member relationships at a bank as good fits.

You model tables and relationships in Dataverse, then add forms, views, charts and dashboards. Relationships let users move from an employee to their tasks to their equipment without anyone wiring that navigation. Business process flows guide users through stages such as qualification, proposal and closing. According to Microsoft, model-driven apps are accessible and responsive automatically, run offline on mobile devices, and move between development, test and production through solutions.

The trade-off is control. You don't redesign the header, the navigation or the styling the way you would in a canvas app.

## Do canvas apps work with large data sets?

Only if your formulas are delegable, which is a key reason to prefer model-driven for large record volumes. **Delegation** means the data source does the filtering and sorting on the server. When a canvas formula can't be delegated, Power Apps gets the first 500 records and processes only those on the device.

The default limit is 500 records and you can raise it to a maximum of 10,000. Microsoft's own example: with 10 million records and a non-delegable query, "you get incorrect results." There is no error message, only a yellow warning triangle in the editor. Dataverse, SharePoint, SQL Server and Salesforce support delegation, but each source supports a different set of functions.

Microsoft's testing tip: set the data row limit to 1, so anything non-delegable returns a single record and stands out immediately. For the fixes, see [how to fix Power Apps delegation warnings](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/). The data row limit and delegation, as Microsoft documents them, are canvas app concepts.

## Can you combine canvas and model-driven apps?

Yes. A **custom page** is a page type in a model-driven app that uses canvas app capabilities: flexible layouts, styling, Power Fx expressions and connector data. Microsoft recommends custom pages over embedded canvas apps in most cases for tighter integration and better performance, and advises not to exceed 25 custom pages per app.

My recommendation: build the record management in model-driven, and use custom pages only for the one or two screens where the standard form gets in the way.

## What license do canvas and model-driven apps need?

For learning and building, Microsoft offers the Power Apps Developer Plan, which isn't intended for production use. Unmanaged developer environments are deprecated: starting November 15, 2026, signing up for the Developer Plan no longer creates a developer environment.

For running apps, the decision follows the data:

- A canvas app that uses only standard connectors is a **Standard** app. Users can run it with a Power Apps for Office 365 plan, a per app plan or a per user plan.
- A canvas app with at least one premium connector, a custom connector or an on-premises gateway is **Premium** and needs a per app or per user plan.
- Running apps with Dataverse needs a standalone Power Apps plan, so plan [Power Apps Premium](https://www.m365.fm/entity/power-apps-premium/) licenses for model-driven apps.

One catch: if a standard canvas app calls a flow that uses a premium connector, the app still shows **Standard**, but its users need premium use rights.

## Which Power Apps type should you pick?

Ask three questions in order. Are the users outside your organization? Then look at [Power Pages](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-power-pages-external-websites-explained/) instead. Is the data relational, in Dataverse, with a defined process? Pick model-driven. Do you need a specific look or several data sources on one screen? Pick canvas.

If you're still unsure, mock up a small canvas app and put it on a phone. It shows quickly whether your real problem is the experience or the data. When the data wins, move that part to model-driven before the list grows past the delegation limit.

## Sources

- https://learn.microsoft.com/en-us/training/modules/identify-basic-microsoft-power-apps-capabilities/4-describe-use-cases-model-driven-apps
- https://learn.microsoft.com/en-us/training/modules/identify-basic-microsoft-power-apps-capabilities/3-describe-use-cases-canvas-apps
- https://learn.microsoft.com/power-apps/maker/model-driven-apps/model-driven-app-overview
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview
- https://learn.microsoft.com/en-au/power-apps/maker/model-driven-apps/model-app-page-overview
- https://learn.microsoft.com/power-apps/maker/canvas-apps/license-designation
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app
- https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq
