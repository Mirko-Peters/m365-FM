---
title: "How to Change or Reset Your PIN in Windows 11"
summary: "Change a Windows 11 PIN you know, or reset a forgotten one from the sign-in screen or Settings. Includes notes for work and school PCs."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11, windows-hello-for-business]
keypoints:
  - "Change a known PIN under Settings, Accounts, Sign-in options, PIN (Windows Hello), Change PIN."
  - "If you forgot the PIN, select I forgot my PIN under the PIN box on the sign-in screen and verify your identity."
  - "The Windows Hello PIN is not your Microsoft account password, and each Windows device can have its own PIN."
  - "On work or school PCs, your organization may control PIN reset. Contact IT support if the link does not work."
  - "A default Windows Hello for Business reset deletes the existing keys and certificates in the Windows Hello container."
faq:
  - q: "How do I reset my Windows 11 PIN if I can't sign in?"
    a: "On the sign-in screen, select I forgot my PIN under the PIN box. Verify your identity with your Microsoft account password or a security code, then enter and confirm a new PIN. On a work or school PC, the screens can differ and your organization may control the reset."
  - q: "Does resetting my PIN change my Microsoft account password?"
    a: "No. The Windows Hello PIN is separate from your Microsoft account password, so the password stays as it is. Each Windows device can also have its own PIN. Change it on each PC where you want a new one."
  - q: "Can I change my PIN if I don't remember the current one?"
    a: "Not with Change PIN, because it asks for the current PIN. If you are already signed in, open Settings, Accounts, Sign-in options, PIN (Windows Hello) and select I forgot my PIN instead. Then follow the instructions to verify your identity and create a new PIN."
---
To change your PIN in Windows 11, open **Settings**, **Accounts**, **Sign-in options**, select **PIN (Windows Hello)**, then **Change PIN**. If you forgot it and can't sign in, select **I forgot my PIN** under the PIN box on the sign-in screen, verify your identity and set a new PIN.

