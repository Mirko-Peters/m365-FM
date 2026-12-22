---
title: "Microsoft Marketplace Certification: Why Offers Fail, How to Fix"
summary: "Why Microsoft Marketplace certification fails: broken legal links, no test instructions, undisclosed dependencies. How to fix, resubmit and pass."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [microsoft-marketplace, microsoft-partner-center, saas-fulfillment-apis, independent-software-vendor, co-sell]
video: TjosCLoibc0
video_title: "The Hard Way to Get Listed on Microsoft Marketplace"
video_date: 2026-12-02
keypoints:
  - "Microsoft Marketplace certification combines manual and automated checks of publisher business eligibility, content validation and technical validation."
  - "Certification policy 100.5 requires functional links to terms and conditions and a privacy policy for every offer."
  - "Policy 100.14 requires an offer submission to include the instructions and resources reviewers need to certify the offer."
  - "Policy 100.4 requires the listing to disclose extra charges and any dependency on additional services, accounts or hardware."
  - "A failed certification produces a report by email and in the Partner Center Action Center, and you can resubmit as often as needed."
  - "Transactable offers need a payout account and tax forms in Partner Center. Free-only listings don't."
  - "Partner Center verification usually takes three to five business days, and your business name and address must match official registration records exactly."
faq:
  - q: "How long does Microsoft Marketplace certification take?"
    a: "Microsoft Learn gives durations for the automated steps, such as under 30 minutes for offer validation, but no fixed duration for certification itself. For Microsoft 365 apps, the publishing checklist says to allow up to four weeks from first submission to final approval, plus time for revisions."
  - q: "Can I cancel a submission after certification passed?"
    a: "Only before publisher sign-off. Once you select Go live on the Offer overview page, the publish can no longer be canceled. Later changes to a live offer also need Go live before they take effect."
  - q: "Can I put reviewer credentials in the offer description?"
    a: "No. Policy 100.11 says an offer should not share application credentials publicly on the product description page. Put credentials and test steps in the Notes for certification field instead, which only reviewers see."
  - q: "Do I need a payout and tax profile for a free listing?"
    a: "No. Microsoft Learn states that if you only plan to list free offers, you don't need tax forms or a payout profile. Both are required before you can publish a transactable offer."
  - q: "Who can test my offer before it goes live?"
    a: "The preview audience. For a SaaS offer you add up to 10 email addresses manually or import up to 20 with a .csv file. For transactable offers, only the preview audience can purchase and access the offer in preview."
---

Microsoft Marketplace certification fails most often for administrative reasons, not code: missing or broken terms and privacy links, no test instructions or credentials for reviewers, and undisclosed dependencies or extra purchases. To fix a failed offer, work through every policy in the failure report, then resubmit; there is no limit on resubmissions. To pass the first time, test the reviewer path with a clean account and fill in **Notes for certification**.

## What is Microsoft Marketplace certification?

Microsoft Marketplace certification is the review step in Partner Center where Microsoft checks an offer before it gets a preview and goes live. It runs manual and automated checks on publisher business eligibility, content and technical setup.

The full publishing flow on Microsoft Learn has five stages:

1. **Automated validation:** offer purchase flow setup, lead management validation and registration, and offer validation (each under 30 minutes).
2. **Certification:** business eligibility, content validation and technical validation.
3. **Preview creation:** a preview link appears; for transactable offers only the preview audience can buy.
4. **Publisher sign-off:** you check the preview and select **Go live**.
5. **Publish:** final setup and publishing.

