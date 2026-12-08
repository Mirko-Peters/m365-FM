---
title: "Dynamics 365 Accounts Receivable: From Invoice to Collections"
summary: "Dynamics 365 accounts receivable tracks customer invoices and incoming payments, from billing and settlement to credit holds, collections and write-offs."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-accounts-receivable, credit-and-collections, d365-finance-operations, dynamics-365]
video: qFiEd7TnHDY
video_title: "Dynamics 365 Accounts Receivable: The Complete Beginner's Guide"
video_date: 2026-10-16
keypoints:
  - "Accounts receivable in Dynamics 365 Finance tracks customer invoices and incoming payments, from the posted invoice to the settled balance."
  - "Customer invoices come from sales orders, from packing slips for what has shipped so far, or as free text invoices without a sales order."
  - "Settlement applies a payment to an invoice. A smaller payment closes the payment and leaves the rest of the invoice open."
  - "Credit management checks sales orders against blocking rules, such as days overdue or the portion of available credit used, and puts failing orders on credit hold."
  - "The Collections page shows a customer's cases, open transactions and activities in one place and requires an aging snapshot first."
  - "Customer payment predictions estimate the probability that an invoice is paid on time, late or very late, based on payment history."
faq:
  - q: "Do I have to settle every customer payment by hand?"
    a: "No. If automatic settlement is turned on in the Accounts receivable parameters, a payment posted without settlement is settled against open transactions. It only works within the same legal entity. Payments for several companies need manual settlement or centralized payments."
  - q: "Can a sales order on credit hold still ship?"
    a: "Not until it is released. On the All credit holds list, a user picks a release reason and review date and releases the order with posting or without posting. Orders placed on a forced credit hold can't be released automatically."
  - q: "What happens to an invoice the customer will never pay?"
    a: "You write it off with Write off on the Collections page or on the Aged balances, Customers or Open customer invoices pages. The write-off account is stored on the customer posting profile, and the transaction is created in the transaction currency."
  - q: "Can Copilot help collections agents write reminder emails?"
    a: "Yes, in the Collections coordinator workspace. With the Collections coordinator workspace and Collections coordinator summary features on in Feature management and the Copilot in Microsoft Dynamics 365 Finance app installed in Dataverse, the workspace shows an AI-generated summary and Create reminder email drafts an email. Microsoft says you are responsible for reviewing the draft before you send it."
  - q: "Does credit management cover free text invoices?"
    a: "Only partly. Microsoft states that free text invoices, point-of-sale orders and call center orders use temporary credit limits and insurance or guarantees, but not blocking rules or the credit hold list. Project invoices aren't supported."
---

Dynamics 365 accounts receivable is the part of Dynamics 365 Finance that tracks what customers owe you and the payments they send back. It turns a sale into a posted customer invoice, settles incoming payments against open invoices, stops risky orders through credit management, and gives collections agents one place to chase overdue balances.

Microsoft Learn puts the scope in one sentence: use Accounts receivable "to track customer invoices and incoming payments". This guide follows one customer balance through that cycle. The vendor side (money you owe) is handled in Accounts payable.

## How does Dynamics 365 accounts receivable work?

Accounts receivable works in five stages: customer setup, invoicing, payment and settlement, credit control, and collections. Each stage writes to the same customer account, so sales, finance and collections see one balance.

| Stage | What happens | Key feature in Dynamics 365 Finance |
|---|---|---|
| 1. Customer setup | Rules for billing and posting are stored | Customer groups, terms of payment, customer posting profiles |
| 2. Invoicing | A sale becomes an open balance | Sales order invoice, packing slip basis, free text invoice |
| 3. Payment | Cash is recorded and matched | Customer payments, Settle transactions, centralized payments |
| 4. Credit control | New orders are checked before they ship | Blocking rules, All credit holds list |
| 5. Collections | Overdue balances are followed up | Collections page, collection letters, write-off, payment predictions |

## How do you set up customers for accounts receivable?

A customer needs a customer group, terms of payment and a posting profile before invoices post cleanly. Customer groups bundle "terms of payment, settle periods, inventory posting ledger accounts, sales tax group, and default account setup" for customers that share them.

A customer posting profile assigns ledger accounts and document settings to one customer (**Table**), a customer group (**Group**) or all customers (**All**). The system picks the most specific match in that order. The **Summary account** is the accounts receivable trade account for the **Customer balance** posting type. You set the default profile on the **Ledger and Sales Tax** tab of **Accounts receivable parameters**.

My rule of thumb: one **All** profile plus a few **Group** profiles covers most companies. Customer-level profiles are hard to audit later.

