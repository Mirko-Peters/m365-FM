---
title: "Reduce Power BI Licensing Costs in Fabric: 6 Hidden Drivers"
summary: "Reduce Power BI licensing costs in Fabric: block unapproved self-service buys, cap PPU growth, reuse semantic models and remove idle licenses."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [power-bi-premium-per-user, fabric-capacity, semantic-model, fabric-domains, bi-center-of-excellence, power-bi-pro]
video: HU8d1kxxuuc
video_title: "Microsoft Fabric: Stop the 'Hidden' Licensing Costs Now"
video_date: 2026-12-05
keypoints:
  - "By default, every new Microsoft 365 product allows self-service purchases, so users can buy Power BI licenses unless a Global Administrator turns this off per product."
  - "Microsoft Learn recommends PPU when a limited group needs Premium features and every user who accesses the PPU workspace can have a PPU license."
  - "On an F64 or larger Fabric capacity, users with a Free license and a Viewer role can view Power BI content; creators still need Pro or PPU."
  - "Only promoted or certified semantic models can be marked as discoverable, which lets users find them and request Build permission instead of copying them."
  - "Fabric domains let you delegate certification to domain admins, so each business area can name its own reviewers for trusted semantic models."
  - "Microsoft recommends reviewing licensed users against the activity log, for example users with no activity for six months."
faq:
  - q: "Can I see which Power BI licenses users bought themselves?"
    a: "Yes. In the Microsoft 365 admin center, go to Billing > Your products and filter the Products tab by Self-service. You can take control of a subscription there, then move its users to a central subscription or cancel it."
  - q: "Should I turn off Power BI trials to save money?"
    a: "Microsoft's guidance is generally not to disable trials. It suggests doing so only when there are significant cost concerns, license prerequisites or a regulatory need. A better first step is to monitor trial activity in the activity log, for example the OptInForPPUTrial event."
  - q: "Do report viewers need a Pro license on an F2 or F32 capacity?"
    a: "Yes. On F SKUs smaller than F64, each user viewing Power BI content needs Pro, PPU or an individual trial. Free users only get viewing rights from F64 upward, and only with a Viewer role on the workspace."
  - q: "Does giving someone Build permission cost a license?"
    a: "Build permission itself is not a license. It allows a user to create reports and other content on an existing semantic model. The user still needs the license their workspace and capacity require, for example Pro or PPU to publish outside My workspace."
---

To reduce Power BI licensing costs in Fabric, control how licenses and capacity are bought, not only what they cost. Turn off or redirect self-service purchases, move large PPU audiences to an F64 or larger capacity, reuse one certified semantic model instead of copies, and remove licenses nobody uses. Microsoft already provides the settings for each step.

The costs aren't really hidden. They're spread across many small decisions that nobody adds up. The table below maps each cost driver to the control that stops it.

## Where do hidden Power BI licensing costs come from?

Hidden costs come from decentralized decisions: individual purchases, uncoordinated license tiers and copies of the same data model. Each looks small on its own and only becomes visible on the monthly invoice.

| Cost driver | What happens | Control to use |
|---|---|---|
| Self-service purchases | Users buy Pro or PPU on their own | Microsoft 365 admin center: self-service trials and purchases |
| PPU sprawl | A pilot with PPU grows to hundreds of viewers | Forecast the audience and move to F64 or larger early |
| Duplicate semantic models | Each copy refreshes and uses capacity | Endorse, make discoverable, grant Build permission |
| Workspace sprawl | Teams create workspaces without owners | Fabric domains, workspace policy, default domain |
| Idle licenses | Paid seats with little or no use | Review the activity log, group-based licensing |
| Mixed tiers by team | One team buys PPU, another a capacity | Center of Excellence approves license decisions |

## How do you stop self-service Power BI purchases?

A Global Administrator turns them off per product in the Microsoft 365 admin center under **Settings > Org settings > Services > Self-service trials and purchases**, choosing **Allow**, **Allow for trials only** or **Do not allow**. There is no single tenant-wide switch.

Microsoft states that "by default, all new products are set to allow users to make a self-service purchase." The same setting is available through the MSCommerce PowerShell module with the `AllowSelfServicePurchase` policy. Existing purchases appear under **Billing > Your products**, filtered by **Self-service**, where you can take control of the subscription.

A softer option sits in the Fabric admin portal: the **Licensing requests** URL in the **Publish "Get Help" information** tenant setting redirects users who would buy a license to your own request page. Trial sign-ups are not redirected. Microsoft's implementation planning guide describes this as a way to disallow self-service purchasing.

My recommendation: don't block everything on day one. Microsoft itself warns against putting too many obstacles between users and a license. Redirect buyers to a request form with a short approval path instead.

## When does Premium Per User become more expensive than capacity?

