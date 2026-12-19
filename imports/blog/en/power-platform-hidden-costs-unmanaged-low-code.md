---
title: "Power Platform Hidden Costs: Where Unmanaged Low-Code Adds Up"
summary: "Power Platform hidden costs come from premium connectors, flow ownership, Dataverse capacity, environment sprawl and new managed environment license rules."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [power-platform, total-cost-of-ownership, dataverse, power-automate-process-license, managed-environments, shadow-it]
video: FMePpiIB1e8
video_title: "The Hidden Danger of Low Code: Is Your Power Platform Unmanaged?"
video_date: 2026-12-14
keypoints:
  - "Microsoft 365 licenses cover standard connectors only. Premium, on-premises and custom connectors need a standalone Power Apps or Power Automate plan."
  - "Automated and scheduled cloud flows use the flow owner's license, while instant flows use the license of the user who runs them."
  - "Every Power Platform environment consumes 1 GB of Dataverse capacity, whether or not it has a database."
  - "Production and sandbox environments are not part of the automatic inactivity cleanup, so unused ones keep consuming capacity."
  - "When a tenant goes over its Dataverse capacity, creating, copying and restoring environments is blocked."
  - "From February 2027, users without a qualifying premium license are blocked from opening apps in managed environments."
  - "A Power Automate Process license is assigned to a flow, not a user, and gives it 250,000 requests per 24 hours."
faq:
  - q: "Can one service account with a Premium license run flows for the whole company?"
    a: "No. Microsoft calls this multiplexing. If many users benefit from a premium flow that runs under one shared account, you either license those users or assign a Process license to the flow. A single Premium license on a shared account used by many people is non-compliant."
  - q: "Do users who only approve requests need a premium license?"
    a: "No. Microsoft's Power Automate licensing FAQ states that users who only respond to approval requests don't need a Premium license. The license requirement sits with the flow owner or, for instant flows, with the person running the flow."
  - q: "What happens to a premium flow when its owner leaves?"
    a: "Admins are notified by email about flows that need licenses and have 90 days to act. After that, environment create, copy and restore operations are disabled, and after 180 days in total flows can be suspended. Assign a license to a new owner (only solution-aware flows can change owner in place) or a Process license to the flow."
  - q: "Do trial and developer environments count against Dataverse capacity?"
    a: "No. Trial, preview, support, developer and Teams environments don't count against tenant capacity. Production and sandbox environments do, and each one consumes at least 1 GB."
  - q: "Where can I see which users need licenses for managed environments?"
    a: "In the Power Platform admin center, go to Licensing > Power Apps > Summary and download the report Users requiring licenses in Managed Environments. It lists users who will be blocked once enforcement starts."
---

Power Platform hidden costs are the license and capacity charges that appear after apps and flows spread without governance: premium licenses triggered by connectors and flow ownership, Dataverse capacity consumed by forgotten environments, request limits, and the new license enforcement for managed environments. The Microsoft 365 license that made the first app "free" covers far less than most makers assume.

Building is cheap, so nobody asks about running costs until renewal. By then you pay for thousands of assets and can't say which ones still matter.

## What are the hidden costs of Power Platform?

The hidden costs of Power Platform are recurring charges that no single maker sees: premium licenses, Dataverse capacity, request capacity, Process licenses and licenses for managed environments. Each grows with the number of unmanaged assets, not business value.

| Cost driver | What triggers it | Where you see it |
|---|---|---|
| Premium licenses | Premium, custom or on-premises connectors; Dataverse | License reports in the admin center |
| Flow ownership | Automated flow owned by an unlicensed or departed user | License enforcement emails, flow downgrade |
| Dataverse capacity | Data growth, audit logs, every extra environment | Licensing > Dataverse |
| Request capacity | High-volume flows above per-license daily limits | Licensing > Power Automate > Usage |
| Process licenses | Shared service accounts, service principal ownership | Per flow, per environment |
| Managed environment licenses | Standard apps moved into managed environments | Users requiring licenses report |

## Why does a "free" Power App suddenly need premium licenses?

Microsoft 365 licenses include standard connectors only. According to the Power Platform licensing FAQ, a standalone Power Apps or Power Automate plan is required to access all premium, on-premises and custom connectors. SQL, Azure and Dynamics 365 connectors are premium, and so is the on-premises data gateway.

Users who access an environment with Dataverse need a Power Apps Premium or per app plan. One maker decision, such as switching an app from a SharePoint list to Dataverse or adding a SQL connection, changes the license need for every user of that app. Microsoft's in-product enforcement for apps under the old transition rules started on April 1, 2025.

## Who pays for a premium cloud flow: the owner or every user?

It depends on the trigger. Automated and scheduled flows use the flow owner's license. Instant flows, such as button flows or flows started from Power Apps, use the license of the person who runs them.

Microsoft's Power Automate licensing FAQ shows where costs hide:

- An instant flow with premium connectors needs a Premium license for every user who runs it, or a Process license on the flow.
- An automated flow needs only the owner licensed, unless it also benefits the triggering user, for example by emailing them. Microsoft counts that as multiplexing.
- A shared service account with one Premium license, used by many people, is non-compliant.
- Service principal-owned flows with premium connectors need a Process or per-flow license, or a designated licensed user.

When a premium flow's owner leaves or loses their license, admins get an email and have 90 days to fix it before environment lifecycle operations such as create, copy and restore are disabled, and 180 days in total before flows can be suspended. If you hand a premium flow to a new owner without a Premium license, it keeps running for 30 days and is then turned off. See [how to reassign orphaned Power Automate flows](https://www.m365.fm/community/u/mirko-p/blog/orphaned-power-automate-flows-reassign/) for the cleanup steps.

## How does environment sprawl drive up Dataverse costs?

Every environment consumes 1 GB of Dataverse capacity, even without a database. Capacity is pooled at tenant level across database, file and log storage, so one team's abandoned sandbox shrinks everyone else's share.

Automatic cleanup won't help. Microsoft's inactivity cleanup covers default, developer and Dataverse for Teams environments. Production and sandbox environments are not included. A three-year-old project environment keeps its capacity until someone deletes it.

Exceeding the tenant entitlement has operational consequences, not only financial ones. Microsoft describes these stages for a rollout still in progress:

1. **Over 100 percent:** creating, copying, restoring, converting and recovering environments, and adding Dataverse to an environment, is blocked.
2. **After 30 days:** affected sandbox environments go into administration mode.
3. **After 90 days:** sign-in to affected sandboxes is blocked for everyone, including admins.

Production environments and sandboxes with pay-as-you-go billing are exempt from stages 2 and 3. Rule of thumb: check Licensing > Dataverse > Environments every quarter and ask the owner of each of the top ten environments what it is for. Audit logs and plug-in trace logs count as log capacity and grow quietly.

## Do high-volume flows cost extra?

They can. Each license comes with a daily request limit, for example 40,000 Power Platform requests per 24 hours for paid per-user licenses and 6,000 for Microsoft 365 users with Power Platform access. Connector calls, retries and pagination count.

Microsoft reserves the right to enforce limits for overages, and heavy usage can be throttled. The fix is more capacity: Power Platform requests add-on packs, each adding 50,000 requests per 24 hours, or a Process license for a specific flow. A Process license gives the flow 250,000 requests per 24 hours, and you can stack up to 10 on one flow if it is in a solution. Duplicate and abandoned flows that poll every minute consume the same limits as your critical ones.

## Will managed environments raise my license bill?

Yes, if your makers built apps on Microsoft 365 rights. In a managed environment, every user who runs an app needs Power Apps Premium, Power Automate Premium or a qualifying Dynamics 365 license, and that includes users of standard apps.

Microsoft's timeline: admin notifications began in March 2026, in-app warnings for users in June 2026, and from February 2027 unlicensed users are blocked from opening apps in managed environments. Before moving the default or a large team environment to managed, download the **Users requiring licenses in Managed Environments** report under Licensing > Power Apps > Summary.

My recommendation: decide per environment. Keep personal productivity apps with standard connectors in a governed but unmanaged zone, and put only apps with a business owner and a license budget into managed environments. The [Power Platform shadow IT guide](https://www.m365.fm/community/u/mirko-p/blog/power-platform-shadow-it-governance/) describes that routing model.

## How do you reduce Power Platform hidden costs?

Costs stay predictable when every premium asset has an owner, a purpose and a review date. Licensing alone won't fix sprawl.

- Review the Power Automate license report and turn on auto-claim for user licenses, as Microsoft recommends.
- Move business-critical flows into solutions so owners can be changed and Process licenses can be assigned.
- Delete or archive production and sandbox environments that nobody can justify.
- Block premium and custom connectors in the default environment with a data policy, so premium usage starts with a request, not a surprise.
- Track the cost per environment and map it to a business owner, following the [four pillars of Power Platform governance](https://www.m365.fm/community/u/mirko-p/blog/power-platform-governance-four-pillars/).

## Sources

- https://learn.microsoft.com/en-us/power-platform/admin/powerapps-flow-licensing-faq
- https://learn.microsoft.com/power-platform/admin/power-automate-licensing/faqs
- https://learn.microsoft.com/en-us/power-platform/admin/power-automate-licensing/when-flows-are-turned-off
- https://learn.microsoft.com/en-us/power-automate/change-cloud-flow-owner
- https://learn.microsoft.com/en-us/power-platform/admin/capacity-storage
- https://learn.microsoft.com/power-platform/admin/automatic-environment-cleanup
- https://learn.microsoft.com/en-us/power-platform/admin/api-request-limits-allocations
- https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-licensing
