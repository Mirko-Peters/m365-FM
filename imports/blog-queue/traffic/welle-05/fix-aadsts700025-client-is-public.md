---
title: "Fix AADSTS700025: Client Is Public, No Secret Allowed"
summary: "AADSTS700025: the app is treated as a public client but sent a client_secret or client_assertion. Remove it or fix the redirect URI platform."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [entra-id, app-registration]
keypoints:
  - "AADSTS700025 means a public client sent a client_secret or client_assertion."
  - "Desktop, mobile and single-page apps must not use a secret or certificate when redeeming an authorization code."
  - "Server web apps are confidential clients and belong on the Web redirect URI platform."
  - "Allow public client flows affects how requests without a redirect URI are classified."
  - "Never ship a client secret inside an app that users can inspect."
faq:
  - q: "What causes AADSTS700025?"
    a: "InvalidClientPublicClientWithCredential: the client is public, so neither client_assertion nor client_secret should be presented."
  - q: "How do I fix it in a desktop or mobile app?"
    a: "Remove client_secret and client_assertion from the token request and use a public client setup, such as PublicClientApplication in MSAL, with PKCE for the authorization code flow."
  - q: "My app is a server web app. Why does Entra call it public?"
    a: "Check the redirect URI platform. A redirect URI under Mobile and desktop applications classifies the app as public. A server web app should use the Web platform."
  - q: "Should I turn on Allow public client flows?"
    a: "Only for flows that need it, such as device code. It has security implications and will not help an app that sends a secret."
---
Entra ID returns **AADSTS700025: InvalidClientPublicClientWithCredential - Client is public so neither 'client_assertion' nor 'client_secret' should be presented.** when it treats your app as a public client, but the request contains a secret or signed assertion. For desktop, mobile and single-page apps, **remove client_secret and client_assertion**. For server apps, fix the registration so it counts as confidential.

## Public or confidential?

| Type | Examples | Can it keep a secret? |
|---|---|---|
| Public client | Desktop apps, mobile apps, browser apps | No |
| Confidential client | Server web apps, web APIs, service apps | Yes |

A public client runs where users or attackers can look inside, so it cannot protect a secret. One app registration can act as either type, depending on how you use it.

## Fix for desktop, mobile and browser apps

1. Find the token request in your code or tool.
2. Remove **client_secret**, **client_assertion** and **client_assertion_type**.
3. If you use a library, create a public client object, not a confidential one.
4. Use PKCE with the authorization code flow.

Microsoft says public clients, including native apps and single-page apps, must not use secrets or certificates when redeeming an authorization code.

For a single-page app, the redirect URI must have the type **spa**. Otherwise the token request can fail with a CORS error.

If you test with a tool such as an API client, clear the secret field as well. In general experience, these tools often send a saved secret without you noticing.

## Fix for server web apps and services

If your app runs on a server and should use a secret or certificate:

1. In the Microsoft Entra admin center, open **App registrations** and your app.
2. Select **Authentication**.
3. Check where the redirect URI in your request is registered. **Web** marks the app as confidential. **Mobile and desktop applications** marks it as public.
4. Register the URI under **Web** and remove it from the public platform, after checking that no other client uses it.
5. Make sure the request sends exactly that URI.

Some requests send no redirect URI. Then Entra ID uses the setting under **Authentication** > **Advanced settings** > **Allow public client flows**, named **Enable the following mobile and desktop flows**. **Yes** means public and **No** means confidential. If a server app with a secret hits this error on such a request, check that the setting is not turned on. This last step is a conclusion from how the setting works.

## When to allow public client flows

Turning on public client flows is meant for cases such as the device code flow, where the client is not expected to be confidential. It has security implications. It does not fix a public app that sends a secret.

A secret that was built into a desktop or mobile app should be treated as exposed. Check at once what else uses it, because deleting it stops those apps. If a server needs a secret, create a new one and put it only on the server. Then delete the exposed secret in **Certificates & secrets**. Never put the new secret into the desktop, mobile or browser app.

## One registration for two clients

If a web backend and a desktop tool share one registration, they need different redirect URI platforms and different code. A separate registration for each is often easier to understand and audit. This is general advice.

## Related errors and checks

**AADSTS7000218.** This is the opposite case: the request needs a secret or assertion and has none. The app is treated as confidential.

**AADSTS7000215.** The secret is invalid. See [fix AADSTS7000215 invalid client secret](https://www.m365.fm/community/u/mirko-p/blog/fix-aadsts7000215-invalid-client-secret-after-secret-expires/).

**AADSTS50011.** The redirect URI does not match after your change. See [fix AADSTS50011](https://www.m365.fm/community/u/mirko-p/blog/fix-aadsts50011-reply-url-does-not-match/).

**Nothing changed.** Check which client ID and configuration the running app really uses, and wait a few minutes after saving the registration.

## Common mistakes

- **Putting the secret in JavaScript** that runs in the browser.
- **Registering one redirect URI under the wrong platform** because it looked like a web address.
- **Changing several settings at once**, so you cannot tell what fixed it.

## Sources

- [Microsoft Entra authentication and authorization error codes (Microsoft Learn)](https://learn.microsoft.com/entra/identity-platform/reference-error-codes)
- [OAuth 2.0 authorization code flow (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow)
- [Public and confidential client apps (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity-platform/msal-client-applications)
- [Invalid client error AADSTS7000218 (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/entra/entra-id/app-integration/confidential-client-application-authentication-error-aadsts7000218)
