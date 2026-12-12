---
title: "Identity Is the New Perimeter in Microsoft 365: What It Means"
summary: "Identity is the new perimeter in Microsoft 365: Entra ID decides access at every sign-in. What that means and which controls to harden first, in order."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [zero-trust, entra-id, mfa, conditional-access, privileged-identity-management, single-sign-on]
video: 0Ffdf21ZgCQ
video_title: "Why Identity is the New Perimeter in Microsoft 365"
video_date: 2026-12-05
keypoints:
  - "Identity is the new perimeter means access decisions depend on who signs in and in what context, not on which network the request comes from."
  - "In every cloud model, including SaaS like Microsoft 365, identities, accounts and access management stay the customer's responsibility."
  - "Microsoft states that MFA plus blocking legacy authentication stops more than 99.9% of common identity-related attacks."
  - "Security defaults are free but fixed. Conditional Access needs at least Microsoft Entra ID P1 and is fully customizable."
  - "Risk-based Conditional Access needs Microsoft Entra ID Protection, a P2 feature. PIM needs Entra ID P2 or Entra ID Governance licenses."
  - "PIM replaces standing admin rights with just-in-time, time-bound activation that can require MFA, justification and approval."
faq:
  - q: "Does identity as the perimeter mean firewalls and VPNs are no longer needed?"
    a: "No. Microsoft's Zero Trust guidance says network controls remain useful, but network location alone is no longer a sufficient basis for trust. Keep network controls for what they protect well, and make identity and device signals the main input for access to Microsoft 365."
  - q: "Can a small tenant without P1 licenses follow this model?"
    a: "Yes, with limits. Security defaults are free and require MFA registration, MFA for admins, MFA when needed and block legacy authentication. You cannot add exceptions, location rules or device compliance checks, which need Conditional Access and at least Entra ID P1. Microsoft 365 Business Premium includes Conditional Access."
  - q: "What happens if a Conditional Access policy locks out every administrator?"
    a: "That is the reason for emergency access accounts. Microsoft recommends at least two, excluded from policies that block or restrict sign-in, protected with phishing-resistant methods such as FIDO2 passkeys, and monitored with an alert on every sign-in. Test them regularly so they work when you need them."
  - q: "Is MFA enough if users can still approve a fake prompt?"
    a: "MFA alone does not judge context. An attacker can trigger prompts until a tired user approves one. Conditional Access adds checks on location, device and risk, and authentication strengths let you require phishing-resistant methods for admins and sensitive apps."
---

"Identity is the new perimeter" means that access to Microsoft 365 is decided at each sign-in, based on who the user is and the context of the request, not on whether the request comes from inside the corporate network. Every request reaches Microsoft Entra ID first, which checks who is signing in, with which method, on which device and from where before it grants access to Exchange, Teams or SharePoint.

This article explains the model, the Entra ID controls that enforce it, the licenses they need and an order for hardening a tenant.

## What does "identity is the new perimeter" mean?

Trust is decided per sign-in from identity and context signals, not inherited from the network. The firewall still exists, but it no longer decides who reaches your mail and files.

Microsoft's Zero Trust guidance puts it directly: network location alone is no longer a sufficient basis for trust, because attackers can use legitimate credentials, sessions and administrative relationships to move through cloud environments. Zero Trust rests on three principles:

- **Verify explicitly:** base access decisions on identity, device, resource, environmental, behavioral and risk signals instead of implicit trust.
- **Use least privilege access:** grant only what is required, only for as long as required.
- **Assume compromise:** expect attackers to get in somewhere and limit the blast radius.

| | Network perimeter | Identity perimeter |
|---|---|---|
| Trust is based on | Where the request comes from (inside or outside the network) | Who signs in, how, from which device and with what risk |
| When trust is checked | Once, at the network edge | At every sign-in and access request |
| Main control point | Firewall, VPN | Microsoft Entra ID (MFA, Conditional Access, PIM) |
| Weak spot | Stolen credentials work once inside | Gaps in policies, exclusions and standing admin rights |

A stolen password works from a coffee shop as well as from the office. If the only check is "correct password," the attacker is inside, and no firewall alert will ever fire.

## Why is identity your responsibility in Microsoft 365?

Microsoft secures the platform, but identities and access configuration always stay with the customer. Microsoft's shared responsibility model lists "identities and users" and "configurations and settings" as customer responsibilities in on-premises, IaaS, PaaS and SaaS alike.

For Microsoft 365, that means account creation and removal, MFA, role assignments and Conditional Access policies are your job. A tenant with weak sign-in rules is not a Microsoft failure. It is an open gate you configured.

## Which controls enforce the identity perimeter in Microsoft Entra ID?

Four controls do most of the work: MFA, Conditional Access, Privileged Identity Management and single sign-on. Each closes a different gap.

