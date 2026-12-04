# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Fx in Power Automate: Where It Works in 2026 (50 characters) |
| Meta description | Can you use Power Fx in Power Automate? Where Power Fx runs, why cloud flows use expressions, and how to split logic between app and flow. (138 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/power-fx-in-power-automate/` |
| Main keyword | Power Fx in Power Automate |
| Search intent | Informational and practical: "Can I write Power Fx in Power Automate, and if not, which language do I use where?" Audience: makers who know canvas apps and start with flows, flow builders who meet Power Fx in desktop flows, Dataverse or Copilot Studio |
| Secondary keywords | Power Fx desktop flows, Power Automate expressions, Power Fx vs Power Automate expressions, call flow from Power Apps, Run Power Fx expression action, Dataverse formula columns, Copilot expression assistant, Power Automate expression cookbook |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,347 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "can you use Power Fx in Power Automate" and "Power Fx in Power Automate cloud flows desktop flows".

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Power Fx in desktop flows" (updated October 29, 2026) | 2,000 | official syntax, version notes up to 2.48, known issues | desktop flows only; does not say that cloud flows use another language; no decision help |
| learn.microsoft.com release plan pages "Power Fx integration with Power Automate for desktop" (2023 to 2024 waves) | 300 each | dates of the rollout | archived, partly outdated ("currently in preview") |
| learn.microsoft.com "Integrating cloud flows with Power Apps" (coding guidelines) | 1,200 | Microsoft's own rule on where logic belongs | no syntax comparison, no desktop flows |
| blogs.perficient.com "Power Fx in Power Automate Desktop" (March 2025) | 900 | screenshots of the toggle | older version, no 2.48 breaking changes, no cloud flow context |

**Gaps this article fills:** Searchers ask one question, "can I use Power Fx in Power Automate?", and get pages that each answer one corner of it. No page puts all the places side by side: cloud flows (workflow expressions), desktop flows (Power Fx if enabled at creation), the calling canvas app, Dataverse formula columns and Copilot Studio. This article gives that map, a translation table between Power Fx and flow expressions, the desktop flow rules with the 2.48 caution, a decision table for where a rule belongs and two worked examples. Error handling (unit 9) and Copilot flow building (unit 10) are left to later units.

---

# Power Fx in Power Automate: Where It Runs and Where Flows Use Expressions

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Partly. Power Automate cloud flows do not use Power Fx. They use the expression functions of the Workflow Definition Language, such as `formatDateTime()` and `coalesce()` [5]. Power Fx runs in desktop flows when you turn it on as you create the flow [2], in the canvas app that calls a flow, in Dataverse formula columns [9] and in Copilot Studio [10]. Knowing which language runs where is the first skill of a Power Automate practitioner.

> **Key takeaways**
> - Cloud flow expressions come from the Workflow Definition Language, shared with Azure Logic Apps [5]. They look like Excel but are not Power Fx.
> - Desktop flows can use Power Fx. You turn it on when you create the flow in Power Automate for desktop, and every expression then starts with `=` [2].
> - Power Fx in desktop flows uses one-based indexes and, from version 2.43, case-sensitive variable names. Test existing flows carefully on version 2.48 [2].
> - Microsoft's rule for apps: Power Fx is the primary place for business logic; flows are the asynchronous offload; Dataverse handles rules that must hold for every writer [8].
> - Copilot can create, update and fix cloud flow expressions in the new designer. As of December 2026 this expression assistant is a preview feature [6].
> - Hard limits apply to both worlds: 8,192 characters per flow expression [12], 1,000 characters per Dataverse formula column [9].

> **About this unit:** This is unit 2 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers how flows are built and which formula language runs where. The previous unit gives the [Power Platform architecture](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-architecture/) map. The next unit helps you choose between [canvas and model-driven apps](https://www.m365.fm/learn/course/power-platform-advanced/canvas-vs-model-driven-apps/).

## Power Fx in Power Automate: one platform, two formula languages

The two videos of this unit are a good start. The first explains Power Automate: triggers, actions, connectors, the three cloud flow types, cloud flows versus desktop flows, and a first flow with a test routine. The second explains Power Fx as "the Excel way to build apps". We have no transcript of the second video in our archive, so we could not review every statement in it. Where it and this article differ, the cited Microsoft documentation wins.

What neither video spells out is the point where most makers stumble. They learn Power Fx in a canvas app, open a cloud flow, type `If(` or `Upper(` into an expression box, and get an error. The reason is simple: cloud flows speak a different language.

| Where you write a formula | Language | Example |
|---|---|---|
| Canvas app (properties, `OnSelect`) | Power Fx [1] | `Upper(txtName.Text)` |
| Cloud flow (expression editor, conditions) | Workflow Definition Language expressions [5] | `toUpper(triggerBody()?['name'])` |
| Desktop flow created with Power Fx enabled | Power Fx [2] | `=Upper(Name)` |
| Desktop flow without Power Fx | classic desktop flow syntax | `%Name%` |
| Dataverse formula column | Power Fx [9] | `DateAdd(UTCNow(),-1,TimeUnit.Years)` |
| Copilot Studio variables and conditions | Power Fx [10] | `Upper(Text(Topic.customerName))` |

Microsoft describes Power Fx as "the low-code language that Microsoft Power Platform uses" and says it is being extracted from Power Apps "for use in other Microsoft Power Platform products" [1]. Desktop flows, Dataverse and Copilot Studio already use it. Cloud flows, as of December 2026, still do not.

## Cloud flows for practitioners: the parts that matter

The sister course for beginners explains what a trigger and an action are. Here we focus on the parts that change how you write logic.

| Part | What it is | Why it matters for formulas |
|---|---|---|
| Trigger | the event that starts a run | trigger outputs are read with `triggerBody()` and `triggerOutputs()` [5] |
| Action | one step | outputs are read with `body('Action_name')` and `outputs('Action_name')`; renaming an action changes the name you reference |
| Connector and connection | service wrapper and one account's sign-in | the connection decides what data the flow can see |
| Dynamic content | outputs of earlier steps | a point-and-click view of the same expressions |
| Expression | a function call in the Workflow Definition Language | where your logic lives [5] |

Flow types follow the trigger: automated (an event), instant (a button, an app or Teams) and scheduled (a recurrence from 60 seconds to 500 days) [12]. Desktop flows drive applications on Windows; attended desktop flows are covered by Power Automate Premium, unattended ones need Power Automate Process [13].

### Build order that keeps flows maintainable

1. **Start in a solution**, not in **My flows**. Solutions carry connection references and environment variables to test and production. Unit 19 covers ALM.
2. **Name the flow with a pattern**, such as `<Department> - <Process> - <Trigger>`.
3. **Rename each action** as you add it ("Get manager", "Post approval card"). Expressions refer to action names, so rename before you write expressions that reference them.
4. **Set the trigger filter early.** A list trigger without a filter also fires on changes your own flow makes.
5. **Test with Test > Manually**, then with recent trigger data, as the first video shows.
6. **Add error handling** before you share the flow. That is unit 9: [Power Automate error handling](https://www.m365.fm/learn/course/power-platform-advanced/power-automate-error-handling/).

### Limits you will hit in expressions

From Microsoft's limits page [12]. Flow-wide limits such as actions per flow, nesting depth and run duration are in unit 1, [Power Platform architecture](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-architecture/).

| Limit | Value |
|---|---|
| Characters per expression | 8,192 |
| Evaluation limit for `concat()`, `base64()` and `string()` | 131,072 characters |
| Variables per flow | 250 |
| Switch cases | 25 |

A flow that needs a 9,000-character expression is telling you something. Split the logic into Compose actions with clear names, or move the rule into Dataverse.

## Expressions in cloud flows: the language you actually write

Microsoft's function reference says that "for workflow definitions in Azure Logic Apps and Power Automate," you use "expression functions provided by the Workflow Definition Language" [5]. The reference "applies to both Azure Logic Apps and Power Automate" [5]. Anything you learn here also works in Logic Apps.

### Recipes from Microsoft's expression cookbook

The Power Automate expression cookbook collects tested recipes that work in all cloud flow license tiers [4]:

| Goal | Expression |
|---|---|
| Stamp the current date and time | `formatDateTime(utcNow(), 'yyyy-MM-dd HH:mm')` |
| Due date in seven days | `addDays(utcNow(), 7)` |
| Fallback for a missing field | `coalesce(triggerBody()?['optionalField'], 'default value')` |
| First non-empty name | `coalesce(triggerBody()?['preferredName'], triggerBody()?['displayName'], 'Unknown')` |
| Case-insensitive contains | `contains(toLower(value), toLower(search))` |
| Join an array into text | `join(variables('myArray'), ', ')` |
| Safe first item | `if(empty(variables('myArray')), null, first(variables('myArray')))` |
| Days between two dates | `div(sub(ticks(variables('endDate')), ticks(variables('startDate'))), 864000000000)` |

The cookbook also lists the traps that cost makers hours [4]:

- `coalesce()` skips only null values, not empty strings `''`.
- There is no `dateDiff()` function in cloud flows. The cookbook uses the ticks approach above [4]. The function reference also lists `dateDifference()`, which returns a timespan, not a number of days [5].
- Format strings are case-sensitive: `MM` is the month, `mm` is minutes.
- `contains()` and `replace()` are case-sensitive.

Our post on [Power Automate formatDateTime](https://www.m365.fm/community/u/mirko-p/blog/power-automate-formatdatetime/) has more format strings, and [parsing nested arrays and bad JSON](https://www.m365.fm/community/u/mirko-p/blog/power-automate-parse-json-arrays-and-expressions-what-learn-documents/) covers the harder cases.

### The `?` operator and null safety

`triggerBody()?['optionalField']` with a question mark returns null when the field is missing. Without it, the flow fails at runtime [4]. Use the `?` on every field that may be absent, then decide with `coalesce()` what a missing value means.

### Let Copilot write the expression (preview)

In the new designer, Copilot can write expressions for you. Microsoft documents three cases: create an expression from natural language, update an existing one, and fix an invalid one such as a missing closing parenthesis [6]. The path is short:

1. Select the action and the field you want to fill.
2. Select **fx** to open the expression editor.
3. Select **Create expression with Copilot**, describe what you need, and select **Create expression**. You can name dynamic content, for example "Format TriggerDate to 'DD-MM' format" [6].

As of December 2026 this is "a preview feature" that is not meant for production use, and it is available only "to tenants where Copilot is enabled" [6]. Read the generated expression before you save. Copilot follows your prompt, not your data, and the case-sensitivity traps above apply to its output too.

## Power Fx and flow expressions side by side

Most makers come to flows from canvas apps. This translation table maps the Power Fx functions you know to their flow equivalents. The flow functions are confirmed in Microsoft's reference [5]; the Power Fx functions are standard canvas app functions.

| Task | Power Fx (app, desktop flow, Dataverse) | Cloud flow expression |
|---|---|---|
| Current time | `Now()` or `UTCNow()` | `utcNow()` |
| Add days | `DateAdd(d, 7, TimeUnit.Days)` | `addDays(d, 7)` |
| Format a date | `Text(d, "yyyy-mm-dd")` | `formatDateTime(d, 'yyyy-MM-dd')` |
| First non-blank value | `Coalesce(a, b)` | `coalesce(a, b)` |
| Join text | `a & b` or `Concatenate(a, b)` | `concat(a, b)` |
| Uppercase | `Upper(t)` | `toUpper(t)` |
| Condition | `If(x > 5, "high", "low")` | `if(greater(x, 5), 'high', 'low')` |
| Is it empty? | `IsBlank(x)` or `IsEmpty(table)` | `empty(x)` |
| Count items | `CountRows(table)` | `length(array)` |
| First item | `First(table)` | `first(array)` |
| Split text | `Split(t, ",")` | `split(t, ',')` |

Five differences cause most errors:

1. **Operators.** Power Fx writes `x > 5` and `a & b`. Flow expressions use functions: `greater(x, 5)`, `concat(a, b)`, `equals(a, b)`.
2. **Quotes.** Power Fx text uses double quotes. Flow expressions use single quotes.
3. **Date format codes.** In Power Fx `Text()`, `mm` after `yyyy-` means month. In `formatDateTime()`, `mm` means minutes and `MM` means month [4].
4. **Indexes.** Power Fx collections in desktop flows are one-based, "like Excel formulas" [2]. Array indexes in flow expressions, such as `body('HTTP')?['data']?['items']?[0]`, start at zero [4].
5. **Evaluation model.** Power Fx formulas in an app are "always live": an incremental compiler keeps the program in sync with the data [1]. A flow expression is evaluated once, when its action runs.

The fifth point is the conceptual one. If the result must stay true while a user looks at a screen, write Power Fx. If the result must happen once, after an event, write a flow expression.

## Power Fx inside desktop flows

Desktop flows are the one place in Power Automate where Power Fx is the expression language, if you choose it. Microsoft's page "Power Fx in desktop flows" (updated October 29, 2026) is the reference [2].

### Turn it on at creation

"To use Power Fx as an expression language in a desktop flow, you need to create a desktop flow and turn on the toggle when you create the flow through Power Automate for desktop's console" [2]. Plan the choice up front. The page describes it as a creation-time setting and does not describe switching an existing flow over.

Microsoft's release plan lists public preview on December 18, 2023 and general availability of the integration on November 12, 2024 [14]. The separate **Run Power Fx expression** action reached general availability on April 25, 2024 [3].

### Syntax rules

| Rule | Example |
|---|---|
| Every expression starts with `=` | `=1`, `= variableName`, `= [1,2,3,4]` [2] |
| Text without `=` stays text (from version 2.41); numbers and booleans need `=` | `Hello` is text; `=5` is a number [2] |
| Interpolation inside text uses `${...}`; omit the leading `=` | `The total number is ${Sum(10, 20)}` [2] |
| Records and tables | `= {'prop':"value"}`, `= Table({'prop':"value"})` [2] |
| One-based indexes | `=Index(numbersArray, 1)` returns the first element [2] |
| Variables must be initialized before use | set the variable before the first read [2] |
| Variable names are case-sensitive (from 2.43) | `NewVar` and `newVar` are different [2] |

### The Run Power Fx expression action

The action runs Power Fx directly on data. Microsoft's example uses `Collect()` and `ClearCollect()` to emulate the **Add to list** and **Update list** actions [3]. It works only in Power Fx-enabled desktop flows [3].

### Known issues and the 2.48 caution

Microsoft lists real limitations as of December 2026 [2]:

- **Switch**, **Case** and **Default case** actions are not supported in Power Fx-enabled flows.
- The **If** action accepts a single conditional expression.
- Dynamic variables trigger a "Deferred type provided" warning, are not validated at design time and are not allowed in lists, tables or record properties.
- Version 2.48 changes how dynamic values behave. Single-value arrays such as `=[1, 2, 3]` now produce items shaped `{Value: 1}`, and functions such as `IsEmpty()`, `Sum()`, `Filter()` and `Concatenate()` can fail with "Invalid argument type (UntypedObject)". The fix is explicit casting with `Text()`, `Bool()` and similar functions. Microsoft's advice: "Thoroughly test this version with your existing Power Fx flows" [2].

If you run desktop flows in production, pin the Power Automate for desktop version on your machines and test each upgrade in a separate environment first.

## Calling a flow from a Power Fx formula

The most common place where both languages meet is a canvas app that calls a flow.

### How the call works

In Microsoft's example, a button's `OnSelect` formula runs the flow and passes two values, then navigates on [7]:

```
FlowtriggeredbyaPowerapp.Run(
   EditForm3.LastSubmit.Email,
   TextInput1.Text
);
Navigate(Screen1);
```

The flow starts with the **Power Apps** trigger. In Microsoft's example, the identifier in the formula is the flow name without spaces [7]; pick it from the app's Power Automate pane to be sure. Once started, "the flow continues to run even if you close the app" [7]. To return values, the flow ends with the **Respond to a Power App or flow** action, and the app reads the result of `.Run()`.

A practical rule: pass a record ID, not a whole record or a table, and let the flow read the data itself. The call stays small, the flow always sees current data, and you avoid the delegation trap described below.

### Where the logic belongs

Unit 1 introduced this rule as part of the architecture. Here are the details. Microsoft's coding guidance gives a clear order [8]:

1. "Power Fx should be the primary method for creating business logic in Power Apps."
2. "For common data access scenarios, Dataverse combined with Power Fx is the fastest approach."
3. Power Automate "serves as an asynchronous mechanism to offload processing from the Power App," so the app can continue "without waiting for a response."
4. When business logic controls changes to the database, "Dataverse plug-ins combined with Power Fx are the recommended solution."

The guidance also names the trade-offs [8]. Power Fx gives live recalculation, delegation to the server and offline support. Cloud flows give asynchronous processing, run history and multi-connector orchestration. Dataverse plug-ins run inside the database transaction, roll back on failure and are one choke point for all endpoints.

A common anti-pattern follows from this: calling a flow from an app only to read data the app could read itself. That adds latency and a failure point. Our post on [calling SQL Server stored procedures from Power Apps with Power Fx](https://www.m365.fm/community/u/mirko-p/blog/call-sql-server-stored-procedures-power-apps-power-fx/) shows one case where the intermediate flow can go.

## Power Fx next to your flows: Dataverse and Copilot Studio

Two more places run Power Fx and often sit next to a flow.

### Dataverse formula columns

"Formula columns are columns that display a calculated value in a Microsoft Dataverse table. Formulas use Power Fx" [9]. They are useful when the same value is needed in apps, flows and reports, because the formula lives with the data.

Know the limits before you rely on them [9]:

- "You can't trigger workflows or plug-ins on formula columns." Do not design a flow that waits for a formula column to change.
- A formula column can reference other formula columns but not itself; the maximum depth is 10 and the maximum length 1,000 characters.
- A null number counts as 0 in a formula column, while a calculated column returns null for the same input.
- Formula columns don't show values in mobile offline mode.

Dataverse data modeling as a whole is unit 5 of this course.

### Copilot Studio

Agents use Power Fx to "create complex logic that allows your agents to manipulate data" [10]. You use it in the **Set a variable value** node and in conditions through **Change to formula** [10]. Variables carry a scope prefix: `System.`, `Global.`, `Topic.` or `Environment.` [10]. Formulas use US-style numbers and commas as separators [10].

If you already write Power Fx in apps, this transfers directly. Copilot Studio basics start in unit 13.

## Delegation: the Power Fx trap that hides data

Because Power Fx often sits in the app that starts a flow, one Power Fx behavior affects flows too: delegation. When a formula can be translated into a query the source understands, the source does the filtering. When it can't, the app downloads rows and filters locally, but only up to the data row limit: 500 by default, at most 10,000 under **Settings > General > Data row limit** [11].

Microsoft's example with a non-delegable formula on a fruit table works with fewer than 500 records and does not return record 501 or higher, even when it matches [11]. If that filtered result is then passed to a flow, the flow processes an incomplete list without any error.

Quick checks before you pass app data to a flow:

- [ ] No delegation warnings (yellow triangle, blue underline) on formulas over large tables [11].
- [ ] Test once with the data row limit set to 1 to expose non-delegable formulas [11].
- [ ] Use `StartsWith` and `EndsWith` inside `Filter` and `LookUp`; they are delegable [11].
- [ ] For large batches, let the flow query the source itself instead of receiving rows from the app.

Warnings appear only for delegable data sources. For other sources, check your formula yourself [11]. Our post on [Power Apps delegation warnings on large Dataverse tables](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/) goes deeper.

## Decision table: where should this rule live?

| Rule or calculation | Best place | Why |
|---|---|---|
| Show a running total while the user types | Power Fx in the app | always live [1] |
| Validate before a record is saved, for every app and integration | Dataverse (plug-in with Power Fx, or a business rule) | runs in the transaction, one choke point [8] |
| A value shown in apps, flows and reports alike | Dataverse formula column | defined once with the data [9] |
| Send mail, post to Teams and update SharePoint after a submit | cloud flow | asynchronous, multi-connector [8] |
| Format a date inside a flow message | flow expression | evaluated once at run time [5] |
| Read a legacy desktop application's screen | desktop flow, Power Fx enabled | Excel-like syntax for makers [2] |
| Decide the next step in an agent conversation | Power Fx in Copilot Studio | native to agents [10] |

## Worked example 1: a leave request split correctly

**Scenario:** Employees request leave in a canvas app. The app shows the number of days. A flow informs the manager and the team calendar. HR wants the remaining balance on every request.

**App (Power Fx):** the label shows the days live while the user picks dates:

```
DateDiff(dpStart.SelectedDate, dpEnd.SelectedDate, TimeUnit.Days) + 1
```

The Submit button saves the form and calls the flow:

```
SubmitForm(frmLeave);
LeaveRequestNotify.Run(frmLeave.LastSubmit.ID)
```

**Flow (expressions):** the flow reads the record by ID and computes a reply deadline for the manager:

```
formatDateTime(addDays(utcNow(), 3), 'yyyy-MM-dd')
```

It falls back to the HR mailbox if no manager is set:

```
coalesce(body('Get_employee')?['managerEmail'], 'hr@contoso.com')
```

**Dataverse (formula column):** the remaining balance lives on the employee table as a formula column, so the app, the flow and the HR report read the same value [9]. The flow does not wait for that column to change, because formula columns can't trigger workflows [9].

**Why this split works:** the user sees live feedback (Power Fx), the slow work runs in the background (flow), and the number HR trusts is defined once (Dataverse). Note that `DateDiff` is available in Power Fx but not in cloud flow expressions, where you use the ticks recipe instead [4].

## Worked example 2: a desktop flow that exports invoices

**Scenario:** Finance exports invoices from a legacy Windows application into a folder every morning. A maker builds a desktop flow with Power Fx enabled.

**Design decisions:**

1. The flow is created with the Power Fx toggle on, because the team already writes Excel formulas [2].
2. The file name is built with interpolation: `Invoices_${Text(Today(), "yyyy-mm-dd")}.csv` [2].
3. The list of invoice numbers is filtered with **Run Power Fx expression** and `Filter()` instead of three loop actions [3].
4. Every variable is initialized at the start of the flow, since Power Fx-enabled flows require it [2].
5. Because **Switch** is not supported, the routing by invoice type uses **If** actions with single conditions [2].
6. The machine's Power Automate for desktop version is pinned. Before moving to 2.48, the flow is tested against the dynamic-value changes [2].

**License note:** if the flow runs attended on a user's machine, Power Automate Premium covers it. If it runs unattended at 6:00 without a signed-in user, it needs a Power Automate Process license at $150 per bot per month, as of December 2026 [13].

## Common mistakes

1. **Typing Power Fx into a cloud flow.** `If()`, `Upper()` and `&` fail. Use `if()`, `toUpper()` and `concat()` [5].
2. **Mixing date format codes.** `mm` is minutes in `formatDateTime()` [4].
3. **Trusting `coalesce()` with empty strings.** It skips only null [4].
4. **Forgetting the `?` operator.** Missing fields crash the run instead of returning null.
5. **Renaming actions late.** Every expression that references the old name breaks.
6. **Calling a flow to read data the app can read.** Microsoft recommends Power Fx and Dataverse for data access [8].
7. **Waiting for a formula column in a flow.** Formula columns can't trigger workflows [9].
8. **Upgrading desktop flows untested.** Version 2.48 changes dynamic value handling [2].
9. **Passing non-delegated results to a flow.** The flow silently processes a partial list [11].

## Limits and licensing as of December 2026

- **Power Fx in cloud flows:** not available. Cloud flows use Workflow Definition Language expressions [5].
- **Copilot expression assistant:** preview, Copilot must be enabled in the tenant [6].
- **Expression size:** 8,192 characters per expression [12].
- **Formula columns:** 1,000 characters, depth 10, no workflow triggers [9].
- **Desktop flows:** Power Fx is chosen at creation; Switch and Case are not supported [2].
- **Licensing:** cloud flows with standard connectors are covered by Microsoft 365 licenses. Premium, on-premises and custom connectors and Dataverse need a standalone plan. Power Automate Premium lists at $15 per user per month; Power Automate Process at $150 per bot per month [13].

## FAQ

### Can you use Power Fx in Power Automate?

In desktop flows, yes, if you turn Power Fx on when you create the flow [2]. In cloud flows, no. They use expression functions from the Workflow Definition Language, such as `formatDateTime()` and `coalesce()` [5].

### What language do Power Automate expressions use?

The Workflow Definition Language, the same expression functions as Azure Logic Apps [5]. Microsoft's expression cookbook has tested recipes for dates, text, arrays and null handling [4].

### How do I enable Power Fx in a Power Automate desktop flow?

Create a new desktop flow in the Power Automate for desktop console and turn on the Power Fx toggle in the creation dialog [2]. Then start every expression with `=`.

### Why does my Power Fx formula not work in a cloud flow?

Because cloud flows don't run Power Fx. Translate the formula: `Upper()` becomes `toUpper()`, `&` becomes `concat()`, `x > 5` becomes `greater(x, 5)` [5].

### How do I call a Power Automate flow from Power Apps?

Use the Power Apps trigger in the flow and call it from a control with `FlowName.Run(arguments)` [7]. Return values with the Respond to a Power App or flow action.

### Can Copilot write Power Automate expressions?

Yes, in the new designer. Open the expression editor with **fx** and select **Create expression with Copilot** [6]. As of December 2026 it is a preview feature.

### What is the difference between Power Fx and Power Automate expressions?

Power Fx is always live and recalculates when data changes [1]. A flow expression is evaluated once, when its action runs. Syntax also differs: operators versus functions, double versus single quotes, one-based versus zero-based indexes [2][5].

## Conclusion and next steps

Power Fx and Power Automate are close relatives, not one language. Write Power Fx where a value must stay true on screen, in Dataverse formula columns and in Copilot Studio. Write Workflow Definition Language expressions in cloud flows. Use Power Fx in desktop flows if your team thinks in Excel, but decide at creation and test upgrades.

Next steps:

1. Open one of your cloud flows and list every expression. Rename actions so each expression reads like a sentence.
2. Find one app that calls a flow only to read data, and replace the call with Power Fx.
3. Bookmark Microsoft's expression cookbook and try the Copilot expression assistant on a test flow.
4. Continue with unit 3, [canvas vs model-driven apps](https://www.m365.fm/learn/course/power-platform-advanced/canvas-vs-model-driven-apps/).

All units, the final test and the certificate are on the [Power Platform Advanced course page](https://www.m365.fm/learn/course/power-platform-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He helps organizations plan, build and govern solutions on Microsoft 365 and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked today.

1. Microsoft Power Fx overview (last updated August 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/power-fx/overview (S)
2. Power Fx in desktop flows (last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/desktop-flows/power-fx (S)
3. Use the Run Power Fx expression action (release plan 2024 wave 1, archived; GA April 25, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/release-plan/2024wave1/power-automate/run-power-fx-expression (S)
4. Power Automate expression cookbook (last updated April 10, 2026). Microsoft Learn. https://learn.microsoft.com/power-automate/expression-cookbook (S)
5. Reference guide to workflow expression functions in Azure Logic Apps and Power Automate (updated October 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/logic-apps/workflow-definition-language-functions-reference (S)
6. Use Copilot to create and edit expressions (preview; last updated January 16, 2026). Microsoft Learn. https://learn.microsoft.com/power-automate/expressions-copilot (S)
7. Add a flow to a canvas app (last updated December 16, 2022). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/how-to/trigger-flow (S)
8. Integrating cloud flows with Power Apps (coding guidelines). Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/guidance/coding-guidelines/integrating-cloud-flows-power-apps (S)
9. Work with formula columns (last updated January 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/formula-columns (S)
10. Create expressions using Power Fx in Copilot Studio (last updated August 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-power-fx (S)
11. Understand delegation in a canvas app. Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview (S)
12. Limits of automated, scheduled, and instant flows. Microsoft Learn. https://learn.microsoft.com/en-us/power-automate/limits-and-config (S)
13. Power Platform licensing FAQs (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq (S)
14. Power Fx integration with Power Automate for desktop (release plan 2024 wave 2, archived; public preview December 18, 2023, GA November 12, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/release-plan/2024wave2/power-automate/power-fx-integration-power-automate-desktop (S)

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 2 "Power Automate and Power Fx". Videos: UsJXLzbJD20 "Power Automate Simply Explained" (basics, no outdated claim found in the summary), 64tFiD7JxGc "Microsoft Power Fx Explained: The Excel Way to Build Apps" (no transcript and no summary in our data; not reviewed, disclaimer in the text).
- Main keyword chosen to match the unit slug. The honest answer to the search intent is "partly"; the article says so in the short answer.
- Boundary to the sister course Power Platform Foundations: no beginner explanation of triggers and actions beyond one table. Boundary to unit 1 (architecture), unit 3 (canvas vs model-driven), unit 5 (Dataverse modeling), unit 9 (error handling), unit 10 (Copilot builds flows), unit 13 (Copilot Studio), unit 19 (ALM): only pointers.
- Statements from general knowledge, not from an opened page: Power Fx function names in the translation table (`DateAdd`, `Text`, `Coalesce`, `Concatenate`, `Upper`, `If`, `IsBlank`, `IsEmpty`, `CountRows`, `First`, `Split`, `DateDiff`); zero-based array indexes in flow expressions; the Power Fx `Text()` date code note (`mm` as month after `yyyy-`, Excel behavior); the `?` operator behavior; `triggerOutputs()`, `body()`, `outputs()`; the "Respond to a Power App or flow" action name and return mechanics ([7] does not cover returning values); desktop flow classic `%Name%` syntax; version pinning advice. The flow functions in the table are confirmed in [5].
- The desktop flow interpolation example in worked example 2 uses `Text(Today(), "yyyy-mm-dd")`; test in a tenant before publication. Worked example 1 formulas are illustrative; the HR mailbox address is a placeholder domain.
- [7], [8], [11], [12] showed no reliable "last updated" date in the fetched content.
- Volatile: expression assistant preview status [6], desktop flow version behavior [2], limits [12], prices [13]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 2 section of `microsoft-power-platform-guide.md` and the English video summary of UsJXLzbJD20.
- Re-verified online today: [1] definition, extraction sentence, always-live model; [11] row limits (default 500, max 10,000), fruit example (the page uses Mid and Len, not Left, and does not say "silently"; the big guide's wording was corrected here), limit-1 test, StartsWith; [12] limits; [13] licensing. New sources: [2] to [10], [14].
- Internal links: course page (2x plus About box), previous unit 1, next unit 3, unit 9; blog posts power-automate-formatdatetime, power-automate-parse-json-arrays-and-expressions-what-learn-documents, call-sql-server-stored-procedures-power-apps-power-fx, fix-power-apps-delegation-warnings-large-dataverse-tables (all status approved, publish true in imports/blog/en/); author entity mirko-peters.
- Word count (`wc -w`, H1 to end of conclusion): 4,276.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-checked today: [2] toggle at creation, `=` rule, 2.41/2.43/2.48 notes, one-based indexes, interpolation (written without a leading `=`), known issues; [4] `?` safe navigation, `[0]` indexing, no `dateDiff()`, coalesce, MM/mm, case sensitivity, "all license tiers"; [5] all flow functions in the translation table exist; [6] preview status and steps; [12] expression, variable, switch and recurrence limits.
- Corrections: third-party mirror MC937001 (GA November 30, 2024) replaced by the Microsoft release plan [14] (public preview December 18, 2023, GA November 12, 2024); `dateDifference()` from [5] mentioned next to the no-`dateDiff()` trap; `?` and zero-based index statements now cited to [4]; flow identifier "spaces removed" softened to Microsoft's example [7]; Copilot Studio sentence limited to agents; [7] date added.
- Power Fx function names in the translation table are standard canvas functions (general knowledge, low risk). The "Respond to a Power App or flow" action name stays from general knowledge. Open: none.

### Round B: critic/SEO/expert 2026-12-04

- Search intent ("can I use Power Fx in Power Automate?") answered with "Partly" in the short answer; first H2 renamed to include the main keyword; meta title 50 and description 138 characters; FAQ 7 questions; course page 2x; previous (unit 1) and next (unit 3) links correct.
- Neighbour overlap: removed flow-wide limits (actions, nesting, apply to each, run duration) that unit 1 already lists, with a link to unit 1; the coding-guidance section now says it details unit 1's rule.
- Expert: added the practice of passing a record ID to a flow instead of a whole record or table (general practice, no source needed for a design tip).
- Open: "Respond to a Power App or flow" action name and the V2 trigger are still from general knowledge; [7] only shows the Power Apps trigger.
- Word count (`wc -w`, H1 to end of conclusion): 4,347.
