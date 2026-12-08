# SEO metadata

| Field | Value |
|---|---|
| Meta title | Graph PowerShell Permissions: Least Privilege Guide (2026) (58 characters) |
| Meta description | How Microsoft Graph PowerShell permissions work: delegated vs application, scopes, app-only certificates, Sites.Selected and a script to audit app rights. (154 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/microsoft-graph-powershell-permissions/` |
| Main keyword | Microsoft Graph PowerShell permissions |
| Search intent | Practical and informational: "Which Graph permissions do my PowerShell scripts and apps need, how do I connect with the least privilege, and how do I find apps that hold too much?" Audience: Microsoft 365 admins moving off MSOnline and AzureAD scripts, MSP engineers, security reviewers |
| Secondary keywords | Connect-MgGraph scopes, delegated vs application permissions, app-only authentication certificate, Find-MgGraphCommand permissions, Sites.Selected, audit Graph app permissions, MSOnline retirement, Microsoft Entra PowerShell |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,328 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Microsoft Graph PowerShell permissions least privilege Connect-MgGraph scopes". Page one is mostly Microsoft Learn reference pages, a few Q&A threads and two independent articles.

| Page | Approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Overview of Microsoft Graph permissions" | 2,500 | official definitions, effective permissions, least-privilege advice | written for developers; no PowerShell workflow, no audit script |
| learn.microsoft.com "Connect-MgGraph" reference | 3,000 | every parameter and auth flow | reference only; does not say which flow to pick or why |
| practical365.com "How to Figure Out What Microsoft Graph Permissions You Need" (2022, updated 2024) | 1,600 | four ways to find permissions, the SDK app that collects consents | predates MSOnline retirement; no app-only, no Sites.Selected, no audit of existing grants |
| petri.com "Connect-MgGraph: Essential Guide" (2025) | 1,800 | connection examples | little on permission choice and review |
| learn.microsoft.com Q&A threads | short | real error messages | fragmentary, often outdated |

**Gaps this article fills:** No page on page one connects the whole admin workflow: pick the module, find the smallest permission for each cmdlet, choose delegated or app-only, connect without secrets, narrow SharePoint access to single sites, and then audit what apps in the tenant already hold. This article does that in one place with copyable scripts, a review checklist and two worked examples. Conditional Access for admins is left to the unit 4 article; SharePoint permission audits of sites and files are left to unit 9.

---

# Microsoft Graph PowerShell Permissions: Least Privilege for Admin Scripts

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft Graph PowerShell permissions come in two types. Delegated permissions (scopes) let a script act as the signed-in admin and can never reach more than that admin can [1]. Application permissions let a script run with no user and reach any data the permission covers across the tenant [1]. Use delegated scopes for interactive work, app-only access with a certificate or managed identity for scheduled jobs, and the narrowest scope each cmdlet needs.

> **Key takeaways**
> - Microsoft says: "From a least-privilege perspective, the delegated permission model is the recommended approach whenever it meets the application's requirements" [1].
> - `Find-MgGraphCommand` shows which permissions a cmdlet can use, but the list does not rank them by privilege [4]. Check the API page and pick the lowest one.
> - Only Privileged Role Administrator and Global Administrator can consent to application permissions [1].
> - MSOnline is retired since May 30, 2025, and the AzureAD module lost even security fixes after March 30, 2025 [5]. Scripts that use `Connect-MsolService` or `Connect-AzureAD` need to move.
> - `Sites.Selected` grants nothing on its own. An admin must assign the app a role on each site [6]. Use it instead of `Sites.Read.All` when a job needs one site.
> - Most tenants hold apps with more Graph rights than anyone can explain. Export them, give each one an owner and cut what is not needed.

> **About this unit:** This is unit 3 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit shows how Graph PowerShell permissions work and how to give admin scripts only the rights they need. The previous unit, [Microsoft 365 Lighthouse and Partner Center](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-lighthouse-partner-center/), covers partners who manage many tenants. The next unit covers [Conditional Access and sign-in troubleshooting](https://www.m365.fm/learn/course/m365-administration-professional/conditional-access-sign-in-troubleshooting/).

## Why permissions are the hard part of PowerShell in Microsoft 365

The first video in this unit explains why PowerShell is not just a newer command prompt. Commands follow a verb-noun pattern, and they return objects with properties instead of plain text. That is why you can filter, sort and export results without cutting strings apart. The video's example unlocks locked accounts with the on-premises Active Directory module. That example only applies to on-premises AD. For cloud accounts in Microsoft 365 you work through Microsoft Graph, and the rest of this article is about that.

The second video moves to the real problem: permissions. With the old AzureAD and MSOnline modules, a script simply used every admin right of the account that signed in. Microsoft Graph PowerShell works differently. Each connection carries a set of permissions, and each cmdlet maps to one Graph API call that needs a specific permission. Get the permission wrong and the cmdlet fails with "Insufficient privileges". Ask for too much and you hand a token with tenant-wide write access to a script that only needed to read a report.

Three questions decide almost everything:

1. **Who is the script acting as?** A signed-in admin, or the app itself?
2. **Which exact permission does each cmdlet need?** The smallest one, not the one that makes the error go away.
3. **Who reviews it later?** A permission granted once tends to stay forever unless someone owns it.

## Which module to use in December 2026

Before permissions, make sure the script uses a supported module. The migration FAQ for the old modules is clear [5]:

- Azure AD, Azure AD Preview and MSOnline were deprecated on March 30, 2024, with support "only for critical security fixes until March 30, 2025" [5].
- "As of May 30, 2025, MSOnline is retired" [5].

| Task | Module | What to know |
|---|---|---|
| Users, groups, licenses, apps, reports | Microsoft Graph PowerShell (`Microsoft.Graph`) | cmdlets are generated from the Graph API schema and stay current, but are less friendly [5] |
| Entra tasks with simpler cmdlets | Microsoft Entra PowerShell | built on Graph PowerShell, "over 90% parity with Azure AD PowerShell" [5] |
| Exchange Online | ExchangeOnlineManagement | own RBAC model, not Graph scopes |
| SharePoint and OneDrive | SharePoint Online Management Shell, PnP PowerShell | tenant and site work |
| Teams | MicrosoftTeams | policies and teams |

Microsoft publishes cmdlet maps from MSOnline and AzureAD to both Graph PowerShell and Entra PowerShell [5]. Use them to translate old scripts line by line instead of rewriting from memory.

A quick check across a script share finds the leftovers:

```powershell
Get-ChildItem -Path \\server\scripts -Recurse -Include *.ps1 |
  Select-String -Pattern 'Connect-MsolService','Connect-AzureAD','Get-Msol','Get-AzureAD' |
  Select-Object Path, LineNumber, Line |
  Export-Csv .\legacy-module-usage.csv -NoTypeInformation
```

Every hit is either broken already or relies on a module without support.

This article stays with Microsoft Graph PowerShell, because the permission model is the same for Entra PowerShell, which sits on top of it [5].

## Delegated and application permissions

Microsoft Graph has two permission types [1]:

| | Delegated permissions (scopes) | Application permissions (app roles) |
|---|---|---|
| Runs as | an app on behalf of a signed-in user | the app itself, no user present |
| Can reach | only what the user can reach, limited further by the granted scopes | "any data that the permission is associated with" [1] |
| Who consents | a user for some low-risk scopes, or an admin | only Privileged Role Administrator or Global Administrator [1] |
| Typical PowerShell use | interactive admin sessions, ad hoc reports | scheduled jobs, runbooks, background services |
| Main risk | a token with broad scopes in a long session | tenant-wide access with no user in the loop |

The rule for delegated access is the one admins most often get wrong. Effective rights are the overlap of two sets: "the Microsoft Graph permissions that the app has been granted *and* the user's own permissions" [1]. A helpdesk user who connects with `User.ReadWrite.All` still cannot change a Global Administrator, because their role does not allow it. A Global Administrator who connects with `User.Read.All` cannot change anyone, because the scope does not allow it.

Application permissions have no such brake. Microsoft calls them "highly privileged because they allow applications to access and modify resources without requiring a signed-in user" [1]. A script with `Mail.Read` as an application permission can read every mailbox in the tenant unless you restrict it with Exchange controls.

Some delegated permissions are dangerous on their own. Microsoft ranks `Directory.AccessAsUser.All` as the highest privileged delegated permission, with `Directory.ReadWrite.All` second, and `Directory.Read.All` as the highest read-only one, and says to "always use lesser-privileged options" [1]. If a script asks for any of these, ask why.

## Find the smallest permission for each cmdlet

Guessing is how scripts end up with `Directory.ReadWrite.All`. Microsoft Graph PowerShell includes discovery cmdlets.

`Find-MgGraphCommand` works in both directions. Give it a cmdlet name and it returns the API path and the permissions that can authorize it. Give it an API path and it returns the matching cmdlet [4]:

```powershell
# Which permissions can run Get-MgUser?
Find-MgGraphCommand -Command 'Get-MgUser' |
  Select-Object -First 1 -ExpandProperty Permissions |
  Select-Object Name, IsAdmin, Description

# Which cmdlet calls GET /users/{id}?
Find-MgGraphCommand -Uri '/users/{id}' -Method 'Get' -ApiVersion 'v1.0'
```

Read the result with one caveat. The list shows every permission that works, and Microsoft notes it does not indicate privilege levels [4]. For `Get-MgUser` you see `User.Read.All` next to `Directory.Read.All` and `Directory.ReadWrite.All`. All of them work. Only the first one is the right choice for a user report. When in doubt, open the API reference page for the call, which lists permissions from least to most privileged.

A separate cmdlet, `Find-MgGraphPermission`, searches the permission catalog itself, for example when you know a keyword such as "mail" and want to see the delegated and application options [4][11]:

```powershell
# All permissions whose name contains "mail", application type only
Find-MgGraphPermission mail -PermissionType Application

# One exact permission with its ID and description
Find-MgGraphPermission Mail.Read -ExactMatch | Format-List
```

`-PermissionType` accepts `Delegated`, `Application` or `Any`, and `-Online` refreshes the list from Microsoft Graph in a connected session [11].

A simple working method for every new script:

1. List the cmdlets the script calls.
2. Run `Find-MgGraphCommand` for each and note the lowest permission that fits.
3. Prefer `.Read.` over `.ReadWrite.`, and a resource-specific scope (such as `User.Read.All`) over a `Directory.*` scope.
4. Write the final scope list at the top of the script as a comment, with one line per cmdlet explaining why.

## Connect with the scopes you need: delegated sessions

For interactive admin work, connect with an explicit scope list:

```powershell
Connect-MgGraph -Scopes "User.Read.All","Group.Read.All" -NoWelcome
Get-MgContext | Select-Object Account, AuthType, Scopes
```

`-Scopes` is "an array of delegated permissions to consent to" [3]. `Get-MgContext` shows which account and scopes the current session holds. Make it a habit to check it before you run anything that writes.

Three details save trouble:

- **Consent accumulates.** The first time an admin asks for a new scope, Entra ID asks for consent. That consent is recorded on the enterprise app that the SDK uses for interactive sign-ins, which Microsoft lists as **Microsoft Graph Command Line Tools** (app ID `14d82eec-204b-4c2f-b7e8-296a70dab67e`) [10], and it stays there. Over months, that app collects many scopes. It does not give users more rights than their roles allow, but it is worth reviewing like any other app (see the audit section).
- **Context scope.** `-ContextScope Process` keeps the sign-in to the current PowerShell process, while `CurrentUser` shares it with all sessions the user starts [3]. Use `Process` when you switch between tenants or accounts.
- **No browser?** `-UseDeviceCode` signs in with a device code instead of a browser control [3].

When you are done, `Disconnect-MgGraph` clears the session. In shared jump hosts, make that the last line of every interactive script.

## App-only access for scheduled jobs

A scheduled report should not run under a person's account. User accounts leave, change passwords and need MFA. Microsoft states that workload identities "such as managed identities and service principals, aren't impacted" by the mandatory MFA enforcement, while user identities used as service accounts "need to sign in with MFA", and that "user identities aren't recommended for automation" [9].

App-only access means an app registration in Entra ID, application permissions with admin consent, and a credential. Microsoft's app-only guide uses a certificate [2]:

```powershell
Connect-MgGraph -ClientId $AppId -TenantId $TenantId -CertificateThumbprint $Thumbprint -NoWelcome
Get-MgContext | Select-Object AppName, AuthType, Scopes   # AuthType shows AppOnly
```

With `-CertificateThumbprint`, the certificate is "retrieved from the current user's certificate store" [3]. You can also pass a certificate object with `-Certificate` or use the subject name [3]. After admin consent, the browser may land on a localhost "Not Found" page; Microsoft says to ignore it "as long as the URL contains `admin_consent=True`" [2].

Which credential to choose:

| Credential | Use when | Watch out for |
|---|---|---|
| Managed identity (`Connect-MgGraph -Identity` [3]) | the job runs in Azure, for example Azure Automation or Azure Functions | still needs Graph application permissions assigned by an admin |
| Certificate | the job runs on a server you control | keep the private key in a protected store, not on a file share; track expiry |
| Client secret (`-ClientSecretCredential` [3]) | only when nothing else works | a secret is a password; never put it in the script; store in a vault and rotate |

A managed identity has no credential you can leak, which makes it the first choice when the job runs in Azure. It does not appear under App registrations, so admins often forget it holds Graph rights. The audit script below finds it, because it lists every service principal with Graph app roles.

To give a managed identity a Graph permission, you assign the app role to its service principal. One way to do it, run by an admin who is allowed to grant app roles:

```powershell
Connect-MgGraph -Scopes "AppRoleAssignment.ReadWrite.All","Application.Read.All"
$graphSp = Get-MgServicePrincipal -Filter "appId eq '00000003-0000-0000-c000-000000000000'"
$mi      = Get-MgServicePrincipal -Filter "displayName eq 'aa-license-report'"
$role    = $graphSp.AppRoles | Where-Object { $_.Value -eq 'User.Read.All' -and $_.AllowedMemberTypes -contains 'Application' }

New-MgServicePrincipalAppRoleAssignment -ServicePrincipalId $mi.Id `
  -PrincipalId $mi.Id -ResourceId $graphSp.Id -AppRoleId $role.Id
```

The app ID `00000003-0000-0000-c000-000000000000` is Microsoft Graph itself [1]. The name `aa-license-report` is an example.

## Sites.Selected: one site instead of all sites

A job that writes a CSV into one SharePoint library does not need `Sites.ReadWrite.All` for every site in the tenant. Microsoft offers Selected scopes that give resource-level access [6]:

| Scope | Level |
|---|---|
| `Sites.Selected` | site collection |
| `Lists.SelectedOperations.Selected` | list |
| `ListItems.SelectedOperations.Selected` | list item, file or folder |
| `Files.SelectedOperations.Selected` | file or library folder |

The key line from Microsoft: an app consented to a Selected scope "would initially have no access" [6]. Access needs three steps: consent to the scope, a role assignment on the specific resource, and a token that contains the scope. "If any of the three steps are missed, the application doesn't have access" [6].

The roles are `read`, `write`, `owner` and `fullcontrol` [6]. Grant on a site with a POST to the site's `/permissions` endpoint. From PowerShell:

```powershell
# The admin running this needs Sites.FullControl.All for site-level grants
Connect-MgGraph -Scopes "Sites.FullControl.All"
$site = Get-MgSite -SiteId "contoso.sharepoint.com:/sites/Finance"

$body = @{
  roles = @("write")
  grantedToIdentities = @(@{ application = @{ id = $AppId; displayName = "Finance export job" } })
}
Invoke-MgGraphRequest -Method POST -Uri "v1.0/sites/$($site.Id)/permissions" `
  -Body ($body | ConvertTo-Json -Depth 5)
```

Microsoft notes that the granting admin needs `Sites.FullControl.All` for site-level grants, because `Sites.Selected` can itself grant full control of a site [6]. That is a strong permission, so use it in a short interactive session, then disconnect.

Two cautions from the documentation:

- Granting on lists, items, folders or files "breaks inheritance on the assigned resource", so mind the limits for unique permissions [6]. Site-level grants do not break inheritance.
- Selected scopes work in delegated and application mode. In delegated mode "the application can never exceed the user's permissions" [6]. Microsoft calls application-only access "higher risk" and says delegated "is preferred when possible" [6].

Teams has a similar idea called resource-specific consent, where an authorized user gives an app access to one team instead of all teams [1]. Look for these narrower options before you accept a tenant-wide permission.

## Audit what your apps already hold

Most tenants carry apps with Graph rights that no one remembers granting. Some are vendor tools from a trial years ago, some are scripts of former colleagues. Microsoft warns that tenant-wide consent "can include permissions to attempt highly privileged operations", such as "full access to all mailboxes or all sites, and full user impersonation", and recommends auditing that "no unwarranted or suspicious applications are already granted access to data" [8].

### Application permissions on Microsoft Graph

```powershell
Connect-MgGraph -Scopes "Application.Read.All" -NoWelcome
$graphSp = Get-MgServicePrincipal -Filter "appId eq '00000003-0000-0000-c000-000000000000'"

Get-MgServicePrincipalAppRoleAssignedTo -ServicePrincipalId $graphSp.Id -All |
  ForEach-Object {
    $role = $graphSp.AppRoles | Where-Object Id -eq $_.AppRoleId
    [pscustomobject]@{
      App        = $_.PrincipalDisplayName
      AppObject  = $_.PrincipalId
      Permission = $role.Value
      Granted    = $_.CreatedDateTime
    }
  } | Sort-Object Permission |
  Export-Csv ".\graph-app-permissions-$(Get-Date -Format yyyy-MM-dd).csv" -NoTypeInformation
```

### Delegated grants for everyone in the tenant

Delegated consents are stored separately as OAuth2 permission grants. Grants with `ConsentType` `AllPrincipals` were given by an admin for all users:

```powershell
Get-MgOauth2PermissionGrant -All |
  Where-Object ConsentType -eq 'AllPrincipals' |
  ForEach-Object {
    $client = Get-MgServicePrincipal -ServicePrincipalId $_.ClientId
    [pscustomobject]@{ App = $client.DisplayName; Scopes = $_.Scope }
  } | Export-Csv ".\graph-delegated-grants-$(Get-Date -Format yyyy-MM-dd).csv" -NoTypeInformation
```

The scope column is one string with spaces between scopes. Sort by apps whose list contains `ReadWrite.All` or `Directory.` first.

### In the admin center

For a single app, open the **Microsoft Entra admin center > Entra ID > Enterprise apps > All applications**, select the app and choose **Permissions** [7]. You need Cloud Application Administrator or Application Administrator [7]. On the **Admin consent** tab you can revoke a permission with **...** and **Revoke permission**. Consent that users gave themselves cannot be revoked in the portal; that needs Graph or PowerShell [7].

Two limits to know [7]:

- Revoking a permission "doesn't stop users from re-consenting" if the app keeps requesting it. Restrict user consent to stop that.
- Apps can also get access through Entra roles, Exchange RBAC or Teams resource-specific consent, which the Permissions page does not show.

### Review checklist

- [ ] Every app with an application permission has a named owner who can explain each permission.
- [ ] No app holds `*.ReadWrite.All` where `*.Read.All` would do.
- [ ] No app holds tenant-wide SharePoint access where `Sites.Selected` would do.
- [ ] No unused app holds a high privilege. Check the last sign-in of the service principal before you delete.
- [ ] Client secrets have an expiry date, and no app has a secret where a certificate or managed identity would work.
- [ ] The SDK's own enterprise app (Microsoft Graph Command Line Tools) has no scopes that no one uses anymore.
- [ ] The export is saved with a date so the next review can compare.

## Control new consents before they happen

Audits clean up the past. Consent settings protect the future. Microsoft recommends that you "restrict user consent to allow users to consent only for apps from verified publishers, and only for permissions that you select" [8]. It also suggests the admin consent workflow, so users can "request administrator approval directly from the consent screen" [8]. Requests then land in front of an admin instead of being blocked silently or granted blindly.

Microsoft's own default for a request you cannot judge is worth copying: "If you aren't confident that you understand who controls the application and why the application is requesting the permissions, don't grant consent" [8].

For your own scripts, write a one-page request template that every new app registration must fill in: purpose, owner, cmdlets used, permissions with reasons, credential type, review date. It takes five minutes and makes the next audit easy.

## Worked example 1: a nightly license report without a user account

**Situation:** An admin runs a license usage report every Monday by hand with her own Global Administrator account. The team wants it nightly and in a SharePoint library.

**Steps:**

1. List the cmdlets: `Get-MgUser` with `AssignedLicenses`, `Get-MgSubscribedSku`, and an upload into one library.
2. `Find-MgGraphCommand` shows several options for each [4]. Pick `User.Read.All` and `Organization.Read.All` for reading, and `Sites.Selected` for the upload.
3. Create an Azure Automation account with a managed identity. Assign the two read permissions as app roles to the managed identity, as shown above.
4. Consent to `Sites.Selected` and grant the managed identity the `write` role on the reporting site only [6].
5. In the runbook, connect with `Connect-MgGraph -Identity` [3], build the report, export to CSV and upload.
6. Document the owner and the three permissions in the request template.

**Result:** No user account, no MFA prompt, no secret to rotate. The job can read users and SKUs, and it can write to one site. If the identity were misused, it could not read mail, change users or touch other sites.

## Worked example 2: cleaning up an inherited tenant

**Situation:** An MSP takes over a tenant. The previous provider left no documentation.

**Steps:**

1. Run both audit scripts. The export shows 41 apps with Graph application permissions. Seven hold `Directory.ReadWrite.All`, two hold `Mail.ReadWrite`.
2. Sort by permission strength. For each strong app, find the owner and check the service principal's sign-in activity.
3. Three apps have not signed in for over a year and belong to a former vendor. Revoke the permissions first, wait two weeks for complaints, then disable and delete.
4. One backup tool really needs mail access. Keep it, record the owner and the reason.
5. One reporting app holds `Sites.ReadWrite.All` but only reads one site. Replace it with `Sites.Selected` and a `read` grant.
6. Restrict user consent to verified publishers and selected permissions and turn on the admin consent workflow [8].

**Result:** Fewer than half the strong grants remain, each with an owner. The next review in six months compares against today's CSV. Numbers here are illustrative.

## Common mistakes with Graph PowerShell permissions

| Mistake | Why it hurts | Better |
|---|---|---|
| Connecting with `Directory.ReadWrite.All` "to be safe" | one of the strongest delegated permissions [1] | use `Find-MgGraphCommand` and the API page to pick the smallest |
| Running scheduled jobs under a named user | MFA, password changes and leavers break them; Microsoft advises against it [9] | managed identity or certificate |
| Client secret in the script file | anyone with read access to the share owns the app | managed identity, certificate, or a vault |
| `Sites.ReadWrite.All` for a job that touches one site | tenant-wide write access | `Sites.Selected` with a site role [6] |
| Revoking a permission but leaving user consent open | users re-consent [7] | restrict user consent and use the admin consent workflow [8] |
| Auditing only app registrations | managed identities and multi-tenant apps are missed | audit service principals with Graph app roles, as in the script |
| Keeping old `Connect-MsolService` scripts on a server | MSOnline is retired [5] | migrate with the cmdlet maps [5] |

## Limits and licensing (as of December 2026)

- Microsoft Graph PowerShell and Microsoft Entra PowerShell are free modules. The permissions you can use depend on your roles and on what the tenant licenses; Graph does not unlock features the tenant does not have.
- Consent to application permissions is limited to Privileged Role Administrator and Global Administrator [1].
- Reviewing and revoking app permissions in the portal needs Cloud Application Administrator or Application Administrator [7].
- Selected scopes cover SharePoint and OneDrive resources only. Granting on lists and items breaks inheritance and counts toward unique permission limits [6].
- Mandatory MFA for Azure management tools applies to user accounts, not to workload identities [9]. Microsoft says Graph APIs are generally not in scope of that Azure enforcement, which targets `management.azure.com` [9]. Your own Conditional Access policies can still require MFA for admins in Graph PowerShell, which is the topic of the next unit.
- `Find-MgGraphCommand` lists working permissions but not their privilege level [4]. You still have to read.

## FAQ

### What permissions does Connect-MgGraph need?

None by default beyond basic sign-in. You pass the delegated scopes your script needs with `-Scopes`, for example `User.Read.All` for a user report [3]. Use `Find-MgGraphCommand -Command <cmdlet>` to see which permissions a cmdlet accepts, then pick the least privileged one [4].

### What is the difference between delegated and application permissions in Microsoft Graph?

Delegated permissions act for a signed-in user and can never exceed that user's rights. Application permissions act as the app with no user and reach any data the permission covers [1]. Microsoft recommends delegated permissions whenever they meet the requirement [1].

### How do I run Microsoft Graph PowerShell unattended?

Use app-only access. Register an app or use a managed identity, grant application permissions with admin consent, and connect with a certificate (`-CertificateThumbprint`) or `-Identity` [2][3]. `Get-MgContext` should show `AuthType` AppOnly [2]. Avoid user accounts for automation [9].

### How do I find out which Graph permissions an app has in my tenant?

For one app, open Entra ID > Enterprise apps > All applications > the app > Permissions [7]. For all apps, export the app role assignments on the Microsoft Graph service principal and the OAuth2 permission grants with PowerShell, as shown in this article.

### What is Sites.Selected and when should I use it?

`Sites.Selected` is a Graph permission that grants no access until an admin assigns the app a role (read, write, owner or fullcontrol) on a specific site [6]. Use it whenever a script or app needs one or a few sites instead of all of them.

### Do MSOnline and AzureAD PowerShell still work?

MSOnline was retired on May 30, 2025. AzureAD was deprecated and received only critical security fixes until March 30, 2025 [5]. Move scripts to Microsoft Graph PowerShell or Microsoft Entra PowerShell using Microsoft's cmdlet maps [5].

### Who can grant admin consent for Graph application permissions?

Only Privileged Role Administrator and Global Administrator can consent to application permissions [1]. Delegated permissions that need admin consent can also be approved through the admin consent workflow if you enable it [8].

## Conclusion and next steps

Graph PowerShell permissions are not a technical detail to fix when a cmdlet fails. They decide how much damage a script, an app or a stolen token can do. The workflow is short: use a supported module, find the smallest permission per cmdlet, connect with delegated scopes for interactive work, use a managed identity or certificate for scheduled work, narrow SharePoint access with `Sites.Selected`, and audit what is already granted.

Next steps:

1. Search your script shares for `Connect-MsolService` and `Connect-AzureAD` this week.
2. Run the two audit scripts and save the exports with today's date.
3. Give every app with an application permission an owner, or remove it.
4. Restrict user consent and turn on the admin consent workflow.
5. Continue with the next unit on [Conditional Access and sign-in troubleshooting](https://www.m365.fm/learn/course/m365-administration-professional/conditional-access-sign-in-troubleshooting/), which decides how admins sign in to these tools at all.

Later in the course, the unit on [SharePoint permission audits](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-permission-audit/) applies the same thinking to sites and files, and the units on [Copilot security and permissions](https://www.m365.fm/learn/course/m365-administration-professional/copilot-security-permissions/) and [agent governance across tenants](https://www.m365.fm/learn/course/m365-administration-professional/agent-governance-multi-tenant/) show why app permissions matter even more once agents act on Graph data. For background, listen to the episodes [Graph API simply explained](https://www.m365.fm/show/episodes/graph-api-simply-explained/), [PowerShell for Microsoft 365](https://www.m365.fm/show/episodes/powershell-for-microsoft-365/) and [the Entra ID OAuth consent attack explained](https://www.m365.fm/show/episodes/entra-id-oauth-consent-attack-explained/), or read the entries on [least privilege](https://www.m365.fm/entity/least-privilege/), [managed identity](https://www.m365.fm/entity/managed-identity/) and [illicit consent grants](https://www.m365.fm/entity/illicit-consent-grant/). All units are on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Overview of Microsoft Graph permissions (last updated December 26, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/graph/permissions-overview (S)
2. Use app-only authentication with the Microsoft Graph PowerShell SDK. Microsoft Learn. https://learn.microsoft.com/en-us/powershell/microsoftgraph/app-only (S)
3. Connect-MgGraph (Microsoft.Graph.Authentication) cmdlet reference. Microsoft Learn. https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.authentication/connect-mggraph (S)
4. Use Find-MgGraphCommand (last updated July 29, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/powershell/microsoftgraph/find-mg-graph-command (S)
5. Azure AD PowerShell and MSOnline migration FAQ (last updated June 24, 2025). Microsoft Learn. https://learn.microsoft.com/powershell/azure/active-directory/migration-faq (S)
6. Overview of Selected permissions in OneDrive and SharePoint. Microsoft Learn (Microsoft Graph). https://learn.microsoft.com/graph/permissions-selected-overview (S)
7. Review permissions granted to enterprise applications (last updated March 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-application-permissions (S)
8. Manage consent to applications and evaluate consent requests (last updated July 20, 2025). Microsoft Learn. https://learn.microsoft.com/entra/identity/enterprise-apps/manage-consent-requests (S)
9. Planning for mandatory multifactor authentication for Azure and other admin portals (last updated April 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mandatory-multifactor-authentication (S)
10. Verify first-party Microsoft applications in sign-in reports (last updated March 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/troubleshoot/entra/entra-id/governance/verify-first-party-apps-sign-in (S)
11. Find-MgGraphPermission (Microsoft.Graph.Authentication) cmdlet reference. Microsoft Learn. https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.authentication/find-mggraphpermission (S)

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 3 "PowerShell and Graph permissions". Videos: WlL2O-Q7fYI "PowerShell vs CMD: Why Objects Change Everything" (locked-account example uses on-premises AD cmdlets; flagged as on-premises only), fJhmNpkRdYU "Microsoft Graph Permissions: How to Secure Your M365 Data" (no summary or transcript in repo; not quoted).
- Boundary to unit 2: GDAP and partner access only implied via the previous-unit link. Boundary to unit 4: Conditional Access for admin tools only mentioned. Boundary to unit 9: site and file permission audits only linked.
- Practical guidance without a direct source is our recommendation: request template, review checklist, legacy-module search, both worked examples (illustrative numbers), managed identity app role assignment script (standard Graph PowerShell cmdlets, not quoted from a Microsoft page opened today), delegated grant export script.
- Source [10] (Microsoft) confirms the SDK enterprise app name and ID. That consents accumulate on it is our observation of standard Entra consent behavior.
- Volatile: module support status [5], mandatory MFA scope and dates [9], consent recommendations [8].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 3 section of `microsoft-365-administration-guide.md` and the English summary and German transcript of WlL2O-Q7fYI.
- Re-verified online today: [1] definitions, least-privilege quote, consent roles, Directory.* ranking, Graph app ID, RSC; [2] certificate connection, AppOnly context, admin_consent note; [5] dates and parity; [6] scopes, three steps, roles, grant endpoint, granting permission, inheritance, delegated preference; [9] workload identities, Graph out of scope. New sources: [3], [4], [7], [8], [10].
- Internal links checked in repo data: course page (3x), units 2, 4, 9, 18, 20 (artikel-slugs.txt); episodes graph-api-simply-explained, powershell-for-microsoft-365, entra-id-oauth-consent-attack-explained (data/show_notes, sidebar_related); entities least-privilege, managed-identity, illicit-consent-grant, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4,245.
- No exam codes, no em dashes, no YouTube links.
- Open: `Find-MgGraphPermission` syntax not shown because its own page was not opened; Sites.Selected page shows no visible last-updated date in today's fetch.

### Round A: fact check 2026-12-04

- Find-MgGraphPermission: syntax added from the cmdlet reference (new source [11]): positional search string, `-PermissionType`, `-ExactMatch`, `-Online`.
- SDK enterprise app: Microsoft lists app ID 14d82eec-204b-4c2f-b7e8-296a70dab67e as "Microsoft Graph Command Line Tools"; name added. Practical365 source [10] replaced by Microsoft Learn "Verify first-party Microsoft applications in sign-in reports".
- Re-checked [4]: permissions list does not indicate privilege levels (confirmed, last updated July 29, 2025).
- Word count (`wc -w`, H1 to end of conclusion): 4,308.
- No exam codes, no em dashes, no YouTube links added.

### Round B: critic/SEO/expert 2026-12-04

- Added the Updated/reading-time line and rewrote the About box to the course standard ("This is unit 3 of 20", one-line unit summary, prev/next links). Meta lengths, 7 FAQs, two course page links and neighbour overlap checked. Word count updated to 4,328.