## How do you create customer invoices in Dynamics 365?

Customer invoices come from sales orders or are entered as free text invoices. Microsoft Learn describes three types:

- **Customer invoice for a sales order:** based on order lines with item numbers.
- **Free text invoice:** not related to a sales order. You can't enter an item number, you must enter sales tax information, and you can distribute amounts to several ledger accounts.
- **Pro forma invoice:** an estimate printed before posting, for either type above.

To bill only what has shipped, set **Quantity** to **Packing slip** when you post. The invoice then covers the packing slip lines shipped to date, even if the order isn't complete. The sales order changes to **Invoiced** only when both the invoice remainder and the deliver remainder are zero.

For volume, select several orders on the **Sales order** list page and use **Generate invoices**. The **Summary update for** setting decides whether you get one invoice per order, per invoice account or per packing slip. Recurring charges belong in recurring invoices or in Subscription billing, which handles "recurring billing through billing schedules".

## How are customer payments matched to invoices?

Settlement matches a payment to the invoice it pays. Microsoft defines it as applying "the transactions on one document" to "the transactions on another document" to change both balances.

Customers can pay by bills of exchange, cash, checks, credit cards and electronic payments. When payment clerks record a customer payment, they mark the invoices to settle on the **Settle transactions** page, manually or with **Mark by priority**. You can also settle later from **All customers** or the customer's **Transactions** page.

Partial payments stay visible. If the payment is smaller than the invoice, the payment closes and the invoice stays open with the difference. If it's larger, the invoice closes and the payment stays open.

With **automatic settlement** turned on in **Accounts receivable parameters**, unsettled payments settle when they post, but only within the same legal entity. For groups where one company collects cash for others, centralized payments record a payment in one legal entity on behalf of another. Matching the payment to the bank statement is a separate step; see [bank reconciliation differences in Dynamics 365 Finance](https://www.m365.fm/community/u/mirko-p/blog/d365-finance-bank-reconciliation-differences-payment-schedules/).

My recommendation: settle at entry whenever the remittance names the invoices. An unsettled payment next to an open invoice makes the customer look overdue and triggers needless reminders.

## How does credit management stop risky orders?

Credit management checks each sales order against blocking rules and puts failing orders on credit hold. The rules live under **Credit management > Setup > Credit management setup > Blocking rules**.

Microsoft lists seven rule types: days overdue, account status, terms of payment, credit limit expired, overdue amount, sales order amount and portion of available credit used. An exclusion rule defined on a blocking rule can release the order instead of holding it; it only affects the rule it is defined on. Held orders appear on **Credit management > Credit management hold list > All credit holds**, with the blocking reason. A user releases them with posting or without posting, or rejects them.

Two limits matter in practice. Since version 10.0.35, credit management requires blocking rules. It also covers only sales orders: free text invoices use temporary credit limits and guarantees, not blocking rules, and project invoices aren't supported.

## How does collections work in Dynamics 365 Finance?

Collections runs on the **Collections** page, which shows a customer's cases, open transactions and activities in one view. Agents start from customer pools (saved customer queries) or from the **Customers** page. You must create an aging snapshot first; the aging period definition sets the columns on **Aged balances**.

From the Collections page an agent can change a transaction's collections status, send email, record a non-sufficient funds (NSF) payment or write off a bad debt. Collection letter automation decides at customer level which letter stage applies, driven by the oldest qualifying invoice. The **Collections coordinator** workspace, which you turn on in **Feature management** if it isn't on by default, adds **Promised to pay**, **Disputed invoices** and **Unsettled payments** tabs and a **Customer timeline** section.

[Credit and collections](https://www.m365.fm/entity/credit-and-collections/) works best with clear statuses. Mark a disputed invoice as **Disputed** instead of sending another letter, and fix the cause in billing or delivery.

### What do customer payment predictions add?

Customer payment predictions, part of Finance insights, use a machine learning model built on AI Builder to predict when a customer will pay an open invoice. Each open invoice gets probabilities for on-time, late and very late payment; invoices under 50 percent on-time probability are flagged for an agent. Aging shows what already happened. The prediction shows which customer to call first.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/accounts-receivable
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/accounts-receivables-set-up-overview
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/customer-posting-profiles
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/configure-customer-invoices
- https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/settlement-overview
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-sales-order-credit-holds
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/collections-credit-accounts-receivable
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/set-up-collections
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/cm-collection-letter-automation
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/collectionsworkspace
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/collectionscoordinatorsummary
- https://learn.microsoft.com/en-us/dynamics365/finance/finance-insights/payment-insights-overview
