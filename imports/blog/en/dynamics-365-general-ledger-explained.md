---
title: "Dynamics 365 General Ledger Explained: Setup, Postings, Close"
summary: "Dynamics 365 general ledger explained: the register of debit and credit entries per legal entity, its setup, how subledgers post to it and how year-end works."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [general-ledger, d365-finance-operations, chart-of-accounts, financial-dimensions, subledger, financial-close]
video: wq16uBF2ILY
video_title: "Dynamics 365 General Ledger   Simply Explained"
video_date: 2026-11-01
keypoints:
  - "The general ledger in Dynamics 365 Finance is a register of debit and credit entries that defines and manages a legal entity's financial records."
  - "Every legal entity needs its own ledger setup with a chart of accounts, a fiscal calendar and an accounting currency. A reporting currency is optional."
  - "Once transactions are posted in a legal entity, you can't change its chart of accounts, so plan the main accounts before go-live."
  - "An account structure holds one main account and up to 10 financial dimensions. Advanced rules raise the limit to 16 segments in total."
  - "Vendor posting profiles assign ledger accounts to all vendors, a vendor group or a single vendor, so users don't pick accounts by hand."
  - "Year-end close always creates an opening transaction: balance sheet accounts carry forward, profit and loss balances move to retained earnings."
faq:
  - q: "Can several legal entities share one chart of accounts in Dynamics 365 Finance?"
    a: "Yes. Any legal entity can use a shared chart of accounts, selected on the Ledger page of each legal entity. The balances still stay separate, because every legal entity keeps its own ledger and its own postings."
  - q: "Can I change the fiscal calendar after transactions are posted?"
    a: "Yes, but Microsoft requires you to run Recalculate ledger periods afterwards, preferably in batch mode. The chart of accounts is stricter: once a legal entity has posted transactions, it can't be changed at all."
  - q: "Can a year-end close be undone?"
    a: "Yes. On the Year-end close page you can reverse a close, which deletes the opening and closing vouchers created for that fiscal year. You can also rerun the close to carry later adjustments forward. Only a period set to permanently closed can't be reopened, so Microsoft recommends leaving that option off."
  - q: "Do I still need posting profiles if I use posting definitions?"
    a: "Yes. Posting definitions are switched on in the General ledger parameters and classify accounts and dimensions for supported documents. Microsoft states you must still define posting profiles for originating entries and for posting types that posting definitions don't support."
---

The Dynamics 365 general ledger is the register of debit and credit entries that holds a legal entity's financial records in Dynamics 365 Finance. Each legal entity has its own ledger, classified by a chart of accounts, a fiscal calendar and an accounting currency. Subledgers such as accounts payable feed it, and reports and the year-end close start from it.

## What is the general ledger in Dynamics 365 Finance?

In Dynamics 365 Finance, the general ledger is the central financial record of one legal entity. Microsoft Learn defines it as "a register of debit and credit entries" used to define and manage the legal entity's financial records, with every entry classified by an account from the chart of accounts.

Three terms matter from the start:

- **Legal entity:** the company that keeps its own books, files its own reports and carries its own tax obligations. A group with a UK and a German company has two ledgers.
- **Double entry:** every posting has a debit and a credit side of the same total. A debit of 100 to rent expense needs a credit of 100 somewhere else.
- **Voucher:** the reference that groups the lines of one posting, so you can trace a ledger amount back to the document that created it.

## What do you configure on the Ledger page?

Every legal entity needs its ledger configured under **General ledger > Ledger setup > Ledger** before anyone can post.

| Setting | Required? | What it does | Can you change it later? |
|---|---|---|---|
| Chart of accounts | Yes | Defines the main accounts the entity posts to | No, not after transactions are posted |
| Fiscal calendar | Yes | Splits the year into periods; posting fails without it | Yes, then run Recalculate ledger periods |
| Accounting currency | Yes | The currency the entity keeps its books in | Treat it as fixed (my recommendation) |
| Reporting currency | No | Records every transaction in a second currency too | Optional addition |
| Account structures | One or more per entity | Rules for valid main account and dimension combinations | Yes, but plan changes carefully |
| Balancing financial dimension | No, max one | Keeps a dimension such as business unit balanced in every entry | Must exist in all account structures |

Selecting a fiscal calendar creates a ledger calendar, where you set period and module statuses.

My rule of thumb: treat the chart of accounts and the accounting currency as go-live decisions, not settings you fix later.

## How do the chart of accounts and financial dimensions work together?

