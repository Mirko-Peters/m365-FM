---
title: "Microsoft Entra ID Protection: How It Works and Scores Risk"
summary: "Microsoft Entra ID Protection scores every sign-in and user as low, medium or high risk and hands that score to Conditional Access to allow, challenge or block."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [microsoft-entra-id-protection, conditional-access, microsoft-entra-id-p2, mfa, entra-id]
video: 4m9gBbFE3yk
video_title: "Stop Identity Attacks: How Microsoft Entra ID Protection Works"
video_date: 2026-12-03
keypoints:
  - "Microsoft Entra ID Protection detects, investigates and remediates identity-based risk and feeds it to Conditional Access or a SIEM tool."
  - "Sign-in risk is the probability that one authentication request is not from the account owner. User risk is the risk that the account itself is compromised."
  - "Risk levels are low, medium and high. Leaked credentials and verified threat actor IP detections are always high."
  - "Real-time detections appear in reports within 5 to 10 minutes. Offline detections can take up to 48 hours, so a risk level can change later."
  - "Low risk ages out after six months. Medium and high risk stay until someone remediates or dismisses them."
  - "Full ID Protection requires Microsoft Entra ID P2 or Microsoft Entra Suite. Microsoft 365 E5 includes P2; E3 and Business Premium include only P1."
faq:
  - q: "Is Microsoft Entra ID Protection the same as Azure AD Identity Protection?"
    a: "Yes. It is the same service under the Microsoft Entra name. Older training material and scripts still say Azure AD Identity Protection, but the feature set and the risk reports are the ones now documented under Microsoft Entra ID Protection on Microsoft Learn."
  - q: "Do the old Identity Protection risk policies still work?"
    a: "Don't rely on them. Microsoft Learn lists October 1, 2026 as the retirement date of the legacy user risk and sign-in risk policies configured in ID Protection and tells you to migrate them to Conditional Access. Create equivalent user risk and sign-in risk policies in Conditional Access, then set the old policies to Disabled."
  - q: "What happens to users who are not registered for MFA when a risk policy fires?"
    a: "They can't self-remediate. Microsoft Learn says users who aren't registered for multifactor authentication are blocked and need an administrator, for example a temporary password. Get everyone registered before you switch risk policies on."
  - q: "Does a password change on-premises clear user risk?"
    a: "Only if password hash synchronization is on and the setting Allow on-premises password change to reset user risk is enabled under ID Protection settings. It is opt-in. Without it, hybrid users have to complete the secure password change in the cloud flow."
  - q: "Which role do I need to dismiss risk or confirm a compromise?"
    a: "Security Operator can view the reports, dismiss user risk, confirm a sign-in safe and confirm compromise. Security Reader can only view. Creating risk-based Conditional Access policies needs at least the Conditional Access Administrator role."
---

Microsoft Entra ID Protection is the part of Microsoft Entra ID that scores every sign-in and every user for risk, using detections such as leaked credentials, password spray and anonymous IP addresses. It rates that risk as low, medium or high and passes it to Conditional Access, which then allows the sign-in, asks for MFA or a secure password change, or blocks it.

In short, it works in four steps:

1. **Detect:** sign-ins and accounts are checked against risk detections, in real time or offline.
2. **Score:** each risky sign-in and each risky user gets a level of low, medium or high.
3. **Enforce:** Conditional Access policies with a sign-in risk or user risk condition decide what happens.
4. **Remediate:** the user clears the risk with MFA or a secure password change, or an admin dismisses or confirms it.

## What does Microsoft Entra ID Protection detect?

It detects, investigates and remediates identity-based risk. Microsoft Learn describes its findings as input for "tools like Conditional Access to make access decisions" or for a SIEM tool for further investigation.

The detections come from what Microsoft calls "the analysis of trillions of signals each day from Active Directory, Microsoft Accounts, and in gaming with Xbox". Examples:

- **Anonymous IP address:** a sign-in from Tor or an anonymous VPN.
- **Password spray:** triggered only when an attacker successfully validates a user's password. Failed spray attempts do not create a detection.
- **Leaked credentials:** the user's valid credentials turned up in a known breach.
- **Unfamiliar sign-in properties:** the sign-in does not match the user's history. New users go through a learning period of at least five days.

