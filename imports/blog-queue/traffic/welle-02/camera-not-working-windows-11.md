---
title: "Camera Not Working in Windows 11: Fix Your Webcam"
summary: "Camera not working in Windows 11? Check the shutter and privacy settings, test the Camera app, then fix the driver. Common error codes explained."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, teams]
keypoints:
  - "Look for a privacy slider, camera key or switch before you change any setting."
  - "Turn on Camera access, app access and desktop app access under Privacy & security, Camera."
  - "Test in the Windows Camera app. If it works there, the other app is the problem."
  - "Install updates, run the camera troubleshooter, then roll back or reinstall the driver."
  - "Error 0xA00F4244 means no camera is detected, and 0xA00F4243 means another app is using it."
faq:
  - q: "Why is my camera not working in Windows 11?"
    a: "Check for a closed privacy shutter, a camera key, blocked privacy settings, another app that uses the camera, or a driver problem. Test in the Camera app first to see whether Windows can use the camera at all."
  - q: "What does error 0xA00F4244 mean?"
    a: "Windows cannot find a camera. Check the cable of an external webcam and open Device Manager. Under Cameras, enable the device if it is disabled, or select Action and Scan for hardware changes."
  - q: "Can antivirus software block the camera?"
    a: "Yes. Security software can block camera access. Check its camera or privacy protection settings. If you turn protection off to test, turn it on again right away."
---
If your camera is not working in Windows 11, open any privacy slider on the device, then go to **Start** > **Settings** > **Privacy & security** > **Camera** and turn on **Camera access** and **Let apps access your camera**. Test it in the **Camera** app. If it still fails, run the camera troubleshooter and fix the driver.

## 1. Check the hardware

- Open the slider cover over the lens, if your device has one.
- Check for a camera key, an Fn key combination or a side switch.
- Plug an external webcam firmly into a USB port, or try another port.
- Test the webcam on a second computer.

## 2. Check privacy settings

1. Go to **Start** > **Settings** > **Privacy & security** > **Camera**.
2. Turn on **Camera access**. If it is grayed out, an administrator must enable it.
3. Turn on **Let apps access your camera**.
4. For programs that do not come from the Microsoft Store, turn on **Let desktop apps access your camera**.

## 3. Test in the Camera app

Select **Start** and open **Camera**. If you see a picture, Windows and the hardware work. Check the camera choice inside your meeting app or browser. For Teams, see our guide to [Teams audio and device settings](https://www.m365.fm/community/u/mirko-p/blog/fix-teams-audio-problems-and-best-audio-settings/).

Only one app may be able to use the camera. Right-click the taskbar, open **Task Manager** and end the app that holds it. Save your work in that app first.

## 4. Update and troubleshoot

1. Open **Settings** > **Windows Update** > **Check for updates**.
2. Look in **Advanced options** > **Optional updates** for camera drivers, and restart.
3. Go to **Settings** > **System** > **Troubleshoot** > **Other troubleshooters**.
4. Next to **Camera**, select **Run**.

On Windows 11 version 24H2 and later, you can also try **Basic camera**. Go to **Settings** > **Bluetooth & devices** > **Cameras**, select your camera, select **Edit** under **Advanced camera options** and turn it on. Windows Studio Effects don't work while it is on. If you suspect antivirus or firewall software, pause it briefly to test and switch it on again.

## 5. Fix the driver

Open **Device Manager**. The camera can be under **Cameras**, **Imaging devices** or **Sound, video and game controllers**. If you don't see it, select **Action** > **Scan for hardware changes**.

- **Roll back:** right-click the camera, open **Properties** > **Driver** and select **Roll Back Driver**. Restart.
- **Reinstall:** download the maker's driver first. Then select **Uninstall Device**, select the option to remove the driver, confirm, scan for hardware changes and restart.
- **Generic driver for USB webcams:** choose **Update driver** > **Browse my computer for drivers** > **Let me pick from a list** > **USB Video Device**. You need admin rights. Windows Hello face recognition may stop working with this driver.

Test in the Camera app after each change, so you know which one helped.

## Common error codes

| Code | Meaning | Try this |
|---|---|---|
| 0xA00F4244 | Camera not detected | Check connection, enable the device |
| 0xA00F4243 or 0xA00F4289 | Camera in use | Close the other app |
| 0x80070005 | Access denied | Check privacy settings |
| 0xA00F4292 | Blocked by policy | Ask your IT admin |
| 0xA00F4246 | Locked by security software | Check antivirus settings |
| 0x800705AA | Not enough resources | Close apps, restart |
| 0xC00D7167 | Restart needed | Save work, restart |

## Before a meeting

Once the picture is back, open your meeting app and check which camera it uses. On a laptop with a second webcam, the app may use the wrong one. Join a test call or use the preview screen before an important meeting. If you record meetings, see [how to record a Teams meeting](https://www.m365.fm/community/u/mirko-p/blog/how-to-record-a-teams-meeting/).

Close the privacy slider again when you finish. If the picture is black next time, check the slider first.

## Common mistakes

- Reinstalling drivers while a privacy slider is closed.
- Leaving antivirus protection off after a test.
- Using the generic driver when you need Windows Hello face recognition.

If the microphone on your webcam is silent too, follow [microphone not working in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/microphone-not-working-windows-11/).

## Sources

- [Camera doesn't work in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/camera/camera-doesn-t-work-in-windows)
- [Manage cameras with Camera settings in Windows 11 (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/camera/manage-cameras-with-camera-settings-in-windows-11)
- [Fix microphone problems (Microsoft Support)](https://support.microsoft.com/en-us/windows/hardware/drivers/fix-microphone-problems)
