# SEO metadata

| Field | Value |
|---|---|
| Meta title | Custom SharePoint List Forms in Power Apps That Hold Up (55 characters) |
| Meta description | Why Power Apps list forms for SharePoint break in production and how to fix them: SharePointIntegration events, delegation, layered validation, SPFx. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/sharepoint-custom-list-forms-power-apps/` |
| Main keyword | custom SharePoint list form Power Apps |
| Search intent | Troubleshooting and how-to: "My Power Apps form for a SharePoint list worked in testing but is slow, saves wrong data or fails for some users. Why, and how do I build it so it survives production?" Audience: developers and advanced makers who own SharePoint list forms in production |
| Secondary keywords | SharePointIntegration control, OnSave SubmitForm RequestHide, Power Apps SharePoint form not saving, SharePoint form delegation, list view threshold Power Apps, SharePoint form validation Power Apps, SPFx form customizer, JSON form formatting, conditional formula show hide column, customize forms responsive template |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4578 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Power Apps custom SharePoint list form problems production performance validation". The first page holds Microsoft Learn troubleshooting pages for Power Apps (common issues and resolutions, isolate common issues), several Tech Community and Q&A threads ("PowerApps form stops working when creating new item", "list form clearing form fields randomly", "new form does not open sometimes"), a community post about a form that fails to submit, the Learn source of "app performance considerations", and two m365.fm pages for the course video.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn "Understand SharePoint forms integration" | 1,450 | exact event model, new responsive template (November 2026) | no performance or validation strategy, no comparison with other form options |
| Learn troubleshooting pages | 1,000 to 3,000 | many symptoms | generic for all canvas apps, little on list forms |
| Forum threads | 200 to 1,500 | real symptoms | one fix per thread, often outdated, no root cause |
| Community blog posts | 800 to 1,500 | quick fixes | usually one formula, no testing or ALM view |

**Gaps this article fills:** No single page connects the failure symptoms to their causes in the SharePoint list form lifecycle and gives a developer the fixes in code. This article explains the SharePointIntegration event model as of the November 2026 responsive template, shows the formulas that make saves and errors reliable, covers delegation and list size with numbers, builds a layered validation model from SharePoint column rules up to `Validate` and `IfError`, and compares the three ways to customize a list form: JSON form configuration, Power Apps and an SPFx Form Customizer. It ends with a production test checklist.

---

# Custom SharePoint List Forms in Power Apps: Why They Break in Production and How to Build Them Robustly

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** A custom SharePoint list form built with Power Apps breaks in production for a small set of reasons: logic in the wrong SharePointIntegration event, nondelegable formulas that only see the first 500 items, validation that disagrees with the list's own column rules, and a form that hides before the save has succeeded. Build it robustly by keeping the generated `OnNew`, `OnEdit`, `OnView`, `OnSave` and `OnCancel` actions, calling `RequestHide()` only in `OnSuccess`, writing only delegable queries, validating in layers and testing with a production-sized list [1][5][8]. If the form needs real application logic, consider an SPFx Form Customizer instead [15].

> **Key takeaways**
> - The SharePointIntegration control is the contract between the list and your form. Its properties work only when the form runs inside SharePoint, not in Studio [1].
> - Run important logic before `RequestHide()` and never hide the form before `SubmitForm` succeeds [1].
> - Nondelegable formulas see only the first 500 records by default, at most 10,000. Set the data row limit to 1 while testing to expose them [5].
> - SharePoint's list view threshold is 5,000 items and can't be changed in SharePoint Online. Lists can still hold up to 30 million items [16].
> - Validate in layers: list column settings, `Validate` and the form's `Valid` property, then `OnFailure` with `Error` and `ErrorKind` [8][9][11].
> - Users get the form through their list permissions. Users with only item-level permissions don't get the customized form [1].

> **About this unit:** This is unit 5 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course for developers on m365.fm with a final test and a certificate from M365.FM. In this unit you learn why custom list forms fail after rollout and how to build them so they don't. The previous unit covers [Dataverse for developers: Web API, plug-ins and scalable data models](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/). The next unit covers [Dynamics 365 dual-write](https://www.m365.fm/learn/course/power-platform-developer-advanced/dynamics-365-dual-write/).

## How a customized list form really works

When you select **Integrate** > **Power Apps** > **Customize forms** on a list, Power Apps Studio opens a canvas app that is bound to that list [1][2]. It isn't a standalone app that you share. It replaces the list's new, edit and display forms, and SharePoint drives it through a special control called **SharePointIntegration** [1].

As of November 2026, new forms use a responsive template on the **Flexible** canvas type. The form sits inside layout containers (`FormScroll1`, `TitleBand1`, `FormCardWrap1`) and picks one, two or three columns from `App.Width` [1]. Existing customized forms keep their old mobile-sized single-column layout and aren't converted automatically [1]. The course video, "Power Apps SharePoint Forms: Why They Break and How to Fix", was recorded before this template and describes mobile layout problems of the old default. For new forms that particular pain is smaller, but the other traps in the video still apply.

The generated wiring looks like this [1]:

| SharePointIntegration property | When SharePoint fires it | Generated formula |
|---|---|---|
| `OnNew` | User opens **New** | `NewForm(SharePointForm1)` |
| `OnView` | User opens an item | `ViewForm(SharePointForm1)` |
| `OnEdit` | User selects **Edit** or **Edit all** | `EditForm(SharePointForm1)` |
| `OnSave` | User selects **Save** | `SubmitForm(SharePointForm1)` |
| `OnCancel` | User selects **Cancel** | `ResetForm(SharePointForm1)` |

The form's `Item` property falls back to the first list item when nothing is selected, so you can design with sample data in Studio [1]:

```powerfx
If(
    IsBlank(SharePointIntegration.Selected),
    First('Purchase Requests'),
    SharePointIntegration.Selected
)
```

Three details in Microsoft's documentation explain most production surprises:

1. SharePointIntegration properties are available only when the form runs in SharePoint, not in Studio, and might not be available in `OnStart` or `OnVisible` [1]. Logic that you test in Studio preview therefore runs on a different code path than in production.
2. The events can run in the background even when the form isn't visible. Microsoft warns against imperative functions such as `Launch()` in `OnNew` and `OnView` [1].
3. Collections and variables aren't reset when the user closes the form. State persists for the whole session [1].

The video sums it up: preview mode is not production.

## Why custom list forms break after rollout

Users report the same symptoms again and again. Each maps to a short list of causes.

| Symptom | Likely cause | Where to fix |
|---|---|---|
| Save seems to work, but the item isn't saved | `RequestHide()` or navigation runs before `SubmitForm` succeeds | `OnSave` and form `OnSuccess` [1] |
| Save does nothing for some users | Validation fails silently, no `OnFailure` handling | Form `OnFailure`, `Error`, `ErrorKind` [11] |
| Form shows the previous item's values | Variable or collection kept from an earlier item in the same session | Reset state in `OnView`, `OnEdit`, `OnNew` [1] |
| Selected record doesn't show latest values | Variable copied from `SharePointIntegration.Selected` | Look up by `SelectedListItemID` [1] |
| Dropdown or lookup misses items | Nondelegable filter, only first 500 rows evaluated | Delegable formulas, data row limit [5] |
| Form loads slowly with a large list | Too many lookup, person and calculated columns; attachments; wide lists | List design and query patterns [6][7] |
| Some users can't open the form | Users have only item-level permissions | List permissions [1] |
| Values differ between form and list | Type mismatch, for example a calculated column arrives as text | Data type mapping [4] |

Power Apps maps SharePoint column types to its own types: Yes/No becomes `Boolean`, Choice, Lookup, Person and Managed Metadata become `Complex` records, and a Calculated column arrives as `Text` [4]. The video tells the same story with a Yes/No field: the form treated it as true or false, while users editing directly in the list grid produced values the form logic didn't expect. The fix is to read the type map before you write logic, not after.

## Fix 1: wire the lifecycle correctly

Start with the event model. Microsoft's rules for the default form are short [1]:

- Keep the generated actions in `OnNew`, `OnView`, `OnEdit`, `OnSave` and `OnCancel`.
- Use `OnSave` to submit only the form in use. If you have several forms, set a variable in `OnNew`, `OnView` and `OnEdit` to remember which one to submit.
- Put `RequestHide()` in each form's `OnSuccess`, after any important logic.
- Reset forms in `OnCancel`. SharePoint hides the form itself on Cancel.
- Don't rely on `OnStart` or `OnVisible` for list-item logic.

Here is a pattern that follows these rules for a request list with two forms: a short form for new requests and a full form for approvers.

```powerfx
// SharePointIntegration.OnNew
Set(varActiveForm, "New");
Clear(colAttachmentsDraft);
NewForm(frmNewRequest)

