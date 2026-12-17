---
title: "What Is OAuth 2.0? How It Works With Microsoft Entra ID"
summary: "OAuth 2.0 is the authorization standard that lets an app use your data with a scoped, short-lived access token instead of your password, as in Entra ID."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [oauth-2-0, entra-id, access-token, authorization-code-flow, pkce, graph]
video: zmAQ8mUqjmw
video_title: "Why Apps Never Ask for Your Password Anymore: OAuth 2.0 Explained"
video_date: 2026-12-06
keypoints:
  - "OAuth 2.0 is an authorization standard: it lets an app access a protected resource with an access token instead of the user's password."
  - "Every OAuth exchange has four roles: resource owner, client, authorization server and resource server. In Microsoft 365 the authorization server is the Microsoft identity platform."
  - "OAuth 2.0 grants access but does not prove identity. OpenID Connect adds sign-in on top of it with an ID token."
  - "Microsoft recommends the authorization code flow with PKCE for single-page, web, desktop and mobile apps. PKCE is required for single-page apps."
  - "Microsoft recommends against the implicit flow and the ROPC password flow. ROPC is incompatible with multifactor authentication."
  - "Access tokens get a random default lifetime of 60 to 90 minutes. Refresh tokens last 90 days for most clients and 24 hours for single-page apps; this isn't configurable."
  - "Delegated permissions let an app act as the signed-in user. Application permissions work without a user and, in general, need administrator consent."
faq:
  - q: "Is OAuth 2.0 the same as single sign-on?"
    a: "No. Single sign-on is the user experience of signing in once and opening many apps. OAuth 2.0 is the authorization protocol that issues access tokens to apps. In Microsoft Entra ID, SSO for modern apps usually runs on OpenID Connect, which is built on OAuth 2.0."
  - q: "Should my app read the contents of an access token?"
    a: "No. Microsoft says client apps should treat access tokens as opaque strings and should not try to validate them. The token is meant for the API (the resource server), and its format can change. Use the ID token if the client needs to know who signed in."
  - q: "Does changing my password revoke OAuth tokens?"
    a: "Partly. According to Microsoft Learn, a password change by the user revokes password-based refresh tokens, but tokens from non-password sign-ins and confidential client tokens stay alive. My recommendation after a compromise: also revoke the user's sessions and review the app's consent instead of relying on the password change alone."
  - q: "What is the .default scope in Entra ID?"
    a: "The .default scope asks the Microsoft identity platform for all permissions already configured for the app on one resource, for example https://graph.microsoft.com/.default. The client credentials flow uses it: the scope must be the resource identifier suffixed with /.default, and the token covers the application permissions configured for that resource."
  - q: "Where do I find the OAuth endpoints for my tenant?"
    a: "In the Microsoft Entra admin center, open Entra ID, then App registrations, select your app and choose Endpoints. The authorization endpoint ends in /oauth2/v2.0/authorize and the token endpoint in /oauth2/v2.0/token, both under login.microsoftonline.com for the global cloud."
---

OAuth 2.0 is the authorization standard that lets an app access your data in another service without ever holding your password. The app sends you to a trusted authorization server, you approve specific permissions, and the app receives a scoped, short-lived access token. In Microsoft 365, that authorization server is the Microsoft identity platform behind Microsoft Entra ID.

That is how a scheduling tool can read your Outlook calendar through Microsoft Graph without seeing your password.

## What is OAuth 2.0 used for?

OAuth 2.0 is used to grant an app limited access to a protected resource, such as a mailbox, files or an API. The [Microsoft identity platform](https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols) implements OAuth 2.0 and OpenID Connect 1.0 for all apps that sign in with Entra ID.

