---
title: "How to Convert Word to PDF and PDF to Word"
summary: "How to convert Word to PDF and PDF to Word: save as PDF on Windows, Mac or web, or open a PDF in Word to make an editable copy. No extra tools needed."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [word]
keypoints:
  - "Word to PDF on Windows: File > Save a Copy or Save As, choose PDF as the file type, then Save."
  - "PDF to Word: File > Open, pick the PDF, confirm the conversion prompt and save as a Word document."
  - "Word converts a copy. Your original PDF stays unchanged."
  - "Converted PDFs may not match the original page for page, especially scans and complex layouts."
  - "A PDF is not locked against editing. Use a password if only some people may open it."
faq:
  - q: "How do I save a Word document as PDF without comments?"
    a: "In Word for the web, go to File > Export and choose Download as PDF, not the version with comments. In desktop Word on Windows, open More Options > Options before you save and choose Document instead of Document showing markup."
  - q: "How do I convert a PDF to Word for free?"
    a: "If you already have desktop Word, you need no other tool. Use File > Open, choose the PDF and confirm the message. Word makes an editable copy, which you can save as a .docx file."
  - q: "Why does my converted PDF look different?"
    a: "Word rebuilds the layout from the PDF. Line and page breaks can move. Mostly text documents convert best. Pages that look like photocopies, and pages full of charts, may not convert well."
---
To convert Word to PDF, go to **File** > **Save a Copy** (or **Save As**), choose **PDF** as the file type and select **Save**. To convert PDF to Word, open the PDF with **File** > **Open** in desktop Word, confirm the message, and save the editable copy as a Word document.

## Word to PDF on Windows

Microsoft documents this method in [saving to PDF in Office desktop apps](https://support.microsoft.com/en-us/office/collab-files/save-or-convert-to-pdf-or-xps-in-office-desktop-apps).

1. Open the document.
2. Go to **File** > **Save a Copy**. For a file you have never saved, use **Save As**.
3. Pick the folder.
4. In the file type list, choose **PDF**.
5. Select **Save**.

Before saving, you can open **More Options** and then **Options** to control the result:

| Option | Use it when |
|---|---|
| Page range | You need only some pages |
| Document showing markup | Readers should see tracked changes |
| Create bookmarks using headings | The PDF is long and needs navigation |
| PDF/A (ISO 19005-1) | The file is for long-term archiving |
| Encrypt the document with a password | Only some people may open it |

If you encrypt the PDF, store the password safely. People without it can't open the file.

If the document uses tracked changes, check this setting before you send the file. Read [how to track changes in Word](https://www.m365.fm/community/u/mirko-p/blog/how-to-track-changes-in-word/) to accept or reject edits first.

## Word to PDF on Mac

1. Go to **File** > **Save As**.
2. Enter a name. Use a different name from the Word file so you keep both.
3. In **File Format**, choose **PDF**.
4. Select **Export**.

To email a copy directly, use **File** > **Share** > **Send PDF**.

## Word to PDF in the browser

In Word for the web:

1. Select **File** > **Export**.
2. Choose **Download as PDF** (no comments) or **Download as PDF with comments**.
3. Select **Download** and look in your download folder.

## PDF to Word

Desktop Word can turn a PDF into an editable document, as Microsoft describes in [Edit a PDF](https://support.microsoft.com/en-us/word/training/edit-a-pdf).

1. In Word, go to **File** > **Open**.
2. Browse to the PDF and open it.
3. Word tells you it will make a copy and convert the content. The original PDF is not changed. Confirm.
4. Edit the text.
5. Save the file and choose Word Document as the file type. To get a PDF again, choose PDF instead.

The converted file may not match the original page for page. Mostly text documents work best. Microsoft's page on [opening PDFs in Word](https://support.microsoft.com/word/opening-pdfs-in-word) lists weak spots: tables with cell spacing, long footnotes, comments and tracked changes. A page full of charts can turn into one image that you can't edit. Check tables, page breaks and numbers before you use the result.

If you still have the original Word file, edit that and save a new PDF. This avoids conversion errors. Microsoft also notes that third-party converters exist, such as tools from Adobe, but it gives no warranty for them. Do not upload confidential files to unknown online converters.

## Is a PDF protected against changes?

No. Word and many other programs can open and edit PDF files. If the content is sensitive, set a password in the export options. You can also set a password on the Word file itself while you work on it. Organizations may use [sensitivity labels](https://www.m365.fm/community/u/mirko-p/blog/sensitivity-labels-in-microsoft-365-create-apply-troubleshoot/) to control who opens a file.

## If it doesn't work

- **PDF is missing from the file type list.** Check that you are in desktop Word, not a viewer.
- **The layout changed in the PDF.** In general experience, missing fonts are a common cause. One export option turns text into a bitmap when fonts can't be embedded. This keeps the look, but that text becomes an image.
- **The converted Word file has odd line breaks.** A PDF does not store paragraphs or columns, so Word has to guess them. Correct the breaks by hand.
- **A scanned PDF opens as a picture.** In general experience, the page is only an image, and conversion results can be poor. Proofread every line.

## Common mistakes

- Sending a PDF that still shows comments or tracked changes.
- Overwriting the Word original. Keep the .docx file.
- Trusting a converted contract or invoice without comparing it with the PDF.

## Sources

- [Save or convert to PDF or XPS in Office Desktop apps (Microsoft Support)](https://support.microsoft.com/en-us/office/collab-files/save-or-convert-to-pdf-or-xps-in-office-desktop-apps)
- [Edit a PDF (Microsoft Support)](https://support.microsoft.com/en-us/word/training/edit-a-pdf)
- [Save or convert to PDF on your Mac (Microsoft Support)](https://support.microsoft.com/en-us/word/save-or-convert-to-pdf-on-your-mac)
- [Export Word document as PDF (Microsoft Support)](https://support.microsoft.com/en-us/word/export-word-document-as-pdf)
- [Edit or make changes to a PDF file (Microsoft Support)](https://support.microsoft.com/en-us/office/collab-files/edit-or-make-changes-to-a-pdf-file)
