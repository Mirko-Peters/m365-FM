---
title: "How to Make Labels in Word (Address Labels, Sheets)"
summary: "How to make labels in Word: use Mailings > Labels for one or many identical labels, or mail merge an Excel list to print different addresses."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [word, excel]
keypoints:
  - "For identical labels, go to Mailings > Labels, pick the product under Options, type the text and choose a full page of the same label."
  - "The product number is printed on the label package. Use New Label if yours is not listed."
  - "For different addresses, run a mail merge with an Excel list."
  - "Choose Single label and set row and column to reuse a partly used sheet."
  - "Print a test page on plain paper before you load label sheets."
faq:
  - q: "What if my label product is not in the list?"
    a: "In Mailings > Labels > Options, select New Label and enter the measurements from the package. Print a test on plain paper first."
  - q: "How do I print different addresses on one sheet of labels?"
    a: "For a few labels, choose Mailings > Labels, select New Document and type each address into the table. For a long list, use mail merge with an Excel file and the Labels document type."
  - q: "Can I print just one label on a used sheet?"
    a: "Yes. In Mailings > Labels choose Single label and enter the row and column of the free label. Load that sheet and print."
---
You can make labels in Word from the **Mailings** tab. Choose **Labels**, select **Options** and choose the label brand and product number. Type the text, choose **Full page of the same label**, then select **Print** or **New Document**. For many different addresses, use a mail merge.

## Choose the right method

| You need | Use |
|---|---|
| One address repeated on a whole sheet | Mailings > Labels |
| One label on a partly used sheet | Single label |
| A few different labels | New Document, then type |
| Many different addresses | Mail merge from Excel |

Use desktop Word for all of these methods. Menus in Word for Mac can differ.

## A full page of the same label

1. Open a blank document.
2. Go to **Mailings** > **Labels**.
3. Select **Options**, choose the label vendor and product number printed on your package, then confirm.
4. Type the text in the **Address** box. You can use **Insert Address** to pull a contact.
5. To change the font, select the text, right-click and choose **Font** or **Paragraph**.
6. Choose **Full page of the same label**.
7. Select **Print**, or **New Document** to edit and save first.

If your product number is missing, select **New Label** and enter the measurements from the package. The official instructions are in [create and print labels](https://support.microsoft.com/en-us/word/training/create-and-print-labels).

## A single label on a used sheet

1. In **Mailings** > **Labels**, set the product under **Options** and type the text.
2. Choose **Single label**.
3. Set the **Row** and **Column** of the free position.
4. Load the sheet and select **Print**.

Check the sheet for loose or curled labels before you feed it again. In general experience, they can jam the printer.

## A sheet with different labels

1. In **Mailings** > **Labels**, choose your product under **Options**.
2. Select **New Document**. Word creates a table that matches the label sheet.
3. If you can't see the cells, click in the table and turn on **View Gridlines** on the table **Layout** tab.
4. Type each label into its own cell.
5. Go to **File** > **Print**.

This also works for name tags.

## Labels from an Excel list

For a mailing, keep names and addresses in Excel with one column per field. Format ZIP or postal codes as text so leading zeros are not lost.

1. Go to **Mailings** > **Start Mail Merge** > **Step-by-Step Mail Merge Wizard**.
2. Choose labels as the document type.
3. Pick the vendor and product number.
4. Select your recipient list by browsing to the Excel file.
5. Add the address block and apply it to all labels with **Update all labels**.
6. Preview the labels and adjust the spacing if needed.
7. Finish the merge and print.

For the details of list preparation and fields, read [how to do a mail merge in Word](https://www.m365.fm/community/u/mirko-p/blog/how-to-do-a-mail-merge-in-word/). Microsoft's steps are in [print labels for your mailing list](https://support.microsoft.com/en-us/word/training/print-labels-for-your-mailing-list).

## Barcodes on labels

Word has no built-in barcode tool. You can create barcodes with the DisplayBarcode and MergeBarcode field codes, which support types such as Code 39 and Code 128. Microsoft's instructions are for Word for Windows: see [add barcodes to labels](https://support.microsoft.com/en-us/word/add-barcodes-to-labels).

## If it doesn't work

- **Text is shifted on the printed sheet.** Check that the product number matches the package. Print a test on plain paper.
- **The printout is scaled.** In general experience, set the printer dialog to actual size, not fit to page.
- **Only the first label is filled in a merge.** Use **Update all labels** in the wizard.
- **The paper size is wrong.** US Letter and A4 sheets have different sizes. Pick the product for your paper.

## Common mistakes

- Choosing a similar product number instead of the exact one.
- Editing row heights in the label table. This can move every label below.

If Word adds an empty extra page behind the label table, our guide on [how to delete a page in Word](https://www.m365.fm/community/u/mirko-p/blog/how-to-delete-a-page-in-word/) can help.

## Sources

- [Create and print labels (Microsoft Support)](https://support.microsoft.com/en-us/word/training/create-and-print-labels)
- [Print one label on a partially used sheet (Microsoft Support)](https://support.microsoft.com/en-us/word/print-one-label-on-a-partially-used-sheet)
- [Create a sheet of nametags or address labels in Word (Microsoft Support)](https://support.microsoft.com/en-us/word/create-a-sheet-of-nametags-or-address-labels-in-word)
- [Print labels for your mailing list (Microsoft Support)](https://support.microsoft.com/en-us/word/training/print-labels-for-your-mailing-list)
