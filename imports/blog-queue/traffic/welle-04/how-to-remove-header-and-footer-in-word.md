---
title: "How to Remove a Header and Footer in Word"
summary: "How to remove the header and footer in Word: delete all of them, only on the first page, or on one page with section breaks and Link to Previous."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [word]
keypoints:
  - "To remove a header, go to Insert > Header > Remove Header. For the footer, use Insert > Footer > Remove Footer."
  - "In documents with several sections, repeat the removal for each section."
  - "Use Different First Page to clear only the title page."
  - "To clear one page in the middle, add Next Page section breaks before and after it and turn off Link to Previous before you delete."
  - "Headers and footers are linked separately, so unlink both if needed."
faq:
  - q: "Does removing the header also remove the footer?"
    a: "No. Word treats them separately. Use Remove Header for the header and Remove Footer for the footer. Link to Previous also has to be turned off for each of them."
  - q: "How do I remove the header from the first page only?"
    a: "Double-click the header area on page one and select Different First Page. The first page gets its own empty header and footer. Then close the header and footer."
  - q: "Why does deleting the header on one page delete all of them?"
    a: "Pages in the same section share one header, and new sections are linked to the previous one. Add section breaks and turn off Link to Previous before you delete."
  - q: "Why is Remove Header not clearing everything?"
    a: "The document may have several sections, or a different first page. Go through each section and repeat the removal."
---
Word removes the header and the footer with two separate commands: **Insert** > **Header** > **Remove Header** and **Insert** > **Footer** > **Remove Footer**. If your document has several sections, repeat this in each section. To clear only the first page, turn on **Different First Page**.

Use desktop Word, because some options are missing in Word for the web. Microsoft [lists section breaks](https://support.microsoft.com/en-US/Word/word-features-comparison-word-for-the-web-vs-desktop) as a desktop feature.

## Pick the right fix

| What you want | Method |
|---|---|
| No header or footer anywhere | Remove Header and Remove Footer |
| Clean title page only | Different First Page |
| One page in the middle without header | Section breaks, then Link to Previous off |
| Change text, not delete | Double-click the header and edit |

## Remove all headers and footers

1. Go to the **Insert** tab.
2. Select **Header** and choose **Remove Header**.
3. Select **Footer** and choose **Remove Footer**.
4. If there are multiple sections, click into each one and repeat.

Microsoft describes this in [remove all headers and footers](https://support.microsoft.com/en-us/word/remove-all-headers-and-footers-in-word). Keep a copy of the file before you remove headers with logos, legal text or file numbers. You can use **Ctrl+Z** right away, but a saved copy is safer.

In general experience, page numbers that sit inside the header or footer disappear with it. If you still want numbers, see [add page numbers in Word starting on page 3](https://www.m365.fm/community/u/mirko-p/blog/how-to-add-page-numbers-in-word-start-on-page-3/).

## Remove the header from the first page only

1. Double-click the header or footer area on page one.
2. Make sure **Different First Page** is checked.
3. Delete any remaining text in the first-page header and footer.
4. Select **Close Header and Footer** or press **Esc**.

The other pages keep their header.

## Remove the header from one page in the middle

Word applies headers by section, not by page, so you have to split the document. Turn on formatting marks first to see the breaks.

The order matters. If you delete before you unlink, the header can vanish from other pages too. Save a copy first.

1. Put the cursor at the start of the page you want to change.
2. Choose **Layout** > **Breaks** > **Next Page**. If a manual page break is already there, replace it with this break.
3. Put the cursor at the start of the next page and add a second **Next Page** break. Skip this and step 4 if no later page needs the header.
4. Double-click the header of that later page and turn off **Link to Previous**. Do the same in its footer. This section now keeps its own content.
5. Go back to the header of the page you want to change and turn off **Link to Previous**.
6. Select **Header** > **Remove Header**.
7. For the footer, turn off **Link to Previous** there too, then select **Footer** > **Remove Footer**.
8. Select **Close Header and Footer** and check the pages before and after.

Headers and footers are linked separately. Turning the link off for the header does not unlink the footer. Microsoft explains this in [headers and footers for different sections](https://support.microsoft.com/en-us/word/configure-headers-and-footers-for-different-sections-of-a-word-document).

In general experience, removing a section break later can change the layout of the text before it, so check the result.

## Change a header instead of deleting it

If only the text is wrong, you don't need to remove anything. Double-click the header, edit the text and select **Close Header and Footer**. The change shows on every page of that section. To add a header again after removing it, go to **Insert** > **Header** and choose a style. Some built-in styles include page numbers. See [insert a header or footer](https://support.microsoft.com/en-us/word/training/insert-a-header-or-footer).

## If it doesn't work

- **The header comes back on other pages.** **Link to Previous** was still on. Undo, unlink, then delete.
- **Odd and even pages differ.** The document may use different headers for odd and even pages. Remove the content on one odd and one even page.
- **A line stays under the empty header.** It may be a paragraph border. Select the empty paragraph and set borders to none.
- **You can't edit the header.** The document may be protected. Check **Restrict Editing** on the Review tab.

## Common mistakes

- Deleting the text while the section is still linked.
- Using a page break instead of a section break.
- Checking only the first pages. Scroll through the whole document.

If an unwanted blank page remains, see [how to delete a page in Word](https://www.m365.fm/community/u/mirko-p/blog/how-to-delete-a-page-in-word/).

## Sources

- [Remove all headers and footers in Word (Microsoft Support)](https://support.microsoft.com/en-us/word/remove-all-headers-and-footers-in-word)
- [Change or delete a header or footer on a single page (Microsoft Support)](https://support.microsoft.com/en-us/word/change-or-delete-a-header-or-footer-on-a-single-page)
- [Configure headers and footers for different sections (Microsoft Support)](https://support.microsoft.com/en-us/word/configure-headers-and-footers-for-different-sections-of-a-word-document)
- [Insert a header or footer (Microsoft Support)](https://support.microsoft.com/en-us/word/training/insert-a-header-or-footer)
