---
title: "OneDrive shortcut sync errors and how to fix them safely"
summary: "Fix “Unable to sync shortcut” or “You're already syncing a shortcut” in OneDrive. Identify the conflicting folder and keep the original SharePoint files safe."
status: approved
publish: false
author: mirko-p
date: 2026-12-28
render: v2
topics: [onedrive, sharepoint]
faq:
  - q: "Does removing the shortcut delete my team's files?"
    a: "Using Remove shortcut leaves the shared folder and its files in place. Deleting files inside that folder can affect everyone with access."
  - q: "Can I keep a shortcut on one computer and sync the same library on another?"
    a: "A shortcut follows your OneDrive account across devices. The Sync command establishes a connection on a particular device. Check all affected devices before changing methods."
  - q: "What if I cannot tell which folder is the original?"
    a: "Stop before deleting anything. Open the source in SharePoint and have the site owner confirm the library and folder path."
---

Imagine you added a shortcut to **Projects/Atlas** last month. Today you added **Projects** as well. The Atlas files now appear through two paths, and OneDrive reports a problem. The folder name alone will not tell you which connection to change.

## Match the message to the conflict

| What OneDrive says | What to check | What to keep |
|---|---|---|
| Unable to sync shortcut | Is the folder already inside a parent folder that has a shortcut? | Keep the parent shortcut if it covers everything you need. |
| You're already syncing a shortcut to a folder from this shared library | Are you using Sync on a library that contains a shortcut target? | Choose one access method for that library. |

Before changing anything, save open documents. Check the latest edits on the SharePoint website. If the cloud copy is older, protect your unsynced work in an approved location and resolve the difference with the owner.

## Find a shortcut you cannot see

1. Sign in to OneDrive on the web with the account named in the error.
2. In the search box, enter **ProgID:"AddToOneDrive.MountPoint"**. Microsoft documents this search in its [shortcut troubleshooting guide](https://support.microsoft.com/en-us/onedrive/onedrive-sync-app-error-unable-to-sync-shortcut).
3. Compare the results with the two folder paths in the warning. Open the source library separately so you can confirm which files should remain.

## Case 1. Both the parent and child have shortcuts

In the Projects example, open **My files** and select the shortcut to **Atlas**. Use **Remove shortcut** on that link. Open **Projects** and make sure Atlas is still there. Do not select the files inside Atlas or use a general Delete command.

Check File Explorer after OneDrive has finished processing the change. Open a file through Projects and compare its modified time with the original on the web.

## Case 2. A library sync conflicts with a shortcut

If you want the entire library, remove the conflicting shortcut from My files, wait for the change to sync and start **Sync** from the SharePoint library. If the shortcut is all you need, cancel the new library sync request.

If the library is already synced, follow [Microsoft's steps to stop syncing a library](https://support.microsoft.com/en-us/office/stop-syncing-a-library-with-the-onedrive-for-work-or-school-app-a7e41f1f-3a98-4ca7-9443-f10250688330) before changing methods. A disconnected local folder can still contain files. Confirm the cloud copy before cleaning it up.

## If OneDrive still reports a conflict

Collect the exact message, the library URL, the two paths and the account in use. Ask the site owner to check the folder relationship. Microsoft's [library conflict article](https://learn.microsoft.com/troubleshoot/sharepoint/sync/cannot-sync-shortcut-folder) explains the restriction. For the trade-offs between methods, see [SharePoint sync or a OneDrive shortcut](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-sync-vs-add-shortcut-to-onedrive/).

## Listen before changing the team setup

[OneDrive sync explained](https://www.m365.fm/show/episodes/onedrive-sync-simply-explained/) covers the connection between the cloud and local files. [Sync or shortcuts](https://www.m365.fm/show/episodes/stop-syncing-onedrive-use-shortcuts/) looks at how the choice affects colleagues who switch computers.
