---
title: "Microsoft Entra Verified ID: What It Is and When to Use It"
summary: "Microsoft Entra Verified ID issues and checks signed digital credentials that prove a fact about a person, like employment or training, beyond MFA sign-in."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [microsoft-entra-verified-id, verifiable-credentials, face-check, microsoft-authenticator, access-packages, entitlement-management]
video: poaROHdnO5M
video_title: "Microsoft Entra Verified ID   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Microsoft Entra Verified ID is an issuance and verification service for W3C Verifiable Credentials signed with the did:web method."
  - "Every Verified ID exchange has three roles: the issuer creates the credential, the holder keeps it, and the verifier asks to see it."
  - "Microsoft Authenticator is the wallet for Verified ID credentials. Face Check works only with Microsoft Authenticator."
  - "Face Check compares a live selfie with the photo claim in the credential. The verifier receives only the match result, not the selfie."
  - "Quick setup needs a custom domain in the Entra tenant and limits issued credentials to a validity of at most six months."
  - "Requiring a Verified ID in an access package policy needs Microsoft Entra ID Governance or Microsoft Entra Suite licenses."
faq:
  - q: "Do I need a special license to use Microsoft Entra Verified ID?"
    a: "Microsoft's FAQ says there are no special licensing requirements to issue verifiable credentials. Face Check is a premium feature: it's included in Microsoft Entra Suite, otherwise you enable the Face Check add-on. Requiring a Verified ID in an access package needs Microsoft Entra ID Governance or Microsoft Entra Suite licenses."
  - q: "Can a user change the claims in a Verified ID credential?"
    a: "No. The issuer signs the credential with its decentralized identifier, and the verifier validates that signature against the issuer's public key. If anyone changes a claim, the signature no longer matches and the verification fails."
  - q: "Can I revoke a Verified ID credential?"
    a: "Yes, if the credential type has an indexed claim. Only one claim can be indexed, and without one you can't search for and revoke credentials. Credentials issued before you added the indexed claim aren't searchable. After revocation, the Request Service API reports the credential as REVOKED to the verifier."
  - q: "How much traffic can a Verified ID quick setup tenant handle?"
    a: "Quick setup uses a shared signing key that Microsoft manages per region. Microsoft documents a limit of two requests per second per tenant for issuance and verification. If that, or the six-month validity limit, doesn't fit, use the advanced setup."
  - q: "Is the Face Check selfie stored anywhere?"
    a: "No. Microsoft states that the selfie is discarded after processing and isn't stored by Microsoft Authenticator, Verified ID or Azure AI services. The verifier application doesn't receive the image, only the result of the match."
---

Microsoft Entra Verified ID is Microsoft's service for issuing and verifying signed digital credentials. A credential proves a specific fact about a person, such as current employment, a completed course or a checked government ID. Use it when a decision depends on that fact. Keep using Entra ID, MFA and passkeys for sign-in, because Verified ID doesn't replace them.

## What is Microsoft Entra Verified ID?

Microsoft Entra Verified ID is an issuance and verification service with a REST API for W3C Verifiable Credentials signed with the `did:web` method. It lets organizations issue claims, lets people present them, and lets other organizations verify them.

