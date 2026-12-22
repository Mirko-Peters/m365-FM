---
title: "What Is Multi-Factor Authentication? Factors and Safest Methods"
summary: "Multi-factor authentication (MFA) asks for a second, different kind of proof after the password. The three factor types, methods ranked, and common mistakes."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [mfa, phishing-resistant-mfa, passkey, microsoft-authenticator, number-matching, mfa-fatigue]
video: OaQ4JY-lxMQ
video_title: "Why Your Password is Not Enough: The Truth About MFA"
video_date: 2026-12-05
keypoints:
  - "Multi-factor authentication prompts a user for an additional form of identification during sign-in, such as a code on a phone or a fingerprint scan."
  - "Factors come in three types: something you know (a password), something you have (a phone or hardware key) and something you are (biometrics)."
  - "Two items from the same factor type, such as a password plus a security question, are still single-factor authentication."
  - "A Microsoft Research study found that MFA reduced the risk of account compromise by 99.22%."
  - "Microsoft lists SMS, email OTP and authenticator apps as prone to remote phishing and recommends phishing-resistant methods such as passkeys."
  - "Number matching is enabled for all Microsoft Authenticator push notifications, and users can't opt out of it."
  - "MFA is mandatory for sign-ins to the Azure portal, Microsoft Entra admin center, Intune admin center and Microsoft 365 admin center."
faq:
  - q: "Is a text message code still worth using?"
    a: "Yes, if it is the only option a service offers. Any second factor is better than a password alone. Microsoft notes, though, that SMS codes are prone to remote phishing and recommends moving away from text messages and voice calls, so move to an authenticator app or a passkey as soon as the service supports one."
  - q: "Is a fingerprint or face scan on its own multi-factor authentication?"
    a: "Not by itself, but in passkeys and Windows Hello for Business the biometric unlocks a private key stored on the device. That combines something you have (the device) with something you are, which is why Microsoft treats those methods as strong, phishing-resistant sign-ins."
  - q: "What should I do if I get an MFA prompt I did not start?"
    a: "Deny it. An unexpected prompt usually means someone already has your password and is trying to sign in. Change the password right away, and in a company tell the IT or security team so they can check the sign-in logs."
  - q: "Does staying signed in turn off MFA?"
    a: "No. Keeping a session open only delays the next prompt. It does not remove the requirement. On a shared or borrowed computer always sign out, because an open session can be used by the next person at the keyboard."
  - q: "Do small organizations need a paid license to turn on MFA in Microsoft 365?"
    a: "No. Security defaults require no license and make all users register for MFA with Microsoft Authenticator. Organizations with Microsoft Entra ID P1 or P2 usually use Conditional Access instead, because it lets them decide when and for whom MFA is required."
---

Multi-factor authentication (MFA) is a sign-in process that asks for a second, different kind of proof after your password, such as a code from your phone, an approval in an authenticator app or a fingerprint. A stolen password alone is then no longer enough, because an attacker would also need the device or biometric that proves the second factor. Two-factor authentication (2FA) is the most common form of MFA: exactly two different factors.

## Why is a password alone not enough?

A password is a single secret, and once it leaks it stops being secret everywhere you reused it. Most account takeovers don't guess passwords. They use one that was already phished or leaked. A password manager prevents reuse, but a password is still one kind of proof that can be copied. A Microsoft Research study of Microsoft Entra ID (then Azure Active Directory) users found that MFA reduced the risk of account compromise by 99.22%. Treat that as strong evidence for turning MFA on, not as a guarantee against a targeted attacker.

## What are the three factors in multi-factor authentication?

A factor is one category of evidence that you are who you say you are. Microsoft Learn names three:

- **Something you know:** typically a password or PIN.
- **Something you have:** a trusted device that's not easily duplicated, like a phone or a hardware key.
- **Something you are:** biometrics such as a fingerprint or face scan.

The rule people miss: two items from the same category still count as one factor. A password plus a security question is two things you know, and the answer to "What was your first car?" is often findable online. That setup feels like MFA but isn't.

An SMS code counts as "something you have", because it arrives on your phone. The category is right, but the delivery channel is weak.

## How does multi-factor authentication work at sign-in?

After you enter your password, the service asks for a second proof from a place the attacker shouldn't control. With a code, that is a short-lived one-time value. With an authenticator push, it is an approval on your registered phone.

Passkeys work differently. According to Microsoft Learn, a private key stays on your device and the public key is stored with the website or app. At sign-in, Microsoft Entra ID sends a challenge, you unlock the private key with a PIN or biometric, the authenticator signs the challenge, and Entra ID verifies the signature with the public key. Nothing reusable is typed into a page. For a deeper look, see [What is a passkey?](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-passkey-fido2-explained/).

