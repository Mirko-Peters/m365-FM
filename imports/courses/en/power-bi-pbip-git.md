# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power BI PBIP and Git: Version Control for Reports (50 characters) |
| Meta description | Save Power BI reports as PBIP, read TMDL and PBIR files, track changes in Git with VS Code and clean up hundreds of measures safely in TMDL view. (145 characters) |
| Slug | `https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-pbip-git/` |
| Main keyword | Power BI PBIP Git |
| Search intent | Practical how-to: "I build reports in Power BI Desktop. How do I save them as a project, put them under Git, read the diffs and bulk-edit my model without breaking visuals?" Audience: report authors and model owners who work in Power BI Desktop, alone or in small teams |
| Secondary keywords | Power BI project file, PBIP vs PBIX, TMDL view, PBIR format, Power BI version control, Power BI Git VS Code, rename measures Power BI, Power BI measure descriptions, apply external changes |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,298 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Power BI Desktop project PBIP Git TMDL view". Page one shows the Microsoft Learn pages "Power BI Desktop projects (PBIP)", "Power BI Desktop project semantic model folder" and "TMDL view", the original Power BI blog post on TMDL in developer mode (preview era) and long Fabric Community feedback threads on PBIP.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "Power BI Desktop projects (PBIP)" (September 23, 2026) | folder structure, `.gitignore`, limitations | reference style; the Git workflow is split across four other pages, and the Git page still shows a `model.bim` example |
| learn.microsoft.com "TMDL view" (July 9, 2026) | editor features, regex rename example, preview diff | no end-to-end clean-up workflow, no link to Git |
| Power BI blog and community threads | early adopters' experience | written for the preview, before PBIR became the default |

**Gaps this article fills:** Nobody walks a report author from "I have a PBIX" to "my model is in Git, I can read every change, and I can clean up 500 measures without breaking a visual". This article covers the save step, what each file means, PBIR as the new default, a Git setup in VS Code, the daily loop, a safe clean-up method for measures, and conflict rules for small teams. Workspace Git integration, pull request pipelines and deployment pipelines are covered in the Fabric course and only linked here.

---

# Power BI PBIP and Git: Version Control for Report Authors

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A Power BI project (PBIP) saves your report and semantic model as folders of text files instead of one binary PBIX, so Git can track and show every change [1]. The model is stored in TMDL, one file per table, and the report in PBIR, which is now the default report format [2][3]. Put the project folder in a Git repository, for example with VS Code, commit after each saved change, and use TMDL view in Power BI Desktop for bulk edits such as descriptions, display folders and format strings [5][6].

> **Key takeaways**
> - Save as PBIP with **File** > **Save as** and the Power BI Project file type. You can convert back the same way [1].
> - Desktop creates a `.gitignore` that keeps your local settings and the data cache (`cache.abf`) out of Git [1].
> - PBIR is generally available and the default report format. Legacy reports are converted when you edit and save them, with a backup for 30 days in Desktop [3].
> - TMDL view works for PBIX and PBIP. It changes metadata only and can break visuals when you rename fields [6].
> - Editing project files outside Desktop is supported, but detecting and reloading external changes is still a preview feature, as of December 2026 [4].
> - Sensitivity labels are not supported in PBIP, and RLS role members are not part of the files [1].

