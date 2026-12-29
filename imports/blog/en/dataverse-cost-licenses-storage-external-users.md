---
title: "Dataverse Cost: What You Pay and What Drives the Bill"
summary: "Dataverse cost starts at $20 per user per month for Power Apps Premium. See what storage, external users and extra environments add, with official list prices."
status: approved
publish: true
author: mirko-p
date: 2026-12-30
render: v2
topics: [dataverse, power-apps-premium, power-pages, total-cost-of-ownership, power-platform-environment]
video: 3AtUaUm7Nso
video_title: "The Dataverse Trap: Why Your Power Apps Project Is So Expensive"
video_date: 2026-12-29
keypoints:
  - "Dataverse has no single price: you pay for user licenses or pay-as-you-go meters, plus storage above the capacity included in your tenant."
  - "Power Apps Premium lists at $20 per user per month and adds 250 MB of Dataverse database and 2 GB of file capacity to the tenant pool."
  - "Extra Dataverse capacity lists at $40 per GB per month for database, $10 for log and $2 for file, billed annually."
  - "Pay-as-you-go costs $10 per active user per app per month, so it matches Power Apps Premium at two apps per user."
  - "Guests who open a canvas app on Dataverse need a license from the tenant that holds the data. External website users are covered by Power Pages capacity."
  - "Every production or sandbox environment consumes at least 1 GB of capacity, even without a database."
faq:
  - q: "Is Dataverse included in Microsoft 365?"
    a: "Not for your own standalone apps. Some Microsoft 365 applications include limited Dataverse rights for their own features, but Microsoft says these don't cover standalone custom apps or premium flows. Dataverse for Teams was the exception inside Teams, but it is deprecated, and new environments can't be created since November 15, 2026."
  - q: "Can I try Dataverse for free?"
    a: "Partly. The Power Apps Developer Plan is free for building. But since November 15, 2026, signing up no longer creates an environment, so ask your admin for a managed developer environment. Running apps there requires a premium license, even for makers. Production users need a license or a pay-as-you-go environment."
  - q: "Can I still buy the $5 Power Apps per app license?"
    a: "It depends on how you buy. Since January 2, 2026, it is no longer sold to new direct customers. Existing Enterprise customers can renew it, and Microsoft says Cloud Solution Provider customers aren't affected. Everyone else should compare Premium with the pay-as-you-go meter."
  - q: "What happens if I go over my Dataverse storage?"
    a: "Creating, copying and restoring environments can be blocked. Microsoft has also documented an upcoming validation process that restricts sandboxes to admins after 30 days of overage and disables them after 90. Production environments are excluded from those two stages."
  - q: "Do API limits add to the Dataverse bill?"
    a: "Rarely. Power Apps Premium includes 40,000 requests per user per 24 hours, while per app and pay-as-you-go users get 6,000. Microsoft expects few users to exceed these limits, and the pay-as-you-go meter for requests isn't available yet."
---

Dataverse costs $20 per user per month with Power Apps Premium, or $10 per active user per app per month with pay-as-you-go. Storage above your included capacity adds $40 per GB per month for database, $10 for log and $2 for file. External users are priced separately. Unplanned users, environments and database growth drive the bill.

All prices are US list prices from Microsoft pages, checked in December 2026. Your agreement may differ.

## How much does Dataverse cost per user?

Every person who uses an app on Dataverse needs premium rights, even if they open it once. A Microsoft 365 E3 or E5 license doesn't cover it.

