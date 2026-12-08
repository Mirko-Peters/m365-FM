---
title: "Dynamics 365 Finance Financial Reporting: Build Statements"
summary: "Dynamics 365 Finance financial reporting turns ledger balances into statements: setup, row, column and report definitions, reporting trees and schedules."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-financial-reporting, d365-finance-operations, general-ledger, power-bi]
video: 0dvg0uaCF4w
video_title: "Dynamics 365 Finance: General Ledger & Reporting Masterclass"
video_date: 2026-10-20
keypoints:
  - "Financial reporting is the Dynamics 365 Finance add-in for creating, maintaining, deploying and viewing financial statements from general ledger data."
  - "A report definition combines a row definition (what is reported), a column definition (which periods and amounts) and optionally one reporting tree."
  - "A column definition holds 2 to 255 columns and needs at least one DESC column and one amount column of type FD, WKS or CALC."
  - "Microsoft ships 22 default reports that use the default main account categories, so clean categories make them usable almost immediately."
  - "Generated reports expire after 90 days by default; since release 10.0.45 drill-down detail is recalculated from current transaction data."
  - "Uninstalling the Financial reporting add-in permanently deletes all reports, report designs and configurations, and recovery isn't supported."
faq:
  - q: "Who can create or change financial reports in Dynamics 365 Finance?"
    a: "The Maintain financial reports duty is assigned to the Accounting Manager, Accounting Supervisor, Financial Controller and Budget Manager roles. CEO, CFO and Accountant get the Generate financial reports duty. Report security itself is maintained by the Security administrator role."
  - q: "Why does my new main account not show up in a financial report?"
    a: "The row definition or reporting tree probably doesn't include it, for example because the account isn't in a main account category that the rows use. Report Designer can identify accounts or dimensions that you omitted from report building blocks, so check new accounts there before the month-end package."
  - q: "Can I keep a financial report forever as an audit copy?"
    a: "You can set a report to never expire, but drill-down detail is recalculated from current data since release 10.0.45. For an unchangeable record of a closed period, export the final report to Excel or PDF and store that file in your records process."
  - q: "Can financial reports show a different currency?"
    a: "Yes. In the report viewer, select Currency on the Action Pane to display the report in any reporting currency configured in Finance. Currency codes and symbols in the report design update to match."
  - q: "How many reports can run at the same time?"
    a: "Up to 3 reports process at once per Financial report process service instance and up to 5 per environment. The queue works first in, first out, so large month-end batches are best run as a report group or a schedule."
---

Dynamics 365 Finance financial reporting is the add-in for creating, maintaining, deploying and viewing financial statements from general ledger data. Each statement is built from four reusable parts: a row definition that lists what you report, a column definition that sets periods and amounts, an optional reporting tree for companies or departments, and a report definition that ties them together. Start from one of the 22 default reports and change only what your company needs.

Financial reporting doesn't post anything. Invoices, payments and journals post to the [general ledger](https://www.m365.fm/entity/general-ledger/), and [financial reporting](https://www.m365.fm/entity/dynamics-365-financial-reporting/) reads those balances afterward. That is why the quality of your statements depends on your main accounts, categories and dimensions long before anyone opens Report Designer.

## What do you need before you build financial reports in Dynamics 365 Finance?

Each legal entity needs a fiscal calendar, a ledger, a chart of accounts, a currency and at least one posted transaction. MainAccount must also be in the **Selected** column on **General ledger > Ledger setup > Financial reporting setup**.

The same setup page has two tabs. **Dimensions** sets the order in which financial dimensions appear when people design and view reports. **Attributes** lets you use Vendors and Customers as filters and design attributes; Microsoft notes this only helps if you don't enter several vendors or customers in one voucher, and it adds integration time.

The add-in itself is installed from the Power Platform admin center (**Environments > your environment > Resources > Dynamics 365 apps > Install app > Microsoft Dynamics 365 Financial Reporting**). Treat it as permanent: uninstalling it deletes every report, report design and configuration, and Microsoft doesn't support recovery.

My rule of thumb: fix main account categories and the dimension order first. A tidy setup page saves more time than any clever row formula later.

## How do row, column and report definitions work together?

A report definition is the named report you generate. It points to one row definition and one column definition, and it can link to one reporting tree. You build these building blocks in Report Designer, which downloads to your device when you select **New** on the financial reports list.

