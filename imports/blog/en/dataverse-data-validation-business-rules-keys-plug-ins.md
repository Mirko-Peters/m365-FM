---
title: "Dataverse Data Validation: Business Rules, Keys or Plug-ins?"
summary: "Dataverse data validation works in layers. Keys, plug-ins and Entity-scoped business rules block bad data on save; Business Required only guards forms."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [dataverse, data-quality, dataverse-alternate-keys, dataverse-plug-in, model-driven-app, power-fx]
video: gt1qzSQl_dM
video_title: "Dataverse Explained   The Foundation Your Apps Depend On"
video_date: 2026-12-02
keypoints:
  - "Dataverse doesn't return an error when a Business Required column is empty. Model-driven apps enforce it, the API doesn't."
  - "Business rules can set values, clear values, set defaults and validate data with error messages. A table can have up to 150 business rules."
  - "If you build a canvas app, a business rule must use the Entity (table) scope to apply."
  - "Alternate keys use database indexes to enforce uniqueness. A table can have up to 10 keys, with at most 16 columns and 900 bytes per key."
  - "Alternate keys don't enforce uniqueness when key columns contain NULL values."
  - "Dataverse includes default duplicate detection rules only for accounts, contacts and leads."
  - "To cancel an operation from a plug-in, Microsoft recommends throwing InvalidPluginExecutionException in the PreValidation stage."
faq:
  - q: "Do Dataverse business rules run when data comes in through Power Automate or the Web API?"
    a: "Yes, if the rule's scope is Entity. Microsoft Learn says Entity-scoped rules run server-side when a row is saved, in the PreOperation stage, so they also apply to Power Automate cloud flows and the Dataverse APIs. An error message action blocks the save. Rules scoped to All Forms or a single form run only in model-driven forms, and saving a rule doesn't re-check existing rows."
  - q: "Can I make a custom column System Required?"
    a: "No. Dataverse only enforces System Required for columns the system created, and custom columns can't use that option. For custom columns that must never be empty, use a plug-in or another server-side check."
  - q: "Are low-code plug-ins a safe replacement for C# plug-ins?"
    a: "Not for production yet. Microsoft documents low-code plug-ins as a preview feature, and instant low-code plug-ins are no longer being delivered and are replaced by Dataverse functions. Automated low-code plug-ins are fine for prototypes and for testing validation logic in Power Fx."
  - q: "Why did creating my alternate key fail?"
    a: "Creating a key starts a system job that builds a unique index, and the key isn't in effect until that index exists. If the job fails, find the system job named 'Create index for ... for table ...' to read the error, fix the cause, then reactivate the key."
---

Dataverse data validation is a stack of layers: column types and choices, required levels, business rules, alternate keys, duplicate detection and plug-ins. Alternate keys, synchronous plug-ins and Entity-scoped business rules stop bad data at the server for every caller. A rule that must hold for every app, flow and integration belongs in those layers, not only in a form.

Most data quality problems are design problems. When a model accepts free text where a choice or lookup belongs, duplicates and drifting status values are the expected outcome, not user error.

## Which Dataverse data validation option blocks bad data?

Alternate keys, synchronous plug-ins and Entity-scoped business rules block bad data for every caller. Required levels and form-scoped business rules only protect forms, so treat them as a user experience layer.

| Option | What it enforces | Where it applies | Skill needed |
|---|---|---|---|
| Column type, format, max length | Data type and maximum length, e.g. up to 4,000 characters for single-line text | Table definition | Maker |
| Choice and lookup columns | Values come from a defined list or a related table | Table definition | Maker |
| Business Required | A value on the form | Model-driven apps only, the API returns no error | Maker |
| Business rule (Entity scope) | Cross-column checks, defaults, error messages | Model-driven forms, plus server-side on save for every caller | Maker |
| Alternate key | Unique values or combinations | Every caller, through a unique index | Maker |
| Duplicate detection rule | Warns about similar rows | API create or update only when the caller asks for it | Admin |
| Plug-in (PreValidation) | Any rule you can code | Every caller | Developer |

## Is Business Required enforced by Dataverse?

No. Microsoft's column metadata documentation states that Dataverse returns no error when a column marked Business Required (ApplicationRequired) has no value. Model-driven apps enforce it; custom clients may copy that behavior.

System Required is enforced by the platform, but only for system-created columns, not custom ones. So a Power Automate flow, a data import or a script can save a row with your "required" custom column empty. Rule of thumb: Business Required is a signal to users, not a guarantee.

## What can Dataverse business rules validate?

Business rules can set column values, clear column values, set default values, and validate data and show error messages. They keep cross-column rules in one place instead of in each app, without code.

Key details from Microsoft Learn:

