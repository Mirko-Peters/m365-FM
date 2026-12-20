---
title: "Semantic Link Forecasting: Forecast Power BI Data in Fabric"
summary: "Semantic link forecasting: pull Power BI measures into a Fabric notebook with SemPy, train and test a model, and store results so Copilot reads them."
status: approved
publish: true
author: mirko-p
date: 2026-12-21
render: v2
topics: [semantic-link, semantic-model, fabric-notebooks, copilot-in-power-bi, sales-forecasting, semantic-link-labs]
video: IOXOp2bA08U
video_title: "Why Microsoft 365 Copilot Fails at Business Predictions"
video_date: 2026-12-12
keypoints:
  - "Semantic link connects Power BI semantic models to Data Science in Microsoft Fabric and is supported only in Microsoft Fabric."
  - "SemPy, the Python library behind semantic link, is in the default Fabric runtime from Runtime 1.2 (Spark 3.4) onward."
  - "fabric.evaluate_measure computes an existing Power BI measure from a notebook, grouped by the columns you pass, and does not need XMLA read-only."
  - "fabric.read_table and fabric.evaluate_dax use the XMLA endpoint, so XMLA read-only must be enabled for them."
  - "A FabricDataFrame can be written to the attached lakehouse with to_lakehouse_table, so forecasts land next to the actuals."
  - "Microsoft's Fabric sales forecasting sample trains a SARIMAX model in a notebook and evaluates it with MAPE."
  - "Prep data for AI in Power BI gives Copilot AI data schemas, verified answers and AI instructions, but Microsoft states AI output stays nondeterministic."
faq:
  - q: "Can Copilot in Power BI produce a forecast on its own?"
    a: "It can describe trends and write text that sounds like a forecast, but it does not train or validate a statistical model on your history. Treat any number it invents for a future period as a guess. Let it read forecast values that a notebook has already calculated and stored."
  - q: "Do I need Python skills to use semantic link?"
    a: "Basic Python and pandas are enough for listing models, evaluating measures and writing a table. The Spark native connector also lets you query semantic models with Spark SQL, R or Scala. The forecasting model itself is where real data science skills matter."
  - q: "Does evaluate_measure respect row-level security?"
    a: "Microsoft Learn does not document row-level security behavior for these notebook reads. Test with a restricted account before you train on the output, and do not assume the notebook sees the same rows as a report viewer."
  - q: "What does semantic link cost to run?"
    a: "It runs on your Fabric capacity. Microsoft states that read_table, evaluate_dax and evaluate_measure requests are billed as interactive requests, and the amount of data you can pull is limited by the SKU's memory per query and the Spark driver size."
  - q: "Where should the forecast table live so Copilot can use it?"
    a: "Write it to a lakehouse table and add it to the semantic model, for example through a composite model, with clear names and descriptions. Then mark the forecast measures as forecasts in AI instructions so Copilot never mixes them up with actuals."
---

Semantic link forecasting is how you forecast from a Power BI semantic model in Microsoft Fabric: you pull governed measures into a Fabric notebook with SemPy, train and test a forecasting model on that history, and write the predictions to a lakehouse table. Copilot then reads and explains the stored forecast instead of inventing numbers from a prompt.

That split matters because a language model answering "what will Q2 revenue be?" is predicting text, not running a time series model. It does not know whether your revenue excludes returns or which fiscal calendar you use unless that logic is in the model, and even then it does not fit seasonality or report an error rate.

## What is semantic link in Microsoft Fabric?

