---
title: "Power BI in PowerPoint: How to Add a Live Report to a Slide"
summary: "Power BI in PowerPoint works through the Power BI add-in: paste a report link, insert it, and check access, licenses, refresh and snapshots before you present."
status: approved
publish: true
author: mirko-p
date: 2026-12-25
render: v2
topics: [power-bi, powerpoint, power-bi-service, power-bi-pro, row-level-security, fabric-capacity]
video: djONHssf49o
video_title: "Stop Data Silos: Power BI & Microsoft 365 Integration Guide"
video_date: 2026-12-23
keypoints:
  - "The Power BI add-in for PowerPoint adds live report pages or single visuals to a slide. Dashboards and paginated reports aren't supported."
  - "Live data shown through the add-in stays in Power BI, so report permissions and row-level security still apply. A Public snapshot is the exception."
  - "Viewers of live data need a Power BI account, a Fabric Free license and access, plus Power BI Pro if the report isn't in Premium or F64 or larger capacity."
  - "A Snapshot is visible only to people with report permission. A Public snapshot is visible to anyone who can view the presentation."
  - "Refresh in the add-in gets the latest data from the Power BI service. It doesn't refresh the underlying data source."
  - "Export as image creates static slides. It doesn't work for reports with more than 50 pages, and pages are exported at 1,280 x 720 pixels."
faq:
  - q: "Can I add a Power BI dashboard to PowerPoint?"
    a: "Not with the add-in. It supports report pages and individual visuals only, so dashboards and paginated reports are excluded. If a dashboard tile comes from a report, open that report and insert the page or visual instead."
  - q: "Are the filters I set while presenting saved in the deck?"
    a: "No. Changes made in slide show mode aren't saved, and the report returns to the state it had when you left edit mode. Filters, slicers and selections you set while editing the slide are saved."
  - q: "How many Power BI add-ins can one presentation hold?"
    a: "Microsoft recommends using no more than 25 Power BI add-ins in a presentation for good performance. That is a recommendation, not a documented hard limit. For large decks, keep live visuals for the slides you expect to discuss and use snapshots elsewhere."
  - q: "Can I insert a report from a Power BI org app?"
    a: "Yes, but only by pasting its URL into the add-in. Copy the address from the browser, or select Share and then Link to this app page. Open in PowerPoint, Export to PowerPoint, the general Share report link and links to single visuals aren't supported for org app reports."
  - q: "Does the PowerPoint file inherit the report's sensitivity label?"
    a: "Not automatically. Microsoft states that the label isn't applied to the resulting presentation when you export a labeled report to PowerPoint, so set the label on the file yourself. Export to PDF behaves differently: the label and any encryption settings carry over."
---

To add a live Power BI report to PowerPoint, copy the report link in the Power BI service, open the Power BI add-in on a slide, paste the link and select **Insert**. The report page stays interactive and connected to Power BI. To see the live data, viewers need permission to the report and the right license.

The Power BI add-in for PowerPoint places live report pages or single visuals on a slide. It doesn't support dashboards or paginated reports.

## How do you add a live Power BI report to PowerPoint?

Use a share link if other people will open the deck, because it can grant them access. A link copied from the browser address bar grants nothing by itself.

1. In the Power BI service, open the report page and set the filters and slicers you want.
2. Select **Share**, define who can access the content and select **Include my changes** if the filtered state should carry over.
3. Select **Apply** and copy the URL.
4. In PowerPoint, go to the slide, select **Add-Ins** on the ribbon and choose the Power BI add-in.
5. Paste the URL and select **Insert**.

For one chart, select **More options (...)** on the visual, then **Share** and **Link to this visual**. My recommendation: insert single visuals. A full report page can be hard to read on a projector.

To start a new deck from the Power BI service instead, select **Export** > **PowerPoint**, choose **Embed live data** and then **Open in PowerPoint**. Despite the menu name, no data becomes part of the file.

If you pasted a direct link, select **Give people automatic access to this data** before inserting. The add-in turns it into a shareable link, provided your organization allows those links and you have permission to reshare. Check the audience first: Microsoft says the report is then accessible to everyone who views the presentation.

## What do you need before adding Power BI to PowerPoint?

You need the Power BI add-in, a recent Office version, a Power BI account and access to the report. The requirements:

- **Office:** version 2312 (Build 17126) or higher.
- **Add-in:** access to the Office add-in store, or an add-in your admin has deployed.
- **Privacy setting:** the "Optional connected experience" Office admin setting is enabled.
- **License:** a Fabric Free license is enough if the report is in Premium capacity or [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/) of F64 or greater. Otherwise you need Power BI Pro.
- **Account:** You must be signed in to PowerPoint and Power BI with the same work account.

