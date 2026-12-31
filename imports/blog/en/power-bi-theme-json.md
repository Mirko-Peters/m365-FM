---
title: "Power BI Theme JSON: How to Create a Custom Report Theme"
summary: "A Power BI theme JSON file sets colors, fonts and visual defaults for a whole report. Copy a schema-checked example, import it and avoid silent typos."
status: approved
publish: true
author: mirko-p
date: 2027-01-01
render: v2
topics: [power-bi-report-themes, power-bi, power-bi-desktop, power-bi-service]
video: blOjHr7h-X4
video_title: "Power BI Theme Secrets: Fix These 5 Invisible Report Failures"
video_date: 2026-12-31
keypoints:
  - "A Power BI theme JSON file needs only a name. Every setting you leave out comes from the report's base theme."
  - "The file has four parts: theme colors, structural colors, text classes and visual styles."
  - "Formatting applied directly to a visual overrides the theme until you reset that visual to default."
  - "Microsoft's theme schema 2.161 catches top-level typos and wrong value types on named visuals, but not misspelled names inside visualStyles."
  - "Text needs a contrast ratio of at least 4.5:1 against its background, and meaningful graphics need at least 3:1."
faq:
  - q: "Can I export the theme of an existing report as JSON?"
    a: "Yes. In Power BI Desktop, select Download theme on the Design ribbon. You can also select Customize theme, expand Theme settings and select Export theme."
  - q: "Can a theme file contain conditional formatting rules?"
    a: "No. Microsoft lists this as a limitation. A theme can define the good, neutral and bad colors, though. A DAX measure that returns the text good or bad then picks up the theme color when you format by field value."
  - q: "Can I import a theme JSON file in the Power BI service?"
    a: "Yes. The service has no Design ribbon, so open the report in edit mode, select View and then Theme, and use the Theme pane. Organizational themes that your administrator has enabled appear in the same gallery."
  - q: "Why does Power BI reject my theme file?"
    a: "Power BI checks the file against a JSON schema on import and shows an error if that check fails. Look for a missing comma, a misspelled top-level key or a color name instead of a hex value. Misspelled names inside visualStyles may not trigger an error, because the schema doesn't catch them."
---

A Power BI theme JSON file defines the colors, fonts and default formatting of a report in one place. To create one, write a small JSON file with a name and the settings you want to change, then select **Design** > **Import theme** in Power BI Desktop. Everything you leave out comes from the base theme.

## What goes into a Power BI theme JSON file?

Only `name` is required. The rest falls into four parts:

| Part | Controls | Example keys |
|---|---|---|
| Theme colors | Series colors, status colors, gradients | `dataColors`, `good`, `neutral`, `bad` |
| Structural colors | Text, gridlines, backgrounds | `foreground`, `background`, `tableAccent` |
| Text classes | Fonts and sizes by role | `title`, `label`, `callout`, `header` |
| Visual styles | Defaults for each visual type | `visualStyles` |

The first three are enough for a brand palette. You need `visualStyles` for matrix subtotals, tooltips, cards or slicers.

## How do you create a Power BI theme JSON file?

Start small and add one visual type at a time. If your report already has a theme you like, select **Design** > **Download theme** and edit that file instead.

