---
title: "gMSA vs dMSA: Which AD Service Account Should You Use?"
summary: "gMSA vs dMSA: use a gMSA for services on several servers and a dMSA to replace a legacy account on Windows Server 2025. Differences, setup and pitfalls."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [group-managed-service-accounts, active-directory, service-account, credential-guard, windows-server, least-privilege]
video: vWI5knHSyyU
video_title: "Active Directory Security Drift Explained   Why Identity Misconfiguration Turns AD into a Black Hole"
video_date: 2026-12-05
keypoints:
  - "A gMSA is an Active Directory account whose password Windows generates and rotates, and that several servers can share."
  - "A dMSA is a Windows Server 2025 account type that is tied to device identity and can take over from an existing service account."
  - "Authorized hosts can retrieve a gMSA password. A dMSA secret is held only on the domain controller, according to Microsoft."
  - "You can't migrate a gMSA or a standalone managed service account to a dMSA."
  - "A dMSA needs at least one Windows Server 2025 domain controller, and every machine that uses the migrated account must support dMSA."
  - "The gMSA password change interval defaults to 30 days and can only be set when you create the account."
  - "Neither account type fixes excess rights: a managed account in Domain Admins is still a Domain Admin."
faq:
  - q: "Can I use a gMSA for scheduled tasks and IIS application pools?"
    a: "Yes. Microsoft lists Task Scheduler tasks, IIS application pools and services configured through the Service Control Manager as supported. For any other application, check with the vendor that it supports managed service accounts before you plan the switch."
  - q: "Do gMSAs work with failover clusters?"
    a: "The cluster itself doesn't support gMSAs. Services that run on top of the Cluster service can use one if they are a Windows service, an app pool or a scheduled task, or if they natively support gMSA or sMSA."
  - q: "Can I undo a dMSA migration?"
    a: "Yes. Undo-ADServiceAccountMigration reverses the migration steps, and Reset-ADServiceAccountMigration returns the dMSA to an unlinked state. Microsoft warns never to delete the original service account, because you may need it to revert and services are still configured with it."
  - q: "Can I merge several service accounts into one dMSA?"
    a: "Not through migration. Microsoft states that each service account must have its own dMSA. Keeping them separate is also better security, because each service then holds only its own permissions."
  - q: "What if an application supports neither gMSA nor dMSA?"
    a: "Try a standalone managed service account (sMSA) if the application runs on a single server. If that fails too, Microsoft's fallback is a standard user account with strong password management. Use a long random password, rotate it on a schedule, and restrict which hosts the account can sign in to."
---

gMSA vs dMSA comes down to where the service runs and what it replaces. Use a group Managed Service Account (gMSA) when several servers share one identity. Use a delegated Managed Service Account (dMSA) on Windows Server 2025 to replace a legacy service account on a specific server with one tied to device identity.

## What is the difference between gMSA and dMSA?

A gMSA is an Active Directory account whose password Windows generates and rotates, and which several authorized servers can share. A dMSA is a Windows Server 2025 account type that ties authentication to specific machines, keeps its secret on the domain controller and can take over from an existing service account.

| Criterion | gMSA | dMSA |
|---|---|---|
| Minimum platform | Domain and forest functional level Windows Server 2012 | At least one Windows Server 2025 domain controller, plus dMSA-capable machines |
| Service on several servers or behind a load balancer | Yes | No, according to Microsoft's selection table |
| Who holds the secret | Domain controller; authorized hosts retrieve the password | Domain controller only |
| Bound to device identity | No | Yes |
| Takes over an existing account | No, you reconfigure each service | Yes, with a built-in migration |
| Main weakness | The password can be stolen from an authorized host | New, with strict platform requirements |

Microsoft's documentation is inconsistent on multiple servers: the dMSA FAQ describes replacing a SQL Server farm's account with a dMSA, and the setup guide covers accounts on several devices. My recommendation: default to gMSA for farms, and test a multi-server dMSA first.

## When should you use a gMSA vs a dMSA?

Check your platform first, then the number of servers.

| Your situation | Use |
|---|---|
| No Windows Server 2025 domain controller | gMSA |
| Web farm or service behind a load balancer | gMSA |
| Already on a gMSA and it works | Stay; there is no migration path from gMSA to dMSA |
| Legacy account on one Windows Server 2025 server, with a Windows Server 2025 domain controller | dMSA |
| Some servers that use the account run Windows Server 2022 | gMSA; the dMSA migration isn't supported |
| Service relies on unconstrained delegation | Fix the delegation first; it stops working after a dMSA migration |

No Windows Server 2025 domain controller yet? I would move risky accounts to gMSAs now, even though you can't migrate those to dMSAs later.

## Why replace a normal service account with a gMSA or dMSA?

A normal service account's password is managed by hand, so it is often weak or old. Kerberoasting exploits that: an attacker requests Kerberos service tickets for the account and tries to crack the password offline. Microsoft says the attack needs no elevated privileges and leaves few log traces. Its guidance: migrate service accounts to gMSAs, disable RC4 for Kerberos, and remove unused service principal names (SPNs).

