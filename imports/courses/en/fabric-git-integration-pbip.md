# SEO metadata

| Field | Value |
|---|---|
| Meta title | Fabric Git Integration with PBIP: Branches, PRs, Deploys (56 characters) |
| Meta description | Connect a Fabric workspace to Git, work in branches, review PBIP changes in pull requests and promote to production, with limits as of December 2026. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-git-integration-pbip/` |
| Main keyword | Fabric Git integration |
| Search intent | Practical how-to: "How do I put my Fabric workspace and Power BI content under Git, review changes with pull requests and release them safely?" Audience: Fabric developers, BI developers and platform owners who move from manual publishing to version control |
| Secondary keywords | Microsoft Fabric Git integration, Fabric source control, PBIP Git, Power BI project, TMDL, PBIR, branch out workspace, Fabric pull request, Fabric deployment pipelines, fabric-cicd, Azure DevOps Fabric, GitHub Fabric |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,030 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Microsoft Fabric Git integration PBIP tutorial pull request deployment". Page one is Microsoft Learn (the end-to-end lifecycle tutorial, "Basic concepts in Git integration", "Development process", "PBIP and Azure DevOps build pipelines for validation", a training module on version control), plus Microsoft Tech Community posts on Azure DevOps and GitHub Actions deployments.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com lifecycle tutorial | full click path from workspace to pipeline | one fixed scenario, no choice between workflow options, limits scattered |
| learn.microsoft.com Git integration concept pages | exact permissions and limits | spread over many pages, no team process |
| learn.microsoft.com PBIP build pipelines | concrete validation with Best Practice Analyzer and PBI Inspector | Azure DevOps only, Power BI only |
| Tech Community posts | real pipelines in YAML | point-in-time, not maintained, often one vendor tool |

**Gaps this article fills:** Nobody puts the workspace view (Fabric Git integration for all item types) and the file view (PBIP, TMDL, PBIR) in one place with the decisions a team must make: which workflow option, which branch model, who may connect and switch branches, what a pull request should check, and how deployment pipelines fit in. This article does that, adds a worked example, a mistakes table and the limits as of December 2026. The Power BI Desktop side of PBIP is covered in depth in our Power BI reporting course and only summarized here.

---

# Fabric Git Integration with PBIP: Branches, Pull Requests and Deployment

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Fabric Git integration connects a whole workspace to one branch and folder in Azure DevOps or GitHub, so you can commit workspace changes to Git and update the workspace from Git [1][2]. Power BI reports and semantic models are stored in the same text-based project format that Power BI Desktop saves as PBIP, which makes diffs and pull requests meaningful [6][13]. A safe team setup uses a separate workspace or Desktop per developer, a pull request with review and automated checks into the shared branch, and a defined release path to Test and Prod [4][9][15].

> **Key takeaways**
> - Git integration works at workspace level. One workspace connects to one branch and one folder at a time [2][4].
> - Only a workspace Admin can connect or disconnect a workspace. Contributors and above can commit and update if their Git permissions allow it [3].
> - Supported providers are Azure DevOps, GitHub and GitHub Enterprise, cloud versions only, as of December 2026 [1].
> - Each developer needs an isolated place to work: a branched workspace or a client tool such as Power BI Desktop or VS Code [4].
> - Semantic models are stored as TMDL files, which makes measure-level diffs readable [6][14].
> - Releasing is a separate choice: per-stage branches, a shared release tag with fabric-cicd, or deployment pipelines [9].

> **About this unit:** This is unit 16 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers version control, pull requests and deployment for Fabric items. The previous unit covered [governance, domains and lineage](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-governance-domains-lineage/); the next unit covers [Activator and real-time alerts](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-activator-real-time/).

## Why Git matters for Fabric teams

Without Git, a Fabric workspace is the only copy of your work. Someone edits a measure, saves, and the old version is gone. Two people change the same report and the last save wins. Nobody can say what changed between Monday and Friday.

Microsoft lists four things Git integration gives developers: back up and version work, revert to earlier stages, collaborate in branches, and use familiar source control tools on Fabric items [1]. The integration "is on a workspace level", so you version all items of a workspace in one process, and the workspace folder structure is kept in the repository [1].

The video for this unit, "Mastering Power BI DevOps: Git, PBIP, and Pull Requests", makes a point worth repeating: PBIP is "die Tür, nicht das Ziel", the door, not the destination. Text files make changes visible. They do not stop five people from editing the same semantic model on a Monday morning. That takes a process: branches, reviews, automated checks and a release path. The rest of this article builds that process.

## Prerequisites and tenant settings

Before the first connection, check four things.

**Capacity.** Git integration needs a Fabric capacity. A Power BI Premium capacity also works, but some Power BI SKUs support only Power BI items [2].

**Tenant settings.** In OneLake catalog, **Govern**, **Configurations**, **Tenant settings**, a Fabric admin controls [2][7]:

| Setting | Default | Why it matters |
|---|---|---|
| Users can synchronize workspace items with their Git repositories | Enabled | Main switch for Git integration |
| Users can sync workspace items with GitHub repositories | Disabled | Needed for GitHub and GitHub Enterprise |
| Users can export items to Git repositories in other geographical locations | See tenant | Needed when the Azure DevOps repo sits in another geography than the capacity; only metadata is exported |
| Users can export workspace items with applied sensitivity labels to Git repositories | See tenant | Labels are not exported; the admin decides whether labeled items may be committed without them |
| Create workspaces | See tenant | Needed only if developers branch out to new workspaces |

These switches can be delegated to capacity or workspace admins depending on your setup [2].

**Git side.** For Azure DevOps you need an account registered to the same Entra user, and a repository; the organization may sit in another tenant [2]. For GitHub you need a fine-grained personal access token with **Contents** read and write (recommended) or a classic token with repo scope [2].

**Roles.** Only workspace Admins can connect a workspace [3][17]. Plan who that is before the first sync.

## Connect a workspace and run the first sync

The path, as of December 2026 [2]:

1. Open the workspace, then **Workspace settings**, **Git integration**.
2. Choose **Azure DevOps** or **GitHub** and sign in. For Azure DevOps, authenticate with OAuth2 or a service principal. For GitHub, add an account with a display name and token; the repository URL is optional for github.com and required for ghe.com.
3. Select the organization, project and repository (Azure DevOps) or the repository URL (GitHub), then the **branch** and the **folder**. You can connect to one branch and one folder at a time.
4. Select **Connect and sync**.

The first sync decides direction [3]:

- If one side is empty, content is copied from the non-empty side.
- If both have content, you choose. Committing exports all supported workspace content and overwrites Git. Updating overwrites the workspace, and you lose workspace content. Fabric asks you to confirm because "a Git branch can always be restored to a previous stage while a workspace can't" [3].

Rule of thumb: when in doubt, commit the workspace to a **new, empty branch** first. Then nothing is lost on either side.

Each user configures their own Git connection. With GitHub, every user should use their own token rather than share one [3].

### What goes into the repository

Each item gets its own folder named `{display name}.{type}`, for example `Sales.SemanticModel` or `Sales.Report` [6]. Inside are the item definition files and a `.platform` system file [6]. A few examples [6]:

| Item | Main definition files |
|---|---|
| Semantic model | `definition.pbism` and a `definition` folder with TMDL files |
| Report | `definition.pbir` and the report definition |
| Notebook | a `.py` file |
| Paginated report | an `.rdl` file |
| User data functions | `function-app.py`, `definitions.json` |

Git holds item definitions, not data. Microsoft warns that reverting a data item, such as a lakehouse or warehouse, to an older version can break existing data, so check before you revert [10]. In practice, a semantic model that arrives in a new workspace from Git needs its data source credentials set and a refresh before reports show numbers.

Unsupported items in a workspace are ignored: not saved, not synced, not deleted [1]. The supported list is long and still marks several items as preview, as of December 2026. Semantic models are listed with exceptions (push datasets, live connections to Analysis Services, model v1) and a preview tag; check the current list before you promise full coverage [1].

## PBIP, TMDL and PBIR in one picture

PBIP is the Power BI Desktop side of the same format. When you save as a project, Desktop writes the report and the semantic model as folders of text files, plus a `.pbip` file that points to the report folder [13]. A typical project:

```
Project/
├── Sales.Report/
├── Sales.SemanticModel/
├── .gitignore
└── Sales.pbip
```

Desktop creates a `.gitignore` that excludes `.pbi/localSettings.json` and `.pbi/cache.abf`, so local settings and the data cache stay out of Git [13]. When you connect a workspace to Git, you will not see a `.pbip` file. Microsoft explains that it is optional; open `definition.pbir` in the report folder to edit both report and model in Desktop [13].

**TMDL** is the text format for the semantic model. It replaces the single `model.bim` file with a `definition` folder of smaller files [14]. The video shows `model.bim`; that is the older TMSL format. Fabric Git integration stores semantic models with TMDL files [6], which gives you one file per table and readable diffs for each measure.

**PBIR** is the enhanced report format. As of December 2026, Microsoft states that "PBIR is generally available and is the default report format" [18]. Older PBIR-Legacy reports still open, but Power BI converts them to PBIR when you edit and save them, and keeps a backup (30 days in Desktop, 28 days in the service) [18]. Fabric Git integration and the Fabric REST APIs export report definitions as PBIR [18]. Microsoft had announced the switch in steps: default in the service from early 2026, in Desktop from March 2026, GA planned for Q3 2026 [16]. One conflict to test yourself: the deployment pipelines page still lists "PBIR reports aren't supported" [12].

Limits that bite PBIP users, as of December 2026 [13]:

- Sensitivity labels are not supported in Power BI projects.
- The default Windows path limit is 260 characters.
- You cannot save a PBIP directly to OneDrive or SharePoint.
- Files must be UTF-8 without BOM. Desktop writes CRLF line endings; the Fabric service writes LF, so the first commit from the service may show every line as changed [3][13].

The Desktop workflow for PBIP (saving, opening, TMDL view, local Git) is covered in [PBIP and Git for Power BI](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-pbip-git/) in our Power BI reporting course. This unit stays on the workspace and team process.

## Daily work: commit, update, undo

The **Source control** icon in the workspace shows how many items differ from the branch [3]. The panel has two lists.

- **Changes:** items changed in the workspace that you can commit. Select items, add a message, select **Commit** [2]. If the branch has newer commits, commit is disabled until you update [3].
- **Updates:** items changed in the branch. **Update all** always pulls the whole branch to the latest commit; you cannot pick single items [3].

**Commit to new branch** creates a new branch and commits your selected changes there in one step, without changing the workspace connection [2]. Useful when the connected branch is protected.

**Undo** reverts selected items to the last synced state. Be careful: undoing an added item deletes it, and if you delete an item and then undo, it is re-created with a new identity; sensitivity labels are not kept and the owner becomes you [2].

### Permissions in practice

Fabric checks both the workspace role and the Git permission [3]:

| Action | Workspace role | Azure DevOps | GitHub (fine-grained token) |
|---|---|---|---|
| Connect, sync, disconnect | Admin | Read | Contents: Read |
| Commit | Contributor with write on all items | Read and Contribute, branch policy must allow direct commit | Contents: Read and write |
| Update from Git | Contributor with write on all items | Read | Contents: Read |
| Switch branch, check out new branch | Admin, or Contributor/Member if the workspace setting allows | Read; create branch for new | Contents: Read (and write for new) |
| Branch out to another workspace | Contributor and above | Read and Create branch | Contents: Read and write |

The workspace setting **Allow users with at least Contributor role to change Git branch** is per workspace, needs an active Git connection, and does not let anyone connect or disconnect [2].

A date to put in your calendar: starting February 28, 2027, users without read-write permissions on workspace items cannot use Git integration, which can block items protected by sensitivity labels or protection policies [3].

## Branching: give every developer a safe place

A workspace is "a shared runtime environment for all items" and can connect to a single branch, so any change in it affects everyone in it [4]. Microsoft's rule follows: each developer needs a separate runtime environment [4]. Two ways [4]:

1. **Branched workspace.** From the **Branches** tab, choose **Branch out to another workspace**. Fabric creates a branch from the last commit of the source workspace and a workspace connected to it. You develop there, commit, and open a pull request to the shared branch.
2. **Client tools.** Clone the repo locally and edit with Power BI Desktop (PBIP) or VS Code (notebooks). You can branch, commit, push and open a pull request without any workspace [10].

Microsoft's development best practices add [10]:

- Commit to a branch nobody else uses.
- Commit related changes together, so they deploy and revert together.
- Make small, frequent changes; update your branch from main often.
- Reuse your private workspace for the next branch by switching its connection.

### Resolving conflicts

A conflict means the same item changed in the workspace and in Git. Commit is disabled and **Update** shows **Resolve conflicts** [5]. You can keep the workspace version, accept the incoming Git version, revert either side, or resolve in Git: check out a new branch from the last synced commit, commit your changes there, merge in Git, then switch back [5]. For anything beyond one item, resolving in Git is the cleaner path.

## Pull requests: the review gate

Fabric does not run pull requests. Azure DevOps or GitHub does. The pattern: developers never commit directly to the shared branch, a branch policy requires a pull request, and the pull request needs approvals and passing checks.

The video's advice on review depth is practical: match rigor to impact. A color change needs one quick approval. A changed relationship, a renamed column or a rewritten measure needs two reviewers. We agree, and suggest a simple rule set:

| Change | Reviewers | Required checks |
|---|---|---|
| Report formatting, titles, visuals | 1 | Report rules |
| New or changed measures | 2, one from the business owner | Model rules |
| Relationships, columns, tables, data sources | 2 + data owner | Model rules + a test refresh in a test workspace |

### Automated checks

Microsoft documents an Azure DevOps build pipeline for PBIP that runs on each pull request [15]. It downloads Tabular Editor to run **Best Practice Analyzer** rules over every semantic model folder, and **PBI Inspector** over every report folder. A high-severity rule failure fails the build, and with a build policy on main, the pull request cannot be completed [15]. You can replace the default rules with your own `Rules-Dataset.json` and `Rules-Report.json` in the repo root [15].

The video uses GitHub Actions for the same idea, and warns that community actions on the GitHub Marketplace are third-party code. That warning holds. Microsoft's own building blocks are the Fabric REST APIs, the Fabric CLI and the fabric-cicd Python library, which Microsoft calls the most widely adopted deployment tool for Fabric CI/CD [8].

Start with a few checks that catch real problems: naming rules, measures without format strings, missing relationships and broken references. Add more as the team matures, as the video suggests.

### A pull request template

Ask the author to fill in:

- What changed and why (business reason).
- Which measures, tables or relationships are touched.
- Downstream impact: run [impact analysis](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-governance-domains-lineage/) on the semantic model and paste the count of affected reports.
- How it was tested (workspace, data, screenshots).

## Releasing: four ways from Git to production

Git integration is the "continuous integration" half. For the release half, Microsoft describes four options [9]:

| Option | Source of truth | How Test and Prod get content | Best for |
|---|---|---|---|
| 1. Per-stage branches | Git | Each stage's workspace syncs from its own branch (Git integration, fabric-cicd or Items APIs) | Teams that promote through PRs between stage branches |
| 2. Shared release commit | Git | A release tag on main is deployed to Test, then Prod, with fabric-cicd or the Bulk Import API | Teams that need per-environment parameters |
| 3. Deployment pipelines | Fabric workspace (Git only in Dev) | Each stage receives the previous stage's content | Low-code, Fabric-native teams |
| 4. CI/CD for ISVs | Git | The same release goes to many customer workspaces | ISVs with per-customer workspaces |

Microsoft's shortest advice: connect the developer workspace to Git, and deploy from that workspace with deployment pipelines [8]. That is option 3, and it is the right start for most BI teams.

### Deployment pipelines in brief

A pipeline has two to 10 stages, three by default [11]. You deploy items from one stage's workspace to the next, compare stages, and use deployment rules to switch data sources or parameters per stage [12]. As of December 2026, limits to know [12]:

- Workspaces must be on a Fabric capacity.
- At most 300 items per deployment, which matches the video's number.
- The deploying user becomes owner of newly created semantic models and dataflows in the target stage.
- Service principals are not supported for dataflows, and autobinding is not supported for Dataflow Gen2.
- Direct Lake semantic models do not rebind automatically to the target stage's lakehouse; use data source rules for Direct Lake on SQL.
- PBIR reports are still listed as not supported, although PBIR is now the default report format [18]. Test a report deployment before you rely on it.
- Since February 12, 2026, semantic models that are not upgraded to enhanced metadata are no longer supported [11].

The video says deployment pipelines cannot deploy dataflows. That is outdated: Dataflow Gen2 is a supported item, and Power BI dataflows are listed as preview [11]. Deployment pipelines get a full unit in other courses; here they matter as the last step after Git.

**Variable libraries** and **deployment plans** complete the picture. A variable library holds per-stage values, such as a lakehouse ID, that items reference. A deployment plan (preview) sets item order and runs actions before or after deployment, such as refreshing a semantic model after a warehouse deploys [8].

## Worked example: a five-person BI team

A team of five maintains a sales semantic model, 12 reports and two lakehouses in one Fabric workspace. Today they publish from Desktop to production. Here is the move to Git, using option 3.

**Week 1: set up.**

1. The Fabric admin enables Git sync and, because the team uses GitHub, the GitHub switch [7].
2. The workspace admin creates `Sales-Dev`, `Sales-Test` and `Sales-Prod` workspaces on capacity and a deployment pipeline with three stages [11].
3. She connects `Sales-Dev` to the `main` branch, folder `/fabric`, and commits the workspace into the empty branch [2][3].
4. She adds a branch protection rule: pull request required, one approval minimum, build check required. From now on nobody edits `Sales-Dev` directly; it only receives merged changes through **Update**.

**Week 2: first changes.**

5. Two report developers clone the repo and work in Power BI Desktop with PBIP on feature branches [4].
6. The data engineer uses **Branch out to another workspace** to get `Sales-Dev-Anna` for notebook work [3].
7. Each opens a pull request. The build runs model and report rules [15]. A reviewer approves.
8. After merge, `Sales-Dev` shows incoming **Updates**. The workspace admin selects **Update all** [2].

**Week 3: release.**

9. The lead deploys from Dev to Test in the pipeline. A data source rule points Test to the test lakehouse [12].
10. Business users check the Test app. The lead deploys to Prod.

**Result:** every production change has a pull request with an author, reviewers and a build result. If a measure breaks, the team reverts the merge commit in Git, updates Dev and redeploys. Microsoft notes there is no direct "go back to commit" button in the Fabric UI; use `git revert` or `git reset` [10].

## Common mistakes

| Mistake | What happens | Fix |
|---|---|---|
| Updating the workspace from a non-empty branch on first connect | Workspace content is overwritten and cannot be restored [3] | Commit to a new empty branch first |
| Everyone working in the one connected workspace | Changes overwrite each other before commit [4] | Branched workspaces or Desktop with PBIP |
| Sharing one GitHub token | Commits show the wrong author; token leak affects everyone | One connection per user [3] |
| Committing hundreds of items in one go | Commit size limits fail the commit | Split commits; GitHub limit 50 MB, Azure DevOps 125 MB (user) or 25 MB (service principal) [3] |
| Expecting labels in Git | Labels are not exported [7] | Decide the label export setting with compliance |
| Renaming item folders by hand | Dependencies break silently | Rename in Fabric, or update dependency paths too [6] |
| Using Undo as a rollback tool | Re-created items lose identity, labels and owner [2] | Revert in Git |

## Limits and licensing (as of December 2026)

From the Git integration limitations [3]:

- **Providers:** Azure DevOps, GitHub, GitHub Enterprise; cloud only. Sovereign clouds, submodules and B2B are not supported, and GitHub repositories that use SHA-256 are not supported. GitHub Enterprise Server with a custom domain or on a private network is not supported.
- **Workspace:** up to 1,000 items; My workspace and workspaces with template apps cannot connect.
- **Files:** branch names up to 244 characters, full file paths up to 250 characters, files up to 25 MB, folders up to 10 levels deep.
- **Sync:** one direction at a time; duplicate item names fail; Azure DevOps fails if IP Conditional Access policy validation is enabled.
- **Authentication:** Fabric authentication must be at least as strong as Git's, for example MFA on both.
- **Licensing:** a Fabric capacity (or Premium capacity) for the workspace; Azure DevOps or GitHub plans are separate [2].
- **Preview items:** several item types and the new deployment pipeline UI are preview [1][11].

## FAQ

### Does Microsoft Fabric support Git integration with GitHub?

Yes. GitHub and GitHub Enterprise are supported, cloud versions only, next to Azure DevOps. A Fabric admin must enable the GitHub tenant switch, which is off by default [1][7].

### Who can connect a Fabric workspace to Git?

Only a workspace Admin. After the connection, Contributors and Members with write access to all items can commit and update, if their Git permissions allow it [3].

### What is the difference between PBIP and Fabric Git integration?

PBIP is the Power BI Desktop project format: report and model as folders of text files on your disk. Fabric Git integration syncs a whole workspace, including Power BI and other Fabric items, with a Git branch in the same text format [1][13].

### Can I connect one Fabric workspace to several branches?

No. A workspace connects to one branch and one folder at a time. Use branched workspaces or client tools for parallel work [2][4].

### Are sensitivity labels saved in Git?

No. Labels are not exported. A Fabric admin decides whether labeled items can be committed without their labels [7].

### How do I roll back a bad change in Fabric Git integration?

Revert the commit in Git, then use Update in the workspace. Undo only works for uncommitted changes, and there is no direct "go back to commit" option in the Fabric UI [10].

### Do I still need deployment pipelines if I use Git?

Not always. Git integration covers development. To release to Test and Prod you can use deployment pipelines, per-stage branches, or a release tag deployed with fabric-cicd [9].

## Conclusion and next steps

Fabric Git integration turns a workspace into something you can version, review and roll back. PBIP and TMDL make the changes readable. Neither creates discipline by itself. The process does: an isolated place per developer, pull requests with reviewers sized to the change, a few automated checks, and one defined release path.

Start with one workspace: connect it to an empty branch, protect main, add a build check, and release with a deployment pipeline. Expand once the team is used to it.

Next steps:

1. Read the m365.fm entries on [Power BI projects (PBIP)](https://www.m365.fm/entity/power-bi-project-pbip/) and [deployment pipelines](https://www.m365.fm/entity/fabric-deployment-pipelines/).
2. Review [semantic model design](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-semantic-model/) and [Direct Lake](https://www.m365.fm/learn/course/fabric-analytics-professional/power-bi-direct-lake/), because those models are what your pull requests will change most.
3. Continue with [unit 17: Activator and real-time alerts](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-activator-real-time/).
4. Return to the [course page](https://www.m365.fm/learn/course/fabric-analytics-professional/) for all units and the final test.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

1. What is Microsoft Fabric Git integration? (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/cicd/git-integration/intro-to-git-integration (S)
2. Get started with Git integration (last updated September 1, 2026; prerequisites include dated December 15, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/cicd/git-integration/git-get-started (S)
3. Basic concepts in Git integration (last updated June 15, 2026; limitations section updated December 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/cicd/git-integration/git-integration-process (S)
4. Development process in Microsoft Fabric (manage branches; last updated October 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/cicd/git-integration/manage-branches (S)
5. Conflict resolution (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/cicd/git-integration/conflict-resolution (S)
6. Git integration source code format (last updated December 15, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/cicd/git-integration/source-code-format (S)
7. Git integration tenant settings (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/admin/git-integration-admin-settings (S)
8. What is CI/CD in Microsoft Fabric? (last updated October 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/cicd/cicd-overview (S)
9. Choose the best Fabric CI/CD workflow option for you (last updated October 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/cicd/manage-deployment (S)
10. Best practices for lifecycle management in Fabric (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/cicd/best-practices-cicd (S)
11. Introduction to deployment pipelines (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/intro-to-deployment-pipelines (S)
12. The deployment pipelines process (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/understand-the-deployment-process (S)
13. Power BI Desktop projects (PBIP) (last updated September 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-overview (S)
14. Power BI Desktop project semantic model folder (last updated September 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-dataset (S)
15. Power BI Project (PBIP) and Azure DevOps build pipelines for validation (last updated December 15, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-build-pipelines (S)
16. PBIR will become the default Power BI report format: get ready for the transition (Power BI blog; update of December 16, 2025). Microsoft. https://powerbi.microsoft.com/en-us/blog/pbir-will-become-the-default-power-bi-report-format-get-ready-for-the-transition/ (S)
17. Roles in workspaces in Microsoft Fabric (last updated April 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces (S)
18. Power BI Desktop project report folder (PBIR GA and default, PBIR-Legacy conversion; last updated September 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-report (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn "Tutorial: Lifecycle management in Fabric", Microsoft Learn training module "Implement version control and Git integration", Tech Community posts "Microsoft Fabric integration with ADO repos and deployment" and "Git-driven deployments for Microsoft Fabric using GitHub Actions".

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 16 "Git and PBIP". Video: bZ_NThQW0dY "Mastering Power BI DevOps: Git, PBIP, and Pull Requests" (19:26; German transcript read in large parts; no English summary available).
- Corrected or flagged video claims: (a) the video shows `model.bim`; Fabric Git integration stores semantic models as TMDL [6][14]. (b) "Dataflows can't be deployed" is outdated; Dataflow Gen2 is supported and Power BI dataflows are preview in deployment pipelines [11]. (c) 300 items per deployment confirmed [12]. (d) Deploying user becomes owner of semantic models: confirmed for first deployment [12]. (e) The claim that service principals cannot configure OAuth on data sources was not verified and is not repeated. (f) Backward deployment via the API is not described in this article.
- Open conflict: PBIR is GA and the default report format [18], but the deployment process page [12] (ms.date September 24, 2026) still lists "PBIR reports aren't supported". Flagged in text; recheck.
- Boundaries: PBIP in Power BI Desktop is covered in the Power BI Reporting Professional unit `power-bi-pbip-git` (linked, written in parallel). Impact analysis linked to unit 15.
- Our recommendation, not from a source: review-depth table, PR template, worked example, mistakes table, "commit to an empty branch first" rule.
- Sources opened today: Fabric pages as Markdown source files from the MicrosoftDocs/fabric-docs GitHub repository (main branch); Power BI pages and the blog with WebFetch.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of bZ_NThQW0dY and 17 sources opened today (16 Microsoft Learn, 1 Microsoft Power BI blog). No pre-written source article existed for this course.
- Internal links: course page (2x), units 15 (previous), 17 (next), 10, 11 (slugs from `artikel-slugs.txt`; written in parallel); Power BI Reporting Professional unit 16 `power-bi-pbip-git`; entities power-bi-project-pbip, fabric-deployment-pipelines, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 3,896.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- PBIR: Microsoft Learn now states PBIR is generally available and the default report format, with automatic conversion of PBIR-Legacy reports on save [18]; the "announced, not confirmed" wording was replaced and source 18 added. The deployment pipelines limitation "PBIR reports aren't supported" is still on the fabric-docs source page (ms.date September 24, 2026) and stays flagged as a conflict.
- TMDL: confirmed as the semantic model storage format in Git (`definition.pbism` plus a `definition` folder with TMDL files) in the source code format page [6].
- Rechecked against fabric-docs source files: Git limitations include (ms.date December 6, 2026: commit size limits, 1,000 items, 244/250 characters, 25 MB files, February 28, 2027 read-write rule), tenant setting defaults [7], supported items and providers [1], deployment pipeline limits, 300 items, enhanced metadata retirement and Dataflow preview [11][12], deployment plan (preview) and fabric-cicd wording [8]. SHA-256 limit narrowed to GitHub, as the source lists it.
- Not verified as Microsoft-official: the Message Center item on developer mode GA (only third-party mirrors reachable); not cited.

### Round B: critic/SEO/expert 2026-12-08

- Added what a practitioner misses: Git holds definitions, not data; reverting data items can break data [10]; a semantic model synced into a new workspace needs credentials and a refresh (our recommendation).
- Worked example: added that the protected `Sales-Dev` workspace only receives merged changes through Update.
- Search intent answered before the first H2; prev (unit 15), next (unit 17), course page (2x) correct. Meta title 56, description 149 characters. No overlap with unit 15 beyond the impact analysis link.
- Word count: 4,030.