1. Download the newest schema file from [Microsoft's GitHub folder](https://github.com/microsoft/powerbi-desktop-samples/tree/main/Report%20Theme%20JSON%20Schema) and save it next to your theme. The example uses version 2.161.
2. Create a `.json` file in Visual Studio Code and add the `$schema` line. The editor then suggests valid names.
3. Add your colors, text classes and visual styles.
4. In Power BI Desktop, select **Design** > **Import theme** and choose the file. This replaces theme customizations already in the report.
5. Check every visual type on a test page.

### Power BI theme JSON example

This theme sets an accessible palette, opaque tooltips, visible matrix subtotals and row grand totals, and readable cards:

```json
{
  "$schema": "./reportThemeSchema-2.161.json",
  "name": "Contoso Accessible v1.0",
  "dataColors": ["#0B5CAD", "#A33B00", "#5B3A9E", "#0A6E5C", "#8A1C4A"],
  "good": "#0B6A3B",
  "neutral": "#8A5A00",
  "bad": "#B3261E",
  "foreground": "#1F1F1F",
  "background": "#FFFFFF",
  "tableAccent": "#0B5CAD",
  "textClasses": {
    "title": { "fontSize": 14, "fontFace": "Segoe UI Semibold", "color": "#1F1F1F" },
    "label": { "fontSize": 10, "fontFace": "Segoe UI", "color": "#1F1F1F" }
  },
  "visualStyles": {
    "*": {
      "*": {
        "visualTooltip": [{
          "background": { "solid": { "color": "#1F1F1F" } },
          "titleFontColor": { "solid": { "color": "#FFFFFF" } },
          "valueFontColor": { "solid": { "color": "#FFFFFF" } },
          "actionFontColor": { "solid": { "color": "#FFFFFF" } },
          "transparency": 0
        }]
      }
    },
    "pivotTable": {
      "*": {
        "subTotals": [{
          "bold": true,
          "fontColor": { "solid": { "color": "#1F1F1F" } },
          "backColor": { "solid": { "color": "#E6EEF7" } }
        }],
        "rowTotal": [{
          "bold": true,
          "fontColor": { "solid": { "color": "#FFFFFF" } },
          "backColor": { "solid": { "color": "#0B5CAD" } }
        }]
      }
    },
    "card": {
      "*": {
        "labels": [{ "fontSize": 28, "color": { "solid": { "color": "#1F1F1F" } } }],
        "categoryLabels": [{ "fontSize": 14, "color": { "solid": { "color": "#4A4A4A" } } }]
      }
    }
  }
}
```

I checked this file against Microsoft's schema 2.161, and it validates without errors. I haven't tested how it renders in Power BI Desktop, so try it on a copy first.

### How does visualStyles work?

The nesting is always visual, style preset, formatting section, property. An asterisk as the preset name means the default style. In the example, `"*": { "*": { "visualTooltip": ... } }` applies the tooltip to every visual type.

Three rules prevent most errors:

- Section content sits inside square brackets: `"subTotals": [{ ... }]`.
- Inside `visualStyles`, colors use the long form: `{ "solid": { "color": "#1F1F1F" } }`.
- `true`, `false` and numbers don't get quotation marks.

### Which names do cards, slicers and matrices use?

Classic and new cards and slicers have different names in the schema, so styling one doesn't style the other:

| Visual | Name in the JSON file | Useful sections |
|---|---|---|
| Matrix | `pivotTable` | `subTotals`, `rowTotal`, `columnTotal` |
| Column chart | `columnChart` | `legend`, `valueAxis` |
| Table | `tableEx` | `total`, `values` |
| Card (classic) | `card` | `labels`, `categoryLabels` |
| Card (new) | `cardVisual` | `value`, `label` |
| Slicer (classic) | `slicer` | `items`, `header` |
| List slicer | `listSlicer` | `value`, `selectionIcon` |

## Why is my Power BI theme not working?

If the import succeeds but nothing changes, there are two likely causes: a misspelled name or manual formatting.

**Misspelled names.** I tested schema 2.161 with deliberate mistakes. This is what the schema catches:

| Mistake | Caught by the schema? |
|---|---|
| `dataColor` instead of `dataColors` | Yes |
| `"bold": "yes"` under `pivotTable` | Yes |
| `"bold": "yes"` under the visual name `"*"` | No |
| `"good": "green"` | Yes |
| `pivotTabel` instead of `pivotTable` | No |
| `subtotal` instead of `subTotals` | No |
| `fontColour` instead of `fontColor` | No |

A misspelled name inside `visualStyles` can therefore pass validation and do nothing. Use the editor's suggestions where available.

**Manual formatting.** Formatting takes precedence in this order: settings on the visual, then your theme, then the base theme. A color someone picked by hand stays. To hand control back to the theme, select **Reset to default** in the visual's Format pane. This also removes conditional formatting rules, button actions and reference labels. To keep them, reset only the affected section.

## How do you check contrast in a Power BI theme?

Test every text color against the background it sits on. The Web Content Accessibility Guidelines (WCAG) require at least 4.5:1 for normal text and 3:1 for graphics that carry meaning. I calculated these pairs from the example:

| Pair | Contrast |
|---|---|
| Card label `#4A4A4A` on white | 8.86:1 |
| Grand total, white on `#0B5CAD` | 6.67:1 |
| Tooltip, white on `#1F1F1F` | 16.48:1 |
| `bad` color `#B3261E` on white | 6.54:1 |

The video for this article recommends 7:1 for high-risk KPIs. That's a house rule, not the minimum. Even with good contrast, don't rely on color alone. Add an icon or label to every alert.

Don't put important information only in tooltips. People who don't use a mouse have difficulty reaching them, and screen readers can't read report page tooltips.

## How do you share a theme across your organization?

A Fabric administrator can upload the file under **Organizational themes (preview)** in the admin portal. New themes are hidden until the administrator enables them for the gallery. Authors then find them under **Design** > **Themes**.

This doesn't lock anything. The video suggests blocking local overrides, but Microsoft's documentation describes no such setting, and authors can still format visuals by hand.

My recommendation for a team:

- Keep the JSON file in Git and put a version number in the theme's `name`.
- Maintain one test report with every visual type you use.
- Save reports as [Power BI projects](https://www.m365.fm/community/u/mirko-p/blog/pbix-vs-pbip-power-bi-project-format/) if you need to replace a theme in many of them. Custom themes sit in the project's `RegisteredResources` folder as files. Restart Power BI Desktop after you change one.

For ownership and workspace rules, see [Power BI governance for self-service](https://www.m365.fm/community/u/mirko-p/blog/power-bi-governance-self-service/).

## Sources

- [Create custom report themes (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/create-reports/report-themes-create-custom)
- [Use report themes in Power BI (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-report-themes)
- [Visual defaults in Power BI reports (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/create-reports/power-bi-reports-visual-defaults)
- [Report theme JSON schema (Microsoft on GitHub)](https://github.com/microsoft/powerbi-desktop-samples/tree/main/Report%20Theme%20JSON%20Schema)
- [Use organizational themes, preview (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-organizational-themes)
- [Design Power BI reports for accessibility (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports)
- [Power BI Desktop project report folder (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/developer/projects/projects-report)
- [Understanding non-text contrast (W3C)](https://www.w3.org/WAI/WCAG21/Understanding/non-text-contrast.html)
