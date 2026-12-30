---
title: "How to Create a Histogram in Excel (Bins Explained)"
summary: "Make a histogram in Excel with Insert, Insert Statistic Chart, Histogram. Set bin width, number of bins, overflow and underflow, or count with FREQUENCY."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "Select one column of numbers, then choose Insert, Insert Statistic Chart, Histogram."
  - "Right-click the horizontal axis and select Format Axis to set bin width or number of bins."
  - "The overflow bin holds all values above a limit. The underflow bin holds all values at or below a limit."
  - "The By Category option groups text labels and adds up their values."
  - "FREQUENCY or COUNTIFS gives a table of counts you can check or chart yourself."
faq:
  - q: "How do I make a histogram in Excel?"
    a: "Select the numbers, go to Insert, open Insert Statistic Chart and choose Histogram. Then right-click the horizontal axis, select Format Axis and adjust the bins under Axis Options."
  - q: "How do I change the bin size in an Excel histogram?"
    a: "Right-click the horizontal axis and select Format Axis. Under Axis Options, choose Bin width and enter a positive number, or choose Number of bins and enter how many bars you want."
  - q: "What is the difference between a histogram and a column chart?"
    a: "A histogram counts how many values fall into each range of numbers. A column chart shows one value for each category you list. Use a histogram to see how data is spread."
---
To create a histogram in Excel, select your column of numbers, then go to **Insert** > **Insert Statistic Chart** > **Histogram**. To change the ranges, right-click the horizontal axis, select **Format Axis** and set the bin width or number of bins under **Axis Options**.

## Create the histogram

A histogram shows how often values fall into ranges, called bins. Take these 15 test scores in A2:A16:

52, 58, 61, 64, 67, 68, 71, 73, 75, 78, 82, 85, 88, 91, 97

1. Select the scores.
2. Select **Insert** > **Insert Statistic Chart** > **Histogram**. You can also pick it on the **All Charts** tab under **Recommended Charts**.
3. Use the **Chart Design** and **Format** tabs to style it. They appear when the chart is selected.

## Set the bins

Right-click the horizontal axis, choose **Format Axis** and open **Axis Options**.

| Option | What it does |
| --- | --- |
| Automatic | The default. Excel calculates the width with Scott's normal reference rule |
| Bin width | You set the size of each range |
| Number of bins | You set how many bars appear, including overflow and underflow |
| Overflow bin | One bar for all values above your limit |
| Underflow bin | One bar for all values at or below your limit |
| By Category | Groups text categories and adds up their values |

For the scores, set the bin width to 10, the underflow bin to 60 and the overflow bin to 90. The bars then stand for up to 60, above 60 to 70, above 70 to 80, above 80 to 90, and above 90. Their heights are 2, 4, 4, 3 and 2.

The underflow and overflow limits matter here. In general experience, Excel starts the first bin at the smallest value, here 52, and uses brackets in the axis labels. With only a bin width of 10, the bins would therefore run from 52 to 62, 62 to 72 and so on.

The brackets show which limit belongs to a bin. A square bracket means the limit is included, and a round bracket means it is not. The label (60, 70] covers values above 60 up to and including 70. The first bin, such as [52, 62], includes both ends.

The automatic setting is a starting point. Try two or three widths and compare the charts.

## Count text values

With **By Category**, the chart groups identical text labels and sums their numbers. To count how often each word appears, add a column of 1s next to the labels, select both columns and choose this option.

## Make a count table with FREQUENCY

A table lets you see the exact numbers behind the bars.

1. Type the upper limits 60, 70, 80 and 90 in C2:C5.
2. In D2, enter `=FREQUENCY(A2:A16,C2:C5)` and press **Enter**.

In Microsoft 365 the results spill down. In older versions, select D2:D6 first, type the formula and press **Ctrl+Shift+Enter**. The result has one more cell than the bins, for values above 90.

| Range | Count |
| --- | --- |
| Up to 60 | 2 |
| 61 to 70 | 4 |
| 71 to 80 | 4 |
| 81 to 90 | 3 |
| Above 90 | 2 |

In general experience, a value that equals a limit is counted in that limit's bin, so 70 belongs to "61 to 70". This matches the chart, where the upper limit is also included. The labels in the table fit whole numbers. A score of 60.5 would count in the second row. FREQUENCY ignores blank cells and text.

You can count a single range with COUNTIFS as well: `=COUNTIFS(A2:A16,">60",A2:A16,"<=70")` returns 4. If you want to color the scores in one range on the sheet itself, use a [conditional formatting rule](https://www.m365.fm/community/u/mirko-p/blog/conditional-formatting-excel-rules/).

## Histogram or other chart?

A column chart shows one value per category. A histogram counts values in number ranges. If your data is already counted, a normal [column chart](https://www.m365.fm/community/u/mirko-p/blog/how-to-create-a-chart-in-excel/) of the table above is enough, and it gives you full control over the labels.

## If it doesn't work

- **There is only one bar, or the bins look wrong.** Set the bin width or number of bins yourself.
- **The chart counts nothing.** Check whether the values are stored as text. If so, convert them to numbers.
- **The Histogram option is missing.** Microsoft lists this chart for Microsoft 365 and Excel 2016 or later. In an older version, use FREQUENCY and a column chart.

To count by group and range in one table, a [pivot table](https://www.m365.fm/community/u/mirko-p/blog/how-to-create-a-pivot-table-in-excel/) is another option.

## Common mistakes

- Using a histogram for monthly totals. Use a column or line chart instead.
- Choosing bins that leave many empty bars.
- Reading the range labels wrongly. Check which limit has the square bracket.

## Sources

- [Create a histogram (Microsoft Support)](https://support.microsoft.com/en-us/excel/create-a-histogram)
- [FREQUENCY function (Microsoft Support)](https://support.microsoft.com/en-us/office/frequency-function-44e3be2b-eca0-42cd-a3f7-fd9ea898fdb9)
