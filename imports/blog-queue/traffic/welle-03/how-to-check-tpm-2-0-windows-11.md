---
title: "How to Check TPM 2.0 on Windows 11 (and Turn It On)"
summary: "Check TPM 2.0 on your PC with tpm.msc or Windows Security, read the specification version, and turn on the TPM in UEFI if it is off."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, bitlocker]
keypoints:
  - "Press Windows key + R, type tpm.msc and check that Specification Version shows 2.0."
  - "Windows Security, Device security, Security processor details shows the same information."
  - "If no compatible TPM is found, it may be turned off in UEFI firmware."
  - "Firmware names include Intel PTT and AMD fTPM."
  - "Back up your BitLocker recovery key before changing firmware settings, and never clear the TPM without a backup."
faq:
  - q: "How do I check if my PC has TPM 2.0?"
    a: "Press Windows key + R, type tpm.msc and select OK. Under TPM Manufacturer Information, look at Specification Version. It should be 2.0."
  - q: "What if tpm.msc says Compatible TPM cannot be found?"
    a: "The TPM may be disabled in the UEFI firmware. Check your PC maker's instructions and look for a setting such as Intel PTT or AMD fTPM."
  - q: "Is TPM 1.2 enough for Windows 11?"
    a: "No. Microsoft says a version lower than 2.0 does not meet the Windows 11 requirements."
---
Press **Windows key + R**, type **`tpm.msc`** and select **OK** to check TPM 2.0 on your PC. If the window says the TPM is ready to use, look at **Specification Version** under **TPM Manufacturer Information**. It should be **2.0**. If it says **Compatible TPM cannot be found**, the TPM may be turned off in your PC's firmware.

The TPM (Trusted Platform Module) is a security processor. Windows 11 requires version 2.0.

## Check with tpm.msc

Microsoft's article on how to [enable TPM 2.0](https://support.microsoft.com/windows/enable-tpm-2-0-on-your-pc-1fd5a332-360d-4f46-a1e7-ae6b0c90645c) gives this method:

1. Press **Windows key + R**.
2. Type `tpm.msc` and select **OK**.
3. Read the status message.
4. Check **Specification Version**.

## Check with Windows Security

1. Open **Windows Security** from Start.
2. Select **Device security**.
3. Select **Security processor details**.
4. Check the specification version.

If there is no security processor section, the TPM may be disabled. The details page also shows the manufacturer and status, as Microsoft explains in [Device security](https://support.microsoft.com/en-us/windows/device-security-in-the-windows-security-app-afa11526-de57-b1c5-599f-3a4c6a61c5e2).

## Check with PowerShell

```
Get-Tpm
```

The [Get-Tpm cmdlet](https://learn.microsoft.com/en-us/powershell/module/trustedplatformmodule/get-tpm?view=windowsserver2025-ps) returns values such as **TpmPresent** and **TpmReady**. Run it as administrator. It does not replace the specification version check, so use `tpm.msc` for the version.

## What the results mean

| Result | Meaning |
| --- | --- |
| Ready, version 2.0 | The TPM requirement is met |
| Version below 2.0 | Does not meet the Windows 11 requirement |
| Compatible TPM cannot be found | TPM off in firmware, or not present |

## Turn on the TPM in UEFI

**Before you start:** if drive encryption is on, back up your BitLocker recovery key. Microsoft's [BitLocker FAQ](https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/faq) lists firmware changes and turning off, disabling or clearing the TPM among the changes that can make BitLocker ask for the recovery key. Without the key, you cannot open the drive. Search Start for **BitLocker**, open **Manage BitLocker** and select **Back up your recovery key**. If you do not find it, for example on Windows 11 Home, check whether the key is saved in your Microsoft account (general experience). See [where to find your BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/). Make sure you can read the key on another device before you restart.

1. Save your work.
2. Go to **Settings** > **System** > **Recovery**.
3. Next to **Advanced startup**, select **Restart now**.
4. Choose **Troubleshoot** > **Advanced options** > **UEFI Firmware Settings** > **Restart**. The entry can also be called **UEFI Settings**.
5. Look in menus such as **Advanced**, **Security** or **Trusted Computing**.
6. Enable the TPM option, save and exit. Do not choose an option that clears the TPM.

Names differ by maker. Microsoft lists **Security Device**, **Security Device Support**, **TPM State**, **AMD fTPM switch**, **AMD PSP fTPM**, **Intel PTT** and **Intel Platform Trust Technology**. TPM may be turned off in the firmware. If you are unsure, follow your PC or board maker's support pages.

For other ways into the firmware, see [how to open the BIOS in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-open-bios-windows-11/). Windows 11 also has a Secure Boot requirement, covered in [how to enable Secure Boot](https://www.m365.fm/community/u/mirko-p/blog/how-to-enable-secure-boot-windows-11/).

## If it doesn't work

1. **No TPM option in firmware.** Check for a firmware update from the PC maker, and confirm that the model has a TPM. Have the BitLocker recovery key ready before a firmware update, and follow the maker's instructions.
2. **TPM errors in Windows Security.** Use the troubleshooting link on the Security processor page.
3. **Be careful with Clear TPM.** It resets the security processor to defaults. Microsoft warns you to back up your data first. Do not use it just to check the version, and do not use it on a work PC without IT.
4. **The PC still fails the upgrade.** Another requirement may be missing. See [can't upgrade to Windows 11](https://www.m365.fm/community/u/mirko-p/blog/cant-upgrade-to-windows-11-fix/).

## Check again after the change

When Windows has started again, run `tpm.msc` once more. The status should now say the TPM is ready, and **Specification Version** should read 2.0. If the message has not changed, restart into the firmware and check that the setting was saved.

If you turned on the TPM because of an upgrade, open **Windows Update** afterwards and check for updates again. The upgrade offer can take some time to appear.

## Work and school PCs

On a managed PC, do not change firmware settings or clear the TPM on your own. Drive encryption and sign-in features such as Windows Hello can depend on the TPM (general experience), and your organization may hold the recovery key. Send IT the result of `tpm.msc`, including the status message and the specification version.

## Common mistakes

- Reading the manufacturer version instead of the **Specification Version**.
- Assuming the PC has no TPM because Windows cannot see it.
- Changing several firmware settings at once.
- Skipping the recovery key backup.

## Sources

- [Enable TPM 2.0 on your PC](https://support.microsoft.com/windows/enable-tpm-2-0-on-your-pc-1fd5a332-360d-4f46-a1e7-ae6b0c90645c)
- [Device security in the Windows Security app](https://support.microsoft.com/en-us/windows/device-security-in-the-windows-security-app-afa11526-de57-b1c5-599f-3a4c6a61c5e2)
- [Back up your BitLocker recovery key](https://support.microsoft.com/en-us/windows/security/encryption/back-up-your-bitlocker-recovery-key)
- [BitLocker FAQ](https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/faq)
- [Get-Tpm](https://learn.microsoft.com/en-us/powershell/module/trustedplatformmodule/get-tpm?view=windowsserver2025-ps)
