---
title: "Intune Security Best Practices: 5 Misconfigurations to Fix"
summary: "Intune security best practices in fix order: remove standing admin rights, close Conditional Access gaps, tighten compliance, protect BYOD and use rings."
status: approved
publish: true
author: mirko-p
date: 2026-12-27
render: v2
topics: [intune, conditional-access, privileged-identity-management, device-compliance, security-baselines, zero-trust]
video: n2xf2B9TDgw
video_title: "5 Intune Misconfigurations Exposing Your Environment"
video_date: 2026-12-26
keypoints:
  - "By default, Intune treats an enrolled device that has no compliance policy as compliant, so a Conditional Access rule that requires a compliant device can let it through."
  - "Microsoft advises limiting Global Administrator and Intune Administrator and not using them for daily Intune tasks."
  - "Multi Admin Approval makes a second administrator approve sensitive Intune changes such as device wipe, Windows script deployment and role changes."
  - "Emergency access accounts must also complete MFA to use the Intune admin center; Microsoft recommends a passkey (FIDO2) or certificate-based authentication."
  - "Since June 30, 2026, the Conditional Access grant Require approved client app is read-only; new BYOD policies should use Require app protection policy."
faq:
  - q: "Which license do you need to secure Intune this way?"
    a: "Compliance policies, security baselines, update rings and app protection policies need Intune Plan 1. Conditional Access needs Microsoft Entra ID P1. Privileged Identity Management needs Microsoft Entra ID P2 or Microsoft Entra ID Governance."
  - q: "Does Intune enforce MFA for administrators by itself?"
    a: "Microsoft enforces MFA for create, read, update and delete operations in the Intune admin center, with a gradual rollout that began in October 2024. That is a floor. For admin roles, Microsoft recommends Conditional Access that accepts only phishing-resistant methods from a compliant device."
  - q: "Can an administrator approve their own Multi Admin Approval request?"
    a: "No. Another administrator has to approve it, even if the requester is in the approver group or holds Global Administrator or Intune Administrator. A request that is not processed within three days expires and must be submitted again."
  - q: "Will users be locked out if I change the default for devices without a compliance policy?"
    a: "They can be, if a Conditional Access policy requires a compliant device and their device never received a compliance policy. Assign a policy for every platform in use first, check the devices that have none, and then change the setting."
---

Intune security best practices come down to five fixes: remove standing admin access, close Conditional Access gaps, make "compliant" mean something, protect data on personal devices, and roll out every change in rings. Start with admin access, because one compromised Intune administrator can change policies or wipe devices across the whole tenant.

## Which Intune security misconfigurations should you fix first?

Start with the ones that give an attacker the most reach. The order below is my recommendation.

| Priority | Misconfiguration | Fix | Where to check |
|---|---|---|---|
| 1 | Standing Intune or Global Administrator rights | Least-privilege Intune roles, PIM, Multi Admin Approval | Entra admin center: **ID Governance** > **Privileged Identity Management** |
| 2 | Conditional Access gaps and forgotten exclusions | Block legacy authentication, require phishing-resistant MFA for admins | Entra admin center: **Entra ID** > **Conditional Access** > **Policies** |
| 3 | Devices without a policy count as compliant | Change the tenant-wide default, assign a policy per platform | Intune admin center: **Endpoint security** > **Device compliance** > **Compliance policy settings** |
| 4 | Personal phones with company data and no controls | App protection policies plus a matching Conditional Access grant | Intune admin center: app protection policies |
| 5 | Changes that hit every device at once | Pilot, early and broad groups for every policy | Intune admin center: assignments of baselines, apps and update rings |

## 1. How do you secure Intune admin access?

Give each admin the smallest Intune role that fits the job, and make high-privilege roles time-bound. Microsoft advises against using Global Administrator or Intune Administrator for daily Intune tasks.

