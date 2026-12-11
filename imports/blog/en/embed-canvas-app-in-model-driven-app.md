---
title: "Embed a Canvas App in a Model-Driven App: Custom Pages Guide"
summary: "To embed a canvas app in a model-driven app, add a custom page in the modern app designer. Use the form-embedded canvas app only for legacy form scenarios."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [custom-pages, canvas-app, model-driven-app, power-apps, dataverse, power-fx]
video: ipyjoPcj3b0
video_title: "Stop Picking the Wrong Power App! Canvas vs Model Driven"
video_date: 2026-10-21
keypoints:
  - "A custom page is a page type in a model-driven app that brings canvas app capabilities into it, as a full page, a centered dialog or a side pane."
  - "Microsoft recommends custom pages over embedded canvas apps in most cases, for tighter integration and better performance."
  - "Custom pages must be created from a solution and follow the license of the model-driven app; they don't count toward app limits."
  - "Microsoft advises not to exceed 25 custom pages per model-driven app, because more pages slow the first launch after a publish."
  - "After publishing a custom page, every model-driven app that uses it must be republished, or it keeps the old version of the page."
  - "An embedded canvas app on a form doesn't save with the form's Save button and doesn't support offline, barcode scanning or photo capture."
faq:
  - q: "Can I turn my existing standalone canvas app into a custom page?"
    a: "Not directly. Microsoft states that standalone canvas apps aren't supported as custom pages because their structure differs. You create a blank custom page, add the data source, copy each screen from Power Apps Studio into it, and change Navigate calls to use the custom page name."
  - q: "Do custom pages need a separate Power Apps license?"
    a: "No separate license. Microsoft Learn says a custom page follows the license of the model-driven app it runs in."
  - q: "Do I have to share a custom page with users?"
    a: "No. Custom pages follow model-driven app sharing, so users who can open the app can open its pages. Embedded canvas apps on forms are different: they must be shared separately, otherwise users see an access message."
  - q: "Do custom pages work in the Power Apps mobile app?"
    a: "Custom pages in mobile online are listed as public preview on Microsoft Learn, and on iOS the device must allow cross-site tracking. Test on real devices before you promise a mobile rollout."
  - q: "Why does my model-driven app still show the old version of my custom page?"
    a: "Publishing the page in Power Apps Studio isn't enough. You also have to select Publish on each model-driven app that references the page, otherwise the app keeps the previously published version."
---

To embed a canvas app in a model-driven app, add a **custom page**: open the app in the modern app designer, select **Add page** > **Custom page**, build the screen in Power Apps Studio, then publish the page and the app. Microsoft recommends custom pages over form-embedded canvas apps in most cases, for tighter integration and better performance.

In this hybrid pattern, the model-driven app holds the Dataverse data model, security and business process flows, and canvas screens cover the few places where the standard form gets in the way. If you haven't chosen an app type yet, start with the [model-driven app](https://www.m365.fm/entity/model-driven-app/) and [canvas app](https://www.m365.fm/entity/canvas-app/) basics.

## Custom page or embedded canvas app: which should you use?

Use a custom page for almost every new requirement. Use an embedded canvas app on a form only when you maintain an existing one or need a small canvas area inside a single form.

A **custom page** is a page type in a model-driven app that uses canvas app capabilities: flexible layout, Power Fx, connectors and code components. An **embedded canvas app** is a canvas app placed as a control on a model-driven form, with the `ModelDrivenFormIntegration` control passing the current record into it.

| Criterion | Custom page | Embedded canvas app on a form |
|---|---|---|
| Where it appears | Full page, centered dialog or side pane | Inside a model-driven form only |
| How you create it | From a solution (app designer or Solutions > New > Page) | Canvas app control in the form designer; new apps only via the classic designer |
| Licensing | Follows the model-driven app license | Not stated in Microsoft's custom page guidance |
| Sharing | Follows model-driven app sharing | Must be shared separately |
| Record context | `Param("recordId")` from `navigateTo` | `ModelDrivenFormIntegration.Item` (read-only) |
| Offline and device features | Mobile online in public preview | Offline, barcode scanning, photos and file attachments not supported |
| Microsoft's guidance | Recommended in most cases | Simpler hosting, older approach |

My rule of thumb: if the screen needs its own navigation entry or opens as a dialog, build a custom page. For a small visual next to the record's fields, an embedded app is still acceptable, but I'd build a custom page today.

## How do you add a custom page to a model-driven app?

You add it from the modern app designer inside a solution. Custom pages must be created from a solution and don't appear in the Home or Apps areas of make.powerapps.com.

