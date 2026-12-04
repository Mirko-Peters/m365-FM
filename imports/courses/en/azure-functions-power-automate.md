# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Functions with Power Automate: Replace Script Glue (56 characters) |
| Meta description | Call Azure Functions from Power Automate through an Entra-secured custom connector, and know when Office Scripts, connector code or inline code fit better. (155 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-functions-power-automate/` |
| Main keyword | Azure Functions Power Automate |
| Search intent | How-to and decision for developers: "Where should custom code live when a flow needs logic that expressions cannot do, and how do I call an Azure Function from Power Automate safely?" Audience: Power Platform developers who have inherited Python or PowerShell scripts glued to flows |
| Secondary keywords | call Azure Function from Power Automate, custom connector Azure Function, custom connector custom code C#, Office Scripts Power Automate limits, Logic Apps inline code, Flex Consumption plan, function key vs Entra ID, Run Python script desktop flow, async 202 pattern Power Automate |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4220 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Azure Functions with Power Automate custom connector call function from flow". The first page holds the Microsoft Learn tutorial for a custom connector to an Entra-secured web API, a 2019 release note about connecting custom connectors to Azure services, two Microsoft archive blog posts from the Flow era, several community forum threads, a Tech Community post about connector architecture, a GitHub proxy sample and older slide decks.

| Page | approx. words | Strengths | Gaps for a developer |
|---|---|---|---|
| Learn: custom connector for an Entra-secured web API | 1,500 | exact app registration and connector steps | built for ASP.NET on App Service; no Functions specifics, no decision on where code should live |
| Archive blogs and 2019 release notes | 500 to 1,000 | the basic idea | written for Microsoft Flow and old portals |
| Community threads | short | real errors (timeouts, auth) | no structure, often function keys in plain URLs |

**Gaps this article fills:** No ranking page compares all places where a Power Platform developer can put custom logic (expressions, Office Scripts, custom connector code, Logic Apps inline code, Azure Functions, Dataverse plug-ins) with their current limits, then shows a typed, Entra-secured Azure Function behind a custom connector with the async pattern for long work. This article does that with limits and hosting facts as of December 2026.

---

# Azure Functions with Power Automate: Replace Fragile Script Glue with Typed Code

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** When a flow needs real code, put it in an Azure Function with a small, typed HTTP contract, describe it with OpenAPI, and call it from Power Automate through a custom connector secured with Microsoft Entra ID [2][4][6]. Keep work under 120 seconds per call, because that is the flow's synchronous limit; for longer jobs, answer with 202 and let the flow poll [15][7]. Smaller jobs fit better elsewhere: C# custom code inside the connector for payload fixes up to 2 minutes, Office Scripts for Excel workbooks, and inline code if the workflow already runs in Logic Apps Standard [1][11][16]. Avoid scripts on a desktop or a VM that a flow calls through a gateway.

> **Key takeaways**
> - Custom connectors are a premium capability. The flow owner or caller needs Power Automate Premium ($15 per user/month) or the flow needs a Process license [20][21].
> - HTTP-triggered functions must answer within 230 seconds, whatever `functionTimeout` says. Power Automate waits 120 seconds for a synchronous response [7][15].
> - Use the Flex Consumption plan for new serverless apps. The Linux Consumption plan retires on September 30, 2028 [8][9].
> - Function keys are shared secrets in a header or query string. For connectors, prefer App Service authentication with Entra ID or API Management in front [5][6].
> - Connector custom code: C#, .NET Standard 2.0, one script file up to 1 MB, 2-minute limit, no on-premises gateway [1].
> - Office Scripts in flows: 1,600 Run script calls per user per day, 120-second timeout, and no external API calls under normal circumstances [11][13].

> **About this unit:** This is unit 10 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm for professional developers. It is about where custom code belongs when a flow needs it, and how to call an Azure Function from a flow without fragile glue. The previous unit covered [when to move flows to Logic Apps](https://www.m365.fm/learn/course/power-platform-developer-advanced/logic-apps-for-power-platform-developers/); the next unit covers [Copilot in Power Automate for flows and expressions](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-in-power-automate-expressions/).

## What the unit video argues, and how this article uses it

The video makes a strong case that Python is a poor glue language inside the Microsoft stack. In Power Automate, Python needs an Azure Function or a custom connector, which brings cost, secrets, version drift and hard debugging. The video then proposes TypeScript-style Office Scripts, Copilot and a typed agent with bounded tools for orchestration, and keeps Python for analytics in Fabric notebooks and Dataflow Gen2. It closes with a 30-day plan: audit, migrate trivial glue, refactor dataflows, then introduce an agent with typed tool contracts and review gates.

This article takes the developer view of the same problem. The core idea from the video carries over: **typed boundaries**. Whatever language you use, the code that a flow calls should have a declared input schema, a declared output schema, its own identity and its own logs. That is exactly what an Azure Function behind an OpenAPI-described custom connector gives you.

Two points to read with care:

- The video treats Python itself as the problem. Python is fully supported in Azure Functions with a decorator-based programming model [10]. The real problem is untyped, unowned scripts: a `.py` file on a VM, credentials in the script, no tests, no deployment. A typed Python function with tests and a pipeline is fine glue.
- Office Scripts are a good replacement for Excel macros and Excel-centric glue, but they are not a general-purpose runtime. External API calls from a script are supported only when the script runs in the Excel application, "not through Power Automate under normal circumstances" [13].

Agent orchestration is covered later in the course (units 15 to 19). This unit stays with code that a flow calls.

## The glue ladder: where should custom code live?

Before you write a function, check whether a lighter option fits. Climb only as high as you must.

| Rung | Where the code runs | Good for | Hard limits (as of December 2026) |
|---|---|---|---|
| 1. Expressions and built-in actions | Inside the flow | String, date, JSON shaping, Select, Filter array | Readability; each action counts as a Power Platform request [15] |
| 2. Office Scripts | Excel on the web, called with **Run script** | Workbook formatting, table logic, reports | 1,600 calls per user per day, 120 s, parameters up to about 28.6 MB [11]; external calls not supported from flows under normal circumstances [13] |
| 3. Custom connector custom code | Connector runtime, C# | Request and response transformation, small calculations | .NET Standard 2.0, one file, 1 MB, 2 minutes, allowed namespaces only, no gateway, `Context.SendAsync` only reaches public endpoints [1] |
| 4. Logic Apps inline code | Logic Apps Standard workflow | Code inside a workflow that already runs in Azure | JavaScript up to 100,000 characters and 15 s; C# and PowerShell scripts up to 10 minutes [16][17][18] |
| 5. Azure Function behind a custom connector | Your function app | Real logic, libraries, tests, any supported language | HTTP response within 230 s; flow waits 120 s synchronously [7][15] |
| 6. Dataverse plug-in or custom API | Dataverse event pipeline | Logic that must run inside the Dataverse transaction | Covered in unit 4 on [Dataverse Web API and plug-ins](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/) |

Three questions decide most cases:

1. **Does the logic belong to the data?** If it must run whenever a Dataverse row changes, whoever changes it, it belongs in a plug-in or custom API, not in a flow.
2. **Does it need libraries, tests or more than a few seconds?** Then rung 5.
3. **Does it only reshape the payload of one API?** Then rung 3 keeps it inside the connector and saves a hop.

### What not to use as glue

The desktop flow action **Run Python script** still offers only Python 2.7 and Python 3.4, with 2.7 as the default [14]. Both versions are long out of support upstream. A cloud flow that calls a desktop flow to run such a script adds a machine, a gateway or bot license, and an old runtime. Replace it with a function. The same applies to scripts on a VM triggered over a file share or by a scheduled task: no identity, no logs that the flow can see, and no deployment history.

## Azure Functions basics that matter for flows

**Hosting plan.** Microsoft now labels the classic Consumption plan as legacy and recommends Flex Consumption for new serverless apps. The Linux Consumption plan retires on September 30, 2028 [9]. Flex Consumption is Linux-only, scales to zero, supports virtual network integration and optional always-ready instances, and lets you choose instance memory: 2,048 MB is the recommended default, with 512 MB and 4,096 MB as options [8]. Billing is execution time plus any always-ready instances [8].

**Timeouts.** The `functionTimeout` setting in `host.json` controls execution time, but "regardless of the function app timeout setting, 230 seconds is the maximum amount of time that an HTTP triggered function can take to respond to a request" [7]. For longer work, Microsoft points to the Durable Functions async pattern or to returning an immediate response and deferring the work [7].

**Power Automate side.** An outbound synchronous request from a flow times out after 120 seconds. Asynchronous requests can be configured up to 30 days [15]. So the practical contract for a function called from a flow is: answer in well under 120 seconds, or answer with 202 and a status URL.

**Languages.** Functions supports C#, F#, JavaScript, Java, Python and PowerShell [22]. For Python, use the v2 model, where triggers and bindings are decorators in `function_app.py` [10].

## Build a typed Azure Function for Power Automate

The example: a flow receives supplier invoices as JSON from several sources. Each source formats dates, amounts and VAT IDs differently. A team member had written a Python script on a VM to normalize them. We replace it with an HTTP function.

### Step 1: define the contract first

Write the request and response schema before the code. This becomes the OpenAPI definition for the connector.

```yaml
swagger: "2.0"
info:
  title: Invoice Normalizer
  version: "1.0"
host: fn-invoice-normalizer.azurewebsites.net
basePath: /api
schemes: [https]
consumes: [application/json]
produces: [application/json]
paths:
  /normalize-invoice:
    post:
      operationId: NormalizeInvoice
      summary: Normalize one supplier invoice
      parameters:
        - in: body
          name: body
          required: true
          schema:
            type: object
            required: [source, invoiceDate, amount]
            properties:
              source: { type: string }
              invoiceDate: { type: string }
              amount: { type: string }
              vatId: { type: string }
      responses:
        "200":
          description: Normalized invoice
          schema:
            type: object
            properties:
              invoiceDate: { type: string, format: date }
              amountCents: { type: integer }
              vatId: { type: string }
              warnings: { type: array, items: { type: string } }
        "400":
          description: Invalid input
```

The host name is a placeholder. Make each `operationId` unique; duplicate operation IDs make the OpenAPI document invalid [2].

### Step 2: write the function

A Python v2 function with input validation and a typed response:

```python
import json
import logging
import re
from datetime import datetime
from decimal import Decimal, InvalidOperation

import azure.functions as func

app = func.FunctionApp(http_auth_level=func.AuthLevel.ANONYMOUS)

DATE_FORMATS = ("%Y-%m-%d", "%d.%m.%Y", "%m/%d/%Y")


def parse_date(value: str) -> str:
    for fmt in DATE_FORMATS:
        try:
            return datetime.strptime(value.strip(), fmt).date().isoformat()
        except ValueError:
            continue
    raise ValueError(f"Unknown date format: {value}")


def parse_amount_cents(value: str) -> int:
    cleaned = value.replace(" ", "")
    if re.search(r",\d{2}$", cleaned):
        cleaned = cleaned.replace(".", "").replace(",", ".")
    else:
        cleaned = cleaned.replace(",", "")
    try:
        return int((Decimal(cleaned) * 100).quantize(Decimal("1")))
    except InvalidOperation as exc:
        raise ValueError(f"Invalid amount: {value}") from exc


@app.route(route="normalize-invoice", methods=["POST"])
def normalize_invoice(req: func.HttpRequest) -> func.HttpResponse:
    body = None
    try:
        body = req.get_json()
        result = {
            "invoiceDate": parse_date(body["invoiceDate"]),
            "amountCents": parse_amount_cents(body["amount"]),
            "vatId": re.sub(r"\s", "", body.get("vatId") or "").upper(),
            "warnings": [],
        }
        if not result["vatId"]:
            result["warnings"].append("Missing VAT ID")
        return func.HttpResponse(json.dumps(result), status_code=200,
                                 mimetype="application/json")
    except (ValueError, KeyError) as exc:
        logging.warning("Rejected invoice from %s: %s", body.get("source") if isinstance(body, dict) else "?", exc)
        return func.HttpResponse(json.dumps({"error": str(exc)}), status_code=400,
                                 mimetype="application/json")
```

Why `ANONYMOUS` here: the function sits behind App Service authentication with Entra ID (step 3), so the platform rejects unauthenticated calls before the code runs [6]. If you do not use platform authentication, keep `FUNCTION` level and send the key in the `x-functions-key` header, never in a URL that ends up in run history [5].

Write unit tests for `parse_date` and `parse_amount_cents`. That is the part the old script never had.

### Step 3: secure it with Entra ID

Microsoft's tutorial for a custom connector to a secured web API uses two app registrations in the same directory [2]:

| Registration | Purpose | Key settings |
|---|---|---|
| API app (for the function) | Protects the function app through App Service authentication | Reply URL `https://<your-root-url>/.auth/login/aad/callback` |
| Connector app | Lets the connector get tokens for the API with delegated permission | Reply URL `https://msmanaged-na.consent.azure-apim.net/redirect`, client secret |

Then turn on App Service authentication with Microsoft Entra ID for the function app, and in the connector's security tab set the client ID and secret of the connector app and the resource URI of the API app [2]. Microsoft's Functions security guide lists the same platform feature as an option, alongside API Management in front of the function app with IP restrictions [6].

Check the redirect URL in the connector's **Security** tab after you save it; if it differs from the one above, register the URL the connector shows. Plan for secret expiry. The tutorial advises renewing the connector's client secret before it expires and updating the connector with the new value [2].

### Step 4: create the custom connector

Two routes:

- **Import the OpenAPI file** in Power Automate under custom connectors, then set the Entra ID security settings from step 3 [2].
- **Through API Management:** import the function app into API Management and use **Create a connector** from the API Management portal; the API then appears under custom connectors in your environment [3]. This route also gives you policies for rate limits and authentication [6].

Put the connector in a solution, together with the flows that use it. Connection references and environment variables carry the host name and connection per environment.

### Step 5: call it from the flow

In the flow, add the custom connector action **Normalize one supplier invoice**. Its inputs and outputs come from the OpenAPI schema, so makers see typed fields such as `amountCents` instead of parsing a raw HTTP body. Add a **Configure run after** branch for the 400 response so invalid invoices go to a review list instead of failing the whole run.

## When the work takes longer than two minutes

Some glue jobs are slow: a PDF render, a call to a slow supplier API, a large file conversion. The function then must not hold the flow's connection open.

Use the async request-reply pattern:

1. The flow calls the function. The function validates the input, queues the job (for example in a storage queue or Service Bus) and returns **202 Accepted** with a `Location` header that points to a status endpoint.
2. The flow waits for the final result. When the workflow engine gets `202 Accepted` with a valid `location` header, it polls that URL (after one second, or after the `retry-after` value) until it gets a non-202 response; Microsoft documents this for the Azure Logic Apps engine [27], and Power Automate uses the same 202-plus-location contract for asynchronous responses [26]. If your status endpoint does not follow that contract, poll it with an Until loop instead. Power Automate allows asynchronous outbound requests of up to 30 days [15].
3. A queue-triggered function does the work and stores the result.
4. The status endpoint returns 202 while the job runs and 200 with the result when it is done.

Durable Functions implements this pattern for you with its HTTP status API, which is what Microsoft recommends for long HTTP-triggered work [7]. Whatever you choose, never raise `functionTimeout` and hope; the 230-second HTTP ceiling stays [7].

## Option 3 in detail: custom code inside the connector

If the only job is to reshape requests or responses of one API, a function is overkill. Custom connectors can run C# code on each call. The class must be named `Script` and inherit from `ScriptBase`; when code is present, "it takes precedence over the codeless definition" [1].

```csharp
public class Script : ScriptBase
{
    public override async Task<HttpResponseMessage> ExecuteAsync()
    {
        if (this.Context.OperationId != "NormalizePhone")
        {
            return await this.Context.SendAsync(this.Context.Request, this.CancellationToken)
                                     .ConfigureAwait(false);
        }

        var body = await this.Context.Request.Content.ReadAsStringAsync().ConfigureAwait(false);
        var input = JObject.Parse(body);
        var raw = (string)input["phone"] ?? string.Empty;
        var digits = Regex.Replace(raw, "[^0-9+]", string.Empty);

        var response = new HttpResponseMessage(HttpStatusCode.OK);
        response.Content = CreateJsonContent(new JObject { ["phone"] = digits }.ToString());
        return response;
    }
}
```

Limits to respect [1]:

- .NET Standard 2.0 and an allow list of namespaces (for example `System.Net.Http`, `System.Text.RegularExpressions`, `Newtonsoft.Json`).
- One script file per connector, up to 1 MB.
- Execution must finish within 2 minutes. This limit applies to newly created connectors; existing connectors must be updated to get it.
- No on-premises data gateway, and `Context.SendAsync` uses a public endpoint, so it cannot reach private endpoints.

Use it for header fixes, response flattening, simple validation or turning a non-JSON response into JSON. Anything with state, secrets beyond the connector's auth, or tests worth writing belongs in a function.

## Option 2 in detail: Office Scripts in flows

Office Scripts are TypeScript-based scripts that a flow runs against an Excel workbook with the Excel Online (Business) actions **Run script** (script in OneDrive) or **Run script from SharePoint library** [12]. They are the right replacement for VBA or Python that only manipulates a workbook.

Limits as of December 2026 [11][13]:

| Limit | Value |
|---|---|
| Run script calls per user per day | 1,600, reset at 00:00 UTC |
| Timeout for a synchronous call from Power Automate | 120 seconds |
| Parameter size | 30,000,000 bytes (about 28.6 MB) |
| External calls (`fetch`) | Excel application only, not through Power Automate under normal circumstances; not for scripts stored on SharePoint |
| Credentials | No sign-in or OAuth flows; no infrastructure to store keys |

Microsoft also warns that the Run script action gives users of the Excel connector "significant access to your workbook and its data" [12]. Treat scripts like code: keep them in a shared location, review changes, and do not let a script become a hidden integration point.

## Option 4: inline code when the workflow already lives in Logic Apps

If you moved the process to Logic Apps Standard in the previous unit, inline code is often enough:

| Inline action | Runtime | Limits |
|---|---|---|
| Execute JavaScript Code | Node.js 16 in Standard, Node.js 20.9.0 in Consumption [19] | Standard: 100,000 characters, 15 seconds; Consumption: 1,024 characters, 5 seconds [16] |
| Execute CSharp Script Code | Standard only | 10 minutes run duration, 100 MB output [17] |
| Execute PowerShell Code | Standard only | 10 minutes run duration, 100 MB output [18] |

Consumption workflows also need an integration account for JavaScript [19]. When a Standard workflow calls an Azure Function with the built-in Functions action, it supports only query-string key authentication, and the connection breaks if you renew the key [25]. Plan key rotation with the connection, or call the function over HTTP with managed identity and platform authentication.

## Operate the function like a product

- **Logs:** enable Application Insights and log the flow run ID that the flow passes in the body. Support then finds both sides of a failed call.
- **Secrets:** app settings are encrypted, and you can point them at Azure Key Vault with Key Vault references [6].
- **Least privilege:** run the function app with the lowest possible permissions and use a managed identity for downstream Azure resources [6].
- **Versioning:** version the API path (`/v1/normalize-invoice`) and the connector. Never change a response schema in place, because every flow that uses the connector depends on it.
- **Deployment:** deploy from a pipeline. Microsoft does not recommend FTP deployment for function code [6]. The course covers pipelines in unit 12 on [Azure DevOps with Power Platform Build Tools](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/).
- **Ownership:** each function has an owner, a repository and a runbook. That single change removes most of the "fragile glue" the video describes.

## Worked example: retiring the VM script

*Illustrative example. Numbers are ours.*

**Before:** A scheduled flow copies supplier files to a file share. A Windows scheduled task on a VM runs a Python script every 15 minutes, normalizes the files and writes a CSV. A second flow picks up the CSV and writes rows to Dataverse. Failures show up as "no new rows" two days later. The script uses a service account password stored in a config file.

**After:**

1. The first flow reads each file and calls **NormalizeInvoice** on the custom connector for each invoice.
2. The function runs on Flex Consumption with 2,048 MB instances [8], authenticated by App Service authentication with Entra ID [2][6].
3. Invalid invoices return 400 and go to a review list in Dataverse; valid ones are written directly.
4. The VM, the scheduled task and the config file password are removed.

**Request budget check:** 500 invoices a day, each with 1 connector call, 1 Dataverse write and the loop step, is about 1,500 requests per day, well inside the 40,000 a Premium user gets per 24 hours [23]. The license cost is the flow owner's Power Automate Premium license, which custom connectors require anyway [20][21].

**What the team gained:** typed fields in the flow, a 400 path for bad data, unit tests on the parsing, logs with the flow run ID, and one deployable artifact.

## Common mistakes

- **Function keys in URLs.** A `?code=` key in an HTTP action URL lands in flow definitions and exports. Use a header, a secret environment variable, or better, Entra ID [5][6].
- **Waiting synchronously for slow work.** The flow gives up at 120 seconds and the HTTP function at 230 seconds [7][15]. Use 202 and polling.
- **New apps on the legacy Consumption plan.** Start on Flex Consumption; Linux Consumption retires in 2028 [8][9].
- **Using the plain HTTP action everywhere.** It works, but makers see an untyped body, and every flow carries its own copy of URL and auth. A custom connector centralizes both [2].
- **Expecting Office Scripts to call APIs from a flow.** External calls are not supported through Power Automate under normal circumstances [13].
- **Putting secrets into connector custom code.** The code runs per call with the connector's auth; it has no secret store [1].
- **Business rules in glue that belong in Dataverse.** If the rule must hold for every write, use a plug-in (unit 4).
- **Desktop flow Python as a shortcut.** It runs Python 2.7 or 3.4 [14].

## Limits and licensing (as of December 2026)

| Item | Value | Source |
|---|---|---|
| Custom connectors in flows | Premium capability; Power Automate Premium $15 per user/month, Process $150 per bot/month, paid yearly | [20][21] |
| Premium user request budget | 40,000 Power Platform requests per 24 hours | [23] |
| Flow synchronous outbound request | 120 seconds; asynchronous up to 30 days | [15] |
| HTTP-triggered function response | 230 seconds maximum | [7] |
| Flex Consumption | Linux only, scale to zero, VNet, 512/2,048/4,096 MB instances | [8] |
| Linux Consumption plan | Retires September 30, 2028 | [9] |
| Connector custom code | C#, .NET Standard 2.0, 1 MB, 2 minutes, no gateway | [1] |
| Office Scripts from flows | 1,600 calls per user per day, 120 s | [11] |
| Logic Apps inline JavaScript (Standard) | 100,000 characters, 15 s | [16] |

Copilot Studio agent flows use Copilot Credits instead of Power Platform requests [23]. Azure Functions costs depend on region and usage; use the Azure pricing calculator.

## FAQ

### How do I call an Azure Function from Power Automate?

Describe the function with OpenAPI, protect it with App Service authentication and Entra ID, and create a custom connector from the OpenAPI file or through API Management [2][3]. The flow then calls a typed action. The plain HTTP action with a function key also works, but it is harder to secure and reuse [5].

### Do I need a premium license to use Azure Functions in a flow?

Yes, in practice. Custom connectors and the HTTP action are premium capabilities, so the flow needs a Power Automate Premium user context or a Process license [20][24].

### What is the timeout for an Azure Function called from Power Automate?

The flow waits 120 seconds for a synchronous response [15]. The function's HTTP trigger can respond for up to 230 seconds, but the flow gives up first [7]. For longer work, return 202 with a status URL.

### Can Office Scripts replace Python in Power Automate?

For Excel workbook logic, yes. Office Scripts run from a flow with the Run script action, with 1,600 calls per user per day and a 120-second limit, and they cannot call external APIs when run from a flow under normal circumstances [11][13].

### Can I write C# code in a custom connector?

Yes. Add a `Script` class that inherits `ScriptBase`. It must finish in 2 minutes, fit in 1 MB, target .NET Standard 2.0 and use only allowed namespaces; the on-premises gateway is not supported [1].

### Which Azure Functions plan should I use for Power Automate?

For new apps, Flex Consumption: it scales to zero, supports virtual networks and optional always-ready instances against cold starts [8]. The Linux Consumption plan retires on September 30, 2028 [9].

### Can I still run Python scripts in Power Automate Desktop?

The Run Python script action exists, but it supports only Python 2.7 and 3.4 [14]. Use an Azure Function for new Python logic.

## Conclusion and next steps

Fragile glue is not a language problem. It is code without a contract, an identity, logs or a deployment. Use the lightest rung that fits: expressions, Office Scripts for workbooks, connector custom code for payload fixes, inline code in Logic Apps Standard. When you need real code, write an Azure Function with a typed OpenAPI contract, secure it with Entra ID, expose it as a custom connector, and respect the 120-second flow limit with a 202 pattern for long work [1][2][7][15].

**Your next steps**

- [ ] List every script your flows depend on: VM tasks, desktop flow Python, Office Scripts, HTTP calls with keys
- [ ] Place each on the glue ladder and mark the ones that need a function
- [ ] Build one function on Flex Consumption with an OpenAPI contract, unit tests and Entra ID authentication
- [ ] Wrap it in a custom connector inside a solution and replace one HTTP action
- [ ] Continue with unit 11 on [Copilot in Power Automate for expressions](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-in-power-automate-expressions/), revisit unit 9 on [moving flows to Logic Apps](https://www.m365.fm/learn/course/power-platform-developer-advanced/logic-apps-for-power-platform-developers/), see unit 17 on [MCP and custom connectors](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-mcp-custom-connector/), or go back to the [course overview](https://www.m365.fm/learn/course/power-platform-developer-advanced/)

Glossary on m365.fm: [Azure Functions](https://www.m365.fm/entity/azure-functions/), [Consumption plan](https://www.m365.fm/entity/azure-functions-consumption-plan/), [triggers and bindings](https://www.m365.fm/entity/azure-functions-triggers-and-bindings/), [custom connectors](https://www.m365.fm/entity/custom-connectors/), [Office Scripts](https://www.m365.fm/entity/office-scripts/), [Azure API Management](https://www.m365.fm/entity/azure-api-management/), [Dataverse custom API](https://www.m365.fm/entity/dataverse-custom-api/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. Pages marked "GitHub" were read from the public source files on raw.githubusercontent.com (MicrosoftDocs/azure-docs, MicrosoftDocs/power-automate-docs, MicrosoftDocs/power-platform, OfficeDev/office-scripts-docs) because web fetches were rate-limited; "ms.date" is the date in that file. The URL given is the published Learn page.

1. Use custom code in a custom connector (last updated September 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/connectors/custom-connectors/write-code (S)
2. Create a custom connector for a web API (last updated February 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/connectors/custom-connectors/create-web-api-connector (S)
3. Export APIs from Azure API Management to the Power Platform (ms.date October 7, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/api-management/export-api-power-platform (S, GitHub)
4. Azure Functions HTTP trigger (ms.date September 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-functions/functions-bindings-http-webhook-trigger (S, GitHub)
5. Work with access keys in Azure Functions (ms.date September 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-functions/function-keys-how-to (S, GitHub)
6. Securing Azure Functions (ms.date January 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-functions/security-concepts (S, GitHub)
7. Azure Functions scale and hosting (ms.date November 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-functions/functions-scale (S, GitHub)
8. Azure Functions Flex Consumption plan hosting (ms.date November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-functions/flex-consumption-plan (S, GitHub)
9. Azure Functions Consumption plan hosting (legacy) (ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-functions/consumption-plan (S, GitHub)
10. Python developer reference for Azure Functions (ms.date September 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python (S, GitHub)
11. Platform limits and requirements with Office Scripts (ms.date October 24, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/office/dev/scripts/testing/platform-limits (S, GitHub)
12. Run Office Scripts with Power Automate (ms.date February 8, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/office/dev/scripts/develop/power-automate-integration (S, GitHub)
13. External API call support in Office Scripts (ms.date January 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office/dev/scripts/develop/external-calls (S, GitHub)
14. Scripting actions reference, desktop flows (ms.date October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting (S, GitHub)
15. Limits of automated, scheduled, and instant flows (ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/limits-and-config (S, GitHub)
16. Limits and configuration reference for Azure Logic Apps, Inline Code action limits (ms.date October 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-limits-and-config (S, GitHub)
17. Add and run C# scripts with Standard workflows in Azure Logic Apps (ms.date November 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/add-run-csharp-scripts (S, GitHub)
18. Add and run PowerShell scripts in Standard workflows (ms.date November 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/add-run-powershell-scripts (S, GitHub)
19. Run JavaScript in workflows (ms.date October 9, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/add-run-javascript (S, GitHub)
20. Power Automate licensing FAQ (ms.date November 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/faqs (S, GitHub)
21. Power Automate pricing (US). Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing/ (S)
22. Choose the right integration and automation services in Azure (ms.date September 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-functions/functions-compare-logic-apps-ms-flow-webjobs (S, GitHub)
23. Requests limits and allocations (ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations (S, GitHub)
24. Introduction, module "Overview of HTTP connectors in Power Automate" (ms.date June 2, 2025; updated October 27, 2026). Microsoft Learn training. https://learn.microsoft.com/en-us/training/modules/http-connectors/1-introduction (S)
25. Differences between Standard single-tenant logic apps versus Consumption multitenant logic apps (ms.date May 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/single-tenant-overview-compare (S, GitHub)
26. Use asynchronous responses (ms.date July 10, 2025). Microsoft Learn, Power Automate guidance. https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/asychronous-flow-pattern (S, GitHub, Round A)
27. Create custom APIs you can call from Azure Logic Apps, section on the asynchronous polling pattern (ms.date July 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-create-api-app (S, GitHub, Round A)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`, Advanced), unit 10 "Code glue without Python scripts". Video: -ptT_vdzqPQ "Power Automate Glue Code: Office Scripts Instead of Python" (English summary, chapters and German transcript reviewed).
- Scope: developer view (where code lives, typed function, connector, async). The video's agent orchestration and Fabric/Dataflow Gen2 parts are only mentioned, because units 15 to 19 cover agents and the audience is pro developers.
- Video flags: "Python is the wrong glue" qualified (Python is supported in Functions [10]; the problem is untyped, unowned scripts); Office Scripts presented with their limits, including no external calls from flows [13]. The video's 30-day playbook is not repeated.
- Not from a source (team practice or illustration, written as advice): the glue ladder order and the three decision questions, the OpenAPI example, the Python function and C# connector code (built from documented APIs: Python v2 decorators [10], `Script`/`ScriptBase`/`ExecuteAsync` [1]), versioning and ownership advice, the worked example and its arithmetic (500 × 3 = 1,500 requests per day).
- Async: engine polling of a 202 `location` header is documented for Azure Logic Apps [27]; for Power Automate it is documented from the callee side [26] and the caller-side polling is inferred from the shared engine. The action-level "Asynchronous pattern" setting name is not named in the article.
- Volatile: hosting plans and retirement date [8][9], connector code limits [1], Office Scripts limits [11], prices [21]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the English video summary, German transcript and 25 sources opened today (Learn pages via raw.githubusercontent.com; connector pages, pricing page and Learn training via web fetch).

### Round A: fact check 2026-12-04

- Re-checked against the Learn source files: 230-second HTTP ceiling [7]; Linux Consumption retirement on September 30, 2028 [9]; Flex Consumption 512/2,048/4,096 MB [8]; flow limits 120 s sync, 30 days async [15]; Office Scripts 1,600 calls, 120 s, 30,000,000 bytes [11]; Run Python script 2.7/3.4 [14]; Logic Apps inline code limits [16]; request limits [23]. All confirmed.
- Corrected: the 202 polling step now cites the documented engine behavior (polls `location` until a non-202 response, `retry-after`) [27] and the Power Automate asynchronous response contract [26]; caller-side polling in Power Automate is marked as inferred from the shared engine.
- Not re-opened: connector custom code [1] and web API connector [2] pages (writer opened them today).

### Round B: critic/SEO/expert 2026-12-04

- Search intent "Azure Functions Power Automate" answered in the short answer before the first H2 (how to call, security, timeout, alternatives). FAQ 7 questions, course page 2x, prev unit 9 and next unit 11 links correct. Meta title 56, description 155 characters.
- Keyword added to one H2 ("Build a typed Azure Function for Power Automate").
- Code fix: `body.get("vatId") or ""` so a JSON `null` VAT ID no longer raises an uncaught TypeError (500 instead of a warning).
- Expert addition: check the redirect URL that the connector's Security tab shows; the tutorial [2] (rechecked today via web fetch) still lists only the shared `msmanaged-na` URL.
- Removed the off-topic sibling-unit Power Apps Premium sentence.
