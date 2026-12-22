---
title: "Power BI Bidirectional Cross-Filtering: When to Use It"
summary: "Power BI bidirectional cross-filtering fits bridging tables and one-to-one links. For slicers, use a visual-level filter; for one measure, CROSSFILTER."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [power-bi-relationships, star-schema, dax-calculate-function, power-bi, semantic-model]
video: wFalG6BCLx0
video_title: "Power BI data modeling   fix your star schema, DAX, and relationships to eliminate the $10,000 perfo"
video_date: 2026-12-08
keypoints:
  - "Bidirectional cross-filtering lets filters travel both ways across a Power BI relationship. You set it with Cross filter direction = Both."
  - "Microsoft recommends minimizing bidirectional relationships because they can slow model queries and confuse report users."
  - "A many-to-many relationship between two dimensions needs a bridging table and one relationship set to Both."
  - "To hide slicer items without data, add a measure as a visual-level filter on the slicer and set it to \"is not blank\". The relationship stays at Single."
  - "The DAX function CROSSFILTER turns on two-way filtering for one measure and leaves the model relationship at Single."
  - "Row-level security filters in a single direction by default, even when the relationship is set to Both."
faq:
  - q: "Why can't I change a one-to-one relationship to Single?"
    a: "Power BI only offers Both for one-to-one relationships. Microsoft generally doesn't recommend creating them. If both tables describe the same entity, consider merging them into one table in Power Query, which removes the relationship and the question of direction."
  - q: "Can CROSSFILTER switch a relationship to Single or turn it off?"
    a: "Yes. The direction argument accepts OneWay and None as well as Both. OneWay can't be used on one-to-one relationships, and many-to-many cardinality needs OneWay_LeftFiltersRight or OneWay_RightFiltersLeft instead. The function overrides the setting stored in the model while the measure is evaluated. None stops filters from passing along that relationship, but only for that calculation."
  - q: "Does CROSSFILTER work in DirectQuery?"
    a: "It works in measures. Microsoft states that the function isn't supported in DirectQuery mode when it is used in calculated columns or row-level security rules."
  - q: "What happens if Power BI finds two filter paths between the same tables?"
    a: "Power BI ranks the paths by priority and then by weight, and follows the winner. If two paths have the same priority and weight, it returns an ambiguous path error. A path chosen by ranking gives no error, so you may not notice which route the filter took."
  - q: "Is a many-to-many cardinality relationship better than a bridging table?"
    a: "For relating two dimensions, usually not. Microsoft ranks many-to-many through an intermediary table with at least one bidirectional relationship ahead of many-to-many cardinality for performance. Many-to-many cardinality also creates a limited relationship, where RELATED can't fetch one-side values."
---

Power BI bidirectional cross-filtering lets a filter travel both ways across a relationship. Use it when a bridging table connects two dimensions, and accept it on one-to-one relationships, where Power BI allows nothing else. For slicers that should only show items with data, use a visual-level filter. For a single calculation, use the DAX function `CROSSFILTER`. Leave every other relationship at Single.

Many two-way relationships exist only for convenience: a slicer looked wrong, so someone chose Both.

## What is bidirectional cross-filtering in Power BI?

Bidirectional cross-filtering is a relationship setting that lets filters pass in both directions between two related tables. In Power BI Desktop it is the **Both** option under **Cross filter direction**.

With the default, **Single**, a filter on `Product` reaches `Sales`, but a filter on `Sales` doesn't reach `Product`. With Both, it does. If `Customer` also filters `Sales`, a customer selection now travels through the fact table and shortens the product list.

The available options depend on cardinality:

| Cardinality | Cross filter options |
|---|---|
| One-to-many or many-to-one | Single or Both |
| One-to-one | Both only |
| Many-to-many | Single in either direction, or Both |

## When should you use bidirectional cross-filtering in Power BI?

Use Both when a filter must cross a bridging table. For the other common reasons, Microsoft's guidance points to a solution that leaves the relationship at Single.

| What you need | Best option | Set the relationship to Both? |
|---|---|---|
| Relate two dimensions many-to-many | Bridging table | Yes, on one relationship |
| One-to-one relationship | Keep it, or merge the tables | Always Both, no choice |
| Slicer shows only items with data | Visual-level filter with a measure | No |
| One measure counts a dimension through the fact table | `CROSSFILTER` in the measure | No |
| Same total appears in every row | Check the relationship path first | Only across a bridging table |

