# SEO metadata

| Field | Value |
|---|---|
| Meta title | AI Automation Data Loss: Recover and Prevent Deletions (54 characters) |
| Meta description | When an agent or flow deletes mail or files in Microsoft 365: where the data goes, how to scope and restore it, and the controls that prevent it. (145 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/ai-automation-data-loss-incident/` |
| Main keyword | AI automation data loss |
| Search intent | Problem solving and preventive: "An AI agent or automation deleted emails or files in Microsoft 365. Can we get them back, how do we find out what happened, and how do we stop it from happening again?" Audience: security, compliance and Microsoft 365 operations practitioners |
| Secondary keywords | agent deleted emails, recover deleted emails Exchange Online admin, Restore-RecoverableItems, Recoverable Items folder, SharePoint recycle bin 93 days, Microsoft 365 Backup restore, mailbox audit HardDelete, RBAC for Applications Exchange, least privilege for agents, Copilot Studio ask the end user before running |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,532 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Power Automate flow or AI agent accidentally deleted emails SharePoint files Microsoft 365 recover" and related queries. Page one is a mix of Microsoft Q&A threads ("very large loss of data", restoring files overwritten by Power Automate), university help desk pages on recovering deleted items, Message Center notes on restoring deleted Power Automate flows, backup vendor blogs on "agentic recovery" and a Learn training unit on recovering content.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Q&A threads | real incidents in users' words | answers are partial and scattered; no prevention |
| University help desk pages | clear end-user recovery steps | end-user view only; no admin bulk restore, no audit, no automation angle |
| Backup vendor blogs | strong on backup | sell a product; ignore native tools and the identity cause |
| Learn training module on recovery | official per-workload steps | no incident flow, no link to agent permissions |

**Gaps this article fills:** the full anatomy of an automation deletion in Microsoft 365, from the permission grant to the delete call; one table that shows where deleted mail, files and messages go and for how long; admin bulk recovery with PowerShell and Microsoft 365 Backup; scoping the damage with mailbox audit; and the preventive controls that sit in Exchange, SharePoint, Purview and Copilot Studio. General AI incident handling (severity, roles, communication) and retention design are not repeated here: retention design is unit 8 of this course.

---

# AI Automation Data Loss: Anatomy of a Cleanup Incident and the Controls That Prevent It

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** When an AI agent or automation deletes data in Microsoft 365, the data is usually recoverable for a limited time: Exchange keeps deleted mail in the Recoverable Items folder (14 days by default, up to 30) and SharePoint keeps deleted files in recycle bins for 93 days [1][3]. The big exception is a hard delete through the SharePoint CSOM or REST API, which purges files at once [3]. Retention policies and Microsoft 365 Backup extend your safety net [4][7]. Prevention starts with scoped app permissions, recycle instead of delete, and a human confirmation step [5][6][9].

> **Key takeaways**
> - Automation fails at machine speed. The damage is decided by four things set long before the incident: the identity's permissions, the delete method, the safety net and the monitoring.
> - Exchange admins can bulk restore deleted mail with `Restore-RecoverableItems`, but only while the deleted item retention period has not expired. Single item recovery is on by default for new Exchange Online mailboxes [1][2].
> - SharePoint API calls can "recycle" or "delete". Deleting "results in the item being immediately purged" with no recycle bin [3]. Require recycle in every automation you approve.
> - Mailbox auditing logs HardDelete, SoftDelete and MoveToDeletedItems by default for owner, delegate and admin access, which is how you scope the damage [5].
> - Exchange RBAC for Applications can limit an app to the mailboxes it needs, but it adds to Entra ID grants. Remove the unscoped Entra grant or the scope has no effect [6].
> - Microsoft 365 Backup costs $0.15 per GB per month and offers 10-minute restore points for recent data, as of December 2026 [4].

> **About this unit:** This is unit 7 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [insider risk management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-insider-risk-management/). This unit looks at the opposite risk: not a person, but an automation that deletes data. The next unit covers [data lifecycle management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-lifecycle-management/), where you design retention and deletion on purpose.

## Why automation turns a mistake into an incident

A person who deletes the wrong folder deletes one folder. An automation with the same mistake runs it for every item that matches, in every mailbox it can reach, until someone notices. AI adds a second layer: the decision to delete may come from a model's classification, not from a fixed rule. A wrong classification is no longer an annoyance. It is a delete instruction.

The unit video, "The Night the Emails Died: Anatomy of an AI Cleanup", tells the story of a chaotic shared mailbox as a noir crime scene. Three agents clean it up: a case scanner that reads emails and attachments and creates structured cases, a traffic controller that routes cases by rules, skills and capacity, and a shadow operator in Copilot Studio that drafts replies for human agents to review. The video is a positive story about customer service automation in Dynamics 365. Its "silence" on Monday morning is a clean mailbox, not lost data. Note that the video does not discuss data loss at all, and it does not name licenses or costs. Its rollout advice is sound for our topic too: start with the scanner, then add routing, then drafting, and keep humans as editors.

This unit asks the security question behind the story: what if the cleanup crew deletes the evidence? The same design that empties a shared mailbox in seconds can empty it of the wrong things. The controls in this unit are what make the video's staged approach safe.

## Anatomy of a cleanup incident

The following scenario is illustrative, built from common patterns. It is not a reported incident.

A claims team uses a shared mailbox with 60,000 messages. A developer builds an automation that classifies incoming mail with a language model. Messages classed as "duplicate" or "spam" are deleted to keep the mailbox clean. The automation runs as an Entra app with the Microsoft Graph application permission to read and write mail, consented tenant-wide because that was the quickest way to get it working.

On Thursday a model update changes how the classifier treats forwarded messages. From 6 p.m. it labels every forwarded claim with attachments as "duplicate". By Friday morning, 4,800 messages are gone from the shared mailbox. Because the app permission was tenant-wide, a configuration error also points the automation at two executive mailboxes for an hour. Nobody notices until a customer calls on Monday.

Look at where this could have been stopped:

| Stage | What happened | Control that would have stopped or limited it |
|---|---|---|
| 1. Identity | App had read and write access to every mailbox | Exchange RBAC for Applications scoped to the one shared mailbox, and no unscoped Entra grant [6] |
| 2. Decision | Model output triggered deletion directly | Confidence threshold, move to a review folder instead of delete, a human confirmation step [9] |
| 3. Action | Hard delete call | Soft delete or move; in SharePoint, recycle instead of delete [3] |
| 4. Safety net | Default 14-day deleted item retention | Retention policy on shared mailboxes, deleted item retention raised to 30 days [1][7] |
| 5. Detection | No alert for unusual delete volume | Mailbox audit events for deletes, reviewed by an alert or a daily report [5] |
| 6. Recovery | Restore found most items, not all | Microsoft 365 Backup restore points for critical mailboxes [4] |

Every row is a decision someone made, or failed to make, before Thursday. That is the main lesson: AI automation data loss is rarely an AI problem alone. It is an identity, process and resilience problem that the AI makes faster.

## Where deleted data goes in Microsoft 365

Before you can recover, you need to know which bin the data fell into. Each workload behaves differently.

| Workload | First stop | Second stop | Gone for good when |
|---|---|---|---|
| Exchange mailbox | Deleted Items, or directly Recoverable Items\Deletions on a soft delete [1] | Recoverable Items\Purges, if single item recovery or Litigation Hold is on [1] | Deleted item retention expires: 14 days default, up to 30 days, unless a hold or retention policy keeps the item [1] |
| SharePoint and OneDrive, user or API "recycle" | Site recycle bin [3] | Site collection (second-stage) recycle bin [3] | 93 days after the original deletion; earlier if the second-stage bin exceeds its quota and purges the oldest items [3] |
| SharePoint via CSOM/REST "delete" | None: "immediately purged" [3] | None | Immediately, unless retention keeps a copy [3][7] |
| Content under a retention policy or label | Preservation Hold library (SharePoint, OneDrive), Recoverable Items (Exchange), SubstrateHolds (Teams, Copilot) [7] | | When the retention period ends |
| Whole SharePoint site | Deleted sites, restorable in the SharePoint admin center [3] | | 93 days after deletion [3] |
| Anything protected by Microsoft 365 Backup | Restore points [4] | | End of the configured recovery window [4] |

Three details deserve emphasis.

**The second-stage recycle bin can purge early.** "If the item deleted causes the site collection Recycle Bin to exceed its quota, it starts purging the oldest items until there's space for the most recently deleted item" [3]. A runaway automation that deletes thousands of files can push older deletions out.

**Microsoft support has a short backstop for SharePoint.** "SharePoint retains backups of all content for 14 more days beyond actual deletion" for a full site collection restore through support. After that, "Microsoft no longer retains the data and it isn't recoverable" [3]. This is a point-in-time restore of a site collection or subsite, not of single files, so it overwrites good changes too.

**Single item recovery must exist before the delete.** Microsoft states that it "must be enabled for a mailbox before the item you want to recover is deleted". In Exchange Online it "is enabled by default when a new mailbox is created" [2]. Check that nobody turned it off for shared mailboxes.

## The first hour: stop the automation

The first job is to stop the deletion. Every minute the automation runs, it can also overwrite your recovery window.

1. **Turn off the trigger.** Disable the flow, pause the agent or stop the scheduled job. If you cannot find the owner quickly, disable the app's service principal in Microsoft Entra.
2. **Remove the permission.** Remove the app's Graph grant in Entra ID and any Exchange application role assignment. Be aware that Exchange application permission changes "are subject to cache maintenance that varies between 30 minutes and 2 hours depending on the app's recent usage" [6]. Removing a role does not stop an app instantly. Disabling the identity is faster. Tokens the app already holds can stay valid until they expire, so confirm in the audit log that the deletes have really stopped.
3. **Freeze the evidence.** If legal may get involved, put the affected mailboxes and sites on hold. A hold stops the Managed Folder Assistant from purging the Deletions and Purges folders [1]. This also protects your recovery window.
4. **Extend the clock.** If the default 14 days apply, raise deleted item retention on the affected mailboxes to 30 days [1]. Do it before day 14, not after.
5. **Write down the times.** Note when the automation started, when it changed and when it stopped. The audit search and the restore filters both need a time window.

Broader steps such as incident severity, communication and the roles of legal and the business are part of your organization's incident response plan; this unit focuses on the data.

## Scope the damage with the audit log

You cannot restore what you cannot count. Mailbox auditing is your main tool.

Microsoft states that "Mailbox audit logging is turned on by default in all organizations" [5]. You can confirm this with `Get-OrganizationConfig | Format-List AuditDisabled`; the value False means it is on [5]. The default audited actions include HardDelete, SoftDelete and MoveToDeletedItems for all three sign-in types: owner, delegate and admin [5]. An application that uses impersonation is logged under the admin sign-in type [5].

A practical scoping method:

1. Search Microsoft Purview Audit, or use `Search-UnifiedAuditLog`, for the affected mailboxes and the incident window [5].
2. Filter on HardDelete, SoftDelete and MoveToDeletedItems.
3. Group the events by the identity that performed them. Separate the automation's events from normal user deletions.
4. Count items per mailbox and per folder. This is your recovery target.
5. Check whether any mailbox outside the intended scope appears. In our scenario, the two executive mailboxes appear here.

Two pitfalls. First, customizing the audited actions for a sign-in type removes it from `DefaultAuditSet`, so Microsoft no longer maintains its defaults. Check with `Get-Mailbox -Identity <mailbox> | Format-List DefaultAuditSet` [5]. Second, audit bypass can be set per account with `Set-MailboxAuditBypassAssociation` [5]. Service accounts with audit bypass are invisible in exactly this kind of incident. Review bypass entries as part of your preparation.

For SharePoint and OneDrive, the unified audit log also records file deletions; filter by the app or account and the time window in the same way.

## Recover mail with Recoverable Items

For Exchange, admins can find and restore deleted items in bulk with two cmdlets. You need the Mailbox Import Export role [2].

Search first:

```powershell
Get-RecoverableItems -Identity claims@contoso.com -FilterItemType IPM.Note -FilterStartTime "11/26/2026 6:00:00 PM" -FilterEndTime "11/27/2026 9:00:00 AM"
```

Then restore:

```powershell
Restore-RecoverableItems -Identity claims@contoso.com -FilterItemType IPM.Note -FilterStartTime "11/26/2026 6:00:00 PM" -FilterEndTime "11/27/2026 9:00:00 AM"
```

The parameters shown by Microsoft include `-SubjectContains`, `-FilterItemType`, `-FilterStartTime`, `-FilterEndTime`, and `-MaxParallelSize` for several mailboxes at once [2]. Check the cmdlet reference for the full syntax before you run it in production.

What you can and cannot get back:

- Items in Recoverable Items\Deletions can be restored by users with Recover Deleted Items in Outlook and by admins [1][2].
- Items in Purges "can't be recovered by a user", but "administrators can recover purged messages if the deleted item retention period for the item hasn't expired" [2].
- Admins can also search the Recoverable Items folder with eDiscovery, since it is indexed [1].
- Calendar items are kept longer: purged after 120 days instead of 14 [1].
- Watch the quota. The Recoverable Items folder has a hard limit of 30 GB, or 100 GB when the mailbox is on hold or under a retention policy [1]. When it is full, "no more items can be stored in the folder" [1]. A mass deletion in a large shared mailbox can hit it.

Restore into the original mailbox only after the automation is fully stopped. Otherwise it may delete the restored items a second time.

## Recover files in SharePoint and OneDrive

For files, the path depends on how they were deleted.

**Recycled files.** Restore from the site recycle bin, then from the site collection recycle bin. Items stay there for 93 days from the original deletion [3]. Site owners can restore; for large volumes, use PowerShell or a script that filters by the deleting account and the time window.

**Hard-deleted files.** If the automation used the CSOM or REST delete call, the files are not in any recycle bin [3]. Your options are, in this order:

1. The Preservation Hold library, if a retention policy or label covered the site [7].
2. Microsoft 365 Backup, if the site was protected [4].
3. A support request for a point-in-time restore of the site collection, within 14 days [3].

**Whole sites.** A deleted site collection can be restored by a global or SharePoint admin in the SharePoint admin center within 93 days [3].

## Recover with Microsoft 365 Backup

Microsoft 365 Backup protects "all or select SharePoint sites, OneDrive accounts, Exchange mailboxes, and Entra directory objects" [4]. Its facts as of December 2026 [4]:

| Workload | Restore points | Recovery window | Restore granularity |
|---|---|---|---|
| SharePoint and OneDrive | Every 10 minutes for the last two weeks, then weekly | 3 months, 6 months or 1 to 10 years; 1 year default | Full site or account rollback; granular file and folder restore |
| Exchange Online | Every 10 minutes for the last 52 weeks | 3 months, 6 months, 1 or 2 years; 1 year default | Full mailbox or item level; restores only modified or deleted items |
| Microsoft Entra (Backup and Recovery Premium, public preview) | Daily | Fixed 30 days | Supported object types |

Pricing is "$0.15 per GB per month for all data protected by Backup. Restores are free" [4]. Microsoft gives restore rates of up to 1 to 3 TB per hour for large restores, and single-site or single-account restores from an express restore point take "on average between 10 minutes and 120 minutes, depending on site size" [4].

For automation incidents, the 10-minute restore points matter. You can pick the point just before the automation went wrong. The mailbox item-level restore "only modified/deleted items from prior point in time" [4], which suits our scenario: restore the deleted claims without touching new mail.

Two cautions. Backups are append-only and "immutable unless expressly deleted by the Backup tool admin via product offboarding", with a 90-day grace period [4]. The backup admin is therefore part of your attack surface; protect that role with strong authentication and a small group. And backup is a policy you set before the incident. Decide which mailboxes and sites are critical enough to pay for.

## The controls that prevent it

Recovery is the second-best outcome. These controls stop the deletion or shrink its blast radius.

### 1. Scope the identity

Most mailbox automations use an app identity, and the default path is a tenant-wide Graph permission. Exchange RBAC for Applications lets you "grant permissions to an application that's independently accessing data in Exchange Online", paired with a resource scope "to specify which mailboxes an app can access" [6]. It replaces Application Access Policies [6].

The trap: RBAC permissions "act in addition to grants you make in Microsoft Entra ID". They are "a union operation" [6]. If the app still has an unscoped Mail permission in Entra ID, your Exchange scope changes nothing. Microsoft says "it's important that you remove the assignment" from Entra ID [6].

Setup in short [6]:

```powershell
New-ServicePrincipal -AppId <AppId> -ObjectId <ServicePrincipalObjectId> -DisplayName "Claims cleanup"
New-ManagementScope -Name "Claims mailbox" -RecipientRestrictionFilter "CustomAttribute1 -eq 'ClaimsAutomation'"
New-ManagementRoleAssignment -App <ServicePrincipalObjectId> -Role "Application Mail.ReadWrite" -CustomResourceScope "Claims mailbox"
Test-ServicePrincipalAuthorization -Identity "Claims cleanup" -Resource claims@contoso.com
```

The test cmdlet shows whether a permission applies to a mailbox, but it "excludes permissions that might be granted separately in Microsoft Entra ID" [6]. Check Entra ID separately. To scope by administrative unit, Microsoft recommends the native parameter on the role assignment instead of a management scope [6]. The filter follows Microsoft's own example with `CustomAttribute1`, so set that attribute on the claims mailbox first [6].

For SharePoint automations, the same principle applies: give the app access to the sites it needs, not to all sites.

### 2. Make the action reversible

- **Move, don't delete.** A cleanup automation should move mail to a review folder or archive. Deletion can be a separate, later step after a human check.
- **Recycle, don't delete, in SharePoint.** Make "recycle" a code review rule for every CSOM or REST call [3].
- **Soft delete over hard delete in Exchange.** Soft-deleted items land in Recoverable Items\Deletions, where users and admins can restore them [1].

### 3. Put a human in the loop for destructive tools

In Copilot Studio, every tool has the setting **Ask the end user before running**, which "Asks the user to confirm before the tool runs" and is "Set to No by default" [9]. Turn it on for any tool that deletes, moves or overwrites. The same page notes that tools run with the end user's credentials by default, so "Users only get data they're allowed to see", or with maker-provided credentials for shared resources [9]. Maker credentials on a delete tool are a red flag in review.

A confirmation prompt needs a person in the conversation. For an autonomous agent started by a trigger, build the approval into the flow instead, for example an approval step before a bulk action.

### 4. Keep a safety net

- A retention policy on shared mailboxes and important sites means "Retention wins over deletion": deleted items are kept in Recoverable Items or the Preservation Hold library until the period ends [7]. Org-wide retention policies come with Microsoft 365 E3 and Business Premium, as of December 2026 [8].
- Raise deleted item retention to the 30-day maximum on shared mailboxes used by automations [1].
- Add Microsoft 365 Backup for mailboxes and sites where a 10-minute restore point is worth $0.15 per GB [4].

Retention design itself, including the timing of Teams and Copilot deletion, is the topic of unit 8.

### 5. Watch the delete rate

Use the default mailbox audit events [5] to build a simple alert or daily report: delete events per identity per hour. A cleanup automation that normally deletes 50 items a day and suddenly deletes 4,000 is your early warning. Remove audit bypass from automation accounts [5].

### 6. Roll out in stages

The video's advice fits here: start with the scanner, then add routing, then drafting. For a cleanup automation, run it in report-only mode first: log what it would delete, and compare with a human sample. Only then let it move items, and only much later let it delete.

## Readiness checklist

- [ ] Inventory of every automation and agent that can delete or move mail, files or messages, with an owner.
- [ ] No unscoped Graph mail permissions for automations; RBAC for Applications scopes in place [6].
- [ ] Delete actions in SharePoint code use recycle, not delete [3].
- [ ] Copilot Studio tools that delete or overwrite have "Ask the end user before running" set to Yes [9].
- [ ] Single item recovery confirmed on shared mailboxes; deleted item retention 30 days [1][2].
- [ ] Retention policy on shared mailboxes and key sites [7][8].
- [ ] Microsoft 365 Backup for critical mailboxes and sites [4].
- [ ] Mailbox audit defaults intact; no audit bypass for automation accounts [5].
- [ ] Delete-rate alert or report per identity [5].
- [ ] Mailbox Import Export role assigned to the recovery team in advance [2].
- [ ] A tested restore runbook, practiced on a test mailbox and a test site.

## Worked example: restoring the claims mailbox

Back to the illustrative scenario. It is Monday, 9:00 a.m.

**9:05.** The service owner disables the cleanup app's service principal in Entra ID. The developer confirms the flow is off.

**9:20.** The Exchange admin raises deleted item retention on the claims mailbox and both executive mailboxes to 30 days [1]. Legal asks for a hold on all three; the compliance team places it, which stops automatic purging from Deletions and Purges [1].

**9:40.** The security analyst searches the audit log for HardDelete, SoftDelete and MoveToDeletedItems by the app between Thursday 6 p.m. and Friday 9 a.m. [5]. Result: 4,812 deletions in the claims mailbox, 37 in one executive mailbox, none in the other.

**10:30.** The admin, who already holds the Mailbox Import Export role, runs `Get-RecoverableItems` with the time window, then `Restore-RecoverableItems` [2]. 4,790 items return. 22 items are missing: they were hard deleted, and single item recovery had been turned off on this shared mailbox years ago, so they never reached the Purges folder [1][2].

**11:00.** Because the claims mailbox is protected by Microsoft 365 Backup, the admin runs an item-level restore from the restore point at 5:50 p.m. on Thursday. Only deleted and modified items come back [4]. The 22 missing items return.

**Afterwards.** The app gets a new identity with RBAC for Applications scoped to the claims mailbox only, and the Entra grant is removed [6]. The classifier now moves items to a "Review" folder; a person deletes weekly. A retention policy covers all shared mailboxes [7]. A daily delete-rate report goes to the service owner [5].

Without the backup, 22 customer claims would be lost. Without the audit log, nobody would know about the executive mailbox.

## Common mistakes

**Assuming the recycle bin has everything.** CSOM and REST delete calls skip it [3].

**Fixing the scope in Exchange but not in Entra ID.** Permissions are a union; the unscoped grant still works [6].

**Restoring before stopping.** The automation deletes the restored items again.

**Waiting too long.** The 14-day default runs from the deletion, not from discovery [1]. Raise it on day one.

**Customizing audit settings and losing defaults.** A custom audit set is no longer maintained by Microsoft [5].

**Treating retention as backup.** Retention keeps copies for compliance; Microsoft 365 Backup is built for point-in-time restore [4][7].

**Giving a delete tool maker credentials.** The tool then acts with the maker's access for every user [9].

## Limits and licensing (as of December 2026)

- Deleted item retention: 14 days default, 30 days maximum [1].
- Recoverable Items: 30 GB hard limit, 100 GB on hold or retention, 105 GB with archive on hold [1].
- SharePoint recycle bins: 93 days; Microsoft support restore of a site collection within 14 days after final deletion [3].
- Exchange application permission changes: 30 minutes to 2 hours to take effect [6].
- RBAC for Applications supports Microsoft Graph and EWS, up to 10,000 applications per organization; exclusive management scopes do not restrict app access [6].
- Microsoft 365 Backup: $0.15 per GB per month, restores free; Entra Backup and Recovery Premium is in public preview at $0.025 per object per month [4].
- Retention policies: included with Microsoft 365 E3 and Business Premium; adaptive scopes and auto-apply labels need E5-level plans [8].
- Copilot Studio confirmation only works when a user is present to confirm [9].

## FAQ

### Can I recover emails deleted by a Power Automate flow or AI agent?

Usually yes, if you act within the deleted item retention period. Soft-deleted and purged items stay in the Recoverable Items folder, 14 days by default and up to 30 [1]. Admins can bulk restore them with `Restore-RecoverableItems` [2].

### How long are deleted SharePoint files kept?

93 days in the site and site collection recycle bins, unless the second-stage bin exceeds its quota [3]. Files deleted with a CSOM or REST delete call skip the recycle bin [3].

### How do I find out what an automation deleted?

Search the audit log for HardDelete, SoftDelete and MoveToDeletedItems in the affected mailboxes and group by identity. These actions are audited by default [5].

### How do I restrict an app to one mailbox?

Use RBAC for Applications in Exchange Online with a management scope or an administrative unit, and remove the unscoped permission from Entra ID [6].

### Is Microsoft 365 Backup worth it for automation risk?

For critical mailboxes and sites, often yes. It offers 10-minute restore points for recent data and item-level mailbox restore, at $0.15 per GB per month as of December 2026 [4].

### Does a retention policy stop an agent from deleting data?

No. Users and automations can still delete. The policy keeps a copy in Recoverable Items or the Preservation Hold library, so the content remains recoverable and discoverable [7].

### How do I make a Copilot Studio agent ask before it deletes something?

Set **Ask the end user before running** to Yes on the tool. It is No by default [9].

## Conclusion and next steps

AI automation data loss follows a predictable anatomy: an over-privileged identity, a model decision wired straight to a destructive action, an irreversible delete method, a thin safety net and no monitoring. Microsoft 365 gives you good tools at each stage. Recoverable Items and recycle bins buy time, the audit log shows the scope, `Restore-RecoverableItems` and Microsoft 365 Backup bring data back, and RBAC for Applications, recycle-instead-of-delete and confirmation prompts stop the next incident.

Start this week:

1. List every automation and agent that can delete data, with its identity and permissions.
2. Remove unscoped mail permissions and replace them with RBAC for Applications scopes.
3. Raise deleted item retention to 30 days on shared mailboxes used by automations.
4. Turn on "Ask the end user before running" for destructive Copilot Studio tools.
5. Practice one restore on a test mailbox and a test site.

Continue with [unit 8 on data lifecycle management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-lifecycle-management/) to design retention as your safety net. Related units: [unit 6 on insider risk management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-insider-risk-management/) for risky human behavior, [unit 10 on eDiscovery](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-ediscovery/) for holds and searches, and [unit 14 on SharePoint agents and data leaks](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-agent-data-security/) for scoping agents. Glossary entries on m365.fm: [least privilege](https://www.m365.fm/entity/least-privilege/), [Microsoft Graph permissions](https://www.m365.fm/entity/microsoft-graph-permissions/), [human in the loop](https://www.m365.fm/entity/human-in-the-loop/), [audit logs](https://www.m365.fm/entity/audit-logs/) and [Microsoft 365 Backup](https://www.m365.fm/entity/microsoft-365-backup/). The full course is on the [Data Security and Compliance Professional course page](https://www.m365.fm/learn/course/data-security-compliance-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened on December 4, 2026 in this session. (S) = opened today. Dates are the "last updated" dates shown on the pages.

1. Recoverable Items folder in Exchange Online (last updated September 25, 2026). Microsoft Learn. https://learn.microsoft.com/exchange/security-and-compliance/recoverable-items-folder/recoverable-items-folder (S)
2. Recover deleted messages in a user's mailbox in Exchange Online (page shows May 30, 2024; metadata updated August 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/exchange/recipients-in-exchange-online/manage-user-mailboxes/recover-deleted-messages (S)
3. SharePoint data deletion in Microsoft 365 (last updated August 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-data-deletion (S)
4. Overview of Microsoft 365 Backup (last updated November 21, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/backup/backup-overview (S)
5. Manage mailbox auditing (last updated June 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/audit-mailboxes (S)
6. Role Based Access Control for Applications in Exchange Online (last updated August 21, 2026). Microsoft Learn. https://learn.microsoft.com/Exchange/permissions-exo/application-rbac (S)
7. Learn about retention policies and retention labels (last updated July 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/retention (S)
8. Microsoft Purview service description, Data Lifecycle Management and Records Management section (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
9. Add tools to custom agents, Microsoft Copilot Studio (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-tools-custom-agent (S)

# Editorial notes

- Video flag: the unit video (4uJa8vDWu-c, "The Night the Emails Died: Anatomy of an AI Cleanup", 12:05) is about AI customer service automation in Dynamics 365 and Copilot Studio (case scanner, routing, drafting agent), not about data loss. The unit title promises deletion incidents, so the article uses the video as setup and says plainly that the video does not cover data loss. Consider a note on the course page or a better-matching video.
- Overlap: the AI incident response article of the AI Transformation Leader course (not live yet, not linked) uses the same video and an email-to-case worked example. This article stays on data recovery and preventive controls and leaves severity, roles and communication out.
- The scenario and worked example are illustrative, marked as such.
- To verify before publishing: the RecipientRestrictionFilter property in the RBAC example (PrimarySmtpAddress) against the supported filter list; whether the SharePoint unified audit log events (FileDeleted, FileDeletedFirstStageRecycleBin) should be named (no page opened for them, so the article stays generic); the Microsoft 365 Backup en-us URL served an outdated preview page during research, the neutral URL [4] showed the current page.
- The WebFetch budget ran out several times; the Dynamics 365 Case Management Agent page and the Power Automate deleted-flow restore notice were not opened and are not cited.

## Review log

### Round 1: draft 2026-12-04

- Opened today: [1] to [9].
- Word count (`wc -w`, H1 to end of conclusion): 4489.
- Internal links: course page (3x), unit 6 (previous, 2x), unit 8 (next, 2x), units 10 and 14; entities least-privilege, microsoft-graph-permissions, human-in-the-loop, audit-logs, microsoft-365-backup, mirko-peters (all present in data/entities.json).
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- RBAC for Applications [6] reopened: union with Entra grants, cache 30 minutes to 2 hours, 10,000 apps, exclusive scopes, test cmdlet, replaces Application Access Policies confirmed. The `PrimarySmtpAddress` filter could not be confirmed on the filterable properties page (page text truncated), so the example now uses `CustomAttribute1` as in Microsoft's own example. Admin unit sentence made precise (native parameter on the role assignment).
- Microsoft 365 Backup [4] reopened (updated November 21, 2026): $0.15 per GB per month, free restores, restore points, windows and Entra preview price confirmed. The "under 20 mins" small-site figure was not found; replaced with the page's "10 minutes and 120 minutes" for express restore points.
- Mailbox auditing [5] defaults rechecked via the third-party mirror github.com/merill/purview-docs-mirror. SharePoint audit event names remain generic (not verified).
- Word count: 4,502.

### Round B: critic/SEO/expert 2026-12-04

- Short answer gives recovery windows and prevention before the first H2; FAQ 7, course page 2x, prev unit 6 and next unit 8 links correct. Meta title 54, description 145 characters.
- Expert fixes: added that tokens already issued to a disabled app stay valid until they expire, so the stop must be confirmed in the audit log. Worked example: the 22 missing items were explained by items "deleted weeks earlier", which could not have been in Recoverable Items any more; now explained by single item recovery turned off on the shared mailbox (consistent with [1][2] and the earlier warning).
- Word count: 4,532.
