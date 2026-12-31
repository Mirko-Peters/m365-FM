---
title: "Microsoft 365 PowerShell Script Stopped Working? Causes and Fixes"
summary: "Match the error to the cause when a Microsoft 365 PowerShell script fails: MFA, retired modules, expired secrets, module versions, permissions or throttling."
status: approved
publish: true
author: mirko-p
date: 2027-01-01
render: v2
topics: [powershell, exchange-online-powershell, microsoft-graph-powershell, mfa, managed-identity, throttling]
video: fR-wLSUJtKM
video_title: "PowerShell vs Graph API: When to Switch for M365 Automation"
video_date: 2026-12-30
keypoints:
  - "Most Microsoft 365 scripts fail at sign-in, after a module change, on missing permissions or because of throttling."
  - "User accounts that run automation need MFA under Microsoft's mandatory enforcement. Managed identities and service principals don't."
  - "Microsoft removes the -Credential parameter from new Exchange Online PowerShell versions released from December 2026."
  - "MSOnline and AzureAD PowerShell reached end of support on March 30, 2025. Microsoft Graph PowerShell is the replacement."
  - "Upgrade ExchangeOnlineManagement to 3.10.1 or later before March 31, 2027. In PowerShell 7, it needs version 7.6.0 or later."
  - "AADSTS7000222 means the client secret expired. AADSTS7000215 means the secret is invalid."
  - "Microsoft Graph returns 100 users per page by default, so a report can be incomplete without showing an error."
faq:
  - q: "Why does my script work manually but fail in Task Scheduler?"
    a: "Usually the scheduled job runs in a different context. Check which account runs it, whether that account can read the certificate and its private key, and which PowerShell version and modules it loads. Your manual run may also succeed only because you completed an MFA prompt or had a cached sign-in."
  - q: "Can I exclude the service account from MFA to fix the script?"
    a: "I don't recommend it. An exclusion in your own Conditional Access policies weakens the account and doesn't exempt it from Microsoft's mandatory enforcement. Microsoft advises against user identities for automation. Move the job to a managed identity or a service principal instead."
  - q: "Should I roll back to an older module version?"
    a: "Only as a short-term fix. A rollback helps when a new version needs a newer PowerShell runtime or conflicts with another module. It doesn't help with retired services, expired credentials or missing permissions. Record the pinned version and set a date to remove the workaround. For ExchangeOnlineManagement, don't stay below 3.10.1 past March 2027."
  - q: "How do I find out what changed?"
    a: "Compare the date of the last successful run with four things: module updates on the host, credential expiry dates in the app registration, changes to Conditional Access policies and changes to the app's permissions or roles. The Microsoft Entra sign-in logs show whether the job still reached the sign-in step."
---

If your Microsoft 365 PowerShell script stopped working, the cause is usually the sign-in, a changed or retired module, an expired credential, a missing permission or throttling. Read the first error, not the last one, and match it to the table below. For a lasting fix, move the job from a user account to a certificate or managed identity.

## Why did my Microsoft 365 PowerShell script stop working?

Scripts often fail unedited because the service, a module or a policy changed. Find your symptom:

