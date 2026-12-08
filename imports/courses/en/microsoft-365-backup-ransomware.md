# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft 365 Backup and Ransomware Recovery Guide 2026 (54 characters) |
| Meta description | Does Microsoft back up your data? Native recovery vs Microsoft 365 Backup, the 500-version ransomware trap, restore tests and Graph Data Connect. (145 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-backup-ransomware/` |
| Main keyword | Microsoft 365 backup and ransomware recovery |
| Search intent | Practical and informational: "Does Microsoft back up my Microsoft 365 data, can ransomware wipe SharePoint version history, and what do I need so I can restore after an attack?" Secondary: commercial investigation (what Microsoft 365 Backup costs). Audience: Microsoft 365 and SharePoint admins, security teams, IT leads |
| Secondary keywords | does Microsoft back up Microsoft 365 data, Microsoft 365 Backup pricing, SharePoint version history ransomware, 500 version limit, version history limits PowerShell, Set-SPOTenant EnableAutoExpirationVersionTrim, OneDrive Files Restore, recycle bin 93 days, restore SharePoint site point in time, Microsoft Graph Data Connect, SharePoint permissions dataset |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3,867 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Microsoft 365 backup ransomware version history 2026". Page one is dominated by backup vendors (Spin.AI, Veeam, Acronis, Commvault, CrashPlan, NinjaOne) plus Microsoft's ransomware protection page.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| spin.ai "Why native Microsoft 365 tools are not real backup" (March 21, 2026; modified August 5, 2026) | 1,100 to 1,200 | clear message that native tools are not backup; restore tabletop exercise | no Microsoft 365 Backup facts or prices, no version limit defaults, unsourced statistics, vendor calls to action |
| veeam.com "Microsoft 365 ransomware guide" (updated August 5, 2026) | 3,000 | broad: attack vectors, identity, incident response | Microsoft 365 Backup only as an integration point; no version trimming; restore testing without method; heavy product promotion |
| learn.microsoft.com "Ransomware protection in Microsoft 365" (September 29, 2025) | medium | official recovery windows, shared responsibility domains | no admin steps for version limits, no restore runbook |

**Gaps this article fills:** Vendor pages say "native tools are not backup" but skip the numbers an admin needs: the current default of 500 major versions, that trimmed versions bypass the recycle bin, that the org setting does not touch existing libraries, and what Microsoft 365 Backup costs and restores as of December 2026. This article gives those facts with Microsoft Learn sources, the PowerShell to change version limits, a restore runbook, a worked ransomware example and a neutral view on in-tenant versus separate-tenant backup. It adds Graph Data Connect, the third topic of the course unit, for bulk permission data. eDiscovery holds are left to unit 15.

---

# Microsoft 365 Backup and Ransomware Recovery: What Microsoft Keeps, What It Doesn't and How to Restore

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft keeps Microsoft 365 running and gives you recovery features: version history, recycle bins with 93 days, and Files Restore for the last 30 days [5]. That is availability and short-term undo, not a backup you control. Ransomware that syncs encrypted files can push clean versions past the library limit, and trimmed versions "can't be recovered from recycle bin" [2]. For point-in-time restore of sites, OneDrive accounts and mailboxes, use Microsoft 365 Backup ($0.15 per GB per month as of December 2026) or a partner backup, and test a restore before you need it [1].

> **Key takeaways**
> - The default for new libraries is "Manual version history limits with 500 major version count limit and no expiration" [3]. Versions over the limit are deleted permanently and bypass the recycle bin [2].
> - Changing the org version setting affects only new libraries and new OneDrive accounts. Existing libraries need site-level PowerShell [3][4].
> - Microsoft 365 Backup restores SharePoint and OneDrive from points every 10 minutes for the last two weeks, then weekly. Exchange has 10-minute points for 52 weeks [1].
> - Backups are "immutable unless expressly deleted by the Backup tool admin via product offboarding", with a 90-day grace period after offboarding [1]. Your admin identities are part of the recovery chain.
> - Purview retention and deletion policies do not shorten the backup window [1].
> - Microsoft Graph Data Connect exports Microsoft 365 datasets in bulk to Fabric, Azure Synapse or Azure Data Factory. The SharePoint permissions dataset is the base for oversharing analytics on very large tenants [7][8][9].

> **About this unit:** This is unit 16 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers backup, version-based ransomware and bulk data access with Graph Data Connect. The previous unit covers [eDiscovery and insider risk management](https://www.m365.fm/learn/course/m365-administration-professional/ediscovery-insider-risk-management/). The next unit covers [Copilot admin settings](https://www.m365.fm/learn/course/m365-administration-professional/copilot-admin-settings/).

## Availability is not recoverability

Most organizations move to Microsoft 365 with a quiet assumption: Microsoft runs it, so Microsoft backs it up. Microsoft does a lot. It replicates data, defends the service and offers recovery features. But keeping the service available is a different promise from giving you last Tuesday's state of a deleted site.

The unit has three videos. "Does Microsoft 365 Back Up Your Data? (The Truth)" is a long episode (about 87 minutes, with a sponsor segment) on shared responsibility, native tools, Microsoft 365 Backup and third-party backup. It quotes the Microsoft Services Agreement. Note that this agreement "governs your use of Microsoft consumer online products and services" [6]. Work and school accounts usually fall under the organization's own agreements with Microsoft. The consumer agreement does say "We recommend that you regularly backup Your Content" [6], and the advice to back up is sound either way.

"The M365 Ransomware Trap: How the 501 Version Attack Wipes Data" explains how a script with 501 edits can push out clean versions beyond a 500-version limit. Its chapters on US and EU regulation are the host's view, not legal advice. Its proposed vault in a separate tenant is one design option, discussed below. "Microsoft Graph Data Connect Simply Explained" opens with a conference announcement that is now past. The technical part is current, but check its latency and pricing remarks against Microsoft's pages before you plan.

### The shared responsibility split

Microsoft describes ransomware protection in three domains [5]:

| Domain | Who manages it | Examples |
|---|---|---|
| 1. Tenant level | You | Your users, devices, admin accounts, configuration, versioning and recycle bin settings |
| 2. Service level | Microsoft | Microsoft's workforce and corporate infrastructure, secured with Zero Trust |
| 3. Developers and service infrastructure | Microsoft | Service code, storage and processing of customer data |

Domain 1 is yours. If an attacker signs in as one of your admins, Microsoft's service controls do not know that the actions are malicious. They see a valid admin.

## What native recovery gives you

Microsoft lists these recovery features for Microsoft 365 [5]:

| Feature | Window or limit | Not a backup because |
|---|---|---|
| Version history | At least 500 versions by default, configurable | Versions over the limit are trimmed for good [2] |
| Recycle bin | 93 days, then a 14-day Microsoft recovery window | Same tenant, time-limited, admins can empty it |
| Files Restore (OneDrive and SharePoint) | Any point in the last 30 days | Short window; per library or account |
| Exchange single item recovery | 14 days by default, up to 30 days | Items only, short window |
| Retention policies and holds, Preservation Hold library | As configured | Built for legal preservation, not for fast restore of a whole site |

Teams inherits these controls, because chats sit in Exchange mailboxes and files sit in SharePoint and OneDrive [5].

These features are good. Files Restore alone fixes most accidental mass deletions in OneDrive. But each has a window and lives inside the same tenant as the attacker. For deleted files beyond the recycle bin, our blog post on [restoring permanently deleted SharePoint files](https://www.m365.fm/community/u/mirko-p/blog/restore-deleted-sharepoint-files-beyond-recycle-bin/) covers the remaining options.

## The 500-version problem

Ransomware on a device with the OneDrive sync client encrypts local files. The sync client uploads each encrypted file as a new version. If the attack rewrites files many times, or a script edits them in a loop, old clean versions fall off the end of the version list.

### The facts

- **Default.** "Default Version History limits for your organization is set to Manual version history limits with 500 major version count limit and no expiration" [3].
- **Trimming is permanent.** Versions that exceed library limits are "marked for permanent deletion" and bypass the normal recycle bin. Versions removed by the scheduled trim job "can't be recovered from recycle bin" [2].
- **A user deleting one version is different.** That version goes to the site recycle bin and can be recovered for a period [2].
- **Holds stop trimming.** "For items that are subject to a retention policy (or an eDiscovery hold), the versioning limits for the document library are ignored" until the retention period ends or the hold is released [2].
- **Records are protected.** "Version deletion on documents marked as records is blocked" [2].

So the classic 501-edit attack works against libraries with a count limit and no hold. Files under a retention policy keep their versions, which is one more reason to align retention with unit 14.

### Automatic or manual limits

There are two org-level options [2][3]:

- **Automatic.** Microsoft's recommended setting. It "combines the data recovery benefits that version history offers while optimizing for its storage" [2]. You do not choose a count.
- **Manual.** You set a major version count between 100 and 50,000 and optionally an expiration in days [3].

Neither option replaces a backup. A higher count buys time against a burst of edits. Automatic limits save storage. Do not go low: the UI does not allow fewer than 100 versions or 30 days, and Microsoft warns that lower values set through APIs "can result in the user activity causing an inadvertent data loss" [2].

### Change the org default

In the **SharePoint admin center**, go to **Settings** > **Version history limits**, choose **Automatically** or **Manually**, then **Save** and **Confirm** [3]. With PowerShell [3]:

```powershell
# Review current org settings
Get-SPOTenant | Select EnableAutoExpirationVersionTrim, ExpireVersionsAfterDays, MajorVersionLimit

# Automatic limits for new libraries
Set-SPOTenant -EnableAutoExpirationVersionTrim $true

# Or manual: 1,000 major versions, no expiration
Set-SPOTenant -EnableAutoExpirationVersionTrim $false -MajorVersionLimit 1000 -ExpireVersionsAfterDays 0
```

Know the scope. Changes "apply to new SharePoint libraries and OneDrive user accounts created since the change was made" and can take up to 24 hours [3]. They "will not update the limits applied to existing document libraries" and "will not trim existing version history" [3].

### Change existing sites

For existing libraries, set limits per site. This is PowerShell only [4]:

```powershell
# View site limits
Get-SPOSite -Identity $siteUrl | fl Url, EnableAutoExpirationVersionTrim, ExpireVersionsAfterDays, MajorVersionLimit

# Manual limits on the site's existing libraries
Set-SPOSite -Identity $siteUrl -EnableAutoExpirationVersionTrim $false `
  -MajorVersionLimit 1000 -ExpireVersionsAfterDays 0 -ApplyToExistingDocumentLibraries

# Track the background job
Get-SPOSiteVersionPolicyJobProgress -Identity $siteUrl
```

The update runs in the background and "can take up to 24 hours to process" [4]. Cancelling a job does not roll back libraries that were already updated [4]. Setting site limits does not trim existing versions either; trimming is a separate step [4]. If storage is your concern rather than ransomware, see our post on [trimming SharePoint version history safely](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-version-history-storage/).

## Microsoft 365 Backup

Microsoft 365 Backup is Microsoft's own backup product. It protects "all or select SharePoint sites, OneDrive accounts, Exchange mailboxes, and Entra directory objects" [1]. Microsoft's ransomware guidance recommends it, or a partner solution built on the Microsoft 365 Backup Storage platform, for fast bulk recovery to a pre-attack point in time [5].

### Facts as of December 2026

| Item | SharePoint and OneDrive | Exchange Online |
|---|---|---|
| Restore points | Every 10 minutes for the last two weeks, then weekly snapshots [1] | Every 10 minutes for the prior 52 weeks [1] |
| Recovery window | 3 or 6 months, or 1 to 10 years; existing policies default to 1 year [1] | 3 or 6 months, 1 or 2 years; default 1 year [1] |
| Restore target | Same or new URL [1] | Same or new folder in the user's mailbox [1] |
| Full restore | Rolls the site or account back, "overwriting all content and metadata since that prior point in time" [1] | Restores only modified or deleted items [1] |
| Granular restore | Folder or file restore option [1] | Mail, contacts, calendar and task items [1] |
| Price | $0.15 per GB per month, restores free [1] | $0.15 per GB per month, restores free [1] |

Other points from the same page [1]:

- **Entra objects.** Microsoft Entra Backup and Recovery Premium is in public preview, with one snapshot per day, a fixed 30-day window and a price of $0.025 per protected object per month. The Standard plan included with Entra ID P1 or P2 keeps up to seven days.
- **Immutability.** Backups use append-only storage, so "items can't be changed after an initial save". They are "immutable unless expressly deleted by the Backup tool admin via product offboarding".
- **Offboarding.** SharePoint, OneDrive and Exchange backups have "a fixed 90-day existing backup recovery grace period" after offboarding.
- **Independence from Purview.** "Retention and deletion policies (for example, from Purview) don't affect the backup recovery window".
- **Residency.** "Data never leaves the Microsoft 365 data trust boundary". Only limited metadata goes to Azure for billing.
- **Speed.** In-place restores are fastest. Microsoft recommends express restore points for OneDrive and SharePoint.
- **Scale.** Up to 1,000,000 items per workload, 100 backup policies per workload and 100,000 items per policy. Contact Microsoft for more.
- **File version restore** for SharePoint and OneDrive is listed as "coming soon".

### Estimating cost

The price is per GB of protected data per month, and restores are free [1]. **Illustrative example only** (our own numbers at the list price, before taxes, discounts or data growth): 4 TB of SharePoint and OneDrive data plus 2 TB of mailboxes is 6,000 GB. At $0.15 per GB, that is $900 per month or $10,800 per year as of December 2026. Check your own protected volume and price in the Microsoft 365 admin center. Protect what you cannot lose first: finance, legal, project sites, executive mailboxes and OneDrive accounts of key roles. You can add more later.

## In-tenant backup and the identity question

Microsoft 365 Backup lives inside your tenant and is run by your admins. That is good for residency and restore speed [1]. It also means a stolen admin identity is a risk to the backup itself, because offboarding by the backup admin is the one way backups are deleted [1].

The ransomware video argues for a vault in a separate tenant with separate identities and write-once storage. That is a valid design, and partners can build on the Microsoft 365 Backup Storage platform and run it through their own application [1]. Microsoft also warns that some partner tools "only copies your data to another location" and may not restore fast enough for ransomware recovery [5]. Ask any vendor for measured restore times, not just copy times.

Whatever you choose, protect the recovery chain:

- Assign the Microsoft 365 Backup admin role to a small group, separate from daily admin accounts.
- Require phishing-resistant MFA and strict Conditional Access for those accounts (see [unit 4 on Conditional Access](https://www.m365.fm/learn/course/m365-administration-professional/conditional-access-sign-in-troubleshooting/)).
- Turn on the multi-admin email notification, which alerts a preset group of admins "if a potentially harmful action is taken on the Backup tool" [1], and alert on backup policy changes and offboarding attempts.
- Keep at least one break-glass account that is excluded from automation and stored offline.

## A restore runbook

Write the runbook before the attack. Keep it short enough to follow at 2 a.m.

1. **Contain identity first.** Disable or reset the compromised accounts and revoke sessions. Isolate the infected device. Restoring while the attacker still has access only gives them a second target.
2. **Scope the damage.** Which sites, libraries, OneDrive accounts and mailboxes changed, and when did the first malicious change happen? Version history and the audit log show the timeline.
3. **Choose the restore point.** Pick the last point before the first malicious change. For SharePoint and OneDrive within the last two weeks, you have 10-minute points [1].
4. **Restore to a new URL first** for important sites. Compare with the damaged site, then switch users over [1].
5. **Check legal holds.** If a hold applies, held versions were kept anyway [2]. Tell legal before you overwrite anything.
6. **Inform users.** New URL, what was lost between the restore point and the attack, where to report missing files.
7. **Fix the cause.** Review version limits, backup coverage and admin protection. Record lessons in the runbook.

### Test every quarter

A backup you have never restored is a hope, not a plan. Once per quarter, restore one real site to a new URL and one mailbox folder, measure the time and check permissions and metadata on the restored content [1]. Record the result. If the restore of a key site takes longer than the business can wait, change your design now.

## Worked example: ransomware hits a project site on Friday night

**Situation:** A 400-person engineering company. A user's laptop is infected on Friday at 9 p.m. The OneDrive sync client uploads encrypted copies of 12,000 files into a synced project library. A script then rewrites them repeatedly.

1. **Saturday 8 a.m.** Security sees mass file changes, isolates the laptop and resets the user's credentials. Sessions are revoked.
2. **Version check.** Many files show hundreds of new versions. The library uses the default manual limit of 500 [3]. On the most-edited files, the clean versions are already gone and cannot be recovered from the recycle bin [2].
3. **Backup.** The project site is in a Microsoft 365 Backup policy. The admin picks the restore point from Friday at 8:50 p.m. and restores to a new URL [1].
4. **Compare.** The team lead checks the restored site on Sunday. Files and metadata match Friday evening.
5. **Monday.** Users get the new URL. Work from Friday between 8:50 p.m. and 9 p.m. is lost, which nobody notices.
6. **Follow-up.** Automatic version limits for new libraries [3], backup policies for all project sites [1], quarterly restore tests, and stricter Conditional Access for the backup admins.

Without the backup, the team would have rebuilt the library from email attachments and local copies.

## Graph Data Connect for bulk data access

The third video of the unit covers a different kind of data access. Microsoft Graph is built for transactions: one user, one file, one call. When you need every permission on every site of a large tenant, paging through Graph hits throttling limits. Unit 9 on [SharePoint permission audits](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-permission-audit/) shows how to budget for that.

Microsoft Graph Data Connect (MGDC) takes another route. It "provides secure, scalable access to relevant Microsoft 365 datasets in Microsoft Fabric, Azure Synapse, and Azure Data Factory" [7]. Datasets come from Microsoft Entra ID, Outlook, Teams, SharePoint, Viva Insights and Microsoft groups [7].

### SharePoint datasets

| Dataset | Content [8] |
|---|---|
| SharePointSites_v1 | Information about SharePoint sites |
| SharePointPermissions_v1 | Sharing permissions |
| SharePointGroups_v1 | SharePoint groups and their members |
| SharePointFiles_v1 | Information about SharePoint files |
| SharePointFileActions_v1 | SharePoint file actions |

The permissions dataset includes "sharing links and permissions granted to sites, lists, folders and files", with the role (for example Read, Contribute, Full Control), the link scope (for example specific people or anyone) and every recipient, including internal and external users and groups [9]. That is the raw material for oversharing reports when Microsoft's data access governance reports are not enough.

### Setup outline

Microsoft lists these steps [7]:

1. Enable Microsoft Graph Data Connect in your Microsoft 365 tenant.
2. Register a Microsoft Entra app.
3. Create an Azure Storage resource.
4. Create the Azure resource for Microsoft Fabric, Azure Synapse or Azure Data Factory.
5. Monitor data consent requests in the Microsoft 365 admin center or with PowerShell.

Service principal authentication is the only supported method for copy activities, and output from copy activities is JSON in a fixed format [8]. Consumption charges are billed to an Azure subscription [7]. Estimate the cost of a full pull with Microsoft's pricing page before the first run. For the permission side, see our post on [Graph Data Connect and Graph permissions](https://www.m365.fm/community/u/mirko-p/blog/microsoft-graph-data-connect-and-graph-permissions-explained/).

### Treat the output as sensitive

A full permissions export is a map of where your most valuable data lives and who can reach it. Store it in a locked-down storage account, keep access to a small analytics group and share only aggregated results with site owners.

## Common mistakes

| Mistake | Why it hurts | Better approach |
|---|---|---|
| Treating version history as backup | Trimmed versions cannot be recovered [2] | Microsoft 365 Backup or a partner backup [1][5] |
| Changing the org version setting and assuming all sites are covered | Existing libraries keep their old limits [3] | Use `Set-SPOSite -ApplyToExistingDocumentLibraries` per site [4] |
| Setting very low version limits to save storage | Normal user activity can cause data loss [2] | Automatic limits or at least 100 versions [2][3] |
| Restoring before containing identity | The attacker encrypts the restored data again | Reset accounts and revoke sessions first |
| Backup admins with everyday accounts | A stolen admin can offboard the backup [1] | Separate, strongly protected admin accounts |
| Never testing a restore | Restore time is unknown on the worst day | Quarterly test to a new URL |
| Quoting the consumer Services Agreement for business tenants | Wrong document for work accounts [6] | Read your organization's own agreements |
| Pulling MGDC data into an open storage account | Creates a new oversharing risk | Locked storage, aggregated reports |

## Limits and licensing (as of December 2026)

- **Microsoft 365 Backup:** $0.15 per GB per month for SharePoint, OneDrive and Exchange; restores free; 1,000,000 items and 100 policies per workload [1].
- **Entra Backup and Recovery Premium:** public preview, $0.025 per object per month, 30-day window [1].
- **Native recovery:** recycle bin 93 days plus 14 days for Microsoft; Files Restore 30 days; Exchange deleted items 14 days by default, up to 30 [5].
- **Version limits:** default manual 500 major versions with no expiration for new libraries; manual range 100 to 50,000 [3].
- **Graph Data Connect:** billed by consumption through an Azure subscription [7].

An honest note: Microsoft 365 Backup is fast and simple because it runs inside Microsoft 365. That same design ties it to your tenant's identities. A separate-tenant backup adds isolation but also cost, another vendor and possibly slower restores [5]. Decide based on measured restore times and on how well you can protect your admin accounts.

## FAQ

### Does Microsoft back up my Microsoft 365 data?

Microsoft runs the service and offers recovery features such as version history, recycle bins and Files Restore [5]. A point-in-time backup you control is a separate product, Microsoft 365 Backup, priced at $0.15 per GB per month as of December 2026 [1].

### Can ransomware destroy SharePoint version history?

It can push clean versions past the library limit. New libraries default to 500 major versions, and versions trimmed over the limit cannot be recovered from the recycle bin [2][3].

### How do I change the SharePoint version history limit for existing sites?

Use `Set-SPOSite` with `-ApplyToExistingDocumentLibraries`. The org setting in the SharePoint admin center applies only to new libraries and OneDrive accounts [3][4].

### How long can I restore deleted files in OneDrive and SharePoint?

The recycle bin keeps items for 93 days, and Files Restore covers the last 30 days [5]. Microsoft 365 Backup can keep restore points for up to 10 years [1].

### How much does Microsoft 365 Backup cost?

$0.15 per GB per month for protected SharePoint, OneDrive and Exchange data, with free restores, as of December 2026 [1].

### Is Microsoft 365 Backup immutable?

Backups use append-only storage and cannot be changed after the initial save. They can only be deleted by the backup admin through offboarding, with a 90-day grace period [1].

### What is Microsoft Graph Data Connect used for?

Bulk export of Microsoft 365 datasets, such as SharePoint sites and permissions, into Fabric, Azure Synapse or Azure Data Factory for analytics [7][8].

## Conclusion and next steps

Version history, recycle bins and Files Restore are good undo tools. They are not a backup, and ransomware can outrun them. Know your version limits, put a real backup on the data you cannot lose, protect the admins who run it and prove once per quarter that a restore works.

Next steps:

1. Run `Get-SPOTenant` and check your org version settings this week [3].
2. List your ten most critical sites and mailboxes and add them to Microsoft 365 Backup or your partner backup [1].
3. Move backup admin roles to separate, strongly protected accounts.
4. Write the seven-step runbook and schedule the first test restore [1].
5. If your tenant is large, plan a Graph Data Connect pull of the SharePoint permissions dataset for unit 18 [7][9].
6. Continue with unit 17 on [Copilot admin settings](https://www.m365.fm/learn/course/m365-administration-professional/copilot-admin-settings/).

Related reading on m365.fm: the glossary entries [Microsoft 365 Backup](https://www.m365.fm/entity/microsoft-365-backup/), [ransomware](https://www.m365.fm/entity/ransomware/), [immutable backup](https://www.m365.fm/entity/immutable-backup/) and [Microsoft Graph Data Connect](https://www.m365.fm/entity/microsoft-graph-data-connect/). Copilot permission risks, where the MGDC data helps, are unit 18, [Copilot security and permissions](https://www.m365.fm/learn/course/m365-administration-professional/copilot-security-permissions/). The full course is on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Overview of Microsoft 365 Backup (incl. pricing; last updated November 21, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/backup/backup-overview (S)
2. Overview of version history limits for document libraries and OneDrive (last updated April 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/document-library-version-history-limits (S)
3. Set default organization version limits for new document libraries and OneDrive accounts (last updated January 8, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/set-default-org-version-limits (S)
4. Set version limits for a site. Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/site-version-limits (S)
5. Ransomware protection in Microsoft 365 (last updated September 29, 2025). Microsoft Learn (Service Assurance). https://learn.microsoft.com/en-us/compliance/assurance/assurance-shared-ransomware-protection (S)
6. Microsoft Services Agreement (published July 30, 2026; effective September 30, 2026). Microsoft. https://www.microsoft.com/en-GB/servicesagreement (S)
7. Microsoft Graph Data Connect overview (last updated November 7, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/data-connect-concept-overview (S)
8. Datasets, regions, and sinks supported by Microsoft Graph Data Connect (last updated November 7, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/data-connect-datasets (S)
9. BasicDataSet_v0.SharePointPermissions_v1 dataset (dataset reference linked from Microsoft Learn [8]). Microsoft Graph, GitHub microsoftgraph/dataconnect-solutions. https://github.com/microsoftgraph/dataconnect-solutions/blob/main/Datasets/data-connect-dataset-sharepointpermissions.md (S)

Competitor pages read for the competitive analysis (not cited in the article): spin.ai "Why native Microsoft 365 tools are not real backup" (S), veeam.com "Microsoft 365 ransomware guide" (S).

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 16 "Backup, ransomware and data access". Videos: PwD2CGvqrjw "Does Microsoft 365 Back Up Your Data? (The Truth)" (1:26:54, sponsor segment; quotes the consumer Services Agreement, flagged in text), OGB5MbeNn9c "The M365 Ransomware Trap: How the 501 Version Attack Wipes Data" (mechanism current; regulatory chapters and vendor storage cost comparison are the host's view), bAkJW8LO4xE "Microsoft Graph Data Connect Simply Explained" (conference intro outdated; its "about 45-minute latency" and pricing remarks not verified, readers told to check Microsoft pages).
- Boundaries: eDiscovery holds are unit 15; retention and records are unit 14; permission audit with Graph throttling is unit 9; Conditional Access is unit 4; Copilot permission risks are unit 18. This article only links to them.
- Deviation from the big guide `microsoft-365-governance-guide.md` (Unit 16): added shared responsibility domains and native recovery windows [5]; site-level PowerShell for existing libraries [4]; manual range 100 to 50,000 [3]; restore targets, granular restore, scale limits, express restore points, Entra Standard 7 days [1]; MGDC dataset names, sinks and auth notes [8]. Re-verified: price, restore points, windows, immutability, offboarding grace, Purview independence, trust boundary [1]; defaults and trimming [2][3]; Services Agreement scope [6].
- [4] showed no last-updated date in the fetched text. [7] and [8] footer November 7, 2024 (metadata updated_at 2025-08-06).
- Inconsistency to note: [5] says "at least 500 versions retained by default", [3] says the org default is manual 500 with no expiration. Both agree on 500 for new libraries.
- Our recommendation, not from a source: in-tenant vs separate-tenant decision guidance, backup admin protections, runbook, quarterly test, cost estimate (arithmetic: 6,000 GB × $0.15 = $900 per month; × 12 = $10,800) and the worked example (illustrative company and times). PowerShell taken from Microsoft Learn [3][4]; values 1000 chosen by us; not executed in a tenant.
- Volatile: Microsoft 365 Backup pricing and preview status of Entra Backup [1], version defaults [3]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 16 section of `microsoft-365-governance-guide.md`, the English video summaries of OGB5MbeNn9c and bAkJW8LO4xE, the German transcript opening of PwD2CGvqrjw and 9 sources opened today (Microsoft first).
- Internal links checked in repo data: course page (3x), units 4, 9, 15, 17, 18; blog posts restore-deleted-sharepoint-files-beyond-recycle-bin, sharepoint-version-history-storage, microsoft-graph-data-connect-and-graph-permissions-explained (all `status: approved`, `publish: true`, author mirko-p); entities microsoft-365-backup, ransomware, immutable-backup, microsoft-graph-data-connect, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 3,809.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-checked [1] (November 21, 2026): $0.15 per GB per month, free restores, restore points, windows, Entra Premium preview ($0.025, 30 days), Standard 7 days, scale limits, 90-day grace, "immutable unless..." quote, file version restore still "coming soon". Added the multi-admin email notification to the recovery chain list.
- Cost example now labelled as illustrative (list price, own numbers).
- Re-checked cmdlets on [3][4] (Set-SPOSite -ApplyToExistingDocumentLibraries, Get-SPOSiteVersionPolicyJobProgress, PowerShell only, 24 hours) and MGDC claims on [7][8].
- Replaced Tech Community blog [9] with Microsoft's dataset reference linked from [8]; permissions sentence reworded to its description (OneDrive not named there).

### Round B: critic/SEO/expert 2026-12-04

- Prev/next links (units 15 and 17), About box, meta lengths (54/145), 7 FAQs and 2 course page links checked. MGDC section points to unit 9 instead of repeating it. No changes needed. Word count: 3,867.
