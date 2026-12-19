---
title: "Offboard a User with Microsoft Graph PowerShell, Step by Step"
summary: "Offboard a user with Microsoft Graph PowerShell: disable the account, revoke sessions, disable devices, hold the mailbox, then remove groups and licenses."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [microsoft-graph-powershell, entra-id, identity-lifecycle, microsoft-graph-permissions, exchange-online-powershell]
video: X_2OSvGMTHw
video_title: "Beyond the Portal   The Strategic Architecture of Microsoft Graph and PowerShell"
video_date: 2026-12-02
keypoints:
  - "Update-MgUser -AccountEnabled:$false blocks new sign-ins, and Revoke-MgUserSignInSession invalidates the user's refresh tokens and browser session cookies."
  - "Access tokens issued by Microsoft Entra ID last one hour by default, so apps that aren't CAE-capable can keep working until the token expires."
  - "The least privileged Graph permission for revoking sessions is User.RevokeSessions.All; disabling an account needs User.EnableDisableAccount.All plus User.Read.All."
  - "Microsoft Graph can't remove members from dynamic groups, and mail-enabled security groups and distribution groups are read-only in Graph."
  - "When the Exchange Online license is removed, mailbox data is kept for 30 days and then deleted unless a hold applies."
  - "Litigation Hold is set with Exchange Online PowerShell and needs an Exchange Online Plan 2 license, or Plan 1 plus Exchange Online Archiving."
faq:
  - q: "Should I delete the user right away or just disable the account?"
    a: "Disable first and delete later. A deleted user can be restored for 30 days, but a disabled account keeps the object, its group history and the mailbox untouched while managers hand over files and mail. Many teams delete after a fixed waiting period that is written into the offboarding policy."
  - q: "Why can the user still read mail a few minutes after I revoked sessions?"
    a: "Revoking sessions invalidates refresh tokens, but an access token that was already issued stays valid until it expires, by default after one hour. Microsoft also notes a delay of a few minutes before the revocation takes effect. CAE-capable apps can cut access sooner."
  - q: "Can the same script run as an unattended runbook?"
    a: "Yes, if it authenticates app-only with a certificate or a managed identity and has the application permissions listed above. One limit: app-only, Update-MgDevice can disable only Windows devices, so handle other devices in a delegated step. Keep the Exchange part in a separate step, because Litigation Hold needs Exchange Online PowerShell and its own role assignment."
  - q: "What about OneDrive files of the leaver?"
    a: "The script doesn't move files. Grant the manager access to the OneDrive and hand over shared content before the account is deleted. The SharePoint side of a leaver needs its own checklist."
---

To offboard a user with Microsoft Graph PowerShell, run six steps in a fixed order: disable the account with `Update-MgUser`, revoke sessions with `Revoke-MgUserSignInSession`, disable registered devices, place the mailbox on Litigation Hold, remove group memberships, and only then remove licenses. Each step checks state first or is harmless to repeat, so the script can run twice.

Unlike the portal, a script treats every leaver the same way and logs each change.

## What does a Graph PowerShell offboarding script need to do?

Cut access first, preserve the mailbox second, and clean up last.

| Step | Cmdlet | Least privileged Graph permission | Watch out for |
|---|---|---|---|
| Block sign-in | `Update-MgUser -AccountEnabled:$false` | User.EnableDisableAccount.All + User.Read.All | Admin accounts need a higher role |
| Revoke sessions | `Revoke-MgUserSignInSession` | User.RevokeSessions.All | Access tokens live up to one hour |
| Disable devices | `Update-MgDevice -AccountEnabled:$false` | Directory.AccessAsUser.All (delegated); Device.ReadWrite.All (app-only) | Cloud Device Administrator at minimum; app-only can't disable non-Windows devices |
| Preserve mailbox | `Set-Mailbox -LitigationHoldEnabled $true` | Exchange Online PowerShell, not Graph | Set it before any license or licensing group goes |
| Remove groups | `Remove-MgGroupMemberDirectoryObjectByRef` | GroupMember.ReadWrite.All | Dynamic, mail-enabled and distribution groups fail |
| Remove licenses | `Set-MgUserLicense -RemoveLicenses` | LicenseAssignment.ReadWrite.All | Group-inherited licenses can't be removed directly |

