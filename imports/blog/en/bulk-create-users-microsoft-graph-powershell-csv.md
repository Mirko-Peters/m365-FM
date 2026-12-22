---
title: "Bulk Create Users with Microsoft Graph PowerShell from a CSV"
summary: "Bulk create users with Microsoft Graph PowerShell: prepare the CSV, connect with User.Create, preview with -WhatIf, then create accounts and assign licenses."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [microsoft-graph-powershell, entra-id, identity-lifecycle, microsoft-graph-permissions, powershell-pipeline]
video: rUVJ76NdOmM
video_title: "Microsoft Graph PowerShell for Beginners: Skip the Clicking"
video_date: 2026-12-05
keypoints:
  - "New-MgUser creates one Microsoft Entra user per call, so a bulk job is a loop over the rows of a CSV file read with Import-Csv."
  - "Creating a user requires accountEnabled, displayName, mailNickname, passwordProfile and userPrincipalName."
  - "The least privileged Microsoft Graph permission for creating users is User.Create. Assigning licenses with Set-MgUserLicense needs LicenseAssignment.ReadWrite.All."
  - "A license can only be assigned when UsageLocation is set to a valid ISO 3166-1 alpha-2 country code such as US or FR."
  - "New-MgUser and Set-MgUserLicense both support -WhatIf, which reports what would happen without making the change."
  - "My rule of thumb: run the script with -WhatIf, then for one test row, and only then for the full CSV."
faq:
  - q: "Can I bulk create users without PowerShell?"
    a: "Yes. In the Microsoft Entra admin center, go to Entra ID > Users > Bulk create and upload the CSV template. You need at least the User Administrator role. Microsoft notes that bulk operations which don't finish within the hour can fail, so split large files into batches."
  - q: "Do new users need a license right away?"
    a: "No. Microsoft Learn says a license isn't required when the account is created, but the user can't use Microsoft 365 services without one. You have 30 days after creation to assign it."
  - q: "How do I make new users change their password at first sign-in?"
    a: "Set ForceChangePasswordNextSignIn to true in the password profile you pass to New-MgUser. The related property ForceChangePasswordNextSignInWithMfa also makes the user complete multifactor authentication before the password change."
  - q: "Can I still use New-MsolUser or New-AzureADUser for bulk creation?"
    a: "No. Microsoft Learn says the MSOnline and Azure AD PowerShell modules were deprecated on March 30, 2024 and would continue to function through March 30, 2025, with support after deprecation limited to migration assistance and security fixes. Rewrite those scripts with New-MgUser from the Microsoft.Graph.Users module."
  - q: "Why does my script fail with a federated domain in the UPN?"
    a: "When the userPrincipalName uses a federated domain, Microsoft Graph also requires onPremisesImmutableId. Either supply that value from your on-premises directory or create the account with a managed domain such as the onmicrosoft.com domain."
---

To bulk create users with Microsoft Graph PowerShell, you put one row per person in a CSV file, connect with `Connect-MgGraph -Scopes "User.Create"`, and loop over the rows with `New-MgUser`. Each row needs a display name, a user principal name, a mail nickname and a password profile. Preview the run with `-WhatIf` before you create anything.

## Why bulk create users with Microsoft Graph PowerShell instead of the admin center?

PowerShell runs the same steps for every row and leaves a script that shows exactly what ran. The admin center is fine for one new starter. For a whole team starting on Monday, the clicks become an afternoon and the typos become support tickets.

Microsoft Entra also offers **Entra ID > Users > Bulk create**, which needs at least the User Administrator role. Microsoft Learn warns that bulk operations that don't finish within the hour can fail, recommends smaller batches, and names PowerShell with direct Microsoft Graph API calls as a workaround.

| Option | Best for | Limits to know |
|---|---|---|
| Microsoft 365 admin center | A few users at a time | Manual steps in the admin center, no script to rerun |
| Entra admin center Bulk create | One-off CSV imports without scripting | Fixed template, can time out after an hour on large jobs |
| Microsoft Graph PowerShell | Repeatable onboarding, licenses in the same run | You maintain the script and the permissions |

