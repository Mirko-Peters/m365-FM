---
title: "Revoke Admin Consent in Microsoft Entra ID: Step-by-Step Guide"
summary: "Revoke admin consent in Entra ID under Enterprise apps > Permissions. Steps for the portal and PowerShell, how long old tokens still work, and how to undo it."
status: approved
publish: true
author: mirko-p
date: 2027-01-02
render: v2
topics: [admin-consent, entra-id, microsoft-graph-permissions, service-principal, microsoft-graph-powershell]
video: OcnK20pskEs
video_title: "Microsoft Graph App-Only Permissions: The Secret Consent Gap"
video_date: 2027-01-01
keypoints:
  - "Cleaning up admin consent takes two steps: revoke the grant on the enterprise app, then remove the request from the app registration."
  - "Removing a permission from an app registration doesn't revoke consent that was already granted. You have to revoke it separately."
  - "You can revoke admin-consented permissions one at a time in the Microsoft Entra admin center, on the enterprise app's Permissions page."
  - "An access token issued before the revocation keeps its permissions until it expires: 60 to 90 minutes by default, and around 24 hours for managed identities."
  - "For workload identities, continuous access evaluation reacts when a service principal is disabled, deleted or at high risk. Revoked consent isn't on that list."
  - "The admin center can't restore a single revoked permission, so save the current grants first."
faq:
  - q: "Can I revoke user consent the same way?"
    a: "Not in the admin center. The User consent tab only displays those permissions. Revoke them with Microsoft Graph PowerShell or the Graph API. Users can also revoke permissions they consented to themselves in the My Apps portal."
  - q: "Do I need to rotate the client secret after revoking consent?"
    a: "Not for a routine cleanup, because the secret alone no longer gives the app the revoked permission. If you suspect that the secret or certificate leaked, disable the app first, then replace the credential and review the sign-in logs."
  - q: "Can an app owner grant the revoked permission again?"
    a: "An owner can request a permission again in the app registration, but requesting isn't granting. Application permissions for Microsoft Graph need tenant-wide admin consent from at least a Privileged Role Administrator."
  - q: "Does deleting the client secret revoke admin consent?"
    a: "No. The grant belongs to the service principal, not to the secret. Anyone who adds a new secret or certificate to the app can use the existing permissions again."
---

To revoke admin consent in Microsoft Entra ID, open **Enterprise apps**, select the app, go to **Permissions** > **Admin consent**, select **...** next to the permission and choose **Revoke permission**. New access tokens no longer contain that permission. Tokens that were already issued keep working until they expire.

This matters most for app-only access, where a background service calls Microsoft Graph without a signed-in user. Admin consent covers the whole tenant, and the app keeps using it without asking again.

## How do you revoke admin consent in the Entra admin center?

In the portal, you need at least the [Cloud Application Administrator role](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-application-permissions). For Microsoft Graph app roles through the API, the least privileged role is Privileged Role Administrator.

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com).
2. Go to **Entra ID** > **Enterprise apps** > **All applications** and select the app.
3. Select **Permissions**, then the **Admin consent** tab.
4. Write down the permissions. You'll need the list if something breaks.
5. Select **...** next to the permission, then **Revoke permission**.
6. Refresh the tab and check that the permission is gone. In a new app-only token, the `roles` claim should no longer list it.

If the app is registered in your own tenant, also open **App registrations** > your app > **API permissions**. If [**Revoke admin consent**](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-configure-app-access-web-apis) still appears under **...** next to the permission, select it. Then remove the permission. Otherwise, the next admin who selects **Grant admin consent** grants it again.

## Does removing an API permission also revoke consent?

