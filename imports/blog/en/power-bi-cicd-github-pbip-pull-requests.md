---
title: "Power BI CI/CD With GitHub: PBIP, Pull Requests, Pipelines"
summary: "Power BI CI/CD with GitHub: save as PBIP, gate main with pull requests and automated model checks, then promote dev to prod with the deployment pipelines API."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [power-bi-project-pbip, github-actions, fabric-deployment-pipelines, tabular-editor, service-principal, git]
video: bZ_NThQW0dY
video_title: "Mastering Power BI DevOps: Git, PBIP, and Pull Requests"
video_date: 2026-11-27
keypoints:
  - "A Power BI Project (PBIP) saves the report and semantic model as plain-text files in folders, which makes Git diffs, branches and pull requests usable."
  - "Fabric Git integration connects a workspace to Azure DevOps, GitHub or GitHub Enterprise, all cloud-based only."
  - "Microsoft's PBIP build pipeline sample checks semantic models with Tabular Editor Best Practice Rules and reports with PBI Inspector, both community tools."
  - "The Power BI deployment pipelines API supports deploy all, selective deploy, backward deploy and app updates, with at most 300 items per deployment."
  - "A service principal can't configure OAuth credentials or deploy dataflows, and it becomes the owner of the semantic models it deploys."
  - "Rule of thumb: one approval for cosmetic report changes, two reviewers plus passing checks for measures, relationships and schema."
faq:
  - q: "Do I need Fabric Git integration if my team works only in Power BI Desktop?"
    a: "No. Microsoft's lifecycle guidance says developers can author locally in Power BI Desktop or VS Code, commit to a branch, push and open a pull request without a workspace. Git integration becomes useful when you want a workspace that mirrors a branch for testing in the service."
  - q: "Should I keep the semantic model as TMDL or model.bim?"
    a: "Prefer TMDL. It stores the model as a definition folder with separate files per table, role, perspective and culture, which Microsoft describes as easier for diffs and merge conflicts. The single model.bim file in TMSL format turns every model change into an edit of one large JSON file."
  - q: "Are the Power BI deployment actions on the GitHub Marketplace supported by Microsoft?"
    a: "Treat them as third-party code. Microsoft documents its own open-source Azure DevOps extension and PowerShell samples for the deployment pipelines API. If you use a community GitHub action, pin it to a reviewed version or call the REST API from your own script."
  - q: "Can a pull request merge update the Power BI app for end users?"
    a: "Yes, if the deployment call sets the app update settings. Deploy all and selective deploy accept PipelineUpdateAppSettings, and updated items reach users once the deployment completes. That lets a GitHub workflow publish the app update as part of the same automated run."
---

Power BI CI/CD with GitHub works in three layers: save reports as Power BI Projects (PBIP) so Git can track every file, protect the main branch with pull requests and automated checks, and promote approved content from development to test to production with the deployment pipelines API. PBIP makes this possible, but the rules around it do the real work.

Many teams switch from PBIX to PBIP and expect fewer collisions. What they get is visibility: the same conflicts as before, now shown file by file. The process below turns that visibility into control.

| Step | What you do | Where it runs |
|---|---|---|
| 1. Version | Save as PBIP, commit the project folders to a GitHub repo | Power BI Desktop, Git |
| 2. Review | Work on feature branches, merge to main only through pull requests | GitHub |
| 3. Check | Run Tabular Editor Best Practice Rules and PBI Inspector on every pull request | GitHub Actions |
| 4. Deploy | Promote Development to Test to Production after the merge | Power BI deployment pipelines REST API |
| 5. Authenticate | Run the deployment as a service principal | GitHub repository secrets |

## What does PBIP change for Power BI CI/CD with GitHub?

PBIP stores report and semantic model definitions as human-readable text files instead of one binary PBIX, so Git can diff, branch and merge them.

You create one with **File > Save as** and the Power BI Project (.pbip) file type. A project contains a `<name>.SemanticModel` folder, a `<name>.Report` folder, an optional `.pbip` pointer file and a `.gitignore` that excludes `.pbi/localSettings.json` and `.pbi/cache.abf`. With TMDL, the model lives in a `definition` folder with one file per table, role, perspective and culture, which replaces the single `model.bim` file.

Limits that matter for a repository:

- Sensitivity labels aren't supported in PBIP.
- Windows paths are capped at 260 characters by default, so keep the repo root short.
- Power BI Desktop can't save a PBIP directly to OneDrive or SharePoint, and saving to a locally synced OneDrive folder can cause sync issues and failed saves.
- Power BI Desktop writes CRLF line endings; set Git `autocrlf` or every diff fills with noise.
- Edit files outside Power BI Desktop as UTF-8 without BOM.

If you connect a Fabric workspace to the same repo, Fabric Git integration supports Azure DevOps, GitHub and GitHub Enterprise, all cloud-based only. Reports are supported, except reports connected to Azure Analysis Services or SQL Server Analysis Services models; semantic models are supported in preview, except push datasets, live connections to Analysis Services and model v1. Unsupported items are ignored, not synced.

## How should pull request approvals work for Power BI?

A pull request is the point where a change becomes part of the shared version. Map review strictness to impact instead of applying one rule to everything.