| Control | What it stops | What it does not cover | License (per Microsoft Learn) |
|---|---|---|---|
| Security defaults | Password-only sign-ins, legacy authentication | No exceptions, no location or device rules | None (free) |
| MFA | Reused, phished or leaked passwords | Context: odd location, unmanaged device, fatigue approvals | Included in Entra ID |
| Conditional Access | Sign-ins with the wrong context (location, device, app, risk) | Standing admin rights | At least Entra ID P1 |
| Risk-based Conditional Access | Sign-ins and users flagged as risky by ID Protection | Configuration mistakes | Entra ID P2 |
| Privileged Identity Management (PIM) | Permanent admin roles as targets | Regular user accounts | Entra ID P2 or Entra ID Governance |
| Single sign-on | Password sprawl across many apps | Weak authentication on the one sign-in | Included in Entra ID |

### Why is a password alone not enough?

Passwords are reused, phished and sold in credential dumps, so an attacker rarely has to guess one. Microsoft states that MFA and blocking legacy authentication stop more than 99.9% of common identity-related attacks. Legacy authentication matters because it does not support MFA: clients using IMAP, POP3 or SMTP can sign in with a password alone. The detailed comparison is in [MFA vs Conditional Access](https://www.m365.fm/community/u/mirko-p/blog/mfa-vs-conditional-access-what-is-the-difference/).

### What does Conditional Access add on top of MFA?

Conditional Access is Microsoft's Zero Trust policy engine. Each policy is an if-then statement: if a user wants a resource under certain conditions, then they must meet a requirement or they are blocked. Signals include user or group, IP location, device, application and real-time risk from [Microsoft Entra ID Protection](https://www.m365.fm/entity/microsoft-entra-id-protection/). Decisions range from block to grant with requirements such as MFA, authentication strength or a compliant device.

This catches a case that MFA alone misses: correct password, approved MFA prompt, but a sign-in from an unusual country at 3 a.m. on an unmanaged device.

### Why do admin accounts need PIM?

A compromised admin account gives an attacker control over settings, logs and defenses. PIM removes standing access: admins activate a role just in time, for a limited period, and can be required to use MFA, give a justification and get approval. PIM also sends activation notifications, supports access reviews and keeps an audit history. See [just-in-time access with Entra PIM](https://www.m365.fm/community/u/mirko-p/blog/just-in-time-access-entra-pim-setup/) for the setup.

### How does single sign-on fit into the perimeter?

SSO lets users sign in once with one set of credentials and open every assigned app. Microsoft notes that central sign-in limits credential exposure and applies consistent policies. The trade-off: one identity now opens many doors, so that one sign-in must carry MFA and Conditional Access.

## How do you harden the identity perimeter in Microsoft 365?

Start with the steps that block the most common attacks, then add context and privilege controls. My recommended order:

1. **Create two emergency access accounts.** Microsoft recommends at least two, excluded from Conditional Access policies that block or restrict sign-in, protected with FIDO2 passkeys or certificate-based authentication, and monitored with an alert on any sign-in.
2. **Turn on MFA for everyone and block legacy authentication.** Without P1, use security defaults. With P1 or Microsoft 365 Business Premium, disable security defaults and build Conditional Access policies that do the same.
3. **Add context rules.** Require compliant devices for sensitive apps and start new policies in report-only mode before you enforce them.
4. **Remove standing admin rights.** Move privileged roles into PIM with approval for the most powerful ones. The role background is in [Entra built-in roles and PIM explained](https://www.m365.fm/community/u/mirko-p/blog/entra-built-in-roles-and-pim-explained/).
5. **Move apps behind SSO.** Apps that sign in through Entra ID can then be covered by the same MFA and Conditional Access policies.

My rule of thumb: if you can only do one thing this week, enforce MFA and block legacy authentication. Everything else builds on that.

## What are the common mistakes with an identity-first model?

The most frequent one is treating MFA as finished security. MFA without context still lets fatigue attacks through, and MFA with broad exclusions leaves the excluded accounts as the easiest target. A second mistake is enabling Conditional Access without emergency accounts, which can lock out every admin. A third is buying P2 and never moving admins into PIM, so the most valuable accounts keep permanent rights. Review exclusions and role assignments at least quarterly.

## Sources

- https://learn.microsoft.com/en-us/security/zero-trust/zero-trust-overview
- https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility
- https://learn.microsoft.com/en-us/entra/fundamentals/security-defaults
- https://learn.microsoft.com/en-us/entra/identity/conditional-access/overview
- https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure
- https://learn.microsoft.com/en-us/entra/id-governance/licensing-fundamentals
- https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
- https://learn.microsoft.com/en-us/entra/identity/enterprise-apps/what-is-single-sign-on
