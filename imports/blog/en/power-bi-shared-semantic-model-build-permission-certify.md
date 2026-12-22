---
title: "Power BI Shared Semantic Model: Build Permission and Certify"
summary: "A Power BI shared semantic model lets many reports reuse one set of tables and measures. Grant Build permission, connect live, then promote or certify it."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [semantic-model, power-bi, power-bi-service, content-endorsement, power-bi-desktop]
video: eoM5ld1JFNs
video_title: "Power BI Semantic Models Explained: The Ultimate Beginner's Guide"
video_date: 2026-12-13
keypoints:
  - "A shared semantic model is one published model that several reports, in the same or other workspaces, connect to instead of copying the data."
  - "Semantic model permissions are Read, Build, Reshare and Write. Owner is a conceptual role that holds all of them."
  - "Build permission lets a user create new content on the model, use Analyze in Excel, build composite models and query it through XMLA."
  - "Workspace Contributors and higher get Build automatically. Others get it on the model's Manage permissions page, through an app audience or through sharing with Reshare."
  - "A report built on a shared model uses a live connection: the model is not copied, and row-level security still applies."
  - "Any owner or user with write permission can promote a model. Only users authorized by the Fabric administrator can certify it."
  - "Publish to web does not work for a report based on a shared semantic model."
faq:
  - q: "Can a free user build a report on a shared semantic model?"
    a: "Yes, with limits. With Build permission on a model in Power BI Premium capacity or Fabric F64 or higher capacity, a free user can author a report but can only save it to My workspace. Saving to another workspace or sharing it requires a Pro or Premium Per User license."
  - q: "Does Read permission without Build keep sensitive data safe?"
    a: "No. Microsoft Learn says granting Read without Build should not be relied upon to secure sensitive data, because Read users can still access and interact with the data. Use row-level security or object-level security for that."
  - q: "Why can't my app users open a report that uses a model in another workspace?"
    a: "The app audience also needs access to the semantic model outside the app's workspace. Without it, reports won't open and dashboard tiles show as locked. Grant Build or Read on the model, or let the app grant Build when you publish."
  - q: "Can I extend a shared semantic model with my own data?"
    a: "Yes, by building a composite model on top of it in Power BI Desktop. Build permission includes the right to build composite models, so you can combine it with other data without changing the central model."
  - q: "What is the Make discoverable checkbox?"
    a: "When you promote or certify a semantic model, a Make discoverable option may appear. It makes the model findable for users who don't have access to it yet, so they can see that an official model exists instead of building their own copy."
---

A Power BI shared semantic model is one published model that many reports reuse through a live connection, so every report uses the same tables, relationships and measures. To set it up, publish the model to a central workspace, grant report authors **Build** permission, have them connect to it, then promote or certify the model so people find the official version.

## What is a shared semantic model in Power BI?

A shared semantic model is a published model that reports in its own workspace and in other workspaces connect to, instead of each report carrying its own copy of the data.

When you publish a .pbix file from Power BI Desktop, the service splits it into a semantic model and a report. That split is what makes reuse possible. A second report can point at the same model without importing anything again. If the basics of tables, relationships and measures are new to you, start with [what a semantic model is in Fabric](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/). This article covers the next step: sharing one model so that five reports stop showing five versions of revenue.

The video calls the goal "one source of truth" and adds a fair caveat: a single source of truth is a direction, not a finish line. A shared model removes duplicate math, but only if people find and trust it. That is why permissions and endorsement matter as much as the model itself.

## Which permissions does a shared semantic model need?

A report author needs **Build** permission on the semantic model. Viewers of finished reports only need **Read**.

Microsoft Learn lists four semantic model permissions: Read, Build, Reshare and Write. Owner is a conceptual role that holds all of them.

| Permission | What it allows | Who typically needs it |
|---|---|---|
| Read | View and interact with reports and solutions that read from the model, including Explore | Report consumers |
| Build | Build new content, use Analyze in Excel, build composite models, query via XMLA, see hidden fields | Report authors, Excel analysts |
| Reshare | Grant others access to the model; with Build, pass Build on when sharing a report | Team leads who onboard others |
| Write | Change the model and its settings, including endorsement | Model owners |

