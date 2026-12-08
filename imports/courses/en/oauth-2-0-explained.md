# SEO metadata

| Field | Value |
|---|---|
| Meta title | OAuth 2.0 Explained: Flows, Tokens and Consent in Entra (55 characters) |
| Meta description | How OAuth 2.0 works in Microsoft Entra ID: roles, auth code flow with PKCE, tokens, scopes, user and admin consent, and how to stop illicit consent grants. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/oauth-2-0-explained/` |
| Main keyword | OAuth 2.0 explained |
| Search intent | Informational with an admin follow-up: "How does OAuth 2.0 actually work, why do apps never need my password, and how do I control what users consent to in Microsoft Entra ID?" Audience: identity admins, security engineers and Microsoft 365 admins who approve or review app access |
| Secondary keywords | OAuth 2.0 authorization code flow, PKCE, access token vs refresh token, OAuth scopes, Microsoft Entra user consent settings, admin consent workflow, illicit consent grant, device code flow, client credentials flow, OAuth 2.1 |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,560 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "OAuth 2.0 explained" and "OAuth 2.0 explained consent Microsoft Entra". Page one for the generic term is vendor explainers (Auth0, Curity, Duende, LoginRadius, WorkOS, Connect2id), book chapters and news sites. For the Entra variant, page one is almost only Microsoft Learn (permissions and consent overview, user and admin consent overview, consent experience, consent types for developers).

| Page | Strengths | Gaps |
|---|---|---|
| Auth0, Curity, Duende and similar "what is OAuth 2.0" pages | clear protocol roles and flow diagrams, written for developers | no tenant admin view, no consent settings, nothing on Microsoft Entra defaults or attacks against consent |
| Microsoft Learn "Overview of permissions and consent" and "User and admin consent" | official definitions, delegated vs application access | split across a dozen pages, developer and admin views separated, no end-to-end story, no decision checklist |
| News and book chapters | history and context | dated, no current guidance such as RFC 9700 or Microsoft-managed consent |

**Gaps this article fills:** No single page explains the protocol and then shows an admin what it means in their tenant. This article walks through the authorization code flow with PKCE in plain language, maps the four OAuth roles to Microsoft 365, compares flows with a "use or avoid" verdict, explains token lifetimes as documented by Microsoft, and then covers consent end to end: the Microsoft-managed default, permission classifications, the admin consent workflow, a checklist for evaluating requests, and how to detect and clean up illicit consent grants. Graph permission design and privilege creep are left to the next unit.

---

# OAuth 2.0 Explained: Flows, Tokens and Consent in Microsoft Entra ID

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** OAuth 2.0 is the standard that lets an app access your data in another service without ever seeing your password. You sign in at a trusted authorization server, in Microsoft 365 that is Microsoft Entra ID, approve a specific set of permissions called scopes, and the app receives a short-lived access token instead of your credentials [1][10]. OAuth grants access; it does not prove who you are. Sign-in is the job of OpenID Connect, which sits on top of OAuth [1]. For admins, the critical control point is consent: who may approve which permissions for which apps.

> **Key takeaways**
> - Four roles take part in every OAuth exchange: the resource owner (you), the client (the app), the authorization server (Microsoft Entra ID) and the resource server (for example Microsoft Graph) [1].
> - Use the authorization code flow with PKCE for anything with a signed-in user. Microsoft now recommends PKCE for all app types, and RFC 9700 says public clients must use it [2][20].
> - Avoid the implicit flow and the password (ROPC) flow. Microsoft recommends against both, and RFC 9700 says the password grant "MUST NOT be used" [5][6][20].
> - Access tokens from Entra ID live 60 to 90 minutes by default; refresh tokens live 90 days in most cases and 24 hours for single-page apps [7][8].
> - New tenants default to a Microsoft-managed user consent policy that blocks user consent for broad file, site, mail, calendar and chat scopes, as of December 2026 [13].
> - Illicit consent grants survive password resets and MFA. You fix them by revoking the grant, not the password [19].

> **About this unit:** This is unit 11 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit explained [SSO with SAML and OpenID Connect](https://www.m365.fm/learn/course/identity-access-professional/sso-saml-oidc-explained/). This unit covers the OAuth 2.0 layer underneath: flows, tokens, scopes and consent. The next unit goes deeper into [Microsoft Graph permissions and privilege creep](https://www.m365.fm/learn/course/identity-access-professional/microsoft-graph-permissions-security/).

## What OAuth 2.0 is, and what it is not

Before OAuth, an app that wanted your calendar asked for your password and then had full access to everything, for as long as it kept it. [OAuth 2.0](https://www.m365.fm/entity/oauth-2-0/) replaced that pattern with delegated, limited and expiring access. The video in this unit, "Why Apps Never Ask for Your Password Anymore: OAuth 2.0 Explained", uses a good picture: a valet key moves the car, but it does not open your house.

Microsoft describes its platform the same way. The Microsoft identity platform uses OAuth 2.0 for authorization and OpenID Connect for authentication [1]. That split is the single most important idea in this unit:

| Question | Standard | Result |
|---|---|---|
| What may this app do with my data? | OAuth 2.0 | Access token with scopes |
| Who is this user? | [OpenID Connect](https://www.m365.fm/entity/openid-connect/) (on top of OAuth) | ID token with identity claims |

The video calls the confusion between the two "the detail most people get wrong", and it is right. An access token is meant for the API that receives it; an app that treats it as proof of identity can be fooled with a token issued for another app. Microsoft's guidance is clear: clients should treat access tokens as opaque strings, and the resource server the token is meant for (its audience) validates it [7]. Identity proof comes from the ID token. SAML and OpenID Connect sign-in were the topic of [unit 10](https://www.m365.fm/learn/course/identity-access-professional/sso-saml-oidc-explained/), so here we stay on the authorization side.

## The four OAuth roles in Microsoft 365

Every OAuth exchange has four parties. Microsoft's protocol overview names them and gives Microsoft 365 examples [1].

| OAuth role | Plain meaning | In Microsoft 365 |
|---|---|---|
| Resource owner | The person who owns the data and can grant access | You, the signed-in user |
| Client | The app that wants access | A scheduling tool, a mobile mail app, a script, a Copilot connector |
| Authorization server | The trusted party that authenticates you, shows consent and issues tokens | Microsoft Entra ID (login.microsoftonline.com) |
| Resource server | The API that holds the data and checks tokens | Microsoft Graph, Exchange Online, SharePoint, your own API |

Two details matter for admins. First, the authorization server has two endpoints: the authorize endpoint for your browser and the token endpoint, which the app calls in the background [2]. The video calls these "two doors". Second, every app that uses Entra ID needs an [app registration](https://www.m365.fm/entity/app-registration/) in its home tenant and a [service principal](https://www.m365.fm/entity/service-principal/) (enterprise application) in each tenant where it is used. Consent grants are stored on that service principal, which is why you review them under **Enterprise apps** [12][15].

## The authorization code flow with PKCE, step by step

The authorization code flow is the flow you meet most. Microsoft recommends it, combined with PKCE (Proof Key for Code Exchange), for web apps, single-page apps, mobile and desktop apps [2]. Here is what happens when a user selects "Sign in with Microsoft" in a calendar app.

1. **The app creates a secret.** It generates a random value, the code verifier, and derives a hash from it, the code challenge. It keeps the verifier to itself.
2. **The browser goes to Entra ID.** The app redirects you to the authorize endpoint with its client ID, the scopes it wants (for example `Calendars.Read`), a `redirect_uri`, a random `state` value and the code challenge [2].
3. **You sign in and consent.** Entra ID authenticates you, applies Conditional Access, and if no earlier consent exists, shows the consent prompt with the requested permissions and the publisher [11].
4. **A one-time code comes back.** Entra ID sends your browser back to the registered redirect URI with a short-lived authorization code and the same `state` value. The app checks that `state` matches to block cross-site request forgery [2].
5. **The app swaps the code for tokens.** In the background, the app sends the code and the original code verifier to the token endpoint. Entra ID hashes the verifier, compares it with the challenge from step 2, and only then issues an access token (and usually a refresh token and an ID token) [2].
6. **The app calls the API.** It sends the access token to Microsoft Graph, which checks the token and returns only what the scopes and your own permissions allow [10].

Why this is safe:

- **The password never reaches the app.** You type it only at Entra ID.
- **The code is useless on its own.** It is short-lived and can be redeemed only once, and without the verifier it cannot be redeemed at all. The video's version: "a stolen ticket is an annoyance, a stolen password is a disaster."
- **Redirects are pinned.** The `redirect_uri` "must exactly match one of the redirect URIs you registered" [2]. Microsoft also warns against wildcard redirect URIs such as `https://*.contoso.com` [17]. RFC 9700 requires exact string matching on the server side [20].

