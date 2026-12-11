---
title: "ASP.NET Core Passkeys: How to Add Passkey Sign-In With Identity"
summary: "ASP.NET Core passkeys are built into Identity from .NET 10: start from the Blazor Web App template or update the schema, add endpoints and enforce HTTPS."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [asp-net-core, passkey, webauthn, dotnet, fido2, phishing-resistant-mfa]
video: 9m1sWWh5PCk
video_title: "Why Passwords Fail: The Future of Security with Passkeys"
video_date: 2026-12-04
keypoints:
  - "ASP.NET Core Identity supports passkeys natively from .NET 10, based on the WebAuthn and FIDO2 standards."
  - "Only the Blazor Web App project template with Individual Accounts includes built-in passkey support; other app types need manual wiring."
  - "With passkeys the server stores only a public key; the private key stays in the authenticator, such as Windows Hello, Face ID or a security key."
  - "Existing Identity apps must set the store schema version to IdentitySchemaVersions.Version3 and run a database migration before storing passkeys."
  - "All passkey operations in ASP.NET Core require HTTPS, and the ServerDomain used at sign-in must match the domain used at registration."
  - "ASP.NET Core treats a passkey as a primary authentication factor, not as a second factor, and doesn't validate attestation statements by default."
faq:
  - q: "Do I still need a third-party library like fido2-net-lib for passkeys in ASP.NET Core?"
    a: "Not if you use ASP.NET Core Identity on .NET 10 or later, because the passkey APIs are part of SignInManager and UserManager. Microsoft says the built-in implementation isn't a general-purpose WebAuthn library, so a separate library can still make sense outside Identity. Microsoft doesn't own or support fido2-net-lib, so verify it and keep it current."
  - q: "Can a user have several passkeys on one account?"
    a: "Yes. The Blazor template's Passkeys page lets users add, rename and delete passkeys. Microsoft recommends limiting the number of passkeys per user and the length of display names, and the Blazor Web App template enforces these limits by default."
  - q: "Why does adding a passkey fail with 'Illegal invocation'?"
    a: "Some password managers don't implement PublicKeyCredential.toJSON correctly, which produces 'Could not add a passkey: Illegal invocation'. Microsoft documents a workaround in PasskeySubmit.razor.js that serializes the credential to JSON manually. Revert it once the password manager is updated."
  - q: "Can passkeys replace two-factor authentication in my app?"
    a: "ASP.NET Core Identity treats a passkey as a primary factor, not as a second factor. A passkey is bound to your site's domain, so a fake login page can't use it, and the authenticator can verify the user by biometric or PIN. My recommendation: keep your existing 2FA for password sign-ins and don't stack it on top of passkey sign-ins."
  - q: "Is this the same as passkeys for Microsoft 365 sign-in?"
    a: "No. ASP.NET Core passkeys protect accounts in your own web application. Passkeys for Microsoft 365 are Microsoft Entra ID credentials that an admin enables in the authentication methods policy. If your app signs users in with Entra ID, the passkey policy lives in Entra, not in your code."
---

ASP.NET Core passkeys are built into ASP.NET Core Identity from .NET 10. To add passkey sign-in, create a Blazor Web App with Individual Accounts, which includes passkey registration, sign-in and management pages. For an existing Identity app, update the schema version to Version3, run a migration, add the passkey endpoints and serve everything over HTTPS.

You don't write cryptography for this. Identity handles the WebAuthn challenge and response. Your job is to decide on domain scope, account recovery and resource limits.

## What are passkeys in ASP.NET Core?

A **passkey** is a credential based on the Web Authentication API (WebAuthn) and the FIDO2 standards that uses public key cryptography instead of a shared secret. The private key stays on the user's device, in a platform authenticator such as Windows Hello, Touch ID or Face ID, in a password manager or on a security key. The server stores only the public key.

That changes what an attacker can steal. A leaked user table holds public keys that can't be used to sign in, and a fake login page gets nothing because the passkey is bound to the real site. More background is on the [passkey](https://www.m365.fm/entity/passkey/) and [WebAuthn](https://www.m365.fm/entity/webauthn/) entity pages.

Two terms matter for the code:

- **Attestation** is registration. The server sends a unique challenge and the authenticator returns a new public key.
- **Assertion** is authentication. The authenticator signs a server challenge and the server checks the signature with the stored public key.

## What do you need to add passkeys to an ASP.NET Core app?

You need the .NET 10 SDK or later, ASP.NET Core Identity, a modern browser that supports WebAuthn and a device with a platform authenticator (such as Windows Hello) or a security key. For the template route in Visual Studio, Microsoft lists Visual Studio 2022 or later.

| Starting point | What you do | Effort |
|---|---|---|
| New Blazor Web App | Choose **Individual Accounts**; passkeys are included | Lowest |
| Existing Blazor Web App with Identity | Schema Version3, migration, copy components and endpoints | Medium |
| MVC, Razor Pages or API with Identity | Call the SignInManager and UserManager passkey APIs yourself, write the JavaScript | Higher |
| App without ASP.NET Core Identity | Built-in APIs don't fit; evaluate a WebAuthn library | Highest |

Microsoft states that only the Blazor Web App project template includes passkey support.

## How do you create a new Blazor app with passkeys?

Create a **Blazor Web App** and set **Authentication type** to **Individual Accounts**. The template sets up Identity with Entity Framework Core and SQLite, passkey registration and authentication endpoints, and the UI to manage passkeys.

