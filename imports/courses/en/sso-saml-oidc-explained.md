# SEO metadata

| Field | Value |
|---|---|
| Meta title | SAML vs OpenID Connect: SSO in Microsoft Entra Explained (56 characters) |
| Meta description | How single sign-on works, how SAML and OpenID Connect differ, which one to pick in Microsoft Entra ID, and how to set up, test and keep each one running. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/sso-saml-oidc-explained/` |
| Main keyword | SAML vs OpenID Connect |
| Search intent | Informational with a decision: "How does SSO work, what is the real difference between SAML and OpenID Connect, and which one do I configure for this app in Entra ID?" Audience: identity admins, app owners, developers who integrate apps with Entra ID |
| Secondary keywords | single sign-on Entra ID, how SSO works, SAML SSO Entra, OIDC SSO Entra, SAML assertion, ID token, SAML signing certificate expiry, Reply URL ACS, Identifier Entity ID, password-based SSO, AADSTS50011 |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,261 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "SAML vs OpenID Connect single sign-on which to use Entra ID". Page one is Microsoft's own decision guide (several locales and the Azure China mirror), Microsoft's SSO overview and SAML protocol reference, and vendor articles from SSOJet, WorkOS and Clerk.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "SAML versus OpenID Connect: Choose the right SSO protocol" (June 22, 2026) | clear comparison table and decision summary | written for ISV developers; no admin setup, no certificates, no errors |
| learn.microsoft.com "What is single sign-on in Microsoft Entra ID?" (June 4, 2026) | all SSO options, four-step flow | no protocol detail, no operations |
| WorkOS, SSOJet, Clerk guides | good developer view of both protocols | vendor angle, little on Entra admin paths, certificate rollover or assignment |
| learn.microsoft.com "Single sign-on SAML protocol" | exact XML elements | a reference, not an explanation |

**Gaps this article fills:** No page combines "how SSO works", "SAML vs OpenID Connect" and "what an Entra admin actually configures and maintains". This article explains the flow in plain words, compares the two protocols from an admin's seat, gives setup paths for both in the Entra admin center, adds the certificate lifecycle that causes most SAML outages, and maps the typical AADSTS errors to the setting that causes them. OAuth 2.0 tokens, scopes and consent are the topic of [unit 11](https://www.m365.fm/learn/course/identity-access-professional/oauth-2-0-explained/) and are only touched here.

---

# SAML vs OpenID Connect: How Single Sign-On Works in Microsoft Entra ID

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** SAML 2.0 and OpenID Connect (OIDC) both let Microsoft Entra ID sign a user in once and vouch for them to many apps, so the apps never see the password. SAML is the older, XML-based standard that many enterprise SaaS apps use; OIDC is built on OAuth 2.0, uses JSON Web Tokens and fits modern web, mobile and single-page apps [1][2]. Microsoft says both are secure and fully supported; for new cloud apps it recommends OIDC, and SAML when an app, a customer or a compliance rule requires it [2]. As an admin, you usually configure whatever the app supports, and prefer OIDC when it supports both [3].

> **Key takeaways**
> - Single sign-on has two parties: the identity provider (Entra ID) and the app, called service provider in SAML and relying party in OIDC. They trust each other through keys and certificates set up in advance [1][5][9].
> - SAML sends a signed XML assertion through the browser. OIDC sends a signed ID token, a JWT, after the app redirects the user to the authorize endpoint [5][9].
> - In Entra ID, SAML is configured on an enterprise app (Identifier, Reply URL, claims, signing certificate); OIDC on an app registration (redirect URI, platform, credentials) or through a gallery app's consent [4][8].
> - The SAML signing certificate Entra creates is valid for three years by default, and Entra emails reminders 60, 30 and 7 days before it expires [7]. Expired certificates are a classic outage.
> - SSO for preintegrated enterprise apps is free in Entra ID, as of December 2026 [3].

> **About this unit:** This is unit 10 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed how to [troubleshoot sign-in errors](https://www.m365.fm/learn/course/identity-access-professional/entra-sign-in-troubleshooting/) in the logs. This unit explains the protocols behind app sign-ins. The next unit covers [OAuth 2.0 and consent](https://www.m365.fm/learn/course/identity-access-professional/oauth-2-0-explained/).

## How single sign-on works

Microsoft's definition is short: with SSO, "users sign in with one set of credentials. They can then open every assigned application without signing in again" [1]. When Entra ID is the identity provider, it "verifies each user and confirms their identity to the app. Apps no longer manage separate usernames and passwords" [1].

The first video in this unit, "Single Sign-On Explained: How SSO Works in Plain English", makes the key point well: SSO does not mean every app shares your password. The app never sees the password at all. It trusts a signed message from the identity provider. That is also the difference from a password manager, which still types a password into each app.

### The two parties

| Role | SAML name | OIDC name | In Microsoft 365 |
|---|---|---|---|
| The service that checks who you are | Identity provider (IdP) | OpenID provider | Microsoft Entra ID |
| The app you want to open | Service provider (SP) | Relying party (RP) or client | Salesforce, ServiceNow, your own web app |

Before the first sign-in, both sides agree on a few facts: the app's identifier, where to send the user back, and which key proves a message came from Entra ID. In SAML that key lives in a signing certificate [7]. In OIDC the app fetches Entra's public signing keys from a published endpoint [9].

### The flow in four steps

Microsoft describes the flow in four steps [1]:

1. **User requests access:** the user opens an app.
2. **Redirect to sign-in:** the app sends the user to Entra ID.
3. **Identity check:** Entra ID verifies the credentials and any MFA or Conditional Access requirements.
4. **Access granted:** Entra ID confirms the identity to the app, and the app lets the user in.

Why does the second app open without a prompt? Because Entra ID already has a session for the user in the browser. When the next app redirects the user, Entra ID sees the session and returns a new token without asking again. The video calls this the moment SSO "earns its name". The same session explains a common support case: clear the browser cookies and every app asks again.

Note that every app gets its own token. A token for one app is addressed to that app (the audience) and should be rejected by another one [10]. That is why one stolen token does not automatically open every door, and why app-side validation matters.

## The SSO options in Microsoft Entra ID

Federation is not the only choice. Microsoft lists these options [1][3]:

| Option | How it works | When to use it |
|---|---|---|
| OpenID Connect and OAuth | Entra issues JSON tokens to the app | The app supports it; first choice [3] |
| SAML | Entra posts a signed XML assertion to the app | Existing apps that don't use OIDC or OAuth [3] |
| Password-based | Entra stores the user's app password encrypted and replays it, also called password vaulting [3][13] | Apps with an HTML sign-in form and no federation, shared accounts |
| Linked | A tile in My Apps points to the app; no real SSO [1][3] | App uses another IdP, such as AD FS, during migration |
| Disabled | No integrated sign-in | Testing, or apps not ready [1] |
| Integrated Windows Authentication, header-based | Through Application Proxy for on-premises apps [3] | Legacy on-premises web apps |

This unit focuses on the two federation protocols. Password-based SSO is a bridge, not a goal: the app still has a password that can leak.

## SAML 2.0 explained

The second video, "SAML Simply Explained", introduces the standard. SAML stands for Security Assertion Markup Language. Microsoft calls it "a mature federation protocol based on XML" that "enterprises have used widely for over a decade" [2].

### What happens on the wire

In Entra ID, the app (service provider) uses an HTTP Redirect binding to send an `AuthnRequest` to Entra ID, and Entra ID uses an HTTP POST binding to post a `Response` back to the app [5]. The browser carries both messages. Important parts [5]:

- **Issuer** in the request must exactly match one of the app's identifiers in Entra ID. In the admin center this is the **Identifier (Entity ID)**.
- **AssertionConsumerServiceURL**, if sent, must match a configured reply URL. In the admin center this is the **Reply URL (Assertion Consumer Service URL)**.
- **ID** must not start with a number; Entra copies it into `InResponseTo` in the response.
- **NameIDPolicy** can ask for persistent, email, unspecified or transient name IDs; any other format causes an error.
- **ForceAuthn** forces a new sign-in even when a session exists; **IsPassive** asks for a silent sign-in.

The response contains an **assertion** with the user's `NameID`, attributes (claims) and validity window, signed by Entra ID [5]. By default, the token carries the user's username, the user principal name, in the name identifier claim, plus attributes such as email, first name and last name [6]. You can change the source of the `NameID`, add claims and apply transformations under **Attributes & Claims** [6].

Signed requests are optional. Entra ID "can be configured to enforce the requirement of signed authentication requests"; otherwise it protects the flow by only answering to registered reply URLs [5].

### SAML in plain words

The video compares SAML to a formal letter with official stamps and OIDC to a short text message. That is a fair picture. SAML carries rich user attributes in a format big enterprise apps have understood for years. The price is XML handling, certificate files and more manual setup [2].

## OpenID Connect explained

The third video, "OpenID Connect Explained: How Microsoft Sign-In Actually Works", starts with one sentence worth remembering: OAuth 2.0 decides what an app may do; OpenID Connect decides who you are. Microsoft puts it the same way: "OIDC signs users in, and OAuth 2.0 handles access" [2].

### The flow

1. The app finds Entra's endpoints in the **OpenID configuration document** at `/.well-known/openid-configuration`, for example `https://login.microsoftonline.com/common/v2.0/.well-known/openid-configuration` [9]. It lists the authorize, token, logout and key (JWKS) endpoints [9].
2. The app redirects the user to the `/authorize` endpoint with `scope=openid`, a `response_type` that includes `id_token` (or a code), a `nonce` and a `state` [9].
3. The user signs in on Microsoft's page, not the app's. MFA and Conditional Access happen here.
4. Entra returns the result to the app's redirect URI. For web apps Microsoft recommends `response_mode=form_post` [9].
5. The app validates the ID token and creates its own session.

The `state` value protects against cross-site request forgery, and the `nonce` comes back inside the ID token so the app can detect token replay [9]. The video calls both "receipt numbers that must match". That is a good image.

### The ID token

The ID token is a JSON Web Token. Microsoft is clear about its purpose: ID tokens "differ from access tokens, which serve as proof of authorization", and "you shouldn't use an ID token to call an API" [10]. By default an ID token is valid for one hour [10]. The app must validate the signature and claims such as the audience (`aud`, which must match the app's ID) and the issuer [10]. Access tokens, refresh tokens and scopes are the topic of [unit 11](https://www.m365.fm/learn/course/identity-access-professional/oauth-2-0-explained/).

### Modern flows only

Microsoft warns that the implicit grant "is not recommended for new applications due to security vulnerabilities, including token leakage in browser history" [8]; why the authorization code flow with PKCE replaces it is explained in [unit 11](https://www.m365.fm/learn/course/identity-access-professional/oauth-2-0-explained/). The admin check is simple: if an app asks you to tick **ID tokens (used for implicit and hybrid flows)** in its app registration, ask the vendor why. Without that setting, a request for `response_type=id_token` fails with AADSTS700054 [9][11].

## SAML vs OpenID Connect: the comparison

This table condenses Microsoft's comparison [2] and adds the admin view.

| Aspect | SAML 2.0 | OpenID Connect |
|---|---|---|
| Format | XML assertions | JSON Web Tokens |
| Built on | Its own standard | OAuth 2.0 |
| Best fit | Traditional enterprise web apps, rich attributes | New SaaS, mobile, single-page apps, APIs |
| Mobile and SPA support | "Challenging" | Native |
| Customer onboarding | More manual setup | Simpler, automated discovery |
| Where you configure it in Entra | Enterprise app > Single sign-on > SAML | App registration, or gallery app consent |
| Trust material | Signing certificate you download and upload | Public keys the app fetches from the JWKS endpoint |
| Typical maintenance | Certificate rollover every few years | Client secret or certificate rotation for confidential clients |
| API access in the same flow | No | Yes, with an OAuth access token |

### Which one should you choose?

Microsoft's decision summary [2]:

- **Choose OIDC** for new SaaS or cloud-native apps, single-page and mobile apps, and multitenant distribution.
- **Choose SAML** when enterprise customers require it, when legacy identity providers lack OIDC, when compliance or procurement rules mandate it, or when a working SAML integration already exists.
- **Support both** for mixed customer environments.
- "If unsure, default to OIDC for new SaaS development."

The admin's view is simpler. You rarely pick the protocol; the app does. Microsoft's planning guidance says to choose OpenID Connect and OAuth "if the application you're connecting to supports it", and SAML "whenever possible for existing applications that don't use OpenID Connect or OAuth" [3]. If a gallery app offers both, prefer OIDC unless the vendor's SAML integration offers features you need, such as attribute-based role mapping.

## Set up SAML SSO in Entra ID

**Roles:** Cloud Application Administrator, Application Administrator or owner of the service principal [4]. Use the least privileged one.

**Before you start:** SAML SSO can only be configured on single-tenant apps or gallery apps; on multitenant apps the SAML settings are greyed out [4]. Microsoft recommends testing in a nonproduction environment [4].

**Steps** [4]:

1. Sign in to the Microsoft Entra admin center and browse to **Entra ID > Enterprise apps > All applications**. Add the app from the gallery, or create a non-gallery app.
2. Open the app, select **Single sign-on**, then **SAML**.
3. For gallery apps, open the **configuration guide** link. It tells you the exact values the vendor expects.
4. In **Basic SAML Configuration**, enter the **Identifier (Entity ID)**, the **Reply URL (Assertion Consumer Service URL)** and, for SP-initiated sign-in, the **Sign on URL**. Save. SP-initiated means the user starts at the app, which sends an `AuthnRequest`; IdP-initiated means the user starts in My Apps and Entra posts the response without a request. Check which modes the vendor supports [4].
5. Review **Attributes & Claims**. Make sure the `NameID` source matches the user identifier the app knows, often email rather than UPN [6].
6. Under **SAML Certificates**, download the certificate (Raw, Base64 or federation metadata XML) and note the **Login URL** and **Microsoft Entra Identifier** [4][7].
7. In the app's admin settings, enter the login URL, Entra identifier and logout URL, and upload the certificate [4].
8. Assign users or groups to the enterprise app.
9. Select **Test** on the SSO page and sign in with an assigned, normal user [4].

### Assignment and the Global Administrator trap

With **Assignment required** set to **Yes**, users must be assigned before they can get a token for the app; with **No**, all users can sign in, including invited external users [12]. Assigned users also see the app in My Apps [12]. One trap: "Users with a Global Administrator role can sign in to applications, regardless of the assignment required settings" [12]. A test with an admin account proves little about what normal users will see.

## Set up OIDC SSO in Entra ID

**Gallery apps** come preconfigured for OIDC. You select **Sign up** for the app in the gallery, sign in, and on the consent screen select **Consent on behalf of your organization** and **Accept** [8]. The app is then added to your tenant. You can add only one instance of a gallery OIDC app [8]. Further configuration usually happens in the vendor's admin console.

**Custom (non-gallery) apps** need an app registration [8]:

1. Browse to **Entra ID > App registrations > New registration** as at least Cloud Application Administrator.
2. Choose the **Supported account types**: this organization only (single tenant), any organization (multitenant), or also personal Microsoft accounts.
3. Add the **Redirect URI** under the right platform: **Web** for server-side apps, **Single-page application** for browser apps (this sets up the authorization code flow with PKCE), or **Public client/native** for mobile and desktop.
4. For confidential web apps, add a credential under **Certificates & secrets**. Microsoft recommends certificates over client secrets for production [8].
5. Under **API permissions**, the delegated permissions `openid`, `profile` and `email` cover sign-in; Microsoft Graph `User.Read` is added by default [8].
6. Leave implicit grant settings off unless a legacy app needs them [8].

The account type choice is the one the OIDC video highlights: it decides whether only your organization, any organization or also consumers can sign in. Multitenant apps and their consent model come back in [unit 11](https://www.m365.fm/learn/course/identity-access-professional/oauth-2-0-explained/) and [unit 12 on Graph permissions](https://www.m365.fm/learn/course/identity-access-professional/microsoft-graph-permissions-security/).

## The SAML certificate lifecycle

Most SAML outages are not protocol problems. They are expired certificates. The facts, as of December 2026 [7]:

- When you configure SAML, Entra ID generates a self-signed certificate valid for **three years**.
- You can't change the date of a saved certificate. To use a shorter lifetime, create a new certificate, choose a date up to three years ahead, save, download it, upload it to the app and then select **Make certificate active**.
- Entra ID sends notification emails **60, 30 and 7 days** before expiry, from azure-noreply@microsoft.com. You can list up to five addresses; by default only the admin who added the app gets them. Use a distribution list.
- If notification addresses were set with Graph or PowerShell, open the SAML settings in the admin center and check them. Otherwise notification emails might not be sent.
- If an app doesn't validate the certificate's expiry, it may keep working with an expired certificate. But if an expired and a valid inactive certificate both exist, Entra ID automatically uses the valid one, and users of an app that still expects the old one face an outage.

The cleanest rollover needs an app that reads Entra's per-app federation metadata URL. Microsoft's recommended model: the app polls the metadata, adds a new certificate as secondary while it is still inactive, and promotes it once you activate it in Entra ID, with no downtime [7]. Ask vendors whether they support this before you buy.

Microsoft's planning guide adds the organizational side: name a certificate rollover owner and a closely watched distribution list for certificate notifications [3]. A shared calendar entry 90 days before each expiry costs nothing.

## Typical SSO errors and their cause

When an SSO sign-in fails, the error code points to the setting. Use the sign-in log method from [unit 9](https://www.m365.fm/learn/course/identity-access-professional/entra-sign-in-troubleshooting/) to find the event. Descriptions shortened from Microsoft's error reference [11].

| Code | Meaning | Usual cause in SSO setup |
|---|---|---|
| AADSTS50011 | Reply address missing or doesn't match | Reply URL (ACS) in Entra differs from what the app sends, often a trailing slash or http vs https |
| AADSTS700016 | Application not found in the tenant | Identifier (Entity ID) mismatch, or app not added to this tenant |
| AADSTS50105 | User not assigned to the app | **Assignment required** is on and the user or group isn't assigned |
| AADSTS75011 | Authentication method doesn't match the requested one | App sends a `RequestedAuthnContext` the user's sign-in can't satisfy |
| AADSTS76021 | App requires signed requests | Signed requests enforced, but the app sends unsigned ones |
| AADSTS75016 | Invalid NameIdPolicy | App asks for a name ID format Entra doesn't support |
| AADSTS7500529 | Invalid SAML ID | Request ID starts with a number |
| AADSTS50146 | App-specific signing key missing or expired | Custom signing key not configured or expired |
| AADSTS700054 | `id_token` response type not enabled | OIDC app uses implicit flow without the setting |
| AADSTS65001 | No consent | OIDC app needs user or admin consent (unit 11) |

## Worked example 1: SAML for an HR SaaS app

**Situation.** A 2,000-user company buys a cloud HR platform from the Entra gallery. The vendor supports SAML only. HR wants only employees, not guests, to sign in.

**Setup.**

1. A Cloud Application Administrator adds the gallery app and opens **Single sign-on > SAML**. The configuration guide gives the Identifier and Reply URL pattern with the company's subdomain [4].
2. The HR platform identifies users by work email. The admin changes the `NameID` source from user principal name to `user.mail` in **Attributes & Claims** [6]. Without this change, every user with a UPN that differs from the email address would fail with "user not found" in the app.
3. **Assignment required** is set to **Yes**, and the "All employees" dynamic group is assigned [12].
4. The certificate is downloaded as Base64, uploaded in the HR platform, and the notification list gets the identity team's distribution list [7].
5. The admin tests with a normal employee account, not with a Global Administrator [12].

**Result.** Rollout works on day one. Three years later the reminder at 60 days triggers a planned rollover in a maintenance window instead of a Monday outage.

## Worked example 2: OIDC for an internal web app

**Situation.** A development team builds an internal project portal on a modern web framework. They ask the identity team whether to use SAML "because the other apps do".

**Decision.** The portal is new, runs in the browser and will later call Microsoft Graph. Microsoft's guidance points to OIDC for new apps and single-page apps [2]. The team registers a single-tenant app, adds the redirect URI under **Single-page application** so the authorization code flow with PKCE is used, and requests `openid`, `profile` and `email` [8]. Implicit grant stays off [8].

**Checks before go-live.** The app validates the ID token's signature, audience and issuer [10]. It uses the ID token only to identify the user and an access token for Graph calls [10]. Conditional Access applies automatically, because the sign-in happens at Entra ID.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Choosing SAML for a new app "because we always did" | More setup, certificate upkeep, weak mobile support | Default to OIDC for new apps [2] |
| One person on the certificate notification list | Reminder lost when that admin leaves | Distribution list, up to five addresses [7] |
| Testing with a Global Administrator | Assignment errors appear only at rollout | Test with a normal, assigned user [12] |
| `NameID` left on UPN when the app uses email | Users "not found" in the app | Match the claim to the app's identifier [6] |
| Using the ID token to call APIs | Security hole once the app is live | Use access tokens for APIs [10] |
| Enabling implicit grant for convenience | Token leakage risk | Authorization code flow with PKCE [8] |
| Password-based SSO as the end state | App passwords still exist and can leak | Push the vendor for SAML or OIDC |

## Limits and licensing (as of December 2026)

- **Licensing:** "SSO for preintegrated enterprise applications is free" in Entra ID. Directory size and other features you deploy can require more licenses, and app licenses are separate [3].
- **SAML on multitenant apps** isn't configurable; only single-tenant or gallery apps [4].
- **One instance** of a gallery OIDC app per tenant [8].
- **Certificate lifetime** up to three years; reminders at 60, 30 and 7 days [7].
- **ID token lifetime** is one hour by default [10].

### Notes on the videos

The three videos are still accurate on the concepts. Two details need correction. The SSO video calls Entra ID the new name for "Active Directory"; the correct old name is Azure Active Directory, while Windows Server Active Directory still exists under its own name [14]. The OpenID Connect video dates the rename announcement to June 11, 2023; Microsoft announced it on July 11, 2023 [14].

## FAQ

### What is the difference between SAML and OpenID Connect?

Both provide single sign-on. SAML uses XML assertions and suits traditional enterprise web apps. OpenID Connect is built on OAuth 2.0, uses JSON Web Tokens and suits modern web, mobile and single-page apps [2].

### Is OpenID Connect more secure than SAML?

Microsoft says "both protocols are secure" and Entra ID fully supports each [2]. Security depends more on configuration: validating signatures and audience, avoiding implicit flow, and managing certificates and secrets [7][8][10].

### Should I use SAML or OIDC for a new app in Entra ID?

OIDC, unless a customer, legacy system or compliance rule requires SAML. Microsoft's guidance: "If unsure, default to OIDC for new SaaS development" [2].

### What is the difference between SP-initiated and IdP-initiated SAML SSO?

In SP-initiated sign-on the user opens the app, which sends a SAML request to Entra ID and receives the response. In IdP-initiated sign-on the user starts in My Apps and Entra ID sends the response directly. Many apps support both; set the **Sign on URL** for SP-initiated sign-in [4].

### How long is a SAML signing certificate valid in Entra ID?

Three years by default. You can choose a shorter date when you create a new certificate, and Entra emails reminders 60, 30 and 7 days before expiry [7].

### What causes AADSTS50011 in SAML SSO?

The reply URL the app sends doesn't match a Reply URL (Assertion Consumer Service URL) configured for the app in Entra ID [5][11]. Compare both values character by character.

### Do I need Entra ID P1 for single sign-on?

Not for preintegrated enterprise apps: SSO for them is free, as of December 2026 [3]. Features you combine with SSO, such as Conditional Access, need their own licenses.

## Conclusion and next steps

Single sign-on is one trust relationship per app. Entra ID checks the user once, then vouches for them with a signed SAML assertion or OIDC ID token. The protocol choice is usually made by the app: OIDC for new and modern apps, SAML for established enterprise software. Your daily work is configuration and upkeep: identifiers, reply URLs, claims, assignment and certificates.

Your next steps:

1. List all enterprise apps by SSO mode and find password-based and linked apps you could move to federation.
2. Export all SAML certificate expiry dates and add a distribution list to every app's notifications.
3. Turn on **Assignment required** for sensitive apps and test with normal users.
4. Agree with developers that new internal apps use OIDC with the authorization code flow.

Continue with [unit 11 on OAuth 2.0 and consent](https://www.m365.fm/learn/course/identity-access-professional/oauth-2-0-explained/), where access tokens and scopes take over from the ID token. If an SSO sign-in fails, go back to [unit 9 on sign-in troubleshooting](https://www.m365.fm/learn/course/identity-access-professional/entra-sign-in-troubleshooting/). Glossary entries on m365.fm: [single sign-on](https://www.m365.fm/entity/single-sign-on/), [SAML](https://www.m365.fm/entity/saml/), [OpenID Connect](https://www.m365.fm/entity/openid-connect/), [OAuth 2.0](https://www.m365.fm/entity/oauth-2-0/), [app registration](https://www.m365.fm/entity/app-registration/) and [Active Directory Federation Services](https://www.m365.fm/entity/active-directory-federation-services/). The full course is on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, identity, security and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages marked "via GitHub" were read from their source files in the MicrosoftDocs/entra-docs repository (main branch), which feed the Learn page at the URL given. "Last updated" dates as shown in the page metadata.

1. What is single sign-on in Microsoft Entra ID? (last updated June 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/what-is-single-sign-on (S, via GitHub)
2. SAML versus OpenID Connect: Choose the right SSO protocol (last updated June 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/saml-vs-oidc-decision-guide (S, via GitHub)
3. Plan a single sign-on deployment (last updated April 30, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/plan-sso-deployment (S, via GitHub)
4. Enable SAML single sign-on for an enterprise application (last updated July 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/add-application-portal-setup-sso (S, via GitHub)
5. Single sign-on SAML protocol (last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/single-sign-on-saml-protocol (S, via GitHub)
6. Customize SAML token claims (last updated May 14, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/saml-claims-customization (S, via GitHub)
7. Tutorial: Manage certificates for federated single sign-on (last updated April 30, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/tutorial-manage-certificates-for-federated-single-sign-on (S, via GitHub)
8. Configure OIDC SSO for gallery and custom applications (last updated July 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/add-application-portal-setup-oidc-sso (S, via GitHub)
9. OpenID Connect on the Microsoft identity platform (last updated June 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols-oidc (S, via GitHub)
10. ID tokens in the Microsoft identity platform (last updated May 14, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/id-tokens (S, via GitHub)
11. Microsoft Entra authentication and authorization error codes (last updated February 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/reference-error-codes (S, via GitHub)
12. Properties of an enterprise application (last updated October 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/application-properties (S, via GitHub)
13. Add password-based single sign-on to an application (last updated June 20, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-password-single-sign-on-non-gallery-applications (S, via GitHub)
14. New name for Azure Active Directory (last updated May 7, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/new-name (S, via GitHub)

Competitor pages seen in search results for the competitive analysis (not cited in the article): SSOJet "Azure AD SAML vs OIDC: Which Protocol Should Your SaaS Use?", WorkOS "OIDC vs SAML", Clerk "Microsoft Entra ID SAML integration for SaaS apps", Microsoft Learn "Understand the Microsoft SSO model".

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 10 "SSO with SAML and OpenID Connect". Videos: IKaBDaL_Vbk "Single Sign-On Explained: How SSO Works in Plain English" (13:54; German transcript read), qVL4Xg5LMgc "SAML Simply Explained" (13:57; no transcript and no English summary available, only the title was used), AYXKJKcdbnk "OpenID Connect Explained: How Microsoft Sign-In Actually Works" (14:30; German transcript read). No English summaries existed for the three videos.
- Video corrections in the text: "Active Directory" should be "Azure Active Directory" (IKaBDaL_Vbk); rename announcement date June 11, 2023 should be July 11, 2023 [14] (AYXKJKcdbnk). The video's one-hour ID token lifetime matches [10].
- Boundaries: access tokens, refresh tokens, scopes and consent are unit 11; Graph permissions unit 12; sign-in log method unit 9. Kept OAuth to one-line references.
- Our recommendations, not from a source: admin view of protocol choice for gallery apps offering both, the calendar entry 90 days before expiry, both worked examples (illustrative), the mistakes table, the trailing slash/http hint for AADSTS50011.
- Volatile: licensing statement [3], portal paths, decision guide wording [2]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcripts of IKaBDaL_Vbk and AYXKJKcdbnk, the title of qVL4Xg5LMgc and 14 sources opened today, all Microsoft Learn, read from MicrosoftDocs/entra-docs source files on raw.githubusercontent.com (learn.microsoft.com blocks curl). One web search for the competitive analysis.
- No pre-written source article existed for this course.
- Internal links: course page (3x), units 9, 11, 12 (slugs from `artikel-slugs.txt`); entities single-sign-on, saml, openid-connect, oauth-2-0, app-registration, active-directory-federation-services, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,139.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked against entra-docs source files: SSO definition and options, SAML vs OIDC decision guide quotes, plan-SSO quotes (free SSO for preintegrated apps, OIDC first, certificate rollover owner), SAML protocol details, SAML on multitenant apps greyed out, certificate lifecycle (three years, 60/30/7-day emails, five addresses, azure-noreply, Graph/PowerShell note, expired plus valid inactive certificate behavior), gallery OIDC one-instance limit, User.Read default, implicit grant warning, form_post, ID token one-hour lifetime, all ten AADSTS codes, rename announced July 11, 2023 (new-name page change log).
- No corrections needed. Video corrections in "Notes on the videos" confirmed.
- Word count (`wc -w`, H1 to end of conclusion): 4,139.

### Round B: critic/SEO/expert 2026-12-08

- Search intent "SAML vs OpenID Connect" answered in the short answer; meta title (56) and description (153), FAQ (7), course page and prev/next links (units 9 and 11) checked.
- Overlap with unit 11: replaced the FAQ "Is OAuth the same as OpenID Connect?" (answered in unit 11) with "SP-initiated vs IdP-initiated SAML SSO"; shortened the PKCE explanation in "Modern flows only" to the admin check and a link to unit 11.
- Expert additions: SP-initiated vs IdP-initiated sign-on in the SAML setup steps [4]; Microsoft's recommended zero-downtime rollover through the per-app federation metadata URL [7] (verified in the entra-docs source of the certificate tutorial today).
- Word count (`wc -w`, H1 to end of conclusion): 4,261. No exam codes, no certification names, no em dashes, no YouTube links.
