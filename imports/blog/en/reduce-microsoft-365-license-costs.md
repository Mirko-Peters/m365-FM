---
title: "Reduce Microsoft 365 License Costs: A Monthly License Audit"
summary: "Reduce Microsoft 365 license costs by removing waste, not by downgrading: find inactive users, overlapping plans, leavers and unassigned seats, then shrink."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [microsoft-365, microsoft-365-admin-center, entra-id, shared-mailbox, microsoft-365-e3, microsoft-365-e5]
video: k9MilsZJTrk
video_title: "Microsoft 365 Licensing Explained: Business vs Enterprise Plans"
video_date: 2026-12-12
keypoints:
  - "Microsoft 365 licenses are bought per user, so you pay for every purchased license, whether or not anyone uses it."
  - "The main sources of license waste are inactive accounts, overlapping base plans, disabled leavers that keep a license and purchased seats that were never assigned."
  - "A shared mailbox can store up to 50 GB without a license, so a leaver's mailbox can be kept after it is converted and the license is removed."
  - "When a license is removed, the user's email, contacts and calendar are kept for 30 days and then deleted permanently."
  - "Under the Microsoft Customer Agreement, you can only remove licenses from a subscription within seven days of buying or renewing it, or of buying more licenses."
  - "You can't reduce the license count while all licenses are assigned. Unassign them from users first, then remove them from the subscription."
faq:
  - q: "Do unassigned Microsoft 365 licenses still cost money?"
    a: "Yes. Unassigning a license doesn't reduce the bill. Microsoft advises removing unused licenses from the subscription so that you're not paying for more licenses than you need. Under the Microsoft Customer Agreement, that is possible only within seven days of buying or renewing; a later reduction takes effect at renewal."
  - q: "Can I remove a license from a disabled user without losing their mail?"
    a: "Convert the mailbox to a shared mailbox first. Microsoft states that a shared mailbox can store up to 50 GB without a license. If you remove the license without converting, email, contacts and calendar are kept for 30 days and then deleted permanently."
  - q: "How many days of inactivity should count as unused?"
    a: "Microsoft Learn calls 90 to 180 days a reasonable inactivity window in many organizations. My rule of thumb: review at 30 days, act at 90 days, and always check with the manager before you remove a license."
  - q: "Why can't I lower the number of licenses on my subscription?"
    a: "Either all licenses are still assigned, or the change window is closed. Under the Microsoft Customer Agreement you can only remove licenses within seven days of buying or renewing. Outside that window, the subscription page shows the date the change takes effect."
  - q: "Should I check Copilot licenses separately?"
    a: "Yes. Copilot is an add-on with its own usage report, so a user can be active in Outlook and still never use Copilot. Review Copilot seats on their own, as described in our guide to finding inactive Copilot licenses."
---
To reduce Microsoft 365 license costs, remove waste before you touch the plan tier. Every license is a per-user subscription, so the biggest savings usually come from four places: accounts nobody uses, users with two overlapping base plans, leavers who still hold a license and seats that were bought but never assigned. A monthly audit finds all four.

## Where do Microsoft 365 license costs leak?

Costs leak after purchase, when licenses are assigned and never removed. Adding a license takes one click, but removing one feels risky, so most tenants only grow.

For licensing basics, read [Microsoft 365 licensing explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-licensing-explained-business-enterprise-e3-e5-add-ons/). This article is about the clean-up.

| Waste type | How to find it | Fix |
|---|---|---|
| Inactive accounts | Entra admin center, "Last interactive sign-in time" column | Confirm with the manager, then unassign |
| Overlapping base plans | "Conflicting service plans" errors, users with direct and group licenses | Remove the redundant direct license |
| Leavers | Disabled accounts that still show a license | Convert the mailbox to shared, then unassign |
| Unassigned seats | Billing > Licenses, compare purchased vs. assigned | Remove licenses from the subscription in the change window |
| Unused add-ons | Add-on usage reports, such as Copilot usage | Reassign or drop at renewal |

## How do you find inactive Microsoft 365 users?

Use the sign-in date in Microsoft Entra ID.

In the Microsoft Entra admin center, go to **Entra ID > Users**, select **Manage view > Edit columns**, add **Last interactive sign-in time** and save. Then select **Add filter** with the **<=** operator and a date to list everyone who last signed in before it. Microsoft Learn notes that the last sign-in shown on a user's Sign-ins tile can take up to 24 hours to update. If you script this, the Microsoft Graph property `lastSuccessfulSignInDateTime` requires a Microsoft Entra ID P1 or P2 license.

Microsoft Learn calls 90 to 180 days a reasonable inactivity window in many organizations. My rule of thumb: put accounts on a review list after 30 days and remove the license after 90, once the manager confirms. Service accounts and people on long leave are the usual exceptions. For guests, see [inactive guest users in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/inactive-guest-users-microsoft-365-cleanup/).

