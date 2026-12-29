---
title: "Deepfake BEC: How to Stop Fake Executive Payment Requests"
summary: "Deepfake BEC uses AI-written emails and cloned voices to trigger payments. Stop it by verifying authority before money moves, not by trusting the message."
status: approved
publish: true
author: mirko-p
date: 2026-12-26
render: v2
topics: [phishing, microsoft-entra-verified-id, face-check, defender-for-office-365, dmarc, separation-of-duties]
video: dwtSvkB40C8
video_title: "Why Email Headers Are No Longer Trust Signals in the Age of AI"
video_date: 2026-12-25
keypoints:
  - "Deepfake BEC is business email compromise in which AI-generated text, voice or video makes a fake payment request believable."
  - "SPF, DKIM and DMARC check domains and message integrity. They don't check whether the sender may approve a payment."
  - "Microsoft detected a BEC campaign in August 2026 with more than a million emails that asked for ACH payments of nearly $50,000."
  - "The FBI advises verifying payment requests and account changes in person or by calling the requester."
  - "Microsoft Entra Verified ID lets a payment workflow require a signed credential before it releases money."
  - "Face Check compares a live selfie with the photo in the credential and only works with Microsoft Authenticator."
faq:
  - q: "Can Microsoft Defender for Office 365 detect a deepfake voice call?"
    a: "Not for ordinary phone calls. Defender can show deepfake detections from Microsoft Teams in advanced hunting, but only if you use an approved detection engine. Third-party detection in Teams is in public preview for scheduled and recurring meetings, not for 1:1, group or PSTN calls. The payment process still needs its own verification step."
  - q: "Is a callback enough to stop deepfake BEC?"
    a: "A callback is the best first control if you dial a number you already have on file. It fails when staff call the number in the email, or accept an incoming call as proof. For high amounts, combine it with a second approver."
  - q: "Does Microsoft Entra Verified ID cost extra?"
    a: "Microsoft lists no special licensing requirement for issuing verifiable credentials. Face Check is a premium feature: it's included in Microsoft Entra Suite, or you pay per verification through an Azure subscription."
  - q: "Can employees recognize a cloned voice?"
    a: "Don't rely on it. The FBI warns that a cloned voice can sound nearly identical to the real person. End the call and dial a number you already have on file."
  - q: "Can suppliers prove who they are with Verified ID?"
    a: "Yes, technically. Your verifier app can list the issuers it accepts, including other organizations. The supplier must be able to issue or obtain such a credential, so keep callbacks for everyone else."
---

Deepfake BEC is business email compromise in which criminals use AI-written messages, cloned voices or fake video to pose as an executive or supplier. To stop it, don't let any message, call or meeting release money. Require proof of authority inside the payment process: a callback to a known number, a second approver and, for high amounts, a verified credential.

## How do AI and deepfakes make BEC attacks easier?

AI removes the clues people were trained to spot. Bad grammar, odd timing and a strange tone used to give fraud away. Now an attacker can write clean text in an executive's style and back it up with a voice message.

Two public examples show the direction:

- **AI-assisted invoices:** Microsoft described a BEC campaign from early August 2026 with more than a million emails. They impersonated CEOs, CFOs and presidents and asked accounts payable staff for ACH payments of nearly $50,000. Microsoft saw signs of AI-assisted templates, but says they don't prove how much of the content AI wrote.
- **Cloned voices:** The FBI warned in December 2025 that criminals impersonate senior US officials with AI-generated voice messages, and that a cloned voice can sound nearly identical to the real person.

The voice messages targeted individuals such as the officials' family members and acquaintances, not finance teams. The same technique could work on an employee who knows the boss's voice.

## Why don't SPF, DKIM and DMARC stop deepfake BEC?

SPF, DKIM and DMARC don't stop deepfake BEC because they check domains, not payment authority. They tell you whether a domain was used correctly. They don't tell you whether a person may approve a payment.

| Control | What it checks | What it can't tell you |
|---|---|---|
| SPF | Is this server allowed to send for the envelope domain? | Whether the visible From address is honest |
| DKIM | Was the signed content changed in transit? | Whether the request inside is legitimate |
| DMARC | Does the From domain align with SPF or DKIM? | Whether the mailbox was taken over |
| Impersonation protection | Does the sender resemble a protected user or domain? | Whether a real sender has payment authority |
| Payment verification | Is this person allowed to approve this action? | Whether the email itself was spoofed |

An attacker can pass all three checks with a lookalike domain they own. A message from a hijacked supplier mailbox can pass them too.

