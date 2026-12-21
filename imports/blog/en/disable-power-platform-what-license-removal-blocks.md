---
title: "Disable Power Platform? What License Removal Really Blocks"
summary: "You can't fully disable Power Platform: removing licenses hides the tiles, but Power Automate Free stays. Here is what admins can block instead."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [power-platform, power-automate, power-apps, dlp, shadow-it, power-platform-admin-center]
video: "Z-C0Dz-db5A"
video_title: "Why Disabling Power Platform Backfires   Shadow IT, Data Leakage and How to Build Secure Governance"
video_date: 2026-12-08
keypoints:
  - "Microsoft states there is no way to block someone from using Power Automate, because it is a fully public cloud service."
  - "Removing a Power Apps or Power Automate license removes the app tiles from Office.com and the app launcher, but a user can still use Power Automate as an individual."
  - "Power Automate Free covers cloud flow creation with standard connectors for every work or school account in the tenant, without an assigned license."
  - "Remove-AllowedConsentPlans -Types \"Internal\" blocks self-service trial and developer plan sign-ups in the Power Apps and Power Automate portals."
  - "Blocking trial licenses doesn't block creating apps in the tenant. Data policies are Microsoft's documented way to restrict organizational data in Power Platform."
  - "The CoE Starter Kit is no longer actively maintained. Inventory, Usage, Monitor and Actions in the Power Platform admin center replace its core capabilities."
faq:
  - q: "Does removing the Power Automate license turn off existing flows?"
    a: "Not for standard flows, because Power Automate Free still covers them. A flow that uses premium features and whose owner loses the premium license is downgraded, all owners are notified, and the flow is turned off after 14 days if nobody acts."
  - q: "Can I block Power Apps for one department only?"
    a: "Not completely. You can remove the Power Apps service plan from their Microsoft 365 licenses, which removes the tiles, and you can keep them out of environments other than the default environment, which every employee can access. Restricting the data they can reach is done with data policies, which apply per environment, not per department."
  - q: "Does turning off AllowAdHocSubscriptions only affect Power Platform?"
    a: "No. Microsoft notes that changing the AllowAdHocSubscriptions setting turns off self-service sign-up for all Microsoft cloud-based apps and services. Microsoft Entra documents a related Microsoft Graph setting, `AllowedToSignUpEmailBasedSubscriptions`: set to false, no user can perform self-service sign-up. Check with the owners of other services before you switch either off tenant-wide."
  - q: "Can a Power Apps trial create costs for my company?"
    a: "Microsoft says that if a person signs up for a 30-day Power Apps trial and you don't support them in your organization, they can't incur costs to your company. The trial is a governance question, not a billing one."
  - q: "How do I stop flows from emailing data to external recipients?"
    a: "The Office 365 Outlook connector can't be blocked by a data policy. Microsoft recommends Exchange rules that block outbound email and forwarding to external recipients when the message comes from Power Automate or Power Apps, and a forwarding rule that allows only approved mailboxes."
---

You can't fully disable Power Platform in Microsoft 365. Microsoft states there is no way to block someone from using Power Automate, and removing a Power Apps or Power Automate license mainly hides the app tiles. What you can control is trial sign-ups, which data connectors may run together, where makers build, and which flows can email outside the company.

## Can you disable Power Platform for users?

No, not completely. Microsoft describes Power Automate as a fully public cloud service that anyone can sign up for, and says there's no way to block someone from using it. A company can only restrict how organizational data is used inside it.

The reason is the licensing model. Microsoft calls Power Automate a fundamental part of the Microsoft 365 suite that is enabled as a service in all Microsoft 365 SKUs. On top of that, Power Automate Free automatically covers cloud flow creation with standard connectors for every work or school account in the tenant, without any assigned license. Microsoft says the Power Automate free license is included only for tracking purposes.

So "disable" in practice means one of four things: hide the tiles, stop trial sign-ups, restrict data, or restrict where people build. Each needs a different tool.

## What does removing a Power Platform license actually do?

Removing the license removes the Power Apps and Dynamics 365 icons from Office.com and the Microsoft 365 app launcher. It doesn't remove the ability to build. Microsoft states that after the Power Automate license is unassigned, a user may still use Power Automate as an individual.

There are two places to remove access in the Microsoft 365 admin center under **Users** > **Active users**:

- **A standalone license:** open the user, select **Licenses and apps**, clear the Power Apps license and select **Save changes**.
- **A service inside a bundle:** open the user's Microsoft 365 or Dynamics 365 license, clear the Power Apps or Power Automate service and save. For many users, Microsoft documents the PowerShell route in "Disable access to Microsoft 365 services with PowerShell".

What happens to existing work depends on what the flow uses. Standard flows stay covered by Power Automate Free. A premium flow whose owner no longer has a premium license is downgraded, all owners are notified, and the flow is turned off after 14 days if nobody acts.

My rule of thumb: never pull licenses before you have an inventory of the flows those users own. Otherwise the first sign of the change is a business process that silently stops two weeks later.

## Why does disabling Power Platform push work into shadow IT?

