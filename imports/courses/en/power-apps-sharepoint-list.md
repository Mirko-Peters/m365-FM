# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Apps SharePoint List: App or Custom Form? (2026) (54 characters) |
| Meta description | Turn a SharePoint list into a Power App or a custom list form, step by step, and avoid the form pitfalls that only show up after rollout. (137 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharepoint-list/` |
| Main keyword | Power Apps SharePoint list |
| Search intent | How-to and decision: "How do I build a Power App on my SharePoint list, should I customize the list form instead, and what goes wrong later?" Audience: business users and first-time makers with an existing list in Microsoft Lists or SharePoint |
| Secondary keywords | create Power App from SharePoint list, customize SharePoint list form with Power Apps, Power Apps custom form not working, SharePointIntegration, Power Apps form validation, SharePoint list delegation, Microsoft Lists Power Apps, SubmitForm SharePoint |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4358 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Power Apps SharePoint list customize form". The first page holds Microsoft Learn ("Customize a form for a SharePoint list", "Understand SharePoint forms integration", "Customize a Microsoft Lists or SharePoint form by using Power Apps"), the 2017 Power Platform blog launch post, Tech Community threads, book chapters (Packt), MSSQLTips and quick-fix pages for "custom form opens blank" or "default form still opens". Titles and snippets were reviewed; the Microsoft pages were read in full.

| Page type | Strengths | Gaps |
|---|---|---|
| Microsoft Learn tutorials | exact menu paths, generated formulas, the new responsive form template | split over five pages; no "app or form?" decision; little on what breaks after rollout |
| Power Platform blog (2017) | history of the feature | outdated screens and template |
| Tech Community and quick-fix pages | real error messages and fixes | one problem each, often without sources |
| Book chapters, MSSQLTips | thorough walkthroughs | older template, behind paywalls or dated |

**Gaps this article fills:** No page in the results puts the two paths (standalone app from a list, customized list form) side by side for a beginner, explains the new responsive form template, and lists the production pitfalls in one place with fixes. This article adds a decision table, both step-by-step paths, a layered validation pattern, a production test checklist and one worked example. Where the data should live (unit 7), sharing and Dataverse security (unit 9) and flow error handling (unit 10) are only linked.

---

# Power Apps on a SharePoint List: Build an App or Customize the Form

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** You can turn a SharePoint list into a Power App in two ways. **Create an app** builds a standalone canvas app that reads and writes the list, for use on phones, in the browser and in Teams [1]. **Customize forms** replaces the list's own new, view and edit form, so people still work in the list [2][3]. Start with the list's default form, customize it only when you need logic the default cannot do, and test with real data volume before rollout.

> **Key takeaways**
> - Both paths start in the list: **Integrate** > **Power Apps** > **Create an app** or **Customize forms** [1][2].
> - A generated app "isn't the same as a customized list form hosted inside SharePoint" [1]. Pick the path by where people should work.
> - Apps and forms on lists run with Microsoft 365 licenses as long as they use standard connectors [9].
> - You cannot share a custom list form. Anyone with at least Read access to the list gets it, but people with permissions only on single items do not [2].
> - Most production problems come from three places: slow screens on large lists, rules in Power Apps that clash with list column settings, and formulas that cannot be delegated [5][6][7].
> - Never hide the form or show "saved" before the save actually succeeded [1][2].

> **About this unit:** This is unit 8 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. This unit turns a list into an app or a better form. The previous unit helps you decide [whether your data belongs in Microsoft Lists or Dataverse](https://www.m365.fm/learn/course/power-platform-foundations/dataverse-for-teams-alternatives/). The next unit explains [who sees which data](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/).

## Why lists and Power Apps fit together

Most companies already have SharePoint lists. Some are tidy. Many are old: a request list from years ago, a contacts list nobody trusts, a tracker that only works on a desktop.

The first video in this unit makes a useful point. Your SharePoint is not outdated because the data is bad. It feels outdated because the way people interact with the data is clumsy. The list can stay the back end. Power Apps adds a front end on top: big buttons, phone-friendly screens, a camera for photos, fields that appear only when they matter. Nothing has to be migrated.

The second video is the reality check. A custom form looks great in preview, then breaks when real users and real data arrive. It walks through slow loading, validation that clashes with SharePoint column settings and layout problems on phones, and it asks a fair question: is the custom form worth it at all?

This article follows the same order: first the two ways to build, then the decision, then the pitfalls and how to avoid them.

**One correction to the first video.** It says SharePoint 2013 workflows were turned off for new tenants on April 6, 2024. Microsoft's date is **April 2, 2024** for new tenants, and they were fully retired from existing tenants on **April 2, 2026** [10]. Microsoft recommends moving to Power Automate [10]. If an old approval workflow still sits on your list, it no longer runs. Our [retirement article](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-2013-workflows-retirement/) has the details.

## Two paths: a standalone app or a custom list form

When you open a list and select **Integrate** > **Power Apps**, you see the options **Create an app**, **See all apps** and **Customize forms** [3]. The first and the last lead to very different results.

| | Create an app | Customize forms |
|---|---|---|
| What you get | A standalone canvas app with its own screens [1] | A replacement for the list's new, view and edit form [2] |
| Where people use it | Power Apps in the browser, the Power Apps mobile app, Teams | Inside the list in Microsoft Lists or SharePoint |
| How people get access | You share the app, and they need access to the list | Automatic for everyone with at least Read access to the list [2] |
| Typical use | Field work on a phone, a simple front end for a messy list, a guided process | Conditional fields, defaults, a better layout on the list form |
| Main risk | Delegation on large lists [1][6] | Clashes with list settings, saves that look successful but are not [2] |
| Template (December 2026) | Responsive template with grid and list views and separate create and edit screens, where enabled [1] | Responsive "Flexible" canvas template for new forms, where enabled [2] |

A quick rule: if people should keep working **in the list**, customize the form. If they should work **somewhere else**, often on a phone, build an app.

Both can exist side by side. The list keeps the data, and the app and the form are two doors into it.

## Before you start: prepare the list

A Power App is only as good as the list under it. Ten minutes of preparation saves hours of formulas later.

1. **Use the right column types.** Use Choice for status, Date for dates, Person for people and Yes/No for flags. Power Apps maps each SharePoint type to its own data type, and Choice, Lookup and Person become "complex" types with subfields [5].
2. **Replace free-text status columns.** A gallery that filters `Status.Value = "Open"` on a Choice column can be delegated to SharePoint [5]. A filter on messy free text often cannot be made reliable.
3. **Decide what is required at the source.** Set required columns in the list, not only in the app. The list's own rules apply however a row is saved, and Power Apps reads them [8].
4. **Check the size.** Lists can hold up to 30 million rows [11]. Your app can only work with all of them through delegable formulas (more below) [6].
5. **Check who has access.** Only people with access to the list can use an app or form built on it [2].

If the list holds sensitive data that only some people may see, stop here and revisit unit 7. Lists are not the right store for row-level secrets.

## Path 1: create an app from the list

### Two ways to start

**From the list:** open the list in SharePoint or Microsoft Lists (SharePoint takes you to Lists), then select **Integrate** > **Power Apps** > **Create an app** [1].

**From Power Apps:** sign in at make.powerapps.com, select **Start with data**, choose **SharePoint**, enter the site URL and select **Connect**, then pick the list and select **Create app** [1].

Either way, Power Apps Studio opens with a generated app that is already connected to the list. When you add or edit records in the app, the list updates [1].

### What the generated app looks like

The layout depends on the template available in your environment [1]:

- **Responsive single-screen template:** browsing and editing on one screen.
- **Updated modern-controls template:** a records screen with a grid view and a list view, plus separate screens to create and edit records.

In the updated template, the save button calls `SubmitForm`. On success the form resets, shows a notification and goes back. On failure it shows an error notification [1]. Keep those formulas unless you replace them on purpose [1].

One detail matters for beginners. In the updated template, grid view filters a generated collection, while list view filters the data source directly. Microsoft warns that "generated counts and collection-backed results don't guarantee that every record in a large list is loaded" [1]. On a small list you will not notice. On a large one, the two views can show different results.

### Make it yours in an hour

1. **Rename the screens and controls** you will touch in formulas. Generated names vary, so always use the names in your app [1].
2. **Pick the fields.** Select the form and use **Edit fields** to add, remove and reorder fields [4].
3. **Fix the main filter.** Use filters SharePoint can delegate: `=` on most columns, `StartsWith` on text, ranges on numbers and dates [5].
4. **Add a clear error label.** Set a label's **Text** to the form's **Error** property so users see why a save failed [7].
5. **Run Microsoft's check before sharing** [1]:
   - preview grid and list views at narrow and wide widths
   - apply a filter and compare both views
   - create a test record and confirm it in the list
   - edit it and confirm the change in the list
   - test a required field and a failed save
6. **Save, publish and share.** Then [add it to Teams](https://www.m365.fm/learn/course/power-platform-foundations/dataverse-for-teams-alternatives/) if the team works there.

Microsoft's advice for step 5 is worth repeating: "Don't treat a notification alone as proof that a data operation succeeded" [1]. Open the list and look.

## Path 2: customize the list form

### Steps

1. Open your list in SharePoint or Microsoft Lists.
2. Select **Integrate** > **Power Apps** > **Customize forms** [2].
3. Power Apps Studio opens with your form. If a welcome dialog appears, select **Skip** [3].
4. In the tree view, expand the containers and select the form control, named **SharePointForm1** in the new template [2].
5. Use **Edit fields** to choose and order the fields. Keep the form's **DataSource** bound to your list [2].
6. Change the title and description text if you like. Keep the containers' responsive sizing and the generated **SharePointIntegration** actions [2].
7. Save (**Ctrl+S** works), then select **Publish to SharePoint** and confirm [3]. The form people see is always the most recently published version [3].
8. In the list, test creating, viewing, editing, saving and canceling an item [2].

### The new responsive template

New forms can use a responsive template on a **Flexible** canvas where Microsoft has enabled it for new form creation [2]. The old template used a phone-sized, single-column canvas. Existing custom forms keep their layout and are not converted automatically [2].

The new form changes its column count with the app width: one column below 640, two from 640 to under 900, three from 900 up [2]. Microsoft notes that these breakpoints "don't guarantee how many columns fit inside every SharePoint panel", so check the form in the list itself, not only in Studio [2]. Replacing the generated position and width formulas with fixed numbers can stop fields from reflowing [2].

This also answers part of the second video's complaint about phone layouts. The new template adapts better. Forms built with the old template still need testing on phones.

### The SharePointIntegration control in plain words

A custom form has an invisible helper called **SharePointIntegration**. It tells your form what the user just did in the list [2]:

| When the user... | Property | Generated formula |
|---|---|---|
| opens New | **OnNew** | `NewForm(SharePointForm1)` |
| opens an item | **OnView** | `ViewForm(SharePointForm1)` |
| selects Edit | **OnEdit** | `EditForm(SharePointForm1)` |
| selects Save | **OnSave** | `SubmitForm(SharePointForm1)` |
| selects Cancel | **OnCancel** | `ResetForm(SharePointForm1)` |

Leave these in place. Add your own logic next to them, not instead of them.

After a successful save, the form's **OnSuccess** runs `ResetForm(Self); RequestHide()`. `RequestHide()` closes the form panel and only works in SharePoint forms [2][12]. Keep it in **OnSuccess**, so the form only closes after the save really worked [2].

### Example: a read-only field and a conditional field

Microsoft's tutorial shows two everyday changes [3]:

- **Make a field read-only.** Select its data card, unlock it (**Advanced** > **Unlock to manage properties**), and set **DisplayMode** to `DisplayMode.View`.
- **Show a field only sometimes.** Unlock the card and set **Visible** to a condition, for example `If(SharePointIntegration.Selected.Owner.DisplayName = "Nestor Wilke", false, true)`.

The same pattern works for real cases: show the "Flight details" card only when the request type is Travel, or the "Device model" card only when it is Hardware.

### Who can use the custom form

"You can't manually share a SharePoint form customized with Power Apps" [2]. Anyone with at least Read or Restricted View access to the list gets the form automatically. People who only have permissions on specific items do **not** get the custom form [2]. If your list uses item-level permissions, test with such a user before rollout.

### Going back to the default form

If a custom form causes more trouble than it solves, switch back: in the list, select **Settings** (gear icon) > **List settings**, under **General settings** select **Form settings**, choose **Use the default SharePoint form** and select **OK**. The same page offers **Delete custom form** once you are sure you will not need it. Try this on a test list first so you know where it is before you need it.

## Native form or Power Apps form?

The second video's strongest advice is easy to forget: **cosmetic changes are the weakest reason to customize a form.** A default list form opens fast, follows the list's rules and works on every device without maintenance. A Power Apps form gives you control, and with it a piece of software that someone must keep working.

| Need | Default list form | Power Apps form |
|---|---|---|
| Fields in a different order, some hidden | often enough | possible, but rarely worth it alone |
| Fields that appear only for some answers | no | yes [3] |
| Defaults such as "requester = me" | limited | yes |
| Read-only fields in some situations | no | yes [3] |
| Data from another source, such as a user photo | no | yes [3] |
| Zero maintenance | yes | no |

Customize when the form must carry **business logic** the default cannot. Keep the default when you only want it to look nicer. A stable "good enough" form beats a clever one that breaks every quarter.

## Pitfalls that only show up after rollout

### 1. Slow forms on large lists

In preview you work with ten rows. In production a list has thousands, and every dropdown that reads another list and every visibility formula adds work. The video describes a form that loaded in under two seconds in testing and over fifteen seconds for a department with a thousand existing requests. Users then click Save twice and create duplicates.

**Fixes:** fewer controls per screen; dropdowns fed from small lists; heavy work (emails, creating related items, approvals) moved into a Power Automate flow that runs after the save; and testing with production-sized data.

### 2. Validation that clashes with the list

Power Apps does not switch off SharePoint's own rules. If a column is required in the list, SharePoint still requires it, even if you hid the field in your form. The result is a failed save with a message the user does not understand.

`SubmitForm` checks required fields and value constraints before it saves, and if anything fails, the form's **Error** and **ErrorKind** are set and **OnFailure** runs [8]. Microsoft's **Validate** function reads the same rules from the data source, such as whether a column is required, maximum text length and allowed number or date ranges [13]. But it can only check what the source tells it. "Even if Validate doesn't find a problem, applying the data change may still fail" [13].

**Fix: layered validation.** Put each rule in the right layer:

| Layer | What goes here | Why |
|---|---|---|
| List columns | required, column type, allowed choices | applies however a row is saved |
| Power Apps form | instant hints: "end date must be after start date", a disabled Save button until required fields are filled | fast feedback for the user |
| Error label and OnFailure | show `SharePointForm1.Error`, keep the form open | the user can fix the problem [7] |
| Power Automate | checks after the save, notifications | keeps the form light |

A simple form-level check for dates, placed on the Save button's **DisplayMode**:

```
If(
    IsBlank(DataCardValueStart.SelectedDate) || IsBlank(DataCardValueEnd.SelectedDate)
      || DataCardValueEnd.SelectedDate < DataCardValueStart.SelectedDate,
    DisplayMode.Disabled,
    DisplayMode.Edit
)
```

Replace the control names with the ones in your form. For a custom list form, there is no Save button of your own; the list's **Save** runs **OnSave**. Put the same condition in **OnSave** with `If(condition, Notify("End date must be after start date", NotificationType.Error), SubmitForm(SharePointForm1))`.

### 3. A form that closes before the save worked

If you call `RequestHide()` right after `SubmitForm`, the form disappears even when the save failed. Microsoft is explicit: keep `RequestHide()` in **OnSuccess**, and use **OnFailure** and the form's **Error** output for failed saves. "Don't hide the form as though the record was saved" [2].

### 4. Logic in the wrong event

**SharePointIntegration** values are only available when the form runs in SharePoint, and they might not be available in **OnStart** or **OnVisible** [2]. Put logic that must run before the form shows in **OnNew**, **OnView** or **OnEdit** [2].

### 5. Stale data and leftover collections

If a variable built from **SharePointIntegration.Selected** shows old values, look the record up by **SelectedListItemID** in **OnView** [2]:

```
ViewForm(SharePointForm1);
Set(selectedItem, LookUp('Requests', ID = SharePointIntegration.SelectedListItemID))
```

Collections are not cleared when the form closes; they last for the whole session. Clear them in **OnView** if needed [2].

### 6. Actions that fire in the background

Do not put functions like `Launch()` in **OnNew** or **OnView**. These events can run even when the form is not visible [2].

### 7. Filters that miss records in an app

This one hits standalone apps more than forms. When a formula cannot be delegated, Power Apps works on the first 500 rows only, up to 10,000 if you raise the limit [6]. SharePoint-specific rules [5]:

- `Not` never delegates.
- On the ID column, only `=` delegates, so `ID > 100` does not.
- `IsBlank` on text does not delegate; `Column = Blank()` does, with a small difference for empty strings.
- `Sort` on Choice, Lookup or Person columns does not delegate.
- In Person columns, only Email and DisplayName delegate.
- `StartsWith` does not delegate on Choice or Lookup subfields.

Power Apps marks non-delegable formulas with a blue underline when the data exceeds 500 records [6]. Treat every one as a bug on a list that will grow. Our post on [the 5,000-item limit and list architecture](https://www.m365.fm/community/u/mirko-p/blog/conquering-the-5000-item-limit-sharepoint-list-architecture-that-scales/) covers the list side.

### 8. Moving forms between sites or environments

There is currently no automated way in Power Apps to copy a custom form from one environment to another; you can copy it manually [2]. Plan the form in the environment where it will live. Microsoft publishes a white paper on moving SharePoint custom forms [2].

### 9. Formulas nobody understands next year

The video's last tip is the cheapest: document your formulas. A one-line comment above a complex formula (`// Hide travel section unless request type is Travel`) saves the next maker an afternoon. Keep a short change log in the list or the app description.

## A production test checklist

Run this before you announce any app or custom form on a list:

- [ ] Test with at least as many rows as production will have in a year, not with ten sample items
- [ ] No blue delegation underlines in the app checker [6]
- [ ] Every required list column is either in the form or has a default
- [ ] A failed save shows a clear message and keeps the form open [2][7]
- [ ] A successful save is confirmed by opening the item in the list [1]
- [ ] Tested on a phone, in the browser and in Teams if used there
- [ ] Tested with a user who has only Read access, and one with item-level permissions [2]
- [ ] Heavy logic moved to a flow; old SharePoint 2013 workflows replaced [10]
- [ ] Complex formulas have a comment
- [ ] Rollout in phases: one pilot group first, then everyone

## Worked example: an IT device request list

**The situation.** An IT team of four handles laptop and phone requests for 300 employees. Requests arrive by email. The team already has a SharePoint list with columns typed in by hand. About 1,200 requests a year.

**Step 1: fix the list.** Status becomes a Choice column (New, Approved, Ordered, Delivered, Rejected). Device type becomes a Choice column. Requester becomes a Person column. Request date becomes Date. Required at the list level: Device type and Requester.

**Step 2: choose the path.** Employees should request a device without learning the list. IT staff work in the list all day. So both doors make sense:

- **Custom list form** for IT staff: the "Device model" and "Asset tag" cards appear only when Status is Ordered or Delivered, using the **Visible** pattern from Microsoft's tutorial [3]. "Request date" is read-only [3].
- **Standalone app** for employees, created with **Create an app** [1] and added to Teams. It shows only the employee's own requests with `Filter(Requests, Requester.Email = User().Email)`. Equality on the Person column's Email subfield delegates to SharePoint [5].

**Step 3: validation.** The list enforces Device type and Requester. The app disables Submit until a device type is chosen. A label shows the form's **Error** [7]. A Power Automate flow sends the approval to the employee's manager after the save, instead of the app doing it.

**Step 4: test.** IT copies 1,500 old requests into a test list, runs the checklist above and finds one problem: a "Show open requests" toggle used `Not(Status.Value = "Delivered")`. `Not` does not delegate [5], so the toggle would silently stop working after 500 rows. They replace it with a filter on the open statuses.

**Cost.** No premium licenses. The SharePoint list, the app and the form stay on standard connectors under Microsoft 365 licenses [9].

## Limits and licensing (as of December 2026)

- **Licenses:** apps and custom forms that use SharePoint and other standard connectors run under Microsoft 365 licenses. Premium, on-premises and custom connectors need a standalone Power Apps or Power Automate license [9].
- **List size:** up to 30 million rows; Microsoft notes considerations above 100,000 [11].
- **Delegation:** non-delegable formulas work on the first 500 rows, up to 10,000 [6].
- **Custom forms:** cannot be shared manually; access follows list permissions; no automated copy between environments [2].
- **Templates:** the responsive app and form templates apply where they are enabled in your environment; older forms keep their layout [1][2].
- **SharePoint 2013 workflows:** retired from all tenants since April 2, 2026 [10].

## FAQ

### How do I create a Power App from a SharePoint list?

Open the list, then select **Integrate** > **Power Apps** > **Create an app**. Or start at make.powerapps.com with **Start with data** > **SharePoint**, pick the site and the list, then select **Create app** [1].

### What is the difference between a Power Apps custom form and an app?

A custom form replaces the list's own form, so people stay in the list. An app is a separate canvas app that people open in Power Apps, on their phone or in Teams. Microsoft notes that a generated app "isn't the same as a customized list form hosted inside SharePoint" [1].

### Do I need a premium license for Power Apps on a SharePoint list?

No, as long as the app or form only uses standard connectors such as SharePoint. Premium, on-premises and custom connectors need a standalone license [9].

### Why does my Power Apps form on a SharePoint list not save?

Common causes are a required list column that is hidden in the form, a value that breaks a column rule, or a lost connection. Show the form's **Error** property in a label to see the reason [7][8].

### Why do some users not see my custom SharePoint form?

Access follows the list. Users need at least Read or Restricted View access to the list. Users who only have permissions on specific items do not get the custom form [2].

### Why does my gallery not show all SharePoint list items?

The filter is probably not delegable, so Power Apps only checks the first 500 rows by default. Common causes on SharePoint are `Not`, `ID >` comparisons, `IsBlank` on text and sorting by Choice, Lookup or Person columns [5][6].

### Should I customize the SharePoint form or keep the default?

Keep the default if you only want a different look. Customize when you need logic the default form cannot do, such as conditional fields, defaults or read-only fields in some situations [3].

## Conclusion and next steps

A SharePoint list makes a solid back end for small business apps, and Power Apps gives it a front end people enjoy using. Choose the door by where people work: a custom form when they stay in the list, an app when they work elsewhere. Then build for production, not for the demo: prepare the list's columns, put rules in the right layer, let flows do heavy work, keep every filter delegable and test with real volume.

The custom form is the riskier of the two. Use it for logic, not for looks.

**Your next steps:**

1. Pick one list your team uses and fix its column types first.
2. Create an app from it with **Integrate** > **Power Apps** > **Create an app** and run Microsoft's check before sharing.
3. Only if you need conditional logic in the list itself, customize the form and work through the production checklist.
4. Continue with [unit 9: who sees which data](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-sharing-permissions/), and when you add flows, [unit 10: flows that keep working](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-flows-stop-working/).
5. Track your progress on the [Power Platform Foundations course page](https://www.m365.fm/learn/course/power-platform-foundations/). For the basics of formulas, revisit [unit 2](https://www.m365.fm/learn/course/power-platform-foundations/power-automate-for-beginners/); for app types, [unit 3](https://www.m365.fm/learn/course/power-platform-foundations/power-apps-types-explained/).

Related reading on m365.fm: [Turn SharePoint lists into apps and dashboards with Copilot](https://www.m365.fm/community/u/mirko-p/blog/turn-sharepoint-lists-into-apps-and-dashboards-with-copilot/) · [Microsoft Lists tips: views, rules and limits](https://www.m365.fm/community/u/mirko-p/blog/microsoft-lists-tips-views-rules-and-limits/) · Glossary: [Power Apps](https://www.m365.fm/entity/power-apps/), [Microsoft Lists](https://www.m365.fm/entity/microsoft-lists/), [canvas app](https://www.m365.fm/entity/canvas-app/), [Delegation in Power Apps](https://www.m365.fm/entity/power-apps-delegation/), [SharePoint 2013 workflows](https://www.m365.fm/entity/sharepoint-2013-workflows/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as given in the page metadata. Most Microsoft Learn pages were read from Microsoft's published documentation source because the session proxy blocked direct page loads.

1. Create a canvas app with data from a list (last updated November 2, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/app-from-sharepoint (S)
2. Understand SharePoint forms integration (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/sharepoint-form-integration (S)
3. Customize a form for a SharePoint list. Microsoft Learn (SharePoint developer documentation). https://learn.microsoft.com/sharepoint/dev/business-apps/power-apps/get-started/create-your-first-custom-form (S)
4. Customize a Microsoft Lists or SharePoint form by using Power Apps (overview). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/customize-list-form (S)
5. Connect to SharePoint from a canvas app: data type mappings and delegable functions (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/connections/connection-sharepoint-online (S)
6. Understand delegation in a canvas app (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/delegation-overview (S)
7. Understand canvas app forms (last updated April 23, 2026). Microsoft Learn. https://learn.microsoft.com/power-apps/maker/canvas-apps/working-with-forms (S)
8. EditForm, NewForm, SubmitForm, ResetForm and ViewForm functions. Microsoft Learn. https://learn.microsoft.com/power-platform/power-fx/reference/function-form (S)
9. Power Platform licensing FAQs (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/powerapps-flow-licensing-faq (S)
10. SharePoint 2013 workflow retirement. Microsoft Support. https://support.microsoft.com/office/sharepoint-2013-workflow-retirement-4613d9cf-69aa-40f7-b6bf-6e7831c9691e (S)
11. Comparing Microsoft Lists, Dataverse for Teams, and Dataverse. Microsoft Learn. https://learn.microsoft.com/power-apps/teams/compare-data-sources (S)
12. RequestHide function. Microsoft Learn. https://learn.microsoft.com/power-platform/power-fx/reference/function-requesthide (S)
13. Validate function. Microsoft Learn. https://learn.microsoft.com/power-platform/power-fx/reference/function-validate (S)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 8 "Apps on SharePoint lists". Videos: PQDkCxtVd1c "Turn Your SharePoint Lists into Powerful Apps with No Code" (German transcript read) and NBabIPTUeu8 "Power Apps Forms for SharePoint: Why Custom List Forms Break in Production" (German transcript and English summary read).
- Video notes: PQDkCxtVd1c gives April 6, 2024 for new tenants and, in one place, April 6, 2026 for the full retirement; corrected in the text to April 2, 2024 and April 2, 2026 per [10]. NBabIPTUeu8 predates the responsive form template described in [2] (page updated November 3, 2026); its phone layout complaints apply mainly to the old template, noted in the text. Its claim that Power Apps "does not optimize anything" is opinion and not repeated. The 2-second vs 15-second example is from the video and labeled as such.
- Boundary: data store decision in unit 7, sharing and Dataverse security in unit 9, flow error handling in unit 10, Power Fx basics in unit 2, app types in unit 3. Sister course Power Platform Advanced unit 6 covers SharePoint delegation in more depth (not linked, not live yet).
- Not verified on an opened Microsoft page (WebFetch budget exhausted twice in this session): the path back to the default form ("list's form settings", including deleting the custom form). Written without exact menu labels. Re-check against https://learn.microsoft.com/power-apps/maker/canvas-apps/customize-list-form or the SharePoint support documentation and add exact labels.
- Our recommendations without a Microsoft source: decision table "app or form", "cosmetic changes are the weakest reason" (from the video), layered validation table, test checklist, the date-check formula and the OnSave pattern (standard Power Fx, test in a tenant), the worked example (illustrative).
- [4] (opened via WebFetch): last updated shown as January 13, 2026, metadata says 2026-10-13; it is an overview that links to [2] and [3]. [3] has metadata date June 17, 2020 but is still the linked tutorial.
- Volatile, recheck: responsive templates "where enabled" [1][2], licensing [9].

## Review log

### Round 1: draft 2026-12-04

- Draft written from 13 Microsoft sources opened today, the German transcripts of PQDkCxtVd1c and NBabIPTUeu8, and the English summary of NBabIPTUeu8.
- Internal links checked in repo data: course page (3x), units 2, 3, 7, 9, 10; blog posts `sharepoint-2013-workflows-retirement`, `conquering-the-5000-item-limit-sharepoint-list-architecture-that-scales`, `turn-sharepoint-lists-into-apps-and-dashboards-with-copilot`, `microsoft-lists-tips-views-rules-and-limits` (in `data/sidebar_related.json`); entities `power-apps`, `microsoft-lists`, `canvas-app`, `power-apps-delegation`, `sharepoint-2013-workflows`, `mirko-peters` (in `data/entities.json`).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,338.

### Round A: fact check 2026-12-04

- WebFetch budget was used up; Learn pages re-read from Microsoft's published Markdown sources on raw.githubusercontent.com (MicrosoftDocs/powerapps-docs, SharePoint/sp-dev-docs). support.microsoft.com is blocked by the proxy.
- Re-verified quotes and facts against [1] (generated app vs custom form, notification warning, grid vs list view caveat, Start with data steps), [2] (ms.date November 3, 2026: sharing rule incl. Restricted View, 640/900 breakpoints, Flexible template, RequestHide in OnSuccess, OnStart caveat, Launch caveat, no automated copy between environments), [9] (standard connectors under Microsoft 365), [11] (30M rows, considerations above 100k). No corrections needed.
- Open issue "reset custom form" menu labels: [4]'s Markdown source is not in the public repo and WebFetch was exhausted, so the text stays without exact labels. Open issue: [10] (support.microsoft.com) could not be reopened; SharePoint 2013 workflow dates kept as drafted.

### Round B: critic/SEO/expert 2026-12-04

- Short answer (four sentences) answers the how-to and the app-or-form decision before the first H2.
- Resolved the open "back to default form" issue with exact labels (List settings > Form settings > Use the default SharePoint form, Delete custom form). The labels are standard SharePoint UI but could not be re-read on a Microsoft page (fetch budget used up); no source number attached. Re-check against [4] when possible.
- Fixed meta character counts (title 54, description 137) and filled the "Actual" word count. Course page linked 2x; prev unit 7 and next unit 9 correct; 7 FAQ items.
- Open issue (unchanged): [10] SharePoint 2013 workflow dates not reopened (support.microsoft.com blocked).
- Word count (`wc -w`, H1 to end of conclusion): 4358.
- No exam codes, no em dashes, no YouTube links.
