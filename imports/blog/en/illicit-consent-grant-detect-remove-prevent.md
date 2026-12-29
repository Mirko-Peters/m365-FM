---
title: "Illicit Consent Grant: How to Detect, Remove and Prevent It"
summary: "An illicit consent grant gives a malicious app access to Microsoft 365 data. Find it in the audit log, disable the app, remove its grants and limit consent."
status: approved
publish: true
author: mirko-p
date: 2026-12-29
render: v2
topics: [illicit-consent-grant, admin-consent, entra-id, microsoft-graph-permissions, oauth-2-0, phishing]
video: "--zGmJwACqU"
video_title: "MFA is Not a Shield: How Attackers Bypass Entra ID Security"
video_date: 2026-12-27
keypoints:
  - "An illicit consent grant is a permission that a user or admin gave to a malicious app, usually after consent phishing."
  - "Microsoft says password resets and MFA aren't effective remediation, because the malicious app is external to the organization."
  - "Search the Microsoft 365 audit log for Consent to application. An entry can take 30 minutes to 24 hours to appear."
  - "Disable a malicious app instead of only deleting it, because a deleted app can return when another user grants consent."
  - "User consent grants can't be revoked on the User consent tab in the Entra portal. Use Microsoft Graph or PowerShell."
  - "New consent settings in Entra ID affect only future consent, so existing grants need a separate review."
faq:
  - q: "Can a normal user undo a consent they gave by mistake?"
    a: "Yes. Microsoft says users can open myapps.microsoft.com, see the apps that have access and revoke suspicious ones. They should still report it at once, because an admin has to disable the app for everyone and check what it accessed."
  - q: "Does the attacker lose access when the user changes the password?"
    a: "Not reliably. Microsoft's token revocation table shows that a refresh token issued to a confidential client, such as a web app with its own secret, stays alive when the user changes the password. Disable the app and have an admin revoke the user's sessions."
  - q: "Is an app from a verified publisher always safe?"
    a: "No. Publisher verification helps confirm who developed the app. Microsoft still advises reviewing the consent prompt and checking that the requested permissions fit what the app is supposed to do."
  - q: "What happens when Microsoft disables a malicious app itself?"
    a: "New token and refresh token requests are denied, but existing access tokens stay valid until they expire. Microsoft emails a Privileged Role Administrator if a user in the organization had consented to the app. You still need to investigate what the app did before that."
  - q: "How far back can I search for consent events?"
    a: "Microsoft Purview keeps audit records for 180 days for users without an E5 license. For users with E5 or a qualifying add-on, Microsoft Entra ID, Exchange and SharePoint records are kept for one year by default. Export the evidence early if the consent is old."
---

An illicit consent grant is a permission that a user or admin has given to a malicious app, usually after a consent phishing message. To stop it in Microsoft 365, find the **Consent to application** event, disable the app in Microsoft Entra ID, remove its grants, revoke the user's sessions and restrict who can approve apps.

## What is an illicit consent grant?

An illicit consent grant is an OAuth permission that lets a malicious app read or change Microsoft 365 data. Consent phishing is one way to get it: the attacker registers an app that asks for mail, contacts or files and tricks someone into accepting. The app then gets its own tokens and doesn't need the user's password.

The consent page is a real Microsoft page, so checking its web address doesn't expose the scam. Check the publisher and permissions, because app names can be faked.

### How is consent phishing different from AiTM token theft?

In an adversary-in-the-middle (AiTM) attack, a proxy steals the user's session. In consent phishing, the user authorizes an app.

| | Illicit consent grant | AiTM token theft |
|---|---|---|
| Attacker holds | Permissions for an app | A user's session |
| First evidence | **Consent to application** in the audit log | Unusual sign-in for the user |
| First response | Disable the app | Revoke sessions and secure the account |
| Main prevention | Limits on user consent | Phishing-resistant MFA, compliant devices |

For the sign-in side, see [how to prevent MFA bypass in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/prevent-mfa-bypass-microsoft-365-dynamics-365/).

## How do you detect an illicit consent grant in Microsoft 365?

Search the audit log to see when consent happened, then export all grants to see what is still active.

1. In the Microsoft Defender portal, open **Audit**.
2. Set the date range, keep all activities selected and run the search.
3. Look for **Consent to application** in the **Activity** column.
4. Open the entry and check **IsAdminConsent**. **True** means the app may have broad access to the organization's data.

An entry can take 30 minutes to 24 hours to appear, so an empty result right after a report proves nothing. With many apps and users, Microsoft recommends reviewing consent grants weekly.

To list all OAuth consent grants, Microsoft's incident response playbook uses the script `Get-AzureADPSPermissions.ps1` with Microsoft Graph PowerShell and exports the output to a CSV file. In the file, check non-Microsoft apps whose **ConsentType** is `AllPrincipals`, because that grant applies to all users in the tenant.

If you have Microsoft Defender for Cloud Apps, go to **Cloud Apps** > **OAuth apps** and filter for high-severity permissions and uncommon community use. If you have app governance turned on and use preview features, the same functions are on the **App governance** page.

### Which OAuth app permissions are suspicious?

Start with mail, contacts, mailbox settings, people, files and notes. Microsoft's Incident Response team says attackers use a combination of these six permission groups in 99% of consent phishing attacks.

