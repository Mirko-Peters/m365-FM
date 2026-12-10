---
title: "What Is Dynamics 365 Finance? Modules, Process and Fit"
summary: "Dynamics 365 Finance is Microsoft's ERP finance app for ledger, payables, receivables, budgets, cash and reporting. Modules, process and fit explained."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [d365-finance-operations, dynamics-365, enterprise-resource-planning, dynamics-365-financial-reporting, dynamics-365-business-central]
video: BJQXIOrEA80
video_title: "Dynamics 365 Finance Simply Explained"
video_date: 2026-10-31
keypoints:
  - "Dynamics 365 Finance is Microsoft's finance app for managing invoices and payments, reporting on accounts and monitoring global financial operations."
  - "Its core modules are general ledger, accounts payable, accounts receivable, budgeting, cash and bank management, cost accounting and fixed assets."
  - "Three-way matching compares invoice prices with the purchase order and invoice quantities with the product receipts before an invoice is paid."
  - "Financial dimensions such as department, cost center or project become segments of the ledger account and allow reports by dimension."
  - "Budget control can check purchase requisitions, purchase orders and journals against available budget and warn or block when funds run out."
  - "Microsoft positions Business Central for small and mid-sized organizations; Finance targets larger, multi-entity and global finance operations."
faq:
  - q: "Is Dynamics 365 Finance the same as Dynamics 365 Finance and Operations?"
    a: "Not exactly. Dynamics 365 Finance is one app in Microsoft's finance and operations apps family, together with Supply Chain Management, Commerce and Human Resources. 'Finance and operations' is Microsoft's collective name for that family, and 'F&O' is the common shorthand for it. Finance covers the accounting side, while purchasing, inventory and warehousing come from Supply Chain Management."
  - q: "Can Dynamics 365 Finance handle several companies and currencies?"
    a: "Yes. A chart of accounts can be shared by any legal entity in the organization, and custom financial dimensions are always shared across legal entities. Legal entity overrides let you suspend dimension values that one company may not use, and foreign currency revaluation is part of payables and receivables."
  - q: "Does Dynamics 365 Finance replace Excel?"
    a: "No. Finance holds the official transactions, while Excel stays useful for analysis and data entry. Budget register entries, for example, can be created through an Excel template, and financial reports can be exported to Excel or PDF when you finalize them for audit."
  - q: "How do you get Dynamics 365 Finance data into Power BI or Fabric?"
    a: "Microsoft offers two routes through Dataverse. Link to Microsoft Fabric makes finance and operations tables available in Fabric through OneLake shortcuts, without your own storage account. Azure Synapse Link for Dataverse continuously exports the tables to Azure Data Lake Storage Gen2. Power BI then reads the data from Fabric or the lake. Build the reporting model on your financial dimensions so that totals can be reconciled with the trial balance."
---

Dynamics 365 Finance is Microsoft's enterprise finance application for recording, controlling and reporting every money movement in a company. It runs the general ledger, accounts payable and receivable, budgeting, cash and bank management, fixed assets and financial reporting in one system, so purchases, invoices and payments post to the same books instead of separate spreadsheets.

Microsoft describes it as a way to manage invoices and payments, get payment authorizations, verify payment status and report on accounts, while monitoring global financial operations in real time. This guide explains what each part does, how a purchase turns into a ledger entry, and when Finance is the right choice compared with Business Central.

## What does Dynamics 365 Finance include?

Dynamics 365 Finance includes the general ledger plus subledgers and tools that feed it. Microsoft's Finance documentation lists these capability areas:

| Module | What it does | Typical user |
|---|---|---|
| General ledger | Chart of accounts, main accounts, financial dimensions, journals, period close | Chief accountant, controller |
| Accounts payable | Vendor invoices, invoice matching, approval, vendor payments | AP clerk |
| Accounts receivable | Customer invoices, collections, customer payments | AR clerk, credit manager |
| Budgeting | Budget register entries, budget planning, budget control | Controller, department manager |
| Cash and bank management | Bank accounts, bank reconciliation, cash flow forecasting | Treasurer |
| Cost accounting, fixed assets, asset leasing | Cost allocation, asset depreciation, lease accounting | Cost accountant, asset accountant |
| Financial reporting | Balance sheet, income statement, cash flow, trial balance | Finance leadership |
| Globalization studio | Tax calculation, electronic invoicing, regulatory configuration | Tax and compliance team |

