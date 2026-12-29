---
title: "Microsoft Teams Phishing: How It Gets Past MFA, How to Stop It"
summary: "Microsoft Teams phishing gets past MFA because users approve the attacker's sign-in. Stop it with a domain allowlist, passkeys and a device code block."
status: approved
publish: true
author: mirko-p
date: 2026-12-26
render: v2
topics: [teams, phishing, phishing-resistant-mfa, conditional-access, device-code-flow, defender-for-office-365]
video: wDVDPp6kAFI
video_title: "Microsoft 365 Security: How Attackers Bypass MFA via Teams"
video_date: 2026-12-25
keypoints:
  - "Teams phishing often starts with a chat or call from an external tenant that poses as IT support."
  - "The attacker doesn't break MFA. The user completes the attacker's sign-in or hands over remote control of the device."
  - "Teams external access allows all external domains by default, so an allowlist is a strong first control."
  - "Malicious URL protection in Teams only warns. Safe Links blocks at the time of click and needs Defender for Office 365."
  - "In Teams chats, zero-hour auto purge covers internal messages only, not messages from external senders."
  - "Phishing-resistant MFA and a Conditional Access block on device code flow close two different gaps, so use both."
faq:
  - q: "Can someone outside my organization message me on Teams?"
    a: "Yes, by default. Teams allows chats and calls from all external domains unless an administrator restricts them. The first message from a new external contact shows an Accept or Block prompt, and you can preview the message before you decide."
  - q: "How do users report a phishing message in Teams?"
    a: "They hover over the message and select More options > Report this message. Microsoft documents this feature for organizations with Defender for Office 365 or Microsoft Defender XDR. The Report a security concern setting in the Teams messaging policy must be on, which is the default. To see reports in the Defender portal, existing tenants must also turn on Monitor reported items in Microsoft Teams."
  - q: "Does blocking external domains also stop them from joining our meetings?"
    a: "No. People from a blocked domain can still join your meetings anonymously if anonymous join is allowed. Meeting access has its own settings, so review them separately."
  - q: "Are trial tenants blocked from contacting my users?"
    a: "Yes, by default. Teams blocks external access with trial-only tenants unless an administrator changes the ExternalAccessWithTrialTenants setting. That doesn't cover paid tenants, and attackers also use compromised ones."
  - q: "Do I need Defender for Office 365 to stop Teams phishing?"
    a: "Not for the most important steps. Restricting external access is a Teams admin setting, and blocking device code flow needs Conditional Access, which is part of Microsoft Entra ID P1. Defender for Office 365 adds Safe Links, reporting and, in Plan 2, hunting."
---

Teams phishing is a scam in which an attacker contacts users by Microsoft Teams chat or call, often posing as IT support. It gets past MFA because the user completes the attacker's sign-in or hands over the device. To stop it, limit external access to trusted domains, require phishing-resistant MFA and block device code flow in Conditional Access.

## How does Teams phishing bypass MFA?

MFA works as designed, but the user confirms a sign-in the attacker started. Microsoft has documented three versions.

| Method | What the user is asked to do | What the attacker gets | Control that breaks it |
|---|---|---|---|
| Authenticator code | Type a number from the chat into Authenticator | A token for the user's account | Phishing-resistant MFA |
| Device code | Enter a code on a real Microsoft sign-in page | Access and refresh tokens | Conditional Access block on device code flow |
| Remote support | Open Quick Assist and approve control | The user's device and its open sessions | External access allowlist, control of remote tools |

**Authenticator code.** In 2023, the group Midnight Blizzard renamed compromised small-business tenants, added a security-themed onmicrosoft.com subdomain and posed as technical support. They already had the password or targeted a passwordless account, so a user who typed the code into the app gave them a token.

**Device code.** In the Storm-2372 campaign, victims entered a code on Microsoft's real sign-in page. The lure was a fake Teams meeting invitation sent by email, sometimes after contact through a messaging app such as Teams. Checking the URL doesn't help.