No. The app registration lists what an app requests. The enterprise app, also called the service principal, holds what the tenant has granted. Removing a permission from the registration [doesn't automatically revoke permissions already granted](https://learn.microsoft.com/en-us/entra/identity-platform/howto-update-permissions).

The registration can therefore look clean while the app still has access. In [a Microsoft Q&A case](https://learn.microsoft.com/en-us/answers/questions/113318/microsoft-identity-how-to-correctly-remove-revoke), a removed role kept appearing in new tokens until an admin revoked consent. The portal listed it under "Other permissions granted".

## How do you revoke admin consent with PowerShell?

This script lists the app's application permissions, saves them and removes one. I adapted it from Microsoft's documentation and haven't run it in a tenant, so test it with a non-critical app first.

```powershell
Connect-MgGraph -Scopes "Application.Read.All", "AppRoleAssignment.ReadWrite.All"

# Object ID from the Enterprise apps page, not the application (client) ID
$app = Get-MgServicePrincipal -ServicePrincipalId "<enterprise app object ID>"

$grants = foreach ($g in Get-MgServicePrincipalAppRoleAssignment -ServicePrincipalId $app.Id -All) {
    $api = Get-MgServicePrincipal -ServicePrincipalId $g.ResourceId
    [pscustomobject]@{
        Permission   = ($api.AppRoles | Where-Object { $_.Id -eq $g.AppRoleId }).Value
        Api          = $g.ResourceDisplayName
        ResourceId   = $g.ResourceId
        AppRoleId    = $g.AppRoleId
        AssignmentId = $g.Id
    }
}
$grants | Format-Table Permission, Api
$grants | Export-Csv .\app-grants-backup.csv -NoTypeInformation

# Revoke one permission
$t = $grants | Where-Object { $_.Api -eq "Microsoft Graph" -and $_.Permission -eq "Sites.ReadWrite.All" }
Remove-MgServicePrincipalAppRoleAssignedTo -ServicePrincipalId $t.ResourceId -AppRoleAssignmentId $t.AssignmentId
```

The last command uses the API's service principal, here Microsoft Graph, as in the [Graph API reference](https://learn.microsoft.com/en-us/graph/api/serviceprincipal-delete-approleassignedto). If the command is denied, check that you're signed in as Privileged Role Administrator.

The script covers application permissions only. Delegated permissions are separate objects that you remove with `Remove-MgOauth2PermissionGrant`.

## How long does an app keep access after you revoke consent?

Plan for 60 to 90 minutes with a normal token, and around 24 hours with a managed identity or continuous access evaluation. An access token carries its permissions. Its [default lifetime](https://learn.microsoft.com/en-us/entra/identity-platform/configurable-token-lifetimes) is a random value between 60 and 90 minutes, unless a token lifetime policy changes it.

Two cases take longer:

- **Managed identities:** Azure caches their tokens [for around 24 hours](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/managed-identity-best-practice-recommendations), and you can't force a refresh. A permission change can take several hours to take effect.
- **Continuous access evaluation (CAE):** Single-tenant apps that opt in to [continuous access evaluation for workload identities](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation-workload) can hold Microsoft Graph tokens for up to 24 hours. Microsoft lists three events that revoke them early: the service principal is disabled, deleted or at high risk. Revoked consent isn't listed.

## Should you revoke consent, disable the app or delete it?

Revoke consent if the app should keep running with fewer permissions. Disable it if you suspect misuse.

| Goal | Action | New tokens | Undo |
|---|---|---|---|
| Remove one excessive permission | Revoke the permission | Issued without it | Grant it again |
| Block new tokens for an app in your tenant | Under **Properties**, set **Enabled for users to sign-in?** to **No** | Blocked in your tenant | Set it back to **Yes** |
| Stop your own app in every tenant | **Deactivate** the app registration | Blocked everywhere | **Reactivate** |
| Remove your own app that nobody needs | Delete the app registration | Blocked everywhere | Within 30 days |

Despite its name, the sign-in switch [prevents all tokens from being issued](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/disable-user-sign-in-portal) for the application. Deactivating the registration [doesn't cancel existing tokens](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/deactivate-app-registration), so allow for the remaining token lifetime. For a vendor's app, you can delete only the enterprise app in your tenant, because the registration belongs to the vendor.

If you suspect a compromise, disable the app first, investigate, and then fix its permissions. See the guide to [illicit consent grants](https://www.m365.fm/community/u/mirko-p/blog/illicit-consent-grant-detect-remove-prevent/).

## How do you revoke a permission without breaking the app?

Replace before you revoke. My order for a production app:

1. Ask the owner which Graph calls the app makes.
2. Find [the least privileged permission](https://www.m365.fm/community/u/mirko-p/blog/least-privilege-graph-permissions-how-to-choose/) for each call and grant it.
3. Run the job once and check for errors.
4. Revoke the broad permission outside business hours.
5. Wait for the old token to expire, or restart the job to request a new one, then test again. A restart doesn't help with managed identities.

Don't skip step 5: a test that passes right after the change may have used the old token.

## How do you restore admin consent after revoking it?

Grant it again. There are [two ways](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/restore-permissions), and granting app-only Microsoft Graph permissions requires the Privileged Role Administrator role:

- **Grant admin consent** on the app's **Permissions** page. This grants the permissions the developer configured and removes any others, so compare the result with your list.
- **Grant the single permission** with PowerShell or the Graph API, using `ResourceId` and `AppRoleId` from your export.

If you have no list, Microsoft provides a script that searches the audit log for removed permissions, by default for the past seven days.

To check the whole tenant for apps with too much access, use the [audit of overprivileged Graph permissions](https://www.m365.fm/community/u/mirko-p/blog/audit-overprivileged-graph-app-permissions-with-powershell/).

## Sources

- [Microsoft Learn: Review permissions granted to enterprise applications](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-application-permissions)
- [Microsoft Learn: Update an app's requested permissions](https://learn.microsoft.com/en-us/entra/identity-platform/howto-update-permissions)
- [Microsoft Learn: Restore revoked permissions](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/restore-permissions)
- [Microsoft Learn: Configure app permissions for a web API](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-configure-app-access-web-apis)
- [Microsoft Learn: Delete appRoleAssignedTo](https://learn.microsoft.com/en-us/graph/api/serviceprincipal-delete-approleassignedto)
- [Microsoft Learn: Configurable token lifetimes](https://learn.microsoft.com/en-us/entra/identity-platform/configurable-token-lifetimes)
- [Microsoft Learn: Continuous access evaluation for workload identities](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation-workload)
- [Microsoft Learn: Managed identity best practice recommendations](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/managed-identity-best-practice-recommendations)
- [Microsoft Learn: Disable user sign-in for an application](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/disable-user-sign-in-portal)
- [Microsoft Learn: Deactivate an app registration](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/deactivate-app-registration)
- [Microsoft Q&A: How to correctly remove or revoke application permissions](https://learn.microsoft.com/en-us/answers/questions/113318/microsoft-identity-how-to-correctly-remove-revoke)
