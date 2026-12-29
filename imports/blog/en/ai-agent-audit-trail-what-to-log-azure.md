---
title: "AI Agent Audit Trail: What to Log on Azure and Where"
summary: "An AI agent audit trail records user, prompt, retrieved passages, tool calls, model version and answer. See what to log on Azure and which service holds it."
status: approved
publish: true
author: mirko-p
date: 2026-12-27
render: v2
topics: [agent-observability, azure-api-management, application-insights, microsoft-purview-audit, microsoft-foundry, ai-agent]
video: LJVvI241iR4
video_title: "Stop AI Hallucinations: Building a Secure Agent Architecture"
video_date: 2026-12-25
keypoints:
  - "An AI agent audit trail links the user, prompt, retrieved passages, tool calls, model and final answer of one request through a shared ID."
  - "With gateway LLM logs and message logging enabled, Azure API Management writes prompts, completions, token counts, model and deployment name to the ApiManagementGatewayLlmLog table."
  - "ApiManagementGatewayLlmLog has a ModelName column but no model version column, so your application has to record the version itself."
  - "Log Analytics tables keep data for 30 days by default and Application Insights tables for 90 days. Total retention can be extended to 12 years."
  - "Azure Monitor is append-only but allows deletion for compliance. For tamper-proof logs, Microsoft recommends exporting to immutable storage."
faq:
  - q: "What is the difference between an audit trail and agent tracing?"
    a: "Tracing helps developers find slow or failing steps. An audit trail has to prove, months later, who asked what, which evidence was used and which model answered. The same telemetry can feed both, but an audit trail also needs defined retention, restricted access and protection against changes."
  - q: "Can I replay an AI answer and get exactly the same text?"
    a: "Don't promise that. Language models can produce different wording for the same input. A realistic goal is to show the original input, evidence and output, then check whether the cited passages support the answer."
  - q: "Do Copilot Studio agents appear in the Purview audit log?"
    a: "Yes. Microsoft Learn says custom applications built with Copilot Studio and Microsoft Foundry are included in Audit Standard, as long as auditing is enabled in your organization. Audit logs for non-Microsoft AI applications are billed separately on a pay-as-you-go basis."
  - q: "Who should have access to logged prompts?"
    a: "As few people as possible, because prompts can contain personal and confidential data. To query Foundry traces, users need the Log Analytics Reader role on the connected Application Insights resource. If the tables are configured as protected, they also need Privileged Monitoring Data Reader."
  - q: "How long should I keep an AI agent audit trail?"
    a: "There is no single technical answer. The period depends on your legal, contractual and privacy obligations, so agree on it with your compliance and data protection teams first. Then set it explicitly on every store, because the Azure Monitor and Purview defaults differ."
---

An AI agent audit trail is a linked record of who asked, what the agent retrieved, which tools it called, which model answered and what it returned. On Azure, no single log holds all of that. Combine Azure API Management, Foundry traces and Microsoft Purview Audit, and let your own code record the rest.

The test is simple: if someone challenges an answer from last quarter, can you show the evidence behind it? The checklist below is my minimum. Product details follow Microsoft Learn as of December 2026.

## What should an AI agent audit trail contain?

An AI agent audit trail should contain enough to reconstruct one answer without asking the developer. These eight records are the minimum:

| Record | Why you need it | Where it comes from |
|---|---|---|
| Correlation or trace ID | Links all steps of one request | API Management, OpenTelemetry |
| User and agent identity | Shows who asked and what acted | Entra ID claim logged at the gateway, Purview Audit |
| Prompt and system instructions | Shows what the model was told | API Management, Foundry traces |
| Retrieved passages with file ID and version | Shows the evidence at that moment | Your retrieval code |
| Tool calls, arguments and results | Shows what the agent did | Foundry traces |
| Model, version and deployment | Shows what produced the answer | API Management for name and deployment, your code for version |
| Final answer and citations | Shows what the user saw | API Management, your application |
| Policy decisions and approvals | Shows what was blocked or released | Your orchestrator |

Retrieved passages are the item I would check first. A link to a SharePoint library proves nothing if the file has changed since. Store the file ID, the version and a hash or copy of the passage.

## How do you log AI agent prompts and completions in API Management?

Azure API Management logs prompts and completions once you add a diagnostic setting for the instance and enable LLM message logging for each API. You need a Log Analytics workspace and a language model chat completions API that is managed in API Management.

1. Go to **Monitoring** > **Diagnostic settings** > **+ Add diagnostic setting**. Select **Logs related to generative AI gateway** and **Send to Log Analytics workspace**, then save.
2. Open **APIs** > **APIs** and select the language model API.
3. Select **Settings** and scroll to **Diagnostic Logs** > **Azure Monitor**.
4. Set **Log LLM messages** to **Enabled**.
5. Select **Log prompts** and **Log completions**, and enter a size in bytes for each, such as 32768.
6. Select **Save**.

Entries land in the `ApiManagementGatewayLlmLog` table. Messages above 32 KB are split into 32 KB chunks with sequence numbers, and requests and responses can't exceed 2 MB each. This query lists the entries for one request (test it in your workspace first):

```kusto
ApiManagementGatewayLlmLog
| where CorrelationId == "<correlation-id>"
| project TimeGenerated, SequenceNumber, ModelName, DeploymentName,
          Region, PromptTokens, CompletionTokens,
          RequestMessages, ResponseMessages
| order by SequenceNumber asc
```

