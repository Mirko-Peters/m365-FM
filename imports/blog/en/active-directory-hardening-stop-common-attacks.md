---
title: "Active Directory Hardening: Stop the Attacks That Work"
summary: "Active Directory hardening: cut permanent admin rights, rotate local admin passwords with Windows LAPS, fix AD CS templates and treat Entra Connect as Tier 0."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [active-directory, active-directory-tiering, active-directory-certificate-services, windows-laps, entra-connect, privileged-access-workstation]
video: bK6qVnzKWqU
video_title: "Why Active Directory is a Hacker's Favorite Target"
video_date: 2026-11-20
keypoints:
  - "Enterprise Admins, Domain Admins and Administrators hold the highest privileges in Active Directory by default and should be treated as equivalent."
  - "Microsoft recommends eliminating permanent membership in highly privileged groups and granting temporary membership only when needed."
  - "Windows LAPS rotates each device's local administrator password, which removes the shared password that enables lateral movement."
  - "A certificate template that lets users supply the subject name (ESC1) can allow any unprivileged user to impersonate a domain admin."
  - "Microsoft says the Microsoft Entra Connect server must be treated as a Tier 0 (control plane) component."
  - "Never add service or computer accounts to the Protected Users group; use group Managed Service Accounts for services instead."
faq:
  - q: "Is the Active Directory tier model still valid?"
    a: "Yes, as a foundation. Microsoft's enterprise access model builds on the AD tier model: Tier 0 expands into the control plane, Tier 1 splits into management and data/workload planes, and Tier 2 into user and app access. For a pure on-premises AD, the tier rules still describe what must not mix."
  - q: "Should all administrators be in the Protected Users group?"
    a: "Not all at once. Members can't authenticate with NTLM, use DES or RC4 in Kerberos preauthentication or be delegated, and their TGTs can't be renewed past four hours. Member systems also stop supporting offline sign-in for them. Microsoft warns not to add Enterprise Admins or Domain Admins members until you've tested that it won't lock them out, and never to add service or computer accounts."
  - q: "Can I simply turn off SMBv1 on domain controllers?"
    a: "Usually yes, but audit first. Microsoft warns that some old systems need SYSVOL or file share access and don't support SMBv2 or SMBv3. Enable SMBv1 access auditing and look for event ID 3000 to find clients that still connect with SMBv1, then update or replace them."
  - q: "How do I find vulnerable AD CS certificate templates?"
    a: "Microsoft Defender for Identity includes security posture assessments for AD CS that flag issues such as ESC1, ESC4 template ACLs, ESC7 CA ACLs and ESC8 web enrollment endpoints. Without it, review each published template for who can enroll, who can edit it and whether the requester can supply the subject."
  - q: "Do these steps replace an identity threat detection tool?"
    a: "No. Hardening shrinks the attack surface, and detection tells you when someone still gets through. Microsoft's guidance pairs both: reduce the attack surface, then monitor Active Directory for signs of compromise with Advanced Audit Policy and detection tooling."
---

Active Directory hardening is the work of removing the shortcuts attackers use to turn one stolen user account into domain control. In practice that means four areas: shrinking privileged group membership, ending shared local admin passwords, fixing AD CS certificate templates, and treating Microsoft Entra Connect as a control plane asset. Most of these paths are configuration gaps, not exotic exploits.

Microsoft lists the most common entry points as gaps in antivirus and antimalware deployments, incomplete patching, outdated applications and operating systems, misconfiguration and a lack of secure application development practices. On top of that comes credential theft, where an attacker gains privileged access to a computer by extracting credentials from sessions of accounts that are signed in there. Everything below targets those paths.

## Why is Active Directory such an attractive target?

Active Directory decides who can sign in and what they can reach, so control of AD means control of almost everything joined to it. An attacker who owns the domain can create accounts, change Group Policy and push code to every machine.

The trust model makes escalation quiet. Lateral movement uses valid sign-ins, and the common techniques abuse legitimate features. In pass-the-hash, an attacker steals a user's NTLM hash from one computer and uses it to access another. In [DCSync](https://www.m365.fm/entity/dcsync-attack/), an attacker with the necessary permissions starts a replication request from a computer that isn't a domain controller and retrieves Active Directory data, including password hashes. That is why prevention has to happen in the configuration.

## How do you harden Active Directory privileged access?

Reduce who holds permanent high privilege, and separate where privileged accounts sign in. These two steps limit the blast radius of any single compromised account.

Microsoft names three built-in groups with the highest privileges by default: **Enterprise Admins**, **Domain Admins** and **Administrators**. Because a member of any of them can gain membership in the others, Microsoft says all three should be considered effectively equivalent. Its guidance is direct:

- Enterprise Admins membership is required only when building the forest or making forest-wide changes such as an outbound forest trust.
- In a well-designed delegation model, Domain Admins membership is needed only in break-glass scenarios.
- Eliminate permanent membership in highly privileged groups and grant temporary membership when needed.
- Don't use highly privileged accounts for everyday administrative tasks, and never administer a trusted system from a less-trusted host.

