---
title: "Dynamics 365 Accounts Payable vs Receivable: How AP Works"
summary: "Dynamics 365 accounts payable tracks what you owe vendors, from vendor setup and invoice matching to payment proposals and settlement. How it differs from AR."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [accounts-payable, dynamics-365-accounts-receivable, d365-finance-operations, vendor-posting-profile]
video: 6WZt9y_wh3s
video_title: "Accounts Payable vs. Receivable: Dynamics 365 Guide"
video_date: 2026-10-16
keypoints:
  - "Accounts payable in Dynamics 365 Finance tracks vendor invoices and outgoing payments. Accounts receivable tracks customer invoices and incoming payments."
  - "Vendor posting profiles assign ledger accounts to one vendor, a vendor group or all vendors, and the most specific profile wins."
  - "Terms of payment define how the due date of an invoice is calculated, for example Net plus a number of days."
  - "Two-way matching compares invoice prices with the purchase order. Three-way matching also compares invoice quantities with product receipts."
  - "A payment proposal selects open vendor invoices by due date, cash discount date or both, before payments go into the payment journal."
  - "Settlement links a payment to the invoices or credit notes it clears, so partial payments leave a visible open balance."
faq:
  - q: "Can Dynamics 365 stop the same vendor invoice from being paid twice?"
    a: "Yes, through a parameter. When Check the invoice number used is set to Reject duplicate in Accounts payable, an invoice with the same number as a posted invoice raises an alert. A Feature management option can also prohibit submitting such an invoice to workflow."
  - q: "Where do vendor invoices that failed to import end up?"
    a: "They appear under Accounts payable > Invoices > Import failures > Vendor invoices that failed to import. You fix the problem there and select Create pending invoice. If the invoice had an attachment, you must attach it again after the fix."
  - q: "Does Dynamics 365 Finance support four-way matching?"
    a: "Microsoft's invoice matching overview documents invoice totals, two-way, three-way and charges matching. It lists no four-way option that adds an inspection record. If you need that check, plan it as an extension or a partner solution."
  - q: "Can I approve vendor invoices without using workflow?"
    a: "Yes. Microsoft describes reviewing and approving invoices with an invoice approval journal or on the Vendor invoice page. Workflow adds a Submit button and routes the invoice by your rules, which scales better once several approvers are involved."
---

Dynamics 365 accounts payable is the part of Dynamics 365 Finance that records what your company owes vendors and controls how those bills get paid. It holds vendor records and rules, checks each invoice against purchase orders and receipts, routes it for approval, and settles it with a payment. Accounts receivable is the mirror image: money customers owe you.

The two modules share a lot of plumbing, which is why people mix them up. This guide follows one vendor invoice through Dynamics 365 and shows where AR works differently.

The accounts payable process in Dynamics 365 runs in five steps:

1. **Set up the vendor:** vendor record, vendor group, posting profile, terms and method of payment.
2. **Capture the invoice:** from a purchase order, a journal or an automated import.
3. **Match the invoice:** compare prices, quantities, totals or charges with the purchase order and product receipts.
4. **Approve the invoice:** manually or through an AP workflow.
5. **Pay and settle:** a payment proposal creates the payments, and settlement closes the invoices they pay.

## What is the difference between accounts payable and receivable in Dynamics 365?

Accounts payable tracks money leaving the company; accounts receivable tracks money coming in. Microsoft Learn puts it in one line each: use Accounts payable "to track invoices and outgoing expenditures to vendors" and Accounts receivable "to track customer invoices and incoming payments".

| | Accounts payable (AP) | Accounts receivable (AR) |
|---|---|---|
| Counterparty | Vendors | Customers |
| Balance means | A liability: you owe | An asset: you are owed |
| Invoice source | Vendor invoices, from purchase orders, journals or import | Sales orders, packing slips or free text invoices |
| Typical payment types | Check, electronic payment, promissory note | Bills of exchange, cash, checks, credit cards, electronic payments |
| Control focus | Matching, approval, paying on time | Collections, interest notes, collection letters |
| Payment run | Payment proposal and vendor payment journal | Customer payments and the Collections page |
| Settlement | Payment settles vendor invoices | Payment settles customer invoices |

