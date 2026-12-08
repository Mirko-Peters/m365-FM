---
title: "Dynamics 365 Procurement and Sourcing: Source-to-Pay Explained"
summary: "Dynamics 365 procurement and sourcing runs source-to-pay in Supply Chain Management: requisitions, RFQs, agreements, purchase orders, receipts and invoices."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365-procurement-and-sourcing, dynamics-365-supply-chain-management, purchase-requisition, purchase-order, request-for-quotation, accounts-payable]
video: yb6jMwLLC9s
video_title: "Dynamics 365 Procurement & Sourcing: The Complete Guide"
video_date: 2026-10-16
keypoints:
  - "Procurement and sourcing in Dynamics 365 Supply Chain Management covers every step from identifying a need through receipt, invoicing and vendor payment."
  - "A purchase requisition is an internal document that authorizes purchasing to buy. Only after approval can it generate a purchase order, the external document that goes to the vendor."
  - "Purchase orders come from four sources: master planning, approved requisitions, purchase agreements, or manual entry."
  - "Purchase agreement prices and discounts override trade agreements, and the receipt date of each purchase must fall within the agreement's validity period."
  - "With change management turned on, new purchase orders start in Draft and go through an approval workflow before they can be confirmed."
  - "A purchase order creates inventory transactions only when it reaches the Approved status."
  - "Three-way matching compares invoice prices with the purchase order and invoice quantities with the product receipts."
faq:
  - q: "Which purchase order types does Dynamics 365 use?"
    a: "There are three: Journal, Purchase order and Returned order. A Journal is a draft that creates no inventory transactions and is ignored by master scheduling. A Returned order sends goods back to the vendor and needs the vendor's RMA number and negative line quantities. The default type is set in Procurement and sourcing parameters."
  - q: "Can a purchase requisition create something other than a purchase order?"
    a: "Yes. Requisitions with a consumption purpose are always fulfilled by a purchase order. Requisitions with a replenishment purpose can generate purchase orders, transfer orders, production orders or kanbans, and they require master scheduling."
  - q: "Can I change a purchase order after it was confirmed?"
    a: "Yes. Use Request change or recall the order to send it back to Draft. The Re-approval rule for purchase orders on the Purchasing policies page decides which changes need a new approval. A confirmed order can't be deleted, but you can cancel remaining quantities and finalize it."
  - q: "Can vendors confirm purchase orders themselves?"
    a: "Yes, if they are set up for vendor collaboration. They can accept, reject or accept with changes in the vendor collaboration interface, and a scheduled batch job can confirm accepted orders automatically. A rejection carries the vendor's note, and both a rejection and an acceptance with changes keep the order in external review."
  - q: "Is there an AI agent for vendor follow-up in procurement?"
    a: "The Supplier Communications Agent drafts follow-up emails for unconfirmed or late purchase orders and reads vendor emails to suggest purchase order changes for a buyer to review. Microsoft lists it as a production-ready preview, and its use incurs Copilot Studio message charges."
---

Dynamics 365 procurement and sourcing is the module in Dynamics 365 Supply Chain Management that runs the source-to-pay process: identifying a need, choosing a vendor, ordering, receiving and invoicing, through to vendor payment in accounts payable. In practice, it replaces email approvals and spreadsheet orders with connected records that link each request, order, receipt and invoice.

Microsoft doesn't define the two words separately, but in my own working definition they describe different jobs. **Sourcing** decides who you buy from and on what terms. **Procurement** manages the purchase once that decision is made. In Dynamics 365 both are handled in the same module.

## What does Dynamics 365 procurement and sourcing cover?

It covers four stages that Microsoft documents as one process: identifying a need, procurement, product receipt and invoicing, and vendor performance.

| Stage | Main records and features | Who usually works here |
|---|---|---|
| Identify a need | Purchase requisitions, product catalogs, spending limits, purchasing workflows, requests for quotation, purchase inquiries, vendor catalogs, approved vendor list | Requesters, purchasing agents, managers |
| Procure | Purchase orders, approval workflows, confirmation, trade, purchase and rebate agreements, delivery schedules, direct delivery, supplementary items, charges | Buyers |
| Receive and invoice | Arrival registration, product receipt, procurement categories for services, vendor invoices, invoice register, accounting distributions, vendor payment | Warehouse, accounts payable |
| Review performance | Procurement and accounts payable reports for spend and vendor performance | Purchasing managers |

The module doesn't sit alone. Physical products are received through arrival registration and product receipt, and invoices and payments run through [accounts payable](https://www.m365.fm/entity/accounts-payable/). That shared record is why the warehouse, buyer and finance team see the same order.

## How does a purchase start in Dynamics 365?

