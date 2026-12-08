---
title: "Power Apps SharePoint List Form: Why It Breaks and How to Fix It"
summary: "A Power Apps SharePoint list form breaks in production when save logic, validation and data load ignore SharePoint rules. Here is how to make it reliable."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [power-apps, sharepoint, power-fx, power-apps-delegation, power-automate]
video: NBabIPTUeu8
video_title: "Power Apps Forms for SharePoint: Why Custom List Forms Break in Production and How to Make Them Reliable"
video_date: 2026-10-30
keypoints:
  - "A customized SharePoint list form is a canvas app controlled by the SharePointIntegration object, whose OnSave runs SubmitForm(SharePointForm1) by default."
  - "RequestHide() belongs in the form's OnSuccess only. Calling it earlier hides the form even when the save failed."
  - "SharePoint still enforces its own column rules, so a required column hidden on the custom form can block the save."
  - "Power Apps returns 500 records by default for non-delegable queries. The Data row limit can go up to 10,000."
  - "Users need at least Read or Restricted View access to the list. Item-level permissions alone don't give access to the custom form."
  - "Rule of thumb: customize a list form for business logic, not for looks, and test it with production-sized data before rollout."
faq:
  - q: "Can I share a customized SharePoint list form like a normal canvas app?"
    a: "No. Microsoft states that you can't manually share a customized SharePoint form. Access follows the list: users need at least Read or Restricted View permission on the list to use it."
  - q: "Why does my custom form show old values from the previously opened item?"
    a: "Collection variables aren't reset when the form closes and persist for the whole session. Clear collections in SharePointIntegration.OnView, and look up the current record with SharePointIntegration.SelectedListItemID."
  - q: "Can I use OnStart in a customized list form?"
    a: "Avoid it for item logic. SharePointIntegration properties are only available when the form runs in SharePoint and might not be available in OnStart or OnVisible. Put logic that must run before the form appears into OnNew, OnView or OnEdit."
  - q: "Do my changes go live as soon as I save the form?"
    a: "No. Saving stores a version in Power Apps Studio. SharePoint shows the most recently published version, so you must select Publish to SharePoint and confirm before users see the change."
  - q: "Does the Validate function catch every SharePoint rule?"
    a: "No. Validate only checks what the data source reports, such as required columns, text length and number or date ranges. A save can still fail, so handle the form's OnFailure and read the Error output."
---

A Power Apps SharePoint list form breaks in production because it runs as a canvas app on top of a list that keeps enforcing its own rules. Saves fail silently, validation clashes with SharePoint column settings, and data calls slow down with real list sizes. Reliable forms keep logic light, validate in two layers and test at scale.

You open a list, select **Integrate** > **Power Apps** > **Customize forms**, and within an hour the form looks better than the default. The trouble starts after you select **Publish to SharePoint** and real users arrive. This guide covers the causes Microsoft documents and the rules I use to keep these forms stable.

## How does a Power Apps SharePoint list form actually work?

A customized list form is a canvas app with one form control, usually `SharePointForm1`, and a special **SharePointIntegration** object that connects it to the list. SharePoint raises events, and SharePointIntegration answers with formulas.

| SharePoint action | SharePointIntegration property | Default formula |
|---|---|---|
| New item | OnNew | `NewForm(SharePointForm1)` |
| Open item | OnView | `ViewForm(SharePointForm1)` |
| Edit item | OnEdit | `EditForm(SharePointForm1)` |
| Save | OnSave | `SubmitForm(SharePointForm1)` |
| Cancel | OnCancel | `ResetForm(SharePointForm1)` |

The form's default **OnSuccess** is `ResetForm(Self); RequestHide()`. That detail matters: the form should only close after a successful save. In my experience, most "nothing happens when I click save" reports come from someone changing this chain.

## Why does my Power Apps SharePoint form not save?

The usual cause is a broken save chain: logic in OnSave that hides the form, or a failure nobody sees. Microsoft's guidance is to call `RequestHide()` only in OnSuccess and to handle failed saves with **OnFailure** and the form's **Error** output.

Check these in order:

1. **OnSave** still calls `SubmitForm` on the right form. If you added several forms, set a variable in OnNew, OnView and OnEdit and submit only the one in use.
2. **RequestHide()** is not in OnSave or a button. If it runs before the save completes, the user sees the form close and assumes the item was saved.
3. **OnFailure** shows something, for example a `Notify` with `SharePointForm1.Error`. Without it, users get no clear feedback when a save is rejected.
4. **Required columns** in the list are on the form. If you hid a required column with a visibility formula, the save can still fail because the list requires a value.

