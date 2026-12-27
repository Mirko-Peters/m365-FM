---
title: "Microsoft Teams Security Best Practices: 5 Hardening Steps"
summary: "Microsoft Teams security best practices in fix order: Conditional Access, guest and external access, SharePoint sharing, DLP, then audit logs and retention."
status: approved
publish: true
author: mirko-p
date: 2026-12-28
render: v2
topics: [teams, conditional-access, guest-access, dlp, microsoft-purview-audit, retention-policies]
video: xZaPF_iVkTk
video_title: "Microsoft Teams Security: 5 Essential Hardening Steps"
video_date: 2026-12-27
keypoints:
  - "Most Microsoft Teams hardening happens outside the Teams admin center: in Microsoft Entra, SharePoint and Microsoft Purview."
  - "Microsoft recommends targeting the Office 365 app in Conditional Access instead of Teams alone, because Teams depends on Exchange and SharePoint."
  - "Microsoft advises against requiring app protection policies for guests, because a guest's device can only be managed by their home tenant."
  - "A Teams DLP policy scoped to individual user accounts covers their chats but not standard, private or shared channel messages."
  - "Auditing is not on by default for Microsoft 365 Business Basic, Business Standard and Business Premium."
  - "Teams retention policies cover messages. Files need a separate retention policy for SharePoint and OneDrive locations."
faq:
  - q: "Which licenses do you need to harden Microsoft Teams?"
    a: "Conditional Access requires Microsoft Entra ID P1, and Microsoft 365 Business Premium customers can use it too. Device compliance rules also need Microsoft Intune. DLP for Teams chat requires an E5 license, while E3 covers files in SharePoint and OneDrive. Access reviews need Microsoft Entra ID Governance or Microsoft Entra Suite. External access, guest invitation and sharing settings are admin settings you can change first."
  - q: "How long do Microsoft Teams security changes take to work?"
    a: "It depends on the service. Microsoft says to allow about one hour for a Teams DLP change, up to 24 hours for a Teams meeting policy change and up to seven days for a retention policy. Test after those windows, or you may troubleshoot a setting that isn't active yet."
  - q: "Can Teams block dangerous file types in chats?"
    a: "Yes. In the Teams admin center, open Messaging settings and turn on Scan messages for file types that are not allowed. If any organization in a conversation has the feature on, messages with blocked file types are blocked for everyone in it. Admins can't currently change the list of file types."
  - q: "Do anonymous users wait in the lobby in Teams meetings?"
    a: "That depends on the meeting policy and on the organizer, who can change the default in the meeting options. In the policy, set Who can bypass the lobby to People in my org and guests or a stricter value. Leave Anonymous users and dial-in callers can start a meeting off, which is the default and Microsoft's recommendation."
---

Microsoft Teams security best practices come down to five steps: enforce Conditional Access, limit guests and external contacts, tighten SharePoint sharing, add data loss prevention, and keep audit logs and retained data. Start with sign-in and outside access. Most of these controls sit in Microsoft Entra, SharePoint and Microsoft Purview, not in the Teams admin center.

## Which Microsoft Teams security best practices come first?

I recommend fixing access first, then data, then evidence.

| Step | What to set | Where | License to check |
|---|---|---|---|
| 1 | MFA for everyone, legacy authentication blocked, managed devices for employees | Entra admin center | Microsoft Entra ID P1, plus Microsoft Intune for device compliance |
| 2 | Trusted external domains, fewer inviters, guest reviews | Teams and Entra admin centers | Entra ID Governance or Entra Suite for access reviews |
| 3 | External sharing level and link expiration | SharePoint admin center | None named by Microsoft |
| 4 | DLP for messages and files | Microsoft Purview portal | E5 for Teams chat; E3 covers files |
| 5 | Audit log and retention | Purview portal, Exchange Online PowerShell | Depends on how long you keep logs |

## 1. How do you secure Teams sign-in with Conditional Access?

