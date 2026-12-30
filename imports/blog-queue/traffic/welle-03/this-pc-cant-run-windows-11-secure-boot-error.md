---
title: "This PC Can't Run Windows 11: Fix the Secure Boot Error"
summary: "This PC can't run Windows 11 because of Secure Boot? Check BIOS mode in msinfo32, switch to UEFI, enable Secure Boot and TPM 2.0 the official way."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, bitlocker]
keypoints:
  - "Windows 11 needs UEFI firmware that is Secure Boot capable, plus TPM 2.0 and supported hardware."
  - "Run msinfo32 and check BIOS Mode and Secure Boot State before you change anything."
  - "A PC in Legacy or CSM mode may need its disk converted from MBR to GPT before switching to UEFI."
  - "Back up and have the BitLocker recovery key ready. Do not use tools that bypass the hardware checks."
faq:
  - q: "Does Secure Boot have to be on to upgrade to Windows 11?"
    a: "Microsoft's support page says the PC must be Secure Boot capable with UEFI enabled. Turning Secure Boot on is optional for the upgrade, but recommended for security."
  - q: "How do I check whether Secure Boot is enabled?"
    a: "Select Start, type msinfo32 and press Enter. Check Secure Boot State. On means enabled. BIOS Mode should read UEFI, not Legacy."
  - q: "What if my PC only supports Legacy BIOS?"
    a: "Then it does not meet the Windows 11 firmware requirement. Microsoft's requirements call for UEFI that is Secure Boot capable. Consider a supported PC."
---
If this PC can't run Windows 11 because of Secure Boot, run **msinfo32** and check **BIOS Mode** and **Secure Boot State**. If BIOS Mode is **UEFI**, in Windows 10 open **Settings** > **Update & Security** > **Recovery**, select **Restart now** under **Advanced startup** and enable **Secure Boot** in the UEFI settings. If it says **Legacy**, do not switch yet. Convert the disk first.

## What Windows 11 requires

| Item | Minimum |
|---|---|
| Processor | 1 GHz, 2 or more cores, compatible 64-bit |
| Memory | 4 GB |
| Storage | 64 GB or more |
| Firmware | UEFI, Secure Boot capable |
| TPM | Version 2.0 |
| Graphics | DirectX 12 or later, WDDM 2.0 driver |
| Display | 720p, 9 inches or larger, 8 bits per color channel |

An upgrade from Windows 10 also needs version 2004 or later with the September 14, 2021 security update or newer. Microsoft's support page says the PC must be Secure Boot capable with UEFI enabled. Turning Secure Boot itself on is optional but recommended.

## Step 1: Check the current state

In **msinfo32**, read two lines:

| Line | What it means |
|---|---|
| BIOS Mode: UEFI | The firmware mode is correct |
| BIOS Mode: Legacy | The PC starts in legacy (CSM) mode |
| Secure Boot State: On | Secure Boot is enabled |
| Secure Boot State: Off | Secure Boot is not active |
| Secure Boot State: Unsupported | Not available in the current setup, for example in Legacy mode |

Microsoft does not explain the values Off and Unsupported in detail. For a documented answer, open PowerShell as administrator and run `Confirm-SecureBootUEFI`. **True** means enabled. **False** means supported but disabled. A "not supported" message means that the PC has no Secure Boot or runs in Legacy mode.

Also check TPM: press **Windows key + R**, run `tpm.msc` and look for **Specification Version** 2.0. [How to check TPM 2.0](https://www.m365.fm/community/u/mirko-p/blog/how-to-check-tpm-2-0-windows-11/) has more.

## Step 2: Prepare

Back up your files. If the drive is encrypted, save the [BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/), because firmware changes can trigger a recovery prompt. Then [suspend BitLocker](https://learn.microsoft.com/en-us/troubleshoot/windows-client/windows-security/suspend-bitlocker-protection-non-microsoft-updates): open **Control Panel** > **System and Security** > **BitLocker Drive Encryption** and select **Suspend protection**. Select **Resume protection** there when everything works.

## Step 3: Convert the disk if the PC uses Legacy mode

Do not just switch a Legacy installation to UEFI. A disk with the older MBR layout will not start that way. Microsoft's **MBR2GPT** tool converts it. The conversion cannot be undone, so do not start without a backup, and first check with the PC maker that your model supports UEFI:

1. Make sure BitLocker protection is suspended (step 2).
2. Open Command Prompt as administrator.
3. Run `mbr2gpt /validate /allowFullOS`. This only checks.
4. If it passes, run `mbr2gpt /convert /allowFullOS`.
5. Restart into the firmware and set the boot mode to **UEFI**. Without this step the PC will not start.

The tool checks first and does not convert if a rule fails, for example more than three primary partitions or an extended partition. Add the `/disk:` option if the Windows disk is not detected as expected. After conversion, BitLocker protectors need to be deleted and recreated before protection works again. Our guide on [how to enable Secure Boot](https://www.m365.fm/community/u/mirko-p/blog/how-to-enable-secure-boot-windows-11/) covers the conversion and the firmware menus in more detail.

## Step 4: Turn on Secure Boot

1. In Windows 10, go to **Settings** > **Update & Security** > **Recovery**. In Windows 11, go to **Settings** > **System** > **Recovery**.
2. Next to **Advanced startup**, select **Restart now**.
3. Choose **Troubleshoot** > **Advanced options** > **UEFI Firmware Settings** > **Restart**.
4. Set the boot mode to UEFI and enable **Secure Boot**. Menu names differ by maker.
5. Save and exit.

Change only the settings your maker describes. Wrong firmware changes can stop the PC from starting. If that happens, go back into the firmware and undo your last change. In the same menus, TPM may appear as **Intel PTT**, **AMD fTPM** or **Security Device Support**.

## Step 5: Run the check again

Open Microsoft's [PC Health Check](https://support.microsoft.com/topic/f3bc0aeb-6884-41a1-ab57-88258df6812b) app and select **Check now**, then check **Windows Update**. Microsoft says eligibility in Windows Update can take up to 24 hours to refresh. The Windows 11 offer may not appear immediately.

## If it still says your PC can't run Windows 11

Secure Boot may not be the only block. Check the processor, TPM, memory and storage against the table. Update the BIOS from the PC maker. See [Can't upgrade to Windows 11](https://www.m365.fm/community/u/mirko-p/blog/cant-upgrade-to-windows-11-fix/) for other causes. If the hardware does not qualify, do not use bypass tools.

## Virtual machines

A Hyper-V VM must be Generation 2 with Secure Boot and a virtual TPM enabled. A Generation 1 VM can't be upgraded in place.

## Common mistakes

- Enabling Secure Boot while the disk is still MBR.
- Skipping the BitLocker key before firmware changes.
- Confusing "Secure Boot capable" with a failed processor check.

## Sources

- [Windows 11 and Secure Boot (Microsoft Support)](https://support.microsoft.com/windows/security/devicesecurity/windows-11-and-secure-boot)
- [Windows 11 requirements (Microsoft Learn)](https://learn.microsoft.com/windows/whats-new/windows-11-requirements)
- [MBR2GPT (Microsoft Learn)](https://learn.microsoft.com/windows/deployment/mbr-to-gpt)
- [Enable TPM 2.0 on your PC (Microsoft Support)](https://support.microsoft.com/windows/security/devicesecurity/enable-tpm-2-0-on-your-pc)
- [BitLocker known issues, with msinfo32 and Confirm-SecureBootUEFI checks (Microsoft Learn)](https://learn.microsoft.com/troubleshoot/windows-client/windows-security/enforcing-bitlocker-policies-by-using-intune-known-issues)
