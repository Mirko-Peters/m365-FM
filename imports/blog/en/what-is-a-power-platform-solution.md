---
title: "Power Platform Solution: What It Is and How It Works"
summary: "A Power Platform solution is the container that moves apps, flows and tables between environments. What it holds, managed vs. unmanaged, and publishers."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [power-platform-solution, managed-solution, solution-publisher, power-platform-alm, power-platform-environment, dataverse]
video: 4XEyhMD17ME
video_title: "Power Platform Solutions   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "A Power Platform solution is the container used to transport apps, flows, tables and other components from one environment to another."
  - "Solutions include metadata and certain tables with configuration data. They don't contain any business data."
  - "A single solution can be up to 95 MB in size."
  - "Unmanaged solutions are used in development. Managed solutions are deployed to test, UAT, SIT and production."
  - "Uninstalling a managed solution removes its components and the data in its custom tables and custom columns."
  - "Every solution has a publisher. The publisher prefix should be set before you create apps or metadata, because those names can't be changed later."
faq:
  - q: "Can I add an existing app that I built outside a solution?"
    a: "It depends on the path. Microsoft Learn states that non-solution canvas apps and cloud flows can be added to a solution, which moves them into Dataverse, and there's no way to revert that. The Add existing > App > Canvas app option in a solution, however, lists only canvas apps that were created within a solution in the same environment. If your app doesn't show up there, check the current Microsoft Learn guidance for non-solution apps. Once the app is in a solution, make changes inside it so the next export includes them."
  - q: "What is the difference between the Default Solution and the Common Data Service Default Solution?"
    a: "The Default Solution is a special solution that contains all components in the environment and is useful for discovering what exists. The Common Data Service Default Solution is where makers' customizations land by default. Microsoft recommends working in your own unmanaged solutions instead of either one."
  - q: "What is a preferred solution?"
    a: "The preferred solution is the solution where new components are created when you aren't already working inside a solution. Setting your own solution as preferred stops new work from landing loose in the default solution."
  - q: "Can I edit a managed solution in production?"
    a: "Not directly. You can't edit components inside a managed solution. To edit a managed component, you first add it to an unmanaged solution. That edit creates a dependency, and the managed solution can't be uninstalled until you remove it. My recommendation: make the change in development and redeploy instead."
  - q: "Do I need Azure DevOps or GitHub to use solutions?"
    a: "No. You can export and import solutions manually in Power Apps. Pipelines become worth it once you deploy regularly, because they make each deployment repeatable and keep the solution source in version control."
---

A Power Platform solution is the container that moves apps, cloud flows, tables and other components from one environment to another. Microsoft calls solutions the mechanism for application lifecycle management (ALM) in Power Apps and Power Automate. A solution carries the design of your app, its metadata and configuration, but never your business data. Solutions come in two types: unmanaged for development and managed for every other environment.

## What is a solution in Power Platform?

A solution is a package of components plus a publisher that owns them. Microsoft Learn defines a component as anything you can customize: anything that can go into a solution is a component.

A solution can contain one or more apps along with site maps, tables, processes, web resources, choices, flows and more. Some components live inside others. A table contains its columns, forms and views, and Microsoft Learn states that, except for choice columns, columns can't exist outside of a table. The platform tracks that relationship as a dependency.

Two limits are worth knowing early:

- **No business data:** solutions include metadata and certain tables with configuration data. Customer records and invoices stay in the environment's Dataverse database.
- **Size:** a single solution can be up to 95 MB.

Every environment also has two built-in unmanaged solutions. The **Default Solution** contains every component in the system. The **Common Data Service Default Solution** is where makers' customizations land if they don't pick a solution. Microsoft recommends creating your own solution for your customizations. In Power Apps, you find all of this under **Solutions** in the left navigation, where **New solution** creates one.

My rule of thumb: create the solution before the first screen or table. An app that grows loose in an environment still runs, but moving it later means hunting down every piece by hand.

## What is the difference between managed and unmanaged solutions?

Unmanaged solutions are the ones you edit in development. Managed solutions are the locked copies you deploy everywhere else.

| | Unmanaged solution | Managed solution |
|---|---|---|
| Where it is used | Development environment | Test, UAT, SIT and production |
| Can you edit components? | Yes | No, only through an unmanaged layer |
| Can you export it? | Yes, as unmanaged or managed | No |
| What deleting it does | Removes only the container; customizations stay and belong to the default solution | Removes all components, plus data in its custom tables and custom columns |
| Role in ALM | Source | Build artifact |

