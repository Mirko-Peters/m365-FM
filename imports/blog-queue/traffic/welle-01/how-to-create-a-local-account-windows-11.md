---
title: "How to Create a Local Account in Windows 11"
summary: "Create a local account in Windows 11 in Settings, Accounts, Other users. Add admin rights, use PowerShell, or switch your own account to a local one."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, powershell]
keypoints:
  - "Go to Settings, Accounts, Other users, select Add account, then choose to add a user without a Microsoft account."
  - "New accounts should stay standard users unless they really need administrator rights."
  - "Your own Microsoft account can be switched to a local account under Accounts, Your info."
  - "Create a password reset disk for a local account, because a forgotten password is hard to recover."
  - "Save your BitLocker recovery key before you change how you sign in."
faq:
  - q: "Can I create a local account without a Microsoft account?"
    a: "Yes. On a PC that is already set up, go to Settings, Accounts, Other users, select Add account, then I don't have this person's sign-in information, then Add a user without a Microsoft account."
  - q: "Can I turn my Microsoft account into a local account?"
    a: "Yes. Go to Settings, Accounts, Your info and select Sign in with a local account instead. Enter a user name, password and hint, then sign out and sign in again."
  - q: "How do I make the local account an administrator?"
    a: "Open Settings, Accounts, Other users, open the account, select Change account type and choose Administrator."
---
To create a local account in Windows 11, open **Settings** > **Accounts** > **Other users**, select **Add account**, then **I don't have this person's sign-in information**, then **Add a user without a Microsoft account**. Enter a name and password. You need to be signed in as an administrator.

## Add a local account for another person

1. Open **Settings** > **Accounts** > **Other users**. Some builds label it **Other user**.
2. Next to **Add other user**, select **Add account**.
3. Select **I don't have this person's sign-in information**.
4. Select **Add a user without a Microsoft account**.
5. Enter the user name and password, then follow the prompts.

Microsoft recommends a Microsoft account for signing in. A local account is still useful for a family member, a shared PC or a separate admin account.

## Give the account administrator rights

1. On the same page, open the account.
2. Next to **Account options**, select **Change account type**.
3. Choose **Administrator** and select **OK**.

An administrator can change settings, install software and reach all files. Keep the number of administrators small. A standard user is the safer default.

## Switch your own account to a local account

1. Go to **Settings** > **Accounts** > **Your info**.
2. Select **Sign in with a local account instead**.
3. Enter a user name, password and password hint. The name must differ from other accounts on the PC.
4. Select **Next**, then **Sign out and finish**.

Before you switch:

- Save your work.
- As a precaution, save your BitLocker recovery key somewhere outside the PC. See [where to find the BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/).
- In general experience, you may have to sign in again to apps such as OneDrive or the Store.

## Create the account with a command

Admins can create accounts from an elevated Command Prompt. The `*` makes Windows ask for the password, so it doesn't appear on screen:

```
net user alex * /add /fullname:"Alex Meyer"
```

To add that account to the administrators group, use PowerShell as administrator:

```
Add-LocalGroupMember -Group "Administrators" -Member "alex"
```

In general experience, the group name is translated on some language versions of Windows. The security ID of the group is the same everywhere, so this command avoids the name:

```
Add-LocalGroupMember -SID "S-1-5-32-544" -Member "alex"
```

These PowerShell account commands are not available in 32-bit PowerShell on a 64-bit system.

## Local account or Microsoft account?

| Topic | Local account | Microsoft account |
|---|---|---|
| Sign-in name | A user name on this PC | An email address |
| Where it works | Only on this PC | Across devices and Microsoft services |
| Forgotten password | Reset disk prepared in advance | Online recovery |

Choose a local account when a person should use only this PC, or when you want a separate account for admin tasks. Choose a Microsoft account when the person needs synced settings, Microsoft services or easier recovery. As general advice, set up a child's account through Microsoft family features instead of using an unprotected local account.

## Protect the password

A local account has no online password reset. Create a reset disk as soon as the account exists.

1. Sign in with the local account.
2. Plug in a USB flash drive.
3. Search Control Panel for **create password reset**.
4. Select **Create a password reset disk** and follow the steps.

Store the drive safely. Anyone who holds it can reset that password. You can also add a PIN for faster sign-in. See [PIN vs password in Windows Hello](https://www.m365.fm/community/u/mirko-p/blog/windows-hello-pin-vs-password-which-is-more-secure/).

## Problems when you add an account

- **No Other users page or no Add account button.** You may not be an administrator, or your organization manages accounts.
- **Windows asks for an email address.** Select the link that says you don't have the person's sign-in information.
- **The name is taken.** Pick a different user name.
- **You want a different name later.** See [how to change the user name in Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-change-user-name-windows-11/).

## Remove an account

To remove an account, open it on the **Other users** page and select **Remove** next to **Account and data**. This deletes that person's sign-in information and data on the PC. It doesn't delete their Microsoft account. Copy their files first.

## Common mistakes

- Using an administrator account for everyday browsing.
- Deleting your only other administrator account.

## Sources

- [Create a local user or administrator account in Windows (Microsoft Support)](https://support.microsoft.com/en-au/windows/create-a-local-user-or-administrator-account-in-windows-20de74e0-ac7f-3502-a866-32915af2a34d)
- [Switch between a local account and a Microsoft account (Microsoft Support)](https://support.microsoft.com/en-au/windows/switch-your-windows-10-device-to-a-local-account-eb7e78a9-88ee-9bc3-8f06-831b56e339fd)
- [Create a password reset disk for a local account (Microsoft Support)](https://support.microsoft.com/en-us/windows/security/identity-signin/create-a-password-reset-disk-for-a-local-account-in-windows)
- [net user (Microsoft Learn)](https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/net-user)
- [Add-LocalGroupMember (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.localaccounts/add-localgroupmember?view=powershell-5.1)