A [verifiable credential](https://www.m365.fm/entity/verifiable-credentials/) is a signed digital card. The facts on it are called claims: a name, an employee number, a course name, a photo, an issue date. The issuer decides which claims go on the card.

Microsoft implements open standards, including W3C Decentralized Identifiers, W3C Verifiable Credentials and DIF Presentation Exchange. "Decentralized" doesn't mean nobody is in charge. It means the proof doesn't have to live in one central system that every verifier must call.

## How do issuer, holder and verifier work together?

Every [Verified ID](https://www.m365.fm/entity/microsoft-entra-verified-id/) exchange has three roles. The issuer creates the credential, the holder keeps it, and the verifier asks to see it.

- **Issuer:** an organization that can honestly confirm a fact, such as an employer, a university, a training provider or an identity verification partner. It checks its own source (HR record, course result) before issuing.
- **Holder:** the person named in the credential. The credential sits in [Microsoft Authenticator](https://www.m365.fm/entity/microsoft-authenticator/), which acts as the wallet. The holder reviews each presentation request and approves or declines it.
- **Verifier:** the organization that needs the fact for one decision. It typically shows a QR code that the holder scans with Authenticator.

The verifier validates the issuer's signature against the issuer's public key. If someone changed a claim, the check fails. So the verifier usually doesn't need to contact the issuer.

## When should you use Verified ID instead of MFA?

MFA and Verified ID answer different questions. MFA asks "does this person control the sign-in method?" Verified ID asks "did a trusted organization confirm this fact about this person?"

| Question | Entra ID sign-in with MFA or passkey | Microsoft Entra Verified ID | Verified ID with Face Check |
|---|---|---|---|
| What it proves | Control of a sign-in method | A signed fact from a trusted issuer | The presenter matches the credential photo |
| Needs a directory account | Yes | No, the holder needs a wallet | No, but needs a photo claim |
| Typical use | Daily access to Microsoft 365 | Training proof, employment proof, contractor checks | Account recovery, remote onboarding, privileged access |
| Wallet | Not applicable | A digital wallet, typically Microsoft Authenticator | Microsoft Authenticator only |
| Replaces sign-in | Not applicable | No | No |

Rule of thumb: if the question is "may this account sign in," use Entra ID with MFA. If it's "is this fact about the person true right now," use Verified ID. Add Face Check when you also need to know who holds the phone.

## When should you use Face Check with Verified ID?

Use [Face Check](https://www.m365.fm/entity/face-check/) when the cost of impersonation justifies an extra step. A signed credential proves the record is real. It doesn't prove that the person holding the phone is the person on the record.

Face Check compares a live selfie with the photo stored in the credential, using Azure AI services. You can set the confidence threshold as an integer between 50 and 100. The default is 70. Microsoft states that at the minimum score of 50, the chance that the selfie isn't the rightful owner is one in 100,000. Below the threshold, the presentation fails, and the verifier doesn't receive the score.

A few requirements to plan for:

- The credential needs a photo claim. Microsoft recommends a clear photo of at least 200 x 200 pixels. The photo in the credential can be at most 1 MB.
- Face Check is a premium feature. It's included in Microsoft Entra Suite. Without the Suite, you enable the Face Check add-on and associate an Azure subscription with the tenant.
- Face Check works only with Microsoft Authenticator, to prevent injection attacks.

My recommendation: use Face Check for account recovery, remote onboarding and privileged role requests. Don't put it in front of routine access, because people notice the extra effort and start looking for workarounds.

## How do you set up Microsoft Entra Verified ID?

Quick setup is the fastest way to start with Microsoft Entra Verified ID. In the Microsoft Entra admin center, select **Verified ID** > **Setup** > **Get started**, then pick the domain if your tenant has more than one.

Quick setup needs the Authentication Policy Administrator role and a custom domain registered in the tenant. It handles signing keys, registers your decentralized ID, verifies domain ownership and creates a default workplace credential that employees can get from their MyAccount page.

Know the limits before you build on it:

- Microsoft manages a shared signing key per region, so you don't deploy Azure Key Vault.
- Issued credentials can be valid for at most six months.
- Issuance and verification are limited to two requests per second per tenant.
- Quick setup isn't supported in EDU tenants.

If those limits don't fit, use the advanced setup.

## How does Verified ID work with access packages?

You can require a Verified ID in an [access package](https://www.m365.fm/entity/access-packages/) policy. The requester presents the credential during the request, and approvers see the claims that were presented.

In the Microsoft Entra admin center, go to **ID Governance** > **Entitlement management** > **Access package**, and add the issuer and credential type under **Required Verified Ids** on the **Requests** tab. You can also select **Require Face Check**. This needs Microsoft Entra ID Governance or Microsoft Entra Suite licenses. If you add several credential types or issuers to one policy, users must present all of them. For alternatives, create separate policies.

For the basics of catalogs and policies, see [Entra access packages and entitlement management explained](https://www.m365.fm/community/u/mirko-p/blog/entra-access-packages-and-entitlement-management-explained/).

## What should you plan before deploying Verified ID?

Start with one decision that already costs time or creates risk, such as help desk recovery calls or training certificates sent by email.

Then answer these questions in writing:

1. Which organization is allowed to issue the proof, and do you trust it?
2. Which claims does the credential need, and nothing more?
3. How long should it stay valid, and who revokes it when the fact changes?
4. Which claim is indexed? Revocation only works with an indexed claim, and credentials issued before you add one stay unsearchable.
5. What happens when a user has no supported phone or loses it? Make sure users can [set up Microsoft Authenticator](https://www.m365.fm/community/u/mirko-p/blog/set-up-microsoft-authenticator/) again.

Decide who revokes the proof before you issue the first credential. That governance question decides whether a Verified ID design still works after the pilot.

## Sources

- https://learn.microsoft.com/en-us/entra/verified-id/decentralized-identifier-overview
- https://learn.microsoft.com/en-us/entra/verified-id/using-facecheck
- https://learn.microsoft.com/en-us/entra/verified-id/verifiable-credentials-configure-tenant-quick
- https://learn.microsoft.com/en-us/entra/id-governance/entitlement-management-verified-id-settings
- https://learn.microsoft.com/en-us/entra/verified-id/verifiable-credentials-faq
- https://learn.microsoft.com/en-us/entra/verified-id/how-to-issuer-revoke
