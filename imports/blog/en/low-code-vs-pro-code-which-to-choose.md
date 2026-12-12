---
title: "Low Code vs Pro Code: Which Should You Choose in Microsoft 365?"
summary: "Low code vs pro code: use Power Platform for common, fast-changing business apps and write code for unusual logic or high performance. Most teams need both."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [low-code-tool, pro-code-development, fusion-development, power-platform, citizen-developer, custom-connectors]
video: 0FQJ6Ds4Qt4
video_title: "Low Code vs. Pro Code: Which One Should You Choose?"
video_date: 2026-12-03
keypoints:
  - "Low code means building apps with visual, drag-and-drop tools and formulas; pro code means writing the logic yourself in a programming language."
  - "Microsoft describes Power Platform as a low-code platform with five product areas: Copilot Studio, Power Apps, Power Automate, Power BI and Power Pages."
  - "Microsoft defines a citizen developer as a business user who improves a process with visual, low-code tools and usually has no technical background."
  - "Fusion development combines citizen developers and professional developers, or low-code apps and code-first components, in one solution."
  - "A custom connector is a wrapper around a REST API, so code you write in Azure Functions can be called from Power Apps and Power Automate."
  - "My rule of thumb: if the app mostly moves information between people, start in low code; if it computes something unique at scale, write code."
faq:
  - q: "Is low code only for people who can't program?"
    a: "No. Microsoft's fusion development guidance says professional developers use the same visual tools as makers when they build apps on Power Platform. Many developers use low code for the standard parts of a solution and save hand-written code for the parts that need it."
  - q: "Can a low-code app be moved to pro code later?"
    a: "Usually you don't move it. You extend it. Developers can add custom connectors, Power Apps component framework controls or Dataverse plug-ins to an existing solution. A full rewrite only makes sense when the platform itself becomes the limit, for example for performance or hosting reasons."
  - q: "Do Power Apps code apps count as low code or pro code?"
    a: "Code apps are pro code that runs on the low-code platform. Developers write them in frameworks such as React or Vue in an IDE like Visual Studio Code, and Power Platform handles Microsoft Entra sign-in, connectors and data policies. Users who run code apps need a Power Apps Premium license or another qualifying option, such as pay-as-you-go."
  - q: "How do I keep low-code apps from turning into shadow IT?"
    a: "Use separate environments for development, test and production, apply data policies that control which connectors makers may use, and assign an owner to every app that other people depend on. Pipelines in Power Platform give makers a guided way to deploy solutions instead of editing production directly."
---

Low code vs pro code is not a contest: low code builds an app by assembling visual building blocks, pro code builds it by writing the instructions yourself. Choose low code for common, fast-changing business work such as forms, approvals and trackers. Choose pro code when the logic is unusual, the performance bar is high, or the software is your product.

In Microsoft 365, low code means Power Platform; pro code usually means Azure and tools like Visual Studio Code. Most organizations need both.

## What is the difference between low code and pro code?

Low code is software development with visual designers, prebuilt components and formulas instead of hand-written code. Pro code is development in a programming language such as C# or JavaScript, where you control every line.

Microsoft uses two personas for this. A **citizen developer** (or maker) is "a business user with business knowledge looking for ways to improve a business process", who uses visual, drag-and-drop and low-code tools and usually doesn't have a technical background. A **professional developer** writes code "in Visual Studio or Visual Studio Code by using programming languages like C# or JavaScript".

Microsoft describes Power Platform as "a low-code platform for rapidly building customized end-to-end business solutions" with five product areas: Copilot Studio, Power Apps, Power Automate, Power BI and Power Pages. Canvas app logic is written in [Power Fx](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-fx-low-code-formula-language-explained/), a formula language that reads like Excel.

## Low code vs pro code: how do they compare?

The two approaches trade speed against control and ownership.

| Criterion | Low code (Power Platform) | Pro code (Azure, custom apps) |
|---|---|---|
| Who builds | Makers and developers | Professional developers |
| How you build | Visual designers, connectors, Power Fx formulas | Code in an IDE, your own frameworks |
| Time to first version | Short: no servers or hosting to set up | Longer: project setup, tests, release pipeline |
| Changes | Edit and republish the app | New build and release |
| Integration | Prebuilt connectors, custom connectors | Any API or protocol you can code |
| Performance and logic | Limited to what the platform supports | Whatever you design and pay for |
| Governance | Environments and data policies built in | You design logging, access and policies |
| Lock-in | Tied to the platform and its licensing | Code stays yours, hosting choices remain open |

