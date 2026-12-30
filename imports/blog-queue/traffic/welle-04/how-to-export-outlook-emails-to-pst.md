---
title: "How to Export Outlook Emails to PST (New and Classic)"
summary: "Export Outlook emails to a PST file: the steps for classic and new Outlook, which items are included, Outlook.com, Mac, and how to check the file."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [outlook]
keypoints:
  - "In classic Outlook, select File, Open & Export, Import/Export, Export to a file, then Outlook Data File (.pst)."
  - "In new Outlook, open Settings, Files, Export, select Get started and follow the wizard."
  - "New Outlook exports a whole mailbox, including calendars and contacts, or single folders. Since June 2026 it can also import all item types."
  - "A .pst password is not strong protection. Control who can reach the file."
  - "To export an Outlook.com mailbox, add the account to a desktop version of Outlook and export from there."
faq:
  - q: "Can I export to PST from new Outlook?"
    a: "Yes. Open Settings, then Files, then Export, select Get started and choose the mailbox or folders. A whole-mailbox export includes emails, calendars and contacts. Open the finished file and check it."
  - q: "Can I export from Outlook on the web?"
    a: "Microsoft's instructions for getting a .pst copy of an Outlook.com mailbox use a desktop version of Outlook. Add the account to classic or new Outlook for Windows and run the export there."
  - q: "Does exporting to PST delete my emails?"
    a: "In classic Outlook, an export creates a copy and leaves the mailbox as it is. New Outlook can also move emails while it exports. Read the wizard and choose to copy if you want to keep the originals. Check the .pst file before you delete anything."
---
To export Outlook emails to PST in classic Outlook, select **File**, **Open & Export**, **Import/Export**, **Export to a file**, **Next**, **Outlook Data File (.pst)**, pick the folder and a save location, then **Finish**. In new Outlook, go to **Settings**, **Files**, **Export**, select **Get started** and follow the wizard.

## Which Outlook do you have?

The two Windows apps work differently here. New Outlook has a **Settings** button and no **File** menu for this task. Classic Outlook has the **File** tab. Both can export email, calendars and contacts. Classic Outlook is the more established way for a full backup.

| App | Email to .pst | Calendar and contacts to .pst |
|---|---|---|
| Classic Outlook for Windows | Yes | Yes |
| New Outlook for Windows | Yes | Yes, with a whole-mailbox export |
| Outlook.com mailbox | Through a desktop Outlook app | Through a desktop Outlook app |
| Legacy Outlook for Mac | No, it creates .olm | No, it creates .olm |

Classic Outlook comes with Microsoft 365 plans that include desktop apps and with one-time Office purchases such as Office Home & Business.

## Export from classic Outlook

1. Select **File**, then **Open & Export**, then **Import/Export**.
2. Select **Export to a file**, then **Next**.
3. Select **Outlook Data File (.pst)**, then **Next**.
4. Select the folder to export. Choose the top of your mailbox if you want everything, then select **Next**.
5. Choose where to save the file and give it a clear name, for example with the date.
6. Select **Finish**.
7. If Outlook offers a password for the file, enter and confirm one or leave the boxes empty, then select **OK**.

Keep the option to include subfolders checked. In general experience, folders below the one you picked can otherwise be missing.

**A .pst password is not strong protection.** [Microsoft says](https://support.microsoft.com/en-us/outlook/set-a-password-to-help-protect-your-outlook-information) it is not meant to stop someone who deliberately tries to get at your data. It only keeps other people who share your PC from opening the file by accident. If you forget the password, Microsoft cannot recover it. For private mail, control who can reach the file itself, for example with a separate Windows account for each person.

## Export from new Outlook

1. Open **Settings**.
2. Select **Files**, then **Export**.
3. Select **Get started**.
4. Follow the wizard and choose the whole mailbox or only certain folders.

**Copy, do not move, if you want to keep your mail in the mailbox.** Since June 2026, new Outlook can also move emails while it exports them. Read each page of the wizard before you confirm.

A whole-mailbox export includes emails, calendars and contacts. New Outlook can also bring data back: **Settings**, **Files**, **Import** accepts email since March 2026, and calendar events, contacts and tasks since June 2026. Microsoft's help pages do not all show this yet, and some still list older limits. If your version has no **Import** entry, update it or use classic Outlook.

To open a .pst file in new Outlook, go to **Settings**, **Files**, **Outlook Data Files** and select **Add file**. This has conditions: classic Outlook must be installed too, both apps must be 32-bit or both 64-bit, and your account needs a Microsoft 365 subscription. It does not work in the ARM version of new Outlook.

## Export an Outlook.com mailbox

Add your Outlook.com account to a desktop version of Outlook, then run the export from the steps above. The file holds the email, contacts and calendar items that exist on the day you create it, within the limits of the app you use. Microsoft notes that you can also install classic Outlook for Windows and export in Reduced Functionality Mode without a subscription.

## Outlook for Mac

Legacy Outlook for Mac exports to an **.olm** file, which is a different format from .pst. Select **Tools**, then **Export**, choose the items and save the file. Since October 2026, legacy Outlook for Mac no longer works with Exchange Online mailboxes, according to [Microsoft](https://support.microsoft.com/en-us/outlook/end-of-support-for-legacy-outlook-for-mac). If the target system needs a .pst file, run the export on Windows with the same account added to Outlook.

## Check the file before you rely on it

In Outlook, open the .pst file and look through a few folders. Check that older messages and attachments are there.

A .pst file contains your mail in one place. Store it where only you can reach it, and keep a second copy on another drive. If you plan to delete mail afterwards to save space, verify the file first. Our guide on [fixing Outlook search](https://www.m365.fm/community/u/mirko-p/blog/outlook-search-not-working-fix/) helps if you cannot find a message you expected to see.

## If it doesn't work

- **No Import/Export option:** You are probably in new Outlook. Use the Settings path, or switch to classic Outlook. See [how to switch back to classic Outlook](https://www.m365.fm/community/u/mirko-p/blog/how-to-switch-back-to-classic-outlook/).
- **No Export in new Outlook:** Update the app first. In general experience, an organization can also block export for work accounts, so ask your IT admin.
- **Outlook will not start:** Fix that first with our guide to [Outlook startup and profile problems](https://www.m365.fm/community/u/mirko-p/blog/outlook-will-not-start-or-opens-wrong-profile-fixes/).

## Common mistakes

- Exporting single folders in new Outlook and expecting contacts and calendar in the file.
- Choosing to move instead of copy, so the emails leave the mailbox.
- Exporting only the Inbox and forgetting **Sent Items** and your own folders.
- Saving the only copy on the laptop you are about to reset.

## Sources

- [Export emails, contacts, and calendar items using a .pst file (Microsoft Support)](https://support.microsoft.com/en-us/outlook/export-emails-contacts-and-calendar-items-to-outlook-using-a-pst-file)
- [Back up your Outlook email (Microsoft Support)](https://support.microsoft.com/en-US/Outlook/back-up-your-outlook-email)
- [Release notes for new Outlook for Windows, Targeted Release (Microsoft Learn)](https://learn.microsoft.com/en-us/officeupdates/release-notes-outlook-new-targeted)
- [Open and find items in an Outlook Data File (Microsoft Support)](https://support.microsoft.com/en-us/outlook/open-and-find-items-in-an-outlook-data-file-pst)
- [Export your Outlook.com mailbox (Microsoft Support)](https://support.microsoft.com/en-US/Outlook/export-your-outlook-com-mailbox)
