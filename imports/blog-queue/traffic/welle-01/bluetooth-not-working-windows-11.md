---
title: "Bluetooth Not Working in Windows 11: Fixes in Order"
summary: "Bluetooth not working in Windows 11? Toggle it, re-pair the device, run the troubleshooter, then update or reinstall the Bluetooth driver."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Turn Bluetooth off, wait a moment and turn it on again, and check that airplane mode is off."
  - "Remove the device under Bluetooth & devices and pair it again if it connects badly or not at all."
  - "Run the Bluetooth troubleshooter under Settings, System, Troubleshoot, Other troubleshooters."
  - "Update the adapter driver in Device Manager, or get it from the PC maker's website."
  - "Uninstalling the adapter and restarting is the last step, so Windows can load the driver again."
faq:
  - q: "Why did Bluetooth stop working in Windows 11?"
    a: "The usual causes are Bluetooth turned off, airplane mode turned on, a device that is off or out of range, a broken pairing, or a driver problem. Check them in that order. A driver problem is more likely if Bluetooth stopped right after an update."
  - q: "How do I reset Bluetooth in Windows 11?"
    a: "Turn Bluetooth off and on, remove the paired device and pair it again. If that does not help, open Device Manager, uninstall the Bluetooth adapter, shut down the PC and start it again. Windows then tries to install the driver again."
  - q: "Why is Bluetooth missing from Settings?"
    a: "Windows may not see a working adapter. Look for a Bluetooth category in Device Manager. Check the PC specifications, any physical wireless switch and the driver from the PC maker."
---
If Bluetooth is not working in Windows 11, turn **Bluetooth** off and on under **Settings** > **Bluetooth & devices**, check that **Airplane mode** is off, then remove the device and pair it again. If that fails, run **Settings** > **System** > **Troubleshoot** > **Other troubleshooters** > **Bluetooth** > **Run**, and then update the driver.

Start with the quick, safe steps. The later steps change drivers. All of them apply to Windows 11 Home and Pro.

## 1. Check the basics

- Make sure the PC has Bluetooth at all. The product specifications tell you.
- Turn on Bluetooth in quick settings or under **Bluetooth & devices**. See [how to turn on Bluetooth in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-turn-on-bluetooth-windows-11/) if you can't find the switch.
- On a laptop, check for a physical Bluetooth or wireless switch.
- Turn off **Airplane mode**.

## 2. Check the device

- Make sure it is switched on and charged.
- Move it closer to the PC.
- Turn the device off and on again.
- Keep it away from USB 3.0 ports. They can interfere with the wireless signal.

Test the device with a phone if you can. If it fails there too, the PC is not the problem.

## 3. Toggle Bluetooth and pair again

1. Turn **Bluetooth** off, wait a few seconds and turn it on.
2. Go to **Settings** > **Bluetooth & devices** > **Devices**.
3. Next to the problem device, select **More options**, then **Remove device** and **Yes**.
4. Put the device in pairing mode.
5. Select **Add device** > **Bluetooth** and pick the device.

If the device does not appear, set **Bluetooth devices discovery** to **Advanced** under **Device settings** on the **Devices** page.

## 4. Run the troubleshooter

1. Open **Start** > **Settings** > **System** > **Troubleshoot**.
2. Select **Other troubleshooters**.
3. Next to **Bluetooth**, select **Run**.

Microsoft also offers a Bluetooth troubleshooter in the **Get Help** app.

## 5. Update the driver

1. Right-click **Start** and open **Device Manager**.
2. Expand **Bluetooth**.
3. Right-click the adapter and select **Update driver**.
4. Choose to search automatically for an updated driver.
5. Restart if Windows asks.

If Windows finds nothing, download the driver from the website of your PC maker. Run the installer file. If you only get separate driver files, use **Browse my computer for drivers**.

## 6. Reinstall the adapter

This removes the adapter from Windows. Download the driver from your PC maker first, so you have it if Windows cannot restore it. If you use a Bluetooth keyboard or mouse, have a wired or built-in one ready. This is general advice, because Bluetooth stops working until the driver is installed again.

1. In **Device Manager**, right-click the Bluetooth adapter.
2. Select **Uninstall device**, then **Uninstall**.
3. Select **Start** > **Power** > **Shut down**.
4. Wait a few seconds and turn the PC on.

Windows should install the driver again. If it does not, select **Action** > **Scan for hardware changes** in Device Manager.

## If only audio or calls fail

A headset can pair correctly and still not be the device Windows uses. Go to **Settings** > **System** > **Sound** and check both the output and the input. Then test again. If only one program has the problem, restart that program after the headset connects.

## Symptoms and where to start

| Symptom | Start with |
|---|---|
| No Bluetooth switch anywhere | Steps 1, 5 and 6 |
| One device will not connect | Steps 2 and 3 |
| No device can be found | Steps 3 and 4 |
| Stopped after an update | Steps 4 and 5 |
| Connected headset is silent | Sound output settings |

For a silent headset, open the output list from the taskbar speaker icon and pick the headset. For calls, also check the device choice in the meeting app, as described in our [Teams audio checklist](https://www.m365.fm/community/u/mirko-p/blog/fix-teams-audio-problems-and-best-audio-settings/).

## Common mistakes

- Reinstalling drivers before checking the battery and pairing mode.
- Removing the adapter without a wired or built-in keyboard and mouse.
- Downloading drivers from unknown driver sites. Use the PC or adapter maker.
- Testing only one device. Try a second one to see where the fault is.

## Sources

- [Fix Bluetooth problems in Windows (Microsoft Support)](https://support.microsoft.com/windows/723e092f-03fa-858b-5c80-131ec3fba75c)
- [Pair a Bluetooth device in Windows (Microsoft Support)](https://support.microsoft.com/windows/2be7b51f-6ae9-b757-a3b9-95ee40c3e242)
