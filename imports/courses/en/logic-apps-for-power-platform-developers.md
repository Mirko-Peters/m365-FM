# SEO metadata

| Field | Value |
|---|---|
| Meta title | Migrate Power Automate to Logic Apps: Developer Guide (52 characters) |
| Meta description | When a flow outgrows Power Automate: limits to check, Consumption vs Standard, workflow.json, VS Code, secure calls from flows and zip deploy CI/CD. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/logic-apps-for-power-platform-developers/` |
| Main keyword | migrate Power Automate to Logic Apps |
| Search intent | How-to for developers: "My flow hits limits. How do I decide whether to move it, and how do I rebuild it as a Logic Apps Standard workflow with source control, secrets and a pipeline?" Audience: Power Platform developers who own production flows and have an Azure subscription |
| Secondary keywords | Logic Apps Standard VS Code, workflow.json, connections.json, parameters.json, call Logic App from Power Automate, Logic Apps zip deploy, Power Platform request limits, Process license vs Logic Apps, stateful vs stateless workflow, m365 flow export |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4546 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "migrate Power Automate flow to Logic Apps" and "migrate Power Automate flow to Azure Logic Apps Standard export template developer". The first page holds the Microsoft Learn migration guide for Logic Apps Standard, the old Learn URL for exporting a flow as a Logic Apps template (it now redirects away from Learn), a PnP blog post from January 2021, a CLI for Microsoft 365 sample script, community Q&A threads and older personal blogs.

| Page | approx. words | Strengths | Gaps for a developer |
|---|---|---|---|
| Learn: Power Automate migration to Logic Apps (Standard) | 1,500 | benefit list, capability table, testing checklist | no steps; the conversion tool section is commented out in the source file |
| PnP blog "How to transition from Power Automate to Logic Apps" (2021) | 1,200 | export to an ARM template, deploy, re-sign connections | targets the old Consumption template path; no Standard, no Git, no pipeline |
| CLI for Microsoft 365 sample "Export a single flow to a Logic App" | 300 | scripted export with `m365 flow export` | no guidance on what to do with the file |
| Community threads | short | real errors | scattered, often about URLs and connections only |

**Gaps this article fills:** No ranking page combines the decision (which limit is really hurting, and whether a Process license is cheaper than a move) with the build (a Standard project in Visual Studio Code, `workflow.json`, `connections.json`, `parameters.json`), the secure hybrid call from Power Automate, and a zip deploy pipeline. This article does that with current limits and prices as of December 2026 and flags two outdated numbers from the unit videos.

---

# Migrate Power Automate to Logic Apps: A Developer's Decision and Build Guide

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Migrate a Power Automate flow to Logic Apps when it is a backend integration that keeps hitting Power Platform request limits, needs more than the 30-day run window, needs private networking or managed identity, or must be released through Git and a pipeline like other Azure code [1][3][4]. For a developer, the usual target is Logic Apps Standard: you build `workflow.json` files in Visual Studio Code, keep connections and parameters in JSON, and deploy a zip from a pipeline [10][11][12]. As of December 2026 there is no documented converter, so plan a rebuild, not an import [1]. Keep Power Automate in front for user steps and call the Logic App over HTTP.

> **Key takeaways**
> - Measure first. A Premium user gets about 40,000 Power Platform requests per 24 hours; a Process license gives one flow 250,000 and can be stacked up to 10 times [4]. Sometimes a license is the cheaper fix.
> - Standard runs on a fixed plan (WS1 is 1 vCPU and 3.5 GB) with unlimited free built-in operations; managed connector calls are billed per call [8].
> - A Standard workflow has exactly one trigger [7]. A flow with "several triggers" becomes several workflows.
> - The Request trigger in Standard uses a SAS key in the URL and does not support Entra ID OAuth [7][14]. Store the URL as a secret, or put API Management in front.
> - Deploy with zip deploy (`AzureFunctionApp@2` or the Functions GitHub Action) and create managed API connections with ARM or Bicep [12].
> - Run history: 30 days in Power Automate, 90 days by default in Logic Apps [3][9].

> **About this unit:** This is unit 9 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm for professional developers. It covers the move from a cloud flow to a Logic Apps Standard workflow: when it pays off and how to build it as code. The previous unit covered [Graph delta queries](https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-graph-delta-query/); the next unit covers [Azure Functions and other code glue for flows](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-functions-power-automate/).

## What the unit videos get right, and what changed

The first video argues that Power Automate is built for personal and team productivity, and that high-volume, mission-critical work fails in two quiet ways: throttling and licensing cost. It recommends a hybrid model in which Power Automate handles user interaction and a Logic App does the heavy processing behind an HTTP call. The second video explains Logic Apps basics: triggers, actions, connectors, the Consumption and Standard plans, and first steps.

Both messages still hold. Microsoft's own comparison describes Power Automate as the tool for business users and citizen developers and Logic Apps as the platform for "more advanced, codeful, and complex workflows" [2]. Three details need an update:

- **"5,000 actions per day" is not today's limit.** The current Power Platform request limit for a paid Premium user is 40,000 requests per 24 hours. Users with Microsoft 365 licenses that include Power Automate get 6,000 [4]. The number 5,000 still appears in the flow limits, but as the "apply to each" and pagination ceiling for the Low performance profile, not as a daily action cap [3].
- **The "first 4,000 actions free" figure in the second video still appears on the Azure pricing page.** On December 4, 2026 the Consumption plan row read "First 4,000 actions free", without stating the period, and every per-action price showed as a placeholder [22]. The Logic Apps documentation describes it as "an initial number of free built-in operations" per Azure subscription [8]. Check the price calculator for your region before you quote prices.
- **"About $175 per month for the smallest Standard plan"** matches Microsoft's illustrative example: WS1 at $175.16 per month in an example region [8]. Real prices vary by region.

The first video also lists "multiple triggers" as a reason to migrate. Be careful: a Standard workflow "can have only one trigger and doesn't support multiple triggers" [7]. You model several entry points as several workflows in the same logic app, which is fine, because they share one project, one deployment and one set of connections.

## Diagnose before you migrate Power Automate to Logic Apps

Do not migrate because a flow "feels slow". Look at what the platform tells you. The table lists the limits that most often push a backend flow out of Power Automate, with the Logic Apps counterpart.

| Pressure point | Power Automate (cloud flow) | Logic Apps Standard |
|---|---|---|
| Daily request budget | 40,000 per Premium user per 24 h; 250,000 per Process license, stackable up to 10 [4] | No per-user budget; built-in operations are free, managed connector calls are billed per call [8] |
| Requests per 5 minutes | 100,000 [3] | Bound by plan size and scale-out, not by a license budget [8] |
| Run duration | 30 days [3] | 90 days default for stateful workflows; stateless 5 minutes [9] |
| Run history | 30 days [3] | 90 days default, configurable with `Workflows.RuntimeConfiguration.RetentionInDays` [9] |
| Synchronous outbound call | 120 seconds [3] | 225 seconds default, configurable in single-tenant [9] |
| Concurrent trigger runs | 1 to 100 when concurrency control is on [3] | 1 to 100 when concurrency is on [9] |
| Network | Shared service | Virtual network integration and private endpoints [1] |
| Identity for outbound calls | Connection owner or service principal | System-assigned identity enabled by default, plus user-assigned identities [13] |

Read the signals in this order:

1. **Throttling errors.** A flow that exceeded connector limits shows HTTP 429 with text like "Rate limit is exceeded" [5]. That is a connector limit, not a license limit. Moving to Logic Apps does not lift a SharePoint or Dataverse service limit, because the connector behind it is the same service.
2. **Request budget.** If the owner's 40,000 requests run out, the cheapest fix is often a Process license on that flow: $150 per month list price for 250,000 requests per 24 hours, with the flow in a solution [4][6]. If you need several Process licenses for one flow, compare that with a WS1 plan.
3. **Run duration and history.** Approvals or waits longer than 30 days, or audit needs beyond 30 days of run history, point to Logic Apps [3][9].
4. **Network and identity.** If the backend sits behind a private endpoint, or security asks for managed identity instead of a personal connection, Standard is the clean answer [1][13].
5. **Release process.** If the team already ships Azure resources through Bicep and pipelines, a Logic App fits that process. Power Platform has its own ALM tools (unit 12 covers [Azure DevOps with Power Platform Build Tools](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/)), so ALM alone is not a reason to move a flow.

**When not to migrate:** flows that start from a user (a button, a Power Apps call, an approval in Teams), flows that only run a few hundred times a day, and flows whose owners are makers who cannot work in Azure. Microsoft's capability table lists Power Automate users as "citizen developers, business users, office workers" and Logic Apps users as "professional integrators and developers" [1]. A migration also moves the support burden to whoever owns the Azure subscription.

## Consumption or Standard for a migrated flow

Logic Apps has two main resource types. Both run the same kind of designer and connectors, but they are billed and deployed differently [7][8].

| Question | Consumption (multitenant) | Standard (single-tenant) |
|---|---|---|
| Workflows per resource | One | Many in one logic app [7] |
| Billing | Per execution, after an initial free set of built-in operations [8] | Fixed hosting plan (WS1, WS2, WS3) plus managed connector calls; built-in operations unlimited [8] |
| Local development | Designer in the portal, JSON in code view | Full project in Visual Studio Code with local run and breakpoints [10] |
| Stateless workflows | No | Yes, for low-latency request/response [7] |
| Virtual network | No direct access | Yes [1] |
| Inline code | JavaScript with limits of 1,024 characters and 5 seconds | JavaScript up to 100,000 characters and 15 seconds, plus C# and PowerShell scripts [9] |
| Deployment | ARM template per logic app | Zip deploy of the project, like a function app [12] |

The Standard tiers in the Workflow Standard hosting plan are WS1 (1 vCPU, 3.5 GB), WS2 (2 vCPU, 7 GB) and WS3 (4 vCPU, 14 GB). Microsoft's illustrative example prices them at $175.16, $350.33 and $700.65 per month in one region [8]. You pay for that capacity whether you use it or not.

Rule of thumb for a migrated flow: if it is a single, low-volume workflow that you only moved for the 90-day history, Consumption is enough. If you move several flows, want local development, Git and private networking, choose Standard. The rest of this article uses Standard.

## Rebuild, do not import: mapping a flow to a Standard project

As of December 2026 Microsoft's migration guide describes the benefits and a testing checklist, but the section about a conversion tool is commented out in the published source [1]. The older Learn page about exporting a flow as a Logic Apps template now redirects away from Learn [18]. You can still script an export of the flow definition with CLI for Microsoft 365:

```bash
ENV_NAME=$(m365 flow environment get --default --output text --query 'name')
FLOW_NAME=$(m365 flow list --environmentName $ENV_NAME --output text \
  --query '[?displayName == `Invoice sync`] | [0].name')
