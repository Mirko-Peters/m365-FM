---
title: "How to Create a Chart in Excel (Windows, Mac)"
summary: "Create a chart in Excel: select your data, then Insert, Recommended Charts. Pick the right chart type, switch rows and columns, and move the chart."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "Select the data with its headings, then choose Insert, Recommended Charts, pick a preview and select OK."
  - "Alt+F1 creates a chart on the sheet at once, and F11 creates one on a separate chart sheet."
  - "Column charts compare categories, line charts show trends over time, pie charts suit up to seven parts of a whole."
  - "If rows and columns are swapped, use Switch Row/Column on the Chart Design tab."
  - "Move Chart on the Chart Design tab puts a chart on its own sheet."
faq:
  - q: "How do I make a chart in Excel?"
    a: "Select the cells with your labels and numbers. Go to Insert and select Recommended Charts. Click a preview to see it with your data, then select OK. Use the All Charts tab if none of the suggestions fit."
  - q: "What is the shortcut to create a chart in Excel?"
    a: "On Windows, select the data and press Alt+F1 to place a chart on the same sheet, or F11 to create it on a separate chart sheet. Excel picks the default chart type, which you can change afterwards."
  - q: "Why are the rows and columns in my chart swapped?"
    a: "Excel chose the other direction for the data series. Select the chart, open the Chart Design tab and select Switch Row/Column in the Data group."
---
Select your data including the headings, then go to **Insert** > **Recommended Charts** to create a chart in Excel. Click a suggestion to preview it and select **OK**. On Windows, **Alt+F1** creates a chart immediately. You can change the chart type, titles and position afterwards.

## Prepare the data

Arrange the data in one block: one heading row, labels in the first column and numbers next to them.

| Month | Online | Store |
| --- | --- | --- |
| January | 120 | 90 |
| February | 150 | 95 |
| March | 170 | 110 |

Avoid blank rows inside the block. Leave total rows out of the selection, or the total can appear as an extra category that is much larger than the others.

## Create the chart on Windows

1. Select the data, for example A1:C4.
2. Select **Insert** > **Recommended Charts**.
3. On the **Recommended Charts** tab, select a chart to preview it.
4. Open the **All Charts** tab if you want to see every type.
5. Select **OK**.

Two shortcuts skip the dialog. **Alt+F1** puts a chart on the current sheet. **F11** creates it on a separate chart sheet.

## Create the chart on a Mac

1. Select the data.
2. Open the **Insert** tab.
3. Select **Recommended Charts**, or select a specific chart type and style.

The **Chart Design** tab then offers **Add Chart Element**, **Quick Layout**, **Switch Row/Column**, **Select Data** and **Change Chart Type**.

## Pick the right chart type

| Chart | Use it for |
| --- | --- |
| Column | Comparing values across categories |
| Bar | Long category names or durations |
| Line | Trends over equal steps such as months |
| Scatter | Two sets of numbers, especially uneven steps |
| Pie | One data series shown as parts of a whole |

Microsoft recommends a pie chart only with one data series, no negative values, hardly any zeros and no more than seven categories. For the table above with two series, a column chart is the better choice.

To see how often values fall into ranges, use a [histogram](https://www.m365.fm/community/u/mirko-p/blog/how-to-create-a-histogram-in-excel/) instead of a column chart.

## Change the chart

**Titles, labels and legend.** Select the chart, open **Chart Design** and use **Add Chart Element**.

**Trendline.** Choose **Chart Design** > **Add Chart Element** > **Trendline**, then a type such as **Linear** or **Moving Average**.

**Chart type.** Select the chart, then **Chart Design** > **Change Chart Type**. In some versions the tab is called **Design**. To change only one series, click that series first.

**Swap rows and columns.** Select the chart and, on **Chart Design**, in the **Data** group, select **Switch Row/Column**. In the example, the chart is then grouped by sales channel instead of by month.

## Move or resize the chart

Drag the chart to move it on the sheet, and drag the handles to resize it. To put it elsewhere:

1. Select the chart.
2. On **Chart Design**, in the **Location** group, select **Move Chart**.
3. Choose **New sheet**, or **Object in** and pick a worksheet.

For exact dimensions, use **Height** and **Width** in the **Size** group on the **Format** tab.

## If it doesn't work

- **The numbers show as zero or are missing.** In general experience, the values are stored as text. Check that they are real numbers.
- **Dates or years appear as a data series.** In general experience, it helps to delete the heading above the label column and create the chart again.
- **The wrong rows are plotted.** Use **Select Data** on the **Chart Design** tab.
- **The chart shows too much detail.** Filter the table, or summarize it first with a [pivot table](https://www.m365.fm/community/u/mirko-p/blog/how-to-create-a-pivot-table-in-excel/).

## Common mistakes

- Using a pie chart for many small slices or for change over time.
- Leaving out axis titles, so readers can't tell what the numbers mean.

## Sources

- [Create a chart from start to finish (Microsoft Support)](https://support.microsoft.com/en-us/excel/get-started/create-a-chart-from-start-to-finish)
- [Create a chart in Excel for Mac (Microsoft Support)](https://support.microsoft.com/en-us/excel/create-a-chart-in-excel-for-mac)
- [Available chart types in Office (Microsoft Support)](https://support.microsoft.com/en-us/excel/available-chart-types-in-office)
- [Change the chart type of an existing chart (Microsoft Support)](https://support.microsoft.com/en-us/excel/change-the-chart-type-of-an-existing-chart)
- [Move or resize a chart (Microsoft Support)](https://support.microsoft.com/en-us/excel/move-or-resize-a-chart)
