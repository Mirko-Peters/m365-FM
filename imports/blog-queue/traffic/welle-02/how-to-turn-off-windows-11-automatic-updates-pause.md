---
title: "How to Pause or Turn Off Windows 11 Automatic Updates"
summary: "Pause Windows 11 updates for up to 35 days, limit restarts with active hours, or turn off automatic updates with Group Policy. Steps and risks."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, group-policy, windows-update-for-business]
keypoints:
  - "Go to Settings, Windows Update, and use Pause updates to stop updates for up to 35 days."
  - "A pause is temporary. When it ends, Windows downloads and installs the latest updates."
  - "Active hours and metered connections reduce disruption without stopping all updates."
  - "Group Policy can disable automatic updates, but you then have to install updates manually."
  - "Skipping updates leaves security gaps, so check for them yourself regularly."
faq:
  - q: "Can I turn off Windows 11 updates permanently?"
    a: "The Settings app offers only a temporary pause. Microsoft's Windows Update FAQ says updates can't be stopped entirely there. Group Policy can disable automatic updating, after which you have to download and install updates yourself."
  - q: "How long can I pause updates?"
    a: "Microsoft's support page says you can pick an end date up to 35 days from the current date in Windows 11."
  - q: "Does pausing stop restarts?"
    a: "During the pause, the PC doesn't restart automatically to finish installing updates, and updates that may need a restart are not downloaded or installed until the pause ends."
---
To pause automatic updates in Windows 11, open **Start** > **Settings** > **Windows Update**, find **Pause updates**, select **Pick a date** and choose an end date up to 35 days away. Settings has no permanent off switch. On editions with Group Policy, you can disable automatic updates, but then you must install them yourself.

## Pause updates

1. Select **Start** > **Settings** > **Windows Update**.
2. At **Pause updates**, select **Pick a date**.
3. Choose the end date in the calendar. Dates more than 35 days ahead are not available.

Depending on your build, the control may show a list of durations instead of a calendar.

During the pause:

- Updates that may need a restart are not downloaded or installed.
- The PC doesn't restart automatically to finish updates.
- Updates that were in progress are canceled and may be downloaded again later.

You can resume at any time on the same page. If you do nothing, updates resume when the date passes.

To extend the pause, pick a new end date. The new date can also be at most 35 days from today. Microsoft's pages word the limit differently: the Windows Update FAQ says that once you reach the pause limit, you must install the latest updates before you can pause again. Follow the message on your PC.

## Less disruptive options

If restarts or data use are the problem, you may not need to stop updates.

**Set active hours.** Go to **Settings** > **Windows Update** > **Advanced options** > **Active hours**. Under **Adjust active hours**, choose **Automatically** or **Manually**. This helps avoid restarts while you work, although a restart may still be needed at times.

**Mark the network as metered.** Go to **Settings** > **Network & internet** > **Wi-Fi** or **Ethernet**, select your network and turn on **Metered connection**. Windows Update then downloads only priority updates. To allow other updates on this network, turn on **Download updates over metered connections** under **Windows Update** > **Advanced options**.

## Turn off automatic updates with Group Policy

Group Policy is meant for managed or professional setups. In general experience, the Group Policy editor is not included in Windows 11 Home.

1. Press **Windows + R**, type `gpedit.msc` and press **Enter**.
2. Go to **Computer Configuration** > **Administrative Templates** > **Windows Components** > **Windows Update**. On current builds the setting can sit in the **Manage end user experience** folder.
3. Open **Configure Automatic Updates**.
4. To turn automatic updates off, select **Disabled**. To choose one of the numbered options below, select **Enabled** and pick it from the list.
5. Select **OK**.

| Setting | Effect |
|---|---|
| **Disabled** | You download and install updates yourself in Settings |
| **Enabled, option 2** | Notifies you before the download, then installs automatically |
| **Enabled, option 3** | Downloads automatically, notifies you before the install |
| **Enabled, option 4** | Downloads automatically and installs on a schedule |

Option **2** or **3** is often a better choice than **Disabled**, because Windows still tells you that updates exist. With option 2 you decide when the download starts. With option 3 you decide when the installation starts.

## Install updates yourself after you turn them off

If you disable automatic updates, repeat these steps regularly:

1. Save your work and back up important files.
2. Open **Settings** > **Windows Update**.
3. Select **Check for updates**.
4. Install what is offered and restart when asked.

To go back to automatic updating, open the same Group Policy setting and select **Not Configured**.

## Company PCs

Do not change update settings on a work device without your IT team. Organizations usually control updates with policies such as [Windows Update for Business](https://www.m365.fm/community/u/mirko-p/blog/what-is-windows-update-for-business/) or with [Intune update rings](https://www.m365.fm/community/u/mirko-p/blog/configure-intune-update-rings-avoid-unexpected-user-reboots/), which delay updates in a planned way.

## If pausing doesn't work as expected

- **Pause updates is grayed out.** If you have reached the pause limit, install the latest updates first. In general experience, a policy from your organization can also block the option.
- **Updates still arrive.** Some updates can install regardless of your settings. Microsoft says updates will eventually be installed.
- **One update breaks something.** It is better to [uninstall that Windows 11 update](https://www.m365.fm/community/u/mirko-p/blog/how-to-uninstall-a-windows-11-update/) and pause for a while than to turn updates off permanently.

## Common mistakes

- Turning updates off and never checking again. Put a monthly reminder in your calendar.
- Disabling Windows Update services or using unknown blocker tools. In general experience, these can break other features and are hard to undo.
- Forgetting that a pause ends automatically. Save your work before that date.

## Sources

- [Pause updates in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/pause-updates-in-windows)
- [Windows Update FAQ (Microsoft Support)](https://support.microsoft.com/en-us/windows/deployment/updates-lifecycle/windows-update-faq)
- [Configure Group Policy settings for Automatic Updates (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/administration/windows-server-update-services/deploy/4-configure-group-policy-settings-for-automatic-updates)
- [Metered connections in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/experience/connectivity-networking/metered-connections-in-windows)
