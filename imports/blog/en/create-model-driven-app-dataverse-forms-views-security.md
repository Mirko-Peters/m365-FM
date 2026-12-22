---
title: "Create a Model-Driven App: Tables, Forms, Views and Security"
summary: "Create a model-driven app in Power Apps: start in a solution, add Dataverse tables, shape forms and views, brand the header, then share it via security roles."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [model-driven-app, power-apps, dataverse, dataverse-security-roles, dataverse-table-relationships, power-platform-solution]
video: sZpDwHlkrbo
video_title: "Model Driven Apps   The Unsung Power Platform Hero For Secure, Dataverse First Business Applications"
video_date: 2026-12-08
keypoints:
  - "Microsoft's steps create a model-driven app from an unmanaged solution with New > App > Model-driven app, not in the Default Solution."
  - "Creating a model-driven app requires an environment maker, system administrator or system customizer security role."
  - "Model-driven apps need Dataverse tables, except apps built around a custom page."
  - "A main form, quick view form, quick create form and card form are the four form types you can create for a Dataverse table."
  - "Classic themes are not honored in the modern look; header colors and logo come from an XML web resource referenced by the Custom theme definition setting."
  - "Sharing a model-driven app needs two actions: assign a security role and share the app's web link, because no email invitation is sent."
  - "Security role privileges are cumulative: a user with several roles gets every privilege from each role."
faq:
  - q: "Why can a user open the app link but see no records?"
    a: "The app link only opens the app. What the user can read or change comes from the security roles assigned to them or their team. Microsoft states that without a role, users have no meaningful access to the app. Check that the role includes Read privileges on every custom table in the app."
  - q: "Can I use the Basic User role for my model-driven app?"
    a: "Only if the app uses out-of-the-box tables. Basic User lets members run the app and work with records they own on core tables. As soon as the app contains custom tables, a Power Platform administrator has to add privileges for those tables to a security role, usually a copy of a predefined role."
  - q: "Do my users need a Power Apps license for a model-driven app?"
    a: "Yes. Microsoft's licensing FAQ states that model-driven apps use Dataverse and are premium apps by default, so every user who runs one needs a license with Power Apps premium use rights, such as Power Apps Premium. The limited Power Apps rights in Microsoft 365 licenses don't cover standalone Dataverse apps. Check the current Power Platform Licensing Guide for the qualifying licenses before rollout."
  - q: "Why doesn't my new theme show up in the app?"
    a: "Check three things. The app must use the new look, the setting value must be the web resource's unique name including the publisher prefix, and you must run Publish all customizations. If the header override setting is also filled, it is ignored once Custom theme definition is set. Wait until publishing finishes, then reopen the app."
  - q: "Can I add canvas-style screens to a model-driven app later?"
    a: "Yes. A custom page is a page type that brings canvas app capabilities into a model-driven app. You create it in the solution with New > Page or from the app designer and add it to the navigation, so you don't have to rebuild the app. Microsoft advises staying at 25 custom pages or fewer per app. Keep the data rules in Dataverse so both the custom page and the forms use the same security and validation."
---

To create a model-driven app, open an unmanaged solution in Power Apps, select **New** > **App** > **Model-driven app**, name it, and add your Dataverse tables as pages. A model-driven app is a Power Apps app whose forms, views and navigation are generated from Dataverse tables, so most of the real work happens before and after that click: table design, forms, views, theming and security roles.

This guide skips the [canvas vs model-driven decision](https://www.m365.fm/community/u/mirko-p/blog/canvas-vs-model-driven-apps-which-to-pick/) and assumes you picked a [model-driven app](https://www.m365.fm/entity/model-driven-app/).

## What do you need before you create a model-driven app?

You need a Power Platform environment for development and one of the environment maker, system administrator or system customizer security roles. Microsoft also tells you to work inside an unmanaged solution and not to customize the Default Solution. Every user who runs the app needs a license with Power Apps premium use rights, because model-driven apps are premium apps by default.

Model-driven apps need Dataverse tables, with one exception: apps built around a custom page. Microsoft's build sequence has five stages: model the business data, optionally define business process flows, compose the app, configure security roles, and share the app. If you are new to the data side, start with the [Dataverse beginner's guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/).

Practical rule: model the tables and relationships first. Open the app designer only once you can describe each table's owner, key columns and lookups on one page.

## How do you create a model-driven app step by step?

Microsoft's documented path starts in **Solutions**, not on the Home page tiles.

