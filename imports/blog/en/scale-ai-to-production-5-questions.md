---
title: "Scale AI to Production: 5 Questions to Ask First"
summary: "Before you scale AI to production, answer five questions on scalability, hardware, data, model behavior and integration, with checks and warning signs."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [mlops, ai-factory, cloud-adoption-framework, azure-well-architected-framework, azure-machine-learning, microsoft-foundry]
video: JMEzMxztFPE
video_title: "5 Critical Questions Before Scaling Your AI to Production"
video_date: 2026-10-26
keypoints:
  - "Before you scale AI to production, test five areas: scalability, hardware, data intensity, model behavior and integration with existing systems."
  - "Microsoft's Well-Architected guidance describes AI workloads as non-deterministic: they combine code and data into models, so they need qualitative tests in release pipelines."
  - "AI workloads don't need a separate Azure landing zone architecture, but each workload should get its own workload landing zone and subscriptions."
  - "MLOps operationalizes model training and testing; GenAIOps is the subset for generative AI, focused on model selection, prompts, fine-tuning and RAG."
  - "Microsoft's planning guidance recommends adding 20-30% contingency time to initial AI estimates and planning for multiple development cycles."
  - "Rule of thumb: if a pilot still depends on manual deployment, ad-hoc permissions or a curated dataset, it is not ready to scale."
faq:
  - q: "How long does it take to move an AI pilot into production?"
    a: "Microsoft's Cloud Adoption Framework says Microsoft Copilots usually return value in days to weeks, while custom Azure AI and machine learning workloads need several weeks to months to reach production readiness. Use your proof of concept data to estimate timelines and add 20-30% contingency."
  - q: "Do I need GPUs to run AI in production?"
    a: "Not always. Managed platforms such as Microsoft Foundry and Copilots don't require you to manage the underlying compute. You plan GPU capacity yourself mainly when you train or host models on Azure infrastructure. Microsoft places small models on Virtual Machines at AI maturity level 3 and large models on Virtual Machines, AKS or Container Apps at level 4. Azure Container Apps with serverless GPUs is an option for inference without managing GPU virtual machines."
  - q: "Should we start with Azure Machine Learning or Microsoft Foundry?"
    a: "Microsoft's planning guidance points to Foundry for generative AI proofs of concept and Azure Machine Learning for classic machine learning. Pick the option with the least operational responsibility that still meets your requirements."
  - q: "What is model drift and why does it matter after go-live?"
    a: "Model drift means a model becomes stale because data or external conditions change, so its results become less relevant. Microsoft recommends automated monitoring, evaluation and retraining, plus a change process for adapting to drift."
  - q: "Who should own AI governance when several teams build AI?"
    a: "The Cloud Adoption Framework recommends a central function such as an AI Center of Excellence that defines Responsible AI requirements and common boundaries. Workload teams then build inside those boundaries instead of inventing their own rules."
---

To scale AI to production safely, answer five questions first: can the system scale under real load, does it need specialized hardware, can your data pipelines keep up, can your team manage changing model behavior, and does it integrate with existing systems and compliance rules. If any answer is unclear, the pilot needs engineering work before rollout.

In my experience, most pilots don't fail because the idea was bad. They fail because the demo ran on a curated dataset, one hand-picked instance and a few engineers who fixed things by hand. Production removes all three. This guide turns the five questions into concrete checks and maps them to Microsoft's own guidance for AI workloads on Azure.

## Why is scaling AI to production different from scaling a normal app?

AI workloads behave differently because their output is not fully predictable. Microsoft's Well-Architected Framework describes AI workloads as non-deterministic: they "combine code and data into models", which makes them adaptable but harder to test and operate.

A payroll application produces the same output for the same input every time. A model can become stale as data changes or produce a plausible but wrong answer. That is why Microsoft lists separate operational design areas for AI: workload operations, MLOps and GenAIOps, testing and evaluation, and Responsible AI. For the broader framework, see [what the Azure Well-Architected Framework covers](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-azure-well-architected-framework-five-pillars/).

## What are the 5 questions before you scale AI to production?

The five questions cover scalability, hardware, data intensity, model complexity and integration. Each one has a check you can run before you commit budget.

| Question | What to check | Warning sign |
|---|---|---|
| 1. Scalability | Can the system scale out under parallel production requests without rework? | Load tests never went past pilot user numbers |
| 2. Hardware | Does the workload need accelerators you must operate, or can a managed service carry it? | Planned GPU capacity sits idle while jobs wait for data |
| 3. Data intensity | Can pipelines deliver production volume and formats continuously? | The pilot only ever used one cleaned dataset |
| 4. Model complexity | Can the team version, evaluate and retrain models as behavior changes? | Models are deployed from notebooks by hand |
| 5. Integration | Does the solution fit identity, compliance and legacy interfaces? | Permissions were granted ad hoc "for the test" |