On PKCE, Microsoft's wording changed over time. The current flow reference says the code challenge is "now recommended for all application types, both public and confidential clients, and required by the Microsoft identity platform for single page apps" [2]. The video presents PKCE as a newer extra for apps that cannot keep a secret. That was the original purpose, but as of December 2026 the guidance is simply: always use it.

## Other OAuth flows and when to use them

Not every client has a user with a browser, so OAuth defines several flows (grants). The video's habit is useful: ask whether a person signs in, a machine talks to a machine, or the device cannot type.

| Flow | Who uses it | Verdict (December 2026) | Admin notes |
|---|---|---|---|
| Authorization code with PKCE | Web, SPA, mobile, desktop apps with a user | Use | Default choice [2] |
| Client credentials | Daemons, background services, scheduled jobs, no user | Use for app-only access | Uses the app's own secret, certificate or federated credential; requests the `.default` scope and gets application permissions [3] |
| On-behalf-of (OBO) | An API that calls another API for the same user | Use | Passes the user's identity down a chain of services [1] |
| Device code | Devices without a keyboard or browser: TVs, CLI tools | Restrict | Microsoft calls it "a high-risk authentication method that can be part of a phishing attack" and recommends blocking it "wherever possible" [18] |
| Implicit grant | Old single-page apps | Avoid | "Microsoft recommends you do not use the implicit grant flow" [5]; breaks without third-party cookies |
| Resource owner password credentials (ROPC) | Legacy apps that collect the password | Avoid | Incompatible with MFA; users who need MFA are blocked [6]; RFC 9700 says it "MUST NOT be used" [20] |

