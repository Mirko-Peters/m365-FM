---
title: "How to Switch Back to Classic Outlook From New Outlook"
summary: "Switch back to classic Outlook with the toggle, open both side by side, and fix it when the toggle is missing or new Outlook keeps opening."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [outlook]
keypoints:
  - "Turn off the New Outlook toggle and choose Switch back to classic Outlook."
  - "Help, then Go to classic Outlook, opens classic Outlook next to the new one."
  - "If there is no toggle, start Outlook (classic) from the Start menu."
  - "Classic Outlook must be installed and needs a license that includes it."
  - "Classic Outlook is supported until at least 2029, and Microsoft has not announced a date for the final cutover."
faq:
  - q: "Will I lose my emails if I switch back?"
    a: "In general experience, mail in Microsoft 365, Exchange and Outlook.com accounts stays on the server, so it is available in both apps. Check local data files separately."
  - q: "Why does New Outlook open again when I start classic Outlook?"
    a: "While the New Outlook toggle is on, opening classic Outlook redirects you to new Outlook. Turn the toggle off and choose to switch back, not only for this time."
  - q: "How long can I keep classic Outlook?"
    a: "Microsoft says classic Outlook is supported until at least 2029. Microsoft has not announced a date for the later cutover stage, which removes the option to switch back. Admins get at least 12 months of notice."
---
To switch back to classic Outlook, turn off the **New Outlook** toggle at the top of the window, submit the feedback form if it appears and select **Switch back to classic Outlook**. Classic Outlook then opens the next time you start Outlook. **Use classic Outlook this time** opens it only once.

## Method 1: the toggle

1. Open new Outlook.
2. Find the **New Outlook** toggle and turn it off.
3. Answer the feedback question if it appears.
4. Choose **Switch back to classic Outlook** to keep classic as your choice.

If you only choose **Use classic Outlook this time**, later starts send you back to new Outlook.

## Method 2: open classic Outlook beside new Outlook

In new Outlook, select **Help**, then **Go to classic Outlook**. This lets you use both, for example when you need a feature that new Outlook does not have yet.

You can also pin both. Type "Outlook" in the Start menu, right-click **Outlook** and **Outlook (classic)**, and choose **Pin to taskbar** or **Pin to Start**.

## Method 3: there is no toggle

1. Start **Outlook (classic)** from the Start menu, not from inside new Outlook. Choose the icon without a **New** label.
2. If it still redirects, set the registry value below.

**Back up the registry before you change it.** A wrong edit can cause problems.

1. Close Outlook.
2. Open **Registry Editor**.
3. Go to `HKEY_CURRENT_USER\Software\Microsoft\Office\16.0\Outlook\Preferences`.
4. Double-click **UseNewOutlook** and set the value to **0**.
5. Start **Outlook (classic)** from the Start menu.

On a work PC, ask IT before you edit the registry. Your company may manage these settings.

## Classic Outlook is not installed

If you find no **Outlook (classic)** in the Start menu, the toggle may not appear at all. Classic Outlook comes with Microsoft 365 plans that include the desktop apps, such as Microsoft 365 Personal, Family or Business Standard, and with one-time purchases such as Office Home & Business. A new Windows PC may only include new Outlook. Check which plan you have. Then use the **Download** button on Microsoft's page to [install classic Outlook](https://support.microsoft.com/Outlook/install-or-reinstall-classic-outlook-on-a-windows-pc), or ask your IT admin.

## What happens to your settings

When you first set up new Outlook, you could choose to import your accounts and settings from classic. In general experience, changes you made later in new Outlook do not all appear in classic. Check your signature, rules and accounts after you switch. Our guide shows [how to change your signature](https://www.m365.fm/community/u/mirko-p/blog/how-to-change-signature-in-outlook/), and if Outlook opens the wrong profile, see [startup and profile fixes](https://www.m365.fm/community/u/mirko-p/blog/outlook-will-not-start-or-opens-wrong-profile-fixes/).

## Check these things after switching

- Send a test message to yourself and confirm that it arrives.
- Open your calendar and check a shared calendar if you use one.
- Look at your signature and automatic replies.
- Open any .pst files you rely on.

If something is missing only in one of the two apps, note which one before you contact support.

## How long you can still go back

Microsoft describes the move to new Outlook in stages:

| Stage | Can you switch back? |
|---|---|
| Opt-in (current) | Yes |
| Opt-out (recommended to admins from March 2027) | Yes |
| Cutover (no date announced) | No |

In December 2026, Microsoft changed its guide: it will not move users automatically in the opt-out stage. Your organization decides if and when new Outlook becomes the default. If your admin turns on this migration, the switch can be offered again after you go back.

Admins receive at least 12 months of notice before cutover. Existing installations of classic Outlook are supported until at least 2029, with a subscription or a one-time purchase.

## If it doesn't work

- **The toggle is missing:** Classic Outlook may not be installed, or your organization has hidden the toggle. Admins can do that with a policy. Ask IT.
- **Classic will not start:** Try [safe mode](https://www.m365.fm/community/u/mirko-p/blog/outlook-not-opening-fix-safe-mode/) to rule out add-ins.

## Common mistakes

- Choosing **Use classic Outlook this time** and wondering why new Outlook returns.
- Uninstalling apps before checking that classic Outlook is installed and licensed.

## Sources

- [Toggle out of the new Outlook for Windows (Microsoft Support)](https://support.microsoft.com/en-us/outlook/toggle-out-of-the-new-outlook-for-windows)
- [Run new Outlook and classic Outlook side by side (Microsoft Support)](https://support.microsoft.com/office/a624c36d-c50f-43bc-9c8b-dd17b5690ffb)
- [Stages of migration to new Outlook for Windows (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/get-started/guide-product-availability)
- [Export emails, contacts, and calendar items using a .pst file (Microsoft Support)](https://support.microsoft.com/en-us/outlook/export-emails-contacts-and-calendar-items-to-outlook-using-a-pst-file)
