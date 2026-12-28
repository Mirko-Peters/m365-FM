---
title: "Office Scripts vs Python in Power Automate: Which to Use"
summary: "Office Scripts vs Python in Power Automate: Office Scripts run Excel glue on a standard connector. Python needs Azure Functions and Premium."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [office-scripts, power-automate, python, azure-functions, custom-connectors, fabric-notebooks]
video: "-ptT_vdzqPQ"
video_title: "Stop Using Python for Power Automate Glue! (Do This Instead)"
video_date: 2026-10-26
keypoints:
  - "Power Automate cloud flows have no native Python action. Office Scripts are the built-in script surface, run through the Excel Online (Business) connector."
  - "The Excel Online (Business) connector is a Standard connector, so Microsoft 365 business licenses cover the Run script action in cloud flows."
  - "Microsoft 365 licenses don't include custom connectors. Calling Python in Azure Functions through one needs the custom connectors entitlement of Power Automate Premium and an Azure subscription."
  - "Run script is limited to 1,600 calls per user per day, 3 calls per 10 seconds and a 120-second timeout for synchronous operations."
  - "Office Scripts use TypeScript 4.0.3 and reject explicit and implicit any, which catches shape errors at compile time."
  - "My rule of thumb: Office Scripts for Excel and file chores, Python only for analytics in a Fabric notebook or a function behind a typed API."
faq:
  - q: "Can Office Scripts call an external API from a Power Automate flow?"
    a: "No. Microsoft documents that a fetch call in a script run from Power Automate fails with the error 'fetch is not defined'. Let the flow make the external call with a connector, then pass the result into the script as a parameter."
  - q: "What happens when a script runs longer than 120 seconds?"
    a: "Synchronous Power Automate operations time out after 120 seconds. Microsoft recommends optimizing the script or splitting the Excel automation into several script calls, for example one call per batch of rows."
  - q: "Do Office Scripts work in GCC or GCC High tenants?"
    a: "The Run script action is not available in sovereign clouds, including GCC, GCC High and DoD, according to the Excel Online (Business) connector reference. In those tenants you need a different pattern, such as native connector actions."
  - q: "Can I store Office Scripts centrally for a team instead of in my OneDrive?"
    a: "Yes. The Run script action always reads scripts from your OneDrive, while Run script from SharePoint library runs a script stored in a SharePoint library. Use the SharePoint option for shared flows so the script doesn't depend on one person's OneDrive."
  - q: "Can Power Automate desktop run Python scripts?"
    a: "Yes. Desktop flows have a Run Python script action, and Microsoft Learn lists Python 2.7 and Python 3.4 as the version options. That is RPA on a machine, not cloud flow glue, so it doesn't replace Office Scripts for Excel tasks in cloud flows."
---

Office Scripts vs Python in Power Automate comes down to where the code runs. Office Scripts run inside Microsoft 365 through the standard Excel Online (Business) connector, with no extra infrastructure. Python has no native action in cloud flows, so it needs Azure Functions and a custom connector, which requires Power Automate Premium. Use Office Scripts for glue and Python for analytics.

The video behind this article argues the same point with more attitude. Here I stick to what Microsoft documents: licensing tiers, limits, and the language rules that make one option safer for glue than the other.

## What is the difference between Office Scripts and Python in Power Automate?

