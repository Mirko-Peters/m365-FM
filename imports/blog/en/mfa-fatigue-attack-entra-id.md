---
title: "MFA Fatigue Attack: What It Is and How Entra ID Stops It"
summary: "An MFA fatigue attack floods a user with sign-in prompts until they approve one. Here is how Entra ID number matching, context and passkeys stop it."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [mfa-fatigue, number-matching, microsoft-authenticator, phishing-resistant-mfa, passkey, microsoft-entra-id-protection]
video: RuKz3LFDAvc
video_title: "Why Your MFA is Still Failing: The Truth About MFA Fatigue"
video_date: 2026-12-04
keypoints:
  - "An MFA fatigue attack starts with a stolen password and sends repeated push prompts until the user approves one out of habit, annoyance or confusion."
  - "Number matching is enabled for all Microsoft Authenticator push notifications, and users can't opt out of it."
  - "Authenticator can show the requesting application name and the location based on the sign-in IP address, but an admin has to enable both settings."
  - "Users who report an MFA prompt as suspicious are set to High User Risk in Microsoft Entra ID."
  - "Report suspicious activity replaced the legacy Fraud alert, Block/unblock users and Notifications features, which were removed on March 1, 2025."
  - "Passkeys (FIDO2) use origin-bound public key cryptography, so there is no prompt to approve and nothing a fake sign-in page can relay."
faq:
  - q: "What should a user do after an unexpected Authenticator prompt?"
    a: "Deny it and report it as suspicious, then tell IT. An unexpected prompt usually means someone already has the password. The admin should reset the password, revoke sessions and check the sign-in logs for the source of the attempt."
  - q: "Does number matching work with the NPS extension and AD FS?"
    a: "NPS doesn't support number matching. The latest NPS extension can use TOTP codes instead of Approve/Deny if the user has a TOTP method registered. The AD FS adapter requires number matching on supported, patched Windows Server versions; on older versions users still see Approve/Deny."
  - q: "Is a user who reports a passwordless prompt also set to high risk?"
    a: "No. Microsoft documents that a user isn't reported as High Risk if they perform passwordless authentication. The high user risk path applies to reports on MFA prompts that follow a password."
  - q: "Do I need Microsoft Entra ID P2 to react to reported MFA prompts?"
    a: "Not to receive the signal. With Microsoft Entra ID P1 you can use the risk detection events to find and disable affected users manually or automate it with Microsoft Graph. P2 adds risk-based Conditional Access, which can block high-risk users or require a password reset automatically."
  - q: "Does Apple Watch support number matching?"
    a: "No. Number matching isn't supported for push notifications on Apple Watch or Android wearables. Users have to approve these notifications on their phone instead."
---

An MFA fatigue attack is a sign-in attack in which someone who already has a user's password triggers push notification after push notification until the user taps Approve. In Microsoft Entra ID, number matching, additional context in Microsoft Authenticator and the Report suspicious activity setting blunt the attack. Passkeys remove it entirely, because there is no prompt to approve.

The attack doesn't break MFA. It asks the user to complete MFA for the attacker. That is why it works on tenants that proudly report "MFA enabled for everyone".

## What is an MFA fatigue attack?

An MFA fatigue attack, also called MFA bombing or push spamming, abuses push-based MFA by repeating sign-in attempts until a tired, distracted or annoyed user approves one.

The sequence is simple:

1. The attacker gets a valid password from a leak, password spray or phishing page.
2. They sign in repeatedly. Each attempt sends a push notification to the user's phone.
3. Prompts arrive late at night, early in the morning or in a burst during a busy meeting.
4. Sometimes a fake "IT support" call or message tells the user to approve the prompt to make it stop.
5. One approval is enough. The attacker gets a session, and MFA is recorded as satisfied.

The factor itself works exactly as designed. The weak point is a security decision handed to a human at the worst possible moment. Every classic MFA prompt asks a question ("Is this you?"), and questions can be answered wrongly.

## How do you stop an MFA fatigue attack in Entra ID?

Microsoft Entra ID uses four layers: number matching, additional context, user reporting with risk-based response, and phishing-resistant methods that don't rely on approval at all.

| Control | What it stops | Configuration | Limit |
|---|---|---|---|
| Number matching | Blind taps on Approve | Enabled for all Authenticator push notifications, no opt-out | Not on Apple Watch or Android wearables; not supported by NPS |
| Additional context (app name, location) | Approving a sign-in from an unexpected app or place | Admin enables both settings in the Authenticator policy | Not supported for NPS or AD FS |
| Report suspicious activity | An attack that goes unnoticed | Admin sets it to Enabled under Authentication methods > Settings | Remediation needs SSPR, scripts or P2 risk policies |
| Passkeys (FIDO2) and other phishing-resistant MFA | Push spam and relayed sign-ins | Passkey policy plus Conditional Access authentication strength | Needs registration; Conditional Access needs Entra ID P1 |

