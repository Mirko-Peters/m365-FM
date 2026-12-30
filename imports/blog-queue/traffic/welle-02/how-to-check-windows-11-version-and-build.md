---
title: "How to Check Your Windows 11 Version and Build Number"
summary: "Check your Windows 11 version and build with winver or Settings, System, About. Includes commands and a table of current versions and support dates."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Press the Windows key, type winver and press Enter to see the version and OS build."
  - "Settings, System, About shows edition, version and OS build."
  - "The first part of the build number identifies the version, for example 26200 for 25H2."
  - "Version 24H2 has reached the end of updates for Home and Pro editions."
  - "Version 26H1 is only for certain new devices and is not an upgrade for existing PCs."
faq:
  - q: "What is the fastest way to check the Windows version?"
    a: "Type winver in the taskbar search box and press Enter. A small About Windows window shows the version and build."
  - q: "What is the difference between version and build?"
    a: "The version, such as 25H2, names the release. The OS build is a more exact number that changes as updates are installed."
  - q: "How do I check the version with a command?"
    a: "Run systeminfo in Command Prompt or PowerShell and filter for OS Name and OS Version, or run winver."
---
To check your Windows 11 version and build, press the **Windows** key, type **winver** and press **Enter**. The **About Windows** window shows the version, such as 25H2, and the OS build. The same details and the edition are under **Settings** > **System** > **About**.

## Method 1: winver

1. Press **Windows + R**.
2. Type `winver`.
3. Press **Enter**.

This is the quickest way, and it works on Home, Pro, Enterprise and Education.

## Method 2: Settings

1. Right-click **Start** and select **Settings**.
2. Select **System**, then **About**.
3. Under **Windows specifications**, read **Edition**, **Version** and **OS build**.

The same page lists device details such as processor, installed RAM and whether the system is 64-bit.

## Method 3: Command Prompt or PowerShell

To get the name and version as text, for example for a support ticket, run:

```
systeminfo | findstr /B /C:"OS Name" /B /C:"OS Version"
```

In general experience, the labels in the output follow the display language, so the filter can return nothing. On a non-English PC, run `systeminfo` alone and read the lines at the top.

For a full hardware and software overview, type `msinfo32` to open **System Information**.

## Which method to use

| Need | Best method |
|---|---|
| A quick look | winver |
| Edition, version and hardware on one page | Settings, About |
| Text you can copy into a ticket | systeminfo |
| Full system report | msinfo32 |

When you ask for help, give the edition, the version and the full OS build. These three details show which features and fixes apply to your PC. Type them as text, so you don't have to share a screenshot that shows your name or device name.

## Current Windows 11 versions

These dates come from Microsoft's release information page as of December 2026. Check that page for later changes.

| Version | Build starts with | End of updates, Home and Pro | End of updates, Enterprise and Education |
|---|---|---|---|
| 26H2 | 26300 | October 10, 2028 | October 9, 2029 |
| 26H1 | 28000 | March 14, 2028 | March 13, 2029 |
| 25H2 | 26200 | October 12, 2027 | October 10, 2028 |
| 24H2 | 26100 | Ended | October 12, 2027 |

Version **26H1** is a special case. It is meant for certain new devices that came to market from early 2026. It is not offered as an update for PCs that run 24H2 or 25H2. A PC on 25H2 therefore doesn't need 26H1.

## What the numbers mean

- **Edition** is the product: Home, Pro, Enterprise or Education. It decides which features you have. See [Windows 11 Home vs Pro](https://www.m365.fm/community/u/mirko-p/blog/windows-11-home-vs-pro-differences/).
- **Version** is the release name. In general, the first two digits stand for the year, and H1 or H2 for the half of the year.
- **OS build** is the exact build. The digits after the dot normally rise when you install updates, so two PCs on the same version can show different build numbers.

## Why the end of updates date matters

After the end date for your version and edition, the PC no longer gets the regular updates for that version. That includes security fixes. Compare your version with the table, and plan the move to a newer release before the date. Home and Pro have earlier dates than Enterprise and Education, so check the column for your edition.

## If your version is old

1. Go to **Settings** > **Windows Update** and select **Check for updates**.
2. Install what is offered and restart.
3. Run `winver` again.

If the new version doesn't appear, it may not be offered to your device yet, or your organization controls the rollout. Admins planning the newest release can use the [Windows 11 26H2 checklist](https://www.m365.fm/community/u/mirko-p/blog/windows-11-26h2-whats-new-admin-checklist/). If you still run Windows 10, see [how to upgrade to Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-upgrade-to-windows-11/).

## Common mistakes

- Confusing the edition with the version. "Windows 11 Pro" is the edition, not the release.
- Comparing only the last digits of two builds that belong to different versions.
- Sharing a full `systeminfo` output in a public forum. It can include the computer name and network details.

## Sources

- [What version of Windows am I running? (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/client-management/client-tools/windows-version-search)
- [Find information about your Windows device (Microsoft Support)](https://support.microsoft.com/en-us/windows/which-version-of-windows-operating-system-am-i-running-628bec99-476a-2c13-5296-9dd081cdd808)
- [Windows 11 release information (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/release-health/windows11-release-information)