| Permission | How to treat it |
|---|---|
| `User.Read`, `email`, `profile` | On Microsoft's lowest-risk list |
| `offline_access` | Low risk only when paired with other lowest-risk permissions |
| `Mail.*`, `Files.*`, `Contacts.*`, `MailboxSettings.*` | Check the publisher, the purpose and who approved it |
| `Directory.ReadWrite.All`, `RoleManagement.ReadWrite.Directory` | On Microsoft's highest-risk list: investigate immediately |

`offline_access` lets an app get refresh tokens and keep working when the user is away. It appears on all consent pages, so it isn't a warning sign by itself. See [least-privilege Graph permissions](https://www.m365.fm/community/u/mirko-p/blog/least-privilege-graph-permissions-how-to-choose/) to decide what an app needs.

## How do you remove an illicit consent grant?

Disable the app first, then remove its permissions and clean up the affected accounts. Microsoft says a password reset or MFA isn't effective remediation, because the malicious app is external to the organization. My recommended order:

1. **Disable the app.** In the Microsoft Entra admin center, go to **Entra ID** > **Enterprise apps** > **All applications**, open the app, select **Properties**, set **Enabled for users to sign-in?** to **No** and save. You need at least the Cloud Application Administrator role.
2. **Save the evidence.** Note the app ID, permissions, consent time and every user who approved it.
3. **Remove the grants.** Revoke organization-wide permissions on the app's **Admin consent** tab under **Permissions**. Grants on the **User consent** tab need Microsoft Graph or PowerShell.
4. **Revoke sessions.** Select **Revoke sessions** on each affected user's **Overview** page. Reset the password too if it may have been stolen.
5. **Check what the app touched.** Search the audit log for the affected users during that period, especially for new inbox rules, forwarding and file downloads.
6. **Report the app** to Microsoft Support.

Microsoft documents these commands for step 3. I haven't run them in a tenant. They remove **all** delegated permissions of the app, so check the object ID first:

```powershell
Connect-MgGraph -Scopes "Application.ReadWrite.All", "Directory.ReadWrite.All", "DelegatedPermissionGrant.ReadWrite.All", "AppRoleAssignment.ReadWrite.All"
$sp = Get-MgServicePrincipal -ServicePrincipalId "<object ID>"
$grants = Get-MgOauth2PermissionGrant -All | Where-Object { $_.ClientId -eq $sp.Id }
$grants | ForEach-Object { Remove-MgOauth2PermissionGrant -OAuth2PermissionGrantId $_.Id }
```

Application permissions are stored separately as app role assignments, so this block doesn't remove them. Microsoft points to `Remove-MgServicePrincipalAppRoleAssignment` for those.

### Why not just delete the app?

A deleted app can return when another user consents to it. A disabled app stays in the tenant, can't obtain new tokens and can't receive new consent. Access tokens already issued can still work until they expire, by default after 60 to 90 minutes.

## How do you prevent illicit consent grants in Entra ID?

Limit what users can approve and send every other request to a reviewer. The setting is under **Enterprise apps** > **Consent and permissions** > **User consent settings**.

| User consent setting | Effect | My recommendation |
|---|---|---|
| User consent disabled | Users can't grant new permissions; existing consent keeps working | High-risk tenants with quick reviewers |
| Verified publishers, selected permissions | Users approve only permissions you classify as low impact, for apps from verified publishers or registered in your tenant | Good default for most tenants |
| Let Microsoft manage your consent settings | Blocks user consent to many mail, file, site, calendar and chat permissions; the rules can change | Minimum baseline |

The Microsoft-managed setting is the default for new tenants. Check older tenants, because their setting may be more permissive. Then turn on the admin consent workflow under **Admin consent settings**, so blocked users can request a review.

Changing the setting doesn't remove old grants. Clean them up once, then [audit app permissions and admin consent policies](https://www.m365.fm/community/u/mirko-p/blog/audit-teams-app-permissions-and-admin-consent-policies/) regularly.

### Does Conditional Access stop a malicious app?

Don't rely on it. The video says a headless app tied to a random VM will fail if Exchange and SharePoint require compliant devices. However, Microsoft documents that Conditional Access for workload identities covers only single-tenant service principals registered in your tenant. Multitenant and third-party apps aren't covered when they sign in as themselves. These policies can also only block access, so they can't require a compliant device.

Consent settings remain the main control.

## Sources

- [Detect and remediate illicit consent grants](https://learn.microsoft.com/en-us/defender-office-365/detect-and-remediate-illicit-consent-grants)
- [App consent grant investigation](https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-app-consent)
- [Protect against consent phishing](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/protect-against-consent-phishing)
- [Configure how users consent to applications](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent)
- [Manage app consent policies](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-app-consent-policies)
- [Configure the admin consent workflow](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow)
- [Review permissions granted to enterprise applications](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-application-permissions)
- [Disable user sign-in for an application](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/disable-user-sign-in-portal)
- [Investigate risky OAuth apps](https://learn.microsoft.com/en-us/defender-cloud-apps/investigate-risky-oauth)
- [Scopes and permissions, including offline_access](https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc)
- [User and admin consent overview](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)
- [Refresh tokens in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens)
- [Access tokens in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens)
- [Conditional Access for workload identities](https://learn.microsoft.com/en-us/entra/identity/conditional-access/workload-identity)
- [Search the audit log](https://learn.microsoft.com/en-us/purview/audit-search)