Two rules surprise most beginners. First, you can't import a managed solution into the same environment that holds the unmanaged solution it came from. Testing the managed copy therefore requires a second environment. Second, uninstalling a managed solution deletes data stored in its custom tables and in its custom columns on other tables. There is no undo.

## What is a solution publisher and prefix?

The publisher is the owner of the components created in a solution, and the prefix is a short tag added to the names of those components. Microsoft recommends creating your own publisher instead of using the default one.

The prefix exists to avoid naming collisions. Two publishers can both create a table called "Customer" in the same environment, and the prefixes keep them apart. Ownership has rules too:

- You can move a component between solutions of the same publisher, but not across publishers.
- Once a publisher is introduced for a component in a managed solution, you can't change it.
- Change the prefix before you create apps or metadata, because metadata names can't be changed after they're created.

My recommendation: create one publisher for the organization on day one, give it a name a stranger would understand and a prefix that means something, and use it for every solution in every environment. If you already built under the default publisher, start using your own for everything new.

## How does a solution move between environments?

You build the unmanaged solution in development, export it as managed, import it into test and then import the same managed file into production. What you tested is what you ship.

An environment is a space to store and manage business data, apps and processes, and each environment can have only one Dataverse database. The types you meet are:

- **Sandbox:** any non-production environment, with reset, delete and copy operations.
- **Production:** where apps run for their intended users.
- **Developer:** a single-user environment that can't run or share production apps.
- **Default:** created automatically for each tenant and shared by all its users.

Microsoft strongly recommends environments for a specific purpose: makers in development, testers in test, app users in production. The default environment is the wrong home for a real app. For the database underneath, see [Microsoft Dataverse for beginners](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

When a new version is ready, Microsoft Learn describes four actions. **Create** authors and exports an unmanaged solution. **Update** adds or edits components in a managed solution but can't delete them. **Upgrade** imports the solution as an upgrade to the existing managed solution, removes unused components and implements upgrade logic. A **patch** holds only small changes for a parent managed solution, similar to a hotfix. My rule of thumb: use upgrades for normal releases and keep patches rare.

## What are solution layers?

Solution layers explain why a component can behave differently after an import. Each component has a stack of layers, and the top layer usually decides how it behaves. Layering happens per component, not per solution.

At the bottom sits the system layer. Managed solutions stack above it, with the last one installed on top. All unmanaged customizations share one unmanaged layer above everything. Only model-driven apps, forms and site maps merge across layers. Every other component uses "top wins". Uninstall a managed solution and the one below takes effect again.

Dependencies add a second rule. You can't install a solution whose base solution is missing, and you can't uninstall a base solution while a dependent one is installed.

## Should you use one solution or several?

One solution is the simplest choice for small and medium projects where splitting is unlikely. Microsoft Learn adds these rules if you use more than one:

- Use only one publisher.
- Put all tables in one solution.
- Never include the same unmanaged component in two solutions.
- Avoid dependencies between solutions, because they enforce an import order.
- Keep the number of solutions as small as possible.

For large-scale enterprise projects, Microsoft Learn describes giving each solution its own dedicated development environment. Once you deploy regularly, automate exports and imports with an [Azure DevOps pipeline](https://www.m365.fm/community/u/mirko-p/blog/azure-devops-pipeline-power-platform-solutions/) or [GitHub Actions](https://www.m365.fm/community/u/mirko-p/blog/github-actions-for-power-platform-alm-setup/). The [Power Platform solution entity page](https://www.m365.fm/entity/power-platform-solution/) collects related topics.

## Sources

- [Solution concepts with Power Platform](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm)
- [Solutions in Power Apps](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/solutions-overview)
- [Solution layers and merge behavior](https://learn.microsoft.com/en-us/power-platform/alm/solution-layers-alm)
- [Organize your solutions in Power Platform](https://learn.microsoft.com/en-us/power-platform/alm/organize-solutions)
- [ALM basics with Microsoft Power Platform](https://learn.microsoft.com/en-us/power-platform/alm/basics-alm)
- [Add canvas apps and cloud flows to a solution by default](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/add-app-solution-default)
- [Add a canvas app to a solution](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/add-app-solution)
