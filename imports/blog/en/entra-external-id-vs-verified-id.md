---
title: "Entra External ID vs Verified ID: Which One Do You Need?"
summary: "Entra External ID vs Verified ID: External ID signs external users in and governs their access, Verified ID proves facts about them. When to use each, or both."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [entra-external-id, microsoft-entra-verified-id, verifiable-credentials, entitlement-management, azure-ad-b2c, conditional-access]
video: mPDy1Bw1q6k
video_title: "The Death of the Perimeter: Why Modern Identity is Failing"
video_date: 2026-12-10
keypoints:
  - "Microsoft Entra External ID lets people outside your organization sign in to your apps and resources, through B2B collaboration or an external tenant for customers."
  - "Microsoft Entra Verified ID is an issuance and verification service for W3C Verifiable Credentials signed with the did:web method."
  - "External ID answers who may sign in and under which policy. Verified ID answers what a person can prove, such as employment or a certification."
  - "Microsoft's Verified ID FAQ states there are no special licensing requirements to issue verifiable credentials."
  - "Requiring a Verified ID in an entitlement management access package needs Microsoft Entra ID Governance or Microsoft Entra Suite licenses."
  - "Azure AD B2C has not been available for new customers to purchase since May 1, 2025. Customer sign-in for new projects belongs in External ID."
  - "External ID supports just-in-time password migration from a legacy identity provider through the OnPasswordSubmit custom authentication extension."
faq:
  - q: "Can Verified ID replace sign-in for external users?"
    a: "No. A verifiable credential proves a claim at a specific moment, but it doesn't give the user an account, a session or app access. External users still need to sign in through B2B collaboration or an external tenant. Verified ID adds a proof step on top of that sign-in."
  - q: "Do I need an extra license for Verified ID if I already use External ID?"
    a: "Not for issuing credentials. The Verified ID FAQ says there are no special licensing requirements to issue verifiable credentials. Using Verified ID as a requirement in an access package needs Microsoft Entra ID Governance or Microsoft Entra Suite licenses, and External ID itself is billed by monthly active users."
  - q: "Which wallet do external users need for Verified ID?"
    a: "Microsoft documents Microsoft Authenticator as the wallet for Verified ID. It creates the decentralized identifiers, handles issuance and presentation requests, and keeps a log of where the user presented a credential. Plan for that app in partner onboarding instructions."
  - q: "Should I migrate from Azure AD B2C before adding Verified ID?"
    a: "Not necessarily. The two are separate decisions. Existing B2C tenants keep working, and Microsoft's migration guide sets no deadline. If you start a new customer identity project, build it on External ID, because B2C isn't sold to new customers anymore."
  - q: "Can a partner's credential be revoked after access was granted?"
    a: "The issuer can revoke a Verified ID credential if the credential type has an indexed claim. The Request Service API then reports the credential as REVOKED when it is presented. Revocation doesn't remove an access package assignment by itself, so use expiration and access reviews in entitlement management to end that access."
---

Entra External ID vs Verified ID is not an either-or choice. Microsoft Entra External ID lets partners and customers sign in to your apps and governs their access. Microsoft Entra Verified ID lets them prove a specific fact, such as employment or a certification, with a signed credential. You need External ID for access, and you add Verified ID where a proof decides that access.

## What is the difference between Entra External ID and Verified ID?

External ID is the sign-in and access layer for people outside your organization. Verified ID is the proof layer that issues and checks verifiable credentials.

