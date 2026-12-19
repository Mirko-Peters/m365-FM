---
title: "Migrate to Group-Based Licensing Without Losing Access"
summary: "Migrate to group-based licensing safely: inventory direct licenses, build persona groups, let both overlap, verify per user, then remove direct seats."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [entra-id, microsoft-365-admin-center, microsoft-graph-powershell, nested-groups, microsoft-365-administrator]
video: wWgSHcuqGS0
video_title: "Microsoft 365 Licensing: How to Stop Overpaying for Seats"
video_date: 2026-11-28
keypoints:
  - "Group-based licensing assigns a product license to a group, so every member gets it and loses it again when they leave the group."
  - "If a user gets the same license both directly and through a group, Microsoft states that the license is consumed only once."
  - "In Microsoft Graph, a license whose assignedByGroup value is null is a direct assignment; inherited licenses carry the ID of the group."
  - "Group-based licensing doesn't support nested groups: only direct members of the licensed group receive the license."
  - "Remove a user's direct license only after that user shows an active license from the group, never based on the group status alone."
  - "Dynamic membership groups need a Microsoft Entra ID P1 license for each unique user who is a member of one or more of them."
faq:
  - q: "Does a user lose access when I add a group license on top of a direct one?"
    a: "No. The user keeps the direct license and gets the same product from the group as a second source. Microsoft states that a license assigned from multiple sources is consumed only once, so the overlap costs nothing extra. Access is only at risk when you remove the direct license before the group license is active."
  - q: "What if a user has a different base plan directly, for example Office 365 E1, and the group assigns E3?"
    a: "That can cause a conflicting service plans error, because plans such as Exchange Online Plan 1 and Plan 2 can't be active together. Microsoft's fix is to disable one conflicting plan, remove the redundant direct license or adjust the group assignment. Plan these users as a separate batch."
  - q: "Can I use a dynamic group to assign licenses?"
    a: "Yes. Licenses can be assigned to security groups created automatically through dynamic membership rules. Dynamic membership needs a Microsoft Entra ID P1 license for each unique member, and the rule is only as reliable as the attributes it reads, such as department."
  - q: "How do I roll back a batch that went wrong?"
    a: "Keep the dated export of every user's licenses from the inventory step. If a batch fails, reassign the direct licenses from that file with Set-MgUserLicense, then investigate the group. Don't delete licensed groups during the migration, because licenses must be removed from a group before it can be deleted."
---
To migrate to group-based licensing, export every direct license assignment, build groups that match real license combinations, assign the product to each group and add the users while their direct licenses stay in place. Then confirm per user that the group license is active and remove the direct assignment in small batches, starting with a pilot. Unlike a direct assignment, a group license follows membership, which you can export, review and automate.

## What is group-based licensing?

Group-based licensing assigns a product license to a group instead of to individual users. Members receive the license and lose it when they leave the group.

Microsoft documents it for security groups, mail-enabled groups and Microsoft 365 groups on the **Licenses** page in the Microsoft 365 admin center. Security groups can be cloud-only, synced from on-premises Active Directory, or built with dynamic membership rules. You need at least the Groups Administrator, License Administrator or User Administrator role. The prerequisite is a paid or trial subscription for Microsoft Entra ID P1 or higher, or Office 365 Enterprise E3 or higher, plus enough licenses for every unique member of a licensed group.

Two terms matter for the migration:

- **Direct license:** assigned to the user by hand or by script.
- **Inherited license:** assigned through membership in a licensed group.

A user can hold both for the same product, and Microsoft states that the license is consumed only once. That overlap is the safety net of the migration.

## How do you find all direct license assignments?

Read the `licenseAssignmentStates` property of every user with Microsoft Graph PowerShell. A null `assignedByGroup` value means a direct assignment; an inherited license shows the group ID.

```powershell
Connect-MgGraph -Scopes User.Read.All, Organization.Read.All
$skus = Get-MgSubscribedSku -All
Get-MgUser -All -Property Id,UserPrincipalName,LicenseAssignmentStates |
  ForEach-Object {
    $u = $_
    $u.LicenseAssignmentStates | Where-Object { -not $_.AssignedByGroup } |
      ForEach-Object {
        [pscustomobject]@{
          User  = $u.UserPrincipalName
          Sku   = ($skus | Where-Object SkuId -eq $_.SkuId).SkuPartNumber
          State = $_.State
        }
      }
  } | Export-Csv ".\direct-licenses-$(Get-Date -Format yyyyMMdd).csv" -NoTypeInformation
```

This file is your project scope and rollback plan. Keep it dated and don't overwrite it.

