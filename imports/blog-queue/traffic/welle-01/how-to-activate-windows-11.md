---
title: "How to Activate Windows 11 (Product Key or Digital License)"
summary: "Activate Windows 11 the official way with a product key or digital license, reactivate after a hardware change and fix common activation errors."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Go to Settings, System, Activation to check the status and enter a 25-character key with Change product key."
  - "A digital license activates Windows without a key once the PC is online."
  - "The Windows edition must match the license, so a Home license does not activate Pro."
  - "Link your Microsoft account before a hardware change to make reactivation easier."
  - "Use only official licenses. Activator tools are not a legal way to activate."
faq:
  - q: "How do I activate Windows 11 with a product key?"
    a: "Open Settings, System, Activation, select Change next to Change product key, enter the 25 characters and select Next. The PC needs an internet connection for online activation."
  - q: "Why is Windows not activated after a new motherboard?"
    a: "Major hardware changes can deactivate Windows. Run the Activation troubleshooter and choose that you changed hardware, using the Microsoft account linked to your license."
  - q: "Can I upgrade Home to Pro by entering a key?"
    a: "Yes. On an activated Windows 11 Home PC, enter a Pro product key under Change product key, or buy the upgrade through the Microsoft Store."
---
To activate Windows 11, open **Start** > **Settings** > **System** > **Activation**, select **Change** next to **Change product key**, enter your 25-character key and select **Next**. If your PC has a **digital license**, no key is needed: connect to the internet and check the status on the same page.

## Check the activation status

Open **Settings** > **System** > **Activation**. You will see one of these states:

| Status | Meaning |
|---|---|
| Activated | No action needed |
| Activated with a digital license | No key needed |
| Activated with a digital license linked to your Microsoft account | No key needed, and easier to reactivate after hardware changes |
| Not activated | Follow the steps below |

## Activate with a product key

1. Connect to the internet.
2. Go to **Settings** > **System** > **Activation**.
3. Select **Change** next to **Change product key**.
4. Enter the key and select **Next**.

Prebuilt PCs, boxed copies and most retail purchases use a key. If you don't know where yours is, see [how to find your Windows 11 product key](https://www.m365.fm/community/u/mirko-p/blog/how-to-find-windows-11-product-key/).

## Activate with a digital license

Free upgrades and Microsoft Store purchases usually use a digital license. When you reinstall the same edition, select **I don't have a product key** during setup. Windows activates after you go online. If you use a linked Microsoft account, sign in with it.

## Link your Microsoft account

Do this while Windows is still activated.

1. Sign in as an administrator.
2. Open **Settings** > **System** > **Activation**.
3. Select **Add an account**, enter your Microsoft account and select **Sign in**.

This also works if you use a local administrator account in Windows. The status should then say that the digital license is linked to your Microsoft account.

## Reactivate after a hardware change

A new motherboard can deactivate Windows.

1. Make sure the PC is online.
2. Go to **Settings** > **System** > **Activation** and select **Troubleshoot**.
3. Select **I changed hardware on this device recently**, then **Next**.
4. Sign in with the linked Microsoft account.
5. Select **This is the device I'm using right now** and select **Activate**.

The troubleshooter appears only when Windows isn't activated. The edition must be the same as before. Without a linked account, try your product key with **Change product key**.

## Common activation errors

| Error code | Likely reason and next step |
|---|---|
| 0xC004F213 | No key found or hardware changed. Enter your key or use the troubleshooter |
| 0x803F7001 | No valid license found. Enter a key or buy a license |
| 0xC004F00F, 0xC004F034 | Edition or version mismatch. Use a key for your edition |
| 0xC004C003 | Key used on several devices. Contact the seller or PC maker |
| 0xC004C008 | Key already used on another device. Buy a separate key for this PC |
| 0x80072F8F | Check date, time and network connection |
| 0xC004C012 to 0xC004C014 | Activation server unavailable. Wait and check again later |

For other codes, run the troubleshooter first. If the code changes, look up the new one.

## If you have no license

Select **Go to Store** on the Activation page to buy a digital license. To move from Home to Pro, expand **Upgrade your edition of Windows** and select **Open Store**, or enter a Pro key. Microsoft says to have Home activated before a manual upgrade.

Work and school PCs often use volume licensing. Ask your IT team instead of entering your own key.

## If activation still fails

1. Run `winver` and open the Activation page to confirm your edition.
2. Make sure the date, time and internet connection are correct.
3. Run the Activation troubleshooter again after a restart.
4. Check whether the code changed, and look it up on Microsoft's error page.
5. Contact the seller, the PC maker or Microsoft support with your proof of purchase.

## Reinstalling Windows

Get the installation files from Microsoft, for example with the [official Windows 11 ISO download](https://www.m365.fm/community/u/mirko-p/blog/windows-11-iso-download/) or a [bootable USB drive](https://www.m365.fm/community/u/mirko-p/blog/windows-11-bootable-usb/). If you are still on Windows 10, start with [how to upgrade to Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-upgrade-to-windows-11/). Back up your files and BitLocker recovery key before you reinstall.

## Common mistakes

- Using activator tools or scripts from the internet. They are not a license, and Microsoft [has seen malware distributed with them](https://www.microsoft.com/en-us/wdsi/threats/malware-encyclopedia-description?Name=HackTool%3AWin32%2FAutoKMS).
- Installing a different edition from the one you paid for.
- Sharing one retail key across several PCs.

## Sources

- [Activate Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/activation/activate-windows)
- [Reactivating Windows after a hardware change (Microsoft Support)](https://support.microsoft.com/en-us/windows/activation/reactivating-windows-after-a-hardware-change)
- [Get help with Windows activation errors (Microsoft Support)](https://support.microsoft.com/en-us/windows/activation/get-help-with-windows-activation-errors)
- [Upgrade Windows Home to Windows Pro (Microsoft Support)](https://support.microsoft.com/en-us/windows/deployment/install-upgrade/upgrade-windows-home-to-windows-pro)
