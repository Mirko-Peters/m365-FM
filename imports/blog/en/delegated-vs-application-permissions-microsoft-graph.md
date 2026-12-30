---
title: "Delegated vs Application Permissions in Microsoft Graph"
summary: "Delegated vs application permissions: delegated acts as a signed-in user, application runs without one, often tenant-wide. When to use each and how to limit it."
status: approved
publish: true
author: mirko-p
date: 2026-12-31
render: v2
topics: [microsoft-graph-permissions, app-registration, admin-consent, service-principal, least-privilege, mfa]
video: 4z0ekvw5XRo
video_title: "Stop Using Delegated Permissions for Microsoft 365 Automation"
video_date: 2026-12-29
keypoints:
  - "Delegated permissions let an app act for a signed-in user, and the app can never access anything that user couldn't access."
  - "Application permissions work without a user. Files.Read.All as an application permission can read any file in the organization."
  - "Among the built-in roles, only Privileged Role Administrator and Global Administrator can consent to Microsoft Graph application permissions."
  - "Sites.Selected, RBAC for Applications in Exchange Online and Teams resource-specific consent limit app-only access to chosen resources."
  - "Microsoft recommends a managed identity first, then federation, then a certificate, and advises against client secrets."
  - "Service principals and managed identities can't perform MFA and aren't affected by Microsoft's mandatory MFA enforcement."
  - "Posting a normal message to a Teams channel through Microsoft Graph requires a delegated permission. App-only is for migration."
faq:
  - q: "Can one app registration have both delegated and application permissions?"
    a: "Yes. An app can hold both types, and the sign-in flow decides which apply: a user sign-in uses the delegated permissions, the client credentials flow uses the application permissions. My recommendation: use separate app registrations for the interactive app and the background job, so that a leaked credential exposes less."
  - q: "Why do I get insufficient privileges although the permission is listed?"
    a: "Check three things: whether the permission type matches your sign-in flow (application permissions for client credentials, delegated for a user sign-in), whether an administrator granted consent, and whether the job requested a new token afterwards. With Selected scopes, also check that the app was assigned to the specific site, list or file."
  - q: "Can Conditional Access protect an app that uses application permissions?"
    a: "Partly. Conditional Access for workload identities covers single-tenant service principals registered in your tenant and can block access by location or risk. It requires Workload Identities Premium licenses to create or modify such policies, and it doesn't cover managed identities or multitenant apps."
  - q: "How do I see which permission type an app has?"
    a: "Open the app registration in the Microsoft Entra admin center and select API permissions. For apps registered elsewhere, check Permissions under Enterprise apps. Microsoft Graph stores delegated consent as an oAuth2PermissionGrant object and application consent as an appRoleAssignment object, so a script should check both."
---

Delegated vs application permissions comes down to who the app acts as. With delegated permissions, a Microsoft Graph app acts for a signed-in user and can't exceed that user's access. With application permissions, it acts as itself, without a user, and can reach all data the permission covers. Use application permissions for unattended jobs, then limit them.

## What is the difference between delegated and application permissions?

Delegated permissions need a user and stop at that user's rights. Application permissions, also called app roles or app-only permissions, need no user and by default have no such boundary.

| | Delegated permissions | Application permissions |
|---|---|---|
| Acts as | Signed-in user | The app itself |
| Sign-in flow | User sign-in | Client credentials flow |
| Reach of `Files.Read.All` | Files the user can already open | Any file in the organization |
| Who can consent | Users or admins, depending on permission and policy | Privileged Role Administrator, Global Administrator or a suitable custom role |
| Other name | Scopes | App roles |
| Stored as | `oAuth2PermissionGrant` | `appRoleAssignment` |
| Typical use | Web, mobile and single-page apps | Daemons and background services |

The same permission name can grant very different access. Check the type before approving a request.

## When should you use delegated or application permissions?

Use delegated permissions when a person is present, and application permissions when the job must run without one. The video's title says to stop using delegated permissions for automation. Microsoft's position is narrower: delegated is the recommended model whenever it meets the application's requirements, because application permissions are highly privileged.

| Scenario | My recommendation |
|---|---|
| A user opens an app and sees their own files | Delegated |
| Nightly upload to one SharePoint site | Application with `Sites.Selected` |
| Service that reads a few shared mailboxes | RBAC for Applications in Exchange Online |
| App that reads messages in one team | Teams resource-specific consent |
| Bulk reporting on all users | Application, read-only |
| Posting to a Teams channel through Graph | Delegated |

The last row corrects the video, which describes a pipeline that posts to a Teams channel without any user. In Microsoft Graph, sending a channel message requires the delegated permission `ChannelMessage.Send`. The application permission for that call, `Teamwork.Migrate.All`, is supported only for migration. The Teams RSC documentation also lists `ChannelMessage.Send.Group`, but the API reference doesn't.