| Option | List price | Fits when |
|---|---|---|
| [Power Apps Premium](https://www.m365.fm/entity/power-apps-premium/) | $20 per user/month | People use two or more apps regularly |
| Power Apps Premium, 2,000+ licenses | $12 per user/month | Large rollouts |
| Pay-as-you-go | $10 per active user/app/month | One app, or irregular use |
| Power Apps per app | $5 per user/app/month | Renewals and CSP purchases; closed to new direct customers |

The break-even is simple: at two apps per user, pay-as-you-go costs the same as Premium. Below that, or when many people skip a month, the meter is cheaper.

The video that goes with this article says licensing grows "geometrically". The list prices don't support that. Premium grows in line with users, and pay-as-you-go with users times apps.

## How much does Dataverse storage cost?

Dataverse storage costs nothing extra until you exceed the capacity included in your tenant. After that, the storage type matters more than the volume: a gigabyte of database costs 20 times as much as a gigabyte of files.

| Capacity type | What fills it | Included per Premium license | Add-on per GB/month | Pay-as-you-go per GB/month |
|---|---|---|---|---|
| Database | Table rows and indexes | 250 MB | $40 | $48 |
| File | Attachments, file and image columns | 2 GB | $2 | $2.40 |
| Log | Audit history, plug-in traces, elastic tables | None | $10 | $12 |

On top of that, the tenant gets a one-time default capacity, and here Microsoft's own documents disagree. Microsoft announced higher defaults in December 2025. The capacity table in the December 2026 licensing guide lists 20 GB database, 20 GB file and 2 GB log for Power Apps, but the example in the same guide still calculates with 10 GB database. Trust the figure in your Power Platform admin center.

### Example: What does Dataverse cost for 50 users?

This is my own calculation, using the 20 GB default:

- **Licenses:** 50 × $20 = $1,000 per month.
- **Included database:** 20 GB + 50 × 250 MB = about 32 GB.
- **Included file storage:** 20 GB + 50 × 2 GB = 120 GB.
- **If you need 40 GB of database:** 8 add-ons × $40 = $320 per month.
- **Total:** $1,320 per month, before external users.

The video says such a deployment gets "a few gigs" and that attachments soon break the limit. With these numbers, database and log deserve more attention than files. Unused capacity can also cover cheaper types, from database to log to file, but never the other way.

### Do extra environments double the cost?

No, not automatically. Each production or sandbox environment consumes at least 1 GB, and a full copy also duplicates the stored data. User licenses aren't charged again: Premium covers unlimited apps for the user.

My recommendation: copy environments without production data where you can, and build in managed developer environments, which don't count against capacity. Running apps there requires a premium license, and unmanaged developer environments will be deleted starting January 15, 2027. If you're already near the limit, [find your largest tables first](https://www.m365.fm/community/u/mirko-p/blog/reduce-dataverse-storage-use-find-big-tables-free-up-capacity/).

## How much do external users cost in Dataverse?

External users aren't free in Dataverse, and the price depends on how they get in.

- **Guests in a canvas app** need the same license as employees. With Dataverse, it must be assigned in the tenant where the data is located. A license from the guest's home tenant isn't enough.
- **Signed-in website visitors** are covered by [Power Pages](https://www.m365.fm/entity/power-pages/) capacity: $200 per month for 100 users per site, or $4 per active user with pay-as-you-go.
- **Anonymous website visitors** cost $75 per month for 500 users per site, or $0.30 per active user.

At entry-level prices, the signed-in pack beats pay-as-you-go from 51 active users per month, and the anonymous pack from 251.

The video describes billing per login or capacity pack and says you pay for transactions. Logins and transactions are outdated units: Power Pages counts unique users per website per month, so someone who logs in daily counts once. The packs also bring storage, with 2 GB of database and 16 GB of file capacity per authenticated pack.

## When is Dataverse worth the cost?

Dataverse is worth paying for when several apps share related data, when access differs by role, row or column, or when you must prove who changed what. You are paying for control, not for speed.

Dataverse doesn't make a badly written app fast. If a query can't be delegated to the server, Power Apps works with only the first 500 records by default, up to a maximum of 10,000.

For a simple request form owned by one team, compare [Dataverse and SharePoint lists](https://www.m365.fm/community/u/mirko-p/blog/dataverse-vs-sharepoint-lists-which-to-use/) first.

### Is SQL a way around premium licensing?

No. The video suggests that linking Power Apps to SQL Server avoids license costs. Microsoft classifies both SQL Server and Azure SQL as premium connectors, so users need the same rights. SQL can change your storage and operating costs, as the [Dataverse vs Azure SQL comparison](https://www.m365.fm/community/u/mirko-p/blog/dataverse-vs-azure-sql-for-power-apps/) explains.

## How can you reduce Dataverse cost with a hybrid model?

Keep sensitive, shared records in Dataverse and simple team data in SharePoint lists, but split the apps too. If one app connects to both, everyone who opens it needs premium rights.

The video's example has interns adding feedback to a list without premium licenses. That works only if their app uses standard connectors alone. Copying Dataverse data into a list through a flow isn't a loophole either: under Microsoft's multiplexing rules, people who access Power Platform indirectly must be licensed as well.

My rule of thumb: go hybrid when the list app makes sense on its own. If it needs constant syncing, the maintenance can eat up the savings.

## How do you estimate Dataverse cost before you build?

Use one formula:

**Monthly cost = user licenses or active users + external user capacity + storage above the included pool**

Three questions give you the inputs and show whether Dataverse is justified:

1. **Who owns the data?** If nobody will maintain tables, roles and retention, don't start with Dataverse.
2. **How will it grow?** Estimate users, apps per user, external visitors, rows, attachments and audit history for the first two years.
3. **Which requirement justifies premium?** Name it, such as column-level security or an audit obligation. If you can't, start with a list.

## Sources

- [Power Apps pricing](https://www.microsoft.com/en-us/power-platform/products/power-apps/pricing)
- [Power Platform licensing guidance](https://www.microsoft.com/licensing/guidance/Power-Platform)
- [Power Platform Licensing Guide, December 2026 (PDF, copy hosted by Licensing School)](https://www.licensingschool.co.uk/wp-content/uploads/2026/12/Power-Platform-Licensing-Guide-December-2026.pdf)
- [Power Platform Licensing Guide, March 2026 (PDF, hosted by Microsoft)](https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/bade/documents/products-and-services/en-us/bizapps/Power-Platform-Licensing-Guide-March-2026-PUB.pdf)
- [Dataverse capacity announcement, December 2025](https://www.microsoft.com/power-platform/blog/2025/12/04/dataverse-capacity/)
- [Power Platform licensing FAQs](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq)
- [Licensing overview for Power Platform](https://learn.microsoft.com/en-us/power-platform/admin/pricing-billing-skus)
- [Power Apps per app license sales end](https://www.microsoft.com/licensing/news/power-app-per-app-end-of-sale)
- [Pay-as-you-go meters](https://learn.microsoft.com/en-us/power-platform/admin/pay-as-you-go-meters)
- [Dataverse capacity-based storage](https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage)
- [Share a canvas app with guest users](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/share-app-guests)
- [Power Apps Developer Plan](https://learn.microsoft.com/en-us/power-apps/maker/developer-plan)
- [Dataverse for Teams environments](https://learn.microsoft.com/en-us/power-platform/admin/about-teams-environment)
- [Requests limits and allocations](https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations)
- [Understand delegation in a canvas app](https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/delegation-overview)