[Semantic link](https://www.m365.fm/entity/semantic-link/) is a Fabric feature that connects Power BI semantic models to Data Science in Fabric. Per Microsoft, it is supported only in Microsoft Fabric.

It has two entry points:

- **SemPy**, the Python library (package `semantic-link`), for the pandas ecosystem. It is in the default runtime from Fabric Runtime 1.2 (Spark 3.4), so no install is needed there.
- **The Spark native connector**, which lets PySpark, Spark SQL, R and Scala query a semantic model as a catalog, for example ``SELECT * FROM pbi.`Sales Dataset`.Customer``.

SemPy returns a `FabricDataFrame`, a pandas DataFrame that also carries semantic information such as relationships, hierarchies and data categories. The notebook reuses the "Revenue" definition your reports already use instead of rebuilding it in SQL.

## How do you build a forecast from a Power BI semantic model with semantic link?

Read the measure, train and test the model in a notebook, then publish the result as a table the semantic model can use.

### What do you need before you start?

- **Microsoft Fabric.** Semantic link is supported only there.
- **A Fabric notebook on Runtime 1.2 or later**, where SemPy is preinstalled.
- **An attached lakehouse** for `to_lakehouse_table` to write to.
- **XMLA read-only**, but only if you use `read_table` or `evaluate_dax`. `evaluate_measure` works without it.

### Steps to build the forecast

1. **Find the model and the measure.** `fabric.list_datasets()` and `fabric.list_measures("<model>", workspace="<workspace>")` show what exists. SemPy looks in the attached lakehouse's workspace, otherwise the notebook's workspace, so pass `workspace` when the model lives elsewhere.
2. **Pull history through the measure.** `fabric.evaluate_measure("<model>", "Total Revenue", ["Calendar[Date]", "'Product'[Category]"])` returns the measure grouped by those columns. Add `filters={"State[Region]": ["East", "Central"]}` to narrow it.
3. **Train and validate a forecasting model.** Microsoft's sales forecasting sample for Fabric uses SARIMAX from `statsmodels`, picks parameters by lowest AIC and reports MAPE on held-out data.
4. **Track it.** The same sample logs and registers the model with MLflow, so you can see which parameters produced which error.
5. **Write the result back.** `FabricDataFrame.to_lakehouse_table("ForecastTable")` writes to the attached lakehouse; the table can then be added to a composite model next to the actuals.

My rule: never publish a forecast table without its error metric and run date in the same table.

### Which SemPy function should you use for training data?

Use `evaluate_measure` when the business logic sits in a measure, and `read_table` only for raw columns.

| Function | What it returns | Needs XMLA read-only | Use it for |
|---|---|---|---|
| `fabric.evaluate_measure` | An existing measure, grouped and filtered by columns you pass | No | Training history that must match report numbers |
| `fabric.evaluate_dax` | The result of any DAX query you write | Yes | Custom shapes, such as a monthly series with several measures |
| `fabric.read_table` | A whole table from the model | Yes | Raw attributes for features, such as product or customer data |
| `FabricDataFrame.add_measure` | Adds measure values to a DataFrame you already have | Not stated | Enriching feature tables with governed KPIs |
| Spark native connector | Tables and the `_Metrics` table via Spark SQL, R, Scala | Not stated | Large reads inside Spark jobs |

Note: `evaluate_dax` does not refresh the model, and `add_measure` silently ignores column names it can't resolve. Check row counts after every pull.

## What limits apply to semantic link reads?

Reads are bounded by your capacity: the data you can retrieve is limited by the SKU's maximum memory per query and the Spark driver node size. Microsoft says requests from `read_table`, `evaluate_dax` and `evaluate_measure` are billed as interactive requests; `read_table` and `evaluate_dax` also run at low priority.

For forecasting this rarely hurts, because you aggregate to day, week or month before training. For line-level feature data, read the lakehouse directly and use the semantic model only for measures.

### Does row-level security apply when a notebook reads a semantic model?

Don't assume it. The Microsoft Learn pages for these SemPy functions do not document how row-level security applies to notebook reads. Test with an account restricted to one role and compare row counts before you train on the output or share forecasts built from it. For common RLS mistakes, see [Power BI RLS not working: causes and fixes](https://www.m365.fm/community/u/mirko-p/blog/power-bi-rls-not-working-causes-fixes/).

## How do you get Copilot to use the forecast instead of guessing?

Copilot should read and explain the stored forecast, not generate one. **Prep data for AI** in Power BI gives Copilot three kinds of context: AI data schemas, verified answers and AI instructions. In the service you open the semantic model and select **Prep data for AI** on the ribbon; in Desktop it is on the Home ribbon.

What I put in place for forecast tables:

- **AI instructions** that say which measures are forecasts, which are actuals and which fiscal calendar applies.
- **A verified answer** for the standard "forecast vs actual" visual, so the most common question gets a reviewed result.
- **An AI data schema** that hides staging columns and model internals from Copilot.

Power BI Q&A must be enabled on the semantic model for these features, and Microsoft warns that AI output stays nondeterministic even with them. If you also expose the model through a Fabric data agent, the same naming discipline applies; see [why a Fabric data agent gives wrong answers](https://www.m365.fm/community/u/mirko-p/blog/fabric-data-agent-wrong-answers-fix/).

## Can Copilot forecast on its own, or do you need a model?

| Question type | Copilot over a prepared model | Notebook model via semantic link |
|---|---|---|
| "What was revenue last quarter by region?" | Yes | Not needed |
| "Why did margin drop in March?" | Yes, as a starting point | Optional, for driver analysis |
| "What will revenue be next quarter?" | Only to read a stored forecast | Required |
| "Which customers are likely to churn?" | No | Required, with a scored table |

My recommendation: start with one measure that the finance team already trusts, build one monthly forecast with a published MAPE, and only then let Copilot answer forecast questions. If you run many models, [Semantic Link Labs](https://www.m365.fm/entity/semantic-link-labs/) is worth a look for scripting model maintenance at scale.

## Sources

- [What is semantic link? (Microsoft Learn)](https://learn.microsoft.com/fabric/data-science/semantic-link-overview)
- [Read from semantic models and write data consumable by Power BI using Python (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-science/read-write-power-bi)
- [Power BI connectivity with semantic link and Microsoft Fabric (Microsoft Learn)](https://learn.microsoft.com/fabric/data-science/semantic-link-power-bi)
- [Develop, evaluate, and score a forecasting model for superstore sales (Microsoft Learn)](https://learn.microsoft.com/en-ca/Fabric/data-science/sales-forecasting)
- [Prepare your data for AI in Power BI (Microsoft Learn)](https://learn.microsoft.com/power-bi/create-reports/copilot-prepare-data-ai)
