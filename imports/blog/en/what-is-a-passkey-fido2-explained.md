---
title: "What Is a Passkey? Passkeys and FIDO2 Explained for Microsoft 365"
summary: "What is a passkey? A FIDO2 sign-in credential whose private key stays on your device. How it stops phishing, synced vs device-bound, and Entra ID limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [passkey, fido2, phishing-resistant-mfa, entra-id, microsoft-authenticator]
video: e3BSz2a6vic
video_title: "Passkeys and FIDO2   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "A passkey is a FIDO2 sign-in credential made of a key pair: the private key stays on your device, the public key is stored with the service."
  - "FIDO2 is the open standard behind passkeys. WebAuthn is its browser API, and CTAP2 connects security keys and phones to browsers and platforms."
  - "Passkeys are phishing-resistant because they are origin-bound and only answer the site they were registered with."
  - "Synced passkeys live in a cloud provider such as iCloud Keychain or Google Password Manager. Device-bound passkeys never leave one security key or the Authenticator app."
  - "On September 1, 2026, Microsoft began rolling out passkeys as the default authentication experience in Microsoft Entra ID, reaching organizations in stages."
  - "Microsoft-provided SMS and voice authentication in Entra ID retires on February 1, 2027 for most users and on July 1, 2027 for Global Administrators and external users (public cloud dates)."
faq:
  - q: "Is a passkey the same as a password manager entry?"
    a: "No. A password manager stores a secret that you or the manager still type into a page. A passkey stores a private key that signs a challenge on your device and is never sent to the website. Some password managers can store and sync passkeys, but the credential works differently."
  - q: "Does my fingerprint or face get sent to Microsoft when I use a passkey?"
    a: "No. The biometric or PIN only unlocks the private key on your own device. The service receives a signed challenge, which it checks against the public key it already holds."
  - q: "Do passkeys cost extra in Microsoft Entra ID?"
    a: "No. Microsoft Learn states that passkeys are available in all Microsoft Entra ID editions, including Free, without additional licenses. Hardware security keys are a separate purchase if you choose device-bound keys."
  - q: "Can an admin remove a user's passkey after a device is lost?"
    a: "Yes. Admins can delete a passkey from a user's Microsoft Entra ID account through the per-user authentication methods page or the API. Passkeys do not expire on their own, so Microsoft recommends monitoring and regular cleanup."
  - q: "Can I use a passkey from my phone to sign in on a laptop?"
    a: "Yes. With cross-device sign-in you scan a QR code with the phone and approve there. For passkeys in Microsoft Authenticator, both devices need Bluetooth enabled and internet access. Bluetooth only proves the devices are close to each other."
---

A passkey is a sign-in credential that replaces your password with a cryptographic key pair, built on the FIDO2 standard. The private key stays on your phone, laptop or security key, and you unlock it with your face, fingerprint or PIN. The service only holds the public key, so there is no secret to type, steal or phish.

