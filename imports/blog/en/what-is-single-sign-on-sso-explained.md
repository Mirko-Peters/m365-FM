---
title: "What Is Single Sign-On (SSO)? How It Works With Entra ID"
summary: "What is single sign-on? SSO lets you sign in once to an identity provider like Microsoft Entra ID and open many apps with signed tokens, not shared passwords."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [single-sign-on, entra-id, saml, token-theft, phishing-resistant-mfa, conditional-access]
video: IKaBDaL_Vbk
video_title: "Single Sign-On Explained: How SSO Works in Plain English"
video_date: 2026-12-01
keypoints:
  - "Single sign-on (SSO) lets a user sign in once with one set of credentials and then open every assigned app without signing in again."
  - "With federated SSO the app never sees the password. It trusts a signed token issued by the identity provider, such as Microsoft Entra ID."
  - "Microsoft Entra ID offers SAML, OpenID Connect, password-based and linked sign-on. Linked sign-on only adds a portal link and is not true SSO."
  - "By default an Entra ID ID token is valid for one hour, while refresh tokens last 90 days, or 24 hours for single-page apps."
  - "Because one login opens every app, a stolen session token is worth more to an attacker than a password. Phishing-resistant MFA and Conditional Access reduce that risk."
faq:
  - q: "Is single sign-on the same as a password manager?"
    a: "No. A password manager stores a separate password for each app and fills it in, and every app still checks its own password. With federated SSO the apps stop handling passwords and accept a signed token from the identity provider instead. Entra ID's password-based SSO sits in between: it stores and replays credentials for apps that can't federate."
  - q: "Does SSO make multifactor authentication unnecessary?"
    a: "No. SSO reduces how often you sign in, so the one sign-in that does happen must be strong. Require MFA at the identity provider, and prefer phishing-resistant methods. Microsoft's built-in phishing-resistant MFA strength allows Windows Hello for Business or platform credentials, FIDO2 security keys, and Microsoft Entra certificate-based authentication (multifactor)."
  - q: "What happens to SSO when an employee leaves?"
    a: "Disable the account in Microsoft Entra ID and revoke the user's refresh tokens. New sign-ins to every federated app then fail in one place. Apps that keep their own local accounts or sessions still need separate cleanup, which is one more reason to connect them to SSO."
  - q: "Which apps can I connect to Entra ID single sign-on?"
    a: "Apps from the Microsoft Entra application gallery, your own apps that support SAML or OpenID Connect, and older apps through password-based SSO. On-premises web apps can be published through Microsoft Entra application proxy and use SAML, Kerberos constrained delegation for Integrated Windows Authentication, header-based or password-based SSO."
  - q: "Do I need a special license for Entra ID single sign-on?"
    a: "Microsoft's SSO overview doesn't state a license requirement. The controls that usually protect SSO do: Conditional Access requires Microsoft Entra ID P1 or Microsoft 365 Business Premium, and risk-based policies require Microsoft Entra ID P2."
---

Single sign-on (SSO) is a sign-in method that lets you authenticate once with one set of credentials and then open every app you're allowed to use without signing in again. The apps never receive your password. They trust a central identity provider, such as Microsoft Entra ID, which checks who you are and sends each app a signed token.

In short: SSO means one sign-in, many apps, and no password sent to each app. Below you'll find how the sign-in flow works, what a token contains, which SSO types Entra ID offers, and what to lock down, because one login that opens everything is also one login worth stealing.

## What is single sign-on, and how is it different from shared passwords?

SSO is a trust relationship, not a shared password. The app hands authentication to an identity provider and accepts its signed answer.

Two roles appear in every SSO setup:

- **Service provider (SP)** or relying party: the app you want to open, for example a payroll system or a ticketing tool.
- **Identity provider (IdP)**: the service that checks your identity. In Microsoft 365, that's Microsoft Entra ID, formerly Azure Active Directory. If the rename still confuses colleagues, see [Azure AD vs Microsoft Entra ID](https://www.m365.fm/community/u/mirko-p/blog/azure-ad-vs-microsoft-entra-id-name-change-explained/).

The app and the IdP agree on trust in advance, usually with a signing certificate or published signing keys. Your password only ever goes to the IdP. That is the main difference from a password manager, which still types a separate password into every app.

## How does SSO work step by step?

The app redirects you to the identity provider, the identity provider signs you in or recognizes an existing session, and you come back with a token the app verifies.

1. You open an app. It doesn't know you, so it redirects your browser to the IdP.
2. The IdP checks for an existing sign-in session, typically a cookie in your browser.
3. If there is none, you sign in, often with MFA.
4. The IdP issues a signed token and sends you back to the app.
5. The app verifies the signature and the token's audience and expiry, then lets you in.

When you open a second app, step 2 finds your session and you skip the sign-in screen. If the token fails the signature check or has expired, the app rejects it and sends you back to sign in. That rejection is the security model working, not a bug.

## What is inside an SSO token?

A token is a small signed set of claims about you, such as your name, user ID and tenant. It never contains your password.

With OpenID Connect you usually get three tokens with different jobs:

