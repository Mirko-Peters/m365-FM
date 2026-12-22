---
title: "Microsoft Entra Connect: What It Is and When You Need It"
summary: "Microsoft Entra Connect syncs on-premises Active Directory with Entra ID. See who still needs it, what the server requires and the April 2027 deadline."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [entra-connect, entra-cloud-sync, active-directory, entra-id, password-hash-synchronization, pass-through-authentication]
video: 2uXIqXWqtaM
video_title: "Microsoft Entra Connect Simply Explained"
video_date: 2026-12-05
keypoints:
  - "Microsoft Entra Connect is an on-premises application that syncs Active Directory identities to Microsoft Entra ID and sets up the sign-in method."
  - "By default, Entra Connect Sync runs a cycle every 30 minutes. Password hash synchronization runs separately, every 2 minutes."
  - "Connect Sync servers need version 2.6.84.0 or later and application-based authentication by April 7, 2027, or synchronization stops."
  - "Microsoft plans to retire Connect Sync once Cloud Sync has full functional parity. The Microsoft pages linked in this article give no general end date."
  - "Entra Connect is free to use. Entra Connect Health, the monitoring part, requires Microsoft Entra ID P1 licenses."
  - "An expired Active Directory account stays active in Entra ID with password hash sync, because accountExpires isn't synchronized."
  - "Entra Connect needs a domain-joined Windows Server with a full GUI, and Microsoft says to treat that server as Tier 0."
faq:
  - q: "Is Microsoft Entra Connect the same as Azure AD Connect?"
    a: "Yes. Microsoft Entra Connect is the current name of Azure AD Connect, and the installer is still called AzureADConnect.msi. The old 1.x versions are unsupported, and Microsoft says synchronization no longer works on them."
  - q: "Does Microsoft Entra Connect cost anything?"
    a: "The tool itself is free. Some features around it need a license: Entra Connect Health requires Microsoft Entra ID P1, and so does password writeback for self-service password reset. You also pay for the Windows Server it runs on, and for full SQL Server at 100,000 or more objects."
  - q: "How do I start a sync manually?"
    a: "Run Start-ADSyncSyncCycle -PolicyType Delta in PowerShell on the Connect server to send only the changes. Use -PolicyType Initial for a full cycle, for example after you change filtering or sync rules. Get-ADSyncScheduler shows the current schedule."
  - q: "Is Microsoft Entra Connect a backup of Active Directory?"
    a: "No. It sends selected objects and attributes to Entra ID, not Group Policy, server settings or a restorable copy of the directory. Keep a separate, tested Active Directory backup and recovery plan."
  - q: "What happens if the sync tries to delete many users at once?"
    a: "Entra Connect blocks it by default. If more than 500 deletes are waiting for export, the export stops before any object is deleted and you get an email. Find the cause first, often a moved OU or a changed filter, before you raise or disable the threshold."
---

Microsoft Entra Connect, formerly Azure AD Connect, is an on-premises application that synchronizes users, groups and other objects from Active Directory to Microsoft Entra ID, so people use one identity for local resources and Microsoft 365. You need it only if you run Active Directory and depend on something the newer Cloud Sync can't do. Cloud-only companies don't need it.

## What does Microsoft Entra Connect do?

Microsoft Entra Connect does three jobs: it synchronizes identities, configures how users sign in, and feeds a monitoring service. "Entra Connect" is the whole package; "Entra Connect Sync" is the sync engine inside it.

- **Sync.** Entra Connect Sync runs on your own server. It reads Active Directory, applies your filters and rules, and exports changes to Entra ID every 30 minutes by default.
- **Sign-in.** The wizard sets up password hash synchronization, pass-through authentication or federation.
- **Health.** Microsoft Entra Connect Health shows alerts, sync errors and performance data in the Microsoft Entra admin center.

For synced users, Active Directory normally stays the source of authority. You change a department or disable a departing employee's account there, and the change syncs to the cloud. Writeback in the other direction, such as password writeback, is an option you turn on deliberately.

## Do you need Microsoft Entra Connect or Cloud Sync?

Start with Cloud Sync and choose Entra Connect only when a requirement rules Cloud Sync out. Microsoft's own documentation tells you to review Cloud Sync capabilities before you deploy Connect Sync.

| Your situation | Use |
|---|---|
| No on-premises Active Directory | Neither; manage users directly in Entra ID |
| New hybrid setup with standard needs | Cloud Sync |
| More than 150,000 objects in one domain, or groups above 50,000 members | Entra Connect Sync |
| Advanced sync rules, or attributes merged from several domains | Entra Connect Sync |
| Forests that can't be connected to each other | Cloud Sync |
| Connect Sync already runs well | Keep it updated and plan the move |

