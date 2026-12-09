---
title: "Prevent MFA Bypass in Microsoft 365 and Dynamics 365"
summary: "Prevent MFA bypass in Microsoft 365 and Dynamics 365: target All resources, block legacy auth, require phishing-resistant MFA and limit token replay."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [mfa, conditional-access, dynamics-365, phishing-resistant-mfa, token-protection, continuous-access-evaluation]
video: VNAkDmAFWUo
video_title: "How Attackers Bypass MFA in Microsoft 365 & Dynamics"
video_date: 2026-11-20
keypoints:
  - "Most MFA bypasses are coverage gaps: an app, protocol or session that the MFA policy never evaluates."
  - "Microsoft recommends a baseline MFA policy for all users and All resources without app exclusions."
  - "The Conditional Access Office 365 app group doesn't contain Dynamics 365 or Dataverse, so an Office 365-only policy leaves them out."
  - "Microsoft reports that more than 99 percent of password spray attacks use legacy authentication protocols."
  - "The built-in Phishing-resistant MFA strength allows Windows Hello for Business or platform credential, FIDO2 security keys and multifactor certificate-based authentication."
  - "Token protection binds sign-in session tokens to the device, so a stolen token can't be used from another device."
  - "Microsoft set October 1, 2026 as the retirement date for the legacy user risk and sign-in risk policies in ID Protection. Risk-based policies belong in Conditional Access."
faq:
  - q: "Does security defaults protect Dynamics 365 against MFA bypass?"
    a: "Security defaults is a free, fixed baseline, and Microsoft notes it can block legacy authentication for tenants without Conditional Access licenses. It can't be scoped to apps, require an authentication strength or add risk conditions. If you run Dynamics 365 with sensitive finance or customer data, plan for Conditional Access with Microsoft Entra ID P1."
  - q: "Which Conditional Access app do I pick for Dynamics 365 Sales and Customer Service?"
    a: "Microsoft's Power Platform documentation says to select Common Data Service (shown as Microsoft Dataverse) to control access to customer engagement apps such as Dynamics 365 Sales and Customer Service. For a baseline MFA policy it's simpler and safer to target All resources, which covers Dataverse without picking it by name."
  - q: "Does continuous access evaluation work for Dynamics 365?"
    a: "The CAE documentation lists Exchange Online, SharePoint Online and Teams for critical event evaluation, plus Microsoft Graph for Conditional Access policy evaluation. Dataverse isn't listed. Microsoft's Dataverse documentation says a location block is only enforced during user authentication and applies to existing sessions after the session timeout expires. Keep Dynamics session timeouts short for sensitive roles."
  - q: "What should I do first when I suspect a stolen session token?"
    a: "Microsoft's token theft playbook lists disabling affected user and device accounts, revoking current tokens and resetting passwords. Then mark the account as compromised in ID Protection, check for newly registered devices or MFA methods, and remove suspicious inbox rules."
  - q: "Do I need Microsoft Entra ID P2 to stop MFA bypass?"
    a: "Not for the basics. Conditional Access, authentication strengths and the legacy authentication block need Microsoft Entra ID P1. Risk-based policies that react to sign-in risk or user risk need Microsoft Entra ID P2."
---

To prevent MFA bypass in Microsoft 365 and Dynamics 365, make sure every sign-in hits the same policy: target All resources, not just Office 365, block legacy authentication, require phishing-resistant MFA for sensitive users, and limit what a stolen session token can do with token protection, continuous access evaluation and risk-based policies.

Attackers rarely break MFA itself. They look for the door where it isn't checked: a connected app outside the policy scope, an old protocol, or a token that was issued after MFA succeeded. This guide covers the defensive side only and maps each gap to the Microsoft control that closes it.

## Why can attackers get past MFA in Microsoft 365?

Because MFA only protects the sign-ins that a policy actually evaluates. Anything outside that scope, or anything that reuses an already issued token, never sees a second prompt.