| Change type | Example | Reviewers | Automated checks |
|---|---|---|---|
| Cosmetic report change | Colors, titles, visual position | 1 | Report rules must pass |
| Report logic | New page, filters, bookmarks | 1 | Report rules must pass |
| Measure change | New or rewritten DAX measure | 2 | Model rules must pass |
| Model structure | Relationships, calculated columns, renamed columns | 2, incl. model owner | Model rules plus a test deployment |
| Data source or parameters | Connection strings, gateways | 2, incl. platform admin | Test deployment and refresh |

My recommendation: add a pull request template with three short sections (business logic changed, dependent reports, how you tested). Reviewers then judge intent and fit, not casing. The pull request history also becomes your audit trail: who approved what, with which discussion.

Microsoft's lifecycle guidance asks you to plan whether workspace users may edit directly or only through pull requests, and which policy applies to each connected branch. Create each feature branch from main, commit to a branch nobody else uses, and keep commits small.

## How do you add automated checks to Power BI pull requests?

Run a build on every pull request that validates the PBIP files and blocks the merge when a high-severity rule fails.

Microsoft documents this pattern for Azure DevOps. The pipeline runs two parallel jobs: one runs Tabular Editor with the Best Practice Rules against each semantic model folder, the other runs PBI Inspector against each report folder. You can override the default rules with `Rules-Dataset.json` and `Rules-Report.json` in the repository root. Both tools are open-source community projects that Microsoft doesn't support.

On GitHub, the same idea maps to a GitHub Actions workflow triggered on `pull_request`, plus a branch rule on main that requires the check to pass before merging. Start with a small rule set:

1. Naming conventions for tables, columns and measures.
2. Known DAX anti-patterns from the Best Practice Rules.
3. Missing descriptions on measures that users see.
4. JSON lint on report files.

My rule of thumb: enable only the handful of rules your team breaks most often, and block merges only on high severity. A gate that fails on fifty warnings gets bypassed within a week.

A reviewer reading text diffs easily misses a DAX anti-pattern or a missing description. An automated model check flags these on every pull request, so human review can focus on business logic.

## How do you deploy Power BI content from GitHub to production?

After the merge, call the Power BI deployment pipelines REST API to promote content from Development to Test, then to Production.

The API supports these deployment types:

- **Deploy all**: all workspace content to the next stage.
- **Selective deploy**: specific items such as a report or semantic model.
- **Backward deploy**: new items to the previous stage, only if they don't exist there yet, using `isBackwardDeployment`.
- **Update app**: `PipelineUpdateAppSettings` updates the stage's app as part of the deployment.

Deployment is asynchronous, so your workflow has to poll the operation until it leaves `NotStarted` or `Executing`. The Power BI pipelines API covers Power BI items only; for other Fabric items, use the Fabric deployment pipelines APIs.

Store the service principal's application ID and secret as GitHub repository secrets, never in the YAML. Map repo folders to pipeline IDs in a small config file so one workflow can serve several pipelines.

## What limits hit service principals in Power BI deployments?

Service principals are the right identity for automation, but Microsoft lists hard limits:

- A service principal can't configure OAuth credentials for data sources.
- It becomes the owner of the semantic models and paginated reports it deploys, and Microsoft notes that a refresh can't be completed in that case.
- Deploying dataflows with a service principal isn't supported.
- One deployment handles at most 300 items.
- Pipelines with a custom number of stages (2 to 10) can only be created in the UI.

The caller, whether a user or a service principal, needs pipeline and workspace permissions. Plan a manual credential step for OAuth sources and a step to take over or fix the credentials of models that must refresh.

## Which branching pattern fits: feature workspaces or local development?

Both patterns follow Microsoft's Fabric CI/CD guidance. The difference is overhead.

- **Private workspace per branch**: each developer connects an isolated workspace to their feature branch and tests in the service. By default, only workspace Admins can switch the branch.
- **Local development**: developers work in Power BI Desktop or VS Code, push the branch and open a pull request without a workspace. The pipeline deploys to shared stages.

My recommendation: start with local development and one shared Development workspace. Add private workspaces only when testing in the service becomes a bottleneck. For conflicts between Power BI Desktop and Fabric, see [resolving PBIP merge conflicts with TMDL and PBIR](https://www.m365.fm/community/u/mirko-p/blog/power-bi-pbip-merge-conflicts-tmdl-pbir-git-workflow/) and [Fabric Git integration conflicts](https://www.m365.fm/community/u/mirko-p/blog/resolve-fabric-git-integration-conflicts-and-branching-failures/). More on the format: [Power BI Project (PBIP)](https://www.m365.fm/entity/power-bi-project-pbip/).

## Sources

- [Power BI Desktop projects (PBIP)](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-overview)
- [Power BI Desktop project semantic model folder](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-dataset)
- [Power BI Desktop projects build pipelines](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-build-pipelines)
- [What is Microsoft Fabric Git integration?](https://learn.microsoft.com/en-us/fabric/cicd/git-integration/intro-to-git-integration)
- [Best practices for lifecycle management in Fabric](https://learn.microsoft.com/en-us/fabric/cicd/best-practices-cicd)
- [Automate your deployment pipeline using APIs](https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/pipeline-automation)
