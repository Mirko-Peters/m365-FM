# SEO metadata

| Field | Value |
|---|---|
| Meta title | MFA Fatigue Attacks: Push Bombing, AiTM and Token Theft (55 characters) |
| Meta description | How MFA fatigue, adversary-in-the-middle phishing and token theft get past MFA in Microsoft Entra ID, and which controls stop each attack. (139 characters) |
| Slug | `https://www.m365.fm/learn/course/identity-access-professional/mfa-fatigue-attacks/` |
| Main keyword | MFA fatigue attack |
| Search intent | Informational with a practical follow-up: "What is an MFA fatigue attack, how do attackers bypass MFA, and what do I configure in Entra ID to stop it?" Audience: identity and security admins who already run MFA and want to know where it still fails |
| Secondary keywords | MFA push bombing, MFA bombing, MFA bypass attacks, adversary-in-the-middle phishing, AiTM phishing Microsoft 365, token theft, session cookie theft, number matching, report suspicious activity, token protection, device code phishing |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,556 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "MFA fatigue attack push bombing Microsoft Entra defense". Page one shows SIEM vendor detection rules (Datadog "Azure AD MFA push fatigue"), SIEM use-case pages (ManageEngine), security vendor glossary pages (Proofpoint "MFA Fatigue Attacks") and the 2022 Microsoft Entra blog post "Defend your users from MFA fatigue attacks".

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Entra blog "Defend your users from MFA fatigue attacks" (2022) | number matching and additional context explained by Microsoft | written before number matching became mandatory; no AiTM, no token theft, no 2026 controls |
| Vendor glossary pages (for example Proofpoint) | clear definition of push bombing | generic, no Entra admin paths, no answer to "what do I do after number matching" |
| SIEM detection rules (Datadog, ManageEngine) | detection logic for repeated denied pushes | detection only, no prevention, still say "Azure AD" |

**Gaps this article fills:** Most pages stop at push bombing. In a 2026 Microsoft 365 tenant, number matching is already on for everyone, so the real question is what attackers do instead. This article separates the four bypass families (prompt abuse, telephony abuse, adversary-in-the-middle relay and token replay, plus device code phishing), maps each one to the Entra control that actually stops it, and gives a response playbook for a user who reports a prompt they did not start. Passkey rollout is only introduced here; it has its own unit.

---

# MFA Fatigue Attacks: How Push Bombing, AiTM Phishing and Token Theft Get Past MFA

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** An MFA fatigue attack, also called push bombing, is when an attacker who already has a user's password triggers sign-in prompts again and again until the user approves one [12][15]. In Microsoft Entra ID, number matching is now enforced for all Microsoft Authenticator push notifications, so a blind tap no longer works [1]. Attackers have moved on to adversary-in-the-middle (AiTM) phishing, which relays the real MFA prompt and steals the session cookie, and to device code phishing [13][14]. Phishing-resistant methods such as passkeys close the AiTM path, session revocation and token controls limit stolen sessions, and a Conditional Access block closes device code phishing [9][13][10].

> **Key takeaways**
> - MFA fatigue is one of several MFA bypass families. MITRE ATT&CK tracks it as technique T1621, "Multi-Factor Authentication Request Generation" [15].
> - Number matching and additional context (app name and location) defeat classic push bombing. Number matching is on for all Authenticator push notifications [1][2].
> - AiTM phishing does not fight MFA. It passes the user's MFA through a reverse proxy and keeps the resulting session cookie [13].
> - A password reset alone does not end a stolen session. Revoke sessions, and rely on Continuous Access Evaluation for Exchange, SharePoint and Teams [8][7].
> - Report suspicious activity turns a user's "this wasn't me" into high user risk that Conditional Access can act on [3].
> - The structural fix is phishing-resistant authentication enforced with an authentication strength, plus Token Protection where it fits, as of December 2026 [9][5].

