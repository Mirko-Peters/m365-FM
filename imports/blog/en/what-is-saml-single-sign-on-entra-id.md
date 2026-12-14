---
title: "What Is SAML? How SAML Single Sign-On Works With Entra ID"
summary: "What is SAML? An XML standard that lets an identity provider such as Microsoft Entra ID vouch for a user, so apps grant access with no extra password."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [saml, entra-id, single-sign-on, openid-connect, x509-certificate]
video: qVL4Xg5LMgc
video_title: "SAML   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "SAML 2.0 is an XML-based standard for federated single sign-on: an identity provider signs a statement about the user, and the app trusts it."
  - "In the Microsoft world, Microsoft Entra ID is the identity provider and the SaaS app, such as Salesforce or Workday, is the service provider."
  - "The browser carries every message. The app sends an AuthnRequest with an HTTP Redirect, and Entra ID posts the signed Response back to the app."
  - "A SAML assertion contains the issuer, the NameID, an audience, a NotBefore and NotOnOrAfter window, and a signature. The app must check all of them."
  - "In Entra ID, SAML SSO can only be configured on single-tenant or gallery applications. Multi-tenant apps show the SAML option grayed out."
  - "Entra ID creates SAML signing certificates with a three-year default validity and emails reminders 60, 30 and 7 days before they expire."
faq:
  - q: "Is SAML the same as single sign-on?"
    a: "No. Single sign-on is the user experience of signing in once and reaching many apps. SAML is one protocol that delivers it. Microsoft Entra ID also offers SSO through OpenID Connect, password-based SSO and linked SSO, and linked SSO only adds app links without true single sign-on."
  - q: "Does SAML send my password to the app?"
    a: "No. The password, MFA prompt or passkey check happens only at the identity provider. The app receives a signed assertion that says who you are, plus claims such as your user principal name and email address, but never your credentials."
  - q: "Which NameID formats does Microsoft Entra ID support?"
    a: "Microsoft Learn lists persistent, emailAddress, unspecified and transient as values an app can request in NameIDPolicy. Any other value returns an error. In the admin center you can choose Default, Persistent, Email address, Unspecified or Windows domain qualified name; transient is supported but cannot be set there."
  - q: "Where does an app find Entra ID's SAML endpoints and signing keys?"
    a: "In the tenant's federation metadata document at login.microsoftonline.com/<tenant>/FederationMetadata/2007-06/FederationMetadata.xml. It contains the issuer, the SAML SingleSignOnService endpoint and the public signing certificates. Apps should accept every signing certificate listed there, because Entra ID can publish more than one during key rotation."
  - q: "What happens when the SAML signing certificate is rotated?"
    a: "You create and save a new certificate, download it, upload it to the app and then mark it active in the Entra admin center. If the app still holds the old certificate after the switch, Microsoft Learn warns that authentication might fail, so plan the app update and the activation together."
---

SAML (Security Assertion Markup Language) is an XML-based standard that lets one system vouch for a user so another system can trust it. With SAML single sign-on, Microsoft Entra ID confirms who you are and hands the app a signed statement, so you open Salesforce, Workday or ServiceNow without a separate password for each.

## What is SAML used for?

SAML is used for federated single sign-on to web apps, mostly business SaaS. Microsoft Learn describes SAML 2.0 as "a mature, XML-based standard used widely in enterprises" that suits traditional web apps and cases that need detailed user attributes.

Cloud apps have no direct line to the company directory, so SAML replaces per-app passwords with one trust relationship to the identity provider the company already uses.

