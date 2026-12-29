---
title: "SharePoint Autofill Columns: Setup, Prompts and Costs"
summary: "SharePoint autofill columns use AI prompts to fill library metadata from your files. Setup steps, prompts that work, limits and what each option costs."
status: approved
publish: true
author: mirko-p
date: 2026-12-30
render: v2
topics: [sharepoint-autofill-columns, sharepoint-document-libraries, sharepoint-knowledge-agent, metadata-management, copilot-credits]
video: oI2RBSFABgc
video_title: "Stop Using SharePoint Like a Dumping Ground: The New Doc Libs"
video_date: 2026-12-29
keypoints:
  - "An autofill column stores one prompt. SharePoint runs it on each new file in the library and writes the answer into the column."
  - "There are two routes: pay-as-you-go document processing, or Copilot in SharePoint with a Microsoft 365 Copilot license."
  - "Most existing files stay empty until you select them and run Autofill. Copilot in SharePoint fills up to 20 at first setup; pay-as-you-go fills none."
  - "Pay-as-you-go autofill is listed at $0.005 per transaction, and one Word or PDF page counts as one transaction."
  - "Microsoft recommends no more than 10 autofill columns per library and files of no more than 65 pages."
  - "Person or Group, Location, Image and Lookup columns can't be filled by autofill."
faq:
  - q: "Does autofill update the column when I edit the document?"
    a: "No. Microsoft's overview says changes to a document are captured only when the file is processed again, and you have to start that yourself. Select the file and run Autofill from the command bar after a major edit."
  - q: "Why don't I see the Autofill option in my library?"
    a: "Check five things: you have a Microsoft 365 Copilot license or your tenant has pay-as-you-go billing, autofill is turned on for your site, you have permission to edit columns, the column type is supported, and the library isn't on a subsite or a system library such as SitePages. Admins can limit pay-as-you-go autofill to selected sites."
  - q: "Can autofill fill a Person column, such as the document owner?"
    a: "No. Person or Group columns aren't supported, and neither are Location, Image and Lookup columns. You can extract a name into a text column, but the result is plain text and not linked to a user account."
  - q: "Why did autofill skip some of my files?"
    a: "Encrypted files can't be analyzed. Files that were in the library before you saved the prompt stay empty until you select them and run Autofill, except for up to 20 that Copilot in SharePoint processes at first setup. For everything else, open the activity panel and filter by failed status to read the reason."
  - q: "How do I turn autofill off for one column?"
    a: "Select the column, then Column settings > Edit. In the Autofill section, switch the toggle to Off and select Save. This is the documented path for columns created with pay-as-you-go document processing."
---

SharePoint autofill columns are library columns that fill themselves. You save a prompt on the column, and AI reads each new file and writes the answer, such as a contract date, a category or a one-sentence summary. You need either pay-as-you-go billing or a Microsoft 365 Copilot license, plus a prompt that states the exact output format.

## How do you set up SharePoint autofill columns?

Add a column, open its **Autofill** section and save a tested prompt. These are the documented steps for pay-as-you-go document processing:

1. In the library, select **+ Add column**, choose the column type and select **Next**.
2. Enter a name and a short description.
3. In the **Autofill** section, select **Set up**.
4. Write your prompt in the **Prompt** box. For **Text** and **Multiple lines of text** columns, SharePoint suggests one.
5. Under **Test the prompt**, pick a file and check the **Result** box. Change the prompt until the answer is right.
6. Select **Save**. New uploads are now processed automatically.

If you plan several columns, set them all up before you process any files. The charge per page is the same for one prompt or many, so one pass costs less than several.

With Copilot in SharePoint, the start is different:

1. Select the Copilot icon in the lower-right corner of the library, then **Create autofill columns**.
2. Review the suggested columns, or describe your own column in the chat panel.
3. Select **Save changes**, choose whether to update the current view or save a new one, and select **Apply changes**.

Copilot looks at up to 20 recent files, or at the files you selected first. To refine a column, select **Edit** on its card, change the instruction and test it on up to 10 files.

## Which license do you need, and what does autofill cost?

You need one of two things: an Azure subscription linked to pay-as-you-go document processing, or a Microsoft 365 Copilot license for the person who sets up the columns.

| | Pay-as-you-go document processing | Copilot in SharePoint |
|---|---|---|
| Who turns it on | SharePoint Administrator, in the Microsoft 365 admin center | Included for users with a Microsoft 365 Copilot license |
| Listed price | $0.005 per transaction | No extra charge for everyday autofill |
| What is counted | Pages (Word, PDF, TIFF), sheets (Excel), slides (PowerPoint) or files (other types) | Copilot Credits, only for Advanced Autofill |
| New uploads by users without Copilot | Charged per transaction | Covered and not charged at pay-as-you-go rates |
| File languages | All languages supported in Microsoft Copilot | Files must be in English |

