---
title: "Active Directory Security Assessment: Find Misconfigurations"
summary: "An Active Directory security assessment finds risky accounts, permissions, GPOs and certificates. See what to check, which tool to use and what to fix."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [active-directory, defender-for-identity, secure-score, identity-drift, active-directory-certificate-services]
video: Bcsz4WTFeFY
video_title: "Active Directory Security Drift   How Identity Sprawl and Misconfiguration Create Invisible Risk"
video_date: 2026-12-05
keypoints:
  - "Defender for Identity posture assessments appear in Microsoft Secure Score under Recommended actions and require a Defender for Identity license."
  - "The findings update in near real time, but Secure Score points and statuses for these assessments update only every 24 hours."
  - "Defender for Identity flags a krbtgt password older than 180 days. Microsoft says to reset it twice, at least 10 hours apart."
  - "Assessments of certificate authority settings need a Defender for Identity sensor on an AD CS server. Most certificate template assessments don't."
  - "Event 5136 records changes to Active Directory objects, but only if the object has a SACL entry that audits writes to the attribute."
  - "Microsoft's On-Demand Assessment for Active Directory Security collects data every 7 days by default after setup."
faq:
  - q: "How often should you run an Active Directory security assessment?"
    a: "My recommendation is a full review once a quarter and a short monthly check of new findings, plus an extra run after a migration, merger or major application rollout. Defender for Identity assessments update in near real time, so with that tool the limit is how often someone reads the results."
  - q: "Can you assess Active Directory security without Defender for Identity?"
    a: "Yes. The Active Directory PowerShell module can find stale accounts, risky account flags, old krbtgt passwords and the machine account quota. You lose the continuous evaluation and have to check object permissions, Group Policy and certificate templates separately."
  - q: "Is an Active Directory security assessment the same as a penetration test?"
    a: "No. An assessment compares the configuration with recommended settings and lists every gap it checks for. A penetration test tries to reach a goal and proves which gaps can be combined. Run the assessment first, so the test doesn't waste time on known gaps."
  - q: "Why is a fixed finding still open in Secure Score?"
    a: "The list of impacted entities updates within a few minutes of the fix, but Microsoft updates scores and statuses every 24 hours. Check the entity list first. If the account is gone from the list, wait a day before you investigate further."
  - q: "Does a high Secure Score mean Active Directory is secure?"
    a: "No. Microsoft says Secure Score isn't an absolute measurement of how likely a breach is and shouldn't be read as a guarantee. It also covers many products beyond Active Directory, so filter by the Identity category and work through the individual findings."
---

An Active Directory security assessment is a structured check of accounts, permissions, delegation, Group Policy, certificates and domain controllers for misconfigurations an attacker could exploit. With Microsoft Defender for Identity, many of these checks run continuously and appear in Microsoft Secure Score. Without it, you can cover the basics with PowerShell and Windows event auditing.

