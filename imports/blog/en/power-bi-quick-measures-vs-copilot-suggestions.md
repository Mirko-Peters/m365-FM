---
title: "Power BI Quick Measures vs Copilot Suggestions: Which to Use"
summary: "Power BI quick measures vs Copilot suggestions: templates work in any Desktop file, Copilot writes DAX from plain English but needs Fabric capacity."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [power-bi-desktop, dax, copilot-in-power-bi, dax-time-intelligence, fabric-capacity]
video: cw0vpdqrmk4
video_title: "Stop Writing DAX: Use Quick Measure Suggestions in Power BI"
video_date: 2026-12-05
keypoints:
  - "Quick measures are templates: you pick a calculation, fill in fields, and Power BI writes the DAX measure for you."
  - "Quick measure suggestions are available in DAX query view, where Copilot turns a plain-English request into DAX."
  - "Copilot for DAX requires a workspace with Fabric capacity (F2 or higher, or a P SKU); the Azure OpenAI Service behind it is not available on trial SKUs."
  - "Time intelligence quick measures can't be created in DirectQuery mode."
  - "Copilot reads model metadata such as tables, columns and measures, not the rows of your tables."
  - "Measures written in DAX query view stay query-scoped until you add them with Update model."
faq:
  - q: "Are quick measures free to use in Power BI Desktop?"
    a: "Yes. Quick measures are part of Power BI Desktop and need no Copilot or Fabric capacity. You open them from the Fields pane with New quick measure. They only require a model you can modify."
  - q: "Why is Copilot grayed out in DAX query view?"
    a: "Usually a prerequisite is missing. Check that the preview feature DAX query view with Copilot is on, that you selected a workspace with Fabric capacity, and that your capacity's region is allowed. Outside the US and the EU data boundary, a Fabric admin must enable cross-geo processing first."
  - q: "Does Copilot send my sales data to Azure OpenAI when it writes DAX?"
    a: "Microsoft states that Copilot uses model metadata such as tables, columns and measures. In import mode it may use min and max to get sample values but cannot use other data in the tables. Column and table names can still reveal sensitive details, so review them before you use Copilot on a confidential model."
  - q: "Can I edit a measure after a quick measure created it?"
    a: "Yes. The generated DAX appears in the formula bar, and you can change it like any measure. Microsoft points out that this lets you see how a calculation is implemented in DAX, so you can read the formula and adapt it."
---

Power BI quick measures are ready-made templates: you pick a calculation such as a running total, assign fields, and Power BI writes the DAX measure. They work in any Power BI Desktop file at no extra cost. Copilot suggestions turn a plain-English sentence into DAX in DAX query view and require Fabric capacity.

The choice matters because a wrong measure looks exactly like a right one in a chart. This guide compares both, shows where each fails, and gives you a review routine for generated measures.

## What are quick measures in Power BI and how do you create one?

Quick measures are a gallery of ready-made calculations that generate DAX for you. In the **Fields** pane, select **...** next to a table or field and choose **New quick measure**, then choose a calculation under **Select a calculation**.

Microsoft groups the templates into six categories:

- **Aggregate per category:** average, variance, max, min, weighted average
- **Filters:** filtered value, difference and percentage difference from filtered value, sales from new customers
- **Time intelligence:** year-, quarter- and month-to-date totals, year-over-year, quarter-over-quarter and month-over-month change, rolling average
- **Totals:** running total, total for category with or without filters
- **Mathematical operations:** addition through division, percentage difference, correlation coefficient
- **Text:** star rating, concatenated list of values

The limits are documented. You need a model you can modify. Time intelligence quick measures can't be created in DirectQuery mode, and a custom date table must be marked as a date table. Quick measures use commas as argument separators, so they don't work correctly in Desktop languages that use commas as decimal separators.

## What are quick measure suggestions with Copilot?

Quick measure suggestions let you describe a measure in natural language and get DAX back. Microsoft offers this experience in **DAX query view**, where Fabric Copilot writes and explains DAX queries; measures you define there can be added to the model when you're ready. The older **Suggestions with Copilot** option shows as disabled in Power BI Desktop versions before October 2024.

To try it in Desktop, enable **DAX query view with Copilot** under **Options > Preview features**, select the **DAX query view** icon on the left, create a new query tab and press **Ctrl+I**. A prompt such as "year-over-year sales growth as a percentage" returns a DAX query. You run it with **F5**, then choose **Keep query** or **Discard**.

Measures in a `DEFINE MEASURE` block are query-scoped at first. They reach your model only when you select the CodeLens **Update model: Add new measure** or the **Update model with changes** button. This step is your checkpoint: nothing changes in the model until you approve it.

