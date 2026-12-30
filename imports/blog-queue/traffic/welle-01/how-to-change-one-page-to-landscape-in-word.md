---
title: "How to Change One Page to Landscape in Word"
summary: "Change one page to landscape in Word: select the content, open Page Setup, choose Landscape and apply to Selected text. Or use two section breaks."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [word, microsoft-365-apps]
keypoints:
  - "Select the content for the wide page, open the Page Setup dialog on the Layout tab, choose Landscape and set Apply to: Selected text."
  - "Layout, Orientation changes the whole document when it has only one section, so it is not the tool for a single page."
  - "For full control, add a Next Page section break before and after the page, then set Landscape for This section."
  - "Orientation belongs to a section. Deleting a section break can change the orientation of the pages before it."
  - "On a Mac, the same settings are under Format, Document, Page Setup."
faq:
  - q: "How do I make just one page landscape in Word?"
    a: "Select everything that should be on that page. Open Layout, then the Page Setup dialog box. Choose Landscape. In the Apply to list, choose Selected text, then select OK. Word puts the selection on its own landscape page and leaves the rest in portrait."
  - q: "Why does the whole document turn landscape?"
    a: "Layout, Orientation applies to the current section, and a simple document has only one section. Undo, then use the Page Setup dialog with Apply to: Selected text, or add section breaks before and after the page first."
  - q: "How do I change the landscape page back to portrait?"
    a: "Click in the landscape section, open the Page Setup dialog, choose Portrait and apply it to This section. Deleting the section breaks also works, but the merged pages take the settings of the section that followed the break."
---
To change one page to landscape in Word, select the content that belongs on that page, go to **Layout** and open the **Page Setup** dialog box. Choose **Landscape**, set **Apply to** to **Selected text** and select **OK**. The selection moves to a landscape page and the rest of the document stays in portrait.

This is useful for a wide table, a chart or a large diagram. Methods 1 and 2 describe [Word](https://www.m365.fm/entity/word/) for Windows. The Mac steps come later in this article.

## Method 1: Apply to selected text

1. Select all the text, tables and pictures that should be on the wide page.
2. Go to the **Layout** tab.
3. Open the **Page Setup** dialog box with the small arrow in the corner of the Page Setup group.
4. Under **Orientation**, choose **Landscape**.
5. In the **Apply to** list, choose **Selected text**.
6. Select **OK**.

From general experience, Word adds a section break before and after the selection to make this work. Turn on **Home** > **Show/Hide** to see them.

Check the result. If some lines moved to a second landscape page, move them out of the section or adjust the content.

## Method 2: Add the section breaks yourself

This method is clearer when the page already exists, or when you want to control where it starts and ends.

1. Click right before the content of the wide page.
2. Go to **Layout** > **Breaks** and choose **Next Page**.
3. Click right after the content of the wide page.
4. Choose **Layout** > **Breaks** > **Next Page** again.
5. Click inside the middle section.
6. Open the **Page Setup** dialog box, choose **Landscape** and set **Apply to** to **This section**.
7. Select **OK**.

If the wide page is the first page of the document, you only need the break after it. If it is the last page, you only need the break before it. Choose **Next Page**, not **Continuous**, because the wide content needs its own page.

## Which option in Apply to?

| Apply to | What changes |
|---|---|
| Whole document | Every page |
| Selected text | Only the selection, on separate pages |
| This section | The section that holds the cursor |
| This point forward | Everything from the cursor to the end |

Use **This point forward** for an appendix that stays wide until the end of the file.

## Mac and Word for the web

On a Mac:

1. Select the content for the wide page.
2. On the **Format** menu, choose **Document**, then **Page Setup**.
3. Next to **Orientation**, choose landscape.
4. Next to **Apply to**, choose **Selected text** and select **OK**.

If you work in the browser and cannot find these options, open the file in the desktop app.

## Headers, footers and page numbers

A new section can have its own header and footer. By default they stay linked to the previous section, so your numbering should continue. If numbers restart or look wrong, open the footer and check **Link to Previous** and **Format Page Numbers**. Our guide to [page numbering from page 3](https://www.m365.fm/community/u/mirko-p/blog/how-to-add-page-numbers-in-word-start-on-page-3/) explains these settings.

## If it doesn't work

**The whole document turned landscape.** Press **Ctrl+Z**. You used **Layout** > **Orientation** in a document with one section.

**There is an empty page.** Look for a manual page break next to the section break and delete it. See [how to delete a page in Word](https://www.m365.fm/community/u/mirko-p/blog/how-to-delete-a-page-in-word/).

**The wrong pages changed.** Show formatting marks and confirm where the section breaks are. The cursor must be inside the section you want.

**The table is still cut off.** Click in the table and check its width and the page margins. A landscape page does not resize every table for you.

**The printout is still portrait.** Open **File** > **Print** and check that the preview shows the page in landscape. If the preview is right but the paper is not, check the settings of your printer or its manual.

## Common mistakes

- Selecting only part of a table before you apply **Selected text**.
- Deleting the break after the landscape page. The pages then take the layout of the section that followed it.
- Forgetting to check headers, footers and page numbers afterward.

## Sources

- [Change page orientation to landscape or portrait (Microsoft Support)](https://support.microsoft.com/en-us/word/training/change-page-orientation-to-landscape-or-portrait)
- [Print with landscape orientation in Word (Microsoft Support)](https://support.microsoft.com/en-US/Word/print-with-landscape-orientation-in-word)
- [Print a document in Word for Mac (Microsoft Support)](https://support.microsoft.com/en-us/word/print-a-document-in-word-for-mac)
- [Insert a section break (Microsoft Support)](https://support.microsoft.com/en-us/word/insert-a-section-break)
- [Delete a section break (Microsoft Support)](https://support.microsoft.com/en-US/Word/delete-a-section-break)
