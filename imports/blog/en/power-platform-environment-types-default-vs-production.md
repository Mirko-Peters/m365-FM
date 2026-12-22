---
title: "Power Platform Environment Types: Default vs Production"
summary: "Power Platform environment types compared: default, production, sandbox, developer and trial, what each is for, its limits, and which one to build in."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [power-platform-environment, default-environment, managed-environments, dataverse, power-platform-alm]
video: klTNEg31Kyg
video_title: "Power Platform Environments Explained: Default vs Production"
video_date: 2026-12-06
keypoints:
  - "Power Platform has five environment types you choose from in daily work: default, production, sandbox, trial and developer."
  - "Every tenant gets one default environment, created automatically and shared by all users. It can't be deleted and has no backup guarantees."
  - "Microsoft says production environments are for permanent work and any environment you depend on."
  - "Sandbox environments are nonproduction environments with copy and reset, meant for development and testing."
  - "Trial environments expire after 30 days and are limited to one per user. Each user can create only one managed developer environment."
  - "Every environment can have zero or one Dataverse database, and an app can only connect to data sources in its own environment."
faq:
  - q: "Can I delete or back up the default environment manually?"
    a: "No. Microsoft Learn says you can't delete the default environment and you can't manually back it up. System backups run continuously, but the default environment doesn't provide any backup guarantees, so don't treat it as a home for apps the business needs."
  - q: "Can an app in one environment use Dataverse data from another environment?"
    a: "No. An app is only permitted to connect to data sources deployed in the same environment, including connections, gateways, flows and Dataverse databases. To use the app elsewhere, move it with a solution into the environment that holds the data."
  - q: "Why can't I create a sandbox or trial environment?"
    a: "Admins can restrict who creates sandbox, trial and developer environments. You also need a license that allows creation and at least 1 GB of available database capacity for production and sandbox environments."
  - q: "What happens to unmanaged developer environments?"
    a: "Microsoft Learn says that new unmanaged developer environments can't be created starting November 15, 2026, and existing ones are suspended starting December 15, 2026. The developer type continues as managed developer environments, limited to one per user."
  - q: "Can I add a Dataverse database to an environment later?"
    a: "Yes. If you create an environment without a Dataverse data store, Microsoft Learn says it can be added afterward. Once you add Dataverse, that setting can't be undone, and the environment can never hold a second database."
---

Power Platform has five environment types for new work: default, production, sandbox, developer and trial. The type decides what an environment is for. Default is for experiments and personal tools, production is for apps the business depends on, sandbox is for testing changes, developer is a private build space for one person, and trial is a 30-day test. Build in developer or sandbox, then ship to production.

## What is a Power Platform environment?

