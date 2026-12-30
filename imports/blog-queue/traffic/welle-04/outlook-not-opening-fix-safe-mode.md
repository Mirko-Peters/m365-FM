---
title: "Outlook Not Opening? Start Safe Mode and Fix It"
summary: "Outlook not opening? Start classic Outlook in safe mode, disable add-ins, make a new profile or repair Office. Separate steps for new Outlook."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [outlook, microsoft-365-apps]
keypoints:
  - "Press Windows+R, type outlook /safe and select OK to start classic Outlook in safe mode."
  - "If safe mode works, an add-in is the likely cause. Disable COM add-ins one by one."
  - "If safe mode fails, try a new Outlook profile, then repair Office."
  - "Safe mode steps apply to classic Outlook. For new Outlook, end the task, repair the app or reinstall it."
faq:
  - q: "How do I start Outlook in safe mode?"
    a: "Press Windows key+R, type outlook /safe and select OK. Accept the default profile if asked."
  - q: "Outlook opens in safe mode but not normally. What now?"
    a: "An add-in is likely the cause. Go to File, Options, Add-ins, choose COM Add-ins and Go, clear the check boxes, restart, then turn them on one at a time."
  - q: "Does new Outlook have safe mode?"
    a: "Yes, but with another command: olk.exe --safe. Microsoft recommends using it together with Microsoft Support. Before that, end the task and repair the app. The command outlook /safe is for classic Outlook only."
---
If classic Outlook will not open, press **Windows key+R**, type `outlook /safe` and select **OK**. Accept the default profile. If Outlook starts, an add-in is the likely cause. Disable your add-ins and turn them back on one at a time. If safe mode fails too, try a new profile and repair Office.

These steps are for classic Outlook. New Outlook has its own section below. Outlook on the web lets you read mail while you fix the desktop app.

## 1. Restart and start in safe mode

1. Restart your computer. This also ends any Outlook process that is still running.
2. Press **Windows key+R**.
3. Type `outlook /safe` in the **Open** box and select **OK**.
4. In the profile window, keep the default profile and select **OK**. Enter your password if asked.

With a Microsoft 365 business account, you can also run Microsoft's startup troubleshooter for classic Outlook. The first source below links to it.

## 2. Disable add-ins

If safe mode works:

1. Select **File** > **Options** > **Add-ins**.
2. In the **Manage** box, choose **COM Add-ins** and select **Go**.
3. Write down which add-ins are selected.
4. Clear the check boxes and select **OK**. Do not select Remove.
5. Select **File** > **Exit** and start Outlook normally.
6. Turn add-ins back on one at a time until the problem returns. That one is the cause.

Update that add-in or ask its vendor. In a work environment, ask IT before you disable security or business add-ins.

## 3. Reset the navigation pane

This command removes all your changes to the navigation pane, such as favorites and custom groups. Note them first.

If Outlook stops while loading the folder view, close Outlook, press **Windows key+R**, type `outlook.exe /resetnavpane` and select **OK**. Run this on each computer where the problem happens.

## 4. Create a new profile

A damaged profile can stop classic Outlook from starting. A second profile lets you test this.

**Before you start:** keep the old profile. Deleting a profile is permanent and removes its offline cached content. Back up your .pst data files first. With a POP account, your mail may exist only on this computer.

1. Hold **Shift** while you start Outlook. You can also press **Windows key+R** and run `Outlook.exe /profiles`.
2. In the profile window, select **Options**, then **New**.
3. Enter a name, select **OK** and add your email account.
4. Start Outlook with the new profile.

If Outlook does not reach this window, open **Control Panel** > **Mail** > **Show Profiles** and select **Add**. If Outlook opens normally with the new profile, the old profile was the problem. Delete the old one only when all your mail is in the new one. See [Outlook will not start or opens the wrong profile](https://www.m365.fm/community/u/mirko-p/blog/outlook-will-not-start-or-opens-wrong-profile-fixes/) for profile fixes.

## 5. Repair the data file or Office

**Data file:** copy your .pst file to a safe place first. Then close Outlook and run the Inbox Repair Tool, `scanpst.exe`. Microsoft explains where to find it in [Repair Outlook Data Files](https://support.microsoft.com/en-us/outlook/repair-outlook-data-files-pst-and-ost). It cannot restore everything, and you may need to run it several times. An .ost file of an Exchange account is a local copy that Outlook builds again from the server.

**Office:** on Windows 11, the repair options are usually under **Installed apps** > **Modify**.

1. Open **Start** > **Settings** > **Apps** > **Installed apps**.
2. Select the three dots next to Microsoft 365 or Office, then **Modify**.
3. Choose **Quick Repair** and follow the prompts.
4. If that does not help, choose **Online Repair**.

Quick Repair is faster but only replaces damaged files. Online Repair does more. It repairs the whole Office suite, so save your work and close all Office apps.

## New Outlook for Windows

1. Right-click **Start**, open **Task Manager**, select **Microsoft Outlook** and select **End task**. Then open the app again.
2. Right-click **Start** and select **Installed apps**. Search for Outlook, open the three dots next to **Outlook (new)** and select **Advanced options**. Choose **Repair**. This keeps the app's data.
3. If repair does not help, choose **Reset** on the same page. **Warning:** a reset deletes the app's data. In general experience, you must then add your accounts again, and mail on the server is not affected.
4. Uninstall new Outlook from the Start menu and install it again from the Microsoft Store.

New Outlook also has its own safe mode. Press **Windows key+R** and run `olk.exe --safe`. It starts without add-ins, .pst files and offline use, but keeps mail and calendar. Microsoft recommends doing this together with Microsoft Support. New Outlook has no separate profiles, so section 4 does not apply to it.

## Which fix first

| What you see | Try |
| --- | --- |
| Works in safe mode | Disable add-ins |
| Fails in safe mode | New profile, then repair |
| Stops on the folder view | Reset the navigation pane |
| New Outlook hangs | End task, repair, reinstall |

## If it still does not work

In general experience, these steps can help:

- Install pending updates for Windows and Office.
- Check whether the problem started after a new add-in, antivirus change or update.
- For work computers, send your IT team the exact error text.
- If Outlook opens but mail does not arrive, read [Outlook not receiving emails](https://www.m365.fm/community/u/mirko-p/blog/outlook-not-receiving-emails-fix/).

## Sources

- [I can't start Microsoft Outlook (Microsoft Support)](https://support.microsoft.com/office/d1f69da6-b333-4650-97bf-4d77bd7abb85)
- [Create a profile in classic Outlook for Windows (Microsoft Support)](https://support.microsoft.com/Outlook/create-an-outlook-profile)
- [Repair an Office application (Microsoft Support)](https://support.microsoft.com/en-us/office/repair-an-office-application-7821d4b6-7c1d-4205-aa0e-a6b40c5bb88b)
- [Repair Outlook, new Outlook app (Microsoft Support)](https://support.microsoft.com/en-gb/office/repair-outlook-9f7275f9-db3b-4fe0-995b-3aef18cde5c1)
- [Safe mode and recovery mode in new Outlook (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/troubleshoot/troubleshoot-overview-new-outlook)
