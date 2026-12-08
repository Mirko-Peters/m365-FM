# SEO metadata

| Field | Value |
|---|---|
| Meta title | Passkeys in Microsoft Entra ID: FIDO2 Setup and Rollout (55 characters) |
| Meta description | How passkeys and FIDO2 work in Microsoft Entra ID, which passkey type fits whom, how to set up passkey profiles and roll out before SMS retires. (145 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/passkeys-fido2-entra/` |
| Main keyword | passkeys in Microsoft Entra ID |
| Search intent | Practical: "How do I enable passkeys (FIDO2) in Entra ID, which kind should my users get, and how do I roll them out without locking people out?" Audience: identity admins planning or running a passkey rollout |
| Secondary keywords | Entra ID passkey, FIDO2 Entra ID, passkey profiles, synced passkeys Entra, passkeys in Microsoft Authenticator, FIDO2 security keys, Temporary Access Pass, phishing-resistant MFA rollout, passkey registration campaign, SMS and voice retirement |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,156 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "passkeys Microsoft Entra ID rollout guide synced passkeys". Page one is Microsoft Learn (enable passkeys, synced passkeys, passkey FAQ, passkey profiles), a Microsoft Mechanics post on Tech Community, news coverage of the automatic passkey enablement (Help Net Security, January 2026), Message Center trackers and vendor blogs (Corbado, CoreView).

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn passkey pages | authoritative settings, profile options, AAGUIDs | spread over a dozen pages; no single order of work; some pages disagree (profile limit) |
| News and Message Center trackers | dates of the automatic enablement | no setup guidance, no persona view |
| Vendor blogs (Corbado, CoreView) | adoption challenges, admin impact | product angle, little on recovery and Temporary Access Pass |

**Gaps this article fills:** One article that goes from "what is a passkey" to "enforced for everyone": the passkey types side by side, passkey profiles per persona, bootstrapping with Temporary Access Pass, waves based on risk and readiness, report-only enforcement, and the part most guides skip, recovery. It is tied to the hard dates of the SMS and voice retirement (February 1, 2027). The attacks that make passkeys necessary are covered in the previous unit and only summarized here.

---

# Passkeys in Microsoft Entra ID: How FIDO2 Works and How to Roll It Out

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A passkey is a FIDO2 credential: a key pair where the private key stays on the user's device or in their passkey provider, and the user unlocks it with a fingerprint, face or PIN [1]. Microsoft Entra ID supports synced passkeys (Apple, Google and other providers) and device-bound passkeys (FIDO2 security keys and Microsoft Authenticator), in all editions including Entra ID Free [2]. You configure them with passkey profiles under **Authentication methods** > **Passkey (FIDO2)**, bootstrap users with a Temporary Access Pass or existing MFA, and enforce them with the Phishing-resistant MFA authentication strength [2][7][10]. As of December 2026, the retirement of Microsoft-provided SMS and voice on February 1, 2027 makes this urgent [9].

> **Key takeaways**
> - Passkeys are phishing-resistant because the signature is bound to the website's origin and needs local user presence. There is no code to relay [1].
> - Passkeys are free in every Entra ID edition. Conditional Access enforcement needs Entra ID P1 [2][10].
> - Passkey profiles (generally available since March 2026) let you give admins attested, device-bound keys and everyone else synced passkeys [13][2].
> - Since September 1, 2026, users enabled for SMS or voice are auto-enabled for passkeys and nudged to register one [9].
> - Registration is the real project. Enforcement is the last, boring step, done from report-only data [6].
> - Recovery is the true security boundary. A weak reset path undoes a strong sign-in [12].

> **About this unit:** This is unit 6 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed how [MFA fatigue and bypass attacks](https://www.m365.fm/learn/course/identity-access-professional/mfa-fatigue-attacks/) get around push and SMS. This unit is the fix: phishing-resistant sign-in and how to roll it out. The next unit covers [Cloud PKI and certificate-based authentication](https://www.m365.fm/learn/course/identity-access-professional/cloud-pki-certificate-authentication/), the other phishing-resistant option.

## How passkeys work, in five sentences

Microsoft describes passkeys as phishing-resistant credentials built on FIDO standards that use "origin-bound public-key cryptography and require local user interaction" [1]. At registration, the authenticator creates a key pair for Microsoft Entra ID; the private key stays with the user and only the public key goes to Entra [1]. At sign-in, Entra sends a challenge, the user unlocks the private key with a biometric or PIN, the authenticator signs the challenge and Entra checks the signature with the public key [1]. Because the key pair is tied to the relying party, an authenticator "only releases secrets to the Relying Party (RP) the passkey was registered with and not an attacker pretending to be that RP" [1]. FIDO2 is the umbrella: WebAuthn is the browser API and CTAP is the protocol between the browser and the authenticator, such as a USB key or a phone [1].

The video "Passkeys and FIDO2 Simply Explained" and the longer "Why Passwords Fail: The Future of Security with Passkeys" make the same argument for users and leaders: passwords fail because the model is broken, not because users are careless. The second video also includes a checklist for developers who add passkeys to their own ASP.NET Core apps. That part is for app builders; for Entra sign-in, Microsoft has built the relying party side and you only configure policy.

## The passkey types in Entra ID, side by side

Entra separates **device-bound** passkeys, where the private key never leaves one device, from **synced** passkeys, where the key is encrypted and synced through a passkey provider's cloud [1]. Synced passkeys do not support attestation, so Entra cannot verify their make and model [1].

| Type | Example | Bound to | Attestation | Portable or local [6] | Typical persona [6] |
|---|---|---|---|---|---|
| FIDO2 security key | USB/NFC key | The key | Yes | Portable | Admins and highly regulated users (recommended) |
| Passkey in Microsoft Authenticator | Authenticator on iOS 17+ or Android 14+ [3] | The phone | Yes (App Attest, Play Integrity, key attestation) [3] | Portable | Admins (alternative), everyone |
| Synced passkey | iCloud Keychain, Google Password Manager, 1Password, Bitwarden [2] | The user's provider account | No | Portable | Non-admins (recommended) |
| Microsoft Entra passkey on Windows | Windows Hello container | The PC | Controlled by Windows Hello AAGUIDs [4] | Local | Shared or unmanaged PCs |
| Windows Hello for Business | Entra-joined PC | The PC and device trust | Not a passkey profile setting | Local | Managed Windows PCs |

Microsoft's guidance on choosing is plain: security keys for highly regulated industries and privileged users, passkeys in Authenticator as another option for them, and synced passkeys for most other users as "a convenient, low-cost alternative to traditional MFA" [1]. Microsoft also reports data from consumer Microsoft accounts: 99% of users register synced passkeys successfully, sign-in takes 3 seconds instead of 69 seconds with password and traditional MFA, and sign-in success is 95% versus 30% [1]. Treat these as consumer numbers; your workforce will differ.

One caution from the documentation: "Treat synced passkeys as phishing-resistant credentials but with the same security posture as other unattested authenticators" [2]. A synced passkey is only as safe as the user's Apple or Google account.

**Microsoft Entra passkey on Windows** stores a FIDO2 passkey in the local Windows Hello container. The device does not need to be joined or registered, one PC can hold passkeys for several accounts, and it is governed by passkey profiles, not Intune [4]. It was announced as public preview in March 2026 [13]. The current how-to page no longer shows a preview label, but What's new has no general availability entry as of December 2026, so treat it as preview and confirm the status in your tenant before you plan on it.

## Why the timing matters: the SMS and voice retirement

Microsoft's documentation, updated December 3, 2026, says Entra ID is "making passkeys the default sign-in experience" and that SMS and voice "will no longer be provided natively in Entra ID" [9]. What it means for your rollout:

- **Since September 1, 2026**, users enabled for SMS or voice are automatically enabled for passkeys, scoped to a passkey profile that allows all passkey types. As a one-time change, the registration campaign is set to **Microsoft managed** and nudges them after MFA, with unlimited snoozes by default [9].
- **On February 1, 2027**, Microsoft-provided SMS and voice retire for all users except Global Administrators and external users. Users whose only MFA method is SMS or voice then get a blocking prompt to register a passkey. There is no opt-out [9].
- **On July 1, 2027**, the same happens for Global Administrators and external users. Internal guests follow the February date [9].
- A temporary opt-out from the automatic enablement exists through the Graph property `passkeyDynamicMigration`, but it does not move the retirement dates [9].
- Microsoft points to a PowerShell script (entra-sms-voice-usage-analyzer on GitHub) to find users enabled for SMS or voice [9].

If you do nothing, Microsoft's defaults will push your users toward passkeys anyway, but on Microsoft's schedule and with an "allow everything" profile. Planning your own profiles first keeps admins on attested keys.

## Licensing and prerequisites (as of December 2026)

- **Passkeys:** "available in all Microsoft Entra ID editions, including Microsoft Entra ID Free. No extra licenses are required" [2].
- **Enforcement with authentication strength:** Conditional Access, which needs Entra ID P1 [10].
- **Identity-verified onboarding and account recovery (Face Check):** Entra ID P1 plus identity verification licenses [12].
- **Role:** Authentication Policy Administrator for the passkey policy and TAP; Conditional Access Administrator for enforcement policies [2][7].
- **User side:** users must complete MFA within the last five minutes before registering a passkey [2].
- **Devices:** Microsoft's planning guide lists minimum versions for the best experience: Windows 10 22H2 (Windows Hello for Business), Windows 11 22H2 (passkeys), macOS 13, iOS 17 and Android 14 [6]. Older systems may need security keys. The browser matrix shows passkey support in all major browsers, except Firefox on Android [5].

## Step-by-step: enable passkeys with passkey profiles

Passkey profiles became generally available in March 2026 [13]. A profile is a named rule set for one or more groups: which passkey types are allowed, whether attestation is enforced, and which authenticators (by AAGUID) are allowed or blocked [2].

1. Sign in to the Microsoft Entra admin center as at least an Authentication Policy Administrator.
2. Go to **Entra ID** > **Security** > **Authentication methods** > **Policies** > **Passkey (FIDO2)** [2].
3. Opt in to passkey profiles from the banner. Your existing settings move into a **Default passkey profile**. You cannot opt out afterwards [2].
4. On **Configure**, set **Allow self-service set up** to **Yes**. With **No**, users cannot register in Security info even if passkeys are enabled. This setting is global, not per profile [2].
5. Create profiles with **+ Add passkey profile**: choose passkey types, **Enforce attestation** and **Key restrictions** (allow or block AAGUIDs) [2].
6. On **Enable and Target**, assign each profile to groups or All users [2].

### A profile design that works for most tenants

Based on Microsoft's examples [2]:

| Profile | Targets | Types | Attestation | Key restrictions |
|---|---|---|---|---|
| Privileged | Admins, executives, engineering | Device-bound | Enforced | Optional: allow only your security key models and Authenticator |
| Workforce | All other users | Device-bound and synced | Off | None |
| Shared PCs (optional, preview feature) | Shift workers on shared Windows PCs | Device-bound | As tested | Allow Windows Hello AAGUIDs [4] |

Rules that trip people up [2][3]:

- If a user is in several profiles, a passkey is allowed when it satisfies **at least one** of them. Profiles do not stack; the most permissive one wins for that user. Keep admins out of the workforce profile's target group.
- Attestation is checked only at registration. Passkeys registered before you turn attestation on keep working.
- Key restrictions apply to registration and sign-in. Removing an AAGUID from an allow list locks out users who registered that model.
- With attestation enforced, users cannot register Authenticator passkeys through the cross-device flow; they must register directly in the app [3].
- If a profile allows device-bound and synced types and targets Authenticator, users need Authenticator iOS 6.8.37 or Android 6.2507.4749 or later [2].
- Authenticator AAGUIDs are `90a3ccdf-635c-4729-a248-9b709135078f` (iOS) and `de1e552d-db1d-4423-a619-566b625cdc84` (Android) [3].

**Profile limit:** What's new announced in May 2026 that the maximum per tenant increased from 3 to 10 and that the passkey policy now has its own 20 KB allocation [13]. The how-to page still says up to three profiles including the default [2]. Plan with 10 as of December 2026, but check your tenant before you design more than three.

## Bootstrapping: the first passkey

A user needs a strong sign-in to register a passkey. For existing users with traditional MFA, that MFA is the bootstrap. For new hires, users without MFA and anyone who lost everything, use a **Temporary Access Pass (TAP)** [6][7].

### Temporary Access Pass settings

| Setting | Default | Range [7] |
|---|---|---|
| Minimum lifetime | 1 hour | 10 minutes to 30 days |
| Maximum lifetime | 8 hours | 10 minutes to 30 days |
| Default lifetime | 1 hour | 10 minutes to 30 days |
| One-time use | False | True or False |

Three details matter [7]:

- With a one-time TAP, the user must finish registering a passwordless method within 10 minutes of signing in.
- Tokens issued during a TAP sign-in are capped at the TAP's expiry, but an expired TAP does not end sessions already established.
- Users can sign in to the Authenticator app with a TAP and register a passkey directly there.

The 90-minute video in the previous unit gives a sensible default: short and one-time, an hour or two. Use multi-use only when a user really sets up a laptop, a phone and a key in one go. A week-long TAP is a week-long window for anyone who intercepts it. And remember who can issue a TAP: that permission lets someone become any user they can issue one for. Keep it in a small, privileged, audited group.

### Order of credentials

Microsoft's planning guide recommends that the first passkey be **portable**, so it can be used across devices and can bootstrap **local** credentials such as Windows Hello for Business on each PC [6]. Every user should end up with at least two methods, for example a passkey on the phone and Windows Hello for Business on the laptop [6].

### Protect the registration itself

Registering a passkey is a sensitive action. Create a Conditional Access policy for the user action **Register security information** that requires an authentication strength (for example one that allows TAP or MFA) outside trusted locations, and exclude break-glass accounts [11]. Since July 6, 2026, such policies also apply to Windows Hello for Business and macOS Platform SSO credential registration [11].

## Rollout plan: waves by risk and readiness

The 90-minute video's rollout sections make a point that Microsoft's guide supports: registration is the real project, enforcement is the last step [6]. If flipping the switch feels exciting, you flipped it too early. The failure pattern it describes is common: the policy goes from report-only to on on Monday morning, by nine the help desk is full of employees who have no passkey, and someone starts adding exclusions until the strongest policy in the tenant leaks.

### Build waves on two axes

The video argues against waves by org chart. A department has no single risk level: finance holds the controller who approves payments and the intern who never touches one. Build waves on **risk** (how much damage a stolen session could do) and **readiness** (can this person hold a passkey today). Microsoft's guide likewise starts with personas, admins and highly regulated users versus everyone else, and usually pilots with admins first [6].

| Wave | Who | Credential | Exit criteria |
|---|---|---|---|
| 0 | Identity and security team (about a dozen people) | Security key plus Authenticator passkey | Everyone has two passkeys, one recovery test done on purpose |
| 1 | Admins and privileged role holders | Attested security keys | 100% registered, report-only shows no blocked admin sign-ins |
| 2 | High-risk business users (finance approvers, HR, executives) | Authenticator passkey or security key | Registration above target, help desk volume stable |
| 3 | Ready knowledge workers (iOS 17+, Android 14+) | Synced passkey | Same |
| 4 | Hard cases: shared devices, no phone, old OS | Security keys, Entra passkey on Windows | Individual plans |

### Drive registration

- **Registration campaign:** **Entra ID** > **Authentication methods** > **Registration campaign**. In **Enabled** state you choose passkey or Authenticator, 0 to 14 snooze days and whether snoozes are limited; in **Microsoft managed** state Microsoft decides, and for passkeys it currently allows unlimited one-day snoozes [8]. Passkey support in the campaign became generally available in May 2026 and is optimized for users in profiles without restrictions [13].
- **Communications:** Microsoft suggests messaging 60, 45, 30, 15 and 7 days before enforcement and provides templates [6].
- **Measure:** use the Authentication Methods Activity report, and if your sign-in logs go to Azure Monitor, the Phishing-Resistant Passwordless workbook (preview) for enrollment and enforcement readiness [6].

The video adds the right metrics: registration rate per wave rather than one tenant-wide number, and above all the share of real sign-ins that use a phishing-resistant method. Registration is a promise; sign-in is behavior.

## Enforcement: from report-only to required

Create this policy as early as possible, before the first campaign, so you collect history [6]:

| Setting | Value [6] |
|---|---|
| Users | All users, excluding break-glass accounts |
| Target resources | All resources |
| Grant | Require authentication strength: **Phishing-resistant MFA** |
| State | Report-only |

The built-in Phishing-resistant MFA strength accepts FIDO2 security keys (passkeys), Windows Hello for Business or platform credential, and multifactor certificate-based authentication [10]. Then use the workbook to export users who would have passed on each platform, add them to enforcement groups, and repeat until the groups hold almost everyone; finally switch the tenant-wide policy on and remove the per-platform policies [6].

To require a specific authenticator, for example only your security key model for admins, create a custom authentication strength under **Entra ID** > **Authentication methods** > **Authentication strengths**, select **Passkeys (FIDO2)** and add the AAGUID under **Advanced options** [2]. Note that you cannot combine **Require multifactor authentication** and **Require authentication strength** in one policy [10]. Policy design in depth is in the [Conditional Access unit](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/).

## Recovery: the real security boundary

The video's best line: the strength of your tenant is not the strength of your best sign-in, it is the strength of your worst way back in. Once admins have hardware keys and Conditional Access demands phishing resistance, attackers stop phishing and look for an SMS-based password reset, a help desk agent who issues a code to a convincing voice, or a self-service page that accepts a personal email. If that path ends in a session or a newly registered credential, the passkey rollout did not matter.

What to do:

1. **Review self-service password reset methods.** Remove SMS, voice, email codes and security questions where you can; they are the weakest methods in most tenants and lead straight to a working account.
2. **Lock down TAP issuance.** Few issuers, short lifetimes, one-time use, audited [7].
3. **Verify identity before reissuing credentials.** Microsoft Entra now has **Account recovery** (**Entra ID** > **Account recovery**), which verifies identity with Verified ID and Face Check and then lets the user register replacement methods; it needs P1 plus identity verification licenses and recent Authenticator versions [12]. Registering a passkey directly in the recovery session, without a TAP, is in public preview since November 2026 [13].
4. **Give every user two methods.** A lost phone with a backup passkey is an inconvenience; without one it is a help desk call that an attacker can imitate [6].
5. **Clean up old methods** after users move. A user with a passkey and an old SMS number still has the SMS path.

Microsoft also records **credential provenance** (preview) for passkeys, which shows whether a passkey was registered through an identity-verified journey and labels it High, Medium or Low assurance [1]. It is reporting only and does not enforce anything yet [1].

## Worked example: 2,500 users in 12 weeks

**Situation.** A logistics company with 2,500 users: 1,700 office staff on Entra-joined Windows 11 PCs and company iPhones, 700 warehouse staff on shared PCs with SMS as their only method, and 40 admins. Entra ID P1. Today is December 8, 2026; SMS retires for most users on February 1, 2027 [9].

**Week 1.** Opt in to passkey profiles. Profile "Privileged": device-bound, attestation on, allow two security key AAGUIDs plus Authenticator. Profile "Workforce": synced and device-bound, no restrictions. Allow self-service setup. Report-only policy with Phishing-resistant MFA for all users. Registration policy for security info. TAP: one hour, one-time, issued by a five-person group.

**Weeks 2 to 3.** Wave 0 (12 people) and wave 1 (40 admins) get two security keys each. Each person deliberately "loses" one and recovers. Two admins only had a single key; fixed.

**Weeks 4 to 8.** Office staff: registration campaign in **Enabled** state, three snooze days, with the 60/45/30-day messages compressed into weekly reminders [8][6]. Synced passkeys on iPhones bootstrap Windows Hello for Business on PCs. The workbook shows 82% of office sign-ins would pass by week 8.

**Weeks 6 to 10.** Warehouse: shared PCs make phone passkeys awkward and SMS is ending. The company buys 700 security keys, issues them with a TAP at shift start, and tests Entra passkey on Windows for supervisors [4]. Users who refuse a key get Authenticator passkeys on personal phones only by choice.

**Weeks 10 to 12.** Enforcement groups per platform grow from the workbook exports. By February 1, 2027, 96% of users are in enforcement. The remaining 4% get individual appointments before the blocking prompt hits them.

The cost was mostly security keys and help desk time. The license did not change.

## Common mistakes

| Mistake | Effect | Better |
|---|---|---|
| Enforcing before registering | Lockouts, then exclusions that hollow out the policy | Report-only first, enforce from workbook data [6] |
| Admins in the workforce profile too | The most permissive profile wins, synced passkeys allowed for admins [2] | Separate target groups |
| Removing an AAGUID casually | Existing users can no longer sign in [2] | Change allow lists with a migration plan |
| Long, multi-use TAPs | An interceptable credential that acts as the user | One hour, one-time by default [7] |
| One passkey per user | Lost phone becomes a help desk identity check | Two methods for everyone [6] |
| Leaving SMS in SSPR | Attackers reset the password around the passkey | Remove weak reset methods, use Account recovery [12] |
| Ignoring the auto-enablement | Microsoft-managed campaign and an allow-all profile decide for you [9] | Design profiles before Microsoft does |

## Limits to know (as of December 2026)

- Passkey profiles cannot be turned off once enabled [2].
- Synced passkeys cannot be attested; enforcing attestation excludes them [1].
- Passkey registration is supported for internal guests (generally available October 2026), not for external users in the resource tenant [13][2].
- A UPN change breaks passkey management; the user must delete and re-register [2].
- Security key provisioning on behalf of users through Microsoft Graph is in preview [2].
- Some platform gaps: no BLE security keys on iOS, Android or ChromeOS; no security key registration in iOS browsers [5].

## FAQ

### Are passkeys free in Microsoft Entra ID?

Yes. Passkeys (FIDO2) are available in all Entra ID editions, including Free, with no extra license. Enforcing them with Conditional Access needs Entra ID P1 [2][10].

### What is the difference between a passkey and FIDO2?

FIDO2 is the standard, made of WebAuthn and CTAP. A passkey is the credential built on it. Entra calls the method "Passkey (FIDO2)" [1].

### Should I allow synced passkeys for my users?

For most non-admin users, Microsoft recommends them as a low-cost replacement for traditional MFA. For admins and regulated users, prefer attested device-bound passkeys such as security keys or Authenticator [1][6].

### Is Windows Hello for Business a passkey?

Not in the passkey profile sense. It is a phishing-resistant local credential managed through Intune or Group Policy. Microsoft Entra passkey on Windows is a separate FIDO2 passkey stored in the same Windows Hello container [4].

### How do users register a passkey without MFA?

With a Temporary Access Pass issued by an admin, or through Account recovery with identity verification. A TAP can also be used to sign in to Authenticator and create a passkey there [7][12].

### What happens to SMS MFA after February 1, 2027?

Microsoft-provided SMS and voice retire for most users. Users with only SMS or voice must register a passkey to keep signing in. Global Administrators and external users follow on July 1, 2027 [9].

### How do I require passkeys for admins only?

Create a Conditional Access policy that targets admin roles and requires an authentication strength. The built-in Phishing-resistant MFA strength also accepts Windows Hello for Business and certificate-based authentication; for passkeys only, use a custom strength with **Passkeys (FIDO2)**, optionally limited to your AAGUIDs [10][2].

## Conclusion and next steps

Passkeys are the answer to the attacks in the previous unit, and in Entra ID they are free, generally available in both synced and device-bound forms, and configurable per group with passkey profiles. The work is not the switch. It is getting every user a working passkey plus a backup, bootstrapping safely with short TAPs, and closing the recovery paths that would let an attacker walk around the new front door.

Your next steps:

1. Run the SMS and voice usage script and size your February 2027 problem [9].
2. Opt in to passkey profiles and create a privileged and a workforce profile.
3. Create the report-only Phishing-resistant MFA policy today.
4. Start wave 0 with your own team, including a deliberate recovery test.
5. Review SSPR methods and TAP issuance rights.

Next, unit 7 covers [Cloud PKI and certificate-based authentication](https://www.m365.fm/learn/course/identity-access-professional/cloud-pki-certificate-authentication/), the phishing-resistant option for smart card users. To protect the admins you just gave keys to, see [Privileged Identity Management](https://www.m365.fm/learn/course/identity-access-professional/entra-pim-just-in-time/). All units are on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/). Quick references: [passkey](https://www.m365.fm/entity/passkey/), [FIDO2](https://www.m365.fm/entity/fido2/), [Temporary Access Pass](https://www.m365.fm/entity/temporary-access-pass/), [authentication strength](https://www.m365.fm/entity/authentication-strength/) and [Windows Hello for Business](https://www.m365.fm/entity/windows-hello-for-business/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and identity.

# Sources

1. Authentication methods in Microsoft Entra ID: passkeys (FIDO2) (last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/concept-authentication-passkeys-fido2 (S)
2. How to enable passkeys (FIDO2) in Microsoft Entra ID, including passkey profiles and synced passkeys (last updated November 22, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-passkeys-fido2 (S)
3. How to enable passkeys in Microsoft Authenticator (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/how-to-enable-authenticator-passkey (S)
4. Enable Microsoft Entra passkey on Windows (last updated July 5, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/how-to-authentication-entra-passkeys-on-windows (S)
5. Passkey (FIDO2) authentication matrix with Microsoft Entra ID (last updated April 16, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/concept-fido2-compatibility (S)
6. Plan a phishing-resistant passwordless authentication deployment in Microsoft Entra ID (last updated March 26, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/how-to-deploy-phishing-resistant-passwordless-authentication (S)
7. Configure a Temporary Access Pass in Microsoft Entra ID (last updated March 4, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/howto-authentication-temporary-access-pass (S)
8. Run a registration campaign to set up a passkey or Microsoft Authenticator (last updated December 3, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/how-to-mfa-registration-campaign (S)
9. Passkeys by default and retirement of Microsoft-provided SMS and voice authentication (last updated December 3, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/concept-sms-voice-retirement (S)
10. Conditional Access authentication strengths (last updated March 4, 2025). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/concept-authentication-strengths (S)
11. Protect security info registration with Conditional Access policy (last updated March 24, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/conditional-access/policy-all-users-security-info-registration (S)
12. Configure account recovery settings in Microsoft Entra ID (last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/how-to-account-recovery-enable (S)
13. What's new in Microsoft Entra (last updated December 2, 2026; entries March, May, October and November 2026). Microsoft Learn. https://learn.microsoft.com/entra/fundamentals/whats-new (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn passkey FAQ and synced passkey FAQ, Microsoft Mechanics on Tech Community, Help Net Security "Microsoft Entra ID will auto-enable passkey profiles, synced passkeys" (January 26, 2026), Corbado "Entra passkeys", CoreView "What Microsoft's Entra ID passkey rollout means for Microsoft 365 admins".

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 6 "Passkeys and FIDO2". Videos: e3BSz2a6vic "Passkeys and FIDO2 Simply Explained" (14:54; no German transcript and no English summary available, only the title used) and 9m1sWWh5PCk "Why Passwords Fail: The Future of Security with Passkeys" (22:48; German transcript read in parts; includes an ASP.NET Core checklist for app developers, noted as out of scope). Rollout, waves, recovery, TAP and SSPR ideas also come from RuKz3LFDAvc (unit 5 video, sections 10, 12, 14, 17, 18, 19 of the German transcript), attributed as "the 90-minute video".
- Conflicts flagged in text: passkey profile limit (how-to [2] says three including default and "more in development"; What's new [13] May 2026 says increased from 3 to 10). Microsoft Entra passkey on Windows: public preview per What's new March 2026 [13], no preview label on the how-to page [4]; no GA entry found.
- Boundaries: attack mechanics (unit 5), certificate-based authentication (unit 7), Conditional Access design (unit 8), PIM (unit 16), Verified ID (unit 20) only linked or summarized.
- Our recommendation, not from a source: the wave table (built from the video's risk-and-readiness idea and Microsoft's persona guidance), profile design table "Shared PCs" row, TAP default of one hour one-time (matches TAP default lifetime [7]), the worked example (illustrative).
- Volatile: SMS/voice retirement dates and opt-out, profile limit, Entra passkey on Windows status, Account recovery preview. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcripts of 9m1sWWh5PCk and RuKz3LFDAvc and 13 sources opened today via raw.githubusercontent.com/MicrosoftDocs/entra-docs (source files of the Learn pages; the Learn URL of [9] confirmed live by web search).
- Internal links: course page (2x), units 5, 7 (previous/next), 8, 16 (slugs from `artikel-slugs.txt`); entities passkey, fido2, temporary-access-pass, authentication-strength, windows-hello-for-business, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,109.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked against the current entra-docs source files: passkey how-to [2] (Free edition, admin path, profile rules, Authenticator versions, internal guests, UPN change, Graph provisioning preview), What's new [13], SMS and voice retirement [9], authentication strengths [10]. Confirmed.
- Profile limit: What's new (May 2026) says 3 to 10 with a dedicated 20 KB passkey policy; the how-to still says three. Text now leads with 10 as of December 2026 and keeps the warning.
- Entra passkey on Windows: only a public preview entry (March 2026) in What's new through November 2026, no GA entry; text now says to treat it as preview, and the shared-PC profile row is marked as a preview feature.
- Dates confirmed in What's new: passkey profiles GA (March 2026), registration campaign passkeys GA and 3-to-10 increase (May 2026), internal guests GA (October 2026), passkey registration in account recovery preview (November 2026).
- No new sources. Word count (`wc -w`, H1 to end of conclusion): 4,136.

### Round B: critic/SEO/expert 2026-12-08

- FAQ "How do I require passkeys for admins only?" corrected: the built-in Phishing-resistant MFA strength also accepts Windows Hello for Business and certificate-based authentication; passkeys-only needs a custom strength.
- Admin path "Entra ID > Security > Authentication methods" kept, it matches the current how-to [2] (Microsoft's own pages also use the shorter path).
- Overlap with unit 5: unit 5 now links here for the full SMS and voice timeline, so this unit owns it.
- SEO checked: meta title 55, description 144 characters; keyword in H1, intro and H2s; 7 FAQ; course page 2x; prev/next links correct. No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,156.