If you are weighing the two feature by feature, use the [Connect Sync vs Cloud Sync comparison](https://www.m365.fm/community/u/mirko-p/blog/entra-connect-sync-vs-cloud-sync-differences/). For the newer service, read [what Microsoft Entra Cloud Sync is](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-entra-cloud-sync/).

## Is Microsoft Entra Connect being retired?

Yes, Microsoft plans to retire Entra Connect Sync, but the Microsoft pages linked below give no general end date. Microsoft states that Cloud Sync is replacing Connect Sync, which "will be retired after Cloud Sync has full functional parity." Migration is rolled out in phases, and deadlines are specific to each organization, so follow the notification your tenant receives.

One date is already fixed. By **April 7, 2027**, every Connect Sync server must meet two conditions, or synchronization stops:

1. It runs version 2.6.84.0 or later.
2. It uses application-based authentication, which replaces the old username-and-password sync account with a certificate-based application identity.

Don't assume the upgrade alone is enough. New installations use application-based authentication from the start, but Entra Connect doesn't automatically switch existing servers that use the old sync account. In the wizard, go to **Additional tasks > Configure application-based authentication to Microsoft Entra ID**.

Don't rely on the support table alone. Version 2.6.3.0 is listed as supported until July 7, 2027, yet it is below the required version and stops syncing in April. The newest release in Microsoft's version history, last updated in September 2026, is 2.6.92.0. It is a hotfix with security fixes, so I would go straight to that version or a later one.

## What are the Microsoft Entra Connect requirements?

Microsoft Entra Connect requires a domain-joined Windows Server with a full GUI, a writable domain controller and TLS 1.2.

| Requirement | What Microsoft documents |
|---|---|
| Operating system | Windows Server 2025 or 2022 recommended; Server Core isn't supported |
| Active Directory | Schema and forest functional level Windows Server 2003 or later; no read-only domain controller |
| .NET Framework | 4.7.2 or later |
| Database | SQL Server Express LocalDB by default (2022 edition since version 2.6.84.0), for up to about 100,000 objects; full SQL Server from there |
| Memory | 6 GB up to 50,000 objects, 16 GB up to 100,000, 32 GB above |
| Setup accounts | Hybrid Identity Administrator in Entra ID; Enterprise Admin in Active Directory for express settings |

You download the installer from the Microsoft Entra admin center; new versions no longer appear in the Microsoft Download Center. Express settings suit a single forest with password hash sync.

Treat the server as Tier 0, like a domain controller. Whoever controls it can influence identities on both sides.

## Which sign-in method should you choose in Entra Connect?

Choose password hash synchronization unless a written requirement forces another method. The deciding question is where the password check happens.

| Method | Who checks the password | Extra servers | Fits when |
|---|---|---|---|
| Password hash synchronization | Entra ID | None | Default for most organizations |
| Pass-through authentication | Active Directory, through an agent | Three agents recommended | Local account rules, such as sign-in hours, must apply at every sign-in |
| Federation with AD FS | Your AD FS servers | At least two AD FS and two proxy servers | You need a third-party or multi-site sign-in system |

[Password hash synchronization](https://www.m365.fm/entity/password-hash-synchronization/) doesn't send readable passwords. It sends a salted SHA256 hash derived from the hash stored in Active Directory. Microsoft advises enabling it even alongside the other two methods, because you can switch to it when your local infrastructure is down. With pass-through authentication, that switch is manual.

Microsoft Entra multifactor authentication and Conditional Access work with all three methods.

## What does Entra Connect not do?

Entra Connect keeps cloud identities in line with Active Directory. It leaves three jobs to you:

- **Licensing.** Syncing an account doesn't license it. For a user without a mailbox, assigning an Exchange Online license creates one. Existing on-premises mailboxes need a separate migration.
- **Directory cleanup.** Duplicate addresses and malformed names cause sync errors. Run Microsoft's IdFix tool before the first sync. If a user already exists in the cloud, check [soft match and hard match](https://www.m365.fm/community/u/mirko-p/blog/entra-connect-duplicate-user-soft-match-hard-match-fix/) first.
- **Expired accounts.** With password hash sync, an account that has expired in Active Directory stays active in Entra ID, because `accountExpires` isn't synchronized. Microsoft recommends a scheduled script that disables expired accounts.

## How do you check that Entra Connect is healthy?

Check the last successful sync, the installed version and the authentication type. A stopped sync is a security problem: if you disable a departing employee's account locally while sync is down, the cloud account can stay usable.

My recommendation is a short monthly routine:

1. Run `Get-ADSyncScheduler` and confirm that the sync cycle is enabled and that staging mode is off on the active server.
2. Compare the installed version with Microsoft's version history. A 2.x version retires 12 months after a newer one is released.
3. In the wizard, open **View or export current configuration** and confirm application-based authentication.
4. Review sync errors in Entra Connect Health, and make sure alerts reach a monitored mailbox.

## Sources

- [What is Microsoft Entra Connect? (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/whatis-azure-ad-connect)
- [Microsoft Entra Connect Sync overview and retirement note (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-whatis)
- [Version release history (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/reference-connect-version-history)
- [Prerequisites and hardware (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-install-prerequisites)
- [Express installation (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-install-express)
- [Application-based authentication (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/authenticate-application-id)
- [Choose the right authentication method (Microsoft Learn)](https://learn.microsoft.com/entra/identity/hybrid/connect/choose-ad-authn)
- [Password hash synchronization (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-password-hash-synchronization)
- [Sync scheduler (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-feature-scheduler)
- [Prevent accidental deletes (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/how-to-connect-sync-feature-prevent-accidental-deletes)
- [Enable password writeback (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/authentication/tutorial-enable-sspr-writeback)
- [Create user mailboxes in Exchange Online (Microsoft Learn)](https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/create-user-mailboxes)
- [Cloud Sync decision guide (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/connect-to-cloud-sync-decision-guide)
- [Cloud Sync migration FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/cloud-sync-migration-faq)