m365 flow export --environmentName $ENV_NAME --name $FLOW_NAME -f 'json'
```

This command comes from a CLI for Microsoft 365 sample [17]. Use the exported JSON as a reference while you rebuild, not as a file to deploy. Connections never travel: even the planned tool would have required you to "manually recreate the connections" [1].

Map each flow concept to its Standard equivalent:

| In the flow | In the Standard project | Note |
|---|---|---|
| Trigger | The one trigger in `workflow.json` | One trigger per workflow [7] |
| Connection reference | Managed API connection in `connections.json`, plus an Azure API connection resource | Each connection needs an access policy for the logic app identity [12] |
| Environment variable | Entry in `parameters.json`, read with `@parameters('name')` | Secrets go to app settings, referenced with `@appsetting()` [11] |
| Child flow | Second workflow, called with "Workflow Operations - Invoke a workflow in this workflow app" | Same project and deployment [7] |
| "Respond to a Power App or flow" | Response action behind a Request trigger | Mind the timeouts below |
| Personal connection (owner) | Managed identity where the connector supports it | Support varies by built-in connector [7][13] |
| Run history in the flow portal | Run history per workflow, plus Application Insights | Trigger and run history appear at workflow level [7] |

## Build the workflow in Visual Studio Code

The Standard extension creates a project that looks like an Azure Functions app, because a Standard logic app is built on the Functions runtime [13]. Prerequisites listed by Microsoft include Visual Studio Code with the Azure Logic Apps (Standard) extension, Azure Functions Core Tools and the .NET SDK [10].

**Steps:**

1. In Visual Studio Code, create a Logic Apps workspace and project and pick **Stateful Workflow** for anything that came from a flow. Stateful workflows store inputs, outputs and state, and they can be resumed after outages [7][10].
2. Open `workflow.json` and choose **Open Designer**, or edit the JSON directly [10].
3. Add connections. Each managed connection is written to `connections.json` [12].
4. Move every environment-specific value to `parameters.json` [11].
5. Run locally and set breakpoints in `workflow.json`. Breakpoints work on actions, not on triggers [7][10].
6. Commit the project to Git. Keep `local.settings.json` out of the repository, because it holds local secrets and connection strings.

A typical project layout:

```text
invoice-sync/
  host.json
  connections.json
  parameters.json
  local.settings.json        (not committed)
  InvoiceSync/
    workflow.json
  InvoiceSync-Http/
    workflow.json