Two gaps matter. The table has no model version column, so write the version into your own record. A gateway sees only the traffic that passes through it, so an app that calls the model endpoint directly leaves a hole. The [AI gateway guide](https://www.m365.fm/community/u/mirko-p/blog/ai-gateway-azure-api-management-explained/) covers the wider setup.

## What do Foundry traces add to an AI agent audit trail?

Foundry traces add the steps between prompt and answer: tool calls, retrieval operations, latency and errors. After you connect an Application Insights resource to the project, server-side tracing starts without code changes. Microsoft lists tracing as generally available for prompt, hosted and external agents, with workflow agents in preview.

With client-side instrumentation, message content is off by default and controlled by the `OTEL_INSTRUMENTATION_GENAI_CAPTURE_MESSAGE_CONTENT` environment variable. Microsoft warns against turning it on in production unless your compliance and privacy requirements allow it.

For connection steps and roles, see [how to trace Foundry agents in Application Insights](https://www.m365.fm/community/u/mirko-p/blog/trace-foundry-agents-application-insights-tokens-latency/).

## What does Microsoft Purview Audit record for AI agents?

Microsoft Purview Audit records that an AI interaction took place, who was involved and which resources were accessed. For Copilot interactions, `AccessedResources` lists files with their ID, site URL and sensitivity label ID.

The `Messages` property identifies prompts and responses by ID. The documented fields don't include the message text, so the audit record can't be your only copy. The schema also has a `ModelVersion` field, but Microsoft says it isn't available in Microsoft 365 Copilot scenarios. Check whether it is filled for your own agents.

For Foundry, an admin turns on the integration under **Operate** > **Compliance** > **Data security and governance**, per Azure subscription. Three conditions apply:

- Audit is included in the Purview license for Foundry services. Data security policies need pay-as-you-go billing or an Agent 365 subscription.
- Those policies apply only to calls to the `/chat/completions` endpoint with Entra ID user context. Other calls still appear in audit, but the policies aren't enforced.
- The integration doesn't yet support network isolation.

## How long are AI agent logs kept, and are they tamper-proof?

By default, AI agent logs are kept for 30 to 180 days, depending on the store. Don't call any of them tamper-proof without extra work.

| Store | Default retention | Can be extended to |
|---|---|---|
| Log Analytics tables (most) | 30 days | 12 years total retention |
| Application Insights tables | 90 days | 12 years total retention |
| Purview Audit (Standard) | 180 days | 1 year with E5-level licensing, 10 years with an extra add-on license |

Azure Monitor is an append-only platform, but it includes ways to delete data for compliance purposes. A resource lock on the workspace blocks purges and retention changes, yet the lock itself can be removed.

For a fully tamper-proof copy, Microsoft recommends exporting the data to immutable storage. A locked time-based retention policy in Azure Blob Storage can't be deleted or shortened, only extended. Data export covers new data from the moment you configure it, so set it up before go-live. Check the list of unsupported tables too: a rule for an unsupported table saves without an error but exports nothing.

## Which mistakes break an AI agent audit trail?

The usual failure is a missing link between logs that each look complete. Check these points before launch:

- **No shared ID.** Pass one ID through gateway, retrieval, tools and the final answer, and store it with the output.
- **Region taken at face value.** Global deployments may process inference data in any Azure region, while Data Zone deployments stay within the zone. Record the deployment type as well as the region.
- **Service identity only.** If every call runs under one app identity, the log can't show who asked. Log a validated user claim.
- **Logging everything forever.** Prompts can contain personal data and secrets. Redact, restrict access and set a deletion date.
- **Nobody has tried it.** Pick one answer from last month and rebuild its record.

My recommendation: start with one high-risk agent and run that rebuild test every month. Verification agents can help later, but they can't check evidence that was never stored.

## Related

- [Agent observability](https://www.m365.fm/entity/agent-observability/)
- [Azure API Management](https://www.m365.fm/entity/azure-api-management/)

## Sources

- [Set up logging for language model APIs in API Management (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/api-management/api-management-howto-llm-logs)
- [ApiManagementGatewayLlmLog table reference (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-monitor/reference/tables/apimanagementgatewayllmlog)
- [Advanced monitoring for Foundry Models through a gateway (Azure Architecture Center)](https://learn.microsoft.com/en-us/azure/architecture/ai-ml/guide/generative-ai-gateway-monitoring)
- [Set up tracing for AI agents in Microsoft Foundry (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/trace-agent-setup)
- [Add client-side tracing to Foundry agents (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/observability/how-to/trace-agent-client-side)
- [Audit logs for Copilot and AI applications (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/audit-copilot)
- [Manage compliance and security in Microsoft Foundry (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/control-plane/how-to-manage-compliance-security?view=foundry)
- [Manage data retention in a Log Analytics workspace (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-monitor/logs/data-retention-configure)
- [Azure Monitor Logs data security (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-monitor/logs/data-security)
- [Log Analytics data export (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-monitor/logs/logs-data-export)
- [Immutable storage for Azure Blob Storage (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/storage/blobs/immutable-storage-overview)
- [Audit log retention policies (Microsoft Learn)](https://learn.microsoft.com/en-us/purview/audit-log-retention-policies)
- [Foundry Models deployment types (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/deployment-types)
