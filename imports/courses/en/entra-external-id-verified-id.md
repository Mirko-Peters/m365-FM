# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Entra External ID and Verified ID Explained (53 characters) |
| Meta description | External ID for customers and partners, Verified ID for verifiable credentials: tenant choice, B2C timeline, Face Check, setup and licensing in 2026. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/entra-external-id-verified-id/` |
| Main keyword | Microsoft Entra External ID and Verified ID |
| Search intent | Informational with a decision: "What do External ID and Verified ID do, how are they different, and which one solves my external identity problem?" Audience: identity admins and architects who manage guests, build customer sign-in or want to prove identities with credentials |
| Secondary keywords | Microsoft Entra External ID, external tenant vs workforce tenant, Azure AD B2C replacement, External ID pricing MAU, B2B collaboration, Microsoft Entra Verified ID, verifiable credentials, Face Check, VerifiedEmployee credential, decentralized identity |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3,836 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Microsoft Entra External ID vs Verified ID explained". Page one is Microsoft Learn (External ID overview, external tenant documentation, a training module on external identities), the microsoft.com product page and security blog, a peer review comparison site and partner blogs such as WWT's "What is Microsoft Entra External ID?".

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com External ID overview | official scenario table, tenant types, Conditional Access options | nothing on Verified ID, pricing only by link |
| microsoft.com product pages and security blog | positioning, free tier | marketing level, no setup or limits |
| Peer review comparison site | treats the two as competing products | misleading: they solve different problems and work together |
| Partner blogs | readable introductions | often from the preview era, B2C timeline missing or outdated |

**Gaps this article fills:** Searchers often treat External ID and Verified ID as alternatives. They are not. This article explains each one, shows where they meet (onboarding, help desk, account recovery), gives the tenant decision, the Azure AD B2C timeline, the setup paths for both and the license picture as of December 2026. Guest governance with access packages and access reviews belongs to the governance unit of this course and is only linked here.

---

# Microsoft Entra External ID and Verified ID: Customers, Partners and Credentials

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Microsoft Entra External ID manages identities of people outside your organization. In a workforce tenant it runs B2B collaboration for partners and guests; in a separate external tenant it is a customer identity and access management (CIAM) service for your apps [1][2]. Microsoft Entra Verified ID is something else: it issues and checks verifiable credentials, such as "this person is an employee of Contoso", that users keep in a wallet like Microsoft Authenticator [9]. Use External ID to let external people sign in, and Verified ID when you need proof of who someone is, for example during onboarding, help desk calls or account recovery [9][14][16].

> **Key takeaways**
> - External ID has two configurations: a workforce tenant for business guests and an external tenant for consumers and business customers [1][2].
> - External ID is not a new name for Azure AD B2C. B2C is no longer sold to new customers since May 1, 2025 and is supported until at least May 2030 [4].
> - External ID is billed by monthly active users (MAU); the first 50,000 MAU are free, and add-ons such as M2M authentication and SMS cost extra, as of December 2026 [5][18].
> - Verified ID is built on W3C and DIF open standards and uses the `did:web` method [9].
> - Core Verified ID is included in every Microsoft Entra ID plan, even Free. Face Check is an add-on unless you have the Microsoft Entra Suite [15].
> - Quick setup takes one click but needs a custom domain and limits credentials to six months validity [10].

> **About this unit:** This is unit 20 of 20, the last unit of **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers external identities for customers and partners and verifiable credentials. The previous unit covered [Global Secure Access and Private Access](https://www.m365.fm/learn/course/identity-access-professional/global-secure-access-private-access/).

## Two products, two different problems

The names sound similar, and both carry "ID". The problems they solve are different.

| | Microsoft Entra External ID | Microsoft Entra Verified ID |
|---|---|---|
| Question it answers | "How do people outside my company sign in to my apps and resources?" | "How can someone prove a fact about themselves, and how can I check it?" |
| Main users | Partners, guests, consumers, business customers | Employees, new hires, customers, partners, any verifier |
| What it creates | User objects in a workforce or external tenant, tokens for apps [1] | Signed verifiable credentials stored in the user's wallet [9] |
| Protocols | OAuth 2.0 and OpenID Connect in external tenants [7] | W3C Decentralized Identifiers and Verifiable Credentials, DIF standards [9] |
| Billing | Monthly active users plus add-ons [5] | Included in Microsoft Entra ID; Face Check as add-on [15] |

They work together. A guest can sign in through External ID and present a Verified ID credential to prove employment at a partner company. A new hire can verify a government ID through a partner, receive a credential, and then get their first passkey. The rest of this article takes each product in turn and ends with combined scenarios.

The two videos of this unit follow the same split. "Microsoft Entra External ID: Azure AD B2C Replacement" explains External ID with the image of an office building (the workforce tenant) and a separate shop for customers (the external tenant). "Microsoft Entra Verified ID Simply Explained" covers credentials and wallets.

## Microsoft Entra External ID

Microsoft describes External ID as combining "powerful solutions for working with people outside your organization" [1]. External users can bring their own identities: corporate accounts, government-issued accounts or social identities like Google or Facebook [1].

### Workforce tenant vs external tenant

A tenant can be configured in two ways [1][2]:

- A **workforce tenant** contains your employees, internal apps and organizational resources. External ID in a workforce tenant means B2B collaboration: guests sign in with their own credentials and get access to Microsoft 365, SaaS apps and your own apps.
- An **external tenant** is "exclusively for apps that you want to publish to consumers or business customers". It contains your app registrations and a directory of customer accounts, separate from your workforce [1].

| Scenario | Workforce tenant | External tenant |
|---|---|---|
| Who | Suppliers, partners, vendors | Consumers and business customers of your app [1] |
| User management | Guests in the same directory as employees, usually marked as guests [1] | Separate directory for app users [1] |
| Single sign-on | All Microsoft Entra connected apps, including Microsoft 365 [1] | Apps registered in the external tenant; not Microsoft 365 [1] |
| Branding | Microsoft design by default, customizable [1] | Neutral by default, per organization or per app [1] |
| Entitlement management | Supported [1] | Not applicable [1] |

The rule of thumb from the video holds: invite a few partners into a SharePoint site from the workforce tenant. Build a customer app with thousands of users in an external tenant. Customers should never sit in the same directory as your CEO, and a change to employee policies should not break customer sign-in.

### B2B collaboration in the workforce tenant

B2B collaboration was Azure AD B2B. It is now part of External ID and stays in the same place in the Microsoft Entra admin center [4]. Key points from Microsoft's B2B overview [8]:

- Guests use their own work, school or social identities. You don't manage their passwords or sync their accounts.
- Guests join by invitation and redemption or by self-service sign-up user flows.
- After redemption, the guest is a user object in your directory, which you can add to groups.
- Email one-time passcode is on by default for new tenants and for tenants that haven't turned it off.
- B2B collaboration is enabled by default. **Cross-tenant access settings** control which users can authenticate with which external Microsoft Entra organizations. **External collaboration settings** control who can invite guests. When both apply, the most restrictive setting wins.
- By default, all users in your organization, including guests, can invite external users. Most organizations should restrict this.

For Teams shared channels, B2B direct connect creates a two-way trust with another Microsoft Entra organization. Users from that organization are not added as guests to your directory [1]. Conditional Access applies to B2B users like to employees, and you can trust MFA and device compliance claims from the guest's home tenant through cross-tenant access settings [1]. For time-bound guest access with approval and reviews, use entitlement management from [unit 17 on ID Governance](https://www.m365.fm/learn/course/identity-access-professional/entra-id-governance/).

### CIAM in the external tenant

In an external tenant you register apps, define sign-up and sign-in user flows, customize branding and collect user attributes [1]. As of December 2026, Microsoft lists three authentication approaches: Microsoft-hosted authentication, embedded native authentication and Bring Your Own UX [1][3]. They differ in what they support [3]:

| Capability | Microsoft-hosted | Native authentication | Bring Your Own UX |
|---|---|---|---|
| Email and password, email one-time passcode | Supported | Supported | Supported |
| Social or federated identity providers | Supported | Not supported | Not supported |
| Passkeys (sign-in or MFA) | Supported | Not supported | Not supported |
| TOTP authenticator app | Supported | Not supported | Not supported |
| Company branding and themes | Supported | Not applied to native screens | Not applied to the self-hosted page |
| Phone number as first factor | Not supported | Not supported | Not supported |

If you need Google or Facebook sign-in or passkeys, Microsoft-hosted pages are the safe choice. As of December 2026, the current Native Authentication API (V2) and Bring Your Own UX are both in preview [3]. Both still enforce MFA through Conditional Access, but your app or page has to orchestrate it, and native authentication does not create an Entra browser session for single sign-on [3].

**MFA for customers.** You enforce MFA in an external tenant with a Conditional Access policy and MFA in the user flows. Supported methods are email one-time passcode, SMS, TOTP authenticator apps and passkeys (FIDO2) [1]. SMS costs extra per message [5].

**Extensibility.** Custom authentication extensions let you call your own API at defined events, for example `OnAttributeCollectionStart`, `OnAttributeCollectionSubmit`, `OnOtpSend` and `OnTokenIssuanceStart` [3]. This replaces much of what Azure AD B2C custom policies did in XML, a pain point the video describes well.

**Machine-to-machine.** For service-to-service calls with the OAuth 2.0 client credentials flow, External ID offers the M2M Authentication add-on, billed per transaction. One token refresh per hour produces about 720 transactions per month [5]. The German auto-translation of the video says "OAuth 2.2"; the correct name is OAuth 2.0. The flow itself is covered in [unit 11 on OAuth 2.0](https://www.m365.fm/learn/course/identity-access-professional/oauth-2-0-explained/) and app identities in [unit 13 on workload identities](https://www.m365.fm/learn/course/identity-access-professional/entra-workload-identities/).

**Service limits.** Requests per external tenant are capped at 200 per second, 20 per second per IP address, and 20 per second for trial tenants. A sign-up consumes 6 requests at the dynamic endpoint and a sign-in 4, plus extra for features like email one-time passcode [7]. Plan load tests for launch days with these numbers.

### Create an external tenant

1. Sign in to the Microsoft Entra admin center as at least Tenant Creator [6].
2. Go to **Entra ID > Overview > Manage tenants** and select **Create** [6].
3. Select **External** and continue. The first time you can choose a 30-day free trial without an Azure subscription [6].
4. For a production tenant, enter the tenant name, domain name and **Country/Region**. The region "can't be changed later" [6].
5. Link an Azure subscription for billing and create. Creation can take up to 30 minutes [6].
6. Switch to the new tenant with **Settings > Directories + subscriptions** and start with a sign-up and sign-in user flow and an app registration [6].

The Visual Studio Code extension for External ID can create trial or paid external tenants from the editor [6].

### Azure AD B2C: what is really happening

The video calls External ID a full replacement for Azure AD B2C. Microsoft's FAQ is more precise [4]:

- External ID is "not a new name for Azure AD B2C". It is the next-generation CIAM platform that combines CIAM and B2B collaboration.
- Since May 1, 2025, Azure AD B2C P1 and P2 are no longer available for new customers.
- Existing customers keep using B2C, including creating tenants and user flows, with unchanged SLAs and security updates.
- Microsoft "will continue supporting Azure AD B2C until at least May 2030".
- A migration path for existing custom policies will be provided "when it becomes available"; until then, compare your requirements with the supported features and use the migration planning guidance.

Practical consequence: new customer apps go to External ID. Existing B2C tenants with heavy custom policies do not need a rushed migration, but each new feature request is a good moment to check whether External ID covers it.

## Microsoft Entra Verified ID

Verified ID is Microsoft's decentralized identity service. Microsoft describes verifiable credentials as "data objects consisting of claims made by the issuer attesting information about a subject", signed with the issuer's decentralized identifier (DID) [9].

### The three roles

Every Verified ID scenario has three actors [9]:

- **Issuer.** An organization that checks facts and issues a signed credential. Example: Woodgrove issues "employee" credentials to its staff.
- **User (holder).** The person who requests the credential and stores it in a wallet, usually Microsoft Authenticator. Microsoft Authenticator "creates DIDs, facilitates issuance and presentation requests" and backs up the DID seed [9].
- **Verifier.** An organization that trusts the issuer and checks the credential. Example: Proseware gives Woodgrove employees a discount after checking the credential.

The point: the verifier does not call the issuer. It validates the signature against the issuer's public key [9]. Trust in the issuer comes from its domain. Verified ID implements the DIF Well Known DID Configuration specification to link a DID to a domain name [9]. Microsoft currently supports the `did:web` trust system; `did:ion` was supported in preview until December 2023 [9].

### Standards

Verified ID implements W3C Decentralized Identifiers, W3C Verifiable Credentials and several Decentralized Identity Foundation specifications, including Well Known DID Configuration, DID-SIOP and Presentation Exchange [9]. This is why credentials from one issuer can be checked by any verifier that speaks the same standards.

### Setup: quick or advanced

**Quick setup** [10]:

1. Sign in to the Microsoft Entra admin center with Authentication Policy Administrator (plus Application Administrator for app registrations).
2. Select **Verified ID > Setup > Get started**.
3. Choose the custom domain if you have several.

Quick setup handles signing keys, DID registration and domain verification and creates a Verified Workplace Credential [10]. The trade-offs, as of December 2026 [10]:

- Microsoft manages a shared signing key per region. No Azure Key Vault needed.
- Two requests per second per tenant for issuance and verification.
- Credentials are valid for at most six months.
- A custom domain registered in the tenant is required. Not supported in EDU tenants.

Users can then issue themselves the workplace credential in **My Account** (myaccount.microsoft.com) [10].

**Advanced setup** is the classic path. You create an Azure Key Vault, register the DID and verify the domain yourself. You need Authentication Policy Administrator and the Contributor role on the subscription or resource group for the Key Vault [11]. Since November 2026, advanced setup supports Key Vault with Azure RBAC or access policies [13]. Use it when you need more throughput, longer credential validity or your own keys. Note that non-FIPS compliant P-256K signing keys were retired on July 1, 2026; older tenants must upgrade their signing keys [13].

### Face Check

Face Check compares a real-time selfie with the photo in a credential. Microsoft calls it "privacy-respecting facial matching" powered by Azure AI services [12]. It works with the VerifiedEmployee credential, which uses the user's Microsoft Entra profile photo, with state-issued IDs and with custom credentials that carry a trusted photo [12]. Apps request it through the Request Service API. The match confidence threshold is an integer between 50 and 100, default 70; the response contains a `matchConfidenceScore` [12].

Licensing: Face Check is included in the Microsoft Entra Suite; otherwise you enable the Face Check add-on in your Verified ID setup [12][15].

### Identity verification profiles and account recovery

In 2026 Microsoft built several identity verification features on Verified ID:

- **Account recovery** with Verified ID became generally available in May 2026 [13]. A user who lost all credentials verifies their identity, typically with a government ID through a partner and Face Check, and then registers a new passkey.
- **ID verification profiles** define how you verify for recovery, onboarding or verification at sign-in: purpose, users in scope, method (identity verification provider or tenant-issued credential) and claim matching [14]. The path is **Verified ID > ID verification profiles**. Microsoft labels the feature preview in the profile documentation, while the November 2026 what's new entry lists it without a preview tag [13][14]. Treat it as preview until the label changes.
- **Identity verification providers** such as 1Kosmos, CLEAR, Entrust and Persona are integrated through the Microsoft Security Store; others integrate through the Verified ID API [13][14]. Their services are bought separately [15].
- **Teams meetings** can require identity verification through Conditional Access, in preview since November 2026 [13].

This ties directly to earlier units. Once [MFA fatigue](https://www.m365.fm/learn/course/identity-access-professional/mfa-fatigue-attacks/) is blocked with number matching, attackers call the help desk instead, and account recovery is the weak spot of any [passkey rollout](https://www.m365.fm/learn/course/identity-access-professional/passkeys-fido2-entra/). A verified identity before a reset closes both gaps.

## Worked example: one company, both products

A 3,000-employee distributor wants three things. The example is illustrative.

**1. A dealer portal for 40,000 small business customers.** Create an external tenant in the right region, a sign-up and sign-in user flow with email one-time passcode and Microsoft-hosted pages, company branding and a custom attribute for the dealer number. A custom authentication extension at `OnAttributeCollectionSubmit` checks the dealer number against the ERP. Conditional Access requires MFA. Cost: monthly active users stay under 50,000, so the base MAU charge is free; SMS is avoided to keep add-on charges low [5][18].

**2. Partner access to project sites.** Logistics partners are invited as B2B guests in the workforce tenant. Cross-tenant access settings trust MFA from two large partners' home tenants. Guest invitations are limited to a group of project managers. Access packages with expiry and reviews handle the lifecycle (see unit 17).

**3. Help desk verification and remote onboarding.** Verified ID quick setup, then Face Check (the company already has the Microsoft Entra Suite for Private Access, so Face Check is included [15]). Help desk agents send a verification request; the caller presents their VerifiedEmployee credential with Face Check, and the agent sees the result before resetting anything. Microsoft documents this pattern as "verified helpdesk" [17]. For new hires, the onboarding portal redirects to an identity verification partner, the new hire receives a credential, presents it, and then gets a Temporary Access Pass to register a passkey [16].

What success looks like: no customer accounts in the workforce directory, guests that expire, and no password reset without a verified identity.

## Common mistakes

| Mistake | Consequence | Better |
|---|---|---|
| Customers as guests in the workforce tenant | Mixed directory, policy changes hit customers, branding tied to the company | External tenant for customer apps [1] |
| Leaving guest invitations open to everyone | Uncontrolled guest growth | Restrict in external collaboration settings [8] |
| Wrong country/region for the external tenant | Can't be changed later | Decide data location first [6] |
| Rushing B2C custom policy migrations | Broken journeys | Plan with the supported features list; B2C runs until at least May 2030 [4] |
| Ignoring MAU counting | Surprise bills | All guests count, including internal guests and admins in external tenants [5] |
| Quick setup for high volume | Throttled at two requests per second, six-month credentials | Advanced setup with your own Key Vault [10][11] |
| Treating Face Check as free | Verifications fail without the add-on | Entra Suite or Face Check add-on [12][15] |
| Assuming Verified ID replaces sign-in | Credentials prove facts; they don't run app sessions | Combine with External ID or workforce sign-in |

## Limits and licensing (as of December 2026)

**External ID** [5][18]:
- Billing model: monthly active users, combined across all workforce and external tenants linked to a subscription. All guests count, including internal guests; in external tenants all users count, admins included.
- Free tier: the first 50,000 MAU, according to the Microsoft Entra pricing page.
- Add-ons with their own billing: M2M Authentication (transactions), SMS Phone Authentication (transactions), Go-Local data residency (MAU, Australia and Japan only), ID Governance for guests (MAU), Global Secure Access for guests (MAU).
- Members of your own multi-tenant organization with user type Member are not counted.

**Verified ID** [15]:
- Core issuance and verification is included in every Microsoft Entra ID plan, including Free.
- Self-service issuance in My Account: Free covers the employee ID credential only.
- Face Check: add-on, or included in the Microsoft Entra Suite and Microsoft 365 E7.
- Account recovery, ID verification profiles and Conditional Access identity verification need P1 or higher.
- Risk-based verification and remediation need P2 or higher.
- Integrated onboarding with Lifecycle Workflows needs ID Governance or the Suite.
- Identity verification providers are paid separately through the Microsoft Security Store.

Verified ID is available in GCC, not GCC High [13]. ID verification profiles are not available in national or sovereign clouds [14].

## FAQ

### What is the difference between Microsoft Entra External ID and Verified ID?

External ID lets external people sign in to your apps and resources, as guests or as customers. Verified ID issues and checks verifiable credentials that prove facts about a person. They solve different problems and often work together [1][9].

### Is Microsoft Entra External ID the same as Azure AD B2C?

No. Microsoft says External ID is "not a new name for Azure AD B2C" but its next-generation CIAM platform. B2C is no longer sold to new customers since May 1, 2025 and is supported until at least May 2030 [4].

### Should I use a workforce tenant or an external tenant?

Use the workforce tenant for business guests who need Microsoft 365 or internal apps. Use an external tenant for consumer or customer apps, because it keeps those users separate from employees and supports neutral or per-app branding [1].

### How much does Microsoft Entra External ID cost?

External ID is billed per monthly active user, with the first 50,000 MAU free according to Microsoft's pricing page. Add-ons such as SMS and M2M authentication are billed separately (as of December 2026) [5][18].

### Is Microsoft Entra Verified ID free?

Core Verified ID is included in any Microsoft Entra ID subscription, including Free. Face Check is an add-on unless you have the Microsoft Entra Suite [15].

### What wallet does Microsoft Entra Verified ID use?

Microsoft Authenticator acts as the wallet. It creates DIDs, handles issuance and presentation requests and backs up the DID seed [9].

### Can Verified ID help with help desk social engineering?

Yes. Microsoft documents a verified help desk pattern where callers present a VerifiedEmployee credential with Face Check before the agent acts [17]. Account recovery with Verified ID is generally available since May 2026 [13].

## Conclusion and next steps

External ID and Verified ID answer two separate questions. External ID decides how outsiders sign in: guests in the workforce tenant, customers in an external tenant, billed per monthly active user. Verified ID decides how anyone proves who they are: signed credentials in a wallet, checked without calling the issuer, with Face Check for high assurance. Together they close the gaps that passwords and help desk calls leave open.

Start this week:

1. Review who can invite guests and tighten external collaboration settings.
2. List your customer-facing apps and decide which belong in an external tenant.
3. If you run Azure AD B2C, map your custom policies against External ID's supported features.
4. Turn on Verified ID quick setup in a test tenant and issue a workplace credential from My Account.
5. Pilot Face Check for one help desk scenario.

This was the last unit of the course. To review, revisit [unit 1 on identity as the new perimeter](https://www.m365.fm/learn/course/identity-access-professional/identity-is-the-new-perimeter/) and [unit 8 on Conditional Access](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/), then take the final test on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/) to earn the course certificate from M365.FM. Glossary entries on m365.fm: [Microsoft Entra External ID](https://www.m365.fm/entity/entra-external-id/), [Microsoft Entra Verified ID](https://www.m365.fm/entity/microsoft-entra-verified-id/), [B2B collaboration](https://www.m365.fm/entity/b2b-collaboration/), [Azure AD B2C](https://www.m365.fm/entity/azure-ad-b2c/) and [cross-tenant access settings](https://www.m365.fm/entity/cross-tenant-access-settings/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Microsoft Entra, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read from their published source files in the MicrosoftDocs/entra-docs repository; "last updated" dates are the `ms.date` values of those files.

1. Introduction to Microsoft Entra External ID (last updated November 11, 2026). Microsoft Learn. https://learn.microsoft.com/entra/external-id/external-identities-overview (S)
2. Workforce and external tenant configurations in Microsoft Entra External ID (last updated May 20, 2025). Microsoft Learn. https://learn.microsoft.com/entra/external-id/tenant-configurations (S)
3. Supported features in external tenants (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/entra/external-id/customers/concept-supported-features-customers (S)
4. Microsoft Entra External ID frequently asked questions (last updated November 12, 2026). Microsoft Learn. https://learn.microsoft.com/entra/external-id/customers/faq-customers (S)
5. Microsoft Entra External ID pricing and billing overview (last updated June 22, 2026). Microsoft Learn. https://learn.microsoft.com/entra/external-id/external-identities-pricing (S)
6. Create an external tenant (last updated November 6, 2025). Microsoft Learn. https://learn.microsoft.com/entra/external-id/customers/how-to-create-external-tenant-portal (S)
7. Service limits and restrictions for external tenants (last updated July 7, 2025). Microsoft Learn. https://learn.microsoft.com/entra/external-id/customers/reference-service-limits (S)
8. What is Microsoft Entra B2B collaboration? (last updated April 24, 2026). Microsoft Learn. https://learn.microsoft.com/entra/external-id/what-is-b2b (S)
9. Introduction to Microsoft Entra Verified ID (last updated June 25, 2025). Microsoft Learn. https://learn.microsoft.com/entra/verified-id/decentralized-identifier-overview (S)
10. Quick Microsoft Entra Verified ID setup (last updated April 2, 2026). Microsoft Learn. https://learn.microsoft.com/entra/verified-id/verifiable-credentials-configure-tenant-quick (S)
11. Advanced Microsoft Entra Verified ID setup (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/entra/verified-id/verifiable-credentials-configure-tenant (S)
12. Using Face Check with Microsoft Entra Verified ID (last updated May 7, 2026). Microsoft Learn. https://learn.microsoft.com/entra/verified-id/using-facecheck (S)
13. What's new in Microsoft Entra Verified ID (last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/entra/verified-id/whats-new (S)
14. Create an ID verification profile in Microsoft Entra Verified ID (last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/entra/verified-id/how-to-create-id-verification-profile (S)
15. Microsoft Entra licensing, sections "Identity verification" and "Microsoft Entra Verified ID" (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/entra/fundamentals/licensing (S)
16. Remote onboarding of new employees with ID verification (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/entra/verified-id/remote-onboarding-new-employees-id-verification (S)
17. Verified helpdesk with Microsoft Entra Verified ID (last updated December 13, 2024). Microsoft Learn. https://learn.microsoft.com/entra/verified-id/helpdesk-with-verified-id (S)
18. Microsoft Entra plans and pricing. Microsoft. https://www.microsoft.com/security/business/microsoft-entra-pricing (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): microsoft.com Microsoft Entra External ID product page, Microsoft Security blog product page, Microsoft Learn training module "Describe external identities", PeerSpot "Microsoft Entra External ID vs Microsoft Entra Verified ID", WWT "What is Microsoft Entra External ID?".

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 20 "External ID and Verified ID" ("Customer and partner identities and verifiable credentials"). Videos: IB5PeR850Qw "Microsoft Entra External ID: Azure AD B2C Replacement" (14:56; English summary and German transcript read) and poaROHdnO5M "Microsoft Entra Verified ID Simply Explained" (18:22; no summary, no transcript, not reviewed in detail).
- Video claims checked: three scenarios B2C/B2B/M2M and M2M premium add-on [5]; workforce vs external tenant [1]; MFA and Conditional Access in external tenants [1]; custom authentication extensions [3]. Corrected: "full replacement" of B2C (FAQ says not a new name, B2C supported until at least May 2030 [4]); "OAuth 2.2" (auto-translation, correct is OAuth 2.0).
- ID verification profiles: profile doc [14] says "This preview"; what's new [13] lists without preview tag. Treated as preview in text. Recheck.
- Bring Your Own UX availability not confirmed in detail; text points to Microsoft's approach guidance [1].
- The worked example's onboarding sequence (verify with partner, present credential, HR match, Temporary Access Pass generated through Microsoft Graph, passkey registration) is confirmed by the onboarding pattern [16].
- Boundaries: Conditional Access (unit 8), OAuth (unit 11), workload identities (unit 13), governance/access packages (unit 17), Global Secure Access for guests (unit 19) are only linked or named.
- Volatile: MAU free tier, add-on list, Face Check licensing, preview states. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summary and German transcript of IB5PeR850Qw and 18 sources opened today (17 Microsoft Learn source files from MicrosoftDocs/entra-docs via raw.githubusercontent.com, 1 microsoft.com pricing page via WebFetch). No pre-written source article existed for this course.
- Internal links: course page (3x), units 1, 5, 6, 8, 11, 13, 17, 19 (previous) from `artikel-slugs.txt` (written in parallel); unit 20 is the last unit, so no next-unit link; entities entra-external-id, microsoft-entra-verified-id, b2b-collaboration, azure-ad-b2c, cross-tenant-access-settings, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 3,793.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- ID verification profiles: the profile doc (ms.date November 13, 2026) still says "This preview" and not available in sovereign clouds; the November 2026 what's new entry has no preview tag. Keeping "treat as preview" is correct.
- Confirmed: B2C end of sale May 1, 2025 and support until at least May 2030, custom policy migration quote [4]; External ID 50,000 MAU free tier [15]; identity verification feature-by-license table (Face Check add-on, Suite and E7 included; recovery and profiles P1; risk-based P2; LCW onboarding Governance) [15]; quick setup limits (2 RPS, six months, no EDU) [10]; Face Check threshold 50 to 100, default 70 [12]; what's new entries (Teams meetings preview, Key Vault RBAC, P-256K retirement July 1, 2026, account recovery GA May 2026) [13].
- No corrections needed.

### Round B: critic/SEO/expert 2026-12-08

- Meta description was 156 characters (labelled 155); rewritten to 149.
- Expert fix: authentication approach table row renamed to "Passkeys (sign-in or MFA)" (native authentication supports MFA through Conditional Access, just not passkeys); added that Native Authentication API V2 and Bring Your Own UX are preview and that native authentication creates no Entra browser session [3].
- Removed filler ("moved from a niche feature to a core part ...") and clarified the help desk link to the MFA fatigue and passkey units.
- Last unit: no next link; conclusion points to units 1 and 8 for review and to the course page for the final test and certificate. Course page linked 2x; prev (unit 19) link correct.
- Open: ID verification profiles preview status (see Round A).
- Word count (`wc -w`, H1 to end of conclusion): 3,836. No exam codes, no certification names, no em dashes, no YouTube links.
