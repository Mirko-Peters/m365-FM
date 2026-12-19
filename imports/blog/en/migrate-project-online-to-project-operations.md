---
title: "Migrate Project Online to Project Operations: Steps and Limits"
summary: "To migrate Project Online to Project Operations, check exported plans against WBS limits, then import .mpp files or load them in bulk with the schedule APIs."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [project-online, dynamics-365-project-operations, project-schedule-api, microsoft-planner, project-server]
video: 4EtOVPmWRF8
video_title: "From Project Online to AI Powered Project Delivery   The Evolution of Dynamics 365 Project Operation"
video_date: 2026-12-02
keypoints:
  - "Project Online retired on September 30, 2026. Its data, pages, reporting endpoints, APIs and synchronization stopped working on that date."
  - "Microsoft names Planner, Project desktop, Project Server Subscription Edition and Dynamics 365 Project Operations as possible destinations, not one-to-one replacements."
  - "Project Operations is the fit when project delivery is tied to sales, resourcing, finance, project accounting, billing or profitability."
  - "A Project Operations project supports up to 3,000 tasks, 2,000 successor links, 1,000 resources and 10 hierarchy levels."
  - "Project Operations can import a single .mpp file through Import > Import from MPP, but only into a project that has no WBS yet."
  - "Bulk migration uses the Project schedule APIs, with up to 200 operations per OperationSet and up to 10 open OperationSets per user."
  - "Only users with a Microsoft Project license can call the schedule APIs; application, system and integration users can't."
faq:
  - q: "Can I still open my Project Online data after September 30, 2026?"
    a: "Not through Project Online. Microsoft states that Project Online data, pages, reporting endpoints and APIs stop working on the retirement date. SharePoint content that doesn't depend on Project Online can have a different lifecycle, so check what was exported and what still sits in SharePoint."
  - q: "Do I need Project Operations, or is Planner enough?"
    a: "Microsoft positions Planner for Microsoft 365 work management such as task planning, portfolio visibility and Teams integration. Choose Project Operations when you also need time entries, contracts, billing or project accounting. If your old PWA only held schedules, Planner is usually the simpler landing zone."
  - q: "Can a service principal run the bulk migration script?"
    a: "No. Microsoft states that only users with a Microsoft Project license can use the schedule APIs, and that application, system and integration users can't. Plan a licensed migration account and run the script under that identity."
  - q: "Does the .mpp import bring over everything from Project desktop?"
    a: "No. Microsoft says some features aren't supported and can't be migrated, and after each import a validation summary shows what was excluded, for example removed resources. Review that summary for every file before you sign off."
  - q: "Is Project Server Subscription Edition a safe long-term choice?"
    a: "Microsoft lists it for on-premises deployments, advanced portfolio management and resource capacity management. It brings servers, patching and SharePoint Server back into your scope, so weigh that cost against the cloud options before you choose it."
---

To migrate Project Online to Project Operations, you take the plans you exported before Project Online retired, simplify them to fit the Project Operations limits, and load them either one .mpp file at a time or in bulk through the Project schedule APIs. Plan resources, configuration data and test environments first, then move projects in repeatable waves.

| Migration path | Best for | Key constraint |
|---|---|---|
| Import from MPP | A handful of projects, one file at a time | Target project must have no WBS yet |
| Project schedule APIs | Hundreds of projects in scripted waves | Runs only under a user with a Microsoft Project license |

## What happened to Project Online, and what still works?

Project Online retired on September 30, 2026. On that date its data, pages, reporting endpoints, APIs, synchronization and other service-backed features stopped working.

Since April 1, 2026, customers couldn't create new Project Online tenants or functional PWA instances. Its retirement guidance asked customers to inventory, classify, export, remediate and validate before the deadline. Projects and their service data are no longer accessible through Project Online. SharePoint content that doesn't depend on Project Online, such as project document libraries, can have a different lifecycle, and your normal SharePoint permissions, retention and tenant policies still apply to it.

If you exported .mpp files or reports in time, that export is now your migration source. If you didn't, start with what remains in SharePoint and in local Project desktop files, and accept that some history may be lost.

## Is Project Operations the right replacement for Project Online?

Only for some organizations. Microsoft says the destinations are not one-to-one replacements, and some organizations use more than one.

| Destination | Microsoft's stated fit | Choose it when |
|---|---|---|
| Planner | Microsoft 365 work management, task planning, portfolio visibility, Teams integration | PWA was mainly a schedule and status tool |
| Project desktop | Schedule authoring, baselines, dependencies, .mpp file management | Individual planners need deep scheduling without a server |
| Project Server Subscription Edition | On-premises, advanced portfolio and resource capacity management | Requirements can't move to a cloud service |
| Dynamics 365 Project Operations | Delivery tied to sales, resourcing, finance, project accounting, billing, profitability | You sell projects, track time and invoice against them |

Project Operations Core is a Dataverse-only deployment that covers deals through proforma invoicing, without an ERP system. Project Operations Integrated with ERP extends Dynamics 365 Finance and Supply Chain Management and adds customer-facing invoicing, project accounting and revenue recognition. For the full product picture, see [Dynamics 365 Project Operations: What It Is and When You Need It](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-project-operations-explained/).

My rule of thumb: if nobody in your old PWA entered time or cared about project margins, Project Operations is more system than you need. Look at [Planner Premium plans](https://www.m365.fm/community/u/mirko-p/blog/planner-premium-plans-dependencies-resources-limits/) first.

## Which Project Operations limits break Project Online plans?

Large enterprise schedules are the usual blocker. Project Operations enforces hard limits on every project's work breakdown structure (WBS), and an import fails or drops items when a plan exceeds them.

| Limit | Value |
|---|---|
| Tasks per project | 3,000 |
| Successor links per project | 2,000 |
| Resources per project | 1,000 |
| Hierarchy levels | 10 |
| Links per task (successor + predecessor) | 20 |
| Resources assigned to one task | 50 |
| Leaf task duration | 1,250 days (8-hour days) |
| Custom fields per project | 10 |

A five-year program plan with 6,000 tasks has to be split into several projects or summarized before it moves. Deep nesting from old PWA templates also needs flattening to 10 levels.

My recommendation: treat this as a cleanup step, not an obstacle. Ask the owner of each large plan why it needs that level of detail. Many dependency chains exist because a template once required them, not because anyone schedules against them.

## How do you migrate Project Online to Project Operations step by step?

Prepare the target environment, map resources, then load projects in repeatable waves.

1. **Inventory the export.** List every project file, its task count, link count and assigned resources, and mark which ones are still active.
2. **Decide what moves.** Closed projects often belong in an archive, not in a live scheduling system.
3. **Set up dev, test and production environments.** Move configuration data between them with the Configuration Migration tool.
4. **Map resources.** Create bookable resources, roles, skills and characteristics so that assignments in the old plans have something to point to.
5. **Load projects.** Use .mpp import for a handful of projects, the schedule APIs for hundreds.
6. **Validate.** Compare task counts, dates and assignments against the source before users start working.

The checks in [Post-Migration Checks: A Validation List](https://www.m365.fm/community/u/mirko-p/blog/post-migration-checks-a-validation-list/) apply here too.

### How does the .mpp import work?

In Project Operations, open the Projects view and select **Import > Import from MPP**. Set the work hour template, project manager, schedule mode and contracting unit, choose the file and select **Import**. A validation summary then shows which items were excluded, such as resources that couldn't be mapped.

Two traps: you can import tasks only into a project that has no WBS, and opening the Task tab creates a blank WBS. If you added required fields to the project main form, give them default values, or new-project imports fail.

### How do you bulk migrate with the schedule APIs?

The [Project schedule APIs](https://www.m365.fm/entity/project-schedule-api/) create and update tasks, dependencies, resource assignments, buckets and team members inside an OperationSet. You create the set with `msdyn_CreateOperationSetV1`, add operations such as `msdyn_PssCreateV2`, and commit with `msdyn_ExecuteOperationSetV1`. Projects and team members are created directly with `msdyn_CreateProjectV1` and `msdyn_CreateTeamMemberV1`, outside the set.

The limits that shape a migration script:

- Each OperationSet holds up to 200 operations.
- Each user can have up to 10 open OperationSets.
- Only users with a Microsoft Project license can call the APIs. Application, system and integration users can't.
- Resource assignments aren't updated in place. You delete and recreate them.

Microsoft's performance guidance is to use the latest API versions, group as many operations as possible and set only the fields you need.

My recommendation: make the script idempotent and run it against a fresh test environment several times before production. A load you can rerun in an hour is worth more than a perfect one-off run.

## What do you gain after migrating to Project Operations?

The main gain is that time, approvals and billing sit on the same project record. The Time Entry Agent, a production-ready preview in Project Operations Core and Integrated with ERP, creates time entries and sends reminders to team members through Teams. Its Outlook calendar access requires a Microsoft 365 E5 license for the agent user, so check that before you promise the feature in the migration business case.

## Sources

- https://learn.microsoft.com/planner/prepare-for-project-online-retirement
- https://learn.microsoft.com/en-us/lifecycle/products/project-online
- https://learn.microsoft.com/en-us/dynamics365/project-operations/environment/determine-deployment-type
- https://learn.microsoft.com/en-us/dynamics365/project-operations/environment/lite-deployment
- https://learn.microsoft.com/en-us/dynamics365/project-operations/environment/project-operations-integrated-deployment-overview
- https://learn.microsoft.com/en-us/dynamics365/project-operations/project-management/project-and-task-limitations
- https://learn.microsoft.com/en-us/dynamics365/project-operations/project-management/import_from_mpp
- https://learn.microsoft.com/en-us/dynamics365/project-operations/project-management/schedule-api-preview
- https://learn.microsoft.com/en-us/dynamics365/project-operations/project-management/project-schedule-api-performance
- https://learn.microsoft.com/power-platform/admin/manage-configuration-data
- https://learn.microsoft.com/en-us/dynamics365/project-operations/time/enable-time-entry-agent