```

A minimal stateful workflow that accepts a request from Power Automate, answers at once with 202 and continues the work:

```json
{
  "definition": {
    "$schema": "https://schema.management.azure.com/providers/Microsoft.Logic/schemas/2016-06-01/workflowdefinition.json#",
    "contentVersion": "1.0.0.0",
    "triggers": {
      "When_a_HTTP_request_is_received": {
        "type": "Request",
        "kind": "Http",
        "inputs": {
          "schema": {
            "type": "object",
            "properties": {
              "batchId": { "type": "string" },
              "requestedBy": { "type": "string" }
            },
            "required": [ "batchId" ]
          }
        }
      }
    },
    "actions": {
      "Accept": {
        "type": "Response",
        "kind": "Http",
        "inputs": {
          "statusCode": 202,
          "body": { "runId": "@{workflow().run.name}" }
        },
        "runAfter": {}
      }
    },
    "outputs": {}
  },
  "kind": "Stateful"
}
```

Add the real work after `Accept`. The pattern matters because both sides have short synchronous limits: Power Automate waits 120 seconds for an outbound call, and a Standard Request trigger waits 225 seconds by default for the Response action [3][9]. Answer first, then process.

And a `parameters.json` entry that reads a secret from app settings:

```json
{
  "erpBaseUrl": { "type": "String", "value": "https://erp-test.contoso.example" },
  "erpApiKey": { "type": "String", "value": "@appsetting('ERP_API_KEY')" }
}
```

In `parameters.json`, `@appsetting` is the only valid expression type [11]. Point the app setting at Azure Key Vault in production [11].

**Stateful or stateless?** Stateless workflows keep no run history by default, run only synchronously and do not poll `202 Accepted` responses with a `location` header [7]. They suit short request/response APIs. A migrated flow almost always needs stateful behavior.

## Keep Power Automate in front: the secure hybrid call

The hybrid model from the first video is the most common end state. The user starts something in Power Apps, Teams or an approval. A flow collects the input and calls the Logic App. The Logic App does the volume work with its own identity.

How the flow calls the workflow:

1. Copy the Request trigger's callback URL. For Standard it looks like `https://{logic-app-name}.azurewebsites.net:443/api/{workflow-name}/triggers/{trigger-name}/invoke?api-version=2022-05-01&sp=...&sv=1.0&sig=...` [14].
2. Store the full URL as a secret. Microsoft warns that "the shared access key appears in the URL" and advises against calling the workflow directly from a browser in production [14]. In Power Platform, keep it in an environment variable of type secret backed by Key Vault, never as plain text in the HTTP action. The flow reads it with the Dataverse action **Perform an unbound action** > **RetrieveEnvironmentVariableSecretValue**; turn on **Secure Inputs** and **Secure Outputs** on that action and on the HTTP action, or the URL shows up in run history [23].
3. In the flow, use the HTTP action with method POST, the JSON body that matches the trigger schema, and the `runId` from the 202 response for tracking.