A gMSA counters this with a 240-byte random password that Windows changes every 30 days by default. Offline cracking is not realistic. For other attacks, see [Active Directory hardening](https://www.m365.fm/community/u/mirko-p/blog/active-directory-hardening-stop-common-attacks/).

## How do you create a gMSA?

You need a Key Distribution Services (KDS) root key, a security group of allowed hosts and three commands.

1. Check for a root key with `Get-KdsRootKey`. If there is none, run `Add-KdsRootKey -EffectiveImmediately` and allow up to 10 hours, so the key can replicate to all domain controllers.
2. Create a security group and add only the computer accounts that run the service.
3. Create the account:

```powershell
New-ADServiceAccount -Name svcAppFinance `
  -DNSHostName svcAppFinance.contoso.com `
  -PrincipalsAllowedToRetrieveManagedPassword "gMSA-AppFinance-Hosts" `
  -KerberosEncryptionType AES256
```

4. On each host, run `Install-ADServiceAccount -Identity svcAppFinance`, then `Test-ADServiceAccount -Identity svcAppFinance`. If the test returns False although the host is in the group, restart the host to pick up the new membership.
5. Set the service, application pool or scheduled task to run as `CONTOSO\svcAppFinance$` and leave the password blank.

If you need a different password interval, set it at creation; changing it later requires a new account. Configure AES as shown: Microsoft warns that authentication always fails if the account has no encryption types set and the host is configured not to support RC4.

## How do you migrate a service account to a dMSA?

You create the dMSA, link it to the old account, let it learn which machines use it, and complete the migration, which disables the old account.

1. Check that a KDS root key exists, then create the dMSA with `New-ADServiceAccount`, using `-CreateDelegatedServiceAccount` and `-DNSHostName`.
2. Set the registry value `DelegatedMSAEnabled` to 1 on the machines that run the service, under `HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\Policies\System\Kerberos\Parameters`.
3. Run `Start-ADServiceAccountMigration` with `-Identity` (the dMSA) and `-SupersededAccount` (the distinguished name of the old account), then restart the services.
4. Wait at least two ticket lifetimes (14 days); Microsoft recommends four (28 days).
5. Run `Complete-ADServiceAccountMigration` with the same two parameters. If several devices use the account, Microsoft says to update `PrincipalsAllowedToRetrieveManagedPassword` manually afterward.

The wait matters because machines register themselves when they renew their tickets or when the old account signs in. A server that runs a job once a quarter might not show up in 28 days. Any machine that doesn't support dMSA fails authentication once the old account is disabled. Enable the Security-Kerberos Operational log, which is off by default, and look for event 307 (migration), 308 (machine added) and 309 (key fetched).

## Are gMSA and dMSA secure by default?

No. They solve the password problem, not the permission problem.

- **Excess rights.** Microsoft advises removing gMSAs from privileged groups and granting only what the service needs. Apply [least privilege](https://www.m365.fm/entity/least-privilege/) before you switch, or you automate an overprivileged account.
- **Who can read the password.** Every host in `PrincipalsAllowedToRetrieveManagedPassword` can act as the gMSA. Never add a broad group such as Domain Computers.
- **Who can create a dMSA.** In May 2025, Akamai researchers published BadSuccessor, which abuses the migration link to take over other accounts. It needed only create-child rights on any organizational unit and one Windows Server 2025 domain controller, even if nobody used dMSAs. Microsoft fixed the original path in August 2025 (CVE-2025-53779), but Akamai showed that an attacker who controls both the target account and a dMSA can still abuse the link. Patch your domain controllers, restrict dMSA creation to trusted administrators, and audit changes to `msDS-ManagedAccountPrecededByLink` (event 5136).

[Credential Guard](https://www.m365.fm/entity/credential-guard/) adds protection for the machine identity behind a dMSA.

## Which service accounts should you replace first?

Start with the accounts that combine an SPN, an old password and high privileges. This query lists user accounts with SPNs (ignore the built-in `krbtgt` account):

```powershell
Get-ADUser -Filter 'ServicePrincipalName -like "*"' `
  -Properties ServicePrincipalName, PasswordLastSet, MemberOf |
  Sort-Object PasswordLastSet
```

Give every account on that list a named owner, remove privileged group memberships, delete unused SPNs, and only then move the rest to managed accounts.

## Sources

- [Delegated Managed Service Accounts overview (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/delegated-managed-service-accounts/delegated-managed-service-accounts-overview)
- [Setting up delegated Managed Service Accounts (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/delegated-managed-service-accounts/delegated-managed-service-accounts-set-up-dmsa)
- [Delegated Managed Service Accounts FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/delegated-managed-service-accounts/delegated-managed-service-accounts-faq)
- [Service accounts in Windows Server (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-service-accounts)
- [Group Managed Service Accounts overview (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/group-managed-service-accounts-overview)
- [Manage group Managed Service Accounts (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/manage-group-managed-service-accounts)
- [Create the KDS root key (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-managed-service-accounts/group-managed-service-accounts/create-the-key-distribution-services-kds-root-key)
- [Secure group managed service accounts (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/architecture/service-accounts-group-managed)
- [Guidance to mitigate critical threats to Active Directory (Microsoft Windows Server Blog)](https://www.microsoft.com/en-us/windows-server/blog/2025/12/09/microsofts-guidance-to-help-mitigate-critical-threats-to-active-directory-domain-services-in-2025/)
- [BadSuccessor: abusing dMSA for privilege escalation (Akamai)](https://www.akamai.com/blog/security-research/2025/may/abusing-dmsa-for-privilege-escalation-in-active-directory)
- [Analysis of the BadSuccessor patch (Akamai)](https://www.akamai.com/blog/security-research/2025/aug/badsuccessor-is-dead-analyzing-badsuccessor-patch)
- [Troubleshoot gMSAs for Windows containers (Microsoft Learn)](https://learn.microsoft.com/en-us/virtualization/windowscontainers/manage-containers/gmsa-troubleshooting)
- [Start-ADServiceAccountMigration (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/activedirectory/start-adserviceaccountmigration?view=windowsserver2025-ps)
