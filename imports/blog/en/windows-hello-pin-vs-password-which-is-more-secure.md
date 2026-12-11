---
title: "Windows Hello PIN vs Password: Why a Short PIN Is More Secure"
summary: "Windows Hello PIN vs password: the PIN is more secure because it only works on one device, never leaves it and is guarded by TPM anti-hammering."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [windows-hello-for-business, phishing-resistant-mfa, mfa, passkey, intune]
video: 35CrqAetUWA
video_title: "Why a 4-Digit PIN is Stronger Than a 14-Character Password"
video_date: 2026-11-30
keypoints:
  - "A Windows Hello PIN only unlocks a private key on one device. A password works from any machine and is sent to a server."
  - "The PIN is never sent to the identity provider and isn't stored on a server, so there is no password database to breach or phish."
  - "TPM 2.0 locks after 32 failed authorizations and forgets one failure every 10 minutes, so guessing at machine speed is impossible."
  - "Windows blocks PINs with a constant step between digits, such as 1111 or 1234. That rule covers 100 PINs of any length."
  - "The Intune tenant-wide default for a Windows Hello for Business PIN is six digits; admins can lower it to four or allow up to 127 characters."
  - "You can't turn off the PIN and keep biometrics. The PIN is the fallback that replaces the password."
faq:
  - q: "Does a Windows Hello PIN count as MFA in Microsoft Entra ID?"
    a: "Yes. Microsoft describes Windows Hello for Business as two-factor authentication: a key bound to the device plus a PIN or biometric. In Conditional Access, Windows Hello for Business is part of the built-in Phishing-resistant MFA authentication strength, so users often see fewer extra prompts after setup."
  - q: "What happens if someone steals my laptop and knows my PIN?"
    a: "Then they hold both factors, which is why PIN hygiene still matters. Report the device at once so IT can disable or wipe it in Intune and revoke sessions. BitLocker and a locked screen buy time, but the PIN is a real secret on that device and should not be shared or written on the laptop."
  - q: "Should I change my Windows Hello PIN regularly?"
    a: "Usually not, in my experience. The PIN only works on one device and is protected by TPM lockout, so regular forced changes add little and push people toward predictable patterns. The Intune enrollment policy defaults to 41 days; I turn PIN expiration off unless a compliance framework requires it."
  - q: "Is the Windows Hello PIN the same as my BitLocker PIN?"
    a: "No. They are separate secrets. Both rely on TPM anti-hammering, but the Windows Hello PIN unlocks your sign-in key, while a BitLocker startup PIN unlocks the drive before Windows starts."
  - q: "Does the PIN help against phishing pages?"
    a: "Yes. A phishing page can ask you to type a PIN, but that PIN is useless away from your device. Sign-in happens by the private key signing a challenge, and that key can't be typed into a website or exported from the TPM."
---

In the Windows Hello PIN vs password comparison, the PIN is more secure, even at only four to six digits. The PIN never leaves your device and only unlocks a private key stored in the TPM chip. A password is a shared secret that works from any computer, travels to a server and can be phished or leaked in a breach.

That sounds backwards, because we were trained that longer always means stronger. This article explains why the comparison is about where the secret works, not how many characters it has, and which PIN rules I set for clients in Microsoft Intune.

## Windows Hello PIN vs password: what's the difference?

A password proves who you are to a server. A Windows Hello PIN proves who you are to your own device, which then signs in for you with a cryptographic key. Microsoft puts it plainly in the Windows Hello for Business FAQ: the claim "a PIN is stronger than a password" is not about entropy, it's about replacing a symmetric secret with a key pair.

| | Password | Windows Hello PIN |
|---|---|---|
| Where it works | Any device, any browser, anywhere | Only on the device where it was created |
| Sent over the network | Yes, to the identity provider | No, never transmitted |
| Stored on a server | Yes, as a hash | No |
| What an attacker needs | The password (plus MFA, if enabled) | Your physical device and the PIN |
| Brute-force protection | Account lockout on the server | TPM anti-hammering on the chip |
| Phishable | Yes, by a fake sign-in page | No, the key can't be typed anywhere |
| Effect of a password change | Everything must be updated | No effect on PIN sign-in |

## Why is a 4-digit PIN stronger than a long password?

Because a stolen PIN is useless without the device. A stolen password is useful to anyone. Microsoft names three reasons:

- **The PIN is tied to one device.** Without that exact hardware it opens nothing.
- **The PIN is local.** It is never sent to the identity provider and is not stored on a server, so there is no database to breach.
- **The PIN is backed by hardware.** It unlocks a private key that the TPM generated and that can't be exported.

During setup, Windows creates a key pair. The private key stays in the TPM, the public key is registered with Microsoft Entra ID or Active Directory. Each gesture, whether PIN, face or fingerprint, gets its own protector key that wraps the authentication key. At sign-in, the device signs a challenge and the server checks it against the public key. Microsoft calls this two-factor authentication: something you have (a device-bound key) plus something you know or are (PIN or biometric).