**Remote support.** In several intrusions Microsoft reported in 2026, employees approved remote access for a fake help desk in Teams, and the attackers installed malware. MFA offers little protection here, because the user is already signed in on that device. In one case, a fake web form also captured credentials.

Microsoft says the help desk attacks don't stem from a weakness in Teams. They depend on a user ignoring the external sender warnings. Flooding someone with prompts is different: see [MFA fatigue attacks](https://www.m365.fm/community/u/mirko-p/blog/mfa-fatigue-attack-entra-id/).

## How do you block Teams phishing from external users?

Allow only trusted domains in Teams external access. By default, all external domains are allowed. Microsoft's incident response team recommends an allowlist and restricted contact from unmanaged accounts.

1. In the Teams admin center, go to **Users** > **External access**.
2. Choose **Allow only specific external domains** and add your partners. All others are then blocked.
3. Turn off **People in my organization can communicate with unmanaged Teams accounts**. If you need those contacts, at least clear the checkbox that lets them contact your users first.
4. Check the user policies. External access only works if both the organization setting and the user's policy allow it.

Ask departments which partners they chat with first, or you'll cut off suppliers without warning.

If an allowlist isn't possible, use **Block only specific external domains**. Subdomains aren't blocked unless you run this PowerShell command:

```powershell
Set-CsTenantFederationConfiguration -BlockAllSubdomains $True
```

