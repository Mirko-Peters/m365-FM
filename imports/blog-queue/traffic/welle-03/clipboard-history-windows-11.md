---
title: "Clipboard History in Windows 11: Turn It On and Use Win+V"
summary: "Turn on clipboard history in Windows 11 with Win+V, paste older items, pin and clear them, sync between devices, and know the limits."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [windows-11]
keypoints:
  - "Press Windows logo key + V and select Turn on. You can also switch it on under Settings, System, Clipboard."
  - "History keeps up to 25 entries, each up to 4 MB, in text, HTML and bitmap formats."
  - "History is cleared on restart, except pinned items."
  - "Sync across devices needs the same Microsoft or work account on every device."
  - "Do not keep passwords in clipboard history. Clear it on shared PCs."
faq:
  - q: "How do I open clipboard history in Windows 11?"
    a: "Press Windows logo key + V. The first time, select Turn on. Then copy something and press the shortcut again to choose an item to paste."
  - q: "How many items does clipboard history keep?"
    a: "Up to 25 entries. Older unpinned items are removed automatically, and each item can be up to 4 MB."
  - q: "Does clipboard history survive a restart?"
    a: "Only pinned items do. The rest of the history is cleared when the PC restarts."
---
Clipboard history in Windows 11 keeps the items you copy in a list. Press **Windows logo key + V** and select **Turn on**. After that, the same shortcut lets you pick an older item to paste. You can also switch it on under **Settings** > **System** > **Clipboard**.

Without history, Windows keeps only the last thing you copied. With it, you can copy several things in a row and paste them one by one.

## Turn it on

1. Press **Windows logo key + V**.
2. Select **Turn on**.

Or go to **Start** > **Settings** > **System** > **Clipboard** and set **Clipboard history** to **On**. Clipboard history is off by default. History starts from this point, so things you copied before are not in the list (general experience).

**Before you turn it on:** passwords you copy can also land in the list, where anyone at your unlocked PC can read them. See "Protect sensitive data" below.

## Paste an older item

1. Copy what you need, as usual, with **Ctrl+C**.
2. Click where the text or picture should go.
3. Press **Windows logo key + V**.
4. Select the item.

## Pin, delete and clear

- **Pin:** Use the pin icon in the history list for text you reuse, such as an address or a standard reply. Pinned items stay after a clear and after a restart, until you remove them.
- **Delete one item:** Press **Windows logo key + V**, select **See more** (the three dots) next to the item, then select **Delete**.
- **Clear all:** Press **Windows logo key + V** and select **Clear all**, or go to **Settings** > **System** > **Clipboard** and select **Clear** under **Clear clipboard data**. The button in Settings clears this device and the cloud. Pinned items are kept, so delete a pinned password separately.

## Limits

Microsoft's page on [using the clipboard](https://support.microsoft.com/en-us/windows/using-the-clipboard-30375039-ce71-9fe4-5b30-21b7aab6b13f) sets these limits:

| Limit | Value |
| --- | --- |
| Entries in history | Up to 25 |
| Size per item | 4 MB |
| Formats | Text, HTML, bitmap |
| After a restart | Cleared, except pinned items |

Older unpinned items are removed automatically when the list is full. Large pictures may exceed the size limit and will not appear.

## Sync across devices

1. Go to **Settings** > **System** > **Clipboard**.
2. Turn on **Clipboard history across your devices**.
3. Choose **Automatically sync text that I copy**, or the manual option.

With the manual option, you press the sync button on each item in the Win+V list. Sign in with the same Microsoft or work account on every device.

Syncing means copied text leaves this PC, and that includes a copied password. If you handle sensitive data, choose manual sync or leave sync off. On work PCs, IT policies can limit or block these features.

## Protect sensitive data

Passwords, access codes and customer details can stay in the list. Do not pin them. Clear the history after you copy something sensitive, and keep the feature off on a PC that several people use with one account. A password manager that fills fields directly is safer than copy and paste.

## If it doesn't work

1. **Nothing happens with Windows logo key + V.** Check that clipboard history is on in Settings.
2. **An item is missing.** Check the limits: 4 MB per item, only text, HTML and bitmap, and 25 entries. Copy a short text as a test.
3. **Sync does not work.** Check that every device uses the same account and has sync turned on.
4. **The setting is grayed out.** On a work PC, your organization may control it. Ask IT.
5. **Pasting still fails in one app.** Try **Ctrl+V** in Notepad. If it works there, the problem is probably the app.

For other capture tasks, see [how to take a screenshot on Windows 11](https://www.m365.fm/community/u/mirko-p/blog/how-to-take-screenshot-on-windows-11/). Screenshots you copy can show up in the history as images. If you work with several windows while copying between them, [Snap layouts](https://www.m365.fm/community/u/mirko-p/blog/how-to-split-screen-windows-11-snap-layouts/) help. If you use a remote session, note that admins can restrict clipboard redirection, as described in this article on [controlling clipboard, drives and USB redirection](https://www.m365.fm/community/u/mirko-p/blog/context-based-redirections-controlling-clipboard-drives-and-usb-with-conditional-access/).

## Common mistakes

- Assuming history is permanent. Restarting removes unpinned items.
- Using it as a password store.

## Sources

- [Using the clipboard](https://support.microsoft.com/en-us/windows/using-the-clipboard-30375039-ce71-9fe4-5b30-21b7aab6b13f)
- [Keyboard shortcuts in Windows](https://support.microsoft.com/en-us/accessibility/windows/keyboard-shortcuts-in-windows)