For the admin configuration, see the [passkey admin setup guide for Microsoft Entra ID](https://www.m365.fm/community/u/mirko-p/blog/passkeys-in-microsoft-365-admin-setup-entra-id/).

## What is a passkey and how is it different from a password?

A password is a shared secret. A passkey is not shared with anyone, not even the site you sign in to.

Microsoft defines passkeys as "FIDO2 sign-in credentials that are created using public key cryptography." When you register, your device creates a key pair for that one service. The public key goes to the service. The private key stays on your device. Both halves are needed to sign in, and the pair is unique, so a passkey only works for the website or app it was created for.

Your face, fingerprint or PIN only unlocks the private key locally; the service never receives it. Combined with device biometrics or a PIN, a passkey counts as multifactor authentication: you have the device, and you prove it is you.

## What is the difference between passkeys and FIDO2?

FIDO2 is the standard. A passkey is the credential built on it.

| Term | What it is |
|---|---|
| FIDO2 | Open, license-free standard for passwordless user authentication, developed by the FIDO Alliance |
| WebAuthn | The JavaScript API implemented in compliant browsers and platforms |
| CTAP2 | Client-to-Authenticator Protocol that connects security keys and phones to browsers and platforms |
| Passkey | The sign-in credential (key pair) that FIDO2 creates and uses |
| FIDO2 security key | A hardware device that connects over USB, NFC or Bluetooth and holds device-bound passkeys |

Microsoft Entra ID calls the authentication method "Passkey (FIDO2)".

## How does passkey sign-in work?

Sign-in is a challenge and a signature. No password or code crosses the network.

Microsoft Learn describes the Entra ID flow:

1. You start the sign-in and pick a passkey, on the same device, on another device through a QR code, or on a FIDO2 security key.
2. Microsoft Entra ID sends a one-time challenge (a nonce).
3. Your authenticator finds the matching key pair and asks for your biometric or PIN.
4. The private key signs the challenge, and the signature goes back.
5. Entra ID checks the signature with the stored public key and issues a token.

For cross-device sign-in with Microsoft Authenticator, both devices need internet access and Bluetooth. Bluetooth only proves the devices are close; the security comes from the signature.

## Why are passkeys phishing-resistant?

Passkeys are phishing-resistant because there is nothing for the user to hand over, and the credential refuses to work on the wrong site.

Microsoft lists two properties. Passkeys use **origin-bound** public-key cryptography, so the credential is tied to the exact site or app it was registered for. They also provide **verifier impersonation resistance**: the authenticator only releases a signature to the relying party the passkey was registered with, not to an attacker pretending to be it.

A one-time code by SMS or app is still a secret: a fake page can ask for it in real time and replay it. That is why codes count as phishable MFA.

My rule of thumb: phishing-resistant covers the credential, not the whole account. Recovery flows, consent phishing and social engineering on the help desk still need their own controls.

## Synced vs device-bound passkeys: which should you use?

Use synced passkeys for most users and device-bound passkeys for admins.

| | Synced passkey | Device-bound passkey |
|---|---|---|
| Where the private key lives | Encrypted, synced through a cloud provider | One physical device only |
| Examples | Apple iCloud Keychain, Google Password Manager, providers such as 1Password or Bitwarden | FIDO2 security key, Microsoft Authenticator |
| Lost device | Sign in on a new device with the same provider account | The passkey is gone; you need another method |
| Attestation | Not supported | Supported |
| Microsoft guidance | Most users outside highly regulated environments | Admins and highly privileged users |

Microsoft reports these figures from hundreds of millions of consumer Microsoft account users: 99% of users successfully register synced passkeys, and sign-in is 14 times faster than a password plus traditional MFA (3 seconds instead of 69).

**Attestation** is the admin setting that decides this for work accounts. Synced passkeys don't support attestation, so a passkey profile that enforces attestation effectively limits registration to attested, device-bound passkeys.

My recommendation: give every user at least two passkeys at registration, for example one synced and one on a security key or in Authenticator. The second passkey is what turns a lost phone into a small annoyance instead of a help desk ticket.

## Where are passkeys used in Microsoft 365 and Entra ID?

Passkeys sign you in to Microsoft 365 through Microsoft Entra ID, and since September 2026 Microsoft has been making them the default.

According to Microsoft, the rollout of passkeys as the default authentication experience in Entra ID began on September 1, 2026, and reaches organizations in stages. As it reaches a tenant, users enabled for SMS or voice are automatically enabled for passkeys and prompted to register one at their next MFA sign-in. Microsoft-provided SMS and voice delivery retires on February 1, 2027 for most users and on July 1, 2027 for Global Administrators and external users. These dates apply to the public cloud only.

Passkeys also work for signing in to Microsoft Entra joined or hybrid joined Windows 11 devices, with single sign-on to cloud and on-premises resources. Passkeys are available in all Entra ID editions, including Free. Admins can track passkey creation and usage in audit logs and sign-in logs and can revoke a passkey from a user's account. If users can't see the option, check the steps in [Passkey option missing in Security info](https://www.m365.fm/community/u/mirko-p/blog/passkey-option-missing-in-entra-security-info/).

## What are the limits of passkeys?

Passkeys still have gaps.

- **No visibility into synced copies.** Admins can't see or control which devices hold a synced passkey. Microsoft calls this an industry-wide limitation.
- **No expiry.** Passkeys don't expire automatically, so monitoring and cleanup are on you.
- **Android hardware.** Authenticator only stores a passkey if the device has a Secure Element or a Trusted Execution Environment. On Android, changing your PIN or switching between fingerprint and face invalidates the passkey in Authenticator, and you must create a new one.
- **Sovereign clouds.** Passkeys aren't available for Microsoft Azure operated by 21Vianet.
- **Quantum.** Passkeys aren't fully quantum safe today. Microsoft targets a full post-quantum transition by 2033.

More on the concepts: [passkey](https://www.m365.fm/entity/passkey/) and [FIDO2](https://www.m365.fm/entity/fido2/).

## Sources

- https://www.microsoft.com/en-us/security/business/security-101/what-is-fido2
- https://learn.microsoft.com/entra/identity/authentication/concept-authentication-passkeys-fido2
- https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-authentication-passkeys-fido2
- https://learn.microsoft.com/entra/identity/authentication/how-to-synced-passkeys
- https://learn.microsoft.com/en-us/entra/identity/authentication/passkey-faq
- https://learn.microsoft.com/entra/identity/authentication/concept-sms-voice-retirement
- https://www.microsoft.com/en-us/security/blog/2026/07/13/microsoft-entra-id-security-updates-passkeys-are-the-default-authentication-method-in-entra-id/