> **About this unit:** This is unit 16 of 20 in **[Power BI Reporting Professional](https://www.m365.fm/learn/course/power-bi-reporting-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [row-level security](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-row-level-security/). The next unit covers [data alerts and proactive reporting](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-data-alerts/).

## Why PBIX and version control don't mix

A PBIX file is a sealed container. Report, model, measures and data sit in one binary file. Power BI Desktop works fine with it, but nothing else can look inside. The second video of this unit, "Clean Up 500+ Power BI Measures in Minutes (PBIP Tutorial)", compares a PBIX diff to comparing two JPEGs: you see that something changed, not what.

That is why teams end up with `Sales_final_v3_JB.pbix` on a shared drive. Nobody knows which copy is current, and the only undo is a backup someone hopefully made.

PBIP replaces the container with a folder. Microsoft lists the benefits: text files designed for Git with version history, editing in a code editor such as VS Code with IntelliSense and validation, and Git integration in that editor [1]. The video sums it up as three wins:

| Win | What it means for a report author |
|---|---|
| Visibility | A changed measure shows up as one changed line, old formula on the left, new on the right |
| Reversibility | A bad change is a commit you revert, not a lost afternoon |
| Automation | Find and replace or a script can change hundreds of definitions in one pass |

The first video of this unit, "Mastering Power BI DevOps: Git, PBIP, and Pull Requests", adds the warning that belongs next to that list: PBIP is "the door, not the destination". Text files make changes visible. They don't stop two people from overwriting each other. That takes habits, which this article covers for a single author or a small team. The team process with pull requests, automated checks and release pipelines is in the Fabric course article [Fabric Git integration with PBIP](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-git-integration-pbip/).

## Save a report as a Power BI project

The conversion takes one minute [1]:

1. Open the PBIX in Power BI Desktop.
2. Select **File** > **Save as**.
3. Choose a short folder path, for example `C:\bi\sales`, and set the file type to **Power BI Project (*.pbip)**.
4. Save.

You get this structure [1]:

```
sales/
├── Sales.Report/
├── Sales.SemanticModel/
├── .gitignore
└── Sales.pbip
```

The `.pbip` file is only a pointer to the report folder. Opening it opens the report and the model. You can also open the `definition.pbir` file in the report folder directly, and several reports can share one semantic model folder [1].

Desktop creates a `.gitignore` only if there isn't one in the folder or in a parent Git repository. Its default content is [1]:

```
**/.pbi/localSettings.json
**/.pbi/cache.abf
```

So your personal settings and the cached data stay on your machine. When a colleague clones the project, Desktop opens it without data, and they refresh [2]. That is intended: Git holds definitions, not data.

To go back, open the project and use **File** > **Save as** with the PBIX file type. Conversion can't be done programmatically [1].

**Where not to save.** Keep the root path short, because Windows has a 260-character path limit by default. Don't save a project directly to OneDrive or SharePoint, and avoid locally synced OneDrive folders, which can cause sync problems [1]. Git is the sharing mechanism for a project, not a file share.

## What is inside the project folders

You don't need to read every file, but you should know which file holds what, so a diff makes sense.

### The semantic model folder

| File or folder | What it holds | In Git? |
|---|---|---|
| `definition\` | The model in TMDL: one file per table, plus files for relationships, roles, cultures and the model itself [2][7] | Yes |
| `model.bim` | The same model as one TMSL JSON file, used by older projects instead of `definition\` [2] | Yes, if present |
| `definition.pbism` | Core model settings. Version 4.0 or higher allows TMDL [2] | Yes |
| `diagramLayout.json` | Diagram positions; not editable outside Desktop [2] | Yes |
| `DAXQueries\` | One `.dax` file per DAX query view tab [2] | Yes |
| `TMDLScripts\` | One `.tmdl` file per TMDL view script tab [2] | Yes |
| `.pbi\cache.abf` | Local copy of the data | No [1][2] |
| `.pbi\localSettings.json` | Your local settings | No [1][2] |
| `.pbi\unappliedChanges.json` | Power Query changes saved with "Apply later" | Yes [2] |

The DevOps video shows a single `model.bim` file. That is the older TMSL format. With TMDL, a measure change touches only the file of its table, which gives much smaller diffs. Microsoft's own Git page for Desktop projects still uses a `model.bim` example as well [5].

### The report folder

| File or folder | What it holds |
|---|---|
| `definition.pbir` | Points to the semantic model, either `byPath` to a local model folder or `byConnection` to a model in a workspace [3] |
| `definition\` (PBIR) | One folder per page with a `page.json`, and one folder per visual with a `visual.json` holding position, formatting and query [3] |
| `report.json` | The whole report in one file, used by the older PBIR-Legacy format [3] |
| `StaticResources\` | Themes, images and custom visuals you loaded [3] |

The `byPath` versus `byConnection` choice matters. With `byPath`, Desktop opens the model in full edit mode. With `byConnection`, the report is a thin report on a published model, and Desktop doesn't open the model for editing [3].

## TMDL in five minutes

TMDL (Tabular Model Definition Language) is a text format for tabular models with a YAML-like grammar where indentation shows the parent-child structure [7]. A measure in a table file looks like this:

```tmdl
table Sales

    /// Net revenue after discounts, in EUR
    measure 'Sales Amount' = SUMX ( Sales, Sales[Quantity] * Sales[Net Price] )
        formatString: #,##0
        displayFolder: Revenue
```

Three things to notice [7]:

- Lines starting with `///` are the description of the object below them. That is the text users see as a tooltip in the Data pane.
- Properties such as `formatString` and `displayFolder` sit one level deeper than the object.
- Indentation uses tabs. Breaking the rules produces a parsing error.

Roles from [unit 15](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-row-level-security/) are stored as files in a `roles` folder, so a changed RLS filter shows up in Git like any other change [7]. The members of a role are not part of the definition. Microsoft lists that RLS role members can't be read or set through the Fabric REST API [1]. You still assign them in the service.

## PBIR: the report format is now text by default

For a long time, the report side of a project was one large `report.json`. Two authors who changed two different pages still changed the same file. PBIR splits the report into a folder per page and per visual, each with a published JSON schema [3].

As of December 2026, Microsoft states that "PBIR is generally available and is the default report format" [3]. What that means for you [3]:

- When you edit and save a PBIR-Legacy report, Power BI "silently and automatically converts it to PBIR".
- Desktop keeps a backup of the legacy version for 30 days in its `TempSaves\Backups` folder. The service keeps one for 28 days, and you can use **Report settings** > **Restore as PBIR-Legacy**.
- To keep a report in PBIR-Legacy, don't edit it in the service and use a Desktop release from before September 2026.
- Limits: 1,000 pages per report, 1,000 visuals per page and 300 MB for all report files.

Renaming internal object names of pages, visuals or bookmarks "might break external references both inside and outside the report" [3]. Leave those generated folder names alone.

**Open point: deployment pipelines.** The Fabric deployment pipelines documentation (dated September 24, 2026) still lists "PBIR reports aren't supported" [9], although PBIR is now the default. If your team releases through deployment pipelines, test a PBIR report deployment before you depend on it. The [Fabric Git article](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-git-integration-pbip/) tracks the same conflict.

## Put the project under Git with VS Code

Microsoft's recommended editor for projects is VS Code, which has Git built in [1][5]. The setup for one author [5]:

1. Install Git and VS Code.
2. In VS Code, open the project folder.
3. Select **Source Control** > **Initialize Repository**.
4. Commit everything with a message such as "Initial import of sales report".

From now on, every save in Power BI Desktop changes files in the tracked folder, and the Source Control panel shows them [5]. Microsoft suggests the free GitGraph extension to see the history [5].

Two settings before the first real commit:

- **Line endings.** Power BI Desktop writes CRLF line endings. Microsoft recommends enabling `autocrlf` in Git, so diffs don't show every line as changed [1]. A common setting on Windows is `git config --global core.autocrlf true`.
- **Encoding.** Files you edit outside Desktop should be UTF-8 without BOM [1]. VS Code shows the encoding in the status bar.

To back up the repository and share it, create an empty repository in GitHub or Azure DevOps and push to it (`git remote add origin <url>` and `git push -u origin main`). Microsoft has a separate page for the Azure DevOps setup [5]. If your workspace is also connected to Git, the Fabric course covers how workspace Git integration and Desktop projects share one repository.

Desktop has a shortcut back to the editor: select the project name in the title bar, then **Visual Studio Code** [4].

## The daily loop: save, review, commit

A good loop for one author:

1. **Branch** before a change you might want to throw away: `git switch -c feature/margin-measures`.
2. **Work in Desktop** as usual, then **Save**. Desktop doesn't write its latest changes to the project files until you save [4].
3. **Review the diff** in VS Code. Is that the change you meant? A measure diff should touch one table file. If a whole visual file changed after you only moved it, that is normal.
4. **Commit** with a message that says why, not only what: "Add gross margin % for finance review" beats "update".
5. **Merge** the branch into `main` when the report is tested, and publish.

### Editing files outside Desktop

You can edit TMDL and PBIR files directly in VS Code, for example to fix a typo in 30 descriptions. The workflow [4]:

1. Save in Desktop first.
2. Edit and save the files in VS Code.
3. In Desktop, select **Apply external changes** in the banner, review, and save the project.

Know the rules, as of December 2026 [4]:

- Detecting and reloading external changes is a preview feature. Turn it on under **File** > **Options and settings** > **Options** > **Preview features** and restart Desktop.
- If Desktop has unsaved changes, **Apply external changes** discards them. Desktop and external tools "can overwrite each other's changes", so save or apply before you switch.
- `definition.pbir`, `report.json`, `mobileState.json` and `semanticModelDiagramLayout.json` can't be edited outside Desktop during the preview.
- Apply pending Power Query changes (`unappliedChanges.json`) before you edit model expressions externally, or Desktop discards your edits.
- Reloading resets filters and some user interface elements.

Microsoft also warns that changing model metadata outside Desktop "may result in unexpected behavior or, in rare cases, lead to inconsistencies within the model" [1]. Commit before every external edit, so you can always go back.

### Publishing a project

Publishing from Desktop works for projects too. Desktop deploys a temporary PBIX that includes the local data cache. Fabric Git integration and the Fabric REST APIs deploy only metadata [1], so a model that arrives that way needs a refresh before the report shows numbers.

## Clean up hundreds of measures safely

The second video starts with a field list everybody knows: `M1`, `Total 1`, `New Calc 2`, `Revenue_test2`, `Revenue_final`. Which one is the truth? Unclear names cost every analyst time, create duplicates and erode trust in the report. Clicking through 500 measures one by one is not a plan.

The video's workflow is: convert to PBIP, open the TMDL, find and replace or script, commit to Git, validate the visuals. That works, with one important refinement: separate edits that are safe from edits that can break the report.

### Safe edits: properties that don't change names

Descriptions, display folders and format strings don't change how visuals reference a measure. They are the best place to start, and TMDL view makes them fast.

**TMDL view** is generally available in Power BI Desktop and works with PBIX and PBIP [6]. To use it [6]:

1. Select the **TMDL view** icon on the left side of Desktop.
2. Drag a table from the Data pane into the editor. Desktop scripts the whole object as a `createOrReplace` script. Hold Ctrl to select several objects.
3. Edit the script. Ctrl+F opens find and replace, which supports regular expressions.
4. Select **Preview** to see a diff of the whole model, with removed lines in red and new lines in green.
5. Select **Apply** to run the script against the model.

TMDL view "modifies only the semantic model metadata, without refreshing data or affecting the report" [6]. There is no undo button. Microsoft's way back is to script the model before you change it and run the saved script again [6]. In a project under Git, your last commit does the same job.

Typical safe bulk edits:

| Goal | Edit in the TMDL script |
|---|---|
| Group measures | Add `displayFolder: Revenue` under each revenue measure |
| Consistent formats | Set `formatString: #,##0.0 %` on all ratio measures |
| Documentation | Add `///` description lines above each measure |

For descriptions, Copilot can help. In Model view, select a measure and **Create with Copilot** under the Description box, review, and select **Keep it** [8]. It needs a workspace on a Fabric capacity, the measure must be valid, and Copilot ignores text in double quotes and comments in the DAX [8]. The video suggests Copilot works because the model is stored as text. In fact the feature works in any Desktop file and when editing the model on the web [8].

### Risky edits: renames

A rename is different. Visuals refer to measures and columns by name. Microsoft warns that "renaming a field in TMDL view may break visuals" [6], and its own regex example for lowercasing column names notes that the name will then differ from the source column [6].

Our recommended order for renames:

1. **Plan the names** in a mapping list first: old name, new name, display folder. The video's rule helps: prefixes or folders group by area, suffixes show the unit or scale (`Sales Amount`, `Sales Amount YoY %`).
2. **Find usages.** Search the report folder for each old name. In PBIR, each visual's query sits in its own `visual.json`, so a text search in VS Code shows which pages and visuals use a measure [3]. Also search the table files, because other measures reference it in DAX.
3. **Rename in a branch**, in small batches, for example one display folder at a time.
4. **Open every report page** in Desktop and look for broken visuals before you commit. Reports built on the published model elsewhere (thin reports) are not in your project, so check them separately.
5. **Commit each batch** with the mapping list in the message. If a batch breaks something you can't fix quickly, revert it.

The video also shows a global replace of a color hex code "in the model definition". Colors live in the report side, in visual formatting and themes, not in TMDL [3]. The idea works, but search the report folder and the theme file in `StaticResources`, not the table files.

## Worked example: a three-person reporting team moves to PBIP

*Illustrative example.* **Situation.** A controlling team of three maintains a finance model with 480 measures and two reports. Today one PBIX sits on a SharePoint site. Twice last quarter, one person's save overwrote another's measure changes, the "file roulette" the video describes.

**Week 1: convert and baseline.**

1. The model owner saves the PBIX as `finance.pbip` under `C:\bi\finance` [1].
2. She opens the folder in VS Code, initializes a repository and commits [5]. She sets `autocrlf` and pushes to a private repository in the team's Azure DevOps project [1].
3. Her colleagues clone the repository, open the `.pbip` and refresh to load data, because `cache.abf` isn't in Git [1][2].

**Week 2: safe clean-up.**

4. Branch `cleanup/folders`. In TMDL view, she scripts the four fact tables and adds display folders: Revenue, Cost, Margin, Headcount [6].
5. Copilot drafts descriptions for 60 key measures, a colleague reviews them [8].
6. **Preview**, **Apply**, save, review the diff, commit, merge.

**Week 3: renames in batches.**

7. The team agrees a mapping list for 120 cryptic names. Each batch of 20 gets its own branch.
8. For each name, a VS Code search in `Finance.Report\definition` lists the visuals that use it [3]. The owner renames, opens every affected page and commits.
9. One batch breaks a bookmark-driven page. The team reverts the commit and redoes the batch with a smaller scope.

**Rules the team writes down.**

| Rule | Why |
|---|---|
| One branch per task, merged the same week | Long-lived branches drift and conflict |
| Model changes and report changes in separate commits | Easier review and revert |
| Nobody edits the same table's measures at the same time | One TMDL file per table means conflicts land in that file [7] |
| Save in Desktop before every commit | Desktop writes files only on save [4] |
| Publish only from `main` | The service always matches the reviewed version |

**Result.** Every change has an author, a date and a reason. When finance asks why "Gross Margin %" changed in March, the answer is one `git log` away. The DevOps video makes the same point: commits double as an audit trail.

## Merge conflicts: why they happen and how to avoid them

PBIP doesn't make conflicts disappear. It makes them visible. The DevOps video describes red conflict markers in VS Code showing three versions of the same DAX measure. That is still better than a silent overwrite, but it needs habits.

Where conflicts appear:

- **Model.** Two people change measures in the same table file. Git can often merge changes in different parts of the file. Changes to the same measure need a human decision.
- **Report.** With PBIR, two people working on different pages touch different folders and rarely conflict. With PBIR-Legacy, everybody edits `report.json`, so almost any parallel report work conflicts [3].
- **Generated files.** Diagram layout and settings files change when someone only moves boxes around.

How to resolve one: open the conflicting file in VS Code, choose the current, incoming or both versions per block, make sure the result is valid TMDL or JSON, then open the project in Desktop before you commit. Desktop reports invalid TMDL with the location of the error [2].

How to avoid most of them: short branches, small commits, a quick message in the team chat before you touch a shared table, and PBIR for every report.

## Common mistakes

| Mistake | What happens | Fix |
|---|---|---|
| Project saved in a synced OneDrive folder | Sync problems, half-written files | Local folder plus a Git remote [1] |
| Long folder path | Save fails at the 260-character limit | Short root such as `C:\bi\` [1] |
| `autocrlf` not set | Every line shows as changed | Configure line endings [1] |
| Editing in VS Code with unsaved changes in Desktop | One side overwrites the other | Save or apply before switching [4] |
| Mass rename in TMDL view without checking visuals | Broken visuals | Find usages first, rename in batches [6] |
| Expecting data in Git | Colleague opens an empty report | Refresh after cloning; `cache.abf` is ignored [1][2] |
| Expecting sensitivity labels in the project | Labels aren't supported in PBIP | Keep labeled reports as PBIX, or agree a labeling step with compliance [1] |
| Forgetting RLS members | Roles arrive without members | Assign members in the service [1] |

## Limits and licensing (as of December 2026)

From the PBIP documentation [1]:

- Sensitivity labels aren't supported in Power BI projects.
- The report's linguistic schema (page synonyms) isn't supported.
- Power BI projects aren't supported in the Desktop version for Power BI Report Server.
- RLS role members and incremental refresh partitions can't be read or set through the Fabric REST API.
- Projects can't be deployed to Azure Analysis Services or SQL Server Analysis Services.

Preview status: detecting and reloading external changes is in preview [4]. TMDL view on the web is in preview; in Desktop it is generally available [6].

Licensing: saving as PBIP, TMDL view and local Git cost nothing beyond Power BI Desktop and your Git hosting. Publishing needs the usual Power BI licenses explained in [unit 14](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-licensing-premium-fabric/). Copilot descriptions need a workspace on a Fabric capacity [8]. Fabric workspace Git integration needs a Fabric or Premium capacity, which the Fabric course explains.

## FAQ

### What is a PBIP file in Power BI?

It is the Power BI project format. Instead of one binary PBIX, Desktop saves a folder with the report and the semantic model as text files, plus a small `.pbip` file that points to the report [1].

### How do I convert a PBIX to PBIP?

Open the PBIX in Power BI Desktop, select **File** > **Save as** and choose the Power BI Project file type. Convert back the same way [1].

### Should I put the PBIP folder in Git or on SharePoint?

Git. Microsoft advises against saving projects directly to OneDrive or SharePoint [1]. Push the repository to GitHub or Azure DevOps for backup and sharing.

### Is the data stored in the PBIP files?

No. The data cache `cache.abf` is excluded by the default `.gitignore`. Without it, Desktop opens the report without data until you refresh [1][2].

### What is the difference between TMDL and PBIR?

TMDL stores the semantic model, one file per table. PBIR stores the report, one folder per page and visual. Together they make up the project [2][3][7].

### Can I rename many measures at once in Power BI?

Yes, with find and replace in TMDL view or in the TMDL files. Renames can break visuals that use the old names, so find usages first and work in small batches [6].

### Do I need Fabric to use PBIP and Git?

No. PBIP, TMDL view and a local Git repository work with Power BI Desktop alone. Fabric is needed for workspace Git integration [1][5].

## Conclusion and next steps

PBIP turns a Power BI report from a sealed file into a set of readable text files. TMDL makes model changes reviewable line by line, PBIR does the same for report pages, and Git gives you history, branches and undo. The format doesn't create discipline on its own. Small commits, short branches and a clear line between safe property edits and risky renames do.

Next steps:

1. Save one active report as PBIP in a short local folder and commit it.
2. Set `autocrlf`, push to a private repository and clone it once to check the `.gitignore`.
3. Add display folders and descriptions to your 20 most used measures in TMDL view.
4. Write a rename mapping list before you touch any names.
5. Continue with [unit 17: data alerts and proactive reporting](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-data-alerts/). For the measure logic you are cleaning up, revisit [unit 8 on DAX](https://www.m365.fm/learn/course/power-bi-reporting-professional/dax-for-beginners/) and [unit 11 on calculation groups](https://www.m365.fm/learn/course/power-bi-reporting-professional/power-bi-calculation-groups/). Teams that want pull requests and release pipelines continue with the Fabric course article on [Git integration](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-git-integration-pbip/).

All units and the final test are on the [Power BI Reporting Professional course page](https://www.m365.fm/learn/course/power-bi-reporting-professional/). Short definitions: [Power BI project (PBIP)](https://www.m365.fm/entity/power-bi-project-pbip/), [TMDL](https://www.m365.fm/entity/tmdl/), [Git](https://www.m365.fm/entity/git/), [VS Code](https://www.m365.fm/entity/vs-code/), [Tabular Editor](https://www.m365.fm/entity/tabular-editor/) and [Power BI Desktop](https://www.m365.fm/entity/power-bi-desktop/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Power BI Desktop projects (PBIP) (last updated September 23, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/developer/projects/projects-overview (S)
2. Power BI Desktop project semantic model folder (last updated September 29, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/developer/projects/projects-dataset (S)
3. Power BI Desktop project report folder (PBIR; last updated September 29, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/developer/projects/projects-report (S)
4. Edit PBIP files outside Power BI Desktop (last updated September 29, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/developer/projects/projects-external-editing (S)
5. Power BI Desktop projects Git integration (last updated September 29, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/developer/projects/projects-git (S)
6. Work with TMDL view in Power BI Desktop (last updated July 9, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/desktop-tmdl-view (S)
7. Tabular Model Definition Language (TMDL) overview (last updated August 5, 2024). Microsoft Learn. https://learn.microsoft.com/analysis-services/tmdl/tmdl-overview (S)
8. Use Copilot to create measure descriptions (last updated May 19, 2026). Microsoft Learn. https://learn.microsoft.com/power-bi/transform-model/desktop-measure-copilot-descriptions (S)
9. The Microsoft Fabric deployment pipelines process (ms.date September 24, 2026; source file in MicrosoftDocs/fabric-docs, main branch). Microsoft Learn. https://learn.microsoft.com/fabric/cicd/deployment-pipelines/understand-the-deployment-process (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Power BI blog "TMDL in Power BI Desktop developer mode (preview)", Fabric Community thread "Share your thoughts on Power BI Project files (PBIP) and Fabric Git integration".

# Editorial notes

- Course: Power BI Reporting Professional (`power-bi-reporting-professional`), unit 16 "PBIP and Git" ("Version control for reports and cleaning up hundreds of measures"). Videos: bZ_NThQW0dY "Mastering Power BI DevOps: Git, PBIP, and Pull Requests" (19:26; German transcript read in large parts; already reviewed for the Fabric article) and rxmzmuy6HIg "Clean Up 500+ Power BI Measures in Minutes (PBIP Tutorial)" (16:51; German transcript read in full). Both open with an ad for an M365 conference in January 2027, not used.
- Video statements checked: PBIX not diffable, PBIP folder of text files (confirmed [1]); Git revert as safety net (standard Git); TMDL as text model (confirmed [7]). Corrected or qualified in text: the DevOps video shows `model.bim` (older TMSL; TMDL uses a `definition` folder [2]); "export a PBIX to PBIP" (it is Save as [1]); global replace of a color hex code "in the model definition" (colors live in report files and themes [3]); "Copilot builds on the text format to write descriptions" (Copilot descriptions work in any Desktop file and on the web [8]). Team PR process and GitHub Actions from the DevOps video are left to the Fabric article.
- Known conflict: PBIR is GA and default [3], but the deployment pipelines page [9] still lists "PBIR reports aren't supported". Read from the fabric-docs source file (ms.date 09/24/2026) on 2026-12-08. Stated as an open point in the text, consistent with fabric-git-integration-pbip.
- Conflict inside Microsoft docs: the PBIP overview [1] describes detection of external changes without a preview label; the external editing page [4] calls it preview. The article follows [4].
- Not found in a source, so not claimed: whether TMDL is the default model format for new projects in Desktop. The article says TMDL uses the `definition` folder and that older projects use `model.bim`.
- Our recommendations, not from a source: the rename order (mapping list, find usages in visual.json, batches), the team rules table, the worked example (illustrative), the `git config` and `git remote` commands (standard Git), conflict avoidance habits.
- Boundaries: workspace Git integration, pull request pipelines, deployment pipelines and fabric-cicd are in fabric-git-integration-pbip (linked twice, not repeated). RLS roles in unit 15.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcripts of both videos, the overlapping Fabric article and 9 sources opened today (8 Microsoft Learn pages, 1 fabric-docs source file).
- Internal links: course page (3x), units 15 (previous), 17 (next), 8, 11, 14 (slugs from `artikel-slugs.txt`, written in parallel); Fabric course article fabric-git-integration-pbip; entities power-bi-project-pbip, tmdl, git, vs-code, tabular-editor, power-bi-desktop, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4296.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked on 2026-12-08: PBIR page [3] (GA and default, silent conversion, 30-day Desktop and 28-day service backup, Desktop before September 2026 to keep PBIR-Legacy, 1,000 pages, 1,000 visuals, 300 MB, byPath/byConnection), external editing page [4] ("Detecting and reloading external PBIP changes in Power BI Desktop is currently in preview", option name "Detect and reload external PBIP changes", four non-editable files, unappliedChanges rule, title bar shortcut). All confirmed; no text changes.
- Deployment pipelines: the fabric-docs source file (main branch, ms.date 09/24/2026) still lists "PBIR reports aren't supported" today. The open point stays, consistent with fabric-git-integration-pbip.
- Word count (`wc -w`, H1 to end of conclusion): 4,296.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Added "Illustrative example." label to the worked example.
- Expert check: licensing line for workspace Git integration (Fabric capacity, Premium capacity also works) confirmed against the Fabric Git prerequisites include file; consistent with fabric-git-integration-pbip.
- Content: no factual changes needed; the article stays on the single-author and small-team Desktop workflow and links the Fabric unit for workspace sync, pull requests and pipelines.
- Keyword cannibalization (open, other file): fabric-git-integration-pbip lists "PBIP Git", "Power BI project", "TMDL" and "PBIR" as secondary keywords; suggest leaving those to this unit.
- Checked: short answer answers the main keyword before the first H2; meta title and description lengths; keyword in H1, intro and H2s; FAQ phrased as real searches; course page linked 2 times; previous and next unit links correct per artikel-slugs.txt; no em dashes, exam codes, certification names or YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,298.
