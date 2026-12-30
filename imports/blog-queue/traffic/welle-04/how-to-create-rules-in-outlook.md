---
title: "How to Create Rules in Outlook (New, Classic and Web)"
summary: "Create rules in Outlook to move, sort and handle mail automatically. Steps for new Outlook, classic Outlook and Outlook on the web, plus fixes."
status: review
publish: false
author: mirko-p
date: 2026-12-30
render: v2
topics: [outlook, outlook-web]
keypoints:
  - "In new Outlook, right-click a message, point to Rules and select Create rule."
  - "In classic Outlook, select File, Info, Manage Rules & Alerts, then New Rule."
  - "In Outlook on the web, open Settings, Mail, Rules and select Add new rule."
  - "Rule order matters. Use the arrows to reorder rules and Stop processing more rules to end the chain."
  - "New Outlook does not support rules for Gmail, Yahoo or iCloud accounts."
faq:
  - q: "How do I create a rule in Outlook to move emails to a folder?"
    a: "In new Outlook, right-click a message from the sender, point to Rules, select Create rule, choose the folder and select OK. In classic Outlook, select File, Info, Manage Rules & Alerts and New Rule, then follow the Rules Wizard."
  - q: "How do I run an Outlook rule on emails I already have?"
    a: "In new Outlook, open File, Settings, Mail, Rules and select the Run rule now icon next to the rule. In classic Outlook, open Manage Rules & Alerts, select Run Rules Now, select the rules and then Run Now."
  - q: "Why is my Outlook rule not working?"
    a: "Check that the rule is turned on, that an earlier rule with Stop processing more rules does not handle the message first, and that your account supports rules. Some older client-side rules from classic Outlook do not run in new Outlook."
---
To create a rule in new Outlook, right-click a message, point to **Rules** and select **Create rule**. Pick a folder and select **OK**. In classic Outlook, go to **File** > **Info** > **Manage Rules & Alerts** > **New Rule**. In Outlook on the web, go to **Settings** > **Mail** > **Rules** > **Add new rule**.

A rule checks each incoming message against a condition, then does something with it, such as moving it to a folder. If you have no folder for the mail yet, create it first. By default, a new rule handles only mail that arrives after you create it.

## Create a rule in new Outlook

This is the quickest way to move mail from one sender:

1. Right-click a message from that sender.
2. Point to **Rules** and select **Create rule**.
3. Choose the destination folder and select **OK**.

For a more detailed rule, select **More options** in the same window. To start without a message, select **Home** > **Rules** > **Manage rules**, then **Add new rule**. Then:

1. Enter a name for the rule.
2. Set a condition. Use **Add a condition** for more.
3. Set an action. Use **Add an action** for more.
4. If needed, use **Add an exception**.
5. Select **Save**, or **Discard** to cancel.

## Create a rule in classic Outlook

1. Select the **File** tab, then **Info**.
2. Select **Manage Rules & Alerts**.
3. On the **E-mail Rules** tab, select **New Rule**.
4. In the Rules Wizard, under **Start from a blank rule**, select **Apply rule on messages I receive**, then **Next**.
5. Select the conditions you want, such as a sender, and select **Next**.
6. Select the action you want, such as moving the message to a folder.
7. In the box **Step 2: Edit the rule description**, select each underlined phrase and fill in the person or folder. Then select **Next**.
8. Add exceptions if you need them, and select **Next**.
9. Enter a name for the rule. Leave **Turn on this rule** selected.
10. Select **Finish**, then **OK**.

There is also a shortcut: right-click a message and select **Rules** > **Create Rule**.

Some rules depend on the desktop app. For example, a rule that replies with a template works only while Outlook is running.

## Create a rule in Outlook on the web

1. Select **Settings** > **Mail** > **Rules**.
2. Select **Add new rule**.
3. Enter a name in **Name your rule**.
4. Choose a condition and an action from the lists. Add an exception if you need one.
5. Select **Save**.

You can also right-click a message and select **Rules** > **Create rule**. In some versions, **Create rule** is directly in the menu.

To change a rule later, open the same page and select **Edit rule** next to the rule. Make your change and select **Save**.

## Run a rule on mail you already have

**Check the action first.** A rule that deletes or moves mail does this to every matching message at once. To be safe, test first with a rule that only moves mail to a folder.

- **New Outlook:** open **File** > **Settings** > **Mail** > **Rules** and select the **Run rule now** icon next to the rule.
- **Classic Outlook:** open **Manage Rules & Alerts**. On the **E-mail Rules** tab, select **Run Rules Now**, select the rules and then **Run Now**.
- **Outlook on the web:** a new rule applies to mail that arrives later. For older mail, use the desktop app or move the messages by hand.

## Manage and order rules in new Outlook

These steps are for new Outlook. Open **File** > **Settings** > **Mail** > **Rules**.

| Task | What to do |
| --- | --- |
| Edit | Select **More actions** (three dots), then **Edit rule** |
| Delete | Select **More actions**, then **Delete rule** |
| Change the order | Select a rule and use the up or down arrow |
| Turn off for a while | Use the switch next to the rule name |

Order matters when two rules can match the same message. In the rule settings, the **Stop processing more rules** check box prevents later rules from acting on a message that this rule has handled. Put your narrow rules, such as one for your manager, above broad ones, such as one for all newsletters.

Disabling a rule is often better than deleting it while you test. You can switch it back on without building it again.

## Which account types work

New Outlook does not support rules for third-party accounts such as Gmail, Yahoo and iCloud. Set up filters with that email provider instead.

Rules that you made in classic Outlook may also behave differently. Some of them are client-side rules that do not run in new Outlook. If a migrated rule is broken, create a new one to replace it.

## If your rule does not work

In general experience, these checks help:

1. Check that the rule is turned on.
2. Look at the order. A rule higher in the list with **Stop processing more rules** may handle the message first.
3. Read the condition carefully. A very specific condition, such as an exact subject, misses small differences.
4. Check for exceptions that exclude the message.
5. Look in Junk Email, in case the message was filtered there.
6. If the message sits in a folder but you cannot find it, see [Outlook search not working](https://www.m365.fm/community/u/mirko-p/blog/outlook-search-not-working-fix/).

## Common mistakes

Avoid these when you build rules:

- Building one rule that moves all mail from a whole domain, including messages you need to see.
- Forgetting that a rule keeps working for months. Review your list from time to time.
- Deleting a destination folder that a rule still uses.
- Using a rule to announce that you are away. Use [automatic replies](https://www.m365.fm/community/u/mirko-p/blog/how-to-set-out-of-office-in-outlook/) for that.

If your goal is a cleaner inbox rather than sorting, you may prefer to [archive emails](https://www.m365.fm/community/u/mirko-p/blog/how-to-archive-emails-in-outlook/) after you read them.

## Sources

- [Use rules in new and classic Outlook for Windows (Microsoft Support)](https://support.microsoft.com/office/8400435c-f14e-4272-9004-1548bb1848f2)
- [Organize email with Outlook on the web (Microsoft Support)](https://support.microsoft.com/en-us/outlook/training/organize-email-with-outlook-on-the-web)
- [Manage email messages by using rules, all versions (Microsoft Support)](https://support.microsoft.com/en-us/help/3191893)
- [Use rules to create an out of office message in classic Outlook (Microsoft Support)](https://support.microsoft.com/en-us/outlook/use-rules-to-create-an-out-of-office-message-in-outlook)
- [Emulate the Out of Office Assistant in Outlook (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365-apps/outlook/email-management/emulate-out-of-office-assistant)
