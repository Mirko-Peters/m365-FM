---
title: "Just-in-Time Access in Entra PIM: How to Set It Up"
summary: "Just-in-time access in Entra PIM: make admin roles eligible, set activation duration, MFA and approval, then extend to groups and Azure roles without lockout."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [privileged-identity-management, just-in-time-access, microsoft-entra, global-administrator, azure-rbac, conditional-access]
video: vJbVMYJI7T4
video_title: "Microsoft Entra PIM: How to Setup Just-In-Time (JIT) Access"
video_date: 2026-10-21
keypoints:
  - "Just-in-time access in Entra PIM means a role is assigned as eligible and only becomes active after the user activates it for a limited time."
  - "PIM requires Microsoft Entra ID P2 or Microsoft Entra ID Governance licenses for eligible users, PIM for Groups members and owners, and approvers."
  - "Eligible assignments are created under ID Governance > Privileged Identity Management > Microsoft Entra roles > Roles > Add assignments."
  - "The activation maximum duration for Microsoft Entra roles is set per role, from 1 to 24 hours."
  - "If approval is required but no approver is selected, active Privileged Role Administrators or Global Administrators become the default approvers."
  - "Microsoft recommends zero permanently active assignments except two cloud-only emergency access accounts with Global Administrator."
  - "A group brought under PIM for Groups management can't be removed from management again."
faq:
  - q: "Can I convert existing active admin assignments to eligible in bulk?"
    a: "Microsoft Learn describes a preview option for this. In PIM, go to Assignments, then Active assignments, select the assignments, choose Manage Assignments and change the type to Eligible. Check each converted user afterward, because their access now depends on the role settings."
  - q: "What happens to eligible assignments if the PIM license expires?"
    a: "According to Microsoft's licensing page, eligible assignments are removed and PIM features are no longer available when the license expires. Permanent role assignments to Microsoft Entra roles are unaffected. Keep your emergency access accounts permanently active for that reason."
  - q: "Do approvers need an admin role themselves?"
    a: "No. Microsoft Learn states that approvers don't need any role. They do need a Microsoft Entra ID P2 or ID Governance license, because users who approve or reject activation requests count as licensed PIM users."
  - q: "How quickly can an eligible assignment be removed after I create it?"
    a: "Not immediately. Microsoft Learn says a role assignment can't be set for less than five minutes and can't be removed within five minutes of being assigned. Plan test assignments with that delay in mind."
  - q: "Can I use PIM for Groups with dynamic or synced groups?"
    a: "No. Microsoft Learn lists dynamic groups, groups synchronized from on-premises and groups in restricted management administrative units as unsupported. Use cloud security groups or Microsoft 365 groups, including role-assignable groups."
---

Just-in-time access in Entra PIM is set up by assigning admin roles as **eligible** instead of active, then configuring per-role settings for activation duration, MFA, justification and approval. Users activate the role only when they need it, and PIM removes the privilege when the time runs out. You need Microsoft Entra ID P2 or ID Governance licenses.

