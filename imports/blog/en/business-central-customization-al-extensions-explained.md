---
title: "Business Central Customization: AL Extensions Explained"
summary: "Business Central customization works through AL extensions: apps built in VS Code that add fields, pages and rules without changing Microsoft's base code."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [dynamics-365-business-central, al-language, business-central-extensions, per-tenant-extension, microsoft-appsource, vs-code]
video: nm4Lm5FnSJQ
video_title: "Business Central Customization: AL and Extensions Explained"
video_date: 2026-10-16
keypoints:
  - "Business Central online runs extensions only. Code changes are written in AL and shipped as .app packages that sit beside the base application."
  - "Not every change needs code: users personalize their own pages, admins customize pages for a whole profile, and Marketplace apps add ready-made features."
  - "A per-tenant extension (PTE) is built for one customer and uses object IDs 50,000 to 99,999. Marketplace apps are global and use their own requested range."
  - "Events let an extension hook into standard processes such as posting without copying Microsoft's code. OnBefore events can stop a step, OnAfter events react to it."
  - "Hard limits online: no .NET interop, no direct edits of the base application, and API pages and queries can't be extended."
faq:
  - q: "Do I need a developer license to build Business Central extensions?"
    a: "To start, you need a Business Central tenant, Visual Studio Code and the AL Language extension. Microsoft Learn links a sandbox sign-up for this. For a Marketplace app you must request an object range from Microsoft; per-tenant extensions use the 50,000 to 99,999 range."
  - q: "Can I still use C/AL or C/SIDE with Business Central?"
    a: "No. The 2019 release wave 2 was the first version without C/SIDE, and Microsoft moved the base application itself to AL. Old NAV modifications have to be rewritten as AL extensions before you move to Business Central online."
  - q: "What happens to my extension when Microsoft updates Business Central?"
    a: "Microsoft can uninstall a per-tenant extension automatically when it blocks an update, for example during the enforced update period of a major update. The data stays. Extensions published from VS Code to a sandbox are removed on sandbox updates, but their data stays, so you republish and install them again."
  - q: "Who is allowed to install or upload extensions?"
    a: "Users in the D365 Extension Mgt. user group or with the EXTEN. MGT. - ADMIN permission set. Internal admins and Microsoft 365 admins can't install extensions by design, so use a delegated admin or a licensed user with that permission set."
  - q: "Can I customize Business Central with Power Apps instead of AL?"
    a: "For some needs, yes. Business Central can be a data source in Power Apps, and the Business Central connector lets Power Automate use its data in workflows. That covers side apps and automation, but not new fields or rules inside Business Central itself."
---

Business Central customization works through extensions: separate apps written in AL, Microsoft's application language, in Visual Studio Code. An extension adds tables, fields, pages, reports and business rules next to the standard application instead of changing Microsoft's code, so your changes survive the regular service updates with much less rework.

## How do you customize Business Central?

You have four levels, and only the last one needs a developer. Start at the top and go down only when the level above can't do the job.

| Level | Who does it | What it changes | Who sees it |
|---|---|---|---|
| Personalization | Each user | Add, move or hide fields, freeze panes, parts | Only that user |
| Customize pages for profiles | Admin or consultant | Move or hide actions, fields, columns and parts for a role | All users of the profile |
| Install a Marketplace app | Admin with extension rights | Ready-made features from Microsoft or partners | All users in all companies |
| Build an AL extension | Developer | New tables, fields, pages, reports, rules, integrations | All users, regardless of profile |

The first two levels only rearrange what a page already has. If the field doesn't exist yet, you need an extension. Note the order of precedence, too: a user's personalization wins over a profile customization, and client-side profile customizations win over the ones shipped in AL.

My rule of thumb: ask "can the standard product already do it?" before anyone opens VS Code. A lot of customization requests are really requests to make Business Central look like the old system.

## What is AL and what is an extension in Business Central?

AL is the language for Business Central objects. An extension is the package that carries those objects into an environment. You write `.al` files, compile them into an `.app` file and deploy that file to Business Central.

Microsoft Learn describes extensions as "a programming model where you define functionality as an addition to existing objects". The building blocks are a small set of object types:

- **Table** and **table extension**: a new table for new data, or extra fields on a standard table such as Customer.
- **Page** and **page extension**: new screens, or fields and actions added to standard pages such as the customer card.
- **Codeunit**: business logic and calculations, ideally in one place so every page and process uses the same rule.
- **Report**, **query** and **XMLport**: documents, focused data questions and structured import/export.

Microsoft's own example: a company selling organic food adds Organic and Local Produce fields to the item table with a table extension, then shows them on a page with a page extension.

This model replaced the old NAV way of working. The 2019 release wave 2 was the first version without C/SIDE, the classic development environment where partners edited Microsoft's objects directly. If you still run NAV with C/AL modifications, those must be rewritten as AL extensions before a move to Business Central online.

