---
title: "SharePoint access denied after recreating a user account"
summary: "A returning employee signs in but cannot open an old SharePoint site. Check for a site user ID mismatch, run the diagnostic and protect existing OneDrive files."
status: approved
publish: false
author: mirko-p
date: 2026-12-28
render: v2
topics: [sharepoint, onedrive, entra-id]
faq:
  - q: "Does a changed display name mean a new account ID?"
    a: "A display name change alone does not establish that the account was recreated. Ask the identity team to confirm the account history."
  - q: "How long can the OneDrive correction take?"
    a: "Microsoft allows approximately 24 hours after a successful OneDrive repair for updates such as the app tile and the additional site to settle."
  - q: "Should I make the returning employee an owner of every affected site?"
    a: "No. Restore only the access the person needs now. A broad ownership change can grant excessive access and leave the original mismatch unresolved."
---

A colleague returns after a year away. Their email address is the same, they can open Outlook and they can use a new team site. An older project site shows **Access denied**. Resending the same link produces the same result. This pattern gives the help desk a specific question to investigate.

## Does the pattern fit a site user ID mismatch?

| Observation | Check first |
|---|---|
| The user cannot sign in to Microsoft 365 at all | Check the sign-in failure before investigating site permissions. |
| Only one document fails and the rest of the site opens | Review access to that item and the sharing link. |
| The account was recreated and older sites fail | Compare the current identity with the identity known to each affected site. |
| OneDrive now opens a different address ending in a number or GUID | Record both addresses and verify who owned the original OneDrive. |

SharePoint keeps information about site users in a **UserInfo** list. Reusing the user principal name can leave a reference to an older identity there. A matching email address is insufficient evidence of entitlement to previous files.

## Run the diagnostic with the right inputs

1. Ask the identity team to confirm whether the original account was restored or a different account was created. Verify the returning person's current responsibilities with the site owner.
2. Collect the affected sign-in name and the original site URL. Use the site address instead of a document sharing link. For OneDrive, confirm the original address using the diagnostic information in OneDrive settings.
3. As a SharePoint administrator, open [Microsoft's Site User ID Mismatch diagnostic instructions](https://learn.microsoft.com/en-us/troubleshoot/sharepoint/sharing-and-permissions/fix-site-user-id-mismatch) and select **Run Tests**. Enter the account and original URL in the Microsoft 365 admin center.
4. Review the finding and the proposed action. If there is no mismatch, continue with the [standard SharePoint access checks](https://learn.microsoft.com/en-us/troubleshoot/sharepoint/administration/access-denied-or-need-permission-error-sharepoint-online-or-onedrive-for-business).

## Decide what the proposed repair will affect

For a team site, the diagnostic may offer to remove the obsolete ID. Once approved, grant the current account its required permissions and retest the original URL.

For the user's own OneDrive, a repair may reconnect the original site and recycle the newer one. Check for new work on the newer site before approving that step. Confirm the same person owns the history. Never reconnect a previous employee's files solely because someone else now has that address.

## Verify the result with the user

Open the original library with the affected account. Confirm that a permitted document opens and a restricted location remains restricted. Record the tested site, outcome and follow-up owner. Microsoft lists GCC High, DoD and Microsoft 365 operated by 21Vianet as exceptions where this diagnostic is unavailable.

If the problem instead follows a particular link, compare [guest access and sharing links](https://www.m365.fm/community/u/mirko-p/blog/guest-access-vs-sharing-links-sharepoint/).

## For site owners

[SharePoint permissions in practice](https://www.m365.fm/show/episodes/most-sharepoint-permissions-are-built-on-myths/) explains how access accumulates. [Auditing SharePoint Online permissions at scale](https://www.m365.fm/show/episodes/sharepoint-online-permission-auditing-at-scale/) helps you plan a review when several sites are affected.