My recommendation: use the portal for a one-time import, and Microsoft Graph PowerShell as soon as onboarding repeats.

## What do you need before you start?

You need the Microsoft Graph PowerShell SDK, an account allowed to create users, and a clean CSV file. Microsoft recommends PowerShell 7 or later. Windows PowerShell 5.1 also works but needs .NET Framework 4.7.2 or later and an execution policy of RemoteSigned or less restrictive.

```powershell
Install-Module Microsoft.Graph -Scope CurrentUser -Repository PSGallery -Force
```

The full package installs more than 47 submodules. Microsoft suggests installing only what you need, together with `Microsoft.Graph.Authentication`. For this job that is `Microsoft.Graph.Users` for `New-MgUser`, plus `Microsoft.Graph.Users.Actions` for `Set-MgUserLicense` and `Microsoft.Graph.Identity.DirectoryManagement` for `Get-MgSubscribedSku` if you assign licenses in the same run. For what the SDK is and how sign-in works, see [Microsoft Graph PowerShell SDK explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-graph-powershell-sdk-explained/).

## How should the CSV file look?

The first row holds the column names, and every later row is one user. Microsoft's own example uses these columns:

```text
UserPrincipalName,FirstName,LastName,DisplayName,UsageLocation,MailNickname
ClaudeL@contoso.onmicrosoft.com,Claude,Loiselle,Claude Loiselle,US,claudel
LynneB@contoso.onmicrosoft.com,Lynne,Baxter,Lynne Baxter,US,lynneb
```

The Microsoft Graph create-user API requires `accountEnabled`, `displayName`, `mailNickname`, `passwordProfile` and `userPrincipalName`. If the UPN uses a federated domain, `onPremisesImmutableId` is required too. Keep `UsageLocation` in the file: it is a two-letter ISO 3166-1 alpha-2 code, and without it you can't assign a license.

Leave passwords out of the CSV. A file with initial passwords ends up in mailboxes, shares and backups. The script below generates them instead.

## Which permissions does the script need?

`User.Create` is the least privileged Microsoft Graph permission for creating users, and `LicenseAssignment.ReadWrite.All` is the least privileged one for `Set-MgUserLicense`. Reading the available license SKUs with `Get-MgSubscribedSku` calls the list subscribedSkus API, whose least privileged permission is `LicenseAssignment.Read.All`.

```powershell
Connect-MgGraph -Scopes "User.Create","LicenseAssignment.ReadWrite.All","LicenseAssignment.Read.All"
```

If these scopes haven't been granted in your tenant yet, an administrator has to consent. Request only the scopes the run needs and call `Disconnect-MgGraph` when you are done. For runs without a signed-in person, use an app registration with a certificate, as described in [Connect-MgGraph with a certificate for unattended automation](https://www.m365.fm/community/u/mirko-p/blog/connect-mggraph-with-a-certificate-for-unattended-automation/).

## How do you bulk create users with Microsoft Graph PowerShell?

The script reads the CSV, creates each user with `New-MgUser`, assigns a license with `Set-MgUserLicense` and writes a result file. `SPE_E5` is the SKU part number from Microsoft's sample. Replace it with one from `Get-MgSubscribedSku -All` in your tenant.