In practice, I see four defender-side gaps again and again:

- **Policy scope gaps.** MFA is enforced for Exchange, SharePoint and Teams, but connected apps like Dynamics 365 aren't in the policy.
- **Legacy authentication.** Old protocols can't do MFA at all.
- **Phishable methods.** SMS, voice and simple push approvals can be relayed or approved by mistake.
- **Session and token reuse.** A valid token works until it expires or is revoked, no matter where it is presented.

## Which control closes each MFA bypass path?

Each gap has a matching Microsoft control. Use this table as the plan for the rest of the guide.

| Bypass path (defender view) | Control that closes it | License | Main limit |
|---|---|---|---|
| App outside policy scope (Dynamics 365, Dataverse) | MFA policy on All resources | Entra ID P1 | Service principals need workload identity policies |
| Legacy protocols | Block legacy authentication policy | Entra ID P1 or security defaults | Exclude only emergency access and service accounts |
| Phishable methods | Phishing-resistant MFA authentication strength | Entra ID P1 | Users need a registered passkey, FIDO2 key, WHfB or CBA |
| Stolen session token | Token protection, CAE | Conditional Access (Entra ID P1) for token protection; CAE critical events work in any tenant | Token protection covers selected apps and devices; CAE critical events cover Exchange, SharePoint and Teams |
| Compromised account still signed in | Risk-based Conditional Access | Entra ID P2 | Users must have a method that satisfies the control |

## How do you prevent MFA bypass with Conditional Access?

Start with one baseline policy: all users, All resources, no app exclusions, grant control **Require authentication strength** with the built-in **Multifactor authentication** strength. That is Microsoft's documented baseline, and it closes the biggest gap first.

Microsoft states that a policy on **All resources (formerly 'All cloud apps')** without resource exclusions enforces the policy for all token requests, including apps you can't target individually. Exclude only your emergency access accounts and the Directory Synchronization Accounts role, and move service principals to Conditional Access for workload identities. Run the policy in report-only mode first, then switch it to **On**.

