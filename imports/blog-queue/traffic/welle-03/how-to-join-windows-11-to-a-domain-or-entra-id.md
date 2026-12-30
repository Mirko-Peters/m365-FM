---
title: "How to Join Windows 11 to a Domain or Entra ID"
summary: "Join Windows 11 to an Active Directory domain or Microsoft Entra ID: Settings steps, PowerShell, supported editions, verification and common errors."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [entra-id, windows-11]
keypoints:
  - "Both joins start at Settings, Accounts, Access work or school, Connect."
  - "Choose Join this device to Microsoft Entra ID for a cloud join, or Join this device to a local Active Directory domain for on-premises AD."
  - "Windows 11 Home can't do a Microsoft Entra join, and it isn't on Microsoft's list of editions for domain join."
  - "Run dsregcmd /status to see whether a device is Entra joined, domain joined or hybrid joined."
  - "A domain join that can't find a domain controller is often a DNS problem. Check the client's DNS server."
faq:
  - q: "What is the difference between a domain join and a Microsoft Entra join?"
    a: "A domain join connects the PC to your on-premises Active Directory. A Microsoft Entra join connects it to your organization's cloud directory, where you sign in with a Microsoft Entra account. Your IT department decides which one you need."
  - q: "Can Windows 11 Home join a domain or Entra ID?"
    a: "Not to Entra ID: Microsoft says this isn't available on Windows Home. For an Active Directory domain, Microsoft's list of supported editions names Pro, Enterprise and Education types, not Home. Upgrade to Pro first."
  - q: "Is adding a work account the same as joining?"
    a: "No. Adding a work or school account to apps registers the device with your organization. Joining uses the separate join option and lets you sign in to Windows with that account."
---
You can join Windows 11 to a domain or Microsoft Entra ID in **Settings** > **Accounts** > **Access work or school** > **Connect**. Choose **Join this device to Microsoft Entra ID** for the cloud directory, or **Join this device to a local Active Directory domain** for on-premises Active Directory. You need an account from your organization, and an edition other than Windows 11 Home.

## Which join do you need?

| | Microsoft Entra join | Active Directory domain join |
| --- | --- | --- |
| Directory | Cloud (Microsoft Entra ID) | On-premises domain controllers |
| Sign-in | Microsoft Entra account | Domain account |
| Editions | All Windows 11 except Home | Pro, Enterprise, Education, Pro Education, Pro for Workstations |

Ask your IT department before you choose. Adding a work account inside an app is different: it registers the device but does not join it.

## Before you join

Sign in with an administrator account on the PC. Save your work, because a domain join needs a restart.

In general experience, the first sign-in with a domain or Entra account creates a new user profile. Files and app settings from your old account do not appear there automatically. Back up your data, keep a local administrator account that works, and make sure you have the BitLocker recovery key. See [where to find your BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/).

## Join Microsoft Entra ID

1. Open **Settings** and select **Accounts**.
2. Select **Access work or school**, then **Connect**.
3. Under **Alternate actions**, select **Join this device to Microsoft Entra ID**. Some Microsoft instructions still show the old name, **Join this device to Azure Active Directory**.
4. Enter your work or school email address and sign in. Approve the second factor if asked.
5. Check that the organization shown is yours, select **Join**, then **Done**.

If your organization has automatic enrollment, the PC is also enrolled in device management, such as Intune. On a new PC, you can do the join during first setup by signing in with your work account.

If the name Azure AD confuses you, read [Azure AD vs Microsoft Entra ID](https://www.m365.fm/community/u/mirko-p/blog/azure-ad-vs-microsoft-entra-id-name-change-explained/).

## Join an Active Directory domain

Before you start, you need local administrator rights on the PC, domain credentials that may join computers, and a clock that is in sync with the domain.

1. Open **Settings**, select **Accounts**, then **Access work or school**.
2. Select **Connect**.
3. Select **Join this device to a local Active Directory domain**.
4. Enter the domain name, such as `contoso.com`, and select **Next**.
5. Enter the account credentials and select **OK**.
6. Restart the PC.

### PowerShell

In Windows PowerShell run as administrator, replace the domain name and account with yours:

```
Add-Computer -DomainName contoso.com -Credential contoso\admin -Restart
```

You are prompted for the password, and the PC restarts to apply the change. You can also use `netdom` in a command prompt run as administrator:

```
netdom join %COMPUTERNAME% /domain:contoso.com /userd:admin /passwordd:*
```

Restart the PC afterwards. If the `netdom` command is not found, use the PowerShell command instead.

## Check the result

Open a command prompt and run `dsregcmd /status`. Look at the device state.

| AzureAdJoined | DomainJoined | Meaning |
| --- | --- | --- |
| YES | NO | Microsoft Entra joined |
| NO | YES | Domain joined |
| YES | YES | Microsoft Entra hybrid joined |

After an Entra join, **Access work or school** also shows that the PC is connected to your organization.

## Troubleshoot a failed join

- **The domain controller could not be contacted.** Check that the PC's DNS server is the one that knows your domain. Use the full DNS name, such as `contoso.com`, not the short name.
- **Test the discovery.** Run `nltest /dsgetdc:contoso.com`. A successful reply names a domain controller and ends with "The command completed successfully".
- **Error 0x0000232A.** Microsoft describes it as a failed DNS name resolution. Check the DNS settings on the client.
- **You need more detail.** The join log is `%windir%\debug\Netsetup.log`.
- **The join option is missing.** Check the edition. See [Windows 11 Home vs Pro](https://www.m365.fm/community/u/mirko-p/blog/windows-11-home-vs-pro-differences/).
- **Your work password is rejected.** Contact your administrator or help desk. Microsoft support can't reset work or school passwords.

## Common mistakes

- Adding an account in an app sign-in prompt and assuming that the PC is now joined.
- Entering a personal Microsoft account where a work account is needed.

## Sources

- [Join your work device to your work or school network (Microsoft Support)](https://support.microsoft.com/en-us/accounts-billing/work-school/join-your-work-device-to-your-work-or-school-network)
- [Join a computer to a domain (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/join-computer-to-domain)
- [Microsoft Entra joined devices (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/devices/concept-directory-join)
- [MDM enrollment of Windows devices (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/client-management/mdm-enrollment-of-windows-devices)
- [Troubleshoot devices by using dsregcmd (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/devices/troubleshoot-device-dsregcmd)
