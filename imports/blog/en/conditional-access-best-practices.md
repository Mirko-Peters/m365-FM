---
title: "Conditional Access Best Practices: Audit Checklist for Entra ID"
summary: "Conditional Access best practices for an existing tenant: review exclusions, cover all resources, close device gaps and limit token theft."
status: approved
publish: true
author: mirko-p
date: 2026-12-30
render: v2
topics: [conditional-access, entra-id, device-compliance, token-protection, emergency-access-accounts, continuous-access-evaluation]
video: Wkyi9LHdL1E
video_title: "Conditional Access Best Practices: Fix Trust Leaks & Exclusions"
video_date: 2026-12-28
keypoints:
  - "All Conditional Access policies that apply to a sign-in must be satisfied, so a policy with an authentication context can't switch off another policy."
  - "Since June 15, 2026, Microsoft has been rolling out enforcement for baseline scopes in All resources policies that have resource exclusions."
  - "Intune treats devices without an assigned compliance policy as compliant by default. Change this to Not compliant if you use Conditional Access."
  - "A device filter with a positive operator, such as isCompliant equals False, doesn't match devices that aren't registered in Microsoft Entra ID."
  - "Token Protection accepts only device-bound sign-in session tokens, and it covers selected resources and apps rather than every cloud app."
  - "The default sign-in frequency in Microsoft Entra ID is a rolling window of 90 days."
faq:
  - q: "How many Conditional Access policies can a tenant have?"
    a: "The limit is 240 policies per tenant. It counts policies in every state, including report-only and off. Delete retired policies after an audit instead of leaving them switched off."
  - q: "Can Conditional Access policies cover service principals?"
    a: "Yes, with separate policies for workload identities, which need Workload Identities Premium licenses. They cover single-tenant service principals registered in your tenant, and Block access is the only grant control. Managed identities and multitenant apps aren't covered."
  - q: "How often should you review Conditional Access policies?"
    a: "My recommendation: review exclusions monthly and the full policy set every quarter, plus after every new app or merger. Test the emergency access accounts at least every 90 days, which is the interval Microsoft gives."
  - q: "Can you edit or delete Microsoft-managed Conditional Access policies?"
    a: "You can change the state and the excluded identities, but you can't rename or delete these policies. For any other change, duplicate the policy and edit the copy. Set the original to Off if your own policy replaces it."
---

The most important Conditional Access best practices for an existing tenant are: cover all users and all resources, keep exclusions few and reviewed, verify device compliance signals, block legacy authentication and device code flow, and limit what a stolen token can do. Test each change in report-only mode, and keep emergency access accounts excluded.

