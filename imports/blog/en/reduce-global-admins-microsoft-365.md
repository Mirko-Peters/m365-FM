---
title: "Reduce Global Admins in Microsoft 365: A 30-Day Plan"
summary: "Reduce Global Admins in Microsoft 365 to fewer than five: count assignments, use scoped roles, make the rest eligible in PIM, keep break-glass accounts."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [global-administrator, privileged-identity-management, least-privilege, emergency-access-accounts, just-in-time-access, microsoft-entra]
video: g7kU04Y257A
video_title: "The Global Admin is Your Real CEO   The Architecture of Power in M365"
video_date: 2026-12-03
keypoints:
  - "Microsoft recommends assigning the Global Administrator role to fewer than five people."
  - "With five or more privileged Global Administrator assignments, a Global Administrators alert card appears on the Microsoft Entra Overview page."
  - "Microsoft recommends two cloud-only emergency access accounts permanently assigned Global Administrator and not tied to specific people."
  - "Microsoft recommends fewer than 10 privileged role assignments; above that, the Roles and administrators page shows a warning."
  - "PIM makes roles eligible instead of permanent. The maximum activation duration is 1 to 24 hours, and activation can require MFA, justification and approval."
  - "PIM requires Microsoft Entra ID P2 or Microsoft Entra ID Governance licenses."
  - "Microsoft 365 Copilot only surfaces data a user has at least view permission to, so loose permissions set by admins become visible faster."
faq:
  - q: "Can I remove the Global Administrator role from the account that is currently signed in?"
    a: "Plan the order so you never lock yourself out. Create and test the two emergency access accounts first, confirm at least one other Global Administrator can sign in, and only then remove your own standing assignment. Making your own role eligible in PIM is safer than removing it outright."
  - q: "Do emergency access accounts count toward the limit of fewer than five Global Administrators?"
    a: "Microsoft's guidance recommends both fewer than five Global Administrators and two permanently assigned emergency access accounts. If you count the two emergency access accounts, that leaves room for at most two named people with Global Administrator assignments. My rule of thumb: count every assignment, including break-glass accounts, when you report the number to leadership."
  - q: "What should an emergency access account use for sign-in?"
    a: "Microsoft recommends passwordless, phishing-resistant methods that satisfy mandatory MFA, with passkeys (FIDO2) as the recommended option and certificate-based authentication as an alternative if you already run a PKI. Use a different method than your normal admin accounts and validate the accounts at least every 90 days."
  - q: "Who manages Microsoft 365 Copilot if Global Admins are reduced?"
    a: "Microsoft Entra has a built-in AI Administrator role that manages all aspects of Microsoft Copilot and AI-related enterprise services in Microsoft 365, including approving line-of-business agents. It is a privileged role, so treat it like any other: eligible in PIM, few holders, reviewed regularly."
  - q: "Do I need PIM to reduce Global Admins?"
    a: "No. Reassigning people to scoped roles works with any license. PIM adds just-in-time activation, approval and expiry, and it requires Microsoft Entra ID P2 or Microsoft Entra ID Governance. Without it, keep standing assignments to a minimum and review them manually every quarter."
---

To reduce Global Admins in Microsoft 365, count every Global Administrator assignment, move each person to the narrowest built-in role that covers their work, make the remaining privileged roles eligible in Privileged Identity Management, and keep two cloud-only emergency access accounts. Microsoft's target is fewer than five Global Administrators and fewer than 10 privileged role assignments.

Global Administrator can manage all aspects of Microsoft Entra ID and every Microsoft service that uses Entra identities. Anyone holding it can reset another admin's password, change sharing settings or disable a Conditional Access policy. The number of holders is the number of people who can override any security policy in the tenant, so it is the figure to reduce first.

## How many Global Admins should a Microsoft 365 tenant have?

Microsoft recommends fewer than five people with the Global Administrator role. Two of the permanent assignments should be cloud-only emergency access accounts that aren't assigned to specific individuals.

The portal also flags when you go over these limits. If you have five or more privileged Global Administrator assignments, a **Global Administrators** alert card appears on the Microsoft Entra Overview page. If you exceed 10 privileged role assignments in total, a warning shows on the **Roles and administrators** page.

| Item | Microsoft recommendation | Where you see it |
|---|---|---|
| Global Administrators | Fewer than five | Alert card on the Microsoft Entra Overview page |
| Privileged role assignments | Fewer than 10 | Warning on Roles and administrators |
| Emergency access accounts | Two, cloud-only, permanently active Global Administrator | Your own inventory and sign-in alerts |
| Day-to-day admin access | Eligible in PIM, time-bound | PIM, Microsoft Entra roles |
| Synced on-premises accounts | Avoid for role assignments | Role assignment list |

