---
title: "Fabric CI/CD: GitHub vs Azure DevOps vs Deployment Pipelines"
summary: "Fabric CI/CD compared: Git integration with GitHub or Azure DevOps, Fabric deployment pipelines and fabric-cicd, and which one should own each release step."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [fabric, fabric-deployment-pipelines, git, github-actions, azure-devops, medallion-architecture]
video: GLiR9-AIG3Q
video_title: "GitHub, Azure DevOps, or Fabric   Who's Actually In Charge Medallion Architecture, CICD and GitOps f"
video_date: 2026-12-08
keypoints:
  - "Fabric Git integration connects a workspace to Azure DevOps, GitHub or GitHub Enterprise. All three are supported as cloud services only."
  - "Only a workspace admin can connect a Fabric workspace to Git, and the tenant must allow users to synchronize workspace items with Git repositories."
  - "Fabric deployment pipelines have 2 to 10 stages, overwrite paired items in the target stage, and require all workspaces to be in the same Entra ID tenant."
  - "fabric-cicd is an open-source Python library over the Fabric REST APIs that works with GitHub Actions and Azure Pipelines. The Fabric product team officially supports it."
  - "Microsoft recommends deploying to Prod the exact commit you tested in Test, and fixing failures in Dev first instead of patching Prod."
  - "Microsoft names variable libraries as the first choice for environment-specific settings, ahead of deployment rules."
faq:
  - q: "Does Fabric Git integration store the data in my lakehouse or warehouse tables?"
    a: "Git integration versions item definitions such as notebook code and pipeline definitions. For a warehouse, Microsoft says you commit the warehouse definitions as a database project, with the schema as .sql files. Treat Git as a store for logic, not for the rows in your tables, so rolling back a commit doesn't restore data. Plan reloads or snapshots separately if a bad load reaches bronze."
  - q: "Can I use GitHub for source control and Azure DevOps for release approvals?"
    a: "Yes. Fabric connects the dev workspace to one Git provider, and your release pipeline can run anywhere that can call the Fabric REST APIs. Most teams keep both in one platform to avoid duplicate permissions, but nothing in Fabric forces it."
  - q: "Do I need a service principal for Fabric CI/CD?"
    a: "For automated releases, yes in practice. Microsoft's CI/CD best practices say to run API calls as a service principal whenever possible, especially when the logic runs in Azure Pipelines or GitHub Actions. That avoids releases that depend on one person's account."
  - q: "Can a Fabric deployment pipeline deploy across tenants?"
    a: "No. Microsoft states that a deployment pipeline and all its workspaces must exist in the same Microsoft Entra ID tenant, so you can't use deployment pipelines if Dev and Prod sit in different tenants. API-driven deployments such as fabric-cicd don't use deployment pipelines and are the usual alternative."
  - q: "What happens to warehouse tables when I deploy schema changes with a deployment pipeline?"
    a: "Fabric compares source and target schemas with DacFx and applies only the needed changes. It blocks changes that could lose data and doesn't drop objects that exist only in the target. A deployment can report success while skipping a drop, so check the target for drift."
---

Fabric CI/CD means keeping Microsoft Fabric items in Git and promoting them from Dev to Test to Prod through a repeatable, reviewable release. It works best as a stack: Git integration with GitHub or Azure DevOps holds the code, Fabric deployment pipelines or the fabric-cicd library move items forward, and your GitHub or Azure DevOps release pipeline enforces approvals. The right mix depends on team size, item count and audit needs.

Arguing about which product "owns" deployment misses the point. Microsoft documents four release options, and all of them use Git for development. The real decisions are where the source of truth sits after Dev and what moves items forward.

## What are the Fabric CI/CD options?

In all four options, developers work in Git-connected feature workspaces and merge through pull requests. They differ on the release side.

| Option | Source of truth after Dev | What deploys | Best for (per Microsoft) |
|---|---|---|---|
| 1. Git branch per stage | Git, one branch per stage | Git integration, fabric-cicd or Items APIs | Teams that promote changes through a separate branch for each stage |
| 2. Shared release commit | Git, tagged commit on main | GitHub Actions or Azure DevOps pipeline with fabric-cicd or Bulk Import API | Teams that deploy one release version to Test and Prod |
| 3. Fabric deployment pipelines | The Fabric workspace | Fabric UI or deployment pipelines APIs | Teams that want Fabric-native, low-code deployment |
| 4. ISV multi-customer | Git, tagged commit | fabric-cicd or Bulk Import API per customer workspace | ISVs with many per-customer workspaces |

Microsoft also says hybrids are normal; you don't have to pick only one.

## GitHub vs Azure DevOps for Fabric: does it matter?

Less than most debates suggest. Fabric Git integration supports Azure DevOps, GitHub and GitHub Enterprise, all as cloud services only. Both platforms can run the release pipeline, and Microsoft's option 2 puts the production gate in either a GitHub environment approval or an Azure DevOps environment approval check.