SAML is a protocol, not a product. The [SAML entity page](https://www.m365.fm/entity/saml/) collects related topics.

## How does SAML authentication work?

SAML authentication works through a round trip in the browser between two parties that never talk to each other directly. The identity provider (IdP) authenticates the user, and the service provider (SP), which is the app, authorizes access based on the signed answer.

| Term | What it is | Example in Microsoft 365 |
|---|---|---|
| Identity provider (IdP) | Holds identities and does the sign-in, including MFA | Microsoft Entra ID |
| Service provider (SP) | The app that needs to know who you are | Salesforce, Box, Workday |
| AuthnRequest | The app's sign-in request to the IdP | Sent by HTTP Redirect |
| SAML Response / assertion | The IdP's signed statement about the user | Posted back by HTTP POST |
| Metadata | XML file with each side's identifier, endpoints and certificate | Entra ID federation metadata |

The browser carries both messages: the `AuthnRequest` by HTTP Redirect binding and the `Response` by HTTP POST binding. A user who already has an Entra ID session usually doesn't sign in again.

SAML doesn't care how the IdP proves who you are, so MFA and Conditional Access policies in Entra ID can protect SAML apps without changes to the apps. The `AuthnContextClassRef` value in the assertion tells the app which method the user used.

### What is inside a SAML assertion?

Each part of the signed assertion stops a specific problem:

- **Issuer:** who wrote it. For Entra ID this is `https://sts.windows.net/<TenantIDGUID>/`.
- **NameID:** who it is about. Its format follows the app's `NameIDPolicy` or the format set in Entra ID; if the configured source attribute is empty, Entra ID uses the user principal name.
- **Audience:** which app it was written for. Entra ID sets it to the `Issuer` value of the app's request, and it must exactly match one of the app's service principal names.
- **NotBefore and NotOnOrAfter:** the validity window, so a captured assertion can't be replayed later. Entra ID sets NotOnOrAfter 70 minutes after NotBefore.
- **Signature:** Entra ID signs the assertion with the signing key published in its metadata. The app checks it with the public certificate.

Entra ID also sends claims such as email address, first name and last name.

## What is the difference between SP-initiated and IdP-initiated SAML?

SP-initiated sign-on starts at the app; IdP-initiated sign-on starts at the identity provider, for example a tile in My Apps.

In SP-initiated flow, Entra ID copies the request `ID` into the `InResponseTo` attribute of the response, so the app can match the answer to a request it really sent. In IdP-initiated flow, the app receives an unsolicited assertion with no request to match.

In gallery tutorials such as IDC, IdP-initiated mode uses the Identifier, Reply URL and optional Relay State fields. SP-initiated mode adds the **Sign on URL** under **Set additional URLs**. My Apps works with both. In SP mode, the tile redirects to the app's sign-on page; in IdP mode, it signs the user in directly.

My recommendation: configure SP-initiated whenever the app supports it, and keep IdP-initiated only for apps that require it.

## How do you set up SAML single sign-on in Entra ID?

You configure SAML SSO on an enterprise application. Sign in to the Microsoft Entra admin center as at least a Cloud Application Administrator, go to **Entra ID** > **Enterprise apps** > **All applications**, select the app, then **Single sign-on** > **SAML**.

In **Basic SAML Configuration**, you enter the **Identifier (Entity ID)**, the **Reply URL (Assertion Consumer Service URL)** where Entra ID posts the assertion, and the **Sign on URL** where users start. Under **SAML Certificates** you download the signing certificate for the app. Apps can also read Entra ID's federation metadata at `https://login.microsoftonline.com/<tenant>/FederationMetadata/2007-06/FederationMetadata.xml`, which lists the SAML endpoints and signing keys.

One limit: SAML SSO is only configurable on single-tenant or gallery applications. Multi-tenant applications show the SAML option grayed out. [Azure AD and Microsoft Entra ID are the same product](https://www.m365.fm/community/u/mirko-p/blog/azure-ad-vs-microsoft-entra-id-name-change-explained/).

## Why does SAML single sign-on fail?

SAML failures are almost always configuration mismatches, not protocol flaws.

| Symptom | Likely cause | What to check |
|---|---|---|
| Assertion "expired" or "not yet valid" | Clock difference between IdP and app | Time sync on the app server. Entra ID adds no buffer for time differences. |
| App rejects a valid-looking assertion | Audience or Identifier mismatch | Exact string match, including trailing slash and http vs. https |
| Integration stops working overnight | Expired or rotated signing certificate | Certificate in the app vs. the active one in Entra ID |
| User can't sign in or gets a new account each time | NameID format or source doesn't match what the app expects | NameID format and source attribute |
| Missing name or email in the app | Claim names differ between Entra ID and the app | Attributes and claims mapping |

Certificates deserve a calendar entry. Entra ID creates SAML signing certificates with a three-year default validity and sends email notifications 60, 30 and 7 days before expiry. The notification list takes up to five email addresses, so use a distribution list, not one admin's address.

## Is SAML being replaced by OpenID Connect?

No. Microsoft Entra ID lists SAML 2.0 and OpenID Connect side by side as its federation-based SSO options. Microsoft Learn says OIDC is usually simpler to build with modern frameworks, while SAML offers broader enterprise compatibility and may fit established enterprise systems better. My recommendation: build new apps on OIDC, and keep SAML for the SaaS apps that already speak it.

OAuth 2.0 is an authorization framework that lets an app act on your behalf, not a sign-in protocol. More: [what OpenID Connect is](https://www.m365.fm/community/u/mirko-p/blog/what-is-openid-connect-microsoft-entra-sign-in-explained/) and [SAML vs OIDC and token lifetimes in Entra ID](https://www.m365.fm/community/u/mirko-p/blog/entra-id-saml-vs-oidc-and-token-lifetime-policies/).

## Sources

- https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/what-is-single-sign-on
- https://learn.microsoft.com/en-us/entra/identity-platform/single-sign-on-saml-protocol
- https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/add-application-portal-setup-sso
- https://learn.microsoft.com/en-us/entra/identity-platform/saml-claims-customization
- https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/tutorial-manage-certificates-for-federated-single-sign-on
- https://learn.microsoft.com/en-us/entra/identity-platform/federation-metadata
- https://learn.microsoft.com/en-us/entra/identity/saas-apps/idc-tutorial
