---
title: "Train an ML Model in Microsoft Fabric on Lakehouse Data"
summary: "Train an ML model in Microsoft Fabric: read lakehouse Delta tables in a notebook, track runs with MLflow, register the model and score with PREDICT."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [fabric-notebooks, fabric-lakehouse, machine-learning, apache-spark, mlops]
video: RftSe9exzDc
video_title: "Microsoft Fabric Notebooks for AI Model Training How to Train on Lakehouse Data Without CSV Chaos"
video_date: 2026-10-30
keypoints:
  - "A Fabric notebook reads lakehouse tables directly, for example spark.read.format(\"delta\").load(\"Tables/<table>\"), so no CSV export is needed."
  - "Fabric calls mlflow.autolog() when a Data Science notebook opens, so parameters, metrics and models are tracked without extra code."
  - "Autologging defaults to exclusive=True. Set mlflow.autolog(exclusive=False) to add your own parameters and metrics to the same run."
  - "SparkML/MLlib run distributed on Spark and SynapseML builds scalable pipelines on top of them; scikit-learn is single-node. The Fabric runtime includes scikit-learn, XGBoost, PyTorch and TensorFlow."
  - "PREDICT batch scoring requires models saved in MLflow format with a signature and doesn't support multi-tensor inputs or outputs."
  - "My rule of thumb: aggregate in Spark first and convert to pandas only when the feature table fits comfortably in the driver's memory."
faq:
  - q: "Do I have to copy lakehouse data into the notebook before training?"
    a: "No. Attach the lakehouse to the notebook and read its Delta tables with Spark. Microsoft's churn tutorial loads a table with spark.read.format(\"delta\").load(\"Tables/df_clean\") and only then converts it to pandas. Writing results back works the same way with the Delta format."
  - q: "How do I turn off MLflow autologging in Fabric?"
    a: "For one notebook session, call mlflow.autolog(disable=True). For the whole workspace, open Workspace settings, expand Data Engineering/Science, select Spark settings and switch off Automatically track machine learning experiments and models on the Automatic log tab. Without autologging you log parameters and metrics yourself."
  - q: "Can I train deep learning models in a Fabric notebook?"
    a: "Yes. PyTorch and TensorFlow are part of the Fabric runtime. Microsoft notes you can set the number of executors on your pool to zero to build single-machine models, which doesn't use Spark but is a simple, cost-effective setup."
  - q: "Where do I see the metrics of past training runs?"
    a: "Open the experiment item in your workspace and use the Run list view. You can choose columns, filter by status and select several runs to compare metrics in a chart. In code, mlflow.search_runs returns the runs of one or more experiments."
  - q: "Do I need Azure Machine Learning to register a model?"
    a: "Not for Fabric scoring. A run can be saved with Save as a ML model in the experiment, or registered in code with registered_model_name. The registered ML model item is what PREDICT and the scoring wizard use."
---

To train an ML model in Microsoft Fabric, attach your lakehouse to a notebook, read the Delta tables with Spark, train with scikit-learn, LightGBM, SparkML or SynapseML, and let MLflow autologging record every run in an experiment. You then register the best run as an ML model and score new data with PREDICT, without exporting a single CSV.

The usual alternative is an extract to CSV, a laptop and a kernel that dies at 80% of the data. This guide covers the training workflow itself: where the data comes from, which library fits which data size, how runs are tracked and how to watch long jobs. Notebook basics such as creating, sharing and identities are in a separate guide.

## How do you train an ML model in Microsoft Fabric step by step?

You need a Fabric workspace, a lakehouse with your data and a notebook attached to it. Microsoft's churn tutorial follows this sequence:

1. **Attach the lakehouse** that holds your training data to the notebook.
2. **Read the table** with Spark: `spark.read.format("delta").load("Tables/df_clean")`.
3. **Split the data**. The tutorial uses 60/20/20 for train, validation and test, and saves the test set back to a Delta table for later scoring.
4. **Set an experiment** with `mlflow.set_experiment("<name>")`. If it doesn't exist, Fabric creates it.
5. **Train inside `mlflow.start_run()`**. The tutorial trains two random forests and a LightGBM model.
6. **Register the model** with `registered_model_name`, or select **Save as a ML model** on a finished run.
7. **Score** new data with PREDICT and write the predictions to the lakehouse.

A minimal training cell looks like this. It uses only the calls named above. The training code itself depends on your library:

```python
import mlflow

df = spark.read.format("delta").load("Tables/df_clean")   # lakehouse table, no CSV
mlflow.set_experiment("churn-experiment")                  # created if it doesn't exist
mlflow.autolog(exclusive=False)                            # allow your own params and metrics

with mlflow.start_run():
    # aggregate in Spark, convert the finished feature table with .toPandas(), then train
    mlflow.log_param("split", "60/20/20")
    # mlflow.log_metric("<metric>", value) for anything autologging doesn't capture
```

Libraries you add with `%pip install` last only for the session and restart the kernel, so run them in the first cell. For libraries the whole team needs, Microsoft recommends a Fabric environment instead.

## Why read lakehouse tables instead of exporting CSV files?