At that list price, 2,000 Word pages cost $10. Charges stop at 65 pages per file.

**Advanced Autofill** is the optional faster mode of Copilot in SharePoint. It uses Copilot Credits and requires usage-based billing. A site admin also has to share credits with the site under **Settings** > **Site AI**. If the credits run out, processing falls back to the capacity included with the Copilot licenses.

Copilot in SharePoint isn't available in US government clouds or in the 21Vianet cloud. For the wider feature set, read [what the SharePoint knowledge agent really does](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-knowledge-agent-what-it-really-does/).

## How do you write good autofill prompts in SharePoint?

A good autofill prompt asks one question, fixes the output format and says what to return when the file has no answer. "Write a summary" gives you a different length every time.

Microsoft publishes prompt patterns by column type. The examples below follow them, but I haven't run them in a tenant:

| Column | Type | Prompt |
|---|---|---|
| Abstract | Multiple lines of text | Summarize the main point of this document in one sentence of no more than 25 words. |
| Category | Choice | Make a decision about this document based on the following categories: Marketing, Research, Finance and Operations. Reply with one of the choices only. Reply with "None of the above" if none of the choices fits. |
| Due date | Date and time | What is the payment due date? Format the answer as a valid C# datetime. If no proper answer is found, respond with [your default date]. |
| Auto-renewal | Yes/No | Does this contract renew automatically? Respond with "Yes" or "No" and only "Yes" or "No." If the documents don't provide enough information, leave the answer blank. |

Three rules I recommend:

- **Describe the choices.** If everything lands in Research, add a short definition after each category. Microsoft's pattern for Choice columns allows this.
- **Test on difficult files.** Use about 10 files: short, long, badly formatted and one that doesn't belong in the library.
- **Be careful with counting.** A reading-time column sounds useful, but language models estimate word counts. Use it for sorting, not for reporting.

Text columns hold 255 characters by default. For longer answers in a multiple-line column, edit it and set **Allow unlimited length** to **Yes** under **More options**.

## How do you run autofill on existing files?

Select the files, then choose **More options** (**...**) > **Autofill** on the command bar. In libraries set up with Copilot, the menu is **Autofill columns** > **Autofill**. Saving a prompt covers new uploads, not your archive. Only Copilot in SharePoint also processes up to 20 files at first setup.

To check progress, open **More options** > **Autofill columns** > **View recent activity**. In libraries set up with Copilot, select **Autofill columns** > **View autofill activity**. The panel lists each file as in progress, completed or failed and shows the last 60 days by default. With no files selected, or more than 30, you see the whole library.

Work in batches: process 10 files, correct the prompt, then continue.

## What are the limits of autofill columns?

The limits that matter most are the column types and the missing automatic refresh.

- **Supported columns:** Text, Multiple lines of text, Number, Yes/No, Date and time, Choice, Hyperlink, Currency and Managed metadata.
- **Not supported:** Person or Group, Location, Image and Lookup.
- **Managed metadata:** term sets of up to 100 terms.
- **Recommended size:** up to 10 autofill columns per library and 65 pages per file.
- **Edited files:** values don't change until you process the file again.
- **Unsupported places:** subsites and system libraries such as SitePages and SiteAssets.
- **Encrypted files:** not analyzed.

Microsoft also warns that AI-generated content might be incorrect.

## Which columns should people still fill in themselves?

Keep decisions with people and give autofill the facts written in the file. My recommendation:

| Autofill | Person |
|---|---|
| Abstract, document type, topic | Approval status |
| Invoice number, vendor, due date | Business owner |
| Contract start and end date | Sensitivity and retention decisions |

Don't make people type a value that autofill also writes. If a value triggers a payment, a deletion or a deadline, have someone confirm it first.

If you're still deciding on the structure, read [SharePoint metadata vs folders](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-metadata-vs-folders/) before you add columns.

## Sources

- [Create an autofill column (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/syntex/autofill)
- [Overview of autofill columns (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/syntex/autofill-overview)
- [Create autofill columns with Copilot in SharePoint (Microsoft Learn)](https://learn.microsoft.com/SharePoint/copilot-in-sharepoint-create-autofill-columns)
- [Get started with Copilot in SharePoint (Microsoft Learn)](https://learn.microsoft.com/SharePoint/copilot-in-sharepoint-get-started)
- [Set up and manage autofill columns (Microsoft Learn)](https://learn.microsoft.com/en-ZA/microsoft-365/syntex/autofill-setup)
- [Pay-as-you-go services and pricing (Microsoft Learn)](https://learn.microsoft.com/en-nz/microsoft-365/syntex/syntex-pay-as-you-go-services)
- [Monitor the activity status of processed files (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/processing-status-ai)
