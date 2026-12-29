---
title: "Power Apps Technical Debt: What to Find and Refactor First"
summary: "Fix Power Apps technical debt in risk order: wrong data first, then access, hidden state, duplicated formulas and oversized apps. See how to find each one."
status: approved
publish: true
author: mirko-p
date: 2026-12-29
render: v2
topics: [power-apps, canvas-app, power-fx, power-apps-delegation, power-platform-solution, power-platform-alm]
video: 1atrNiBwFlw
video_title: "Why Your Power Apps Fail: The Anatomy of Fragility"
video_date: 2026-12-28
keypoints:
  - "Power Apps technical debt is the future cost of shortcuts such as copied formulas, hidden global variables, nondelegable queries and edits made directly in production."
  - "A nondelegable query in a canvas app works on only the first 500 records by default, so results can be incomplete without an error."
  - "With, Set and UpdateContext create collections internally. Collections can't be delegated, and Power Apps shows no warning for them."
  - "The .pa.yaml files in the Src folder of an extracted .msapp file show a canvas app's formulas as text, but they are read-only."
  - "Canvas apps use connection references only for implicitly shared connections, while flows use them for all connectors."
  - "Deleting a managed solution also deletes the data in its custom tables and columns, so uninstalling isn't a safe rollback."
faq:
  - q: "Should I refactor or rebuild an old Power App?"
    a: "My recommendation: refactor if the data model is sound and the problems sit in formulas, screens or connections. Consider a rebuild if the tables themselves are wrong, because every formula depends on them. In both cases, list the user paths and dependencies first."
  - q: "Can I refactor a canvas app in VS Code?"
    a: "Not by editing files from an extracted .msapp. Microsoft says those .pa.yaml files are read-only and that changes to them are ignored. External editing, merging and conflict resolution are supported only through Power Platform Git Integration. Without it, use the files to review and make the changes in Power Apps Studio."
  - q: "Can I undo a refactoring that went wrong?"
    a: "Yes. In Power Apps, select Apps, the app, Details and then Versions, choose the version and select Restore. This creates a new version, which users get only after you publish it. It restores the app, so check separately whether tables, flows or permissions also changed."
  - q: "Does solution checker find technical debt in canvas apps?"
    a: "Only some of it. Solution checker reports formula issues through app checker and has rules for too many controls, delayed text input and accessibility. It can't tell you that two screens contain different versions of the same business rule."
---

Power Apps technical debt is the future cost of shortcuts in an app: copied formulas, hidden variables, nondelegable queries and untracked changes. Fix it in order of risk: first whatever returns wrong data, then access and connections, then hidden state and duplicated formulas. Before you change production, set up a safe way to release and roll back.

## What does technical debt in Power Apps look like?

Technical debt in Power Apps usually shows up as five weak spots: incomplete data, unclear access, hidden state, duplicated logic and oversized screens. The ranking is my own recommendation.

| Order | Weak spot | How to find it | First fix |
|---|---|---|---|
| 1 | Incomplete data | Delegation warnings, test with a row limit of 1 | Rewrite the query so the source does the work |
| 2 | Unclear access | List of owners, groups, data roles and connections | Security groups and data roles |
| 3 | Hidden state | Search for `Set`, `Collect` and `UpdateContext` | Named formulas or `With` |
| 4 | Duplicated logic | Compare formulas with the same purpose | One user-defined function or component |
| 5 | Oversized screens and apps | Solution checker, Live monitor | Split by task |

Leave visual cleanup and renaming until rows 1 and 2 are done.

## How do you find technical debt in a canvas app?

Start with the three to five things people must be able to do, such as submit, approve and report. For each of these user paths, list the screens, tables, connectors, flows and roles it needs. That list is your dependency map.

Then read the formulas as text:

1. In Power Apps Studio, open the dropdown next to **Save** and select **Download a copy**. Extract the downloaded `.msapp` file.
2. Open the `Src` folder. It contains `App.pa.yaml`, one file per screen and a folder for components.
3. Search all files for `Set(`, `Collect(`, `UpdateContext(` and `Patch(`.
4. Note where each variable is created, where it changes and which screens read it.
5. Compare formulas that should do the same thing, such as the filter behind two galleries.

These `.pa.yaml` files are read-only and meant for review. The JSON files in the package aren't stable between saves, so don't compare those.