1. Sign in to make.powerapps.com and select **Solutions**.
2. Open the solution that contains your model-driven app, select the app and choose **Edit**.
3. In the app designer, select **Add page** > **Custom page**.
4. Choose **Create custom page**, or pick an existing custom page from the environment and select **Add**.
5. Build the screen in Power Apps Studio, then select **Save** and **Publish**.
6. Close the Studio tab, return to the app designer and select **Publish**, then **Preview**.

Step 6 is the one people miss. Microsoft Learn states that model-driven apps must be republished after a custom page is published, otherwise the app keeps using the previously published version of the page. If several apps share one page, publish each of them.

Custom pages can use Dataverse and all Power Apps connectors, so the page can show data from SharePoint or SQL Server next to Dataverse records. You write the logic in [Power Fx](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-fx-low-code-formula-language-explained/), the same formula language as in canvas apps.

## How do you pass the current record into a custom page?

Open the page with the `Xrm.Navigation.navigateTo` client API and pass `entityName` and `recordId`. The custom page reads the GUID with `Param("recordId")`.

```javascript
Xrm.Navigation.navigateTo(
  { pageType: "custom", name: "<logical name of the page>",
    entityName: "account", recordId: "<record GUID>" },
  { target: 2, position: 2, width: { value: 500, unit: "px" } }
);
```

`target: 1` opens the page inline as a full page, `target: 2` opens a dialog, and `position` chooses a centered (1) or side (2) dialog. In the page, load the record once:

```powerappsfl
App.OnStart = Set(RecordItem, LookUp(Accounts, Account = GUID(Param("recordId"))))
```

The `recordId` must be a GUID; Microsoft's grid example strips the braces before passing it. Inside the page, the Power Fx `Navigate` function moves to other custom pages, table views and forms, and `Back()` returns to the previous page. Navigate can't open dashboards, and all navigation from a custom page opens inline, not as a dialog.

## How do you add an embedded canvas app to a form?

Open the table's main form, select **Components** > **Display** > **Canvas app**, and set the **App name** and **App ID** properties. This modern path only adds an existing app. Only the classic form designer can create a new embedded app, and only apps created there get the `ModelDrivenFormIntegration` control that passes form data into the app.

These rules from Microsoft's guidelines can save you a support ticket:

- Bind the control to a required column that always has a value, or the app won't refresh when the record changes.
- `ModelDrivenFormIntegration.Item` is read-only. Write data back with the Dataverse connector; the form's Save button doesn't save it.
- Embedded apps don't display on a new row, because they need record context.
- Publishing the form doesn't publish the canvas app. Publish both.
- The Canvas App privilege in a security role can't grant access. Share the app, and grant read on CanvasApp Extended Metadata if users get a privilege error.

Microsoft's own pages disagree on how many embedded apps can be enabled per form. The how-to article says only one canvas app can be enabled on a form; the guidelines allow three for the Web client type and one for Tablet and Phone, while also stating that the control is currently supported only on Web. Plan for one.

## What are the limits of combining canvas and model-driven apps?

The main limits are page count, migration effort and mobile support.

- **25 custom pages per app** is Microsoft's recommended maximum. More pages increase the wait time for the first launch after the last publish.
- **No direct import** of standalone canvas apps. You rebuild each screen as a custom page and change Navigate calls to the custom page name.
- **One maker at a time** can edit a custom page, because each page is a single solution component.
- **Mobile online and Teams** use of custom pages is listed as public preview.

My recommendation: keep the model-driven app as the system of record and limit canvas screens to the steps where users actually struggle with the standard form. Field work that must run offline belongs in a separate canvas app on the same [Dataverse](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/) tables, as described in our guide to [offline canvas apps and sync conflicts](https://www.m365.fm/community/u/mirko-p/blog/offline-canvas-apps-in-power-apps-dataverse-sync-and-conflicts/).

## Sources

- [Overview of custom pages for model-driven apps (Microsoft Learn)](https://learn.microsoft.com/en-au/power-apps/maker/model-driven-apps/model-app-page-overview)
- [Add a custom page to your model-driven app (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/add-page-to-model-app)
- [Navigate to a custom page using client API (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/model-driven-apps/clientapi/navigate-to-custom-page-examples)
- [Use Power Fx in custom pages for your model-driven app (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/page-powerfx-in-model-app)
- [Embed a canvas app on a model-driven form (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/embed-canvas-app-in-form)
- [Add an embedded canvas app on a model-driven form (Microsoft Learn)](https://learn.microsoft.com/power-apps/maker/model-driven-apps/embedded-canvas-app-add-classic-designer)
- [Guidelines on working with embedded canvas apps (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/embedded-canvas-app-guidelines)
- [Extend model-driven apps with custom pages (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/configure-model-driven-apps-customer-engagement-apps/custom-pages)
