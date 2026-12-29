---
title: "Identity-Based Attacks: Types and How to Stop Them in Entra ID"
summary: "Identity-based attacks use stolen passwords, tokens or app consent to sign in as a real user. See which Entra ID control stops each type and how to respond."
status: approved
publish: true
author: mirko-p
date: 2026-12-28
render: v2
topics: [token-theft, entra-id, conditional-access, zero-trust, phishing-resistant-mfa, continuous-access-evaluation]
video: CGrntb5ftRc
video_title: "Why They Don't Break In, They Log In: Modern Cybersecurity Truths"
video_date: 2026-12-26
keypoints:
  - "An identity-based attack uses a valid password, session token or app permission, so the attacker signs in instead of exploiting a software flaw."
  - "Microsoft's Digital Defense Report 2025 says more than 97% of identity attacks are password attacks."
  - "A stolen token can be replayed even if the user completed MFA, because the authentication requirement is already met."
  - "Resetting the password or requiring MFA does not stop a malicious app that a user has consented to. Disable the app in Microsoft Entra ID."
  - "Revoking sessions is not always instant: Entra ID access tokens last one hour by default, and continuous access evaluation can take up to 15 minutes."
  - "Entra ID keeps sign-in and audit logs for 7 days on the Free tier and 30 days with P1 or P2, so export evidence early."
faq:
  - q: "Does MFA stop identity-based attacks?"
    a: "It stops most of them. Microsoft says phishing-resistant MFA can block over 99% of identity-based attacks. MFA does not stop the replay of a token that was issued after MFA, and it does not remove access from a malicious app that a user approved. Those cases need other controls."
  - q: "Which license do you need to protect against identity-based attacks?"
    a: "Conditional Access and authentication strengths need Microsoft Entra ID P1. Risk-based policies need Entra ID P2 or the Microsoft Entra Suite. Tenants without P1 can use the free security defaults, which require MFA registration and block legacy authentication."
  - q: "What is the difference between token theft and consent phishing?"
    a: "In token theft, the attacker replays a token that was issued to the user. In consent phishing, the user grants permissions to a malicious app, which then receives its own tokens. You contain token theft on the user account and consent phishing on the app."
  - q: "Does Microsoft Entra ID detect impossible travel in real time?"
    a: "No. Microsoft lists impossible travel as an offline detection, so it is calculated after the sign-in. Do not count on it to block the first foreign sign-in. Use phishing-resistant MFA and device requirements for that."
  - q: "Should you delete a malicious OAuth app?"
    a: "Disable it first. Microsoft says disabling is better than deleting, because a deleted app might return if another user grants consent. A disabled app can't obtain new tokens, and other users can't sign in to it or consent to it."
---

An identity-based attack uses a stolen password, a session token or an approved app permission to sign in as a real user or act on that user's behalf. To stop identity-based attacks in Microsoft 365, block legacy authentication, require phishing-resistant MFA and compliant devices, restrict app consent, and practice how you revoke access.

## What are the main types of identity-based attacks?

The four main types are password attacks, sign-in phishing, token theft and consent phishing. What the attacker ends up holding decides which control works.

| Attack type | What the attacker holds | Control that stops it | Fix that is not enough |
|---|---|---|---|
| Password spray, reused or leaked passwords | A valid password | MFA for everyone, legacy authentication blocked | Longer passwords alone |
| Sign-in phishing through a proxy page (adversary-in-the-middle) | Password and session token | Phishing-resistant MFA, compliant device requirement | Codes or push approvals |
| Token theft and replay | A token issued after MFA | Token protection where supported, session revocation | Another MFA rollout |
| Consent phishing (malicious OAuth app) | Permissions granted to an app | User consent limits, admin approval | Password reset |

Microsoft's [Digital Defense Report 2025](https://blogs.microsoft.com/on-the-issues/2025/10/16/mddr-2025/) says more than 97% of identity attacks are password attacks, and that phishing-resistant MFA can block over 99% of identity-based attacks. It also reports a 32% rise in identity-based attacks in the first half of 2025.

The other three types can still work after an MFA rollout, and a sign-in with a valid token triggers no malware alert.

Token protection makes Entra ID accept only device-bound sign-in session tokens. It covers native apps that connect to Exchange Online, SharePoint Online and Teams, plus Azure Virtual Desktop and Windows 365 on Windows. Browser support is in preview and limited to selected web apps that access Azure Resource Manager.

## How do you prevent identity-based attacks in Entra ID?

