---
title: "Microsoft Marketplace Explained: Azure vs AppSource"
summary: "Microsoft Marketplace brings Azure Marketplace and AppSource content into one catalog for partner apps and agents. How buying works and what counts toward MACC."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [microsoft-marketplace, azure-marketplace, microsoft-appsource, microsoft-azure-consumption-commitment, microsoft-partner-center]
video: DqUQmIRscQs
video_title: "Microsoft Marketplace   Simply Explained"
video_date: 2026-10-30
keypoints:
  - "Microsoft Marketplace is a single catalog at marketplace.microsoft.com for partner apps, AI agents, infrastructure and professional services."
  - "Content that used to sit on Azure Marketplace and AppSource now lives under the Microsoft Marketplace name, and Marketplace is also built into the Azure portal."
  - "Eligible purchases with the Azure benefit eligible badge count 100% of the pretax amount toward a Microsoft Azure Consumption Commitment (MACC)."
  - "Marketplace purchases paid by credit card or with Azure prepayment don't count toward MACC. Buy in the Azure portal with a subscription tied to your agreement."
  - "A private Marketplace lets admins with the Marketplace admin role limit which partner offers users in the tenant can buy and deploy."
  - "Microsoft charges partners a 3% standard store service fee on transactable offers sold through Microsoft Marketplace."
faq:
  - q: "Is AppSource still a separate site?"
    a: "Microsoft Learn now describes one catalog at marketplace.microsoft.com and labels older material as content previously available on AppSource or Azure Marketplace. Business apps and add-ons for Dynamics 365, Microsoft 365 and Power Platform are listed there. You may still see the AppSource name inside some product menus and in older links."
  - q: "Can I buy a Marketplace app with a credit card?"
    a: "Yes. For paid SaaS apps, Microsoft Learn lists a work or school account and a valid credit card from the purchase country as requirements, with Visa, Mastercard, American Express, Discover and JCB supported. Accounts approved for invoice payment see Invoice on their billing profile. Credit card purchases don't count toward a MACC."
  - q: "Where do I manage a SaaS app I bought on Microsoft Marketplace?"
    a: "For SaaS apps bought on the Marketplace site, Microsoft Learn points to the Microsoft 365 admin center, where you manage charges, upgrades, downgrades and cancellations in one place. Offers bought in the Azure portal show up as Azure resources and Marketplace charges in Cost Management."
  - q: "Do Microsoft's own products count against a private Marketplace?"
    a: "No. Private Marketplace only controls offers from Microsoft partners and ISVs. Solutions published by Microsoft and endorsed Linux distributions are approved by default and can always be purchased and deployed."
  - q: "How long can a Marketplace contract run?"
    a: "Microsoft Learn says Microsoft Marketplace supports contract durations of up to five years. SaaS, professional services and virtual machine software reservation offers support contract terms from one month up to five years. Private offers can lock in pricing for up to three years."
---

Microsoft Marketplace is Microsoft's single online catalog where organizations find, try and buy cloud solutions, apps and AI agents from Microsoft partners. It lives at marketplace.microsoft.com and inside the Azure portal. It brings together content that used to sit on Azure Marketplace and AppSource in one catalog, and it bills through your Microsoft agreement or a credit card.

The catalog itself is easy to understand. The parts that cost money when you get them wrong are less obvious: which purchases count toward your Azure commitment, who is allowed to buy, and how to stop shadow purchases. This guide covers those, with the limits Microsoft documents.

## What is Microsoft Marketplace?

Microsoft Marketplace is a cloud marketplace for partner solutions. For transactable offers, Microsoft handles billing and collects license fees on the partner's behalf. Microsoft Learn describes it as "a single web destination for customers to find, try, and buy the right cloud solutions and AI agents."

The catalog has five kinds of content:

- **Infrastructure solutions:** virtual machines, containers, databases and Azure-optimized services
- **Business applications:** SaaS solutions for business functions and industries
- **Professional services:** consulting, implementation and managed services from partners
- **AI apps and agents:** prebuilt agents and AI applications in their own category
- **Microsoft integrations:** extensions for Dynamics 365, Microsoft 365, Teams and Power Platform

Microsoft Marketplace is not an app store in the phone sense. You can buy a firewall appliance that deploys into an Azure subscription and a survey add-in for Excel in the same catalog.

## Azure Marketplace vs AppSource: what changed?

