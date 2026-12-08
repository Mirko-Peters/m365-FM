---
title: "How to Use Microsoft Lists Instead of a Shared Spreadsheet"
summary: "How to use Microsoft Lists: create a list from a template, Excel or CSV, pick typed columns, share it in Teams, and know when Excel is still the better tool."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [microsoft-lists, sharepoint, teams, excel, sharepoint-list-view-threshold]
video: 7CBdlFGbfas
video_title: "Microsoft Lists Tutorial: Stop Using Messy Spreadsheets"
video_date: 2026-12-01
keypoints:
  - "A Microsoft list is a collection of data that you share with your team and with people you give access to, stored on a SharePoint site or in My lists."
  - "You can start a list as a blank list, from an existing list, from Excel, from a CSV file or from one of eight ready-made templates."
  - "Creating a list from Excel needs the data formatted as a table, and the table can have up to 5,000 rows."
  - "Typed columns such as Choice, Person or Group, Date and time and Currency keep data consistent in a way free spreadsheet cells cannot."
  - "A list can hold up to 30 million items, but views that touch more than 5,000 items at once fail, and SharePoint Online does not let you raise that threshold."
  - "My rule of thumb: several people updating the same structured records means a list. One person analyzing numbers means Excel."
faq:
  - q: "Is Microsoft Lists the same as a SharePoint list?"
    a: "Yes, underneath. Microsoft Support lists the Lists app, SharePoint and Teams as places to create a list, and lists on a site appear under Settings > Site contents. The Lists app is a friendlier front door to the same SharePoint list technology, which is why sharing and permissions behave like SharePoint."
  - q: "Can I create a personal list that only I can see?"
    a: "Yes. When you create a list in the Lists app you can save it to My lists instead of a SharePoint site. Keep in mind that Teams can only pin lists stored on a SharePoint site, so personal lists cannot be added as a channel tab."
  - q: "What happens to my Excel file when I turn it into a list?"
    a: "The list gets its own copy of the data, and the original file stays separate. Microsoft Support notes that an uploaded Excel or CSV file is saved to the site's Site Assets library, so other people with access to the site can see the original data. Remove sensitive columns before you upload."
  - q: "Can guests create lists in Teams?"
    a: "No. According to Microsoft Support, guests cannot create lists in Teams. Team members on mobile devices can view and edit lists but cannot create or add them, so set up the tab from the desktop or web app."
  - q: "Can I change a column type after I created the list?"
    a: "Sometimes. Microsoft Support says you can switch some existing columns to a different type, depending on the data already stored, and warns that a change can corrupt that data. Single line of text to Multiple lines of text is safe. Get the type right early: a date stored as text loses sorting and calendar views, and changing the Status choices in the Issue tracker template removes its custom formatting."
---

To use Microsoft Lists, create a list in the Lists app, in SharePoint or in a Teams channel, start from a template or your existing Excel table, and give every column a type. The result is one shared, structured tracker stored in SharePoint that the whole team edits live, instead of four copies of a spreadsheet with different numbers.

Microsoft Lists is not a spreadsheet replacement for every job. It is a shared tracker with structure, and it works best when several people update the same records. This guide covers how to start, which column types matter, where the list should live and the limits that catch beginners.

## What is Microsoft Lists?

Microsoft Lists is the Microsoft 365 app for creating and working with SharePoint lists. Microsoft Support defines a list as "a collection of data that you can share with your team members and people whom you've provided access to."

Every list is stored either on a SharePoint site or in your personal **My lists**. That has two practical effects: permissions work the way they do in SharePoint, and item versions let you track how an item changed over time. The built-in templates show typical uses: issue tracking, asset management, employee onboarding, event itineraries and travel requests.

## How do you create your first list?

1. Open the Lists app from the app launcher and select **+New list**, or on a SharePoint site select **+ New** > **List**.
2. Pick one of five starting points (see the table below).
3. Give the list a name, choose where to save it (a SharePoint site for team lists, **My lists** for personal ones) and select **Create**.
4. Check the columns and their types before anyone starts entering data.

| Starting point | What you get | Best for |
|---|---|---|
| Blank list | An empty list you build column by column | You know exactly which fields you need |
| Template | Prebuilt columns, formatting and sometimes rules | First list, common scenarios |
| From Excel | Columns and rows from an Excel table | Moving an existing tracker |
| From CSV | Columns and rows, with a type picker per column | Data exported from another system |
| From existing list | Columns of another list, no data | Repeating a proven structure |

Microsoft Support describes eight templates: Asset manager, Content scheduler, Employee onboarding, Event itinerary, Issue tracker, Recruitment tracker, Travel requests and Work tracker. The Issue tracker shows the idea well. It comes with Priority and Status as choice columns, an Assigned to person column, attachments, a lookup to related issues and two prebuilt rules that email the assigned person.

**My recommendation:** start with the closest template, rename it and delete the columns you do not need. You get working formatting and rules for free, and you learn the column types by looking at a finished example.

## How do you turn an Excel spreadsheet into a list?

The data must be formatted as an Excel table (**Home** > **Format as Table**), and the table can have up to 5,000 rows. Then:

1. Choose **From Excel** as the starting point.
2. Upload the file or pick one from OneDrive.
3. Select the table and the columns to include, then select **Next**.
4. Enter a name, choose a location under **Save to** and select **Create**.

List columns are derived from the type of data in each spreadsheet column, so a clean date column usually arrives as a date column. After the import, check every column in List settings. If you need to set types before the list is created, the CSV route offers a dropdown for each column on the Customize screen.

Two details people miss: the uploaded file is saved to the site's Site Assets library, where others with site access can see it, and creating a list from Excel is not available in GCC High and DoD environments.

## Which column types should you use?

Pick the column type for how people will filter and report later, not for what is fastest to type today. Modern lists offer Single line of text, Multiple lines of text, Location, Number, Yes/No, Person or Group, Date and time, Choice, Hyperlink, Currency, Image and Managed Metadata. Lookup and Calculated columns are also available; Microsoft documents them in the classic column list.

- **Choice** gives a dropdown, so "In progress" is never spelled six ways.
- **Person or Group** links to a real user, which rules and filters such as "assigned to me" depend on.
- **Date and time** enables sorting by deadline and calendar views.
- **Lookup** takes its values from another list, for example tasks pointing to a project list.

To add one, select **+ Add column** to the right of the last column, choose the type, name it and select **Save**.

**My rule of thumb:** any column you will ever filter on should be a Choice, Person, Date or Number column, never free text.

## Where should a Microsoft list live: Lists app, SharePoint or Teams?

Put team lists on the team's SharePoint site and add them to Teams as a tab. That way there is one list, opened through different doors.

In a Teams channel, select **Add a tab** (+), choose **Lists** and either create a list or select **Add an existing list**. Microsoft documents some limits: only lists stored in SharePoint can be pinned (personal lists are not supported), adding a list from another team does not grant your members access, and custom SharePoint views do not carry over to the tab.

Views decide what each person sees. You can create personal views only you see, or public views for everyone if you have permission, shown as List, Calendar or Gallery. For formatting, rules and view tips, see [Microsoft Lists tips: views, formatting, rules and limits](https://www.m365.fm/community/u/mirko-p/blog/microsoft-lists-tips-views-rules-and-limits/). When a rule is not enough, [Power Automate](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-power-automate/) takes over from the list's **Automate** menu.

## What are the Microsoft Lists limits beginners hit?

The limit that matters day to day is the [list view threshold](https://www.m365.fm/entity/sharepoint-list-view-threshold/) of 5,000 items, not the 30 million items a list can store.

| Limit | Value | What it means for a new list |
|---|---|---|
| Items per list | 30 million | Storage is rarely the problem |
| List view threshold | 5,000 items | Views touching more items at once show errors; not changeable in SharePoint Online |
| Size warning | 3,000 items | List Settings can warn you so you can plan |

The fix is to plan before the list grows: index the columns you filter on and build filtered views that return fewer than 5,000 items. The details are in [large libraries and the list view threshold](https://www.m365.fm/community/u/mirko-p/blog/large-libraries-and-the-list-view-threshold/). The other hard limits, such as lookup columns per view, unique permissions and attachment size, are collected in the Microsoft Lists tips article linked above.

## Microsoft Lists vs. Excel: when is Excel still the better choice?

Use Excel when one person analyzes numbers, builds formulas across many rows or works with data far beyond a few thousand records. Use a list when several people update the same structured records and need to see changes live.

Most frustration with Lists comes from importing a large analysis workbook and expecting spreadsheet behavior. Keep lists focused, connect related lists with lookups instead of building one list with 40 columns, and for personal to-dos use Microsoft To Do or Planner.

## Sources

- [Microsoft Support: Create a list](https://support.microsoft.com/en-us/sharepoint/lists/data-and-lists/create-a-list)
- [Microsoft Support: What is a list in Microsoft 365?](https://support.microsoft.com/en-us/sharepoint/lists/data-and-lists/what-is-a-list-in-microsoft-365)
- [Microsoft Support: List templates in Microsoft 365](https://support.microsoft.com/en-us/sharepoint/lists/data-and-lists/list-templates-in-microsoft-365)
- [Microsoft Support: Create a list based on a spreadsheet](https://support.microsoft.com/en-us/sharepoint/lists/data-and-lists/create-a-list-based-on-a-spreadsheet)
- [Microsoft Support: List and library column types and options](https://support.microsoft.com/en-us/sharepoint/lists/data-and-lists/list-and-library-column-types-and-options)
- [Microsoft Support: Create a column in a list or library](https://support.microsoft.com/en-us/sharepoint/lists/data-and-lists/create-a-column-in-a-list-or-library)
- [Microsoft Support: Create, change, or delete a view](https://support.microsoft.com/en-us/sharepoint/lists/data-and-lists/create-change-or-delete-a-view-of-a-list-or-library)
- [Microsoft Support: Get started with Lists in Teams](https://support.microsoft.com/en-us/topic/c971e46b-b36c-491b-9c35-efeddd0297db)
- [Microsoft Support: Manage large lists and libraries](https://support.microsoft.com/en-us/office/manage-large-lists-and-libraries-b8588dae-9387-48c2-9248-c24122f07c59)
- [Microsoft Learn: SharePoint limits](https://learn.microsoft.com/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits)
