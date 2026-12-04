---
title: "AI Form Fill Assistance in Power Apps: Smart Paste Setup Guide"
summary: "AI form fill assistance in Power Apps fills model-driven forms from pasted text, images or files. How to enable smart paste, what it supports and its limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [power-apps, model-driven-app, copilot-in-power-apps, dataverse, power-platform-admin-center, power-apps-premium]
video: QEUQi9gC8qQ
video_title: "Stop Manual Data Entry! PowerApps AI Data Entry Agent"
video_date: 2026-10-26
keypoints:
  - "AI form fill assistance suggests values for empty fields in model-driven app forms. Nothing is saved until the user accepts a suggestion."
  - "Smart paste reads copied text or an image and suggests values for specific fields. It is still labeled preview."
  - "The form fill assist toolbar accepts .txt, .docx, .csv, .pdf, .png, .jpg, .jpeg and .bmp files, but not files with sensitivity labels."
  - "Suggestions work only in main and quick create forms, for text, numeric, choice and date columns, and not for columns with column security."
  - "The admin control is moving to Copilot > Settings > Power Apps > Data entry in the Power Platform admin center."
  - "Power Apps model-driven apps need a Power Apps premium license; Dynamics 365 apps need a Dynamics 365 enterprise or premium license."
faq:
  - q: "Does smart paste work in canvas apps?"
    a: "No. Microsoft documents AI form fill assistance for model-driven apps in Power Apps and Dynamics 365 only, with the modern, refreshed look on the web. Canvas apps are not listed as a supported app type."
  - q: "Can I stop AI suggestions for one sensitive column?"
    a: "Yes. Turn off the Allow form fill assistance property on that Dataverse column. Microsoft suggests doing this for columns that might contain sensitive information, such as email addresses. Disabling it creates a record in the AI Skill Config table, which adds a dependency on that table for the column."
  - q: "Why don't I see the smart paste button after enabling the setting?"
    a: "Microsoft notes that users might need to clear the browser cache and refresh twice before a setting change takes effect. Also check that the modern, refreshed look is on, the form is a main or quick create form, and the user has the required premium license, because the feature is hidden without it."
  - q: "Are AI suggestions written to Dataverse automatically?"
    a: "No. Suggestions are optional and are discarded unless a user accepts them, either one by one or with Accept all suggestions. Ignoring a suggestion counts as rejecting it, so the record only contains values a person approved."
  - q: "Can users fill lookup columns with form fill assistance?"
    a: "Not inside the app forms. Microsoft lists text, numeric, choice and date fields for apps. Lookup fields are listed only for the Microsoft Copilot Chat scenario, where agents show app forms in chat, and that scenario is still in preview."
---

AI form fill assistance in Power Apps suggests values for empty fields in model-driven forms, based on recent records, pasted text or images (smart paste) and uploaded files. To turn it on, an admin enables the setting in the Power Platform admin center, the app runs the modern, refreshed look, and each column allows form fill assistance. Users review every suggestion before it is saved.

The video calls this an "AI data entry agent". Microsoft's documentation calls it **AI form fill assistance**, and the pieces you configure are named **Automatic suggestions**, **Smart paste and file suggestions** and **Form fill assist toolbar**. Search for those names when you look for settings.

## What is AI form fill assistance in Power Apps?

