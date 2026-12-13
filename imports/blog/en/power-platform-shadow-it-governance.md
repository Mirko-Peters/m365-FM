---
title: "Power Platform Shadow IT: Govern It Without Blocking Makers"
summary: "Power Platform shadow IT shrinks when you find it in the inventory, route makers to managed developer environments and enforce data policies automatically."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [shadow-it, power-platform, environment-routing, managed-environments, default-environment, power-platform-center-of-excellence]
video: NaNXtkadbiU
video_title: "Shadow IT vs  Governance   How to Rebuild the Power Platform Bridge"
video_date: 2026-12-03
keypoints:
  - "Power Platform inventory in the admin center lists agents, apps, flows and Power Pages sites across all environments of a tenant."
  - "Created, updated or deleted resources appear in Power Platform inventory within 15 minutes."
  - "Environment routing sends makers to their own managed developer environment instead of the default environment. The setting is off by default."
  - "Data policies sort connectors into Business, Non-Business and Blocked groups. Connectors in different groups can't share data in one app or flow."
  - "Microsoft suggests evaluating a move out of the default environment once 10 or more employees use an app or flow."
  - "Unmanaged developer environments are deprecated. Microsoft says to enable Managed Environments on them before December 15, 2026, to keep them."
faq:
  - q: "Can I block the default environment in Power Platform?"
    a: "Not in a way Microsoft documents. Every employee in an organization that uses Power Platform has access to the default environment. What you can do is route makers to their own developer environments, enable Managed Environments on the default environment, and apply data policies and sharing limits there so it stays a space for personal productivity."
  - q: "Does environment routing need a premium license for every maker?"
    a: "Building and previewing apps and flows in a managed developer environment doesn't require a premium license. A user or maker needs a premium license to run an app or flow there. The Developer Plan doesn't include the Managed Environments entitlement."
  - q: "What happens to existing apps when I tighten a data policy?"
    a: "Apps, flows and agents are re-evaluated after a policy change. Resources that violate the policy are suspended or quarantined, and connections to a fully blocked connector are disabled. Enforcement usually completes within an hour, up to 24 hours for the largest tenants, so warn makers before you change a policy."
  - q: "Can I stop a risky canvas app without deleting it?"
    a: "Yes. Admins can quarantine a canvas app with the Set-AppAsQuarantined PowerShell cmdlet. Makers can still edit a quarantined app, but users can't play it. Set-AppAsUnquarantined releases it again once the issue is fixed."
  - q: "How do I tell makers about the rules before they start building?"
    a: "Use maker welcome content in a managed environment. It replaces the default Power Apps first-time help with your own text and a Learn more link, and makers see it when they sign in to Power Apps or Copilot Studio. You can add a consent button, and each acknowledgement is logged as UserConsented for audit in Microsoft Purview."
---

To govern Power Platform shadow IT, make the governed path the fastest path for makers. Find unmanaged apps and flows in Power Platform inventory, route new makers to managed developer environments, enforce data policies automatically, and move high-value apps into dedicated environments. Blocking makers doesn't remove the work. It only removes your visibility.

## What is shadow IT in Power Platform?

