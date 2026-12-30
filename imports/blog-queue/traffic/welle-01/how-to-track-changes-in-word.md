---
title: "How to Track Changes in Word (and Remove Them)"
summary: "Track changes in Word from the Review tab, choose a markup view, lock tracking, and accept or reject changes before you share the final file."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [word, microsoft-365-apps]
keypoints:
  - "Turn tracking on with Review, Tracking, Track Changes. You can track everyone's edits or just your own."
  - "Lock Tracking adds a password so that others can't switch tracking off."
  - "No Markup only hides changes. They stay in the file until someone accepts or rejects them."
  - "Use Accept All Changes or Reject All Changes to finish a review in one step."
  - "Before you send a final file, run Inspect Document to check for leftover changes and comments."
faq:
  - q: "How do I turn on track changes in Word?"
    a: "Open the Review tab and select Track Changes in the Tracking group. New deletions appear with a strikethrough and new text is underlined, with a color for each author. Select the same button again to turn tracking off. Existing changes stay in the document."
  - q: "How do I remove all tracked changes in Word?"
    a: "On the Review tab, open the Accept menu and choose Accept All Changes, or open the Reject menu and choose Reject All Changes. Turning off Track Changes or choosing No Markup does not remove them."
  - q: "Why can't I turn off Track Changes?"
    a: "Tracking may be locked with a password. Ask the person who locked it. If the file was shared with you for review only, you can add comments and suggestions but not edit directly. Ask the owner for edit permission."
---
To track changes in Word, open the **Review** tab and select **Track Changes** in the **Tracking** group. Every later edit is marked, so others can see what was added or removed. To finish, use **Review** > **Accept** > **Accept All Changes**, or **Reject** > **Reject All Changes**. Turning tracking off alone does not remove the marks.

This guide uses the desktop version of [Word](https://www.m365.fm/entity/word/). In Word for the web, open the mode menu at the top right and choose **Reviewing** to track your edits, or **Editing** to edit without tracking.

## Turn tracking on

1. Open the document.
2. Go to **Review** > **Tracking** > **Track Changes**.
3. Choose **For Everyone** to track all editors, or **Just Mine** to track only your own edits, if your version offers the choice.
4. Edit as usual.

Deleted text is struck through and new text is underlined. Each author gets a color.

### Lock tracking

If reviewers should not be able to switch tracking off, open the **Track Changes** menu and choose **Lock Tracking**. Enter a password and keep it somewhere safe. Treat this as a review control, not as file security.

## Choose how changes look

On the **Review** tab, open the list that shows the current view, for example **All Markup**.

| View | What you see |
|---|---|
| Simple Markup | A red line in the margin where something changed |
| All Markup | All changes, with a color per reviewer |
| No Markup | The text as if all changes were applied |
| Original | The text before the changes, with no marks |

Under **Show Markup** you can filter by insertions, formatting or specific people. **Balloons** lets you show revisions in the margin or inline. Balloons need Print Layout or Web Layout view.

The **Reviewing Pane** lists the remaining changes and comments. You can open it vertically or horizontally.

## Accept or reject changes

One at a time:

1. Click at the start of the document.
2. On the **Review** tab, select **Accept** or **Reject**.
3. Word moves to the next change. Repeat until none are left.

Use **Next** and **Previous** to look through changes without deciding.

All at once (save a copy first, so that you can still see who changed what):

1. Open the **Accept** menu and choose **Accept All Changes**.
2. Or open the **Reject** menu and choose **Reject All Changes**.

From general experience, the desktop menu also has **Accept All Changes and Stop Tracking**, which does both at once. If you filtered reviewers, **Accept All Changes Shown** handles only what you currently see.

Comments are separate from tracked changes. Check them too.

## Before you send the file

**No Markup** only hides changes. The next person who opens the file can see them again. To check a final version:

1. Save a copy.
2. Go to **File** > **Info** > **Check for Issues** > **Inspect Document**.
3. Review the results for tracked changes, comments, hidden text and personal information.

## Print without markup

Open **File** > **Print**, open the list under **Settings** that says **Print All Pages**, and clear **Print Markup**. This changes the printout only. The changes remain in the file.

## If it doesn't work

**Track Changes is grayed out.** The document may be protected or read-only. In Word for Windows, open **Review** > **Restrict Editing**. If protection is on, **Stop Protection** removes it, but you may need the password. Otherwise ask the owner for edit access.

**You can't turn it off.** Tracking may be locked, or the file was shared for review only. Ask the owner for the password or for edit permission.

**Changes are not visible.** The view is probably **No Markup**. Switch to **All Markup** and check **Show Markup**.

**Two people sent separate edited copies.** Merge them first, as described in [how to compare two Word documents](https://www.m365.fm/community/u/mirko-p/blog/how-to-compare-two-word-documents/).

If you do not want to use Copilot while you edit, see [how to turn off Copilot in Word](https://www.m365.fm/community/u/mirko-p/blog/how-to-turn-off-copilot-in-word/).

## Common mistakes

- Turning tracking on after the edits were already made. Earlier edits are not marked. Compare the two versions instead.
- Accepting all changes without reading them.
- Forgetting to check the comments.

For a shared draft, keep one copy in [OneDrive](https://www.m365.fm/community/u/mirko-p/blog/how-to-sync-onedrive/) or SharePoint so that everyone works in the same file and nobody has to email copies.

## Sources

- [Track changes in Word (Microsoft Support)](https://support.microsoft.com/word/training/track-changes-in-word)
- [Accept or reject tracked changes in Word (Microsoft Support)](https://support.microsoft.com/en-US/Word/accept-or-reject-tracked-changes-in-word)
- [Track Changes in Word for the web (Microsoft Support)](https://support.microsoft.com/en-us/word/can-i-use-track-changes-in-word-for-the-web)
- [Review mode in Word (Microsoft Support)](https://support.microsoft.com/en-us/word/review-mode-in-word)
- [Allow changes to parts of a protected document (Microsoft Support)](https://support.microsoft.com/en-us/word/allow-changes-to-parts-of-a-protected-word-document)
