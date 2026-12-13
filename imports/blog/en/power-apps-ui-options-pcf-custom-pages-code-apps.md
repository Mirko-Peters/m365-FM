---
title: "Power Apps UI Options: PCF vs Custom Pages vs Code Apps"
summary: "Power Apps UI options compared: custom pages for focused tasks, generative pages for fast drafts, PCF for one hard control, code apps for a full product UI."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [power-apps-component-framework, custom-pages, generative-pages, code-apps, model-driven-app, power-apps]
video: M5O3C40AtgU
video_title: "Power Apps UI Design Simply Explained"
video_date: 2026-12-03
keypoints:
  - "A custom page is a model-driven app page built with canvas-style controls and Power Fx, opened as a full page, dialog or side pane."
  - "Microsoft advises not to exceed 25 custom pages in one model-driven app, and only one maker can edit a custom page at a time."
  - "Generative pages turn a plain-language prompt into React code inside a model-driven app and can link up to six Dataverse tables per page."
  - "A PCF code component is a reusable coded control placed on forms, views, dashboards, custom pages or canvas screens."
  - "Code components that call external services directly from the browser are premium, so app users need Power Apps licenses."
  - "Code apps are full web apps written in React, Vue or similar frameworks and run on Power Platform with Microsoft Entra sign-in, connectors and DLP."
  - "Rule of thumb: pick the smallest UI option that lets people finish the task, and decide ownership before you pick code."
faq:
  - q: "Can I use a PCF control inside a custom page?"
    a: "Yes. Microsoft lists code components in custom pages as generally available. This is a common mix: build the focused task screen as a custom page and add one coded control only for the interaction standard controls can't handle, such as a drag-and-drop weekly grid."
  - q: "Do generative pages need extra AI credits?"
    a: "Microsoft's generative pages documentation says the maker experience doesn't require any additional AI or message credits. If you connect a GitHub account to use additional AI models, which is in preview, that usage consumes GitHub AI Credits."
  - q: "Do code apps work in Power Apps for Windows or with Power Platform Git integration?"
    a: "No. Microsoft lists both as current limitations of code apps, together with missing SharePoint forms integration and no Power BI data integration function. Plan source control with your own Git repository and pipeline instead."
  - q: "Can I turn an existing canvas app into a custom page?"
    a: "Not directly. Microsoft states that existing standalone canvas apps aren't supported as custom pages. You rebuild the screen as a custom page, which is usually a chance to strip it down to the one task it should serve."
  - q: "Is a code app the same as a PCF control with a bigger scope?"
    a: "No. A PCF control extends a screen that Power Apps already provides, so the form, view or page around it stays standard. A code app owns the whole experience, including navigation, routing and state, and Power Platform supplies hosting, authentication, connectors and governance behind it."
---

Power Apps UI options come down to four routes: a custom page for a focused task inside a model-driven app, a generative page when you want a working draft from a prompt, a PCF code component when one interaction needs code, and a code app when the whole interface is the product. Choose the smallest one that removes friction from the user's next action.

The most common mistake is starting with the technology: teams pick React because a developer is available, then ask later who will maintain the app in six months. Below, each option is compared on user need, maintainability and documented limits.

## Which Power Apps UI options are there?

Power Apps offers four UI routes on top of the standard model-driven forms and views: custom pages, generative pages, PCF code components and code apps. They differ in who builds them, how much they control and where they run.

| Option | Built with | Runs where | Best for | Owned by |
|---|---|---|---|---|
| Custom page | Canvas-style controls, Power Fx | Inside a model-driven app (page, dialog, side pane) | Focused task screens, guided flows | Maker team |
| Generative page | Prompt, then generated React code | Inside a model-driven app | Fast first drafts and simple task pages | Maker plus someone who reads code |
| PCF code component | TypeScript, optionally React and Fluent | Forms, views, dashboards, custom pages, canvas screens | One repeated interaction standard controls can't do | Developers |
| Code app | React, Vue or other web frameworks | Power Platform host, as a full web app | A branded, product-like experience | Product engineering team |