- **Scope decides where a rule runs.** Entity scope covers model-driven forms and the server, All Forms covers model-driven forms, and a specific form covers only that form.
- **Canvas apps need Entity scope.** Show or hide columns, enable or disable columns and recommendations aren't available in canvas apps.
- **Limits exist.** Microsoft supports up to 150 business rules per table and warns of slower performance beyond that. Multi-select choices, File and Language columns aren't supported, and editable subgrids don't run business rules.

The FAQ on that page says business rules "aren't executed inside Dataverse", but it answers a narrower question: an updated rule isn't run against existing rows. The Microsoft Learn training module is explicit: an Entity-scoped rule runs on save, in the PreOperation stage, for apps, Power Automate cloud flows and the Dataverse APIs, and an error message prevents the save. Form-only actions such as show or hide are ignored on the server.

## How do you prevent duplicate rows in Dataverse?

Use an alternate key when a value or combination must be unique, and duplicate detection when you only want to warn about similar rows.

### Alternate keys

Alternate keys "use database indexes to enforce uniqueness." A table can have up to 10 keys, and a key must stay within 16 columns and 900 bytes. Supported column types are decimal, whole number, single line of text, date and time, lookup and choice. Columns with column security enabled can't be part of a key.

Two common traps:

1. **The key isn't active right away.** Creating it starts a system job that builds the index, and the key works only after that job finishes. A failed job shows up under the name "Create index for {0} for table {1}".
2. **NULL breaks uniqueness.** Uniqueness isn't enforced when key columns contain NULL values. Make key columns required and fill them for every row.

Keys also help integrations: upserts find the matching row by business key instead of GUID. See the [alternate keys entity page](https://www.m365.fm/entity/dataverse-alternate-keys/) for related articles.

### Duplicate detection rules

Duplicate detection flags likely matches based on rules. Dataverse ships default rules only for accounts, contacts and leads, so other tables need their own. In the Web API, duplicate detection is off by default on updates; a caller must send the `MSCRM.SuppressDuplicateDetection: false` header to stop a duplicate from being created or updated. It's a helpful check, not a hard constraint.

## When do you need a plug-in for validation?

You need a plug-in when a rule must hold for every write and can't be expressed as a type, choice, lookup or key, such as "end date must be after start date for all callers" or "only one active contract per customer."

Microsoft recommends detecting the condition in **PreValidation** and throwing an `InvalidPluginExecutionException` with a clear message. PreValidation runs before the database transaction, while cancelling in PreOperation triggers a rollback with "significant performance impact." PreValidation also runs before security checks for the calling user.

Low-code plug-ins with Power Fx can do similar checks, for example with `IsMatch` or `IsBlank` and the `Error` function. Microsoft still labels them as preview, and instant low-code plug-ins have been replaced by Dataverse functions. My recommendation: prototype a rule with an automated low-code plug-in, then ship critical validation as a code plug-in or wait for general availability.

## What is the best way to set up Dataverse data validation?

Start with the model and add logic only where it can't express the rule:

- **Shape first.** Replace free text with choices and lookups. In my experience, most duplicate customers disappear once a request points to an account through a lookup. The [Dataverse data model design guide](https://www.m365.fm/community/u/mirko-p/blog/dataverse-data-model-design-for-performance/) covers relationships and table design.
- **Uniqueness second.** Add an alternate key for every natural identifier, such as an order number or external system ID.
- **Form rules third.** Use Business Required and form-scoped rules for guidance and defaults.
- **Server rules last.** Use Entity-scoped business rules for simple cross-column checks and a plug-in for every rule they can't express.
- **Test from outside.** Save a row through a flow or the Web API and check which rules fired.

Still deciding whether your data belongs in Dataverse? Start with [What Is Microsoft Dataverse?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/) and [Dataverse vs SharePoint Lists](https://www.m365.fm/community/u/mirko-p/blog/dataverse-vs-sharepoint-lists-which-to-use/). Server-side validation through keys and plug-ins is one of the clearest differences.

## Sources

- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-create-business-rule
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/processes
- https://learn.microsoft.com/power-apps/developer/data-platform/entity-attribute-metadata
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/types-of-fields
- https://learn.microsoft.com/power-apps/maker/data-platform/define-alternate-keys-reference-records
- https://learn.microsoft.com/power-apps/developer/data-platform/define-alternate-keys-entity
- https://learn.microsoft.com/en-us/powerapps/developer/data-platform/webapi/manage-duplicate-detection-create-update
- https://learn.microsoft.com/power-apps/developer/data-platform/event-framework
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/low-code-plug-ins
- https://learn.microsoft.com/en-us/training/modules/common-low-code-plug-in/implement-data-validation
- https://learn.microsoft.com/en-us/training/modules/define-create-business-rules/1-rules
