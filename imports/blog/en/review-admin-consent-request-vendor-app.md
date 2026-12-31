---
title: "Review an Admin Consent Request: Vendor App Checklist"
summary: "Review an admin consent request in Entra ID step by step: identify the publisher, rate each Graph permission, narrow app-only access, then approve or deny."
status: approved
publish: true
author: mirko-p
date: 2027-01-01
render: v2
topics: [admin-consent, microsoft-graph-permissions, entra-id, service-principal, least-privilege, app-registration]
video: x0904SnmDJI
video_title: "Microsoft Graph App-Only Permissions: The Consent Gap Explained"
video_date: 2026-12-31
keypoints:
  - "Granting Microsoft Graph application permissions requires at least the Privileged Role Administrator role. Cloud Application Administrator isn't enough."
  - "Denying an admin consent request lets users ask again. Blocking it creates a disabled service principal and stops future requests for that app."
  - "AppRoleAssignment.ReadWrite.All can grant itself any permission, so Microsoft rates it among the permissions that can take over a tenant."
  - "Sites.Selected, RBAC for Applications and Teams resource-specific consent can replace many tenant-wide application permissions."
  - "The credential of a multitenant vendor app sits with the vendor. As a customer, you can only limit the grants and disable the app in your tenant."
  - "Continuous access evaluation for workload identities doesn't cover multitenant or third-party SaaS apps."
faq:
  - q: "Can I approve an admin consent request with Microsoft Graph or PowerShell?"
    a: "Not the request itself. Microsoft Graph can read consent requests, but it can't approve or deny them. You can grant individual permissions to the app's service principal with PowerShell. Those grants take effect immediately and aren't subject to review or confirmation, so check the IDs first."
  - q: "Does admin consent give every user access to the vendor app?"
    a: "Yes, by default. Tenant-wide admin consent lets all users access the app unless you restrict it. Set the enterprise app to require user assignment and assign the right users or groups. This limits who can sign in, not what the app can reach with its application permissions."
  - q: "What happens when the vendor adds a permission later?"
    a: "The new permission isn't granted automatically. An administrator has to consent again if it requires admin consent. Treat this as a new review. Microsoft also warns that granting tenant-wide admin consent may revoke permissions already granted tenant-wide for that app, so record the old grants first."
  - q: "Is a verified publisher enough reason to approve the request?"
    a: "No. A verified badge confirms the organization, not the quality of the app. Microsoft also tells reviewers to understand every requested permission and to check that it matches the features they expect. If the app asks for more than it needs, don't grant consent and contact the publisher."
---

To review an admin consent request for a vendor app, confirm who publishes the app, separate delegated from application permissions, and match every permission to a feature you use. Approve only if each one is justified. If an application permission reaches the whole tenant, ask for a narrower option first. If you don't understand a permission, don't consent.

## How do you review an admin consent request step by step?

Check the app, the requester and the permissions, then approve, deny or block.

1. Sign in to the Microsoft Entra admin center as a designated reviewer with at least the Cloud Application Administrator role. To approve Microsoft Graph application permissions, you need at least [Privileged Role Administrator](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent) or a suitable custom role.
2. Go to **Entra ID** > **Enterprise apps** > **Admin consent requests** (under **Activity**) and open **My Pending**.
3. Select the app. Check **App details** and **Requested by**, which shows who wants it and why.
4. Select **Review permissions and consent**, check the publisher and copy the permissions.
5. Mark each permission's type ([delegated or application](https://www.m365.fm/community/u/mirko-p/blog/delegated-vs-application-permissions-microsoft-graph/)). Application permission descriptions generally end in "without a signed-in user", delegated ones in "on behalf of the signed-in user".
6. Note which feature needs each permission. Send gaps to the vendor.
7. Decide, and record the reason, the owner and a review date (my addition).

You can act only on requests created after you became a reviewer, and being a reviewer doesn't give you the role needed to approve. Microsoft Learn is inconsistent about that role: its [workflow page](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow) says only Global Administrators can approve Graph application permissions, so test it in your tenant.

