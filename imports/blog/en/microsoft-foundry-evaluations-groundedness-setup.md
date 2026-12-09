---
title: "Microsoft Foundry Evaluations: Set Up Groundedness Checks"
summary: "Microsoft Foundry evaluations score agent and RAG answers for groundedness, relevance and safety. How to set up groundedness checks and keep them running."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [microsoft-foundry, ai-evaluation, ai-hallucination, rag, agent-observability, foundry-agent-service]
video: shpNaaaXXmc
video_title: "The Azure AI Foundry Trap RAG, Agents, Evaluators & How To Stop Shipping Hallucinations At Scale"
video_date: 2026-10-29
keypoints:
  - "Microsoft Foundry evaluations run built-in or custom evaluators against an agent, a model, a test dataset or Application Insights traces."
  - "Groundedness checks whether a response sticks to the retrieved context; Microsoft describes it as the precision check, Response Completeness as the recall check."
  - "Groundedness, Relevance and Retrieval score from 1 to 5 and pass at 3 or higher by default, using a judge model deployment."
  - "AI-assisted quality evaluations need an Azure OpenAI connection with a deployed GPT model, and the judge's usage counts against your Azure OpenAI quota."
  - "Creating an evaluation in the portal requires the Foundry User role on the project, formerly called Azure AI User."
  - "Recurring evaluations on production traffic are configured on the agent's Monitor tab and need an Application Insights resource connected to the project."
faq:
  - q: "Which judge model should I use for Foundry evaluations?"
    a: "Microsoft's portal guide requires an Azure OpenAI connection with a deployed GPT model and uses gpt-4.1-mini as its example. The judge's token usage counts against your Azure OpenAI quota. Keep the judge model fixed between runs, otherwise you can't tell whether a score changed because of your agent or because of the judge."
  - q: "Can I evaluate answers that were produced outside Foundry?"
    a: "Yes. Choose the Dataset target and upload a CSV or JSONL file that already contains the queries and responses, plus context if you want groundedness scores. Foundry then only scores the existing outputs and doesn't call your app."
  - q: "Is Groundedness Pro better than Groundedness?"
    a: "It is different. Groundedness Pro uses the Azure AI Content Safety service, returns a binary pass or fail and needs no model deployment, but it is marked preview. The standard Groundedness evaluator returns a 1 to 5 score with a judge model and is not marked preview, which makes it the safer default for release gates."
  - q: "Do evaluations in the agent playground cost money?"
    a: "Microsoft states that risk and safety evaluations and evaluations in the agent playground are billed on consumption. Playground evaluations are on by default for all Foundry projects. To turn them off, unselect all evaluators in the metrics option of the agents playground."
  - q: "Why does my evaluation show the status Partial?"
    a: "Partial means some evaluators failed while others completed. A common cause is a required field that is not mapped to a dataset column: fields marked with an asterisk must be assigned, otherwise the evaluators that need them fail."
---

To set up groundedness checks in Microsoft Foundry, open **Evaluation** > **Create** in the Foundry portal, choose a target, map **query**, **response** and **context**, select the Groundedness evaluator and submit the run. Foundry evaluations score the answers of your agents and RAG apps with built-in evaluators such as Groundedness, Relevance, Coherence and the safety checks, using a test dataset or real traces.

Microsoft Foundry is the current name for what was Azure AI Foundry. Retrieval with hybrid search and a semantic ranker reduces hallucinations, but only evaluations tell you whether it worked. This guide covers which evaluators matter for grounding, how to run them, and how to keep them running after release.

## What are Microsoft Foundry evaluations?

An evaluation is a run that applies evaluators to a set of inputs and outputs. Microsoft defines evaluators as scoring methods that measure quality, safety and reliability characteristics. Some are deterministic, while AI-assisted evaluators use a judge model that can also explain its score.

Evaluations are one of three observability capabilities in Foundry, next to monitoring and tracing. Microsoft places them at three points in the lifecycle: comparing base models, testing before production with your own data and red teaming, and monitoring after production with continuous and scheduled evaluation.

## What does the Groundedness evaluator measure?

The Groundedness evaluator checks whether a response sticks to the retrieved context without fabricating content. It needs the response and the context; the query is optional. A judge model scores each answer from 1 to 5, and an answer passes at 3 or higher by default.

Groundedness doesn't check whether the context itself was the right one. That is the job of the Retrieval evaluator, which is why the two belong together in every RAG evaluation.

## Which Foundry evaluators catch hallucinations in RAG answers?

For hallucinations, start with Groundedness, then add Retrieval and Relevance to find out where the problem sits. A wrong answer can come from bad retrieval or from a model that ignores good context, and each evaluator points at a different layer.

| Evaluator | What it checks | Inputs | Score | Preview |
|---|---|---|---|---|
| Retrieval | Are the retrieved chunks relevant to the query? | query, context | 1–5, pass at 3+ | No |
| Groundedness | Does the response stick to the context without fabricating? | response, context (query optional) | 1–5, pass at 3+ | No |
| Groundedness Pro | Strict consistency with the context, via Azure AI Content Safety | query, response, context | Pass/fail | Yes |
| Relevance | Does the response answer the query accurately and completely? | query, response | 1–5, pass at 3+ | No |
| Response Completeness | Does the response cover the critical facts in the ground truth? | response, ground_truth | 1–5, pass at 3+ | Yes |
| Document Retrieval | Retrieval quality against human relevance labels (NDCG, XDCG, holes) | retrieval labels, retrieved documents | Composite metrics | No |