## Does number matching stop MFA fatigue?

Number matching stops blind approval, which is the core of MFA fatigue. The user has to type the number shown on the sign-in screen into Authenticator. An attacker who spams prompts from another location can't give the user that number, so a reflex tap no longer completes the sign-in.

Microsoft states that number matching is enabled for all Authenticator push notifications and that users can't opt out. Self-service password reset with Authenticator also requires it. Exceptions to know:

- **Wearables:** Apple Watch and Android wearables don't support number matching, so users approve on the phone.
- **NPS extension:** NPS doesn't support number matching. The latest extension can use TOTP codes instead of Approve/Deny.
- **AD FS:** The adapter requires number matching only on patched, supported Windows Server versions.

My assessment: number matching doesn't help against adversary-in-the-middle (AiTM) phishing. The fake page relays the real sign-in and shows the user the real number, which the user then types in good faith. Number matching fixes fatigue, not phishing.

## How do you turn on additional context in Microsoft Authenticator?

Additional context shows the name of the requesting application and the location based on the IP address the sign-in came from. A user in Berlin who sees a prompt from another country for an app they didn't open has a clear reason to deny it.

In the Microsoft Entra admin center, go to **Entra ID** > **Authentication methods** > **Microsoft Authenticator**. On the **Configure** tab, set **Show application name in push and passwordless notifications** and **Show geographic location in push and passwordless notifications** to **Enabled**, choose the target group and save. You need at least the Authentication Policy Administrator role.

Don't rely on **Microsoft managed** here. Microsoft documents that the Microsoft-managed state for application name and location is currently Disabled.

## How should users report an MFA fatigue attack?

Users should deny the prompt and report it. With **Report suspicious activity** enabled under **Entra ID** > **Authentication methods** > **Settings**, users can flag an unknown MFA prompt in Authenticator or on their phone. Microsoft Entra ID then sets the user to **High User Risk** and logs the risk detection **User Reported Suspicious Activity**.

What happens next depends on licensing:

- **Microsoft Entra ID P2:** a risk-based Conditional Access policy can block high-risk users or require a password reset.
- **Microsoft Entra ID P1:** use the risk detection events to disable affected users manually, or automate password reset and session revocation with Microsoft Graph.

This feature replaced Fraud alert, Block/unblock users and Notifications, which Microsoft removed on March 1, 2025. If your runbooks still mention fraud alerts, update them.

My rule of thumb: treat every reported prompt as a confirmed password leak. Reset the password first and investigate second.

## Why are passkeys the real fix for MFA fatigue?

Passkeys remove the decision the attack depends on. Microsoft describes passkeys (FIDO2) as using origin-bound public key cryptography with local user interaction: the user unlocks a private key with a biometric or PIN on their own device, and the key only works for the site it was registered for.

That changes two things:

- **No push to spam.** An attacker with a password can't trigger a prompt that unlocks the passkey on the user's device.
- **No relay.** A fake sign-in page on another domain can't get a valid signature, because passkeys only release secrets to the relying party they were registered with.

The built-in **Phishing-resistant MFA** authentication strength in Conditional Access allows FIDO2 security keys, Windows Hello for Business or platform credential, and multifactor certificate-based authentication. Microsoft Authenticator push and phone sign-in aren't in that strength.

My recommendation: keep number matching and additional context as the baseline for everyone, then require the Phishing-resistant MFA strength for admins first and expand to all users as passkey registration grows. For the rollout itself, see [what a passkey is](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-passkey-fido2-explained/), and for gaps outside MFA see [how to prevent MFA bypass](https://www.m365.fm/community/u/mirko-p/blog/prevent-mfa-bypass-microsoft-365-dynamics-365/).

## How do you detect an MFA fatigue attack?

Watch for bursts of failed or denied MFA attempts for one user, sign-ins from unusual locations right after a password change, and reports of unexpected prompts at the help desk. A user who calls about "random Authenticator requests" is describing an attack in progress, not a broken app. Real delivery problems look different; [this guide on Authenticator sign-in requests](https://www.m365.fm/community/u/mirko-p/blog/microsoft-authenticator-sign-in-request-not-arriving-fixes/) covers those.

Related entities: [MFA fatigue attack](https://www.m365.fm/entity/mfa-fatigue/), [number matching](https://www.m365.fm/entity/number-matching/).

## Sources

- https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-mfa-number-match
- https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-mfa-additional-context
- https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-default-enablement
- https://learn.microsoft.com/en-us/entra/identity/authentication/howto-mfa-mfasettings
- https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-passkeys-fido2
- https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths
