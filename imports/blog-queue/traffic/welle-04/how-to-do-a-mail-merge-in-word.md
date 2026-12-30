---
title: "How to Do a Mail Merge in Word From an Excel List"
summary: "How to do a mail merge in Word: prepare an Excel list, use the Mailings tab, insert fields, preview, then print or email letters, labels and envelopes."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [word, excel]
keypoints:
  - "In Word, go to Mailings > Start Mail Merge, pick the document type, connect your list, insert merge fields, preview and finish."
  - "Put all data on the first worksheet, with one column per field and clear column headings."
  - "Format ZIP and postal codes as Text in Excel, or leading zeros can be lost."
  - "Email merges send one message per address. You can't add CC, BCC or attachments."
  - "Preview several records before you print or send anything."
faq:
  - q: "Can I do a mail merge in Word for the web?"
    a: "Plan to use the desktop app. Microsoft's comparison of Word for the web and desktop Word lists mail merge as a desktop feature. Open the document in desktop Word and use the Mailings tab there."
  - q: "Why did the zeros disappear from my ZIP codes?"
    a: "Excel stored the codes as numbers. Format the ZIP or postal code column as Text in the workbook, then reconnect the list in Word."
  - q: "Can I send a mail merge email with an attachment?"
    a: "Not with the built-in Word mail merge. It can't add attachments, CC or BCC. You can include links to files in the message text instead."
  - q: "Why are the merge field buttons grayed out?"
    a: "Word has no data source yet. Choose Select Recipients and pick or type a list first."
---
For a mail merge in Word, put your names and addresses in an Excel sheet. Then use the **Mailings** tab in this order: **Start Mail Merge**, **Select Recipients**, insert merge fields, **Preview Results** and **Finish & Merge**. Word creates one personalized copy per row, which you can print or send by email.

A mail merge combines a main document (the letter) with a data source (the list). Microsoft's [mail merge overview](https://support.microsoft.com/en-us/word/use-mail-merge-for-bulk-email-letters-labels-and-envelopes) covers letters, email, envelopes, labels and directories in Word for Microsoft 365 and Word 2016 to 2024. Use the desktop app: Microsoft's [feature comparison](https://support.microsoft.com/en-US/Word/word-features-comparison-word-for-the-web-vs-desktop) lists mail merge for desktop Word, not for Word for the web.

## Step 1: Prepare the Excel list

Prepare the list before you connect it to Word.

1. Put a clear, unique heading in the first row of each column. Use separate columns for first name and last name. Leave no blank rows in the list.
2. Keep all data on the first worksheet.
3. Format ZIP or postal code columns as **Text** so leading zeros survive.
4. Format percentages and currency carefully. A percent format can change the value you see in the letter. Text format avoids this.
5. Save the file on your computer and finish your changes before you connect it.

## Step 2: Start the merge and pick the list

1. Open your letter in Word.
2. Go to **Mailings** > **Start Mail Merge** and choose the document type, such as letters.
3. Choose **Select Recipients** > **Use an Existing List**, pick your Excel file and select **Open**. If the workbook has several sheets, choose the one with your list. If you have no file, choose **Type a New List**.
4. Use **Edit Recipient List** to clear the check box next to anyone who should not get the letter. You can also sort and filter there.

If you prefer to be guided, choose **Step-by-Step Mail Merge Wizard** under **Start Mail Merge**.

## Step 3: Insert the merge fields

Click in the letter where each item should appear, then use one of these:

| Button on the Mailings tab | What it inserts |
|---|---|
| **Address Block** | A full postal address |
| **Greeting Line** | A salutation with the name style you choose |
| **Insert Merge Field** | A single column, such as First_Name |

Type the currency or percent sign in the Word document, before or after the field. Save the document.

## Step 4: Preview, then print or send

1. Select **Preview Results**.
2. Use **Next** and **Previous** to check several records, including long names and missing values.
3. Select **Finish & Merge**, then **Print Documents** or **Send E-mail Messages**.

Print one or two records on plain paper before you print the whole list.

## Variant: Mail merge to email

For email, choose **Start Mail Merge** > **E-mail Messages**. You need a MAPI-compatible email program such as Outlook, and an email address column in your list.

**Before you send:** sent mail can't be taken back. Run a test first with a small range that contains only your own address.

After **Finish & Merge** > **Send E-mail Messages**, set these options:

- **To:** the column with the email addresses
- **Subject line**
- **Mail format:** HTML or plain text
- **Send records:** all, the current record or a range

Each recipient gets an individual message. You can't use CC or BCC, and you can't attach files. Links work. In general experience, classic Outlook is the safer choice, because the new Outlook app may not work with Word's email merge. If you use Outlook contacts as the list, Outlook must be your default mail program and the same version as Word. See [Microsoft's email merge steps](https://support.microsoft.com/en-us/word/use-mail-merge-in-word-to-send-bulk-email-messages).

## Variant: Envelopes and labels

For envelopes, choose **Start Mail Merge** > **Envelopes**, set the envelope size, connect the list and add the **Address Block**. Print a single test envelope first to check the feed direction.

For address labels, follow our guide on [how to make labels in Word](https://www.m365.fm/community/u/mirko-p/blog/how-to-make-labels-in-word/).

## If it doesn't work

- **The field buttons are grayed out.** No list is connected. Use **Select Recipients**.
- **ZIP codes lost their zeros, or numbers look wrong.** Change the column format in Excel, save, and connect the file again.
- **Word asks about the data source when you reopen the file.** Choose **Yes** to keep the connection. In general experience, moving or renaming the workbook breaks it.
- **You need conditions, such as a different sentence for some people.** Use **Rules** in the **Write & Insert Fields** group. It includes an If...Then...Else rule and a Skip Record If rule.

## Common mistakes

- Data on the second worksheet, or a title row above the column headings. The headings [belong in the first row](https://support.microsoft.com/en-us/topic/2117867a-0dc5-49cf-b9ca-fe2bded4e3fb).
- Editing the list in Excel after you connected it, without checking the preview again.

If the list is confidential, [password protect the Excel file](https://www.m365.fm/community/u/mirko-p/blog/how-to-password-protect-an-excel-file/) after the merge is finished.

## Sources

- [Use mail merge for bulk email, letters, labels, and envelopes (Microsoft Support)](https://support.microsoft.com/en-us/word/use-mail-merge-for-bulk-email-letters-labels-and-envelopes)
- [Mail merge using an Excel spreadsheet (Microsoft Support)](https://support.microsoft.com/en-us/word/mail-merge-using-an-excel-spreadsheet)
- [Insert mail merge fields (Microsoft Support)](https://support.microsoft.com/en-us/word/insert-mail-merge-fields)
- [Use mail merge in Word to send bulk email messages (Microsoft Support)](https://support.microsoft.com/en-us/word/use-mail-merge-in-word-to-send-bulk-email-messages)
- [Mail merge with envelopes (Microsoft Support)](https://support.microsoft.com/en-us/word/mail-merge-with-envelopes)
