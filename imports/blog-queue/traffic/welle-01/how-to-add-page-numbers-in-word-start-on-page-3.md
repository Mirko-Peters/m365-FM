---
title: "How to Add Page Numbers in Word Starting on Page 3"
summary: "Start page numbers on page 3 in Word: add a section break, turn off Link to Previous, insert numbers and set Start at to 1. Includes Mac steps."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [word, microsoft-365-apps]
keypoints:
  - "Put a Next Page section break at the point where numbering should begin, using Layout, Breaks."
  - "Open the header or footer of the new section and turn off Link to Previous before you change any numbers."
  - "Under Page Number, Format Page Numbers, set Start at to 1 so that page 3 shows the number 1."
  - "Headers and footers are linked separately. Unlink the one that holds your page numbers."
  - "To hide only the number on the first page, Different First Page is enough and no section break is needed."
faq:
  - q: "How do I start page numbers on page 3 in Word?"
    a: "Click at the start of page 3 and choose Layout, Breaks, Next Page. Double-click the footer on page 3, turn off Link to Previous, add a page number, then open Format Page Numbers and set Start at to 1. Finally delete the number in the first section."
  - q: "Why do my page numbers disappear on all pages?"
    a: "The two sections are probably still linked. When Link to Previous is on, deleting the number on page 1 also removes it from page 3. Undo, turn off Link to Previous in the second section, then delete the number in the first section again."
  - q: "Can page 3 show the number 3 instead of 1?"
    a: "Yes. Follow the same steps but do not restart at 1. In Format Page Numbers, keep the option that continues from the previous section, or set Start at to 3."
---
To start page numbers on page 3 in Word, click at the start of page 3 and choose **Layout** > **Breaks** > **Next Page**. Double-click the footer on that page, turn off **Link to Previous**, add a page number and set **Format Page Numbers** > **Start at** to **1**. Then delete the number in the first section.

This works because Word numbers pages per section. The section break separates the front pages from the rest. Unlinking lets both parts have different footers. You need the desktop version of [Word](https://www.m365.fm/entity/word/) for this procedure.

## Steps on Windows

1. Turn on **Home** > **Show/Hide** (the paragraph symbol) so that you can see breaks.
2. Click at the very start of page 3.
3. Go to **Layout** > **Breaks** > **Next Page**.
4. Check page 3. If an empty page appeared, an old manual page break is still there. Delete it.
5. Double-click the footer (or header) on page 3.
6. Select **Link to Previous** to turn it off.
7. Choose **Page Number**, then a position and style.
8. Choose **Page Number** > **Format Page Numbers**.
9. Under **Start at**, enter **1** and select **OK**.
10. Go to the footer on page 1 or 2, select the page number and press **Delete**.
11. Select **Close Header and Footer** or press **Esc**.

Scroll through the document to check the result. Pages 1 and 2 should have no number, and page 3 should show 1.

## Steps on Mac

1. Place the cursor at the start of the first line where numbering should change.
2. Open **Layout** > **Breaks** > **Next Page**.
3. Double-click the header or footer on the new page.
4. Turn off **Link to Previous**.
5. On the **Header & Footer** tab, select **Page Number**, then **Page Number** again, and choose position and alignment.
6. Go to **Page Number** > **Format Page Numbers**, select **Start at** and enter **1**.
7. Delete the number in the first section and close the header and footer.

## Which method do you need?

| Goal | What to use |
|---|---|
| No number on page 1 only | **Different First Page** |
| No number on page 1, page 2 shows 1 | **Different First Page**, then **Start at** 0 |
| No numbers on pages 1 and 2, page 3 shows 1 | Section break, unlink, **Start at** 1 |
| Roman numerals first, then 1, 2, 3 | Section break, unlink, different **Number format** |

### Roman numerals on the front pages

Instead of deleting the numbers in the first section, add them there. Click in that section's footer, open **Format Page Numbers** and choose i, ii, iii in **Number format**. The second section keeps 1, 2, 3 with its own start value.

This layout is common for reports with a title page and a [table of contents](https://www.m365.fm/community/u/mirko-p/blog/how-to-create-table-of-contents-in-word/). Update the table after you change the numbering.

## If it doesn't work

**Link to Previous is grayed out.** You are probably in the first section, or the section break is missing. Show formatting marks and check for the break before page 3.

**Numbers vanish everywhere.** The sections were still linked when you deleted. Press **Ctrl+Z**, unlink, then delete again.

**Only the header or only the footer is unlinked.** They are linked separately. Unlink the one that holds the numbers.

**The number on page 3 is still 3.** Set **Start at** to 1 in the second section, not in the first.

**The first page of section 2 has no number.** **Different First Page** may be turned on for that section. Turn it off.

**Numbers are missing on every second page.** **Different Odd & Even Pages** is probably on. Odd and even footers are linked separately, so unlink both in the new section and add a page number to each.

## Common mistakes

- Using a page break instead of a section break. A page break does not create a new section.
- Typing the number as plain text in the footer. Every page then shows the same number.
- Removing the section break later. The sections merge, and the pages before the break take the headers, footers and numbering of the section after it.

If the extra page is the problem rather than the number, read [how to delete a page in Word](https://www.m365.fm/community/u/mirko-p/blog/how-to-delete-a-page-in-word/).

## Sources

- [Start page numbering on page 3, double-sided printing (Microsoft Support)](https://support.microsoft.com/en-us/office/53cfe96e-9cce-4658-88e2-ff7e6f88acb7)
- [Start page numbering later in your document (Microsoft Support)](https://support.microsoft.com/Word/start-page-numbering-later-in-your-document)
- [Different page numbers in different sections, Word for Mac (Microsoft Support)](https://support.microsoft.com/en-US/word/add-different-page-numbers-or-number-formats-to-different-sections-in-word-for-mac)
- [Link to previous (Microsoft Support)](https://support.microsoft.com/en-us/word/link-to-previous)
- [Page numbers and formats in different sections (Microsoft Support)](https://support.microsoft.com/en-gb/word/customize-page-numbers-and-their-formats-in-different-word-document-sections)