// SharePointIntegration.OnEdit
Set(varActiveForm, "Edit");
Set(
    varItem,
    LookUp('Purchase Requests', ID = SharePointIntegration.SelectedListItemID)
);
EditForm(frmApprover)

// SharePointIntegration.OnView
Set(varActiveForm, "View");
ViewForm(frmApprover)

// SharePointIntegration.OnSave
If(
    varActiveForm = "New",
    SubmitForm(frmNewRequest),
    SubmitForm(frmApprover)
)

// SharePointIntegration.OnCancel
ResetForm(frmNewRequest);
ResetForm(frmApprover)
```

`OnEdit` reads the item again by `SelectedListItemID`, which Microsoft recommends when a variable based on `Selected` shows stale values, and `OnNew` clears the draft collection, because collections survive between items in one session [1].

Then handle the result on each form:

```powerfx
// frmNewRequest.OnSuccess
Notify("Request " & Self.LastSubmit.ID & " saved", NotificationType.Success);
ResetForm(Self);
RequestHide()

// frmNewRequest.OnFailure
Notify(
    "Not saved: " & Self.Error,
    NotificationType.Error
)
```

`OnSuccess` runs only after a successful submit, and `LastSubmit` holds the saved record including server-generated fields such as the ID [11]. `OnFailure` runs when validation or the data source fails, and `Error` contains a user-friendly message from the data source [11]. Microsoft is explicit: use `OnFailure` and `Error` to communicate failed saves, and don't hide the form as though the record was saved [1].

A common anti-pattern is a custom Save button that runs `SubmitForm(frm); RequestHide()` in one line. The form then hides even when the submit fails validation or the data source rejects it, and the user never sees the error. Keep the hide in `OnSuccess`, which runs only after a successful submission [1].

## Fix 2: performance with production-sized lists

The video's second trap is the form that was fast with ten test items and crawls with ten thousand. Two different limits are involved.

### Delegation: the Power Apps limit

When Power Apps can't translate a formula into a query that SharePoint understands, it downloads the first 500 records and runs the formula locally. You can raise this data row limit to at most 10,000 [5]. Results above that limit are silently missing: if the record you need is number 501, `Filter` won't find it [5].

For SharePoint, `Filter`, `LookUp`, `=`, `Sort` and `SortByColumns` delegate for most types, `StartsWith` delegates for text, and comparison operators work for numbers and dates [4]. Important exceptions [4]:

- `Not` doesn't delegate. Expressions joined with `And` or `Or` do.
- The ID column looks like a number but is text underneath; only `=` delegates on ID.
- `IsBlank(Column)` doesn't delegate. `Column = Blank()` does, with slightly different semantics for empty strings; `Column <> Blank()` doesn't.
- `<>`, `<` and `>` don't delegate on text, so `Status.Value <> "Closed"` on a Choice column is local too.
- For Person columns only `Email` and `DisplayName` delegate.
- `StartsWith` on subfields of Choice or Lookup columns doesn't delegate.

A typical form query, rewritten to delegate:

```powerfx
// Not delegable: IsBlank and Not
Filter('Cost Centers', !IsBlank(Owner) && Not(Closed))