The setup has three common traps: missing approvers, overly long durations and locking out your last Global Administrator. This guide covers the admin side in the order I would do it. If you want the background on roles first, read [Microsoft Entra built-in roles and PIM explained](https://www.m365.fm/community/u/mirko-p/blog/entra-built-in-roles-and-pim-explained/).

## What do you need before setting up just-in-time access in Entra PIM?

You need licenses, the right admin role, and emergency access accounts that stay outside the just-in-time model.

- **Licenses:** Microsoft states that you need either Microsoft Entra ID Governance or Microsoft Entra ID P2 licenses to use PIM and all of its settings. Microsoft Entra Suite and Microsoft 365 E7 also include it. Licenses are needed for users with eligible or time-bound assignments, PIM for Groups members and owners, approvers, and access review participants.
- **Admin role:** at least **Privileged Role Administrator** to assign Microsoft Entra roles and edit role settings.
- **Emergency access accounts:** Microsoft recommends two cloud-only accounts permanently assigned Global Administrator, not tied to a person. They are your way back in if a policy or approval chain breaks.

## How do you make an admin role eligible instead of active?

Create an eligible assignment in PIM. The user keeps the right to the role but has no privileges until activation.

1. Sign in to the Microsoft Entra admin center as at least Privileged Role Administrator.
2. Go to **ID Governance** > **Privileged Identity Management** > **Microsoft Entra roles** > **Roles**.
3. Select **Add assignments**, pick the role and the member, then **Next**.
4. Under **Assignment type**, choose **Eligible**.
5. Choose **Permanent** or **Time-bound** with a start and end date, then **Assign**.

Existing standing admins can be converted in preview under **Assignments** > **Active assignments** > **Manage Assignments**. For some roles you can also restrict scope to an administrative unit instead of the whole directory.

My rule of thumb: use time-bound eligibility, for example 6 or 12 months. Permanent eligibility slowly turns into the same sprawl you wanted to remove.

## Which role settings make just-in-time access secure?

Role settings decide what a user must do to activate. Open the role, then **Role settings** > **Edit**.

| Setting | What it does | My recommendation |
|---|---|---|
| Activation maximum duration | 1 to 24 hours per role | 1 hour for Global Administrator, longer only for routine roles |
| Require MFA on activation | Asks for MFA before activation | On for every privileged role |
| Conditional Access authentication context | Enforces a CA policy, for example a compliant device or phishing-resistant method | Use for Tier 0 roles once a matching policy exists |
| Require justification | User must enter a reason | Always on, it builds your audit trail |
| Require ticket information | Ticket number field, not validated | On if you run a ticket system |
| Require approval | Named approvers must approve | On for Global Administrator and Privileged Role Administrator |
| Assignment expiration | Allow or forbid permanent eligible or active assignments | Forbid permanent active assignments |

Microsoft's deployment plan uses example durations of one hour for Global Administrator, two hours for Exchange Administrator and eight hours for Helpdesk Administrator. It requires approval for Global Administrator, with another Global Administrator as approver, but not for Exchange or Helpdesk Administrator.

Two details matter. If the authentication context has no Conditional Access policy behind it, PIM falls back to MFA. And MFA may not prompt again if the user already completed MFA in the session, which I explain in [PIM activation shows no MFA prompt](https://www.m365.fm/community/u/mirko-p/blog/pim-activation-no-mfa-prompt-role-settings-check/).

## How does a user activate an eligible role in PIM?

The user signs in to the Microsoft Entra admin center and goes to **ID Governance** > **Privileged Identity Management** > **My roles** > **Microsoft Entra roles**. They select **Activate** next to the role, complete any required verification, enter a **Reason** and select **Activate**. If the role requires approval, the request stays pending until an approver acts, and an active role can't be deactivated within five minutes of activation.

## How do you avoid locking yourself out with PIM?

Name approvers explicitly and keep your emergency access accounts permanently active.

Microsoft recommends at least two approvers. If **Require approval** is on and nobody is selected, active Privileged Role Administrators or Global Administrators become the default approvers. Microsoft warns that if all of them are only eligible and no approvers are configured, you can lock yourself out of the tenant. PIM also prevents removal of the last active Global Administrator assignment, and of an eligible one if no other Global Administrator assignment would be left.

My recommendation: before you switch the last standing Global Administrator to eligible, sign in once with each emergency access account and confirm it still works.

## How do you extend just-in-time access to groups and Azure resources?

Use PIM for Groups for access granted through group membership, and PIM for Azure resources for Azure RBAC roles.

**PIM for Groups:** go to **ID Governance** > **Privileged Identity Management** > **Groups** > **Discover groups**, select the group and **Manage groups**. Security groups and Microsoft 365 groups are supported, including role-assignable groups. Dynamic groups, on-premises synced groups and groups in restricted management administrative units are not supported. A managed group can't be taken out of PIM again, so pick groups that guard sensitive data or apps. For recurring checks of those members, see [Entra access reviews](https://www.m365.fm/community/u/mirko-p/blog/entra-access-reviews-set-up-run-and-automate/).

**Azure resources:** go to **Privileged Identity Management** > **Azure resources**, select a management group, subscription, resource group or resource, then **Roles** > **Add assignments** and set **Assignment type** to **Eligible**. You need at least User Access Administrator. Microsoft recommends managing all Subscription Owner and User Access Administrator roles with PIM and testing one subscription at a time.

## Which roles should you move to just-in-time first?

Start with the roles that do the most damage when compromised. Microsoft's deployment plan names Global Administrator and Security Administrator first, then other sensitive roles.

A rollout order that works:

1. Emergency access accounts confirmed, approvers named.
2. Pilot with a few Global Administrators and test users.
3. All Global Administrator and Security Administrator assignments.
4. Privileged Role Administrator, Exchange, SharePoint and other service admins.
5. Subscription Owner and User Access Administrator in Azure.
6. Sensitive groups through PIM for Groups.

Microsoft's target is zero permanently active assignments except the emergency access accounts. If a role misbehaves in production, you can switch the assignment back to active as a rollback.

## How do you monitor just-in-time access in PIM after setup?

Watch the PIM alerts and review eligibility on a schedule. Under **Microsoft Entra roles** > **Alerts** > **Setting**, PIM flags roles assigned outside PIM, roles that don't require MFA, administrators who don't use their roles, potential stale accounts and too many Global Administrators. Treat "assigned outside of PIM" as urgent, since Microsoft rates it high severity.

My rule of thumb: set the alert threshold for unused roles to 90 days (the setting allows 0 to 100), and when a user shows up there, remove the eligibility. They can request it again.

## Sources

- [Microsoft Learn: What is Privileged Identity Management?](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure)
- [Microsoft Learn: Microsoft Entra ID Governance licensing fundamentals](https://learn.microsoft.com/en-us/entra/id-governance/licensing-fundamentals)
- [Microsoft Learn: Assign Microsoft Entra roles in PIM](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-add-role-to-user)
- [Microsoft Learn: Activate a Microsoft Entra role in PIM](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-activate-role)
- [Microsoft Learn: Configure Microsoft Entra role settings in PIM](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-change-default-settings)
- [Microsoft Learn: Plan a Privileged Identity Management deployment](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-deployment-plan)
- [Microsoft Learn: Bring groups into PIM](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/groups-discover-groups)
- [Microsoft Learn: Assign Azure resource roles in PIM](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-resource-roles-assign-roles)
- [Microsoft Learn: Configure security alerts for Microsoft Entra roles in PIM](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-configure-security-alerts)