My rule of thumb: outside one-to-one relationships, if you can't name the bridging table, you don't need Both. For the last row, start with [fixing Power BI relationships that show wrong numbers](https://www.m365.fm/community/u/mirko-p/blog/power-bi-relationships-not-working-fix-wrong-numbers/).

### How does a bridging table use Both?

A bridging table stores one row per pair, such as one row for each customer and account. Microsoft's example is a bank where customers share accounts:

- `Customer` filters `AccountCustomer` (one-to-many, Single).
- `Account` and `AccountCustomer` are related one-to-many, set to **Both**.
- `Account` filters `Transaction` (one-to-many, Single).

A customer filter reaches the bridge, crosses back to `Account` and continues to the transactions. Without Both on that one relationship, every customer shows the same overall total.

Expect totals that don't add up. In Microsoft's example the customers show 75 and 275, but the total is 275, because a shared account counts for each owner. The result is correct: the balances are non-additive. Hide the bridging table unless it holds columns that report users need.

## Why is bidirectional filtering a problem in Power BI?

Microsoft recommends minimizing bidirectional relationships for two reasons: they can hurt query performance, and they can confuse report users. Ambiguous filter paths are a third risk.

- **Performance.** Two-way relationships can slow down queries against the model. Also check [other causes of slow Power BI reports](https://www.m365.fm/community/u/mirko-p/blog/power-bi-report-slow-causes-fixes/).
- **Ambiguity.** Both can create several filter paths between two tables. Power BI Desktop may refuse the change with an error, but Microsoft notes that it sometimes allows ambiguous paths. Power BI then picks one by priority and weight.
- **User confusion.** Slicer options appear and disappear as people click other slicers, and some users don't understand why.

The risk rises when two fact tables share dimensions, for example sales and budget. Microsoft advises against Both in this pattern. A clean [star schema](https://www.m365.fm/entity/star-schema/) with Single relationships avoids it.

## How do you show only slicer items with data in Power BI?

Filter the slicer itself. The relationship stays at Single, and the slicer still hides items that have no matching rows.

1. Create a measure on the fact table: `Total Quantity = SUM(Sales[Quantity])`.
2. Select the slicer and open the **Filters** pane.
3. Add `Total Quantity` as a visual-level filter on the slicer.
4. Set the condition to **is not blank** and apply it.

This affects one visual instead of the whole model. My recommendation: replace two-way relationships of this type first, because report users should see the same slicer options afterward.

## How do you use CROSSFILTER instead of a bidirectional relationship?

Put `CROSSFILTER` inside `CALCULATE`. It changes the filter direction only while that measure is evaluated. Microsoft uses this example to count the customer countries in which each product was sold:

```dax
Different Countries Sold =
CALCULATE(
    DISTINCTCOUNT(Customer[Country-Region]),
    CROSSFILTER(
        Customer[CustomerCode],
        Sales[CustomerCode],
        BOTH
    )
)
```

A product filter reaches `Sales`, then crosses to `Customer`, so the measure counts only countries with a sale of that product.

Two rules matter in practice:

- The relationship must already exist. The function identifies it by its two end columns and returns an error if they aren't part of the same relationship.
- In nested `CALCULATE` expressions, the innermost `CROSSFILTER` wins if there is a conflict.

New to `CALCULATE`? Read [what DAX is and how it works](https://www.m365.fm/community/u/mirko-p/blog/what-is-dax-power-bi-beginners-guide/) first.

## Does bidirectional cross-filtering affect row-level security?

Not by default. Row-level security uses single-direction filters whether the relationship is set to Single or Both.

To change that, edit the relationship and select **Apply security filter in both directions**. Microsoft points to this option for dynamic row-level security based on a username or login ID. If a table takes part in several bidirectional relationships, you can select the option for only one of them. Microsoft also warns about query performance, so test with realistic roles and data volumes before you publish.

## How do you turn bidirectional cross-filtering on or off in Power BI?

In Report view, open **Manage relationships** on the **Modeling** ribbon, select a relationship and choose **Edit**. Set **Cross filter direction** to **Both** or **Single**. In Model view, you can double-click the line between two tables instead.

My cleanup order for an existing model:

1. Save a copy and note the results of your most important visuals.
2. List every relationship set to Both and write down why it exists.
3. Keep those that cross a bridging table, and leave one-to-one relationships as they are.
4. Change one of the others to Single, then compare the noted results.
5. If a slicer grows too long, add the visual-level filter. If a measure changes, add `CROSSFILTER` to that measure.
6. Repeat one relationship at a time, then test row-level security roles again.

## Sources

- [Bi-directional relationship guidance (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/guidance/relationships-bidirectional-filtering)
- [Model relationships in Power BI Desktop (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-relationships-understand)
- [Create and manage relationships in Power BI Desktop (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/transform-model/desktop-create-and-manage-relationships)
- [Many-to-many relationship guidance (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/guidance/relationships-many-to-many)
- [One-to-one relationship guidance (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/guidance/relationships-one-to-one)
- [CROSSFILTER function (Microsoft Learn)](https://learn.microsoft.com/en-us/dax/crossfilter-function-dax)
- [Row-level security with Power BI (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