An access token says what an app may do, not reliably who the user is. That job belongs to [OpenID Connect](https://www.m365.fm/community/u/mirko-p/blog/what-is-openid-connect-microsoft-entra-sign-in-explained/), which adds an ID token on top of OAuth 2.0. Using an access token as proof of identity is the classic OAuth mistake.

## What are the four roles in OAuth 2.0?

Every OAuth exchange involves four roles:

| Role | What it is | Microsoft 365 example |
|---|---|---|
| Resource owner | The user who owns the data and can grant or deny access | You, approving a consent screen |
| Client | The app requesting access to a protected resource | A scheduling app or a PowerShell script |
| Authorization server | Authenticates the user and issues tokens | Microsoft identity platform (Entra ID) |
| Resource server | Hosts the data and checks the token on every request | Microsoft Graph in front of Outlook, OneDrive, SharePoint, Teams |

Microsoft Entra ID was called Azure Active Directory until the rename announced on July 11, 2023.

## How does the OAuth 2.0 authorization code flow work?

The authorization code flow sends the user to the authorization server, returns a short-lived code to the app, and lets the app exchange that code for tokens. Microsoft recommends it for apps that sign users in. In Entra ID:

1. The app redirects the browser to `https://login.microsoftonline.com/<tenant>/oauth2/v2.0/authorize` with its client ID, requested scopes and redirect URI.
2. Entra ID signs the user in and shows the consent screen if the requested permissions have not been granted yet.
3. Entra ID sends the browser back to the redirect URI with an authorization code. Codes typically expire after about one minute.
4. The app posts the code to the `/oauth2/v2.0/token` endpoint and receives an access token, plus a refresh token if the `offline_access` scope was requested and an ID token if the `openid` scope was requested.
5. The app calls the API with the access token.

### What is PKCE and when is it required?

PKCE (Proof Key for Code Exchange) binds the code to the app that started the sign-in: the app sends a hashed one-time secret with the request and proves it knows the secret when it redeems the code. Microsoft recommends PKCE for all application types and requires it for single-page apps. Use the `S256` method.

The redirect URI must exactly match one registered on the app, which stops attackers from catching codes at an address of their choosing.

## Which OAuth 2.0 flow should you use?

Two questions decide: is a person signing in, and can the device show a browser?

| Scenario | Flow | Microsoft guidance |
|---|---|---|
| Web app, SPA, desktop or mobile app with a user | Authorization code flow with PKCE | Recommended; PKCE required for SPAs |
| Background service or daemon, no user | Client credentials flow | Uses application permissions and the `.default` scope |
| Input-constrained device such as a smart TV, IoT device or printer | Device code flow | User signs in on a second device |
| Legacy SPA | Implicit flow | Not recommended; silent token renewal fails without third-party cookies |
| App collects the user's password | Resource owner password credentials (ROPC) | Not recommended; incompatible with MFA |

In the client credentials flow, the app authenticates with a shared secret, a certificate or a federated credential. Prefer the last two over a long-lived secret. For workloads inside Azure, look at a [managed identity](https://www.m365.fm/entity/managed-identity/) first.

## How long do OAuth tokens last in Microsoft Entra ID?

By default, Entra ID gives an access token a random lifetime between 60 and 90 minutes, 75 on average. There are exceptions: in tenants without Conditional Access, clients such as Microsoft Teams and Microsoft 365 get a two-hour default, and with Continuous Access Evaluation, long-lived tokens last 20 to 28 hours. Refresh token lifetime is not configurable: 90 days for confidential and public clients and 24 hours for single-page apps.

- **Access tokens are opaque to the client.** Clients should not parse or validate them; the API does.
- **Refresh tokens are credentials.** They get new access tokens without a new sign-in. Each use returns a fresh refresh token, but the old one is not revoked, so delete it securely.
- **Password changes don't kill every token.** A user's own password change revokes password-based refresh tokens, but tokens from non-password sign-ins and confidential client tokens stay alive. To revoke all refresh tokens, an admin selects **Revoke sessions** on the user's Overview page in the Microsoft Entra admin center.

## What is the difference between delegated and application permissions?

Delegated permissions let an app act on behalf of the signed-in user, so it can never reach more than that user can. Application permissions (app roles) work with no user present and reach everything the permission covers across the tenant.

Microsoft's example: with delegated `Files.Read.All`, an app reads only the files the user can open. Granted as an application permission, it reads any file in the tenant through Microsoft Graph. So users can consent to many delegated permissions for their own data, while application permissions and many high-privilege delegated permissions need an administrator.

My rule of thumb: start with the narrowest delegated scope, and treat every application permission request as a change with an owner and a review date. The guide to [least-privilege Graph permissions](https://www.m365.fm/community/u/mirko-p/blog/least-privilege-graph-permissions-how-to-choose/) goes deeper on choosing scopes, and the [OAuth 2.0 entity page](https://www.m365.fm/entity/oauth-2-0/) collects related articles.

## What are the most common OAuth 2.0 mistakes?

Most OAuth problems are implementation shortcuts. The ones I check first:

- **Using OAuth as a login system.** Authenticate with OpenID Connect and the ID token, authorize with the access token.
- **Loose redirect URIs.** Register exact URIs and remove test addresses before production.
- **No PKCE on public clients.** Mobile and browser apps cannot keep a secret, so PKCE is their protection.
- **Old flows in new code.** Migrate implicit and ROPC apps to the authorization code flow.
- **Over-broad consent.** Users accept write scopes an app never needed. The consent screen lists every scope, so read it.

## Sources

- [Microsoft identity platform: OAuth 2.0 and OpenID Connect protocols](https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols)
- [Authorization code flow](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow)
- [Client credentials flow](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-client-creds-grant-flow)
- [Device authorization grant flow](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-device-code)
- [Implicit grant flow](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-implicit-grant-flow)
- [Resource owner password credentials (ROPC)](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth-ropc)
- [Access tokens](https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens)
- [Refresh tokens](https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens)
- [Overview of permissions and consent](https://learn.microsoft.com/en-us/entra/identity-platform/permissions-consent-overview)
- [New name for Azure Active Directory](https://learn.microsoft.com/en-us/entra/fundamentals/new-name)
