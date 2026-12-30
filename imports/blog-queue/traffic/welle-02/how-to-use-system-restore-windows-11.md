---
title: "How to Use System Restore in Windows 11"
summary: "Use System Restore in Windows 11: turn on system protection, create a restore point, roll the PC back, and run it from recovery if Windows will not boot."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, bitlocker]
keypoints:
  - "Press Windows key + R, type rstrui.exe and press Enter, then choose a restore point."
  - "System protection is off by default. Turn it on before you need a restore point."
  - "System Restore rolls back system files, registry settings and programs, not your personal files."
  - "If Windows does not start, run it from the recovery environment. Have the BitLocker key ready."
faq:
  - q: "Does System Restore delete my files?"
    a: "Microsoft says it does not affect personal data. It returns system files, registry settings and installed programs to the state of the restore point. Programs installed after that point can be removed, so use Scan for affected programs before you confirm."
  - q: "Why do I have no restore points?"
    a: "System protection is off by default, according to Microsoft. If it was never turned on, there is nothing to restore. Turn it on now under System Protection, then create a manual restore point."
  - q: "What is the difference between System Restore and point-in-time restore?"
    a: "Point-in-time restore is a newer Windows feature that returns the whole PC, including files, and keeps restore points for up to 72 hours. System Restore covers system files and settings and keeps points as long as disk space allows."
---
To use System Restore in Windows 11, press **Windows key + R**, type **rstrui.exe** and press Enter. Select **Next**, pick a restore point from before the problem started, then select **Next** and **Finish**. Windows restarts and applies it. Your personal files are not affected, but apps, drivers and updates installed after that point can be removed. It works only if system protection was already on.

## Turn on system protection first

Microsoft says system protection is off by default and recommends turning it on. Without it, you have no restore points.

1. Select **Start**, type **Create a restore point** and open the result.
2. On the **System Protection** tab, select **Configure**.
3. Select **Turn on system protection**.
4. Move the slider to set how much disk space it may use.
5. Select **Apply**.

Windows then creates restore points automatically at times such as software installations and updates.

## Create a restore point yourself

Do this before a driver install, a registry change or a big software setup.

1. Open **System Properties** as above.
2. On the **System Protection** tab, select **Create**.
3. Type a short description, for example "Before GPU driver".
4. Select **Create**.

## Restore the PC from Windows

1. Press **Windows key + R**, type `rstrui.exe` and press Enter. You can also open Control Panel, select **Recovery**, then **Open System Restore**.
2. In the **Restore system files and settings** window, select **Next**.
3. Select a restore point. If the one you need is missing, check **Show more restore points**.
4. Select **Scan for affected programs** to see what will change.
5. Select **Next**, then **Finish**.
6. Let the PC restart.

Save your work before you start, and plug in a laptop. Do not switch the PC off while the restore runs.

## Run System Restore when Windows won't start

1. Start the Windows Recovery Environment. From a running PC, go to **Settings**, **System**, **Recovery**, and select **Restart now** next to **Advanced startup**. A PC that fails to boot several times opens it automatically.
2. Select **Troubleshoot**, **Advanced options**, then **System Restore**.
3. Choose a restore point and confirm.
4. When it finishes, select **Restart**.

If the drive is encrypted, you need the recovery key. Find it in advance: [where to find your BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/).

## Choose the right restore point

Read the date and description of each point. Pick the newest one that is older than the first sign of the problem. An older point undoes more software and settings, so you have more to reinstall afterward. **Scan for affected programs** shows the affected software before anything changes.

Restore points capture system files, installed apps, the Windows Registry and system settings. They are meant to undo a bad change to the system, such as a driver or a program that broke something.

After the restart, test the problem first. Then open **Windows Update** and install what is offered, because a restore can undo recent updates, including security updates.

## What it changes

| Item | System Restore |
|---|---|
| System files and Windows Registry | Rolled back |
| System settings | Rolled back |
| Programs, drivers and updates installed later | Can be removed |
| Documents, photos, other personal files | Not affected |

System Restore is not a backup. It will not bring back a deleted document.

## Point-in-time restore is different

Newer Windows versions also have point-in-time restore. It returns the whole Windows drive, including apps, passwords and personal files. **Everything you saved on that drive after the restore point is lost**, except files in cloud storage such as OneDrive. It keeps points for up to 72 hours.

Microsoft recommends trying it first where available, and using System Restore if you need to go further back. If you have new local files you cannot lose, copy them to another drive first. You find the setting under **Settings**, **System**, **Recovery**, **Point-in-time restore**. The restore itself runs from the recovery environment under **Troubleshoot**.

## If it doesn't work

- **The restore fails or reports an error.** Try an older restore point, or run it from the recovery environment.
- **No restore points are listed.** Protection was off, or old points were removed because the disk space limit was reached.
- **The problem remains.** Repair system files with SFC and DISM, or start in [Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/) to test.
- **Nothing helps.** Consider a [factory reset of Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-factory-reset-windows-11/) after a backup.

## Common mistakes

- **Turning protection on only after the fault.** It cannot create points from the past.
- **Skipping the affected programs scan.** Without it, you may not notice that an app will be removed.
- **Using it for a bad Windows update only.** If one update is the cause, [uninstalling that update](https://www.m365.fm/community/u/mirko-p/blog/how-to-uninstall-a-windows-11-update/) is the narrower fix.

## Sources

- [Microsoft Support: System Restore](https://support.microsoft.com/en-us/windows/experience/backup-recovery/system-restore)
- [Microsoft Support: System Protection](https://support.microsoft.com/en-us/windows/experience/backup-recovery/system-protection)
- [Microsoft Support: Point-in-time restore for Windows](https://support.microsoft.com/en-us/windows/experience/backup-recovery/point-time-restore-for-windows)
- [Microsoft Support: Recovery options in Windows](https://support.microsoft.com/help/12415/)
- [Microsoft Support: Windows Recovery Environment](https://support.microsoft.com/en-us/windows/experience/backup-recovery/windows-recovery-environment)
