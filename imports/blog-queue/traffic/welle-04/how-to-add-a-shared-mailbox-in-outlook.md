---
title: "How to Add a Shared Mailbox in Outlook"
summary: "Add a shared mailbox in Outlook: why it usually appears on its own, how to add it manually in new and classic Outlook, and how to send from it."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [outlook, exchange-online]
keypoints:
  - "An admin must give you access first. The mailbox then usually appears after you close and restart Outlook."
  - "In new Outlook, right-click your account name and select Add shared folder or mailbox."
  - "In classic Outlook, add it under Account Settings, Change, More Settings, Advanced, Add."
  - "Full Access opens the mailbox. Sending from it also needs Send As or Send on Behalf permission."
faq:
  - q: "Why does the shared mailbox not show up in Outlook?"
    a: "Close and restart Outlook and wait a few minutes. If it is still missing, ask your admin to check that you were added as a member. Automatic mapping does not work when access is granted through a security group, so you may have to add the mailbox manually."
  - q: "Does a shared mailbox need its own license or password?"
    a: "Shared mailboxes usually do not need a license. You open the mailbox with your own account, not with a separate password. A license is needed in cases such as more than 50 GB of storage, in-place archiving or litigation hold."
  - q: "Why can't I send as the shared mailbox?"
    a: "Full Access lets you open and manage the mailbox but not send from it. Ask the admin for Send As or Send on Behalf permission."
---
To add a shared mailbox in Outlook, first ask your admin to make you a member, then close and restart Outlook. The mailbox usually appears by itself. If it does not, in new Outlook right-click your account name, select **Add shared folder or mailbox**, enter the address and confirm.

## Before you start

You cannot give yourself access. A Microsoft 365 admin creates the shared mailbox, adds members and controls what they may do. Adding the address in Outlook does not work until that is done.

Three permissions matter:

| Permission | What it allows |
|---|---|
| Full Access | Open the mailbox and work with mail, calendar, contacts and tasks |
| Send As | Send mail that appears to come from the shared address |
| Send on Behalf | Send mail shown as your name on behalf of the shared mailbox |

Full Access alone does not let you send. You also need one of the two send permissions. The details are in our article on [Exchange Online mailbox permissions](https://www.m365.fm/community/u/mirko-p/blog/exchange-online-mailbox-permissions-full-access-send-as-send-on-behalf/).

## New Outlook for Windows

1. Close new Outlook and open it again. Check the folder pane.
2. If the mailbox is missing, wait a few minutes and restart once more.
3. If it is still missing, go to **Mail** and right-click your account name in the folder pane.
4. Select **Add shared folder or mailbox**.
5. Type the address, for example info@contoso.com, and confirm.

The mailbox is listed under **Shared with me**. Expand it to see Inbox, Drafts, Sent Items and the other folders.

## Classic Outlook for Windows

With automatic mapping, the mailbox appears after you restart Outlook. Automatic mapping is on by default when the admin grants access directly to you. It does not work when access is granted through a security group.

To add it by hand:

1. Select **File**, then **Info**, then **Account Settings**, then **Account Settings**.
2. Select your own Exchange account and choose **Change**.
3. Select **More Settings**.
4. On the **Advanced** tab, select **Add**.
5. Enter the email address of the shared mailbox, select **OK**, then **OK** again.
6. Select **Next**, then **Done**, then **Close**. In general experience, older versions show **Finish** instead of **Done**.

This adds it as an additional mailbox inside your account. That is different from adding it as a second account, which you normally should not do, because nobody is meant to sign in to the shared mailbox directly.

## Outlook on the web

You can use a shared mailbox in the browser with your own work account, even if it was not added to desktop Outlook automatically. These steps come from general experience, and the labels can differ slightly:

1. Sign in to Outlook on the web with your own account.
2. In the folder pane, right-click **Folders** or your account name.
3. Select **Add shared folder or mailbox** (or **Add shared folder**).
4. Type the address of the shared mailbox and select **Add**.

## Outlook for Mac

1. Open the **Tools** menu, choose **Accounts** and select the account that has access.
2. Select **Delegation and Sharing**.
3. Open the **Shared With Me** tab and select **+** to add the mailbox.

You can also use **File**, **Open**, **Shared Mailbox**.

## Send and reply from the shared mailbox

In new Outlook:

1. Select **New**, then **Mail**.
2. If the **From** field is hidden, select **Options**, then **Show From**.
3. Choose the shared address under **From**. If it is not listed, select **Other email address** and type it.
4. Write and send.

When you reply to a message in the shared mailbox, check the **From** field before you send. Recipients see only the shared address when you use Send As.

The shared calendar shows up under your calendars after a restart. In new Outlook, shared mailbox contacts are not available yet.

## If it doesn't work

1. Restart Outlook and give a new permission some time.
2. Ask the admin to confirm that you have access to this exact mailbox, granted to you and not only through a group.
3. Add it manually with the steps above.
4. For automatic mapping problems, see our guide on [shared mailboxes that do not appear or cannot be removed](https://www.m365.fm/community/u/mirko-p/blog/shared-mailbox-automapping-not-appearing-or-not-removed/).
5. If sent mail lands in your own Sent Items, read how to [keep shared mailbox sent items in the shared mailbox](https://www.m365.fm/community/u/mirko-p/blog/shared-mailbox-sent-items-not-saved-fix/).

To remove a mailbox that you added by hand in classic Outlook, go back to the same **Advanced** tab. The added mailboxes are listed below **Open these additional mailboxes**. Mailboxes that were mapped automatically do not appear in that list. The admin has to remove your access or turn off mapping.

## Common mistakes

- Trying to sign in to the shared mailbox with its own password.
- Forgetting to check the **From** field before sending, so the reply goes out from your personal address.

## Sources

- [Open and use a shared mailbox in Outlook (Microsoft Support)](https://support.microsoft.com/office/bc127866-42be-4de7-92ae-1ef2f787fd5c)
- [Access a shared mailbox in classic Outlook (Microsoft Support)](https://support.microsoft.com/en-au/office/access-a-shared-mailbox-4b9ad3ce-86ad-4d5d-893a-80e80e8cf950)
- [Open a shared folder or mailbox in Outlook for Mac (Microsoft Support)](https://support.microsoft.com/en-us/outlook/open-a-shared-mail-calendar-or-people-folder-in-outlook-for-mac-1)
- [About shared mailboxes (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/admin/email/about-shared-mailboxes)
- [Full access mailbox isn't automapped (Microsoft Learn)](https://learn.microsoft.com/en-us/outlook/troubleshoot/profiles-and-accounts/full-access-mailbox-not-automapped-outlook-profile)
