---
title: "Dynamics 365 Email to Case Not Working: Causes and Fixes"
summary: "Dynamics 365 email to case not working? Check email sync, queue item, rule and flow in that order to find and fix missing or duplicate cases."
status: approved
publish: true
author: mirko-p
date: 2026-12-29
render: v2
topics: [email-to-case, dynamics-365-customer-service, dynamics-365-queue, dynamics-365-case-management, cloud-flows]
video: cGlQ4dB9W4s
video_title: "Dynamics 365 AI: Fixing the Email-to-Case Nightmare"
video_date: 2026-12-27
keypoints:
  - "Email-to-case in Dynamics 365 breaks at one of four points: email sync, queue item, record creation rule or Power Automate flow."
  - "The activity monitor shows Skipped, Failed or Ready for Power Automate / workflow, but it stops tracking before the rule's flow runs."
  - "A reply to a tracked email that belongs to an active case is added to that case, so a missing new case is often intended behavior."
  - "Several activity monitor records for one email mean that several queue items triggered a rule, which is the usual sign of duplicate cases."
  - "Flows named ARC: rule item name must be turned on or off by activating or deactivating the rule, not in the Power Automate portal."
faq:
  - q: "Can I process an email again after fixing the rule?"
    a: "Usually. You can manually add the email activity to the monitored queue again, which creates a new queue item for the rule to evaluate. Test one email first, and check that nobody has already created a case by hand, or you may create a duplicate."
  - q: "Why does the email disappear from the queue without a case?"
    a: "When a rule is applied to an email queue item, the item is deactivated and drops out of the queue item view. That is normal and doesn't prove that a case was created. Look up the email in the activity monitor instead."
  - q: "Why does a new email not reopen a resolved case?"
    a: "Record creation rules don't reopen resolved cases automatically. Depending on the wait setting on the Advanced tab, a later email creates a new case or none. To reopen the old case, you can build a Power Automate flow."
  - q: "Why is a team's administrator the owner of my new cases?"
    a: "Because the rule is owned by a team. Microsoft documents that when a team owns the record creation rule, the case it creates is owned by the team's administrator user."
---

When Dynamics 365 email to case is not working, the break is at one of four points: the email never synced, no queue item was created, the record creation rule skipped the email, or the rule's Power Automate flow didn't run. Check them in that order. Duplicate cases usually mean that one email produced several queue items.

