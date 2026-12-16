---
title: "Fabric Apps vs Power BI Reports: Which One to Use"
summary: "Fabric Apps vs Power BI: Fabric Apps do not replace Power BI reports. They add custom web apps with their own database and write-back on top of the same data."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [microsoft-fabric-apps, power-bi, semantic-model, sql-database-in-fabric, power-bi-embedded]
video: y9GCQDgukx0
video_title: "Is Fabric Apps Replacing Power BI? The Honest Truth"
video_date: 2026-12-12
keypoints:
  - "Microsoft Learn says Power BI reports remain a core analytics experience and Fabric Apps complement them where more flexibility or tailored experiences are needed."
  - "A Fabric app is a web application built with the Rayfin SDK. Fabric provides the database, generated GraphQL APIs, Fabric SSO sign-in and static hosting for TypeScript data models."
  - "The data app template connects a Fabric app to an existing semantic model and queries it with DAX, so the app and the report use the same measures."
  - "The semantic model connector only runs DAX queries. Write operations go to a SQL database in Fabric or a warehouse."
  - "Deployed Fabric apps sign users in only through Fabric SSO with Microsoft Entra ID. Custom authentication providers are not supported."
  - "Fabric Apps is still in preview: the tenant setting is called Enable Fabric App Items (preview), and Power BI data in Fabric Apps is also marked preview."
  - "My rule of thumb: keep analysis in Power BI reports, and build a Fabric app only when users must enter data or need a workflow a report canvas cannot model."
faq:
  - q: "Can a Fabric app show the same numbers as my Power BI report?"
    a: "Yes, if both use the same semantic model. The data app template adds a semantic model connector that runs DAX queries against the model, so measures such as revenue are calculated once. The caller needs Build and Read permissions on the model."
  - q: "Do I need a Fabric capacity to build a Fabric app?"
    a: "Not always. Microsoft Learn lists a Power BI Pro option that runs on Microsoft-managed capacity, with limits such as a 1 GB PostgreSQL app database and no functions or file storage. With a Fabric capacity or trial, app operations consume capacity units from that capacity."
  - q: "Can external customers use a Fabric app?"
    a: "Not as a general sharing scenario. Sharing is described for people in your organization, deployed apps use Microsoft Entra sign-in only, and custom authentication providers are not supported. An external portal can embed a Fabric app, but only if external Entra token exchange is enabled, the user has a delegated Entra token issued in the app's owning tenant, and the user has Execute permission on the app item. App-only service principal tokens are not supported. For analytics aimed at external customers, Power BI Embedded with the embed for your customers model is the documented route."
  - q: "Which tenant setting does the data app template need?"
    a: "Microsoft Learn lists the Semantic Model Execute Queries REST API tenant setting as a prerequisite, along with a workspace where you are Contributor, Member or Admin. Fabric Apps itself appears in the tenant settings as Enable Fabric App Items (preview)."
  - q: "Should Power BI developers learn Fabric Apps now?"
    a: "My recommendation: yes, but as an addition. The data app template depends on a clean semantic model and correct DAX, so modeling skills carry straight over. Start with one small internal app and keep production reporting in Power BI."
---

Fabric Apps do not replace Power BI reports. A Power BI report is a visual canvas for analyzing and sharing data from a semantic model. A Fabric app (preview) is a custom web application you build in code, with its own database and write-back. Microsoft Learn calls reports a core analytics experience and positions Fabric Apps as a complement. Use a report to analyze data. Use a Fabric app when users must enter or change data in a tailored interface.

## What is the difference between Fabric Apps and Power BI?

A Fabric app is built with the Rayfin SDK. You define data models in TypeScript, and Fabric generates the APIs, handles authentication and provides hosting. The Fabric Apps overview lists these managed services:

- **Data and GraphQL APIs:** structured data in a SQL database in Fabric, with generated schemas and APIs
- **Functions:** server-side TypeScript exposed as HTTP endpoints
- **File storage:** backed by OneLake
- **Authentication:** Fabric SSO for deployed apps, so users sign in with their existing Fabric (Microsoft Entra) identity
- **Static hosting:** the built frontend served from a hosting URL