Add a second policy that blocks legacy authentication: All users, All resources, **Client apps** condition with only **Exchange ActiveSync clients** and **Other clients**, grant **Block access**. Microsoft's own analysis says more than 97 percent of credential stuffing attacks and more than 99 percent of password spray attacks use legacy authentication. If you're new to the policy engine, [MFA vs Conditional Access](https://www.m365.fm/community/u/mirko-p/blog/mfa-vs-conditional-access-what-is-the-difference/) explains how the two relate, and [three Conditional Access policies for a new tenant](https://www.m365.fm/community/u/mirko-p/blog/three-conditional-access-policies-for-a-new-tenant/) gives you a starting set.

## Is Dynamics 365 covered by an Office 365 Conditional Access policy?

No. The Conditional Access **Office 365** app group lists Exchange, SharePoint, Teams, Power Apps and many supporting services, but it has no Dynamics 365, Dynamics CRM or Dataverse entry. A policy that targets only Office 365 leaves your CRM and its customer data on a weaker path.

Microsoft's Power Platform documentation names **Common Data Service** (Microsoft Dataverse) as the cloud app for customer engagement apps such as Dynamics 365 Sales and Customer Service. Two details matter for defenders:

1. A Conditional Access block on Dataverse is only enforced during user authentication. Existing sessions keep running until the Dynamics session timeout expires.
2. CAE critical event evaluation focuses on Exchange, Teams and SharePoint Online, not Dataverse.

My rule of thumb: target All resources for the baseline, then add a stricter policy for Dataverse and finance users with a phishing-resistant authentication strength and a short Dynamics session timeout.

## Which MFA methods stop phishing in Microsoft 365?

Phishing-resistant methods do. The built-in **Phishing-resistant MFA** authentication strength allows Windows Hello for Business or platform credential, FIDO2 security keys, and Microsoft Entra certificate-based authentication (multifactor). Microsoft describes these as methods that need an interaction between the authentication method and the sign-in surface.

My recommendation: require the phishing-resistant strength first for admins, finance approvers and anyone with Dynamics roles that can export or approve money. Roll out [passkeys in Microsoft Entra ID](https://www.m365.fm/community/u/mirko-p/blog/passkeys-in-microsoft-365-admin-setup-entra-id/) before you enforce it, or those users lock themselves out.

## How do you protect against token theft after MFA?

Bind tokens to devices and shorten how long a stolen token stays useful. [Token protection](https://www.m365.fm/entity/token-protection/) is a Conditional Access session control that accepts only device-bound sign-in session tokens such as the Primary Refresh Token. Microsoft says a stolen token then can't be used from another device.

Know its scope before you rely on it. For native apps it covers Exchange Online, SharePoint Online and Teams, plus Azure Virtual Desktop and Windows 365 on Windows. It needs Entra joined, hybrid joined or registered Windows 10 or newer, or, in preview, MDM-managed macOS 14 and iOS/iPadOS 16 or later with the Microsoft Enterprise SSO plug-in. Browser support is in preview for selected Azure Resource Manager apps. Pilot it in report-only mode.

[Continuous access evaluation](https://www.m365.fm/entity/continuous-access-evaluation/) closes the time gap for Exchange Online, SharePoint Online and Teams. Critical events such as a disabled account, a password reset, revoked refresh tokens or high user risk from ID Protection end sessions in near real time, with up to 15 minutes of propagation delay. IP location enforcement only works with IP-based named locations, so list IPv4 and IPv6 ranges.

Add risk-based Conditional Access policies with Microsoft Entra ID P2: require MFA at medium or high sign-in risk, and require risk remediation or a secure password change for high user risk. Microsoft set October 1, 2026 as the retirement date for the legacy risk policies in ID Protection, so these belong in Conditional Access.

## How do you reduce MFA fatigue without weakening security?

Prompt less often, but make every prompt count. Number matching is enabled for all Microsoft Authenticator push notifications, and users can't opt out, which removes the simple Approve button from push sign-ins.

Then remove needless prompts. A compliant device, a known location and a low risk score shouldn't trigger a new challenge on every app switch. Save the step-up for the actions that matter: privileged role activation, Dynamics exports and payment approvals. When users only see a prompt in rare, meaningful moments, they actually read it.

A simple test: if your users approve more than a handful of prompts a day, your policies train them to click yes. Fix the policy design before you blame the users.

## MFA bypass prevention checklist

1. Create a baseline MFA policy for all users and All resources, without app exclusions, and test it in report-only mode.
2. Block legacy authentication with a second Conditional Access policy.
3. Add a stricter policy for Dataverse and finance users with the Phishing-resistant MFA strength and a short Dynamics session timeout.
4. Roll out passkeys or FIDO2 keys before you enforce phishing-resistant MFA.
5. Pilot token protection for supported apps and devices, and rely on continuous access evaluation for Exchange, SharePoint and Teams.
6. Move risk-based policies to Conditional Access with Microsoft Entra ID P2.
7. Reduce prompt volume so users only see MFA prompts in meaningful moments.

## Sources

- https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-all-users-mfa-strength
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-cloud-apps
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/reference-office-365-application-contents
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-legacy-authentication
- https://learn.microsoft.com/en-us/power-platform/admin/restrict-access-online-trusted-ip-rules
- https://learn.microsoft.com/en-us/entra/identity/authentication/concept-authentication-strengths
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-token-protection
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-continuous-access-evaluation
- https://learn.microsoft.com/en-us/entra/id-protection/concept-identity-protection-policies
- https://learn.microsoft.com/en-us/entra/identity/authentication/how-to-mfa-number-match
- https://learn.microsoft.com/en-us/security/operations/token-theft-playbook
