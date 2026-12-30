---
title: "No Sound in Windows 11? How to Fix Audio Step by Step"
summary: "No sound in Windows 11: pick the right output, check volume and mute, run the audio troubleshooter and fix or roll back the audio driver."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Select the speaker icon on the taskbar, open the output list and choose the device you want to hear."
  - "Check mute, volume, cables and the volume mixer before you touch drivers."
  - "Turn off audio enhancements and run the audio troubleshooter."
  - "Restart the Windows Audio services, then update, roll back or reinstall the sound driver."
  - "If sound stopped after a driver update, Roll Back Driver is the fastest fix."
faq:
  - q: "Why is there no sound on my Windows 11 PC?"
    a: "Often Windows is playing to a different device, such as a monitor or a headset. Other causes are mute, a low volume in the mixer, a disabled device or a faulty driver. Check the output device first."
  - q: "How do I restart the audio service in Windows 11?"
    a: "Open the Services app and restart Windows Audio and Windows Audio Endpoint Builder. You can also restart the whole PC, which restarts all services."
  - q: "What do I do if sound stopped after an update?"
    a: "Open Device Manager, expand Sound, video and game controllers, open the properties of your audio device and select Roll Back Driver on the Driver tab. If the button is grayed out, reinstall the driver."
---
To fix no sound in Windows 11, select the **speaker icon** on the taskbar, open the output list next to the volume slider and choose your speakers or headphones. Check that nothing is muted. If there is still no sound, run **Settings** > **System** > **Troubleshoot** > **Other troubleshooters** > **Audio** > **Run**.

Follow the steps in order and test the sound after each one. They work in Windows 11 Home and Pro.

## 1. Pick the right output device

Windows may be sending sound to a monitor, a dock or a Bluetooth headset.

1. Select the speaker icon on the taskbar.
2. Select the arrow next to the volume slider.
3. Choose the device you want.

You can also set it under **Start** > **Settings** > **System** > **Sound**, in the **Output** list.

## 2. Check volume and hardware

- Turn the volume up and check mute on the PC, speakers and headset.
- Check that cables are firmly in the correct jacks and the speakers have power.
- For USB audio devices, try another USB port.
- Unplug headphones if you want sound from the speakers.
- Select the speaker icon, then the arrow next to the volume slider. Open **More mixer settings** and check that no app is muted.

## 3. Turn off audio enhancements

1. Go to **Settings** > **System** > **Sound**.
2. Under **Output**, select your device.
3. Set **Audio enhancements** to **Off**.

## 4. Run the troubleshooter

Open **Settings** > **System** > **Troubleshoot** > **Other troubleshooters** and select **Run** next to **Audio**. You can also use the audio troubleshooter in the **Get Help** app.

## 5. Make sure the device is enabled

1. Go to **Settings** > **System** > **Sound** > **Advanced** > **More sound settings**.
2. On the **Playback** tab, select your device and choose **Properties**.
3. Check that **Device usage** is set to **Use this device (enable)**.

On the **Advanced** tab of the device properties, you can also try a different **Default Format**.

## 6. Restart the audio services

1. Search for **Services** and open the app.
2. Restart **Windows Audio**.
3. Restart **Windows Audio Endpoint Builder**.

Then restart the PC. Also install pending updates under **Settings** > **Windows Update**.

## 7. Fix the audio driver

Open **Device Manager** and expand **Sound, video and game controllers**. Try these in order.

| Situation | Action |
|---|---|
| Sound stopped after an update | **Properties** > **Driver** > **Roll Back Driver** |
| Driver may be outdated | **Update driver** > **Search automatically for drivers** |
| Update does not help | Uninstall the device and restart |
| Maker's driver keeps failing | Use a generic Windows driver |

Before you uninstall, download the sound driver from your PC maker. To uninstall, right-click the device, choose **Uninstall device**, select **Attempt to remove the driver for this device**, and restart.

For the generic driver, choose **Update driver** > **Browse my computer for drivers** > **Let me pick from a list of available drivers**. Pick the generic audio device. You may lose extra features from the maker's software.

A last resort is a restore point from before the problem. See [how to use System Restore in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-system-restore-windows-11/). It can remove recently installed apps and drivers, so read the warning first.

## Sound problems in one app only

If other apps play sound, check the app's own audio settings. In Teams, pick the speaker in the device settings. Our [Teams audio checklist](https://www.m365.fm/community/u/mirko-p/blog/fix-teams-audio-problems-and-best-audio-settings/) covers that.

If you see a message about the audio renderer, follow [audio renderer error in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/audio-renderer-error-windows-11/).

## Test as you go

After each change, play a short sound, for example by moving the volume slider. If sound returns, stop there. Changing several things at once makes it hard to know what helped, and you may undo a setting you wanted to keep.

If neither speakers nor headphones work after all steps, test them on another device. This tells you whether the problem is the PC or the hardware.

## Common mistakes

- Reinstalling drivers while Windows is only playing to another device.
- Forgetting the volume mixer, where one app can be muted alone.
- Downloading "driver updater" tools from unknown sites.

## Sources

- [Fix sound or audio problems in Windows (Microsoft Support)](https://support.microsoft.com/en-us/help/4520288)
- [Fix microphone problems (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/drivers/fix-microphone-problems)