A blocklist is the weaker choice, because attackers can rename or replace tenants faster than you can add them. For the differences, compare [external access, guest access and anonymous join](https://www.m365.fm/community/u/mirko-p/blog/teams-external-access-vs-guest-access-vs-anonymous-join/).

## Which MFA method stops Teams phishing?

Phishing-resistant MFA stops the code trick: there is no number to pass on. The built-in strength in Microsoft Entra ID accepts FIDO2 passkeys and security keys, Windows Hello for Business, platform credentials and multifactor certificate-based authentication. You enforce it with a Conditional Access authentication strength, which requires Microsoft Entra ID P1. I'd start with administrators and the help desk, then finance, then everyone else.

It doesn't solve device code phishing on its own. The victim signs in on a genuine Microsoft page, but the tokens go to the attacker.

### How do you block device code flow?

Create a Conditional Access policy for all users. Microsoft recommends the block wherever possible.

1. In the Microsoft Entra admin center, go to **Entra ID** > **Conditional Access** > **Policies** and select **New policy**.
2. Include all users and exclude your emergency access accounts.
3. Under **Target resources**, include all resources.
4. Under **Conditions** > **Authentication Flows**, set **Configure** to **Yes** and select **Device code flow**.
5. Under **Grant**, select **Block access**.
6. Start in **Report-only**, review the results, then switch the policy to **On**.

Check for legitimate use first, such as older scripts. Teams Rooms and Teams Android devices can need the flow to register or sign in again. For them, Microsoft documents two exclusions: a group with only their resource accounts under **Users**, and **Device Registration Service** under **Target resources**.

## Does Microsoft Defender protect against Teams phishing?

Partly. All Teams users get link warnings, but blocking and hunting require Defender for Office 365.

| Protection | Defender for Office 365 plan | Limit |
|---|---|---|
| Malicious URL protection | None needed | Warns, but doesn't block |
| Safe Links for Teams | Plan 1 or 2 | Checks links, not requests for codes |
| Zero-hour auto purge (ZAP) | Plan 1 or 2 | No external messages in chats or standard channels, no private channels |
| Advanced hunting on Teams messages | Plan 2 | MessageEvents only records messages with a URL |

A chat that says "please enter 47 in your app" gives link protection nothing to scan. External access rules and user training must cover that.

## How do you recognize a Teams phishing message?

Treat any unexpected external chat or call from "IT support" as suspicious. Typical signs:

- Teams marks the sender as external or shows an Accept or Block prompt.
- The reason sounds like urgent IT work, such as a security update or account verification.
- The sender asks for a code, an approval or a Quick Assist session.

Users should select **Block** and not reply. I'd put these four rules on one page:

- IT never asks for a code, a number or an approval in a chat or call.
- Never type a code into Authenticator or a Microsoft page for a sign-in you didn't start.
- Never open Quick Assist for someone who contacted you first.
- Check with IT through the help desk number on the intranet, not the one in the message.

Microsoft also advises removing or disabling remote tools such as Quick Assist where unnecessary.

## What should you do if a user fell for Teams phishing?

Cut off the account first. A password reset alone isn't enough if the attacker holds tokens or added a sign-in method.

1. Disable the account in the Microsoft Entra admin center and select **Revoke sessions**.
2. Reset the password.
3. Remove unknown MFA methods and registered devices.
4. Delete suspicious inbox and forwarding rules.
5. If the user granted remote control, isolate the device and rotate every credential used on it.
6. Block the sender's domain or remove it from your allowlist, then look for other users who were contacted.

Existing access tokens can keep working for about one hour by default, so keep watching the account.

## Which Teams phishing protection should you set up first?

Start with the external access allowlist, which stops chats and calls from unknown tenants. Next, block device code flow, then roll out phishing-resistant MFA by risk group. For legacy authentication and token theft, see [preventing MFA bypass in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/prevent-mfa-bypass-microsoft-365-dynamics-365/).

## Sources

- [Microsoft Security Blog: Midnight Blizzard social engineering over Microsoft Teams](https://www.microsoft.com/en-us/security/blog/2023/08/02/midnight-blizzard-conducts-targeted-social-engineering-over-microsoft-teams/)
- [Microsoft Security Blog: Storm-2372 device code phishing campaign](https://www.microsoft.com/en-us/security/blog/2025/02/13/storm-2372-conducts-device-code-phishing-campaign)
- [Microsoft Security Blog: How a Teams support call led to compromise](https://www.microsoft.com/en-us/security/blog/2026/03/16/help-on-the-line-how-a-microsoft-teams-support-call-led-to-compromise)
- [Microsoft Security Blog: Threat actors impersonating IT support](https://www.microsoft.com/en-us/security/blog/2026/09/02/impersonating-it-support-threat-actors-turn-remote-session-into-enterprise-wide-access)
- [Microsoft Security Blog: Cross-tenant help desk impersonation](https://www.microsoft.com/en-us/security/blog/2026/04/18/crosstenant-helpdesk-impersonation-data-exfiltration-human-operated-intrusion-playbook/)
- [Microsoft Security Blog: AI-enabled device code phishing campaign](https://www.microsoft.com/en-us/security/blog/2026/04/06/ai-enabled-device-code-phishing-campaign-april-2026/)
- [Manage external meetings and chat in Teams](https://learn.microsoft.com/en-us/microsoftteams/trusted-organizations-external-meetings-chat)
- [Malicious URL protection in Teams](https://learn.microsoft.com/en-us/microsoftteams/malicious-url-protection-teams)
- [Defender for Office 365 support for Teams](https://learn.microsoft.com/en-us/defender-office-365/mdo-support-teams-about)
- [Zero-hour auto purge in Microsoft Defender for Office 365](https://learn.microsoft.com/en-us/defender-office-365/zero-hour-auto-purge)
- [Security operations guide for Teams protection](https://learn.microsoft.com/en-us/defender-office-365/mdo-support-teams-sec-ops-guide)
- [User reported settings in Teams](https://learn.microsoft.com/en-us/defender-office-365/submissions-teams)
- [End user reporting for security in Teams](https://learn.microsoft.com/en-us/microsoftteams/end-user-reporting-security)
- [Block authentication flows with Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-authentication-flows)
- [Device code flow for Teams devices](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-teams-devices-device-code-flow)
- [Authentication flows in Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-authentication-flows)
- [Conditional Access authentication strengths](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths)
- [Revoke user access in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access)
- [Token theft playbook](https://learn.microsoft.com/en-us/security/operations/token-theft-playbook)
- [Prevent spam or phishing attempts from external chats](https://support.microsoft.com/en-us/teams/chat/prevent-spam-or-phishing-attempts-from-external-chats-in-microsoft-teams)