| Token | Answers | Default lifetime in Entra ID | Use it for |
|---|---|---|---|
| ID token | Who is the user? | 1 hour | Sign-in and app UI, never to call an API |
| Access token | What may the app reach? | Short-lived | Calling an API such as Microsoft Graph |
| Refresh token | Can the session continue? | 90 days (24 hours for single-page apps) | Getting new tokens without a new prompt |

Microsoft is explicit that ID tokens prove authentication and access tokens prove authorization. OAuth 2.0 alone is an authorization framework. OpenID Connect adds the sign-in layer on top. The [OpenID Connect deep dive](https://www.m365.fm/community/u/mirko-p/blog/what-is-openid-connect-microsoft-entra-sign-in-explained/) covers the flows in detail.

## What SSO options does Microsoft Entra ID offer?

Entra ID supports federation with SAML or OpenID Connect, password-based SSO, linked sign-on, or SSO disabled. Pick per app.

| Option | How it works | When to use it |
|---|---|---|
| SAML 2.0 | XML-based federation, mature and widely used in enterprises | Traditional web apps and apps that need detailed user attributes |
| OpenID Connect | Built on OAuth 2.0 with JSON tokens | Modern web apps, mobile apps and APIs |
| Password-based | Entra ID stores the credentials and replays them to the app | Apps without federation support, including on-premises apps behind application proxy |
| Linked | Adds a link to the user portal, no real SSO | Phased migrations before full SSO |
| Disabled | Users sign in to the app separately | Testing, or apps that don't need integrated sign-in |

Admins add gallery apps in the Microsoft Entra admin center under **Entra ID** > **Enterprise apps** > **All applications** > **New application**, with at least the Cloud Application Administrator role. Users then find their assigned apps in the My Apps portal. For the protocol choice, see [Entra ID SAML vs OIDC](https://www.m365.fm/community/u/mirko-p/blog/entra-id-saml-vs-oidc-and-token-lifetime-policies/).

My rule of thumb: choose OpenID Connect for anything new you build, use SAML when the vendor only offers SAML, and treat password-based SSO as a stopgap, not a destination.

## What are the benefits of single sign-on?

SSO gives users fewer sign-ins and gives IT one place to control access.

- **Fewer passwords:** users remember one set of credentials instead of one per app, and federated apps no longer store or check passwords.
- **Fewer prompts:** an existing session at the identity provider signs users in to the next app without a new prompt.
- **One place for policy:** MFA and Conditional Access apply at the identity provider, so every federated app inherits them.
- **Faster offboarding:** disabling one account and revoking its refresh tokens stops new sign-ins to every federated app.

## What are the risks of single sign-on?

SSO concentrates access behind one login. That creates a single point of failure and makes session tokens a prime target.

- **Outage:** if the identity provider is unavailable, users can lose access to every connected app at once.
- **Compromised account:** one stolen identity opens every app that account can reach, not just one.
- **[Token theft](https://www.m365.fm/entity/token-theft/):** a valid stolen token can be replayed without the password. Adversary-in-the-middle phishing, malicious browser extensions and malware on the device all aim at tokens because a replayed token can carry an MFA claim that was already satisfied.
- **Misconfiguration and shadow apps:** a sloppy SAML setup or an app connected without IT's knowledge sits outside your controls.

To judge third-party cloud apps before connecting them, Microsoft Defender for Cloud Apps scores apps in its cloud app catalog on more than 90 risk factors across general, security, compliance and legal categories.

## How do you secure SSO in Microsoft 365?

Make the single front door hard to pass and limit what a stolen session can do.

- **Require phishing-resistant MFA.** Microsoft's built-in strength allows Windows Hello for Business or platform credentials, FIDO2 security keys, and Microsoft Entra certificate-based authentication (multifactor).
- **Use Conditional Access** to require compliant or managed devices and to restrict locations. It requires Microsoft Entra ID P1 or Microsoft 365 Business Premium.
- **Turn on token protection** where supported. This Conditional Access session control binds sign-in session tokens to the device, so a stolen token can't be replayed elsewhere. For native apps it is generally available on Windows, macOS and iOS/iPadOS. Browser support is in preview and limited to selected web apps that access Azure Resource Manager.
- **Watch the sign-in logs** and revoke refresh tokens when an account is compromised or a person leaves.
- **Review enterprise apps** regularly, including consent grants and who is assigned.

My recommendation: your SSO is only as strong as the weakest app you connected to it. Review the configuration of every app you federate, not just the policy at the front door.

## Sources

- https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/what-is-single-sign-on
- https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/add-application-portal
- https://learn.microsoft.com/en-us/entra/identity-platform/id-tokens
- https://learn.microsoft.com/en-us/entra/identity-platform/refresh-tokens
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-token-protection
- https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths
- https://learn.microsoft.com/en-us/defender-cloud-apps/risk-score
- https://learn.microsoft.com/en-us/entra/identity/app-proxy/overview-what-is-app-proxy
- https://learn.microsoft.com/en-us/entra/identity-platform/v2-protocols-oidc