AI form fill assistance is a Copilot feature for [model-driven apps](https://www.m365.fm/entity/model-driven-app/) that shows AI-generated, optional suggestions inline in blank form fields. Suggestions are generated only for the open tab and carry a citation, such as "Records you have updated recently" or "Clipboard".

It has three capabilities:

- **Automatic suggestions:** values drawn from your app usage, data already in the form and frequently used data.
- **Smart paste (preview):** copy text or an image, then select the smart paste icon in the command bar, or press Ctrl+V (Cmd+V on a Mac) with no field selected.
- **Files:** drop a file on the form fill assist toolbar or use its file selector. The toolbar reads .txt, .docx, .csv, .pdf, .png, .jpg, .jpeg and .bmp files.

Status matters for your rollout plan. Microsoft lists the feature as generally available for Dynamics 365 apps and as a production-ready preview for Power Apps. Smart paste itself still carries the preview label, and Microsoft warns the feature might be unavailable intermittently due to high demand.

## How do you enable AI form fill assistance and smart paste?

An admin turns on at least one AI form fill assistance setting for the environment, and the app must use the modern, refreshed look. The control is moving: the primary location becomes **Copilot > Settings > Power Apps > Data entry** in the Power Platform admin center, with environment group and Entra group support.

The settings used to live under **Environment > Settings > Features**. Microsoft is removing them from there; per-app control moves to the app designer (**Settings > Features > Form fill assist toolbar**) or Solution Explorer app settings.

| Setting | What it controls | "Default" means |
|---|---|---|
| Automatic suggestions | Inline AI suggestions from usage and form data | On for Dynamics 365 apps, off for Power Apps apps |
| Smart paste and file suggestions | Suggestions from clipboard text, images and uploaded files | On for Dynamics 365 apps, off for Power Apps apps (monthly channel) |
| Form fill assist toolbar | Toolbar to add files, manage suggestions and send feedback | On for all model-driven apps (monthly channel), shown only if one feature above is on |

The practical consequence: in a Power Apps environment, leaving everything on Default means no suggestions and no toolbar. You have to switch smart paste on explicitly.

Two more checks before you test. Each column needs **Allow form fill assistance** (itself marked preview) turned on in its Dataverse column properties. And after a setting change, users might need to clear the browser cache and refresh twice.

In short, the setup in a Power Apps environment takes four steps:

1. In the Power Platform admin center, open **Copilot > Settings > Power Apps > Data entry** and switch on **Automatic suggestions**, **Smart paste and file suggestions** or both.
2. Confirm the app uses the modern, refreshed look.
3. Turn on **Allow form fill assistance** for each Dataverse column that should get suggestions.
4. Clear the browser cache, refresh twice and test on a main or quick create form.

My recommendation: enable it in a sandbox environment first and test it with real business emails and PDFs, not with clean demo text.

## Which forms and fields does AI form fill assistance support?

Suggestions appear only in **main forms** and **quick create forms** in the apps, and only for text, numeric, choice and date fields. Columns with column security are not supported, and neither are files classified with sensitivity labels.

| Scenario | Forms | Field types | Status |
|---|---|---|---|
| Model-driven app in Power Apps | Main, quick create | Text, numeric, choice, date | Production-ready preview |
| Dynamics 365 app | Main, quick create | Text, numeric, choice, date | Generally available |
| Agents in Microsoft Copilot Chat | Main only | Text, numeric, choice, date, lookup | Preview, rolling out by region |

That last row is the scenario where an apps agent surfaces your form inside Copilot Chat and fills it from emails, chats or documents. It needs an apps agent set up in Microsoft Copilot and may not be available in your region yet. If that direction interests you, see how [Power Apps work inside Microsoft 365 Copilot with MCP](https://www.m365.fm/community/u/mirko-p/blog/power-apps-in-microsoft-365-copilot-with-mcp/).

The video shows the assistant creating related child records and confidence colors. Microsoft's documentation doesn't describe either, so don't plan a process around them until you see them in your own tenant.

## How do users review and accept AI suggestions?

Users accept one suggestion by hovering over the field and selecting **Accept**, or by selecting the field and pressing **Enter**. **Accept all suggestions** and **Clear all suggestions** sit on the notification bar.

To replace a suggestion, select the field, press Backspace or Delete, and type the new value. If a user leaves the form with pending suggestions, a prompt asks whether to discard them. Microsoft's responsible AI FAQ is clear on the contract: suggestions are not saved unless the user accepts them, ignoring one counts as rejecting it, and users must check that suggestions are accurate before accepting.

My rule of thumb: train users on "Accept all" last, not first. Single-field review is where the citations pay off, especially when a pasted email signature contains two phone numbers.

## What license do you need for AI form fill assistance?

A Power Apps model-driven app requires a **Power Apps premium** license; a Dynamics 365 model-driven app requires a Dynamics 365 enterprise or premium license. Without it, the feature is hidden. Microsoft says license enforcement rolls out gradually after general availability, and usage might be subject to service limits or throttling.

If the feature works for users without a premium license during testing, treat that as temporary. For background on the data layer underneath, see [what Microsoft Dataverse is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

## What are the limits of AI form fill assistance?

The assistant only fills columns that exist, on supported form and field types. It does not fill lookups in apps, support columns with column security or read files with sensitivity labels.

Plan for these practical points:

- **Sensitive columns:** turn off **Allow form fill assistance** for columns such as email addresses if you don't want AI suggestions there. This creates an AI Skill Config record and a dependency on the AI Skill Config table for the column, which you have to handle if you later delete the column.
- **Clear column names:** suggestions map to your schema, so vague display names make the mapping harder.
- **Preview behavior:** smart paste can change, and Microsoft names intermittent unavailability. Keep the manual path working.

My recommendation: pilot with one team and one table, such as accounts or leads, watch which fields users correct most, and fix those labels before you widen the rollout.

## Sources

- https://learn.microsoft.com/en-us/power-apps/user/form-filling-assistance
- https://learn.microsoft.com/en-us/power-platform/admin/settings-features#ai-form-fill-assistance
- https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/app-properties
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-edit-field-portal
- https://learn.microsoft.com/en-us/power-apps/maker/common/faq-from-filling-assistance