A model-driven app already handles record navigation, views, forms, [security roles](https://www.m365.fm/entity/dataverse-security-roles/) and relationships. None of the four options should rebuild those. They replace the one moment where a standard form feels too broad.

## When should you use a custom page?

Use a custom page when people need a focused task screen, your data is already in Dataverse, and a low-code team must own future changes. Microsoft describes the custom page as a page type that "brings the power of canvas apps into model-driven apps."

Take time tracking. An employee needs the current week, the projects they can book to, their entries and a submit button. A manager needs an exception list of missing or oversized entries. Both are custom pages; project setup and reporting stay in standard views.

Custom pages open as a main page, a center or side dialog, or an app side pane, and they navigate with the Power Fx `Navigate` function. Limits to plan for:

- Don't exceed 25 custom pages in a model-driven app.
- Each page is a separate solution component, so one maker edits one page at a time.
- Existing standalone canvas apps can't be reused as custom pages.
- Custom pages in the Teams model-driven app and in mobile online are still in public preview.

My rule of thumb: when one page fills up with nested conditions and duplicated formulas, split it into smaller pages before you reach for code. If you are still deciding between app types, see [canvas vs model-driven apps](https://www.m365.fm/community/u/mirko-p/blog/canvas-vs-model-driven-apps-which-to-pick/).

## When should you use generative pages?

Generative pages build a page in a model-driven app from a plain-language description and produce React code you can inspect and edit. In the app designer you select **Add page** > **Generative page**.

They remove the blank-page problem, not the design work. If your prompt leaves out what happens when someone exceeds the daily limit, the generator can't invent that policy. Write the prompt like a short requirement: who uses the page, which tables, which fields are editable, what happens after submit.

Documented limits: up to six Dataverse tables per page, prompts up to 50,000 characters, only US English as prompting language in make.powerapps.com, no multi-maker collaboration, and the environment must be located in the United States, Great Britain, Australia or Singapore. Connector and custom API support are in preview. More detail is in [generative pages vs canvas apps](https://www.m365.fm/community/u/mirko-p/blog/power-apps-generative-pages-vs-canvas-apps/).

Use the first generated version to get real user feedback within days, then treat the code as something your team owns.

## When is a PCF control worth the effort?

A PCF control is worth it when the same specialized interaction appears again and again and standard controls can't deliver it cleanly. The [Power Apps component framework](https://www.m365.fm/entity/power-apps-component-framework/) lets developers build reusable code components for model-driven and canvas apps, such as a calendar, a slider or a map bound to a dataset.

Good candidates are a drag-and-drop weekly timesheet grid, a precise start-stop timer or a project picker that remembers recent choices. Bad candidates are a form with five fields or a simple record list.

React-based (virtual) controls share the platform's React and Fluent libraries, which reduces bundle size and keeps the look aligned with the Power Apps Fluent design system. You create one with `pac pcf init` and the `--framework react` parameter. Microsoft notes this approach is expected to become the preferred way to build code components once it reaches general availability. Licensing matters: code components that call external services directly from the browser are premium, and end users then need Power Apps licenses.

The real cost is ownership: source control, a release path between environments and a person who can rebuild the package when the original developer has moved on. See [deploying React PCF controls across environments](https://www.m365.fm/community/u/mirko-p/blog/deploy-react-pcf-controls-across-power-apps-environments/).

## What is the difference between a code app and a PCF control?

A PCF control extends a screen Power Apps already provides. A code app owns the whole experience. Code apps are web apps built in a code-first IDE with React, Vue or similar frameworks, and they run on Power Platform.

They use the `@microsoft/power-apps` client library, reach data through Power Platform connectors, and are published with `pa app push`. The platform adds Microsoft Entra authentication, Conditional Access, DLP enforcement at launch and canvas app sharing limits. An admin must enable code apps per environment, and end users need a Power Apps Premium license, pay-as-you-go, an App Pass, auto-claim or Dynamics 365 licenses that include Power Apps use rights.

Current gaps: no Power Platform Git integration, no Power Apps for Windows and no SharePoint forms integration. The comparison with canvas apps is in [code apps vs canvas apps](https://www.m365.fm/community/u/mirko-p/blog/power-apps-code-apps-vs-canvas-apps/).

My recommendation: choose a code app only when the experience itself drives the business case and a team that already reviews pull requests and runs pipelines will own it.

## How do you choose the right Power Apps UI option?

Start with the user's next action and the team that will own the change:

1. Updating one record? Keep the standard model-driven form.
2. A guided task screen? Build a custom page.
3. Unsure what users want? Prototype with a generative page.
4. One hard interaction used in several places? Add a PCF control.
5. A full product-like web experience with an engineering team? Build a code app.

You can mix them. A custom page for daily entry with a PCF weekly planner added only where people need it is often the best answer.

## Sources

- https://learn.microsoft.com/power-apps/maker/model-driven-apps/model-app-page-overview
- https://learn.microsoft.com/power-apps/maker/model-driven-apps/generative-pages
- https://learn.microsoft.com/power-apps/developer/component-framework/overview
- https://learn.microsoft.com/power-apps/developer/component-framework/react-controls-platform-libraries
- https://learn.microsoft.com/power-apps/developer/code-apps/overview
- https://learn.microsoft.com/power-apps/developer/code-apps/architecture