To check the publisher, look for the blue *verified* badge in the consent prompt. It means [Microsoft has verified the organization](https://learn.microsoft.com/en-us/entra/identity-platform/publisher-verification-overview) behind the app, not the app's quality.

## Should you approve, narrow, deny or block the request?

Denying keeps the door open for a better request; blocking closes it.

| Decision | When to choose it | What happens in Entra ID |
|---|---|---|
| Approve | Publisher confirmed, every permission justified | Requesters are notified, and all users can access the app unless you require assignment |
| Narrow | The purpose is valid but the reach is too wide | No separate button: deny for now and wait for a smaller request |
| Deny | Answers are missing | Requesters see your justification and can ask again |
| Block | Untrusted or unwanted app | Requesters see your justification, a disabled service principal is created, and users can't request the app again |

## Which application permissions are risky in a vendor request?

The riskiest application permissions let an app change roles, permissions or credentials and so gain more access. The groups below follow [Microsoft's security guidance](https://learn.microsoft.com/en-us/security/saf/scenarios/minimize-damage/ai-enabled-attacks-secure-app-identities); the last column is my recommendation.

| Application permission | Why it matters | Microsoft's rating | My default answer |
|---|---|---|---|
| `RoleManagement.ReadWrite.Directory` | Can take over the tenant | Critical | Deny |
| `AppRoleAssignment.ReadWrite.All` | Can grant itself any permission | Critical | Deny |
| `Application.ReadWrite.All` | Can add credentials to any app and act as it | Critical | Deny |
| `Directory.ReadWrite.All` | Can take over the tenant | Critical | Deny, ask for a smaller permission |
| `Mail.*` | Reaches all mailboxes unless scoped | High | Narrow to named mailboxes |
| `Sites.*`, `Files.*` | Can reach data across the organization | High | Narrow to named sites |
| `User.ReadWrite.All` | Can update user properties across the tenant | High | Ask whether read access is enough |

Microsoft advises declining anything in the critical or high groups until it has had a security review.

## What can you offer instead of tenant-wide access?

Offer access to only the sites, mailboxes or teams the vendor needs.

| Vendor asks for | Narrower alternative | What you have to do |
|---|---|---|
| `Sites.ReadWrite.All` | `Sites.Selected` | Consent, then assign the app a role on each site (no access until then) |
| `Mail.Read` for all mailboxes | RBAC for Applications in Exchange Online | Assign a scoped role in Exchange and leave out the Entra ID grant |
| Tenant-wide access to Teams data | Resource-specific consent (RSC) | Install the app only in the teams or chats that need it |

- **RBAC for Applications** adds to Entra ID grants. If you also consent to an unscoped `Mail.Read`, the mailbox restriction has no effect.
- **RSC** permissions are declared by the vendor in the Teams app manifest and don't appear in the Microsoft Entra admin center.

The vendor's code must support the narrower model, so test with one site or mailbox first.

## What should you ask the vendor?

Ask for a reason per permission, the exact API calls and how the vendor protects its credential. A multitenant app's credential works in every tenant that consented, and you can't rotate it.

1. Which feature stops working without this permission, and which Graph calls does it make?
2. Does the feature need an application permission, or would a delegated one do?
3. Do you support `Sites.Selected`, RBAC for Applications or RSC?
4. Do you use a certificate, a federated credential or a client secret? How often is it rotated?
5. How do you tell customers about a stolen credential or a new permission?

## How do you check what the app can do after consent?

Check the grants on the app's [service principal](https://www.m365.fm/entity/service-principal/). In the Entra admin center, open the app under **Enterprise apps** and select **Permissions**.

The video says a token reflects every permission in the app registration. Microsoft Learn says it includes only the application permissions an admin consented to. A permission that is only configured grants nothing.

## How do you monitor and revoke a vendor app?

Alert on new permissions, set a review date and know the off switch.

- **Audit log:** Watch for **Add app role assignment to service principal** and **Consent to application**.
- **Retention:** By default, Microsoft Entra keeps audit and sign-in logs for 7 days (Free) or 30 days (P1 or P2).
- **Unused permissions:** App governance in Defender for Cloud Apps shows whether an app has Graph permissions it hasn't used in the last 90 days. Or [audit app permissions with PowerShell](https://www.m365.fm/community/u/mirko-p/blog/audit-overprivileged-graph-app-permissions-with-powershell/).
- **Remove one permission:** Open **Permissions** > **Admin consent**, select **...** and then **Revoke permission**.
- **Stop the app:** Under **Properties**, set **Enabled for users to sign-in?** to **No**. Despite the name, Microsoft says this prevents all tokens from being issued for the app in your tenant.

Don't expect an instant cutoff. Access tokens last 60 to 90 minutes by default, and continuous access evaluation for workload identities excludes multitenant apps. In an incident, I recommend disabling the app first, then removing its grants.

## Sources

- [Review admin consent requests](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/review-admin-consent-requests)
- [Configure the admin consent workflow](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow)
- [Consent requests in Microsoft Graph](https://learn.microsoft.com/en-us/graph/api/resources/consentrequests-overview?view=graph-rest-1.0)
- [Publisher verification](https://learn.microsoft.com/en-us/entra/identity-platform/publisher-verification-overview)
- [Manage consent and evaluate consent requests](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-consent-requests)
- [Grant tenant-wide admin consent](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent)
- [Secure app identities](https://learn.microsoft.com/en-us/security/saf/scenarios/minimize-damage/ai-enabled-attacks-secure-app-identities)
- [Overview of Microsoft Graph permissions](https://learn.microsoft.com/en-us/graph/permissions-overview)
- [Overview of Selected permissions](https://learn.microsoft.com/en-us/graph/permissions-selected-overview)
- [RBAC for Applications in Exchange Online](https://learn.microsoft.com/en-us/exchange/permissions-exo/application-rbac)
- [Resource-specific consent for Teams](https://learn.microsoft.com/en-us/microsoftteams/platform/graph-api/rsc/resource-specific-consent)
- [Get access without a user](https://learn.microsoft.com/en-us/graph/auth-v2-service)
- [Access tokens in the Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens)
- [Update an app's requested permissions](https://learn.microsoft.com/en-us/entra/identity-platform/howto-update-permissions?pivots=portal)
- [View activity logs of application permissions](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/app-perms-audit-logs)
- [Microsoft Entra audit activity reference](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-audit-activities)
- [View app details with app governance](https://learn.microsoft.com/en-us/defender-cloud-apps/app-governance-visibility-insights-view-apps)
- [Review permissions granted to enterprise applications](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-application-permissions)
- [Disable user sign-in for an application](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/disable-user-sign-in-portal)
- [Continuous access evaluation for workload identities](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation-workload)
- [Microsoft Entra data retention](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention)
