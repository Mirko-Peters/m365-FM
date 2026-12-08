---
title: "Microsoft Purview Records Management Explained: When You Need It"
summary: "Microsoft Purview Records Management keeps official records locked for a set period, then routes them through disposition review with proof of deletion."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [microsoft-purview-records-management, retention-labels, retention-policies, event-based-retention, microsoft-purview-audit, purview]
video: vKfXBsLqiq8
video_title: "Microsoft Purview Records Management   Simply Explained"
video_date: 2026-10-31
keypoints:
  - "Microsoft Purview Records Management uses retention labels to declare items as records, which blocks actions such as deleting or editing the content."
  - "Only retention labels can declare a record, start retention from an event and trigger a disposition review. Retention policies can't."
  - "After a regulatory record label is applied, nobody, not even a global administrator, can remove it."
  - "A disposition review can have up to five stages, each with up to 10 users or mail-enabled security groups as reviewers."
  - "Global admins don't get the Disposition Management role by default. It is part of the Records Management role group."
  - "Audit (Standard) keeps audit records for 180 days, so plan Audit (Premium) or longer audit retention if you must explain deletions years later."
faq:
  - q: "Can records management apply to Teams chats and channel messages?"
    a: "No. Microsoft Learn states that Teams and Viva Engage messages don't support retention labels, so they can't be declared records. Use a retention policy for them. Record declaration works for content in Exchange mailboxes, SharePoint sites and OneDrive accounts."
  - q: "Can a global administrator delete a declared record early?"
    a: "A record blocks deletion while its retention period runs. For a regulatory record, Microsoft states that nobody, not even a global administrator, can remove the label, and its retention period can only be extended. Test regulatory labels carefully before you publish them."
  - q: "What happens if a disposition reviewer never responds?"
    a: "You can configure auto-approval for a stage, with a timeout of 7 to 365 days and a default of 14 days. Reviewers also get a weekly reminder email for their assigned reviews. Without auto-approval, items wait in the queue."
  - q: "How fast is an item deleted after the reviewer approves disposal?"
    a: "When the final or only stage approves disposal, the item is marked eligible for permanent deletion, which happens within 15 days according to Microsoft Learn."
  - q: "Do I need special permissions to run disposition reviews?"
    a: "Yes. Reviewers need the Disposition Management role, which is part of the Records Management role group. To see item contents, they also need the Content Explorer Content Viewer role group. Global admins don't get the Disposition Management role by default."
---

Microsoft Purview Records Management is the part of Microsoft Purview that marks official documents and emails as records, keeps them unchanged for a defined retention period and then routes them through a controlled disposition with proof of deletion. You need it when you must later prove what you kept, why you deleted it and who approved that.

A retention policy alone keeps or deletes content by location. Records management adds item-level rules, stricter locks and a review gate before deletion. This guide focuses on the decision: which content needs it, which building block does what, and the setup traps that cause problems later.

## What is Microsoft Purview Records Management?

Microsoft Purview Records Management is a records and information management solution inside Microsoft Purview for regulatory, legal and business-critical records. Microsoft describes three effects when an item is declared a record with a retention label:

- Restrictions are placed on the item, so some actions are blocked.
- Additional activities about the item are logged.
- You have proof of disposition when the item is deleted at the end of its retention period.

A **record** is official evidence: a signed contract, an approved policy, a final financial report. A draft is working content. My rule of thumb: if someone could ask "what exactly did we agree to or approve?" years from now, the final version is a record candidate. The ten drafts before it are not.

## What is the difference between a retention label, a record and a regulatory record?

A retention label sets how long an item is kept and what happens at the end. Declaring a record adds locks. A regulatory record adds locks that even administrators can't lift.

| Option | What it does | Can the rule be removed? | Typical use |
|---|---|---|---|
| Retention policy | Retains or deletes everything in a location (mailbox, site, Teams chats) | Admins can change or remove the policy | Baseline for general content |
| Retention label (no record) | Item-level retention, can trigger disposition review | Users can change or remove it | Category rules such as "project files, 5 years" |
| Record | Retention label plus blocked deletion and, while locked, blocked edits to contents | Only a container admin can change or remove the label, and only while the record is locked | Signed contracts, approved policies |
| Regulatory record | Also blocks renaming, moving across containers, changing or removing the label | Nobody, not even a global admin | Strict legal or industry retention duties |

