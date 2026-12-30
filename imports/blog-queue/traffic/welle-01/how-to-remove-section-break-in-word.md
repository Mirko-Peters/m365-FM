---
title: "How to Remove a Section Break in Word"
summary: "Remove a section break in Word: show formatting marks, click before the break and press Delete. Keep your headers and layout from changing."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [word, microsoft-365-apps]
keypoints:
  - "Turn on Home, Show/Hide, place the cursor just before the section break and press Delete."
  - "The text before the break takes on the formatting of the section that came after it."
  - "Save a copy first, because margins, orientation, columns, headers and page numbers can change."
  - "To keep the layout but start on the same page, change the break type instead of deleting it."
  - "To give two sections the same header or footer, Link to Previous works without removing the break."
faq:
  - q: "How do I delete a section break in Word?"
    a: "Select Home, Show/Hide to make the break visible. Click just before the section break and press Delete. The two sections merge. Check headers, footers, margins and orientation afterward."
  - q: "Why did my layout change after I deleted a section break?"
    a: "A section break stores the formatting for the text before it. When you delete it, that text joins the next section and takes its formatting. Press Ctrl+Z, then apply the settings you want to the following section first."
  - q: "How do I find section breaks in Word?"
    a: "Turn on formatting marks with the Show/Hide button on the Home tab. Each break appears as a dotted line with a label such as Section Break (Next Page) or Section Break (Continuous)."
---
To remove a section break in Word, select **Home** > **Show/Hide** (the paragraph symbol) to make the break visible. Click just before the section break and press **Delete**. The two sections merge, and the combined text takes the formatting of the section that **followed** the break. Save a copy first, because the layout can change.

The instructions cover [Word](https://www.m365.fm/entity/word/) for Microsoft 365, Word 2024 and Word 2021. On a Mac, select **Home** > **Show all nonprinting characters**, click the section break to select it and press **Delete**.

## Before you delete

A section break carries layout settings for the part of the document before it: margins, orientation, columns, headers, footers and page numbering. Removing it can change all of these.

1. Save a copy of the document.
2. Turn on formatting marks.
3. Note which settings differ between the two sections.
4. If you want to keep the settings from before the break, apply them to the following section first.

## Delete one section break

1. Select **Home** > **Show/Hide**.
2. Find the dotted line labeled **Section Break**.
3. Click just before it, or click the break itself to select it.
4. Press **Delete**.
5. Scroll through the pages before and after and check the layout.

If something looks wrong, press **Ctrl+Z** right away.

## Know the break types

| Break | New section starts | Typical use |
|---|---|---|
| Next Page | On the following page | Chapters, landscape pages |
| Continuous | On the same page | Changing the number of columns |
| Even Page | On the next even page | Printed books |
| Odd Page | On the next odd page | Chapters that open on the right |

The label in the document tells you which type you have. An Odd Page or Even Page break can leave what looks like a blank page when printed.

## Change the break type instead

If the problem is only where the next section starts, keep the break and change its type.

1. Click in the section that follows the break.
2. Open the **Page Setup** dialog box from the **Layout** tab.
3. On its **Layout** tab, pick a value in **Section start**, such as **Continuous**.
4. Select **OK**.

This keeps separate headers, margins and orientation. On a Mac, open **Format** > **Document**, select the **Layout** tab and use the same **Section start** list.

## After the merge

Check the parts of the document that depend on sections. Look at the first and last page of the merged range. Confirm that the header text is still right and that page numbers continue in order. If you have a table of contents, update it, because page numbers may have moved.

## Keep headers without deleting the break

If you only want one header or footer across both sections, double-click the header of the later section and turn on **Link to Previous**. The break can stay. Headers and footers are linked separately. From general experience, the linked header replaces the later section's own header text. Copy that text first if you still need it.

## Remove many section breaks at once

In Word's search, `^b` stands for a section break. Using it to delete all breaks in Word for Windows is a method from general experience.

1. Save a copy. This step removes every section break in the document.
2. Press **Ctrl+H**.
3. In **Find what**, type `^b`.
4. Leave **Replace with** empty.
5. Select **Replace All**.

The whole document then follows the margins, orientation, headers and page numbering of the last section. Do this only when the document should have one layout.

## If it doesn't work

**You can't see the break.** Make sure **Show/Hide** is on. In Print Layout some breaks are easy to miss, so try **View** > **Draft**.

**Delete does nothing.** Tracking may be on, which shows the deletion as a change until you accept it. Accept the change under **Review** > **Accept**. The document can also be protected under **Review** > **Restrict Editing**.

**A blank page remains.** Look for a manual page break or empty paragraphs. Our guide to [deleting a page in Word](https://www.m365.fm/community/u/mirko-p/blog/how-to-delete-a-page-in-word/) covers these cases.

**The landscape page became portrait.** The page took the formatting of the section after it. Undo the deletion, or set the orientation again as shown in [making one page landscape](https://www.m365.fm/community/u/mirko-p/blog/how-to-change-one-page-to-landscape-in-word/).

## Common mistakes

- Expecting the merged text to keep the earlier layout.
- Confusing a page break with a section break. A page break only starts a new page and holds no layout.
- Using Replace All in a document that needs different sections.

## Sources

- [Delete a section break in Word (Microsoft Support)](https://support.microsoft.com/en-US/Word/delete-a-section-break)
- [Insert, delete, or change a section break (Microsoft Support)](https://support.microsoft.com/en-gb/word/insert-delete-or-change-a-section-break)
- [Change a section break (Microsoft Support)](https://support.microsoft.com/en-us/word/change-a-section-break)
- [Remove a blank page or section break in Word (Microsoft Support)](https://support.microsoft.com/en-us/word/remove-blank-page-section-break)
- [Search notation for special characters in Word (Microsoft Learn)](https://learn.microsoft.com/en-us/office/dev/add-ins/word/search-option-guidance)