Require multifactor authentication (MFA) for all users and guests, block legacy authentication, and require a compliant device for employees. [Conditional Access](https://www.m365.fm/entity/conditional-access/) is the Entra feature that checks these conditions at sign-in.

- **Target Office 365, not only Teams.** Microsoft recommends the **Office 365** app group because Teams depends on Exchange and SharePoint at sign-in.
- **Block legacy authentication.** Under **Conditions** > **Client apps**, select only **Exchange ActiveSync clients** and **Other clients**, then block access.
- **Start in report-only mode.** Exclude your emergency accounts, review the results, then switch the policy on.

Three tips in the video are outdated or not recommended:

| Tip in the video | What Microsoft documents |
|---|---|
| Emergency accounts with a password and no MFA | Mandatory MFA applies to them too. Use a passkey (FIDO2) or certificate-based authentication |
| Use **Require approved client app** for personal phones | Read-only since June 30, 2026. Use **Require app protection policy** in new policies |
| Require app protection for guests | Not recommended. A guest's device can only be managed by their home tenant |

For guests, require MFA, but demand a compliant device only if your cross-tenant access settings trust device claims from the partner's tenant. Starting from zero? Use these [three Conditional Access policies for a new tenant](https://www.m365.fm/community/u/mirko-p/blog/three-conditional-access-policies-for-a-new-tenant/).

## 2. How do you restrict guest and external access in Teams?

Allow only trusted domains, limit who can invite guests, and remove guests nobody confirms. External access and guest access are separate settings; see [external access vs guest access vs anonymous join](https://www.m365.fm/community/u/mirko-p/blog/teams-external-access-vs-guest-access-vs-anonymous-join/).

1. **External domains.** In the Teams admin center, go to **Users** > **External access**. Change the default, **Allow all external domains**, to **Allow only specific external domains** and add your partners. This also helps against [Teams phishing](https://www.m365.fm/community/u/mirko-p/blog/teams-phishing-mfa-bypass-how-to-stop/).
2. **Guest invitations.** In the Entra admin center, go to **Entra ID** > **External Identities** > **External collaboration settings**. By default, all users and even guests can invite guests. I recommend **Only users assigned to specific admin roles can invite guest users**, plus the Guest Inviter role for trained people.
3. **Guest reviews.** Create an access review for **All Microsoft 365 groups with guest users**. Set **If reviewers don't respond** to **Remove access** and turn on **Auto apply results to resource**.

Microsoft warns that this combination could revoke all reviewed access if reviewers stay silent, so tell team owners first. Dynamic and role-assignable groups aren't included.

## 3. How do you secure files shared in Teams?

Teams channel files live in SharePoint sites, so set the sharing level in the SharePoint admin center under **Policies** > **Sharing**. The four levels are **Anyone**, **New and existing guests**, **Existing guests** and **Only people in your organization**.

I recommend **Existing guests** if invitations are controlled, or **New and existing guests** if employees often share with new partners. Avoid **Anyone** organization-wide; if you need it, set an expiration for these links. A site can be stricter than the organization, but never more open.

Check private channels separately: each has its own SharePoint site, and files there can still be shared by link.

## 4. How do you set up DLP for Teams chats and channels?

Create a Purview policy for **Teams chat and channel messages**, SharePoint and OneDrive. [Data loss prevention](https://www.m365.fm/entity/dlp/) (DLP) detects sensitive content, such as card numbers, and can block it. The Teams location covers messages; the other two cover files.

The policy scope decides whether channel messages are covered:

| Policy scoped to | Chats | Channel messages (standard, private, shared) |
|---|---|---|
| Individual user accounts | Protected | **Not protected** |
| Microsoft 365, security or distribution groups | Protected | Protected |

Pilot with a group, not with named users. Start with two rules: block high-confidence matches but allow an override with a reason, and show only a policy tip for medium confidence. For messages to guests, DLP works only if your tenant started the chat or thread.

Also check that **Malicious URL protection** is on (the default) under **Messaging settings** > **Messaging safety** in the Teams admin center. It warns users but doesn't block.

## 5. How do you audit Teams activity and keep evidence?

Verify that auditing is on, then set retention for messages and files. Auditing is on by default except for Business Basic, Business Standard, Business Premium and enterprise trials in unmanaged tenants.

Check it in **Exchange Online PowerShell**, because Security & Compliance PowerShell always shows `False`. `True` means auditing is on. I took the command from Microsoft Learn and haven't run it.

```powershell
Get-AdminAuditLogConfig | Format-List UnifiedAuditLogIngestionEnabled
```

Audit (Standard) keeps records for 180 days. Audit (Premium) keeps Exchange, SharePoint, OneDrive and Entra ID records for one year, but Teams records stay at 180 days unless you create an audit retention policy.

For content, create Purview retention policies for **Teams chats** and **Teams channel messages**. These don't cover files, so add a policy for group sites, private and shared channel sites, and OneDrive accounts. Agree on the period with legal.

## How do you test your Teams security settings?

Try to break each control with a test account every quarter:

- Sign in as a new test guest. MFA should appear.
- Open Teams on an unmanaged PC as an employee. Access should be blocked.
- Send a chat from a domain that isn't on your allowlist. It shouldn't arrive.
- Post test data in a chat and a channel. The DLP rule should react.
- Find your own test actions in the audit log.

To document the results, use the [Teams governance audit checklist](https://www.m365.fm/community/u/mirko-p/blog/teams-governance-audit-checklist/).

## Sources

- [Conditional Access overview and licensing](https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview)
- [Conditional Access service dependencies](https://learn.microsoft.com/en-us/entra/identity/conditional-access/service-dependencies)
- [Block legacy authentication](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-legacy-authentication)
- [Migrate the approved client app grant](https://learn.microsoft.com/en-us/entra/identity/conditional-access/migrate-approved-client-app)
- [Manage emergency access accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)
- [Authentication and Conditional Access for external users](https://learn.microsoft.com/en-us/entra/external-id/authentication-conditional-access)
- [Manage external access in Teams](https://learn.microsoft.com/en-us/microsoftteams/trusted-organizations-external-meetings-chat?tabs=organization-settings)
- [Configure external collaboration settings](https://learn.microsoft.com/en-us/entra/external-id/external-collaboration-settings-configure)
- [Create an access review](https://learn.microsoft.com/en-us/entra/id-governance/create-access-review)
- [Manage sharing settings in SharePoint](https://learn.microsoft.com/en-us/sharepoint/turn-external-sharing-on-or-off)
- [Private channels in Microsoft Teams](https://learn.microsoft.com/en-us/microsoftteams/private-channels)
- [DLP and Microsoft Teams](https://learn.microsoft.com/en-us/purview/dlp-microsoft-teams)
- [Malicious URL protection in Teams](https://learn.microsoft.com/en-us/microsoftteams/malicious-url-protection-teams)
- [Weaponizable file protection in Teams](https://learn.microsoft.com/en-us/microsoftteams/weaponizable-file-protection-teams)
- [Control who can bypass the meeting lobby](https://learn.microsoft.com/en-us/microsoftteams/who-can-bypass-meeting-lobby)
- [Turn auditing on or off](https://learn.microsoft.com/en-us/purview/audit-log-enable-disable)
- [Microsoft Purview auditing solutions](https://learn.microsoft.com/en-us/purview/audit-solutions-overview)
- [Retention for Microsoft Teams](https://learn.microsoft.com/en-us/purview/retention-policies-teams)
- [Create retention policies](https://learn.microsoft.com/en-us/purview/create-retention-policies?tabs=teams-retention)
