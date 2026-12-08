---
title: "Power Apps Generative Pages vs Canvas Apps: When to Switch"
summary: "Power Apps generative pages turn a plain-language prompt into a React page inside a model-driven app. Here is when they beat canvas apps and where they stop."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [generative-pages, power-apps, canvas-app, model-driven-app, dataverse, github-copilot-cli]
video: wf4jylkKx1M
video_title: "Stop Building Canvas Apps! The AI Revolution is Here"
video_date: 2026-10-26
keypoints:
  - "A generative page is a page in a model-driven app that the app agent builds as React code in TypeScript from a natural-language description."
  - "Generative pages only work in model-driven apps. Canvas apps aren't supported, so they don't convert an existing canvas app."
  - "A page can reference up to six Dataverse tables. Power Platform connectors and Dataverse custom APIs are still in preview."
  - "In-browser authoring needs an environment in the United States, Great Britain, Australia or Singapore and accepts prompts in US English only."
  - "AI code generation tools such as GitHub Copilot CLI with the model-apps plugin are Microsoft's recommended way to build generative pages and work worldwide."
  - "Microsoft says the generated code isn't guaranteed to be production-ready. Makers must test it and validate accessibility and security."
faq:
  - q: "Do generative pages cost extra AI credits?"
    a: "Microsoft's documentation says the maker experience for plans and generative pages needs no additional AI or message credits. The exception is connecting a GitHub account to use additional AI models in the designer, which is a preview feature and consumes GitHub AI Credits. Users running the app still need the right Power Apps license for Dataverse."
  - q: "Can two makers work on the same generative page at the same time?"
    a: "No. Microsoft lists collaboration as unsupported: only one maker should edit a generative page at a time. In a team, agree who owns each page and move changes through solutions rather than parallel edits."
  - q: "Can I edit the generated code by hand?"
    a: "Yes. On the Code tab you select Edit, change the code and select Save. Compare shows a diff against the previous iteration from the second iteration in a session onward."
  - q: "Why don't I see the Generative page option in the app designer?"
    a: "Check the region first. In-browser authoring is only available for environments in the United States, Great Britain, Australia and Singapore. In other regions you can still create pages with AI code generation tools such as GitHub Copilot CLI or Claude Code and the model-apps plugin."
  - q: "What happens to the agent conversation when I move a page to another environment?"
    a: "It stays behind. After a solution import, only the first prompt and the published code are available in the target environment. The full revision history remains in the original environment, so keep your development environment as the place where you iterate."
---

Power Apps generative pages are pages in a model-driven app that the app agent builds as React code from a plain-language prompt, bound to your Dataverse tables. They beat canvas apps for data-heavy Dataverse screens, but not everywhere. They don't run in canvas apps, and connectors and custom APIs are still in preview.

Makers often ask me whether they should stop building canvas apps. That depends on where your data lives and which app type you already run. This guide compares both, shows how to create a page, and lists the limits Microsoft documents as of December 2026.

## What are Power Apps generative pages?

