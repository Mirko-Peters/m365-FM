---
title: "Microsoft Authenticator on a new phone without the old one"
summary: "Set up Microsoft Authenticator on a new phone for your work account. See when another sign-in method works and when you need an administrator to help."
status: approved
publish: false
author: mirko-p
date: 2026-12-28
render: v2
topics: [entra-id, mfa]
faq:
  - q: "Can I move my work account from an iPhone to Android using a backup?"
    a: "Authenticator backups can only be restored on the same device platform. Even on that platform, a work or school account needs a fresh registration."
  - q: "Will keeping my phone number move Authenticator approvals?"
    a: "Keeping your number may help if SMS was already allowed and registered. Authenticator approvals depend on the app registration on the phone."
  - q: "Can my help desk send me the old QR code?"
    a: "Ask for a secure way to register again. Generate a fresh code in your own Security info session. Never send anyone a photo of that code."
---

Your replacement phone shows your work email, yet the approval request still goes to the phone you traded in. Seeing the account name in the app only tells you which account it is. A successful test sign-in tells you which device can approve a request.

## Which route is available to you?

| What you still have | What to do next |
|---|---|
| Your old phone works | Use it to approve the sign-in to Security info. Keep it until the new phone passes a test. |
| A registered security key or another allowed method | Choose that option at sign-in and open Security info. |
| Only a signed-in browser | Try Security info there. A fresh verification may still be required. |
| No usable method | Contact your organization's help desk through a known channel. |

This guide covers a Microsoft 365 work or school account. A personal Microsoft account with the same email address has separate security settings. Check the organization shown on screen before you add a method.

## Register the new phone

1. On a computer you trust, open [Security info](https://mysignins.microsoft.com/security-info) for the work account. Complete the verification with the method you still have.
2. Select **Add sign-in method**, choose **Microsoft Authenticator** and follow the prompts until you see a QR code.
3. On the new phone, open Authenticator and select **+**, **Work or school account**, then **Scan a QR code**. Scan only the code you just generated.
4. Complete the test on the phone and finish the setup on the computer. Use a separate browser window to sign in again and check which phone receives the request.
5. After a successful test, remove the obsolete method from Security info. Keep a second approved method where your organization permits one.

If the setup option is missing, your organization may restrict where you register or which methods you can use. Give IT the exact message. Reinstalling the app will not change a policy.

## What to tell the help desk

A useful ticket reads “I replaced my phone. My work account asks for approval on the old device. I cannot complete another verification method. Please check my registered methods and help me register the replacement.”

Include the work address and whether the device was lost, stolen or wiped. Leave out passwords, one-time codes and QR codes. After verifying your identity, an authorized administrator can review the methods and, where enabled, issue a [Temporary Access Pass](https://learn.microsoft.com/en-us/entra/identity/authentication/howto-authentication-temporary-access-pass) for registration.

## What a backup can recover

Microsoft explains which [account details a backup restores](https://support.microsoft.com/authenticator/restore-account-credentials-from-microsoft-authenticator). Eligible one-time codes can return after a restore. For a work account, follow the [work or school setup steps](https://support.microsoft.com/authenticator/how-to-add-your-accounts-to-microsoft-authenticator). If the new device already passes the test but alerts arrive late, use the [Authenticator notification checklist](https://www.m365.fm/community/u/mirko-p/blog/how-to-fix-microsoft-authenticator-push-notification-delays/).

## A second way to sign in

The episode [Passkeys and FIDO2](https://www.m365.fm/show/episodes/passkeys-and-fido2/) explains how a security key works. Ask IT whether a separately registered key fits your organization's recovery policy.
