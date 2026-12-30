---
title: "How to Find Your Windows 11 Product Key"
summary: "Where to find your Windows 11 product key: email, box, account order history or PC label. Plus what a digital license means and how to check it."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Where the 25-character key is depends on how you got Windows: preinstalled, retail box, download or volume license."
  - "Many PCs use a digital license and need no key at all."
  - "Check Settings, System, Activation to see whether Windows is activated and how."
  - "Windows usually shows only the last five characters of an installed key."
  - "Buy keys only from Microsoft or authorized retailers, and never post a full key."
faq:
  - q: "Do I need my product key to reinstall Windows 11?"
    a: "Not if the PC has a digital license. Reinstall the same edition, choose the option that you don't have a product key, and Windows activates after it goes online."
  - q: "Where is the key on a new laptop?"
    a: "The key is normally preinstalled on the PC. It may also be on the box or on a Certificate of Authenticity label. Ask the PC maker if you can't find it."
  - q: "Can Microsoft look up my key?"
    a: "Microsoft keeps key records only for purchases from its own online store, which you can check in the order history of your Microsoft account."
---
To find your Windows 11 product key, look in your purchase email, in the retail box, in your Microsoft account **Order history** or on the PC's label. The right place depends on how you got Windows. Many PCs have a **digital license** and need no key. Check under **Settings** > **System** > **Activation**.

## Check for a digital license first

1. Open **Start** > **Settings** > **System** > **Activation**.
2. Read the activation state.

If it says Windows is activated with a digital license, you don't need a key for a reinstall of the same edition. This is typical after a free upgrade or a Store purchase. For details, see [how to activate Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-activate-windows-11/).

## Where to look, by purchase type

| How you got Windows | Where the key or license is |
|---|---|
| New PC with Windows | Preinstalled; also possible on the box or Certificate of Authenticity label |
| Retail box | Label or card inside the box |
| Download from a retailer | Confirmation email or the retailer's digital locker |
| Download from a Microsoft website | Confirmation email, or **Order history** in your Microsoft account |
| Free upgrade from an older Windows | Digital license, no key |
| Pro upgrade in Microsoft Store | Digital license tied to your Microsoft account |
| Volume Licensing or MSDN | Web portal of your program |

A product key has 25 characters, usually written in five groups of five.

## See the last five characters of the installed key

This helps you find out which of several keys is installed. Open Command Prompt and run:

```
slmgr /dli
```

A window shows license information with a partial product key. You can't rebuild the full key from it.

## Read the key stored in the PC firmware

Microsoft says most PCs sold with Windows 8 or later have a key stored in the firmware. To read it, open PowerShell as administrator and run:

```
(Get-CimInstance -query 'select * from SoftwareLicensingService').OA3xOriginalProductKey
```

If nothing appears, the PC has no key in the firmware. That is normal on self-built PCs. The command shows the full key, so don't share a screenshot of it. In general experience, the key belongs to the edition the PC shipped with, which may differ from the edition installed now.

## If you lost the key

1. Search your email for the order confirmation.
2. Check the order history in your Microsoft account if you bought from Microsoft.
3. Contact the retailer that sold the license.
4. For a preinstalled system, contact the PC maker.
5. At work or school, ask IT. Volume keys are not yours to reuse.

If none of these work and Windows isn't activated, you can buy a license under **Settings** > **System** > **Activation** with **Go to Store**.

## Which key do you need?

- **Reinstalling the same PC:** usually none, if the PC has a digital license or a key in firmware.
- **Moving a license to another PC:** this depends on your license terms. As a general rule, a preinstalled license stays with the PC it came on. Check the terms or ask the seller before you rely on a transfer.
- **Upgrading Home to Pro:** you need a Pro key or a purchase in the Microsoft Store. A Home key does not work for this.
- **Several PCs:** each needs its own license unless your organization has volume licensing.

## Before you reinstall or change hardware

Link your Microsoft account to the license on the **Activation** page. Then you don't depend on finding a key after a [factory reset](https://www.m365.fm/community/u/mirko-p/blog/how-to-factory-reset-windows-11/) or a repair. When you reinstall from a [bootable USB drive](https://www.m365.fm/community/u/mirko-p/blog/windows-11-bootable-usb/), install the same edition that your license covers.

## Protect your key

- Don't post a full key or a photo of the label.
- Store the purchase email where you can find it.
- Don't run unknown "key finder" or activator programs. Microsoft [warns that activation cracks can come with malware](https://www.microsoft.com/en-us/wdsi/threats/malware-encyclopedia-description?Name=HackTool%3AWin32%2FAutoKMS), and activators are not a legal license.
- Be careful with very cheap keys from unknown sellers. Microsoft offers guidance on how to tell whether software is genuine.

## Sources

- [Find your Windows product key (Microsoft Support)](https://support.microsoft.com/en-us/windows/activation/find-your-windows-product-key)
- [Activate Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/activation/activate-windows)
- [Slmgr.vbs options (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/get-started/activation-slmgr-vbs-options)
- [Firmware-embedded activation key, in the FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/education/windows/change-home-to-edu)
- [Validate the OEM activation key (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/windows-client/licensing-and-activation/validate-oem-activation-key)
