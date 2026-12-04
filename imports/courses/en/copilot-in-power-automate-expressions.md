# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot in Power Automate: Build and Fix Expressions (52 characters) |
| Meta description | Use Copilot in Power Automate to draft flows and to create, update and fix expressions, then review the output like code. Limits as of December 2026. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-in-power-automate-expressions/` |
| Main keyword | Copilot in Power Automate expressions |
| Search intent | How-to for developers: "How do I use Copilot in Power Automate to write and fix expressions and flows, where does it fail, and how do I check its output before it reaches production?" Audience: pro developers and technical makers who already write workflow expressions by hand |
| Secondary keywords | Copilot expression assistant, create expression with Copilot, fix invalid expression Power Automate, troubleshoot in Copilot, Copilot in automation center FetchXML, Power Automate plugin GitHub Copilot CLI, Copilot cloud flows limitations, Power Automate expression cookbook |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4205 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Copilot in Power Automate cloud flows designer expression assistant". Page one holds Microsoft Learn pages (create a cloud flow with Copilot, the expression assistant how-to, the tips page "copilot cloud flows tips", the Copilot FAQ, the expression assistant FAQ), an old release plan entry from 2024 wave 2, a Learn training module on editing flows with Copilot, a vendor review of Power Automate Copilot on kissflow.com, and a Message Center mirror.

| Page | approx. words | Strengths | Gaps for a developer |
|---|---|---|---|
| Learn: expression assistant how-to | 550 | the three scenarios (create, update, fix) with screenshots | no review checklist, no list of expression traps, no testing advice |
| Learn: Copilot cloud flows tips | 1,500 | honest list of what Copilot cannot do, good prompt patterns | no worked expression example, no link to automation center queries or the terminal plugin |
| Learn: create a cloud flow with Copilot | 900 | where Copilot appears, prompt format | beginner focus, nothing on expressions or debugging |
| Release plan entry (2024 wave 2) | 300 | announcement | outdated planning text |
| Vendor review (kissflow.com) | 1,500 | pros and cons | written to sell an alternative product |

**Gaps this article fills:** No ranking page treats Copilot output as code that needs review. This article does that. It covers all Copilot surfaces a developer touches in December 2026: the designer chat, the expression assistant, Troubleshoot in Copilot, Copilot in the automation center with its FetchXML queries, and the new Power Automate plugin for terminal agents. It adds a review checklist for generated expressions, two worked examples, a testing method with static results, the data residency setting that switches Copilot on or off per environment, and the statements in the unit video that changed.

---

# Copilot in Power Automate: Build and Fix Flows and Expressions Like a Developer

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Copilot in Power Automate drafts and edits cloud flows from plain language in the new designer, and its expression assistant creates, updates and fixes workflow expressions inside the expression editor [1][4]. It handles one-line expressions well, but Microsoft says multi-function nested expressions are "often incorrect or incomplete" [2]. Treat every generated expression like a pull request: read it, test it with known inputs, then save. For failed runs, use Troubleshoot in Copilot in the designer, or the Power Automate plugin for GitHub Copilot CLI and Claude Code, which can read run details [6][9].

> **Key takeaways**
> - Open the expression editor with **fx** (or the `/` shortcut) and select **Create expression with Copilot**. The same button updates an existing expression and fixes an invalid one [4][11].
> - Name dynamic content exactly in your prompt. The assistant can pick the wrong token when two names sound alike [5].
> - The designer chat cannot see your data, connections or child flows. Give it exact field names and one request per message [2].
> - The expression assistant is still marked preview as of December 2026, and Copilot works only in the new designer [1][4].
> - Copilot in the automation center turns questions into FetchXML queries you can copy into a Dataverse **List rows** action. It works only in environments in the United States and remembers the last 10 questions [7].
> - Outside the US, designer Copilot can depend on the **Move data across regions** setting in the Power Platform admin center [12].

> **About this unit:** This is unit 11 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm for professional developers. This unit is about using Copilot in Power Automate as a coding assistant for flows and expressions, and about knowing where it stops. The previous unit covers [Azure Functions as code glue for Power Automate](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-functions-power-automate/). The next unit covers [Azure DevOps pipelines with Power Platform Build Tools](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/).

## What the unit video shows, and what changed

The unit video is a beginner guide to Copilot in [Power Automate](https://www.m365.fm/entity/power-automate/). It explains the four places Copilot appears (cloud flows, desktop flows, process mining and the automation center), the "when this happens, do that" prompt pattern, two small build examples and a frank list of limits. Most of that is still right, and the limits list matches the current Microsoft tips page almost word for word [2]. A few statements need an update for December 2026:

- **"Copilot cannot debug runtime errors."** This is true for the designer chat, which has no access to run history or error logs [2]. But Microsoft documents a separate **Troubleshoot in Copilot** feature that gives "a human-readable summary of the error and, when possible, suggests a solution" when you test a flow or review run history in the new designer [6]. For deeper debugging from a terminal, the new Power Automate plugin inspects failed runs action by action [9].
- **"Copilot cannot write complex expressions reliably."** Still true [2]. The video does not show the expression assistant, which is the main tool for this unit.
- **Automation center limits.** The video says this Copilot needs a US environment and keeps only ten questions. Both are confirmed in current documentation [7].
- **Prices.** The video quotes $15 per user/month for Power Automate Premium. That is still the list price, paid yearly [13]. It quotes $20 for Power Apps Premium, which rises to $22 on January 1, 2027 [14].
- **Flows as plugins in Microsoft 365 Copilot.** The video mentions this as a preview. The Copilot overview page still links it, but we could not open a current source page for it, so this article does not rely on it [8].

The video ends with an event ad that you can skip.

## The Copilot surfaces a developer actually uses

Microsoft groups Copilot features by product area [8]. For cloud flow development, five surfaces matter. They have different inputs and different blind spots.

| Surface | Where | What it sees | Good for | Blind spot |
|---|---|---|---|---|
| Designer chat | Right pane of the new cloud flow designer | The current flow definition | Drafting a flow, adding or swapping actions, explaining an inherited flow, writing a flow description [1][3] | Your data, connections, run history, child flows [2] |
| Expression assistant (preview) | **fx** expression editor, **Create expression with Copilot** | The current expression and the flow's dynamic content names | Creating, updating and fixing single expressions [4] | Runtime values; similar token names [5] |
| Troubleshoot in Copilot | Test run or run history in the new designer | The error of a run | A readable error summary and a suggested fix [6] | "Might not work in all scenarios" [6] |
| Copilot in automation center | Monitor > Automation center | Run logs, work queues and docs in Dataverse, under your security context | Questions like "failed vs succeeded runs last month" [7] | US environments only, 10-question memory [7] |
| Power Automate plugin for terminal agents | GitHub Copilot CLI or Claude Code | Flows, runs, connections through your signed-in identity | Building, editing and debugging flows from the terminal [9] | Cannot edit desktop flow scripts; AI output "can be inaccurate" [9] |

Copilot in desktop flows and in process mining also exist [8]. They are outside the scope of this unit.

The two in-product surfaces you will use most are the designer chat and the expression assistant. The other three fill gaps: Troubleshoot in Copilot and the plugin for failures, the automation center for fleet questions.

## Prerequisites and admin settings

Check these points before you blame a prompt:

1. **New designer.** "Copilot is available only in the new designer and not the classic designer" [1]. Some older non-OpenAPI flows can only be edited in the classic designer; you can check with **Peek code** for a `method` parameter [11]. In those flows you get no Copilot.
2. **Language.** Copilot is optimized for English and has limited support for other languages. Parts of answers can appear in English [1].
3. **Region and data movement.** Generally available Copilot features are on by default. Depending on where your environment is hosted, prompts and results may need to move to another region where Azure OpenAI runs. The "Power Automate designer Copilot" is listed as a feature that depends on the **Move data across regions** checkbox [12]. A Power Platform admin sets it in the Power Platform admin center under **Manage > Environments > (environment) > Generative AI features > Edit** [12]. For environments in the EU Data Boundary, Azure OpenAI runs in the same boundary [12]. The checkbox does not appear for US or government cloud environments [12].
4. **Turning it off.** If your organization wants designer Copilot off, the FAQ says a Power Platform admin must ask Microsoft support [3]. There is no maker-level switch.
5. **Expression assistant.** Available "to tenants where Copilot is enabled", in the new designer, and still marked preview as of December 2026 [4].

A practical hint for teams: if Copilot works for one developer and not for another, compare the environment region first, then the designer mode.

## The Copilot expression assistant step by step

Expressions in cloud flows use the workflow definition language, not Power Fx. Functions like `formatDateTime()`, `coalesce()` and `split()` are what the assistant writes. The new designer's expression editor is multi-line and has a full page view for long expressions [11].

### Scenario 1: create an expression from a prompt

1. Select the action and the field you want to fill.
2. Select **fx** to open the expression editor. In an action field, the `/` key also opens the dynamic content and expression popup [11].
3. Select **Create expression with Copilot**.
4. Write the prompt and select **Create expression** [4].

Microsoft's sample prompts show the level that works well: "Concatenate first name and last name", "Grab last four characters of Phone Number", "Format TriggerDate to 'DD-MM' format" [4]. You reference dynamic content by its display name.

### Scenario 2: update an existing expression

Open a field that already holds an expression and select **Create expression with Copilot** again. Copilot now "understands the context of the expression", and your prompt modifies it [4]. Select **Create expression** to get the update, **OK** to apply it to the editor, and **Add** to apply it to the flow [4].

### Scenario 3: fix an invalid expression

Load a broken expression in the editor, for example one with a missing closing parenthesis, and select **Create expression with Copilot**. It "automatically fixes the expression that is currently loaded in expression editor" [4]. This is the fastest fix for syntax errors. It does not know if the logic is right.

### Prompting rules for expressions

The FAQ and tips pages give a short list that works [2][5]:

- **Use descriptive token names.** The assistant "needs a descriptive name when you want to reference dynamic content" and "might pick a different dynamic content when you have multiple similar sounding dynamic content" [5]. If your flow has `Created`, `Created On` and `Created By`, rename actions or say "the Created On column of the Get item action".
- **Keep the prompt short and specific** [5]. Ask for one expression, not a whole calculation chain.
- **State format and locale.** Say "format as yyyy-MM-dd" instead of "format as a date".
- **State the null case.** Say what should happen when the field is empty.
- **Review and test before production** [5].

## Review generated expressions like code

The tips page is clear: Copilot "handles one-liners well", while expressions with several nested functions, XPath or references to dynamic content from several steps back are "often incorrect or incomplete" [2]. So review the output. The Microsoft expression cookbook lists the traps that also catch generated code [10]:

| Check | What goes wrong | Safe pattern [10] |
|---|---|---|
| Month vs minute | `mm` is minutes, `MM` is months. `'mm/DD/yyyy'` produces nonsense | `formatDateTime(x, 'MM/dd/yyyy')` |
| Parsing dates | Without a locale, `03/04/2026` can become April 3 or March 4 depending on regional settings | `parseDateTime(value, 'en-US')` |
| Day of week | Sunday is `0`, not `7`; `> 5` misses Sunday | `or(equals(dayOfWeek(d), 0), equals(dayOfWeek(d), 6))` |
| Date difference | There is no `dateDiff()`; hand-written ticks math is easy to get wrong | `dateDifference(start, end)` returns a timespan string such as `1268.00:00:00` [15]; for a whole-day number use `div(sub(ticks(end), ticks(start)), 864000000000)` |
| Null vs empty | `coalesce()` handles `null`, not `''` | `if(empty(x), 'default', x)` |
| Missing property | Direct access fails when a key is missing | `object?['key']` |
| Half days | `addDays(utcNow(), 0.5)` is unclear | `addHours(utcNow(), 12)` |

Add three checks of your own that the cookbook implies but Copilot cannot verify:

- **Does the token exist at runtime?** Copilot does not read your SharePoint list or Dataverse table and "can't validate that a column name exists" [2]. Check the internal name in the list settings or table definition.
- **Is it inside a loop?** An expression that references `items('Apply_to_each')` breaks when someone renames the loop. Ask Copilot to explain the flow after renaming [2].
- **Is the type right?** Many connector outputs are strings. Compare numbers with `int()` or `float()` first [10].

### Test expressions without side effects

You can test generated expressions without touching real systems:

1. Put the expression in a **Compose** action first, not straight into an email or update.
2. On the action that would write data, open the **Testing** tab and turn on **Enable Static Result**. The run then treats the action as successful without running it [11]. You can also mock a failure code to test error branches [11].
3. Run a test with known inputs, including an empty value and a date near month end.
4. Check the Compose output in [run history](https://www.m365.fm/entity/power-automate-run-history/), then move the expression to its target field.
5. Turn off the static result before you deploy.

Use **Code View** on an action to see the JSON the designer stores, including the expression string [11]. That JSON is what ends up in your solution and in source control, so it is worth reading once.

## Worked example 1: an invoice due date expression

A flow receives invoices from a Dataverse table. You need the due date in `yyyy-MM-dd` format, 30 days after the invoice date. If the invoice date is missing, the flow should use today.

**Prompt:** "Add 30 days to the Invoice Date of the trigger and format the result as yyyy-MM-dd. If Invoice Date is empty, use today."

A typical first result looks like this (example output, your result may differ):

```text
formatDateTime(addDays(coalesce(triggerOutputs()?['body/invoicedate'], utcNow()), 30), 'yyyy-MM-dd')
```

Review it against the checklist:

- `coalesce()` only handles `null` [10]. If the source can deliver an empty string, it fails. Ask Copilot for an update: "Treat an empty Invoice Date like a missing one."
- The column name `invoicedate` must match the logical name in your table. Copilot cannot check it [2].
- `utcNow()` is UTC. If invoices are dated in local time, a run after midnight UTC can shift the date. Decide if that matters.

**Updated expression after a second prompt** (example):

```text
formatDateTime(addDays(if(empty(triggerOutputs()?['body/invoicedate']), utcNow(), triggerOutputs()?['body/invoicedate']), 30), 'yyyy-MM-dd')
```

Test it in a Compose action with three inputs: a normal date, `null` and an empty string. Only then move it to the target field. That is two prompts and a five-minute test, and you know the expression works.

## Worked example 2: fixing a broken expression and a failed run

A colleague left a flow that fails on the step that builds a file name. The expression reads:

```text
concat('Report_', formatDateTime(utcNow(), 'yyyy-MM-dd', '.csv')
```

**Step 1: fix the syntax.** Open the field, load the expression in the editor and select **Create expression with Copilot**. The assistant repairs the missing parenthesis automatically [4]. Read the result. In this case the intended output is `Report_2026-12-04.csv`, so `'.csv'` must be the third argument of `concat()`, not the third argument of `formatDateTime()`. Copilot may close the bracket in the wrong place, because it cannot know your intent. If it does, use an update prompt: "Make .csv the last part of the concat."

**Step 2: understand the run failure.** Open the failed run in the new designer and use **Troubleshoot in Copilot** for a readable summary of the error [6]. If you need more, copy the full error message and status code into a general AI tool, which the tips page recommends for debugging [2].

**Step 3: ask the designer chat to explain the flow.** "Explain what happens when the condition on the Apply to each is false" is a useful prompt for flows you inherited [2].

**Step 4: save before large changes.** Microsoft's own tip is to "save before major Copilot edits" and treat saves as checkpoints [2]. In the new designer you can also undo Copilot's changes [3].

## Prompts that work, prompts that waste time

The tips page lists both sides [2]. Here is the developer version.

| Instead of | Write | Why |
|---|---|---|
| "Fix my flow" | "In the Compose action Build file name, close the formatDateTime call before '.csv'" | Copilot "doesn't know what's wrong" [2] |
| "Why did my flow fail at 3pm yesterday?" | Use Troubleshoot in Copilot on that run [6] | The chat has no run history [2] |
| One message with trigger, get item, condition, email, approval and update | One message per step, verified each time | Copilot "loses accuracy across long chains" [2] |
| "What columns does my SharePoint list have?" | "Use the column ProjectStatus (text) from Get items" | Copilot does not query your data [2] |
| "Add error handling" | "Add error handling to the HTTP action. If it fails, send me an email with the error details and terminate the flow as failed" | Specific and testable [2] |

Start each request with a verb: Add, Change, Remove, Explain or Move [2]. These match what the chat can do. Copilot can also wrap actions in **Scope** blocks with run-after settings for a try/catch pattern and add parallel branches [2]. Check every run-after setting afterwards; that is where mistakes hide.

The thumbs up and thumbs down buttons send feedback telemetry to Microsoft [3]. Use them when an answer is wrong.

## Copilot in the automation center: questions that return FetchXML

For developers, the most useful feature of this Copilot is often overlooked. It answers questions about cloud flow runs, desktop flow runs, work queues and product documentation [7]. For the first three skills, it translates your question into Dataverse FetchXML, runs it under your security context, and picks a table or chart for the result [7]. You only see data you already have access to.

You can open the generated query with **Show code**, edit it and run it again [7]. For "how many failed vs succeeded flows did we have last month?", Microsoft shows a query like this [7]:

```xml
<fetch version="1.0" mapping="logical" aggregate="true" count="3" page="1">
  <entity name="flowsession">
    <attribute name="flowsessionid" alias="flowsession_count" aggregate="count" />
    <attribute name="statuscode" alias="flowsession_statuscode" groupby="true" />
    <filter type="and">
      <condition attribute="completedon" operator="last-x-months" value="1" />
    </filter>
  </entity>
</fetch>
```

That query is reusable. Microsoft describes how to paste it into the FetchXML field of a Dataverse **List rows** action in a cloud flow and test it [7]. A developer can turn a one-off Copilot question into a scheduled health report flow in a few minutes. For more on FetchXML and the Dataverse APIs, see [unit 4 on Dataverse for developers](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/).

Know the limits as of December 2026 [7]:

- Only for environments based in the United States, with a work or school account.
- In a multi-turn chat, only the 10 most recent questions are kept. Restart the chat for a new topic.
- Cloud flow run history in Dataverse uses elastic tables, which have different limits for querying and aggregating. Results can differ from desktop flow data.
- If a query exceeds FetchXML aggregation limits, Copilot asks you to add filters, such as "only last month".
- Copilot can return incomplete or wrong data. Validate important numbers with the FetchXML yourself.

## The terminal option: the Power Automate plugin for agents

As of December 2026, Microsoft documents a Power Automate plugin for GitHub Copilot CLI and Claude Code [9]. For developers this closes the biggest gap of the designer chat: it can inspect failed runs.

**Setup in short** [9]:

```bash
# Prerequisites: Node.js 18+, Azure CLI, GitHub Copilot CLI or Claude Code
az login --allow-no-subscriptions
az account get-access-token --resource https://service.flow.microsoft.com --query expiresOn --output tsv

# In Claude Code (GitHub Copilot CLI uses its own plugin syntax)
/plugin marketplace add microsoft/power-platform-skills
/plugin install power-automate@power-platform-skills
```

The plugin ships with skills such as `/setup`, `/browse-flows`, `/create-flow`, `/build-flow`, `/debug-flow`, `/diagnose-flow` and `/manage-flows` [9]. It can find recent failed runs, inspect each action's inputs, outputs and errors, drill into loop iterations, and suggest a fix for review [9]. It creates new flows in a stopped state so you can review them first, and it can back up a flow before an edit [9].

Rules for using it in a team:

- It acts with your signed-in identity. Power Platform enforces your permissions, licenses and data policies [9].
- Use test environments and nonproduction data while you evaluate it [9].
- Review every proposed change, "especially when you work with production flows, managed solutions, connection references, or complex expressions" [9].
- Do not edit flows in a managed solution in a target environment. Fix them in development and redeploy through your pipeline, which is the topic of [unit 12](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/).

## Common mistakes

1. **Pasting Copilot output straight into the target field.** Test in a Compose action first.
2. **Trusting token names.** Similar dynamic content names cause wrong references [5].
3. **Asking the chat about data or failures.** It cannot see either [2]. Use Troubleshoot in Copilot, run history or the plugin.
4. **Huge prompts.** Accuracy drops across long chains [2].
5. **Forgetting the region setting.** In some regions designer Copilot needs **Move data across regions** [12].
6. **Assuming the classic designer has Copilot.** It does not [1].
7. **Using automation center numbers in a report without checking the FetchXML.** Copilot can be wrong [7].
8. **Leaving static results on.** A mocked action in production does nothing.
9. **Editing production flows from the terminal plugin.** Keep production changes in your ALM process.

## Limits and licensing (as of December 2026)

- Designer Copilot: new designer only; English-optimized; supports "only a subset of connectors"; blocked where an edit could "break or corrupt your data" [1][3].
- Expression assistant: preview; tenants with Copilot enabled; new designer [4].
- Troubleshoot in Copilot: new designer; "might not work in all scenarios" [6]. Note: the published page shows this section, but the page's current GitHub source no longer contains it (see editorial notes). Check before you train users on it.
- Automation center Copilot: US environments only; 10-question memory [7].
- Terminal plugin: needs Node.js 18 or later, Azure CLI and a supported AI assistant; cannot edit desktop flow scripts [9].
- Power Automate Premium: $15.00 per user/month, paid yearly. Process: $150.00 per bot/month. Hosted Process: $215.00 per bot/month [13]. The pricing page does not list a separate charge for designer Copilot [13].
- Power Apps Premium: $20 per user/month, $22 from January 1, 2027 [14].
- Generative actions and agents that run on Copilot Studio are billed differently. See [unit 16 on agent flow licensing](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-agent-flow-licensing/).

## FAQ

### How do I create an expression with Copilot in Power Automate?

Select the field, select **fx** to open the expression editor, then select **Create expression with Copilot**. Describe the expression, reference dynamic content by name and select **Create expression**, then **OK** and **Add** [4]. Test the result in a Compose action before you use it.

### Can Copilot fix an invalid expression in Power Automate?

Yes. Load the broken expression in the editor and select **Create expression with Copilot**. It fixes the loaded expression automatically [4]. It fixes syntax, not intent, so check that the logic still matches what you need.

### Why is Copilot missing in my Power Automate designer?

Check four things: you use the new designer [1], the flow can be edited in the new designer [11], your tenant has Copilot enabled [4], and your environment allows data movement across regions where needed [12]. An admin can also have asked Microsoft support to turn it off [3].

### Can Copilot in Power Automate debug failed flow runs?

The designer chat cannot, because it has no access to run history [2]. Troubleshoot in Copilot gives an error summary and a suggested fix when you test or review a run [6]. The Power Automate plugin for GitHub Copilot CLI and Claude Code can inspect failed runs in detail [9].

### Does Copilot in Power Automate read my SharePoint or Dataverse data?

No. The designer chat does not query SharePoint lists, Dataverse tables or SQL databases and cannot check that a column exists [2]. Copilot in the automation center is different: it queries Dataverse run data under your own security context [7].

### Is Copilot in Power Automate available in Europe?

Designer Copilot is listed as a feature that depends on the **Move data across regions** setting. For environments in the EU Data Boundary, Azure OpenAI runs in the same boundary [12]. Copilot in the automation center works only in US environments as of December 2026 [7].

### Do I need an extra license for Copilot in Power Automate?

The Power Automate pricing page lists no separate charge for designer Copilot [13]. You need the license that your flows and connectors require anyway. AI features that run on Copilot Studio are billed separately.

## Conclusion and next steps

Copilot in Power Automate is a fast first-draft tool for flows and a good syntax fixer for expressions. It is not a reviewer. It cannot see your data, your connections or, in the chat, your runs. A developer gets the most from it by working in small steps: one prompt, one expression, one test with known inputs, one save. For failures, use Troubleshoot in Copilot, and for deeper work the terminal plugin, which reads run details with your identity.

Next steps:

1. Pick one flow you own and run the expression checklist above on its three most complex expressions.
2. Ask Copilot in the automation center one question about your failed runs (in a US environment) and save the FetchXML as a scheduled report flow.
3. If you work in a terminal, install the Power Automate plugin in a test environment and try `/debug-flow` on a failed run.
4. Continue with [unit 12: Azure DevOps pipelines with Power Platform Build Tools](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/), so that flows you fixed with Copilot reach production through a repeatable pipeline.

When a flow outgrows Copilot-sized steps and needs heavy logic, look back at [unit 9 on Logic Apps](https://www.m365.fm/learn/course/power-platform-developer-advanced/logic-apps-for-power-platform-developers/) and [unit 10 on Azure Functions](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-functions-power-automate/). All units are on the [course page](https://www.m365.fm/learn/course/power-platform-developer-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "GitHub" = read from raw.githubusercontent.com/MicrosoftDocs/<repo>/main, the source of the Learn page; the date is the file's ms.date. (R) = not reopened in this session; opened and checked today in a sibling unit of this course series.

1. Create your first cloud flow using Copilot (last updated September 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/create-cloud-flow-using-copilot (S)
2. Tips for using Copilot in cloud flows (last updated April 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/copilot-cloud-flows-tips (S)
3. FAQ for Copilot in cloud flows (last updated January 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/faqs-copilot (S)
4. Create, update, and fix expressions with Copilot expression assistant (preview) (ms.date January 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/expressions-copilot (S, GitHub)
5. FAQ for Copilot expression assistant (ms.date December 12, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/faqs-copilot-expression-assistant (S, GitHub)
6. Troubleshoot a cloud flow, section "Troubleshoot in Copilot" (last updated October 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/fix-flow-failures (S)
7. Use Copilot to analyze automation activity and ask product questions (ms.date January 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/automation-center-copilot (S, GitHub)
8. Copilot in Power Automate (overview) (ms.date August 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/copilot-overview (S, GitHub)
9. Get started with the Power Automate plugin for GitHub Copilot CLI and Claude Code (ms.date September 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/power-automate-plugin-external-tools (S, GitHub)
10. Expression cookbook for cloud flows (ms.date April 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/expression-cookbook (S, GitHub)
11. Explore the cloud flows designer (ms.date July 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/flows-designer (S, GitHub)
12. Move data across regions for Copilots, AI agents, and generative AI features (ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/geographical-availability-copilot (S, GitHub)
13. Power Automate pricing (US). Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-automate/pricing/ (S)
14. New pricing for Power Apps Premium (effective January 1, 2027). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S, Round A; page dated September 9, 2026)
15. Reference for functions in workflow expressions, section dateDifference (ms.date July 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/expression-functions-reference#dateDifference (S, GitHub, Round B)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`, Advanced), unit 11 "Copilot in Power Automate". Video: rgkFPpaaESU (no English summary in data/video_seo; German transcript transcripts/de/rgkFPpaaESU.vtt reviewed).
- Overlap: the same video is used in the sister course Power Platform Advanced (unit "Adaptive Cards and Copilot in flows", not live, not linked). This article keeps a developer angle: expression assistant, review checklist, static results testing, FetchXML reuse, terminal plugin. It does not repeat the beginner tour.
- Video flags: runtime debugging (now Troubleshoot in Copilot and the plugin) [6][9]; automation center US-only and 10-question memory confirmed [7]; Power Apps Premium price change [14]; flows as plugins in Microsoft 365 Copilot not verified (source page not reachable on GitHub). Opening event ad ignored.
- Not from a source (team practice or example, marked as such): the example expressions in both worked examples (labeled as example output), the three extra review checks (derived from [2][10]), the Compose-first testing routine, the team rules for the plugin, the "compare region first" hint.
- The "date difference" row: the cookbook states there is no built-in `dateDiff()` and uses ticks [10]; the workflow expression reference documents `dateDifference()`, which returns a timespan string [15] (added in Round B).
- Volatile: preview status [4], Troubleshoot in Copilot [6], region dependency [12], automation center limits [7], plugin skills [9], prices [13][14]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the German transcript of the unit video and 14 sources (13 opened today in this session: Learn pages via WebFetch or raw.githubusercontent.com/MicrosoftDocs/power-automate-docs and power-platform; pricing page via WebFetch).
- Verified today: designer Copilot capabilities and new-designer requirement [1]; can/can't lists, prompt tips, external tool advice, "temporary" note [2]; connector subset, data protection block, admin turn-off via support, undo [3]; expression assistant scenarios and buttons [4]; token-name limitation [5]; Troubleshoot in Copilot text [6]; four skills, FetchXML, US-only, 10 questions, elastic table note, List rows reuse [7]; overview structure [8]; plugin prerequisites, install commands, skills, stopped-state creation, limits [9]; cookbook traps [10]; `/` shortcut, Code View, static results, Peek code [11]; Move data across regions and the Power Automate designer Copilot row [12]; prices [13].
- Open: the GitHub main source of fix-flow-failures.md (ms.date October 29, 2026) no longer contains the "Troubleshoot in Copilot" section, while the live page (last updated October 31, 2026) does. Possible upcoming removal. Recheck. The Copilot overview no longer links "create a cloud flow using Copilot" from its cloud flow section; the page itself is still live. [14] reused from the sibling unit, not reopened here.
- Internal links: course page (3x), unit 10 (previous, 2x), unit 12 (next, 3x), units 4, 9, 16. Entities checked in data/entities.json: power-automate, power-automate-run-history, mirko-peters.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-checked: expression assistant still titled "(preview)", available to tenants where Copilot is enabled [4]; automation center Copilot only in US-based Dataverse environments, 10 most recent questions [7]; plugin prerequisites (Node.js 18+), `az login --allow-no-subscriptions`, marketplace and install commands, `/debug-flow` and `/diagnose-flow`, stopped-state creation [9]; Power Apps Premium $20 to $22 from January 1, 2027, only the two Power Apps Premium plans affected [14], now opened (S). All confirmed, no text changes needed.
- Troubleshoot in Copilot: the live page still shows the section (last updated October 31, 2026) while the GitHub main source (ms.date October 29, 2026) has no such heading. The existing caution in the limits section stays. Recheck before publishing.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer before the first H2 (how to create, update and fix expressions, where it fails, how to check). FAQ 7 questions, course page 2x, prev unit 10 and next unit 12 links correct. Meta title 52, description 149 characters.
- Expert correction: the review table claimed there is no built-in date difference; `dateDifference()` exists in the workflow expression reference [15] (rechecked today, returns a timespan string). Row rewritten, ticks pattern kept for whole days.
- Keyword strengthened in one H2 ("The Copilot expression assistant step by step").
- Open: Troubleshoot in Copilot section still absent from the GitHub source of [6] today; caution in the limits section stays.