Azure Marketplace and AppSource used to be two separate storefronts. Microsoft Learn now refers to their material as "content previously available on Azure Marketplace" and "content previously available on AppSource", all under the [Microsoft Marketplace](https://www.m365.fm/entity/microsoft-marketplace/) name.

The old split still explains how buying works:

| | Former [Azure Marketplace](https://www.m365.fm/entity/azure-marketplace/) side | Former [AppSource](https://www.m365.fm/entity/microsoft-appsource/) side |
|---|---|---|
| Typical buyer | IT pros, cloud engineers, developers | Business users and Microsoft 365 or Dynamics 365 admins |
| Typical offers | VMs, containers, Azure applications, SaaS | SaaS apps, Dynamics 365, Microsoft 365 and Power BI add-ons |
| Where you buy | Marketplace site or Marketplace within Azure portal | Marketplace site, Teams Store, in-product stores |
| Pricing seen most | Usage-based, BYOL, reservations | Per-user and flat-rate subscriptions |
| Counts toward MACC | Only if Azure benefit eligible and bought in the Azure portal | Only if Azure benefit eligible and bought in the Azure portal |
| Managed in | Azure portal, Cost Management | Microsoft 365 admin center |

Partners publish their offers in [Partner Center](https://www.m365.fm/entity/microsoft-partner-center/). Their listings can appear in Microsoft 365, Dynamics 365, Power Platform, the Power BI File menu and the Azure portal's **Create a resource** page.

## How does buying on Microsoft Marketplace work?

You pick an offer, choose a plan, and check out with a credit card, an invoice account or an Azure subscription. A plan defines the scope, limits and price of an offer.

The pricing models Microsoft documents for transactable offers:

- **Free and BYOL:** not transacted by Microsoft. With BYOL you bring a license you already own and pay only for the Azure resources underneath.
- **Subscription:** flat rate, flat rate plus usage, or per license. SaaS contract terms run from one month up to five years.
- **Usage-based:** Azure virtual machine and container offers charge an hourly Marketplace fee set by the publisher.
- **Metered billing:** publishers can define custom metered dimensions, up to 30 per offer.
- **Free trial:** some plans include a trial period. Length and limits vary by plan, and you may be charged after the trial unless you cancel.
- **Private offers:** negotiated prices and terms for one customer, with pricing secured for up to three years.

For paid SaaS apps bought on the site, you need a work or school account and a valid credit card from the purchase country. Purchases in the Azure portal use Azure role-based access control, so the buyer needs the right Azure role on the subscription.

In practice: test with the free trial on a real pilot group, then move the final purchase to the Azure portal if the offer is Azure benefit eligible.

## Does a Microsoft Marketplace purchase count toward MACC?

Yes, if three conditions are met. The offer carries the **Azure benefit eligible** badge, you buy it in Marketplace within the Azure portal, and you pay with an Azure subscription tied to your organization's agreement. Then 100% of the pretax purchase amount counts toward your [Microsoft Azure Consumption Commitment](https://www.m365.fm/entity/microsoft-azure-consumption-commitment/).

The exclusions Microsoft lists:

1. Purchases made directly on the Marketplace site by credit card don't count, even when the badge is shown.
2. Purchases paid from Azure prepayment (formerly monetary commitment) don't count.
3. Licenses used in hybrid or on-premises environments don't count. The license must be used only in Azure.
4. Some Azure commitment agreements signed before this benefit existed may be excluded. Your Microsoft account executive confirms this.

If you start on marketplace.microsoft.com, select **Get it in Azure portal** to finish checkout there.

Before a large SaaS renewal, check whether the vendor's offer has the badge. Moving the same spend into the Azure portal can help you reach a commitment you have already signed.

## How do you control who can buy on Microsoft Marketplace?

Use billing policies to allow or block purchases, and a private Marketplace to limit which partner offers users can deploy.

| Control | Options | Who sets it |
|---|---|---|
| MCA billing profile policy | Free + Paid, Free, No | Billing administrator |
| EA enrollment policy | On, Off, Free/BYOL SKUs only | Enterprise administrator in Cost Management + Billing |
| Private Marketplace | Approved offers and plans, grouped in collections | User with the Marketplace admin role |
| Azure Policy | Restrict VM vendor, OS, version, size, location | Azure policy owners |

Private Marketplace works at the tenant level. Users can still search the full catalog but can only buy and deploy approved partner offers. A Global administrator assigns the Marketplace admin role, and the tenant needs at least one subscription. Microsoft's own offers and endorsed Linux distributions are always approved.

Turn on private Marketplace before you announce Marketplace as the preferred buying channel, not after the first unapproved deployment.

## What do partners get from listing on Microsoft Marketplace?

Partners get Microsoft billing, presence inside Microsoft products and a way to sell through customers' Azure commitments. Microsoft charges a 3% standard store service fee on transactable offers. Partners can apply a 50% discount on that fee for qualifying private offer renewals. Offer types include Azure applications, containers, virtual machines, SaaS, Dynamics 365, Microsoft 365, Power BI apps, managed services and professional services. The offer type can't be changed after you create the offer.

## Sources

- https://learn.microsoft.com/en-us/marketplace/
- https://learn.microsoft.com/en-us/marketplace/what-is-commercial-marketplace
- https://learn.microsoft.com/en-us/marketplace/azure-marketplace-overview
- https://learn.microsoft.com/en-us/marketplace/purchasing-overview
- https://learn.microsoft.com/en-us/marketplace/purchase-software-appsource
- https://learn.microsoft.com/en-us/marketplace/azure-consumption-commitment-benefit
- https://learn.microsoft.com/en-us/marketplace/purchase-control-options
- https://learn.microsoft.com/en-us/marketplace/create-manage-private-azure-marketplace-new
- https://learn.microsoft.com/en-us/partner-center/marketplace-offers/overview
- https://learn.microsoft.com/en-us/partner-center/marketplace-offers/publisher-guide-by-offer-type
- https://learn.microsoft.com/en-us/partner-center/marketplace-offers/marketplace-commercial-transaction-capabilities-and-considerations
