---
title: "What Is Azure Machine Learning? A Beginner's Guide"
summary: "Azure Machine Learning is Microsoft's cloud service to train, deploy and operate ML models. Workspace, compute, endpoints and costs explained for beginners."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [azure-machine-learning, machine-learning, automated-machine-learning, mlops, foundry-model-catalog]
video: quRGU0iXgfY
video_title: "Azure Machine Learning for Beginners: The Complete Guide"
video_date: 2026-12-03
keypoints:
  - "Azure Machine Learning is a cloud service that accelerates and manages the machine learning project lifecycle, from training to deployment and MLOps."
  - "The workspace is the top-level resource and keeps a history of all training runs with logs, metrics, output and a snapshot of the scripts."
  - "A new workspace uses a storage account, a container registry, a key vault and Application Insights, which Azure creates if you don't bring your own."
  - "A data asset works like a browser bookmark: it stores a reference and metadata, so the data stays where it is and isn't copied."
  - "Microsoft states there is no additional charge to use Azure Machine Learning; you pay for the compute and other Azure services you consume."
  - "Set a compute cluster's minimum nodes to 0 or use serverless compute, and enable idle shutdown on compute instances, to avoid paying for idle machines."
  - "Online endpoints return predictions in real time; batch endpoints run long asynchronous jobs over large amounts of data."
faq:
  - q: "Do I need to know Python to use Azure Machine Learning?"
    a: "No. The designer lets you build pipelines by dragging datasets and components onto a canvas, and automated ML runs from the studio UI. Python helps once you need full control, because notebooks, the Python SDK v2 and the CLI v2 expose everything the platform can do."
  - q: "Is Azure Machine Learning the same as Microsoft Foundry?"
    a: "No. Both let you work with large language models, but Microsoft points to Foundry for the generative AI development experience. Azure Machine Learning focuses on training, deploying and operating your own machine learning models. You can use both side by side."
  - q: "What still costs money after I delete a workspace?"
    a: "According to Microsoft, the container registry, Blob Storage account, key vault and Application Insights created with the workspace keep running and keep accruing costs. Delete them as well, for example with the SDK option delete_dependent_resources set to true."
  - q: "Does a stopped compute instance still cost anything?"
    a: "Yes, a little. Stopping a compute instance stops billing for compute hours, but Microsoft notes you still pay for the disk, the public IP and the standard load balancer. Delete instances you no longer need."
  - q: "Should I still use prompt flow in Azure Machine Learning?"
    a: "Not for new work. Microsoft retires prompt flow in Azure Machine Learning and Foundry on April 20, 2027, and recommends migrating to Microsoft Agent Framework before that date."
---

Azure Machine Learning is a cloud service from Microsoft that accelerates and manages the whole machine learning lifecycle: you store data, train models on rented compute, deploy them as endpoints and keep them healthy with MLOps. The service itself has no additional charge. You pay for the compute and the Azure services your project uses.

Machine learning means a program learns patterns from examples instead of following rules a developer wrote. Every project needs three things: examples to learn from, a clear question, and compute to do the math. Azure Machine Learning provides the place for the data and the compute. The question comes from you.

## What is Azure Machine Learning used for?

Azure Machine Learning is used to build, deploy and operate predictive models at team scale. Microsoft describes it as a service that data scientists, ML professionals and engineers use "to train and deploy models and manage machine learning operations (MLOps)."

You can train a model from scratch or bring one built with open-source frameworks. Supported are PyTorch, TensorFlow, scikit-learn, XGBoost and LightGBM in Python, plus R and .NET. You work through the Azure Machine Learning studio (a website at ml.azure.com), the Python SDK v2, the Azure CLI v2 or REST APIs. They all point at the same workspace.

Typical questions it answers:

- Classification: is this transaction fraud or normal?
- Regression: what will this car sell for, given mileage and safety rating?
- Forecasting: how much stock or revenue will we need next month?
- Computer vision and text: sort images, classify messages, extract names.

## What are the core parts of Azure Machine Learning?

The core parts are the workspace, data, compute, the way you build the model, and endpoints.

| Component | What it is | Beginner tip |
|---|---|---|
| Workspace | Top-level resource and project home; keeps run history, logs, metrics and script snapshots | Create one workspace per project for clear cost reporting |
| Datastore | A reference to an existing Azure storage account | Keeps credentials out of your scripts |
| Data asset | A named "bookmark" to data, stored as reference plus metadata | No copy is made, so no extra storage cost |
| Compute instance | A single cloud workstation for notebooks and code | Enable idle shutdown |
| Compute cluster | Nodes that autoscale each time you submit a job | Set minimum nodes to 0 |
| Serverless compute | Compute that Azure Machine Learning manages for you | Nothing to create or switch off |
| Endpoint | A stable URL with authentication that returns predictions | Online for real time, batch for large jobs |

### What does the Azure Machine Learning workspace contain?

The workspace contains your jobs, data assets, models, environments and endpoints. Microsoft calls it "the top-level resource for Azure Machine Learning". It records every training run with logs, metrics, output, lineage metadata and a snapshot of your scripts, so "which code produced this model?" becomes a lookup.

A workspace relies on four Azure resources. If you don't bring them, Azure Machine Learning creates them: a storage account for artifacts such as job logs, a container registry for custom environments (provisioned once you build a custom image), a [key vault](https://www.m365.fm/entity/azure-key-vault/) for secrets, and Application Insights for monitoring inference endpoints. You can create the workspace in the studio, the Azure portal, the VS Code extension, or through Bicep, Terraform, the CLI or the SDK.