In short: AP is about control before money leaves; AR is about follow-up until money arrives. The setup logic (groups, posting profiles, settlement parameters) looks almost identical, so learn one module properly and the other gets easier. If you are new to the wider [Dynamics 365 Finance and Operations](https://www.m365.fm/entity/d365-finance-operations/) suite, start with AP.

## How do you set up vendors for accounts payable?

Before Dynamics 365 can post a bill, it needs a vendor record, a vendor group and a posting profile. Microsoft lists vendor groups, vendors, posting profiles, payment options, vendor parameters, charges and promissory notes as the AP setup areas.

- **Vendor record:** name, address, currency, terms of payment and method of payment for one supplier.
- **Vendor group:** shared finance rules for similar vendors, such as local suppliers versus overseas stock suppliers.
- **Terms of payment:** defined under **Accounts payable > Payment setup > Terms of payment**. They calculate the due date, for example **Net** plus a number of days, or the end of the **Current month** plus days. Cash discounts are set up separately.
- **Method of payment:** your own payment methods, each optionally linked to a system payment type such as check, electronic payment or promissory note.

### What does a vendor posting profile do?

A [vendor posting profile](https://www.m365.fm/entity/vendor-posting-profile/) assigns general ledger accounts to a single vendor (**Table**), a vendor group (**Group**) or all vendors (**All**). When a transaction posts, the most specific match wins: Table, then Group, then All. The key field is the **Summary account**, where the vendor debt lands. The default profile is set on the **Ledger and Sales Tax** FastTab of the **Accounts payable parameters** page.

My recommendation: keep one **All** profile as a safety net and use **Group** profiles for real differences. Vendor-level profiles multiply quickly and make reconciliation harder.

## How do vendor invoices get into Dynamics 365?

Vendor invoices are either entered by hand or received electronically. Clerks create them from confirmed purchase orders on the **Pending vendor invoices** page, or enter non-PO invoices in the vendor invoice journal or invoice register.

For volume, vendor invoice automation imports invoices through three data entities: **Vendor invoice header**, **Vendor invoice line** and **Vendor invoice document attachment**. Attachments must be header attachments; line attachments aren't supported. Invoices that fail to import land under **Accounts payable > Invoices > Import failures > Vendor invoices that failed to import**, where staff fix the error and select **Create pending invoice**. An attachment viewer shows the invoice image next to the record on the pending invoice and exception pages.

To catch duplicates, set **Check the invoice number used** to **Reject duplicate** in the AP parameters. Whoever submits an invoice with the number of an already posted invoice then gets an alert and can correct it.

## How does invoice matching work in Dynamics 365?

Invoice matching compares the vendor's bill with your own purchasing records and flags differences, called matching discrepancies, against tolerances you define.

- **Two-way matching:** invoice prices against purchase order prices.
- **Three-way matching:** prices as above, plus invoice quantities against the quantities on selected product receipts.
- **Invoice totals matching:** invoice totals against purchase order totals.
- **Charges matching:** invoice charges against PO charges, per charges code.

The default comes from the **Line matching policy** on the AP parameters page. If **Allow matching policy override** permits it, you can choose two-way or three-way matching per vendor, item, item and vendor combination, or purchase order. Net unit price tolerances are percentages per item, item group, vendor, vendor group, item and vendor combination, or legal entity; price totals matching can use a percentage, an amount, or both.

Example: you order 10 chairs, the warehouse receives 8, the vendor bills 10. Two-way matching sees nothing wrong because the price is right. Three-way matching flags the quantity gap as a matching discrepancy. You can save the invoice and match it later to another product receipt, or change the invoiced quantity to the received quantity.

A practical split: three-way matching for stocked goods and equipment, two-way for services where no receipt exists. Keep tolerances tight on expensive items.

## How are vendor invoices approved?

With workflow switched on, a **Submit** button replaces **Post** and sends the invoice through the review route you configure under **Accounts payable > Setup > Accounts payable workflows**. Review can cover the header, the lines or both, and you can block submission for issues such as duplicate invoice numbers or an invoiced quantity below the matched receipt quantity. Microsoft's AP overview describes the goal: invoices that meet your criteria get approved automatically, the rest are flagged for an authorized user.

## How do you pay vendors in Dynamics 365?

You run a payment proposal, review it, then create the payments in the vendor payment journal. The proposal selects open invoices by due date, cash discount date or both within a **From date** and **To date**, and can be filtered by vendor or method of payment. With **Create payments without invoice preview**, payments go straight to the **Vendor payments** page. For a broader look at the bank side, see [bank reconciliation differences in Dynamics 365 Finance](https://www.m365.fm/community/u/mirko-p/blog/d365-finance-bank-reconciliation-differences-payment-schedules/).

### What is settlement in accounts payable?

Settlement is the process of settling an invoice against a payment or credit note. With **Automatic settlement** set to **Yes** in the AP parameters, a posted payment settles against open transactions on its own; otherwise users settle manually on the **Settle transactions** page. One payment can clear several invoices, and a partial payment leaves the rest open on the vendor account.

Don't skip settlement discipline. An unsettled payment next to an open invoice looks like double debt in every aging report.

## Sources

- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-receivable/accounts-receivable
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/tasks/define-vendor-payment-terms
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/vendor-posting-profiles
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/vendor-invoices-overview
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/vendor-invoice-automation
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/create-vendor-payments-payment-proposal
- https://learn.microsoft.com/en-us/dynamics365/finance/cash-bank-management/configure-settlement
