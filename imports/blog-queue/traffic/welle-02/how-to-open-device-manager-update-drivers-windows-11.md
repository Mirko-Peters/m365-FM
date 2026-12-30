---
title: "Open Device Manager and Update Drivers in Windows 11"
summary: "Open Device Manager in Windows 11 with Windows key + X, then update, roll back or reinstall a driver, and read common error codes like 10, 28 and 43."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Press Windows key + X and select Device Manager, or type device manager in Start."
  - "Right-click a device and select Update driver to search automatically or browse for a downloaded driver."
  - "If a new driver causes trouble, use Roll Back Driver on the Driver tab."
  - "The Device status box in Properties shows error codes such as 10, 28 or 43."
faq:
  - q: "How do I open Device Manager in Windows 11?"
    a: "Press Windows key + X and select Device Manager. You can also select Start, type device manager and open the result."
  - q: "Where do optional driver updates appear?"
    a: "Open Settings, Windows Update, Advanced options, then Optional updates. If drivers are listed, select the ones you want and select Download and install. Microsoft says optional drivers are not installed automatically."
  - q: "What does Code 28 mean?"
    a: "It means the drivers for this device are not installed. Microsoft suggests uninstalling the device and then using Action, Scan for hardware changes, so that Windows installs the driver again. A driver from the device maker can also help."
---
Press **Windows key + X** and select **Device Manager** to open Device Manager in Windows 11. To update a driver, expand the device category, right-click the device and select **Update driver**. Then select **Search automatically for updated driver software**. In general, Microsoft recommends Windows Update for drivers.

## Open Device Manager

- Press **Windows key + X**, then select **Device Manager**.
- Or select **Start**, type **device manager** and select the result.

You need administrator permission to change drivers.

## Update a driver automatically

1. Expand the category, for example **Display adapters** or **Network adapters**.
2. Right-click the device and select **Update driver**.
3. Select **Search automatically for updated driver software**.
4. If nothing is found, select **Search for updated drivers on Windows update**.

## Check optional updates

Some drivers are offered only as optional updates.

1. Open **Settings**, then **Windows Update**, then **Advanced options**.
2. Under **Additional options**, select **Optional updates**.
3. Select the driver updates you need, then **Download and install**.
4. Restart the PC.

## Install a driver from the manufacturer

1. Download the driver from the official website of the PC or device maker. Match your Windows version and architecture, and extract the files if needed.
2. In Device Manager, right-click the device and select **Update driver**.
3. Select **Browse my computer for drivers**.
4. Choose the folder and select **Next**.

If Windows reports that the best drivers are already installed, you have nothing to change. Avoid driver sites other than the maker's own.

## Which source to use

| Source | Use it when |
|---|---|
| Windows Update | Normal case, and Microsoft's recommended way |
| Optional updates | A device needs a driver that was not installed automatically |
| Manufacturer website | Windows finds nothing suitable, or the maker offers a newer version that fixes your problem |

On laptops, look on the PC maker's website first. In general experience, its audio, touchpad and power drivers are adapted to the model.

Before you change an important driver, write down the current version. You find it on the **Driver** tab of the device's properties. Also create a restore point first, see [how to use System Restore](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-system-restore-windows-11/).

Change one driver at a time, restart, and test the device before you continue.

## Roll back a driver

Use this when a problem started right after a driver update.

1. Right-click the device and select **Properties**.
2. Open the **Driver** tab.
3. Select **Roll Back Driver**, pick a reason and select **Yes**.
4. Restart if asked.

If the button is grayed out, Windows has no earlier driver to return to (general experience). Install the older version from the maker's website instead.

## Reinstall a driver

1. Save your work and close all apps. For a network adapter, download its driver first, because you may be offline afterward.
2. Right-click the device, select **Uninstall device**, then **Uninstall**.
3. Restart. Windows tries to install the driver again.

Do not uninstall storage controllers, system devices or anything you cannot identify, because Windows may not start afterward. Printers may need to be added again.

## Read error codes

Open the device's **Properties** and look at **Device status**.

| Code | Meaning | First step |
|---|---|---|
| 1 | Not configured correctly | Update the driver |
| 10 | The device cannot start | Update the driver |
| 28 | Drivers are not installed | Uninstall, then **Action**, **Scan for hardware changes** |
| 43 | Windows stopped the device because it reported problems | Reinstall the driver or contact the maker |

## If it doesn't work

- **Windows finds no newer driver.** Look on the manufacturer's site.
- **The device is missing from the list.** Select **Action**, then **Scan for hardware changes**. Check the cables, and check whether the device is disabled in the [BIOS or UEFI settings](https://www.m365.fm/community/u/mirko-p/blog/how-to-open-bios-windows-11/).
- **The PC crashes after a driver install.** Start in [Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/) and roll the driver back, or use System Restore.
- **Sound has stopped working.** See the fixes for the [audio renderer error](https://www.m365.fm/community/u/mirko-p/blog/audio-renderer-error-windows-11/).

## Common mistakes

- **Updating every driver without a reason.** If the hardware works, leave it alone.
- **Installing a driver for a different model.** Check the exact model number first.
- **Changing storage, chipset or firmware items without a backup.** Create a restore point first and keep your [BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/) at hand.

## Sources

- [Microsoft Support: Open Device Manager](https://support.microsoft.com/en-us/windows/experience/open-device-manager)
- [Microsoft Support: Update drivers through Device Manager](https://support.microsoft.com/en-us/windows/hardware/drivers/update-drivers-through-device-manager-in-windows)
- [Microsoft Support: Error codes in Device Manager](https://support.microsoft.com/en-us/windows/hardware/drivers/error-codes-in-device-manager-in-windows)
- [Microsoft Support: Recommended and updated hardware drivers](https://support.microsoft.com/en-gb/windows/hardware/drivers/automatically-get-recommended-and-updated-hardware-drivers)
