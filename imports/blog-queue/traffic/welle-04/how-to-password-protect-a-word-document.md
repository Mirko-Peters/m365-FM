---
title: "How to Password Protect a Word Document"
summary: "How to password protect a Word document: File, Info, Protect Document, Encrypt with Password. Also remove it, limit editing and avoid losing access."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [word]
keypoints:
  - "Go to File > Info > Protect Document > Encrypt with Password, type it twice and save."
  - "Passwords are case sensitive and can be up to 15 characters long."
  - "Microsoft can't recover a lost document password."
  - "Remove the password by clearing the box in the same menu. You must know it first."
  - "Restrict Editing limits changes. It is different from encryption."
faq:
  - q: "Can I set a password in Word for the web?"
    a: "No. Password encryption isn't available in Word for the web. Select Editing > Open in Desktop, set the password in desktop Word and save the file."
  - q: "How do I remove a password from a Word document?"
    a: "Open the document with the password, go to File > Info > Protect Document > Encrypt with Password, delete the characters in the Password box and select OK. Save the file."
  - q: "Can I recover a forgotten Word password?"
    a: "No. Microsoft offers no way to recover it. Try the possible variants with Caps Lock off, look for an unprotected copy or ask the person who set it."
---
To password protect a Word document, go to **File** > **Info** > **Protect Document** > **Encrypt with Password**, type a password, select **OK**, type it again, select **OK** and save the file. Without the password nobody can open it, and Microsoft can't recover it.

**Before you start:** store the password in a password manager or another safe place. A lost password means a lost document. Microsoft has no service that opens the file for you. Keep in mind who else needs access.

## Encrypt the document

These steps follow Microsoft's page on [protecting a Word document](https://support.microsoft.com/en-us/word/protect-a-word-document-with-a-password) and use the menus of Word for Windows. For Mac and web, see below.

1. Open the document.
2. Go to **File** > **Info**.
3. Select **Protect Document** > **Encrypt with Password**.
4. Type the password and select **OK**.
5. Type it again to confirm and select **OK**.
6. Save the file. The password takes effect only after saving.

Passwords are case sensitive and can have up to 15 characters. Pick a strong one that you can remember.

### Word for Mac and Word for the web

Some versions have a second path. Microsoft describes it in [add a password to a document](https://support.microsoft.com/en-us/office/add-password-to-document-59c652b7-0f67-4607-8571-63314211c9a3). In general experience, this is the one to use in Word for Mac:

1. Go to **Review** > **Protect Document**.
2. Under **Security**, set a password to open the document, to modify it, or both.
3. Confirm each password and select **OK**. Then save the file.

Only the password to open keeps people out. In Word for the web, password encryption isn't available. Select **Editing** > **Open in Desktop** first.

## Open, change or remove the password

Open the file and enter the password. To change it, return to **Encrypt with Password**, enter a new one and save.

To [remove the password](https://support.microsoft.com/en-us/word/remove-a-password-from-a-document):

1. Open the document with the password.
2. Go to **File** > **Info** > **Protect Document** > **Encrypt with Password**.
3. Clear the **Password** box and select **OK**.
4. Save.

## Encryption or editing restrictions?

| Goal | Use |
|---|---|
| Nobody opens the file without the password | Encrypt with Password |
| People may read but not change | Restrict Editing |
| Some people may edit some parts | Restrict Editing with exceptions |

To allow edits to selected parts only:

1. Go to **Review** > **Restrict Editing**.
2. Check **Allow only this type of editing in the document** and choose **No changes (Read only)**.
3. Select the text that may be edited. Under **Exceptions**, choose **Everyone** or specific people.
4. Select **Yes, Start Enforcing Protection** and set a password if you want. Microsoft can't recover this password either.

To lift it, open **Restrict Editing** and select **Stop Protection**. Details are in [allow changes to parts of a protected document](https://support.microsoft.com/en-us/word/allow-changes-to-parts-of-a-protected-word-document). Editing restrictions do not keep people from reading or copying the text.

## Share a protected file safely

Encryption only helps if you send the password separately from the file. Follow these rules:

- Send the file by email and the password by phone or a different messaging app.
- Use a different password for each recipient group or project.
- Note in your password manager which file the password belongs to.
- Remove the password when the file no longer needs it, so it does not get lost over the years.

Anyone who knows the password can open the file, copy the text and save an unprotected copy. A password controls who gets in. It does not control what they do afterwards.

## Protect other file types

For workbooks, see [how to password protect an Excel file](https://www.m365.fm/community/u/mirko-p/blog/how-to-password-protect-an-excel-file/). If you send a PDF instead, you can set a password during export, as in [convert Word to PDF](https://www.m365.fm/community/u/mirko-p/blog/how-to-convert-word-to-pdf-and-pdf-to-word/).

In companies, sensitivity labels can apply encryption centrally, without a shared password. See [create, apply and troubleshoot sensitivity labels](https://www.m365.fm/community/u/mirko-p/blog/sensitivity-labels-in-microsoft-365-create-apply-troubleshoot/).

## If it doesn't work

- **Encrypt with Password is missing.** The option isn't available in Word for the web. Open the file in desktop Word.
- **The password is rejected.** Check Caps Lock, because the password is case sensitive. In general experience, a different keyboard language also changes some characters.
- **The file does not open in the browser.** Word for the web [can't open encrypted documents](https://support.microsoft.com/en-us/word/differences-between-using-a-document-in-the-browser-and-in-word). Use desktop Word.
- **You forgot it.** Microsoft [can't retrieve it](https://support.microsoft.com/en-US/Word/you-cannot-recover-a-document-that-is-protected-with-a-password-if-the-password-is-lost-in-word). An earlier unprotected copy may exist in email or backups.

## Common mistakes

- Using editing restrictions when the content is secret.
- Keeping only one protected copy and no record of the password.

## Sources

- [Protect a Word document with a password (Microsoft Support)](https://support.microsoft.com/en-us/word/protect-a-word-document-with-a-password)
- [Remove a password from a document (Microsoft Support)](https://support.microsoft.com/en-us/word/remove-a-password-from-a-document)
- [Lost password documents can't be recovered (Microsoft Support)](https://support.microsoft.com/en-US/Word/you-cannot-recover-a-document-that-is-protected-with-a-password-if-the-password-is-lost-in-word)
- [Add a password to a document (Microsoft Support)](https://support.microsoft.com/en-us/office/add-password-to-document-59c652b7-0f67-4607-8571-63314211c9a3)
- [Allow changes to parts of a protected Word document (Microsoft Support)](https://support.microsoft.com/en-us/word/allow-changes-to-parts-of-a-protected-word-document)