The reason to repeat it is [identity drift](https://www.m365.fm/entity/identity-drift/). Each exception, such as a delegation flag for an old web app or a service account added to Backup Operators, made sense on the day it was created. For detailed fixes, see [Active Directory hardening](https://www.m365.fm/community/u/mirko-p/blog/active-directory-hardening-stop-common-attacks/).

Work in this order:

1. Confirm sensors cover every domain controller.
2. Review identity findings in Secure Score, or run the PowerShell baseline.
3. Fix findings that lead straight to domain control.
4. Export findings and compare them with the previous export.

## What should an Active Directory security assessment check?

Cover at least these areas. The checks come from Defender for Identity.

| Area | Misconfiguration to find | Threshold or trigger |
|---|---|---|
| Accounts | Stale user accounts | No sign-in in the past 90 days |
| Accounts | Dormant accounts in sensitive groups | Not used for 180 days |
| Accounts | Old krbtgt password | Last set over 180 days ago |
| Permissions | Non-admin accounts with DCSync permissions | Any finding |
| Permissions | Suspicious accounts with rights on AdminSDHolder | Any finding |
| Delegation | Unsecure Kerberos delegation | Any finding outside domain controllers |
| Group Policy | GPOs that unprivileged accounts can modify | Any finding |
| Group Policy | Reversible passwords in Group Policy Preferences | Any finding |
| Certificates | Templates that let users request a certificate for arbitrary users (ESC1) | Any finding |
| Domain controllers | Print Spooler enabled | Any domain controller |
| Domain | Machine account quota | Any value other than 0 |

## Which Active Directory security assessment tool should you use?

Use Defender for Identity if you're licensed for it, because it checks continuously. Use PowerShell for a first look or for domains without sensors.

| Option | Best for | What it needs | Main limit |
|---|---|---|---|
| Defender for Identity posture assessments | Continuous checks | Defender for Identity license and sensors | Some checks need sensors beyond domain controllers |
| On-Demand Assessment (Microsoft Engage Center) | A broad review that includes processes, trusts and patch levels | Azure subscription, Log Analytics workspace, collector server, highly privileged account | Microsoft lists its delivery options under Premier and Unified agreements |
| PowerShell and event logs | A quick baseline | Active Directory module and read access | You write, run and compare the checks yourself |

The On-Demand Assessment's collection account must be an Enterprise Administrator or a built-in Administrator in every domain of the forest. Treat that account and the collector server as Tier 0 assets.

## How do you find Active Directory misconfigurations in Secure Score?

[Defender for Identity](https://www.m365.fm/entity/defender-for-identity/) publishes its posture assessments as recommended actions in Microsoft Secure Score.

1. Open Microsoft Secure Score in the Defender portal at security.microsoft.com/securescore.
2. Select the **Recommended actions** tab.
3. Filter by the category **Identity**, or search for an action by name.
4. Select an assessment to see its details and the affected entities.

Checks for service accounts in privileged groups and for built-in Operator Groups arrived in January 2026.

### Why are some findings missing?

A missing finding can mean missing coverage. Certificate authority assessments need a sensor on an AD CS server, and hybrid security recommendations need one on the Microsoft Entra Connect server. The checks for unmonitored AD CS, AD FS and Entra Connect servers appear only if Defender for Endpoint detects eligible servers.

Check **Unmonitored domain controllers** first. If sensors fail to install or report, use the [sensor troubleshooting checklist](https://www.m365.fm/community/u/mirko-p/blog/troubleshoot-defender-for-identity-sensor-deployment-failures/) before you trust an empty list.

## How do you audit Active Directory with PowerShell?

For a baseline, run these four read-only queries in each domain.

```powershell
# Users inactive for 90 days
Search-ADAccount -AccountInactive -UsersOnly -TimeSpan 90.00:00:00

# Age of the krbtgt password (finding: over 180 days)
Get-ADUser krbtgt -Properties PasswordLastSet

# Unconstrained delegation, excluding writable domain controllers
Get-ADObject -LDAPFilter "(&(userAccountControl:1.2.840.113556.1.4.803:=524288)(!(userAccountControl:1.2.840.113556.1.4.803:=8192)))"

# Machine account quota (finding: any value other than 0)
Get-ADObject (Get-ADDomain).DistinguishedName -Properties ms-DS-MachineAccountQuota
```

524288 is the TRUSTED_FOR_DELEGATION flag, and 8192 marks a domain controller, which carries that flag by default. The query doesn't find risky constrained or resource-based delegation; Defender for Identity checks those.

Inactivity results lag: by default, the replicated `lastLogonTimestamp` attribute is updated only when its value is [9 to 14 days old](https://learn.microsoft.com/en-us/troubleshoot/mem/configmgr/discovery/lastlogontimestamp-not-accurate). The query also returns disabled accounts and service accounts, which Defender for Identity excludes. Microsoft's advice is to disable stale accounts, wait several weeks and delete them if no issues are reported.

## Which findings should you fix first?

Start with findings that lead straight to domain control, regardless of Secure Score points. My recommended order:

1. **DCSync permissions on non-admin accounts.** They allow an account to request password hashes through replication. First check whether it's the Microsoft Entra Connect connector account, which [needs these rights for password hash synchronization](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-configure-ad-ds-connector-account).
2. **Editable GPOs and certificate templates.** Microsoft warns that GPOs standard users can modify could lead to domain compromise.
3. **Unconstrained delegation on servers.** Users' Kerberos tickets can end up in the memory of a server that is easier to attack than a domain controller.
4. **Passwords in Group Policy Preferences.** They can be decrypted with a publicly available key. Removing the item isn't enough; change the exposed password too.
5. **Old krbtgt password.** Reset it twice and wait at least 10 hours between resets.
6. **Stale accounts and hygiene items.** These are less risky individually.

Give every finding a fix date or a named owner who accepts the risk in writing.

## How do you catch drift between assessments?

Audit the changes that create new findings. The security log shows who made them.

- **Event 5136** is logged when an Active Directory object is modified. It needs the Audit Directory Service Changes subcategory and a SACL entry that audits writes to the attribute. A change typically creates two events, one with the old value and one with the new.
- **Event 4738** is logged when a user object changes. It shows changes to account control flags and the new list of services the account can delegate to. For computer accounts, watch event 4742.
- **Events 4728, 4732 and 4756** belong to the security group auditing that Defender for Identity requires on domain controllers. They record members added to global, local and universal groups.

To check a server's audit policy, run `auditpol.exe /get /category:*` from an elevated prompt. `New-MDIConfigurationReport` from the DefenderForIdentity module checks the domain SACLs and Group Policy settings Defender for Identity needs.

## Sources

- [Identity security posture assessments (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-for-identity/security-assessment)
- [Account security posture assessments (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/accounts)
- [Identity infrastructure assessments (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/identity-infrastructure)
- [Group policy security assessments (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/group-policy)
- [Certificate assessments (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-for-identity/security-posture-assessments/certificates)
- [What's new in Defender for Identity (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-for-identity/whats-new)
- [Microsoft Secure Score (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-xdr/microsoft-secure-score)
- [Getting started with the On-Demand Assessment for Active Directory Security (Microsoft Learn)](https://learn.microsoft.com/en-us/services-hub/unified/health/getting-started-adsecurity)
- [Check for and remove inactive user accounts (Microsoft Learn)](https://learn.microsoft.com/en-us/services-hub/health/remediation-steps-ad/regularly-check-for-and-remove-inactive-user-accounts-in-active-directory)
- [UserAccountControl property flags (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/windows-server/active-directory/useraccountcontrol-manipulate-account-properties)
- [Configure Windows event auditing for Defender for Identity (Microsoft Learn)](https://learn.microsoft.com/en-us/defender-for-identity/deploy/configure-windows-event-collection)
- [Event 5136 (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-5136)
- [Events to monitor (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/appendix-l--events-to-monitor)
- [Event 4738 (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/security/threat-protection/auditing/event-4738)
