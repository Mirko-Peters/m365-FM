---
title: "Bulk Rename Measures in Power BI with PBIP and TMDL"
summary: "Bulk rename measures in Power BI with TMDL view or PBIP files in VS Code: regex find and replace, descriptions, display folders and a Git rollback plan."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [tmdl, power-bi-project-pbip, power-bi-desktop, git, copilot-in-power-bi, vs-code]
video: rxmzmuy6HIg
video_title: "Clean Up 500+ Power BI Measures in Minutes (PBIP Tutorial)"
video_date: 2026-11-28
keypoints:
  - "Power BI Desktop renames measures one at a time in the UI. TMDL exposes the whole semantic model as text, so find and replace can rename many at once."
  - "TMDL view in Power BI Desktop is generally available and works with both PBIX and PBIP files. TMDL view on the web is in preview."
  - "To rename an object in TMDL view you must script its parent: renaming a measure means scripting its table."
  - "Microsoft Learn warns that renaming a field in TMDL view may break visuals in the report that use that field."
  - "Descriptions in TMDL are written with triple slashes (///) above the object, so you can document many measures in one editing pass."
  - "Copilot can draft a measure description from the DAX formula, one selected measure at a time, and needs a workspace with Fabric capacity."
  - "My rule of thumb: commit to Git before every bulk rename, so a broken report is one revert away."
faq:
  - q: "Do I have to convert my PBIX to PBIP to bulk rename measures?"
    a: "No. TMDL view in Power BI Desktop works with both PBIX and PBIP files. You only need PBIP if you want to edit the TMDL files in VS Code or track every change in Git. You convert with File > Save as in Power BI Desktop, in both directions."
  - q: "Will renaming measures in TMDL update other DAX formulas that use them?"
    a: "Microsoft Learn does not say. Treat it as unknown and search the whole definition folder for the old name in square brackets before you apply. Every remaining hit is a formula you still have to fix by hand or in the same find and replace pass."
  - q: "Can Copilot write descriptions for all measures at once?"
    a: "The documented flow works on one selected measure in Model view with the Create with Copilot button. For hundreds of measures, write short descriptions directly in TMDL with triple slashes and use Copilot for the complex formulas where a plain-language summary saves the most time."
  - q: "What should I do if Power BI Desktop won't open the project after my edits?"
    a: "Microsoft Learn says external changes can cause errors or even stop Desktop from opening, and that you must fix the files before reopening. With Git, the fastest fix is to revert the last commit. Also check that edited files are saved as UTF-8 without BOM."
  - q: "Is renaming the only way to clean up a cluttered field list?"
    a: "No. The displayFolder property groups measures into folders without changing their names, which keeps every visual and formula intact. Many teams combine both: folders by domain first, then renames only for the names that are truly misleading."
---

To bulk rename measures in Power BI, script the table in TMDL view or open the PBIP semantic model folder in VS Code, then use find and replace with regular expressions across the text definition. Commit to Git first, apply the change, and check every report page, because Microsoft warns that renaming fields in TMDL can break visuals.

Power BI Desktop itself only renames one measure per click. With 20 measures that's fine. With 500 measures named `M1`, `Total 1` and `New Calc 2`, it's a week of dialog boxes, and the field list stays unusable while you work through it.

## Why can't you bulk rename measures in Power BI Desktop's UI?

Renaming in the Data pane or Model view works on one object at a time, which is why bulk cleanups stall there. The fix is to stop working in the UI and work in the model's text definition instead.

That text definition is TMDL, the Tabular Model Definition Language. TMDL describes tables, columns, measures, relationships and roles as readable text for models at compatibility level 1200 or higher. A measure is declared as `measure 'Sales Amount' = SUMX(...)`, and names with spaces, dots, equals signs, colons or quotes go in single quotes.

## Which method should you use: TMDL view or PBIP in VS Code?

Use TMDL view for a one-off cleanup inside Desktop. Use PBIP with VS Code and Git when the model is shared, large, or under change control.

| Criterion | TMDL view in Desktop | PBIP files in VS Code |
|---|---|---|
| File format | PBIX or PBIP | PBIP only |
| Status | Generally available in Desktop, preview on the web | External change reload is in preview |
| Scope of one edit | Objects you script into a tab | Every .tmdl file in the definition folder |
| Regex find and replace | Yes (Ctrl+F, Regular Expression option) | Yes, plus search across files |
| Version history | None by default | Full Git history and diffs |
| Rollback | Manual | Revert a commit |
| Best for | Up to a few tables | Hundreds of measures, team models |

My recommendation: if more than one person touches the model, go straight to PBIP and Git. The setup takes minutes and pays for itself the first time a rename goes wrong.

## How do you bulk rename measures with TMDL view?

TMDL view renames objects through their parent. Microsoft Learn states that renaming a column requires scripting the table, and the same applies to measures: you script the table that holds them.

