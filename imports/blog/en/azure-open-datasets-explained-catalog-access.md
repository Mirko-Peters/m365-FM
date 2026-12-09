---
title: "Azure Open Datasets Explained: Catalog, Access and Limits"
summary: "Azure Open Datasets is a curated set of public datasets hosted on Azure, mostly as Parquet. What the catalog holds today, how to load it and what to watch for."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [azure-open-datasets, azure-machine-learning, apache-parquet, azure-blob-storage, azure-databricks, machine-learning]
video: qwjTfey_lCA
video_title: "Azure Open Datasets Simply Explained"
video_date: 2026-10-31
keypoints:
  - "Azure Open Datasets are curated public datasets that Microsoft copies to Azure, preprocesses and offers for machine learning workflows."
  - "The Microsoft Learn catalog lists 24 datasets in four groups: transportation, labor and economics, population and safety, and supplemental datasets."
  - "You don't need an Azure account to use Open Datasets. Microsoft says you can access them from any Python environment, with or without Spark."
  - "The Public Holidays dataset covers 38 countries or regions from 1970 to 2099 and is stored as Parquet in the East US region."
  - "The documented Python package azureml-opendatasets is labeled preview, and its examples rely on Azure Machine Learning SDK v1, whose support ended on June 30, 2026."
  - "Microsoft provides Azure Open Datasets on an as-is basis, and each dataset keeps the license terms of its original source."
faq:
  - q: "Is the NOAA weather dataset still part of Azure Open Datasets?"
    a: "The overview page still uses NOAA as an example of how Microsoft pulls source data at regular intervals. The current catalog page, however, does not list a weather dataset among its 24 entries. Check the catalog before you build a project around a dataset an older tutorial mentions."
  - q: "Can I use Azure Open Datasets for commercial projects?"
    a: "It depends on the dataset. Microsoft states that each dataset is provided under the original terms Microsoft received with the source data, and the Public Holidays dataset, for example, uses Creative Commons Attribution-ShareAlike 3.0. Read the license section on each dataset page before you ship a product on it."
  - q: "How often is the data refreshed?"
    a: "The overview says data is pulled from the sources at regular intervals, but individual pages differ. The Public Holidays page describes its data as a snapshot, and the yellow taxi page covers 2009 to 2025 without naming a refresh cycle. Treat each dataset as static unless its page states otherwise."
  - q: "Can I ask Microsoft to add a dataset?"
    a: "Yes. The overview page says you can request a dataset or contribute your own public dataset by emailing aod@microsoft.com. There is no published timeline for how requests are handled."
---

Azure Open Datasets is a catalog of curated public datasets that Microsoft copies to Azure and preprocesses, mostly stored as Parquet, so you can add real-world signals like holidays, taxi trips or labor statistics to analytics and machine learning work. According to Microsoft, you don't need an Azure account to use it. You can load the data from Python, Spark or SQL.

Microsoft does the sourcing and preprocessing once and hosts the result next to Azure compute. This guide covers what the catalog contains in December 2026, how you load the data, and the limits that older tutorials skip.

## What is Azure Open Datasets?

Azure Open Datasets is a set of public datasets that Microsoft hosts in Azure and preprocesses for machine learning. Microsoft describes them as curated public datasets you can add to scenario-specific features to make models more accurate.

Three properties define the service:

- **Curated and preprocessed.** Data is pulled from the sources at regular intervals, parsed into a structured format and enriched where useful.
- **Cohosted with compute.** The data is colocated with Azure cloud compute, which makes access and manipulation easier for jobs that run in Azure.
- **Open access.** Microsoft says you don't need an Azure account; you can access the datasets from any Python environment with or without Spark.

## What datasets are in the Azure Open Datasets catalog?

The current catalog on Microsoft Learn lists 24 datasets in four groups. It is smaller than many older blog posts and videos suggest.

| Category | Examples in the catalog | Typical use |
|---|---|---|
| Transportation | NYC TLC yellow, green and for-hire vehicle trips, TartanAir | Demand forecasting, geospatial analysis, Power BI practice |
| Labor and economics | US Labor Force Statistics, Consumer Price Index, Producer Price Index, local unemployment | Economic features for forecasting models |
| Population and safety | US population by county and ZIP Code, safety data for Boston, Chicago, NYC, San Francisco, Seattle | Demographic enrichment, hotspot maps |
| Supplemental and common | Diabetes, MNIST, OJ Sales Simulated, Microsoft News (MIND), Public Holidays, Russian open speech to text | Tutorials, benchmarks, holiday flags |

A few facts worth knowing from the dataset pages:

- **Public Holidays** covers 38 countries or regions with dates from 1970 to 2099. It is a small Parquet snapshot of about 500 KB in East US.
- **NYC yellow taxi** holds historical trips from 2009 to 2025, partitioned by year and month. The page cites about 1.5 billion rows (50 GB) as of 2018.
- **Diabetes** has 442 samples with 10 features, which Microsoft calls ideal for getting started with machine learning algorithms.

Check the catalog page before you start a project. NOAA weather, US census tables and the COVID-19 data lake appear in many tutorials, but they are not in the current list of 24.

## How do you access Azure Open Datasets?

