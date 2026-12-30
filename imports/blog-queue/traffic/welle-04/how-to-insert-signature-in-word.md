---
title: "How to Insert a Signature in Word (Image or Line)"
summary: "How to insert a signature in Word: add a picture of your handwritten signature, save it for reuse, create a signature line or sign digitally."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [word]
keypoints:
  - "To insert a handwritten signature, scan or photograph it, then use Insert > Pictures and crop the image."
  - "Save the signature block as AutoText to reuse it through Insert > Quick Parts > AutoText."
  - "Insert > Signature Line adds a line with an X and an optional signer name and title in desktop Word."
  - "A picture of a signature is not a digital signature. Digital signatures need a certificate."
  - "For printed forms, an underlined tab gives a simple line to sign by hand."
faq:
  - q: "Can I add a signature line in Word for the web?"
    a: "No. Microsoft lists signature lines as a desktop feature. Word for the web keeps an existing line in the file, but you can't edit, move or resize it there. Open the document in desktop Word."
  - q: "How do I add a signature line in Word?"
    a: "In desktop Word, place the cursor where the line belongs and choose Insert > Signature Line. Enter the suggested signer name and title if you want. For a plain printed line, turn on underline, press Tab, then turn underline off."
  - q: "Is a signature picture legally binding?"
    a: "In general experience, a pasted image only shows your handwriting and can be copied by anyone. Whether it is accepted depends on the law and on the other party. For proof of identity, use a digital signature with a certificate or your organization's e-signature service."
---
You can insert a signature in Word as a picture. Sign on paper, scan it, place the cursor in the document and choose **Insert** > **Pictures**. For a line that others sign, choose **Insert** > **Signature Line** in desktop Word. A picture is not a digital signature.

## Which kind of signature do you need?

| Goal | Method |
|---|---|
| Show your handwriting | Picture of your signature |
| Show where someone should sign | Signature line |
| Sign on paper after printing | Underlined space |
| Prove who signed | Digital signature with a certificate |

A picture only shows handwriting. A signature line only marks the place to sign. A digital signature is tied to a certificate that proves the identity of the signer.

Microsoft's page on [inserting a signature](https://support.microsoft.com/en-us/word/insert-a-signature-in-a-word-document) covers Word for Microsoft 365, Word 2024 and Word 2021 on Windows and Mac.

## Insert a picture of your handwritten signature

1. Sign your name on white paper.
2. Scan it, or take a photo, and save it as an image file such as .png or .jpg.
3. In Word, choose **Insert** > **Pictures** and select the file.
4. Select the picture. On the **Picture Format** tab, crop the empty paper around the signature.
5. Drag a corner to resize it.

## Save the signature for later

Create a signature block once and reuse it.

1. Under the image, type your name, job title and contact details.
2. Select the picture and the text together.
3. Choose **Insert** > **Quick Parts** > **Save Selection to Quick Part Gallery**.
4. Enter a name and set the gallery to **AutoText**, then select **OK**.

To use it, choose **Insert** > **Quick Parts** > **AutoText** and pick your entry. For your email, set up a [signature in Outlook](https://www.m365.fm/community/u/mirko-p/blog/how-to-change-signature-in-outlook/) separately.

## Add a signature line

1. Click where the line should be.
2. Choose **Insert** > **Signature Line**.
3. Optionally enter the suggested signer name and title.

Word places a line with an X. This works only in desktop versions of Word that show the **Signature Line** command. The empty line is not a signature yet. You can print the page and sign by hand, or sign the line in Word.

To sign the line in Word, the signer needs a digital certificate, because this step adds a digital signature:

1. Finish all edits first. The signed document becomes read-only.
2. Right-click the line and choose **Sign**. If the file opens in Protected View, continue only when you trust the sender.
3. Type your name next to the X, sign with ink, or choose **Select Image** to add a picture of your signature.
4. Select **Sign**.

### Plain line for printing or forms

For paper, turn on underline with **Ctrl+U**, press **Tab** a few times, then press **Ctrl+U** again. For an on-screen form, insert a 1x1 table, remove all borders and apply only the **Bottom Border**. A 1x2 table lets you add the word Signature or Date next to the line. See [Add a signature line](https://support.microsoft.com/en-us/word/add-a-signature-line). To build a whole form, read [how to create a fillable form in Word](https://www.m365.fm/community/u/mirko-p/blog/how-to-create-fillable-form-in-word/).

## Keep your signature safe

A signature image is personal data. Store it only in places you control, and don't put it in shared templates. When you send a signed document, a PDF keeps the layout stable, but the image can still be copied from it. For contracts, ask the other party which kind of signature they accept before you start.

## Sign with a digital signature

A digital signature uses a certificate to prove identity. You need a current certificate from a trusted certification authority. This method adds an invisible signature: nothing appears in the text.

**Before you sign:** finish all edits and keep an unsigned copy. After signing, the document becomes read-only.

1. Go to **File** > **Info**.
2. Select **Protect Document** > **Add a Digital Signature**.
3. Choose a **Commitment Type** and enter the **Purpose for signing this document**.
4. Select **Sign**.

If you must edit the file later, go to **File** > **Info** > **View Signatures**, open the arrow next to the name and choose **Remove Signature**. The document then has to be signed again. Microsoft explains the options in [add or remove a digital signature](https://support.microsoft.com/en-us/office/security-privacy/add-or-remove-a-digital-signature-for-microsoft-365-files). If your company collects signatures in SharePoint, see [SharePoint eSignature setup](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-esignature-setup-signature-requests-and-approvals-tracking/).

## If it doesn't work

- **No Signature Line button.** Microsoft [lists signature lines](https://support.microsoft.com/en-US/Word/word-features-comparison-word-for-the-web-vs-desktop) for desktop Word, not for Word for the web. In general experience, Word for Mac may not show the button either. Use the plain line instead.
- **You can't add a digital signature.** You may have no valid certificate. Ask your IT team. You may also need Word for Windows for this step.

## Common mistakes

- Sharing a document that contains your signature image with people who could copy it.
- Treating a pasted picture as proof of identity.

## Sources

- [Insert a signature in a Word document (Microsoft Support)](https://support.microsoft.com/en-us/word/insert-a-signature-in-a-word-document)
- [Add a signature line (Microsoft Support)](https://support.microsoft.com/en-us/word/add-a-signature-line)
- [Add or remove a digital signature for Microsoft 365 files (Microsoft Support)](https://support.microsoft.com/en-us/office/security-privacy/add-or-remove-a-digital-signature-for-microsoft-365-files)