This guide covers modern automatic record creation and update rules, often called ARC rules. For the initial setup, see [how to automate email triage in Dynamics 365 Customer Service](https://www.m365.fm/community/u/mirko-p/blog/automate-email-triage-dynamics-365-customer-service/).

## Why is Dynamics 365 email to case not working?

Match your symptom to the first check.

| What you see | Likely cause | First check |
|---|---|---|
| No email record under **Activities** | The email isn't syncing | Mailbox and server-side sync |
| Email exists, nothing in the activity monitor | No active rule for that queue, or no queue item | Queue address and rule status |
| Monitor says **Skipped** | Unknown sender, entitlement, related case or no matching condition | **Reason** and **Recommendation** columns |
| Monitor says **Failed** | The rule hit an error | **Reason** column, then the rule's account |
| Monitor says **Ready for Power Automate / workflow**, but no case | The flow didn't run or failed | Flow run history |
| Two or more cases for one email | Several queue items for the same email | Number of monitor records for that email |

## How do you troubleshoot an automatic record creation rule?

Send a test email from an external address and follow it.

1. **Find the email.** Open **Activities** and look for the email record. If it's missing, work through the [server-side sync mailbox errors](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-server-side-sync-mailbox-errors-alerts/) first.
2. **Check the queue.** An email rule needs a [queue](https://www.m365.fm/entity/dynamics-365-queue/), and an active rule must monitor the one your email went to.
3. **Open the activity monitor.** In the Copilot Service admin center, go to **Case Settings > Automatic record creation and update rules**, open the list of rules and select **View activity monitor**.
4. **Read the reason.** Open the record to see the reason and the recommended fix.
5. **Check the flow.** If the state is **Ready for Power Automate / workflow**, open the run history of the flow named **ARC: rule item name**.

The activity monitor stops tracking before the flow runs. "Ready" means the flow was triggered, not that a case exists.

### What if the queue address is only in Bcc?

Don't rely on Bcc. Put the queue address in **To** or **Cc**. Microsoft's documentation is inconsistent: the troubleshooting page says emails with the queue address in Bcc won't be processed, while the Power Platform page says the `CreateQueueItemForSynchronizingMailbox` setting, which is on by default, is meant for mailboxes that receive email as Bcc recipients. If you depend on Bcc, test whether a queue item appears.

## Why does the record creation rule skip some emails?

**Skipped** is not an error; Microsoft describes it as by design. Usually a condition, an **Advanced** tab setting or a related case is the reason.

- **Unknown sender:** If the sender isn't a contact or account, set **Allow emails from unknown senders** to **Yes** and choose how contacts are handled.
- **Entitlement:** With **Require a valid entitlement on the connected case** set to **Yes**, customers without an active entitlement get no case.
- **Recently resolved case:** The setting **Wait for a specific amount of time after the connected case is resolved** blocks new cases until the time is up. Set to **No**, it creates no case at all while a related case exists. For a new case without delay, choose **Yes** and leave the duration empty.
- **No matching condition:** Compare the rule's conditions with the actual email.

### Why does a reply not create a new case?

A reply to a tracked email is linked to the existing case. Dynamics 365 first compares the hidden **InReplyTo** value with emails it already has, so a new subject line alone doesn't break the link. Some email apps remove that value when the subject changes, though, and then the reply may not be matched. Microsoft documents a custom flow if you want a new case when the subject changes.

### Why do only unknown senders fail?

Creating the contact may be the step that fails. By default, the contact is created in the email owner's context, and a missing permission can stop the case. Setting the environment variable `msdyn_ArcCreateContactWithRuleOwner` to 1 uses the rule owner's permissions instead.

## Why did email to case suddenly stop working?

Check the account the rule runs under. When that account is deleted or disabled, the connected flow is disconnected and you may see "Error matching conditions" or "Unknown error matching rules".

Make sure the account is active, then deactivate and reactivate the rule. The same fix applies to a missing callback registration, another cause of disconnected flows.

Don't switch ARC flows on or off in the Power Automate portal, and don't change their trigger. The update trigger on `importsequencenumber` is intended, and changing it can cause infinite runs.

I recommend a dedicated account that isn't tied to one employee.

## Why does Dynamics 365 create duplicate cases from one email?

Dynamics 365 creates duplicate cases when one email produces more than one queue item and each one triggers a rule. In the activity monitor, make sure the states **Ready for Power Automate / workflow** and **Skipped** are being captured, send a test email and count the records for it. Each **Ready** record is likely to create a case.

Common sources:

1. **Several queues in To or Cc.** By default, an email is added to every queue listed there. Each queue with an active rule can then create a case.
2. **The same queue address twice.** By default, two queue items are created if the queue's address is in **To** and also in **Cc** or **Bcc**.
3. **A flow step that adds the email to a queue again**, such as **AddToQueue**.
4. **A custom workflow or plug-in** that creates queue items after the email or case is created.

Microsoft's advice for avoiding duplicates is one rule with one queue. Route mail for Sales, Support and Billing to one dedicated queue that the rule monitors, for example with an Exchange transport rule.

### Should one email to several queues create one case or several?

It depends on the setting **Email Multi Related for ARC**:

- **No (default):** One case is the intended result, although Microsoft admits that several are sometimes created anyway. The email then appears on the timeline of only one of them.
- **Yes:** A new email creates one case per queue mailbox and is linked to all of them through the **Related** field.

## How do you keep email to case working?

My rule of thumb:

- **Weekly:** Review **Skipped** and **Failed** records.
- **After every rule change:** Send three test emails: a known sender, an unknown sender and a reply to an open case.
- **When someone leaves:** Check whether a rule runs under that person's account.

AI doesn't replace these checks: the Case Management Agent still needs record creation rules to create cases from incoming emails.

If the case exists but reaches nobody, continue with [unified routing and queue assignment failures](https://www.m365.fm/community/u/mirko-p/blog/troubleshoot-dynamics-365-unified-routing-queue-assignment-failures/).

## Sources

- [Incoming email isn't converted to a case (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/dynamics-365/customer-service/email/incoming-email-not-converted-case)
- [FAQ about automatic record creation](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/arc-faqs)
- [Automatically create or update records](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/automatically-create-update-records)
- [Use activity monitor to review and track rules](https://learn.microsoft.com/en-au/dynamics365/customer-service/administer/manage-activity-arc)
- [Create multiple cases from an email sent to multiple mailboxes](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/arc-multiple-cases)
- [Create a new case when email subject changes](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/arc-email-sub-chg)
- [Create queue items from synchronized email messages](https://learn.microsoft.com/en-us/power-platform/admin/create-queue-items-from-synchronized-email-messages)
- [Specify which emails are automatically tracked](https://learn.microsoft.com/en-us/power-platform/admin/email-message-filtering-correlation)
- [Set up Case Management Agent](https://learn.microsoft.com/en-us/dynamics365/customer-service/administer/set-up-autonomous-case-agents)
