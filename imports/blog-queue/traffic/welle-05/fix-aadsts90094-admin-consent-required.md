---
title: "Fix AADSTS90094: Admin Consent Is Required"
summary: "AADSTS90094 AdminConsentRequired means an administrator must approve the app. Grant consent in Entra or set up the consent request workflow."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [entra-id, admin-consent]
keypoints:
  - "AADSTS90094 means administrator consent is required. A normal user cannot fix it alone."
  - "An admin can grant consent under Enterprise apps, Permissions, or under App registrations, API permissions."
  - "Review the requested permissions before granting, because consent applies to the whole tenant."
  - "Application permissions for Microsoft Graph need a Privileged Role Administrator or higher."
  - "The admin consent workflow lets users send an approval request to an administrator."
faq:
  - q: "Why do I see AADSTS90094?"
    a: "AdminConsentRequired: administrator consent is required. The app asks for access that a user is not allowed to approve."
  - q: "Who can grant admin consent?"
    a: "A Privileged Role Administrator can grant any permission. Cloud Application Administrator, AI Administrator and Application Administrator can grant all except Microsoft Graph application permissions."
  - q: "Is there a link to grant consent?"
    a: "Yes: https://login.microsoftonline.com/{tenant}/adminconsent?client_id={client-id}, opened by an administrator."
  - q: "What can a normal user do?"
    a: "Ask an administrator. If the admin consent workflow is enabled, you can send a request from the consent screen."
---
You see **AADSTS90094: AdminConsentRequired - Administrator consent is required.** when an app needs permissions that you are not allowed to approve. An administrator can grant consent: in the Microsoft Entra admin center, open **Enterprise apps**, select the app, then **Permissions** > **Grant admin consent**. Check the publisher and the permissions first.

## If you are a user

You cannot solve this by trying again. Send your IT department:

- The app name and, if shown, the application ID
- The exact error text and the time
- Why you need the app

If your organization turned on the admin consent workflow, the sign-in screen lets you send a request for approval.

## If you are an administrator

### Check before you approve

Consent for the whole tenant can give the publisher access to a lot of data, such as mailboxes, sites or full user impersonation. Check:

- Who publishes the app, and whether you expected the request
- Which permissions it asks for
- Whether all users really need it

**Do not grant consent** if you don't know who controls the app, don't understand a permission, or think the app asks for more than it needs. Ask the publisher first. An error message is not a reason to approve an app.

If a request looks suspicious, read how to [detect and remove an illicit consent grant](https://www.m365.fm/community/u/mirko-p/blog/illicit-consent-grant-detect-remove-prevent/).

### Grant consent from Enterprise apps

Use this for apps that already exist in your tenant.

1. Sign in to entra.microsoft.com as at least a Cloud Application Administrator.
2. Go to **Entra ID** > **Enterprise apps** > **All applications**.
3. Select the app.
4. Under **Security**, select **Permissions**.
5. Review the list, then select **Grant admin consent**.

### Grant consent from App registrations

Use this for apps your organization registered.

1. Go to **Entra ID** > **App registrations** > **All applications**.
2. Select the app, then **API permissions** under **Manage**.
3. Review the list, then select **Grant admin consent**.

### Use the consent URL

```
https://login.microsoftonline.com/{organization}/adminconsent?client_id={client-id}
```

Replace **{organization}** with your tenant ID or a verified domain, and **{client-id}** with the application ID. Build this link yourself. Do not approve from a consent link that someone sent you until you have checked the application ID, the publisher and the permissions.

## Which role you need

| Role | What it can consent to |
|---|---|
| Privileged Role Administrator | Any permission for any API |
| Cloud Application, AI or Application Administrator | Any permission except Microsoft Graph application permissions |
| Custom role with consent permission | Only what the role covers |

If the button is grayed out, your role is probably not high enough for one of the permissions.

## Effects of tenant-wide consent

- Granting tenant-wide consent may revoke permissions already granted tenant-wide for that app. Permissions that users granted themselves are not affected.
- After consent, all users can access the app by default. To limit it, turn on **assignment required** and assign users or groups.

## Set up the admin consent workflow

1. Sign in as a Global Administrator.
2. Go to **Entra ID** > **Enterprise apps** > **Consent and permissions** > **Admin consent settings**.
3. Set **Users can request admin consent to apps they are unable to consent to** to **Yes**.
4. Choose reviewers and the request expiry, then select **Save**.

It can take up to an hour to work. A reviewer can only approve if they also have the rights to grant consent. Being a reviewer does not add rights. For Microsoft Graph application permissions, Microsoft says only a Global Administrator can approve requests in this workflow.

## Verify the result

1. Open the app under **Enterprise apps** and check the list under **Permissions**.
2. Ask one affected user to sign out and sign in again.
3. Confirm that only the intended people can use the app.

Note who approved the app, why and when. A short record helps when you review app permissions later. These checks are general advice. For a wider review, see [audit Teams app permissions and admin consent](https://www.m365.fm/community/u/mirko-p/blog/audit-teams-app-permissions-and-admin-consent-policies/).

## If the consent error remains

**Still AADSTS90094 after consent.** Check that you consented in the tenant where the user signs in, for the same application ID. Sign out, then try again in a private browser window.

**A new permission was added.** The app owner may have added permissions since the last consent. Review and grant again.

**The app is from another organization.** For multitenant setup problems, see [fix AADSTS50194](https://www.m365.fm/community/u/mirko-p/blog/fix-aadsts50194-application-not-configured-as-multi-tenant/).

**The app is not found.** See [fix AADSTS700016](https://www.m365.fm/community/u/mirko-p/blog/fix-aadsts700016-application-not-found-in-the-directory-entra/).

## Common mistakes

- **Approving without reading the permissions.** This is how risky apps get access.
- **Making users Global Administrators** to get past the prompt. Grant consent for the app instead.
- **Turning on free user consent for everything** to reduce support requests. Use the request workflow.

## Sources

- [Microsoft Entra authentication and authorization error codes (Microsoft Learn)](https://learn.microsoft.com/entra/identity-platform/reference-error-codes)
- [Grant tenant-wide admin consent to an application (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent)
- [Manage consent to applications and evaluate consent requests (Microsoft Learn)](https://learn.microsoft.com/entra/identity/enterprise-apps/manage-consent-requests)
- [Configure the admin consent workflow (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow)