Then group users by exact license combination. A few combinations usually cover most users; they become groups. The long tail of one-offs becomes questions for the manager.

## How should you design the license groups?

Use two layers: one persona group per base product and one small group per add-on, such as Visio or Power BI Pro. Each group carries exactly one product.

| Design | Strength | Weakness | Use it for |
|---|---|---|---|
| One group per product (SKU) | Easy to explain, maps to what finance buys | Says nothing about why someone is a member | Small tenants, add-ons |
| One group per persona | Membership follows the job, a change is one edit on one group | Depends on clean attributes | Base licenses in larger tenants |
| Dynamic persona group | Joiners, movers and leavers update without a ticket | A wrong rule mislicenses a whole department | Tenants with reliable HR data |

Three rules from the documentation shape the design:

1. **No nesting.** Only users in the first-level group receive the license, so license the group where the users actually sit.
2. **Prerequisites belong together.** An add-on that needs a prerequisite service plan fails when assigned alone. Put the prerequisite and the add-on in the same group.
3. **One failure can block the rest.** If a group carries several products and one fails, Microsoft notes that the others may not be assigned either.

My rule of thumb: name every group with a fixed pattern such as `LIC-Base-Standard` or `LIC-Addon-Visio`, with a named owner and a description. For dynamic rules, read the [dynamic groups guide](https://www.m365.fm/community/u/mirko-p/blog/dynamic-groups-in-entra-id-membership-rules-explained/) and check the department values first. A rule like `user.department -eq "Finance"` misses everyone whose department field says "Finance & Accounting".

## How do you migrate to group-based licensing step by step?

1. **Set usage locations.** Under group-based licensing, users without a usage location inherit the tenant location. In a multi-country tenant, set the correct value first.
2. **Assign the product to the group** under **Billing** > **Licenses** in the Microsoft 365 admin center, and turn off apps or services the persona doesn't need.
3. **Add the members.** Import the list for a static group. For a dynamic group, compare its membership with your inventory. If the rule catches 400 users and your list has 440, explain the 40 before you continue.
4. **Check errors.** Open the product's **Errors & issues** tab, or the Entra admin center under **Billing** > **Licenses** > **Overview**. Typical causes are too few licenses, conflicting service plans and usage location problems. See [fixing group-based licensing errors](https://www.m365.fm/community/u/mirko-p/blog/fix-group-based-licensing-assignment-errors/).
5. **Verify per user.** Rerun the script and count users whose license now has an `assignedByGroup` value and the state `Active`. Only those users are ready.
6. **Remove direct licenses in a pilot.** Start with about 50 users in a team whose manager you know, and wait a few days for tickets.
7. **Widen in batches** of a few hundred, outside working hours. Leave admins and executives for last.

To remove a direct license with [Microsoft Graph PowerShell](https://www.m365.fm/entity/microsoft-graph-powershell/), use `Set-MgUserLicense -UserId <user> -RemoveLicenses @($skuId) -AddLicenses @{}`. This needs the User.ReadWrite.All scope.

Never remove a direct license because the group looks healthy. Check the license state on that user: if their group assignment failed, they lose access the moment the direct license goes.

## What goes wrong when you migrate to group-based licensing?

Most problems are silent. A direct assignment fails on screen, while a group assignment error sits on the user object until someone looks.

| Problem | What you see | Fix |
|---|---|---|
| Not enough licenses | Some members get no license | Free unused direct seats first or buy more |
| Conflicting service plans | Direct E1 plus group E3 fails | Remove the redundant direct license or disable one plan |
| Dependent products | Removing a group license fails or turns inherited into direct | Remove or reassign the dependent product first |
| Nested group licensed | Users in child groups get nothing | License the group the users are in |

Don't delete old groups early. Licenses must be removed from a group before it can be deleted, and Microsoft notes that a deletion can convert inherited licenses into direct ones when a dependent service still needs them.

## How do you know the migration is finished?

It is finished when a fresh run of the inventory script returns no direct assignments except documented exceptions, and every user from your first export holds the license through a group with the state `Active`.

## Sources

- [Assign or unassign licenses to a group in the Microsoft 365 admin center (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/admin/manage/manage-group-licenses?view=o365-worldwide)
- [Manage licenses, training module (Microsoft Learn)](https://learn.microsoft.com/en-us/training/modules/create-configure-manage-identities/8-manage-licenses)
- [licenseAssignmentState resource type (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/resources/licenseAssignmentState)
- [Rules for dynamic membership groups (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/users/groups-dynamic-membership)
- [Remove Microsoft 365 licenses from user accounts with PowerShell (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/enterprise/remove-licenses-from-user-accounts-with-microsoft-365-powershell)