To choose the exact permission, see [least privilege Graph permissions](https://www.m365.fm/community/u/mirko-p/blog/least-privilege-graph-permissions-how-to-choose/).

## Why do delegated permissions break unattended automation?

Delegated automation depends on a user account, its access rights and its refresh token. If one changes, the job can fail.

- **Tokens:** Refresh tokens last 90 days for most clients. An admin can revoke them at any time.
- **Password changes:** The video says a new password stops the workflow. That isn't always true. A user's own password change revokes password-based tokens of public clients, while confidential client tokens stay alive. An admin reset in the Microsoft 365 admin center revokes both.
- **People:** When the user loses access to a site, the app loses it too.

## Does mandatory MFA affect delegated service accounts?

Yes, in part. A user account used as a service account must sign in with MFA wherever Microsoft's mandatory enforcement applies. Managed identities and service principals aren't affected.

Phase 1 covers the Azure portal and the Microsoft Entra, Intune and Microsoft 365 admin centers. Phase 2 began rolling out on October 1, 2025. It covers create, update and delete operations, but not reads, in Azure CLI, Azure PowerShell, infrastructure-as-code tools and the Azure REST API. Tenants could postpone it until July 1, 2026. Microsoft Graph APIs generally aren't in scope, but your own Conditional Access policies can still require MFA.

Scripts that send a username and password use the ROPC flow, which is incompatible with [MFA](https://www.m365.fm/entity/mfa/). Conditional Access exclusions don't exempt an account from the mandatory enforcement. Microsoft recommends moving user-based service accounts to workload identities.

## What are the risks of application permissions?

The main risk is reach: whoever holds the app's credential can use everything the app was granted, across the tenant, with no MFA prompt.

The video calls an app with a defined set of permissions least privilege in action. That isn't enough. An app with `Sites.ReadWrite.All` as an application permission reaches far more than most users. App-only becomes least privilege only after you restrict it.

## How do you limit application permissions to specific resources?

Limit application permissions with the scoping model of each workload.

| Workload | Mechanism | What it limits |
|---|---|---|
| SharePoint and OneDrive | `Sites.Selected` and other Selected scopes | Sites, lists, items or files |
| Exchange Online | RBAC for Applications | Mailboxes in a management scope or administrative unit |
| Teams | Resource-specific consent (RSC) | The team, chat, meeting or user the app is installed for |

- **SharePoint:** Consent to a Selected scope alone gives no access. You must assign the app to the resource with a role such as `read` or `write`.
- **Exchange:** RBAC for Applications replaces Application Access Policies. Grants are additive, so an unscoped `Mail.Read` in Microsoft Entra ID cancels the restriction. Remove it. Changes can take 30 minutes to 2 hours. `Test-ServicePrincipalAuthorization` bypasses that cache but ignores Entra ID grants.
- **Teams:** RSC permissions are declared in the app manifest and granted at installation. Channel permissions don't automatically extend to private and shared channels.

## Which credential should an app-only job use?

Use a managed identity if the job runs on an Azure service that supports it. Microsoft's order of preference:

1. **Managed identity:** no credential for you to manage.
2. **Federated credential:** for platforms outside Azure that issue their own identity, such as GitHub Actions.
3. **Certificate:** preferably from a trusted certificate authority and stored in Azure Key Vault.
4. **Client secret:** Microsoft advises against it.

The video recommends a client secret in Key Vault with regular rotation. That beats a secret in code, but it ranks last here. If you still have secrets, limit their lifetime with application management policies, never share one between apps, and remove unused ones.

For the choice of identity, see [managed identity vs service principal](https://www.m365.fm/community/u/mirko-p/blog/managed-identity-vs-service-principal-when-to-use-which/).

## How do you set up an app with application permissions?

Register the app, add application permissions, get admin consent and request a token with the client credentials flow.

1. In the Microsoft Entra admin center, open **App registrations** and register the app.
2. Under **API permissions**, choose **Add a permission** > **Microsoft Graph** > **Application permissions**.
3. Have an administrator grant consent.
4. Add a certificate under **Certificates & secrets**.
5. Request a token with the scope `https://graph.microsoft.com/.default`.
6. Test one allowed and one forbidden resource (my addition).

For PowerShell, follow [Connect-MgGraph with a certificate](https://www.m365.fm/community/u/mirko-p/blog/connect-mggraph-with-a-certificate-for-unattended-automation/).

## Sources

- [Overview of Microsoft Graph permissions](https://learn.microsoft.com/en-us/graph/permissions-overview)
- [Grant tenant-wide admin consent](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent)
- [Get access without a user](https://learn.microsoft.com/en-us/graph/auth-v2-service)
- [Overview of Selected permissions](https://learn.microsoft.com/en-us/graph/permissions-selected-overview)
- [RBAC for Applications in Exchange Online](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac)
- [Resource-specific consent for Teams](https://learn.microsoft.com/en-us/microsoftteams/platform/graph-api/rsc/resource-specific-consent)
- [Send a chatMessage](https://learn.microsoft.com/en-us/graph/api/chatmessage-post?view=graph-rest-1.0)
- [Security best practices for app registration](https://learn.microsoft.com/en-us/entra/identity-platform/security-best-practices-for-app-registration)
- [Add credentials to an application](https://learn.microsoft.com/en-us/entra/identity-platform/how-to-add-credentials)
- [Mandatory multifactor authentication](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mandatory-multifactor-authentication)
- [Refresh tokens](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens)
- [Conditional Access for workload identities](https://learn.microsoft.com/en-us/entra/identity/conditional-access/workload-identity)