Office Scripts are TypeScript scripts that automate Excel workbooks and run in a cloud flow through the **Run script** or **Run script from SharePoint library** action. Python reaches a cloud flow only indirectly: you host it somewhere (usually Azure Functions) and call it through a [custom connector](https://www.m365.fm/entity/custom-connectors/), which is a wrapper around a REST API.

| Criterion | Office Scripts | Python via Azure Functions |
|---|---|---|
| How a cloud flow calls it | Excel Online (Business) connector, Standard tier | Custom connector, not included in Microsoft 365 licenses |
| License for the flow maker | Microsoft 365 business license | Power Automate Premium |
| Extra infrastructure | None; scripts live in OneDrive or SharePoint | Azure subscription, function app, deployment |
| Language and typing | TypeScript 4.0.3, no `any` allowed | Python, optional typing |
| Dependencies | ExcelScript API only, no `fetch` in flows | Any package in `requirements.txt` |
| Main limits | 1,600 calls per user per day, 120-second timeout | Hosting plan limits and runtime retirements |
| Best fit | Excel, table and file chores | Statistics, ML, heavy transforms |

One caveat as of December 2026: Microsoft's connector reference labels both **Run script** actions as deprecated, without naming a replacement or an end date. Check which action your designer offers before you build a new flow.

My recommendation: if the task touches an Excel workbook, start with Office Scripts and only move to Python when the logic needs libraries TypeScript can't give you.

## Can you run Python in Power Automate cloud flows?

Not directly. Cloud flows have no Python action, so every Python call adds a service, a license tier and a place to fail. That makes Python a poor glue language. A flow that renames columns through a Python function now depends on the connector definition, the function app, its authentication and its package versions.

The licensing gap is documented. Microsoft's Power Automate licensing FAQ says users with a Microsoft 365 plan "can only access standard connectors", lists no custom connectors for Office 365 licenses, and names the custom connectors entitlement as part of Power Automate Premium. The [Azure Functions](https://www.m365.fm/entity/azure-functions/) Python reference adds the maintenance side: packages go into `requirements.txt`, a Python version change means rebuilding and redeploying the app, and the Linux Consumption plan retires on 30 September 2028.

Desktop flows are a separate case. They have a **Run Python script** action, but Microsoft Learn lists only Python 2.7 and Python 3.4 as options. That's RPA on a machine, not a basis for new cloud glue.

## Why do Office Scripts work better for Microsoft 365 glue?

Office Scripts run where the workbook lives and enforce types before anything executes. Microsoft states that Office Scripts reject an explicit `any` and treat an implicit `any` as a compile-time error. That is the "typed edge" the video talks about: a wrong shape fails in the editor, not halfway through an approval.

Parameters and return values connect the script to the flow. Microsoft's own example takes a value from a Forms response, adds it to a table and returns the average:

```TypeScript
function main(workbook: ExcelScript.Workbook, newData: string): number {
  // Add the new data to the table.
  const table = workbook.getTable("SurveyTable");
  table.addRow(-1, [newData]);

  // Get the current satisfaction total.
  const satisfactionColumn = table.getColumnByName("Current Satisfaction");
  const values = satisfactionColumn.getRangeBetweenHeaderAndTotal().getValues();
  let total = 0.0;
  values.forEach((value) => {
    total += value[0] as number;
  });

  // Return the average satisfaction.
  return total / values.length;
}
```

The parameter is a `string` because the Forms action returns strings. The `number` return value appears as dynamic content in the next flow step. No container, no secret store, no extra deployment.

## What are the Office Scripts limits in Power Automate?

The limits are tight enough to plan around:

- **1,600 Run script calls per user per day**, which resets at 12:00 AM UTC, and at most 3 calls per 10 seconds before throttling (HTTP 429).
- **120-second timeout** for synchronous operations. Split long jobs into several calls.
- **5 MB** per request and response in Excel on the web, **five million cells** per range, **25 MB** maximum workbook size for the connector, and about 28.6 MB for the parameters passed to Run script.
- **No `fetch`**: external calls fail with "fetch is not defined" when the script runs from a flow.
- **No sovereign clouds** for Run script, including GCC and GCC High. ISO strict workbooks return a BadGateway error.

My rule of thumb: if a flow loops over rows and calls Run script once per row, rewrite it to pass the whole batch in one call. That single change usually keeps you far from the daily limit. For error handling around these calls, see [try-catch and logging in Power Automate](https://www.m365.fm/community/u/mirko-p/blog/power-automate-try-catch-logging-nested-child-flows/).

## When should you still use Python with Power Automate?

Use Python when the work is real computation: forecasting, outlier detection, ML scoring or transforms that need libraries such as pandas. Keep it out of renames, approvals and file moves.

The cleanest home in Microsoft's stack is a [Fabric notebook](https://www.m365.fm/entity/fabric-notebooks/). The pure Python notebook runs on a single node with 2 vCores and 16 GB by default, uses Python 3.12 as the default kernel, and ships with DuckDB, Polars and scikit-learn. A notebook can be started through the Fabric Job Scheduler API (`jobType=RunNotebook`), which supports service principal authentication, and it can hand back a result with `mssparkutils.notebook.exit()`.

The pattern: the flow orchestrates, Python computes, and they meet at a contract. Define the input and output shape up front, validate the output before you write it anywhere, and pin library versions in the notebook or function.

## How do you move Python glue to Office Scripts?

Audit first, then migrate the boring parts:

1. **Tag every Python call** in your flows as glue (rename, dedupe, split, copy) or analytics (models, statistics).
2. **Rewrite glue tasks** as Office Scripts with typed parameters and a typed return value.
3. **Store shared scripts in SharePoint** and call them with Run script from SharePoint library, so they don't depend on one person's OneDrive.
4. **Treat scripts as code**: clear verb-noun names, a review before changes, previous versions kept for rollback.
5. **Retire the custom connector** once no flow calls it, and remove the function app's permissions.

My recommendation: start with the one flow that fails most often. Fixing it gives you a measurable before-and-after for the rest. If you're new to flow design, [how to use Power Automate](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/) covers the basics first.

## Sources

- https://learn.microsoft.com/en-us/office/dev/scripts/develop/power-automate-integration
- https://learn.microsoft.com/en-us/office/dev/scripts/testing/platform-limits
- https://learn.microsoft.com/en-us/office/dev/scripts/develop/typescript-restrictions
- https://learn.microsoft.com/en-us/connectors/excelonlinebusiness/
- https://learn.microsoft.com/en-us/connectors/custom-connectors/
- https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/faqs
- https://learn.microsoft.com/en-us/azure/azure-functions/functions-reference-python
- https://learn.microsoft.com/en-us/power-automate/desktop-flows/actions-reference/scripting
- https://learn.microsoft.com/en-us/fabric/data-engineering/using-python-experience-on-notebook
- https://learn.microsoft.com/en-us/fabric/data-engineering/notebook-public-api