// Delegable: = on Yes/No columns
Filter('Cost Centers', Closed = false && HasOwner = true)
```

SharePoint has no delegable "not blank" test: `IsBlank` and `<> Blank()` both run locally [4]. Store the fact you filter on instead, here a Yes/No column `HasOwner` set by a flow. If the dropdown should list only the user's cost centers, filter on the value itself: `'Owner Email' = varMe`.

Microsoft suggests a simple trick for testing: set the data row limit to 1. Anything that can't be delegated then returns one record, which you notice at once [5]. Change it under **Settings** > **General** > **Data row limit** [5].

### The list view threshold: the SharePoint limit

The second limit is SharePoint's own. The list view threshold is 5,000 items, the maximum number of items one database operation can process at a time. In SharePoint Online it can't be changed. A list can still store up to 30 million items [16]. Index the columns your form filters on and keep views filtered, so queries return a subset [16].

### List design advice from Microsoft

Microsoft's performance guidance for canvas apps on SharePoint names three causes [6]:

- **Too many dynamic lookup columns.** Person, Group, Lookup and Calculated columns take extra time inside SharePoint before data reaches the app. Use static text columns, for example for email aliases, where you can.
- **Picture columns and attachments.** Power Apps retrieves all defined columns for the matching records, even the ones the app doesn't use. Wide lists cost time on every request.
- **Very large lists.** With hundreds of thousands of records, consider splitting lists, for example by year, and let users pick a time window.

Galleries or forms with many lookups also cause one extra query per record [7]. For forms, the practical version is: don't run `LookUp` calls inside every data card's `Default` property. Read related data once in `OnEdit` into a record variable and reference that.

### Measure instead of guessing

Use **Monitor** in Power Apps to see load times and recommendations for your apps. Monitor needs analytics settings enabled by an admin in the Power Platform admin center [17]. Measure with a list that has as many items, columns and attachments as production will have in a year.

## Fix 3: layered validation

The video's "validation nightmares" chapter describes rules in Power Apps that disagree with the rules on the list. The root cause is duplication: SharePoint enforces column settings, the form enforces its own formulas, and both drift apart. The answer is not to pick one, but to give each layer a clear job.

| Layer | What it checks | Tool | Why it exists |
|---|---|---|---|
| 1. List schema | Required columns, types, lengths, ranges | SharePoint column settings | Protects data from every client: grid edits, flows, API calls |
| 2. Data source rules in the form | The same constraints, shown early | `Validate`, `DataSourceInfo`, card `Required` | Immediate feedback before submit [9] |
| 3. Business rules in the form | Cross-field logic, for example "amount over 5,000 needs a cost center" | Card `Valid`, a disabled Save, notifications | Rules the list can't express |
| 4. Submit result | Anything that fails on the server | `OnFailure`, `Error`, `ErrorKind`, `IfError` | Last line: tells the user the truth [11][10] |

Layer 2 is easy to skip, but it's what keeps the form and the list in sync. `Validate` reads the constraints the data source publishes, such as required columns, text length and number or date ranges, and returns an error message or blank [9]. Because it reads the list's own metadata, a change to the column settings changes the form's behavior without a new formula.

```powerfx
// Error label under the Amount card
Validate('Purchase Requests', 'Amount', Value(txtAmount.Value))
```

Microsoft also notes the limit of this layer: even when `Validate` finds no problem, the write can still fail [9]. `SubmitForm` runs the same required and constraint checks and also checks the form's `Valid` property, which aggregates the `Valid` properties of all cards [8]. When it fails, `ErrorKind` tells you why: `Conflict` when another user changed the same item, `Validation` for a general validation issue, `Sync` when the data source reported an error [11]. For a conflict, the remedy is to refresh and reapply the change [11].

```powerfx
// frmApprover.OnFailure
Switch(
    Self.ErrorKind,
    ErrorKind.Conflict,
        Refresh('Purchase Requests');
        Notify("Someone else changed this request. Reload and try again.", NotificationType.Warning),
    ErrorKind.Validation,
        Notify("Please check the highlighted fields.", NotificationType.Error),
    Notify("Save failed: " & Self.Error, NotificationType.Error)
)
```

For direct writes outside a form, the `Errors` function returns the errors of the last change to a data source, including the kind, such as `ErrorKind.Conflict` [12].

If you write with `Patch` instead of `SubmitForm`, for example to update a second list in the same save, wrap the call in `IfError`. Microsoft names `IfError` the preferred mechanism to detect errors from `Patch` [10]:

```powerfx
IfError(
    Patch('Request Log', Defaults('Request Log'), { Title: varItem.Title, Status: "Approved" }),
    Notify("Approval saved, but the log entry failed: " & FirstError.Message, NotificationType.Warning)
)
```

## Keep heavy logic out of the form

The video advises moving heavy logic to Power Automate. The reason is simple: everything the form does runs in the user's browser, on the user's connection, inside SharePoint's form panel. Long chains of writes in `OnSuccess`, emails, permission changes or calls to other systems make the save slow and fragile.

Split the work:

- The form validates and writes the item. That is all.
- A flow triggered by the list item creation or change does the follow-up: notifications, approvals, writing to other systems.
- The flow writes its result back to a status column, which the form shows in view mode.

The flow also runs the same way for items created by the grid, an import or the API. If the follow-up logic needs real code, the course covers [Azure Functions and other options instead of fragile script glue](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-functions-power-automate/) in unit 10.

## Choose the right form technology

Power Apps isn't the only way to customize a list form. Microsoft supports three options, and a developer should pick deliberately.

| Option | Built with | Best for | Watch out for |
|---|---|---|---|
| Native form with JSON configuration and conditional formulas | JSON in the form's **Configure layout** pane, formulas in **Edit columns** | Header, footer, sections, show or hide columns by value [13][14] | No cross-field validation logic; conditional formulas don't support multi-select Person or Choice columns [13] |
| Power Apps custom form | Power Fx in Power Apps Studio | Rich layout, lookups to other sources, connectors, conditional logic | Delegation, session state, environment moves (see below) [1][5] |
| SPFx Form Customizer | TypeScript, any framework, SharePoint Framework v1.15 or later | Full control, source control, custom validation and REST calls | Developer skills and app catalog deployment [15] |

### Native form configuration

Many "we need Power Apps" requests are really layout requests. The native form can show or hide columns with a formula that uses internal column names:

```text
=if([$Category] == 'Product Management', 'true', 'false')
```

True shows the column, false hides it [13]. Headers, footers and body sections use the same JSON syntax as column and view formatting. The JSON is stored on the list content type, so check that the content type allows edits at site or list level if you use a content type hub [14].

### SPFx Form Customizer

Form Customizers are SharePoint Framework components that override the new, edit and display forms of a list or library. They were released with SPFx v1.15 [15]. The component class extends `BaseFormCustomizer`, uses `this.displayMode` to know whether it renders a new, edit or display form, and must call `this.formSaved()` after a successful save [15]. Microsoft's sample saves through the SharePoint REST API with an `if-match` header for optimistic concurrency:

```typescript
private _updateItem(title: string): Promise<SPHttpClientResponse> {
  return this.context.spHttpClient.post(
    this.context.pageContext.web.absoluteUrl +
      `/_api/web/lists/getByTitle('${this.context.list.title}')/items(${this.context.itemId})`,
    SPHttpClient.configurations.v1,
    {
      headers: {
        'content-type': 'application/json;odata.metadata=none',
        'if-match': this._etag || '*',
        'x-http-method': 'MERGE'
      },
      body: JSON.stringify({ Title: title })
    }
  );
}
```

Deployment has three steps: deploy the package to the app catalog, install it on the site unless it's tenant-scoped, and associate the component with the content type through the properties `NewFormClientSideComponentId`, `EditFormClientSideComponentId` and `DispFormClientSideComponentId` (plus optional `...ClientSideComponentProperties`). You can set them through REST or CSOM. Set at the site collection or content type hub level, the association is inherited by new content type instances [15].

SPFx gives you TypeScript, tests, pull requests and versioned packages, but you own every field control, message and accessibility. Choose it for business-critical forms owned by a development team. Teams that mix pro developers and makers can split the work as described in unit 2, [fusion teams and citizen architects](https://www.m365.fm/learn/course/power-platform-developer-advanced/fusion-development-teams/). For a full React app outside SharePoint, unit 1 covers [code apps with React and Git](https://www.m365.fm/learn/course/power-platform-developer-advanced/power-apps-code-apps-react/).

## Access, environments and ALM

Two facts about list forms surprise developers who are used to solution-based ALM.

**Access follows the list.** You can't share a customized form. Anyone with at least Read or Restricted View on the list inherits access. Users who were only given permissions on specific items don't get access to the customized form [1]. If your list uses item-level permissions for privacy, test with such a user before rollout.

**Moving forms is manual.** Microsoft states that you can copy a form between environments manually, but there is no automated method in Power Apps to copy a form from one environment to another [1]. Microsoft links a white paper, "Move SharePoint Custom Forms with Power Apps", for the manual process [1][3]. Plan for this:

- Build the form first on a test list with the same schema.
- Document formulas in your repo, as the video recommends, because the form isn't in source control.
- Roll out in phases: one team, then the department, then everyone.

If you need real source control and pipelines for the form itself, that's a strong argument for SPFx or for a standalone canvas app in a solution.

## A production test checklist

Run this before every go-live and after every larger change.

1. **Data volume:** test against a copy of the list with production-sized item counts, attachments and columns. Microsoft's advice for large lists is to filter and index [16].
2. **Delegation:** set the data row limit to 1, open each form mode and check every dropdown and lookup [5].
3. **All entry points:** create items through the form, the grid, a flow and, if used, an import. Then open each item in the form.
4. **All modes:** test New, Edit, View, Save and Cancel from the list, not only in Studio, because SharePointIntegration properties exist only in SharePoint [1].
5. **Session state:** open item A, then item B without reloading. Check that nothing from A leaks into B [1].
6. **Concurrency:** have two users edit the same item and confirm that `ErrorKind.Conflict` is handled [11].
7. **Permissions:** test as a Read user, a Contribute user and a user with item-level permissions only [1].
8. **Layouts:** check the form in the real SharePoint panel and on a phone. Microsoft notes that app-width breakpoints don't guarantee how many columns fit in every SharePoint panel [1].
9. **Monitor:** record load times before and after the change [17].

## Worked example 1: the request form that slowed to a crawl

A purchasing team uses a "Purchase Requests" list with a custom form. After eight months the list has 14,000 items. The form takes long to open, and the "Similar requests" panel shows only old items.

Diagnosis:

- The panel uses `Filter('Purchase Requests', Not(Status.Value = "Closed") && Requester.Email = User().Email)`. `Not` doesn't delegate, so only the first 500 items are evaluated [4][5]. The newest requests are never in that window.
- The list has six Person columns, two Lookups and three Calculated columns, and the form reads all of them [6].
- `Default` properties on several cards run a `LookUp` into a "Cost Centers" list [7].

Fix:

1. Rewrite the filter with `(Status.Value = "Open" || Status.Value = "In review")`, the two choices besides Closed, and `Requester.Email = varMe`, where `varMe` holds `User().Email`. Both parts delegate; `<>` on text wouldn't [4].
2. Index the Status and requester columns in the list [16].
3. Replace two Person columns that only display names with plain text columns filled by the flow [6].
4. Load the cost center once in `OnEdit` into a record variable and point the cards at it.

Measure the result with Monitor before and after [17].

## Worked example 2: from Power Apps to an SPFx Form Customizer

A legal team's contract intake form has grown to 60 cards, 3 hidden screens and 40 rules. Every change needs the one maker who understands it, and the form can't be moved through environments automatically [1].

The team decides:

1. The simple layout parts move to the native form: sections and conditional visibility via JSON and formulas [13][14].
2. The complex intake form becomes an SPFx Form Customizer in a repo, with validation in TypeScript, saves through the REST API with `if-match`, and `formSaved()` after success [15].
3. The association to the "Contract" content type is set at the content type hub so new lists inherit it [15].
4. Follow-up work stays in a flow triggered by the new item.

The cost is development time and a release process; the gain is code review, tests and repeatable deployment.

## Common mistakes

- **Testing only in Studio preview.** SharePointIntegration properties don't exist there [1].
- **`RequestHide()` in `OnSave` and no `OnFailure`.** The form closes and users assume the item was saved [1][11].
- **Using `Launch()` or navigation in `OnView` or `OnNew`.** These events can run in the background [1].
- **Rebuilding list rules in Power Fx with different values.** Use `Validate` so the form reads the list's own constraints [9].
- **Treating Calculated columns as numbers.** They arrive as text [4].
- **Wide lists with many Person, Lookup and attachment columns.** Every request carries them [6].
- **Skipping item-level permission tests.** Those users can't open the custom form [1].

## Limits and licensing (as of December 2026)

- **Delegation:** default 500 records, maximum 10,000 for nondelegable formulas [5].
- **List view threshold:** 5,000 items per database operation, fixed in SharePoint Online; up to 30 million items per list [16].
- **Environments:** no automated way to copy a customized form between environments [1].
- **SPFx Form Customizer:** requires SharePoint Framework v1.15 or later [15].
- **Licensing:** a SharePoint list form that uses standard connectors such as SharePoint and Office 365 Users runs on the Power Platform use rights that come with Microsoft 365 licenses. Microsoft points to the licensing guide for the exact rights [18]. If the form uses premium or custom connectors, or Dataverse, users need a standalone plan [18]. Power Apps Premium lists at $20 per user/month, paid yearly, as of December 2026 [19]; Microsoft has announced a rise to $22 from January 1, 2027; existing subscriptions keep their price until the end of their term [20]. The native JSON form and SPFx need no Power Apps license.

## FAQ

### Why is my Power Apps SharePoint form not saving?

The most common causes are `RequestHide()` running before the save succeeds, a failed validation without any `OnFailure` message, or a custom Save button that bypasses `SharePointIntegration.OnSave`. Keep `SubmitForm` in `OnSave`, put `RequestHide()` in the form's `OnSuccess` and show `Self.Error` in `OnFailure` [1][11].

### Why does my custom list form show old data?

Variables and collections persist for the whole session, and a variable copied from `SharePointIntegration.Selected` can be stale. Reset state in `OnView`, `OnEdit` and `OnNew`, and read the record with `LookUp(List, ID = SharePointIntegration.SelectedListItemID)` [1].

### How many items can a Power Apps form handle in a SharePoint list?

Delegable queries work on the whole list, which can hold up to 30 million items [16]. Nondelegable queries see only the first 500 records by default, at most 10,000 [5]. Index the columns you filter on, because the 5,000-item list view threshold can't be changed in SharePoint Online [16].

### Should I validate in SharePoint or in Power Apps?

Both, with different jobs. Column settings on the list protect data from every client. In the form, `Validate` shows the same constraints early, card rules handle cross-field logic, and `OnFailure` reports what the server rejected [9][11].

### When should I use an SPFx Form Customizer instead of Power Apps?

When the form is business-critical, has complex logic and is owned by developers who want TypeScript, tests and source control [15]. For layout-only needs, the native JSON form configuration is simpler [14].

### Can I move a customized SharePoint form to another environment?

Only manually. Microsoft states that there's no automated method in Power Apps to copy a form between environments and links a white paper on the manual process [1].

### Who can use a customized SharePoint list form?

Everyone with at least Read or Restricted View on the list. You can't share the form separately, and users with only item-level permissions don't get it [1].

## Conclusion and next steps

A custom SharePoint list form in Power Apps fails in production for predictable reasons, and each has a concrete fix. Respect the SharePointIntegration contract and keep `RequestHide()` in `OnSuccess`. Write delegable queries and test with the data row limit at 1. Design lean lists and index what you filter. Validate in layers so the list and the form never disagree. Test outside Studio, with real permissions and real data volumes. And when a form turns into an application, move it to an SPFx Form Customizer or a proper app.

Next steps:

1. Run the production test checklist on your most-used list form, and search it for `RequestHide`, `Launch` and `IsBlank`.
2. Continue with unit 6, [Dynamics 365 dual-write](https://www.m365.fm/learn/course/power-platform-developer-advanced/dynamics-365-dual-write/), or go back to the [Power Platform Developer Advanced course page](https://www.m365.fm/learn/course/power-platform-developer-advanced/) for the full unit list. For background, see the m365.fm entries on [delegation in Power Apps](https://www.m365.fm/entity/power-apps-delegation/), the [SharePoint list view threshold](https://www.m365.fm/entity/sharepoint-list-view-threshold/) and the [SharePoint Framework](https://www.m365.fm/entity/sharepoint-framework/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026 and marked (S) = opened and checked by this author today. Where marked "GitHub source", the page was read from its public Microsoft documentation source file at raw.githubusercontent.com (MicrosoftDocs/powerapps-docs, MicrosoftDocs/power-platform or SharePoint/sp-dev-docs) because the shared web fetch budget is limited; the date is the `ms.date` of that file.

1. Understand SharePoint forms integration (ms.date November 3, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/sharepoint-form-integration (S, GitHub source: powerapps-docs)
2. Customize a form for a SharePoint list (ms.date June 17, 2020). Microsoft Learn. https://learn.microsoft.com/sharepoint/dev/business-apps/power-apps/get-started/create-your-first-custom-form (S, GitHub source: sp-dev-docs)
3. Integrate SharePoint Online into Power Apps overview (ms.date January 13, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/sharepoint-list-integration-overview (S, GitHub source: powerapps-docs)
4. Connect to SharePoint from a canvas app, sections "Power Apps data type mappings" and "Power Apps delegable functions and operations for SharePoint" (ms.date October 7, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/connections/connection-sharepoint-online (S, GitHub source: powerapps-docs)
5. Understand delegation in a canvas app (ms.date October 7, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/delegation-overview (S, GitHub source: powerapps-docs)
6. App performance considerations, section "SharePoint" (ms.date October 7, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/app-performance-considerations (S, GitHub source: powerapps-docs)
7. Optimized query and data patterns (ms.date December 1, 2023). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/optimized-query-data-patterns (S, GitHub source: powerapps-docs)
8. EditForm, NewForm, SubmitForm, ResetForm, and ViewForm functions (ms.date March 22, 2024). Microsoft Learn. https://learn.microsoft.com/power-platform/power-fx/reference/function-form (S, GitHub source: power-platform)
9. Validate function (ms.date March 22, 2024). Microsoft Learn. https://learn.microsoft.com/power-platform/power-fx/reference/function-validate (S, GitHub source: power-platform)
10. Patch function (ms.date May 4, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/power-fx/reference/function-patch (S, GitHub source: power-platform)
11. Edit form and Display form controls (ms.date March 26, 2024). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/controls/control-form-detail (S, GitHub source: powerapps-docs)
12. Errors function (ms.date March 22, 2024). Microsoft Learn. https://learn.microsoft.com/power-platform/power-fx/reference/function-errors (S, GitHub source: power-platform)
13. Show or hide columns in a list or library form (ms.date July 28, 2025). Microsoft Learn. https://learn.microsoft.com/sharepoint/dev/declarative-customization/list-form-conditional-show-hide (S, GitHub source: sp-dev-docs)
14. Configure the list form (ms.date March 3, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/dev/declarative-customization/list-form-configuration (S, GitHub source: sp-dev-docs)
15. Build your first Form Customizer extension (ms.date January 6, 2025). Microsoft Learn. https://learn.microsoft.com/sharepoint/dev/spfx/extensions/get-started/building-form-customizer (S, GitHub source: sp-dev-docs)
16. List View Threshold for large lists and libraries (updated December 1, 2026). Microsoft Support. https://support.microsoft.com/en-us/office/manage-large-lists-and-libraries-b8588dae-9387-48c2-9248-c24122f07c59 (S)
17. Use Monitor to get insights and recommendations for your app (ms.date March 4, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/common/monitor-app-performance (S, GitHub source: powerapps-docs)
18. Power Apps and Power Automate licensing FAQ, sections on Microsoft 365 use rights and Dataverse (ms.date October 8, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq (S, GitHub source: power-platform)
19. Power Apps pricing. Microsoft. https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing (S)
20. Power Apps Premium price update, effective January 1, 2027 (announced September 9, 2026). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`), unit 5 "Custom SharePoint list forms". Video: NBabIPTUeu8 "Power Apps SharePoint Forms: Why They Break and How to Fix". English summary and German transcript reviewed.
- Video flags: the video predates the responsive Flexible template for new customized forms (documented in [1], ms.date November 3, 2026) and describes mobile layout problems of the old mobile-sized default; flagged in the text. The video's Yes/No anecdote is kept as an anecdote and backed with the type map in [4]. The video gives no numbers for delegation or list size; numbers come from [5] and [16]. Its advice "move heavy logic to Power Automate", "test with production-sized data", "layered validation", "document formulas" and "phased rollout" is kept and made concrete.
- Boundaries: Dataverse Web API and plug-ins (unit 4), code apps (unit 1), Azure Functions (unit 10) and Power Pages validation (unit 13) only linked. No Dataverse modeling, no ALM pipelines (unit 12).
- Not from a source: the symptom table (derived from [1], [4], [5], [6], [11]), the two-form lifecycle pattern (built on the rules in [1]), the validation layer table, the delegable rewrite example, the test checklist, both worked examples and the common mistakes list.
- Price: [19] shows $20 per user/month; the rise to $22 from January 1, 2027 is sourced to [20] (Round A).
- Volatile: responsive template rollout [1], Monitor prerequisites [17], pricing [19].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summary and German transcript and the sources above. All Microsoft Learn pages except [16] and [19] read from their GitHub source files; [16] and [19] opened with WebFetch.
- Competitive analysis from one web search (December 4, 2026).
- Internal links checked in repo data: course page (3x); units 4 and 6 (prev/next), units 1, 2, 10 from the slug list; entities power-apps-delegation, sharepoint-list-view-threshold, sharepoint-framework, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Actual word count (wc -w, H1 to end of conclusion): 4586.
- Open: "Move SharePoint Custom Forms with Power Apps" white paper not opened (go.microsoft.com link only); the $22 price is not yet on [19].