> **About this unit:** This is unit 5 of 20 in **[Identity and Access Professional](https://www.m365.fm/learn/course/identity-access-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit explained [why MFA matters](https://www.m365.fm/learn/course/identity-access-professional/why-mfa-matters/). This unit shows how attackers get around it. The next unit covers [passkeys and FIDO2 in Entra ID](https://www.m365.fm/learn/course/identity-access-professional/passkeys-fido2-entra/), the fix for most of what you read here.

## What an MFA fatigue attack is

Microsoft's identity team described the pattern in 2022: attackers who already have the correct password trigger push, voice or SMS requests over and over until the user approves one, often by accident [12]. The same post reports that Microsoft's studies found about 1% of users accept a simple approval request on the first try [12]. At scale, 1% is enough.

MITRE ATT&CK lists the technique as T1621. Its description says adversaries "bombard users with MFA push notifications, SMS messages, and phone calls" until one is accepted, and notes that the same trick works through self-service password reset when push is enabled [15].

The first video, "Why Your MFA is Still Failing: The Truth About MFA Fatigue", opens with a familiar scene: seven in the morning, a prompt appears, and the half-awake user taps approve. Its central point: most MFA assumes the user decides correctly every time. The fix is not a better question but a credential the user cannot hand over.

### Why the attacker already has the password

MFA fatigue is the second step. The password comes from phishing, reuse, an infostealer or a breach dump. Microsoft draws the useful conclusion: repeated prompts mean the attacker has the right password, so a password change stops them [12].

## Four families of MFA bypass

"MFA bypass" is a loose term. For planning, split it into four families. Each one needs a different control, and controls for one family do little against the others.

| Family | How it works | What the user sees | Stopped by |
|---|---|---|---|
| Prompt abuse (push bombing) | Attacker signs in with the stolen password and triggers prompts until one is approved | Unexpected prompts, often many in a row | Number matching, additional context, report suspicious activity [1][2][3] |
| Telephony abuse | SMS codes or voice calls are intercepted, read on a lock screen or redirected through a SIM swap | Often nothing at all | Moving users off SMS and voice; Microsoft is retiring its own SMS and voice delivery [11] |
| AiTM relay and token replay | A reverse proxy shows the real sign-in page, passes the real MFA prompt and keeps the session cookie | A normal sign-in, sometimes followed by an error or a document | Phishing-resistant methods, Token Protection, session revocation, CAE [9][5][8][7] |
| Device code phishing | Attacker starts a legitimate device code sign-in and tricks the user into entering the code on the real Microsoft page | A genuine Microsoft page asking for a code | Blocking device code flow in Conditional Access [10][14] |

This is why "MFA for everyone" is not a finish line. Number matching fixes the first row. In rows three and four the user completes MFA correctly, on a real Microsoft endpoint, for a session the attacker ends up holding.

## Family 1: push bombing and how Entra blunts it

### Number matching is on for everyone

With number matching, the sign-in page shows a number and the user must type it into Microsoft Authenticator to approve. Microsoft's documentation is direct: "Number matching is enabled for all Authenticator push notifications" [1]. It applies to MFA, self-service password reset, combined registration, the AD FS adapter on patched Windows Server versions, and the NPS extension in a modified form [1].

Two edges are worth knowing as of December 2026 [1]:

- **Wearables:** number matching is not supported on Apple Watch or Android wearable notifications. Those users approve on their phone.
- **NPS extension (RADIUS, often VPN):** NPS does not support number matching. Recent versions of the NPS extension (1.2.2216.1 or later) prompt for a time-based one-time password (TOTP) instead of Approve/Deny, but only if the user has a TOTP method registered. Users without one still see Approve/Deny. Your VPN is therefore a likely place where plain push approval survives.

### Additional context shows the app and location

Additional context adds the application name and an IP-based geographic location to Authenticator push and passwordless notifications [2]. A user who is not signing in to anything, and sees a request for an app they never use from a country they are not in, has a much easier decision. You can enable the app name and the location separately and target each to groups [2].

Admin path: Microsoft Entra admin center > **Entra ID** > **Authentication methods** > **Policies** > **Microsoft Authenticator** > **Configure**. You need at least the Authentication Policy Administrator role [2]. If you leave the settings on "Microsoft managed", check what Microsoft currently applies rather than assuming it is on.

### Report suspicious activity turns "no" into a signal

Denying a prompt protects one sign-in. Reporting it protects the account. With **Report suspicious activity** enabled, a user can report an unknown prompt in Authenticator or by phone, and Microsoft Entra sets that user to **high user risk** [3]. The report appears in the sign-in logs as a sign-in rejected by the user, in the audit logs, and in the ID Protection risk detections report as "User Reported Suspicious Activity" with risk level high [3].

Important details from the documentation [3]:

- The feature replaced the legacy Block/unblock users, Fraud alert and Notifications settings, which were removed on March 1, 2025.
- Setting it to **Microsoft managed** leaves it disabled. Set it to **Enabled** explicitly in the Authentication methods policy **Settings**.
- A user is not marked high risk if they authenticate passwordlessly.
- With Microsoft Entra ID P2, a risk-based Conditional Access policy can block high-risk users or require a secure password change. Without P2, you use the risk detection events to find and disable affected users manually or with Graph automation.

ID Protection also has its own detection for this pattern. **Suspicious MFA authentication approval** combines Password + MFA sign-ins with Authenticator telemetry and analyzes how far apart the requesting and approving devices are; it flags the sign-in as high risk in real time and needs P2 [4]. Unit 14 covers [Entra ID Protection](https://www.m365.fm/learn/course/identity-access-professional/entra-id-protection/) in depth.

### What number matching does not change

The 90-minute video makes a sharp point here: number matching raised the cost for the attacker, but it did not change the model. The user is still asked a question, and the attacker is still the one who decides when it is asked. An AiTM page simply shows the user the number, and the user types it in because the whole flow looks genuine. Number matching is a strong fix for blind approval and no fix for relay.

## Family 2: SMS, voice and SIM swaps

A text message is bound to a phone number, not to a device. A phone number can be moved by a carrier, which is what a SIM swap is: the attacker convinces the carrier to move the number and receives the codes. Nobody in the tenant sees anything unusual, because the code went to the registered number. The video adds the less dramatic risks: messages cross networks you do not control and can be read on a lock screen.

Microsoft has drawn its own conclusion. The Entra documentation, updated December 3, 2026, says "SMS and voice are no longer positioned as secure authentication methods and will no longer be provided natively in Entra ID" [11]. As of December 2026, Microsoft-provided SMS and voice retire on February 1, 2027 for most users and on July 1, 2027 for Global Administrators and external users; users whose only method is SMS or voice must then register a passkey [11]. Organizations with a documented need can bring their own telephony provider through Microsoft Security Store [11]. The full timeline, including the automatic passkey enablement since September 2026, is in the [passkeys unit](https://www.m365.fm/learn/course/identity-access-professional/passkeys-fido2-entra/). The practical message: every user still on SMS is both a SIM-swap target and a February 2027 help desk ticket.

## Family 3: adversary-in-the-middle phishing and token theft

### How an AiTM attack works

The 90-minute video walks through the attack step by step, and it matches Microsoft's threat intelligence reporting:

1. The user gets a routine-looking lure: a shared document, an invoice, a voicemail transcript.
2. The link opens a reverse proxy, not a copied page. The proxy fetches the real Microsoft sign-in page live, so the logo, the tenant branding and the background image are all genuine. Only the address bar is wrong.
3. The user enters their email and password. The proxy forwards both to Microsoft.
4. Microsoft asks for MFA. The prompt reaches the user through the proxy and looks exactly as expected, including the number to match.
5. Microsoft issues a session cookie. It comes back through the proxy, and the attacker's server keeps a copy.
6. The attacker imports the cookie into their own browser. Microsoft sees a signed-in session.

Microsoft's March 2026 analysis of the Tycoon2FA kit describes the same mechanics: it captured "session cookies generated during the authentication process", and MFA codes were "relayed through Tycoon2FA's proxy servers" [13]. The kit sent "tens of millions of phishing messages reaching over 500,000 organizations each month worldwide" before Microsoft's Digital Crimes Unit and Europol disrupted it [13]. The technique lives on in other kits.

### Why a password reset is not enough

With a stolen session cookie, the attacker no longer needs the password or MFA. MFA is already satisfied inside the token. This is where many incident playbooks fail. Microsoft states that with AiTM, access persisted after a password reset unless sessions and tokens were revoked [13].

How long access lasts after you act depends on the app [8]:

- Revoking sessions stops the user from getting new tokens for any app tied to Entra ID.
- Apps that use access tokens keep working until the token expires. By default, access tokens issued by Entra ID last one hour.
- Apps with their own session tokens keep the session until it expires or the app revokes it. Entra ID cannot revoke a session token that an app issued itself.

**Continuous Access Evaluation (CAE)** shortens that window for the services that matter most. Exchange Online, SharePoint Online and Teams subscribe to critical events: account deleted or disabled, password changed or reset, MFA enabled for the user, refresh tokens revoked by an admin, and high user risk detected by ID Protection [7]. Users then lose access from Microsoft 365 client apps "within minutes" [7]. Critical event evaluation does not depend on Conditional Access, so it works in any tenant [7]. Note the trade-off: in CAE sessions, token lifetime increases to up to 28 hours, because revocation is driven by events instead of time [7]. Apps that are not CAE-capable keep the one-hour model.

### Every door, not one

The second video, "How Attackers Bypass MFA in Microsoft 365 & Dynamics", adds a design point. In its examples, Conditional Access protected SharePoint, Teams and Exchange, but Dynamics 365 sat outside the policy scope, and a stolen refresh token was enough to reach the finance module. The lesson holds: attackers look for the weakest door, so policies must target **All resources**. Two notes: the video still says "Azure AD" (now Microsoft Entra ID), and it shows PIM granting Dynamics permissions directly. PIM manages Entra roles and groups; any Dynamics effect comes through groups mapped to Dynamics security roles. [Privileged Identity Management](https://www.m365.fm/learn/course/identity-access-professional/entra-pim-just-in-time/) has its own unit.

### Token Protection binds tokens to the device

Token Protection is a Conditional Access session control that "attempts to reduce token replay attacks by ensuring only device bound sign-in session tokens, like Primary Refresh Tokens (PRTs), are accepted" [5]. The PRT is cryptographically bound to the registered device, so a stolen token cannot be used from another device [5].

Scope as of December 2026 [5][6]:

| Item | Status |
|---|---|
| Windows native apps | Generally available |
| iOS/iPadOS and macOS native apps | Listed as generally available in the platform table, while the device section is still labeled preview; MDM-managed devices with the Microsoft Enterprise SSO plug-in only (on macOS, Platform SSO also works) |
| Browser apps | Preview on Windows and macOS, only selected web apps that access Azure Resource Manager |
| Resources | Exchange Online, SharePoint Online, Teams; on Windows also Azure Virtual Desktop and Windows 365 |
| License | Microsoft Entra ID P1 (per the Windows deployment guide) |

The browser gap matters: AiTM kits mostly steal browser session cookies, which Token Protection does not cover today. Use it for native apps on managed devices, not as your AiTM fix. Microsoft's deployment advice is to start with a pilot group in report-only mode and analyze both interactive and non-interactive sign-in logs before you enforce [5].

### Phishing-resistant methods break the relay

The real fix sits at the start of the chain. A passkey signs a challenge that is bound to the website's origin. If the user is on a proxy domain, the browser reports that domain, the signature is made for the wrong origin, and Microsoft rejects it. The user cannot be tricked into helping, because there is no code to type and no question to answer. As the video puts it, the protection does not depend on training, number matching or the user's mood at 7 a.m.; it depends on math and a browser that reports the address honestly.

In Entra, you enforce this with the built-in **Phishing-resistant MFA** authentication strength in Conditional Access. It accepts Windows Hello for Business or platform credential, FIDO2 security keys (passkeys) and multifactor certificate-based authentication; it does not accept Authenticator push, SMS, voice, OATH codes or a Temporary Access Pass [9]. Microsoft's Tycoon2FA guidance recommends exactly this: passwordless, phishing-resistant MFA, enforced for privileged roles first and for critical apps through authentication strength [13]. How to get users there is the topic of the [passkeys unit](https://www.m365.fm/learn/course/identity-access-professional/passkeys-fido2-entra/).

ID Protection also detects AiTM after the fact. The **Attacker in the Middle** detection is raised when a session is linked to a malicious reverse proxy and sets the user to high risk; it is calculated offline and requires Microsoft 365 E5 with Enterprise Mobility + Security E5 [4]. **Anomalous token** flags tokens with unusual lifetime or replay from an unfamiliar location and needs P2; Microsoft warns that low and medium detections still include more false positives than other detections [4].

## Family 4: device code phishing

Device code flow exists for devices without a keyboard, such as a meeting room display. The attacker starts a real device code sign-in and sends the victim the code with a pretext. The victim goes to the genuine Microsoft page, enters the code, completes MFA and, without knowing it, signs in the attacker's session. Microsoft's September 2026 analysis of the EvilTokens kit says the victim enters the code and grants access "without exposing credentials", and that the requesting session "is not strongly bound to the user's original context" [14].

This is the one bypass where a passkey does not save you, because the user authenticates on the real site for a flow they were tricked into approving. The control is to remove the flow. Device-based Conditional Access (a compliant device requirement) also helps where you can use it, because the attacker's machine is not managed. Microsoft's Conditional Access guidance says "Microsoft recommends blocking device code flow wherever possible" [10], and the EvilTokens post repeats it [14].

Admin path: **Entra ID** > **Conditional Access** > **Policies** > new policy > **Conditions** > **Authentication flows** > **Configure: Yes** > select **Device code flow**, grant **Block** [10]. Run it in report-only mode first and filter the sign-in logs by authentication protocol to find legitimate use, such as Teams Rooms devices, which you exclude by scoping to their resource accounts [10][14]. Watch for protocol tracking: once a session used device code flow, later sign-ins in that session are still evaluated against the policy [10]. Related consent-based tricks, where users grant an app access instead of a session, belong to [OAuth 2.0 and consent](https://www.m365.fm/learn/course/identity-access-professional/oauth-2-0-explained/).

## Defense map: which control stops what

| Control | Push bombing | SIM swap | AiTM relay | Token replay | Device code phishing | License (as of December 2026) |
|---|---|---|---|---|---|---|
| Number matching + additional context [1][2] | Stops | No effect | No effect | No effect | No effect | Included with Entra ID |
| Report suspicious activity [3] | Detects, raises risk | No effect | Partly, if the user notices | No effect | No effect | Feature included; automatic risk policy needs P2 |
| Remove SMS and voice [11] | Partly | Stops | No effect | No effect | No effect | Included |
| Phishing-resistant authentication strength [9] | Stops | Stops | Stops | Prevents new theft | No effect (sign-in happens on the real site) | Conditional Access needs P1 |
| Block device code flow [10] | No effect | No effect | No effect | No effect | Stops | P1 |
| Token Protection [5][6] | No effect | No effect | Native apps only | Stops for supported apps | No effect | P1 |
| Revoke sessions + CAE [8][7] | Response | Response | Response | Shortens window | Response | Included |
| ID Protection detections [4] | Detects | Detects some | Detects (offline) | Detects | Detects some | Mostly P2; AiTM detection needs E5 |

Two controls carry most of the weight: phishing-resistant authentication and blocking device code flow. The rest covers narrow cases or helps you respond.

## Response playbook: a user reports a prompt they did not start

The steps below assume Entra ID P2. Without it, do the same steps by hand.

1. **Assume the password is known.** A prompt the user did not start means someone passed the first factor [12].
2. **Check the risk detection.** **ID Protection** > **Dashboard** > **Risk detection**: look for "User Reported Suspicious Activity", "Suspicious MFA authentication approval" or "Attacker in the Middle" for the user [3][4].
3. **Read the sign-in logs.** Filter the user's sign-ins for the last 7 days. Look at IP addresses, locations, client apps and the authentication protocol column (device code flow shows up here) [10]. Check non-interactive sign-ins too, because replayed tokens show up there. The [sign-in troubleshooting unit](https://www.m365.fm/learn/course/identity-access-professional/entra-sign-in-troubleshooting/) shows how to read them.
4. **Reset the password securely and revoke sessions.** In the admin center, open the user and select **Revoke sessions**, or run `Revoke-MgUserSignInSession` [8]. If you see signs of active misuse, also disable the account for a short time; access tokens can stay valid up to an hour after revocation in apps that are not CAE-capable [14][8].
5. **Review the methods.** Remove authentication methods the user does not recognize. A new Authenticator registration or phone number is a classic persistence trick.
6. **Check the mailbox.** Microsoft's AiTM and device code reports both describe inbox rules created right after compromise to hide replies and run invoice fraud [13][14].
7. **Close the gap.** Move the user (and their peer group) to a phishing-resistant method, and add them to the enforcement policy.

## Worked example: a finance clerk at 7:04 a.m.

**Situation.** A 1,200-user company with Microsoft 365 E3 and Entra ID P1. Authenticator push for everyone, SMS as backup for 200 warehouse users. Conditional Access requires MFA for all users on all resources.

**7:04.** A finance clerk gets a prompt with a number she cannot see anywhere. She denies and reports it, so Entra marks her as high user risk [3]. Without P2 there is no automatic policy; the help desk sees it in the 9:00 risk review.

**9:10.** The sign-in logs show two sign-ins from one unfamiliar IP: the denied one at 7:04, and a successful one at 6:51 with MFA satisfied, Outlook on the web. The 6:51 sign-in came through an AiTM page behind a "shared invoice" mail. The 7:04 prompt was the attacker trying again with the stolen password.

**9:15.** Secure password reset, **Revoke sessions**, and a mailbox check: a new inbox rule moves every mail containing "invoice" to RSS Feeds. Rule removed.

**Afterwards.** The company (1) blocks device code flow except for four Teams Rooms accounts [10], (2) pilots passkeys for finance and admins with the Phishing-resistant MFA strength in report-only mode [9], and (3) plans the warehouse users' move off SMS before February 1, 2027 [11]. P2 goes on next year's list.

The lesson: number matching worked. It caught the second attempt. The first attempt never needed it.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Treating number matching as the end of the project | It stops blind approval, not relay or replay [1][13] | Plan for phishing-resistant methods next |
| Leaving Report suspicious activity on "Microsoft managed" | It stays disabled [3] | Set it to Enabled and tell users how to use it |
| Resetting the password and closing the ticket | Stolen session cookies keep working [13][8] | Always revoke sessions and check inbox rules |
| Conditional Access scoped to "Office 365" only | Other apps become the side door, as the Dynamics example in the video shows | Target All resources, with documented exclusions |
| Allowing device code flow everywhere | EvilTokens-style phishing passes MFA on the real site [14] | Block it, exclude only known devices [10] |
| Selling Token Protection as an AiTM fix | Browser sessions are mostly out of scope today [5] | Use it for native apps on managed devices |
| Ignoring the VPN | NPS still shows Approve/Deny unless a TOTP method is registered [1] | Register TOTP or move the VPN to modern authentication |

## Limits to know (as of December 2026)

- Number matching does not cover wearables, and NPS needs TOTP to avoid Approve/Deny [1].
- Detailed risk detections and risk-based policies require Entra ID P2; without it you see "Additional risk detected" without details [4].
- The Attacker in the Middle detection is offline, so it arrives after the fact, and it requires Microsoft 365 E5 with EMS E5 [4].
- Token Protection for browser apps is in preview and limited to selected apps that access Azure Resource Manager [5].
- CAE covers Exchange, SharePoint, Teams and Microsoft Graph for policy evaluation; other apps keep one-hour access tokens [7].
- Microsoft-provided SMS and voice retire on February 1, 2027 for most users [11].

## FAQ

### What is an MFA fatigue attack?

An attacker who has a user's password triggers MFA prompts repeatedly until the user approves one, out of habit, annoyance or by accident. It is also called push bombing or MFA bombing, and MITRE ATT&CK tracks it as T1621 [15][12].

### Does number matching stop MFA fatigue attacks?

It stops the classic version, because the user cannot approve without the number shown on the sign-in screen. Microsoft reports that number matching and additional context eliminated MFA fatigue attacks in its studies [12]. It does not stop AiTM phishing, where the user sees the real number on a proxied page [13].

### Can an attacker use a stolen session cookie after a password reset?

Yes, until the session is revoked or expires. Revoke sessions in the admin center or with `Revoke-MgUserSignInSession`, and rely on CAE for Exchange, SharePoint and Teams to cut access within minutes [8][7][13].

### What happens when a user reports a suspicious MFA prompt?

Entra sets the user to high user risk and logs the event in the sign-in logs, audit logs and risk detections. With P2, a risk-based Conditional Access policy can block the user or require a secure password change [3].

### Is Microsoft Authenticator push phishing-resistant?

No. Authenticator push meets the MFA strength, and passwordless phone sign-in meets the passwordless strength, but neither is in the built-in Phishing-resistant MFA strength [9]. Passkeys in Authenticator are phishing-resistant.

### Should I block device code flow?

In most tenants, yes. Microsoft recommends blocking it wherever possible and allowing it only for devices that need it, such as meeting room systems [10][14].

## Conclusion and next steps

MFA fatigue is the attack everyone has heard of, and in Entra ID it is largely solved: number matching is enforced, additional context helps users decide, and Report suspicious activity turns a denied prompt into a risk signal. The attacks that work in 2026 are different. AiTM proxies pass the real MFA and keep the session, device code phishing borrows a legitimate flow, and SMS is on its way out.

Your next steps:

1. Enable **Report suspicious activity** explicitly and add the response playbook to your help desk runbook.
2. Block device code flow in report-only mode this week, then enforce.
3. Create a Conditional Access policy with the **Phishing-resistant MFA** authentication strength for all users in report-only mode, so you collect data on who is ready.
4. Find your SMS and voice users before February 1, 2027.
5. Pilot Token Protection for native apps on managed Windows devices.

Then continue with unit 6, [passkeys and FIDO2 in Entra ID](https://www.m365.fm/learn/course/identity-access-professional/passkeys-fido2-entra/), which turns the phishing-resistant requirement into a rollout plan. The [Conditional Access unit](https://www.m365.fm/learn/course/identity-access-professional/entra-conditional-access-guide/) shows how to build the enforcement policies safely. All units are on the [Identity and Access Professional course page](https://www.m365.fm/learn/course/identity-access-professional/). For quick reference, see the entries on [MFA fatigue](https://www.m365.fm/entity/mfa-fatigue/), [number matching](https://www.m365.fm/entity/number-matching/), [Token Protection](https://www.m365.fm/entity/token-protection/), [Continuous Access Evaluation](https://www.m365.fm/entity/continuous-access-evaluation/) and [phishing-resistant MFA](https://www.m365.fm/entity/phishing-resistant-mfa/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and identity.

# Sources

1. How number matching works in MFA push notifications for Authenticator (last updated November 6, 2025). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/how-to-mfa-number-match (S)
2. Use additional context in Microsoft Authenticator notifications (last updated March 4, 2025). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/how-to-mfa-additional-context (S)
3. Configure Microsoft Entra multifactor authentication settings: Report suspicious activity (last updated February 27, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/howto-mfa-mfasettings (S)
4. What are risk detections? Microsoft Entra ID Protection (last updated October 21, 2026). Microsoft Learn. https://learn.microsoft.com/entra/id-protection/concept-identity-protection-risks (S)
5. Token Protection in Microsoft Entra Conditional Access (last updated August 14, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/conditional-access/concept-token-protection (S)
6. Token Protection deployment guide: Windows (last updated September 21, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/conditional-access/deployment-guide-token-protection-windows (S)
7. Continuous access evaluation in Microsoft Entra (last updated April 8, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/conditional-access/concept-continuous-access-evaluation (S)
8. Revoke user access in Microsoft Entra ID (last updated June 19, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/users/users-revoke-access (S)
9. Conditional Access authentication strengths (last updated March 4, 2025). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/concept-authentication-strengths (S)
10. Conditional Access: Authentication flows, and Block authentication flows with Conditional Access policy (both last updated March 24, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/conditional-access/concept-authentication-flows and https://learn.microsoft.com/entra/identity/conditional-access/policy-block-authentication-flows (S)
11. Passkeys by default and retirement of Microsoft-provided SMS and voice authentication (last updated December 3, 2026). Microsoft Learn. https://learn.microsoft.com/entra/identity/authentication/concept-sms-voice-retirement (S)
12. Alex Weinert: Defend your users from MFA fatigue attacks (September 28, 2022). Microsoft Entra blog, Microsoft Tech Community. https://techcommunity.microsoft.com/blog/identity/defend-your-users-from-mfa-fatigue-attacks/2365677 (S)
13. Inside Tycoon2FA: How a leading AiTM phishing kit operated at scale (March 4, 2026). Microsoft Security blog. https://www.microsoft.com/en-us/security/blog/2026/03/04/inside-tycoon2fa-how-a-leading-aitm-phishing-kit-operated-at-scale/ (S)
14. Unmasking EvilTokens: Getting to the root of device code phishing (September 22, 2026). Microsoft Security blog. https://www.microsoft.com/en-us/security/blog/2026/09/22/unmasking-eviltokens-getting-to-the-root-of-device-code-phishing/ (S)
15. Multi-Factor Authentication Request Generation, Technique T1621 (version 1.2, last modified October 24, 2025). MITRE ATT&CK. https://attack.mitre.org/techniques/T1621/ (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Datadog security rule "Azure AD MFA push fatigue", ManageEngine "How to detect MFA bypass and fatigue attacks", Proofpoint "MFA Fatigue Attacks".

# Editorial notes

- Course: Identity and Access Professional (`identity-access-professional`), unit 5 "MFA fatigue and bypass attacks". Videos: RuKz3LFDAvc "Why Your MFA is Still Failing: The Truth About MFA Fatigue" (1:30:06; German transcript read in parts: opening scene, section 1 "MFA as a second question", section 2 AiTM anatomy, SMS/SIM swap passage; later sections on passkeys, authentication methods policy, authentication strength and rollout waves are left for unit 6) and VNAkDmAFWUo "How Attackers Bypass MFA in Microsoft 365 & Dynamics" (22:39; German transcript read in full). No English summaries in `data/video_seo/en.json.gz` for either video.
- Outdated or simplified statements in the videos, flagged in text: VNAkDmAFWUo uses "Azure AD" naming and describes PIM granting Dynamics permissions directly (PIM manages Entra roles and groups). The case stories in VNAkDmAFWUo ("in one case we observed") cannot be verified and are only paraphrased as the video's examples.
- Boundaries: passkey setup and rollout (unit 6), Conditional Access design (unit 8), sign-in log analysis (unit 9), consent phishing (unit 11), ID Protection policies (unit 14), PIM (unit 16) are only linked.
- Token Protection page [5] is internally inconsistent: platform table says GA for iOS/iPadOS/macOS native apps, the supported devices heading says "Apple (Preview)". Text states both.
- Licensing for Token Protection taken from the P1 include in the Windows deployment guide [6]. License for the Attacker in the Middle detection as stated in [4].
- Our recommendation, not from a source: the four-family model, the defense map ratings ("Stops", "Partly"), the worked example (illustrative), the common mistakes table.
- Volatile: SMS/voice retirement dates, Token Protection scope, ID Protection licensing. Recheck quarterly.
- Fact check 2026-12-08: no What's new entry announces GA of Token Protection on Apple; the article keeps both labels from [5].

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcripts of both videos and 15 sources opened today: Entra docs via raw.githubusercontent.com/MicrosoftDocs/entra-docs (source of the Learn pages; the Learn URL of [11] confirmed live by web search), Microsoft blogs [12][13][14] and MITRE [15] via WebFetch.
- Internal links: course page (2x), units 4, 6 (previous/next), 8, 9, 11, 14, 16 (slugs from `artikel-slugs.txt`); entities mfa-fatigue, number-matching, token-protection, continuous-access-evaluation, phishing-resistant-mfa, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,543.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked against the current entra-docs source files and Microsoft blogs: number matching (wearables, NPS 1.2.2216.1 TOTP), additional context, Report suspicious activity (Microsoft managed = disabled, legacy features removed March 1, 2025), SMS and voice retirement timeline (September 1, 2026, February 1, 2027, July 1, 2027, Security Store providers), built-in authentication strengths, Token Protection, CAE. All confirmed.
- Token Protection: the platform table still lists iOS/iPadOS and macOS native apps as generally available while the device section says "Apple (Preview)"; What's new (through November 2026) has no Apple GA entry. Both labels kept. Added that browser preview covers Windows and macOS and that macOS can use Platform SSO instead of the SSO plug-in [5]. Token Protection license P1 confirmed in [6].
- Consistent with units 6 to 8 (SMS dates, strengths, Token Protection scope).
- No new sources. Word count (`wc -w`, H1 to end of conclusion): 4,553.

### Round B: critic/SEO/expert 2026-12-08

- Short answer now names the control for each path; device code phishing is closed by a Conditional Access block, not by passkeys. Family table and defense map corrected accordingly (phishing-resistant strength: "No effect" on device code phishing, because the user signs in on the real site); added compliant device requirement as a helpful layer (our recommendation).
- SMS and voice timeline table replaced by two sentences and a link to unit 6, which owns the full timeline (less overlap with the passkeys unit).
- Token Protection on Apple wording checked against unit 8: both say GA in the platform table, preview in the device section.
- SEO checked: meta title 55, description 138 characters; keyword in H1, intro and H2; 6 FAQ; course page 2x; prev/next links correct. No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,556.