## How do you find out who holds Global Admin today?

Sign in to the Microsoft Entra admin center and go to **Entra ID** > **Roles & admins** > **All roles**, then open **Global Administrator**. Look for both active and eligible assignments, and for groups that carry the role.

Do the same for every role with the **PRIVILEGED** label. Write down for each assignment: the person, why they have it, the last task that really needed it, and whether the account is cloud-only or synced from on-premises. Microsoft advises against using on-premises synced accounts for Entra role assignments.

My recommendation: spend the first week only counting. The number is the baseline you report to leadership, and it is usually higher than anyone expected.

## Which roles can replace Global Admin?

Most Global Admins need one or two narrower roles. Microsoft Entra RBAC has over 65 built-in roles, and Microsoft's guidance is to avoid broader roles at broader scopes, even when it seems more convenient.

| Typical reason for Global Admin | Narrower built-in role |
|---|---|
| Auditors or consultants need to see settings | Global Reader (reads everything a Global Administrator can, updates nothing) |
| Managing who holds which admin role | Privileged Role Administrator |
| Copilot settings and approving line-of-business agents | AI Administrator |
| One workload such as Exchange, SharePoint or Teams | That workload's administrator role |
| Admins for one region or business unit | Role scoped to an [administrative unit](https://www.m365.fm/community/u/mirko-p/blog/entra-administrative-units-what-they-are-and-how-to-use/) |

Note that Global Reader, Privileged Role Administrator and AI Administrator are all marked as privileged roles themselves. Moving people there reduces blast radius, but these assignments still belong in PIM and in your review cycle. For a full overview of the role catalog, see [Microsoft Entra built-in roles and PIM explained](https://www.m365.fm/community/u/mirko-p/blog/entra-built-in-roles-and-pim-explained/).

## How does PIM reduce standing Global Admin access?

Privileged Identity Management turns a permanent assignment into an eligible one. The admin activates the role only when needed, and privileged access is removed automatically when the time window ends.

Configure it under **ID Governance** > **Privileged Identity Management** > **Microsoft Entra roles** > **Roles**, select the role, then **Role settings**. For Global Administrator, the settings that matter are:

- **Activation maximum duration** between 1 and 24 hours.
- **Require multifactor authentication** or a Conditional Access authentication context on activation.
- **Require justification** and, optionally, ticket information, which is not validated against a ticket system.
- **Require approval to activate**, with at least two approvers recommended.
- **Expire eligible assignment after** a set end date, so nobody stays eligible forever.

PIM requires Microsoft Entra ID P2 or Microsoft Entra ID Governance. The step-by-step setup is in [just-in-time access in Entra PIM](https://www.m365.fm/community/u/mirko-p/blog/just-in-time-access-entra-pim-setup/). Microsoft also suggests considering role assignments to groups instead of individual users, and recommends access reviews to remove assignments that are no longer needed.

## What does a 30-day plan to reduce Global Admins look like?

A 30-day plan splits into two weeks of inventory and preparation and two weeks of reduction. Most of the work is counting and reassigning, not writing new policy.

1. **Days 1 to 7:** Export all Global Administrator and other privileged assignments. Record owner, reason and account type.
2. **Days 8 to 14:** Create two emergency access accounts on the `*.onmicrosoft.com` domain, with passkeys (FIDO2), excluded from Conditional Access policies that block or restrict sign-in, with an alert on every sign-in. Test them.
3. **Days 15 to 21:** Move each named admin to a narrower role. Ask each person which task last required Global Admin. If nobody can name one, remove the assignment.
4. **Days 22 to 30:** Make the remaining Global Administrator assignments eligible in PIM with MFA, justification and approval. Set up a quarterly access review.

My rule of thumb: by day 30 the only active Global Administrator assignments should be the two emergency access accounts. Everyone else activates the role when a task needs it.

## Why does Copilot make reducing Global Admins more urgent?

Microsoft 365 Copilot only surfaces organizational data a user has at least view permission to. It does not bypass permissions, but it finds and summarizes content much faster than a person clicking through folders.

That changes the cost of a quick fix. A Global Admin who grants broad access to unblock a colleague and forgets to revert it leaves content open, and Copilot can bring it into answers for anyone with access. Fewer standing admins means fewer of those shortcuts. My recommendation: finish the Global Admin cleanup before or alongside a broad Copilot rollout, not after it.

## Sources

- https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/best-practices
- https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/permissions-reference
- https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
- https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-change-default-settings
- https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