[Zero Trust](https://www.m365.fm/entity/zero-trust/) controls check the user, the device and the session on each access request, so a password alone is not enough. Conditional Access enforces those checks. Set up five policies:

1. **Block legacy authentication.** These protocols can't do MFA.
2. **Require MFA for all users, and phishing-resistant MFA for admins first.** Passkeys, Windows Hello for Business and multifactor certificate-based authentication qualify.
3. **Require a compliant device for sensitive apps.**
4. **Block device code flow where nobody needs it.**
5. **Add risk policies.** Microsoft recommends MFA at medium or high sign-in risk and the **Require risk remediation** control at high user risk. Both need Entra ID P2 or the Microsoft Entra Suite.

Test new policies in report-only mode and exclude your emergency access accounts. Give every other exception an owner and an end date. See also [how to prevent MFA bypass](https://www.m365.fm/community/u/mirko-p/blog/prevent-mfa-bypass-microsoft-365-dynamics-365/).

Contrary to the video, impossible travel can't stop a sign-in midway: Microsoft lists it as an *offline* detection.

### How do you stop consent phishing?

Limit which apps users can approve, and send the rest to an administrator, under **Enterprise apps** > **Consent and permissions** > **User consent settings** in the Microsoft Entra admin center.

The default for new tenants, **Let Microsoft manage your consent settings**, currently stops users from approving Microsoft Graph permissions such as `Mail.Read`, `Mail.ReadWrite` and `Files.Read.All`. Older tenants may differ. A change affects only future consent, so [audit the existing app permissions](https://www.m365.fm/community/u/mirko-p/blog/audit-teams-app-permissions-and-admin-consent-policies/) too.

## How do you limit the damage from a compromised identity?

Use defense in depth: put independent controls behind the sign-in. They shrink the blast radius: everything a compromised identity can reach.

- **Browser-only access on unmanaged devices.** With **Allow limited, web-only access** in the SharePoint admin center, users on unmanaged devices can't download, print or sync files. "Anyone" links are a gap, because they still allow downloads.
- **Encryption through sensitivity labels.** An encrypted file stays encrypted wherever it is copied, and only authorized users can open it. That doesn't help if the attacker is signed in as one.
- **Fewer standing permissions.** Remove permanent admin roles and old sharing links.

## What should you do first when an account is compromised?

Contain a stolen password or token on the user account, and a malicious app on the app itself.

| Evidence | First action | Then |
|---|---|---|
| Suspicious sign-in or replayed token | Disable the account, then select **Revoke sessions** on the user's page | Reset the password, remove unknown MFA methods and devices, delete malicious inbox rules |
| Unknown app with mail or file permissions | Disable the app in Entra ID | Remove its grants, tighten user consent, find other users who approved it |

Microsoft states that password resets and MFA aren't effective against a malicious app, because it is external to the organization. For mailbox rules, see [investigating a compromised mailbox](https://www.m365.fm/community/u/mirko-p/blog/investigate-mailbox-forwarding-rules-with-mailitemsaccessed-audit/).

### How fast does Entra ID cut off an attacker?

Entra ID access tokens last one hour by default, and Entra ID can't directly revoke a session token that an application issued itself. Two mechanisms shorten the gap:

**Continuous access evaluation** (CAE) lets Exchange Online, SharePoint Online and Teams react to critical events such as a disabled account, a changed password, revoked refresh tokens or high user risk. The goal is near real time, but it can take up to 15 minutes. CAE doesn't support guest accounts.

**Automatic attack disruption** in Microsoft Defender can revoke user sessions, disable or suspend a user, contain a user on onboarded devices and act on a compromised OAuth app. Containing a user needs Defender for Endpoint, and app actions need Defender for Cloud Apps. Treat the video's 90-second countdown as a drill target, not a guarantee.

## Which logs do you need to investigate an identity-based attack?

You need the Entra ID sign-in and audit logs plus the Microsoft Purview audit log, exported before they expire:

| Log | Default retention |
|---|---|
| Entra ID sign-in and audit logs | 7 days (Free), 30 days (P1/P2) |
| Microsoft Purview Audit (Standard) | 180 days |
| Purview Audit (Premium) for Exchange, SharePoint, OneDrive and Entra ID records | One year |

One year applies only to users with a qualifying license, such as Microsoft 365 E5. Records for other users and guests are kept for 180 days.

Export the affected user's sign-in logs, search the audit log for **Consent to application**, and log the time of every containment step. Consent entries can take 30 minutes to 24 hours to appear.

## Which protection against identity-based attacks comes first?

Start with MFA for everyone and the legacy authentication block, because password attacks are the most common. Next, restrict user consent. Then roll out phishing-resistant MFA and device requirements by risk group. Finally, rehearse the response steps with a test account and measure how long access survives.

## Sources

- [Microsoft Digital Defense Report 2025 summary (Microsoft On the Issues)](https://blogs.microsoft.com/on-the-issues/2025/10/16/mddr-2025/)
- [Defending against evolving identity attack techniques (Microsoft Security Blog)](https://www.microsoft.com/security/blog/2025/05/29/defending-against-evolving-identity-attack-techniques/)
- [Token theft playbook](https://learn.microsoft.com/en-us/security/operations/token-theft-playbook)
- [Token protection in Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-token-protection)
- [Conditional Access authentication strengths](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths)
- [Block legacy authentication with Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-legacy-authentication)
- [Security defaults in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults)
- [Configure risk policies in ID Protection](https://learn.microsoft.com/en-us/entra/id-protection/howto-identity-protection-configure-risk-policies)
- [Risk detections in ID Protection](https://learn.microsoft.com/en-us/entra/id-protection/concept-identity-protection-risks)
- [Protect against consent phishing](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/protect-against-consent-phishing)
- [Configure how users consent to applications](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/configure-user-consent)
- [Manage app consent policies](https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/manage-app-consent-policies)
- [App consent grant investigation](https://learn.microsoft.com/en-us/security/zero-trust/security-operations-playbook-app-consent)
- [Detect and remediate illicit consent grants](https://learn.microsoft.com/en-us/defender-office-365/detect-and-remediate-illicit-consent-grants)
- [Control access from unmanaged devices in SharePoint](https://learn.microsoft.com/en-us/sharepoint/control-access-from-unmanaged-devices)
- [Encryption with sensitivity labels](https://learn.microsoft.com/en-us/purview/encryption-sensitivity-labels)
- [Continuous access evaluation](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation)
- [Automatic attack disruption in Microsoft Defender](https://learn.microsoft.com/en-us/defender-xdr/automatic-attack-disruption)
- [Configure attack disruption](https://learn.microsoft.com/en-us/defender-xdr/configure-attack-disruption)
- [Revoke user access in Microsoft Entra ID](https://learn.microsoft.com/en-us/entra/identity/users/users-revoke-access)
- [Microsoft Entra data retention](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/reference-reports-data-retention)
- [Microsoft Purview audit solutions](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
- [Audit log retention policies](https://learn.microsoft.com/en-us/purview/audit-log-retention-policies)
