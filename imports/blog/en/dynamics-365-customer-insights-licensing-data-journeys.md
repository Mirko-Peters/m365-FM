---
title: "Dynamics 365 Customer Insights Licensing: Data, Journeys or Both?"
summary: "Dynamics 365 Customer Insights licensing is one tenant license for Data and Journeys. Capacity is bought as People Unified and People Interacted, not per user."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [dynamics-365-customer-insights, dynamics-365-customer-insights-data, dynamics-365-customer-insights-journeys, dataverse, dynamics-365-sales]
video: Cp_3d9_SJmo
video_title: "Dynamics 365 Customer Insights Explained: Data vs. Journeys"
video_date: 2026-12-03
keypoints:
  - "Since September 1, 2023, Dynamics 365 Customer Insights is one offering that includes both Customer Insights - Data and Customer Insights - Journeys."
  - "Customer Insights - Journeys is the former Dynamics 365 Marketing. Customer Insights - Data is the former standalone Customer Insights product."
  - "The license is tenant-level, not per user: capacity is measured in People Unified (Data) and People Interacted (Journeys)."
  - "The base license includes 100,000 unified people and 10,000 interacted people, pooled across all environments in the tenant."
  - "Monthly interactions are capped at 10 times your interacted people, reset every month and don't roll over."
  - "The cheaper attach license needs Dynamics 365 Sales, Customer Service, Field Service, Supply Chain Management, Finance or Commerce with 10 or more users."
faq:
  - q: "Can I buy only Customer Insights - Journeys without Customer Insights - Data?"
    a: "There is no separate SKU for either app. You buy the Customer Insights base license, which gives you rights to both, and then add capacity for the side you actually use. If you only run journeys, you add People Interacted packs and leave People Unified at the included amount."
  - q: "Do marketers need a Dynamics 365 user license to work in Customer Insights?"
    a: "No. Customer Insights uses capacity-based licensing, so you can add as many users as you want at no extra charge. If automatic user sync fails, an admin can assign the free Dynamics 365 Customer Insights - Journeys User License in the Microsoft 365 admin center to force the sync. Every user still needs at least one security role to open the app."
  - q: "Does a test email or a sandbox environment use up interacted people?"
    a: "Interacted people are counted at tenant level across production, sandbox, developer and trial environments. A contact or lead that receives an email, SMS, push notification or custom channel message, or submits a form or registers for an event, is counted once for 12 months. Keep test audiences small and reuse the same test contacts."
  - q: "Is outbound marketing still included in Customer Insights - Journeys?"
    a: "No. Microsoft removed the outbound marketing module from all environments in May 2026. Customer Insights - Journeys now means real-time journeys, so older Dynamics 365 Marketing segments, emails and journeys had to be rebuilt or transitioned."
  - q: "Where do I check how much Customer Insights capacity we have used?"
    a: "Entitlements show in the Microsoft 365 admin center under Billing > Your products. Journeys usage shows in the app under Settings > Quota limits, with entitled and used interacted people and monthly interactions for all environments. Data usage has its own quota page in Customer Insights - Data."
---

Dynamics 365 Customer Insights licensing is a single tenant-level license that includes both Customer Insights - Data and Customer Insights - Journeys. You don't choose between the two apps when you buy. You buy one base license and then size two capacity meters: People Unified for Data and People Interacted for Journeys. Users are not licensed per seat.

That answers the most common question after a demo: "Do we need Data, Journeys or both?" Commercially, you always get both. The real decision is which meter you need to grow. This guide explains the naming, the two meters and a practical way to size them.

## What are Customer Insights - Data and Customer Insights - Journeys?

Customer Insights - Data is Microsoft's customer data platform: it unifies records from many sources into one customer profile, builds segments and adds predictions. Customer Insights - Journeys plans and sends communications by email, SMS, push notification or custom channels, based on segments or real-time triggers.