| Error or symptom | Likely cause | Fix |
|---|---|---|
| `AADSTS50076` or `AADSTS50079` | The user account must use or register MFA | Switch to app-only sign-in |
| `AADSTS53003` | Conditional Access blocked the sign-in | [Find the blocking policy](https://www.m365.fm/community/u/mirko-p/blog/aadsts53003-blocked-by-conditional-access-how-to-fix/) |
| `AADSTS7000222` | Client secret expired | Use a certificate, or create a new secret |
| `AADSTS7000215` | Client secret invalid | Check the secret value and the app |
| `AADSTS700016` | App not found in the tenant | [Check client ID and tenant ID](https://www.m365.fm/community/u/mirko-p/blog/fix-aadsts700016-application-not-found-in-the-directory-entra/) |
| `The term 'Connect-MgGraph' is not recognized` | Module not installed for this account or PowerShell version | Install it for the account that runs the job |
| `Connect-MsolService` or `Connect-AzureAD` fails | Retired module | Migrate to Graph PowerShell |
| `-Credential` parameter not found | Newer Exchange module | Certificate or managed identity |
| WAM error in `Connect-ExchangeOnline` | Web Account Manager sign-in, added in 3.7.0 | Update the module; `-DisableWAM` (3.7.2 or later) is only a stopgap |
| A module or assembly doesn't load | Version conflict or old PowerShell | Pin tested versions |
| HTTP 403 | Permission or role missing | Grant the exact permission |
| HTTP 429 | Throttling | Wait for `Retry-After`, send fewer requests |
| No error, but data is missing | Paging | Add `-All` |

## How do you find the cause quickly?

Run the sign-in alone, then one read command, then the full script. The step that fails points to the cause.

1. Open a new PowerShell session on the same host, with the same account as the job.
2. Note the versions with `$PSVersionTable` and `Get-InstalledModule`.
3. Run only the connect command.
4. Check the session: `Get-ConnectionInformation` for Exchange Online, `Get-MgContext` for Graph.
5. Run one small read command. For Graph, add `-Debug` to see the request and the `request-id`.

## Does mandatory MFA break automation accounts?

Yes, if the script signs in as a user: user identities that run automation need MFA once enforcement begins. Managed identities and service principals aren't affected.

Phase 2 started rolling out on October 1, 2025. It covers create, update and delete operations in Azure CLI, Azure PowerShell, the Azure mobile app, infrastructure-as-code tools and the Azure REST API (control plane). Tenants could postpone it until July 1, 2026. Microsoft Graph generally isn't in scope.

If a Graph or Exchange Online script suddenly asks for [MFA](https://www.m365.fm/entity/mfa/), check your own Conditional Access policies and per-user MFA settings first. The username and password flow (ROPC) is incompatible with MFA.

## Which modules and sign-in methods no longer work?

Check for three older methods:

- **MSOnline and AzureAD:** Support for both ended on March 30, 2025. Microsoft scheduled the MSOnline shutdown for April to May 2025 and the AzureAD retirement for after July 1, 2025. Don't repair a script that uses `Connect-MsolService`; migrate it with the [MSOnline and AzureAD migration plan](https://www.m365.fm/community/u/mirko-p/blog/migrate-msonline-azuread-powershell-to-microsoft-graph/).
- **Remote PowerShell with Basic authentication:** REST connections replaced it in Exchange Online in October 2023. Remove `New-PSSession` connections to Exchange Online and use `Connect-ExchangeOnline`.
- **`-Credential` in Exchange Online:** Microsoft removes this parameter from `Connect-ExchangeOnline` and `Connect-IPPSSession` in module versions released from December 2026. Older versions keep it until the service blocks ROPC. Microsoft hasn't given a date for that.

## Can a module update break a script?

Yes. It can need a newer PowerShell version or conflict with another module in the same session.

| ExchangeOnlineManagement | Required version in PowerShell 7 |
|---|---|
| 3.10.0 and later | 7.6.0 or later |
| 3.5.0 to 3.9.2 | 7.4.0 or later |
| 3.0.0 to 3.4.0 | 7.2.0 or later |

Microsoft supports all versions of the module in Windows PowerShell 5.1.

Upgrade to ExchangeOnlineManagement 3.10.1 or later before March 31, 2027. From that date, Microsoft enforces stricter sign-in requirements, and older versions can fail at interactive sign-in, mainly in PowerShell 7 with Web Account Manager (WAM) disabled. Microsoft doesn't expect certificate-based scripts to be affected.

Conflicts are harder to spot; version 3.6.0, for example, fixed one with the Microsoft.Graph module. If each connection works alone but both fail together, run them in separate processes or test other versions.

## How do you fix expired secrets, certificates and missing permissions?

Renew the credential for `AADSTS7000222`, and grant the missing permission for a 403. Extra permissions don't fix an expired credential.

**Credentials:** Open the app registration in the Microsoft Entra admin center and check the dates under **Certificates & secrets**. See [how to fix AADSTS7000215 and expired secrets](https://www.m365.fm/community/u/mirko-p/blog/fix-aadsts7000215-invalid-client-secret-after-secret-expires/).

**Graph permissions:** This command lists what a cmdlet needs:

```powershell
Find-MgGraphCommand -Command Get-MgUser | Select-Object -First 1 -ExpandProperty Permissions
```

App-only jobs need application permissions with admin consent.

**Exchange permissions:** The app needs `Exchange.ManageAsApp` and a suitable role. Some cmdlets, such as `New-UnifiedGroup`, don't support app-only sign-in. Microsoft Graph can replace most of what they do.

## Why does the script return 429 errors or incomplete data?

HTTP 429 means throttling. Incomplete data without an error usually means the script read only the first page.

- **429:** Microsoft Graph sends a `Retry-After` header with the wait time. Graph PowerShell retries 3 times by default, and `Set-MgRequestContext -MaxRetry` allows up to 10. Immediate retries also count against the limit.
- **Paging:** Graph returns 100 users per page by default and 999 at most (500 if you request `signInActivity`). Use `Get-MgUser -All`. With raw requests, follow `@odata.nextLink` until it is gone.

## How do you keep the script from breaking again?

Remove the user account, freeze the versions and make failures visible:

1. **Use app-only sign-in:** a [managed identity](https://www.m365.fm/entity/managed-identity/) in Azure, a certificate elsewhere. The setup is in [Connect-MgGraph with a certificate](https://www.m365.fm/community/u/mirko-p/blog/connect-mggraph-with-a-certificate-for-unattended-automation/).
2. **Pin versions:** install with `-RequiredVersion`, test updates on another host, and plan the Exchange module upgrade.
3. **Fail loudly:** set `$ErrorActionPreference = 'Stop'`, log and alert.
4. **Check the result:** alert when a report has far fewer rows than last time.
5. **Track expiry dates** and name an owner.

I haven't run these commands. They come from Microsoft's documentation or are standard PowerShell.

## Sources

- [Mandatory multifactor authentication](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mandatory-multifactor-authentication)
- [Microsoft Entra error codes](https://learn.microsoft.com/entra/identity-platform/reference-error-codes)
- [Deprecation of the -Credential parameter in Exchange Online PowerShell](https://techcommunity.microsoft.com/blog/exchange/deprecation-of-the-credential-parameter-in-exchange-online-powershell/4494584)
- [Upgrade ExchangeOnlineManagement to version 3.10.1 or later](https://techcommunity.microsoft.com/blog/exchange/action-required-upgrade-exchangeonlinemanagement-powershell-module-to-version-3-/4561418)
- [MSOnline and AzureAD PowerShell retirement](https://techcommunity.microsoft.com/blog/identity/-/4364991)
- [Migrate to Microsoft Graph PowerShell](https://learn.microsoft.com/en-us/powershell/microsoftgraph/migration-steps?view=graph-powershell-1.0)
- [About the Exchange Online PowerShell module](https://learn.microsoft.com/en-us/powershell/exchange/exchange-online-powershell-v2?view=exchange-ps)
- [App-only authentication in Exchange Online PowerShell](https://learn.microsoft.com/en-us/powershell/exchange/app-only-auth-powershell-v2?view=exchange-ps)
- [Troubleshoot Microsoft Graph PowerShell](https://learn.microsoft.com/en-us/powershell/microsoftgraph/troubleshooting?view=graph-powershell-1.0)
- [Set-MgRequestContext](https://learn.microsoft.com/en-us/powershell/module/microsoft.graph.authentication/set-mgrequestcontext?view=graph-powershell-1.0)
- [Microsoft Graph throttling guidance](https://learn.microsoft.com/en-us/graph/throttling)
- [List users in Microsoft Graph](https://learn.microsoft.com/en-us/graph/api/user-list?view=graph-rest-1.0)