Conditional Access needs Entra ID P1, and risk-based policies need P2. For a first setup, use the [three starter policies for a new tenant](https://www.m365.fm/community/u/mirko-p/blog/three-conditional-access-policies-for-a-new-tenant/).

## Which Conditional Access best practices should you check first?

Check the gaps that skip a policy completely before you tune session lengths. I recommend this order:

| Order | Check | Warning sign | Fix |
|---|---|---|---|
| 1 | Exclusions | Permanent VIP or project groups | Remove, or add an owner and a review |
| 2 | Coverage | Apps or users without a policy | Target all users and **All resources** |
| 3 | Old sign-in paths | Legacy clients, device code flow | Block |
| 4 | Device state | Devices without a compliance policy count as compliant | Change the Intune default |
| 5 | Sessions and tokens | Admin sessions that last for weeks | Sign-in frequency, Token Protection |
| 6 | Testing | Edits made directly to live policies | Duplicate, report-only, pilot |

## How do you review Conditional Access exclusions?

List every excluded user, group, role, app and location, then ask who owns each exclusion and when it ends. A policy can't be enforced on excluded users.

1. Expand each excluded group down to its actual members, including nested groups.
2. Remove entries without a current reason.
3. Move the remaining users to a dedicated exclusion group with assigned membership.
4. Set up a recurring access review that removes unapproved members automatically. Access reviews need Entra ID P2 or Entra ID Governance.
5. Keep at least two cloud-only [emergency access accounts](https://www.m365.fm/entity/emergency-access-accounts/) excluded from policies that block or restrict sign-in. They still need strong MFA: register a passkey (FIDO2) or certificate-based authentication. Set an alert for every use.

### Can an authentication context replace exclusions?

No. The companion video suggests replacing permanent VIP exclusions with time-bound authentication contexts. An authentication context lets apps, SharePoint or Privileged Identity Management demand extra controls. Microsoft Learn says all applicable policies must be satisfied, so a context adds requirements and doesn't lift another policy's block.

For temporary exceptions, I recommend time-bound membership in the exclusion group, for example with [PIM for Groups](https://www.m365.fm/community/u/mirko-p/blog/configure-pim-for-groups-with-recurring-access-reviews/). With continuous access evaluation, group and policy changes can take up to one day to become effective.

## How do you find gaps in Conditional Access coverage?

Use the **Conditional Access Gap Analyzer** workbook under **Entra ID** > **Monitoring & health** > **Workbooks**. It shows user sign-ins without a policy and needs Entra ID P1 and a Log Analytics workspace.

You can also filter the sign-in logs for "Not applied". That alone doesn't prove a leak: the result is recorded per policy, so another policy may have covered the sign-in. Windows Hello for Business sign-ins also show it by design.

To close gaps, target **All resources**, so new apps are covered automatically. Combined with **Block access**, it can lock out admins.

### What changed for policies with resource exclusions?

Microsoft is closing a gap in **All resources** policies that exclude at least one app. Previously, sign-ins that requested only baseline scopes, such as `openid`, `profile` or `User.Read`, skipped those policies. The rollout of the new enforcement began on June 15, 2026.

Tools such as Visual Studio Code and Azure CLI can now trigger MFA or device checks. If your policies have no resource exclusions, nothing changes. Otherwise:

- Test the excluded apps with your grant controls.
- Check the [baseline scopes settings](https://aka.ms/BaselineScopesSettingsUX) for **Disable enforcement**, which Microsoft doesn't recommend.

## Which sign-in methods should Conditional Access block?

Block legacy authentication and device code flow for all users, except emergency access accounts and documented device code cases, such as legacy tooling that can't be updated. For legacy authentication, select **Exchange ActiveSync clients** and **Other clients** under **Conditions** > **Client apps**. For device code flow, use **Conditions** > **Authentication Flows**.

Microsoft-managed policies exist for both. They arrive in report-only mode, and Microsoft normally turns them on no less than 30 days later, though sometimes sooner. Check their state and exclusions.

## Why do unmanaged devices get past Conditional Access?

Check two common causes:

- **Intune default:** devices without an assigned compliance policy count as **Compliant**. In the Intune admin center, go to **Endpoint security** > **Device compliance** > **Compliance policy settings** and change this to **Not compliant**. First assign a policy to every device.
- **Filter logic:** a common rule targets devices where compliance equals false or the join type is registered. This misses unregistered devices, because positive operators don't match them. Use a negative operator, such as `device.isCompliant -ne "True"`.

A fallback also helps: require phishing-resistant MFA when a device isn't compliant. For admin access, I recommend requiring both strong authentication and a managed device.

## How do you reduce token theft with Conditional Access?

Combine several controls, because none stops every stolen token.

| Control | What it does | Main limit |
|---|---|---|
| Compliant device | Blocks new token requests from unmanaged devices | Doesn't remove malware from a managed device |
| [Token Protection](https://www.m365.fm/entity/token-protection/) | Accepts only device-bound sign-in session tokens | Selected apps and resources |
| Sign-in frequency | Forces a new sign-in after a set time | A stolen session works until then |
| Continuous access evaluation (CAE) | Reacts to events such as a password reset | Mainly Exchange, SharePoint and Teams |
| [Compliant network check](https://www.m365.fm/community/u/mirko-p/blog/compliant-network-check-conditional-access/) | Blocks token replay from outside your network | Needs Global Secure Access |

**Token Protection** needs Entra ID P1. For native apps it covers Exchange Online, SharePoint Online and Teams, plus Azure Virtual Desktop and Windows 365 on Windows. Browser support is in preview and limited to selected web apps that access Azure Resource Manager. On Windows, select only **Mobile apps and desktop clients**, or Teams on the web might be blocked.

**Sign-in frequency** defaults to a rolling window of 90 days. Shorten it for admins and sensitive apps, not for everyone. Turn off "Remember MFA on trusted devices" first to avoid unexpected prompts.

**CAE** is on by default, except in tenants that disabled or only partly enabled the old preview. Check that no policy disables it. Reactions can take up to 15 minutes, and guest accounts aren't supported.

## How do you test Conditional Access changes safely?

Run each policy in report-only mode for at least one week, as Microsoft recommends. Then:

1. Simulate edge cases with the What If tool.
2. Review **Report-only: Failure** and **User action required** in the sign-in logs.
3. Exclude macOS, iOS and Android from report-only policies that check compliance. Otherwise, users can get repeated certificate prompts.
4. Enforce for a pilot group, then expand.
5. Record the owner, reason and rollback step.

To test an edit to a live policy, use a duplicate.

## Sources

- [Plan a Conditional Access deployment](https://learn.microsoft.com/en-us/entra/identity/conditional-access/plan-conditional-access)
- [Building Conditional Access policies](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-policies)
- [Target resources and authentication context](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-cloud-apps)
- [Enforcement for baseline scopes](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-enforcement-resource-exclusions)
- [Manage users excluded from Conditional Access policies](https://learn.microsoft.com/en-us/entra/id-governance/conditional-access-exclusion)
- [Manage emergency access accounts](https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access)
- [Conditional Access gap analyzer workbook](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/workbook-conditional-access-gap-analyzer)
- [Sign-in log activity details](https://learn.microsoft.com/en-us/entra/identity/monitoring-health/concept-sign-in-log-activity-details)
- [Microsoft-managed policies](https://learn.microsoft.com/en-us/entra/identity/conditional-access/managed-policies)
- [Block legacy authentication](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-legacy-authentication)
- [Block authentication flows](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-authentication-flows)
- [Filter for devices](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-condition-filters-for-devices)
- [Intune device compliance](https://learn.microsoft.com/en-us/intune/device-security/compliance/overview)
- [Protecting tokens in Microsoft Entra](https://learn.microsoft.com/en-us/entra/identity/devices/protecting-tokens-microsoft-entra-id)
- [Token Protection](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-token-protection)
- [Token Protection on Windows](https://learn.microsoft.com/en-us/entra/identity/conditional-access/deployment-guide-token-protection-windows)
- [Session lifetime](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-session-lifetime)
- [Session controls](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-session)
- [Continuous access evaluation](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation)
- [Report-only mode](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-report-only)
- [Conditional Access for workload identities](https://learn.microsoft.com/en-us/entra/identity/conditional-access/workload-identity)
