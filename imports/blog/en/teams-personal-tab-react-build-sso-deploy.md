---
title: "Teams Personal Tab with React: Build, SSO and Deploy"
summary: "A Teams personal tab is your React web app in an iframe. Build it with Microsoft 365 Agents Toolkit, add TeamsJS and SSO, upload it and deploy to Azure."
status: approved
publish: true
author: mirko-p
date: 2026-12-21
render: v2
topics: [teams-personal-tabs, teams-toolkit, teams-app-manifest, react, node-js, entra-id]
video: zu11Kfsiq8E
video_title: "Full Stack Skills in Microsoft Teams   How React and Node Developers Build Personal Tabs with Teams"
video_date: 2026-12-09
keypoints:
  - "Teams loads the contentUrl from the app manifest, embeds the page in an iframe and renders it as a tab."
  - "Microsoft 365 Agents Toolkit is the new name of Teams Toolkit. Its command line tool is the Agents Toolkit CLI (atk)."
  - "A personal tab is declared in the staticTabs array of the app manifest with the scope personal."
  - "Tab pages must be served over HTTPS and must allow Teams and other Microsoft 365 hosts in the Content-Security-Policy frame-ancestors header."
  - "Sign-in pages don't render in iframes. Use Teams SSO with getAuthToken() or the authentication.authenticate() pop-up instead of a redirect."
  - "New app submissions and updates require TeamsJS v2.19.0 or later, and the page must call app.initialize()."
  - "The SSO token from getAuthToken() only covers email, profile, offline_access and OpenID. Microsoft Graph calls need the on-behalf-of flow on your server."
faq:
  - q: "Why doesn't my React tab show anything in Teams?"
    a: "Check three things. The page must be served over HTTPS, your Content-Security-Policy frame-ancestors header must allow the Teams and Microsoft 365 host domains, and your code must call app.initialize() from TeamsJS. Microsoft Learn states that the page isn't displayed without that call."
  - q: "Why is the Upload a custom app option missing in Teams?"
    a: "Your tenant doesn't allow you to upload custom apps. Microsoft Learn tells you to contact your Teams administrator. If you don't have a Teams developer account, it points to the Microsoft 365 Developer Program."
  - q: "Can I call Microsoft Graph with the Teams SSO token?"
    a: "Not directly. The token from getAuthToken() is valid only for email, profile, offline_access and OpenID. Send it to your backend, exchange it with the on-behalf-of flow and call Graph from the server. Microsoft says never to return the OBO token to the client."
  - q: "Does a Teams personal tab also work in Outlook and the Microsoft 365 app?"
    a: "It can. Since version 2.0.0, TeamsJS is refactored so that Teams apps can run in Outlook and the Microsoft 365 app as well. Support differs by host, so check capabilities at runtime with isSupported() instead of reading the host name."
  - q: "Do users have to consent to my tab's SSO?"
    a: "Only in a multitenant setup. If the user and the app are in the same tenant, no consent prompt appears. An admin can also grant consent for all users, and tenant consent policies may require admin approval."
---

A Teams personal tab is a web page that Teams loads for a single user, outside any chat or channel. For React and Node developers, it is the app you already have. Teams reads the `contentUrl` from the app manifest, embeds that page in an iframe and shows it as a tab. You add a manifest, the TeamsJS library and an iframe-safe sign-in. Your components, routes and state stay.

The short version, in five steps:

1. Create a Tab project with Microsoft 365 Agents Toolkit in VS Code.
2. Declare the tab in `staticTabs` with the scope `personal`.
3. Serve the page over HTTPS with `frame-ancestors` headers that allow Teams, and call `app.initialize()` from TeamsJS.
4. Replace redirect logins with Teams SSO (`getAuthToken()`) or the `authentication.authenticate()` pop-up.
5. Press F5 to debug locally, then run **Provision** and **Deploy** to host it in Azure.