If you still see the name Azure AD Identity Protection, it is the same service. The background on that rename is in our article on [Azure AD vs Microsoft Entra ID](https://www.m365.fm/community/u/mirko-p/blog/azure-ad-vs-microsoft-entra-id-name-change-explained/).

## What is the difference between sign-in risk and user risk?

Sign-in risk is the probability that one authentication request is not from the account owner. User risk is the risk that the account itself is compromised. The two need different fixes, which is why Conditional Access treats them as separate conditions.

| Aspect | Sign-in risk | User risk |
|---|---|---|
| Question asked | Is this one sign-in really the owner? | Is this account in someone else's hands? |
| Typical trigger | Anonymous IP, unfamiliar sign-in properties | Leaked credentials, risk building up across sign-ins |
| Recommended level (Learn) | Medium and high | High |
| Recommended control | Require MFA (authentication strength) | Require risk remediation |
| Self-remediation | Complete MFA | MFA plus secure password change, or session revocation for passwordless users |

A risky user is reported when the user has one or more risky sign-ins, or when one or more risk detections are reported on the account. So unresolved sign-in risk feeds the user's risk over time.

## What do the low, medium and high risk levels mean?

Risk levels are confidence readings, calculated by machine learning, of how likely it is that someone unauthorized knows the user's credentials.

- **High:** Microsoft is highly confident the account is compromised. Leaked credentials and verified threat actor IP detections are always high, because Microsoft has proof.
- **Medium:** one or more moderate anomalies, with less confidence.
- **Low:** anomalies are present, with lower confidence still.

Timing matters. Real-time detections appear in the reports within 5 to 10 minutes and can be remediated during the sign-in. Offline detections take up to 48 hours, so a sign-in that looked fine yesterday can carry risk today. Low risk ages out after six months. Medium and high risk stay until someone remediates or dismisses them.

My rule of thumb: an empty Risky users report on day one is rarely the truth. Check it again after two days, once the offline detections have arrived.

## How does Microsoft Entra ID Protection work with Conditional Access?

ID Protection produces the risk; Conditional Access decides what happens. Risk policies are configured as Conditional Access policies that use the user risk or sign-in risk condition, not in the old ID Protection policy blade. Microsoft Learn lists October 1, 2026 as the retirement date of the legacy risk policies configured in ID Protection. If your tenant still has them, create equivalent Conditional Access policies in report-only mode, turn them on, and then set the old policies to **Disabled**.

Microsoft's recommended setup is a user risk policy at high with **Require risk remediation** and a sign-in risk policy at medium and high that requires multifactor authentication, both with sign-in frequency set to every time. Require risk remediation adapts to the user: people with a password get MFA and then a secure password change; passwordless users have their sessions revoked and must sign in again.

If you are new to how the two fit together, read [MFA vs Conditional Access](https://www.m365.fm/community/u/mirko-p/blog/mfa-vs-conditional-access-what-is-the-difference/) first.

## How is risk remediated?

In most cases, the user clears it. After a successful MFA prompt, sign-in risk moves from "At risk" to "Remediated". For user risk, the secure password change does the same.

ID Protection can also dismiss risk on its own when the user provides a second factor or when later assessment finds the sign-in no longer risky. Microsoft additionally blocks very high-confidence risky sign-ins itself, most often legacy authentication; users see error 50053.

When self-remediation is not possible, an admin can generate a temporary password, require a password change, dismiss the risk or confirm the user compromised.

My recommendation: revoke sessions every time you confirm a compromise. A new password does not end a session an attacker already holds.

## Which license do you need for Microsoft Entra ID Protection?

Full ID Protection requires Microsoft Entra ID P2 or Microsoft Entra Suite. Microsoft 365 E5 includes P2. Microsoft 365 E3 and Business Premium include only P1.

| Capability | Free / P1 | P2 or Entra Suite |
|---|---|---|
| Risk-based Conditional Access policies | Not available | Available |
| Risky users report | Medium and high only, no details or history | Full |
| Risk detections report | Not in Free; limited in P1 | Full |
| Premium detections | Shown as "Additional risk detected" | Full detail |
| Users at risk detected alerts | Not available | Available |

Detections from Microsoft Defender products also need the matching Defender license. The plan comparison in [Microsoft 365 licensing explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-licensing-explained-business-enterprise-e3-e5-add-ons/) helps if you are unsure what your tenant has.

## What should you set up before enforcing risk policies?

- **MFA registration first.** Users who are not registered are blocked and need an admin.
- **Password writeback for hybrid users**, so the secure password change works.
- **Exclude emergency access accounts** from every risk policy.
- **Clean up existing risk** before you switch anything on. Otherwise, long-standing medium and high risk hits users on day one.
- **Start in report-only mode**, then turn the policy on.

## Sources

- [What is Microsoft Entra ID Protection? (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-protection/overview-identity-protection)
- [Risk detections (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-protection/concept-identity-protection-risks)
- [Risk detection types and levels (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-protection/concept-risk-detection-types)
- [Configure and enable risk policies (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-configure-risk-policies)
- [Remediate risks and unblock users (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-remediate-unblock)
- [Investigate risk (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-investigate-risk)
- [Microsoft Entra plans and pricing (Microsoft)](https://www.microsoft.com/en-us/security/business/microsoft-entra-pricing)
