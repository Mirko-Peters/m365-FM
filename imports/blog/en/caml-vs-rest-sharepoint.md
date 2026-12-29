---
title: "CAML vs REST in SharePoint: Which Query Should You Use?"
summary: "CAML vs REST in SharePoint: use REST with OData for simple filters, CAML for current-user, group and multi-value lookup filters. Both hit the 5,000 item limit."
status: approved
publish: true
author: mirko-p
date: 2026-12-29
render: v2
topics: [sharepoint, microsoft-lists, rest-api, odata, sharepoint-list-view-threshold, graph]
video: pv2r7txpKwU
video_title: "CAML vs REST: Why the Old Way Still Beats Microsoft Lists REST API"
video_date: 2026-12-27
keypoints:
  - "CAML is a query language and REST is a way to call SharePoint, so a REST request can carry a CAML query."
  - "Microsoft documents that OData filters in SharePoint REST can't filter by group membership, with the Current operator (current user) or on multi-value lookup fields. CAML has elements for all three."
  - "CAML doesn't bypass the list view threshold of 5,000 items. In one Microsoft Q&A report, a CAML query with a row limit of 1,000 was still blocked."
  - "RenderListDataAsStream is a SharePoint REST endpoint that accepts CAML and is documented for complex fields such as lookups and managed metadata."
  - "Microsoft recommends Microsoft Graph over CSOM and REST when possible, because it usually consumes fewer resources for the same task."
faq:
  - q: "Is CAML deprecated in SharePoint Online?"
    a: "I found no retirement notice in the Microsoft pages checked for this article. The CAML query schema lists SharePoint Online among the products it applies to, and RenderListDataAsStream takes CAML in its ViewXml and OverrideViewXml parameters. Knowing CAML is still useful, even if most of your new code uses OData."
  - q: "Can Power Automate run a CAML query?"
    a: "Yes, indirectly. The Get items action takes an OData filter, not CAML. The action Send an HTTP request to SharePoint can call any SharePoint REST API you have access to, so it can post a CAML query to GetItems or RenderListDataAsStream. Test the request on a small list first."
  - q: "Why does the SharePoint REST API return only 100 items?"
    a: "100 items is the default for the list items endpoint. Use $top to ask for a different number and follow the next-page link in the response until there is none. The $skip option doesn't work on list items. Microsoft points to $skiptoken instead."
  - q: "Can I use CAML in PnP PowerShell?"
    a: "Yes. Get-PnPListItem has a Query parameter that takes a CAML query. You can't combine it with the Fields parameter, so add a ViewFields clause to the query to choose the columns. The separate PageSize parameter sets how many items are read per request."
  - q: "Does an index on a calculated column speed up my query?"
    a: "No, because you can't create one. Microsoft lists calculated columns, multiple lines of text and multi-value choice or person columns as unsupported for indexing. If you filter a large list by a calculated result, store that result in a normal text, number or date column and index it."
---

For CAML vs REST in SharePoint, let the filter decide. Use REST with OData for simple conditions on text, numbers and dates. Use CAML to filter by group membership, the current user or multi-value lookups. Neither one bypasses the 5,000 item list view threshold, so index your filter columns first.

## What is the difference between CAML and REST in SharePoint?

CAML is a query language, while REST is a way to call SharePoint over HTTP. A REST request can therefore carry a CAML query.

- **CAML** (Collaborative Application Markup Language) is XML. Its Query schema defines filters, sorting and grouping for list data.
- **OData** is the filter syntax most people mean by "REST": `$filter`, `$select`, `$orderby` and `$top` in the URL.
- **REST** is the interface. Its `/items` endpoint takes OData, while `/getitems` and `RenderListDataAsStream` accept CAML in a POST body.

So the real choice is usually [OData](https://www.m365.fm/entity/odata/) or CAML. For a text column, `$filter=Status eq 'Open'` in OData matches this CAML: `<Where><Eq><FieldRef Name='Status'/><Value Type='Text'>Open</Value></Eq></Where>`.

## When should you use CAML, REST or Microsoft Graph?

Start with Microsoft Graph or OData and move to CAML when the filter needs it.

| Need | Best fit | Why |
|---|---|---|
| Filter on text, number or date | REST with OData | Short, readable, supported by `$filter` |
| Items assigned to me or my groups | CAML | OData filters in SharePoint REST support neither membership queries nor the `Current` operator |
| Filter on a multi-value lookup | CAML | Microsoft documents no OData equivalent of `Includes` or `NotIncludes` |
| Match one of many values | CAML | The `In` element takes a list of values |
| Overlapping date ranges | CAML | Microsoft lists the date range overlap operator as unsupported in REST |
| Read lookups or managed metadata | `RenderListDataAsStream` | Microsoft documents it for complex fields |
| New app that also uses other Microsoft 365 data | Microsoft Graph | Microsoft recommends it over CSOM and REST when possible |

My rule of thumb: if you start fetching extra rows to filter them in your own code, try CAML.

### Where does Microsoft Graph fit?

[Microsoft Graph](https://www.m365.fm/entity/graph/) is the first choice for simple reads in new apps. Its list items method supports `$filter` with `eq`, `ne`, `lt`, `gt`, `le`, `ge` and `startswith`. One limit: the service can only filter on one indexed field at a time.

For a web part example, see [how to call Microsoft Graph from SPFx](https://www.m365.fm/community/u/mirko-p/blog/call-microsoft-graph-from-spfx-web-part-live-data/).

## Is CAML faster than REST?

Not by default. I found no Microsoft benchmark that shows CAML beating OData for the same filter, columns and index.

The video says REST often sends raw items back and leaves the filtering to the client. That happens only when a request has no `$filter` or OData can't express the condition. A supported `$filter` runs on the server, so only matching items come back, just as with a CAML `Where` clause.

The video also says CAML uses "crawled indexes". Crawling builds the SharePoint search index, a separate system. List queries depend on column indexes, which you create in the list settings and which help OData filters too.

For a fair test, keep the filter, sort order, returned columns (`$select` or `ViewFields`), page size and indexes the same.

## Does CAML avoid the 5,000 item list view threshold?

No. The [list view threshold](https://www.m365.fm/entity/sharepoint-list-view-threshold/) limits how many items a query may process, whatever language it is written in. Microsoft gives 5,000 as the default and notes that the actual number can vary.

Two user reports on Microsoft Q&A show the same trap in both languages:

- **CAML:** a query with a `RowLimit` of 1,000 failed with "exceeds the list view threshold" in libraries with more than 5,000 documents. The poster says all three filter columns were indexed, but the filter only checked whether they were empty.
- **REST:** a request with a folder path filter and `$top=200` failed in an on-premises SharePoint 2019 library with more than 10,000 items.

A small page size limits what you get back, not what SharePoint must check to find it.

### How do you query a list with more than 5,000 items?

Make the first condition narrow and indexed. Microsoft documents these rules for filtered views, and I apply them to API queries too:

- **Index the first filter column.** It should return fewer items than the threshold.
- **Combine conditions with AND.** OR filters usually return more items and don't help near the threshold.
- **Check the column type.** Calculated and multi-value choice columns can't be indexed. A lookup column can, but Microsoft says that index doesn't prevent threshold errors.
- **Plan your indexes.** A list or library can have up to 20 indexed columns.
- **Page through the results.** Don't ask for everything at once.

If you need every item, you can read the list in pages without a filter and process the rows afterwards. An answer in the CAML thread above suggests this, but the poster still hit an error with 60,000 documents. For view design, see [large libraries and the list view threshold](https://www.m365.fm/community/u/mirko-p/blog/large-libraries-and-the-list-view-threshold/).

## When should you use RenderListDataAsStream?

Use `RenderListDataAsStream` when you want CAML filters and complex columns, such as lookups or managed metadata, in one REST call.

You send a POST request to `/_api/web/GetList(@listUrl)/RenderListDataAsStream` and pass the list path as `@listUrl`. This body follows the documented parameters, but I haven't run it in a tenant. `Status` is a text column:

```json
{
  "parameters": {
    "RenderOptions": 2,
    "DatesInUtc": true,
    "ViewXml": "<View><Query><Where><Eq><FieldRef Name='Status'/><Value Type='Text'>Open</Value></Eq></Where></Query><RowLimit>500</RowLimit></View>"
  }
}
```

`RenderOptions` 2 returns the list data. The body for `/getitems` is different: it wraps `ViewXml` in a `query` object of type `SP.CamlQuery`.

Key parameters for CAML:

- **`ViewXml`** contains the full CAML view.
- **`OverrideViewXml`** is combined with the view's CAML and applies only to the `Query/Where` part.
- **`Paging`** carries the paging information for the next request.

Wide lists can still fail. The PnP PowerShell documentation says that requesting more than 12 lookup columns in one query causes a lookup threshold error. In a 2020 Tech Community post, a developer reports a threshold error on a list with over 35 lookups. Request only the columns you need.

## Does CAML prevent 429 throttling errors?

No. Throttling is about how much traffic you send, while the list view threshold is about how many items one query processes. SharePoint Online returns HTTP 429 or 503 for Graph, CSOM and REST calls alike.

| Symptom | Cause | Fix |
|---|---|---|
| "Exceeds the list view threshold" | One query processes too many items | Index, narrow the first filter, page |
| HTTP 429 | Too many requests in a time window | Wait for `Retry-After`, send fewer calls |
| HTTP 503 | The service isn't ready, often a load spike | Wait for `Retry-After`, then retry |

Throttled requests still count toward your limits, so retrying immediately makes it worse.

My recommendation: fix the index first, the filter second and the query language last. Switching to CAML helps when OData can't express your condition. It doesn't repair a query that has to scan the whole list.

## Sources

- [Use OData query operations in SharePoint REST requests (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/dev/sp-add-ins/use-odata-query-operations-in-sharepoint-rest-requests)
- [Working with lists and list items with REST](https://learn.microsoft.com/en-us/sharepoint/dev/sp-add-ins/working-with-lists-and-list-items-with-rest)
- [Lists and list items REST API reference (GetItems)](https://learn.microsoft.com/en-us/previous-versions/office/developer/sharepoint-rest-reference/dn531433%28v=office.15%29)
- [CAML Query schema](https://learn.microsoft.com/en-us/sharepoint/dev/schema/query-schema)
- [CAML In element](https://learn.microsoft.com/en-us/sharepoint/dev/schema/in-element-query)
- [CAML Membership element](https://learn.microsoft.com/en-us/sharepoint/dev/schema/membership-element-query)
- [Microsoft Graph: List items](https://learn.microsoft.com/en-us/graph/api/listitem-list?view=graph-rest-1.0)
- [Avoid getting throttled or blocked in SharePoint Online](https://learn.microsoft.com/en-us/sharepoint/dev/general-development/how-to-avoid-getting-throttled-or-blocked-in-sharepoint-online)
- [Items exceed the list view threshold](https://learn.microsoft.com/en-us/troubleshoot/sharepoint/lists-and-libraries/items-exceeds-list-view-threshold)
- [Manage large lists and libraries (Microsoft Support)](https://support.microsoft.com/office/b8588dae-9387-48c2-9248-c24122f07c59)
- [Use filtering to modify a SharePoint view](https://support.microsoft.com/en-us/office/use-filtering-to-modify-a-sharepoint-view-3d8efc52-0808-4731-8f9b-3dfaeacea3d4)
- [Add an index to a list or library column](https://support.microsoft.com/en-US/SharePoint/data-and-lists/add-an-index-to-a-list-or-library-column)
- [SharePoint connector reference](https://learn.microsoft.com/en-us/connectors/sharepointonline/)
- [Get-PnPListItem (PnP PowerShell)](https://pnp.github.io/powershell/cmdlets/Get-PnPListItem.html)
- [Microsoft Q&A: List view threshold with a CAML query](https://learn.microsoft.com/en-us/answers/questions/1314286/how-to-overcome-sharepoint-list-view-threshold-wit)
- [Microsoft Q&A: SPQueryThrottledException with REST](https://learn.microsoft.com/en-us/answers/questions/2125714/sharepoint-rest-api-spquerythrottledexception)
- [Tech Community: Retrieve all columns via RenderListDataAsStream](https://techcommunity.microsoft.com/discussions/sharepoint_general/sharepoint-rest-api-how-to-retrieve-all-columns-of-all-records-via-renderlistdat/1145096)
- [Get items and Get files in Power Automate: filter queries](https://learn.microsoft.com/en-us/sharepoint/dev/business-apps/power-automate/guidance/working-with-get-items-and-get-files)
- [Crawling and reindexing a SharePoint site](https://learn.microsoft.com/en-us/sharepoint/crawl-site-content)