A [Power Platform environment](https://www.m365.fm/entity/power-platform-environment/) is a container that stores, manages and shares your business data, apps, chatbots and flows. It also separates apps with different roles, security requirements or audiences.

Three boundaries matter more than the type itself:

- **Tenant:** each environment is created under a Microsoft Entra tenant, and its resources can only be accessed by users within that tenant.
- **Region:** each environment is bound to a geographic location, such as the United States.
- **Data:** an app is only permitted to connect to data sources deployed in the same environment, including connections, gateways, flows and Dataverse databases.

That last rule explains many "my connection is broken" tickets. The app is fine. It simply lives in a different container than the data it is looking for.

## What are the Power Platform environment types?

An environment type is the setting that defines an environment's purpose and its rules for creation, deletion and lifetime. Microsoft Learn lists six types. Five matter for new work: default, production, sandbox, trial and developer. The sixth, Dataverse for Teams, is deprecated. When admins create an environment, the dialog also offers Trial (subscription-based), a trial variant that only tenant-level admins can provision.

| Type | Purpose (per Microsoft Learn) | Who uses it | Key limit |
|---|---|---|---|
| Default | Experimentation, exploration and lightweight app development | Every licensed user is a maker | One per tenant, can't be deleted, no backup guarantees |
| Production | Permanent work and any environment you depend on | Business apps and their users | Needs 1 GB available database capacity to create |
| Sandbox | Development and testing, separate from production | Makers and testers | Offers copy and reset |
| Developer | Use only by the owner | The owner | One managed developer environment per user |
| Trial | Short-term testing | The user who creates it | Expires after 30 days, one per user |
| Dataverse for Teams | Created automatically for a team that builds or installs an app in Teams | Team members | Deprecated: no new ones since November 15, 2026; unupgraded ones suspended September 15, 2027 |

### What makes the default environment different?

The default environment is created automatically for each tenant and shared by all users in that tenant. Its name follows the pattern "{Microsoft Entra tenant name} (default)". Whenever a new user signs up for Power Apps, they are added to the Maker role of the default environment. No users are added to the Environment Admin role automatically.

Microsoft Learn is direct about its limits. The default environment doesn't provide any backup guarantees and shouldn't be used for production workloads. You can't delete it, and you can't manually back it up. It is limited to 1 TB of storage capacity and includes 3 GB of Dataverse database capacity, 3 GB of file capacity and 1 GB of log capacity.

My rule of thumb: if losing an app would trigger a support call, it doesn't belong in the default environment.

### When should you use a production environment?

Use production for anything people depend on. Microsoft describes it as intended for permanent work in an organization and gives admins full control over its security. An administrator or anyone with a Power Apps license can create one, provided there is 1 GB of available database capacity.

## Default vs production environment: which should you build in?

Build personal experiments in the default environment and everything shared or business-critical in production. The two differ in ownership, control and safety net.

| Question | Default | Production |
|---|---|---|
| Who creates it? | Microsoft, automatically | An admin or a licensed user |
| Who can build? | All licensed users | Users you grant the maker role |
| Can it be deleted? | No | Yes, in the admin center |
| Microsoft guidance | Not for production workloads | Use for any environment you depend on |
| Security control | Shared space for all users | Full admin control |
| Right workload | Personal productivity, quick tests | Apps the business depends on |

My recommendation: rename the default environment so its purpose is obvious, such as "Personal Productivity Environment" as Microsoft suggests, and route new makers into their own developer environments with [environment routing](https://www.m365.fm/entity/environment-routing/). The [Power Platform admin center guide](https://www.m365.fm/community/u/mirko-p/blog/power-platform-admin-center-what-it-manages/) shows where admins manage these settings.

## What are sandbox, developer and trial environments for?

All three are nonproduction spaces. They differ in who owns them and how long they last.

- **Sandbox:** a nonproduction environment with copy and reset. Use it to test a change against realistic data before it reaches production. Admins can restrict sandbox creation, but converting a production environment to a sandbox can't be blocked.
- **Developer:** intended only for the owner. Each user can create only one managed developer environment, and you can't assign security groups to it. It is the right place to learn and to build a first version.
- **Trial:** for short-term testing. Trials expire after 30 days and are limited to one per user. Never park anything important there.

### What changed for developer environments in 2026?

Unmanaged developer environments are deprecated. New ones can't be created starting November 15, 2026, and existing ones are suspended starting December 15, 2026. "Developer environment" now means a [managed environment](https://www.m365.fm/entity/managed-environments/) owned by one person. If you still have an unmanaged one, move your solutions out now.

## How many Dataverse databases can an environment have?

Every environment can have zero or one Dataverse database. Never two. Combined with the rule that apps only connect to data sources in their own environment, this keeps test data and live data apart.

You can create an environment without Dataverse and add it later. Adding Dataverse can't be undone. For how tables, columns and relationships work inside that database, see [what Microsoft Dataverse is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## How do you move apps from sandbox to production?

You move apps between environments with solutions, not by rebuilding them. A solution packages apps, flows and tables so they can travel from development to test to production, while business records stay in their own Dataverse database. The practice is called [application lifecycle management](https://www.m365.fm/entity/power-platform-alm/).

My rule of thumb: edit in development, import a managed solution into production, and never fix the live app directly. The [Power Platform solution guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-power-platform-solution/) explains managed and unmanaged solutions in detail.

## Where do you create and manage environments?

Admins see the full list in the Power Platform admin center under **Manage** > **Environments**, which is also where they select **New** to create one. Makers should know the environment name before they create anything, because an app can only use data sources in the environment it was built in. When in doubt, ask your admin which environment is meant for your work.

## Sources

- [Power Platform environments overview (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/environments-overview)
- [Create and manage environments in the Power Platform admin center (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/create-environment)
- [Secure the default environment (Microsoft Learn)](https://learn.microsoft.com/power-platform/guidance/adoption/secure-default-environment)
- [Environment routing (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/default-environment-routing)
- [Delete an environment (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/delete-environment)
