# SEO metadata

| Field | Value |
|---|---|
| Meta title | Purview Records Management: Records, Disposition, Proof (55 characters) |
| Meta description | Purview records management in practice: declare records, plan event-based retention and multi-stage disposition review, and keep audit-proof evidence. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/purview-records-management/` |
| Main keyword | Purview records management |
| Search intent | Practical: "How do I declare records in Microsoft Purview, run disposition reviews before records are deleted, and prove to an auditor what we kept and what we destroyed?" Audience: records managers, compliance and data protection practitioners who already know retention policies and labels |
| Secondary keywords | declare records Purview, record label locked unlocked, regulatory record, record versioning SharePoint, Purview file plan import, event-based retention asset ID, disposition review stages, proof of disposition, disposed items export, audit log retention records |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,590 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Microsoft Purview records management disposition review file plan guide". Page one is Microsoft Learn: the deployment guide "Deploy Microsoft Purview data lifecycle and records management solutions", the "Disposition of content" page, and the training module "Manage records and disposition with Microsoft Purview". Partner and MVP blogs follow with feature tours.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Disposition of content" (last updated July 22, 2026) | 2,500 | stages, reviewer actions, auto-approval, disposed items | no guidance on how many stages or who should review which record type |
| learn.microsoft.com "Use file plan to manage retention labels" | 1,800 | descriptors, CSV template, column rules | no advice on building the inventory that feeds it |
| learn.microsoft.com "Event-based retention" | 2,200 | components, asset IDs, cmdlets | traps are scattered; no end-to-end example |
| Learn training module and partner blogs | 1,000 to 3,000 | feature overview | stop at "labels and reviews"; little on proof that outlives the audit log |

**Gaps this article fills:** Microsoft documents each feature on its own page. No ranking page connects the record inventory, the file plan, the record type per label, event triggers, the disposition design and the evidence trail into one program, and none points out that the default audit log retention is far shorter than most retention periods. This article does that from the practitioner side. The basics of retention policies versus labels belong to the previous unit and to the admin course article on [Compliance Manager and records management](https://www.m365.fm/learn/course/m365-administration-professional/compliance-manager-records-management/), which this unit links instead of repeating.

---

# Purview Records Management: Declare Records, Run Disposition Reviews and Prove Compliance

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Purview records management uses retention labels that mark items as records, so they can't be deleted and, if locked, can't be edited [1][2]. You build the labels in a file plan, start retention on a date or a business event, and send items to a disposition review of up to five stages before anything is permanently deleted [4][5][6]. Proof comes from the Disposed items list, its CSV export and the audit log [6]. Because default audit retention is 180 days or one year, export that proof on a schedule or extend audit retention [7].

> **Key takeaways**
> - A record is an official piece of evidence, not every file. Decide the record types, their trigger, period and end action before you build a single label.
> - Use the file plan to create labels in bulk from a CSV and to export the full label set for review meetings [4]. Label names and record settings can't be changed after you save [4].
> - Pick the record type per label: plain retention, record (locked or unlocked by default) or regulatory record. Regulatory records can't be removed by anyone, including a global administrator [1].
> - Event-based retention needs an asset ID or keywords on every event. An event without them triggers retention for all content with that event type, and you can't cancel an event once it's triggered [5].
> - Disposition reviewers need the Disposition Management role, which global admins don't have by default. Use mail-enabled security groups, not Microsoft 365 groups [6].
> - Record labels, event triggers and disposition review require E5-level licensing as of December 2026 [8].

> **About this unit:** This is unit 9 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit turns retention into formal records management: declaring records, reviewing them before deletion and proving what happened. The previous unit covers [data lifecycle management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-lifecycle-management/) with retention policies and labels. The next unit covers [eDiscovery](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-ediscovery/).

## What the video covers and what to check

The video for this unit, "Microsoft Purview Records Management Simply Explained" (about 18 minutes), uses a picture that sticks: Microsoft 365 is the office building, and records management is the archive in the basement. It separates working files from official records, explains the three decisions behind every rule (trigger, period, end action), and walks through retention labels, record declaration, disposition review and audit history. It ends with a good list of what to write down first.

The concepts are current. Three points need a note:

1. **Reviewer groups.** The video recommends assigning reviewers through a managed group. That is right, but the group must be a mail-enabled security group. Microsoft 365 groups are not supported as disposition reviewers [6].
2. **Audit history.** The video says the available audit history depends on your configuration and licenses. The numbers matter: Audit (Standard) keeps records for 180 days, Audit (Premium) keeps Exchange, SharePoint, OneDrive and Entra records for one year [7]. A seven-year contract outlives both.
3. **Licensing.** The video does not name license requirements. Record labels, event-based retention and disposition review are E5-level features [8]. See the licensing section below.

The video opens with a promotion for an online event in January 2027. It is not part of the course content.

## Start with a record inventory, not a label

The video makes the key point: Purview does not decide whether a contract is kept five or seven years. The process owner decides with legal and compliance. Purview enforces the decision.

So the first deliverable is a record inventory. One row per record type, with five columns:

| Record type | What makes it official | Trigger (when the clock starts) | Period | End action |
|---|---|---|---|---|
| Signed supplier contract | Final signed PDF plus the approval email | Contract end (event) | 7 years | Two-stage review, then delete |
| Approved annual financial statements | Board-approved version | Date labeled | 10 years | One-stage review, then delete |
| Personnel file | Content of the HR file | Employee leaves (event) | 6 years | Review by HR, then delete |
| Approved corporate policy | Version published by the policy owner | Date labeled | 5 years after superseded | Relabel to "Superseded policy" |
| Project working drafts | Not a record | Last modified | 2 years | Auto-delete |

The periods above are illustrations, not advice. Your legal team sets them per jurisdiction.

Three rules make the inventory usable. Keep record types few and broad: ten to thirty are manageable, two hundred are not. Name the owner per row, because the owner later approves disposition. And mark what is not a record: drafts and copies get plain retention or a short deletion period.

## Build the Purview file plan

The file plan lives in the Microsoft Purview portal under **Solutions > Records Management > File plan** [4]. You need the Retention Manager or View-only Retention Manager role to open it [4]. It manages the same retention labels as Data lifecycle management, but adds four things [4]:

- bulk creation of labels from a CSV file,
- export of all labels for offline review,
- a single view with all label settings side by side,
- optional file plan descriptors.

### Use descriptors to link labels to the law

Descriptors connect a label to the business and the legal basis. The available descriptors are Reference ID, Business function/department, Category, Sub category, Authority type and Provision/citation, where the citation holds a name, URL and jurisdiction [4]. Fill at least the reference ID and the citation. When an auditor asks why contracts are kept seven years, the label itself shows the provision.

### Import the inventory as a CSV

On the **File plan** page, select **Import**, download the blank template, add one row per label and upload it. Validation errors name the row and column to fix [4]. The template columns include LabelName, IsRecordLabel, RetentionAction, RetentionDuration, RetentionType, ReviewerEmail, EventType, Regulatory, IsRecordUnlockedAsDefault and ComplianceTagForNextStage, plus the descriptor columns [4].

The rules that trip people up [4]:

- **LabelName** has a maximum of 64 characters, must be unique in the tenant and, for import, may contain only letters, digits, hyphens and spaces.
- **RetentionDuration** is in days, up to 36,525 (100 years), or `Unlimited`.
- **RetentionType** is CreationAgeInDays, EventAgeInDays, TaggedAgeInDays or ModificationAgeInDays.
- **EventType** is required for EventAgeInDays, and the event type must exist before you import.
- **Regulatory** needs IsRecordLabel set to TRUE and the regulatory option enabled in the tenant.
- Multi-stage disposition review can't be imported. Add the extra stages in the portal afterwards.

### Know what you can't change later

After you save a label, you can't change its name, its retention settings except the period, or the option to mark items as a record [4]. You can delete a label only if it is not in a label policy, not event-based and not a regulatory record label [4]. Run the import in a test tenant first, check the result with the file plan export, and only then import in production.

The file plan export is also your review tool for "periodic compliance reviews" [4]. Export it every quarter and file the signed-off copy.

## Choose the record type per label

Every row of the inventory needs one of four label types. The full action matrix is on Microsoft Learn [1] and in the [admin course article](https://www.m365.fm/learn/course/m365-administration-professional/compliance-manager-records-management/). Here is the decision view.

| Label type | Pick it when | Watch out |
|---|---|---|
| Plain retention label | The item must be kept, but it is not formal evidence | Users can delete it (it is preserved in the background) and can remove the label [1] |
| Record, locked | The final version must not change: signed contracts, approved statements | Content can't be edited or deleted; only container admins can change or remove the label [1] |
| Record, unlocked by default | The record must survive, but people still finish the document | Unlocked records can't be deleted or moved across containers [1] |
| Regulatory record | A regulation requires that nobody can alter or remove the classification | Nobody, "not even a global administrator", can remove the label; the period can only be extended [1] |

Four details from the comparison table matter in practice [1]:

- **Exchange has no record versioning.** All Exchange records behave like locked records.
- **Moving across containers.** A locked record can move to another site only if it was never unlocked. An unlocked record can't move across containers at all.
- **Priority cleanup can't touch records.** Priority cleanup can override plain retention labels, but it is blocked for locked, unlocked and regulatory records. A record stays a record even when someone runs an urgent cleanup.
- **Property edits.** Users can edit properties of a locked record by default. You can block this under **Settings > Solution settings > Records Management > Retention Labels**.

Regulatory records are hidden until you run `Set-RegulatoryComplianceUI -Enabled $true` in Security & Compliance PowerShell. There is no confirmation prompt, and the change is audited as "Enabled regulatory record option for retention labels" [2]. Regulatory labels can't be auto-applied, and they can't be applied to a document that is checked out in SharePoint [1].

### Record versioning in SharePoint and OneDrive

Record versioning lets an evidence document keep evolving without losing the earlier evidence. After a record label is applied, a **Record status** property shows **Locked** or **Unlocked** [3]. When a user unlocks a record, SharePoint copies the latest version into a **Records** folder in the site's Preservation Hold library and notes it in the version history with "Record" in the comments [3]. The document stays a record that can't be deleted [3].

Things to know before you rely on it:

- Only locking preserves a new version. "Only when the Record status property is set to Locked is a new version of the record retained" [3].
- It does not work for regulatory records or OneNote notebook folders [3].
- If a label unlocks records by default but versioning is turned off, users can't unlock a document after they lock it [3].
- With a delete action, Microsoft suggests starting the retention period "When items were labeled", so each record version gets its own clock and older versions expire first [3].

Admins can turn record versioning off for the tenant [3]. Lock and unlock are audited as "Changed record status to locked" and "Changed record status to unlocked" [3]. Copies in the Preservation Hold library count toward site storage, so watch sites with frequent unlock cycles. Our blog explains [why the Preservation Hold library grows](https://www.m365.fm/community/u/mirko-p/blog/preservation-hold-library-sharepoint/).

## Get record labels onto the right items

You have two routes to get a record label onto content [2]:

- **Publish** the label in a retention label policy, so users and admins apply it in Outlook, SharePoint and OneDrive.
- **Auto-apply** it with conditions such as sensitive information types or keywords. This works for record labels but not for regulatory records [2].

Anyone with write access to a mailbox, or Contribute permission on a site, can apply a published record label [2]. That is broad. Two habits keep it under control:

- **Publish record labels only to the sites and mailboxes that hold that record type.** A contract label belongs on the contracts site, not on every site in the tenant.
- **Make the declaration part of the business step.** The person who files the signed contract applies the label in the same step, or the library applies it as its default. Asking users to "remember to declare records later" does not work.

Applying record labels is audited [2]. Auto-labeling at scale is the topic of the [unit on automatic labeling and document processing](https://www.m365.fm/learn/course/data-security-compliance-professional/autolabeling-document-processing/).

## Event-based retention in depth

Many records are kept for a period after something happens: a contract ends, an employee leaves, a product reaches end of life. Event-based retention handles these. It is the part of records management where mistakes are hardest to undo.

### The four components

Four parts must line up [5]:

1. **Event type.** A general description, such as "Contract end". Labels are tied to one event type, and that link can't be changed after the label is saved.
2. **Retention label.** Set to start retention from the event type.
3. **Asset ID or keywords.** The value that tells Purview which items an event applies to. SharePoint and OneDrive use the Asset ID property; Exchange uses keywords.
4. **Event.** The concrete occurrence with a date, such as "Contract 4711 ended on March 31, 2026".

Until the event arrives, a record with an event-based label "is retained indefinitely" [5].

### Step by step

1. Create the label in Records management. On **Define the period**, choose the event type under **When should the period begin?**, or create a new one [5].
2. Publish or auto-apply the label [5].
3. Fill the **Asset ID** property on each labeled item, for example `ContractID:4711` [5].
4. When the business event happens, go to **Solutions > Records Management > Events**, select **+ Create**, pick the event type, enter the asset ID query such as `ComplianceAssetID:4711`, and set the event date. "You trigger the event by creating it, here" [5].
5. Wait. Synchronization to labeled content "can take up to seven days" [5].

### The traps

These come straight from Microsoft's documentation [5], and each one has caused real clean-up work:

- **An event without an asset ID or keywords applies to all content with labels of that event type.** Microsoft notes it is "unlikely this outcome is what you intended". One empty field starts the clock on every contract in the tenant.
- **You can't cancel an event.** Deleting it does not reverse the retention settings it already applied.
- **Late labels miss the event.** If the label lands on new content after the event was created, you must create a new event with the same details.
- **Up to 1,000,000 events are supported per tenant.** That is plenty for contract and HR cases, but plan before you automate one event per transaction.

### Automate from the source system

Events should come from the system that knows the business fact, such as the contract or HR system. Microsoft supports PowerShell cmdlets such as `New-ComplianceRetentionEvent` and `New-ComplianceRetentionEventType`, and the Microsoft Graph records management APIs (v1.0) for events and event types [9]. The older REST method "is now deprecated and no longer works" [5]. A small integration that creates an event when HR closes a personnel case is more reliable than a records manager who types events by hand.

## Design the disposition review

Disposition review is the human check before permanent deletion. The mechanics are documented in detail [6]. The design choices are yours.

### Stages and reviewers

A label can have up to five consecutive stages, each with up to 10 reviewers. Reviewers are individual users or mail-enabled security groups; Microsoft 365 groups are not supported [6]. Any reviewer in a stage can act for that stage. You can add and rename stages later, but you can't reorder or remove them [6].

A sensible pattern:

| Record type risk | Stages | Who reviews |
|---|---|---|
| Low (routine correspondence) | No review, auto-delete | none |
| Medium (contracts, project records) | 1 | the business owner's group |
| High (HR, finance, regulated) | 2 | stage 1 business owner, stage 2 legal or records management |

More stages mean more control and more work.

### Permissions

Reviewers need the **Disposition Management** role from the Records Management role group, and "by default, a global admin isn't granted the Disposition Management role" [6]. Create a custom role group such as "Disposition Reviewers" with only that role. Without the **Content Explorer Content Viewer** role group, reviewers can act but can't see the item content in the preview pane [6]. Adding reviewers inside a review does not grant them these permissions [6].

To let records managers see all reviews, set a mail-enabled security group under **Settings > Solution settings > Records Management > Disposition**. After that, the group can only be changed with `Enable-ComplianceTagStorage -RecordsManagementSecurityGroupEmail` in PowerShell [6].

### Reviewer actions

| Action | What happens [6] |
|---|---|
| Approve disposal | Next stage, or in the final stage eligible for permanent deletion "within 15 days" |
| Relabel | The item leaves this review and follows the new label's settings |
| Extend | Review is suspended until the new date, then starts again from the first stage |
| Add reviewers | Adds people, without permissions |

### Auto-approval: useful and dangerous

You can set an auto-approval period of 7 to 365 days, default 14. If nobody acts, the item moves on, and in the final stage it is permanently deleted [6]. The period starts when the item becomes ready for review, not when you configure the option [6]. Auto-approval keeps queues from piling up. It also means that an unread mailbox can destroy records. Use it only for the low and medium tiers, and only when the reviewer group has more than one active member.

### Notifications and timing

Reviewers get one email per label when items become due and a weekly reminder. Only group members, not group owners, receive them [6]. Configuration changes can take up to seven days, and a mailbox needs at least 10 MB of data to support disposition reviews [6].

### Relabel at the end instead of deleting

Not every record should die at the end of its period. A label can automatically change to another label after the period, shown as **Relabel to** in the file plan [4]. A typical chain: "Policy, active" becomes "Policy, superseded", which is kept five more years and then reviewed. This feature also needs E5-level licensing [8].

## Prove compliance

When an auditor asks why a signed contract no longer exists, you need to show which rule applied, who approved the deletion and when. Purview gives you the pieces. You have to keep them.

### The Disposed items list

The **Disposed items** tab lists items deleted after a review. Records deleted without review show "Records Disposed" in the Type column. Both the pending and disposed views can be exported as CSV [6]. This view depends on the unified audit log, so auditing must be on and searchable, and it must be on "at least one day before the first disposition action" [6].

### The audit trail

Every reviewer action is audited under **Disposition review activities** [6]. Deleted records appear as "Deleted file marked as a record" under **File and page activities** [6]. Lock, unlock, label changes and the regulatory switch have their own events [2][3]. Auto-approvals have no separate event; you see them in the details of the **Approved disposal** event [6].

### The gap most teams miss

Audit (Standard) keeps records for 180 days. Audit (Premium) keeps Exchange, SharePoint, OneDrive and Entra records for one year, and other activities for 180 days by default [7]. A disposition decision that happens today may be questioned in three years. By then the audit records are gone, unless you act. Two options:

- **Custom audit log retention policy.** You can create up to 50 policies, filtered by record type, activity and user, with durations up to 10 years. Retention beyond one year needs the 10-Year Audit Log Retention add-on, and the user who generates the records must hold the right license [7]. Creating them needs the Organization Configuration role [7].
- **Scheduled export.** Export the Disposed items CSV and the file plan every month, and store both as records under their own long-term label. The evidence of disposal becomes a record itself.

We recommend both. For audit log basics, see our guide to the [Purview audit log search and export](https://www.m365.fm/community/u/mirko-p/blog/microsoft-purview-audit-search-export-retention/).

## Records, sensitivity labels and DLP: who does what

The video draws a line worth repeating in your own training material:

| Control | Question it answers | Unit |
|---|---|---|
| Record label | How long must this evidence exist, and can it change? | this unit |
| Sensitivity label | Who may open it, and is it encrypted? | [Sensitivity labels](https://www.m365.fm/learn/course/data-security-compliance-professional/sensitivity-labels-microsoft-365/) |
| DLP | May this content leave, be shared or used by Copilot? | units 4 and 5 |
| eDiscovery hold | Must this be preserved for a specific matter? | [eDiscovery](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-ediscovery/) |

A signed contract often carries all four. None replaces the other.

## Worked example: supplier contracts at a manufacturer

A manufacturer with 2,500 users keeps supplier contracts in a SharePoint site with one library per business unit. Legal sets the rule: keep signed contracts seven years after the contract ends, then review by procurement and legal. The company has Microsoft 365 E5. The numbers are illustrative.

1. **Inventory.** One record type, "Supplier contract, signed". Owner: head of procurement. Drafts get a separate plain label with two years of retention after last modification.
2. **Event type.** Create "Supplier contract end" in Records management.
3. **Label via CSV.** LabelName "Supplier contract signed", IsRecordLabel TRUE, RetentionAction KeepAndDelete, RetentionDuration 2557 (seven years in days), RetentionType EventAgeInDays, EventType "Supplier contract end", ReviewerEmail of the procurement group, reference ID "PRC-01" and the citation of the applicable commercial code. Add a second review stage for legal in the portal after import.
4. **Apply.** Publish the label only to the contracts site and set it as the default label of the "Signed" library. The library also writes the contract number from the metadata into the Asset ID property.
5. **Events from the source.** When the contract system closes contract 4711, a small integration calls the Graph records management API to create an event with `ComplianceAssetID:4711` and the end date.
6. **Review.** Seven years later, procurement approves in stage 1. Legal checks for open disputes and either approves or extends. Auto-approval is off for this label.
7. **Proof.** A monthly job exports the Disposed items CSV and stores it in a "Records evidence" library with a ten-year record label. A custom audit retention policy keeps disposition review activities for seven years.

The key design decision: the integration refuses to create an event without an asset ID.

## Common records management mistakes

- **Starting in the portal, with too many record types.** Users pick the wrong label or none.
- **Using regulatory records "to be safe".** The label can never be removed and the period can only grow [1]. Use it only when a regulation demands it and legal has signed off.
- **Empty asset ID on an event.** It triggers retention for every item with that event type, and events can't be cancelled [5].
- **Relying on default audit retention.** 180 days or one year is shorter than almost any records period [7].

## Records management limits and licensing (as of December 2026)

| Item | Value |
|---|---|
| Disposition stages per label | up to 5 [6] |
| Reviewers per stage | up to 10 users or mail-enabled security groups [6] |
| Auto-approval period | 7 to 365 days, default 14 [6] |
| Permanent deletion after final approval | within 15 days [6] |
| Events per tenant | up to 1,000,000 [5] |
| Event synchronization | up to 7 days [5] |
| Label name length | 64 characters [4] |
| Retention duration in file plan import | up to 36,525 days or Unlimited [4] |
| Audit log retention policies | up to 50 [7] |

Licensing per the Purview service description [8]:

- Creating retention labels and applying them manually is included in Microsoft 365 E3, Business Premium and Office 365 E3, among others.
- Starting retention from an event, disposition review, marking items as record or regulatory record, and automatically changing the label after the period require Microsoft 365 E5, Office 365 E5, Microsoft Purview Suite, or Microsoft 365 E5 Information Protection and Governance (and the A5, G5 and F5 variants listed there).
- Auto-applying labels by sensitive information, keywords or library default needs the same E5-level list. With trainable classifiers, Office 365 E5 is not enough.
- "Any user benefiting from the service requires a license", which includes users with records or disposition roles and members of sites a policy applies to. Site visitors and inactive mailboxes don't need one.
- Audit retention beyond 180 days needs E5, Purview Suite or the E5 eDiscovery and Audit add-on for the user who generates the record. Ten years needs the 10-Year Audit Log Retention add-on as well [7][8].



## FAQ

### How do I declare a record in Microsoft Purview?

Create a retention label in Records management that marks items as a record, then publish it or auto-apply it [2]. When the label is applied to a document or email, the item becomes a record. Users with Contribute permission in SharePoint or write access to a mailbox can apply published record labels [2].

### What is the difference between a locked and an unlocked record?

A locked record can't be edited or deleted. An unlocked record can be edited but still can't be deleted [1]. In SharePoint and OneDrive, unlocking stores a copy of the latest version in the Records folder of the Preservation Hold library [3]. Exchange records are always locked [1].

### Who can approve a disposition review in Purview?

Users with the Disposition Management role who are named as reviewers for that stage. Global admins don't have the role by default [6]. Reviewers need the Content Explorer Content Viewer role group to see item content [6].

### Can I undo a retention event in Purview?

No. "Currently, you can't cancel events after they're triggered", and deleting an event does not reverse the retention it started [5]. Always scope events with an asset ID or keywords.

### How do I prove that records were deleted correctly?

Use the Disposed items tab and export it as CSV, and search the audit log for disposition review activities and "Deleted file marked as a record" [6]. Keep exports as records, and extend audit log retention, because default audit retention is 180 days or one year [7].

### Does records management work with Microsoft 365 E3?

Only partly. You can create retention labels and apply them manually. Record declaration, event-based retention and disposition review require E5-level licenses as of December 2026 [8].

## Conclusion and next steps

Purview records management works when the decisions come first: an inventory with owners, triggers, periods and end actions, then a file plan, the right record type per label, scoped events and disposition reviews designed by risk. Finally, keep the proof longer than the audit log does.

Next steps:

1. Draft the record inventory for three record types with their owners this month.
2. Build the labels in a test tenant via CSV import and export the file plan for sign-off.
3. Check that auditing is on, and create a custom audit retention policy or a scheduled export for disposition evidence.
4. Continue with the next unit on [eDiscovery](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-ediscovery/), where holds preserve content for a specific matter, and see how a hold interacts with your retention rules.

The full course is at **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**. For related terms see the entity pages on [Microsoft Purview Records Management](https://www.m365.fm/entity/microsoft-purview-records-management/), [event-based retention](https://www.m365.fm/entity/event-based-retention/) and [disposition review](https://www.m365.fm/entity/disposition-review/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He works with organizations on Microsoft 365 governance, security and compliance.

# Sources

1. Learn about records management (last updated September 26, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/records-management (S)
2. Declare records by using retention labels (last updated September 26, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/declare-records (S)
3. Use record versioning to update records stored in SharePoint or OneDrive (last updated September 26, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/record-versioning (S)
4. Use file plan to manage retention labels (last updated February 27, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/file-plan-manager (S)
5. Start retention when an event occurs (last updated February 27, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/event-driven-retention (S)
6. Disposition of content (last updated July 22, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/disposition (S)
7. Manage audit log retention policies (last updated June 19, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/audit-log-retention-policies (S)
8. Microsoft Purview service description (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
9. retentionEvent resource type, Microsoft Graph v1.0 (last updated July 22, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/api/resources/security-retentionevent?view=graph-rest-1.0 (S)

# Editorial notes

- Course: Data Security and Compliance Professional (`data-security-compliance-professional`), unit 9 "Records management". Video: vKfXBsLqiq8 "Microsoft Purview Records Management Simply Explained" (17:48). English summary and chapters from `data/video_seo/en.json.gz` and the German transcript were used. The video opens with an event promotion for January 2027; mentioned only as not part of the course. The video's points on reviewer groups, audit history and licensing are made concrete in the text.
- Boundaries: unit 8 covers retention policies versus labels and conflict principles; the admin course article `compliance-manager-records-management` covers the full action matrix, regulatory record basics and a disposition fact list. This article links both and goes deeper on inventory, file plan import, record versioning, event-based retention traps, disposition design and long-term proof. Unit 15 covers auto-labeling; unit 10 covers eDiscovery holds.
- Source access: all 8 sources were opened today with WebFetch on learn.microsoft.com. The shared WebFetch budget ran out several times during the session; the Graph records management API page and the "Apply retention labels automatically" page were not opened in Round 1; both were opened in Round A (see review log). GitHub mirrors of the Purview docs were not reachable from this session.
- Our recommendations, not Microsoft statements: the record inventory format and record type counts, the review tier table, the auto-approval guidance, the monthly CSV export, "do both" for proof, the worked example (illustrative company, numbers and integration), the statement that disposal proof can outlive audit records (inference from [6] and [7]).
- Volatile, recheck: licensing table [8]; audit retention defaults [7]; disposition limits [6]; event limit and sync time [5].

## Review log

### Round 1: draft 2026-12-04

- Draft written from course data, the video summary, chapters and German transcript of vKfXBsLqiq8, and 8 Microsoft sources opened today.
- Internal links: course page (3x), unit 8 (previous, file being written in parallel), unit 10 (next), units 3 and 15; admin course article `compliance-manager-records-management` (file exists in `imports/courses/en/`); blog posts `preservation-hold-library-sharepoint` and `microsoft-purview-audit-search-export-retention` (keys present in `data/sidebar_related.json`); entities `microsoft-purview-records-management`, `event-based-retention`, `disposition-review`, `mirko-peters` (present in `data/entities.json` / `data/sidebar_related.json`). Links not tested live.
- Word count (`wc -w`, H1 to end of conclusion): 4,591 after trimming a 5,013-word first pass.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Writer open point 1, Graph records management API: opened the Graph v1.0 overview "Use the Microsoft Graph records management APIs" and the retentionEvent resource page (v1.0, lists Create, List, Get, Delete for retention events and List/Create for event types). The text now says "(v1.0)" and cites the resource page as new [9].
- Writer open point 2, "Automatically apply a retention label" (Learn, last updated February 26, 2026): confirms regulatory records are not supported for auto-apply, labels from SIT, keyword or trainable classifier policies take up to seven days, and auto-apply never replaces an existing retention label. The article's statements from [2] stand; no edit needed.
- Licensing rechecked on [8] (last updated November 18, 2026): event-based retention, disposition review, record or regulatory record marking and relabel at end of period need Microsoft 365 E5/A5/G5, Purview Suite, Defender + Purview Suite FLW, E5/A5/F5/G5 Information Protection and Governance or Office 365 E5/A5/G5. Matches the article.
- Consistency: audit retention and service description date match units 10 and 11; library default label licensing matches unit 11.
- Word count (`wc -w`, H1 to end of conclusion): 4,593.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer covers declare, disposition and proof; kept.
- SEO: meta description now starts with the main keyword (150 characters). Keyword added to three H2s ("Build the Purview file plan", "Common records management mistakes", "Records management limits and licensing"). Course page linked twice in the article, prev/next links correct (units 8 and 10).
- Edits: unified the admin path to "Settings > Solution settings"; cut two "as the video says" fillers to stay under the cap.
- Expert: no wrong statements found; record type matrix, event traps and audit retention gap are accurate.
- Word count (`wc -w`, H1 to end of conclusion): 4,590.
