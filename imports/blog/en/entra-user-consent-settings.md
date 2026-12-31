---
title: "Entra User Consent Settings: How to Restrict App Consent"
summary: "Entra user consent settings control which apps users can approve. Restrict them to verified publishers and low-impact permissions, or block consent entirely."
status: approved
publish: true
author: mirko-p
date: 2027-01-01
render: v2
topics: [admin-consent, entra-id, publisher-verification, oauth-2-0, microsoft-graph-permissions, least-privilege]
video: 9blosTa-ynI
video_title: "Why MFA Fails: Stopping OAuth Consent & Illicit Grants"
video_date: 2026-12-31
keypoints:
  - "Changing user consent settings in the Microsoft Entra admin center requires the Global Administrator role."
  - "The option Let Microsoft manage your consent settings is the default for new tenants, and Microsoft can change its rules."
  - "Microsoft's managed policy was extended in 2025 and again in mid-2026, when eight contacts, people and tasks permissions were added."
  - "The verified publisher option also allows apps registered in your own tenant, and only for permissions you classify as low impact."
  - "Only delegated permissions that don't require admin consent can be classified as low impact."
  - "New user consent settings affect only future consent. Existing grants stay in place until you revoke them."
faq:
  - q: "Can I apply different user consent settings to different groups?"
    a: "The setting in the Entra admin center applies to all users. Microsoft documents a different route for exceptions: create a custom app consent policy, attach it to a custom directory role and assign that role to selected users. Built-in consent policies can't be edited."
  - q: "Why do users still see Need admin approval when user consent is allowed?"
    a: "Common causes are a permission that always needs admin consent, a permission outside your policy, an app flagged as risky, or an app that requires user assignment. For apps with required assignment, an administrator must consent even if your user consent policy would allow it."
  - q: "Can users still connect Apple Mail or Thunderbird under the Microsoft-managed policy?"
    a: "Yes, if the separate mail client policy is on. It lets users consent to mail permissions for named apps, including Apple Mail, Thunderbird, Spark Email and eM Client. Microsoft Learn describes it as enabled by default, and Microsoft updates its conditions automatically."
  - q: "Does a verified publisher badge mean Microsoft has checked the app's security?"
    a: "No. The badge means Microsoft verified the organization that publishes the app. Microsoft says it doesn't indicate certifications, compliance with industry standards or best practices. Treat it as one criterion and still review the requested permissions."
---

Entra user consent settings control which apps users can approve on their own. To restrict them, open **Enterprise apps** > **Consent and permissions** > **User consent settings** in the Microsoft Entra admin center. Then disable user consent, or allow it only for verified publishers and low-impact permissions. The change affects future consent, not existing grants.

## Which Entra user consent settings can you choose?

You can block user consent, limit it to selected permissions, let Microsoft manage the rules, or allow everything that doesn't need an administrator. User consent means that a person grants an app delegated permissions to data that person can access.

| Setting | What users can approve | Recommendation |
|---|---|---|
| Do not allow user consent | Nothing new | Sensitive tenants with reviewers who respond quickly |
| Allow user consent for apps from verified publishers, for selected permissions | Permissions you classify as low impact, for apps from verified publishers or registered in your tenant | Best fit for most tenants |
| Let Microsoft manage your consent settings | User-consentable delegated permissions, except those on Microsoft's exclusion list | Acceptable starting point |
| Allow user consent for apps | Any permission that doesn't require admin consent, for any app | Avoid |

The video calls blocking all user consent the gold standard. Microsoft's own recommendation is less strict: allow user consent only for apps from a [verified publisher](https://www.m365.fm/entity/publisher-verification/).

## What is the Microsoft-managed consent policy?

The Microsoft-managed consent policy is a built-in set of rules that Microsoft updates for you. It is the default for new tenants, and its policy ID is `microsoft-user-default-recommended`.

It works as an exclusion list: users can approve any user-consentable delegated permission that isn't on it. The list has grown in steps:

| Rollout | Now needs an administrator |
|---|---|
| Mid-July to August 2025 | Access to files and sites, such as `Files.Read.All` and `Sites.Read.All` |
| Late October to late November 2025 | Exchange and Teams data, such as `Mail.Read`, `Chat.Read` and `OnlineMeetings.Read` |
| Early June to early July 2026 | `Contacts.ReadWrite`, `People.Read`, `Tasks.Read` and five related permissions |

Microsoft announced these windows in the message center. Tenants with their own consent policy weren't affected, so they can still be more permissive.

Microsoft's managed consent policy doesn't cover every sensitive permission. As of December 2026, `Mail.Send`, `Files.ReadWrite` and `Contacts.Read` aren't on the list. An allow list of low-impact permissions is safer.

## How do you restrict user consent to apps in Entra ID?

Turn on the admin consent workflow first, so blocked users can request approval. Then classify permissions before you change the consent setting. With an empty low-impact list, users can't approve anything.

1. Sign in to the Microsoft Entra admin center as a Global Administrator. For classifying permissions alone, Cloud Application Administrator is enough.
2. Go to **Entra ID** > **Enterprise apps** > **Consent and permissions** > **Permission classifications**.
3. On the tab for low impact, select **Add permissions**, choose the API and select the delegated permissions.
4. Open **User consent settings**.
5. Under **User consent for applications**, choose **Allow user consent for apps from verified publishers, for selected permissions**, or **Do not allow user consent** to block it. Select **Save**.
6. Test with a normal user account and two apps: one allowed, one blocked.