- **Use built-in Intune roles.** Help Desk Operator, Application Manager, Endpoint Security Manager and Read Only Operator cover common jobs. Scope tags and scope groups limit which devices each admin can see and change.
- **Make privileged roles eligible, not active.** [Privileged Identity Management](https://www.m365.fm/entity/privileged-identity-management/) (PIM) can require MFA, a justification and approval, and an activation can last from one to 24 hours. My rule of thumb is two to four hours. See [how to set up just-in-time access in Entra PIM](https://www.m365.fm/community/u/mirko-p/blog/just-in-time-access-entra-pim-setup/).
- **Require a second person for destructive changes.** Multi Admin Approval covers device wipe, retire and delete, Windows scripts, app deployments, role changes, compliance policies, settings catalog policies and device categories. It doesn't cover app protection policies. Microsoft suggests starting with role management and device wipe. Enable the role policy last, after you verify your role assignments, because it can block the role changes that the approval process itself needs. The steps are in [Require Multiple Administrative Approval for Intune Changes](https://www.m365.fm/community/u/mirko-p/blog/require-multi-admin-approval-intune-changes/).

### What is a break glass account strategy?

A break glass strategy means keeping two or more cloud-only emergency accounts that still work when normal admin sign-in fails. Microsoft recommends that you:

- assign Global Administrator as permanently active, not eligible
- exclude the accounts from Conditional Access policies that block or restrict sign-in
- register a passkey (FIDO2) or certificate-based authentication
- alert on every use and validate the accounts at least every 90 days

Older advice, including in the video, was to skip MFA on these accounts. **That no longer works:** Microsoft's mandatory MFA for the admin portals has no exception for them.

## 2. Which Conditional Access policies protect Intune?

Block legacy authentication, require phishing-resistant MFA for admins, and clean up broad exclusions and forgotten report-only policies. Intune reports whether a device is compliant, but [Conditional Access](https://www.m365.fm/entity/conditional-access/) decides whether that result blocks anything.

- **Block legacy authentication.** Legacy protocols don't support MFA. Microsoft's analysis says more than 99% of password spray attacks use them.
- **Protect the admin portals separately.** For privileged roles, Microsoft recommends phishing-resistant authentication and a compliant device.
- **Prune exclusions.** Give each exclusion an owner, a reason and an end date, and review the list monthly.
- **Finish the rollout.** Test in report-only mode, fix what would break, then switch the policy on. A report-only policy protects nothing.

If you are starting from zero, begin with [three Conditional Access policies for a new tenant](https://www.m365.fm/community/u/mirko-p/blog/three-conditional-access-policies-for-a-new-tenant/).

## 3. Why does Intune show a device without a policy as compliant?

Because Intune's default setting for **Mark devices with no compliance policy assigned as** is **Compliant**. An enrolled device that never received a policy can pass a Conditional Access rule that requires compliance.

Microsoft says to change this setting to **Not compliant** if you use Conditional Access with compliance policies. Do it in this order:

1. Create and assign a compliance policy for every platform you support: Windows, macOS, iOS/iPadOS, Android and, if you use it, Linux.
2. Find devices that have no policy and fix the assignments.
3. Change the tenant-wide setting to **Not compliant**.
4. Review the **Compliance status validity period**. The default is 30 days, and you can set 1 to 120.

Compliance policies and security baselines do different jobs. A [security baseline](https://www.m365.fm/entity/security-baselines/) configures settings; a compliance policy checks the device and reports the result. I recommend checking key baseline settings, such as BitLocker and the firewall, in the compliance policy too. More cases are in [common Intune compliance policy mistakes](https://www.m365.fm/community/u/mirko-p/blog/intune-compliance-policies-common-mistakes-and-fixes/).

## 4. How do you secure BYOD phones in Intune without enrollment?

Use Intune app protection policies on personal iPhones and Android phones, and require them in Conditional Access. App protection policies can encrypt company data, restrict sharing and require authentication inside supported apps, without enrolling the phone. Android users still need the Company Portal app installed. With the Conditional Access grant below, iPhone users need Microsoft Authenticator.

Use the grant **Require app protection policy**. The older grant **Require approved client app** became read-only on June 30, 2026: existing policies are still enforced, but you can only disable or delete them. If your BYOD policy relies on the old grant alone, plan a replacement policy.

This grant is generally available for iOS and Android only, so decide separately how personal Windows PCs get access.

## 5. How do you set up safe Windows update rings in Intune?

Create at least three device groups, such as pilot, early and broad, and give each its own update ring with a longer deferral than the one before. Microsoft recommends assigning update rings to device groups, so the policy can apply before a user signs in.

| Ring | Who is in it | Quality update deferral (my starting point) |
|---|---|---|
| Pilot | IT and a few volunteers from each department | 0 days |
| Early | A cross-section of hardware and locations | 3 days |
| Broad | Everyone else | 7 days |

Windows lets you defer quality updates by up to 30 days and feature updates by up to 365 days. You can pause either for up to 35 days if the pilot finds a problem.

Use the same groups for baselines, configuration profiles and apps. The [Intune security baseline rollout guide](https://www.m365.fm/community/u/mirko-p/blog/intune-security-baseline-rollout-without-rollbacks/) covers exit criteria and conflicts.

## How do you check your Intune security settings?

Read the key settings through Microsoft Graph. These three read-only checks cover the first three fixes:

| Check | Graph resource | Warning sign |
|---|---|---|
| Devices without a policy | `deviceManagementSettings` | `secureByDefault` is `false` |
| Unfinished Conditional Access policies | `conditionalAccessPolicy` | `state` is still `enabledForReportingButNotEnforced` weeks after creation |
| Standing Entra admin roles | `unifiedRoleAssignmentScheduleInstance` | `assignmentType` is `Assigned` with no `endDateTime`, except for emergency accounts |

Review Intune's own role assignments separately. Run these checks monthly and after every large policy change.

## Which device settings should you harden next?

Once the five fixes are in place, work through Microsoft's [Zero Trust recommendations for Intune](https://learn.microsoft.com/en-us/intune/device-security/ref-zero-trust-security). For Windows, the list includes Windows LAPS, BitLocker, attack surface reduction rules, Defender Antivirus, Windows Firewall and security baselines. For macOS, it includes FileVault, the firewall and update policies.

## Sources

- [Best practices for securing Microsoft Intune (Microsoft Intune team)](https://techcommunity.microsoft.com/blog/intunecustomersuccess/best-practices-for-securing-microsoft-intune/4502117)
- [Zero Trust security recommendations for Intune (Microsoft Learn)](https://learn.microsoft.com/en-us/intune/device-security/ref-zero-trust-security)
- [Role-based access control in Intune](https://learn.microsoft.com/en-us/intune/fundamentals/role-based-access-control/overview)
- [App protection policies overview](https://learn.microsoft.com/en-us/intune/app-management/protection/overview)
- [Device compliance policies in Intune](https://learn.microsoft.com/en-us/intune/intune-service/protect/device-compliance-get-started)
- [Multi Admin Approval in Intune](https://learn.microsoft.com/en-us/intune/intune-service/fundamentals/multi-admin-approval)
- [Configure Microsoft Entra role settings in PIM](https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-how-to-change-default-settings)
- [Microsoft Entra ID Governance licensing](https://learn.microsoft.com/en-us/entra/id-governance/licensing-fundamentals)
- [Manage emergency access accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)
- [Mandatory multifactor authentication for admin portals](https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mandatory-multifactor-authentication)
- [Block legacy authentication with Conditional Access](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-legacy-authentication)
- [Migrate the approved client app grant](https://learn.microsoft.com/en-us/entra/identity/conditional-access/migrate-approved-client-app)
- [Conditional Access grant controls](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-grant)
- [Windows update rings in Intune](https://learn.microsoft.com/en-us/intune/device-updates/windows/update-rings)
- [Configure Windows Update client policies](https://learn.microsoft.com/en-us/windows/deployment/update/waas-configure-wufb)
- [deviceManagementSettings resource (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/resources/intune-deviceconfig-devicemanagementsettings?view=graph-rest-1.0)
- [conditionalAccessPolicy resource (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/resources/conditionalaccesspolicy?view=graph-rest-1.0)
- [unifiedRoleAssignmentScheduleInstance resource (Microsoft Graph)](https://learn.microsoft.com/en-us/graph/api/resources/unifiedroleassignmentscheduleinstance?view=graph-rest-1.0)