Pick the platform where your code reviews, branch policies and audit trail already live. Microsoft publishes a fabric-cicd tutorial for Azure DevOps if you want a documented starting point. For a general comparison, see [GitHub vs Azure DevOps](https://www.m365.fm/community/u/mirko-p/blog/github-vs-azure-devops-which-to-use/).

Setup requirements:

- Only a **workspace admin** can connect or disconnect a workspace from Git.
- The tenant setting **Users can synchronize workspace items with their Git repositories** must be on. GitHub has its own setting, **Users can synchronize workspace items with GitHub repositories**.
- You connect in **Workspace settings > Git integration**, then choose the provider, repository, branch and folder.
- A Fabric capacity is required for all supported Fabric items.

## When are Fabric deployment pipelines enough?

They are enough when a small team promotes workspace content in a straight line and doesn't need Git after Dev. Microsoft calls them a low-code approach for small-to-medium projects, especially those focused on semantic models and Power BI reports.

How they behave:

- A pipeline has 2 to 10 stages; the default is 3.
- Deploying copies content from the source stage and overwrites paired items in the target. Unpaired items with the same name create a duplicate instead.
- All workspaces in a pipeline must be in the same Microsoft Entra ID tenant.
- Deployment rules and autobinding handle per-stage settings, but Microsoft names variable libraries as the first choice for parameterization.

For warehouses, deployment pipelines use DacFx (in preview) to compare schemas and apply only the needed changes. They block changes that could lose data and don't drop objects that exist only in the target. Microsoft warns that a deployment can report success while skipping a requested table drop, so the target can drift from source control.

My rule of thumb: they're fine for one team and a few dozen items. Beyond that, see the decision table below.

## When should you use fabric-cicd?

Use it when Git should stay the single source of truth through Prod. fabric-cicd is an open-source Python library that wraps the Fabric REST APIs. It needs Python 3.9 to 3.13, installs with `pip install fabric-cicd`, and works with GitHub Actions and Azure Pipelines. The Fabric product team officially supports and recommends it.

Microsoft's best-practice guide says an API-driven approach can scale better for larger projects with hundreds of items per workspace, and fabric-cicd parameterizes environment-specific settings during deployment. In option 2, only Dev is connected to Git. A release tag on main triggers the pipeline, which runs unit tests, deploys to Test, waits for approval and then deploys the same commit to Prod.

## How do you apply CI/CD to a medallion architecture in Fabric?

Treat each layer as code with its own checks. Microsoft defines bronze as data stored exactly as it arrives, silver as fixed, standardized and deduplicated data, and gold as data organized for reports and dashboards. It also recommends a separate workspace for each layer's lakehouse for better layer-level governance.

| Layer | What goes in Git | Gate before promotion |
|---|---|---|
| Bronze | Ingestion pipelines, notebooks, connection parameters | Schema check or dry-run load against a sample file |
| Silver | Every transformation, through pull requests | Null, uniqueness and type checks in the CI run |
| Gold | Warehouse schema, semantic models, reports | Column and type compatibility plus a KPI smoke query |

These gates are my recommendation, not a Microsoft feature list. Git restores code, not table data, so a bad bronze load still needs a reload plan. If you work in lakehouses, [What is a Fabric lakehouse](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-fabric-lakehouse/) covers the item basics.

## How do you avoid drift between Dev, Test and Prod?

Promote only forward and never patch Prod by hand. Microsoft's option 2 guidance: deploy to Prod the exact commit you tested in Test, reuse the recorded commit SHA even if main moves on, and never move a release tag. If validation fails, fix it in Dev first and cherry-pick the fix into main.

Three more Microsoft practices:

1. Keep feature branches short-lived and allow updates to the integration branch only through pull requests.
2. Run API calls as a service principal, not a personal account.
3. Isolate environments with a separate Fabric capacity for each one.

When Git and a workspace disagree, see [Fabric Git integration conflicts](https://www.m365.fm/community/u/mirko-p/blog/resolve-fabric-git-integration-conflicts-and-branching-failures/). If someone does patch Prod in an emergency, commit the change to Git the same day and redeploy it through the normal path.

## Which Fabric CI/CD option should you choose?

| Your situation | Start with |
|---|---|
| Small team, mostly semantic models and Power BI reports, no Git needed after Dev | Fabric deployment pipelines (option 3) |
| Auditors ask which commit runs in Prod, or several people edit the same notebooks | Shared release commit with fabric-cicd (option 2) |
| Hundreds of items per workspace | API-driven deployment with fabric-cicd |
| Dev and Prod in different Entra ID tenants | fabric-cicd or the Fabric REST APIs, because deployment pipelines can't cross tenants |
| Many per-customer workspaces | ISV multi-customer pattern (option 4) |

## Sources

- https://learn.microsoft.com/fabric/cicd/manage-deployment
- https://learn.microsoft.com/en-us/fabric/fundamentals/understand-best-practices-fabric-cicd
- https://learn.microsoft.com/en-us/fabric/cicd/git-integration/intro-to-git-integration
- https://learn.microsoft.com/en-us/fabric/cicd/git-integration/git-get-started
- https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines
- https://learn.microsoft.com/fabric/data-warehouse/deploy-pipelines
- https://learn.microsoft.com/rest/api/fabric/articles/fabric-ci-cd
- https://blog.fabric.microsoft.com/en-us/blog/announcing-official-support-for-microsoft-fabric-cicd-tool/
- https://learn.microsoft.com/fabric/onelake/onelake-medallion-lakehouse-architecture
