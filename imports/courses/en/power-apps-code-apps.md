# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Apps Code Apps Explained for Beginners (2026) (51 characters) |
| Meta description | What Power Apps code apps are, how they differ from canvas apps, what they need (license, admin switch, tools) and when developers should use them. (147 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/power-apps-code-apps/` |
| Main keyword | Power Apps code apps |
| Search intent | Orientation: "What are Power Apps code apps, do they replace canvas apps, and should my team use them?" Audience: makers and team leads who hear the term for the first time, web developers who are new to Power Platform, admins asked to switch them on |
| Secondary keywords | code apps vs canvas apps, what are code apps in Power Apps, Power Apps React app, Power Apps CLI pa app push, enable code apps environment, code apps license, code apps limitations |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4306 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Power Apps code apps overview" and "Power Apps code apps vs canvas apps when to use". The first page holds the Microsoft Learn documentation set for code apps (overview, quickstart, architecture, npm quickstart, connect to data), the Power Platform blog posts on general availability and one-command publishing, a DEV Community post "Canvas apps vs code apps in Power Apps: when low-code hits its ceiling", a Nagarro blog on low code and pro code, and a session deck from the Microsoft 365 Community Conference 2026 on choosing the right Power Apps path.

| Page | approx. words | Strengths | Gaps for a beginner |
|---|---|---|---|
| Microsoft Learn code apps overview and quickstart | 800 to 1,500 each | authoritative prerequisites, admin steps, commands, limitations | written for developers; no "should we use this at all" guidance; facts spread over many pages |
| Power Platform blog GA post (February 2026) | 600 | what became generally available, governance features | no licensing, no limitations, no decision help |
| DEV Community and consultancy blogs | 1,000 to 2,000 | developer opinions, comparisons with canvas apps | several still describe the preview CLI and older commands; little on licensing or the admin switch |

**Gaps this article fills:** The official pages answer "how", the blogs answer "why I like it". None explains code apps to a non-developer in plain words, puts them next to canvas apps, model-driven apps and code components in one table, lists what a team needs before the first line of code (license, admin switch, tools), or says clearly when a business team should not use them. This article adds that orientation, the current command names (which changed since the preview and since the unit video), the current limitations, two worked examples and a short decision checklist.

---

# Power Apps Code Apps Explained: What They Are and When to Use Them

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Power Apps code apps are web apps that developers write in their own code editor with frameworks such as React or Vue and then run inside Power Platform [1]. The platform still handles sign-in, hosting, connectors and governance, so the developer only builds the front end [1][2]. Code apps are generally available since February 2026 [2]. Every user needs a Power Apps Premium license or an equivalent option, and an admin must switch code apps on per environment [1]. For business users without coding skills, canvas and model-driven apps remain the right tools.

> **Key takeaways**
> - Microsoft's definition: code apps "let developers bring Power Apps capabilities into custom web apps built in a code-first IDE" [1].
> - You need an IDE such as Visual Studio Code, Node.js, npm, Git and the Power Apps CLI [1]. The current CLI command is `pa`, for example `pa app init`, `pa app run` and `pa app push` [3].
> - Code apps get Microsoft Entra sign-in, access to more than 1,500 connectors from JavaScript, data policy enforcement, Conditional Access and canvas app sharing limits [1].
> - Admins turn them on in the Power Platform admin center under the environment's Settings, Product, Features [1]. The switch is per environment.
> - As of December 2026, code apps do not support Excel Online connectors, Power Platform Git integration, Power Apps for Windows or SharePoint forms integration [1][4].
> - Use code apps when you have web developers and a requirement canvas apps cannot meet. Do not use them just to make an app look nicer.

> **About this unit:** This is unit 4 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free video course for beginners on m365.fm with a final test and a certificate from M365.FM. This unit explains what code apps are and when developers use them instead of canvas or model-driven apps. The previous unit helps you [pick between canvas and model-driven apps](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-types-explained/). The next unit covers [Power Pages and the old portals](https://www.m365.fm/learn/course/power-platform-foundations/power-pages-vs-power-apps-portals/).

## What a code app is

In the previous unit you met the two app types you build in the maker portal: canvas apps, where you drag controls onto a screen, and model-driven apps, which are generated from Dataverse tables. Both are low-code. You configure and write short Power Fx formulas.

A code app is different. Microsoft describes it like this: "Code apps let developers bring Power Apps capabilities into custom web apps built in a code-first IDE. You can develop locally and run the same app in Power Platform. Build with popular frameworks (React, Vue, and others) while keeping full control over your UI and logic" [1].

In plain words:

- **The developer writes code.** There is no drag-and-drop screen and no properties panel. The app is a normal web app written in JavaScript or TypeScript, usually with React.
- **The code runs on Power Platform.** Once published, the app appears in Power Apps next to your other apps. Users open it from there, and you can "play, share, or view details for the app" in make.powerapps.com [3].
- **The platform does the plumbing.** Sign-in through Microsoft Entra, hosting, connectors and governance come from Power Platform [1][2]. The developer does not build a login page, a server or a connector.

The unit video uses an image that works well. A canvas app is a furnished room: the furniture is there and you rearrange it. A code app is an empty room where you bring your own furniture, but the building's security, electricity and plumbing are already installed. You do not have to build the building.

### Is it a new platform?

No. The video makes this point and Microsoft's own wording supports it: code apps adhere "to your organization's Managed Platform policies (app sharing limits, Conditional Access, Data Loss Prevention, and so on)" [1]. They use the same environments, the same connectors and the same admin center as your other apps. Only the way the user interface is built changes.

### Is it generally available?

Yes. On February 5, 2026, the Power Platform blog announced that "code apps in Power Apps are now generally available" [2]. Some older blog posts and docs pages still carry a "preview" label. Ignore those for the basic feature, but check individual capabilities, because limitations still exist (see below).

## Why Microsoft added code apps

Canvas apps are powerful, and the video stresses that thousands of companies run real business apps on them. But they have a ceiling that web developers hit quickly. The video names three:

- **Styling:** canvas apps let you change colors, fonts and sizes, but you cannot add your own CSS.
- **Libraries:** you cannot pull in a JavaScript charting library or an advanced date picker of your choice.
- **Animation and pixel control:** smooth transitions and drag gestures, which users know from modern web apps, are hard or impossible.

A code app removes that ceiling, because it is a full web app. Developers can use the tools they already know. Microsoft's GA post frames it as letting web developers "Build in any code-first IDE, iterate locally, and run the same app seamlessly within Power Platform" [2].

There is a second reason that matters to IT. Before code apps, a team that needed a custom web front end often built a separate React app, hosted it somewhere in Azure, wired up authentication itself and connected to data through custom APIs. That app lived outside Power Platform governance. Code apps keep the custom front end but bring it under the same controls as every other Power App: data policies at runtime, Conditional Access, health monitoring and lifecycle tools [2].

## Code apps next to the other options

Beginners often mix up code apps with two older things: canvas apps with custom code components, and model-driven apps. This table sorts them.

| | Canvas app | Model-driven app | Code component (PCF) | Code app |
|---|---|---|---|---|
| Who builds it | makers | makers | developers | developers |
| How | drag controls, Power Fx | configure forms and views on Dataverse tables | HTML, CSS and TypeScript, bundled into a solution [6] | React, Vue or other frameworks in an IDE [1] |
| What it is | a whole app | a whole app | one control inside a canvas or model-driven app [6] | a whole app |
| Data | Dataverse and many connectors | Dataverse only | whatever the host app or the component connects to | Dataverse and connectors from JavaScript [1] |
| Design control | high within the platform's controls | limited | full, inside the control's box | full |
| Built in | Power Apps Studio | app designer | your IDE | your IDE |

Two points stand out.

First, **a code component is not a code app**. The Power Apps component framework "enables professional developers and app makers to create code components for model-driven and canvas apps" [6]. You use it when one control is missing, for example a special slider, and the rest of the app stays low-code. A code app replaces the whole user interface.

Second, **code apps do not replace canvas apps**. They are for a different person. If your team has no one who writes React, a code app gives you nothing but maintenance risk.

## What the platform gives a code app

The value of a code app lies in what the developer does not have to build. Microsoft lists these key features [1]:

- "Microsoft Entra authentication and authorization"
- "Access to Power Platform data sources and 1,500+ connectors, callable directly from JavaScript"
- "Easy publishing and hosting of line-of-business web apps in Power Platform"
- "Adherence to your organization's Managed Platform policies"
- "Simplified deployment and application lifecycle management (ALM)"

The overview also has a table of managed platform capabilities that apply to code apps [1]. The ones a beginner should know:

| Capability | What it means for you |
|---|---|
| Consent dialog for connector permissions | Users see which connections the app wants to use, as with canvas apps |
| Sharing limits | "Code apps follow canvas app sharing limits" |
| App quarantine | Admins can block an app that misbehaves |
| Data policy enforcement during app launch | A connector your data policy blocks stays blocked |
| Conditional Access on an individual app | Sign-in rules can target this app |
| Tenant isolation | Cross-tenant rules apply |
| External users (Azure B2B) | Guests can use the app, "similar to canvas apps" |
| Health metrics | Available "in both the Power Platform admin center and the maker portal" |

The unit video makes the same point in strong words: there is no back door. If a connector is blocked in your environment, it is also blocked in a code app. That matches Microsoft's description of "DLP policy enforcement at runtime" [2]. Unit 18 covers data policies in more detail.

## What you need before the first line of code

Three things must be in place: an environment with code apps turned on, the developer tools, and licenses for the users.

### 1. The admin switch

Code apps are off by default in an environment. Microsoft's steps, which Power Platform admins and environment admins can perform [1]:

1. Go to the Power Platform admin center.
2. Go to **Manage** > **Environments** and select the environment.
3. Go to **Settings**, expand **Product** and select **Features**.
4. Find **Power Apps code apps** and turn on **Enable code apps**.
5. Select **Save**.

For many environments, Microsoft recommends environment groups and rules [1]. A sensible start is to turn code apps on in one development environment only.

### 2. The developer tools

"Code apps require an IDE, Node.js, npm, Git, and the Power Apps CLI" [1]. In practice that means Visual Studio Code or another editor, the LTS version of Node.js and Git on the developer's machine. The Power Apps CLI is installed as an npm package [3].

### 3. The licenses

End users who run code apps need one of the following, as of December 2026 [1]:

- a Power Apps Premium license
- pay-as-you-go enabled
- an App Pass, the one-app entitlement that each Power Apps per app license provides [10]
- auto-claim enabled, which "automatically assigns a premium license to the user if one is available in the tenant"
- a Dynamics 365 license that includes Power Apps use rights

That is an important difference from canvas apps. A canvas app on a SharePoint list runs with the Microsoft 365 license alone [5]. A code app always needs premium, even if it only reads a SharePoint list. Power Apps Premium costs $20 per user per month and $22 for terms starting on or after January 1, 2027 [5][7]. Existing subscriptions keep their price until the end of their term [7].

## How a developer builds a code app

You do not need to run these steps yourself to understand the course. But it helps to know what the developers in your team will do, because it shapes how you work with them. Microsoft's quickstart uses these steps [3]:

| Step | Command (from the quickstart) | What happens |
|---|---|---|
| 1. Copy a template | `npx degit github:microsoft/PowerAppsCodeApps/templates/vite my-app` | a blank starter app from Microsoft's GitHub repository |
| 2. Install tools | `npm install --global @microsoft/power-apps-cli` and `npm install --global @microsoft/power-apps`, then `npm install` | the CLI and the project's packages |
| 3. Connect to Power Platform | `pa app init` | asks for sign-in and the environment, and registers the app |
| 4. Run locally | `pa app run` | opens a "Local Play" link to test in the browser |
| 5. Publish | `npm run build`, then `pa app push` | uploads the app and returns a Power Apps URL |

A few practical notes from the quickstart [3]:

- `pa app init` can run with prompts or with options such as `--display-name` and `--environment-id`.
- Open the Local Play URL in the same browser profile you use for your Power Platform tenant.
- Chrome and Edge may block requests to localhost. You might need to allow local network access or have your admin configure a browser policy.

**Outdated in the video:** The unit video describes the workflow as three commands "init, dev, push" and shows data sources added with a longer `npx power-apps ...` command. Those were the preview-era commands. The current quickstart uses `pa app init`, `pa app run` and `pa app push`, and data sources are added with `pa app add data-source` [3][4]. The idea is the same; the commands changed.

### AI coding assistants

The video suggests describing a screen in plain language and letting an AI coding assistant such as GitHub Copilot write the React components. That is a sensible way for a small team to move faster. It does not change who is responsible: someone must read, test and maintain the code. If nobody in the team can do that, the AI only makes it easier to create an app nobody can fix.

## Connecting a code app to data

In a canvas app you add a data source in Power Apps Studio and write `Filter` or `Patch`. In a code app, the developer adds a data source with the CLI and calls generated functions.

The basic command for a connector is [4]:

```
pa app add data-source --connector <connector-id> --connection-id <connection-id>
```

For tables, such as a SharePoint list or a SQL table, you add `--table` and `--dataset`. "For SharePoint, `--table` is the list name and `--dataset` is the SharePoint site" [4].

What happens next is the part the video calls the "aha" moment. "When you add the data sources to the app, the process automatically generates a typed TypeScript model and service file in the repo" [4]. The model file describes the columns and data types. The service file contains the functions the developer calls to read and write data. The code editor knows every column and parameter, which reduces typing errors.

Other things worth knowing [4]:

- "All connectors are officially supported except the ones listed", and the list, as of December 2026, contains Excel Online (Business) and Excel Online (OneDrive).
- When a table's columns change, run `pa app refresh data-source` to regenerate the files.
- You can add connection references from a solution with `--connection-ref` and `--solution-id`, which helps when you move the app between environments.
- Names are case-sensitive, so copy them exactly from the CLI output.

**Flows and SharePoint files:** The video says code apps can also call instant Power Automate flows. That is correct with conditions: only solution-aware instant flows that use the Power Apps trigger are supported, and you add them with `pa app add flow` [8]. The video also mentions limits for uploads to SharePoint document libraries. Microsoft documents CRUD operations on SharePoint lists for code apps, but not document library uploads, and says Document Processing APIs need a custom service file [9]. Test file scenarios in your environment before you plan with them.

## Limitations (as of December 2026)

Microsoft lists these limitations for code apps [1]:

1. They don't use the Storage SAS IP restriction, so the "SAS IP Binding and Firewall" environment setting doesn't apply. To restrict by IP, use Conditional Access with location rules.
2. They don't yet support Secure Implicit Connections.
3. They don't support Power Platform Git integration.
4. They aren't supported in Power Apps for Windows.
5. They don't yet support Power BI data integration through the `PowerBIIntegration` function, but they can be embedded in Power BI reports with the Power Apps visual.
6. They don't support SharePoint forms integration.

Add the data-side limitation from the connect-to-data page: Excel Online connectors are not supported yet [4].

What this means in practice:

- **No custom SharePoint list form.** If your goal is to replace the form of a SharePoint list, use a canvas app. Unit 8 covers that path.
- **No source control through Power Platform Git integration.** Developers will use their own Git repository for the code. That is normal for web developers, but it means two places to manage if your other solutions use the built-in Git integration.
- **No Excel as a data source.** Move the data to Dataverse, SharePoint or SQL first.

## When to use a code app, and when not

Use this checklist before anyone opens Visual Studio Code.

**A code app is a good fit when all of these are true:**

- [ ] You have at least one developer who writes React or a similar framework and will maintain the app.
- [ ] There is a concrete requirement canvas apps cannot meet: a specific library, complex interaction, custom styling at the CSS level, or an existing web app you want to bring under Power Platform governance.
- [ ] Every user has, or will get, a Power Apps Premium license or one of the equivalent options [1].
- [ ] The admin agrees to enable code apps in the target environments [1].
- [ ] None of the current limitations blocks you, for example Excel data or SharePoint forms [1][4].

**Stay with a canvas or model-driven app when:**

- The main wish is "it should look more modern". Canvas apps have modern controls and themes, and model-driven apps get Fluent styling automatically. A code app is a big step for a cosmetic reason.
- Only one control is missing. A code component inside a canvas or model-driven app is the smaller step [6].
- The app should run on Microsoft 365 licenses only. Code apps always need premium [1].
- The people who will change the app next year are business makers, not developers.

## Worked example 1: a service desk dashboard

**The situation.** An IT service team of 12 runs a model-driven app for tickets. The team lead wants a wallboard and a triage screen with drag-and-drop between columns, live charts and keyboard shortcuts. Two people in the internal development team build React apps every day. All 12 users already have Power Apps Premium because of the model-driven app.

**Checklist.**

| Question | Answer |
|---|---|
| React developers who stay? | yes, two |
| Requirement canvas cannot meet? | yes: drag-and-drop board, a charting library, keyboard shortcuts |
| Premium licenses? | already in place |
| Admin agrees? | yes, for the IT environment only |
| Limitation that blocks? | no: data is in Dataverse |

**The decision.** A code app for the triage board, on the same Dataverse tables as the model-driven app. The model-driven app stays for ticket details, history and security roles. The developers add the ticket table with `pa app add data-source` and use the generated service to read and update tickets [4]. Because the users already have Power Apps Premium, there is no extra license cost [1].

**What to watch.** The team writes down who owns the code, where the Git repository lives and who can run `pa app push` into production. The admin checks health metrics for the app in the admin center [1].

## Worked example 2: "make our vacation app look nicer"

**The situation.** An HR team of four built a canvas app on a SharePoint list for vacation requests. 300 employees use it with their Microsoft 365 licenses. A manager saw a demo of code apps and asks for "a real modern app".

**Checklist.**

| Question | Answer |
|---|---|
| React developers who stay? | no |
| Requirement canvas cannot meet? | no, the request is about looks |
| Premium licenses? | no, the app runs on Microsoft 365 rights today |
| Admin agrees? | not asked |
| Limitation that blocks? | no |

**License math, as of December 2026.** As a canvas app on SharePoint, the app costs nothing extra [5]. As a code app, all 300 users would need premium. With Power Apps Premium that is 300 × $20 = $6,000 per month, or 300 × $22 = $6,600 for a term starting in 2027 [5][7]. Even with Power Apps per app licenses (App Passes) at $5 per user per month, it would be $1,500 per month [5][10].

**The decision.** Stay with the canvas app. Spend a day on modern controls, a consistent theme and clear screen layouts. If one control is really missing, ask a developer for a code component instead [6].

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Treating code apps as "canvas apps, but better" | They need developers, premium licenses and code maintenance | Use them only when the checklist above is met |
| Forgetting the admin switch | Nothing works until code apps are enabled in the environment [1] | Ask the admin first, in a development environment |
| Building on Excel data | Excel Online connectors are not supported yet [4] | Move data to Dataverse, SharePoint or SQL first |
| Planning a custom SharePoint list form as a code app | SharePoint forms integration is not supported [1] | Use a canvas app for list forms |
| Following old tutorials | Preview-era commands differ from today's `pa` CLI [3][4] | Follow the current Microsoft quickstart |
| No owner for the code | When the developer leaves, nobody can change the app | Name an owner and keep the code in a team repository |
| Assuming a code app bypasses governance | Data policies, Conditional Access and sharing limits apply [1] | Plan with your admin like any other app |

## Limits and licensing (as of December 2026)

- **Status:** generally available since February 2026 [2].
- **Who builds:** developers in an IDE, with Node.js, npm, Git and the Power Apps CLI [1].
- **Admin:** per environment, Settings > Product > Features > Enable code apps [1].
- **License:** Power Apps Premium, pay-as-you-go, App Pass, auto-claim or a Dynamics 365 license with Power Apps rights for every end user [1]. Power Apps Premium $20 per user per month, $22 for terms starting on or after January 1, 2027 [5][7].
- **Not supported:** Excel Online connectors, Power Platform Git integration, Power Apps for Windows, SharePoint forms integration, Secure Implicit Connections, Power BI data integration through `PowerBIIntegration` [1][4].
- **Sharing:** canvas app sharing limits apply [1].

## FAQ

### What are code apps in Power Apps?

Code apps are web apps that developers build with frameworks such as React or Vue in their own code editor and then run in Power Platform [1]. The platform provides sign-in, hosting, connectors and governance, so the developer writes only the front end [1][2].

### Do code apps replace canvas apps?

No. They are for professional developers who need full control over the user interface. Canvas apps remain the tool for makers who build with drag and drop and Power Fx. Microsoft keeps both side by side in Power Apps [1].

### Do code apps need a premium license?

Yes. End users need Power Apps Premium or an equivalent option such as pay-as-you-go, an App Pass, auto-claim or a Dynamics 365 license with Power Apps rights [1]. A code app is never covered by Microsoft 365 licenses alone.

### How do I enable code apps?

An admin opens the Power Platform admin center, selects the environment, goes to Settings, Product, Features and turns on Enable code apps [1]. The setting is per environment.

### Can code apps use SharePoint and Dataverse?

Yes. Developers add them with `pa app add data-source`, and the CLI generates typed model and service files [4]. As of December 2026, Excel Online connectors are not supported [4].

### Are code apps still in preview?

The core feature is generally available since February 2026 [2]. Some pages still show older preview labels, and several capabilities are not supported yet, such as Power Platform Git integration and Power Apps for Windows [1].

### What is the difference between a code app and a PCF component?

A PCF code component is one control inside a canvas or model-driven app [6]. A code app is a complete app whose whole user interface is written in code [1].

## Conclusion and next steps

Code apps close a gap that existed for years. Web developers can now build the front end they want with React or Vue and still get Power Platform sign-in, connectors, data policies and admin control [1][2]. That is a real step for teams with developers. For everyone else in this course, the main lesson is knowing when not to use them: they always need premium licenses, they need an admin switch and they need someone who maintains code. Most first apps are still best built as canvas or model-driven apps.

**Your next steps**

- [ ] Ask your admin whether code apps are enabled in any environment in your tenant
- [ ] If your team has developers, walk through Microsoft's quickstart together in a development environment
- [ ] Run the checklist above for any app idea where someone says "we need code"
- [ ] Review the license situation for the users of that idea before you start
- [ ] Continue with unit 5 on [Power Pages and the old portals](https://www.m365.fm/learn/course/power-platform-foundations/power-pages-vs-power-apps-portals/), revisit unit 3 on [Power Apps types](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-types-explained/), or look ahead to unit 18 on [data policies](https://www.m365.fm/learn/course/power-platform-foundations/power-platform-dlp-policies/) and the [course overview](https://www.m365.fm/learn/course/power-platform-foundations/)

Related reading on m365.fm: [Deploy React PCF controls across Power Apps environments](https://www.m365.fm/community/u/mirko-p/blog/deploy-react-pcf-controls-across-power-apps-environments/) · Glossary: [code apps](https://www.m365.fm/entity/code-apps/), [Power Apps SDK](https://www.m365.fm/entity/power-apps-sdk/), [Power Apps component framework](https://www.m365.fm/entity/power-apps-component-framework/), [React](https://www.m365.fm/entity/react/), [canvas app](https://www.m365.fm/entity/canvas-app/), [Power Platform admin center](https://www.m365.fm/entity/power-platform-admin-center/), [Power Apps Premium](https://www.m365.fm/entity/power-apps-premium/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Power Apps code apps overview (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/developer/code-apps/overview (S)
2. Chodak, J.: Generally available: host and run code apps in Power Apps (February 5, 2026). Microsoft Power Platform Blog. https://www.microsoft.com/en-us/power-platform/blog/power-apps/generally-available-host-and-run-code-apps-in-power-apps/ (S; en-us URL opened in Round A)
3. Quickstart: Create a code app using the Power Apps CLI (last updated August 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/quickstart (S)
4. Connect your code app to data (last updated October 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-data (S)
5. Power Platform licensing FAQs (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S)
6. Power Apps component framework overview (last updated October 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/component-framework/overview (S)
7. New pricing for Power Apps Premium (September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
8. Add Power Automate flows to a code app (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/add-flows (S, Round A)
9. How to: SharePoint operations (code apps; last updated August 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/sharepoint-operations (S, Round A)
10. About Power Apps per app plans (ms.date June 9, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/about-powerapps-perapp (S, Round B, via raw.githubusercontent.com/MicrosoftDocs)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`, Beginner), unit 4 "Code apps". Video: mAg-uTC27LU "Power Apps Code Apps Explained: React, VS Code and SDK" (German transcript and English summary reviewed).
- Video flags: preview-era commands ("init, dev, push", `npx power-apps add-data-source`) replaced by `pa app init/run/push` and `pa app add data-source` [3][4] (flagged in the text). Video says users need Power Apps Premium; [1] lists further options (pay-as-you-go, App Pass, auto-claim, Dynamics 365), added. Video claim on instant flows confirmed with conditions in Round A [8] (Power Apps trigger, solution-aware only); SharePoint document library upload limits not documented, list CRUD only [9] (text says so). The video's opening event ad was ignored. The video mentions the Power Apps vibe experience; the vibe overview page could not be opened (fetch budget), so it is not mentioned.
- GA blog [2] was first opened at its fr-fr URL; Round A replaced it with the en-us URL (same English text).
- The quickstart [3] installs both `@microsoft/power-apps-cli` and `@microsoft/power-apps` globally; reproduced as shown.
- Not from a source: the decision checklist, both worked examples and their arithmetic (illustrative), the advice on code ownership and repositories, "modern controls and themes" remark for canvas apps and Fluent styling remark for model-driven apps (general knowledge, not cited), "no back door" is the video's wording.
- Arithmetic: 300 × $20 = $6,000; 300 × $22 = $6,600; 300 × $5 = $1,500.
- Volatile: limitations list [1][4], license options [1], prices [5][7]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the German transcript and English summary of mAg-uTC27LU and 7 sources opened today.
- Verified today: definition, prerequisites, license options, admin steps, key features, managed platform table, six limitations [1]; GA statement and governance features [2]; quickstart commands and Local Play notes [3]; data source commands, generated files, unsupported Excel connectors, refresh command [4]; Microsoft 365 standard connector rights and per app price [5]; PCF definition [6]; price change [7].
- Internal links checked in repo data: course page (3x), units 3, 5, 18 (slug list); blog post deploy-react-pcf-controls-across-power-apps-environments (status approved, publish true); entities code-apps, power-apps-sdk, power-apps-component-framework, react, canvas-app, power-platform-admin-center, power-apps-premium, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Open: vibe overview not opened; flows as code app data sources not verified.
- Word count (`wc -w`, H1 to end of conclusion): 4246.

