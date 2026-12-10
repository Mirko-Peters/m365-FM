---
title: "What Is Conditional Access in Microsoft 365? How It Works"
summary: "What is Conditional Access? The Microsoft Entra policy engine that checks user, location, device, app and risk at sign-in, then grants, blocks or adds checks."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [conditional-access, entra-id, mfa, security-defaults, microsoft-entra-id-protection, continuous-access-evaluation]
video: rF8syGvJUSU
video_title: "Microsoft 365 Conditional Access Explained (The Ultimate Guide)"
video_date: 2026-10-21
keypoints:
  - "Conditional Access is Microsoft's Zero Trust policy engine in Microsoft Entra ID. Each policy is an if-then statement: if a user wants a resource, then they must complete an action."
  - "Policies are enforced after first-factor authentication, so Conditional Access adds checks on top of the password instead of replacing it."
  - "Signals include the user or group, IP location, device platform and state, the target application and real-time risk from Microsoft Entra ID Protection."
  - "When several policies apply to one sign-in, all of them must be satisfied. If any policy uses the block control, enforcement stops and the user is blocked."
  - "Conditional Access needs at least Microsoft Entra ID P1 or Microsoft 365 Business Premium. Sign-in risk and user risk policies need Entra ID P2."
  - "Security defaults are a free, fixed baseline. You must disable them before Conditional Access policies replace them."
  - "Report-only mode evaluates a policy and logs the result in the sign-in logs without prompting or blocking anyone."
faq:
  - q: "Does Conditional Access replace my password or MFA?"
    a: "No. Microsoft Learn says Conditional Access policies are enforced after first-factor authentication is completed. The password still has to be right. MFA is one of the grant controls a policy can require, so Conditional Access decides when MFA is needed rather than replacing it."
  - q: "What happens to my policies if the Entra ID P1 license expires?"
    a: "Microsoft Learn says policies aren't automatically disabled or deleted when the required licenses expire. You can still view and delete the remaining policies, but you can't update them. Plan renewals so you don't end up with policies you can't change."
  - q: "Can Conditional Access protect a single SharePoint site instead of all of SharePoint?"
    a: "Yes, with authentication context. Microsoft Learn describes it as a way to secure data and actions in apps such as SharePoint, custom apps or apps behind Defender for Cloud Apps. A sensitive site can then require, for example, a managed device and terms of use while the rest of SharePoint stays on the normal rules."
  - q: "Who can see and manage Conditional Access policies?"
    a: "Microsoft Learn says admins with at least the Security Reader role can find Conditional Access in the Microsoft Entra admin center under Entra ID, then Conditional Access. Give auditors and reviewers that read-only role rather than an admin role that can change policies."
  - q: "How fast does a disabled account lose access to Teams or Exchange?"
    a: "With continuous access evaluation, critical events such as a disabled account, a password reset or revoked refresh tokens are enforced in near real time. Microsoft Learn notes that propagation can take up to 15 minutes, while IP location policy enforcement is instant."
---

Conditional Access is the policy engine in Microsoft Entra ID that decides, for every sign-in to Microsoft 365, whether a user gets in, gets blocked or must do something extra first. It looks at who signs in, from where, on which device, to which app and how risky the attempt looks, then applies your if-then rules.

The password only proves that someone knows a secret. Conditional Access adds context. A correct password from an unknown device in a country you never work in should not get the same result as the same password from a managed laptop in the office.

To use it, you need at least Microsoft Entra ID P1 or Microsoft 365 Business Premium. Tenants without that license rely on security defaults, a fixed baseline you can only switch on or off.

## What is Conditional Access in Microsoft Entra ID?

Conditional Access is Microsoft's Zero Trust policy engine. It takes signals from several sources and enforces an access decision for each sign-in. Microsoft Learn describes policies at their simplest as if-then statements: if a user wants to access a resource, then they must complete an action.

Two facts are often misunderstood:

- **It runs after the password.** Policies are enforced after first-factor authentication is completed. Conditional Access is an extra checkpoint, not a replacement for credentials.
- **It is not the same as MFA.** MFA is one action a policy can require. The detailed comparison is in [MFA vs Conditional Access](https://www.m365.fm/community/u/mirko-p/blog/mfa-vs-conditional-access-what-is-the-difference/).

You find it in the Microsoft Entra admin center under **Entra ID** > **Conditional Access**. Viewing needs at least the Security Reader role.

## Which signals does Conditional Access check?

Conditional Access evaluates identity, location, device, application and risk signals. Microsoft lists these common signals:

- **User, group or agent:** policies target specific users, groups and (in preview) agents. Admins and guests can get different rules than regular staff.
- **IP location:** named IP ranges, such as your office, and whole countries or regions to allow or block.
- **Device:** the device platform and state, for example whether Intune marks it as compliant.
- **Application:** different policies for Exchange Online, SharePoint or a line-of-business app.
- **Real-time and calculated risk:** sign-in risk and user risk from [Microsoft Entra ID Protection](https://www.m365.fm/entity/microsoft-entra-id-protection/).
- **Microsoft Defender for Cloud Apps:** monitors and controls app sessions in real time.

Sign-in risk scores a single sign-in attempt. User risk describes the account itself, for example when its credentials show up in a leak.

## How does a Conditional Access policy work?

A policy has assignments (who, what and where) and access controls (what happens). The minimum for an enforced policy is a name, users or groups, target resources, and a grant or block control.

| Part | Question it answers | Examples |
|---|---|---|
| Users and groups | Who is in scope? | All users, admin roles, guests, excluded break-glass accounts |
| Target resources | What are they accessing? | All resources, a single app, a user action such as Register security information, an authentication context |
| Network and conditions | Under which circumstances? | Named locations, sign-in risk, device platforms, client apps, filter for devices |
| Grant controls | What must be true to get in? | Block, require MFA, authentication strength, compliant device, Microsoft Entra hybrid joined device, approved client app, app protection policy, password change, terms of use |
| Session controls | What happens after sign-in? | Sign-in frequency, persistent browser session, app enforced restrictions, Conditional Access App Control, token protection |

With several grant controls, you choose **Require all the selected controls** (the default) or **Require one of the selected controls**.

## What happens when several policies apply?

All applicable policies must be satisfied. If one policy requires MFA and another requires a compliant device, the user has to do both. Microsoft Learn describes enforcement in two phases: phase 1 collects session details such as network location and device identity, and phase 2 enforces the policies. If any policy uses the block control, enforcement stops and the user is blocked. Otherwise, the user is prompted for the missing controls, MFA first, and session controls apply once every grant control is met.

My rule of thumb: block always wins, so every block policy needs a tested exclusion for your emergency access accounts. When a user does get blocked, the sign-in log shows which policy did it. See [how to fix AADSTS53003](https://www.m365.fm/community/u/mirko-p/blog/aadsts53003-blocked-by-conditional-access-how-to-fix/).

## Do I need Conditional Access or are security defaults enough?

Security defaults are designed for organizations on the free tier of Microsoft Entra ID. Conditional Access is the right tool once you need exceptions, app-specific rules or device requirements.

| | Security defaults | Conditional Access |
|---|---|---|
| License | None | At least Microsoft Entra ID P1, or Microsoft 365 Business Premium |
| Customization | On or off only | Fully customizable |
| Risk-based rules | No | Yes, with Entra ID P2 (ID Protection) |
| Coexistence | Must be disabled before Conditional Access policies replace it | Enable your policies immediately after disabling security defaults |

Security defaults require MFA registration for all users, require MFA for administrators, require MFA for users when necessary, block legacy authentication, block device code flow and protect privileged activities such as Azure portal access. One correction to a common belief: creating a Conditional Access policy does not switch security defaults off for you. Microsoft Learn says organizations that replace security defaults with Conditional Access must disable them.

## How do you start with Conditional Access safely?

Start with emergency access accounts, then run every new policy in report-only mode before you switch it on.

1. **Create emergency access accounts first.** Microsoft recommends two or more, signed in with a passkey (FIDO2) or certificate-based authentication, and excluded from every policy that blocks or restricts sign-in.
2. **Use report-only mode.** The policy is evaluated at sign-in but not enforced. Results appear on the Conditional Access and Report-only tabs of the sign-in log as Success, Failure, User action required or Not applied.
3. **Roll out in rings.** IT first, then a pilot group, then everyone.
4. **Start with a baseline.** MFA for all users, blocking legacy authentication and strong MFA for admins. The steps are in [three Conditional Access policies for a new tenant](https://www.m365.fm/community/u/mirko-p/blog/three-conditional-access-policies-for-a-new-tenant/).

My recommendation: name policies by what they do and for whom, for example "CA01 All users: require MFA". After a year you will have twenty policies, and the name is what you read in the sign-in log.

## What are the limits of Conditional Access?

Conditional Access decides at sign-in and token refresh, so a running session doesn't react instantly to every change. [Continuous access evaluation](https://www.m365.fm/entity/continuous-access-evaluation/) closes part of that gap for Exchange, Teams and SharePoint Online: a disabled account, a password reset, revoked refresh tokens or high user risk are enforced in near real time, with up to 15 minutes of propagation. It is also not a frontline defense against denial-of-service attacks.

For data that needs more than app-level rules, use authentication context to protect a single SharePoint site or a PIM role activation with stricter controls than the rest of the tenant.

## Sources

- https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-policies
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-session
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-cloud-apps
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-report-only
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation
- https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults
- https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