The second half is separation. The [Active Directory tier model](https://www.m365.fm/entity/active-directory-tiering/) requires that administrators never use higher-tier credentials on lower-tier systems, so Tier 0 credentials such as Domain Admins are never exposed where a lower-tier compromise could steal them. Each account operates in a single tier. Microsoft's newer enterprise access model builds on it: Tier 0 becomes the **control plane**, and Tier 1 and Tier 2 split into management, data/workload, user access and app access. Microsoft notes that the tier model only works when you administer from a privileged access workstation that matches the tier, such as a Tier 0 PAW for Tier 0 assets.

My rule of thumb: if you can list your Domain Admins from memory and each name has a reason, you're in better shape than most. If the list scrolls, start there.

## Which Active Directory misconfigurations do attackers exploit first?

The common ones are boring: shared local admin passwords, overprivileged service accounts, legacy protocols and permissive certificate templates.

| Weak spot | What an attacker gains | Microsoft-documented fix |
|---|---|---|
| Same local admin password on many machines | Lateral movement with one cracked password or hash | [Windows LAPS](https://www.m365.fm/entity/windows-laps/) rotates and backs up a unique password per device |
| Service accounts with static passwords and broad rights | A quiet, long-lived privileged identity | Group Managed Service Accounts (gMSAs), where Windows manages the password |
| Privileged users with cached or NTLM credentials | Hashes and tickets to replay | Protected Users group, added after testing |
| SMBv1 still enabled | Known vulnerabilities on old endpoints | Audit SMBv1 use, update dependent systems, remove SMBv1 |
| Permissive AD CS templates | A certificate that authenticates as any user | Fix template enrollment, ownership and ACLs |

Windows LAPS backs up the local administrator password to Microsoft Entra ID or Windows Server Active Directory, but not to both. Microsoft lists protection against pass-the-hash and lateral-traversal attacks as a benefit.

Protected Users members can't authenticate with NTLM, can't use DES or RC4 in Kerberos preauthentication, can't be delegated, and can't renew TGTs beyond four hours. Microsoft advises testing before adding members of highly privileged groups such as Domain Admins, because they can be locked out, and warns never to add service or computer accounts to the group.

SMBv1 isn't installed by default on Windows 11 or Windows Server 2019 through 2025, and Microsoft strongly encourages you not to use it. Before removing it from domain controllers, audit for event ID 3000 to find old clients that still need it.

## How do you secure AD Certificate Services against escalation?

Treat the certificate authority and its templates as Tier 0. A misconfigured template lets an ordinary user request a valid certificate and sign in as someone far more powerful, with no password cracking.

Microsoft's own wording for ESC1 is that such a template "allows any unprivileged user to take over any arbitrary user, including a domain admin user", when the requester can supply the subject, the certificate allows authentication, and no mitigation like manager approval applies. Related issues include template owners or ACLs that let unprivileged groups edit templates (ESC4), a CA ACL that lets users change CA settings (ESC7) and web enrollment endpoints open to relay attacks (ESC8).

My recommendation: export every published template, remove enrollment rights that broad groups don't need, require manager approval on templates that allow authentication with a supplied subject, and unpublish templates nobody uses. [Microsoft Defender for Identity](https://www.m365.fm/entity/defender-for-identity/) runs these checks as security posture assessments if you have it licensed.

## How do you protect hybrid identity with Microsoft Entra Connect?

Harden the sync server like a domain controller. Microsoft states that the Microsoft Entra Connect server "must be treated as a Tier 0 component", because whoever controls it can affect identities on both sides.

Microsoft's guidance for the server:

1. Restrict administrative access to domain administrators or other tightly controlled security groups.
2. Use dedicated accounts and privileged access workstations for anyone with privileged access.
3. Deny NTLM authentication with the Entra Connect server and give every machine a unique local administrator password.
4. Enable MFA for privileged users, and disable soft matching and hard match takeover where you don't need them.

If you're still deciding on the sync engine, see [Entra Connect Sync vs Cloud Sync](https://www.m365.fm/community/u/mirko-p/blog/entra-connect-sync-vs-cloud-sync-differences/).

## Active Directory hardening checklist: where to start

Start with the changes that remove the most attack paths for the least effort, then work down the list:

1. Roll out Windows LAPS so every device has its own local administrator password.
2. Reduce Domain Admins to named break-glass accounts and remove permanent membership in Enterprise Admins.
3. Review AD CS templates for broad enrollment rights, editable ACLs and requester-supplied subjects.
4. Add privileged users to Protected Users after testing, but never service or computer accounts.
5. Replace service accounts that use static passwords with gMSAs.
6. Lock down the Entra Connect server as a Tier 0 asset.
7. Audit SMBv1 use with event ID 3000, then remove it.
8. Monitor AD for signs of compromise with Advanced Audit Policy, because no hardening plan is ever complete.

## Sources

- https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/best-practices-for-securing-active-directory
- https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/security-best-practices/reducing-the-active-directory-attack-surface
- https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/tier-model
- https://learn.microsoft.com/en-us/security/privileged-access-workstations/privileged-access-access-model
- https://learn.microsoft.com/en-us/windows-server/identity/laps/laps-overview
- https://learn.microsoft.com/en-us/windows-server/security/credentials-protection-and-management/protected-users-security-group
- https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/group-managed-service-accounts-overview
- https://learn.microsoft.com/en-us/windows-server/storage/file-server/troubleshoot/detect-enable-and-disable-smbv1-v2-v3
- https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates
- https://learn.microsoft.com/en-us/defender-for-identity/alerts-mdi-classic
- https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-install-prerequisites