## How do you find overlapping licenses?

Look for users who hold a direct license and also inherit one through group-based licensing. Typically, someone got a direct license years ago and later joined a licensed group.

Microsoft Learn's example is a user with Office 365 E1 assigned directly who then receives Office 365 E3 through a group. Their Exchange Online plans conflict, so the assignment shows a **conflicting service plans** error. Microsoft's fix: disable one conflicting plan, remove the redundant direct license or adjust the group assignment.

My recommendation: give every person exactly one primary license, and swap it when a role changes instead of adding a second one. Use group-based licensing as the normal path and direct assignment as the exception. Two Microsoft Learn rules apply:

- Group-based licensing doesn't support nested groups. Only direct members of the licensed group get licenses.
- When you move a user between licensed groups, add them to the new group first, confirm the license is applied, then remove them from the old group.

If assignments fail, our guide to [fixing group-based licensing errors](https://www.m365.fm/community/u/mirko-p/blog/fix-group-based-licensing-assignment-errors/) covers each error.

## How do you remove a license from a leaver without losing data?

Convert the mailbox to a shared mailbox first, then remove the license.

A shared mailbox can store up to 50 GB without a license. You need one only for more: Exchange Online Plan 2 raises the limit to 100 GB, and litigation hold or a larger archive needs Exchange Online Plan 2 or Plan 1 with Exchange Online Archiving.

Order matters. When you remove a license, the user's email, contacts and calendar are kept for 30 days and then deleted permanently. OneDrive content stays accessible after the license is removed, as long as the account isn't deleted. After you delete an account, its OneDrive and Outlook content is kept for 30 days, during which you can restore the account.

Microsoft's offboarding sequence is: block sign-in, save the mailbox, wipe mobile devices, forward email or convert to a shared mailbox, give access to OneDrive and Outlook data, remove the license, then delete the account.

## How do you lower the number of licenses you pay for?

Unassigning a license doesn't lower the bill. You also have to remove it from the subscription, and that only works at certain times.

1. Unassign first: in the Microsoft 365 admin center, go to **Billing > Licenses**, select the product, select the users and choose **Unassign licenses**. You can't reduce the count while all licenses are assigned.
2. Then reduce: open the subscription (**Billing > Your products**, or **Subscriptions** in the simplified view), choose **Remove licenses**, enter the new total and save.

Under the Microsoft Customer Agreement, you can only remove licenses within seven days of buying or renewing the subscription, or of buying more licenses. If the window is closed, the subscription details page shows when the change takes effect. Prepaid subscriptions can't be reduced; with a product key, you renew with a key for fewer licenses. Removing licenses also requires recurring billing to be turned on.

My recommendation: put the renewal date in your calendar with a reminder two weeks earlier, and run the audit before it. A clean-up that finishes a week after renewal waits a full term to pay off.

## Should you downgrade E5 users to E3 to save money?

Only after the clean-up, and per user, not for the whole company. Licenses are assigned per person, so you can mix E3 and E5 in one tenant.

My rule of thumb: if a person really uses three or more E5-only capabilities, E5 often costs less than the matching add-ons on E3. If they use one, the add-on usually wins. Compare the prices on your own agreement before you switch. Check add-ons the same way: each needs an owner, a reason and a base plan underneath. Copilot needs its own review, because an active Outlook user can still have an idle Copilot seat. See [find inactive Microsoft 365 Copilot licenses](https://www.m365.fm/community/u/mirko-p/blog/find-inactive-microsoft-365-copilot-licenses-graph-power-bi/).

## Monthly Microsoft 365 license audit checklist

Run these five checks once a month:

1. **Inactive users:** filter Entra ID users by last interactive sign-in, review after 30 days, act after 90.
2. **Overlapping plans:** look for conflicting service plans and users with both a direct and a group license.
3. **Leavers:** list disabled accounts that still hold a license, convert the mailbox to shared, then unassign.
4. **Unassigned seats:** in **Billing > Licenses**, compare purchased with assigned licenses.
5. **Add-ons:** check usage reports, including Copilot, and confirm an owner for every add-on.

## Sources


- [Manage inactive user accounts (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/howto-manage-inactive-user-accounts)
- [Group-based licensing additional scenarios (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/users/licensing-group-advanced)
- [Remove a former employee (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/admin/add-users/remove-former-employee)
- [About shared mailboxes (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/admin/email/about-shared-mailboxes)
- [Assign or unassign licenses for users (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/assign-licenses-to-users)
- [Buy or remove licenses for a Microsoft business subscription (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/commerce/licenses/buy-licenses)
- [Microsoft 365 business plans and pricing (Microsoft)](https://www.microsoft.com/microsoft-365/business/microsoft-365-plans-and-pricing)