Build permission can be granted in four ways:

- **Workspace role:** Contributor or higher gets Build automatically.
- **Manage permissions:** the model's owner grants it to users or security groups.
- **App audience:** an Admin or Member publishing an app can give app users Build.
- **Sharing:** a user with Reshare and Build can share a report and include Build for recipients.

My rule of thumb: grant Build to security groups on the **Manage permissions** page, not to individuals. Group membership is easier to audit than a list of names.

One warning from Microsoft Learn deserves its own line: granting Read without Build should not be relied upon to secure sensitive data. If some rows or columns must stay hidden, that is a job for [row-level security](https://www.m365.fm/community/u/mirko-p/blog/power-bi-row-level-security-what-it-protects/), not for leaving out Build.

## How do you connect a report to a shared semantic model?

Report authors connect from Power BI Desktop or from the service, and the result is a live connection rather than a copy.

- **Power BI Desktop:** on the **Home** ribbon, select **Get data** > **Power BI semantic models**, then pick the model.
- **Power BI service:** select **Create** > **Report** > **Pick a published semantic model**.

The list shows models in workspaces you belong to, models you have Build permission on, and models in My workspace. Free users see only My workspace there and reach shared models on Power BI Premium or Fabric F64 or higher capacity through the OneLake catalog. A live connection gives you all tables and measures, and row-level security still applies, so each author sees only the rows their role allows. The model stays where it is, and the report can be published to a different workspace.

My recommendation: keep the model in its own workspace, owned by a small central team, and let business teams publish their reports elsewhere. Then a report author can never accidentally overwrite the model by republishing a .pbix.

## How do you promote or certify a semantic model?

Open the model's **Settings** in its workspace, expand **Endorsement**, select **Promoted** or **Certified**, then select **Apply**.

Endorsement is how people find the right model among dozens of near-copies. The two levels differ in who may set them:

- **Promoted:** any item owner or anyone with write permission can promote a model. It says "the owner recommends this".
- **Certified:** only users authorized by the Fabric administrator can certify. If you aren't authorized, the **Certified** option is grayed out.

A third badge, **Master data**, is limited to data items such as lakehouses and semantic models and also requires admin authorization. In discovery, authors can filter to **Endorsed in your org** in the OneLake catalog, and hovering over the Certified label shows who certified the model. The [content endorsement entity page](https://www.m365.fm/entity/content-endorsement/) collects related material.

My rule of thumb: promote early, certify late. Promote a model as soon as it is the best available version. Certify it only after measure definitions, refresh schedule and ownership are written down and reviewed.

## What are the limitations of a shared semantic model?

Most problems come from access, not from the model itself.

- **App audiences without model access:** if the model sits outside the app's workspace and the audience can't reach it, reports won't open and dashboard tiles show as locked.
- **Publish to web:** by design, it does not work for a report based on a shared semantic model.
- **Free users:** without Pro or PPU, a user can build on a shared model in Power BI Premium or Fabric F64 or higher capacity, but can only save to My workspace.
- **Licenses for endorsement:** promoting and certifying semantic models requires a Pro or Premium Per User license.

A shared model also concentrates risk. A broken measure or a failed refresh now affects every connected report at once. Before you change a widely used model, check which reports depend on it, and make sure its storage mode fits its size. The [Direct Lake vs Import vs DirectQuery comparison](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-vs-import-vs-directquery/) helps with that decision.

My recommendation: treat a certified model like a product. It needs a named owner, a change log and a refresh that someone watches. Without those, certification is only a badge.

## Sources

- [Use semantic models across workspaces (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-across-workspaces)
- [Build permission for shared semantic models (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions)
- [Semantic model permissions (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-permissions)
- [Discover semantic models to build reports on (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-discover-across-workspaces)
- [Promote or certify items (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/fundamentals/endorsement-promote-certify)