New to the module? Start with [Microsoft Graph PowerShell SDK: What It Is and When to Use It](https://www.m365.fm/community/u/mirko-p/blog/microsoft-graph-powershell-sdk-explained/).

## How do you block sign-in and revoke sessions with Graph PowerShell?

Set `AccountEnabled` to false, then call `Revoke-MgUserSignInSession`. Microsoft documents this sequence for emergency access removal in Microsoft Entra ID. `Directory.AccessAsUser.All` is in the scope list only because delegated `Update-MgDevice` has no narrower permission.

```powershell
Connect-MgGraph -Scopes "User.EnableDisableAccount.All","User.Read.All","User.RevokeSessions.All","GroupMember.ReadWrite.All","LicenseAssignment.ReadWrite.All","Directory.AccessAsUser.All"

$upn  = "leaver@contoso.com"
$user = Get-MgUser -UserId $upn -Property Id,AccountEnabled

if ($user.AccountEnabled) {
    Update-MgUser -UserId $user.Id -AccountEnabled:$false
    Write-Output "Disabled $upn"
} else {
    Write-Output "Already disabled: $upn"
}

Revoke-MgUserSignInSession -UserId $user.Id | Out-Null

Get-MgUserRegisteredDevice -UserId $user.Id -All |
    Where-Object { $_.AdditionalProperties.accountEnabled } | ForEach-Object {
    Update-MgDevice -DeviceId $_.Id -AccountEnabled:$false
}
```

Revoking sessions resets `signInSessionsValidFromDateTime`, which invalidates all refresh tokens and browser session cookies. Access tokens already issued stay valid, by default for one hour, and revocation can take a few minutes. Apps that support continuous access evaluation (CAE) can end access sooner.

Roles matter too. Disabling a regular user needs User Administrator; disabling an admin account needs Privileged Authentication Administrator. Disabling devices needs Cloud Device Administrator at minimum. App-only, `Update-MgDevice` can change `accountEnabled` only on Windows devices.

## How do you preserve the mailbox before removing licenses?

Place the mailbox on Litigation Hold first. When the Exchange Online license is removed, the mailbox data is kept for 30 days and then deleted; while unlicensed, it also can't be searched with Content Search or eDiscovery (Premium).

Litigation Hold isn't a Graph operation. It runs in Exchange Online PowerShell:

```powershell
Connect-ExchangeOnline
Set-Mailbox leaver@contoso.com -LitigationHoldEnabled $true
Get-Mailbox leaver@contoso.com | Format-List LitigationHoldEnabled
```

The mailbox needs an Exchange Online Plan 2 license, or Plan 1 plus Exchange Online Archiving. The change can take up to 240 minutes to apply.

Run the hold before the group and license steps, and wait until `Get-Mailbox` confirms it. A licensing group removed too early takes the Exchange Online license with it.

## How do you remove group memberships without errors?

Read the user's memberships, skip groups Graph can't change, and remove the rest one by one.

```powershell
$groups = Get-MgUserMemberOf -UserId $user.Id -All |
    Where-Object { $_.AdditionalProperties.'@odata.type' -eq '#microsoft.graph.group' }

foreach ($g in $groups) {
    $types = $g.AdditionalProperties.groupTypes
    if ($types -contains 'DynamicMembership') { Write-Output "Skip dynamic: $($g.Id)"; continue }
    try {
        Remove-MgGroupMemberDirectoryObjectByRef -GroupId $g.Id -DirectoryObjectId $user.Id -ErrorAction Stop
        Write-Output "Removed from $($g.Id)"
    } catch {
        Write-Warning "Failed on $($g.Id): $($_.Exception.Message)"
    }
}
```

Some groups won't cooperate. Dynamic groups reject removals because the rule decides membership; disabling the account or changing the attribute does that job. Mail-enabled security groups and distribution groups are read-only in Microsoft Graph, so handle them in Exchange Online. Role-assignable groups also need RoleManagement.ReadWrite.Directory and a Privileged Role Administrator.

## How do you remove licenses with Set-MgUserLicense?

Pass all directly assigned SKU IDs to `-RemoveLicenses` and an empty hashtable to `-AddLicenses`. Licenses inherited from a group stay until the user leaves that group.

```powershell
$direct = (Get-MgUser -UserId $user.Id -Property LicenseAssignmentStates).LicenseAssignmentStates |
    Where-Object { -not $_.AssignedByGroup } | Select-Object -ExpandProperty SkuId -Unique

if ($direct) {
    Set-MgUserLicense -UserId $user.Id -RemoveLicenses $direct -AddLicenses @{} | Out-Null
}
```

Removing an inherited license directly returns an error that the license is inherited from a group membership; filtering on `AssignedByGroup` avoids it. With group-based licensing, the group step already freed those seats.

## How do you make the offboarding script safe to run repeatedly?

Check before you change, log skips, and cap how much one run can touch. A second run then finds everything done and changes nothing.

- **Get before set.** "Already disabled" and "disabled now" are different log lines, and both are success.
- **Separate skips from failures.** A skipped dynamic group is expected; a 403 on a security group needs a person.
- **Keep going on partial failure.** Log the error, continue, and report all failures at the end.
- **Cap destructive runs.** If the script reads a list from HR, stop when it exceeds a set limit. A wrong filter should fail loudly, not disable half the company.

My rule of thumb: delegated sign-in is fine for a help desk tool, but a scheduled leaver runbook should run app-only with a certificate and only the permissions in the table. See [Connect-MgGraph With a Certificate](https://www.m365.fm/community/u/mirko-p/blog/connect-mggraph-with-a-certificate-for-unattended-automation/) and [Least Privilege Graph Permissions](https://www.m365.fm/community/u/mirko-p/blog/least-privilege-graph-permissions-how-to-choose/). For the SharePoint side of a leaver, read [Offboarding a user in SharePoint](https://www.m365.fm/community/u/mirko-p/blog/offboarding-a-user-in-sharepoint-find-access-hand-over-remove/).

## When should you delete the account?

After handover, not on day one: once files, mail and app ownerships have new owners and your policy's waiting period has passed.

```powershell
Remove-MgUser -UserId $user.Id -Confirm:$false
# Within 30 days, if needed:
Restore-MgDirectoryDeletedItem -DirectoryObjectId $user.Id
```

Microsoft's examples use User.ReadWrite.All to delete and Directory.ReadWrite.All to restore. Plan for three effects:

- **30-day window.** A deleted user stays restorable with all properties for 30 days. After that, permanent deletion starts automatically and can't be stopped.
- **Licenses come back.** Restoring a user also restores the licenses assigned at deletion, even if none are free, so you can exceed your purchased count.
- **The mailbox follows the hold.** Without a hold, the mailbox is kept for 30 days and returns when you restore the user. With Litigation Hold, it stays soft-deleted even after a hard delete of the user and can't be removed from Exchange Online.

## Sources

- https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access
- https://learn.microsoft.com/en-us/graph/api/user-revokesigninsessions?view=graph-rest-1.0
- https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.users.actions/revoke-mgusersigninsession
- https://learn.microsoft.com/en-us/graph/api/user-update?view=graph-rest-1.0
- https://learn.microsoft.com/en-us/graph/api/device-update?view=graph-rest-1.0
- https://learn.microsoft.com/en-us/graph/api/user-assignlicense?view=graph-rest-1.0
- https://learn.microsoft.com/en-us/graph/api/group-delete-members?view=graph-rest-1.0
- https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.groups/remove-mggroupmemberdirectoryobjectbyref?view=graph-powershell-1.0
- https://learn.microsoft.com/en-us/graph/api/resources/groups-overview?view=graph-rest-1.0
- https://learn.microsoft.com/en-us/microsoft-365/enterprise/remove-licenses-from-user-accounts-with-microsoft-365-powershell
- https://learn.microsoft.com/en-us/entra/identity/users/licensing-powershell-graph-examples
- https://learn.microsoft.com/en-us/microsoft-365/admin/misc/create-litigation-hold-mac?view=o365-worldwide
- https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/delete-or-restore-mailboxes
- https://learn.microsoft.com/en-us/entra/fundamentals/users-restore
- https://learn.microsoft.com/en-us/microsoft-365/enterprise/delete-and-restore-user-accounts-with-microsoft-365-powershell