```powershell
$users  = Import-Csv -Path "C:\temp\NewAccounts.csv"
$sku    = Get-MgSubscribedSku -All | Where-Object SkuPartNumber -eq 'SPE_E5'
$chars  = [char[]](33..126)
$result = foreach ($u in $users) {
    $new = $null
    $pw = -join (Get-Random -InputObject $chars -Count 16)
    $params = @{
        DisplayName       = $u.DisplayName
        GivenName         = $u.FirstName
        Surname           = $u.LastName
        UserPrincipalName = $u.UserPrincipalName
        MailNickname      = $u.MailNickname
        UsageLocation     = $u.UsageLocation
        AccountEnabled    = $true
        PasswordProfile   = @{ Password = $pw; ForceChangePasswordNextSignIn = $true }
    }
    try {
        $new = New-MgUser @params -ErrorAction Stop
        Set-MgUserLicense -UserId $new.Id -AddLicenses @{SkuId = $sku.SkuId} -RemoveLicenses @() -ErrorAction Stop | Out-Null
        [pscustomobject]@{ UPN = $u.UserPrincipalName; Status = 'Created'; Id = $new.Id }
    } catch {
        [pscustomobject]@{ UPN = $u.UserPrincipalName; Status = $_.Exception.Message; Id = $new.Id }
    }
}
$result | Export-Csv -Path "C:\temp\NewAccountResults.csv" -NoTypeInformation
```

`ForceChangePasswordNextSignIn` makes each user set their own password at first sign-in. The result file has one line per row, including failures. `-ErrorAction Stop` on both cmdlets sends a failed license assignment to the result file instead of reporting the user as created. In that case the account already exists, so the result file keeps its Id: assign the license to that user instead of rerunning the row. The generated passwords aren't stored anywhere, by design: before first sign-in, reset the password and hand it over through your usual secure channel, never in the result CSV.

### How do you test the script without creating users?

Add `-WhatIf` to `New-MgUser` and `Set-MgUserLicense`. Both cmdlets support the switch, which reports what would happen without making the change. Because no user is created, `$new` stays empty and the license step lands in the catch block for each row. That is expected in a preview. `-Confirm` is the partner switch: it asks before each change.

My recommendation is a three-step run: the full file with `-WhatIf`, then a CSV with one test user, then the real batch. If the test user looks right in the admin center, the rest will too.

## What goes wrong most often?

Most failures come from the data, not from PowerShell:

- **License assignment fails:** `UsageLocation` is empty or not a valid two-letter code.
- **Duplicate UPN:** the user already exists. Check with `Get-MgUser -UserId <UPN>` before the run.
- **Federated domain error:** the UPN needs `onPremisesImmutableId`, or should use a managed domain.
- **Insufficient privileges:** a scope is missing or hasn't received admin consent. Reconnect with the scopes above.
- **Throttling on very large files:** split the CSV into batches. For the details, see [Graph 429 throttling in bulk scripts](https://www.m365.fm/community/u/mirko-p/blog/graph-429-throttling-bulk-scripts-signinactivity/).

My rule of thumb: if the same users always get the same license, use group-based licensing and let the script add group membership instead of assigning licenses directly. If that path throws errors, see [fixing group-based licensing assignment errors](https://www.m365.fm/community/u/mirko-p/blog/fix-group-based-licensing-assignment-errors/).

Scripts built on `New-MsolUser` or `New-AzureADUser` need rewriting: Microsoft deprecated the MSOnline and Azure AD PowerShell modules on March 30, 2024, and [Microsoft Graph PowerShell](https://www.m365.fm/entity/microsoft-graph-powershell/) is the replacement.

## Sources

- [Create Microsoft 365 user accounts with PowerShell (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/enterprise/create-user-accounts-with-microsoft-365-powershell)
- [Create user API (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/user-post-users)
- [New-MgUser cmdlet reference (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.users/new-mguser)
- [Set-MgUserLicense cmdlet reference (Microsoft Learn)](https://learn.microsoft.com/powershell/module/microsoft.graph.users.actions/set-mguserlicense)
- [passwordProfile resource type (Microsoft Learn)](https://learn.microsoft.com/en-us/graph/api/resources/passwordprofile)
- [Install the Microsoft Graph PowerShell SDK (Microsoft Learn)](https://learn.microsoft.com/powershell/microsoftgraph/installation)
- [Bulk create users in Microsoft Entra ID (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/users/users-bulk-add)
- [Bulk operations service limitations (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/fundamentals/bulk-operations-service-limitations)
- [Azure AD PowerShell deprecation notice (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/azure/active-directory/overview)
