# SEO metadata

| Field | Value |
|---|---|
| Meta title | Compliance Manager and Records Management in Purview (52 characters) |
| Meta description | Use Purview Compliance Manager and records management together: assessments, score, retention labels, records, disposition review and licensing in 2026. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/compliance-manager-records-management/` |
| Main keyword | Compliance Manager and records management |
| Search intent | Practical: "How do I track compliance in Microsoft Purview and keep records the right way, and which license do I need?" Audience: Microsoft 365 admins, compliance and records managers, consultants |
| Secondary keywords | Purview Compliance Manager, compliance score, improvement actions, Compliance Manager premium templates, Purview records management, retention labels vs retention policies, regulatory record, disposition review, event-based retention, file plan |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,156 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Purview Compliance Manager and records management guide 2026" and "compliance manager improvement actions assessments how to use". Page one is dominated by Microsoft Learn (separate pages for Compliance Manager setup, assessments, improvement actions, records management and the data lifecycle deployment guide) and microsoft.com product pages. Third-party guides are older.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Microsoft Tech Community "Microsoft Purview paint by numbers, part 9a: Compliance Manager" (2022) | 1,400 | tabs of Compliance Manager, compliance score, alerts | from 2022; records management out of scope; licensing out of scope; no AI templates |
| learn.microsoft.com "Deploy Microsoft Purview data lifecycle and records management solutions" (February 27, 2026) | n/a | official order for retention, file plan, labels, deletion | no link to Compliance Manager, no licensing per feature, no worked example |
| learn.microsoft.com Compliance Manager pages (2024 to 2026) | n/a | precise reference for each element | spread over six pages; no single admin sequence |

**Gaps this article fills:** No ranking page connects the two tools: Compliance Manager tells you which controls you must prove, records management is how you prove the retention part. This article puts both in one admin sequence, gives the feature-level licensing (which records features need E5-level licenses, which three premium templates E5 tenants get free), explains how the score is calculated and why it is not proof, and walks through a contract records example with event-based retention and a two-stage disposition review. eDiscovery and insider risk are left to the unit 15 article; backup to unit 16.

---

# Compliance Manager and Records Management: How to Track Compliance and Keep Records in Microsoft Purview

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Use Compliance Manager to see which controls a regulation requires and to track who implements them, with evidence. Use records management to apply the retention part of those controls to real content: retention labels, records, event-based retention and disposition review. Compliance Manager is included with Office 365 and Microsoft 365 licenses, including Business Premium [7]. Advanced records features such as records, event-based retention and disposition review need E5-level licenses, as of December 2026 [7].

> **Key takeaways**
> - Compliance Manager offers "over 360 regulatory templates". Every tenant gets the Microsoft Data Protection Baseline; A5/E5/G5 tenants can choose three premium regulations for free [1][6].
> - The compliance score is a progress tracker. Microsoft says its recommendations "should not be interpreted as a guarantee of compliance" [5].
> - Retention policies work at site or mailbox level. Retention labels work per item and are the only way to declare records, start retention from an event or run disposition review [9].
> - A regulatory record cannot be removed by anyone, "not even a global administrator", after it is applied [8]. The option is hidden until you enable it with PowerShell [10].
> - Disposition review allows up to five stages with up to 10 users or mail-enabled security groups each. A Global Administrator does not have the Disposition Management role by default [11].
> - Compliance Manager has regulatory templates for generative AI, so Copilot can be part of the same program [13][6].

> **About this unit:** This is unit 14 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers Microsoft Purview Compliance Manager and records management. The previous unit covers [information architecture for Copilot](https://www.m365.fm/learn/course/m365-administration-professional/information-architecture-for-copilot/). The next unit covers [eDiscovery and insider risk management](https://www.m365.fm/learn/course/m365-administration-professional/ediscovery-insider-risk-management/).

## Two tools, one job

Governance is not only about who can see content. It is also about how long you keep it, when you delete it and how you prove what you did. Microsoft Purview gives you two tools for this, and they work on different levels:

| | Compliance Manager | Records management |
|---|---|---|
| Question it answers | "Which controls does this regulation require, and have we implemented them?" | "Which items must we keep, how long, and who approves deletion?" |
| Works on | Controls, assessments, improvement actions, evidence | Documents, emails and other items through retention labels |
| Output | Assessment and compliance scores, exported evidence | Retained, locked and disposed items with audit history |
| Owner | Compliance lead, control owners | Records manager, business owners of each label |

The first video in this unit, "Microsoft Purview Compliance Manager: The Ultimate Beginner's Guide", explains assessments, improvement actions and the compliance score with the shared responsibility model. The second, "Microsoft Purview Records Management Simply Explained", walks through retention labels as the rulebook, record declaration, disposition review and audit history. Both match current Microsoft documentation in substance. One statement in the first video could not be confirmed: that premium template licenses are "usually valid for about a year". Microsoft's template page says premium regulations "may be purchased" and that some agreements include three for free, but names no term or validity period [6]. Check terms with your licensing partner.

## Compliance Manager in practice

### The building blocks

Microsoft describes Compliance Manager as a solution that "helps you automatically assess and manage compliance across your multicloud environment" [1]. Its elements [1]:

| Element | Meaning |
|---|---|
| Control | "A requirement of a regulation, standard, or policy." Microsoft managed, your own (customer managed) or shared |
| Assessment | A group of controls from one regulation, standard or policy, with its own assessment score |
| Regulation template | "Over 360 regulatory templates"; custom templates are possible |
| Improvement action | Recommended guidance for a control, with an owner, notes and evidence |
| Compliance score | Points for completed improvement actions, combined into one score |

Your first score comes from the **Microsoft 365 data protection baseline**, "a set of controls that includes key regulations and standards for data protection and general data governance" [1]. For Microsoft managed controls you see what Microsoft implemented. That is the shared responsibility model: Microsoft documents its part of the cloud service, you document yours.

### Access and roles

Open the [Microsoft Purview portal](https://purview.microsoft.com) and select **Compliance Manager** in the left navigation [2]. Users need at least the Compliance Manager Reader role or the Microsoft Entra Global Reader role [2]. Plan roles deliberately:

| Compliance Manager role | Typical person | Entra role with the same access [2] |
|---|---|---|
| Compliance Manager Reader | Management, auditors with read access | Global Reader, Security Reader |
| Compliance Manager Contribution | Control owners who edit actions and upload evidence | Compliance Administrator |
| Compliance Manager Assessor | Person who validates actions and sets test results | Compliance Administrator |
| Compliance Manager Administration | Compliance lead who manages assessments and settings | Compliance Administrator, Compliance Data Administrator, Security Administrator |

The Assessor role matters. An action owner finishes the work and uploads evidence, then assigns the action to an assessor, who sets the test status. "Pass" completes the action and awards points [4]. Keeping owner and assessor separate is the simplest form of segregation of duties.

### How the score is calculated

Each improvement action has a point value based on its type [5]:

| Action type | Points |
|---|---|
| Preventative mandatory | 27 |
| Preventative discretionary | 9 |
| Detective mandatory | 3 |
| Detective discretionary | 1 |
| Corrective mandatory | 3 |
| Corrective discretionary | 1 |

Points are awarded per action per assessment. Technical actions scoped to the tenant count once, no matter how many groups they belong to [5]. Microsoft actions count once [5]. Action status updates on the dashboard "within 24 hours of a change being made" [5]. So do not judge a change in the first hour.

The most important sentence on the scoring page is this one: "Recommendations from Compliance Manager should not be interpreted as a guarantee of compliance. It is up to you to evaluate and validate the effectiveness of customer controls per your regulatory environment" [5]. The score shows progress. An auditor will still ask for evidence.

### Testing: automatic and manual

When you first use Compliance Manager, automatic testing is on by default for all actions that can be tested automatically [2]. You can switch it off for all actions or per action under **Compliance Manager settings > Testing source** [2]. Automatically tested actions use signals from your environment; manually tested ones depend on the owner and assessor.

Test status values include Passed, Failed low risk, Failed medium risk, Failed high risk, Out of scope, Partially tested and In progress [4]. Implementation status values are Not implemented, Implemented, Alternative implementation, Planned and Out of scope [4].

### Assessments and groups: decide the structure first

Assessments live in groups. The rules are strict, and they are easy to get wrong on day one [3]:

- A group must contain at least one assessment, and group names must be unique.
- Once an assessment is in a group, the grouping cannot be changed.
- Groups cannot be deleted.
- Technical action updates are picked up by assessments across all groups. Nontechnical action updates only count within the group where you apply them.

Pick one simple scheme before you click, for example one group per year ("2027 audits") or one per regulation family. The first video gives the same advice.

To create an assessment: on the **Assessments** page select **Add assessment**, choose a regulation, give the assessment a unique name and a group, select the services in scope, then **Create assessment** [3]. To prepare an audit, open the assessment and select **Export actions**. The export is a snapshot with implementation status, test date and test results for your controls and Microsoft's [3].

### Evidence that survives an audit

Store evidence in the improvement action, not in a separate spreadsheet. The **Evidence** tab accepts documents (.doc, .xls, .ppt, .txt, .pdf), images (.jpg, .png), video (.mkv) and compressed files (.zip, .rar), or a link [4]. Evidence can only be deleted before the action reaches Passed, Failed or Out of scope [4].

For many actions in bulk, export them to Excel from the **Improvement actions** page; the same file is used to update multiple actions at once [4].

### Templates and licensing

As of December 2026 [6][7]:

- **All tenants with Office 365 or Microsoft 365 licenses, including Business Premium**, get Compliance Manager and the Microsoft Data Protection Baseline.
- **A5/E5/G5 tenants** can pick any three premium regulations for free.
- **GCC Moderate, GCC High and DoD** get CMMC levels 1 to 5 in addition to the baseline.
- Other premium regulations can be purchased.

AI regulations are premium templates: the EU Artificial Intelligence Act, ISO/IEC 42001:2023, ISO/IEC 23894:2023 and the NIST AI Risk Management Framework 1.0 [6]. Microsoft describes these as templates to "assess, implement, and strengthen your compliance requirements for all generative AI apps" [13]. If your board asks how Copilot fits the compliance program, an AI assessment is a structured answer. Copilot's own admin and security controls are covered in [unit 17](https://www.m365.fm/learn/course/m365-administration-professional/copilot-admin-settings/) and [unit 18](https://www.m365.fm/learn/course/m365-administration-professional/copilot-security-permissions/).

### Using Compliance Manager without drowning

1. Start with the data protection baseline. Do not add ten regulations on day one.
2. Add the one or two regulations your auditors actually test. On E5, use your three free premium choices on those.
3. Assign every improvement action to a named owner with a due date.
4. Keep owner and assessor separate.
5. Store evidence in the action.
6. Review the score monthly and explain the changes, not just the number.

## Records management: from rules to content

Compliance Manager may tell you that a control requires keeping contracts for seven years after they end. Records management is where you implement that rule on real files.

### Retention policies versus retention labels

Retention is the base. Microsoft compares the two tools like this [9]:

| Capability | Retention policy | Retention label |
|---|---|---|
| Retain, delete, or retain then delete | Yes | Yes |
| Applied automatically | Yes | Yes |
| Applied by conditions (sensitive information, keywords, trainable classifiers) | No | Yes |
| Applied manually by users | No | Yes |
| Persists when content moves | No | Yes, within your tenant |
| Declare an item as a record | No | Yes |
| Start retention when labeled or on an event | No | Yes |
| Disposition review | No | Yes |
| Teams, Viva Engage, Copilot and AI apps | Yes | No |

Microsoft's deployment guide puts it simply: "Create retention policies and if needed, retention labels for exceptions" [12]. Use policies as the broad baseline for locations. Use labels for the documents that need item-level control.

### How conflicts are resolved

When several retention settings apply to one item, Purview applies four principles in order [9]:

1. "Retention wins over deletion."
2. "The longest retention period wins."
3. "Explicit wins over implicit for deletions."
4. "The shortest deletion period wins."

An item can have only one retention label at a time, but several retention policies can apply to it [9].

### Storage side effects

When retained content in SharePoint or OneDrive is edited or deleted, a copy goes to the **Preservation Hold** library, which "is included in the site's storage quota" [9]. Plan storage for sites with heavy editing. For Teams, Viva Engage and Copilot interactions, copies sit in a hidden **SubstrateHolds** folder in the mailbox's Recoverable Items folder [9]. If you release a policy, content stays retained for a 30-day grace period [9].

Retention is not backup. Retention keeps items so you can find them; it does not restore a site to a point in time. The [unit 16 article on backup and ransomware](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-backup-ransomware/) explains the difference.

### Records, locked and unlocked, and regulatory records

A retention label can mark an item as a record. The differences [8]:

| Action | Plain retention label | Record, locked | Record, unlocked | Regulatory record |
|---|---|---|---|---|
| Edit contents | Allowed | Blocked | Allowed | Blocked |
| Edit properties, including rename | Allowed | Allowed | Allowed | Blocked |
| Delete | Allowed | Blocked | Blocked | Blocked |
| Change label | Allowed | Container admin only | Blocked | Blocked |
| Remove label | Allowed | Container admin only | Blocked | Blocked |

A regulatory record is the strictest form: "after it is applied to content, nobody, not even a global administrator, can remove the label" [8]. Its retention period can only be extended, and it cannot be applied by auto-labeling policies [8]. The option is hidden in the label wizard until you run, in Security & Compliance PowerShell [10]:

```powershell
Set-RegulatoryComplianceUI -Enabled $true
```

"There is no prompt to confirm and the setting takes effect immediately" [10]. The change is audited. Use regulatory records only when a law requires that level and legal has signed off. A wrong regulatory label cannot be taken back.

Who can apply record labels? In SharePoint and OneDrive, any user in the default Members group (Contribute permission) can apply them; in Exchange, any user with write access to the mailbox [10]. If you use records in SharePoint, consider turning off **Allow users to edit record properties** for locked records under **Settings > Solutions settings > Records Management > Retention Labels** in the Purview portal [10].

### File plan and event-based retention

Records management also includes a file plan for building or importing retention schedules, event-based retention that starts the clock "when an event occurs", and export of disposed items [8]. The file plan is where you create retention labels, one by one or in bulk [12].

Event-based retention fits documents whose clock does not start at creation: a contract that must be kept seven years after it ends, or an HR file kept for a period after an employee leaves. The second video uses exactly this contract example.

### Disposition review

Disposition review lets people confirm before records are deleted. Facts as of December 2026 [11]:

- Reviewers need the **Disposition Management** role, which is in the Records Management role group. "By default, a global admin isn't granted the Disposition Management role."
- To see item contents during review, add reviewers to the **Content Explorer Content Viewer** role group.
- Up to five stages, with up to 10 individual users or mail-enabled security groups per stage. Microsoft 365 groups are not supported.
- Reviewers can approve, relabel, extend or add reviewers. Adding reviewers does not grant them the required permissions automatically.
- On the final stage, approved items are deleted permanently "within 15 days".
- An optional auto-approval after 7 to 365 days (default 14) can be set.
- Reviewers get one email per label at the end of the retention period and a weekly reminder.
- Turn on auditing "at least one day before the first disposition action".

Deletions are captured in the unified audit log (for example, "Deleted file marked as a record") and listed on the **Disposed items** tab [11]. That is your proof of disposition.

### Licensing for records features (as of December 2026)

The Purview service description splits retention features by license [7]:

| Feature | Microsoft 365 E3, Business Premium, Office 365 E3 | Microsoft 365 E5, Office 365 E5, Purview Suite, E5 Information Protection and Governance |
|---|---|---|
| Create and publish retention labels, apply manually | Included | Included |
| Mark items as record or regulatory record | Not included | Included |
| Start retention from an event | Not included | Included |
| Disposition review | Not included | Included |
| Auto-apply retention labels (sensitive info, keywords, library defaults, adaptive scopes) | Not included | Included |
| Auto-apply with trainable classifiers | Not included | Microsoft 365 E5, Purview Suite, E5 IPG (not Office 365 E5) |

This table is the reason many "records management" projects stall on E3. Plan the license before you design the file plan.

## A step-by-step plan for both tools

1. **Assign roles.** Compliance Manager roles for the compliance lead, control owners and assessors [2]. Records Management role group for records managers and disposition reviewers [11].
2. **Read the baseline.** Open Compliance Manager, review the data protection baseline score and the top improvement actions [1].
3. **Add one regulation.** Create an assessment for the regulation your auditors test, in a group scheme you will keep [3].
4. **Assign actions.** Every action gets an owner, a due date and an assessor [4].
5. **Set baseline retention policies** for Exchange, SharePoint, OneDrive and Teams, matching your retention schedule [12].
6. **Build the file plan.** Create retention labels with names business users understand, such as "Contract, 7 years after end" [8][12].
7. **Publish labels** to the right locations, and use default labels on libraries for contracts or HR files where licensed (see the [unit 13 article](https://www.m365.fm/learn/course/m365-administration-professional/information-architecture-for-copilot/) for library design) [7].
8. **Enable auditing** at least a day before any disposition [11].
9. **Name disposition reviewers** for every label with review, in stages [11].
10. **Link back.** Upload the label configuration and a disposition report as evidence in the matching improvement action [4].
11. **Review monthly.** Score trend, open actions, pending dispositions.

## Worked example: contracts at a 600-person distributor

**Requirement.** A distributor with 600 users on Microsoft 365 E5 must keep signed customer contracts for seven years after the contract ends, then delete them after legal and finance approve. Its auditors test against one data protection regulation and want proof of deletion.

**Compliance Manager.**

1. The compliance lead creates an assessment from the regulation template in the group "2027 audits". As an E5 tenant, it uses one of its three free premium regulations [6].
2. Improvement actions about data retention are assigned to the records manager, with the head of legal as assessor [2][4].

**Records management.**

1. Retention label "Customer contract, 7 years after end": under **Define the period**, retain for seven years, and in **When should the period begin?** select **Create new event type** and name it "Contract end" [14]. At the end, start disposition review. Mark items as a record so signed contracts cannot be edited or deleted [8].
2. The label is set as the default on the "Signed contracts" library of the Sales site, so every new contract is labeled [7]. Each contract gets its contract number in the **Asset ID** property (ComplianceAssetID in search) [14].
3. When a contract ends, the records manager goes to **Records management > Events**, selects **+ Create**, picks the "Contract end" event type, enters the contract's asset ID and sets the event date to the contract end date [14]. The seven-year clock starts on that date; the date can take up to seven days to sync to the item [14].
4. Disposition review has two stages: stage 1 legal (a mail-enabled security group of three people), stage 2 finance (two named users) [11]. Both groups get the Disposition Management role through the Records Management role group, and Content Explorer Content Viewer so they can read the items [11].

**Proof.** After the final approval, items are deleted within 15 days [11]. The records manager exports the disposed items list and an audit log search for "Deleted file marked as a record", and uploads both as evidence to the improvement action [4][11]. The assessor marks the action Passed.

**Numbers to sanity-check.** A contract that ends on March 31, 2027 reaches disposition review on March 31, 2034. If legal approves on April 10, 2034 and finance on April 15, 2034, the file is gone by April 30, 2034 at the latest (15 days after the final approval).

**What would change on E3?** The distributor could still use Compliance Manager and the baseline, publish a manual "Contract, 7 years" label and set retention policies. It could not mark contracts as records, start retention from the contract end date or run disposition review [7]. The seven years would count from creation or last modification, not from the end of the contract.

## Common mistakes

- **Reading the score as proof.** Microsoft says it is not a guarantee [5].
- **Building groups without a plan.** Groups cannot be deleted and assessments cannot move [3].
- **Global Administrator as disposition reviewer.** The role is not granted by default [11].
- **Microsoft 365 groups as reviewers.** Not supported; use mail-enabled security groups [11].
- **Regulatory records "to be safe".** Nobody can remove them later [8].
- **Forgetting storage.** Preservation Hold copies count against site quota [9].
- **Designing records on E3.** Records, events and disposition need E5-level licenses [7].
- **Auditing switched on too late.** Enable it at least a day before the first disposition [11].
- **Treating retention as backup.** Retention keeps items; it does not restore sites (unit 16).

## Limits and licensing (as of December 2026)

| Item | Value | Source |
|---|---|---|
| Regulatory templates | Over 360; baseline for all, three premium free on A5/E5/G5 | [1][6] |
| Score update | Within 24 hours of a change | [5] |
| Compliance Manager availability | Office 365 and Microsoft 365 licenses, incl. Business Premium | [7] |
| Disposition stages | Up to 5 | [11] |
| Reviewers per stage | Up to 10 users or mail-enabled security groups | [11] |
| Deletion after final approval | Within 15 days | [11] |
| Retention labels per item | 1 | [9] |
| Grace period after releasing a policy | 30 days | [9] |
| Records, events, disposition, auto-apply | E5-level licenses | [7] |

## FAQ

### Is Microsoft Purview Compliance Manager free?

Compliance Manager itself is included with Office 365 and Microsoft 365 licenses, including Business Premium, with the Microsoft Data Protection Baseline. Premium regulation templates can be purchased; A5/E5/G5 tenants can use three for free [6][7].

### Does a high compliance score mean we are compliant?

No. Microsoft states that recommendations "should not be interpreted as a guarantee of compliance" [5]. The score tracks progress on improvement actions. Auditors want evidence.

### What is the difference between a retention policy and a retention label?

A retention policy applies to whole locations such as sites or mailboxes. A retention label applies to single items, can be applied manually or by conditions, travels with the item inside the tenant and is required for records, event-based retention and disposition review [9].

### What is the difference between a record and a regulatory record?

Both block deletion. A regulatory record also blocks editing properties and label removal for everyone, "not even a global administrator" can remove it, and its retention can only be extended [8]. It must first be enabled with `Set-RegulatoryComplianceUI -Enabled $true` [10].

### Why can't I see disposition reviews as Global Administrator?

The Disposition Management role is not granted to Global Administrators by default. Add the user to the Records Management role group [11].

### Can I use records management with Microsoft 365 E3?

You can create and publish retention labels and use retention policies. Marking items as records, event-based retention, disposition review and auto-applying labels need E5-level licenses as of December 2026 [7].

### Does Compliance Manager cover Copilot and AI regulations?

Yes. It offers premium templates for the EU AI Act, ISO/IEC 42001, ISO/IEC 23894 and the NIST AI Risk Management Framework [6], aimed at generative AI apps [13].

## Conclusion and next steps

Compliance Manager and records management answer two halves of the same question. Compliance Manager tells you what you must prove and who is responsible. Records management makes the retention part real on documents and emails, and leaves an audit trail when you delete. Used together, the evidence for one sits inside the other.

Start this month:

1. Assign Compliance Manager roles and review the baseline.
2. Add one assessment for the regulation your auditors test.
3. Check your licenses against the records feature table.
4. Build a small file plan with three labels people understand.
5. Name disposition reviewers and switch on auditing before anything expires.

Next, continue with [unit 15 on eDiscovery and insider risk management](https://www.m365.fm/learn/course/m365-administration-professional/ediscovery-insider-risk-management/), which builds on the retention settings you set here. Further reading on m365.fm: [retention policy vs retention label in SharePoint](https://www.m365.fm/community/u/mirko-p/blog/retention-policy-vs-retention-label-sharepoint/), [mastering the disposition review process](https://www.m365.fm/community/u/mirko-p/blog/mastering-the-disposition-review-process-in-microsoft-purview/), [Microsoft 365 retention vs backup](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-retention-vs-backup-what-every-it-manager-needs-to-know/) and the glossary entries [Compliance Manager](https://www.m365.fm/entity/compliance-manager/), [compliance score](https://www.m365.fm/entity/compliance-score/), [retention labels](https://www.m365.fm/entity/retention-labels/), [event-based retention](https://www.m365.fm/entity/event-based-retention/) and [Purview records management](https://www.m365.fm/entity/microsoft-purview-records-management/). The full course is on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Microsoft Purview Compliance Manager (last updated December 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/purview/compliance-manager (S)
2. Get started with Compliance Manager (setup, roles, settings; last updated November 27, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/purview/compliance-manager-setup (S)
3. Build and manage assessments in Compliance Manager (last updated July 1, 2026). Microsoft Learn. https://learn.microsoft.com/purview/compliance-manager-assessments (S)
4. Working with improvement actions in Compliance Manager (last updated February 24, 2025). Microsoft Learn. https://learn.microsoft.com/purview/compliance-manager-improvement-actions (S)
5. Compliance score calculation (last updated September 26, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/purview/compliance-manager-scoring (S)
6. List of Compliance Manager regulations (templates; last updated March 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/purview/compliance-manager-templates-list (S)
7. Microsoft Purview service description (licensing guidance; last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
8. Learn about records management (last updated September 26, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/records-management (S)
9. Learn about retention policies and retention labels (last updated July 22, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/retention (S)
10. Declare records by using retention labels (last updated September 26, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/declare-records (S)
11. Disposition of content (last updated July 22, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/disposition (S)
12. Deploy Microsoft Purview data lifecycle and records management solutions (last updated February 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/data-governance-solution (S)
13. Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot & Microsoft 365 Copilot Chat (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
14. Start retention when an event occurs (event-driven retention; last updated February 27, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/event-driven-retention (S)

Competitor pages read for the competitive analysis (not cited in the article): Microsoft Tech Community "Microsoft Purview paint by numbers series, part 9a: Compliance Manager" (S).

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 14 "Compliance Manager and records". Videos: V2zQpmsBuJA "Microsoft Purview Compliance Manager: The Ultimate Beginner's Guide" (14:28; German transcript read; matches docs; claim that premium licenses are "usually valid for about a year" not confirmed and flagged; the video's description of automatic testing via Secure Score and Defender for Cloud was not verified and is not repeated) and vKfXBsLqiq8 "Microsoft Purview Records Management Simply Explained" (17:48; matches docs; the contract example is reused).
- Boundaries: library design and default sensitivity labels are unit 13; eDiscovery, holds and insider risk are unit 15; backup is unit 16; Copilot settings and permissions are units 17 and 18. This article only links to them.
- Deviation from `microsoft-365-governance-guide.md` (Unit 14): added Compliance Manager roles, testing settings, group rules, scoring table, evidence types [2][3][4][5]; template licensing incl. three free premium regulations and AI templates [6]; feature-level records licensing [7]; locked/unlocked record table and PowerShell for regulatory records [8][10]; disposition details (Content Explorer Content Viewer, auto-approval, emails) [11]; deployment order [12]. Re-verified [1][8][9][11][13].
- The template count on [6] was counted by the fetch tool (about 365); the article uses Microsoft's own "over 360" from [1].
- [4] has no file size limit for evidence; none stated in the article.
- The worked example's event setup was checked against the event-driven retention page [14] in Round A (UI terms: When should the period begin?, Create new event type, Records management > Events > + Create, Asset ID / ComplianceAssetID, event date; up to seven days to sync; 1,000,000 events per tenant).
- Our recommendation, not from a source: the two-tool comparison, the 11-step plan, the use-three-free-templates advice and both worked example variants (illustrative; date arithmetic checked).
- Volatile: template licensing [6], records licensing [7], disposition limits [11]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 14 section of `microsoft-365-governance-guide.md`, the English summary of vKfXBsLqiq8, the German transcripts of V2zQpmsBuJA and vKfXBsLqiq8 and 13 sources opened today (all Microsoft Learn).
- Internal links checked in repo data: course page (3x), units 13, 15, 16, 17, 18 (slugs from `artikel-slugs.txt`; written in parallel); blog posts retention-policy-vs-retention-label-sharepoint, mastering-the-disposition-review-process-in-microsoft-purview, microsoft-365-retention-vs-backup-what-every-it-manager-needs-to-know (keys in `data/sidebar_related.json`); entities compliance-manager, compliance-score, retention-labels, event-based-retention, microsoft-purview-records-management, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,079.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Worked example: event-based retention steps rewritten with the exact UI terms from the event-driven retention page, new source [14] (event type in "When should the period begin?", Asset ID, event date, up to seven days to sync).
- Premium template validity: no term on Microsoft Learn [6][7]; text now says so, claim stays flagged as unconfirmed.
- Re-checked records licensing table against [7] (record, event, disposition, default retention label: E5-level). No other changes.

### Round B: critic/SEO/expert 2026-12-04

- Prev/next links, About box, meta lengths (52/152), 7 FAQs and 2 course page links checked. Retention vs backup stays a one-line pointer to unit 16. No changes needed. Word count: 4,156.
