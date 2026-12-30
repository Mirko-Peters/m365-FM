---
title: "How to Uninstall Apps and Programs in Windows 11"
summary: "Uninstall apps in Windows 11 from Settings, the Start menu, Control Panel or winget, and fix programs that you can't remove."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Go to Settings, Apps, Installed apps, select More next to the app and choose Uninstall."
  - "You can also right-click an app in the Start menu list and select Uninstall."
  - "Some older programs can only be removed in Control Panel under Programs and Features."
  - "Some apps are built into Windows and can't be uninstalled."
  - "Export your data or note your license key before you remove a program."
faq:
  - q: "How do I uninstall a program that is not in Settings?"
    a: "Open Control Panel, select Programs, then Programs and Features. Right-click the program and select Uninstall or Uninstall/Change."
  - q: "Why can't I uninstall some apps?"
    a: "Some apps are built into Windows and can't be removed. On a work or school PC, your organization may also control which apps you can remove."
  - q: "Can I uninstall apps with a command?"
    a: "Yes. Windows Package Manager offers winget uninstall. Run winget list first to find the exact name of the app."
---
To uninstall an app in Windows 11, open **Start** > **Settings** > **Apps** > **Installed apps**, select **More** (the three dots) next to the app and choose **Uninstall**. You can also right-click the app in the Start menu and select **Uninstall**. Older programs may need **Control Panel** > **Programs and Features**.

## Before you remove anything

Uninstalling can delete settings and data that the app stored on the PC. Export important data first. For paid software, find the license key or check the account that holds the license.

## Method 1: Settings

1. Select **Start** > **Settings** > **Apps** > **Installed apps**.
2. Find the app in the list.
3. Select **More** next to it.
4. Select **Uninstall** and follow the prompts.

## Method 2: Start menu

1. Select **Start**, then **All apps**.
2. Find the app.
3. Right-click it, or press and hold on a touch screen.
4. Select **Uninstall**.

## Method 3: Control Panel

1. Search for **Control Panel** on the taskbar and open it.
2. Select **Programs** > **Programs and Features**.
3. Right-click the program.
4. Select **Uninstall** or **Uninstall/Change** and follow the directions.

## Method 4: winget

Windows Package Manager is useful when you remove several apps or manage PCs with scripts. Open Terminal and list what is installed:

```
winget list
```

Then remove an app by name:

```
winget uninstall --name powertoys
```

Replace `powertoys` with your app. By default, winget also matches part of a name. Add `--exact`, or use `--id`, to target one package. Check the name in the list before you press Enter. The `--silent` option runs without a window, so use it only when you are sure.

## Which method to use

| Situation | Best method |
|---|---|
| Store apps and most desktop apps | Settings |
| You see the app in Start | Start menu |
| Older desktop program | Control Panel |
| Many apps or scripted setup | winget |

## Repair instead of uninstall

If an app has errors but you still need it, try a repair first.

1. Go to **Settings** > **Apps** > **Installed apps**.
2. Select **More** next to the app, then **Advanced options**.
3. Select **Repair**. If that doesn't help, select **Reset**.

Not every app has these options. In general experience, a reset can delete the app's data and sign-in, so back up first. Desktop programs may offer **Repair** or **Change** in Programs and Features.

## If an app won't uninstall

1. **Restart the PC** and try again.
2. **Close the app** completely, including its icon near the clock. In general experience, this often helps.
3. **Sign in as an administrator** if Windows asks for permission.
4. **Follow the troubleshooting prompt.** Windows 11 may suggest a troubleshooter when a removal fails. Microsoft's page on blocked installs and removals, linked under Sources, lists more steps for desktop apps.
5. **Try Safe Mode** if a program keeps running in the background. This tip comes from general experience, and some installers don't work there. If the drive is encrypted, have your BitLocker recovery key ready first. See [how to start Windows 11 in Safe Mode](https://www.m365.fm/community/u/mirko-p/blog/windows-11-safe-mode-how-to-start/).

If the software looks suspicious or you didn't install it, run a scan with **Windows Security** before and after removal.

## Check that the app is removed

1. Restart the PC if the uninstaller asked for it.
2. Open **Installed apps** again and search for the name.
3. Look in the Start menu for leftover entries.
4. Check whether related items are listed separately. Some software installs a helper, an updater or a plug-in as its own entry.

Remove a related entry only when you know it belongs to the program you removed. If you plan to install the same app again, restart first. A half-finished removal can block the new installation.

For Microsoft Store apps, you can usually get the app again from the Store while signed in with the same account. For other software, keep the installer and the license key, or download it again from the maker's official website.

## Stop an app without removing it

If the only problem is that an app opens at sign-in, keep it and [disable it as a startup app](https://www.m365.fm/community/u/mirko-p/blog/how-to-disable-startup-apps-windows-11/). This is easy to reverse.

## Common mistakes

- Deleting the program folder manually. This leaves services and settings behind and can make the proper uninstall fail.
- Removing drivers or runtime packages you don't recognize. Other programs may need them.
- Using unknown "uninstaller" tools from ads.
- Resetting the whole PC because of one app. A [factory reset](https://www.m365.fm/community/u/mirko-p/blog/how-to-factory-reset-windows-11/) removes far more than you want and should be the last resort.

## Sources

- [Uninstall or remove apps and programs in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/uninstall-or-remove-apps-and-programs-in-windows-4b55f974-2cc6-2d2b-d092-5905080eaf98)
- [Repair apps and programs in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/apps/repair-apps-and-programs-in-windows)
- [Fix problems that block programs from being installed or removed (Microsoft Support)](https://support.microsoft.com/en-us/topic/fix-problems-that-block-programs-from-being-installed-or-removed-cca7d1b6-65a9-3d98-426b-e9f927e1eb4d)
- [winget uninstall command (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/package-manager/winget/uninstall)
- [winget list command (Microsoft Learn)](https://learn.microsoft.com/en-us/windows/package-manager/winget/list)
