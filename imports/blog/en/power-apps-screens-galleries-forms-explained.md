---
title: "Power Apps Screens, Galleries and Forms Explained"
summary: "Power Apps screens, galleries and forms explained: a screen is a page, a gallery lists records, a form shows or edits one record. How they connect, plus limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [power-apps, canvas-app, power-fx, power-apps-delegation, sharepoint, dataverse]
video: qy8ZyorPJko
video_title: "Mastering Power Apps: Screens, Galleries, and Forms Explained"
video_date: 2026-12-02
keypoints:
  - "A screen is one page of a canvas app. The App object's StartScreen property decides which screen shows first; if it's empty, the first screen in the Tree view opens."
  - "A gallery shows many records from the data source set in its Items property. Every row is drawn from the template, the first item in the gallery."
  - "When a user selects a gallery row, it becomes the gallery's Selected record, which a form can read through its Item property."
  - "One form control works in three modes: FormMode.Edit, FormMode.New and FormMode.View, switched with EditForm, NewForm and ViewForm."
  - "SubmitForm checks required fields before saving. If the save fails, the form's Error property holds a message you can show the user."
  - "Formulas that can't be delegated only see the first 500 records by default, and the data row limit can be raised to at most 10,000."
faq:
  - q: "Can I put an edit form inside a gallery?"
    a: "No. Microsoft lists the Display form and Edit form controls as not supported inside a gallery, together with controls such as the PDF viewer and Rich text editor. Keep the gallery and the form side by side on one screen or on separate screens and connect them with the form's Item property."
  - q: "Why does my form show the wrong record or no record at all?"
    a: "Check the form's Item property first. It should point to the gallery's selected record, for example BrowseGallery1.Selected. Also check the mode: in FormMode.New the Item property is ignored and the form shows the data source's default values instead."
  - q: "Why doesn't my gallery show a record I just saved?"
    a: "After SubmitForm succeeds, the form's data source is refreshed automatically, but a gallery bound to a different variable or a filtered view may not reflect the change right away. Microsoft's troubleshooting advice is to call Refresh on the data source in the form's OnSuccess formula, so the gallery reloads after a successful save."
  - q: "How deep can I nest galleries in Power Apps?"
    a: "Two levels. Microsoft states that you can't add a gallery inside another gallery if that gallery already sits inside a third one. If you need a deeper hierarchy, move the lower levels to a separate screen and filter them by the selected record."
  - q: "Do I need delegation if my data comes from an imported Excel file?"
    a: "No. Imported Excel workbooks added as static data, collections and tables stored in context variables are already in memory, so delegation doesn't apply. Delegation matters for live sources such as SharePoint, Dataverse, SQL Server and Salesforce."
---

Power Apps screens, galleries and forms are the three building blocks of almost every canvas app. A screen is one page of the app. A gallery is a control that lists many records from a data source. A form is a control that shows, edits or creates one record. The gallery's selected row feeds the form, and that link turns three controls into one app.

This guide explains each one with the property names Microsoft documents, shows how they connect, and covers the limits that trip people up later.

## What is a screen in Power Apps?

A screen is a single page of a canvas app. Everything a user sees, from buttons and labels to galleries and forms, sits on a screen, and an app has as many screens as it has pages.

Which screen opens first is controlled by the **StartScreen** property of the App object. By default it's empty, and the first screen in the Studio Tree view shows first. Microsoft recommends StartScreen over calling Navigate in OnStart. StartScreen can also pick a screen by condition, for example an admin screen when the app is opened with a specific parameter.

Two functions move users between screens:

- **Navigate(Screen, Transition)** opens the named screen, for example from a button's OnSelect property.
- **Back()** returns to the screen that was most recently displayed.

Both work only in behavior formulas such as OnSelect. When you add a screen, Power Apps offers layouts including **Welcome screen**, **Header and gallery**, **Header and form**, **Header and table** and **Approval request**, so you rarely start blank.

My rule of thumb: on a phone, give each screen one job. Browse on one, read on another, edit on a third.

## What is a gallery in Power Apps?

A gallery is a control that contains other controls and shows a set of records. Point its **Items** property at a data source, such as a SharePoint list of laptops, and each row of the list becomes one item in the gallery.

The gallery draws every row from a **template**, the first item in the gallery. Change a label or color in the template and every row changes with it. This is why editing "one row" never affects only that row.

Three properties matter most:

| Property | What it holds | Typical use |
|---|---|---|
| Items | The data source or a formula that returns a table | Show a list, or Filter/Search it from a search box |
| Selected | The record the user selected | Feed a form or a detail screen |
| Default | The record selected when the app starts | Preselect the first or newest item |

Galleries come in vertical, horizontal and flexible height variants. Microsoft warns that a flexible height gallery can push the visible item out of view if the user scrolls before all items load; use the standard gallery to avoid that. If you're comparing the gallery with the newer table-style control, see [modern data grid vs gallery](https://www.m365.fm/community/u/mirko-p/blog/power-apps-modern-data-grid-vs-gallery-when-to-use-which/).

## What is a form in Power Apps?

A form is a control that works with one record at a time. Power Apps has two form controls:

- **Display form**: shows many or all fields of a single record and is read-only.
- **Edit form**: updates fields of a record, or creates one from default values, and saves the changes back to the data source.

Each form is made of **cards**, and each card shows one field. The form's **DataSource** property tells Power Apps the field names and data types, and whether a value is valid before it's submitted.

One edit form can act in three modes, read through its **Mode** property:

| Function | Mode | What the form does |
|---|---|---|
| EditForm(Form) | FormMode.Edit (default) | Loads the record in Item; SubmitForm changes it |
| NewForm(Form) | FormMode.New | Ignores Item, shows default values; SubmitForm creates a record |
| ViewForm(Form) | FormMode.View | Loads the record read-only; SubmitForm and ResetForm do nothing |

**SubmitForm** saves the changes. Before it does, it checks fields marked as required or with constraints, and nothing is submitted if a check fails. **ResetForm** discards unsaved changes. If a save fails, the form's **Error** property holds a message you can show in a label, and the form keeps its mode so the user can fix the input.

## How do Power Apps screens, galleries and forms work together?

The gallery picks a record, a display form shows it, and an edit form changes it. When Power Apps generates an app from data, it builds exactly this three-screen pattern: BrowseScreen1, DetailScreen1 and EditScreen1.

1. **Browse screen**: the gallery lists records. Selecting a record's arrow sets the gallery's **Selected** property and navigates to the detail screen.
2. **Detail screen**: a display form has its **Item** property set to `BrowseGallery1.Selected`, so it shows the chosen record.
3. **Edit screen**: an edit form uses the same Item formula. The save icon runs `SubmitForm(EditForm1)`; the cancel icon runs `ResetForm(EditForm1); Back()`.

The form's **OnSuccess** formula runs after a successful save. Microsoft's generated app calls Back() there. If the gallery doesn't show the new value, add `Refresh(YourDataSource)` to OnSuccess.

My recommendation: generate an app from your own list once and read its formulas before building from scratch. The link from gallery to form is one line, and when a form shows the wrong record, that line is the first thing to check. For more on the formula language behind it, see [what Power Fx is](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-fx-low-code-formula-language-explained/).

## What are the limits of galleries and forms in Power Apps?

The biggest one is [delegation](https://www.m365.fm/entity/power-apps-delegation/). Power Apps tries to send filters and searches to the data source. When a formula can't be delegated, Power Apps works only on the first records it downloads: **500 by default**, adjustable under **Settings > General > Data row limit** up to **10,000**. A search for a record in row 800 of a 5,000-row list then returns nothing, without an error.

Power Apps shows a yellow warning triangle when a formula can't be delegated. Delegation applies to live sources such as Dataverse, SharePoint, SQL Server and Salesforce. Imported Excel data, collections and context variables are already in memory and don't need it. The fixes for large tables are in [Power Apps delegation warnings on large Dataverse tables](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/).

Two gallery limits also matter:

- Galleries can be nested only **two levels** deep.
- Display form, Edit form, PDF viewer, Power BI tile and Rich text editor controls aren't supported inside a gallery.

Before you share an app, treat every yellow triangle as a stop sign and test search against a list larger than your row limit.

## Sources

- https://learn.microsoft.com/power-apps/maker/canvas-apps/working-with-forms
- https://learn.microsoft.com/power-platform/power-fx/reference/function-form
- https://learn.microsoft.com/power-apps/maker/canvas-apps/controls/control-gallery
- https://learn.microsoft.com/power-apps/maker/canvas-apps/add-scrolling-screen
- https://learn.microsoft.com/power-platform/power-fx/reference/object-app
- https://learn.microsoft.com/power-platform/power-fx/reference/function-navigate
- https://learn.microsoft.com/power-apps/maker/canvas-apps/delegation-overview