The ribbon button appears in PowerPoint for Windows if your organization has a Microsoft 365 subscription, not on the web or on a Mac. If you don't see it, choose **Get Add-ins** and search for "Microsoft Power BI". An add-in managed by your admin appears in a separate ribbon.

## Who can see a live Power BI report in PowerPoint?

Only people with access to the report and the license it requires can see its live data in PowerPoint. People without permission can request access directly from the presentation.

[Row-level security](https://www.m365.fm/community/u/mirko-p/blog/power-bi-row-level-security-what-it-protects/) also applies. My conclusion: two managers with different roles can open the same live slide and see different numbers. Tell your audience in advance.

The add-in doesn't support business-to-business (B2B) guest scenarios. For external readers, use a static version.

## Should you use live data, a snapshot or an image export?

Use live data when you expect questions, a snapshot when the figures must not change, and a Public snapshot, image export or PDF when the audience has no Power BI access. You switch between live data and the two snapshot types in the add-in's view menu in the PowerPoint desktop app.

| Option | Interactive | Who can see it | Best for |
|---|---|---|---|
| Live data | Yes | People with report access and license | Review meetings |
| Snapshot | No | People with report permission | Fixed month-end figures |
| Public snapshot | No | Anyone who can view the presentation | Mixed audiences |
| Export as image (PPTX) | No | Anyone who can open the file | Whole report as slides |
| Export to PDF | No | Anyone the file's label and encryption allow | Handouts, archiving |

A Public snapshot ignores Power BI permissions, so treat it like a screenshot that every reader of the file can see.

The image export is under **Export** > **PowerPoint** > **Export as image**. **Current values** keeps your slicer and filter changes, while **Default values** uses the designer's original state. Reports with more than 50 pages can't be exported, and pages are rendered at 1,280 x 720 pixels. Visuals in a drill-down state are exported in their default state, so check them before sending the file.

## Does Power BI data update automatically in PowerPoint?

Not continuously by default. The add-in gets data when the slide loads or when you refresh it manually. For a deck that runs continuously, such as on a lobby screen, select **Add-in options** > **Slide show settings** and turn on **Automatic refresh in slide show**, then set the frequency.

Refresh in PowerPoint fetches the latest data from the Power BI service but doesn't refresh the data source. If a report uses imported data that was last refreshed at 6 a.m., expect the slide to show 6 a.m. data until the semantic model is refreshed again.

If the report itself has changed, use **Reset** and then **Sync** to get the latest report definition. **Restore** returns the report to the state it had when you first embedded it.

## Why is Power BI not working in PowerPoint?

Typical causes are a missing WebView2 component, different sign-in accounts, missing report access or an outdated Office version. Match the symptom to the fix:

| Symptom | Likely cause | Fix |
|---|---|---|
| "Cannot run Power BI" | Most likely, WebView2 isn't installed | Install WebView2, then restart Office apps |
| Report page doesn't load | Possibly different accounts in PowerPoint and Power BI | Sign in to both with the same work account |
| Colleague is asked to request access | No report permission | Share the report or use a shareable link |
| Snapshot options are missing | Possibly an Office version older than 2312 | Update Office |
| Live/Snapshot switch is unavailable | PowerPoint for the web | Switch in the desktop app |

My checklist before an important meeting: open the deck on the presenting device, click through every live slide once, and ask a colleague with normal rights to open the file. Keep a hidden backup slide with a plain image of the key chart in case the network fails.

For other places to show reports, compare [Power BI across the Microsoft 365 apps](https://www.m365.fm/community/u/mirko-p/blog/power-bi-in-microsoft-365-apps/) or read how to [embed reports in Teams](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-bi-in-teams-embed-reports-and-chat/).

## Sources

- [About storytelling with Power BI in PowerPoint](https://learn.microsoft.com/en-us/power-bi/collaborate-share/office-integration/service-power-bi-powerpoint-add-in-about)
- [Add live Power BI data to PowerPoint](https://learn.microsoft.com/en-us/power-bi/collaborate-share/office-integration/service-power-bi-powerpoint-add-in-install)
- [View and present live Power BI data in PowerPoint](https://learn.microsoft.com/en-us/power-bi/collaborate-share/office-integration/service-power-bi-powerpoint-add-in-view-present)
- [Troubleshoot the Power BI add-in for PowerPoint](https://learn.microsoft.com/en-us/power-bi/collaborate-share/office-integration/service-power-bi-powerpoint-add-in-troubleshoot)
- [What's new in Power BI collaboration and integration](https://learn.microsoft.com/en-us/power-bi/collaborate-share/office-integration/whats-new)
- [Export entire reports to PowerPoint](https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-powerpoint)
- [Export reports to PDF](https://learn.microsoft.com/en-us/power-bi/collaborate-share/end-user-pdf)