You access Azure Open Datasets through the `azureml-opendatasets` Python package, through Azure Machine Learning studio, or by reading the Parquet files directly from Azure Blob Storage.

### Python package

Install with `pip install azureml-opendatasets`, import a class such as `PublicHolidays` or `NycTlcYellow`, pass a start and end date, and call `to_pandas_dataframe()`. On Azure Databricks or Azure Synapse Analytics, `to_spark_dataframe()` returns a Spark DataFrame instead. The code samples on the dataset pages label the package as preview.

### Azure Machine Learning studio

In your [Azure Machine Learning](https://www.m365.fm/entity/azure-machine-learning/) workspace, select **Data**, the **Data assets** tab, then **Create**. Pick **Tabular** as type, choose **From Azure Open Datasets**, select a dataset, filter it (for example by date range) and select **Create**. Datasets created this way are registered to the workspace automatically, and no data is downloaded until a job requests it.

### Direct file access

Dataset pages such as Public Holidays and NYC yellow taxi show the storage path in the `azureopendatastorage` account, for example `nyctlc/yellow/puYear=2018/puMonth=6/*.parquet`. Azure SQL Database can read these files with `OPENROWSET` and `FORMAT = 'PARQUET'`, and other Parquet-capable tools such as Spark can read the same files. If you are new to the format, the [Apache Parquet](https://www.m365.fm/entity/apache-parquet/) entity page explains why it suits analytics.

## Does the Azure Open Datasets SDK still work after SDK v1 end of support?

Existing code keeps running, but it now sits on an unsupported foundation. The documented examples use `azureml.core` and `TabularDataset`, which belong to Azure Machine Learning SDK v1.

Microsoft deprecated SDK v1 on March 31, 2025, and support ended on June 30, 2026. Microsoft says existing workflows continue to operate after that date but could be exposed to security risks or breaking changes. Some dataset classes also depend on `azureml-dataprep`, which supports only 64-bit Python and an old list of Linux distributions.

| Access path | Depends on SDK v1 | Good for |
|---|---|---|
| `azureml-opendatasets` package | Yes | Quick notebooks, following Microsoft samples |
| Azure Machine Learning studio data asset | Creates a v1-style tabular dataset | Click-through exploration in a workspace |
| Direct Parquet read (Spark, SQL, pandas) | No | New projects and production pipelines |

My rule of thumb: use the package to explore, then switch to direct Parquet reads for anything you plan to keep. That way a future change to the preview package does not break your pipeline.

## What does Azure Open Datasets cost, and where should compute run?

Microsoft hosts the data. What you run on it, such as notebooks, clusters, SQL queries or storage you copy data into, is billed under the normal rules of each Azure service, so check the official pricing pages for your setup.

Location matters. The Public Holidays and NYC taxi pages state that the data is stored in East US and recommend placing compute in East US for affinity. Keeping your Azure Databricks cluster, Microsoft Fabric capacity or VM in the same region shortens read times and avoids moving data across regions.

If you copy a dataset into your own lakehouse, you also take on its upkeep. The [Fabric lakehouse Delta maintenance guide](https://www.m365.fm/community/u/mirko-p/blog/fabric-lakehouse-delta-schema-evolution-compaction-vacuum/) covers compaction and vacuum for tables you build from imported files.

## What are the limits and licensing rules?

Microsoft provides Azure Open Datasets on an "as is" basis and disclaims warranties for their use. Each dataset is provided under the terms Microsoft received with the source data, so licenses vary. The Public Holidays data uses Creative Commons Attribution-ShareAlike 3.0, and the TLC states it makes no representations about the accuracy of the taxi data.

Data quality still needs a check. The yellow taxi preview on Learn shows sample rows with timestamps in the 2080s, and the column list contains `vendorID` twice with different types. Validate dates and types before you train on it.

My recommendation: treat Open Datasets as a fast starting point, not as a governed source of truth. Record which dataset, path and date range you used, so others can reproduce your results. If you are preparing for an Azure AI exam, the [AI-901 study plan](https://www.m365.fm/community/u/mirko-p/blog/ai-901-azure-ai-fundamentals-study-plan/) shows where data preparation fits into the bigger picture.

## Sources

- [What are Azure Open Datasets and how can you use them?](https://learn.microsoft.com/en-us/azure/open-datasets/overview-what-are-open-datasets)
- [Azure Open Datasets catalog](https://learn.microsoft.com/en-us/azure/open-datasets/dataset-catalog)
- [Public Holidays dataset](https://learn.microsoft.com/en-us/azure/open-datasets/dataset-public-holidays)
- [NYC Taxi & Limousine Commission yellow taxi trip records](https://learn.microsoft.com/en-us/azure/open-datasets/dataset-taxi-yellow)
- [Diabetes dataset](https://learn.microsoft.com/en-us/azure/open-datasets/dataset-diabetes)
- [Create datasets with Azure Open Datasets](https://learn.microsoft.com/en-us/azure/open-datasets/how-to-create-azure-machine-learning-dataset-from-open-dataset)
- [Azure Machine Learning SDK v1 end of support](https://learn.microsoft.com/en-us/azure/machine-learning/v1/introduction)
