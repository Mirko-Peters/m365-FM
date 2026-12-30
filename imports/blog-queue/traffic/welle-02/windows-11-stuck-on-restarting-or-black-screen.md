---
title: "Windows 11 Stuck on Restarting or Black Screen: Fix"
summary: "Windows 11 stuck on restarting or showing a black screen? Reset the graphics driver, restart Explorer, force a restart and use recovery tools."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, bitlocker]
keypoints:
  - "Press Windows+Ctrl+Shift+B to reset the graphics driver. A beep or flicker means it worked."
  - "Try Windows+P twice and Enter in case the picture went to another display."
  - "If only a cursor shows, open Task Manager and restart Windows Explorer."
  - "Repeated forced restarts lead to the recovery environment, where you can use Safe Mode or remove updates."
  - "Have the BitLocker recovery key ready before you use recovery tools."
faq:
  - q: "How long should I wait when Windows 11 is stuck on restarting?"
    a: "Updates can take a long time, especially on slow drives. If the drive light or screen still shows activity, wait. If nothing changes for a long time, unplug accessories and then force a restart."
  - q: "What do I do about a black screen with a cursor?"
    a: "Press Ctrl+Shift+Esc to open Task Manager, right-click Windows Explorer and select Restart. If it is not listed, choose File, Run new task, type explorer.exe and press Enter."
  - q: "How do I get into Safe Mode from a black screen?"
    a: "Do this only if no update is running, and have your BitLocker recovery key ready. Hold the power button for 10 seconds to shut down, start the PC and do it once more. Recovery usually opens on the third start. Then choose Troubleshoot, Advanced options, Startup Settings, Restart, and press F5 for Safe Mode with Networking."
---
If Windows 11 shows a black screen, press **Windows+Ctrl+Shift+B** to reset the graphics driver, then **Windows+P** twice and **Enter** to switch the display mode. If it is stuck on restarting, give updates time, unplug accessories, and only then hold the power button to force a restart.

## Stuck on "Restarting"

A restart after an update can take a long time. In general experience, wait at least an hour if there is still disk activity or a progress message. Forcing power off during an update can damage the installation. If nothing moves:

1. Disconnect USB drives, docks, printers and other accessories.
2. Make sure a laptop is plugged in.
3. Hold the power button until the PC turns off, then start it again.

## Black screen: the quick fixes

Microsoft's page on [blank screens](https://support.microsoft.com/en-us/windows/hardware/display-graphics/troubleshooting-blank-screens-in-windows) gives this order:

1. Check power, cables and that an external monitor is on. Try another cable or monitor.
2. Press **Windows+Ctrl+Shift+B**. A beep or a flicker means the graphics driver was reset.
3. Press **Windows+P**, press **P** again and then **Enter** to move to the next display mode.
4. Press **Ctrl+Alt+Del**. If the security screen appears, open **Task Manager** and restart **Windows Explorer**.
5. Hold the power button for 20 seconds to force a restart. Do not do this while an update message or progress is still showing. You also lose unsaved work.

If you see a cursor on an empty screen, press **Ctrl+Shift+Esc**, right-click **Windows Explorer** and select **Restart**. If it is not there, use **File**, **Run new task**, type `explorer.exe` and press **Enter**.

## Work out which case you have

| What you see | Likely starting point |
|---|---|
| Spinning dots with "Restarting" | Wait, then remove accessories |
| Black screen, no cursor | Display shortcuts and cables |
| Cursor on black screen | Restart Windows Explorer |
| Black screen only after sign-in | Explorer, startup software or driver |
| Restart loop or recovery screen | Recovery tools below |

This table is general experience. It helps you avoid using a repair tool for a cable problem.

Also check for signs that Windows is running. A keyboard light that reacts to Caps Lock, system sounds or a fan that changes speed can mean that only the picture is missing. In that case, try the display shortcuts again before you force power off.

## Use the recovery environment

Find your **BitLocker recovery key** before you continue. Microsoft says you need it for most recovery options. If you do not know where it is, look for it from another device first. Do not interrupt a PC that is still installing an update.

To start recovery, interrupt the boot twice: hold the power button for 10 seconds while Windows is starting. On the third start, the recovery screen should appear. If not, repeat this once. You can also boot from [Windows 11 installation media](https://www.m365.fm/community/u/mirko-p/blog/windows-11-bootable-usb/) and select **Repair my PC**.

| Option | When to use it | Your files |
|---|---|---|
| **Startup Repair** | Windows does not boot | Kept |
| **Startup Settings**, then Safe Mode | Driver or software problem | Kept |
| **Uninstall Updates** | Trouble began after an update | Kept |
| **System Restore** | Recent change broke Windows | Personal files kept, system changes undone |
| **Point-in-time restore** (24H2 or later) | A restore point from the last 72 hours exists | Later changes are lost, including files on the Windows drive |
| **Reset this PC** | Nothing else works | Keep or remove, your choice |

Try them roughly from top to bottom. Find them under **Troubleshoot**, mostly inside **Advanced options**.

## Fix the display driver

In Safe Mode, open **Device Manager**, expand **Display adapters**, right-click your graphics card and choose **Update driver**. If the black screen began after a driver update, use **Roll back driver** instead. More about Safe Mode is in [how to start Windows 11 in Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/).

## If it doesn't work

Back up your files before a reset if you can still reach them. Also check whether the screen stays black before Windows loads, for example during the maker's logo. That can mean a hardware or firmware problem. In that case, contact your device maker.

If Windows starts but updates keep failing, continue with [Windows 11 update stuck](https://www.m365.fm/community/u/mirko-p/blog/windows-11-update-stuck-fix/).

## Common mistakes

- Holding the power button after only a few minutes of updating.
- Forgetting the second monitor or TV that still receives the picture.
- Choosing **Remove everything** in Reset this PC by accident.

## Sources

- [Troubleshooting blank screens in Windows](https://support.microsoft.com/en-us/windows/hardware/display-graphics/troubleshooting-blank-screens-in-windows)
- [Windows recovery environment](https://support.microsoft.com/en-us/windows/experience/backup-recovery/windows-recovery-environment)
- [Recovery options in Windows](https://support.microsoft.com/en-us/windows/experience/backup-recovery/recovery-options-in-windows)
- [Startup Repair](https://support.microsoft.com/en-us/windows/experience/startup-boot/startup-repair)