| Building block | Answers | Typical content |
|---|---|---|
| Row definition | What are we reporting? | Revenue, cost of sales, gross margin, expenses, totals |
| Column definition | How do we view it? | Current period, year to date, budget, difference |
| Reporting tree | For which part of the organization? | Legal entities, regions, departments with a rollup |
| Report definition | Which parts belong together? | Name, linked building blocks, generation options |

The value is reuse. One income statement row definition can run with a monthly layout, a year-to-date layout and a prior-year layout without rebuilding the account structure each time.

### How does a row definition use main account categories?

Rows can point to main account categories instead of listing every account. Microsoft's **Income Statement – Default** uses the row definition **Summary Income Statement – Default**, which is built with the Main Account Category dimension, so anyone can generate it without changes. A new bank or expense account then appears on the matching line as soon as it's assigned to the right category.

### What goes into a column definition?

A column definition contains 2 to 255 columns and needs at least one **DESC** column (the row description) and one amount column (**FD**, **WKS** or **CALC**). The most common types are:

- **FD** shows financial data. You set the book code (actual, budget or statistical), the fiscal year (for example `BASE` or `BASE-1`), the period and the periods covered: **PERIODIC**, **PERIODIC/BB**, **YTD** or **YTD/BB**.
- **CALC** shows a formula result, such as `A-C` for actual minus budget. Formulas can be up to 1,024 characters and use `+`, `-`, `*`, `/` and ranges.
- **ACCT**, **ROW**, **ATTR**, **FILL** and **PAGE** display account codes, row codes, attributes, fill characters or a page break.

My recommendation: use relative periods like `BASE` and `BASE-1`. Microsoft advises against fixed period numbers because they make the column definition less flexible.

## When do you need a reporting tree?

Use a reporting tree when one report must show several legal entities, regions or departments plus a total. A tree is a hierarchy of reporting units: detail units read financial data, summary units roll up their children. For a report definition with a tree, the system generates one report per unit plus one for the summary level.

Rules that matter in practice:

- A report definition links to only one reporting tree at a time, but you can create as many trees as you like.
- A reporting unit can't have two parents. To split amounts, create a second unit with the same dimension and set **Rollup %** as a whole number (`25` means 25%).
- Don't assign dimensions to both parent and child units, or amounts can be counted twice.

## How do you generate, schedule and read financial reports?

Go to **General ledger > Inquiries and reports > Financial reports**, select a report, select **Generate** and enter the report date. A default report opened for the first time is generated for the previous month.

For month end, combine reports in a **report group** or create a **report schedule** that runs daily, weekly, monthly or yearly. Scheduled runs use the credentials of the user who created the schedule; if those credentials expire, the affected reports aren't generated until someone updates them under **Permissions**.

In the viewer you can add dimension or attribute filters, switch the currency, show summary lines only, and drill from a total to account level, then to transactions or the voucher transaction inquiry. **Export** sends the report to Excel; **Print** creates a PDF.

Two maintenance facts catch teams off guard. New reports expire after 90 days by default; the only alternative is never expire. And since release 10.0.45, rerunning or drilling into a saved report recalculates the detail from current transactions, while saved top-level balances stay as they were. Export final period reports to Excel or PDF if auditors need the original detail.

## Where do Power BI and Excel fit next to financial reporting?

Financial reporting is for formal statements with fixed rows, periods and drill-down to the ledger. [Power BI](https://www.m365.fm/entity/power-bi/) suits interactive trend questions across finance data, for example on data you export with Fabric link; see [troubleshooting Dynamics 365 Finance Fabric link](https://www.m365.fm/community/u/mirko-p/blog/troubleshoot-dynamics-365-finance-fabric-link-synapse-link-direct-lake/) if that pipeline breaks. Excel stays useful for checks, but it shouldn't be where the monthly statement is rebuilt from scratch.

Before every month-end package, generate a default report, compare it line by line with your trial balance, and use Report Designer to check for accounts or dimensions that no building block covers. If reconciliation differences come from the bank side, the [bank reconciliation guide](https://www.m365.fm/community/u/mirko-p/blog/d365-finance-bank-reconciliation-differences-payment-schedules/) covers the usual causes.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/financial-reporting-getting-started
- https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/analytics/financial-reporting-intro
- https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/analytics/column-definitions-financial-reports
- https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/dev-itpro/analytics/financial-reporting-tree-definitions
- https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/fin-ops/analytics/generate-financial-report
- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/view-financial-reports
- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/income-statement-financial-report