1. Open **TMDL view** from the icon on the left side of Power BI Desktop.
2. Drag the table with your measures from the **Data** pane into the editor, or right-click it and select **Script TMDL**. Hold Ctrl to script several tables at once.
3. Press **Ctrl+F**, enable the **Regular Expression** option, enter your pattern and select **Replace All**. Learn's own example lowercases all column names with the find pattern `(^\s+column\s+)(.+)` and the replacement `$1\L$2`. For measures, don't just swap `column` for `measure`: the measure line also holds the DAX formula, so `(.+)` would lowercase the formula too. Capture only the name, for example `(^\s+measure\s+)('[^']+'|[^\s=]+)` with the same replacement.
4. Select **Apply**. TMDL view changes only the model metadata. It doesn't refresh data.
5. Click through every report page and check for broken visuals.

A typical prefix cleanup replaces an old abbreviation in every measure name of a table. Find `(^\s+measure\s+')Rev ` and replace with `$1Sales `, and `measure 'Rev Margin'` becomes `measure 'Sales Margin'`. Do it in small, readable patterns like this one, not in one clever expression nobody can review.

## How do you rename measures in PBIP files with VS Code and Git?

Save the report as a project with **File > Save as** and the Power BI project (.pbip) type. Desktop creates a `.Report` folder, a `.SemanticModel` folder and a `.pbip` file. If no `.gitignore` exists yet, it also creates one that excludes `cache.abf` and `localSettings.json`. With TMDL as the model format, the semantic model lives in a `definition` folder, with separate files for each table.

The workflow Microsoft documents:

1. Select **Save** in Power BI Desktop first. Desktop doesn't write its latest changes to the project files until you save.
2. Commit the current state to Git.
3. Open the PBIP folder in VS Code, go to the semantic model `definition` folder and run find and replace across the .tmdl files. Microsoft recommends the TMDL extension for VS Code.
4. Save the files. Desktop shows the **Apply external changes** banner. Select it to reload the model without reopening the project.
5. Review the model and report, then commit with a message that says what was renamed.

Two details from Learn matter for bulk edits: save edited files as UTF-8 without BOM, and enable `autocrlf` in Git because Desktop uses CRLF line endings. If the project has an `unappliedChanges.json`, apply those changes first, or Desktop discards your external expression edits. For the merge side of the same setup, see [PBIP merge conflicts with TMDL and PBIR](https://www.m365.fm/community/u/mirko-p/blog/power-bi-pbip-merge-conflicts-tmdl-pbir-git-workflow/).

## Will renaming measures break your Power BI reports?

It can. Microsoft Learn states that renaming a field in TMDL view may break visuals in the report that use that field. Learn doesn't say whether DAX formulas that reference the old name are updated for you.

My rule of thumb for every bulk rename:

- Search the whole `definition` folder for `[Old Name]` before applying. Each hit is a formula that may still point to the old name.
- Rename in batches of one table or one prefix, not all 500 measures in one commit.
- After applying, open every report page. A broken visual is the signal to revert, not to patch blindly.
- Keep reports that connect live to a published model in mind. They aren't in your project folder, so your search won't find them.

If you only want order in the field list, set the `displayFolder` property instead. Folders group measures without changing names, so nothing downstream breaks.

## How do you add measure descriptions in bulk?

Write them in TMDL. Descriptions use triple slashes directly above the object, with no blank line between the comment block and the `measure` keyword:

```
/// Net sales after returns, in company currency
measure 'Sales Revenue' = SUM(Sales[Net Amount])
```

Report authors see the name and description when they pick a measure, so this is the cheapest usability win after naming.

For complex formulas, Copilot can draft the text. In **Model view**, select a measure, select **Create with Copilot** under the **Description** box, review, then select **Keep it**. Learn lists the requirements: a workspace with Fabric capacity, and a measure in a valid state without errors. Copilot ignores comments and text in double quotes in the formula. More on what AI does and doesn't take over in modeling: [Will AI replace Power BI developers?](https://www.m365.fm/community/u/mirko-p/blog/will-ai-replace-power-bi-developers-dax-and-reports/)

## What is a good naming convention after the cleanup?

Name measures the way a business user searches: domain first, then what is measured, then the period, such as `Sales Revenue Monthly` or `Finance Operating Cost`. My recommendation: agree on the pattern before you rename, write it into the repository readme, and reject new measures in review that don't follow it. Otherwise the [TMDL](https://www.m365.fm/entity/tmdl/) cleanup becomes a yearly ritual.

## Sources

- https://learn.microsoft.com/power-bi/transform-model/desktop-tmdl-view
- https://learn.microsoft.com/analysis-services/tmdl/tmdl-overview
- https://learn.microsoft.com/power-bi/developer/projects/projects-overview
- https://learn.microsoft.com/power-bi/developer/projects/projects-dataset
- https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-external-editing
- https://learn.microsoft.com/power-bi/transform-model/desktop-measure-copilot-descriptions