The chart of accounts says *what* an amount is. [Financial dimensions](https://www.m365.fm/entity/financial-dimensions/) say *who* or *where*. A main account such as travel expense stays one account, while department, cost center or location dimensions show which team spent the money.

Microsoft recommends grouping main accounts into operating accounts (revenues and costs) and balance accounts (assets and liabilities). Link them to main account categories so the default financial reports work without changes.

**Account structures** control which dimensions go with which main accounts. Microsoft documents these limits:

- Up to 11 segments per account structure: one main account and up to 10 financial dimensions.
- Advanced rules allow up to 16 segments in total, but budgeting doesn't use advanced rules.
- A main account value can exist in only one structure assigned to the ledger, otherwise activation reports an overlap.
- The **Validate** button runs only a limited check. Full overlap detection runs when you activate.

Any legal entity can share a [chart of accounts](https://www.m365.fm/entity/chart-of-accounts/). The main accounts are the same, but each entity's balances stay in its own ledger. Dimension values are limited to 30 characters, and custom dimensions are always shared across legal entities.

## How do subledgers post to the Dynamics 365 general ledger?

Subledgers hold the business detail and send only the accounting result to the general ledger. Accounts payable keeps vendor, due date and payment status. Accounts receivable, inventory, fixed assets and tax keep their own detail.

The link between both sides is the **posting profile**. A vendor posting profile assigns ledger accounts to all vendors, a vendor group or a single vendor, and applies when you create purchase orders, vendor invoices and payments. Dynamics 365 Finance picks the most specific match:

| Account code | Applies to | Search priority |
|---|---|---|
| Table | One vendor account | 1 |
| Group | A vendor group | 2 |
| All | Every vendor | 3 |

The **summary account** in the profile is the ledger account that collects the vendor balances, typically your accounts payable liability. If **Use posting definitions** is on, the posting definition for vendor invoices replaces it. A simple vendor invoice for office rent therefore debits rent expense and credits the vendor summary account, both under the same voucher. The invoice detail stays in accounts payable.

For supported documents, **posting definitions** can take over account classification. You turn them on with **Use posting definitions** in the General ledger parameters, and they are required for encumbrance accounting on purchase orders. Posting profiles are still needed for everything posting definitions don't cover.

If you reconcile bank accounts against these postings, the article on [bank reconciliation differences and payment schedules in D365 Finance](https://www.m365.fm/community/u/mirko-p/blog/d365-finance-bank-reconciliation-differences-payment-schedules/) covers the typical mismatches.

## Which general ledger tasks does finance run every period?

Beyond automatic postings, finance works directly in the ledger with journals, allocations and tax setup.

- **Journal entries** record adjustments that don't start in another module, such as an accrual for an electricity bill that arrives next month.
- **Ledger allocation rules** distribute balances or fixed amounts. Methods are fixed percentage, fixed weight, equally and basis. Basis allocates by an actual ledger balance, for example advertising cost by each department's share of sales. The **Process allocation request** step lets you preview the journal before you post or delete it.
- **Sales tax codes** hold the tax rates and rules, so the system calculates sales tax on documents instead of users doing it by hand.

My recommendation: preview every new allocation rule with real balances before you post it.

## How does year-end close work in the Dynamics 365 general ledger?

Year-end close runs under **General ledger > Period close > Year-end close**, based on a template from **General ledger > Ledger setup > Year-end close template setup**. You define the retained earnings main account per legal entity in that template.

- An **opening transaction** is always created. Balance sheet accounts carry their balances into the new year; profit and loss balances move into retained earnings.
- A **closing transaction** that brings profit and loss accounts to zero is optional, controlled by **Create closing transactions during transfer** in the General ledger parameters.
- You can rerun the close as often as needed to carry late adjustments forward, and you can reverse it.
- Periods set to **permanently closed** can't be reopened.

For groups, consolidation combines the results of several subsidiary legal entities into one view, whether the subsidiaries sit in the same database or in separate ones. Each entity still keeps its own ledger. If you move ledger data into Fabric for reporting, see [troubleshooting Dynamics 365 Finance Fabric Link](https://www.m365.fm/community/u/mirko-p/blog/troubleshoot-dynamics-365-finance-fabric-link-synapse-link-direct-lake/).

## Sources

- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/general-ledger
- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/configure-ledger
- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/plan-chart-of-accounts
- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/configure-account-structures
- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/financial-dimensions
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/vendor-posting-profiles
- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/posting-definitions
- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/ledger-allocation-rules
- https://learn.microsoft.com/en-us/dynamics365/finance/general-ledger/year-end-close
