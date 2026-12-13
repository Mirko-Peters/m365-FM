---
title: "CPOR Claim in Partner Center: How to File It and Avoid Rejection"
summary: "A CPOR claim links your partner ID to a customer's workloads. Steps to file it in Partner Center, what the proof of execution needs, and why claims fail."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [claiming-partner-of-record, microsoft-partner-center, partner-capability-score, partner-admin-link, solutions-partner-designation]
video: 7ViOBlqCQRc
video_title: "How to Become a High Performing Microsoft Partner"
video_date: 2026-12-03
keypoints:
  - "A CPOR claim associates your partner ID with a customer's Modern Work and Security or Business Applications workloads in Partner Center."
  - "You file it under Incentives > Customer claims > Add customer, and it stays in Draft until you upload proof of execution and submit."
  - "For Modern Work and Security, choose the partner role Use or consume. A wrong role can cost eligibility and incentive earnings."
  - "Each Modern Work and Security workload can be associated with only one partner, so Microsoft compares the proof of execution of competing claims."
  - "CPOR does not add points on top of CSP or DPOR. Per metric, Microsoft counts only the association type that earns the most points."
  - "Azure work is recognized through CSP, DPOR or Partner Admin Link (PAL), not through CPOR."
faq:
  - q: "Does the customer have to approve a CPOR claim?"
    a: "No. Microsoft Learn states that no action is required by the customer. Microsoft notifies the customer of the association request, and the customer can opt out. If the customer doesn't opt out, the association with that tenant and workload becomes official. If the customer denies consent after approval, the association is rejected."
  - q: "Can I edit a CPOR claim after submitting it?"
    a: "Only in one case. Microsoft Learn states that you can't edit a customer association after you submit it. The exception is a claim in Partner action required status: then you can change fields such as the partner ID, products, contact information and PoE. Check the role and workloads before you submit."
  - q: "What happens when another partner claims the same workload?"
    a: "A customer can have several partners, but each Modern Work and Security workload can be associated with only one partner. If two partners claim the same customer and workload, Microsoft reviews each partner's proof of execution to decide which one to approve. The claim may stay in Under review for longer."
  - q: "Can I file CPOR if the customer bought licenses through a CSP partner or an Enterprise Agreement?"
    a: "For Modern Work and Security usage, the claim is about who drives adoption and usage, so the purchase channel isn't what you claim. The Business Applications roles are different: Build intent and Usage recognition apply only to Volume Licensing purchases. Customer-Led channel types are not eligible for CPOR."
  - q: "What do I see after a CPOR claim is approved?"
    a: "You get access to usage and sold seats data for the associated workload or subscription. Microsoft states that partners don't get access to any other customer data through CPOR."
---

A CPOR (Claiming Partner of Record) claim is how you tell Microsoft that your company drives adoption and usage of a customer's workloads. You file it in Partner Center under **Incentives > Customer claims**, attach a customer-signed proof of execution, and submit. Without an approved association, the usage you drive doesn't count toward your partner capability score.

Many partners deliver the work but never file the claim, so they get no credit. This guide shows the filing steps, the proof that passes review, and where CPOR stops and other association types take over.

## What is Claiming Partner of Record (CPOR)?