My rule of thumb: if you answer "yes, it needs special treatment" on three or more rows, plan the project as its own workload with its own landing zone, budget line and operations team, not as a feature of an existing app.

### Can your infrastructure handle production load?

Scalability means the system grows horizontally when thousands of requests arrive instead of a handful. Run load tests with realistic concurrency and latency targets before rollout. Also check regional limits early: Microsoft notes that service availability, model availability and capacity vary by Azure region, so confirm your target regions support the models you plan to use.

### Do you really need your own GPUs?

Only if you train or host models yourself. Microsoft's guidance is to approve the solution "with the least operational responsibility" and states that Azure infrastructure "shouldn't be the default approach for AI adoption." Managed platforms such as Microsoft Foundry don't require you to manage the underlying compute infrastructure. In Microsoft's planning guidance, training and running a small model on Virtual Machines is maturity level 3, and large models on Virtual Machines, AKS or Container Apps are level 4. Microsoft says organizations choosing Azure infrastructure must plan for greater technical expertise and ongoing operational responsibility. For inference on GPUs without managing GPU virtual machines, Microsoft points to Azure Container Apps with serverless GPU support.

My recommendation: if you do run accelerators, track idle time from day one. In my experience, idle GPUs waiting on slow pipelines are a typical symptom of a pilot that scaled too early.

### Is your data ready for production volume?

Data readiness means inventorying your data assets and evaluating their quality for each use case. Microsoft states that data quality "directly impacts AI model performance and determines which use cases you can implement successfully." Stress test the pipeline with real formats and real volume. If queues form or throughput collapses, fix the pipeline before you add compute.

### Can your team manage models that change?

This is where MLOps comes in. [MLOps](https://www.m365.fm/entity/mlops/) operationalizes machine learning workflows for training and testing. GenAIOps is its subset for generative AI, where the focus shifts to model selection, prompt engineering, fine-tuning or Retrieval Augmented Generation (RAG).

In Azure Machine Learning, model registration stores and versions models, and registering a model under an existing name increments the version number. Lineage records who published a model, why it changed and when it went to production. Online endpoints support controlled rollout, so you can route traffic between deployments for A/B testing.

### Will it integrate with your existing systems and compliance rules?

Integration covers identity, network boundaries, audit and legacy interfaces. A shortcut that passed in a proof of concept, such as a broad admin role, can easily become an audit finding in production. Microsoft recommends that automation code incorporate data lineage to support auditability, so you can show how decisions were made.

## Do you need a separate landing zone to scale AI to production?

No separate architecture, but a separate workload landing zone. Microsoft's Cloud Adoption Framework says AI workloads "don't require a different Azure landing zone architecture or governance model", while each workload should have its own workload landing zone with one or more subscriptions. Internet-facing AI workloads generally sit under the online management group, internal ones under Corp.

Platform teams extend the existing Azure Policy baseline for the AI services and models the organization approves. If you're unsure how adoption and architecture guidance fit together, read [Cloud Adoption Framework vs Well-Architected Framework](https://www.m365.fm/community/u/mirko-p/blog/azure-caf-vs-waf-cloud-adoption-vs-well-architected/).

## How do you move an AI pilot to production?

You move an AI pilot to production by replacing manual steps with repeatable pipelines, in phases. Microsoft recommends starting with manual builds and monitoring, then adding automated builds, training environments and deployment as metrics justify it.

The practices that matter most:

1. **Reproducible pipelines** for data preparation, training and scoring, integrated with source control.
2. **Qualitative tests in release pipelines**, because Microsoft says the non-deterministic nature of AI requires qualitative tests in release pipelines and monitoring, not only static tests. For agents, see [how to test AI agents in a repeatable way](https://www.m365.fm/community/u/mirko-p/blog/test-ai-agents-repeatable-way/).
3. **Safe deployment** with canary or blue-green rollouts and a tested rollback.
4. **Monitoring from both sides**: Microsoft says models must be monitored from both operational and data science perspectives, including data drift and relevance.
5. **A central governance function**, such as an AI Center of Excellence, that sets Responsible AI requirements and common boundaries.

Plan time honestly. Microsoft's planning guidance recommends adding 20-30% contingency to initial estimates and planning for multiple development cycles.

## How do you run a go/no-go review before scaling AI?

My recommendation: hold a short go/no-go review against the five questions with the workload owner, the platform team and security. Document the warning signs you found, fix the ones that block production, and accept the rest in writing. A pilot that passes this review moves into a factory-style process with templates, governed access and automated deployment. A pilot that doesn't stays a pilot until it does.

## Sources

- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/strategy
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/plan
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/ready
- https://learn.microsoft.com/en-us/azure/well-architected/ai/
- https://learn.microsoft.com/en-us/azure/well-architected/ai/mlops-genaiops
- https://learn.microsoft.com/en-us/azure/machine-learning/concept-model-management-and-deployment
