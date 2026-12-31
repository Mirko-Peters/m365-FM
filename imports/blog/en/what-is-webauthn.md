---
title: "What Is WebAuthn and How Does It Work? A Developer Guide"
summary: "What is WebAuthn? A W3C browser API that signs users in with a key pair instead of a password. See both flows, the server checks and a developer checklist."
status: approved
publish: true
author: mirko-p
date: 2027-01-01
render: v2
topics: [webauthn, passkey, fido2, fido-alliance, phishing-resistant-mfa, phishing]
video: MnSgcbWdIMg
video_title: "Why Passwords Fail: The Switch to Passkeys and WebAuthn"
video_date: 2026-12-30
keypoints:
  - "WebAuthn is a W3C browser API for creating and using public key credentials. Level 3 became a W3C Recommendation on August 25, 2026."
  - "WebAuthn has two ceremonies: registration with navigator.credentials.create() and authentication with navigator.credentials.get()."
  - "The RP ID sets a credential's scope. For https://login.example.com, login.example.com and example.com are valid RP IDs, but com is not."
  - "During sign-in, the server must check the challenge, the origin, the RP ID hash and the signature against the stored public key."
  - "User verification defaults to preferred, so a sign-in can succeed without a PIN or biometric unless you require it and check the UV flag."
  - "Attackers may target account recovery if passkeys don't secure it, so design recovery before you remove passwords."
faq:
  - q: "Does WebAuthn work without HTTPS?"
    a: "Not in production. WebAuthn is available only in secure contexts, which means HTTPS. The W3C specification makes an exception for local development: an origin with the host localhost may use http. The port is unrestricted in both cases."
  - q: "Can I use one passkey on several subdomains?"
    a: "Yes, if you set the RP ID to the shared parent domain. A passkey created on register.example.com with the RP ID example.com also works on login.example.com. Every subdomain in that scope then becomes part of your trust boundary, so don't host untrusted content there."
  - q: "Can WebAuthn be used as a second factor?"
    a: "Yes. MDN describes WebAuthn as enabling both passwordless authentication and multifactor authentication without SMS. Framework support differs: the passkey feature in ASP.NET Core Identity treats a passkey as a primary factor and has no built-in second-factor support."
  - q: "Does the website receive my fingerprint or face scan?"
    a: "No. User verification happens locally in the authenticator. The server receives signed authenticator data with a flag that says whether the user was verified by a biometric, PIN or other method, not the biometric itself."
  - q: "What happens if I change my domain after launch?"
    a: "Existing passkeys stay tied to the old RP ID. WebAuthn Level 3 adds Related Origin Requests: the old domain lists the new origin in a file at https://{RP ID}/.well-known/webauthn. Browser support is uneven, and you must keep the old domain. Otherwise, users have to register new passkeys, so choose the RP ID carefully before launch."
---

WebAuthn, short for Web Authentication, is a W3C browser API that signs users in with public key cryptography instead of a password. The user's authenticator creates a key pair for your site and keeps the private key. Your server stores the public key, sends a random challenge at each sign-in and verifies the signature that comes back.