## Which MFA method is the most secure?

Phishing-resistant methods are the most secure: passkeys, FIDO2 security keys, Windows Hello for Business and certificate-based authentication. Microsoft recommends them because they provide the most secure sign-in experience. Microsoft Learn also states that SMS, email one-time codes and authenticator apps improve security over passwords but are prone to remote phishing, and Microsoft recommends that users move away from text messages and voice calls for MFA.

| Method | Factor type | Phishing-resistant | Main weakness | My rating |
|---|---|---|---|---|
| Security question | Something you know | No | Answers are often public | Not a second factor |
| SMS code or voice call | Something you have | No | SMS codes can be phished; Microsoft recommends moving away from both | Better than nothing |
| Authenticator app code (OATH TOTP) | Something you have | No | Code can be typed into a fake page | Good |
| Authenticator push with number matching | Something you have | No | A user can still be talked into approving | Good |
| Passkey or FIDO2 security key | Have plus know or are | Yes | Needs supported devices and a recovery plan | Best |
| Windows Hello for Business | Have plus know or are | Yes | Tied to the managed Windows device | Best |

My rule of thumb: any MFA beats no MFA, and phishing-resistant MFA beats everything else.

### What does phishing-resistant mean?

Phishing-resistant means the credential can't be relayed by a fake sign-in page. In an adversary-in-the-middle attack, a copied login page forwards your password and your one-time code to the real site in real time, and the attacker keeps the session. A passkey is bound to the origin it was created for, so it only works on the real website or app, and there is no code to pass along. See [phishing-resistant MFA](https://www.m365.fm/entity/phishing-resistant-mfa/) for related topics.

### How does number matching stop MFA fatigue?

MFA fatigue means an attacker who already has the password sends prompt after prompt until the user taps Approve. Number matching makes the user type the number shown on the sign-in screen into Microsoft Authenticator. Microsoft has enabled number matching for all Authenticator push notifications, and users can't opt out of it. Exceptions: push notifications on Apple Watch or Android wearables don't support it, and the NPS extension still shows Approve/Deny unless the user has a TOTP method registered.

## How do you roll out multi-factor authentication in an organization?

Start with a pilot group, then protect the riskiest accounts first: admins, people who can reset passwords and anyone with finance access. In Microsoft 365, part of that decision is already made. Microsoft requires MFA for sign-ins to the Azure portal, Microsoft Entra admin center, Intune admin center and Microsoft 365 admin center, and phase 2 extends enforcement to Azure CLI, Azure PowerShell, the Azure mobile app, IaC tools and REST API endpoints for create, update and delete operations.

Small tenants without Entra ID P1 can use security defaults, which require all users to register for MFA with Microsoft Authenticator notifications. Tenants with P1 or P2 usually use Conditional Access instead. [MFA vs Conditional Access](https://www.m365.fm/community/u/mirko-p/blog/mfa-vs-conditional-access-what-is-the-difference/) explains the difference.

My recommendation for the rollout:

1. Have every user register at least two methods, so a lost phone isn't a lockout.
2. Give admins a passkey or security key, not SMS.
3. Set up emergency access accounts and a recovery process before you enforce anything.
4. Explain the change as protection against attackers, not distrust of employees.

## What are the most common MFA mistakes?

Most MFA failures are habits, not settings:

- **Same-bucket factors:** a security question or second password added to a password.
- **Approving prompts you didn't start:** an unexpected prompt means someone has your password. Deny it and change the password.
- **Forgotten methods:** old phone numbers or unused keys still registered on the account are open doors.
- **SMS-only admins:** the accounts attackers want most get the weakest method.
- **No recovery plan:** a security upgrade turns into an outage the day someone loses a phone.
- **Set and forget:** nobody reads the sign-in logs, where repeated failed prompts show up early.

For the attack side, see [how to prevent MFA bypass in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/prevent-mfa-bypass-microsoft-365-dynamics-365/).

## Sources

- [How it works: Microsoft Entra multifactor authentication](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-howitworks)
- [Authentication methods in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-methods)
- [Passkeys (FIDO2) in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-passkeys-fido2)
- [Number matching in Microsoft Authenticator](https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-mfa-number-match)
- [Mandatory Microsoft Entra multifactor authentication](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mandatory-multifactor-authentication)
- [Security defaults in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults)
- [Phone authentication methods in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-phone-options)
- [How effective is multifactor authentication at deterring cyberattacks? (Microsoft Research)](https://www.microsoft.com/research/publication/how-effective-is-multifactor-authentication-at-deterring-cyberattacks/)