Notes for admins:

- **Client credentials is where most tenant-wide power lives.** The app acts as itself, without a user, so its permissions apply to the whole tenant unless they are scoped. Microsoft recommends a certificate or federated credential over a shared secret for higher assurance [3]. Securing these identities is the topic of [unit 13 on workload identities](https://www.m365.fm/learn/course/identity-access-professional/entra-workload-identities/).
- **Device code phishing is real.** An attacker starts a device code sign-in, sends the user the code, and the user signs in on the real Microsoft page. Conditional Access can target the device code flow under the **Authentication flows** condition. Microsoft advises testing in report-only mode or filtering sign-in logs by authentication protocol first [18]. Policy design is in [unit 8 on Conditional Access](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/).
- **The direction is OAuth 2.1.** It folds today's best practices into the core spec: PKCE required, implicit and password grants removed. As of December 2026 it is still an IETF draft (version 17, October 31, 2026), not an RFC [21]. The current binding guidance is RFC 9700, published in January 2025 as a Best Current Practice [20].

## Tokens: access, refresh and ID

Every flow ends with tokens. Their lifetimes explain many support questions, such as "why did the app keep working after I disabled the user?".

| Token | Purpose | Who reads it | Default lifetime in Entra ID |
|---|---|---|---|
| Access token | Proves the app may call a specific API with specific scopes | Only the resource API | Random value between 60 and 90 minutes, 75 on average [7] |
| Refresh token | Gets new access tokens without a new sign-in | Only Entra ID | 90 days in most scenarios; 24 hours for single-page apps [8] |
| ID token | Tells the client who signed in (OpenID Connect) | The client app | Used for sign-in, not to call APIs [1] |

Details that matter in practice:

- **Some clients get longer access tokens.** Tenants that do not use Conditional Access get two-hour access tokens for clients such as Teams and Microsoft 365, and with Continuous Access Evaluation, long-lived tokens range from 20 to 28 hours [7].
- **Refresh tokens rotate.** A refresh token "replaces itself with a fresh token upon every use", and the old one is not revoked, so apps must delete it securely [8].
- **Password changes do not always revoke refresh tokens.** Microsoft's revocation table shows that tokens issued to confidential clients stay alive after a user changes their password [8]. When you respond to a compromised account, revoke sessions explicitly; do not rely on a password reset alone.
- **`offline_access` is implied.** If any delegated permission is granted, the app is assumed to have `offline_access`, shown on the consent prompt as "Maintain access to data you have given it access to" [9]. In plain words: a user who consents to an app usually gives it ongoing access, not one-time access.

Stolen tokens are a separate attack class; see [token theft](https://www.m365.fm/entity/token-theft/) and the [access token](https://www.m365.fm/entity/access-token/) glossary entry.

## Scopes: how an app asks for exactly what it needs

A scope is a named permission on a resource, written as `{resource}/{permission}`, for example `https://graph.microsoft.com/Calendars.Read`. A scheduling tool should ask for calendar scopes and nothing else. If it asks for `Mail.ReadWrite`, the consent prompt shows it, and you should ask why [9].

Microsoft separates two kinds [10]:

- **Delegated permissions (scopes).** The app acts on behalf of a signed-in user. It "isn't able to access anything the signed in user couldn't access". Users can consent for their own data; admins can consent for everyone.
- **Application permissions (app roles).** The app acts on its own, without a user, and can access any data the permission covers. Only an admin can consent.

Delegated consent creates an `oAuth2PermissionGrant` object, application consent an `appRoleAssignment` object [10]; those are the two places you audit. Picking the smallest Graph permission and stopping privilege creep is the subject of [unit 12](https://www.m365.fm/learn/course/identity-access-professional/microsoft-graph-permissions-security/), so we only introduce the split here.

Delegated scopes can be requested statically (listed on the app registration) or dynamically, when a feature needs them; application permissions are static only [10]. For client credentials, the app requests `https://graph.microsoft.com/.default`, which means "all application permissions already granted to me" [3].

## Consent in Microsoft Entra ID

Consent is the moment a user or admin authorizes an app. Microsoft defines it as "a process where users can grant permission for an application to access a protected resource" [11]. A consent prompt shows two key details: the list of permissions and the publisher [10].

### User consent and admin consent

- **User consent** happens at first sign-in, if the tenant allows it for that app and those permissions. It covers only the user's own data, through delegated permissions [11].
- **Admin consent** grants access on behalf of the whole organization, or grants application permissions. Microsoft calls it "a sensitive operation", because it can give a publisher access to "role management, full access to all mailboxes or all sites, and full user impersonation" [11].

Who may grant tenant-wide admin consent depends on the permissions [15]:

| Role | Can grant admin consent for |
|---|---|
| Privileged Role Administrator | Any permission, any API |
| Cloud Application Administrator, Application Administrator, AI Administrator | Any permission, any API, except Microsoft Graph app roles (application permissions) |
| Custom role with consent permission | The permissions defined in the role |

The portal path for granting admin consent is **Entra ID > Enterprise apps > All applications**, select the app, then **Security > Permissions > Grant admin consent** [15]. Grant only after you have read every permission on that page.

### User consent settings and the Microsoft-managed default

You configure user consent at **Entra ID > Enterprise apps > Consent and permissions > User consent settings** [12]. The settings apply to all users, and changes affect only future consent. Existing grants stay until you revoke them [12].

| Setting | What it allows | When to use it |
|---|---|---|
| Do not allow user consent | Users cannot consent to new apps; admins decide everything | High-security tenants with a working admin consent workflow |
| Allow user consent for apps from verified publishers, for selected permissions | Users consent only to apps from verified publishers or apps registered in your tenant, and only to permissions you classify as low impact [11][22] | Most organizations that want control without blocking everything |
| Let Microsoft manage your consent settings | Users can consent to delegated permissions except a Microsoft-maintained list of sensitive ones | The default for new tenants [13] |
| Allow user consent for apps | Any app, any permission that does not need admin consent | Not recommended |

The Microsoft-managed policy (`microsoft-user-default-recommended`) deserves attention, because many admins do not know it exists. As of December 2026, it blocks user consent for Microsoft Graph permissions such as `Files.Read.All`, `Files.ReadWrite.All`, `Sites.Read.All`, `Sites.ReadWrite.All`, the `Mail.*`, `Calendars.*`, `Chat.*`, `Contacts.*`, `Tasks.*` and `OnlineMeetings.*` families and `People.Read`, plus the Exchange Online `EAS`, `EWS`, `IMAP` and `POP` "AccessAsUser.All" permissions [13]. Microsoft updates this list itself. A companion policy still lets users consent to mail permissions for a short list of popular mail apps, such as Apple Mail and Thunderbird [13].

Two more controls:

- **Permission classifications.** Under **Entra ID > Enterprise apps > Consent and permissions > Permission classifications**, you mark delegated permissions as low impact. Only delegated permissions that do not need admin consent can be classified; "Medium" and "High" are in preview [22]. Classify `User.Read`, `openid`, `profile`, `email` and `offline_access` as low and stop there unless you have a reason.
- **Publisher verification.** A verified publisher has linked the app to a verified Microsoft partner account, and the consent prompt shows a blue "verified" badge [16]. Verification proves who published the app. It does not prove the app is safe or that it needs what it asks for.

### The admin consent workflow

If users cannot consent, they need a way to ask. The admin consent workflow shows an **Approval required** page where the user writes a justification and sends a request to designated reviewers [11]. Setup [14]:

1. Sign in to the Microsoft Entra admin center (Global Administrator is required to turn the workflow on).
2. Go to **Entra ID > Enterprise apps > Consent and permissions > Admin consent settings**.
3. Set **Users can request admin consent to apps they are unable to consent to** to **Yes**.
4. Choose reviewers (users, groups or roles), email notifications, reminders, and how many days a request stays valid.
5. Select **Save**. It can take up to an hour before the workflow is active.

Two limits to know: being a reviewer does not grant rights to approve, so reviewers still need a role that can grant the requested consent; and only Global Administrators can approve requests for Microsoft Graph application permissions through the workflow [14]. Reviewers find requests on the **My Pending** tab.

### A checklist for evaluating a consent request

Ask these questions before you approve:

1. **Who publishes the app?** Verified publisher, known vendor, or a registration in an unknown tenant? Check the publisher domain and the app's homepage.
2. **Does every permission match a feature?** A meeting scheduler needs calendar access, not `Mail.ReadWrite` or `Files.ReadWrite.All`.
3. **Delegated or application?** Application permissions apply to the whole tenant without a user. They need a stronger business case and an owner.
4. **Read or write?** If the feature only reads, write permissions are a red flag.
5. **Does it need everyone?** If only one team uses it, enable **Assignment required** on the enterprise app and assign a group [11].
6. **Who owns it internally?** Record a business owner and a review date.

## Illicit consent grants: the attack that ignores MFA

An [illicit consent grant](https://www.m365.fm/entity/illicit-consent-grant/) turns OAuth's strength into a weakness. Microsoft describes it this way: the attacker registers an app that asks for access to mail, contacts or documents, then "tricks an end user into granting that application consent" through phishing or a compromised website [19]. The user signs in on the real Microsoft page, with real MFA, and clicks **Accept**. From then on, the app has access to that user's data with its own tokens.

Microsoft states that "normal remediation steps (for example, resetting passwords or requiring multifactor authentication (MFA)) aren't effective against this type of attack, because these apps are external to the organization" [19].

**How to detect it** [19]:

- Search the Microsoft Purview audit log for the **Consent to application** activity. An entry with **IsAdminConsent** set to **True** means someone granted consent for the whole organization; if that is unexpected, investigate.
- Audit entries can take 30 minutes to 24 hours to appear. Microsoft suggests reviewing consent grants weekly in tenants with many apps.
- In your inventory, look for consent type **AllPrincipals** on non-Microsoft apps, permissions containing Read, Write or All, high-value users with odd grants, and app names that are misspelled, generic or "hacker-sounding".

**How to remediate it** [12][19]:

1. Revoke the grant. For admin consent, use **Enterprise apps > the app > Permissions > Admin consent > Revoke permission**. User consent grants cannot be revoked in the portal; use Microsoft Graph or PowerShell (`Remove-MgOauth2PermissionGrant`, and `Remove-MgServicePrincipalAppRoleAssignment` for app roles) [12][19].
2. Disable sign-in for the malicious service principal, or delete it, so it cannot get new tokens.
3. Determine scope: which users consented, for how long, and what the app read. This needs auditing that was on before the attack [19].
4. Tighten user consent settings so the same trick does not work again.

Turning off integrated apps for everyone is possible, but Microsoft does not recommend it [19].

## Worked example 1: a sales team wants a scheduling app

A sales lead wants a scheduling tool that books meetings into reps' calendars. The tenant uses the Microsoft-managed default and the admin consent workflow.

1. **The rep tries to sign in.** The app requests `User.Read`, `Calendars.ReadWrite` and `offline_access`. `Calendars.ReadWrite` is on the Microsoft-managed block list [13], so the rep sees **Approval required** and submits a request with a justification.
2. **The reviewer checks the request.** The publisher is verified [16]. All permissions are delegated, so the app can only touch calendars that each signed-in rep can already access [10]. Write access matches the feature (booking meetings).
3. **The reviewer narrows the audience.** Instead of letting all 4,000 employees use it, the admin grants consent, sets **Assignment required** on the enterprise app, and assigns the "Sales" group [11].
4. **The reviewer records ownership.** The sales lead is the business owner; review date in six months.
5. **Outcome.** Sales gets its tool in a day, nobody else can use it, and the grant has a documented reason.

## Worked example 2: a suspicious "PDF Viewer" app

A user reports that after opening an "invoice" link, they approved an app called "PDF Viewer Online" that requested `Mail.Read`, `Mail.Send` and `offline_access`.

1. **Confirm the grant.** The audit log shows **Consent to application** for that user (**IsAdminConsent** is **False**). The publisher is unverified.
2. **Contain.** The admins disable the service principal and revoke the user's delegated grant through Microsoft Graph [12][19]. Resetting the user's password alone would not have stopped the app.
3. **Scope.** They check which other users consented and what the app read. Mailbox auditing was on, so they can answer that.
4. **Prevent.** The tenant still used the legacy setting "Allow user consent for apps". They switch to the Microsoft-managed setting, enable the admin consent workflow, and add a weekly review of new consent grants.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Treating an access token as proof of identity | Tokens for other apps can be replayed | Use the ID token from OpenID Connect for sign-in [1][7] |
| Leaving "Allow user consent for apps" on | Any phishing app can get mail or file access from one click | Use the Microsoft-managed setting or verified publishers with low-impact permissions [12][13] |
| Turning off user consent without a request path | Users find workarounds, shadow IT grows | Enable the admin consent workflow [14] |
| Wildcard or loose redirect URIs on your own app registrations | Codes can be sent to an attacker's address | Exact redirect URIs only [17][20] |
| Answering an illicit grant with a password reset | The app keeps its tokens | Revoke the grant and the service principal [19] |

## Limits and licensing (as of December 2026)

- **Consent settings, the admin consent workflow and permission classifications** are configured in Microsoft Entra ID with the roles listed above. The pages used for this article list role requirements, not license requirements for these features [12][14][22].
- **Blocking the device code flow** uses Conditional Access, which requires Microsoft Entra ID P1 licenses [18][23].
- **Revocation is not instant.** An access token that was already issued keeps working until it expires, 60 to 90 minutes by default and longer in some cases [7]. Plan for that gap.
- **Consent settings only affect future consent.** Tightening them does not remove grants made under older, looser settings [12]. Inventory existing grants separately.
- **Microsoft-managed policies change without notice to you.** The excluded permission list is maintained by Microsoft [13]; recheck it when users report new consent prompts.
- **Portal paths changed.** Older guides start with "Azure Active Directory" or "Identity > Applications"; current paths start with "Entra ID" [15].

## FAQ

### What is OAuth 2.0 in simple terms?

OAuth 2.0 is a standard that lets an app use some of your data in another service without knowing your password. You approve a limited set of permissions at a trusted sign-in page, and the app gets a short-lived token for exactly those permissions [1].

### Is OAuth 2.0 authentication or authorization?

Authorization. OAuth grants access to resources. Authentication, proving who the user is, is done by OpenID Connect, which adds an ID token on top of OAuth [1].

### What is PKCE and do I need it?

PKCE (Proof Key for Code Exchange) binds the authorization code to the app that started the sign-in, so a stolen code cannot be redeemed. Microsoft recommends it for all app types and requires it for single-page apps [2]; RFC 9700 requires it for public clients [20].

### How do I stop users from consenting to risky apps?

In **Entra ID > Enterprise apps > Consent and permissions > User consent settings**, choose the Microsoft-managed setting or allow consent only for verified publishers and low-impact permissions, then enable the admin consent workflow so users can still ask [12][13][14].

### Who can grant admin consent in Microsoft Entra ID?

Privileged Role Administrator can grant consent for any permission. Cloud Application Administrator, Application Administrator and AI Administrator can grant consent for everything except Microsoft Graph application permissions [15].

### Does resetting a password remove an app's access?

Not reliably. Illicit consent grants survive password resets and MFA [19], and refresh tokens issued to confidential clients stay alive after a user password change [8]. Revoke the consent grant and sign-in sessions instead.

## Conclusion and next steps

OAuth 2.0 keeps your password at the sign-in page: apps receive limited, expiring tokens instead. The protocol is safe with the authorization code flow, PKCE and exact redirect URIs. For an admin, the real control point is consent, because every grant is a standing decision about who can read your organization's data.

Your next steps:

1. Check your user consent setting and move away from "Allow user consent for apps".
2. Turn on the admin consent workflow and name reviewers who actually hold the right roles.
3. Classify a small set of low-impact delegated permissions.
4. Search the audit log for **Consent to application** events from the last 90 days and review every AllPrincipals grant.
5. Test a Conditional Access policy for the device code flow in report-only mode.

Continue with [unit 12 on Microsoft Graph permissions](https://www.m365.fm/learn/course/identity-access-professional/microsoft-graph-permissions-security/), which explains how delegated and application permissions add up, and how privilege creep happens. For admin scripts, see [Microsoft Graph PowerShell permissions](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-graph-powershell-permissions/). Glossary entries: [admin consent](https://www.m365.fm/entity/admin-consent/), [OAuth 2.0](https://www.m365.fm/entity/oauth-2-0/) and [illicit consent grant](https://www.m365.fm/entity/illicit-consent-grant/). All units are on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, identity, security and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Entra pages were read from their published source files in the MicrosoftDocs/entra-docs repository, because learn.microsoft.com blocks scripted access; "ms.date" values are shown as the last update date.

1. OAuth 2.0 and OpenID Connect (OIDC) in the Microsoft identity platform (last updated June 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols (S)
2. Microsoft identity platform and OAuth 2.0 authorization code flow (last updated January 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-auth-code-flow (S)
3. Microsoft identity platform and the OAuth 2.0 client credentials flow (last updated January 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-client-creds-grant-flow (S)
4. Microsoft identity platform and the OAuth 2.0 device authorization grant flow (last updated January 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-device-code (S)
5. Microsoft identity platform and implicit grant flow (last updated January 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth2-implicit-grant-flow (S)
6. Microsoft identity platform and OAuth 2.0 Resource Owner Password Credentials (last updated January 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/v2-oauth-ropc (S)
7. Access tokens in the Microsoft identity platform (last updated May 14, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/access-tokens (S)
8. Refresh tokens in the Microsoft identity platform (last updated November 5, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens (S)
9. Scopes and permissions in the Microsoft identity platform (last updated July 24, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/scopes-oidc (S)
10. Overview of permissions and consent in the Microsoft identity platform (last updated March 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/permissions-consent-overview (S)
11. Overview of user and admin consent (last updated March 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/user-admin-consent-overview (S)
12. Configure how users consent to applications (last updated June 15, 2025); with Review permissions granted to enterprise applications (last updated March 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent and https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-application-permissions (S)
13. Manage app consent policies, section "Microsoft recommended current settings" (last updated January 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-app-consent-policies (S)
14. Configure the admin consent workflow (last updated December 29, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-admin-consent-workflow (S)
15. Grant tenant-wide admin consent to an application (last updated March 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/grant-admin-consent (S)
16. Publisher verification (last updated August 13, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/publisher-verification-overview (S)
17. Redirect URI (reply URL) best practices and limitations (last updated May 14, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity-platform/reply-url (S)
18. Conditional Access: Authentication flows (last updated March 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-authentication-flows (S)
19. Detect and remediate illicit consent grants (last updated July 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/defender-office-365/detect-and-remediate-illicit-consent-grants (S)
20. RFC 9700, Best Current Practice for OAuth 2.0 Security (BCP 240, January 2025). RFC Editor. https://www.rfc-editor.org/rfc/rfc9700.html (S)
21. The OAuth 2.1 Authorization Framework, draft-ietf-oauth-v2-1-17 (October 31, 2026). IETF Datatracker. https://datatracker.ietf.org/doc/draft-ietf-oauth-v2-1/ (S)
22. Configure permission classifications (last updated March 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-permission-classifications (S)
23. What is Conditional Access? (last updated April 27, 2026; Microsoft Entra ID P1 license note). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Auth0 "What is OAuth 2.0", Curity "OAuth 2.0 Overview", Duende "OAuth 2.0 explained", LoginRadius "OAuth 2.0 Explained", WorkOS "What is OAuth2", TechRepublic "OAuth 2.0: What is it, and how does it work?", Microsoft Learn "Consent experience for applications".

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 11 "OAuth 2.0 and consent" ("Tokens, scopes and why apps never ask for your password."). Video: zmAQ8mUqjmw "Why Apps Never Ask for Your Password Anymore: OAuth 2.0 Explained" (14:10). No English summary in `data/video_seo/en.json.gz`; the German transcript was read in full. Its claims match current Microsoft guidance (four roles, auth code flow, PKCE, client credentials, device code, refresh tokens, scopes, delegated vs application permissions, RFC 9700 in January 2025, OAuth 2.1 as the direction). Dated points flagged in "Limits": PKCE framed as optional extra; portal naming.
- Not verified and therefore not repeated: the video's statement that OAuth 2.0 replaced OAuth 1.0 in 2012 (rfc-editor.org RFC 6749 could not be opened through the proxy) and the date July 11, 2023 for the Entra rename (correct to our knowledge, not reopened today).
- Boundaries: SAML/OIDC sign-in is unit 10; Graph permission design, high-privilege permissions, privilege creep, Exchange RBAC for applications and app governance are unit 12; workload identity credentials and Conditional Access for workload identities are unit 13. Graph PowerShell connection scopes are in the M365 Administration Professional unit 3 article and only linked.
- Microsoft-managed consent policy: content from [13] (January 22, 2026). The list of excluded permissions is summarized by family; the full list is in the source.
- The illicit consent grant page [19] still uses the older `Get-AzureADPSPermissions.ps1` script for inventory; not reproduced here because Azure AD PowerShell is retired.
- Our recommendation, not from a source: the consent request checklist, classify only a small set of low-impact permissions, weekly review cadence is Microsoft's suggestion for large tenants [19], both worked examples are illustrative.
- Volatile: Microsoft-managed consent list, OAuth 2.1 draft status, token lifetime defaults, portal paths. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of zmAQ8mUqjmw and 23 sources opened today (21 Microsoft Learn via entra-docs source files or WebFetch, RFC 9700, IETF datatracker). No pre-written source article existed for this course.
- Internal links: course page (3x), units 8, 10 (previous), 12 (next), 13 (slugs from `artikel-slugs.txt`; written in parallel); M365 Administration Professional unit 3 (`microsoft-graph-powershell-permissions`); entities oauth-2-0, openid-connect, app-registration, service-principal, access-token, token-theft, illicit-consent-grant, admin-consent, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,559 after trimming from a first draft of about 5,000.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked: PKCE wording and exact redirect URI match (auth code flow page), access token 60 to 90 minutes, two-hour tokens without Conditional Access, CAE 20 to 28 hours, refresh token 90 days / 24 hours for SPAs and confidential-client row of the revocation table, device code "high-risk" and "wherever possible", Microsoft-managed consent default and its permission list, Apple Mail and Thunderbird exception, admin consent roles incl. AI Administrator, admin consent workflow (Global Administrator to enable, up to an hour, Graph app roles only by Global Administrators, My Pending), permission classifications (Medium/High preview), user consent grants not revocable in the portal, illicit consent page quotes (30 minutes to 24 hours, weekly review, IsAdminConsent, cmdlets).
- OAuth 2.1: datatracker shows draft-ietf-oauth-v2-1-17 (October 31, 2026), Active Internet-Draft, not an RFC. RFC 9700 (BCP 240, January 2025) and "MUST NOT be used" for the password grant confirmed.
- No corrections needed. Word count (`wc -w`, H1 to end of conclusion): 4,559.

### Round B: critic/SEO/expert 2026-12-08

- Search intent "OAuth 2.0 explained" answered in the short answer; meta title (55) and description (155), FAQ (7), course page and prev/next links (units 10 and 12) checked.
- Overlap with unit 10 checked: the OAuth vs OIDC split stays here (core of the search intent); unit 10 no longer repeats it in its FAQ. Overlap with unit 12 (delegated vs application, admin consent roles) kept to the consent view; unit 12 replaced its duplicate FAQ on who can grant Graph application permissions.
- Wording: fixed a pronoun without antecedent in worked example 2. No content changes needed; article stays close to the 4,600-word limit, so nothing was added.
- Word count (`wc -w`, H1 to end of conclusion): 4,560. No exam codes, no certification names, no em dashes, no YouTube links.
