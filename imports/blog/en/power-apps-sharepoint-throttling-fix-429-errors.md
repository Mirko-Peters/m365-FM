---
title: "Power Apps SharePoint Throttling: How to Fix 429 Errors"
summary: "Power Apps SharePoint throttling starts at 600 connector calls per connection per minute. Find the 429 errors in Live monitor and cut the calls behind them."
status: approved
publish: true
author: mirko-p
date: 2026-12-31
render: v2
topics: [power-apps, sharepoint, microsoft-lists, canvas-app, power-apps-delegation, sharepoint-list-view-threshold]
video: 81B36CxBNFI
video_title: "Stop Using SharePoint as a Database for Power Apps"
video_date: 2026-12-30
keypoints:
  - "The SharePoint connector allows 600 API calls per connection in 60 seconds, plus 1,000 MB of data transfer per connection per minute."
  - "SharePoint Online separately limits each user to 3,000 requests in 5 minutes, counted across all applications acting for that user."
  - "With the default sign-in, SharePoint connections aren't shareable. Every app user creates their own connection, so the 600-call quota isn't one shared pool."
  - "HTTP 429 means too many requests in a time window. Failed retries still count toward SharePoint's usage limits, so wait for Retry-After."
  - "A LookUp inside a gallery can trigger the N+1 problem: one query for the list plus extra queries for every row displayed."
  - "Moving to Dataverse doesn't remove throttling. Its default is 6,000 requests per user in five minutes per web server."
faq:
  - q: "Can Microsoft raise the SharePoint throttling limit for my app?"
    a: "Not for free, as far as Microsoft documents it. Its paid service prioritization raises resource limits for apps registered on Microsoft Graph metered APIs. The documentation doesn't mention the 600-call connector limit or Power Apps, so plan on reducing requests instead."
  - q: "Do more Microsoft 365 licenses give Power Apps users a higher limit?"
    a: "Not for the two limits that matter most here. The 600 calls per connection and the 3,000 requests per user in 5 minutes are published without a license tier. SharePoint's tenant and application resource units do grow with the license count."
  - q: "Can I load test a Power App that uses SharePoint lists?"
    a: "Not with a load-testing script against SharePoint Online. Microsoft states that load testing isn't allowed there. My recommendation: record one realistic user session in Live monitor, count the requests per minute and check your busiest screen against the 600-call limit."
  - q: "Does the data row limit help against throttling?"
    a: "Raising it doesn't. The setting only controls how many records a non-delegable query brings to the device, 500 by default and 10,000 at most. A higher value means more data transfer. Rewrite the formula so that SharePoint does the filtering instead."
---

Power Apps SharePoint throttling happens when an app sends more requests than a limit allows: 600 connector calls per connection in 60 seconds, or 3,000 SharePoint requests per user in 5 minutes. To fix the resulting HTTP 429 errors, find the repeated calls in Live monitor, then remove lookups per row, search per keystroke and unnecessary refreshes.

## What are the SharePoint throttling limits for Power Apps?

Two sets of limits apply to a canvas app on SharePoint lists: the connector's and SharePoint Online's. Throttling means the service briefly rejects further requests to protect itself.

| Limit | Value | Counted per |
|---|---|---|
| Connector calls | 600 in 60 seconds | Connection |
| Connector data transfer | 1,000 MB in 60 seconds | Connection |
| SharePoint requests | 3,000 in 5 minutes | User, across all applications |
| SharePoint download (egress) | 100 GB in 1 hour | User |

The SharePoint limit covers everything applications do on the user's behalf, so other tools can use up part of it. Microsoft calls the SharePoint values defaults that may change at any time.

### How long does SharePoint throttling last?

Microsoft gives no fixed duration, only "a short period." The `Retry-After` header in SharePoint's response states how many seconds to wait. The connector's own limit is counted over 60 seconds.

## Do more users cause more throttling in Power Apps?

More users don't automatically mean more throttling, because the main limits apply per connection and per user. The video says throttling with hundreds of active users turns an app into a queue, but each user has a separate allowance.

With the default sign-in, a SharePoint connection isn't shareable. When you share the app, each user is prompted to create their own connection. A hundred users therefore bring a hundred connections.

My diagnosis:

- **One user sees 429 errors:** the app is too chatty for a single session, or that user's other tools are adding requests.
- **Everyone sees them on the same screen:** the screen's formulas are the cause, not the number of users.
- **Errors appear in a flow:** all runs using the same connection share its 600 calls. See [Power Automate pagination and throttling limits](https://www.m365.fm/community/u/mirko-p/blog/power-automate-pagination-and-throttling-limits-for-large-datasets/).

SharePoint also has tenant-wide limits that a very busy tenant can reach.

## How do you find the cause of 429 errors in Power Apps?

Use Live monitor. It lists the app's data operations with their HTTP status codes.

1. Sign in to Power Apps and select **Apps**.
2. Select the app, open the menu next to **Details** and choose **Live monitor**.
3. Select **Play published app** and repeat the slow action.
4. Look for status **429**. The event shows "Rate limit exceeded. Try again in XX seconds."
5. Count the requests one click or one screen load produces.

To map events to formulas, turn on **Debug published app** under **File** > **Settings**. Turn it off afterward, because Microsoft says it slows the app for all users.

### Is it throttling, delegation or the list view threshold?

Not every failing app is throttled:

| Symptom | Likely cause | First step |
|---|---|---|
| Status 429 | Too many calls | Reduce calls per action |
| Status 503 | SharePoint is overloaded, or it blocked the app | Wait for Retry-After, check the Message Center |
| Records missing, no error | Non-delegable formula | Rewrite the filter |
| Query blocked on a long list | 5,000-item list view threshold | Index and filter the column |
| Query fails with many lookups | 12-lookup threshold | Remove lookup or person columns |

## How do you fix Power Apps SharePoint throttling?

Reduce the requests per user action. Waiting only ends one incident.

### 1. Remove LookUp calls from galleries

A `LookUp` inside a gallery row causes the N+1 problem: one query loads the list, then extra queries load related data for each row. In a worst case without caching, 100 rows with three lookups add 300 requests.

If the related list has fewer than 500 records, Microsoft suggests caching it in a collection and looking up there:

```powerappsfl
// On screen load
ClearCollect(colDepartments, Departments);

// In the gallery label
LookUp(colDepartments, ID = ThisItem.DepartmentID, Title)
```

I haven't run this example. Replace the list and column names with yours.

### 2. Stop searching on every keystroke

Set **DelayOutput** to true on the search box, so the gallery waits briefly before filtering. By default, it filters as soon as any text is typed.

### 3. Write records with one Patch

Microsoft rates `Patch(List, ForAll(...))` as more efficient than `ForAll(..., Patch(List, ...))`. Check the effect in Live monitor, since Microsoft's guidance doesn't say how many SharePoint requests remain.

### 4. Use Concurrent with care

`Concurrent` starts several calls at once. That shortens the wait but doesn't reduce the number of requests, and Microsoft warns that it can cause timing and throttling issues when the items depend on each other.

### 5. Let SharePoint filter the data

Delegation means that SharePoint runs the query and returns only the matching rows. `Filter` with `=` delegates, `Not` and `IsBlank` don't. My [SharePoint list design rules](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-list-best-practices-for-power-apps/) cover indexes and column types.

### 6. Don't build your own retry loop

Failed calls still count toward SharePoint's limits. My recommendation: show a "please wait" message, disable the button and remove timers that refresh lists in the background.

## Does a large SharePoint list cause 429 errors?

Not by itself. A 429 error usually comes from the number of requests, not the number of items. A list can hold up to 30 million items, but an operation that touches more than 5,000 at once can be blocked by the list view threshold, which is a different error.

The video mentions a delegation wall at 2,000 items. Microsoft now documents a data row limit of 500 by default and 10,000 at most, only for queries that can't be delegated. A delegable filter on an indexed column can still work on a longer list, as long as it returns only a small part of the items.

## When should you move from SharePoint to Dataverse?

Move when optimized formulas still hit the limits, or when the app needs related tables and role-based access. My rule of thumb:

- **Stay:** Live monitor shows a few avoidable formulas behind the 429 errors.
- **Plan the move:** one normal user action still needs more than 100 requests after optimization. Six of those in a minute use up the connection's 600 calls.
- **Move now:** users lose work because saves fail during peak times.

Dataverse isn't free of limits. By default, it allows 6,000 requests per user in five minutes per web server and also returns 429 errors. A chatty app stays chatty, so fix the formulas first. For the decision, compare [Dataverse and SharePoint lists](https://www.m365.fm/community/u/mirko-p/blog/dataverse-vs-sharepoint-lists-which-to-use/). For the work itself, follow the [migration steps](https://www.m365.fm/community/u/mirko-p/blog/migrate-sharepoint-list-to-dataverse/).

## Sources

- [SharePoint connector reference (Microsoft Learn)](https://learn.microsoft.com/en-us/connectors/sharepointonline/)
- [Avoid getting throttled or blocked in SharePoint Online (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/general-development/how-to-avoid-getting-throttled-or-blocked-in-sharepoint-online)
- [Debug canvas apps with Live monitor (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/monitor-canvasapps)
- [Power Apps code optimization (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/guidance/coding-guidelines/code-optimization)
- [Efficient calculations (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/efficient-calculations)
- [Connect to SharePoint from a canvas app (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/connection-sharepoint-online)
- [List view threshold for large lists and libraries (Microsoft Support)](https://support.microsoft.com/en-us/sharepoint/lists/data-and-lists/list-view-threshold-for-large-lists-and-libraries)
- [Delegation overview (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview)
- [Service prioritization in SharePoint (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/sharepoint-prioritization)
- [SharePoint limits (Microsoft Learn)](https://learn.microsoft.com/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits)
- [Service protection API limits for Dataverse (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/data-platform/api-limits)