Because the extract is out of date the day after you make it. A Fabric notebook reads the same Delta tables that pipelines and dataflows keep current, so every retraining run starts from the latest data and the same column definitions.

| Aspect | CSV extract on a laptop | Fabric notebook on the lakehouse |
|---|---|---|
| Freshness | Frozen at export time | Current Delta table on every run |
| Size limit | Local RAM and disk | Spark pool; pandas only for the final feature set |
| Schema | Each team's own copy | One table definition |
| Run history | Folders and file names | MLflow experiment with parameters and metrics |
| Scoring | Manual export of results | PREDICT writes back to a lakehouse table |

My rule of thumb: do joins, filters and aggregations in Spark first, and call `.toPandas()` only on the finished feature table. The churn tutorial converts early because its table is small; with hundreds of millions of rows that habit moves the memory problem from your laptop to the Spark driver.

If your source tables grow wide over time, keep their structure healthy with the practices in [Fabric lakehouse Delta schema evolution, compaction and vacuum](https://www.m365.fm/community/u/mirko-p/blog/fabric-lakehouse-delta-schema-evolution-compaction-vacuum/).

## Which library should you use for large training data?

Use Spark-based libraries when the data must stay distributed, and single-node libraries once the feature set is small. Microsoft Learn describes the main options this way (the LightGBM row comes from the churn tutorial):

| Library | Runs | Good for |
|---|---|---|
| SparkML (DataFrame API) / MLlib | Distributed | ML pipelines on large Spark DataFrames |
| SynapseML | Spark-based, layer above SparkML | Scalable ML pipelines on large datasets |
| scikit-learn | Single node | Classical supervised and unsupervised algorithms |
| LightGBM, XGBoost | Single node in the churn tutorial (LightGBM on pandas) | Gradient-boosted trees on tabular data |
| PyTorch, TensorFlow | Single machine | Deep learning; pool executors can be set to zero |

Learn lists scikit-learn, XGBoost, PyTorch and TensorFlow as part of the Fabric runtime for Apache Spark. For a first churn or propensity model, gradient-boosted trees on a well-built feature table are usually enough.

Spend your effort on better features, not on more columns. High-cardinality IDs and raw SKUs blow up one-hot encoding. Customer-level aggregates, ratios and rolling windows built in Spark usually carry more signal in far fewer columns.

## How does MLflow track training runs in Fabric?

When you open a Data Science notebook, Fabric calls `mlflow.autolog()` for you. Input parameters, metrics such as accuracy, loss and F1, and the model itself are logged to the active experiment. Autologging covers frameworks including TensorFlow, PyTorch, scikit-learn and XGBoost.

The default is `exclusive=True`. To add your own parameters or metrics to the same run, call `mlflow.autolog(exclusive=False)` and use `mlflow.log_param` and `mlflow.log_metric`. To switch tracking off for one session, use `mlflow.autolog(disable=True)`; for the whole workspace, change **Automatic log** under **Workspace settings > Data Engineering/Science > Spark settings**.

An **experiment** is the unit that groups related runs; a **run** is one execution of model code. For each run, Fabric shows the source notebook, status, hyperparameters, metrics, output files and tags. In the **Run list** view you can customize columns, filter by status and compare several runs in a chart. Tag names starting with `synapseml`, `mlflow` or `trident` are not accepted.

## How do you monitor a long training job in a notebook?

Fabric shows a real-time progress bar for the Spark jobs of each cell, with job, stage and task progress. The **Resources** tab charts executor usage for the cell on Spark 3.4 and later, and contextual logs under the cell can be searched and filtered by errors and warnings.

The built-in Spark advisor flags Info, Warning and Error items per cell, including data skew. From the cell menu you can open the Spark application details or the Spark UI.

My rule of thumb: run the full pipeline on a small sample first. A column that loads as text instead of a number should fail in two minutes, not after eight hours of billed capacity. Check the advisor output before you scale up, and if several people train at once, read [how to prevent Fabric capacity throttling](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/).

## How do you score new data with the trained model?

Use PREDICT, which runs batch scoring from a notebook or from the ML model item page. In code, create an `MLFlowTransformer` with the model name and version and call `transform`, use Spark SQL, or wrap it as a PySpark UDF. Without code, select **Apply this version > Apply this model in wizard** on the model item.

PREDICT requires an MLflow-format model with its signature populated and supports CatBoost, Keras, LightGBM, ONNX, Prophet, PyTorch, scikit-learn, Spark, Statsmodels, TensorFlow and XGBoost. Models with multi-tensor inputs or outputs aren't supported. Write the scores to a lakehouse table and Power BI can report on them like any other [Microsoft Fabric](https://www.m365.fm/entity/fabric/) data.

## Sources

- https://learn.microsoft.com/fabric/data-science/tutorial-data-science-train-models
- https://learn.microsoft.com/fabric/data-science/model-training-overview
- https://learn.microsoft.com/fabric/data-science/mlflow-autologging
- https://learn.microsoft.com/fabric/data-science/machine-learning-experiment
- https://learn.microsoft.com/en-us/fabric/data-engineering/spark-monitor-debug
- https://learn.microsoft.com/fabric/data-science/model-scoring-predict
