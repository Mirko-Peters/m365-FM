---
title: "PBIX vs PBIP: When to Switch to Power BI Project Format"
summary: "PBIX vs PBIP: PBIX is one binary file, PBIP saves report and model as text files for Git and bulk edits. When to switch, what breaks, and how to convert."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [pbix, power-bi-project-pbip, tmdl, power-bi-desktop, git]
video: 37HLPSOjpus
video_title: "Power BI Measure Cleanup   PBIP, TMDL and How I Refactored 500 Measures Like Real Code"
video_date: 2026-12-08
keypoints:
  - "A PBIX packs report, semantic model and data into one file. A PBIP saves the report and model definitions as plain-text files in a folder."
  - "You convert in both directions only with File > Save as in Power BI Desktop. Microsoft says there is no programmatic conversion."
  - "PBIP does not support sensitivity labels, so labeled reports are a reason to stay on PBIX or to plan labels in the service."
  - "You can't save a PBIP directly to OneDrive or SharePoint, and the default Windows path limit of 260 characters can cause save errors."
  - "The data lives in cache.abf, which the default .gitignore excludes. A project opened without it has the full model definition but no data."
  - "TMDL view works in both PBIX and PBIP, so bulk measure edits alone are not a reason to switch formats."
  - "My rule of thumb: switch to PBIP as soon as more than one person edits a model or you want Git history. Stay on PBIX for single-author reports."
faq:
  - q: "Does PBIP make my Power BI file smaller or faster?"
    a: "No. PBIP changes how the definition is stored on disk, not how the model runs. The data still sits in a local cache.abf file, and refresh and query performance depend on the model design, not the save format."
  - q: "Can I publish a PBIP to the Power BI service like a PBIX?"
    a: "Yes. Microsoft lists three ways to deploy a project to a Fabric workspace: publish from Power BI Desktop, Fabric Git integration, and the Fabric REST APIs. Publishing from Desktop works the way you know from PBIX: it uses a temporary PBIX and deploys both the metadata and the local data cache. Git integration and the APIs deploy only the metadata."
  - q: "What happens to my data if I commit a PBIP to Git?"
    a: "By default nothing gets committed. The cache.abf file with the data and localSettings.json are in the default .gitignore. A colleague who clones the repo opens the model without data and has to refresh, which needs access to the data sources."
  - q: "Can I go back to PBIX after switching to PBIP?"
    a: "Yes. Open the project in Power BI Desktop and use File > Save as to save it as a PBIX. Commit or copy the project first, so you can return to the text version if you change your mind."
  - q: "Do I need Fabric capacity to use PBIP?"
    a: "Microsoft Learn doesn't list a capacity requirement for saving a project in Power BI Desktop. Saving as PBIP and using a local Git repository works without any service. Fabric Git integration is a separate feature that connects a Fabric workspace to a Git repository."
---

PBIX vs PBIP is a choice between one binary file and a folder of text files. A PBIX packs report, semantic model and cached data into a single file. A Power BI Project (PBIP) saves the report and model definitions as human-readable files, so Git can diff them and scripts can edit them. Switch when several people edit a model or you need change history.

Both formats open in the same Power BI Desktop. The differences show up around it: source control, reviews, bulk edits and a few hard limitations.

## What is the difference between PBIX and PBIP?

A PBIX is a closed container. A PBIP is a project folder of plain-text files that Microsoft describes as publicly documented and human readable. Every pro and con follows from that.