1. On the Power Apps Home page, select **Solutions** (under **…More** if it isn't visible).
2. Open an unmanaged solution or create a new one.
3. Select **New** > **App** > **Model-driven app**.
4. Enter a **Name** and an optional **Description**, then select **Create**.
5. On the command bar, select **Add page** > **Dataverse table** and pick your tables.
6. Review the layout under **Navigation** in the **Pages** pane.
7. Select **Save and Publish**, then **Play** to run the app in a full browser window.

The **Navigation** area shows the app's navigation layout (its site map). Each table you add becomes an entry there.

## How do you design forms and views for a model-driven app?

A form is where a user reads and edits one row. A view is where a user sees a filtered, sorted list of rows. Both belong to the table, so every app that uses the table can reuse them.

| Element | Types | Typical use |
|---|---|---|
| Form | Main, Quick view, Quick create, Card | Main for full editing, Quick create in a side panel for new rows with essential columns, Quick view for read-only data behind a lookup, Card for compact layouts in subgrids and views |
| View | Personal, System, Public | Public views shared with everyone, Personal views saved by users, System views used by the platform |
| App designer view types | Public, Advanced Find, Associated, Lookup | Which views a table shows inside this specific app |

To edit a form, open the solution, open the table, select **Forms**, select the form and choose **Edit**. When you finish, select **Save and Publish**. Group columns into tabs and sections that match how people work.

To build a view, open the table, select **Views** > **Add view**, add columns with **+ View column**, then set filter and sort from the column headers and **Publish**. In the app designer, add only the views each audience needs.

Create one focused public view per role, such as "My open orders" for clerks and an all-status view for managers, instead of one wide view that everyone filters by hand.

## How do you change the theme and logo of a model-driven app?

In the modern look, you brand a model-driven app with an XML web resource and the **Custom theme definition** setting. The new look must be turned on, and classic themes are not honored by it.

1. Write a `CustomTheme` XML file with a `basePaletteColor` seed color and, optionally, an `AppHeaderColors` element.
2. In your solution, select **New** > **More** > **Web resource**, upload the file and set **Type** to **Data (XML)**.
3. Select **Add existing** > **More** > **Setting**, choose **Custom theme definition**, and set a new environment value to the web resource's unique name with its publisher prefix.
4. Select **Publish all customizations**.

The custom theme changes the app header, hyperlinks, lookups, primary buttons, active tab indicators, row selection and hover effects. It can also change the app font. `LogoWebResource` adds your logo; Microsoft recommends 156×48 pixels, and larger logos don't display. If you only want to change header colors, use the **Override app header color** setting. It needs a contrast ratio of at least 4.5:1 and is ignored once a custom theme definition exists. Some areas, such as legacy grids, row summaries and focus view, don't use modern theming yet, and you can't customize the business process flow control.

## How do security roles control a model-driven app?

A security role defines which actions a user can take on each Dataverse table, and Microsoft states that without one, users have no meaningful access to the app. The privileges are Create, Read, Write, Delete, Append, Append to, Assign and Share.

Each privilege has an access level: **None**, **User**, **Business Unit**, **Parent: Child Business Unit** or **Organization**. Roles are cumulative, so a user with two roles gets the privileges of both.

Microsoft suggests creating custom roles by copying predefined roles. **Basic User** carries minimum privileges for core business tables, and **App Opener** carries the minimum privileges to run an app. Neither covers your custom tables until an administrator adds them. For sensitive columns such as salary or bank details, add [column-level security](https://www.m365.fm/community/u/mirko-p/blog/dataverse-column-level-security-setup-profiles-masking/) instead of hiding fields on the form, because hiding a field on one form doesn't stop it from appearing in views, exports or other forms.

Test every role with a dedicated pilot account before you assign it to a group, and check views, lookups and related records, not just the main form.

## How do you share a model-driven app with users?

Sharing takes two actions: assign a security role and send the app link. In Power Apps, select **Apps**, select **…** next to the app, choose **Share**, and pick security roles or people. Then open **Details** and copy the **Web link** or the **Mobile QR code**.

Unlike canvas apps, sharing a model-driven app doesn't send an email. Users must exist in the environment, and a Microsoft 365 account alone isn't enough. You can use both Microsoft 365 groups and Microsoft Entra security groups to manage access, so assignment lives in group membership instead of individual app shares.

If a user opens the link but sees no records, the security role is the cause. Check Read privileges on every custom table in the app.

## Sources

- [Create a model-driven app (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/model-driven-apps/create-model-driven-app)
- [Steps to building a model-driven app (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/model-driven-apps/app-building-steps)
- [Model-driven app designers and editors (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/model-driven-apps/model-driven-designers)
- [Create and edit model-driven app forms (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/model-driven-apps/create-and-edit-forms)
- [Create and edit views (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/model-driven-apps/create-edit-views-app-designer)
- [Customize the modern theme of a model-driven app (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/model-driven-apps/modern-theme-overrides)
- [Security roles and privileges (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/security-roles-privileges)
- [Share a model-driven app (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/model-driven-apps/share-model-driven-app)
- [Model-driven app custom page overview (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/model-driven-apps/model-app-page-overview)
- [Power Apps licensing FAQ (Microsoft Learn)](https://learn.microsoft.com/power-platform/admin/powerapps-licensing-faq)