Copilot checks the syntax of what it generates and retries once automatically. If the retry is still invalid, it returns the query with the note "This query contains errors."

## Power BI quick measures vs Copilot suggestions: which should you use?

Use quick measures when the calculation matches a template. Use Copilot when your wording doesn't fit any template and your workspace has Fabric capacity.

| Criterion | Quick measures | Copilot suggestions in DAX query view |
|---|---|---|
| Input | Template plus field choices | Plain-English prompt |
| Licensing | Power BI Desktop, no capacity needed | Workspace with Fabric capacity (F2 or higher, or a P SKU); not on trial SKUs |
| Coverage | Fixed list of templates in six categories | Open-ended requests based on model metadata |
| Uses your names | Yes, the fields you pick | Yes, read from tables, columns and measures |
| Explanation | DAX visible in formula bar | Short written explanation, "show more" available |
| Adds to model | Immediately | Only via Update model |
| Known limits | No time intelligence in DirectQuery; comma locale | May be unavailable or use reduced metadata above limits such as 500 tables or 5,000 total measures; may not know recently added DAX functions |

My rule of thumb: if the measure is in the gallery, the template is faster, free, and predictable. Reach for Copilot when the business question is phrased in your own vocabulary, such as "customers who bought this year but not last year".

## What does Copilot need before it works?

Copilot for DAX needs a workspace with Fabric capacity. In Power BI Desktop, access to a Fabric Copilot capacity also works. Microsoft states that Copilot is enabled by default for tenants with paid Fabric capacities of F2 or higher, that an F2 or higher SKU or a P SKU is required, and that the Azure OpenAI Service behind it isn't available on trial SKUs.

Region is the second gate. The service runs in US datacenters and inside the EU data boundary. If your capacity sits elsewhere, Copilot stays disabled until a Fabric admin enables the tenant setting that allows data to be processed outside your capacity's geographic region. Copilot usage also consumes your Fabric capacity, and Microsoft warns that overconsumption can lead to throttling of your other Fabric operations.

For data protection, Copilot uses model metadata. In import mode it may read min and max values as samples but cannot use other table data. It also sends all text in the current query window, even if you selected only part of it. For the full Copilot setup in Power BI, see [Copilot in Power BI for DAX queries and report building](https://www.m365.fm/community/u/mirko-p/blog/copilot-in-power-bi-dax-queries-and-report-building/).

## Where do generated measures go wrong?

Generated measures go wrong where your business definition differs from the common pattern. Copilot works mainly from names and structure, so it can't know that "active customer" means something specific in your company, or that currency conversion must use one particular rate table.

Three patterns need extra care:

1. **Custom definitions.** Words like "active", "net" or "churned" get a generic interpretation.
2. **Multiple fact tables.** A request for net sales across a sales table and a returns table may use only one of them.
3. **Performance.** A correct measure can still be a slow one on a large model. Check it with Performance Analyzer before publishing.

For time intelligence, mark your date table as a date table; Microsoft requires this for time intelligence quick measures on custom date tables. For background on the patterns, see the [DAX time intelligence entity](https://www.m365.fm/entity/dax-time-intelligence/).

## How do you review a generated measure?

Treat every generated measure as a draft and review it in three steps:

- **Rename it** to match your naming convention before you add it to the model.
- **Read the explanation** or the DAX. Look for safe division with `DIVIDE`, which returns BLANK instead of an error when the denominator is 0.
- **Test the result** against a number you already trust, such as last month's finance total. If they differ, the measure is wrong, however clean it looks.

The bigger win isn't skipping DAX; it's learning it faster from worked examples on your own model. If measures and calculated columns still feel blurry, start with [What is DAX in Power BI?](https://www.m365.fm/community/u/mirko-p/blog/what-is-dax-power-bi-beginners-guide/) and [calculated column vs measure](https://www.m365.fm/community/u/mirko-p/blog/calculated-column-vs-measure-power-bi/).

## Sources

- https://learn.microsoft.com/en-us/power-bi/desktop-quick-measures
- https://learn.microsoft.com/en-us/power-bi/transform-model/quick-measure-suggestions
- https://learn.microsoft.com/en-us/dax/dax-copilot
- https://learn.microsoft.com/en-us/power-bi/transform-model/dax-query-copilot-create
- https://learn.microsoft.com/power-bi/transform-model/dax-query-view
- https://learn.microsoft.com/en-us/fabric/get-started/copilot-fabric-overview
- https://learn.microsoft.com/en-us/dax/divide-function-dax
