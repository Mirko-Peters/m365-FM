# SEO metadata

| Field | Value |
|---|---|
| Meta title | Why MFA Matters: Passwords, Factors and Methods in Entra (56 characters) |
| Meta description | Why passwords fail, what counts as a real second factor, how MFA methods rank and why a Windows Hello PIN beats a long password. As of December 2026. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/why-mfa-matters/` |
| Main keyword | why MFA matters |
| Search intent | Informational with a practical follow-up: "Why is a password not enough, is any MFA good enough, and how do I switch it on properly in Entra ID?" Audience: IT admins and security owners of Microsoft 365 and Entra tenants, plus team leads who must explain MFA to users |
| Secondary keywords | why passwords are not enough, MFA factors, something you know have are, SMS MFA risk, Microsoft Authenticator number matching, phishing-resistant MFA, Windows Hello for Business PIN vs password, security defaults, mandatory MFA Azure, Authentication methods policy |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,044 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "why MFA matters" and "is MFA enough" in combination with Entra, passwords and phishing-resistant MFA. Page one shows Microsoft's "What is multifactor authentication" Security 101 page (several country versions), Okta's "Why basic MFA isn't enough", a Forrester post on Microsoft making passkeys the default, and a TechRadar piece on authentication in 2026.

| Page | Strengths | Gaps |
|---|---|---|
| microsoft.com Security 101 "What is MFA" | clear definition of factors | marketing level, no admin steps, no method ranking |
| Okta "Why basic MFA isn't enough" | explains phishing proxies | vendor view, nothing about Entra settings |
| Forrester and TechRadar | trend view on passkeys | no hands-on guidance for admins |

**Gaps this article fills:** Nobody connects the "why" with the "how in Entra". This article explains why passwords fail in numbers Microsoft published, the factor rule people get wrong, a ranked view of MFA methods, why a device-bound PIN beats a long password, and then the concrete Entra switches: security defaults or Conditional Access, the Authentication methods policy after the legacy policy retirement, mandatory MFA for admin portals and a rollout order. MFA fatigue attacks (unit 5), passkeys in depth (unit 6) and Conditional Access design (unit 8) have their own units and are only introduced here.

---

# Why MFA Matters: Why Passwords Fail and Which Second Factor to Choose

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** MFA matters because almost every identity attack starts with a password. Microsoft's 2025 Digital Defense Report says "more than 97% of identity attacks are password attacks", and that phishing-resistant MFA "can stop over 99%" of them [14]. A password is one secret that can be reused, leaked or phished. MFA adds a second, different kind of proof. But the methods aren't equal: text messages are the weakest, Authenticator with number matching is good, and phishing-resistant methods such as Windows Hello for Business, passkeys and certificates are best [2][3].

> **Key takeaways**
> - Two items from the same category are still one factor. A password plus a security question is not MFA [1].
> - Microsoft recommends moving away from SMS and voice calls for MFA [3]. Authenticator push with number matching is the practical minimum.
> - Code and push methods can still be phished through a fake sign-in page. Only phishing-resistant methods stop that [2].
> - A Windows Hello for Business PIN is local to one device, never sent to a server and protected by the TPM against guessing. That's why a short PIN beats a long password [13].
> - MFA is already mandatory for the Azure portal, Entra admin center, Intune admin center and Microsoft 365 admin center, and for Azure CLI and PowerShell write operations, as of December 2026 [7].
> - Since September 30, 2025, you can't manage methods in the legacy MFA and SSPR policies. Use the Authentication methods policy [8].

> **About this unit:** This is unit 4 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Cloud Sync and Domain Services](https://www.m365.fm/learn/course/identity-access-professional/entra-cloud-sync-domain-services/). This unit explains why MFA matters and how to choose and switch on the right methods. The next unit covers [MFA fatigue attacks](https://www.m365.fm/learn/course/identity-access-professional/mfa-fatigue-attacks/).

## Why MFA matters: a password alone fails

A password answers one question: do you know the secret? The problem is that the secret is not only in your head. It is typed into many sites, stored in databases you don't control and reused more often than anyone admits. Once it leaks anywhere, it is no longer a secret.

Microsoft's own numbers show the scale. In its 2025 Digital Defense Report, Microsoft says identity-based attacks rose by 32% in the first half of 2025, that "more than 97% of identity attacks are password attacks", and that attackers get the usernames and passwords for these bulk attacks "largely from credential leaks" [14]. In May 2025 Microsoft repeated that it observed "7,000 password attacks per second", more than double the 2023 rate, a figure from its 2024 Digital Defense Report [15].

Three attack patterns explain why a stronger password doesn't fix this:

| Attack | How it works | Does a longer password help? |
|---|---|---|
| Credential stuffing | Leaked username and password pairs are tried on other services | No. The password is already known |
| Password spray | A few common passwords are tried against many accounts | A little. Banned password lists help more |
| Phishing | A fake page asks the user to type the password | No. The user hands it over |

The first video in this unit, "Why Your Password is Not Enough: The Truth About MFA", makes the key point well: guessing stopped being the main attack years ago. Someone else already knows your password, so length and an exclamation mark at the end change nothing. A password manager is still worth it because it gives every site a unique password, so one leak doesn't open the others. But a password stored anywhere can still be stolen.

Entra ID has one built-in help on the password side. Microsoft Entra Password Protection applies a global banned password list to every user when they change or reset their password. There is nothing to enable, and it can't be disabled [12]. You can add a custom list of company terms. That reduces spray success. It does nothing against stuffing or phishing.

## What "multifactor" really means

Microsoft defines MFA as requiring two or more of these [1]:

- **Something you know**, typically a password or PIN.
- **Something you have**, "such as a trusted device that's not easily duplicated, like a phone or hardware key".
- **Something you are**, such as a fingerprint or face scan.

The rule that trips people up: two items from the same category count as one factor. The video's example is a password "Sunshine" plus the security question "your mother's maiden name". Both are things you know. An attacker who can phish one can usually phish or look up the other. Security questions feel personal, but the answers are often public. Entra ID only allows security questions for password reset, not for sign-in [8].

A second subtle point from the video: a text message code counts as "something you have", because it goes to your phone. The category is right. The delivery channel is weak. Those are two different questions, and you need to ask both.

### What happens during an MFA sign-in

In the classic flow, the user enters a password, Entra ID checks it, and then asks for a second proof before issuing a token. That second proof is a one-time code, a push approval or a cryptographic signature from a device. You don't need to change apps to use Entra MFA. The prompt is part of the Entra sign-in itself [1].

Phishing-resistant methods work differently. With a passkey, security key or Windows Hello for Business, the device holds a private key that never leaves it. The sign-in page sends a challenge, the device signs it, and Entra ID checks the signature with the public key. No reusable secret is ever typed, so there is nothing to steal over the keyboard or read out on the phone. Unit 6 covers [passkeys and FIDO2 in Entra](https://www.m365.fm/learn/course/identity-access-professional/passkeys-fido2-entra/) in depth.

## Not all MFA is equal: a ranking of methods

Entra ID supports a long list of second-factor methods: Microsoft Authenticator, Authenticator Lite in Outlook, Windows Hello for Business, passkeys, QR code, certificate-based authentication, external MFA, Temporary Access Pass, hardware and software OATH tokens, SMS and voice call [1][2]. Here is how they compare for a typical workforce tenant. The ranking is our summary of Microsoft's guidance [2][3][4].

| Tier | Methods | Main weakness | Use it for |
|---|---|---|---|
| Weakest | SMS, voice call | Codes can be redirected, for example by a SIM swap; codes can be phished | Fallback only, for example frontline workers without a smartphone |
| Better | OATH codes (software or hardware tokens) | Codes can be phished through a fake page | Users who can't use push |
| Good | Microsoft Authenticator push with number matching | Can be phished through a real-time proxy; users can be talked into approving | Practical baseline for most users |
| Best | Windows Hello for Business, passkeys (device-bound or synced), FIDO2 security keys, passkeys in Authenticator, Platform Credential for macOS, certificate-based authentication | Device setup and recovery effort | Admins first, then everyone |

### Text messages and voice calls

Microsoft is blunt: "Microsoft recommends users move away from using text messages or voice calls for multifactor authentication" [3]. The video explains why. A text message travels over the phone network. An attacker who convinces your carrier to move your number to their SIM card receives your codes. Codes can also be phished: a fake page asks for the code and passes it on within seconds.

Microsoft's phone methods page also shows that "text message" no longer always means SMS. MFA codes can arrive by RCS on Android or by WhatsApp in some regions, with Microsoft branding and a verified checkmark [3]. That is better than plain SMS, but it is still a code a user can type into the wrong page.

The video quotes 2019 Google research on how well SMS codes and phone prompts stop bulk and targeted phishing. We couldn't open that study for this article, so treat the exact percentages as the video's figures, not verified numbers. The direction is consistent with Microsoft's guidance: prompts beat SMS, and phishing-resistant methods beat both.

### Authenticator push and number matching

Plain "Approve or Deny" push had a well-known weakness: users approved prompts they didn't start, either by habit or after being flooded with requests. Number matching fixes most of that. The sign-in screen shows a number, and the user must type it into Authenticator to approve [4]. You can't approve a sign-in you aren't looking at.

Number matching applies to MFA, self-service password reset, combined registration, the AD FS adapter and the NPS extension. It doesn't work with push approvals on Apple Watch or Android wearables, so those users must approve on the phone [4]. Number matching "is enabled for all Authenticator push notifications" [4]. Unit 5 covers [MFA fatigue attacks](https://www.m365.fm/learn/course/identity-access-professional/mfa-fatigue-attacks/) and the extra context settings (location and app name) in detail.

### Phishing-resistant methods

Microsoft's overview says traditional MFA with SMS, email codes or authenticator apps "significantly improves security over password-only systems", but these options "are prone to remote phishing attacks". It recommends Windows Hello for Business, passkeys and FIDO2 security keys, or certificate-based authentication "because they provide the most secure sign-in experience" [2].

Why do they resist phishing? The key is bound to the real site. A fake page can't get a valid signature for the real domain, there is no code to relay and no yes button to press. Microsoft's passkey announcement adds a usability argument from consumer Microsoft account sign-ins: passkey users were "three times more successful at getting into their account than password users" (about 98% versus 32%), and passkey sign-ins are "eight times faster than a password and multifactor authentication" [15].

One correction to the first video: it says passkey sign-in is about three times faster than a password. In Microsoft's announcement, "three times" refers to the success rate, not speed [15]. The speed figure is eight times faster than password plus MFA.

### The rule of thumb

The video sums it up in one line that is worth keeping: any MFA is better than no MFA, and phishing-resistant MFA is better than everything else. In Entra ID you can enforce that difference with authentication strengths. There are three built-in strengths: **Multifactor authentication strength**, **Passwordless MFA strength** and **Phishing-resistant MFA strength** [5]. A Conditional Access policy can require the phishing-resistant strength for admin roles while allowing normal MFA for other users. Unit 8, the [Conditional Access guide](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/), shows how.

## Why a 4-digit PIN can beat a 14-character password

The second video in this unit, "Why a 4-Digit PIN is Stronger Than a 14-Character Password", answers a question users ask every time Windows Hello for Business is rolled out: how can a short PIN be safer than a long password?

The answer is that the PIN plays a different role. A password is a shared secret: you and the server both know it, so either side can leak it. Windows Hello for Business uses a key pair instead. The public key is registered with the account. The private key is created on the device and stays there. The PIN only unlocks that private key locally.

Microsoft's Windows Hello for Business FAQ lists the reasons [13]:

| Property | Password | Windows Hello PIN |
|---|---|---|
| Where it works | Anywhere, from any device | "Tied to the specific device on which it's set up. That PIN is useless to anyone without that specific hardware" |
| Where it is stored | Sent to and checked by a server | "Local to the device, never transmitted anywhere, and it isn't stored on the server" |
| Guessing protection | Depends on server lockout policies | TPM "anti-hammering features that thwart brute-force PIN attacks"; "after too many incorrect guesses, the device is locked" |
| Weak patterns | Depends on password policy | Simple PINs with a constant step between digits, like 1234, are rejected |

An attacker who learns your PIN by looking over your shoulder still needs your device. An attacker who steals your password can use it from anywhere in the world.

### Is Windows Hello for Business really MFA?

Yes. Microsoft describes it as "two-factor authentication": something you have (the private key protected by the device's security chip) and something you know (the PIN) or something you are (biometrics). Microsoft also says the Windows Hello for Business key "meets Microsoft Entra multifactor authentication (MFA) requirements and reduces the number of MFA prompts users will see" [13]. It is on Microsoft's list of phishing-resistant methods [2].

### Privacy of biometrics

Users often worry that their face or fingerprint is sent to Microsoft. It isn't. The FAQ says the biometric enrollment data "is device specific, is stored locally on the device, and does not leave the device or roam with the user" [13]. This matches what the video says: Windows stores an encrypted template, not a photo.

### Windows Hello vs Windows Hello for Business

The video also draws a line that confuses many users. Windows Hello is the consumer feature that unlocks a personal device or Microsoft account. Windows Hello for Business is the managed version that your IT team sets up for a work account in Entra ID or Active Directory, with device trust and policy behind it [13]. Only the business version gives you the enterprise guarantees above.

## How to turn MFA on in Entra ID

Now the practical part. There are three ways to require MFA in Entra ID, and you should use exactly one of the first two.

| Option | License | What it does | When to use it |
|---|---|---|---|
| Security defaults | Free | MFA registration for everyone, MFA for admins, MFA for users "when necessary", blocks legacy authentication and device code flow [6] | Small tenants without Entra ID P1 |
| Conditional Access | Entra ID P1 (included in Microsoft 365 Business Premium) [16] | You decide who, which apps, which conditions and which strength | Every tenant that has P1 |
| Per-user MFA (legacy) | Free | Forces MFA for each enabled user, regardless of app or risk | Avoid; move to one of the above |

### Security defaults

Security defaults are on for new tenants. Microsoft says there is a 24-hour grace period after tenant creation before protections are enforced, and since July 29, 2024 there is no longer a 14-day window for users to register [6]. Under security defaults, users register Microsoft Authenticator with notifications. They can also use codes from Authenticator or a third-party OATH app [6]. Microsoft decides when a user is prompted, "based on factors such as location, device, role, and task" [6].

To check or change it: sign in to the Microsoft Entra admin center as at least a Conditional Access Administrator, go to **Entra ID** > **Overview** > **Properties** > **Manage security defaults** [6]. Microsoft says organizations with P1 or P2 licenses are probably better served by Conditional Access [6]. If you turn security defaults off, replace them immediately with Conditional Access policies. Microsoft-managed Conditional Access policies exist to keep the same protections [6].

### Mandatory MFA for admin portals and tools

Microsoft has made part of this decision for you. As of December 2026 [7]:

- **Phase 1 (since October 2024):** MFA is required for the Azure portal, Microsoft Entra admin center and Microsoft Intune admin center. Since February 2025 it also rolls out for the Microsoft 365 admin center.
- **Phase 2 (since October 1, 2025):** MFA rolls out for Azure CLI, Azure PowerShell, the Azure mobile app, infrastructure-as-code tools and REST API endpoints for create, update and delete operations.

Three consequences matter in practice. Emergency access ("break glass") accounts also need MFA; Microsoft recommends a passkey (FIDO2) or certificate-based authentication for them [7]. Workload identities such as managed identities and service principals aren't affected. And user accounts used as service accounts for scripts will break; Microsoft says to move them to workload identities [7]. Unit 13 covers [workload identities](https://www.m365.fm/learn/course/identity-access-professional/entra-workload-identities/).

### The Authentication methods policy

All method settings now live in one place. Microsoft announced the deprecation of the legacy MFA and SSPR method settings in March 2023, and "beginning September 30, 2025, authentication methods can't be managed in these legacy MFA and SSPR policies" [8]. If your tenant still shows a migration state other than **Migration Complete**, finish it: open the Authentication methods policy, select **Manage migration**, test in **Migration in progress**, then set **Migration Complete** [9].

The path: sign in as at least an Authentication Policy Administrator and go to **Entra ID** > **Authentication methods** > **Policies** [8]. Target methods to groups, not individual users; Microsoft removed individual user targeting and recommends one consolidated group per method [8].

Several settings in this policy can be **Microsoft managed**, which lets Microsoft switch protections on as threats change. As of December 2026, the registration campaign, system-preferred authentication and Authenticator Lite are enabled under Microsoft managed; location and app name in notifications and report suspicious activity are disabled [10]. System-preferred authentication prompts users with their most secure registered method instead of the one they picked as default [11]. Leave it on.

## Worked example: MFA rollout for a 300-person company

This is an illustrative plan for a company with Microsoft 365 Business Premium, 300 users, 8 admins and a mix of Windows laptops and smartphones. It isn't a Microsoft procedure.

1. **Week 1, admins.** Register two FIDO2 security keys for each of two emergency access accounts and store them separately [7]. Require the phishing-resistant authentication strength for all admin roles through Conditional Access [5]. Admins register passkeys or Windows Hello for Business first.
2. **Week 1, cleanup.** Confirm the Authentication methods policy shows **Migration Complete** [9]. Check that security defaults are off only because Conditional Access policies replace them [6].
3. **Week 2, pilot.** Pick 20 users from IT, finance and sales. Enable Microsoft Authenticator and Windows Hello for Business for them. Keep SMS enabled only as a recovery fallback.
4. **Weeks 3 and 4, high-risk groups.** Roll out to everyone who can reset passwords, approve payments or touch core systems. The video gives the same order: riskiest accounts first.
5. **Weeks 5 to 8, everyone.** Use the registration campaign to nudge users to Authenticator or passkeys [10]. Require MFA for all users and all cloud apps through Conditional Access.
6. **Ongoing.** Every user has at least two registered methods. The helpdesk has a verified recovery process. Check sign-in logs for SMS use each month and move those users up.

Communicate before each step. People accept MFA better when they know when the prompt will appear and what to do when they lose their phone. That recovery path is the most common gap. A second factor you can't replace turns into a lockout.

## Common mistakes

| Mistake | Why it hurts | Better approach |
|---|---|---|
| Counting security questions as a second factor | Same category as the password | Use a factor from a different category [1] |
| Leaving SMS as the main method | Codes can be redirected and phished | Authenticator with number matching, then phishing-resistant [3][4] |
| Mixing per-user MFA, security defaults and Conditional Access | Users get unpredictable prompts; gaps appear | Pick security defaults or Conditional Access |
| Forgetting emergency access accounts | Admin portals now require MFA for them too [7] | FIDO2 or certificate-based authentication for break-glass accounts |
| Using user accounts for automation | Phase 2 enforcement breaks scripts [7] | Move to managed identities or service principals |
| Only one registered method per user | A lost phone becomes a helpdesk emergency | At least two methods, plus a recovery process |
| Calling all MFA "done" | Push and codes can still be phished [2] | Plan the move to phishing-resistant methods, admins first |

## Limits and licensing as of December 2026

- **Free tier:** security defaults and Entra Password Protection's global banned list work without premium licenses [6][12]. Mandatory MFA applies to all tenants [7].
- **Entra ID P1:** Conditional Access, including authentication strengths. Microsoft 365 Business Premium includes Conditional Access features [16]. Risk-based policies need Entra ID P2 [16].
- **Number matching:** not supported on Apple Watch or Android wearables [4].
- **Windows Hello for Business:** the credential only works on the device where it was created [13].
- **Statistics:** Microsoft's figures vary by report and year: "more than 99.2%" of account compromise attacks blocked by MFA in Microsoft research cited on the mandatory MFA page [7], "over 99%" for phishing-resistant MFA in the 2025 Digital Defense Report [14]. Treat them as strong evidence, not a guarantee. The first video says the same.

## FAQ

### Why is MFA important if I have a strong password?

Because most attacks don't guess passwords. They reuse leaked ones or phish them. Microsoft says more than 97% of identity attacks are password attacks [14]. A strong password doesn't help when the attacker already has it. MFA adds a proof the attacker doesn't have.

### Is SMS two-factor authentication still safe?

It is better than nothing, but it is the weakest MFA method. Microsoft recommends moving away from text messages and voice calls [3]. Use Authenticator with number matching or a phishing-resistant method instead, and keep SMS only as a fallback.

### Can MFA be bypassed?

Yes. Code and push methods can be phished through a fake sign-in page that relays the code in real time, and users can be pushed into approving prompts. Phishing-resistant methods such as passkeys, Windows Hello for Business and certificates stop these attacks [2]. No MFA method helps once malware on the device steals the session token issued after sign-in [14]; that needs device security and Conditional Access session controls (unit 8), not a different factor. Unit 5 covers [MFA fatigue attacks](https://www.m365.fm/learn/course/identity-access-professional/mfa-fatigue-attacks/).

### Why is a Windows Hello PIN more secure than a password?

The PIN only works on one device, is never sent to a server and is protected by the TPM against guessing. It unlocks a private key that stays on the device [13]. A stolen PIN is useless without the device.

### Does Windows Hello for Business count as MFA in Entra ID?

Yes. Microsoft calls it two-factor authentication and says the key meets Entra MFA requirements [13]. It is also on Microsoft's list of phishing-resistant methods [2].

### Do I need Entra ID P1 for MFA?

No. Security defaults give every tenant MFA for free [6]. You need P1 for Conditional Access, which lets you choose who, when and which strength [16].

### Is MFA mandatory for Microsoft 365 admins?

Yes. MFA is enforced for the Azure portal, Entra admin center, Intune admin center and Microsoft 365 admin center, and for Azure CLI and PowerShell write operations, as of December 2026 [7].

## Conclusion and next steps

MFA matters because passwords fail in ways that a longer password can't fix. Leaks, reuse and phishing give attackers the secret directly. A second, different factor stops most of those attacks, and a phishing-resistant factor stops nearly all of them. The method matters as much as the decision to use MFA at all. SMS is a fallback, Authenticator with number matching is the baseline, and Windows Hello for Business, passkeys and certificates are the goal.

Next steps:

1. Open **Entra ID** > **Authentication methods** > **Policies** and confirm the migration shows **Migration Complete**.
2. Decide: security defaults (no P1) or Conditional Access (P1). Don't mix them with per-user MFA.
3. Give emergency access accounts phishing-resistant methods and move service accounts to workload identities.
4. Pilot Windows Hello for Business or passkeys with admins and IT, then roll out by risk.

Continue with [MFA fatigue attacks](https://www.m365.fm/learn/course/identity-access-professional/mfa-fatigue-attacks/) in unit 5 and [passkeys and FIDO2](https://www.m365.fm/learn/course/identity-access-professional/passkeys-fido2-entra/) in unit 6. Related glossary entries: [MFA](https://www.m365.fm/entity/mfa/), [phishing-resistant MFA](https://www.m365.fm/entity/phishing-resistant-mfa/), [Windows Hello for Business](https://www.m365.fm/entity/windows-hello-for-business/), [Microsoft Authenticator](https://www.m365.fm/entity/microsoft-authenticator/), [security defaults](https://www.m365.fm/entity/security-defaults/) and [authentication strength](https://www.m365.fm/entity/authentication-strength/). The full course is on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Entra, security and Copilot.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages for Entra were read from their published source files in the MicrosoftDocs/entra-docs GitHub repository; "last updated" is the page's ms.date. Sources 13 to 15 were opened with WebFetch.

1. How it works: Microsoft Entra multifactor authentication (last updated March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mfa-howitworks (S)
2. Authentication methods in Microsoft Entra ID, including phishing-resistant methods (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/overview-authentication (S)
3. Phone authentication methods in Microsoft Entra ID (last updated October 26, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-phone-options (S)
4. How number matching works in MFA push notifications (last updated November 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-mfa-number-match (S)
5. Overview of Microsoft Entra authentication strength (last updated March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths (S)
6. Security defaults in Microsoft Entra ID (last updated July 21, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults (S)
7. Mandatory multifactor authentication for Azure and admin portals (last updated April 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mandatory-multifactor-authentication (S)
8. Authentication methods policy overview, including legacy policy migration (last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-methods-manage (S)
9. Migrate MFA and SSPR policy settings to the Authentication methods policy (last updated January 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-authentication-methods-manage (S)
10. Protecting authentication methods in Microsoft Entra ID (default protection and Microsoft managed settings; last updated May 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-default-enablement (S)
11. System-preferred authentication (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-system-preferred-authentication (S)
12. Eliminate bad passwords using Microsoft Entra Password Protection (last updated March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/authentication/concept-password-ban-bad (S)
13. Common questions about Windows Hello for Business (last updated October 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/windows/security/identity-protection/hello-for-business/faq (S)
14. Extortion and ransomware drive over half of cyberattacks (Microsoft Digital Defense Report 2025; October 16, 2025). Microsoft On the Issues. https://blogs.microsoft.com/on-the-issues/2025/10/16/mddr-2025/ (S)
15. Pushing passkeys forward: Microsoft's latest updates for simpler, safer sign-ins (May 1, 2025). Microsoft Security Blog. https://www.microsoft.com/en-us/security/blog/2025/05/01/pushing-passkeys-forward-microsofts-latest-updates-for-simpler-safer-sign-ins/ (S)
16. Microsoft Entra licensing, Conditional Access section (last updated October 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/licensing (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): microsoft.com Security 101 "What is multifactor authentication (MFA)?", Okta "Why basic MFA isn't enough to defeat modern phishing", Forrester "Microsoft Makes Passkeys Default", TechRadar "Authentication in 2026".

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 4 "MFA basics". Videos: OaQ4JY-lxMQ "Why Your Password is Not Enough: The Truth About MFA" (14:01; no English summary in video_seo; German transcript read in parts) and 35CrqAetUWA "Why a 4-Digit PIN is Stronger Than a 14-Character Password" (14:06; no English summary; German transcript read in parts).
- Video statements checked: factor categories, number matching, mandatory admin portal MFA, WHfB PIN properties, biometrics stay local: confirmed [1][4][7][13]. "Passkeys three times faster than passwords" corrected: three times refers to success rate (98% vs 32%), speed is eight times faster than password plus MFA [15]. Not verified and not repeated as fact: Google 2019 SMS/prompt percentages, Verizon 2025 DBIR bypass shares (token theft 31%, prompt bombing 20%, AiTM 9%), CISA quote, "2.8 billion passwords" and "73% duplicates" figures, "300 million fraudulent sign-ins per day" (older Microsoft figure). The Uber 2022 story was left out.
- Security defaults page [6] mentions both a 24-hour enforcement grace period for new tenants and the removal of the 14-day registration window; both stated as on the page.
- Boundaries: MFA fatigue (unit 5), passkeys (unit 6), Conditional Access (unit 8), workload identities (unit 13) only linked.
- Our recommendation, not from a source: the method tier table wording, the 300-person rollout (illustrative), the common mistakes table.
- Volatile: Microsoft managed setting states, mandatory MFA phases, statistics. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcripts of both videos (no English summaries available) and 16 sources opened today (13 Microsoft Learn, 2 Microsoft blogs, 1 Microsoft Learn Windows FAQ). No pre-written source article existed for this course.
- Internal links: course page (3x), units 3 and 5 (previous and next), units 6, 8, 13 (slugs from `artikel-slugs.txt`); entities mfa, phishing-resistant-mfa, windows-hello-for-business, microsoft-authenticator, security-defaults, authentication-strength, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 3,991.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Passkey figures checked in [15] (May 1, 2025): "three times more successful" (about 98% versus 32%) and "eight times faster than a password and multifactor authentication". Both confirmed; the section is about consumer Microsoft accounts, now stated in the text. The correction of the video's "three times faster" stands. The 7,000 attacks per second figure is attributed in [15] to the 2024 Digital Defense Report; text adjusted.
- Number matching: [10] still has older text calling number matching optional, so the claim now cites [4] only ("enabled for all Authenticator push notifications", November 6, 2025).
- Confirmed: Digital Defense Report figures [14], mandatory MFA phases and break-glass advice [7], security defaults 24-hour grace period, July 29, 2024 change and device code flow block [6], legacy policy cutoff September 30, 2025 and no individual user targeting [8], Microsoft managed defaults [10], RCS/WhatsApp and SMS advice [3], three built-in authentication strengths [5].

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered before the first H2. Meta lengths rechecked (title 56, description 149). Course page linked 2x, previous and next unit links correct.
- SEO: first H2 renamed to "Why MFA matters: a password alone fails" so the keyword appears in an H2.
- Expert: FAQ "Can MFA be bypassed?" now notes that no MFA method helps against session token theft by malware on the device [14]. Per-user MFA row no longer claims MFA "on every sign-in" (remembered sessions apply). Removed [11] from the Windows Hello limit line (that source covers system-preferred authentication and does not back the claim).
- Overlap with unit 5 checked: fatigue and context settings only linked.
- Word count (`wc -w`, H1 to end of conclusion): 4,044.
- No exam codes, no certification names, no em dashes, no YouTube links.