A [generative page](https://www.m365.fm/entity/generative-pages/) is a page in a model-driven app that is generated from a natural-language description. You tell the app agent what the page should do, pick the Dataverse tables it uses, optionally attach a sketch or reference image, and the agent writes the page.

The output is React code written in TypeScript. The agent picks components, decides the layout and writes the business logic. Data access goes through a `dataApi` object, and pages can accept input parameters such as `recordId`, `entityName` and `data` when another page navigates to them. You can also embed a generative page on a form, where the current record ID is passed as `recordId` automatically.

That last point matters: a generative page isn't a separate app type. It lives in a [model-driven app](https://www.m365.fm/entity/model-driven-app/), next to the forms and views you already have.

## Generative pages vs canvas apps: which should you use?

Use generative pages for new Dataverse-centric screens in model-driven apps. Keep canvas apps when you need many non-Dataverse connectors, an existing canvas app works, or you can't use model-driven apps for licensing reasons.

| Question | Generative page | Canvas app |
|---|---|---|
| Where does it run? | Inside a model-driven app | As its own canvas app |
| How is it built? | Prompt to the app agent; output is React and TypeScript | Drag-and-drop controls and Power Fx formulas |
| Data sources | Dataverse (up to 6 tables per page), connectors in preview | Hundreds of connectors |
| Hand-edit the generated code | Yes, on the Code tab | No generated code; you edit controls and formulas |
| License for users | Dataverse needs a Power Apps per app or per user plan | Depends on the connectors the app uses |

My rule of thumb: if the app already needs Dataverse and Power Apps Premium, a model-driven app with generative pages is the faster route for list, dashboard and form screens. If the app reads from SharePoint lists and two Microsoft 365 connectors, a canvas app is still simpler and cheaper to run.

If you stay on canvas for now, these fixes for a [slow Power Apps canvas app](https://www.m365.fm/community/u/mirko-p/blog/fix-slow-power-apps-canvas-app-lag-and-memory/) remove much of the day-to-day maintenance pain.

## How do you create a generative page in Power Apps?

Open a model-driven app in the app designer at make.powerapps.com, select **Add page** > **Generative page**, then **Describe a page**. Write the prompt, add data and select **Generate page**.

1. In the prompt, describe functional requirements first and UX wishes second.
2. Select **Add data** > **Add table** for up to six Dataverse tables. **Connectors** (preview) and **Add** > **Custom API** (preview) are optional.
3. Use **Attach** > **Add screenshot** if you have a sketch or screenshot of the layout you want.
4. Optionally turn on **Include images** (preview) to let the agent use a curated library of 25,000 stock images.
5. Select **Generate page** and review the result. If nothing shows at the end, open the **Preview** tab.
6. Iterate in chat, check the **Accessibility assistant** after each iteration, and use **Save and Publish** when the page is ready.

Prompts can be up to 50,000 characters. The in-browser experience only accepts US English, and the environment must be in the United States, Great Britain, Australia or Singapore.

Microsoft recommends a different path: build pages with AI code generation tools such as [GitHub Copilot CLI](https://www.m365.fm/entity/github-copilot-cli/) or Claude Code with the `model-apps` plugin and the `/genpage` skill. This needs Node.js 18 or later and an authenticated Power Platform CLI session, and it works worldwide in public clouds.

## What are the limits of generative pages?

The biggest limits are app type, data sources and team work. Generative pages only exist in model-driven apps, and canvas apps aren't supported.

- **Data:** up to six Dataverse tables per page. Power Platform connectors are preview. Custom APIs (preview) can't use the EntityCollection binding type or Entity parameters.
- **Column types:** Choice, Currency, Customer, Date and Time, Date Only, Decimal and Floating Point Number, Image, Lookup, Multiline Text, Status, Status Reason, Text, Whole Number, Yes/No and Unique Identifier.
- **Collaboration:** one maker per page at a time.
- **Preview features:** connectors, custom APIs, Application Insights telemetry, the Include images tool, connecting a GitHub account for extra AI models and the in-browser model picker. Microsoft says preview features aren't meant for production use.

My recommendation: build your first production page on Dataverse tables only and leave connectors and custom APIs for a pilot until they leave preview.

## How do generative pages fit into ALM and governance?

Generative pages travel with the model-driven app in a solution. Add the app with **Solutions** > **Add existing** > **App** > **Model-driven app** and make sure the sitemap is included, because the pages appear as **UX Agent Project** rows that are pulled in through the sitemap.

Two details catch teams out. After import, only the first prompt and the published code arrive in the target environment, not the conversation. And pages created during the preview phase must be opened once in the app designer to trigger a one-time migration to the solution-aware data model.

Microsoft is clear that the agent makes a best-effort attempt at accessibility and security practices, but the maker is responsible for validating the code. Treat a generated page like code from a new colleague: review it, test it with real users and real security roles, then publish. If you already ship React code into Power Apps, the same discipline applies as for [React PCF controls across environments](https://www.m365.fm/community/u/mirko-p/blog/deploy-react-pcf-controls-across-power-apps-environments/).

## Do you need a special license for generative pages?

Microsoft's generative pages documentation says the maker experience for plans and generative pages needs no additional AI or message credits. Running the app is a separate question: generative pages live in model-driven apps on Dataverse, and Microsoft's licensing FAQ says a user accessing an app on Dataverse needs a Power Apps per app or per user plan. Microsoft 365 licenses don't cover that.

So the real cost of switching from canvas to generative pages isn't the AI. It's moving users to [Power Apps Premium](https://www.m365.fm/entity/power-apps-premium/) or per app licenses if they're currently on a standard canvas app.

## Sources

- https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/generative-pages
- https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/generative-page-external-tools
- https://learn.microsoft.com/en-us/power-apps/maker/common/faq-generative-pages-model-driven
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/getting-started
- https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq
