---
title: "Connect SharePoint List to Power BI: Setup, Cleanup, Embed"
summary: "Connect a SharePoint list to Power BI with the SharePoint Online List connector in Desktop, clean the columns in Power Query, then publish and embed the report."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [sharepoint, microsoft-lists, power-bi, power-bi-desktop, power-query, power-bi-pro]
video: NHjk4TVzKqQ
video_title: "Stop Using SharePoint Lists Like This! (Switch to Power BI)"
video_date: 2026-12-03
keypoints:
  - "In Power BI Desktop, a SharePoint list is connected through Get data > More > Online Services > SharePoint Online List."
  - "The Site URL field needs the root address of the SharePoint site, without any subfolders, list views or documents."
  - "Microsoft documents for the 1.0 connector that SharePoint sends date and time values in UTC and Power BI does not convert them to local time."
  - "The 2.0 connector allows a maximum of 12 join operations per query, so lists with many lookup columns can fail."
  - "Export > Export to Power BI in a list creates a semantic model in the service, saved to My workspace by default."
  - "Embedding a report with the Power BI web part in SharePoint does not give users permission to view it."
faq:
  - q: "Do I need a gateway to refresh a SharePoint Online list in Power BI?"
    a: "Microsoft's Power Query Online steps say to enter an on-premises data gateway only if needed. A SharePoint Online list is a cloud source, so a gateway is usually not the first thing to set up. If the credential fields for scheduled refresh are grayed out, check the gateway and data source settings of the semantic model."
  - q: "Why does Power BI show fewer columns than my list?"
    a: "With the 2.0 connector, if the default view of the list is a Calendar or Board view, SharePoint only returns the columns shown in that view. This happens even when you choose All as the view mode. Switch the default view to a standard list view, or pick a different view mode."
  - q: "Does the sensitivity label of the list carry over to Power BI?"
    a: "Not when you use Export to Power BI. Microsoft states that the sensitivity label of the SharePoint list isn't inherited by the semantic model that is created. Apply a label to the semantic model and report yourself."
  - q: "Can guest users see an embedded Power BI report in SharePoint?"
    a: "No. Microsoft lists Azure B2B guest users as not supported for the Power BI web part. They see the loading logo but no report. Share the report with guests through other Power BI sharing options instead."
  - q: "How often can a Power BI Pro report refresh SharePoint list data?"
    a: "With Power BI Pro you can schedule semantic model refreshes up to eight times per day. More frequent refresh needs other licensing, so check the current Power BI license documentation before you promise near real-time numbers."
---

To connect a SharePoint list to Power BI, open Power BI Desktop, select Get data > More > Online Services > SharePoint Online List, paste the root URL of the SharePoint site, sign in with your work account and pick the list in the Navigator. Then clean the columns in Power Query, publish to a shared workspace and embed the report on a SharePoint page.

A list collects items well; Power BI answers questions like "which projects are late, by owner".

## How do you connect a SharePoint list in Power BI Desktop?

You paste the site address, not the list address. The Navigator then shows every list on that site.

1. In SharePoint, select **Home** on the site and copy the address from the browser.
2. In Power BI Desktop, select **Home** > **Get data** > **More** > **Online Services** > **SharePoint Online List** > **Connect**.
3. Paste the address into **Site URL**. Use the root address of the site, such as `https://contoso.sharepoint.com/sites/projects/`, without `/Lists/...`, `AllItems.aspx` or query strings.
4. Select implementation **2.0**. Microsoft introduced it in October 2020 and made it generally available in September 2022. It isn't backwards compatible with 1.0, so don't switch versions in an existing report.
5. If prompted, select **Microsoft Account** and sign in with the account you use for Microsoft 365, not a personal account.
6. In the **Navigator**, select the checkbox next to the list and select **Transform Data** rather than Load.

The 2.0 connector has a **view mode**. "All" returns all user-created and system columns. "Default" returns the columns of the list's default view, and changes to that view flow through to Power BI. I prefer Default with a lean reporting view, so the list owner controls the column set in SharePoint.

## Export to Power BI or Power BI Desktop: which should you use?

Use Power BI Desktop with the SharePoint Online List connector for anything you plan to share. Use Export to Power BI in the list only for a quick look at the data.

**Export to Power BI** is a button in the list action bar (Export > Export to Power BI) that creates a semantic model in the Power BI service. **The SharePoint Online List connector** is a Power Query connector in Power BI Desktop that gives you full control over transformations and the data model.

| Consideration | Export to Power BI (in the list) | SharePoint Online List connector (Desktop) |
|---|---|---|
| Where it runs | Power BI service, from the list | Power BI Desktop |
| Default location | My workspace (changeable) | Any workspace you publish to |
| Power Query cleanup | Limited to what the service offers | Full Power Query editor |
| Refresh | Manual or scheduled refresh | Scheduled refresh after publishing |
| Known blockers | Fails if values have more than four digits after the decimal point; no B2B or service principal | 12 join operations per query (2.0 connector) |
| Sensitivity label | Not inherited from the list | Set on the report and model yourself |

Rule of thumb: if more than one person will open the report, build it in Desktop.

## Why does SharePoint list data look messy in Power BI?

Power BI reads the list through the SharePoint API, which returns the storage structure that the browser hides. Person, choice and lookup columns often arrive as records or lists, and system columns come along.

That is raw input for [Power Query](https://www.m365.fm/entity/power-query/), not corruption. Cleanup routine:

- **Remove** system and metadata columns you will never chart.
- **Expand** person and lookup columns and keep only the field you need, such as the display name or title.
- **Split or expand** multi-value choice columns into rows when you want to count by category.
- **Rename** columns to plain English, such as "Last modified by".
- **Set data types**, especially for number columns that arrive as text.

## How do you fix UTC dates from a SharePoint list?

Convert them in Power Query. Microsoft documents (for the 1.0 connector) that the SharePoint backend sends UTC values and Power BI reports them without conversion, while the SharePoint web client shows local time based on the browser. The page doesn't describe this behavior for 2.0, so compare a few date values with the list before you add a conversion there.

Microsoft's example changes the column type to `datetimezone` and then applies `DateTimeZone.ToLocal`, which converts to the local time of the computer. My recommendation: test the result after publishing, because a refresh in the service may not run in your time zone. Otherwise items near midnight land on the wrong day.

## Why can't Power BI connect to my SharePoint list?

Most connection errors come from the URL, the account or lookup columns.

- **Wrong URL:** a list or view link instead of the root site address. Paste the site address only.
- **Wrong account:** a personal Microsoft account or cached credentials for another tenant. Sign in again with your organizational account.
- **Too many lookups:** the 2.0 connector allows a maximum of 12 join operations per query, based on the SharePoint list view lookup threshold. Microsoft's workaround is a default view with fewer than 12 lookup columns. Lookup-heavy lists also hit other limits. See [Microsoft Lists tips on views, rules and limits](https://www.m365.fm/community/u/mirko-p/blog/microsoft-lists-tips-views-rules-and-limits/).
- **Missing columns:** a Calendar or Board default view returns only the columns shown in that view.

## How do you publish and embed the report in SharePoint?

Publish to a shared workspace, then add the Power BI web part to a modern SharePoint page.

1. In Desktop, select **Publish** and pick a shared workspace, not My workspace. Grant access through a Microsoft 365 group or security group instead of individual shares.
2. In the Power BI service, open the report and select **File** > **Embed report** > **SharePoint Online**, then copy the URL.
3. Edit the SharePoint page, select **+**, then **Power BI** in the Data analysis section, and select **Add content** to paste the URL or browse workspaces.
4. Select **Publish changes** on the page.

Embedding doesn't grant permission. Viewers need access to the SharePoint page and to the report in Power BI, and row-level security still applies. If you filter by manager or region, see [dynamic row-level security in Power BI](https://www.m365.fm/community/u/mirko-p/blog/power-bi-dynamic-row-level-security-with-org-hierarchy/). Test with a non-admin account first.

## Which Power BI license do viewers need?

A free license is for content you create for your own use. To share, viewers need Power BI Pro or Premium Per User (content shared from PPU needs PPU viewers), unless the workspace runs on Power BI Premium capacity or a Fabric F64 or larger capacity, where free users can view shared content.

The author also needs Pro or PPU to embed the web part. With Pro, scheduled refresh runs up to eight times per day. If credentials for the scheduled refresh can't be set, check [why data source credentials are grayed out](https://www.m365.fm/community/u/mirko-p/blog/power-bi-data-source-credentials-greyed-out-scheduled-refresh-gateway/). My recommendation: license the people who actually open the report, and ask your admin whether your workspace sits on a capacity before you buy seats.

## Sources

- https://learn.microsoft.com/en-gb/power-BI/connect-data/desktop-sharepoint-online-list
- https://learn.microsoft.com/power-query/connectors/sharepointonlinelist
- https://learn.microsoft.com/power-bi/connect-data/create-dataset-sharepoint-online-list
- https://learn.microsoft.com/power-bi/collaborate-share/service-embed-report-spo
- https://learn.microsoft.com/power-bi/fundamentals/service-features-license-type