If you are still deciding where the offer belongs, read [Microsoft Marketplace explained: Azure vs AppSource](https://www.m365.fm/community/u/mirko-p/blog/microsoft-marketplace-explained-azure-vs-appsource/) first. This article starts where that one stops: the submission.

## Why do Microsoft Marketplace certification submissions fail?

Most failures come from gaps a reviewer can spot in minutes. The [commercial marketplace certification policies](https://learn.microsoft.com/en-us/legal/marketplace/certification-policies) make each of them a hard rule.

| Failure | Policy | Fix before you submit |
|---|---|---|
| Missing, broken or placeholder terms of use | 100.5 | Publish real legal terms on an https URL and open the link yourself |
| Missing or invalid privacy policy | 100.5, 100.6 | Separate privacy policy that names your offer and explains data handling |
| No test instructions or credentials | 100.14 | Step-by-step test path and credentials in **Notes for certification** |
| Required services or accounts not disclosed | 100.4 | State Azure subscription, Microsoft 365 tenant or third-party accounts in the description |
| Extra purchases not disclosed | 100.4 | Name every paid add-on, premium tier or separate license |
| Credentials in the public description | 100.11 | Move them to the reviewer notes |

The Microsoft 365 app checklist adds detail for links. The privacy policy must not return a 404, must refer to your app or service, and must be separate from your terms of use. The support URL and the EULA must be https URLs, and the support URL can't be an email address.

My rule of thumb: if a reviewer has to guess anything, the guess goes against you.

## How do you fix a failed Microsoft Marketplace certification?

You get a certification failure report by email and in the Partner Center Action Center, listing the policies that failed. Fix every item, then resubmit. Microsoft allows as many resubmissions as you need.

Before you resubmit:

1. Fix every listed policy, not only the first one. A second round for an item you skipped costs another review cycle.
2. Clear all **Offer validation** warnings. Microsoft Learn warns that open warnings can fail certification.
3. Make sure every Partner Center page shows **Complete**.
4. Open each legal and support link from a private browser window.
5. Run the reviewer test path with a clean test account, not your admin account with every permission.

The video makes a point I agree with: one person can't own all of this. Legal owns terms and privacy, engineering owns the integration, marketing owns listing copy, and one coordinator owns the timeline.

## What does Microsoft Marketplace certification check technically?

For a SaaS offer sold through Microsoft, certification checks that the buyer can activate and sign in with the same Microsoft Entra ID identity they used to purchase. Offers must support both Microsoft Entra accounts and Microsoft accounts.

Microsoft Learn lists these technical requirements for transactable SaaS offers:

- **Microsoft Entra ID single sign-on** for buyers with a Microsoft Entra account.
- **A landing page** that handles sign-in and onboarding and runs 24/7.
- **The [SaaS fulfillment APIs](https://www.m365.fm/entity/saas-fulfillment-apis/)** to create, update and delete subscriptions and plans.
- **A connection webhook** that runs 24/7. It is the only way you hear about subscription changes.
- **The metering service API**, optionally, if you add metered plans for usage-based billing.

Subscription activation calls to Microsoft Graph are limited to `User.Read`. Asking for more during activation is a policy problem, not a feature.

My recommendation: build these as product features in the main backlog, not as a marketplace task at the end. Teams that bolt them on after the product is finished lose the most time.

## Which Partner Center prerequisites block a Marketplace submission?

Account setup blocks submissions before certification even starts. Business verification and, for paid offers, payout and tax profiles must be complete.

- **Account verification** checks email, identity, employment and the legal business. Your business name and address must match official registration records "exactly, without spelling errors or abbreviations". In most cases the process takes three to five business days.
- **Payout account:** the account holder name must be the exact name on the bank account, middle name included.
- **Tax profile:** each tax profile maps to one country or region. To get payout and tax profiles for more than one country or region, you create a seller ID for each.
- **Roles:** Owner or Financial Contributor manages payout and tax.

None of this applies to free listings. Microsoft Learn states that free-only publishers need no tax forms or payout profile.

## What happens after certification passes?

You get a preview, test it with your preview audience and select **Go live**. After that you can no longer cancel the publish.

Going live is distribution, not demand. Microsoft acts as the agent for billing, payment and collection on transactable offers, and charges a 3% standard store service fee when customers buy the offer. You remain the seller, provider, distributor and licensor of the offer.

Co-sell is a separate process with its own requirements, such as a sales contact per co-sell geography, a one-pager and a pitch deck. The [Microsoft co-sell mistakes guide](https://www.m365.fm/community/u/mirko-p/blog/microsoft-co-sell-mistakes/) covers that side, and [AppSource listing optimization](https://www.m365.fm/community/u/mirko-p/blog/appsource-listing-optimization/) covers how the live listing converts.

My recommendation: plan certification, co-sell and listing copy as one go-to-market project with one owner. The listing is only the first milestone.

## Sources

- [Review and publish an offer to Microsoft Marketplace](https://learn.microsoft.com/en-us/partner-center/marketplace-offers/review-publish-offer)
- [Microsoft Marketplace certification policies](https://learn.microsoft.com/en-us/legal/marketplace/certification-policies)
- [Am I ready to publish? (Microsoft 365 apps checklist)](https://learn.microsoft.com/office/dev/store/checklist)
- [Plan a SaaS offer for Microsoft Marketplace](https://learn.microsoft.com/en-us/partner-center/marketplace-offers/plan-saas-offer)
- [Marketplace transact capabilities](https://learn.microsoft.com/partner-center/marketplace/marketplace-commercial-transaction-capabilities-and-considerations)
- [Set up your payout account and tax forms](https://learn.microsoft.com/en-us/partner-center/account-settings/set-up-your-payout-account)
- [Partner Center verification responses](https://learn.microsoft.com/partner-center/verification-responses)
- [Co-sell requirements](https://learn.microsoft.com/en-us/partner-center/referrals/co-sell-requirements)