### Round A: fact check 2026-12-04

- Checked against the GitHub sources of [1], [4], [5], [15] and the Licensing News post [20] (WebFetch).
- Corrected: the "delegable alternative" used `'Owner Email' <> Blank()`, which [4] says doesn't delegate on SharePoint; rewritten with `= varMe`. Worked example 1 used `Status.Value <> "Closed"`; `<>` on text doesn't delegate [4], so it now uses `=` with `||`. Added both rules to the delegation list.
- Added [20] for the $22 price from January 1, 2027 (verified: $20 to $22, existing subscriptions keep price to term end).
- Verified: responsive Flexible template, item-level permission rule, no automated form move, 500/10,000 row limits, SPFx v1.15 and content type properties.
- Word count after edits (wc -w, H1 to end of conclusion): 4567 (trimmed three filler sentences).
- Open: white paper [3] link still not opened.

### Round B: critic/SEO/expert 2026-12-04

- Expert check of Round A's delegation edits against the raw powerapps-docs source of [4] (connection-sharepoint-online.md, delegation table and notes): confirmed. `<, <=, <>, >, >=` are "No" for Text, complex types defer to the subfield (so `Status.Value <> "Closed"` stays local), and note 4 says `= Blank()` delegates but `<> Blank()` doesn't. Kept both rules.
- Fixed semantics: the "delegable alternative" `'Owner Email' = varMe` answered a different question than `!IsBlank(Owner)`. Now uses a Yes/No column `HasOwner = true` and explains that SharePoint has no delegable "not blank"; the `= varMe` variant is kept for "my cost centers" only.
- Worked example 1: stated that Open and In review are the only non-closed choices, and defined `varMe` as `User().Email`.
- Renamed "Option 1" / "Option 3" headings (no Option 2 existed). Actual word count filled in.
- SEO checked: title 55, description 149, keyword in H1/intro/H2s, 7 FAQs, course page 2x, prev/next correct.
- Word count (wc -w, H1 to end of conclusion): 4578.