[Claiming Partner of Record (CPOR)](https://www.m365.fm/entity/claiming-partner-of-record/) is the model Microsoft uses to associate partners with Modern Work and Security and Business Applications customers. It covers four engagements: Modern Work and Security Usage, MCI BizApps Presales Advisor, Usage Recognition for Business Applications, and Microsoft Business Applications Revenue.

CPOR is not the same as a CSP relationship. Selling licenses through the [Cloud Solution Provider program](https://www.m365.fm/community/u/mirko-p/blog/microsoft-csp-program-explained-for-customers/) creates a transaction relationship. CPOR records who drives usage, regardless of who sold the licenses. Customer-Led channel types can't use CPOR.

## CPOR vs CSP, DPOR and PAL: which association do you need?

The right association depends on the product and how the customer bought it. CPOR covers Microsoft 365 and Dynamics 365 workloads. Azure uses other types.

| Association | Used for | Who sets it | Counts toward |
|---|---|---|---|
| CPOR | Modern Work, Security, Business Applications workloads | Partner files a claim in Partner Center | Modern Work metrics on Enterprise and SMB tracks |
| CSP (Tier 1 or 2) | Licenses you sell | Created by the CSP transaction | Modern Work SMB track, Azure paths |
| DPOR | Enterprise Agreement subscriptions | Only the customer (subscription owner) | Modern Work Enterprise track, Azure paths |
| [Partner Admin Link (PAL)](https://www.m365.fm/entity/partner-admin-link/) | Azure plan subscriptions | Partner links its user account or service principal | Azure paths |

My rule of thumb: if you deliver Microsoft 365 or Dynamics 365 services, file CPOR. If you do hands-on Azure work in a customer tenant, set PAL on every account or service principal your team uses there.

## How do you file a CPOR claim in Partner Center?

You need the Incentives admin role, the customer's tenant ID, the workloads you work on, customer and company contacts, and a signed proof of execution.

1. Sign in to Partner Center and select **Incentives**.
2. Select **Customer claims**, then the solution area: **Modern Work and Security** or **Business Applications**.
3. Select **Add customer** and pick the partner role. For Modern Work and Security, that is **Use or consume**.
4. Enter a claim name, select the **Partner ID** of your location and add the customer's tenant ID. Select **Next**.
5. Select the **Workloads** (for Business Applications, also the subscription ID) and select **Next**.
6. Complete all customer and company contact fields, review, and select **Add Customer**. The claim is now in **Draft**.
7. Select **Upload POE**, fill in the proof of execution section and add the file, or start from **Download template**.
8. Complete the acknowledgements and select **Submit claim**.

You can't edit a claim after you submit it, unless Microsoft moves it to **Partner action required** and asks for changes. Double-check the role and workloads before step 8.

## What does a CPOR proof of execution need?

A proof of execution (PoE) is a document, such as a statement of work, that shows the customer acknowledged your work on the claimed workloads. Microsoft reviewers ask for more information when the PoE has any of these gaps:

- No customer signature or acknowledgment
- Missing dates, or dates that are old compared with the claim
- No description of the service you delivered
- A claimed product or workload that isn't named in the document
- A file unrelated to the claim

My recommendation: name every workload with the concrete work, such as "Exchange Online: mailbox migration" or "Microsoft Teams: meeting room deployment". A line like "managed services" invites a request for more information.

## How long does CPOR approval take?

Microsoft Learn gives a timeline for each status:

| Status | What it means | Time frame |
|---|---|---|
| Submitted | Review hasn't started | Up to five business days |
| Under review | Microsoft validates the PoE | Up to 14 business days |
| Partner action required | More information needed | 14 business days to respond, otherwise rejected |
| Rejected | PoE insufficient or no response | 30 days to dispute, once |

After you submit, Microsoft also notifies the customer, who can decline the association at any time. If the customer doesn't decline, the association becomes official. Approval alone doesn't make a claim eligible for incentive earnings; check your incentive program guide.

Approval and score are separate steps. Performance and customer success data typically refresh by the 20th of each month, so check the latest reporting month before you expect a new association in your [partner capability score](https://www.m365.fm/entity/partner-capability-score/).

## Does a CPOR claim give you double points?

No. This is a common myth. For Modern Work, Microsoft Learn says you earn points for only one association type per metric. If you have CPOR and CSP or CPOR and DPOR for the same metric, Microsoft takes the higher score and does not add them together.

CPOR still matters. On the Modern Work Enterprise track, only CPOR and DPOR count, so a CSP-only services partner earns nothing there without CPOR. On the SMB track, some CPOR thresholds are lower than the CSP thresholds for the same metric.

## Why are CPOR claims rejected?

Microsoft Learn names two reasons for a rejected claim: the PoE was insufficient, or you didn't respond to a request for more information within 14 business days. After approval, the customer can still deny consent, and the association is then rejected.

Other problems that block or weaken a claim:

- **Wrong partner role.** Microsoft warns that it can mean missed eligibility and incentive earnings.
- **Tenant ID and subdomain mismatch.** If the claim flow reports that they don't match, confirm both with the customer.
- **Subscription not visible yet.** After the customer completes provisioning, it can take up to seven days to appear in the claim flow.
- **Expired subscription.** The subscription ID changes, so file a new claim with the new ID.

## Which CPOR claims should you file first?

Pull your customer list, mark every tenant where you deliver Microsoft 365 or Dynamics 365 services without an approved CPOR association, and file those claims first. For Azure customers, set PAL on every identity your consultants use. For membership and benefits basics, see [What is Microsoft Partner Center?](https://www.m365.fm/community/u/mirko-p/blog/microsoft-partner-center-explained-benefits-csp-costs/).

## Sources

- [Create customer associations with the Claiming Partner of Record model (Microsoft Learn)](https://learn.microsoft.com/en-us/partner-center/submit-osa-claim)
- [Manage customer associations (Microsoft Learn)](https://learn.microsoft.com/en-us/partner-center/incentives-manage-customer-associations)
- [Customer association issues (Microsoft Learn)](https://learn.microsoft.com/en-us/partner-center/incentives/incentives-customer-association-issues)
- [Customer associations overview (Microsoft Learn)](https://learn.microsoft.com/partner-center/incentives-customer-associations-intro)
- [Solutions Partner for Modern Work (Microsoft Learn)](https://learn.microsoft.com/partner-center/pci-modern-work)
- [Solutions Partner for Data & AI, Infrastructure, and Digital & App Innovation (Microsoft Learn)](https://learn.microsoft.com/partner-center/pci-azure)
- [Partner capability score (Microsoft Learn)](https://learn.microsoft.com/partner-center/partner-capability-score)
- [Link a partner ID to your Azure accounts (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/link-partner-id)
- [Link a partner ID for Azure performance: PAL and DPOR (Microsoft Learn)](https://learn.microsoft.com/en-us/partner-center/membership/link-partner-id-for-azure-performance-pal-dpor)