### Which compute should a beginner pick?

Start with a compute instance for notebooks and serverless compute for training jobs. A compute instance is one VM you work on. A compute cluster scales out each time you submit a job. Serverless compute hands the whole compute lifecycle to Azure Machine Learning, and Microsoft suggests it as the alternative to creating a cluster.

## How do you build a model in Azure Machine Learning?

You build a model through one of three paths: code in notebooks, the no-code designer, or automated ML. You can switch between them in the same workspace.

- **Notebooks and SDK:** full control in Python, for people who write code.
- **Designer:** drag datasets and components into a pipeline and train without code.
- **Automated ML (AutoML):** you pick the data and the target, and Azure Machine Learning "creates many pipelines in parallel that try different algorithms and parameters for you." AutoML handles classification, regression, forecasting, computer vision and NLP.

The studio also has a model catalog with hundreds of models from providers such as Azure OpenAI, Meta, Mistral, Cohere, NVIDIA and Hugging Face.

My rule of thumb: run AutoML first, even if you plan to write code later. It gives you a baseline model and metric in one run, and your custom work then has a number to beat. AutoML doesn't fix bad data, though.

## How do you deploy a model in Azure Machine Learning?

You deploy a model to an endpoint, a stable and durable URL that accepts input and returns predictions. Behind each endpoint sit one or more deployments, the resources that actually run the model.

An **online endpoint** answers synchronously with low latency, which suits apps that need an answer now. A **batch endpoint** starts a batch job for long-running asynchronous scoring, such as a nightly run over a full table. Online endpoints can split traffic between deployments and mirror traffic, so you can send a small share of requests to a new model version before switching everyone over.

## How much does Azure Machine Learning cost?

Azure Machine Learning has no additional charge; Microsoft's product page states "There's no additional charge to use Azure Machine Learning." You pay for the compute used for training and inference and for other services such as Blob Storage, Key Vault, Container Registry and Azure Monitor.

Three cost traps catch most beginners:

1. **Idle compute.** A compute instance stays on until you stop it. Enable idle shutdown or a start/stop schedule.
2. **Stopped is not free.** A stopped instance still bills disk, public IP and the standard load balancer.
3. **Leftovers after deletion.** Deleting the workspace leaves the storage account, registry, key vault and Application Insights running.

My recommendation: create a budget with alerts on the resource group before your first training run. It catches the forgotten GPU instance.

## How do you get started with Azure Machine Learning?

You get started by creating a workspace, a compute instance and a first AutoML run. A practical order for beginners:

1. **Set a budget.** Create a budget with alerts on the resource group before anything runs.
2. **Create a workspace.** Use the studio at ml.azure.com or the Azure portal. Azure creates the storage account, key vault and Application Insights if you don't bring your own.
3. **Register your data.** Create a tabular data asset that includes the column you want to predict. If the files already sit in Azure storage, the asset only points to them; local files are uploaded to the workspace's default blob storage.
4. **Add compute.** Create a compute instance with idle shutdown for notebooks, and use serverless compute for training jobs.
5. **Train a baseline.** Run automated ML on your data and target column to get a first model and metric.
6. **Deploy and test.** Deploy the best model to an online endpoint, or to a batch endpoint for large scoring jobs.
7. **Clean up.** Stop or delete the compute instance. When the project ends, delete the workspace together with its dependent resources, for example with `delete_dependent_resources=True` in the SDK.

## How does MLOps keep a model working?

MLOps keeps a model accurate after launch by making retraining repeatable and every model traceable. Microsoft describes MLOps as "based on DevOps principles and practices" such as continuous integration and delivery. Data changes, and models drift.

Azure Machine Learning supports scheduled pipelines, Azure Event Grid triggers, Git and MLflow integration, CI/CD with GitHub Actions or Azure DevOps, and lineage tracking back to code and environment. For the broader practice, see [MLOps](https://www.m365.fm/entity/mlops/).

## What is the difference between Azure Machine Learning and Microsoft Foundry?

Azure Machine Learning is for training and operating your own predictive models; Microsoft Foundry is Microsoft's recommended home for generative AI development. Use Azure Machine Learning to train and operate your own predictive models on your data. Use Microsoft Foundry for generative AI apps and agents; see [building a first agent in the Foundry portal](https://www.m365.fm/community/u/mirko-p/blog/microsoft-foundry-portal-first-agent-step-by-step/). If your data lives in [Microsoft Fabric](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/), check Fabric's own notebooks before adding a separate workspace. Avoid prompt flow for new projects: it retires on April 20, 2027.

## Sources

- https://learn.microsoft.com/en-us/azure/machine-learning/overview-what-is-azure-machine-learning
- https://learn.microsoft.com/en-us/azure/machine-learning/concept-workspace
- https://learn.microsoft.com/en-us/azure/machine-learning/concept-compute-target
- https://learn.microsoft.com/en-us/azure/machine-learning/concept-data
- https://learn.microsoft.com/en-us/azure/machine-learning/concept-automated-ml
- https://learn.microsoft.com/en-us/azure/machine-learning/concept-endpoints
- https://learn.microsoft.com/en-us/azure/machine-learning/concept-plan-manage-cost
- https://learn.microsoft.com/en-us/azure/machine-learning/concept-model-management-and-deployment
- https://azure.microsoft.com/en-us/products/machine-learning
