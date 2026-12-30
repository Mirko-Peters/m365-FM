---
title: "Second Monitor Not Detected in Windows 11: Fixes"
summary: "Second monitor not detected in Windows 11? Use Win+P and Detect, check cable, port and dock, reset the graphics driver, then reinstall it."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Press Windows key + P and choose Extend, then select Detect under Settings, System, Display, Multiple displays."
  - "Remove docks and adapters and connect one monitor directly to find the faulty part."
  - "A splitter copies one signal and can't give you two separate screens."
  - "Windows key + Ctrl + Shift + B resets the graphics driver."
  - "Roll back or reinstall the display driver if the monitor worked before."
faq:
  - q: "Why is my second monitor not detected in Windows 11?"
    a: "Possible causes are the wrong display mode, a loose or faulty cable, the monitor set to another input, an adapter or dock problem, or the graphics driver. Test with one cable and no dock first."
  - q: "How do I force Windows 11 to detect a monitor?"
    a: "Open Settings, System, Display, expand Multiple displays and select Detect. Also press Windows key + P and choose Extend."
  - q: "How many monitors can my PC use?"
    a: "The number depends on the graphics adapter and the ports. Check the maker's specifications. A docking station or USB display adapter may add outputs, but a splitter only duplicates the picture."
---
If your second monitor is not detected in Windows 11, press **Windows key + P** and choose **Extend**. Then open **Settings** > **System** > **Display** > **Multiple displays** and select **Detect**. If nothing appears, check the cable, port and the input selected on the monitor, and connect it without a dock.

## 1. Set the display mode

**Windows key + P** shows four modes:

| Mode | What you see |
|---|---|
| **PC screen only** | Only the main screen |
| **Duplicate** | The same picture on both |
| **Extend** | One large desktop across both |
| **Second screen only** | Only the external screen |

Choose **Extend** for two separate work areas.

## 2. Use Detect and Identify

Under **Settings** > **System** > **Display** > **Multiple displays**, select **Detect**. When screens appear, **Identify** shows a number on each one. Drag the boxes to match the real positions and select **Apply**.

## 3. Check cable, port and monitor

- Make sure the monitor has power and is set to the correct input, such as HDMI or DisplayPort.
- Unplug both ends of the cable and plug them in again.
- Try another cable.
- Try another video port on the PC.
- Test the monitor on a second computer.

## 4. Remove docks and adapters

Disconnect all docks and adapters and plug one monitor directly into the PC. If it works now, the dock or adapter is the problem. Check for updates from its maker.

With two or more external screens, get one working first. Then check how many displays your graphics adapter supports. A splitter does not help, because it only copies the signal. If the PC has one video port, ask the maker about a docking station, or use a USB display adapter.

## 5. Update Windows and reset the graphics driver

1. Install updates under **Settings** > **Windows Update**.
2. Press **Windows key + Ctrl + Shift + B** to reset the graphics driver. The screen may flicker.
3. Restart the PC. If that fails, shut down fully and turn it on again.

## 6. Roll back or reinstall the driver

Write down these steps or keep them on your phone, because the screen may change.

**Roll back** if the monitor stopped working after a driver update:

1. Open **Device Manager** and expand **Display adapters**.
2. Right-click the adapter, select **Properties** and open **Driver**.
3. Select **Roll Back Driver**.

**Reinstall** if rollback is not available. Save your work and download the driver from the PC or graphics card maker first. In general experience, the screen can go black or change its resolution for a moment.

1. Right-click the adapter and select **Uninstall device**.
2. Select **Attempt to remove the driver for this device** and select **Uninstall**.
3. Restart.
4. Open **Device Manager** again, right-click the adapter, select **Update driver** and search automatically.

See [how to update drivers in Device Manager](https://www.m365.fm/community/u/mirko-p/blog/how-to-open-device-manager-update-drivers-windows-11/) for details.

## Laptop with a dock

These dock checks come from general experience. A dock is one more device that can fail. Connect the dock to power, then reconnect the monitors one at a time. If one port on the dock fails, try another. Check the dock maker's site for firmware and driver updates, and compare with a direct connection to the laptop. If the direct connection works every time, the dock or its cable is the part to replace.

## Wireless displays

For a wireless screen, open **Settings** > **System** > **Display** > **Multiple displays** and select **Connect**. You can also press **Windows key + K**. The screen or adapter must support wireless projection.

## After it works

You can arrange windows side by side with Snap layouts. The **Multiple displays** section also has options to remember window positions when you reconnect a monitor. If you present with two screens, you can show slides on one and notes on the other. For online meetings, see [how to share your screen in Teams](https://www.m365.fm/community/u/mirko-p/blog/how-to-share-your-screen-in-teams-options-and-fixes/), and pick the right screen before you share.

## Common mistakes

- Using a splitter to get two desktops.
- Reinstalling drivers before testing another cable.

## Sources

- [Troubleshoot external monitor connections in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/display-graphics/troubleshoot-external-monitor-connections-in-windows)
- [How to use multiple monitors in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/display-graphics/how-to-use-multiple-monitors-in-windows)
