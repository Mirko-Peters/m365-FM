---
title: "How to Turn Off Focused Inbox in Outlook"
summary: "Turn off Focused Inbox in new Outlook, classic Outlook, Outlook on the web and Mac, so all mail is in one list again. Admin steps included."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [outlook, outlook-web]
keypoints:
  - "New Outlook: View, View settings, Mail, Message List, then clear Sort messages into Focused and Other."
  - "Classic Outlook: open the Inbox, select the View tab, then select Show Focused Inbox to turn it off."
  - "Outlook on the web: Settings, Mail, Layout, then Don't sort my messages."
  - "Turning it off deletes nothing. It only removes the Focused and Other tabs."
  - "Admins can turn it off with PowerShell, but users can turn it back on."
faq:
  - q: "Will I lose emails if I turn off Focused Inbox?"
    a: "Turning it off changes how the Inbox is shown. Messages from both tabs appear in one list again. It does not delete them."
  - q: "How do I keep Focused Inbox but fix wrong sorting?"
    a: "Right-click a message, choose Move, then use Always move to Focused inbox or Always move to Other inbox for that sender."
  - q: "Why is there no Show Focused Inbox button in classic Outlook?"
    a: "Make sure you have your Inbox folder selected, then look on the View tab. The option is tied to the Inbox."
---
To turn off Focused Inbox in new Outlook, select **View**, **View settings**, **Mail**, **Message List** and clear **Sort messages into Focused and Other**. In classic Outlook, open your Inbox and select **View**, then **Show Focused Inbox**. In Outlook on the web, choose **Settings**, **Mail**, **Layout**, **Don't sort my messages**.

## Pick your app

| App | Where to go |
|---|---|
| New Outlook for Windows | View, View settings, Mail, Message List (or Layout) |
| Classic Outlook for Windows | View tab, Show Focused Inbox |
| Outlook on the web and Outlook.com | Settings, Mail, Layout |
| Outlook for Mac | View menu |

Focused Inbox splits your Inbox into two tabs, **Focused** and **Other**. It only affects the Inbox, not your other folders.

## New Outlook for Windows

1. Select **View**, then **View settings**.
2. Select **Mail**, then **Message List**.
3. Choose the account if you have more than one.
4. Clear the check box **Sort messages into Focused and Other**.
5. Select **Save**.

If you see no **Message List** entry, select **Mail**, then **Layout**, and change the sorting under **Focused Inbox**. Microsoft's help pages describe both places, so it depends on your version.

The setting applies per account, so repeat the steps for each account you use.

## Classic Outlook for Windows

1. Select your **Inbox** folder.
2. Open the **View** tab.
3. Select **Show Focused Inbox** so that it is no longer highlighted.

The tabs disappear and you see one list again. Select the button once more if you want the tabs back.

## Outlook on the web and Outlook.com

1. Select the **Settings** gear icon.
2. Select **Mail**, then **Layout**.
3. Under **Focused Inbox**, select **Don't sort my messages**.
4. Save if the page asks you to.

## Outlook for Mac

On the **View** menu, use **Turn on Focused Inbox**. It works as a switch, so selecting it again turns the feature off. Mobile apps have their own setting, so change it on your phone separately.

## Keep the tabs and correct the sorting

If only a few messages land in the wrong tab, you do not have to turn the feature off. In new Outlook:

1. Open the tab that holds the message and right-click it.
2. Select **Move**, then **Move to Focused inbox** or **Move to Other inbox** for this message only.
3. Choose **Always move to Focused inbox** or **Always move to Other inbox** to apply it to future mail from that sender.

For more control over where mail goes, use [rules in Outlook](https://www.m365.fm/community/u/mirko-p/blog/how-to-create-rules-in-outlook/). To deal with a sender you never want to see, [block the sender](https://www.m365.fm/community/u/mirko-p/blog/how-to-block-and-unblock-sender-in-outlook/) instead.

## What changes after you turn it off

New and old messages that were split between the two tabs are listed together in date order or in whatever sort order your Inbox uses. Your folders, rules and categories stay as they are. You can turn Focused Inbox on again at any time with the same setting.

## For admins: turn it off for users

In Exchange Online PowerShell, connect first, then run one of these.

For the whole organization:

`Set-OrganizationConfig -FocusedInboxOn $false`

For one user:

`Set-FocusedInbox -Identity tim@contoso.com -FocusedInboxOn $false`

Three points to know:

- Users can turn Focused Inbox on again in their own apps. This is a default, not a lock.
- The change applies after they close and restart Outlook.
- Outlook follows whichever setting was changed most recently, the organization one or the mailbox one.

## If it doesn't work

- **The tabs are still there:** Close and reopen Outlook. Check whether you changed the right account.
- **Gone on the PC, still on the phone or web:** Change the setting in that app too.
- **No option in classic Outlook:** Select the Inbox folder first.
- **Messages still seem missing:** Check Junk Email and your rules. Our guide to [Outlook not receiving emails](https://www.m365.fm/community/u/mirko-p/blog/outlook-not-receiving-emails-fix/) covers more causes.

## Common mistakes

- Confusing **Other** with **Junk Email**. Mail in Other is still in your Inbox.
- Turning off the setting for one account and expecting all accounts to change.

## Sources

- [Focused Inbox for Outlook (Microsoft Support)](https://support.microsoft.com/Outlook/mail/focused-inbox-for-outlook)
- [Turn the Focused Inbox on or off (Microsoft Support)](https://support.microsoft.com/en-gb/office/turn-the-focused-inbox-on-or-off-246f4af5-546a-4974-8481-a350bf9b7af4)
- [Change the look of your mailbox in Outlook.com and Outlook on the web (Microsoft Support)](https://support.microsoft.com/en-us/outlook/change-the-look-of-your-mailbox-in-outlook-com-and-outlook-on-the-web)
- [Configure Focused Inbox for your organization (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/admin/setup/configure-focused-inbox?view=o365-worldwide)
