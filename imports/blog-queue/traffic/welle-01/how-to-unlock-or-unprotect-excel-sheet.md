---
title: "How to Unprotect an Excel Sheet (Unlock Cells)"
summary: "Unprotect an Excel sheet with Review, Unprotect Sheet. Also unlock only some cells, tell sheet and workbook protection apart, and lost passwords."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [excel]
keypoints:
  - "Go to Review, Unprotect Sheet, and enter the password if one was set."
  - "To let people edit only some cells, unprotect, clear the Locked box for those cells, then protect the sheet again."
  - "Sheet, workbook and file protection are three different things with separate passwords."
  - "Microsoft can't recover a forgotten password. Ask the file owner for it or for an unprotected copy."
faq:
  - q: "Can I unprotect all sheets in a workbook at once?"
    a: "Protection is set for each sheet, so repeat Review, Unprotect Sheet on every protected sheet. Turning off Protect Workbook only frees the sheet structure. It does not unlock cells."
  - q: "I forgot the Excel sheet password. What can I do?"
    a: "Microsoft can't retrieve lost passwords. Ask the person who protected the sheet, check your password manager, or use an earlier or unprotected copy of the file."
  - q: "How do I unlock only certain cells?"
    a: "While the sheet is unprotected, select the cells, press Ctrl+1, open the Protection tab and clear Locked. Then protect the sheet again."
---
Open the protected Excel sheet, go to **Review** > **Unprotect Sheet** and enter the password if one was set. This unprotects the sheet. You can also use **File** > **Info** > **Protect** > **Unprotect Sheet**. Locked cells can then be edited again. Without the correct password, a protected sheet stays protected.

## Unprotect, then protect again

1. Select the sheet tab you want to change. Protection applies to each sheet separately.
2. Select **Review** > **Unprotect Sheet**.
3. Type the password and confirm.
4. Make your changes.
5. Select **Review** > **Protect Sheet**, choose what others may do, set a password if you want one, and confirm.

Step 5 is easy to forget. If others use the file, protect it again before you share it.

## Unlock only some cells

You can keep the sheet protected and let people fill in only a few input cells.

1. Unprotect the sheet.
2. Select the cells that should stay editable.
3. Press **Ctrl+1** (**Command+1** on a Mac) to open Format Cells.
4. Open the **Protection** tab and clear **Locked**.
5. Choose **Review** > **Protect Sheet**.

In the protection dialog, you can also allow actions such as formatting, sorting, or inserting and deleting rows. Read the list before you confirm. For the opposite task, see [how to lock cells in Excel](https://www.m365.fm/community/u/mirko-p/blog/how-to-lock-cells-in-excel/).

## Which protection do you have?

| Type | What it blocks | Where to look |
|---|---|---|
| Worksheet | Changes to locked cells and some actions on one sheet | Review > Unprotect Sheet |
| Workbook structure | Adding, moving, deleting, hiding or renaming sheets | Review > Protect Workbook |
| File | Opening or modifying the file | File > Info |

If you can edit cells but can't add or unhide a sheet, the workbook structure is protected. Select **Review** > **Protect Workbook** again and enter that password to turn it off. If Excel asks for a password before the file opens, this is file protection. See [how to password protect an Excel file](https://www.m365.fm/community/u/mirko-p/blog/how-to-password-protect-an-excel-file/).

A file may also open as read-only for other reasons, such as a "Mark as Final" setting or restricted access rights set by your organization. Those are not sheet protection.

## Forgot the password?

Microsoft states that it can't recover a lost or forgotten password. This article doesn't cover ways around protection. Try these legitimate options:

- Ask the person or team that protected the sheet.
- Look in your password manager or your team's documentation.
- Ask for an unprotected copy.
- If you own the file, look for an earlier version that was saved before protection was added. This is general advice, and it depends on where the file is stored.

Sheet protection is not a security feature. Microsoft says it only prevents changes to locked cells. Don't rely on it to hide sensitive data. To control who can open a file, use file encryption or access permissions.

## If you still can't edit the sheet

- **The password is rejected.** Sheet passwords are case sensitive, so check Caps Lock and your keyboard language.
- **Unprotect Sheet is not there.** If the button reads **Protect Sheet**, this sheet is not protected. Check for workbook protection or a read-only file.
- **You still can't edit after unprotecting.** Look at the title bar for read-only mode. Another person may also have the file open.
- **Only one sheet was unlocked.** Repeat the steps on each protected sheet.
- **Your organization uses a government cloud.** Microsoft says worksheet protection is not available in GCC High or DoD environments.

## Passwords you set yourself

Use at least 8 characters. Microsoft suggests that a passphrase of 14 or more is better. Store it in a password manager, because there is no reset link.

## Common mistakes

- Confusing sheet protection with file encryption.
- Protecting a sheet before unlocking the input cells, so nobody can type anything.

The steps apply to Excel for Microsoft 365, Excel for the web and Excel 2016 to 2024. Menu positions can differ slightly on the web and on Mac.

## Sources

- [Protect a worksheet (Microsoft Support)](https://support.microsoft.com/en-us/excel/protect-a-worksheet)
- [Protection and security in Excel (Microsoft Support)](https://support.microsoft.com/en-us/excel/protection-and-security-in-excel)
- [Protect a workbook (Microsoft Support)](https://support.microsoft.com/en-us/excel/protect-a-workbook)
- [Worksheet.Protect method (Microsoft Learn)](https://learn.microsoft.com/en-us/office/vba/api/excel.worksheet.protect), for case-sensitive passwords