If the app is in a [solution](https://www.m365.fm/entity/power-platform-solution/), use **Advanced** > **Show dependencies** on its components too. The **Used by** and **Uses** tabs show what a table or flow is connected to. Learn doesn't say how far this covers canvas app formulas, so use it only as a supplement.

## What should you refactor first in Power Apps?

Refactor delegation problems first, because they produce wrong answers that look right. If a query can't be delegated, Power Apps fetches the first 500 records and works only on those. You can raise the limit to a maximum of 10,000, but that only moves the problem.

To test this the way Microsoft suggests, set **Settings** > **General** > **Data row limit** to 1. Anything that isn't delegated now returns a single record. The rewrites are covered in [how to fix delegation warnings](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/).

### Is the With function always a safe fix?

No. The video recommends `With` as the main guardrail. For local values, Microsoft agrees: Learn prefers it over context or global variables because it is self-contained.

For large queries, there is a catch. The delegation documentation says `With`, `Set` and `UpdateContext` create collections internally. Collections can't be delegated, and you don't get a warning. My rule of thumb: use `With` for single records and calculated values, and keep large queries directly in the gallery's **Items** property.

## How do you clean up app access and connections?

Access debt builds up share by share until nobody can say who can do what. Replace individual shares with security groups, which Microsoft recommends for more than 100 users, and check the data source separately. Sharing an app doesn't replace permissions on the data.

The video suggests connection references with service principals for Dataverse, SharePoint and Outlook. That needs a correction for canvas apps:

- **Flows** use connection references for all connectors.
- **Canvas apps** use them only for implicitly shared connections, such as SQL Server Authentication. With Microsoft Entra ID connections, such as SharePoint, each user signs in with their own credentials.
- **Apps and flows added from outside a solution** aren't upgraded automatically. In a canvas app, you have to remove the connection and add it again with a connection reference.

Look for flows that run on a former colleague's connection and for shared connections where the author's credentials serve every user. If an app with a shared connection was last published before January 2024, republish it and unshare connections that users shouldn't have. Microsoft has secured newly created shared connections since then.

## How do you refactor formulas without breaking the app?

Change one pattern at a time, test the affected user path after each step and choose the smallest fix that works:

| Problem | Refactor to | Limit to know |
|---|---|---|
| Fixed or derived value set in `OnStart` | Named formula | Can't be changed with `Set` |
| Same calculation on several screens | [User-defined function](https://www.m365.fm/community/u/mirko-p/blog/power-apps-user-defined-functions/) | Reusable within one app, no recursion |
| Same interface part in several apps | Component library | Components in a library can't access app scope |
| Value needed in one formula | `With` | See the delegation catch above |

For writes, make failure visible. This pattern follows Microsoft's `IfError` example but is untested, so adapt the names and test it:

```
IfError(
    Patch( Issues, varRecord, { Title: txtTitle.Text } ),
    Notify( "Saving failed. Please try again." ); false,
    true
)
```

It returns `true` only if the save worked. `IfError` needs **Formula-level error management**, so check that an older app hasn't disabled it under **Settings** > **Updates** > **Retired**.

### How do you know the refactoring worked?

First, record a baseline for each user path: does it finish, how long does it take and is the row count correct? Repeat the check after each change. [Application Insights](https://www.m365.fm/community/u/mirko-p/blog/connect-application-insights-power-apps-production-telemetry/) can collect such signals from the published app if you log them with the `Trace` function.

## How do you keep technical debt from coming back?

Put the app in a solution, develop in one environment and deploy a managed version to test and production.

- **Review the text.** Compare the `.pa.yaml` files for each change. Power Platform Git Integration supports Azure DevOps and GitHub and is meant for development environments, not for test or production.
- **Set a few hard rules.** My shortlist: solution checker before each deployment, no edits in production, no third copy of a formula, no flow on a personal connection.

### Can you roll back by uninstalling the solution?

No, not safely. The video suggests uninstalling the bad managed solution and reapplying the last good one, or layering a hotfix. Deleting a managed solution also deletes the data in its custom tables and columns.

Power Platform pipelines can redeploy an earlier version if **Allow redeployments of older versions** is enabled. Microsoft warns that it overwrites the latest version and its data irreversibly. For most faults, I recommend fixing forward with a new, higher version and taking a backup before any change to tables.

## Sources

- [Understand delegation in a canvas app](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview)
- [Source code files for canvas apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/power-apps-yaml)
- [Save and publish canvas apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/save-publish-app)
- [Work with large and complex apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/working-with-large-apps)
- [Code optimization](https://learn.microsoft.com/en-us/power-apps/guidance/coding-guidelines/code-optimization)
- [With function](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-with)
- [IfError function](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-iferror)
- [App object](https://learn.microsoft.com/en-us/power-platform/power-fx/reference/object-app)
- [Create a component](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/create-component)
- [Share a canvas app](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app)
- [Restore a canvas app](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/restore-an-app)
- [Connections in canvas apps](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections-list)
- [Connection references](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference)
- [Analyze system-generated logs using Application Insights](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/application-insights)
- [View component dependencies](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/view-component-dependencies)
- [Use solution checker](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/use-powerapps-checker)
- [Solution concepts](https://learn.microsoft.com/en-us/power-platform/alm/solution-concepts-alm)
- [Git integration overview](https://learn.microsoft.com/en-us/power-platform/alm/git-integration/overview)
- [Redeploy past solution versions](https://learn.microsoft.com/en-us/power-platform/alm/redeploy-past-solution-versions)
