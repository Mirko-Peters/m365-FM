---
title: "Dynamics 365 Sales Forecasting: How It Works, Step by Step"
summary: "Dynamics 365 Sales forecasting rolls opportunity amounts, close dates and forecast categories up a hierarchy and compares the total with quota."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [sales-forecasting, dynamics-365-sales, forecast-category, forecast-grid, sales-opportunity]
video: PLyuMmm4Tnk
video_title: "Dynamics 365 Sales Forecasting: From Spreadsheets to Real-Time Data"
video_date: 2026-12-12
keypoints:
  - "Forecasting in Dynamics 365 Sales combines pipeline activity, forecast categories, quotas and hierarchy rollups into a near real-time view of expected revenue."
  - "Every new opportunity starts in the Pipeline forecast category. Sellers move it to Best case or Committed as customer confidence grows."
  - "Omitted removes an opportunity from all forecast totals while the record and its history stay in Dynamics 365 Sales."
  - "Won and Lost are set automatically when an opportunity is closed through the Close Opportunity dialog and should not be selected by hand."
  - "Microsoft offers three forecast templates: org chart (based on the Manager field of the User table), product and territory."
  - "Without a configured forecast, users see an out-of-the-box forecast for the current month that cannot be customized, deleted or deactivated."
  - "Microsoft states that forecasting must not be used for employment decisions such as compensation, rewards or seniority."
faq:
  - q: "How often does the Dynamics 365 Sales forecast refresh?"
    a: "Changes made on the Forecasts page, including adjusted values, show immediately. Changes made on opportunities are reflected by the end of the day for the current period. Past and future periods only update when someone runs a manual recalculation."
  - q: "Can I run more than one forecast at the same time?"
    a: "Yes. Microsoft Learn says you can activate several forecast configurations at once, for example a revenue-based org chart forecast next to a product forecast. Each forecast is independent, so changing one does not affect the other."
  - q: "Why can't I find the Forecast Category field on my opportunity?"
    a: "By default the Forecast Category field is only on the Opportunity form. If your team uses a different or custom form, switch to the Opportunity form or ask your admin to add the field."
  - q: "Does forecasting work on the mobile app or in GCC?"
    a: "No. Microsoft Learn states that forecasting is not supported on mobile devices or in Government Community Cloud (GCC). Plan forecast reviews in the web version of Sales Hub."
  - q: "How often are forecast predictions recalculated?"
    a: "With premium forecasting, the Prediction column is recalculated automatically every seven days. You cannot trigger that recalculation manually, so do not expect predictions to react to a change you made this morning."
---

Dynamics 365 Sales forecasting gives a sales team one shared, near real-time view of expected revenue. It reads the opportunities sellers already maintain (amount, close date, owner and forecast category), rolls them up a hierarchy such as an org chart or territory, and compares the result with quota, so gaps show up before the period ends. An admin sets it up once under **Forecast configuration**; sellers and managers then work in the forecast grid under **Performance** > **Forecasts**.

## What is Dynamics 365 Sales forecasting?

Forecasting is a built-in feature of Dynamics 365 Sales that turns open opportunities into a revenue projection per period. It helps sellers see whether they are on track and helps managers spot risk early.

Two terms are worth keeping apart:

- **Quota** is the target amount set for an owner for a forecast period. It is the line the team aims to cross.
- **Forecast** is the working estimate of how much of that target the current pipeline is likely to deliver. It changes every time a deal moves, slips or dies.