A Power BI report, by contrast, is a visual canvas on top of a [semantic model](https://www.m365.fm/entity/semantic-model/). You do not write a frontend, and Power BI handles layout, filtering and sharing for you. For a full walkthrough of the app side, see [Microsoft Fabric Apps: What They Are and How to Use Them](https://www.m365.fm/community/u/mirko-p/blog/microsoft-fabric-apps-explained-and-how-to-use-them/).

## Do Fabric Apps replace Power BI reports?

No. Microsoft's own page on Power BI data in Fabric Apps (preview) states that reports remain a core analytics experience and that Fabric Apps complement them for scenarios that need more flexibility, faster iteration or more tailored user experiences.

The "goodbye Power BI" claim comes from the data app template, which lets a coding agent build charts on top of a semantic model. It looks like a report, but it is a custom web app you build, test and maintain. A report author drags visuals onto a canvas. A Fabric app author owns code.

## Fabric Apps vs Power BI: comparison table

| Question | Power BI report | Fabric app |
|---|---|---|
| What it is | Report canvas on a semantic model | Custom web application built with the Rayfin SDK |
| How you build it | Visuals in Power BI Desktop or the service | TypeScript and a frontend, often with a coding agent |
| Data source | Semantic model | Own SQL database in Fabric, plus connectors to semantic models, lakehouses, warehouses and SQL databases |
| Write-back | Possible with translytical task flows and user data functions | Built in through the app's database and GraphQL API |
| Sign-in | Power BI service, or Power BI Embedded | Fabric SSO through Microsoft Entra ID only |
| External customers | Power BI Embedded, embed for your customers | No general external sharing; an external portal can embed the app with a delegated Entra token from the owning tenant and Execute permission |
| Maintenance | Report changes in the canvas | Code, deployments and schema changes with the Rayfin CLI |
| Status | Generally available product | Preview (tenant setting "Enable Fabric App Items (preview)") |

## When should you use a Fabric app instead of a Power BI report?

Use a Fabric app when the user's job is to do something, not to analyze something. Microsoft names rapid prototyping, internal tools and dashboards, data exploration and AI or agent applications that need persistent state as good fits.

Typical cases:

- A form that replaces a shared spreadsheet, with records stored in the app's [SQL database in Fabric](https://www.m365.fm/community/u/mirko-p/blog/sql-database-in-fabric-what-it-is-costs-limits/)
- An internal tool with buttons, statuses and approvals
- A branded view of semantic model data where the report canvas is too limiting

Microsoft lists two poor fits: apps that need complex multi-step transactions or stored procedures, and apps that need sign-in providers other than Fabric SSO after deployment.

### Can Power BI reports write data back?

Yes, within limits. Translytical task flows use Fabric user data functions to update, add or delete records in a Fabric SQL database, warehouse or lakehouse (files) from within a report. For a comment field or a status change on an existing report, that is often the smaller change.

My rule of thumb: one or two write actions on an existing report belong in a translytical task flow. A whole workflow with several screens belongs in a Fabric app.

## How do Fabric Apps use Power BI semantic models?

The data app template connects a Fabric app to an existing semantic model through the semantic model connector. The app sends DAX queries with an `executeQuery` operation, so measures and relationships come from the model instead of being rebuilt in code.

Important details from Microsoft Learn:

- The semantic model connector supports queries only, no create, update or delete.
- It supports delegated authentication only, so each user needs Build and Read permissions on the model.
- The data app template requires the Semantic Model Execute Queries REST API tenant setting.
- The lakehouse connector (through the SQL analytics endpoint) is read only. Warehouse and SQL database in Fabric connectors support read, create, update and delete.

This is why the report and the app can show the same numbers: both read one model. It also means a weak model produces a weak app. See [What Is a Semantic Model in Fabric](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/) for the basics.

## What are the limits of Fabric Apps compared to Power BI?

Fabric Apps are still in preview. The FAQ lists these limitations:

- No many-to-many relationships and no composite primary keys
- No custom authentication providers
- No workspace outbound access protection
- No tenant-level or workspace-level private links

Cost works differently too. On a Fabric capacity or trial, app operations consume capacity units from the assigned capacity. A Power BI Pro option exists on Microsoft-managed capacity, but it caps the app database at 1 GB of PostgreSQL and does not support functions, file storage or anonymous data access.

For customer-facing analytics, [Power BI Embedded](https://www.m365.fm/entity/power-bi-embedded/) remains the documented path. In the embed for your customers model, app users do not need a Power BI license.

## Fabric Apps or Power BI: which should you choose?

Start in Power BI. Move to a Fabric app only when one of these is true:

1. Users must create or edit records as their main task.
2. The interface needs navigation, forms or interactions a report canvas cannot model.
3. The audience is internal and signs in with Entra ID.

If none of these apply, a report is cheaper to build and easier to govern. If you need both, build the semantic model once and let the report and the app read from it. For the wider platform question, see [Power BI vs Microsoft Fabric: Is Power BI Being Replaced?](https://www.m365.fm/community/u/mirko-p/blog/power-bi-vs-microsoft-fabric-is-power-bi-replaced/)

## Sources

- [Fabric Apps overview](https://learn.microsoft.com/en-us/fabric/apps/overview)
- [Power BI data in Fabric Apps (preview)](https://learn.microsoft.com/en-us/power-bi/create-reports/fabric-apps-analytics)
- [Create a Fabric app with the data app template](https://learn.microsoft.com/en-us/fabric/apps/data-apps-template)
- [Connect Fabric Apps to Fabric data](https://learn.microsoft.com/en-us/fabric/apps/connectors)
- [Choose a licensing option for Fabric Apps](https://learn.microsoft.com/en-us/fabric/apps/licensing)
- [Fabric Apps FAQ](https://learn.microsoft.com/en-us/fabric/apps/faq)
- [Translytical task flows overview](https://learn.microsoft.com/en-us/power-bi/create-reports/translytical-task-flow-overview)
- [Power BI embedded analytics](https://learn.microsoft.com/en-us/power-bi/developer/embedded/embedded-analytics-power-bi)
- [Tenant settings index](https://learn.microsoft.com/en-us/fabric/admin/tenant-settings-index)