When you save as [PBIP](https://www.m365.fm/entity/power-bi-project-pbip/), Power BI Desktop creates this structure:

| Item | What it contains |
|---|---|
| `<name>.pbip` | Optional shortcut to the report folder; you can also open `definition.pbir` in the report folder |
| `<name>.Report/` | Report definition: pages, visuals, bookmarks |
| `<name>.SemanticModel/` | Model definition as TMDL (`definition/` folder) or TMSL (`model.bim`) |
| `.pbi/cache.abf` | Local cached copy of the model and data |
| `.pbi/localSettings.json` | Settings for the current user and computer |
| `.gitignore` | Created only if none exists in the save folder or parent Git repository; excludes `cache.abf` and `localSettings.json` |

The semantic model can be stored in [TMDL](https://www.m365.fm/entity/tmdl/), which splits the model into readable files, or in the older single `model.bim` file. The report uses PBIR, which Microsoft Learn describes as generally available and the default report format. PBIR stores each page, visual and bookmark as its own JSON file. The older PBIR-Legacy format kept everything in one `report.json` that doesn't support external editing, and Power BI converts a PBIR-Legacy report to PBIR when you edit and save it.

## When should you switch from PBIX to PBIP?

Switch when the model is shared work or long-lived work. Stay on PBIX when one person owns a report and nobody needs to see what changed last month.

| Situation | PBIX | PBIP |
|---|---|---|
| One author, small report | Good fit | Extra overhead |
| Several people edit the same model | Overwrites likely, no merge | Branches, diffs and merges in Git |
| You need an audit trail of model changes | Only file copies | Every commit shows who, when and what |
| Review DAX changes before release | Open both files and compare by hand | Line-by-line diff in a pull request |
| Report has sensitivity labels | Supported | Not supported |
| Team stores files in SharePoint or OneDrive | Works | No direct save, sync issues possible |
| Report Server deployment | Supported | Not supported in the Report Server version of Desktop |

The video behind this article shows it with 500 badly named measures: once the model is text, a rename becomes a reviewed commit you can roll back. One caveat: if all you want is a one-off bulk rename, you don't need PBIP. TMDL view in Power BI Desktop is generally available and works with both PBIX and PBIP files. Step-by-step instructions are in [bulk rename measures in Power BI with PBIP and TMDL](https://www.m365.fm/community/u/mirko-p/blog/bulk-rename-measures-power-bi-pbip-tmdl/).

My rule of thumb: the second editor is the trigger. As soon as two people touch the same model, PBIP plus Git costs less than one lost afternoon of overwritten work.

## What are the limitations of PBIP?

Microsoft documents a short list of hard PBIP limits. Check it before you convert a production report, because some decide the question on their own.

- **Sensitivity labels aren't supported.** If your reports must carry a label from Desktop, this is a blocker.
- **No direct save to OneDrive or SharePoint.** Saving into a locally synced OneDrive folder works but may cause sync issues.
- **Path length.** Windows allows 260 characters by default. PBIP stores items as nested folders and files, so long object names such as table names can push the path over the limit and make the save fail. Keep the root path short.
- **Encoding and line endings.** Files edited outside Desktop must be saved as UTF-8 without BOM. Desktop writes CRLF line endings, so configure Git `autocrlf` or you get noisy diffs.
- **Report Server.** The Power BI Desktop version for Power BI Report Server can't save projects.
- **Linguistic schema.** Report page synonyms aren't supported.
- **REST API gaps.** RLS role members and incremental refresh partitions can't be read or set through the Fabric REST API.

One more behavior is worth knowing. Desktop detects changes you save outside of it and prompts you to apply them. If the project has an `unappliedChanges.json` file, expression edits made outside Desktop are lost when those changes are applied. Apply pending changes in Desktop first, then edit in VS Code.

## How do you convert a PBIX to PBIP?

Open the PBIX in Power BI Desktop, choose File > Save as and pick the Power BI project file type. The conversion works in both directions, and Microsoft states that there is no programmatic way to convert.

A clean first conversion follows these steps:

1. Save as PBIP into a short local path that is not a synced OneDrive folder.
2. Check that `.gitignore` exists and excludes `cache.abf` and `localSettings.json`.
3. Initialize a Git repository and make a first commit before any edits.
4. Open the project in VS Code from Desktop's built-in entry point and confirm the model files are readable TMDL.
5. Reopen the project in Desktop and refresh once to confirm the data sources still connect.

### Why does my PBIP open without data?

The data lives only in `cache.abf`, and Git ignores that file by default. Desktop can still open the project, with the full model definition but no data, so a fresh clone always needs a refresh. That is intended: data stays out of the repository.

## Is PBIP required for Git and CI/CD in Power BI?

For text-based source control, yes. Git can store a PBIX, but it can't show you what changed inside it. PBIP is what turns a model change into a readable diff and a mergeable branch.

Fabric Git integration connects workspaces to cloud-based Azure DevOps, GitHub or GitHub Enterprise. Microsoft lists reports as supported and semantic models as a preview item, with exceptions such as push datasets, live connections to Analysis Services and model v1. For pull request gates and automated deployment, see [Power BI CI/CD with GitHub](https://www.m365.fm/community/u/mirko-p/blog/power-bi-cicd-github-pbip-pull-requests/), and for what to do when two branches collide, [Power BI PBIP merge conflicts](https://www.m365.fm/community/u/mirko-p/blog/power-bi-pbip-merge-conflicts-tmdl-pbir-git-workflow/).

My recommendation: convert one shared model first, run it through a full cycle of branch, change, review and publish, and only then move the rest of the team's reports.

## Sources

- [Power BI Desktop projects (PBIP) overview (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-overview)
- [Power BI Desktop project semantic model folder (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-dataset)
- [Power BI Desktop project report folder (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-report)
- [Work with TMDL view in Power BI Desktop (Microsoft Learn)](https://learn.microsoft.com/power-bi/transform-model/desktop-tmdl-view)
- [What is Microsoft Fabric Git integration? (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/cicd/git-integration/intro-to-git-integration)