To change the consent setting with Microsoft Graph or PowerShell, the Privileged Role Administrator role is enough.

### How do you check or change the setting with PowerShell?

I derived this script from Microsoft's documentation and haven't run it in a tenant:

```powershell
Connect-MgGraph -Scopes "Policy.ReadWrite.Authorization"

# Check the current setting
$current = (Get-MgPolicyAuthorizationPolicy).DefaultUserRolePermissions.PermissionGrantPoliciesAssigned
$current

# Allow verified publishers and low-impact permissions only
$keep = @($current | Where-Object { $_ -like "managePermissionGrantsForOwnedResource.*" })
$body = @{
    defaultUserRolePermissions = @{
        permissionGrantPoliciesAssigned = @("managePermissionGrantsForSelf.microsoft-user-default-low") + $keep
    }
}
Update-MgPolicyAuthorizationPolicy -BodyParameter $body
```

Entries that start with `managePermissionGrantsForSelf.` govern user consent, and the script replaces all of them. It keeps the `managePermissionGrantsForOwnedResource.` entries, which cover consent for resources that users own. To block user consent, leave out the `managePermissionGrantsForSelf` entry.

## Which permissions should you classify as low impact?

Start with `openid`, `profile`, `email` and `offline_access`. Microsoft lists these four as the minimum for basic sign-in. My recommendation is to add `User.Read` and nothing else at first.

The video says to exclude `offline_access` from user consent. It lets an app keep its access when the user is away, but Microsoft counts it among the basic sign-in permissions. The larger risk is what it's combined with, so keep mail, file, chat and calendar permissions off the list.

Two limits apply:

- Only delegated permissions that don't require admin consent can be classified. Application permissions never qualify.
- The Medium and High classifications are in preview. The built-in verified publisher option uses only Low.

For everything beyond sign-in, see [how to choose least privilege Graph permissions](https://www.m365.fm/community/u/mirko-p/blog/least-privilege-graph-permissions-how-to-choose/).

## Why restrict user consent if you already use MFA?

MFA checks who signs in, not which app the user then authorizes. In consent phishing, the real user signs in and approves a malicious app. Microsoft says that resetting passwords or requiring MFA isn't effective against this type of attack. You have to remove the grant itself.

## What happens after you restrict user consent?

Users keep the apps they already approved, and new requests outside the policy are blocked. A blocked user typically sees **Need admin approval** or error AADSTS90094.

- **Existing grants:** They stay valid. To find and revoke suspicious ones, follow [how to detect and remove an illicit consent grant](https://www.m365.fm/community/u/mirko-p/blog/illicit-consent-grant-detect-remove-prevent/).
- **New requests:** Users can request approval only if the [admin consent](https://www.m365.fm/entity/admin-consent/) workflow is on. You find it under **Admin consent settings**. It can take up to an hour to become active.
- **Risky requests:** If you still allow user consent, risk-based step-up consent is on by default and requires admin approval for risky requests. One example is a newly registered multitenant app without a verified publisher that asks for more than basic permissions.
- **Reviewers:** Naming someone as a reviewer isn't enough. They also need a role that can grant admin consent.

The video tells you to require an expiry date for approvals. The workflow's expiry setting covers only how long a *request* stays open.

## What is the best order for tightening user consent?

Prepare the approval path, restrict consent, then clean up:

1. Record the current setting and export existing grants.
2. Turn on the admin consent workflow with at least two reviewers.
3. Classify the low-impact permissions, then switch the consent setting.
4. [Audit app permissions with PowerShell](https://www.m365.fm/community/u/mirko-p/blog/audit-overprivileged-graph-app-permissions-with-powershell/) and remove what nobody needs.
5. Review the low-impact list and approved apps every quarter.

My rule of thumb: if users keep requesting the same harmless app, grant admin consent for that app instead of widening the policy.

## Sources

- [Configure how users consent to applications](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent)
- [Manage app consent policies](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-app-consent-policies)
- [Configure permission classifications](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-permission-classifications)
- [User and admin consent overview](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview)
- [Configure risk-based step-up consent](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-risk-based-step-up-consent)
- [Publisher verification overview](https://learn.microsoft.com/en-us/entra/identity-platform/publisher-verification-overview)
- [Configure the admin consent workflow](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow)
- [Update authorizationPolicy (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/authorizationpolicy-update)
- [Detect and remediate illicit consent grants](https://learn.microsoft.com/en-us/defender-office-365/detect-and-remediate-illicit-consent-grants)
- [Troubleshoot consent issues](https://learn.microsoft.com/en-us/troubleshoot/entra/entra-id/app-integration/troubleshoot-consent-issues)
- [Message center MC1097272: files and sites (archive copy)](https://mc.merill.net/message/MC1097272)
- [Message center MC1163922: Exchange and Teams (archive copy)](https://mc.merill.net/message/MC1163922)
- [Message center MC1304287: contacts, people and tasks (archive copy)](https://mc.merill.net/message/MC1304287)