PPU gets expensive once the audience is large, because every viewer needs a PPU license. Microsoft Learn recommends PPU "when a limited group needs most Premium Power BI features and every user who accesses content in the PPU workspace can have a PPU license."

The tipping point is viewing rights. On an F64 or larger capacity, users with a Free license and a Viewer role on the workspace can view Power BI content. Below F64, every viewer needs Pro, PPU or an individual trial. Content creators always need Pro or PPU. Also note that a PPU workspace can only be accessed with a PPU license or a trial, so Pro users can't simply consume it.

The scenario from the video is common: a marketing team starts a pilot on PPU, a report gets popular, and IT ends up buying capacity on top of the existing PPU seats. My rule of thumb: when a PPU report is likely to reach other departments, forecast the viewer count before the pilot ends. Microsoft is retiring the Power BI Premium per-capacity (P) SKUs, so any new capacity should be an F SKU. For sizing and overages, see [how to prevent Fabric capacity throttling](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/).

## How do duplicate semantic models raise Fabric costs?

Every copied semantic model needs its own storage and its own refresh, and on Fabric those refreshes consume capacity. The fix is to make one trusted model easy to find and easy to extend.

Three settings work together:

1. **Endorse the model.** Any user with write permission can promote an item. Certification is limited to reviewers a Fabric administrator names.
2. **Make it discoverable.** In the model's settings under **Endorsement and discovery**, a workspace Admin or Member selects **Make discoverable**. This only works for promoted or certified models, and the tenant settings under **Discovery settings** must allow it.
3. **Grant Build permission.** Build permission lets users create reports on the model. By default, users without it get a dialog to email the owner and request access.

To find existing copies, open the workspace **lineage view**, which shows how items connect, and use impact analysis for downstream items in other workspaces. One [semantic model](https://www.m365.fm/entity/semantic-model/) that refreshes once and serves fifteen reports is cheaper than fifteen models that each refresh overnight.

## How do Fabric domains help control licensing costs?

Domains don't change prices, but they assign ownership. A Fabric domain groups workspaces by business area, such as finance or sales, and every item in a domain workspace gets the domain attribute.

The cost benefit comes from delegation. Fabric admins can let domain admins override certification settings, so finance can name its own certifiers for revenue models. A default domain can also assign new workspaces automatically when specified users or security group members create them. Clear ownership answers the question "who pays for this workspace?" before the invoice arrives. The first settings to lock down are listed in [Microsoft Fabric governance: what admins lock down first](https://www.m365.fm/community/u/mirko-p/blog/microsoft-fabric-governance-what-admins-lock-down-first/).

## How do you find unused Power BI licenses?

Compare the list of licensed users with the Power BI activity log. Microsoft's planning guidance suggests looking for licenses with no activity for six months or only a single use, then reclaiming them. Group-based licensing in Microsoft Entra makes this easier, because removing a user from the group removes the license.

Trials need the same attention. Instead of disabling them, watch trial sign-ups in the activity log, for example the `OptInForPPUTrial` event, so you know which users will ask for a paid license next.

## What should a Center of Excellence do about licensing?

A Center of Excellence (COE) is, in Microsoft's words, "an internal team of technical and business experts" that creates standards, training and governance guidance. For licensing, it should own the decision between PPU, Pro and capacity rather than leaving it to each team.

Practical tasks from Microsoft's planning guidance:

- Use smaller capacities for development and test, such as F16, and larger ones for production.
- Watch billable storage and usage in the Fabric Capacity Metrics app.
- Set budgets and spending limits in Microsoft Cost Management.

My recommendation: publish a one-page workspace policy that says who can create a workspace, which ones need capacity approval and where the certified models live. The [OneLake catalog](https://www.m365.fm/community/u/mirko-p/blog/onelake-catalog-find-and-govern-data-in-fabric/) is the place to point people to.

## Sources

- https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-subscriptions-licenses-trials
- https://learn.microsoft.com/en-us/entra/fundamentals/concept-group-based-licensing
- https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/8-manage-licenses
- https://learn.microsoft.com/en-us/fabric/enterprise/licenses
- https://learn.microsoft.com/en-us/microsoft-365/commerce/subscriptions/manage-self-service-purchases-admins
- https://learn.microsoft.com/en-us/power-bi/enterprise/service-admin-disable-self-service
- https://learn.microsoft.com/en-us/fabric/admin/service-admin-portal-help-support
- https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview
- https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-discovery
- https://learn.microsoft.com/en-us/power-bi/connect-data/service-datasets-build-permissions
- https://learn.microsoft.com/en-us/fabric/governance/lineage
- https://learn.microsoft.com/en-us/fabric/governance/domains
- https://learn.microsoft.com/en-us/power-bi/guidance/fabric-adoption-roadmap-center-of-excellence