### Round A: fact check 2026-12-04

- Video claim on instant flows checked with [8] (opened via raw.githubusercontent.com/MicrosoftDocs, shared WebFetch budget exhausted): supported only for solution-aware instant flows with the Power Apps trigger, added with `pa app add flow`. Text changed from "not verified" to the confirmed rule.
- SharePoint upload limits: [9] documents list CRUD only and says Document Processing APIs need a custom service file; no document library upload guidance, so the text keeps "test first".
- GA blog [2] now cited at its en-us URL (opened with curl); the quote "Build in any code-first IDE, iterate locally, and run the same app seamlessly within Power Platform" corrected to the exact wording; February 5, author and DLP wording confirmed.
- Vibe experience still not mentioned (not checked).
- No exam codes, no em dashes, no YouTube links added.
- Word count (`wc -w`, H1 to end of conclusion, Round A recount): 4294.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer before the first H2; meta title 51 and description 147 characters; FAQ 7; course page linked 3 times; previous (unit 3) and next (unit 5) links correct.
- Clarified: "App Pass" in the license list of [1] is the entitlement a Power Apps per app license gives (one app per pass) [10]. Worked example 2 now says per app licenses are App Passes, so the $5 option is consistent with [1]. Source [10] added (opened via raw.githubusercontent.com/MicrosoftDocs).
- No other expert errors found.
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion, Round B recount): 4306.
