---
title: "How to Create a Fillable Form in Word"
summary: "How to create a fillable form in Word: show the Developer tab, add content controls such as check boxes and drop-downs, then restrict editing."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [word]
keypoints:
  - "Show the Developer tab with File > Options > Customize Ribbon and select Developer."
  - "Add content controls for text, pictures, drop-down lists, dates and check boxes."
  - "Use Properties to name controls and to add list choices."
  - "Protect the form with Developer > Restrict Editing and Yes, Start Enforcing Protection."
  - "Test a copy as a user before you send the form out."
faq:
  - q: "What is the difference between a combo box and a drop-down list?"
    a: "In a drop-down list, people can only pick one of your choices. In a combo box, they can pick a choice or type their own answer."
  - q: "How do I add a check box in Word?"
    a: "Show the Developer tab, click where the box should be and choose the Check Box Content Control in the Controls group. People can then click the box to tick it."
  - q: "Why can people still edit my whole form?"
    a: "Protection is not on. Open Developer > Restrict Editing, choose Filling in forms and select Yes, Start Enforcing Protection."
  - q: "Can I print a form made with content controls?"
    a: "Yes. The content prints, but the control boxes themselves do not. For a paper form, add visible lines or table borders."
---
A fillable form in Word is built with content controls, such as text fields, drop-down lists, dates and check boxes. Show the **Developer** tab and insert the controls where people should answer. Then choose **Developer** > **Restrict Editing** and **Yes, Start Enforcing Protection**. People can then fill in the form without changing your layout.

This guide covers desktop Word for Windows. Word for Mac, Word for the web and the mobile apps can differ.

## Step 1: Show the Developer tab

1. Go to **File** > **Options** > **Customize Ribbon**.
2. In the **Main Tabs** list, select the **Developer** check box.
3. Select **OK**.

## Step 2: Build the layout

Start with a blank document, or go to **File** > **New** and search for Forms to use a template. Type the questions first. You can use a table to line up labels and answer fields.

## Step 3: Add content controls

Click where an answer belongs, then pick a control from the **Controls** group on the Developer tab.

| Control | Use it for |
|---|---|
| Rich Text or Plain Text Content Control | Names, comments, free text |
| Drop-Down List or Combo Box Content Control | Fixed choices |
| Date Picker Content Control | Dates |
| Check Box Content Control | Yes or no, multiple options |
| Picture Content Control | Photos or logos |

In a combo box, people can pick a choice or type their own answer. A drop-down list only allows the listed choices.

## Step 4: Set the properties

Select a control and choose **Developer** > **Properties**. Give it a clear title. For list controls, select **Add** and enter each choice under **Display Name**. Leave **Contents cannot be edited** off for these lists. Otherwise nobody can pick a choice.

## Step 5: Protect the form

1. Choose **Developer** > **Restrict Editing**.
2. Under **Editing restrictions**, check **Allow only this type of editing in the document**.
3. In the list, choose **Filling in forms**. People can then use only the answer fields. The type **No changes (Read only)** blocks these fields too, unless you add exceptions.
4. Select **Yes, Start Enforcing Protection**.
5. Set a password if you want. It is optional. Store it safely, because Microsoft [can't recover a lost password](https://support.microsoft.com/en-us/word/allow-changes-to-parts-of-a-protected-word-document). Without a password, in general experience, anyone can turn the protection off.

To protect only part of a document, split it with section breaks first. With **Filling in forms** chosen, use **Select Sections** to pick the parts to protect. To edit the form again, open **Restrict Editing** and select **Stop Protection**.

Restricting editing controls what people change. It is not encryption. If the file must stay secret, also encrypt it under **File** > **Info**. A lost encryption password means a lost file.

## Step 6: Test and share

Save an empty master copy. Open a second copy and fill in every field, then check tab order, list choices and page breaks.

If you collect many answers, a web form may be easier than sending files. See [what Microsoft Forms can do](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-forms-features-limits-and-tips/).

Ask people to open the form in desktop Word. Microsoft says content controls [may show only as placeholders](https://support.microsoft.com/en-us/word/differences-between-using-a-document-in-the-browser-and-in-word) in Word for the web and can't be edited there.

## Fill-in form or printed form?

Decide early how people will use it.

- **Filled in on screen:** use content controls and turn on protection. Send the file, or share it from a location where each person gets a copy.
- **Printed and filled in by hand:** the control boxes won't print. Add table borders or lines so people see where to write, and leave enough room for handwriting.
- **Both:** print one test page and fill in one test file before you send it out.

Group related questions, put a short instruction at the top and say where to return the file.

## Signature field

For a name and date to sign by hand, add a 1x2 table with a bottom border. For signing on screen, see [how to insert a signature in Word](https://www.m365.fm/community/u/mirko-p/blog/how-to-insert-signature-in-word/).

## If it doesn't work

- **No Developer tab.** Check the box in **Customize Ribbon** again.
- **Users can't type in a field.** The protection type may be read only, or the file is open in a browser. Open it in desktop Word. If that does not help, stop protection and choose **Filling in forms** again.
- **Old-style fields behave differently.** **Legacy Forms** controls are a separate set. Do not mix them with content controls unless you need to.

## Common mistakes

- Testing only as the author and not with a fresh copy.
- Using underscores as blanks. In general experience, they shift when people type.

## Sources

- [Create a form in Word that users can complete or print (Microsoft Support)](https://support.microsoft.com/en-us/word/create-a-form-in-word-that-users-can-complete-or-print)
- [About content controls (Microsoft Support)](https://support.microsoft.com/en-us/word/about-content-controls)
- [Show the developer tab in Word (Microsoft Support)](https://support.microsoft.com/en-us/word/show-the-developer-tab-in-word)
- [Allow changes to parts of a protected Word document (Microsoft Support)](https://support.microsoft.com/en-us/word/allow-changes-to-parts-of-a-protected-word-document)
- [How to lock a fillable form (Microsoft Q&A)](https://learn.microsoft.com/en-us/answers/questions/4797456/how-do-you-lock-a-fillable-form-to-avoid-edits-to)
