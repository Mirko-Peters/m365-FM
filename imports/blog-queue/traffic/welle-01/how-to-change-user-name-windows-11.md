---
title: "How to Change Your User Name in Windows 11"
summary: "Change your user name in Windows 11: edit the Microsoft account name, or rename a local account. Learn why the C:\\Users folder keeps its old name."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, powershell]
keypoints:
  - "For a Microsoft account, edit your name on the Your info page of your account online."
  - "For a local account, PowerShell can change the full name or rename the account."
  - "Name changes to a Microsoft account can take up to 24 hours to appear everywhere."
  - "Renaming an account does not rename the folder under C:\\Users."
  - "Don't rename the profile folder manually. Create a new account and move your files instead."
faq:
  - q: "How do I change the name on the Windows 11 sign-in screen?"
    a: "With a Microsoft account, change the name in your account online and sign in again. With a local account, change the full name, for example with Set-LocalUser in an elevated PowerShell window."
  - q: "Why does my C:\\Users folder still have the old name?"
    a: "The profile folder is created when the account first signs in. Changing the display name or account name later does not rename that folder."
  - q: "How long does a Microsoft account name change take?"
    a: "Microsoft says it can take up to 24 hours until the new name appears everywhere."
---
To change your user name in Windows 11 with a **Microsoft account**, sign in to your account online, open **Your info**, select **Edit name** and save. For a **local account**, open PowerShell as administrator and run `Set-LocalUser -Name "oldname" -FullName "New Name"`. Neither method renames your folder under `C:\Users`.

## Find out which account you use

Open **Settings** > **Accounts** > **Your info**. If you see an email address under your name, you use a Microsoft account. If the page says that you use a local account, your account is local. Work and school accounts are managed by your organization, so ask IT for a name change.

## Change a Microsoft account name

1. Sign in to your Microsoft account in a browser.
2. Open **Your info**.
3. Select the option to edit your name.
4. Enter the new name, complete the captcha and select **Save**.

It can take up to 24 hours until the change shows everywhere. Signing out of Windows and in again usually helps. The new name also applies to other Microsoft services that use this account. It doesn't change an Xbox gamertag. Avoid symbol fonts and unusual characters, which can prevent sign-in.

## Change a local account name

A local account has two names. The **full name** is what you usually see on the sign-in screen. The **account name** is the technical name used to sign in and in commands.

Open PowerShell or Terminal as administrator. First list the accounts:

```
Get-LocalUser
```

Change only the full name:

```
Set-LocalUser -Name "alex" -FullName "Alex Meyer"
```

Rename the account itself:

```
Rename-LocalUser -Name "alex" -NewName "alexm"
```

Sign out and sign in again. If you renamed the account, use the new account name from then on, for example in [Remote Desktop connections](https://www.m365.fm/community/u/mirko-p/blog/enable-remote-desktop-windows-11/) or network shares. These commands are not available in 32-bit PowerShell on a 64-bit system.

In general experience, you can also change a local account name in **Control Panel** under **User Accounts** with **Change your account name**. The Microsoft pages listed below don't describe those steps.

## What changes and what doesn't

| Item | Changes? |
|---|---|
| Name on sign-in screen and Start | Yes, after sign-out or sync |
| Local account name | Only with rename |
| Folder under C:\Users | No |
| Xbox gamertag | No |
| Computer name | No, that is a separate setting |

## About the C:\Users folder

Many people want the folder to match the new name. Renaming it manually, including registry edits, can break app paths and sign-in. A Microsoft Learn troubleshooting article warns not to use the manual rename on Windows 10 or later because it can stop `winget` from working.

This way is safer:

1. [Create a new local account](https://www.m365.fm/community/u/mirko-p/blog/how-to-create-a-local-account-windows-11/) with the name you want for the folder.
2. Make it an administrator if needed.
3. Sign in to it once so that Windows creates the folder.
4. Copy your documents, pictures and other files from the old account.
5. Reinstall or sign in to apps and check that everything works.
6. Remove the old account only after you have a backup.

Removing an account deletes its data on the PC.

## Before you rename an account

- Note the old account name. You may need it for scripts, scheduled tasks or saved network logins.
- Keep a second administrator account, so that you can get back in if something goes wrong.
- Save your BitLocker recovery key outside the PC.
- Tell people who connect to a shared folder on this PC that the name will change.

If you only want a different name on the screen, change only the full name. This change is smaller and easy to reverse.

## If the new name doesn't appear

- **The name didn't change.** Wait up to 24 hours for a Microsoft account, then sign out or restart.
- **Access is denied in PowerShell.** Start it with **Run as administrator**.
- **The options are grayed out.** A work or school policy probably controls the account.
- **You forgot the password after the change.** The password stays the same. Renaming doesn't reset it.

## Common mistakes

- Deleting the old account before you verify the copied files.
- Forgetting saved connections that still use the old account name.

## Sources

- [How to change your user account name (Microsoft Support)](https://support.microsoft.com/en-us/accounts-billing/manage/how-to-change-your-user-account-name)
- [Set-LocalUser (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.localaccounts/set-localuser?view=powershell-5.1)
- [Rename-LocalUser (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.localaccounts/rename-localuser?view=powershell-5.1)
- [Renaming a user account doesn't change the profile path (Microsoft Learn)](https://learn.microsoft.com/en-AU/troubleshoot/windows-client/user-profiles-and-logon/renaming-user-account-not-change-profile-path)
