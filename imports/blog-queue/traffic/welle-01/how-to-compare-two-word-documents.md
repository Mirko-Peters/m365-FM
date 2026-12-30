---
title: "How to Compare Two Word Documents"
summary: "Compare two Word documents with Review, Compare to see every difference as tracked changes, merge copies from reviewers, or view files side by side."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [word, microsoft-365-apps]
keypoints:
  - "Review, Compare creates a new document that shows the differences as tracked changes. The two source files stay unchanged."
  - "Use Compare for one old and one new version. Use Combine to collect edits from several reviewers."
  - "Keep the default option to show results in a new document, so that neither original is modified."
  - "View Side by Side shows two files next to each other and can scroll them together, but it does not mark differences."
  - "Word for Mac offers the comparison and combine options in the Compare menu on the Review tab."
faq:
  - q: "How do I compare two Word documents?"
    a: "On the Review tab, choose Compare and the option to compare two versions. Select the original and the revised file, keep the results in a new document and select OK. Word shows the differences as tracked changes that you can accept or reject."
  - q: "What is the difference between Compare and Combine in Word?"
    a: "Compare is meant for two versions of one document. Combine merges revisions from different reviewers into one file and can be repeated for each further copy. For feedback from several people, use Combine."
  - q: "Does comparing change my original files?"
    a: "Not when the results go to a new document, which is the default. If you choose to show the changes in the original or the revised document, that file is modified, so keep a copy."
---
To compare two Word documents, open **Review** > **Compare** and choose the option to compare two versions of a document. Select the **original** and the **revised** file, then select **OK**. Word opens a new document that shows every difference as a tracked change. Your two source files stay as they were.

This works even if nobody used Track Changes while editing. It is useful for contract drafts, policy updates and any file that someone returned by email.

## Compare on Windows

1. Open [Word](https://www.m365.fm/entity/word/). You can open both files first, or pick them in the dialog.
2. Go to the **Review** tab. In the **Compare** group, select **Compare**.
3. Choose **Compare two versions of a document (legal blackline)**.
4. Under **Original document**, pick the older file.
5. Under **Revised document**, pick the newer file.
6. Select **More** if you want to choose what is compared, such as comments, formatting or text, and whether changes show by word or by character.
7. Keep the results in a **New document**.
8. Select **OK**.

If one of the files already has tracked changes, Word shows a message. Select **Yes** to accept them for the comparison. With **New document** selected, the source files are not changed.

## Compare on Mac

1. Open one of the two versions.
2. On the **Review** tab, select **Compare** > **Compare Documents**.
3. Select the original file and the revised file, then select **OK**.

Word creates a new copy with the differences marked. The original is left as it is. To merge two copies, choose **Compare** > **Combine Documents** instead. These menu names come from Word 2019 for Mac and may differ slightly in newer versions.

## Which tool fits your case?

| Situation | Tool | Result |
|---|---|---|
| Old version and new version | **Compare** | New file with tracked differences |
| Edits from several reviewers | **Combine** | One file with everyone's revisions |
| Quick visual check | **View Side by Side** | Two windows, no marks |

## Merge copies from several reviewers

1. Go to **Review** > **Compare** > **Combine**.
2. Under **Original document**, choose the copy you sent out.
3. Under **Revised document**, choose the first reviewer's copy.
4. In **Label unmarked changes with**, type that reviewer's name.
5. Select **More**, then under **Show changes in** choose **New document**.
6. Select **OK**.
7. Save the combined file under a new name.
8. For each further copy, run **Combine** again. Use the saved combined file as the original, pick the next copy as the revised document and choose **Show changes in** > **Original document**.

Step 8 writes into the combined file. Do not select the copy you first sent out there, or Word changes that file.

To hide the source panes, use **Review** > **Compare** > **Show Source Documents** > **Hide Source Documents**.

## View two documents side by side

1. Open both files.
2. On the **View** tab, in the **Window** group, select **View Side by Side**.
3. Keep **Synchronous Scrolling** on to move both together, or turn it off.

Select **View Side by Side** again to close the view.

## Work through the results

Use **Next** and **Previous** on the Review tab, then **Accept** or **Reject** each change. Save the result under a new name. Our guide on [how to track changes in Word](https://www.m365.fm/community/u/mirko-p/blog/how-to-track-changes-in-word/) explains the markup views.

## If it doesn't work

**Everything is marked as changed.** Check that you picked two versions of the same document. Large formatting differences can also add many marks. Under **More**, turn off the formatting comparison and compare again.

**No differences appear.** You may have chosen the same file twice, or the view is set to **No Markup**. Switch to **All Markup**.

**Original and revised look reversed.** Deletions and insertions swap when the files are in the wrong order. Run the comparison again.

**The Compare button is grayed out.** From general experience, file protection can cause this. In Word for Windows, check **Review** > **Restrict Editing**, or ask the owner for an unprotected version.

**One file is a PDF.** Open the PDF in Word first. Word makes an editable copy and leaves the PDF unchanged. Save that copy and compare it. The layout may differ, and footnotes, comments or tracked changes may not convert well, so some marks can come from the conversion.

## Common mistakes

- Writing the results into the original file without a backup.
- Accepting all changes before reading them.

To avoid separate copies next time, share one file from [OneDrive](https://www.m365.fm/community/u/mirko-p/blog/how-to-sync-onedrive/) and let reviewers edit and comment in it. Version history then keeps earlier versions.

## Sources

- [Compare document differences using the legal blackline option (Microsoft Support)](https://support.microsoft.com/en-US/Word/compare-document-differences-using-the-legal-blackline-option)
- [Combine document revisions (Microsoft Support)](https://support.microsoft.com/en-US/Word/combine-document-revisions)
- [Compare and merge two versions of a document (Microsoft Support)](https://support.microsoft.com/en-US/Word/compare-and-merge-two-versions-of-a-document)
- [View and compare documents side by side (Microsoft Support)](https://support.microsoft.com/en-US/Word/view-and-compare-documents-side-by-side)
- [Opening PDFs in Word (Microsoft Support)](https://support.microsoft.com/en-us/word/opening-pdfs-in-word)