**Microsoft Entra External ID** lets people outside your organization sign in to your apps and resources, and lets you govern what they can reach. It has two tenant configurations. A workforce tenant handles B2B collaboration, where partners sign in with their own credentials. An external tenant is "exclusively for apps that you want to publish to consumers or business customers". The background on both tenant types and MAU billing is in [Entra External ID: B2B, B2C and pricing explained](https://www.m365.fm/community/u/mirko-p/blog/entra-external-id-b2b-b2c-and-pricing-explained/).

**Microsoft Entra Verified ID** is "an issuance and verification service in Azure and a REST API for W3C Verifiable Credentials that are signed with the `did:web` method". An issuer creates a credential, the user keeps it in Microsoft Authenticator, and a verifier checks it. The deep dive on that service is [Microsoft Entra Verified ID: what it is and when to use it](https://www.m365.fm/community/u/mirko-p/blog/microsoft-entra-verified-id-what-it-is-and-when-to-use-it/).

| | Entra External ID | Entra Verified ID |
|---|---|---|
| Question it answers | Who may sign in, and under which policy? | What can this person prove right now? |
| Core object | User account (guest or customer) | Signed credential with claims |
| Gives a session in your app | Yes | No (adds a proof step only) |
| Where data lives | Your workforce or external tenant | In the user's wallet (Microsoft Authenticator) |
| Typical scenarios | Partner portals, customer sign-up, Teams guests | Proof of employment, certification, checked ID |
| Policy tools | Conditional Access, cross-tenant access settings, entitlement management | Issuer trust, credential type, optional Face Check |
| Billing | Monthly active users (MAU) | No special licensing required to issue credentials |

## When should you use Entra External ID?

Use External ID whenever someone outside your company needs a session in your app or resources. Without it, there is no account and no place to apply policy.

Pick the configuration by audience:

- **Partners, suppliers and contractors in Microsoft 365:** a workforce tenant with [B2B collaboration](https://www.m365.fm/entity/b2b-collaboration/). Guests sign in with their own work, school or social identity.
- **Consumers or business customers in your own app:** an external tenant. Microsoft Learn lists email with password, email one-time passcode, Facebook, Google, Apple, other Entra ID tenants and custom OIDC, SAML or WS-Fed providers as sign-in options.
- **Teams shared channels with another organization:** B2B direct connect, which creates a two-way trust between Entra organizations.

External ID is also where governance sits. Microsoft Learn describes Conditional Access policies for external users and entitlement management "to automate access request workflows, access assignments, reviews, and expiration".

## When should you use Entra Verified ID?

Use Verified ID when an access decision depends on a fact that someone else, such as an employer or a training provider, is better placed to confirm than you.

Typical proof moments:

- A partner proves current employment before getting a supplier portal role.
- A contractor proves a completed safety or compliance course.
- A user proves a checked identity with Face Check, which matches a real-time selfie against a photo.

My rule of thumb: if you are about to email someone a PDF certificate to upload, or ask HR at another company to confirm by phone, that is a Verified ID candidate. If you only need to know that the person controls a mailbox, it isn't.

## How do External ID and Verified ID work together?

They meet in entitlement management. An access package policy can require a Verified ID before a request is accepted, so the proof becomes part of the access workflow.

The path in the Microsoft Entra admin center is **ID Governance** > **Entitlement management** > **Access package**. On the **Requests** tab, the **Required Verified Ids** section lets you add an issuer from the Verified ID network, choose the credential types and, optionally, **Require Face Check**. Policies can be scoped to users in the directory, connected organizations or any external user. This feature needs Microsoft Entra ID Governance or Microsoft Entra Suite licenses. The [access packages guide](https://www.m365.fm/community/u/mirko-p/blog/entra-access-packages-and-entitlement-management-explained/) covers the policy model.

My recommendation: keep proof and accountability apart. Verified ID proves the claim at request time. External ID and entitlement management hold the account, apply Conditional Access and keep expiration and reviews in your own tenant. A credential that was valid on request day says nothing about next quarter.

## Does Verified ID replace Azure AD B2C or External ID?

No. Verified ID doesn't create sessions, user flows or app registrations, so it can't replace either product. The real successor question is Azure AD B2C versus External ID, and the answer there is External ID.

Microsoft Learn states that "effective May 1, 2025, Azure Active Directory B2C (Azure AD B2C) is no longer available for new customers to purchase" and calls B2C "a legacy solution for customer identity and access management". For existing B2C tenants, External ID supports just-in-time password migration: the `OnPasswordSubmit` custom authentication extension checks the password against the legacy identity provider at first sign-in, so users don't need a forced password reset.

Two limits from the migration guide are worth knowing. Custom policy logic must be rebuilt with custom authentication extensions, and "one-to-one parity isn't guaranteed". In High Scale Compatibility mode, passkeys and social identity providers aren't currently available.

## Which should you start with?

Start with External ID, then add Verified ID for one proof moment that already costs you time.

| Situation | Start with | Add later |
|---|---|---|
| New customer app | External ID, external tenant | Verified ID for regulated onboarding steps |
| Partners in Microsoft 365 | External ID, B2B collaboration with access packages | Verified ID as an access package requirement |
| Existing Azure AD B2C | Migration plan to External ID | Verified ID once the new tenant is stable |
| Manual certificate or employment checks | Verified ID pilot with one credential type | Wider issuer list in the Verified ID network |

My recommendation: pick one external journey, such as partner onboarding, and count every place where someone has to prove the same thing twice. That repeated check is your first Verified ID requirement. More background on both products is on the [Entra External ID entity page](https://www.m365.fm/entity/entra-external-id/) and the [Verified ID entity page](https://www.m365.fm/entity/microsoft-entra-verified-id/).

## Sources

- [Microsoft Learn: External ID overview](https://learn.microsoft.com/en-us/entra/external-id/external-identities-overview)
- [Microsoft Learn: Authentication methods and identity providers for customers](https://learn.microsoft.com/en-us/entra/external-id/customers/concept-authentication-methods-customers)
- [Microsoft Learn: Migrate users to External ID](https://learn.microsoft.com/en-us/entra/external-id/customers/how-to-migrate-users)
- [Microsoft Learn: Plan your migration from Azure AD B2C to External ID](https://learn.microsoft.com/en-us/entra/external-id/customers/plan-your-migration-from-b2c-to-external-id)
- [Microsoft Learn: Microsoft Entra Verified ID overview](https://learn.microsoft.com/en-us/entra/verified-id/decentralized-identifier-overview)
- [Microsoft Learn: Verified ID FAQ](https://learn.microsoft.com/en-us/entra/verified-id/verifiable-credentials-faq)
- [Microsoft Learn: Configure Verified ID settings for an access package](https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-verified-id-settings)
- [Microsoft Learn: Revoke a verifiable credential](https://learn.microsoft.com/en-us/entra/verified-id/how-to-issuer-revoke)
- [Microsoft Learn: Face Check with Verified ID](https://learn.microsoft.com/en-us/entra/verified-id/using-facecheck)
- [Microsoft Learn: Configure a Verified ID verifier](https://learn.microsoft.com/en-us/entra/verified-id/verifiable-credentials-configure-verifier)