A purchase usually starts with a [purchase requisition](https://www.m365.fm/entity/purchase-requisition/), an internal document that authorizes purchasing to buy items or services. Only after approval can it generate a purchase order, which is the external document that goes to the vendor.

Employees create requisitions on the **My purchase requisitions** page. They pick a product from a procurement catalog, or, for things without an item number such as a repair or a training day, they choose a procurement category and describe what they need.

Submitting the requisition starts a workflow that moves it from **Draft** to **Approved**. The workflow can route the whole document or each line to different reviewers: a purchasing agent, the requester's manager, a department manager or a group manager. Routing can depend on the requester's spending limit, a manager's signing limit, or who owns the cost (a project role or a financial dimension owner).

Approved lines then appear on **Release approved purchase requisitions**. Lines that meet the purchasing policy criteria can be consolidated with others on the **Purchase requisition consolidation** page before purchase orders are generated.

My rule of thumb: put every recurring purchase into a catalog with an approved vendor attached. Free-text category requests are fine for one-off services, but they are where uncontrolled spend creeps in.

## How do you choose a vendor in Dynamics 365?

Use a request for quotation when you don't yet know the best supplier, and agreements when you already negotiated terms.

- **Request for quotation (RFQ):** asks several vendors for prices and delivery times for the same quantities. Buyers compare the replies, and accepting a bid generates a purchase order or purchase agreement, or updates the purchase requisition the RFQ came from.
- **Purchase inquiry:** a lighter alternative to an RFQ for agreeing on prices, discounts and receipt date.
- **Vendor catalogs:** record what each vendor can supply. Vendors can publish their own catalogs, which keeps them current.
- **Approved vendor list:** attached to a product, it guides vendor selection and prevents use of vendors you never intended to use.
- **Trade agreements:** store vendor prices and discounts.
- **Purchase agreements:** record negotiated terms that can commit you to buy a certain quantity or amount.
- **Rebate agreements:** track vendor rebates based on purchase amount or volume.

A purchase agreement has one of four commitment types: product quantity, product value, product category value, or value. Its prices and discounts override existing trade agreements, and the receipt date of each purchase must fall within the validity period. The **Max is enforced** policy stops purchase order lines from exceeding the committed quantity or amount. It doesn't apply to requisitions linked to the agreement.

## How do purchase orders work in Dynamics 365?

A [purchase order](https://www.m365.fm/entity/purchase-order/) is the formal document that tells the vendor what you intend to buy, at what price and by when. Microsoft lists four sources:

1. **Master planning:** planned purchase orders become real orders when released.
2. **Purchase requisitions:** approved lines generate the order.
3. **Purchase agreements:** the **Release order** action creates an order against the agreement.
4. **Manual entry:** for orders not based on another document.

When you select a vendor, many header fields default from the vendor record, such as delivery site and warehouse. Automatic charges set up for the vendor or its charge group are applied as well. On the lines, the **Delivery schedule** action splits one quantity across several dates, supplementary items can be proposed as free or optional add-ons, and **Maintain charges** adds freight or handling at header or line level.

If **Activate change management** is turned on in **Procurement and sourcing parameters**, new orders start in **Draft** and go through an approval workflow. Without it, orders are **Approved** immediately. An order creates inventory transactions only once it is approved. Confirmation then sets the status to **Confirmed**, stores a journal copy of the order, creates accounting distributions and runs budget checks if enabled.

My recommendation: turn on change management early. Retrofitting approval rules after buyers have months of habits is much harder than starting with them.

## What happens at product receipt and vendor invoicing?

The warehouse posts a **product receipt** for what actually arrived, not what was ordered. An order with partial receipt stays an **Open order**. It becomes **Received** when the full quantity arrives and **Invoiced** when the full quantity is billed. Services bought through procurement categories can skip the product receipt step and be invoiced directly.

The vendor invoice then goes to accounts payable. With **three-way matching**, Dynamics 365 compares invoice prices with the purchase order and invoice quantities with the product receipts, so an invoice for 20 helmets when 10 arrived shows a quantity mismatch before payment. **Two-way matching** checks prices only. The default is set in the **Line matching policy** field on the **Accounts payable parameters** page.

## How do vendor collaboration and the Supplier Communications Agent work?

Vendors set up for vendor collaboration can see RFQ specifications, submit bids and review shared orders in the vendor collaboration interface, and they can accept, reject or accept purchase orders with changes there. A rejection comes with the vendor's note, and an acceptance with changes carries suggested line changes. In both cases the order stays **In external review**.

The newer Supplier Communications Agent generates follow-up emails for unconfirmed or late orders, which it can send right away or save as drafts for review. It also reads vendor emails and suggests order changes that buyers review. As of December 2026, Microsoft labels it a production-ready preview (the documentation is marked prerelease), and its use incurs Copilot Studio message charges. Treat it as a helper for buyers, not a replacement for the approval workflow.

For the wider module context, see [Dynamics 365 Supply Chain Management](https://www.m365.fm/entity/dynamics-365-supply-chain-management/).

## Sources

- https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/procurement-sourcing-overview
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-overview
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-requisitions-workflow
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-agreements
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/request-quotations
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/vendor-collaboration-work-external-vendors
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-order-overview
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-order-creation
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/purchase-order-approval-confirmation
- https://learn.microsoft.com/en-us/dynamics365/finance/accounts-payable/accounts-payable-invoice-matching
- https://learn.microsoft.com/en-us/dynamics365/supply-chain/procurement/supplier-com-agent-overview