Blocking the sanctioned tool doesn't remove the business need. The invoice approval or the leave request still has to happen, and it moves to personal spreadsheets, free online form tools or consumer cloud storage, where your retention, audit and data loss controls don't reach.

Inside the tenant, a flow is visible in Power Platform inventory, subject to data policies and tied to a work account. Outside the tenant, it is none of those. That matches what I see in tenants: the license report gets cleaner, while the actual data exposure gets harder to measure. The [Power Platform shadow IT](https://www.m365.fm/community/u/mirko-p/blog/power-platform-shadow-it-governance/) article covers how to find and route that work back.

## What can admins block in Power Platform instead?

Instead of disabling Power Platform, admins can block self-service trials, restrict connectors with data policies, lock down the default environment and stop outbound email from apps. These are the controls Microsoft documents, and together they cover most of what "disable" was meant to achieve.

| Goal | Control | What it doesn't do |
|---|---|---|
| Hide the apps | Remove license or service plan in the Microsoft 365 admin center | Doesn't stop Power Automate Free |
| Stop trial sign-ups in the portals | `Remove-AllowedConsentPlans -Types "Internal"` | Doesn't block creating apps |
| Stop sign-ups at signup.microsoft.com | Set `AllowedToSignUpEmailBasedSubscriptions` to false with `Update-MgPolicyAuthorizationPolicy` | Blocks all self-service sign-ups, not only Power Platform |
| Keep business and personal data apart | Data policies with Business, Non-Business and Blocked groups | Some Microsoft connectors can't be blocked |
| Protect the default environment | Data policy scoped to it, sharing limits, **Share with Everyone** kept off | Every employee still has access |
| Stop emails to outsiders | Exchange rules for mail sent from Power Automate and Power Apps | Needs an Exchange admin |

### How do you block Power Apps and Power Automate trials?

Use the allowed consent plans cmdlets. "Internal" consent plans are trials or developer plans that users sign up for in the Power Apps, Power Automate or Power Automate for desktop portals. Microsoft's documented way to block self-assignment while admins keep the ability to assign trials is `Remove-AllowedConsentPlans -Types "Internal"`, combined with not allowing `AllowedToSignUpEmailBasedSubscriptions` in `Update-MgPolicyAuthorizationPolicy` in Microsoft Entra ID.

By default, all consent plan types are allowed. Microsoft also notes that blocking trial licenses doesn't block creating apps in the tenant.

### How do you lock down the default environment?

Every employee has access to the default environment, so you secure it rather than close it. If it is a managed environment, Microsoft recommends a data policy scoped to the default environment with all connectors blocked through advanced connector policies. If not, set the Blocked group as default for new connectors and limit custom connectors.

Keep **Share with Everyone** disabled, which is the default, and set sharing limits. The [environment strategy](https://www.m365.fm/community/u/mirko-p/blog/power-platform-environment-strategy-default-environment-routing-isolation/) article walks through routing makers into their own environments.

## How do you find the apps and flows users already built?

Use Inventory in the [Power Platform admin center](https://www.m365.fm/entity/power-platform-admin-center/). Microsoft describes it as the place to view and govern all apps, flows and agents created across the tenant, with Usage, Monitor and Actions for adoption, health and recommendations.

Many older guides still start with installing the CoE Starter Kit. Microsoft now states the kit is no longer actively maintained and that its core capabilities are part of the admin center. It remains available, but it won't get new capabilities.

My recommendation: export your environment list and active flows before any license or policy change. That list is your baseline, and it tells you which owners to warn.

## Should you disable Power Platform at all?

In most tenants, no. A full disable isn't technically possible, and a partial one hides activity without removing it. Blocking trials and tightening the default environment is reasonable; pulling licenses as a security measure usually isn't.

Start with the risk: decide what you want to prevent (data leaving the tenant, unowned business processes, surprise costs) and pick the control from the table that targets it. If the answer is "people building things", the better move is a governed place to build, as described in [Power Platform governance: the four pillars](https://www.m365.fm/community/u/mirko-p/blog/power-platform-governance-four-pillars/).

## Sources

- [Microsoft Learn: Power Automate administration FAQ](https://learn.microsoft.com/en-us/power-automate/organization-q-and-a)
- [Microsoft Learn: Manage Power Apps licenses in your organization](https://learn.microsoft.com/en-us/power-platform/admin/signup-question-and-answer)
- [Microsoft Learn: Power Automate licensing FAQs](https://learn.microsoft.com/power-platform/admin/power-automate-licensing/faqs)
- [Microsoft Learn: PowerShell support for Power Apps (block trial licenses commands)](https://learn.microsoft.com/en-us/power-platform/admin/powerapps-powershell)
- [Microsoft Learn: Self-service sign-up for email-verified users](https://learn.microsoft.com/en-us/entra/identity/users/directory-self-service-signup)
- [Microsoft Learn: Secure the default environment](https://learn.microsoft.com/en-us/power-platform/guidance/adoption/secure-default-environment)
- [Microsoft Learn: CoE Starter Kit](https://learn.microsoft.com/en-us/power-platform/guidance/coe/starter-kit)