Microsoft's walkthrough uses these options: latest framework (.NET 10 or later), **Configure for HTTPS** selected, interactive render mode **Server**, interactivity location **Global**, **Include sample pages** selected.

To test, register an account, open **Manage your account** > **Passkeys** > **Add a new passkey** and follow the browser prompt. Then sign out, enter your email on the login page and select **Log in with a passkey**. Passkey autofill (conditional UI) also works when you select the email field.

## How do you enable passkeys in an existing ASP.NET Core Identity app?

Raise the Identity schema version, migrate the database and then add the passkey UI and endpoints. The steps for an existing Blazor Web App:

1. In `Program.cs`, set `options.Stores.SchemaVersion = IdentitySchemaVersions.Version3` inside `AddIdentityCore`.
2. Create and apply a migration, for example named `AddPasskeySupport`.
3. Add the model classes `PasskeyInputModel`, `PasskeyOperation` and `PasskeyAuthenticators`.
4. Add `PasskeySubmit.razor` and its JavaScript file, the updated `Login.razor`, and the `Passkeys.razor` and `RenamePasskey.razor` manage pages.
5. Map the `/PasskeyCreationOptions` and `/PasskeyRequestOptions` endpoints in `IdentityComponentsEndpointRouteBuilderExtensions.cs`.
6. Add a **Passkeys** link to `ManageNavMenu.razor` and reference the `PasskeySubmit.razor.js` module in `App.razor`, right after the Blazor script.

MVC and Razor Pages have no passkey template, but the same server APIs apply. `SignInManager.MakePasskeyCreationOptionsAsync` and `PerformPasskeyAttestationAsync` handle registration, then `UserManager.AddOrUpdatePasskeyAsync` stores the passkey. `MakePasskeyRequestOptionsAsync` and `PasskeySignInAsync` handle sign-in. In the browser, `navigator.credentials.create()` and `navigator.credentials.get()` talk to the authenticator.

My rule of thumb: copy the Blazor template's flow even if your UI is MVC. The template already includes the state handling and limits that are easy to miss.

## How do you configure passkey options in ASP.NET Core?

Configure `IdentityPasskeyOptions`, and set `ServerDomain` explicitly in production. If it's null, ASP.NET Core takes the relying party ID from the server's origin, which means the host header.

| Option | Default | What it controls |
|---|---|---|
| `ServerDomain` | null (origin is used) | Relying party ID that scopes the passkey |
| `AuthenticatorTimeout` | 5 minutes | How long the browser waits; only a hint |
| `ChallengeSize` | 32 bytes | Size of the random challenge |
| `UserVerificationRequirement` | not documented | Whether biometric or PIN is required |
| `ResidentKeyRequirement` | not documented | Whether sign-in without a username is possible |

Scope matters. The browser lets a passkey work on the domain where it was registered and its subdomains, and the default origin validation allows subdomains. Don't serve untrusted content on any subdomain in scope; if you can't guarantee that, add custom origin validation with `ValidateOrigin`. The `ServerDomain` at sign-in must match the one at registration, or authentication fails.

## What are the security pitfalls of ASP.NET Core passkeys?

Most problems come from configuration, not cryptography:

- **HTTPS everywhere.** All passkey operations require HTTPS; use HSTS in production.
- **Host headers.** Without `ServerDomain`, validate host headers. With forwarded headers middleware, set `AllowedHosts`.
- **Attestation.** Attestation statements aren't validated by default. Add `VerifyAttestationStatement` only if you must allow or block specific authenticator models.
- **Custom handlers.** If you call `IPasskeyHandler<TUser>` directly instead of going through `SignInManager`, you must store the attestation state so the client can't modify it, check it against the signed-in user, and discard it after one use with a short lifetime.
- **Sign-in checks in .NET 11.** From ASP.NET Core 11, `PasskeySignInAsync` enforces confirmed email, phone or account and lockout, and can return `LockedOut` or `NotAllowed`. Handle both results in custom passkey sign-in code.
- **Resource limits.** Cap the number of passkeys per user and the display name length to prevent database exhaustion. The Blazor template does this by default.

For other .NET risks, see [OWASP Top 10 2025 for .NET](https://www.m365.fm/community/u/mirko-p/blog/owasp-top-10-2025-for-dotnet-developers/).

## How should users recover when they lose a passkey?

Plan recovery before rollout. The default template requires a password or external login at account creation, so users always have a fallback. For passkey-only apps, Microsoft suggests recovery codes, email recovery, requiring more than one passkey, and checking `IsBackedUp` on `UserPasskeyInfo` to prompt users to add another credential.

My recommendation: ask every user to register a second passkey, such as a security key or a synced passkey, and only then hide the password option.

If your users are employees signing in with Microsoft Entra ID, the passkey policy is set in Entra, not in your app. See [passkeys in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/passkeys-in-microsoft-365-admin-setup-entra-id/) for the admin side.

## Sources

- https://learn.microsoft.com/en-us/aspnet/core/security/authentication/passkeys
- https://learn.microsoft.com/en-us/aspnet/core/security/authentication/passkeys/blazor
- https://learn.microsoft.com/en-us/aspnet/core/release-notes/aspnetcore-10.0
- https://learn.microsoft.com/en-us/aspnet/core/breaking-changes/11/passkey-signin-enforces-confirmation-lockout