Microsoft calls HTTP a "Premium HTTP connection" [21]. Flows with premium connectors need a Power Automate Premium license for the user whose context the flow runs in, or a Process license on the flow [5].

**Authentication options.** In Standard, "some request-based triggers... such as the Request trigger, currently don't support Microsoft Entra ID Open Authentication" [7]. You have three practical choices:

| Option | When to use | Effort |
|---|---|---|
| SAS URL stored as a secret | Internal calls from one or two flows | Low; rotate the key when people leave |
| Azure API Management in front of the workflow | Several callers, Entra ID tokens, rate limits, custom domain | Medium; Microsoft names API Management for "more authentication methods" [14] |
| Custom connector over API Management | Makers should call the workflow like any connector | Medium; API Management can export an API as a Power Platform custom connector [19] |

The portal option "export your logic app as a custom connector" exists only for Consumption workflows [16]. For Standard, go through API Management.

**Avoid a second hop when you can.** If the trigger is a change in Dataverse or SharePoint and no user is involved, let the Logic App own the trigger. A flow that only forwards events to a Logic App doubles the failure points and still consumes requests. For change events from Microsoft 365, unit 7 on [Graph change notifications](https://www.m365.fm/learn/course/power-platform-developer-advanced/microsoft-graph-change-notifications/) shows how to push events instead of polling.

## Identity, connections and secrets

Standard logic apps enable the system-assigned managed identity by default and can add several user-assigned identities, although each operation uses one at a time [7][13]. Use it for Azure resources (Key Vault, Storage, Service Bus, SQL with Entra auth) and for HTTP calls to APIs that accept Entra tokens.

Managed connectors (SharePoint, Office 365 Outlook, Dataverse) still use API connection resources. In single-tenant Logic Apps, "every managed API connection resource in your workflow requires an associated access policy" that grants the logic app's identity access [12]. The `connections.json` that Visual Studio Code writes is for local use. Before release, update it to use the managed identity and parameterize the connection runtime URLs [12]. When you deploy to another region or subscription, create those API connections first, ideally with an ARM or Bicep template [12].

A practical split:

- Built-in, service-provider connectors (Service Bus, SQL, Blob) with managed identity where supported. They run in your plan and are free per call [8].
- Managed connectors only where no built-in operation exists. Each call is billed [8].
- Secrets only in app settings with Key Vault references, read through `@appsetting()` in parameters [11].

## Deploy with a pipeline

Standard deploys like a function app. Microsoft documents zip deploy with the Azure Functions task in Azure Pipelines and the Azure Functions action in GitHub Actions [12]. The zip must contain the build artifacts at the root: every workflow folder, `host.json`, `connections.json` and related files [12].

Azure Pipelines release step, as documented:

```yaml
- task: AzureFunctionApp@2
  inputs:
    azureSubscription: 'sc-integration-prod'
    appType: 'functionApp'
    appName: 'la-invoice-sync-prod'
    package: 'MyBuildArtifact.zip'
    deploymentMethod: 'zipDeploy'
```

The service connection and app names above are placeholders; `functionApp` is the default `appType`, and Microsoft's example uses `functionAppLinux` for a Linux app [12]. A complete release usually has three stages:

1. **Infrastructure:** Bicep or ARM creates the Standard logic app, storage, Application Insights and the API connections with access policies [12].
2. **App settings:** set environment values and Key Vault references.
3. **Code:** zip deploy of the project.

For workflows that must stay available during releases, Microsoft supports deployment slots for zero-downtime deployment [1]. If you also release Power Platform solutions, keep the two pipelines separate but versioned together, so the flow that calls the Logic App never points to a workflow schema that does not exist yet.

## Monitor and operate

Turn on Application Insights for the Standard logic app and send diagnostic logs to a Log Analytics workspace. For Standard, no extra prerequisite is needed before adding a diagnostic setting [15]. Microsoft also lists Health Check and enhanced telemetry as Standard-only monitoring features [1].

Set run history retention deliberately. The default is 90 days. With the default seven-day cleanup interval, you can see data up to 97 days old [9]. Make sure the retention is always longer than the longest possible run, or runs can be deleted before they finish [9].

Agree on a correlation ID. Pass the flow's run ID in the request body and log it in the workflow. When a maker asks "what happened to my request", support can find both runs.

## Worked example 1: the nightly invoice sync

*Illustrative example. The arithmetic is ours; limits and prices come from the sources.*

A finance team runs a scheduled flow that reads 3,000 invoices per night from an ERP API, enriches each with 4 Dataverse lookups and writes 2 records. Per invoice that is about 8 actions including the loop step, so roughly 24,000 requests per night, plus retries. It works until month-end, when volume doubles to 6,000 invoices and 48,000 requests. The owner's Premium license allows about 40,000 per 24 hours [4], so the flow is throttled every month-end.

Options:

| Option | Monthly list cost | Result |
|---|---|---|
| One Process license on the flow | $150 [6] | 250,000 requests per 24 hours [4]. Fixes the budget, keeps the flow |
| Logic Apps Standard WS1 | about $175 in Microsoft's example region [8], plus Dataverse connector calls | No per-user budget, 90-day history, managed identity |

If the only problem is the budget, the Process license wins. In this example, the team also needed private access to the ERP API, which sits behind a private endpoint. That tipped it to Standard. They rebuilt the flow as one stateful workflow, used the built-in HTTP action with managed identity for the ERP API and the Dataverse managed connector for writes, set `For each` concurrency to 20, and kept a small flow for the finance user's "rerun last night" button that calls the workflow over HTTP.

## Worked example 2: the approval that should stay a flow

A purchasing team wanted to move an approval flow because it "was slow". The run history showed the delay was the approvers, not the platform. The flow ran 40 times a day, far from any limit. Approvals, Teams adaptive cards and the maker's ability to edit the flow were the real value. The decision: keep it in Power Automate and move only the part that called three slow supplier APIs into a stateful Logic App, triggered over HTTP. The flow waits for the 202, stores the `runId`, and a second small workflow posts the result back to Dataverse when it finishes.

## Common mistakes

- **Migrating a connector limit.** A 429 from SharePoint or Dataverse comes from that service. Logic Apps calls the same service and hits the same limit. Reduce calls, batch, or use delta queries (see unit 8).
- **Copying one flow into one workflow with many triggers.** Standard supports one trigger per workflow [7]. Split by entry point.
- **Keeping personal connections.** Re-creating the old connections with a person's account defeats the purpose. Use managed identity or a service account plus access policies [12][13].
- **Plain-text callback URLs.** The SAS signature is the credential [14]. Treat it like a password.
- **Synchronous waits across both platforms.** A flow waiting for a long workflow fails at 120 seconds [3]. Answer with 202 and track the run.
- **Committing `local.settings.json`.** It holds local secrets and storage keys.
- **Forgetting history length.** Power Automate keeps 30 days [3]. If you migrated for audit reasons, check that the Logic App retention and Log Analytics retention match the requirement.
- **Assuming all connectors behave the same.** Some built-in connectors do not support managed identity, for example the built-in SFTP connector [7].

## Limits and licensing (as of December 2026)

| Item | Value | Source |
|---|---|---|
| Power Automate Premium | $15 per user/month, paid yearly | [6] |
| Power Automate Process | $150 per bot/month, paid yearly; 250,000 requests per 24 hours per license, up to 10 stacked per flow | [4][6] |
| Premium user request budget | 40,000 per 24 hours | [4] |
| Microsoft 365 user with Power Automate | 6,000 per 24 hours, standard connectors only | [4][5] |
| Flow run duration and retention | 30 days each | [3] |
| Logic Apps Standard tiers | WS1 1 vCPU/3.5 GB, WS2 2/7, WS3 4/14; example region about $175, $350, $701 per month | [8] |
| Standard built-in operations | Unlimited, included | [8] |
| Managed connector calls (both plans) | Billed per call at Standard or Enterprise connector rates | [8] |
| Logic Apps run history | 90 days default; Consumption 7 to 365 days | [9] |
| Standard outbound and inbound request timeout | 225 seconds default | [9] |
| Inline JavaScript in Standard | 100,000 characters, 15 seconds | [9] |

Prices are list prices for the US and can differ by region and agreement. Logic Apps Consumption per-execution prices were not visible on the Azure pricing page on December 4, 2026 (only "First 4,000 actions free") [22]; use the Azure pricing calculator.

## FAQ

### When should I move a flow from Power Automate to Logic Apps?

When a backend flow without user interaction keeps exceeding its request budget, needs runs or history beyond 30 days, needs private networking or managed identity, or must ship through the same pipeline as other Azure code [1][3][4]. If only the request budget is the problem, price a Process license first.

### Can I export a Power Automate flow to Logic Apps?

You can export the flow definition with `m365 flow export -f json` from CLI for Microsoft 365 [17], but as of December 2026 Microsoft documents no supported converter, and connections always have to be recreated [1]. Plan a rebuild.

### Is Logic Apps cheaper than Power Automate?

It depends on volume and the number of people. Standard costs a fixed plan (Microsoft's WS1 example is about $175 per month) plus managed connector calls [8]. A single throttled flow is often cheaper to fix with a $150 Process license [4][6].

### How do I call a Logic App from Power Automate securely?

Use the HTTP action with the Request trigger's callback URL stored as a secret environment variable, or put Azure API Management in front for Entra ID tokens. The Standard Request trigger does not support Entra ID OAuth itself [7][14].

### What is the difference between Logic Apps Consumption and Standard?

Consumption is one workflow per resource and pay per execution. Standard hosts many workflows in one app on a fixed plan, supports local development in Visual Studio Code, stateless workflows and virtual networks [7][8].

### Can a Logic Apps Standard workflow have multiple triggers?

No. A Standard workflow has exactly one trigger [7]. Create one workflow per entry point in the same project.

### How long does Logic Apps keep run history?

90 days by default; for Standard you change it with the `Workflows.RuntimeConfiguration.RetentionInDays` app setting [9]. Power Automate keeps 30 days [3].

## Conclusion and next steps

Moving a flow to Logic Apps is an engineering decision, not a feature upgrade. Measure which limit is hurting. Fix connector limits at the source, fix a request budget with a Process license if that is enough, and move to Logic Apps Standard when you also need longer runs, private networking, managed identity or a code-based release [1][4][8]. Then rebuild the workflow in Visual Studio Code, keep secrets in app settings and Key Vault, deploy with zip deploy, and leave Power Automate in front for the people who start the process.

**Your next steps**

- [ ] Export the run history of your three busiest flows and check for 429 errors and request budget warnings
- [ ] Price a Process license against a WS1 plan for each candidate
- [ ] Create a Standard project in Visual Studio Code and rebuild one workflow with `parameters.json` and managed identity
- [ ] Add a zip deploy stage to your pipeline and an API Management or secret-URL pattern for the calling flow
- [ ] Continue with unit 10 on [Azure Functions instead of script glue](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-functions-power-automate/), review unit 4 on [Dataverse Web API and plug-ins](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/), or go back to the [course overview](https://www.m365.fm/learn/course/power-platform-developer-advanced/)

Glossary on m365.fm: [Azure Logic Apps](https://www.m365.fm/entity/azure-logic-apps/), [stateful workflows](https://www.m365.fm/entity/logic-apps-stateful-workflows/), [Power Automate](https://www.m365.fm/entity/power-automate/), [Process license](https://www.m365.fm/entity/power-automate-process-license/), [concurrency control](https://www.m365.fm/entity/power-automate-concurrency-control/), [Azure API Management](https://www.m365.fm/entity/azure-api-management/), [Application Insights](https://www.m365.fm/entity/application-insights/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. Microsoft Learn pages marked "GitHub" were read from raw.githubusercontent.com/MicrosoftDocs/<repo>/main, the public source of the Learn page, because web fetches were rate-limited; "ms.date" is the date in that file. The URL given is the published Learn page.

1. Power Automate migration to Azure Logic Apps (Standard), including the included capability comparison table (ms.date July 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/power-automate-migration (S, GitHub)
2. Choose the right integration and automation services in Azure (ms.date September 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-functions/functions-compare-logic-apps-ms-flow-webjobs (S, GitHub)
3. Limits of automated, scheduled, and instant flows (ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/limits-and-config (S, GitHub)
4. Requests limits and allocations (ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations (S, GitHub)
5. Power Automate licensing FAQ (ms.date November 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/faqs (S, GitHub)
6. Power Automate pricing (US). Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing/ (S)
7. Differences between Standard single-tenant logic apps versus Consumption multitenant logic apps (ms.date May 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/single-tenant-overview-compare (S, GitHub)
8. Usage metering, billing, and pricing for Azure Logic Apps (ms.date July 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-pricing (S, GitHub)
9. Limits and configuration reference for Azure Logic Apps (ms.date October 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-limits-and-config (S, GitHub)
10. Create Standard logic app workflows with Visual Studio Code (ms.date October 27, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/create-standard-workflows-visual-studio-code (S, GitHub)
11. Create cross-environment parameters for workflow inputs in Azure Logic Apps (ms.date September 30, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/create-parameters-workflows (S, GitHub)
12. Set up DevOps deployment for Standard logic app workflows in single-tenant Azure Logic Apps (ms.date December 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/set-up-devops-deployment-single-tenant-azure-logic-apps (S, GitHub)
13. Authenticate access and connections to Azure resources with managed identities in Azure Logic Apps (ms.date September 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/authenticate-with-managed-identity (S, GitHub)
14. Create workflows that you can call, trigger, or nest using HTTPS endpoints in Azure Logic Apps (ms.date July 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-http-endpoint (S, GitHub)
15. Monitor and collect diagnostic data for workflows in Azure Logic Apps (ms.date September 24, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/monitor-workflows-collect-diagnostic-data (S, GitHub)
16. Call Consumption logic app workflows from Power Apps (ms.date March 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/call-from-power-apps (S, GitHub)
17. Export a single flow to a Logic App (last updated October 23, 2026). CLI for Microsoft 365 sample scripts (PnP). https://pnp.github.io/cli-microsoft365/sample-scripts/flow/export-flow-logicapp (S)
18. Export flows from Power Automate and deploy to Azure Logic Apps (former Learn URL; on December 4, 2026 it returned a redirect to the Azure feedback forum instead of the article). https://learn.microsoft.com/azure/logic-apps/export-from-microsoft-flow-logic-app-template (S)
19. Export APIs from Azure API Management to the Power Platform (ms.date October 7, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/export-api-power-platform (S, GitHub)
20. Paul Bullock: How to transition from Power Automate to Logic Apps (January 12, 2021). PnP blog. https://pnp.github.io/blog/post/how-to-transition-from-power-automate-to-logic-apps (S, competitive analysis only)
21. Introduction, module "Overview of HTTP connectors in Power Automate" (ms.date June 2, 2025; updated October 27, 2026). Microsoft Learn training. https://learn.microsoft.com/en-us/training/modules/http-connectors/1-introduction (S)
22. Azure Logic Apps pricing. Microsoft Azure. https://azure.microsoft.com/pricing/details/logic-apps (S, Round A: "First 4,000 actions free" in the Consumption row; prices shown as "$-")
23. Use environment variables for Azure Key Vault secrets (ms.date January 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/environmentvariables-azure-key-vault-secrets (S, GitHub, Round B)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`, Advanced), unit 9 "When to move flows to Logic Apps". Videos: G22qnegrSAE "Power Automate vs Azure Logic Apps: When to Migrate" and F6DLtBxLabs "Azure Logic Apps Explained: Automate Workflows No-Code" (English summaries, chapters and German transcripts reviewed).
- Scope: the beginner comparison is covered by the Power Platform Foundations unit `power-automate-vs-logic-apps`, not linked here per brief. This article stays on diagnosis, the Standard project, the hybrid call and deployment.
- Video flags: "5,000 actions per day" (G22qnegrSAE) replaced by current request limits [3][4]; "first 4,000 actions per month free" (F6DLtBxLabs): the pricing page lists "First 4,000 actions free" without a period [22], so "per month" stays unconfirmed; "about $175 per month" for the smallest Standard plan matches Microsoft's illustrative example [8]; "multiple triggers" as migration reason qualified with the one-trigger rule [7]. Event ads in the video openings ignored. Case-study numbers in the videos (90 to 10 minutes, 30 percent, 75 percent) not repeated, no source.
- Not from a source (team practice or illustration, written as advice): the diagnosis order, rule of thumb Consumption vs Standard, project layout, `local.settings.json` not committed, the minimal workflow and parameters JSON (built from the documented schema and `@appsetting` rule), the three-stage release, correlation ID advice, both worked examples and their arithmetic (3,000 × 8 = 24,000; 6,000 × 8 = 48,000).
- The YAML step follows the documented `AzureFunctionApp@2` example [12]; `appType` and names are placeholders.
- Pricing on the Azure Logic Apps pricing page showed placeholders ("$-") on December 4, 2026; only the illustrative figures from [8] are used.
- Volatile: request limits [4], prices [6][8], connector and auth support [7], timeouts [9]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the English video summaries, German transcripts and 21 sources opened today (Learn pages via raw.githubusercontent.com/MicrosoftDocs/azure-docs, power-automate-docs and power-platform; pricing page, CLI sample, PnP blog and the redirecting export URL via web fetch).

### Round A: fact check 2026-12-04

- Re-checked against the Learn source files (raw.githubusercontent.com): request limits 40,000 / 6,000 / 250,000 with up to 10 stacked Process licenses [4]; flow limits 30 days, 120 s, 100,000 per 5 minutes, 5,000 for Low [3]; Logic Apps 225 s, 90 days, 7 to 365 days, 97 days, inline code 1,024 vs 100,000 characters, 5 vs 15 s [9]; WS1 to WS3 example prices [8]; one trigger, no Entra OAuth on the Request trigger, SFTP without managed identity [7]; converter section commented out, deployment slots [1]. All confirmed.
- Corrected: the "4,000 free actions" video figure is on the Azure Logic Apps pricing page ("First 4,000 actions free", no period stated, prices as placeholders); added source [22].
- Not re-opened: the redirecting export URL [18] (writer opened it today).

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer answers "when and how to migrate" before the first H2; FAQ (7 questions), course page (2x), prev unit 8 and next unit 10 links checked against the slug list. Meta title 53, description 148 characters.
- Keyword added to one H2 ("Diagnose before you migrate Power Automate to Logic Apps").
- Expert addition: how a flow actually reads a Key Vault-backed secret environment variable (Perform an unbound action, RetrieveEnvironmentVariableSecretValue) and Secure Inputs/Outputs so the SAS URL stays out of run history; new source [23].
- Removed the sibling-unit Power Apps Premium paragraph (off-topic here, repeated across units). YAML `appType: 'functionApp'` checked against [12] (it is the default; Linux apps use `functionAppLinux`).