My recommendation: check each row against your requirements. If no row forces you into pro code, start with low code.

## What is the difference between no code and low code?

No code keeps you entirely inside visual tools; low code gives you an escape hatch into formulas or code when the visual blocks run out. Power Platform is low code: makers can build without writing code, and developers can extend the same solution.

That matters because processes rarely stay simple. A request form starts as a drag-and-drop build, then needs a calculated due date, then a call to a line-of-business system. Each step is an extension, not a rewrite.

## When should you use low code?

Use low code when the work is common, the users are internal, and the process changes often. Forms, approval flows, checklists, trackers and internal dashboards fit well, because the platform already knows how to show a form, save a record and send a notification.

Typical examples are a new-hire checklist in HR, a spend tracker in finance or a safety inspection form for a frontline team. The person who lives with the problem can build the first version, often on data that already sits in a SharePoint list or in Dataverse. If you are unsure where the data should live, compare [Dataverse and SharePoint lists](https://www.m365.fm/community/u/mirko-p/blog/dataverse-vs-sharepoint-lists-which-to-use/) before you build.

Low code also wins on change: a maker can adjust the app the same day instead of waiting for a release.

## When is pro code the better choice?

Pro code is the better choice when the requirement is unusual or the stakes are high: very high transaction volumes, a calculation no platform offers, a protocol no connector supports, or software that is your competitive advantage. A pricing engine with its own rules or a public system with a very large user base belongs here.

Code also brings engineering habits that matter for long-lived software: automated tests, version history and peer review before release. The cost is ownership. Every line you write is code you must test, secure and maintain for years.

My rule of thumb: ask whether the app mostly moves information between people or mostly computes something no one has built before. An onboarding tracker is low-code territory; a payment engine that must be fast and exact is pro-code territory.

## Can you combine low code and pro code?

Yes, and Microsoft calls this [fusion development](https://www.m365.fm/entity/fusion-development/): teams that blend professional developers with citizen developers. It can also mean combining low-code capabilities with code-first components in one solution.

The bridges are concrete:

- **[Custom connectors](https://www.m365.fm/entity/custom-connectors/):** a custom connector is a wrapper around a REST API. Developers can build the API with Azure Functions or export it from Azure API Management, and makers call it like any prebuilt connector.
- **Azure Functions:** Microsoft lists Azure Functions as a supported extensibility endpoint for moving complex logic out of an app or flow.
- **Code components and plug-ins:** developers build custom UI with the Power Apps component framework and add server-side logic to Dataverse with plug-ins. See how teams [deploy React PCF controls](https://www.m365.fm/community/u/mirko-p/blog/deploy-react-pcf-controls-across-power-apps-environments/) across environments.
- **Code apps:** Power Apps code apps let developers build web apps in React, Vue or other frameworks and run them in Power Platform with Microsoft Entra authentication and data policies applied.

According to Microsoft's custom connector documentation, Logic Apps, Power Automate, Power Apps and Copilot Studio offer over 1,000 connectors to Microsoft and verified services. When none fits, a custom connector closes the gap without leaving the platform.

## What are the limits and risks of low code?

Low code removes plumbing, not responsibility. Someone still has to own data access, testing and support.

Three limits deserve attention before you commit a critical process:

1. **Platform dependency.** The more you build on one platform, the more you depend on its features and licensing. Choose carefully which processes to move first.
2. **Ownership.** An app built in an afternoon still needs a named owner when its maker changes jobs.
3. **Governance.** When anyone can build, apps can multiply without oversight. Admins use environments and data policies, which Microsoft describes as guardrails that help reduce the risk of users unintentionally exposing organizational data. If a data policy blocks a connector, a maker can't save an app or flow that uses it.

For deployment, pipelines in Power Platform aim to make application lifecycle management approachable for makers, admins and developers. Apart from developer environments and the pipelines host, every environment used in a pipeline must be a managed environment, and managed environments require licenses with premium use rights.

The best teams don't pick a side forever. A maker builds the first version, and a developer hardens it where needed.

## Sources

- [Fusion development in Power Platform (Microsoft Learn)](https://learn.microsoft.com/power-platform/developer/fusion-development)
- [Get started with Power Platform for developers (Microsoft Learn)](https://learn.microsoft.com/power-platform/developer/get-started)
- [Custom connectors overview (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/custom-connectors/)
- [Extending Power Platform with Azure (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/introduction-power-platform-developer-resources/azure)
- [Power Apps code apps overview (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview)
- [Data policies (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention)
- [Overview of pipelines in Power Platform (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/alm/pipelines)