Below are the details and the three things that break when a web app moves into the Teams frame. If you only want to add an existing app or a Wiki tab as a user, see [Microsoft Teams tabs, Wiki and apps](https://www.m365.fm/community/u/mirko-p/blog/microsoft-teams-tabs-wiki-and-apps-how-to-add-them/).

## What do you need to build a Teams personal tab with React?

You need Visual Studio Code, Node.js, Microsoft 365 Agents Toolkit, Teams, and a tenant where you can upload custom apps. Microsoft Learn also lists Edge (recommended) or Chrome. The Developer Portal for Teams, React Developer Tools and Graph Explorer are optional.

**Microsoft 365 Agents Toolkit** is the current name of the VS Code extension previously known as Teams Toolkit. Its command line tool is the Agents Toolkit CLI (npm package `@microsoft/m365agentstoolkit-cli`, command `atk`). Microsoft Learn recommends the latest version. Older gulp-based tutorials describe earlier tooling.

The usual blocker is upload permission. If **Upload a custom app** is missing, contact your Teams administrator. Without a Teams developer account, see the Microsoft 365 Developer Program.

## How do you create a personal tab with Microsoft 365 Agents Toolkit?

Open Agents Toolkit in the VS Code Activity Bar and select **Create a New Agent/App** > **Teams App** > **Other Teams Capabilities** > **Tab**. Then pick a folder and enter an app name.

The generated project is a React scaffold with `.tsx` files and a Vite build. Key folders:

- `appPackage`: templates for the app manifest
- `env`: environment files
- `infra`: templates for provisioning Azure resources
- `src`: your code, for example `src/Tab/App.tsx`
- `m365agents.yml` and `m365agents.local.yml`: the lifecycle steps the toolkit runs

Press **F5** to debug. The first run can take 3 to 5 minutes. When Teams opens, select **Add** and the tab appears in the app bar.

Declare the personal tab in the `staticTabs` array of the app manifest with the scope `personal`. Adapted from Microsoft Learn:

```json
{
  "entityId": "personalTab",
  "name": "Personal Tab",
  "contentUrl": "https://{{PUBLIC_HOSTNAME}}/personal.html",
  "websiteUrl": "https://{{PUBLIC_HOSTNAME}}",
  "scopes": ["personal"]
}
```

`contentUrl` is what Teams loads in the iframe. Since manifest version 1.7 you can reorder all tabs of a personal app, and `conversations` and `about` are reserved `entityId` values.

## Why does my React app not load in a Teams tab?

A web app breaks in Teams when it assumes it owns the browser window. Three areas cause most problems.

**1. Framing headers.** Tab pages must use HTTPS and allow framing. Microsoft Learn asks for `X-Frame-Options` and `Content-Security-Policy` `frame-ancestors` headers that include `*.cloud.microsoft`, `teams.microsoft.com` and `*.teams.microsoft.com`, plus the Microsoft 365 app and Outlook domains if the tab should run there. Self-signed intranet certificates aren't supported.

**2. Initialization.** Install `@microsoft/teams-js` and call `app.initialize()`. Without it, the page isn't displayed. New submissions and updates require TeamsJS v2.19.0 or later, and from 2.31.0 the library is fully tree-shakable.

**3. Sign-in and navigation.** Sign-in pages don't render in iframes, so a classic OAuth redirect to the login page fails. Use token- or cookie-based auth instead of redirects. For links to other domains, the Teams client checks the origin against the `validDomains` list in your manifest.

My rule of thumb: keep routing client-side (React Router stays) and treat every server-side redirect or full-page login as a bug to fix before testing in Teams.

## How does SSO work in a Teams personal tab?

Teams SSO gives your tab a token for the signed-in user without a login screen. The tab calls `getAuthToken()` from TeamsJS, and Teams returns a JWT that is both an access token and an ID token for your app. Teams caches it, so don't store it in client code.

The setup needs a Microsoft Entra app registration. Microsoft Learn describes the Application ID URI format as `api://fully-qualified-domain-name.com/{AppID}`, with lowercase domain names. You also expose a scope and preauthorize the Teams clients, for example `1fec8e78-bce4-4aaf-ab1b-5451cc387264` for Teams desktop and mobile and `5e3ce6c0-2b1f-4285-8d4b-75ee78787346` for Teams web. An Agents Toolkit SSO project registers the Entra app for you. You still check permissions, scope and trusted client applications.

Limits to know before you design auth:

- The SSO token covers only email, profile, offline_access and OpenID. For `User.Read`, `Mail.Read` or other Graph scopes, your Node backend exchanges the token with the on-behalf-of (OBO) flow. Microsoft says never to return the OBO token to the client.
- SSO supports OAuth 2.0 tokens only, not SAML.
- Multiple domains per app aren't supported.
- `getAuthToken()` fails for anonymous users.

Which sign-in method fits:

| Scenario | Method | Where the token ends up |
|---|---|---|
| Show the user's name, check tenant | `getAuthToken()` (Teams SSO) | Client, validated by your API |
| Call Microsoft Graph | SSO token + OBO on the server | Server only |
| Third-party identity provider | `authentication.authenticate()` pop-up | Client, after `notifySuccess()` |
| Simple user and tenant info for UI | `app.getContext()` | No token, context only |

For a third-party provider, `authentication.authenticate()` opens your start page in a pop-up. The start page and the redirect page must be on the same domain and listed in `validDomains`. Wait for `app.initialize()` before you show the login button, and set cookies to `SameSite=Lax`.

Use `app.getContext()` for display only (user ID, UPN, tenant ID, host name), never as proof of identity. Authorize on the server with a validated token.

## How do you deploy a Teams personal tab to Azure?

Agents Toolkit splits deployment into **Provision** and **Deploy**. Provision creates resources in Azure and Microsoft 365 but copies no code. Deploy copies your code to those resources. The front end goes to an Azure Storage account configured for static web hosting. A back end, if configured, uses services such as Azure App Service. To test the hosted version, select **Launch Remote (Edge)** and press F5.

Not sure whether a tab or an agent fits better? Read [Copilot Studio vs Agents Toolkit](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-vs-agents-toolkit/).

## Related

- [Teams personal tabs](https://www.m365.fm/entity/teams-personal-tabs/)
- [Teams app manifest](https://www.m365.fm/entity/teams-app-manifest/)
- [Teams Toolkit / Agents Toolkit](https://www.m365.fm/entity/teams-toolkit/)

## Sources

- [Build your basic tab app (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftteams/platform/get-started/build-basic-tab-app)
- [Create a personal tab (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/platform/tabs/how-to/create-personal-tab)
- [Prerequisites and requirements for tabs (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/platform/tabs/how-to/tab-requirements)
- [Microsoft 365 Agents Toolkit CLI (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftteams/platform/toolkit/microsoft-365-agents-toolkit-cli)
- [Teams JavaScript client library (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/platform/tabs/how-to/using-teams-client-library)
- [Enable SSO for tab app (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/platform/tabs/how-to/authentication/tab-sso-overview)
- [Register your tab app in Microsoft Entra ID (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/platform/tabs/how-to/authentication/tab-sso-register-aad)
- [Third-party OAuth authentication in tabs (Microsoft Learn)](https://learn.microsoft.com/microsoftteams/platform/tabs/how-to/authentication/auth-flow-tab)