Finance is one of the [finance and operations apps](https://www.m365.fm/entity/d365-finance-operations/). Its cash flow forecast, for example, reads purchase orders, sales orders and inventory forecasts directly, so operational documents and the ledger stay connected.

## How does a purchase flow through Dynamics 365 Finance?

A purchase flows from requisition to purchase order, product receipt, vendor invoice, matching, payment and ledger posting. Each step reuses data from the previous one, so nobody retypes amounts.

1. **Purchase requisition:** an employee requests laptops. If budget control is set up for pre-encumbrances, the requisition reserves budget as a pre-encumbrance.
2. **Purchase order:** purchasing sends the order to the vendor. With encumbrances turned on, the reservation becomes an encumbrance.
3. **Product receipt:** the warehouse confirms what actually arrived.
4. **Vendor invoice:** entered manually or received electronically through a data entity.
5. **Invoice matching:** the system compares invoice, order and receipt.
6. **Payment:** accounts payable pays the vendor, for example through a payment proposal, and settles the invoice.

Microsoft defines two matching methods. **Two-way matching** compares invoice prices with the purchase order. **Three-way matching** also compares the invoice quantity with the quantity on the selected product receipts. Tolerances exist for net unit price, price totals, invoice totals and charges. When a line exceeds them, a match variance shows on the Vendor invoice page. Invoices that meet your criteria can be approved automatically through invoice matching, vendor invoice policies and workflow, and the rest go to an authorized reviewer.

Practical tip: use three-way matching for physical goods and two-way matching for services, where nobody posts a receipt.

## What are the general ledger, chart of accounts and financial dimensions?

The general ledger is the official record where every posted transaction ends up. A chart of accounts is the structured list of a legal entity's ledger accounts, grouped into operating accounts (revenues, costs) and balance accounts (assets, liabilities). Any legal entity in the organization can share the same chart of accounts.

Financial dimensions add the detail a main account can't carry. Microsoft describes them as values that "become segments within the ledger account", for example Department, Cost center or Purpose on an expense account. There are two types:

- **Custom dimensions** have values you maintain yourself, such as an internal cost center list. They're always shared across legal entities.
- **Entity-backed dimensions** take their values from a system entity such as Customers, Stores or Projects.

Account structures define which dimensions are allowed with which main accounts. Dimension values can be at most 30 characters long.

My recommendation: design dimensions around the questions leadership asks every month. A dimension nobody reports on is just extra data entry on every journal line.

## How do budgeting and budget control work in Dynamics 365 Finance?

The approved budget lives in **budget register entries**. Once budget balances are updated, an entry is complete and can't be reopened; corrections need a new entry.

Budget control is the part that stops overspending before it happens. You choose which source documents and journals are checked, such as purchase requisitions, purchase orders and journals, and define the budget funds available formula. Three over-budget options exist:

- **Allow over budget processing:** users in the over-budget permission group get a warning and can continue; everyone else is blocked.
- **Prevent processing at over budget threshold:** transactions pass up to a budget threshold percentage.
- **Prevent over budget processing:** nothing posts once available budget is exceeded.

## How does Dynamics 365 Finance forecast cash?

Cash flow forecasting estimates future cash needs from documents that are already in the system. Sources include open customer and vendor invoices, sales and purchase orders not yet invoiced, budget register entries, demand and supply forecasts, project forecasts and imported external data. This helps a profitable company see a cash shortfall coming when customers pay late.

Bank reconciliation sits in the same module. For typical issues there, see [Dynamics 365 Finance bank reconciliation differences](https://www.m365.fm/community/u/mirko-p/blog/d365-finance-bank-reconciliation-differences-payment-schedules/).

## What reports does Dynamics 365 Finance provide?

Financial reporting in Dynamics 365 Finance ships with 22 default reports, including Balance Sheet, Income Statement, Cash Flow, detailed and summary Trial Balance, Actual vs Budget and Budget Funds Available. Dimensions are available in reports immediately, and you can drill down from a total into the underlying data.

One caveat from Microsoft: drill-down detail is recalculated from current transactions, so it can differ from the original snapshot if records changed later. Export the final version to Excel or PDF for your audit file. The Financial period close workspace then tracks closing tasks across companies and people, with due dates, dependencies and history.

For dashboards beyond the ledger, a common route is to bring the data to Power BI through Link to Microsoft Fabric or Azure Synapse Link for Dataverse. When the numbers don't arrive, see [troubleshooting Dynamics 365 Finance data export to Fabric](https://www.m365.fm/community/u/mirko-p/blog/troubleshoot-dynamics-365-finance-fabric-link-synapse-link-direct-lake/).

## Dynamics 365 Finance vs Business Central: which fits?

Microsoft describes [Business Central](https://www.m365.fm/entity/dynamics-365-business-central/) as a business management solution for small and mid-sized organizations. Finance targets larger organizations with many legal entities, countries, currencies and deeper control requirements such as budget control, cost accounting and global tax services.

My rule of thumb: if one finance team runs a handful of companies in one or two countries, start the evaluation with Business Central. If you consolidate many legal entities, need configurable budget control on requisitions, or must meet electronic invoicing rules in several countries, Finance is the better fit.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/finance/
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching
- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/plan-chart-of-accounts
- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/financial-dimensions
- https://learn.microsoft.com/en-us/dynamics365/finance/budgeting/basic-budgeting-overview-configuration
- https://learn.microsoft.com/en-us/dynamics365/finance/budgeting/budget-control-overview-configuration
- https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/cash-bank-management
- https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/cash-flow-forecasting
- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/financial-reporting-getting-started
- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/financial-period-close-workspace
- https://learn.microsoft.com/en-us/dynamics365/business-central/
- https://learn.microsoft.com/en-us/dynamics365/fin-ops-core/fin-ops/
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-view-in-fabric
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-select-fno-data
