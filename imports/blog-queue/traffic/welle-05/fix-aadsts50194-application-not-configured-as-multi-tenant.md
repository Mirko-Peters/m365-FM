---
title: "Fix AADSTS50194: App Not Configured as Multitenant"
summary: "AADSTS50194 means a single-tenant app used the /common endpoint. Use your tenant-specific endpoint or make the app multitenant."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [entra-id, app-registration]
keypoints:
  - "AADSTS50194 appears when an app that is not multitenant calls the /common endpoint."
  - "For an app used by one organization, replace common with your tenant ID or domain in the authority URL."
  - "Make the app multitenant only if users from other organizations must sign in."
  - "A multitenant app needs a globally unique Application ID URI and must validate the token issuer."
  - "The code setting and Supported account types must match."
faq:
  - q: "What does AADSTS50194 mean?"
    a: "The application is not configured as a multitenant application, and the /common endpoint is not supported for such applications created after a certain date."
  - q: "What is the quickest fix?"
    a: "If only your organization uses the app, change the authority from login.microsoftonline.com/common to login.microsoftonline.com followed by your tenant ID."
  - q: "How do I make the app multitenant?"
    a: "In the Microsoft Entra admin center, open the app registration, go to Authentication, and under Supported account types select Accounts in any organizational directory."
  - q: "Can I use /organizations instead of /common?"
    a: "The organizations endpoint is for work and school accounts only. It is meant for multitenant apps, so a single-tenant app should use its own tenant endpoint."
---
The error **AADSTS50194: Application '{appId}'({appName}) isn't configured as a multitenant application. Usage of the /common endpoint isn't supported for such applications created after '{time}'. Use a tenant-specific endpoint or configure the application to be multitenant.** means your single-tenant app signed in through **/common**. Change the authority to **https://login.microsoftonline.com/{tenant-id}**. Make the app multitenant only if other organizations must use it.

## Choose the right fix

| Who should sign in | What to change |
|---|---|
| Only people in your organization | Use your tenant-specific endpoint |
| People from many organizations | Set the registration to multitenant |
| Many organizations and personal accounts | Choose an account type that includes personal accounts, and check the code matches |

For most internal tools, the first row applies. Do not make an app multitenant only to make an error disappear.

## Fix 1: use the tenant-specific endpoint

1. In the Microsoft Entra admin center, open **App registrations** and select your app.
2. Copy the **Directory (tenant) ID** from the overview page.
3. In your code or configuration, find the authority, issuer or endpoint URL that contains **common**.
4. Replace **common** with your tenant ID or a verified domain name.

```
https://login.microsoftonline.com/<tenant>/
```

For the v2.0 endpoints this gives, for example, `https://login.microsoftonline.com/<tenant>/oauth2/v2.0/authorize`. Change the token endpoint too.

In a configuration file, the setting may be named Authority, TenantId or issuer, depending on the library. This is general experience. Search the whole project and the deployment settings, including environment variables.

## Fix 2: make the app multitenant

Only do this if people from other organizations must sign in.

**Warning:** this opens the app to accounts outside your organization. First confirm who owns and publishes the app, review every entry under **API permissions**, remove what the app does not need, and get approval from the app owner. If you cannot confirm these points, use Fix 1.

1. Open the app registration and select **Authentication**.
2. Find **Supported account types**.
3. Select **Accounts in any organizational directory** and save.
   If you don't see this option, open **Manifest**, download a copy as a backup, and set **signInAudience** to **AzureADMultipleOrgs**.
4. Keep **common** in your code, or use **organizations** if you do not support personal accounts.

Before you do this, check these points from Microsoft:

- The **Application ID URI** must be globally unique across all tenants, for example `https://contoso.onmicrosoft.com/myapp`. Otherwise the change to multitenant fails.
- The app must validate the token issuer. Check the issuer claim against the tenant ID claim, and decide which tenants you accept.
- App-only permissions always need an administrator's consent, and some delegated permissions do too. Users in other tenants may then see a consent message.

Without a check on the tenant, any organization's users may be able to sign in to your app.

## Test the change

1. Restart the app so that it reads the new configuration.
2. Sign in with a private browser window, so that an old session does not hide the result.
3. Look at the sign-in address in the browser. It should now contain your tenant ID or domain, not common.

For a multitenant app, also test with a user from a second tenant. These test steps are general advice.

## How the endpoints differ

- **/{tenant}**: users of one organization.
- **/organizations**: work and school accounts from any organization.
- **/common**: work, school and personal Microsoft accounts.
- **/consumers**: personal accounts only.

The endpoint in code must match **Supported account types** in the registration. The effective audience is what both allow. For apps with external users, Microsoft advises caution with common and organizations.

## If it still fails

**The same error.** The running app may still use the old value. Restart it and check which configuration is deployed. Also check that the client ID belongs to the registration you changed.

**AADSTS700016.** The application was not found in the directory. Check the client ID and tenant ID with [fix AADSTS700016](https://www.m365.fm/community/u/mirko-p/blog/fix-aadsts700016-application-not-found-in-the-directory-entra/).

**AADSTS50011.** The redirect address does not match. See [fix AADSTS50011](https://www.m365.fm/community/u/mirko-p/blog/fix-aadsts50011-reply-url-does-not-match/).

**A consent prompt for other tenants.** An administrator there must approve the app. See [fix AADSTS90094 admin consent required](https://www.m365.fm/community/u/mirko-p/blog/fix-aadsts90094-admin-consent-required/).

**You do not own the app.** Send the exact error text, the app ID and the time to the vendor or the team that runs the app. Users cannot fix this themselves.

## Common mistakes

- **Copying sample code that uses common** into a single-tenant app.
- **Using the client ID where the tenant ID belongs.** Both are GUIDs, so check the labels.

## Sources

- [Microsoft Entra authentication and authorization error codes (Microsoft Learn)](https://learn.microsoft.com/entra/identity-platform/reference-error-codes)
- [Convert a single-tenant app to multitenant (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity-platform/howto-convert-app-to-be-multi-tenant)
- [Modify the accounts supported by an application (Microsoft Learn)](https://learn.microsoft.com/entra/identity-platform/howto-modify-supported-accounts)
- [Client application configuration (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity-platform/msal-client-application-configuration)