Regulatory records aren't available by default. You must enable the option with PowerShell, auto-labeling policies don't support those labels, and the retention period can only be extended after you save the label. Most organizations don't need regulatory records.

My recommendation: start with records for a small number of clear categories. Use regulatory records only when legal has explicitly asked for that strength.

## When does a retention label start the retention clock?

A retention label can start the period when the content was created (the default), when it was last modified, when it was labeled, or when an event occurs. "Last modified" only applies to files in SharePoint, OneDrive and Microsoft 365 Groups.

Event-based retention matters most for records. A contract should usually be kept for a number of years after it expires, not after the file was uploaded. With [event-based retention](https://www.m365.fm/entity/event-based-retention/), the clock starts when an event such as a contract end or an employee leaving is triggered for the item. Only retention labels offer this. For the wider choice between policies and labels, see [Retention policy or retention label in SharePoint](https://www.m365.fm/community/u/mirko-p/blog/retention-policy-vs-retention-label-sharepoint/).

Two rules decide conflicts. An item can have only one retention label at a time. And retention always wins over deletion: if several settings apply, the longest retention period wins.

## How does disposition review work in Purview?

Disposition review is a step at the end of a retention label's period: instead of deleting the item automatically, Purview sends it to named reviewers who decide. It is available only with retention labels, never with retention policies, and covers Exchange mailboxes, SharePoint sites and OneDrive accounts.

The facts from Microsoft Learn that shape the design:

- Up to **five stages**, each with up to **10 users or mail-enabled security groups**. Microsoft 365 groups aren't supported.
- Reviewers can **approve disposal**, **relabel**, **extend** or **add reviewers**. After final approval, the item is permanently deleted within 15 days.
- Optional auto-approval per stage: 7 to 365 days, default 14 days.
- A mailbox needs at least 10 MB of data to support disposition reviews.

Reviewers work on the **Disposition** page under **Records Management** in the Microsoft Purview portal.

My rule of thumb: one stage for routine records, two stages (business owner, then records or legal team) for sensitive ones. Always assign a mail-enabled security group instead of a single person, because people change jobs, and a personal queue ends up orphaned.

## Who needs which permissions for records management?

Microsoft recommends the **Records Management** role group for the people who run records management. It covers record labels, adaptive scopes and disposition review and verification. For read-only access, create a role group with the **View-Only Record Management** role.

The trap: a global administrator doesn't get the **Disposition Management** role by default. To see the content of items under review, reviewers also need the **Content Explorer Content Viewer** role group. Assign these before the first label with disposition review goes live, or the first expired contracts land in a queue nobody can open.

## How do you prove what happened to a record?

The proof comes from two places: the disposed items list in records management, and the unified audit log in [Microsoft Purview Audit](https://www.m365.fm/entity/microsoft-purview-audit/). The disposed items view itself uses audit log data, so auditing must be enabled and searchable.

Audit retention is separate from record retention:

| Audit tier | Default retention |
|---|---|
| Audit (Standard) | 180 days |
| Audit (Premium) | 1 year for Exchange, SharePoint, OneDrive and Entra ID records, 180 days for other activities |
| Audit (Premium) with 10-Year Audit Log Retention add-on | Up to 10 years for licensed users covered by a policy |

A contract kept for seven years can outlive its own activity history by more than six years on Audit (Standard). Longer audit retention policies aren't retroactive, so decide this before you need the evidence.

## How do you start with records management in Purview?

Pick one record type, usually signed contracts. Write the rule as one sentence: trigger, period, end action, for example "keep for 7 years after contract end, then two-stage review". Then build that label, assign the reviewer group and check audit retention. For the surrounding retention setup, read [What Is Microsoft Purview Data Lifecycle Management?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-purview-data-lifecycle-management/).

## Sources

- https://learn.microsoft.com/purview/records-management
- https://learn.microsoft.com/purview/get-started-with-records-management
- https://learn.microsoft.com/purview/retention
- https://learn.microsoft.com/purview/disposition
- https://learn.microsoft.com/purview/audit-solutions-overview
