---
title: "Fix AADSTS240002: id_token Can't Be Used as jwt-bearer"
summary: "AADSTS240002 means an ID token was sent as the jwt-bearer assertion. Send an access token issued for your API in the On-Behalf-Of request."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [entra-id, app-registration]
keypoints:
  - "AADSTS240002 appears when an id_token is used as a urn:ietf:params:oauth:grant-type:jwt-bearer grant."
  - "In the On-Behalf-Of flow the assertion must be an access token whose audience is your middle-tier API."
  - "The client should request a scope of your API, not only openid and profile."
  - "Expose an API and add a scope on the API registration, then grant that permission to the client."
  - "ID tokens sign the user in. Access tokens call APIs."
faq:
  - q: "What does AADSTS240002 say?"
    a: "RequiredClaimIsMissing - The id_token can't be used as urn:ietf:params:oauth:grant-type:jwt-bearer grant."
  - q: "Which token should I send in the On-Behalf-Of flow?"
    a: "The access token that the client sent to your middle-tier API. Its aud claim must be the app that makes the On-Behalf-Of request."
  - q: "Can I use a Microsoft Graph access token as the assertion?"
    a: "No. A token meant for Microsoft Graph has a different audience, and your API can't redeem it."
  - q: "How does the client get a token for my API?"
    a: "Expose a scope on the API registration, add that permission to the client registration, and request the scope when the client gets a token."
---
If you get **AADSTS240002: RequiredClaimIsMissing - The id_token can't be used as `urn:ietf:params:oauth:grant-type:jwt-bearer` grant.**, your token request sent an **ID token** as the **assertion**. Send an **access token** issued for your own API instead. To get one, the client must request a scope of that API, not only sign-in scopes.

## Why it happens

The `jwt-bearer` grant is what the On-Behalf-Of (OBO) flow uses. A client calls your API, and your API exchanges the incoming token for a new token to call another service, such as Microsoft Graph.

The client can hold several tokens after sign-in. Only one of them works as the assertion:

| Token | Purpose | Use in OBO |
|---|---|---|
| ID token | Tells the client who the user is | Not accepted |
| Access token | Lets the client call an API | Required, if issued for your API |
| Refresh token | Gets new access tokens | Not the assertion |

## Fix it

### 1. Expose a scope on your API

1. In the Microsoft Entra admin center, open the app registration of your API.
2. Select **Expose an API**. If there is no **Application ID URI** yet, select **Add** next to it, keep the default `api://{clientId}` and select **Save**.
3. Select **Add a scope**.
4. Enter a scope name and the consent texts, set the state to **Enabled** and select **Add scope**.

### 2. Give the client permission

1. Open the client's app registration.
2. Select **API permissions** > **Add a permission** > **My APIs**.
3. Select your API, then **Delegated permissions**, check the scope and select **Add permissions**.

### 3. Request the right scope in the client

Ask for your API scope, for example `api://{api-client-id}/{scope-name}`. Take the **access_token** from the response and send it to your API in the `Authorization: Bearer` header.

### 4. Check the OBO request in your API

| Parameter | Value |
|---|---|
| `grant_type` | `urn:ietf:params:oauth:grant-type:jwt-bearer` |
| `assertion` | The access token your API received |
| `requested_token_use` | `on_behalf_of` |
| `scope` | The scopes of the downstream API |

The request also needs your API's client ID and its credential, a secret or a certificate.

## Check the token

Decode the token in a safe development environment and look at the **aud** claim. It must be your API, the same app that sends the OBO request. A token for Microsoft Graph or another API is rejected. Do not paste real tokens into websites you do not trust, because a valid token gives access.

In code, check which property you pass. In general experience, the bug is often one line that reads the ID token from the sign-in result instead of the access token.

## Example of the mistake

A web app signs the user in and receives both tokens. The code then passes the ID token to the API, and the API forwards it as the assertion. Entra ID answers with AADSTS240002. The fix is in two places: the web app must request the API scope and send the access token, and the API must use exactly that incoming token as the assertion. This example is an illustration.

## Other limits of the flow

- OBO works only for user sign-ins, not for app-only tokens.
- An API app with a custom signing key can't be the middle tier. This includes enterprise applications set up for single sign-on.
- A single-page app should send its access token to a confidential middle tier, which performs OBO.
- If you use `.default` for the downstream scope, do not mix it with other delegated scopes in the same request.
- Conditional Access on the downstream API can return an interaction error. Pass the challenge back to the client.

## If the token exchange still fails

**AADSTS65001 or a consent error.** The user or an administrator has not consented. See [fix AADSTS90094 admin consent required](https://www.m365.fm/community/u/mirko-p/blog/fix-aadsts90094-admin-consent-required/).

**AADSTS7000215.** Your API's secret is wrong. See [fix AADSTS7000215](https://www.m365.fm/community/u/mirko-p/blog/fix-aadsts7000215-invalid-client-secret-after-secret-expires/).

**Same error after the change.** Check for a cached token. Sign out, clear the token cache and sign in again.

**You use a connector or a platform that does the exchange.** Check which token it forwards. For Copilot Studio, see [On-Behalf-Of authentication for a custom connector](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-custom-connector-on-behalf-of-authentication-setup/).

## Common mistakes

- **Requesting Graph scopes in the client** and forwarding that token to your API.
- **Treating the ID token as proof of access** in your API.
- **Logging tokens** while you debug. Remove such logs.

## Sources

- [Microsoft Entra authentication and authorization error codes (Microsoft Learn)](https://learn.microsoft.com/entra/identity-platform/reference-error-codes)
- [OAuth 2.0 On-Behalf-Of flow (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-on-behalf-of-flow)
- [Configure an application to expose a web API (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-configure-app-expose-web-apis)
- [Security tokens (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity-platform/security-tokens)
- [Configure a client application to access a web API (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity-platform/quickstart-configure-app-access-web-apis)