You still need these checks because they help block simple spoofing. The guide to [SPF, DKIM and DMARC](https://www.m365.fm/community/u/mirko-p/blog/spf-vs-dkim-vs-dmarc-differences-microsoft-365/) covers the setup. Defender for Office 365 adds impersonation protection for up to 350 users per anti-phishing policy. Put executives and finance staff on that list first.

## How do you verify a payment request against deepfakes?

Verify the person and their authority through a channel the requester didn't choose. The FBI advises confirming payment requests in person or by calling, especially when account numbers or payment procedures change.

My recommendation is this minimum process, which needs no new software:

1. **The message only opens a case.** An email, chat, call or video meeting can start a payment request. It can't approve one.
2. **Call back on a known number.** Use the number from your supplier record or directory, never the one in the message.
3. **Require two people.** The person who enters a bank change can't be the person who approves it.
4. **Hold bank detail changes.** Pay nothing to a new account until the callback is documented.
5. **Protect the person who says no.** Put in writing that nobody gets in trouble for delaying an urgent request from the CEO.

The last point matters most in practice. Many BEC requests rely on pressure, and pressure works on people who expect to be punished for asking.

## What should you do if a deepfake BEC payment has already gone out?

Contact your bank immediately and ask it to contact the receiving bank. Then have IT secure the affected accounts and report the case. In the United States, the FBI takes reports at ic3.gov.

## What does Entra Verified ID add to payment approval?

[Microsoft Entra Verified ID](https://www.m365.fm/entity/microsoft-entra-verified-id/) lets a workflow ask for cryptographic proof instead of trusting a familiar voice. Your organization issues a signed credential, the approver keeps it in Microsoft Authenticator, and the payment app requests it before releasing the money.

Verified ID doesn't recognize deepfakes. It takes the voice out of the decision: a cloned voice can't present a signed credential.

For the highest risk, add [Face Check](https://www.m365.fm/entity/face-check/). It compares a live selfie with the photo in the credential and includes a liveness check. If the check passes, the payment app gets a confidence score, never the selfie. The default threshold is 70, and you can set it between 50 and 100.

Verified ID isn't a finished anti-fraud product. A developer has to connect your approval app to the Request Service API. If you want the basics first, read [what Entra Verified ID is and when to use it](https://www.m365.fm/community/u/mirko-p/blog/microsoft-entra-verified-id-what-it-is-and-when-to-use-it/).

### How do you design a credential for payment authority?

Issue a credential for the decision, not for the person's employment. "Verified employee" is true for an intern and for the CFO, so it proves nothing about a wire transfer.

A narrow custom credential could look like this:

| Design choice | Example | Why it matters |
|---|---|---|
| Credential type | PaymentApprover | Separate from the general employee credential |
| Claims | Approver ID, approval level, company code, plus a photo if you use Face Check | The app checks only what it needs |
| Accepted issuer | Your organization's DID | An empty list accepts any issuer |
| Validity | Short, such as 30 days | Old authority expires by itself |
| Indexed claim | Approver ID | Without an indexed claim you can't revoke |

Test two settings. The verifier rejects revoked credentials by default, so don't switch that off. Only one claim can be indexed, so choose it before you issue the first credential.

Tie revocation to role changes. When someone leaves treasury, revoke their payment credential the same day, even though they are still an employee.

## Where should you start with deepfake BEC protection?

Start with supplier bank changes, because the process is narrow and the potential damage is high. Test Verified ID there only after callback and dual approval work reliably.

A second candidate is the help desk. Microsoft documents a pattern in which callers prove their identity with a Verified ID and Face Check before an agent resets a password. A caller with a cloned executive voice then gets nothing without the credential.

Plan the exception path too. Someone will lose a phone on the day of an urgent payment. My rule of thumb: the exception must be slower than the normal process and need one more approver. Otherwise attackers will simply ask for the exception.

## Sources

- [Microsoft Security Blog: AI-assisted executive impersonation and invoice fraud](https://www.microsoft.com/en-us/security/blog/2026/09/10/protecting-organizations-ai-assisted-executive-impersonation-invoice-fraud)
- [FBI: Business email compromise](https://www.fbi.gov/how-we-can-help-you/common-frauds-and-scams/business-email-compromise)
- [FBI IC3: Senior US officials impersonated with AI-generated voice](https://www.ic3.gov/PSA/2025/PSA251219)
- [Email authentication in Microsoft 365](https://learn.microsoft.com/en-us/defender-office-365/email-authentication-about)
- [Anti-phishing policies in Microsoft 365](https://learn.microsoft.com/en-us/defender-office-365/anti-phishing-policies-about)
- [Using Face Check with Verified ID](https://learn.microsoft.com/en-us/entra/verified-id/using-facecheck)
- [Verified ID FAQ](https://learn.microsoft.com/en-us/entra/verified-id/verifiable-credentials-faq)
- [Verified ID pricing](https://learn.microsoft.com/en-us/entra/verified-id/verified-id-pricing)
- [Presentation request API](https://learn.microsoft.com/en-us/entra/verified-id/presentation-request-api)
- [Revoke a verifiable credential](https://learn.microsoft.com/en-us/entra/verified-id/how-to-issuer-revoke)
- [Verified help desk with Verified ID](https://learn.microsoft.com/en-us/entra/verified-id/helpdesk-with-verified-id)
- [Third-party deepfake detection in Teams meetings](https://learn.microsoft.com/en-us/microsoftteams/third-party-synthetic-audio-video-detection-meetings)
- [SyntheticMediaDetectionEvents table in advanced hunting](https://learn.microsoft.com/en-us/defender-xdr/advanced-hunting-synthetic-media-detection-events)