Your Windows Hello PIN is not the same as your Microsoft account password. Each Windows device can have its own PIN. If you wonder why Windows asks for one at all, see [Windows Hello PIN vs password](https://www.m365.fm/community/u/mirko-p/blog/windows-hello-pin-vs-password-which-is-more-secure/).

## Which method do you need?

| Your situation | Where to start | What you need |
|---|---|---|
| You know the PIN | Settings, **Change PIN** | Your current PIN |
| Forgot it, but you are signed in | Settings, **I forgot my PIN** | A way to verify your identity |
| Forgot it and can't sign in | Sign-in screen, **I forgot my PIN** | Microsoft account password or security code |
| Work or school PC | Same places | Your work account; IT may control the reset |

## Change a PIN you know

1. Open **Settings**.
2. Select **Accounts**, then **Sign-in options**.
3. Select **PIN (Windows Hello)**.
4. Select **Change PIN**.
5. Enter your current PIN.
6. Enter the new PIN, confirm it and finish the dialog.

## Reset a forgotten PIN from the sign-in screen

Use this method if you can't get into Windows. On a work or school PC, read the section **Work or school PCs** below first.

1. On the Windows sign-in screen, find the PIN box.
2. Select **I forgot my PIN** under it.
3. Verify your identity with your Microsoft account password or a security code.
4. Enter your new PIN and confirm it.

If you don't see a PIN box, look for **Sign-in options** on the sign-in screen and select the PIN pad icon. In general experience, the reset also needs an internet connection, because Windows has to verify your account online.

### If you also forgot your Microsoft account password

Reset the password first. On the Microsoft account sign-in page, select the link for a forgotten password. Microsoft's instructions call it **Forgotten your password?**. Then follow the verification code steps in [Reset a forgotten Microsoft account password](https://support.microsoft.com/en-us/accounts-billing/manage/reset-a-forgotten-microsoft-account-password). Then go back to the PC and reset the PIN.

### If you use a local account

If you know the local account password, sign in with it and reset the PIN from Settings, as described in the next section.

If you forgot that password too, reset it first:

1. On the sign-in screen, select the arrow button on the password field.
2. Select **OK**, then **Reset password**.
3. Answer your security questions. If you made a password reset disk, select **Use a password reset disk instead**.

If neither works, ask someone with an administrator account on the PC to set a new password for you. See [Change or reset your local account password](https://support.microsoft.com/en-us/windows/security/change-or-reset-your-local-account-password-in-windows).

## Reset a forgotten PIN from Settings

If you can still sign in another way, such as with a password, you can reset the PIN from inside Windows.

1. Sign in to the PC.
2. Open **Settings**, **Accounts**, **Sign-in options**.
3. Select **PIN (Windows Hello)**.
4. Select **I forgot my PIN**.
5. Follow the instructions to verify your identity and create a new PIN.

## Work or school PCs

Your organization may control how PIN reset works. PCs that use Windows Hello for Business ask you to sign in and complete multifactor authentication before you can set a new PIN.

**Before you start:** the default reset deletes the keys and certificates stored in your Windows Hello container and creates a new sign-in key. If you use certificates for work, ask IT first.

From the sign-in screen, the steps depend on how the PC is joined:

- **Microsoft Entra joined:** select **I forgot my PIN**, choose an authentication option from the list, then follow the instructions.
- **Microsoft Entra hybrid joined:** select **I forgot my PIN**, enter your password, press Enter, then follow the instructions.

With the default reset type, a hybrid joined PC needs a connection to the company network to finish. If you are away from the office, ask IT before you start.

### Note for IT admins

Windows Hello for Business has two kinds of PIN reset. The feature works on Windows Pro, Enterprise and Education.

| Reset type | What happens | Setup |
|---|---|---|
| Destructive (default) | The old PIN and the keys and certificates in the Windows Hello container are deleted. A new sign-in key and PIN are created | None |
| Non-destructive | Keys are kept and only the PIN changes | Microsoft PIN Reset Service plus a client policy |

As a general precaution, check whether anything depends on those certificates before users run a destructive reset. Non-destructive reset needs a Microsoft Entra joined or hybrid joined device. With key trust on hybrid joined devices, only non-destructive reset works from above the lock screen.

To see what a PC supports, run `dsregcmd /status` and read the **CanReset** line under **User State**. `DestructiveOnly` means only the default reset is enabled. `DestructiveAndNonDestructive` means non-destructive reset is enabled too. The setup steps are in [PIN reset on Microsoft Learn](https://learn.microsoft.com/windows/security/identity-protection/hello-for-business/pin-reset).

## If it doesn't work

- **I forgot my PIN does nothing on a work or school PC.** Contact your IT support team. Reset may be limited by company settings.
- **You get an error while creating the new PIN.** Sign out of Windows, sign in again and retry.
- **Windows keeps asking you to create a PIN.** This can follow a security update or another Windows change. Create the PIN again, then check **Settings**, **Windows Update** for updates.
- **A work PC shows "We can't open that page right now".** On Microsoft Entra joined PCs, the sign-in page of your organization may not be on the list of allowed sites. Only IT can fix this.
- **You see a BitLocker recovery screen, not the sign-in screen.** That is a different lock. See [where to find your BitLocker recovery key](https://www.m365.fm/community/u/mirko-p/blog/bitlocker-recovery-key-where-to-find-it/).
- **You can't recover the Microsoft account.** Use the sign-in helper tool linked on Microsoft's account pages. Support agents can't send password reset links or change account details for you.

## Common mistakes

- Typing the Microsoft account password into the PIN box. They are two different secrets.
- Expecting the new PIN to work on your other PCs. Each device can have its own.
- Choosing **Change PIN** when you don't know the current one. Use **I forgot my PIN**.
- Resetting the whole PC because of a forgotten PIN. Try the steps above first. A PC reset removes apps and settings, and **Remove everything** also deletes your personal files. Before any reset, back up your files and have your BitLocker recovery key ready. See [Reset your PC](https://support.microsoft.com/en-us/windows/rejuvenate-your-pc-0ef73740-b927-549b-b7c9-e6f2b48d275e).

## Sources

- [Change or reset your PIN in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/security/change-or-reset-your-pin-in-windows)
- [Windows Hello common issues and troubleshooting tips (Microsoft Support)](https://support.microsoft.com/en-us/windows/security/windows-hello-common-issues-and-troubleshooting-tips)
- [PIN reset (Microsoft Learn)](https://learn.microsoft.com/windows/security/identity-protection/hello-for-business/pin-reset)
- [Reset a forgotten Microsoft account password (Microsoft Support)](https://support.microsoft.com/en-us/accounts-billing/manage/reset-a-forgotten-microsoft-account-password)
- [Change or reset your local account password in Windows (Microsoft Support)](https://support.microsoft.com/en-us/windows/security/change-or-reset-your-local-account-password-in-windows)