My rule of thumb: never leave OnFailure empty in a production form. One line of feedback saves you most of the "it doesn't work" tickets.

## Why does validation behave differently in Power Apps and SharePoint?

Because there are two rule sets. Power Apps checks what you write in formulas, and SharePoint enforces its column settings no matter which form saved the item. When the two disagree, users get errors that look random.

The `Validate` function in [Power Fx](https://www.m365.fm/entity/power-fx/) helps here. It reads constraints the data source reports, such as required columns, text length and number or date ranges, and returns an error message before you submit. Microsoft is clear that passing Validate doesn't guarantee the save will succeed, so you still need error handling on the save itself.

Two layers work best:

- **SharePoint layer:** column types, required columns and list rules protect data integrity, including for items edited in grid view or created by flows.
- **Power Apps layer:** friendly, immediate feedback such as a red border or a message next to an end date that comes before the start date.

My recommendation: define a rule once in SharePoint if it must always hold, and repeat it in Power Apps only when users need instant feedback. Don't invent stricter rules in the form that the list doesn't know about. Those rules get bypassed by every other path into the list.

## Why is my Power Apps SharePoint list form slow in production?

Usually because of data volume and formulas that recalculate on every interaction. A form tested with ten items behaves differently when lookups and dropdowns pull from lists with thousands of rows.

Things to check:

- **Delegation.** Power Apps returns 500 records by default for queries it can't delegate. You can raise this to 10,000 under **Settings** > **General** > **Data row limit**. A lookup dropdown fed by a non-delegable filter quietly misses items beyond that limit. With SharePoint, `Not` doesn't delegate, only `=` delegates on the ID column, and `StartsWith` doesn't delegate on Choice or Lookup subfields. The [delegation guide](https://www.m365.fm/community/u/mirko-p/blog/fix-power-apps-delegation-warnings-large-dataverse-tables/) explains the warnings in detail.
- **Start logic.** Microsoft warns against imperative functions such as `Launch()` in OnNew or OnView, because they can run in the background even when the form isn't visible.
- **Heavy side work.** Sending emails, creating related items or starting approvals belongs in a [Power Automate](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/) flow, not in a chain of formulas in the form.
- **Measurement.** Use Monitor for canvas apps to see which calls take time. More general tuning steps are in [fixing slow canvas apps](https://www.m365.fm/community/u/mirko-p/blog/fix-slow-power-apps-canvas-app-lag-and-memory/).

A testing tip from Microsoft: set the Data row limit to 1 while building. Any formula that depends on local filtering then breaks immediately instead of in month three.

## When should you keep the default SharePoint form instead?

Keep the default form when your only goal is a nicer look. Customize when the process needs cascading lookups, multi-step logic or defaults that SharePoint can't express.

| Need | Default SharePoint form | Power Apps custom form |
|---|---|---|
| Reorder or hide a few fields | Good enough | Overkill |
| Show or hide fields based on another column | Conditional formulas (not all column types) | Good fit |
| Cascading dropdowns from a lookup list | Not possible | Good fit |
| Zero maintenance after column changes | Yes | No, retest after every change |
| Data integrity rules | Column settings | Column settings plus form logic |

My recommendation: if you can't name a business rule the default form can't handle, don't customize. A stable plain form beats a polished one that needs care every month.

## How do you roll out a custom list form safely?

Test on a copy of the list filled with production-sized data first, and give a pilot group access to that copy before you publish on the real list. Also remember the access rules: users need at least Read or Restricted View on the list, item-level permissions alone don't give access, and you can't share a customized form manually like a standalone app.

Before rollout, run through new, view and edit on every client your users actually use, edit an existing item that has partly empty fields, and try to save with a required field left blank. Document complex formulas with a short comment so the next person can change them without fear. Collections persist for the whole session, so clear them in OnView to avoid showing data from the previous item.

## Sources

- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/sharepoint-form-integration
- https://learn.microsoft.com/en-us/sharepoint/dev/business-apps/power-apps/get-started/create-your-first-custom-form
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/customize-list-form
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-sharepoint-online
- https://learn.microsoft.com/en-us/power-platform/power-fx/reference/function-validate
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/performance-tips
- https://learn.microsoft.com/en-us/sharepoint/dev/declarative-customization/list-form-conditional-show-hide
