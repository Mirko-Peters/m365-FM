---
title: "How to Disable Startup Apps in Windows 11"
summary: "Disable startup apps in Windows 11 in Settings or Task Manager, check the impact rating, remove shortcuts from the startup folder and test safely."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Go to Settings, Apps, Startup and turn off the apps you do not need at sign-in."
  - "Task Manager has a Startup apps tab with a Disable button and an Impact rating."
  - "Some programs start from the startup folder. Open it with shell:startup and delete the shortcut."
  - "Disabling an app at startup does not uninstall it. You can still open it any time."
faq:
  - q: "How do I stop a program from opening at startup?"
    a: "Open Settings, then Apps, then Startup, and turn the switch for that program off. If it is not listed, check the Startup apps tab in Task Manager and the startup folder that opens with shell:startup."
  - q: "Is it safe to disable all startup apps?"
    a: "Disabling an app does not remove it, but some entries do useful work, such as sync, security or hardware tools. Disable only what you recognize. If something stops working, turn it back on."
  - q: "What does the Impact column mean?"
    a: "It rates how much an app affects startup: None, Not Measured, Low, Medium or High. Start with the High entries that you do not need."
---
You can disable startup apps in Windows 11 in two places. Open **Settings**, select **Apps**, then **Startup**, and switch off each app you do not need when you sign in. Or press **Ctrl + Shift + Esc**, open **Startup apps** in Task Manager, select an app and choose **Disable**. The app stays installed.

## Disable startup apps in Settings

1. Select **Start**, then **Settings**.
2. Select **Apps**, then **Startup**.
3. Turn the switch **Off** for each app that should not start automatically.
4. Restart the PC to test.

The arrow next to an entry shows advanced settings where an app offers them.

## Disable startup apps in Task Manager

1. Right-click **Start** and select **Task Manager**, or press **Ctrl + Shift + Esc**.
2. Select the **Startup apps** tab.
3. Select an app.
4. Choose **Disable**. Choose **Enable** to undo it.

The **Impact** column shows None, Not Measured, Low, Medium or High. Too many startup apps are one cause of a slow PC, according to Microsoft.

## Check the startup folder

Some programs start from a shortcut in the startup folder. Shortcuts that you added yourself can be there too.

1. Right-click **Start** and select **Run**.
2. Type `shell:startup` for your own account, or `shell:common startup` for all users, and press Enter.
3. Delete the shortcut of the program you do not want.

Delete only the shortcut, not the program itself.

### Add an app to startup

To do the reverse, open `shell:appsfolder` in one window and `shell:startup` in another. Drag the app from the first window into the second.

## Which entries to keep

These suggestions are general experience, not a Microsoft list.

| Type of entry | Suggestion |
|---|---|
| Security software | Keep |
| Cloud sync, such as OneDrive | Keep if you rely on current files |
| Audio, touchpad or graphics tools | Keep unless you know you do not need them |
| Game launchers, chat apps, updaters | Can often be disabled |

If you use OneDrive, read [how to add OneDrive to File Explorer](https://www.m365.fm/community/u/mirko-p/blog/how-to-add-onedrive-to-file-explorer/) before you turn its sync off.

## Test the change

Turn off a few entries at a time, then restart and use the PC normally for a day. If the PC behaves differently, it is easier to find the entry that caused it. Watch for files that no longer sync, a missing tray icon, or hardware buttons that stopped working. If something is missing, go back to **Startup** and turn that entry on again.

Start with programs you know and rarely use. Leave entries with an unfamiliar name until you have checked who publishes them. If you no longer need a program at all, uninstall it under **Settings**, **Apps**, **Installed apps**.

## Use a clean boot to find the cause

If an unknown app or service causes crashes or errors, a clean boot helps.

Follow the steps exactly and write down what you change. Microsoft warns that wrong changes in System Configuration can make the PC unusable, and suggests using it with guidance from support. Do not change anything on the **Boot** tab.

1. Sign in as an administrator, search for **msconfig** and open **System Configuration**.
2. On the **Services** tab, select **Hide all Microsoft services**, then **Disable all**, then **Apply**.
3. On the **Startup** tab, select **Open Task Manager** and disable the enabled items. Note which ones.
4. Close Task Manager, select **OK** and restart.

Some functions may be missing for a while. To return to normal, open msconfig and select **Normal Startup** on the **General** tab. On the **Services** tab, clear **Hide all Microsoft services**, select **Enable all**, then **Apply**. Re-enable your startup apps in Task Manager and restart. On a managed work PC, policy can block these steps.

## If it doesn't work

- **An app still opens at sign-in.** Look in the app's own settings for an option to start with Windows, and check the startup folder.
- **The message "We couldn't find this app" appears.** The path may be broken, the app removed, or stored on a removable or network drive. Reinstall it if you still need it.
- **The PC is still slow.** Check free disk space and running apps. Starting in [Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/) helps to see whether software is the cause.

## Common mistakes

- **Disabling entries you cannot identify.** Look up the name first.
- **Editing the registry to remove entries.** The switches in Settings and Task Manager are safer. Microsoft warns that registry changes can have unintended effects, so back up the registry first.
- **Forgetting the clean boot state.** Undo it after testing, or services and apps stay switched off.

## Sources

- [Microsoft Support: Configure startup applications in Windows](https://support.microsoft.com/en-us/windows/experience/startup-boot/configure-startup-applications-in-windows)
- [Microsoft Support: Tips to improve PC performance](https://support.microsoft.com/en-us/windows/experience/performance-optimization/tips-to-improve-pc-performance-in-windows)
- [Microsoft Support: How to perform a clean boot](https://support.microsoft.com/en-us/windows/experience/startup-boot/how-to-perform-a-clean-boot-in-windows)