The practical result: if your identity provider or a website you use is breached, there's no credential to steal. If you change your password, PIN sign-in keeps working, because it never used the password.

## How does TPM anti-hammering stop PIN guessing?

The TPM chip, not Windows, counts wrong guesses and refuses to continue after a limit. That is why four digits survive a brute-force attempt that would crack a short password offline in seconds.

According to Microsoft's TPM fundamentals page, Windows configures a TPM 2.0 to lock after 32 authorization failures and to forget one failure every 10 minutes. After 320 minutes without failures, the counter is back to zero. On top of that, the Windows Hello credential provider adds its own friction. After three wrong PINs the user must type the challenge phrase A1B2C3 to get one more try, then the provider is disabled until reboot. Repeated reboots lead to lockouts of 1, 2 and then 10 minutes, growing from there.

If the TPM locks the key material, the user has to reset the PIN, which means signing in again with MFA. All keys and certificates tied to the old PIN are removed.

My rule of thumb: an attacker who can try only a few dozen guesses per day doesn't get through even 10,000 four-digit combinations in any useful time. An attacker with a leaked password list tries millions per hour against cloud sign-in pages.

## What are the Windows Hello for Business PIN rules?

Windows blocks simple PINs automatically, and admins set length and character rules through Intune or Group Policy. The simple-PIN check rejects any PIN with a constant step between digits, so 1111 and 1234 are refused, while 1231 is allowed. This always adds up to 100 blocked PINs, whatever the length, and it doesn't apply to alphanumeric PINs.

For the tenant-wide Windows Hello for Business policy in Intune (Devices > Enrollment > Windows > Windows Hello for Business), Microsoft documents these defaults:

| Setting | Default | Range |
|---|---|---|
| Minimum PIN length | 6 | 4 to 127 |
| Maximum PIN length | 127 | up to 127 |
| Lowercase, uppercase, special characters | Not allowed | Not allowed, Allowed, Required |
| Remember PIN history | Last 5 PINs | configurable |
| Use a TPM | Required | Required or Preferred |

For targeted policies, Microsoft now points to Endpoint security > Account protection or the Settings catalog. The old Identity protection configuration profile is deprecated and can no longer be created.

My recommendation: keep six digits, keep the TPM required, and don't force letters into the PIN. If shoulder surfing worries you, Microsoft suggests trusted signal unlock (multifactor unlock) instead of more PIN complexity. For more on how this fits your MFA plan, see [MFA vs Conditional Access](https://www.m365.fm/community/u/mirko-p/blog/mfa-vs-conditional-access-what-is-the-difference/).

## Is a PIN without a TPM still more secure than a password?

It's still better, but noticeably weaker. Without a TPM, Windows encrypts the private key in software. The PIN still never leaves the device, but the key lacks hardware anti-hammering and tamper resistance.

The Intune enrollment policy requires a TPM by default. In Group Policy, if "Use a hardware security device" isn't configured, Windows prefers the TPM but falls back to software keys when none is usable. I'd enforce the hardware requirement on every corporate device. Windows 11 needs TPM 2.0 anyway.

## Do I still need a PIN if I use face or fingerprint?

Yes. Microsoft states that the PIN can't be disabled while biometrics stay on, because disabling or hiding the PIN credential provider disables biometrics too. The PIN is the fallback that keeps you from going back to a password when a sensor fails or you wear a mask.

Biometric data is stored as an encrypted template on the device and never roams or goes to Microsoft. A device supports up to 10 enrolled users. On capable hardware, Enhanced Sign-in Security isolates face matching in virtualization-based security and uses match-on-sensor fingerprint readers, and Copilot+ PCs have it on by default.

The same Windows Hello unlock also protects passkeys saved on the device, which ties into [passkeys in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/passkeys-in-microsoft-365-admin-setup-entra-id/). Licensing is not a blocker: Microsoft lists [Windows Hello for Business](https://www.m365.fm/entity/windows-hello-for-business/) for Windows Pro, Pro Education, Enterprise E3 and E5, and Education A3 and A5.

## Sources

- [Common questions about Windows Hello for Business (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/faq)
- [How Windows Hello for Business works (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/how-it-works)
- [TPM fundamentals (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/security/hardware-security/tpm/tpm-fundamentals)
- [Windows Hello for Business policy settings (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/policy-settings)
- [Windows Hello for Business settings in Intune (Microsoft Learn)](https://learn.microsoft.com/en-us/mem/intune/protect/windows-hello)
- [Identity protection profile settings in Intune (Microsoft Learn)](https://learn.microsoft.com/mem/intune/protect/identity-protection-windows-settings)
- [Windows Hello Enhanced Sign-in Security (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-hardware/design/device-experiences/windows-hello-enhanced-sign-in-security)
- [Conditional Access authentication strength (Microsoft Learn)](https://learn.microsoft.com/entra/identity/authentication/concept-authentication-strengths)
- [Support for passkeys in Windows (Microsoft Learn)](https://learn.microsoft.com/windows/security/identity-protection/passkeys)
- [Windows security licensing and edition requirements (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/security/licensing-and-edition-requirements)
