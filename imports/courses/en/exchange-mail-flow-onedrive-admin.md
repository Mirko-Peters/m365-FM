# SEO metadata

| Field | Value |
|---|---|
| Meta title | Exchange Mail Flow Rules and OneDrive Admin Guide (49 characters) |
| Meta description | Exchange Online mail flow rules explained: order, testing, limits and backups. Plus what really happens to OneDrive files when a user leaves. (141 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/exchange-mail-flow-onedrive-admin/` |
| Main keyword | Exchange Online mail flow rules |
| Search intent | Practical and informational: "How do mail flow rules work, why does a rule not do what I expect, and how do I manage them safely?" Second intent of the same unit: "Where did the OneDrive files go, and what happens to a OneDrive when a user leaves?" Audience: Microsoft 365 admins, help desk leads and MSP technicians |
| Secondary keywords | transport rules Exchange Online, mail flow rule priority, stop processing more rules, test mail flow rules, Export-TransportRuleCollection, transport rule limits, OneDrive deleted user retention, unlicensed OneDrive accounts, OneDrive files disappeared, OneDrive personal vs work, Known Folder Move |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,125 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Exchange Online mail flow rules guide best practices 2026" and "OneDrive deleted user retention what happens when employee leaves". Microsoft Learn dominates both result sets.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Mail flow rules (transport rules) in Exchange Online" (updated July 10, 2026) | 2,000 | authoritative: components, AND/OR logic, priority, 30-minute delay, no rule history | no limits, no change management, no worked example |
| learn.microsoft.com "Best practices for configuring mail flow rules" (updated July 28, 2025) | 850 | testing and scoping advice, DLP ordering | no limits, no inventory or export, no naming or rollback guidance |
| learn.microsoft.com "OneDrive retention and deletion" | 1,200 | the deletion timeline with manager emails and the 93-day recycle bin | does not connect to the 2026 billing rules for unlicensed accounts beyond a short note |
| orchestry.com "OneDrive offboarding" (February 12, 2026) | 2,400 | offboarding scenarios and workflow | vendor content; claims there is no manager notification before deletion, which Microsoft documents; nothing on unlicensed billing or the 365-day clock |

**Gaps this article fills:** no ranking page explains the timing difference between mail flow rules and inbox rules together with the limits, a safe change routine (export, test mode, report) and the 2026 status of `Import-TransportRuleCollection`. On the OneDrive side, no page combines the "wrong OneDrive" diagnosis, the deletion timeline, the unlicensed account billing and the 365-day nonpayment clock in one offboarding sequence. Retention policies and backup design stay in the unit 14 and unit 16 articles.

---

# Exchange Online Mail Flow Rules and OneDrive Admin: Where Mail and Files Really Go

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Exchange Online mail flow rules (transport rules) act on messages in transit, before delivery, for the whole organization. Inbox rules act after delivery in one mailbox [1]. Rules run in priority order, a matching rule can stop all rules below it, changes can take 30 minutes and there is no rule history [1]. On the OneDrive side, "missing" files are often in the other OneDrive account. When a user leaves, cleanup starts only when the account is deleted from Entra ID, and unlicensed OneDrive accounts become read-only after 60 days and are archived after 93 days [6][8].

> **Key takeaways**
> - Mail flow rules run before the inbox, inbox rules after. That timing explains most "my rule does not work" tickets [1].
> - Multiple conditions combine with AND, multiple exceptions with OR, and exceptions override conditions [1].
> - Priority 0 runs first. "Stop processing more rules" hides every rule below it for that message [1][2].
> - Limits for every plan: 300 transport rules, 8 KB per rule, 20 KB for all patterns and word lists, 100 recipients added by rules [5].
> - Export your rules before every change. `Import-TransportRuleCollection` is being deprecated, and the documented restore removes all existing rules first [2].
> - Personal and work OneDrive accounts cannot be merged; they only sit side by side [12].
> - Removing a license or blocking sign-in does not start OneDrive cleanup. Deleting the user does [6].
> - Since July 1, 2026, unpaid unlicensed OneDrive accounts run on a cumulative 365-day nonpayment clock [8].

> **About this unit:** This is unit 6 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers Exchange Online mail flow rules and OneDrive administration, including what happens to files when a user leaves. The previous unit covers [Intune app protection policies](https://www.m365.fm/learn/course/m365-administration-professional/intune-app-protection-policies/). The next unit covers [Teams, Viva Engage and Viva Learning administration](https://www.m365.fm/learn/course/m365-administration-professional/teams-viva-engage-viva-learning-admin/).

## Two ticket types, one skill

This unit pairs two topics that fill help desk queues. The first video is about mail that behaves strangely: a disclaimer on every reply, an external warning that does not appear, a message that never arrives. The second video is about files that "disappeared" from OneDrive. Both come down to the same skill: knowing where something actually happens and in which order.

| Ticket | First question to ask | Where to look |
|---|---|---|
| Mail was changed, blocked or redirected | Did a transport rule or an inbox rule act? | message trace, then rule list [1][3] |
| A rule "does nothing" | Is it enabled, enforced, and not blocked by a rule above it? | rule order and mode [1][2] |
| Files are gone from OneDrive | Is the user in the right OneDrive account? | sync app account tab [11] |
| A leaver's files are gone | Was the account deleted, and when? | OneDrive deletion timeline [6] |
| Nobody can open a former user's OneDrive | Is the account unlicensed and read-only or archived? | SharePoint admin center report [8] |

## How mail flow rules work

A mail flow rule identifies messages as they flow through the organization and acts on them. Microsoft also calls them transport rules. They are "similar to" Outlook inbox rules but act on messages in transit, not after delivery, and offer a richer set of conditions and actions [1].

The second video gives the clearest example. An "External" warning banner on mail from outside cannot be built as an Outlook rule, because by the time Outlook sees the message it is already in the mailbox. A transport rule sits earlier in the path, adds the banner on the way in and applies to every mailbox at once.

### Conditions, exceptions, actions

Each rule has four parts [1]:

| Part | Purpose | Logic with several entries |
|---|---|---|
| Conditions | which messages the rule applies to | AND: all must match |
| Values inside one condition | for example several domains | OR: any one matches |
| Exceptions | which messages are excluded | OR: any one excludes; exceptions override conditions |
| Actions | what happens | all are applied |

Two consequences are easy to miss. First, if you need OR between two different conditions, you need two rules [1][3]. Second, a rule with no conditions and no exceptions applies to **every** message. Microsoft's own example is a delete action that would remove all inbound and outbound mail [1].

### Properties that change behavior

Rules also have properties [1]:

- **Priority:** processing order. 0 is the highest and runs first. New rules get a priority based on creation date.
- **Mode:** enforce, or test with or without Policy Tips.
- **Severity:** needed for the rule to show in reports.
- **Activation and expiry dates:** handy for temporary rules such as a holiday auto-response banner.
- **Stop processing more rules:** prevents later rules from applying to a matched message.
- **Match sender address in message:** header, envelope or both.
- **Defer on error:** by default a failing rule is skipped; you can choose to resubmit the message instead.

### What rules do not see

All messages except system messages are evaluated [1]. Rules do not process Exchange NDRs, approval notifications to the arbitration mailbox or journal reports. For encrypted mail, rules always see envelope headers. S/MIME content is not inspected, and Microsoft Purview Message Encryption or RMS-protected content needs transport decryption before content conditions can match [1].

Mail flow rules also run before DLP rules. If a DLP rule adds recipients, the message with those new recipients is not evaluated by mail flow rules again [4].

## Order and "stop processing": the rule that wins

Rules run in the order shown in the Exchange admin center. The top rule has priority 0 [2]. If a matching rule has **Stop processing more rules**, no rule below it applies to that message [1].

That is why a rule written two years ago can beat the rule you added this morning. A typical case: an old rule "Bypass spam filtering for partner domain" at priority 0 with stop processing, and a new external tagging rule at priority 7. Mail from the partner domain never gets the external tag, and nobody remembers why.

**How to check the order in PowerShell** [2]:

```powershell
Connect-ExchangeOnline
Get-TransportRule | Format-List Name,Priority
Get-TransportRule | Format-Table Name,State
```

**Our ordering convention** for small and mid-sized tenants:

1. Security rules first: blocks, encryption, quarantine routing.
2. Tagging next: external sender banners, subject prefixes.
3. Disclaimers and signatures after that.
4. Exceptions for trusted systems (scanners, fax, apps) scoped as tightly as possible.
5. "Stop processing" only on rules that block or delete, where nothing else should happen. Microsoft recommends it in that case [4].

Microsoft warns against bypassing filtering for all internal messages. A compromised account could then send malicious content without any filtering [1]. Scope bypass rules to specific, authenticated senders such as a scanner's address.

## Safe changes: export, test, enforce, report

Two facts make every rule change risky. A new or edited rule can take up to 30 minutes, or more, to take effect [1][2]. And rule history is not kept, so you cannot revert a rule to an earlier state [1]. Treat every change like a small deployment.

### 1. Export before you change

A readable CSV is good for review. The rule collection as XML is the only full backup [2]:

```powershell
Get-TransportRule | Select-Object Name, Priority, State, Mode, Comments |
  Export-Csv ".\transport-rules-$(Get-Date -Format yyyyMMdd).csv" -NoTypeInformation

$file = Export-TransportRuleCollection
[System.IO.File]::WriteAllBytes("$PWD\transport-rules-$(Get-Date -Format yyyyMMdd).xml", $file.FileData)
```

**Warning on restore.** As of December 2026, Microsoft says `Import-TransportRuleCollection` "will be deprecated" in Exchange Online PowerShell. The documented replacement is a script that stops if any rules exist and asks you to remove all current rules first [2]. A full restore therefore wipes every rule created since the export. For a single broken rule, re-create it by hand from the CSV and the XML.

### 2. Build the rule in test mode

In the Exchange admin center go to **Mail flow > Rules**, select **Add a rule** and pick a template or **Create a new rule** [2]. Rules created in the admin center are disabled by default [2]. Set the rule mode on the **Settings** tab to one of the test modes [3]:

- **Test without Policy Tips**, together with the action **Generate incident report and send it to**.
- **Test with Policy Tips**, together with **Notify the sender with a Policy Tip**.

### 3. Test a range of messages

Microsoft recommends testing messages that should match and messages that should not, internal and external messages, replies, and messages that might interact with other rules [3]. Wait at least 30 minutes after creating the rule before testing; testing sooner gives inconsistent results [3].

### 4. Read the results

- **Message trace** (Mail flow > Message trace): in the details, the Event column shows "Transport rule" and the Action column what happened [3].
- **Incident reports** go to the recipients you set in the action [3].
- **Exchange Transport Rule report** under **Reports > Mail flow** shows how often each rule matched. It needs a severity other than "Not specified" or "Not audit". Most data appears within 24 hours, some takes up to five days [2][3].

### 5. Enforce and inform

Remove the test action, set the rule mode to **Enforce** and save. Then tell users about rules that affect them [3].

**Common test findings** [3]:

| Finding | Fix |
|---|---|
| Disclaimer is added again on every reply | add an exception for a unique phrase from the disclaimer |
| Rule with two conditions matches too rarely | conditions use AND; split into two rules |
| "Sent to" does not match a distribution group | use "is a member of this group" instead |

## Limits that bite in busy tenants

These limits apply to Microsoft 365 Business, Enterprise and frontline plans [5]:

| Limit | Value |
|---|---|
| Transport rules per organization | 300 |
| Journal rules | 300 |
| Size of one transport rule | 8 KB |
| All MatchesPatterns and ContainsWords expressions across all rules | 20 KB |
| Recipients added to a message by all transport rules | 100 |
| Forwardee limit per redirecting rule | 10 recipients |
| Redirections per message | 1 |
| Inbox rule size per mailbox | 256 KB |
| Recipient rate limit | 10,000 recipients per day, rolling 24 hours |

Values as of December 2026 [5]. For attachment content inspection, the same Microsoft page is inconsistent: its text says only the first 2 MB of text extracted from an attachment is inspected (extracted text, not file size), while its limits table says 1 MB [5]. Plan for the lower value.

The 20 KB pattern budget is the one that surprises admins. A long list of blocked keywords or account number patterns in several rules uses it up quickly. Microsoft suggests keeping long keyword lists in a text file and building the rule with PowerShell [4], which also makes the list easier to review.

## Mail flow rule hygiene checklist

- [ ] Every rule has a comment with owner, ticket and purpose.
- [ ] A dated CSV and XML export exists before every change.
- [ ] No rule older than two years without review.
- [ ] No "stop processing" rule above security, tagging or encryption rules unless it blocks.
- [ ] Rules that bypass spam filtering are scoped to specific, authenticated senders [1].
- [ ] No rule without conditions, unless it is meant for every message [1].
- [ ] Each rule has a severity so it appears in the transport rule report [2].
- [ ] New rules ran in test mode first [3].

## OneDrive: two products with one name

The unit's OneDrive video opens with the most common panic: the files are not gone, the user is in the wrong OneDrive. OneDrive for home and OneDrive for work or school are separate accounts. Microsoft says they "cannot be merged, but they can be used side by side", and work folders cannot be synced or shared into personal OneDrive folders [12]. Files only move between them if someone copies or drags them [12].

**Diagnosis in three questions:**

1. Which accounts are on the sync app's **Account** tab? You can sync several work or school accounts, but only one personal account [11].
2. Where was the file saved? A file saved to the personal OneDrive on a home laptop will never appear in the work OneDrive.
3. Was it deleted? Then check the recycle bin (see below).

**Prevent the confusion with policy.** Two OneDrive sync policies help on managed Windows PCs [13]:

- **Prevent users from syncing personal OneDrive accounts** blocks sign-in with a Microsoft account in the sync app. By default, personal sync is allowed.
- **Allow syncing OneDrive accounts for only specific organizations** limits sync to a list of tenant IDs. Users get an error when they add an account from another organization. Do not enable it together with the block list policy [13].

### Deleted files: the safety nets

- Work or school accounts: restore files deleted in the last **93 days**, unless the admin changed the retention setting [10].
- Personal accounts: **30 days** [10].
- Microsoft 365 subscribers can restore their whole OneDrive to any point in the last **30 days**, which is the right tool after ransomware or a mass deletion by a sync error [10].

### Known Folder Move

Known Folder Move redirects Desktop, Documents, Pictures, Screenshots and Camera Roll into OneDrive [14]. Use **Silently move Windows known folders to OneDrive** together with the prompt policy as a fallback, because the prompt asks users to fix errors when a silent move fails [14]. Once it works, add **Prevent users from redirecting their Windows known folders to their PC** [13][14].

Roll out in batches. For the silent policy on existing devices, Microsoft recommends no more than 1,000 devices a day and 4,000 a week; for the prompt policy, 5,000 a day and 20,000 a week [14]. If you used Windows Folder Redirection before, disable that Group Policy object first and leave the contents in place, then enable Known Folder Move [14].

## What happens to OneDrive when a user leaves

This is where admins lose data or money. The sequence, with default settings, as of December 2026:

### Step 1: deletion starts the clock, not the license

"Blocking sign-in or removing the license doesn't start cleanup." The OneDrive retention period begins only when the account is deleted from Microsoft Entra ID [6].

### Step 2: the manager gets access

Access delegation is on by default. After deletion, the manager receives an email with access to the OneDrive and the date of deletion. If no manager is set, the secondary owner gets it. If neither is set, nobody gets automatic access [6]. Seven days before the retention period ends, a reminder follows [6]. Set a secondary owner under **More features > User profiles > Setup My Sites > My Site Cleanup** [6].

The manager can now move files out with the "Move to" option, which keeps sharing permissions and moves rather than copies. Lists and Forms are not included [9].

### Step 3: retention, then the recycle bin

The default retention for deleted users' OneDrive accounts is **30 days**. Change it in the SharePoint admin center under **Settings > Retention** to any value from 30 to 3,650 days [7], or with `Set-SPOTenant -OrphanedPersonalSitesRetentionPeriod` [6]. The new value applies to the next deleted users and to those currently being deleted, not to deletions already completed [7]. After retention ends, the OneDrive goes to the site collection recycle bin for **93 days** [6].

### Step 4: retention policies and holds win

Microsoft Purview retention policies and labels take precedence over the standard OneDrive deletion process. An eDiscovery hold keeps the OneDrive until the hold is removed [6]. Retention design is covered in the unit 14 article on [Compliance Manager and records management](https://www.m365.fm/learn/course/m365-administration-professional/compliance-manager-records-management/), and holds in the unit 15 article on [eDiscovery and insider risk management](https://www.m365.fm/learn/course/m365-administration-professional/ediscovery-insider-risk-management/).

## Unlicensed OneDrive accounts: the 2026 rules

A OneDrive counts as unlicensed when the license was removed, expired or never assigned, when the owner was deleted from Entra ID, or when a duplicate account exists after a move between countries or companies [8]. The lifecycle with default settings [8]:

| Unlicensed day | State |
|---|---|
| 60 | read-only |
| 93 | archived (or recycle bin, depending on state) |
| 275 | no longer available in eDiscovery |
| 365 cumulative unpaid days | subject to deletion |

Prices and rules as of December 2026 [8]:

- **Reactivation:** $0.60 per GB, one time, per account.
- **Storage:** $0.05 per GB per month for unlicensed accounts archived longer than 93 days.
- **Billing setup:** pay-as-you-go billing, then the **Unlicensed OneDrive accounts** toggle under Microsoft 365 Archive. Billing starts when you enable it.
- **365-day clock:** since July 1, 2026, unpaid accounts run on a cumulative nonpayment clock. Accounts already unlicensed and unpaid on July 1, 2026 face deletion no earlier than July 1, 2027.
- **Holds:** retention policies and holds are honored only when billing is enabled. Without billing, accounts can be deleted at 365 days even with holds [8].
- **Relicensing:** assigning a license reactivates an archived account that still has a user, within 24 to 48 hours, without a reactivation fee.
- **Exclusions:** these rules do not apply to EDU, GCC or DoD customers.

Find these accounts in the **SharePoint admin center > Reports > OneDrive accounts**, download the CSV and use **View more details** for accounts not yet at 93 days [8]. Unused SharePoint storage cannot be applied to them [8].

The second point deserves attention from anyone relying on legal holds: if you hold a leaver's OneDrive for a case, check that billing is enabled.

## Worked example: offboarding a sales manager

A sales manager leaves on March 31. HR wants client files kept for the successor. Legal has no hold. The tenant uses the default 30-day retention.

**Mail:**

1. Convert the mailbox or forward mail per your policy. Check the rule list for any transport rule that names the user (for example a bcc rule for a sales approval) and update it, with an export first [2].
2. Message trace for the first week to confirm nothing still routes to the old address [3].

**OneDrive:**

1. Before deletion, confirm the user's manager is set in Entra ID, or set a secondary owner [6].
2. Delete the user on April 1. The 30-day retention starts now, not when the license was removed [6].
3. The successor's manager receives the access email and moves the shared client folders to the sales team site with "Move to" [9].
4. On day 23, the reminder email arrives [6]. Anything not moved by day 30 goes to the recycle bin for 93 days [6].
5. Do not leave the account unlicensed for months "just in case". It turns read-only at 60 days, archived at 93, and reactivation then costs $0.60 per GB [8].

**Variation with a legal hold:** if legal had placed an eDiscovery hold, the OneDrive would stay until the hold is removed [6], and billing for unlicensed accounts must be enabled for the hold to be honored beyond 365 days [8].

## Common mistakes

- **Testing a new rule after five minutes.** Rules can take 30 minutes or more [1][3].
- **No export before a change.** There is no rule history [1].
- **Restoring the full XML to fix one rule.** The documented restore removes all existing rules first [2].
- **"Stop processing" on a tagging rule.** Every rule below it is skipped for those messages [1].
- **Bypass rules for all internal mail.** A compromised account then sends unfiltered [1].
- **Treating license removal as offboarding.** OneDrive cleanup starts only at account deletion [6].
- **No manager or secondary owner.** Nobody gets access and nobody gets warned [6].
- **Unlicensed accounts as a free archive.** They cost money after 93 days and can be deleted after 365 unpaid days [8].
- **Assuming holds protect unlicensed accounts without billing.** They do not [8].

## Limits and licensing as of December 2026

- 300 transport rules, 8 KB per rule, 20 KB for patterns and word lists across all rules [5].
- Rules do not process NDRs, journal reports or arbitration mailbox messages [1].
- `Import-TransportRuleCollection` is being deprecated; the replacement script requires an empty rule set [2].
- OneDrive retention for deleted users: 30 to 3,650 days [7].
- Unlicensed OneDrive: read-only at 60 days, archived at 93, 365-day cumulative nonpayment clock since July 1, 2026, $0.60 per GB reactivation, $0.05 per GB per month storage; not for EDU, GCC or DoD [8].
- Known Folder Move rollout: 1,000 devices a day and 4,000 a week for the silent policy on existing devices [14].
- Simplified file transfer does not cover Lists or Forms, and viewing externally shared files is not yet available [9].

## FAQ

### What is the difference between a mail flow rule and an inbox rule?

A mail flow rule works for the whole organization while the message is in transit, before delivery. An inbox rule works in one mailbox after delivery [1].

### How many mail flow rules can I create in Exchange Online?

Up to 300 transport rules per organization, each up to 8 KB, with 20 KB for all patterns and word lists combined [5].

### Why is my mail flow rule not working?

Check that it is enabled and in Enforce mode, that no rule above it uses "Stop processing more rules", that its conditions are not too narrow (they combine with AND), and wait at least 30 minutes after a change [1][3].

### How do I back up Exchange Online mail flow rules?

Run `Export-TransportRuleCollection` and save the file data as XML, plus a CSV from `Get-TransportRule` for review [2].

### Where did my OneDrive files go?

Often into the other account: personal and work OneDrive are separate and cannot be merged [12]. Otherwise check the recycle bin: 93 days for work accounts, 30 days for personal ones [10].

### What happens to a OneDrive when a user is deleted?

The manager or secondary owner gets access and an email. After the retention period (30 days by default) the OneDrive goes to the recycle bin for 93 days, unless a retention policy or hold applies [6].

### What happens to unlicensed OneDrive accounts?

They become read-only after 60 days and are archived after 93 days. Reactivation costs $0.60 per GB and archived storage $0.05 per GB per month, as of December 2026 [8].

### How long can I keep a deleted user's OneDrive?

Set the retention from 30 to 3,650 days in the SharePoint admin center [7]. For longer or legal retention, use Purview retention policies or holds [6].

## Conclusion and next steps

Mail flow and OneDrive tickets look like two topics, but they reward the same habit: know where the action happens and in which order. For mail, that means rules in transit before inbox rules, priority 0 first, "stop processing" used sparingly, and every change exported and tested first [1][2][3]. For OneDrive, it means checking the account before assuming loss, and treating offboarding as a sequence that starts with the account deletion, not the license [6][12]. The 2026 billing rules for unlicensed accounts make that decision urgent [8].

**Next steps:**

1. Export your transport rules today and add owner comments to each [2].
2. Review the order: security, tagging, disclaimers, tightly scoped exceptions.
3. Set a secondary owner for OneDrive cleanup and decide your retention for deleted users [6][7].
4. Open **Reports > OneDrive accounts** and decide for every unlicensed account: move, retain by policy or delete [8].
5. Continue with the next unit on [Teams, Viva Engage and Viva Learning administration](https://www.m365.fm/learn/course/m365-administration-professional/teams-viva-engage-viva-learning-admin/). For automation, the unit 3 article on [Microsoft Graph PowerShell permissions](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-graph-powershell-permissions/) helps, and the unit 16 article on [Microsoft 365 Backup and ransomware](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-backup-ransomware/) covers recovery beyond the recycle bin. All units are on the [course page](https://www.m365.fm/learn/course/m365-administration-professional/).

**Further reading on m365.fm:** [Exchange Online mail flow rules best practices](https://www.m365.fm/community/u/mirko-p/blog/exchange-online-mail-flow-rules-best-practices/) · [OneDrive personal vs business](https://www.m365.fm/community/u/mirko-p/blog/onedrive-personal-vs-business-understanding-key-differences-and-best-use-cases/) · [How to manage multiple accounts in OneDrive](https://www.m365.fm/community/u/mirko-p/blog/how-to-manage-multiple-accounts-in-onedrive/) · Glossary: [Mail flow rule](https://www.m365.fm/entity/mail-flow-rule/) · [Exchange Online](https://www.m365.fm/entity/exchange-online/) · [OneDrive](https://www.m365.fm/entity/onedrive/) · [Retention policies](https://www.m365.fm/entity/retention-policies/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page where noted.

1. Mail flow rules (transport rules) in Exchange Online (last updated July 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/exchange/security-and-compliance/mail-flow-rules/mail-flow-rules (S)
2. Manage mail flow rules in Exchange Online (last updated July 28, 2025). Microsoft Learn. https://learn.microsoft.com/exchange/security-and-compliance/mail-flow-rules/manage-mail-flow-rules (S)
3. Test mail flow rules in Exchange Online (last updated June 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/exchange/security-and-compliance/mail-flow-rules/test-mail-flow-rules (S)
4. Best practices for configuring mail flow rules in Exchange Online (last updated July 28, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/exchange/security-and-compliance/mail-flow-rules/configuration-best-practices (S)
5. Exchange Online limits (last updated November 11, 2026). Microsoft Learn (service description). https://learn.microsoft.com/en-us/office365/servicedescriptions/exchange-online-service-description/exchange-online-limits (S)
6. OneDrive retention and deletion. Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/retention-and-deletion (S)
7. Set the OneDrive retention for deleted users (last updated April 5, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/set-retention (S)
8. Manage unlicensed OneDrive user accounts (last updated August 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/unlicensed-onedrive-accounts (S)
9. Simplified file transfer for departing employees. Microsoft Support. https://support.microsoft.com/office/simplified-file-transfer-for-departing-employees-125a47a6-2a93-42e8-88ac-241ca5c1b118 (S)
10. Restore deleted files or folders in OneDrive. Microsoft Support. https://support.microsoft.com/en-us/office/restore-deleted-files-or-folders-in-onedrive-949ada80-0026-4db3-a953-c99083e6a84f (S)
11. Sync with multiple accounts. Microsoft Support. https://support.microsoft.com/en-us/office/sync-with-multiple-accounts-8ba5d09d-12f6-484c-af08-ce9da19163ad (S)
12. How do I merge my OneDrive for home with my OneDrive for work or school? Microsoft Support. https://support.microsoft.com/onedrive/how-do-i-merge-my-onedrive-for-home-with-my-onedrive-for-work-or-school (S)
13. Use Group Policy to control OneDrive sync app settings (last updated September 29, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/use-group-policy (S)
14. Redirect and move Windows known folders to OneDrive (last updated March 27, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/redirect-known-folders (S)

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 6 "Mail flow and OneDrive". Videos: EVDp_wHO1kA (mail flow rules; German transcript read, consistent with [1]; the external banner example is reused), qfBn8vzpANU (why OneDrive files disappear; consumer storage figures in the video are not repeated because the unit is about work accounts).
- Main keyword choice: the unit covers two topics. "Exchange Online mail flow rules" is the primary search intent; the OneDrive part targets secondary keywords (OneDrive deleted user retention, unlicensed OneDrive accounts). The H1 carries both.
- Boundary to unit 5: no app protection. Boundary to units 14, 15, 16: retention policies, eDiscovery holds and backup only linked.
- Practical guidance without a source is our recommendation and worded as such: ordering convention, hygiene checklist items on comments and review age, worked example (illustrative company).
- Volatile: `Import-TransportRuleCollection` deprecation [2], unlicensed OneDrive billing and 365-day clock [8], simplified file transfer limits [9].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 6 section of `microsoft-365-administration-guide.md` and the German transcripts of both videos.
- All 14 sources opened today. Re-verified from the big guide: rule logic, priority, 30 minutes, no history, bypass warning, NDRs [1]; limits table [5]; deletion timeline and precedence [6]; unlicensed lifecycle, prices, July 1, 2026 clock, exclusions, report path [8]; restore windows [10]; Known Folder Move policies and rollout limits [14]. Updated against the big guide: `Import-TransportRuleCollection` is now marked "will be deprecated" and the replacement script removes all rules [2]. New: test procedure and report requirements [3], DLP ordering [4], retention range 30 to 3,650 days [7], manager "Move to" transfer [9], personal vs work accounts [11][12], sync tenant restriction policies [13], day 275 eDiscovery and holds-without-billing note [8].
- The big guide's `-Mode Audit/AuditAndNotify` statement was dropped because [3] documents only the admin center mode names.
- [5] shows 1 MB (table) and 2 MB (text) for attachment inspection; the article states both and advises the lower value.
- [7] was opened in its nl-nl locale (same page, footer April 5, 2025); the en-us URL is cited. [2], [5] and [6] showed no "last updated" date in the fetched text.
- Internal links checked in repo data: course page (3x), units 3, 5, 7, 14, 15, 16; blog posts exchange-online-mail-flow-rules-best-practices, onedrive-personal-vs-business-understanding-key-differences-and-best-use-cases, how-to-manage-multiple-accounts-in-onedrive (data/sidebar_related.json, data/seo_overrides.json); entities mail-flow-rule, exchange-online, onedrive, retention-policies, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion, without the further-reading line): 4051.
- No exam codes, no em dashes, no YouTube links.
- Open: neighbouring unit articles not yet published (links use slugs from the list).

### Round A: fact check 2026-12-04

- `Import-TransportRuleCollection`: [2] still says "will be deprecated", no date; replacement script stops if rules exist and the page removes all rules first. Text correct.
- Attachment inspection: [5] (last updated November 11, 2026) text says first 2 MB of extracted text, table says 1 MB; sentence clarified, lower value advice kept.
- Unlicensed OneDrive: [8] re-checked (60/93 days, $0.60/GB, $0.05/GB/month, July 1, 2026 clock, July 1, 2027 earliest deletion, holds only with billing, EDU/GCC/DoD excluded). No change. Dates added to sources [2] and [5].
- Word count (`wc -w`, H1 to end of conclusion): 4,104.
- No exam codes, no em dashes, no YouTube links added.

### Round B: critic/SEO/expert 2026-12-04
- Added the "Updated: December 2026 · Reading time" line under the H1 and rewrote the About box to the course pattern ("This is unit 6 of 20") with a one-line unit summary.
- Checked: short answer covers the search intent; meta title 49, description 141 characters; FAQ 8 questions; course page linked 2x; prev (unit 5) and next (unit 7) links correct; no overlap with unit 7.
- Word count (`wc -w`, H1 to end of conclusion): 4,125.
- No exam codes, no em dashes, no YouTube links added.