A quota says what you need. A forecast says whether your open [opportunities](https://www.m365.fm/entity/sales-opportunity/) give you a realistic route to it.

## What data does a sales forecast use?

A forecast uses four values on each opportunity: expected amount, expected close date, owner and forecast category. If any of them is stale, the forecast is wrong.

The close date decides which period a deal counts in. The amount decides how much it adds. The category decides which column it lands in. The owner decides where it rolls up in the hierarchy. For how opportunities move from lead to closed, see [Dynamics 365 opportunity management](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-opportunity-management-explained/).

## What are the forecast categories in Dynamics 365 Sales?

[Forecast categories](https://www.m365.fm/entity/forecast-category/) are confidence labels on an opportunity. They tell the system which forecast column includes the amount and tell the team how much weight to give it.

| Category | Confidence | Use it when | Set by |
|---|---|---|---|
| Pipeline (default) | Low | The deal is new, early or stalled | Seller |
| Best case | Medium | The customer is actively evaluating, quotes or real conversations have happened, but there is no commitment | Seller |
| Committed | High | The customer gave a verbal or contractual commitment and you mainly wait for paperwork or approvals | Seller |
| Omitted | Excluded | The deal is on hold, irrelevant to this period, or should be taken out temporarily | Seller |
| Won | Closed | The opportunity was closed as won | System, automatically |
| Lost | Closed | The opportunity was closed as lost | System, automatically |

To change the category, open the opportunity, switch to the **Opportunity** form if needed, pick a value in **Forecast Category** and select **Save**. Never pick Won or Lost by hand. Microsoft warns that doing so can make the opportunity disappear from the forecast or produce wrong rollup values. Close the deal through the **Close Opportunity** dialog instead, and the category follows.

My rule of thumb: Committed needs a sentence you could say out loud in the review, such as "the customer approved the price and the contract is in their legal review". If the only evidence is hope, it belongs in Best case.

## How does the forecast grid work?

The [forecast grid](https://www.m365.fm/entity/forecast-grid/) is the main forecasting view. In Sales Hub, go to **Performance** > **Forecasts**. In an org chart forecast, each row is a user from the hierarchy, and expanding a manager shows the direct reports whose numbers roll up into that row.

The default columns are Quota, Committed, Best Case, Pipeline, Omitted, Won and Lost. There is no separate "gap" column. Microsoft's guidance is to compare Quota with Committed to see the gap that still has to be closed.

Changes made on the Forecasts page show immediately, while changes on opportunities reach the current period by the end of the day.

The grid is more than totals. Managers can open the opportunities behind a number, and they can adjust a forecast value for something not yet in the system, such as a verbal commitment or a paused deal expected to return. The review question becomes "what changed on this deal?"

### Which forecast template should I choose?

Choose the template that matches the question leadership asks most often. Microsoft offers three:

- **Org chart forecast**: rolls up by reporting lines, using the Manager field of the User table.
- **Territory forecast**: rolls up by the sales territory hierarchy.
- **Product forecast**: rolls up by the product hierarchy.

You can run several independent forecasts at the same time.

Start with one org chart forecast for the current quarter and add other views once the team trusts it.

## How do you set up forecasting in Dynamics 365 Sales?

An administrator configures forecasts in Sales Hub under **Change area** > **App Settings** > **Performance management** > **Forecast configuration**. The wizard walks through seven steps:

1. Select a template.
2. Define and schedule the forecast model.
3. Provide access permissions.
4. Configure columns and layouts.
5. Configure drill-down entities.
6. Configure advanced settings.
7. Activate the forecast and upload data such as quotas.

Before anyone configures anything, users already see an out-of-the-box forecast for the current month. It cannot be customized, deleted or deactivated, so treat it as a preview, not your production forecast. If you use a custom app, the forecast grid and configuration pages do not appear in the solution list and have to be added to the sitemap manually. If the feature is missing completely, check licensing and roles. Microsoft Learn does not name a specific plan for forecasting. It points to the [Dynamics 365 Sales comparison table](https://www.microsoft.com/dynamics-365/products/sales/pricing#comparison-table) and the [Dynamics 365 licensing guide](https://go.microsoft.com/fwlink/?LinkId=866544). Admins need the administration and customization roles to configure forecasts, and sellers need the primary sales roles to use them.

## Does Dynamics 365 Sales forecasting use AI?

Yes, with premium forecasting, but AI is a second opinion, not the forecast itself. Premium forecasting uses AI models that look at historical data and the sales pipeline to predict revenue outcomes. Its **Prediction** column shows where the period is likely to land and is recalculated automatically every seven days. Premium forecasting requires a specific Dynamics 365 Sales license, which Microsoft Learn does not name; check the licensing guide. The Prediction column is only available when premium forecasting is licensed, and the feature is not available in GCC, France or India.

Neither the forecast nor its predictions fix bad data. A deal marked Committed whose customer paused the project until next year rolls up perfectly and still points the business in the wrong direction.

Microsoft also sets a clear boundary: forecasting is meant to help managers improve team performance and must not be used for decisions about employment, compensation, rewards or seniority.

## How do you keep a sales forecast accurate?

A forecast is only as current as its last update. A weekly rhythm that holds up:

- **During the week:** sellers update amount, close date, owner and category whenever the customer situation changes.
- **Before the review:** managers check which deals moved forward, which slipped and whether Committed still covers the gap to quota.
- **In the review:** every Committed deal gets the question "what exactly did the customer agree to, and what is left?"
- **When a deal stalls:** move it to Omitted or a later close date instead of leaving it inflating this period.

## Sources

- [Overview of sales forecasting (Microsoft Learn)](https://learn.microsoft.com/en-ca/dynamics365/sales/project-accurate-revenue-sales-forecasting)
- [Capture forecast category for opportunity (Microsoft Learn)](https://learn.microsoft.com/en-ca/dynamics365/sales/capture-forecast-category-opportunity)
- [Configure forecasts in your organization (Microsoft Learn)](https://learn.microsoft.com/dynamics365/sales/configure-forecast)
- [Select a forecasting template (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/select-template-forecast)
- [View a forecast (Microsoft Learn)](https://learn.microsoft.com/en-ca/dynamics365/sales/view-forecasts)
- [Forecasting FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/faq-forecasting)
- [Enable premium forecasting (Microsoft Learn)](https://learn.microsoft.com/en-us/dynamics365/sales/configure-premium-forecasting)