[Shadow IT](https://www.m365.fm/entity/shadow-it/) in Power Platform is any app, flow or agent that runs business processes without IT knowing who owns it, what data it touches or who uses it. Most of it sits in the [default environment](https://www.m365.fm/entity/default-environment/), because every employee in an organization that uses Power Platform has access to it.

It is rarely malicious. A maker who waits weeks for an environment or a security group will share an app with everyone, or use a personal connector, because that gets the job done today. The result is apps without a valid owner, unknown data flows, and processes that stop when one person leaves.

## Why does blocking makers make Power Platform shadow IT worse?

Blocking moves the work out of sight. A manual ticket for every environment, connector or share request creates a queue, and makers route around queues.

My rule of thumb: every approval step you add needs an automated alternative next to it. If the only answer IT gives is "no", the business finds a tool IT doesn't see. Governance that works in Power Platform is mostly configuration, not review meetings.

## How do you govern Power Platform shadow IT step by step?

You govern Power Platform shadow IT in five steps: find it, isolate makers, guard data, limit sharing, and promote what matters. The table maps each step to the Microsoft control that does the work.

| Step | Problem it solves | Microsoft control | Where to configure |
|---|---|---|---|
| 1. Find it | No overview of who built what | Power Platform inventory, actions page | Manage > Inventory; Actions |
| 2. Isolate it | Makers collide in the default environment | Environment routing to managed developer environments | Manage > Tenant settings > Environment routing |
| 3. Guard data | Business data flows into personal services | Data policies with Business, Non-Business and Blocked groups | Security > Data and privacy > Data policy |
| 4. Limit reach | Apps shared with the whole company | Sharing limits in Managed Environments | Manage > Environments > Edit Managed Environments |
| 5. Promote | Critical apps live in a personal space | Move to a shared or dedicated environment with ALM | Environment strategy and pipelines |

## How do you find shadow IT apps and flows in Power Platform?

Start with Power Platform inventory. It gives tenant administrators one view of all agents, apps, flows and Power Pages sites (preview) across every environment, under **Manage > Inventory** in the Power Platform admin center.

New, changed or deleted resources appear within 15 minutes. Filter by environment with the full environment name, because partial matches don't work. Then open **Actions** in the admin center. Its recommendations list apps without a valid owner (apps active in the last 90 days) and apps not used in the last 60 days. Full details are limited to managed environments. Those two lists are your first cleanup backlog.

Microsoft also recommends tracking which core connectors that can't be blocked are used in the default environment. Its example is tracking apps and flows that use the Exchange connector and moving those makers to an environment that allows outbound email. The [CoE Starter Kit](https://www.m365.fm/entity/power-platform-center-of-excellence/) reports connector usage across environments, with a dashboard that refreshes every 24 hours.

My recommendation: contact the owners of the busiest unmanaged apps before you touch anything. An offer of help gets answers. A policy email from a no-reply address gets silence.

## How does environment routing keep makers out of the default environment?

[Environment routing](https://www.m365.fm/entity/environment-routing/) sends makers to their own personal developer environment when they open Power Apps, Power Automate, Power Automate for desktop or Copilot Studio. It is a tenant-level setting that only Power Platform admins can turn on, and it is off by default.

You configure it under **Manage > Tenant settings > Environment routing**. Rules target everyone or specific security groups, point to an environment group, and are evaluated in priority order. The first matching rule wins. If no rule matches, the maker lands in the default environment.

All developer environments created by routing are managed, and the maker becomes admin of their own environment. That is the isolation the default environment can't give you: one maker's experiment can't break another maker's app.

Keep the deadline in mind. Microsoft deprecated unmanaged developer environments, and they're suspended starting December 15, 2026. To keep an existing developer environment, enable [Managed Environments](https://www.m365.fm/entity/managed-environments/) on it before that date.

## How do data policies stop data leaks without blocking makers?

Data policies stop data leaks by grouping connectors, not by banning them. The three groups are Business, Non-Business and Blocked, and connectors in different groups can't share data in the same app or flow.

So if SharePoint sits in Business and Gmail in Non-Business, no maker can build an app that moves data between them. The maker can still use each connector on its own. Makers get the error at design time, because an app or flow with a blocked connector can't be saved.

Two details matter. New connectors land in the Non-Business group by default, and Microsoft advises against changing that default. Core connectors such as Dataverse, Approvals, Notifications and the Microsoft Enterprise Plan standard connectors can't be blocked. To trace a suspended flow back to its policy, see [how to find the data policy behind a suspended flow](https://www.m365.fm/community/u/mirko-p/blog/power-automate-flow-suspended-dlp-violation-find-the-policy/).

## When should an app leave the default environment?

An app should leave the default environment when its audience, data or impact outgrows personal productivity. Microsoft suggests evaluating a move once 10 or more employees use an app or flow. Its guidance uses three criteria:

- **Users:** 1 to 10 fits the default environment, 7 to 30 a shared environment, more than 30 a dedicated one.
- **Data:** highly confidential data belongs in a dedicated environment, confidential data in a shared one.
- **Impact or ALM:** any monetary or reputational impact, or a need for ALM, means a shared or dedicated environment.

Use sharing limits in Managed Environments to enforce this. For canvas apps you can exclude sharing with security groups and everyone, and cap the number of individuals. Rules apply when someone shares. Existing access stays, and out-of-compliance resources can only be unshared until they comply.

My recommendation: treat promotion as a service, not a punishment. A named contact, a template and a pipeline into a shared environment turn shadow IT into the backlog of your [citizen developer program](https://www.m365.fm/community/u/mirko-p/blog/citizen-developer-program-power-platform/).

## Sources

- https://learn.microsoft.com/en-us/power-platform/admin/power-platform-inventory
- https://learn.microsoft.com/en-us/power-platform/admin/default-environment-routing
- https://learn.microsoft.com/en-us/power-platform/admin/power-platform-advisor
- https://learn.microsoft.com/en-us/power-platform/admin/security-recommendations
- https://learn.microsoft.com/en-us/power-platform/admin/operational-efficiency-recommendations
- https://learn.microsoft.com/en-us/power-platform/admin/prevent-data-loss
- https://learn.microsoft.com/en-us/power-platform/admin/dlp-connector-classification
- https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention
- https://learn.microsoft.com/en-us/power-platform/guidance/adoption/manage-default-environment
- https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-overview
- https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-sharing-limits
- https://learn.microsoft.com/en-us/power-platform/admin/admin-manage-apps
- https://learn.microsoft.com/en-us/power-platform/admin/welcome-content