Microsoft calls Groundedness the precision check and Response Completeness the recall check. Read them as a pair: a short answer can be perfectly grounded and still miss half of what the user needed.

My rule of thumb: low Retrieval and low Groundedness means fix the index and chunking first. High Retrieval with low Groundedness means the context was there and the model wandered off, so fix instructions or the model choice. For the retrieval side, see [connecting Foundry agents to Azure AI Search with hybrid retrieval](https://www.m365.fm/community/u/mirko-p/blog/connect-foundry-agents-to-azure-ai-search-hybrid-retrieval/).

For agents, Foundry adds agent evaluators such as Intent Resolution, Task Adherence, Tool Selection and Tool Call Accuracy. Several of them are marked preview. On the safety side, Microsoft recommends adding Hate and Unfairness, Sexual, Violence and Self-Harm to all applications.

## How do you set up an evaluation in the Foundry portal?

You need a Foundry project, the **Foundry User** role on it (renamed from Azure AI User), and for AI-assisted quality evaluators an Azure OpenAI connection with a deployed GPT model as judge. The judge's usage counts against your Azure OpenAI quota.

1. Open **Evaluation** in the left pane and select **Create**. You can also start from a model's or agent's **Evaluation** tab, or from **Metrics** > **Run full evaluation** in the agent playground.
2. Pick the target: **Agent** (prompt and hosted agents), **Model**, **Dataset** with existing outputs, or **Traces** from Application Insights.
3. For agents and datasets, choose the scope: **Individual turns** or **Full conversations (preview)**.
4. Pick the data source: an existing CSV or JSONL dataset, synthetic queries, existing traces, or simulated conversations.
5. Map fields. Individual turns need **query** and **response**; add **context** for groundedness and **ground_truth** for completeness. Fields with an asterisk are required.
6. Select evaluators. The portal preselects recommended ones for your target and scope.
7. Name the run, review and select **Submit**. The status column then shows In Progress, Completed, Partial or Failed.

My recommendation: build the first dataset from 30 to 50 real questions your users ask, including the awkward ones with scanned PDFs or vague wording. A test set of clean demo questions scores well and proves nothing. For how to structure such test sets, see [how to test AI agents in a repeatable way](https://www.m365.fm/community/u/mirko-p/blog/test-ai-agents-repeatable-way/).

## How do you keep evaluating an agent after release?

Use recurring evaluations on the agent's Monitor tab. In the new Foundry portal, open **Build** > **Agents**, select your agent, open the **Monitor** tab and select the gear icon to reach **Monitor settings**. There, **Create recurring evaluation** adds a scheduled or continuous evaluation, and each one can be toggled on or off.

The Monitor dashboard reads telemetry from the Application Insights resource connected to your project, so connect one first. Results appear as evaluation charts next to run success rates and token usage. **Evaluation Alerts (preview)** can notify you about evaluation scores, latency, token usage or red team findings. Setting up the telemetry itself is covered in [tracing Foundry agents with Application Insights](https://www.m365.fm/community/u/mirko-p/blog/trace-foundry-agents-application-insights-tokens-latency/).

Microsoft describes continuous evaluation as scoring agent responses as they complete, capped by a configurable number of runs per hour (100 by default), and scheduled evaluation as running on a fixed schedule, either over the agent's recent traces or by sending a fixed set of test queries to detect drift. To enable these evaluation rules, the project's managed identity needs the **Foundry User** role. You want both: continuous evaluation catches new kinds of questions; a scheduled dataset run catches a model or prompt change that broke old ones.

## How do you stop failed evaluations from reaching production?

Turn the evaluation into a release gate. Pick a minimum average for Groundedness and Relevance, plus zero tolerance for safety failures, and block promotion when a new agent version misses it. In Azure DevOps, Microsoft's AI Agent Evaluation extension (task `AIAgentEvaluation@2`) runs your test queries against the agent, scores the responses and publishes a summary report in the pipeline. Microsoft Learn doesn't document a built-in fail-on-threshold option, so the blocking check is a step you add yourself. The setup is in [CI/CD for Microsoft Foundry agents with Azure DevOps](https://www.m365.fm/community/u/mirko-p/blog/ci-cd-for-microsoft-foundry-agents-with-azure-devops/).

My rule of thumb: the default pass mark of 3 out of 5 is a floor, not a target. For HR, finance or policy answers I would block anything where more than a small share of test cases fall below 4 on Groundedness, and I would read the failing cases by hand before changing the threshold.

## What does Foundry evaluation cost?

Microsoft doesn't publish a single evaluation price on Learn. AI-assisted evaluators consume tokens on your own judge model deployment. Risk and safety evaluations and playground evaluations are billed on consumption. Playground evaluations are enabled by default for every Foundry project; to turn them off, unselect all evaluators in the playground's metrics option. Estimate with the Azure pricing calculator before you schedule large recurring runs.

## Sources

- https://learn.microsoft.com/en-us/azure/foundry/concepts/observability
- https://learn.microsoft.com/en-us/azure/foundry/concepts/built-in-evaluators
- https://learn.microsoft.com/en-us/azure/foundry/concepts/evaluation-evaluators/rag-evaluators
- https://learn.microsoft.com/en-us/azure/foundry/how-to/evaluate-generative-ai-app
- https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/how-to-monitor-agents-dashboard
- https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/continuous-scheduled-evaluation
- https://learn.microsoft.com/en-us/azure/foundry/how-to/evaluation-azure-devops