The names cause most of the confusion. Before September 2023, Microsoft sold Dynamics 365 Marketing and Dynamics 365 Customer Insights as separate products. Since September 1, 2023, the [Dynamics 365 Customer Insights](https://www.m365.fm/entity/dynamics-365-customer-insights/) offering combines them:

| Today's name | Former name | What it does | Capacity meter |
|---|---|---|---|
| Customer Insights - Data | Dynamics 365 Customer Insights (standalone) | Unifies records into profiles, segments, measures, predictions | People Unified |
| Customer Insights - Journeys | Dynamics 365 Marketing (incl. real-time marketing) | Segment-led and trigger-led journeys, emails, SMS, forms, events | People Interacted |

A simple way to remember it: Data helps you see the customer, Journeys helps you respond. For a deeper look at the profile side, see [Dynamics 365 Customer Insights Data: What the CDP Does](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-customer-insights-data-cdp-explained/).

## How does Dynamics 365 Customer Insights licensing work?

Customer Insights is sold on a prepaid capacity model, with capacity pooled at tenant level. Microsoft's FAQ states there are no prerequisites for the standard license, you need only the base license plus any extra capacity you want.

What the base license includes:

| Component | Included in the base license | How it's counted |
|---|---|---|
| People Unified (Data) | 100,000 | Unique unified profiles across all Data instances in the tenant |
| People Interacted (Journeys) | 10,000 | Records that received an interaction in the last 12 months |
| Monthly interactions (Journeys) | 10x People Interacted | Resets monthly, no rollover |
| Users | Unlimited | No per-user license; access is controlled by Dataverse security roles |
| Dataverse entitlements | Granted once per tenant | Not multiplied by extra base offers |

There are two versions of the base license: a standard license and a lower-priced attach license. Prices vary by country, currency and agreement, so check the current figures on Microsoft's pricing page or with your reseller.

The attach license applies if you already have Dynamics 365 Sales, Customer Service, Field Service, Supply Chain Management, Finance or Commerce with 10 or more users. If you run [Dynamics 365 Sales](https://www.m365.fm/entity/dynamics-365-sales/) anyway, that discount is usually the first thing to confirm. Extra capacity is bought as add-on packs of People Unified or People Interacted on top of either base license.

## What counts as a unified person and an interacted person?

The two meters measure different things and are bought independently.

**People Unified** is the number of unique profiles that Customer Insights - Data creates by merging records across sources. If your match rules use email, five contact and lead rows that share one email address resolve to one unified profile, so they count once. Used quota is the total number of customers across all Data instances in the tenant.

**People Interacted** is the number of Dataverse records (contacts, leads, profiles or custom tables) that received an interaction in the last 12 months. Counted interactions are emails, SMS, push notifications, custom channel messages, voice calls, form submissions and event registrations. A record counts once, however many interactions it gets, and drops out after 12 months without one.

On top of that, Journeys has a monthly interaction quota of 10 times your interacted people. With 10,000 interacted people you can send 100,000 interactions a month. The quota resets monthly, doesn't roll over and isn't tied to individual people.

## Do you need Data, Journeys or both?

You always license both, but you rarely need to grow both meters at the same pace. Microsoft's FAQ says plainly that a customer who only uses Data only needs to add People Unified capacity.

| Your situation | What to deploy | Meter to grow |
|---|---|---|
| You want one customer view across ERP, web, loyalty and CRM data | Customer Insights - Data | People Unified |
| You send event invites, newsletters, welcome series from Dataverse contacts | Customer Insights - Journeys | People Interacted |
| You want journeys driven by unified profiles, predictions or behavioral segments | Both | Both |
| Sellers or service agents should see marketing touches on the timeline | Journeys (plus Sales or Customer Service) | People Interacted |

My rule of thumb: start with Journeys alone if your contacts already live cleanly in [Dataverse](https://www.m365.fm/entity/dataverse/). Add Data when the same person exists in several systems with different IDs and your segments keep missing or doubling people. Unifying first and messaging second costs more time up front, but it stops you from paying interacted-people capacity for duplicates.

## How do you size Customer Insights capacity without overbuying?

Size People Interacted for your busiest month, not your average one. Microsoft's guidance is to buy enough quota for your highest expected monthly volume.

1. **Count reachable people, not database rows.** Estimate how many distinct contacts and leads will receive at least one message or submit one form in a 12-month window.
2. **Check the interaction ratio.** If you send many messages to a small audience, the 10x monthly interaction quota can bind before the people count does.
3. **Include every environment.** Sandbox, developer and trial environments count against the same tenant pool, so keep test segments small.
4. **Plan increases, not cuts.** You can add capacity at any time during the subscription, but reductions only take effect on your agreement anniversary.
5. **Watch the meters.** Entitlements appear in the Microsoft 365 admin center under **Billing** > **Your products**. Journeys usage appears in the app under **Settings** > **Quota limits**, and Microsoft sends in-app notifications as you approach and exceed the paid quota.

My recommendation: run one quarter on the base capacity, read the quota page monthly, and only then buy add-on packs. Note also that SMS needs a separate account with a supported provider, because the license doesn't include phone numbers or SMS delivery.

## What changed for former Dynamics 365 Marketing customers?

Existing customers could renew on the old standalone model during a transition window that ran through September 1, 2025, with contracts ending no later than September 1, 2027. After that, everyone moves to the consolidated license. On the product side, Microsoft removed the outbound marketing module from all environments in May 2026, so Customer Insights - Journeys now means real-time journeys only.

If your team still says "D365 Marketing", ask one question in every meeting: "Do you mean Data or Journeys?" It saves a lot of wrong assumptions about scope and cost.

## Sources

- https://learn.microsoft.com/dynamics365/marketing/ci-faq
- https://learn.microsoft.com/en-gb/dynamics365/customer-insights/journeys/license-setup
- https://learn.microsoft.com/en-US/dynamics365/marketing/purchase
- https://www.microsoft.com/en-us/dynamics-365/products/customer-insights/pricing
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/journeys/transition-overview
- https://learn.microsoft.com/en-us/dynamics365/customer-insights/overview
