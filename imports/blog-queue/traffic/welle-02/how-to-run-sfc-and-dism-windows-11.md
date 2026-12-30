---
title: "How to Run SFC and DISM in Windows 11 (sfc /scannow)"
summary: "Run DISM and sfc /scannow in Windows 11 to repair damaged system files: exact commands, what each result message means, and what to do next."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, powershell]
keypoints:
  - "In an administrator Command Prompt run DISM.exe /Online /Cleanup-image /Restorehealth, then sfc /scannow."
  - "DISM repairs the Windows image that SFC uses as its source, so run DISM first."
  - "SFC ends with one of four messages. Each one tells you whether files were fine, repaired or still broken."
  - "If Windows Update cannot supply repair files, give DISM another source with /Source and /LimitAccess."
faq:
  - q: "Should I run SFC or DISM first?"
    a: "Run DISM first. Microsoft's instructions run DISM /Online /Cleanup-image /Restorehealth and then sfc /scannow, so that the system file checker works with a healthy repair source."
  - q: "Do SFC and DISM delete my files?"
    a: "They check and repair Windows system files and the Windows image, not your documents. It is still sensible to have a backup before you repair a PC that is already unstable."
  - q: "Where is the SFC log?"
    a: "The details are in CBS.log in the Windows Logs\\CBS folder. A findstr command can copy the SFC lines into a text file on your desktop, which is easier to read."
---
SFC and DISM run from **Command Prompt** in Windows 11. Open it as administrator, run **DISM.exe /Online /Cleanup-image /Restorehealth** and wait for it to finish. Then run **sfc /scannow**. When the scan reports 100%, restart the PC. DISM repairs the Windows image, and SFC repairs protected system files.

## Run the two commands

1. Install pending Windows updates and restart.
2. Type **Command Prompt** in the taskbar search, select **Run as administrator** and confirm.
3. Enter the repair command for the image:

```
DISM.exe /Online /Cleanup-image /Restorehealth
```

4. Wait for the message that the operation completed successfully. It can take several minutes to start and finish.
5. Enter the system file check:

```
sfc /scannow
```

6. Wait until verification reaches 100%, then type `exit`.

Keep the spaces before each slash. Do not close the window while a scan is running.

## When these tools help

Use them when Windows features fail to open, system errors mention missing or damaged files, or updates keep failing. They check the Windows system, not your apps or documents.

Microsoft's order matters. SFC replaces damaged protected files with good copies, and DISM makes sure the source of those copies is healthy. That is why DISM comes first. Update and restart before you begin, so that a pending update does not interfere.

Keep a laptop plugged in. If the progress seems to stop, wait instead of closing the window.

## Read the SFC result

| Message | What to do |
|---|---|
| Windows Resource Protection did not find any integrity violations | System files are fine. Look elsewhere for the cause. |
| Windows Resource Protection found corrupt files and successfully repaired them | Restart and test. |
| Windows Resource Protection found corrupt files but was unable to fix some of them | Check the log and see below. |
| Windows Resource Protection could not perform the requested operation | Run the scan in Safe Mode. |

For the last message, Microsoft also asks you to confirm that the `PendingDeletes` and `PendingRenames` folders exist under `%WinDir%\WinSxS\Temp`. See [how to start Windows 11 in Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/).

## Find out what SFC changed

Run this command in the administrator Command Prompt. It copies the SFC entries from the CBS log to a text file on your desktop:

```
findstr /c:"[SR]" %windir%\Logs\CBS\CBS.log >"%userprofile%\Desktop\sfcdetails.txt"
```

Open the file and search for entries about files that could not be repaired. It contains entries from every SFC run, so look at the dates.

## Check the image without repairing

DISM has two lighter checks:

- `Dism /Online /Cleanup-Image /CheckHealth` reports whether the image is healthy, repairable or not repairable.
- `Dism /Online /Cleanup-Image /ScanHealth` scans for corruption. It takes several minutes.

Use `/RestoreHealth` if the result says the image is repairable.

## Use another repair source

DISM normally gets repair files through Windows Update. If Windows Update itself is broken, point DISM to another source, such as a mounted Windows image of the same version:

```
DISM.exe /Online /Cleanup-Image /RestoreHealth /Source:C:\RepairSource\Windows /LimitAccess
```

Replace the path with your own. `/LimitAccess` stops DISM from contacting Windows Update. You can get installation media through the official [Windows 11 ISO download](https://www.m365.fm/community/u/mirko-p/blog/windows-11-iso-download/).

## If it doesn't work

- **SFC cannot fix some files.** Restart, run DISM again and repeat `sfc /scannow` once. Microsoft also describes a manual replacement with `takeown`, `icacls` and `copy`. This is for experts: a wrong file can stop Windows from starting. Back up first, and use only a known good copy from the same Windows version.
- **DISM reports an error about source files.** Use the `/Source` option above with files from the same Windows version.
- **Update errors remain.** Read the steps for [error 0x80073712 and 0x80070002](https://www.m365.fm/community/u/mirko-p/blog/fix-windows-update-error-0x80073712-0x80070002-dism-sfc/).
- **Still broken.** Open **Settings**, **System**, **Recovery** and select **Reinstall now** under **Fix problems using Windows Update**. This repairs system files and keeps your files, apps and settings. It needs Windows 11 version 22H2 or later. A clean installation is the last step, because it removes everything. Back up first and keep your [BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/).

## Common mistakes

- **Not running as administrator.** The commands need elevated rights.
- **Running it again and again.** If the result is the same after one repeat, use another method.

## Sources

- [Microsoft Support: Using System File Checker in Windows](https://support.microsoft.com/en-us/windows/experience/backup-recovery/using-system-file-checker-in-windows)
- [Microsoft Support: Use the System File Checker tool to repair system files](https://support.microsoft.com/en-us/windows/experience/backup-recovery/use-the-system-file-checker-tool-to-repair-missing-or-corrupted-system-files)
- [Microsoft Support: Fix issues by reinstalling the current version of Windows](https://support.microsoft.com/Windows/Deployment/Install-Upgrade/fix-issues-by-reinstalling-the-current-version-of-windows)
- [Microsoft Learn: Repair a Windows Image](https://learn.microsoft.com/en-us/windows-hardware/manufacture/desktop/repair-a-windows-image?view=windows-11)
