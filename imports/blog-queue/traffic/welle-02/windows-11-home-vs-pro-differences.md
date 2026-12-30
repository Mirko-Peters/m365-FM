---
title: "Windows 11 Home vs Pro: The Differences That Matter"
summary: "Windows 11 Home vs Pro compared: Remote Desktop, BitLocker, Hyper-V, Sandbox, domain and Entra join, how to check your edition and upgrade to Pro."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, bitlocker]
keypoints:
  - "Windows 11 Pro adds Remote Desktop hosting, Hyper-V, Windows Sandbox, BitLocker and business sign-in options that Home lacks."
  - "Home can connect to other PCs with Remote Desktop, but it can't accept incoming connections."
  - "Device encryption is available on all Windows editions, including Home, if the hardware qualifies."
  - "Home can't do a Microsoft Entra join."
  - "Check your edition under Settings, System, Activation, where you can also upgrade from Home to Pro."
faq:
  - q: "Is Windows 11 Pro worth it over Home?"
    a: "It depends on what you need. Choose Pro if you want to host Remote Desktop, run Hyper-V or Windows Sandbox, use BitLocker, or join a domain or Microsoft Entra ID. If you need none of these, Home covers normal use."
  - q: "Does Windows 11 Home have BitLocker?"
    a: "No. Microsoft says BitLocker Drive Encryption isn't available on Windows Home. Home can use device encryption instead, a simpler version that encrypts the Windows drive and fixed drives on qualifying hardware."
  - q: "Can I upgrade from Windows 11 Home to Pro?"
    a: "Yes. Go to Settings, System, Activation. Enter a Windows 11 Pro product key, or buy the upgrade through the Microsoft Store. Microsoft recommends activating Home first."
---
The main difference between Windows 11 Home and Pro is that **Pro adds tools for work and advanced use**: hosting **Remote Desktop**, **Hyper-V**, **Windows Sandbox**, **BitLocker**, and joining an Active Directory domain or Microsoft Entra ID. Home suits everyday personal use. To see which one you have, open **Settings** > **System** > **Activation**.

## Comparison table

| Feature | Windows 11 Home | Windows 11 Pro |
| --- | --- | --- |
| Accept Remote Desktop connections | No | Yes |
| Connect to other PCs with Remote Desktop | Yes | Yes |
| Hyper-V | No | Yes |
| Windows Sandbox | No | Yes |
| Device encryption (on qualifying hardware) | Yes | Yes |
| BitLocker Drive Encryption (manual control) | No | Yes |
| Microsoft Entra join | No | Yes |
| Active Directory domain join | Not on Microsoft's supported list | Yes |
| Local Group Policy Editor | No | Yes (general experience) |

The table covers the features discussed below. It is not a full list of everything in either edition.

## Remote Desktop

A Home PC can be the device you connect **from**. It can't be the device you connect **to**. If you want to reach your home PC from a laptop, that PC needs Pro or higher. Our guide on [how to enable Remote Desktop](https://www.m365.fm/community/u/mirko-p/blog/enable-remote-desktop-windows-11/) shows the setup.

## Encryption: BitLocker and device encryption

Device encryption and BitLocker Drive Encryption are not the same. Device encryption is available on all Windows editions when the hardware meets the requirements. It uses BitLocker technology and can turn itself on when you set up the PC with a Microsoft, work or school account. BitLocker Drive Encryption, where you choose drives and unlock options yourself, needs Pro, Enterprise or Education. Microsoft says it isn't available on Home.

So a Home laptop can still be encrypted. Before you change editions, reinstall or reset an encrypted PC, find the recovery key. See [where to find the BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/).

## Virtual machines and Sandbox

**Hyper-V** runs full virtual machines. It needs Pro or Enterprise, plus suitable hardware. The steps are in [how to install Hyper-V](https://www.m365.fm/community/u/mirko-p/blog/how-to-install-hyper-v-windows-11/).

**Windows Sandbox** gives you a temporary, isolated desktop for trying files or programs. Microsoft says it [isn't supported on Home](https://learn.microsoft.com/en-us/windows/security/application-security/application-isolation/windows-sandbox/). It also needs virtualization enabled in BIOS and at least 4 GB of RAM.

## Work and school features

Microsoft [excludes Home editions](https://learn.microsoft.com/en-us/entra/identity/devices/concept-directory-join) from **Microsoft Entra join**, the cloud sign-in many organizations use. For a classic **domain join**, Microsoft's [prerequisites](https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/join-computer-to-domain) list Pro, Enterprise and related editions, not Home.

The **Local Group Policy Editor** (`gpedit.msc`) is also missing on Home, according to Microsoft Support.

## What Pro does not include

Pro is not the top edition. Some features need Enterprise or Education, for example **Credential Guard** and **BitLocker advanced management** in Microsoft's licensing table. If your company requires one of these, Pro alone is not enough.

## Which one should you choose?

Choose **Home** if you use the PC for web, email, Office apps, games and media, and nobody needs to manage it centrally.

Choose **Pro** if at least one of these is true:

- You need to connect **to** this PC with Remote Desktop.
- You run virtual machines or want Windows Sandbox.
- Your employer or school needs the PC joined to a domain or Entra ID.
- You want to manage encryption with BitLocker.

When you buy a new PC, check the edition in the specification before you order.

## How to upgrade from Home to Pro

First check the **Activation state** on the Activation page. Microsoft's manual steps apply when Home is activated, so activate it first if it isn't. Sign in as an administrator.

**Back up first.** In general experience, this edition upgrade keeps your files and apps, but Microsoft's upgrade page does not promise it. Save your important data and your BitLocker recovery key, and close open work, because the PC restarts.

**With a Pro product key:**

1. Open **Settings** > **System** > **Activation**.
2. Next to **Change product key**, select **Change**.
3. Enter the 25-character Windows 11 Pro key and select **Next**.

**Without a key:**

1. On the same page, expand **Upgrade your edition of Windows**.
2. Next to the upgrade option, select **Open Store**.
3. Buy Windows 11 Pro with your Microsoft account.
4. Install the upgrade when prompted and restart.

## Upgrade and feature problems

- **Upgrade your edition of Windows is missing.** You may already have Pro, or the upgrade may not be available for this PC.
- **A feature is still missing on Pro.** Check the hardware. Hyper-V and Sandbox need virtualization turned on in BIOS or UEFI.
- **The PC belongs to your company.** Ask IT before you change the edition.

## Common mistakes

- Buying Pro for speed. The differences in this comparison are features, not performance.
- Using unofficial keys or activation tools. Buy from Microsoft or an authorized seller.

## Sources

- [Upgrade Windows Home to Windows Pro (Microsoft Support)](https://support.microsoft.com/en-us/windows/deployment/install-upgrade/upgrade-windows-home-to-windows-pro)
- [Allow access to your PC with Remote Desktop (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/remote/remote-desktop-services/remotepc/remote-desktop-allow-access)
- [Device encryption in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/security/encryption/device-encryption-in-windows)
- [System configuration tools in Windows (Microsoft Support)](https://support.microsoft.com/en-au/windows/system-configuration-tools-in-windows-f8a49657-b038-43b8-82d3-28bea0c5666b)
- [Windows security features licensing and edition requirements (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/security/licensing-and-edition-requirements)