## How do extensions change standard processes without editing Microsoft's code?

Through events. A publisher announces that something is about to happen or has happened, and your subscriber code runs at that moment. The standard process stays in charge.

Microsoft Learn puts it plainly: events let you "hook into the core application functionality without having to do traditional code modifications". Event types include business and integration events that Microsoft publishes in its code, plus trigger events that the runtime raises on table and page operations without any coding on the publisher side.

The naming tells you the timing. An OnBefore event runs before a step finishes, so it can stop it, for example blocking a sales order from posting when a required document is missing. An OnAfter event runs once the step is done, so it can only react: create a related record, log something, start the next task.

My recommendation: choose the event by what the rule must do. A check that should prevent posting belongs in an OnBefore subscriber. Putting it in an OnAfter subscriber means the entries already exist when your error appears.

## What is the difference between a per-tenant extension and a Marketplace app?

A per-tenant extension (PTE) is built for one customer. A Marketplace app is a global app that a partner publishes for many customers. Both are written in AL, but they are handled differently.

| | Per-tenant extension | Marketplace app (formerly AppSource) |
|---|---|---|
| Built for | One customer, one or more environments | Many customers |
| Object ID range | 50,000 to 99,999 | Requested from Microsoft, 70,000,000 to 74,999,999 for new publishers |
| Identity | id, version and environment | id and version, same content everywhere |
| Who controls publish, upgrade, unpublish | You | The publisher; you can install, upgrade or uninstall |
| How it gets in | Upload the .app file, recommended through the Business Central admin center | Extension Management > View Marketplace |
| Validation | Your own testing | Technical validation by Microsoft |

Microsoft's customer-facing pages now say Microsoft Marketplace where older material says AppSource. Also plan for one change on the PTE side: the in-product Extension Management upload and the Automation API `extensionUpload` endpoint are deprecated and planned for removal in 2027 release wave 1. More background on the app model is in the [Business Central extensions](https://www.m365.fm/entity/business-central-extensions/) entry.

## Which tools do you need to build an AL extension?

You need a Business Central tenant, Visual Studio Code and the AL Language extension from Microsoft. Run `AL: Go!` in VS Code, choose Microsoft cloud sandbox as the server, sign in, and press Ctrl+F5 to deploy the HelloWorld sample to your sandbox.

Publishing needs the EXTEN. MGT. - ADMIN permission set. Since 2026 release wave 2, the AL extension pulls the .NET 10.0 runtime through the .NET Install Tool, so make sure that tool is allowed if your company runs a private VS Code marketplace.

Always test in a sandbox. Extensions published from VS Code are DEV extensions, which can only exist in sandboxes and are removed when the sandbox is updated or relocated. The data stays, so you republish and install again.

## What are the limits of Business Central customization online?

You can't edit the base application, you can't use .NET interop, and you can't extend API pages or queries. Everything else goes through extension objects and events.

- **Base application:** Business Central online runs extensions only. If Microsoft doesn't expose an event where you need one, you request it or work around it, you don't patch the code.
- **.NET interop:** not available online. Microsoft points to control add-ins, Azure Functions or external APIs instead.
- **API pages and queries:** can't be extended today. You build your own API page in your extension.
- **Breaking schema changes:** removing or renaming fields in a published extension blocks synchronization.

Once extensions are in production, performance becomes the next topic. Our article on [AL extension deadlocks and lock timeouts](https://www.m365.fm/community/u/mirko-p/blog/business-central-al-extension-deadlocks-and-lock-timeouts/) covers what goes wrong when custom code meets heavy posting load. For the language itself, see the [AL language](https://www.m365.fm/entity/al-language/) entry.

## Sources

- [Developing extensions in AL (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-dev-overview)
- [Extension types and scope (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-extension-types-and-scope)
- [Customizing Business Central online using apps (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-extensions)
- [Customize Business Central (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/business-central/ui-customizing-overview)
- [Customize the user interface for user roles (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-role-customization)
- [Extensibility overview (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-extensibility-overview)
- [Events in AL (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-events-in-al)
- [Object ranges in Business Central (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-object-ranges)
- [Get started with AL (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-get-started)
- [FAQ for developing in AL (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/developer/devenv-dev-faq)
- [Base application delivered as AL applications, 2019 release wave 2 (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365-release-plan/2019wave2/dynamics365-business-central/base-application-delivered-as-al-appplications)
- [NAV customization migration playbook (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/business-central/dev-itpro/administration/migrate-nav-customization-playbook)
- [Tailor, extend, and build applications (Microsoft Learn)](https://learn.microsoft.com/en-us/training/modules/customize-dynamics-365-business-central/2-applications)