WebAuthn Level 3 became a [W3C Recommendation](https://www.w3.org/TR/webauthn-3/) on August 25, 2026. MDN lists the API as [available across browsers since September 2021](https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API).

## What is the difference between WebAuthn, FIDO2 and a passkey?

WebAuthn is the browser API, FIDO2 is the overall standard, and a passkey is the user's credential.

| Term | What it is | Who works with it |
|---|---|---|
| WebAuthn | Browser API that creates and uses public key credentials | Web developers |
| CTAP | Protocol between the client platform and the authenticator | Browser, OS and security key vendors |
| FIDO2 | Open authentication standard that combines WebAuthn and CTAP | Architects, in requirements |
| Passkey | Discoverable credential based on FIDO standards | End users |

"Discoverable" means the site can request a sign-in without knowing who the user is, so no username has to be typed first. For Microsoft 365, read [what a passkey is](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-passkey-fido2-explained/).

## Why use WebAuthn instead of passwords?

WebAuthn removes the shared secret: a fake site can't reuse the sign-in, and a leaked public key can't log anyone in. The [FIDO Alliance](https://www.m365.fm/entity/fido-alliance/) cites Verizon's finding that 77% of hacking-related breaches involve stolen credentials.

Microsoft reports [3 seconds for a synced passkey sign-in](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-passkeys-fido2), compared with 69 seconds for a password plus traditional MFA.

## How does public key cryptography work in WebAuthn?

The authenticator signs, and the server verifies. The signature covers the authenticator data and a hash of the client data, which contains the challenge and the origin.

The video says the private key never leaves the device. That holds only for device-bound passkeys; synced passkeys are encrypted and stored with a cloud provider.

## How does WebAuthn registration work step by step?

1. The server generates a random challenge and sends it with the relying party and user details. The relying party (RP) is your site or service.
2. The page calls `navigator.credentials.create()`.
3. The browser checks that the RP ID fits the page's origin.
4. The user approves, and the authenticator creates the key pair.
5. The browser returns the public key, a credential ID and optionally an attestation.
6. The server validates the response and stores the credential.

This minimal example follows MDN's pattern and has not been run. The two variables are bytes from your server:

```js
const credential = await navigator.credentials.create({
  publicKey: {
    challenge: challengeFromServer,
    rp: { id: "example.com", name: "Example" },
    user: {
      id: userIdFromServer,
      name: "jamie@example.com",
      displayName: "Jamie Doe",
    },
    pubKeyCredParams: [
      { type: "public-key", alg: -7 }, // ES256
      { type: "public-key", alg: -257 }, // RS256
    ],
    authenticatorSelection: { residentKey: "required" },
  },
});
```

Passkeys must be discoverable, so set `residentKey` to `required`.

## How does WebAuthn authentication work step by step?

1. The server creates a new challenge.
2. The page calls `navigator.credentials.get()` with the challenge and RP ID.
3. The authenticator finds a credential for that RP ID and asks the user to approve.
4. It returns an assertion: authenticator data, client data and a signature.
5. The server verifies the assertion and starts a session.

Use `autocomplete="username webauthn"` with conditional mediation, so passkeys appear in the username field.

## How does WebAuthn prevent phishing?

The RP ID ties each credential to your domain, and the browser enforces that scope. A lookalike domain can't request a passkey that belongs to `example.com`.

The origin is scheme, host and port, while the RP ID is only a domain. For `https://login.example.com:1337`, these rules apply:

| RP ID | Valid? | Reason |
|---|---|---|
| `login.example.com` | Yes, default | Equals the host |
| `example.com` | Yes | Registrable parent domain |
| `com` | No | Not a registrable domain |

My rule of thumb: Use the narrowest RP ID that covers all your sign-in pages.

## What must the server check in a WebAuthn response?

The server must verify every response itself.

| Check | Registration | Sign-in |
|---|---|---|
| Type | `webauthn.create` | `webauthn.get` |
| Challenge matches the one issued and is unused | Yes | Yes |
| Origin is one you expect | Yes | Yes |
| RP ID hash matches your RP ID | Yes | Yes |
| User presence and user verification flags fit your policy | Yes | Yes |
| Signature is valid for the stored public key | No key stored yet | Yes |
| Attestation | Only if your policy needs it | Not applicable |
| Signature counter (0 if unsupported) | Store it | Optional clone signal |

### What is the difference between user presence and user verification?

User presence means the authenticator confirmed that someone was there, for example through a touch. User verification means it checked who that was, for example with a PIN or biometric. The default is `preferred`, which lets the sign-in continue without verification. If a passkey replaces both password and MFA, request `required` and check the flag on the server.

### Do you need attestation?

Usually not for consumer sign-in. Attestation is evidence of the authenticator's make and provenance, and the API default is `none`. Microsoft calls validation complex and says it requires trust stores for authenticator certificates. In Microsoft Entra ID, enforcing attestation excludes synced passkeys.

## How do you handle account recovery with passkeys?

Design recovery before you remove passwords. MDN warns that attacks may target parts of the system that passkeys don't secure, such as account recovery.

- **Second credential:** Two flags show whether a passkey can be backed up and whether it is. If it isn't, prompt for another one, such as a security key.
- **Recovery:** Microsoft suggests recovery codes, email recovery or mandatory registration of multiple passkeys for passkey-only apps.
- **Notification:** Tell the user when a credential is added or removed.

## What should developers check before going live with WebAuthn?

1. Use a maintained library instead of writing the verification yourself.
2. Fix the RP ID explicitly in the configuration.
3. Generate random challenges on the server, use each one once and let it expire after about 10 minutes, as MDN advises. FIDO's [2018 server requirements draft](https://fidoalliance.org/specs/fido-v2.0-rd-20180702/fido-server-v2.0-rd-20180702.html) sets a length of 16 to 64 bytes.
4. Send `excludeCredentials` to avoid duplicates on one authenticator.
5. Allow several credentials per account, with an upper limit.
6. Bind each registration to the signed-in user's session, so attackers can't add their passkey to another account.
7. Test a lost device and a wrong origin.

On .NET, see [passkeys in ASP.NET Core Identity](https://www.m365.fm/community/u/mirko-p/blog/asp-net-core-passkeys-add-passkey-sign-in-identity/).

## Sources

- [W3C: Web Authentication Level 3](https://www.w3.org/TR/webauthn-3/)
- [MDN: Web Authentication API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API)
- [MDN: Passkeys](https://developer.mozilla.org/en-US/docs/Web/Security/Authentication/Passkeys)
- [MDN: Authenticator data](https://developer.mozilla.org/en-US/docs/Web/API/Web_Authentication_API/Authenticator_data)
- [MDN: PublicKeyCredentialCreationOptions](https://developer.mozilla.org/en-US/docs/Web/API/PublicKeyCredentialCreationOptions)
- [MDN: PublicKeyCredentialRequestOptions](https://developer.mozilla.org/en-US/docs/Web/API/PublicKeyCredentialRequestOptions)
- [MDN: clientDataJSON](https://developer.mozilla.org/en-US/docs/Web/API/AuthenticatorResponse/clientDataJSON)
- [MDN: Assertion signature](https://developer.mozilla.org/en-US/docs/Web/API/AuthenticatorAssertionResponse/signature)
- [Microsoft Learn: Passkeys in ASP.NET Core Identity](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/passkeys)
- [Microsoft Learn: Passkeys (FIDO2) in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-passkeys-fido2)
- [FIDO Alliance: Passkeys](https://fidoalliance.org/passkeys/)
- [web.dev: Related Origin Requests](https://web.dev/articles/webauthn-related-origin-requests)
