# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Purview Data Lifecycle Management: Practical Guide (60 characters) |
| Meta description | Retention policies and labels for Exchange, SharePoint, OneDrive, Teams and Copilot: scopes, timing, licensing and a rollout plan, as of December 2026. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/purview-data-lifecycle-management/` |
| Main keyword | Microsoft Purview data lifecycle management |
| Search intent | Informational and practical: "How do I set up retention and deletion for mail, files, Teams and Copilot in Purview, and what really happens to the data?" Audience: security, compliance and data protection practitioners who design or inherit retention settings |
| Secondary keywords | Purview retention policy, retention policy for Teams chats, retention for Copilot interactions, adaptive scopes retention, Preservation Hold library, SubstrateHolds folder, Preservation Lock, inactive mailboxes, auto-expanding archiving, priority cleanup, retention licensing E3 vs E5 |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,588 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft Purview data lifecycle management" and "Microsoft Purview data lifecycle management guide retention Teams 2026". Page one is dominated by Microsoft Learn: the overview "Learn about data lifecycle management", "Get started with data lifecycle management", "Learn about retention policies and retention labels", "Create and configure retention policies" and the Teams retention page, plus a Learn training module and partner blog posts.

| Page | Strengths | Gaps |
|---|---|---|
| Learn, "Learn about data lifecycle management" | official feature list, clear split from records management | no design guidance, no licensing on the page, no AI locations |
| Learn, "Learn about retention policies and retention labels" | the reference for principles, Preservation Lock, release behavior | long; written per feature, not per decision; scattered across many linked pages |
| Learn, Teams and Copilot retention pages | exact timing and storage details | separate pages; nobody connects them to a single policy design |
| Partner blogs and training modules | simple explanations of policy versus label | often outdated (old compliance portal, old "Teams chats and Copilot interactions" location), no pay-as-you-go note, no license matrix |

**Gaps this article fills:** one decision path from "which workloads" to "which scope" to "which license", the storage mechanics per workload (Preservation Hold library, Recoverable Items, SubstrateHolds) that explain user surprises, the Copilot and AI locations with their billing note, real timing figures, a role model and a worked design for a mid-sized company. The comparison table of policies and labels and the conflict principles are covered in depth in the [M365 Administration Professional article on Compliance Manager and records management](https://www.m365.fm/learn/course/m365-administration-professional/compliance-manager-records-management/), so this article only summarizes them. Records, file plans and disposition review are the topic of unit 9.

---

# Microsoft Purview Data Lifecycle Management: Retention for Mail, Files, Teams and Copilot

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Microsoft Purview data lifecycle management (DLM) is the set of tools that keeps the content you must keep and deletes the content you no longer need [1]. Retention policies are "the cornerstone": they retain, delete, or retain and then delete content per location, such as Exchange, SharePoint, OneDrive, Teams, Viva Engage and Copilot [1][4]. Retention labels handle exceptions at item level [1]. Mailbox archiving, inactive mailboxes and PST import complete the toolset, while high-value records belong in records management [1][6].

> **Key takeaways**
> - Start with location-wide retention policies, then add labels only for real exceptions. Microsoft itself positions labels as the exception tool [1].
> - Deleting does not mean gone. Retained copies sit in the Preservation Hold library (SharePoint, OneDrive), the Recoverable Items folder (Exchange) or the hidden SubstrateHolds folder (Teams, Viva Engage, Copilot and AI apps) [2].
> - Teams and Copilot deletions are slow by design: a timer job runs every 1 to 7 days, and a one-day delete policy can take about 16 days to remove a message completely [3][4].
> - Copilot and AI apps have their own retention locations. New policies for Microsoft Copilot experiences, Enterprise AI apps and Other AI apps need pay-as-you-go billing; Microsoft 365 Copilot interactions themselves carry no charge, as of December 2026 [4][6].
> - Org-wide retention policies come with E3 and Business Premium. Adaptive scopes, auto-apply labels, advanced label settings and priority cleanup need E5-level licenses, as of December 2026 [7].
> - Plan for up to seven days before new settings apply, and a 30-day grace period when you release a SharePoint or OneDrive policy [2].

> **About this unit:** This is unit 8 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit looked at [what happens when automation deletes data](https://www.m365.fm/learn/course/data-security-compliance-professional/ai-automation-data-loss-incident/). This unit designs retention and deletion on purpose. The next unit covers [records management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-records-management/).

## What data lifecycle management covers, and what it does not

Microsoft describes DLM as the solution that "provides you with tools and capabilities to retain the content that you need to keep, and delete the content that you don't" [1]. The page gives two reasons. Retention is often a legal or regulatory duty. Deletion "also helps you manage risk and liability", and Microsoft adds that it "reduces your attack surface" [1].

That second reason matters for a security audience. Every old mailbox, forgotten project site and stale chat is content that an attacker can steal, that Copilot can surface, and that eDiscovery must search. The unit video, "Microsoft Purview Data Lifecycle Management Explained", makes the same point with a building metaphor: Exchange is the post room, SharePoint the team filing office, OneDrive the personal desk drawer, Teams the meeting room. Without rules, the building fills with boxes nobody owns. The video's three choices are the right mental model:

| Choice | Question it answers | Typical content |
|---|---|---|
| Retain only | Must we guarantee this survives? | Content under a legal hold-like duty with no end date |
| Delete only | Must we make sure this does not live too long? | Short-lived chat, temporary project data |
| Retain, then delete | Do we need both? | Normal business records: keep for the required period, then remove |

The DLM toolset, as listed on Microsoft's overview page [1]:

- **Retention policies** for whole locations or selected instances.
- **Retention labels** for item-level exceptions, applied by users or automatically.
- **Adaptive Protection integration**, where insider risk management creates a retention label and auto-apply policy for you.
- **Priority cleanup** to "expedite the permanent deletion of sensitive information from mailboxes, even if they have existing holds for retention or eDiscovery".
- **Mailbox archiving**, including auto-expanding archives for mailboxes that need more than 100 GB.
- **Inactive mailboxes** that keep content after people leave.
- **PST import** by network upload or drive shipping.
- **Legacy Exchange features**: messaging records management (MRM) retention tags and journaling. Microsoft does not recommend them unless you have a specific requirement [1].

What DLM does not cover: Microsoft sends you to records management for "high-value business, legal, or regulatory records" [1][6]. Declaring records, event-based retention and disposition review are therefore in unit 9, not here.

## Where retained content really goes

Most user questions about retention are storage questions: "I deleted it, why is it still in search?" When content under a retention setting is edited or deleted, Purview keeps a copy [2]:

| Workload | Where the copy is kept | What users notice |
|---|---|---|
| SharePoint sites and OneDrive accounts | The **Preservation Hold** library of the site [2] | Site storage grows; the library is visible to site admins |
| Exchange mailboxes | The **Recoverable Items** folder [2] | Nothing in the inbox; admins can search the folder |
| Teams, Viva Engage, Copilot and AI apps | A hidden folder named **SubstrateHolds** inside Recoverable Items [2] | Message disappears from the app but stays discoverable |

The Exchange side has hard numbers that matter for design. The Recoverable Items folder has a default soft limit of 20 GB and a hard limit of 30 GB. When a mailbox is on hold or under a retention policy, the limits rise automatically to 90 GB and 100 GB. With archiving enabled on a held mailbox, the hard limit rises to 105 GB [8]. When the quota is reached, "no more items can be stored in the folder" [8]. Mailboxes of heavy users under long retention are the ones to watch.

For security teams, this cuts both ways. Content a user or an attacker deletes may still exist for eDiscovery, but retained content is still data you must protect.

## Retention policies versus retention labels in one paragraph

Policies apply to locations; labels apply to items. Only labels persist when content moves within the tenant, can start the retention period from labeling or an event, can mark items as records and can trigger a disposition review [2]. When several settings apply, Purview resolves them with four principles in order: retention wins over deletion, the longest retention period wins, explicit wins over implicit for deletions, and the shortest deletion period wins [2]. One detail is easy to miss: a delete action from a retention label "always takes precedence" over a delete action from any retention policy, and a scoped policy wins over an org-wide policy [2]. The full comparison table with examples is in the [Compliance Manager and records management article](https://www.m365.fm/learn/course/m365-administration-professional/compliance-manager-records-management/) of our administration course.

The practical rule from the video works well: use a policy when the location tells you what to do, use a label when the content type matters more than the location. A department site with meeting notes and planning files fits one policy. A library with both contract drafts and signed contracts needs labels, because a policy "can't tell a signed contract from a draft" just because both sit in the same library.

## The locations you can target

A retention policy is created per location. The list below combines the overview and the Teams and Copilot retention pages [1][3][4]:

| Location | Covers | Watch out for |
|---|---|---|
| Exchange mailboxes | User mailboxes, shared mailboxes | Shared mailboxes need a license for E5-level features [7] |
| SharePoint classic and communication sites | Files in sites not connected to a Microsoft 365 group | Teams channel files sit in group-connected sites, not here [3] |
| OneDrive accounts | Personal files, files shared in 1:1 and group chats, meeting recordings in chats [3] | The organizer's OneDrive holds the chat meeting recording [3] |
| Microsoft 365 Group mailboxes and sites | Team email and files, channel meeting recordings and transcripts [3] | Needed for Teams files; Teams message locations do not include files [3] |
| Teams channel messages | Standard channel messages; shared channels inherit from the parent team; migrated private channels too [3] | Separate from Teams chats |
| Teams chats | 1:1 and group chats, Facilitator interactions in meetings [3] | Call logs are a separate workload, kept indefinitely by default [3] |
| Viva Engage | Community and user messages [1][5] | Can share one policy with Teams locations when you use adaptive scopes [5] |
| Microsoft Copilot experiences | Microsoft 365 Copilot, Security Copilot, Copilot in Fabric, Copilot Studio [4] | Pay-as-you-go billing must be set up for new policies [6] |
| Enterprise AI apps | Entra-registered AI apps, ChatGPT Enterprise, Microsoft Foundry [4] | Pay-as-you-go billing [6] |
| Other AI apps | ChatGPT, Google Gemini, consumer Microsoft Copilot, DeepSeek [4] | Only captured content; pay-as-you-go billing [6] |

Two Teams facts trip up almost every design. First, emails and files used in Teams "aren't included in retention policies for Teams" [3]. A "Teams policy" that only targets Teams chats and channel messages leaves team files and channel meeting recordings untouched. Second, some content is not retained at all: code snippets, voice memos from the Teams mobile client, thumbnails, announcement images and emoji reactions from others [3].

## Copilot and AI interactions: a location of their own

Copilot prompts and responses used to be part of the location called "Teams chats and Copilot interactions". Microsoft has separated them: "Retention policies for Microsoft 365 Copilot and Microsoft 365 Copilot Chat are now separate from Teams chats" [4]. If your policies were created before this change, open them and check which locations they actually include. Do not assume an old Teams chat policy still covers Copilot.

How it works [4]:

- AI messages are "stored in a hidden folder in the mailbox of the user who runs the AI app".
- Deleted or expired messages move to SubstrateHolds and stay "searchable by eDiscovery tools" until permanently deleted.
- Other Microsoft Copilots and generative AI apps are included only "when they have a collection policy with the setting to capture content". That is a DSPM topic, covered in unit 18.
- When an employee leaves and the account is deleted, the content goes to an inactive mailbox and stays subject to the retention policies that applied before.

The billing note is the part most guides miss. Microsoft states: "You must set up pay-as-you-go billing to create retention policies that include the locations Microsoft Copilot experiences, Enterprise AI apps, and Other AI apps. There's no charge for Microsoft 365 Copilot interactions" [6]. So the billing setup is a prerequisite even when the Copilot part is free. The meter counts each non-Microsoft 365 prompt and response under a retention policy; the billing page lists no price, so check Azure pricing first, as of December 2026 [9].

A design question for legal: how long should prompts and responses live? They can contain pasted sensitive data, and they are discoverable. Write the chosen period and its reason down. DLP for Copilot (unit 5) stops sensitive content from being used; retention decides how long the conversation record exists.

## Timing: why "delete after one day" takes two weeks

Retention is not instant, and the delays are documented.

**New policies.** "Allow up to seven days for the retention settings to be applied to content" [2]. Plan rollouts with this in mind.

**Teams and AI messages.** When messages expire, they move to SubstrateHolds. The Exchange timer job "typically takes 1-7 days to run". Messages stay in SubstrateHolds "for at least 1 day", then the next run deletes them [3][4]. Microsoft's own example: a policy that deletes after one day "could take 16 days before the message is permanently deleted" [3]. Messages a user deletes themselves do not enter SubstrateHolds for 21 days [3].

**What users see is not the compliance truth.** Microsoft is explicit: "Messages visible in the Teams app are not an accurate reflection of whether they're retained or permanently deleted for compliance requirements" [3]. The same applies to AI apps, where caching can show deleted messages "for a short period of time" [4]. Verify with eDiscovery, not with the client.

**One more Teams effect.** When a message expires under a delete policy, it is removed from the Teams client "for all users in the conversation", even if other participants have longer retention or none [3]. External partners in a chat will see messages disappear according to your policy.

**Holds stop deletion.** Another retention policy for the same location, Litigation Hold, delay hold or an eDiscovery hold suspends permanent deletion [3][4].

## Static or adaptive scopes

A static scope applies a policy to all instances of a location or to included and excluded instances you pick by name [2]. An adaptive scope "uses a query that you specify", and its membership is dynamic because the query runs daily against the attributes you choose [2].

Adaptive scopes come in three types [5]:

| Scope type | Example attributes | Typical use |
|---|---|---|
| Users | Department, country or region, Exchange custom attributes 1 to 15 | Mailboxes, OneDrive, Teams chats and Copilot by department |
| SharePoint sites | Site URL, site name, site template, RefinableString00 to 99 | Sites by template or by a custom property set at provisioning |
| Microsoft 365 Groups | Name, display name, description, alias, custom attributes | Team mailboxes and sites by naming convention |

Microsoft lists the advantages: "No limits on the number of items per policy", targeting by attributes such as geography "without the administrative overhead of creating and maintaining groups", and resilience "against business changes that might not be reliably reflected in group membership" [5]. A single policy can also include Teams and Viva Engage locations, and adaptive scopes support Entra administrative units [5].

Limits to plan for [5]:

- Queries run once a day, and "it can take up to five days for the queries to fully populate". Create the scope first, wait, then add it to a policy.
- Up to 10 attributes per group, 10 groups, 100 attributes per scope, 10,000 characters for an advanced query.
- The advanced builder uses OPATH for users and groups and KQL for sites. Test user queries with `Get-Recipient -Filter` before you trust them.
- To skip inactive mailboxes, add `(IsInactiveMailbox -eq "False")` to the query.
- Adaptive scopes do not support Preservation Lock, and the Skype for Business and Exchange public folder locations do not support adaptive scopes [2].
- "Users who don't have a valid license for adaptive scopes don't have the policy settings applied to them" [5]. That is a silent gap, so check licenses before scoping.

The video gives a good rule: use static scopes when the target is simple and stable, adaptive when the target should change as people and sites change. One caution the video does not mention: adaptive scopes need E5-level licensing, as of December 2026 [7]. Your attribute quality decides your retention quality. If the Department field in Entra ID is empty for 20 percent of users, those users fall out of the department policy. Fix the HR-to-Entra data flow before you depend on it.

## Preservation Lock and releasing policies

Preservation Lock "locks a retention policy or retention label policy so that no one, including an administrator, can turn off the policy, delete the policy, or make it less restrictive" [2]. You apply it after the policy exists. Use it only where a regulation requires immutable retention, because you cannot undo it. Lock a static policy, since adaptive scopes cannot be locked [2].

The opposite case is releasing a policy. For SharePoint and OneDrive, content stays retained for 30 days "to prevent inadvertent data loss". During this grace period, the timer job that cleans the Preservation Hold library is suspended for those files, and re-enabling the policy within 30 days resumes it "without any permanent data loss" [2]. There is one exception: if you edit a policy to exclude sites or accounts, the timer job deletes their files in the Preservation Hold library "without the 30-day delay" [2]. Treat exclusions as a destructive change and route them through change control.

## Mailbox archiving, inactive mailboxes and PST import

These features are part of DLM and fill the gaps between policies [1][6]:

- **Archive mailboxes.** Enable archiving and auto-expanding archiving for mailboxes that need more than 100 GB [6]. Archive size depends on the license: 50 GB with Exchange Online Plan 1, up to 1.5 TB with E3, Business Premium or Exchange Online Archiving, up to 3 TB with E5-level plans, as of December 2026 [7].
- **Inactive mailboxes.** When a user leaves and the mailbox is under a retention policy or hold, the mailbox becomes inactive instead of disappearing. Microsoft states that "Inactive mailboxes do not require a usage license" [7]. That makes a retention policy on all mailboxes the cheapest leaver process you have.
- **PST import.** Bring old PST files into mailboxes so retention and eDiscovery reach them, by network upload or drive shipping [6]. A PST on a file share is outside every Purview control.
- **MRM.** Use legacy retention tags only if you need folder-level move or delete settings that Purview policies cannot do [1][6].

## Priority cleanup

Priority cleanup addresses a security case: sensitive information sent to the wrong mailboxes, such as a spilled salary list, where holds would normally prevent deletion. It uses retention labels to expedite permanent deletion "even if they have existing holds for retention or eDiscovery" [1]. It needs the **Priority Cleanup Admin** role, which is "not included by default" in the Compliance Administrator role group [6], and E5-level licensing [7]. Because it bypasses holds, involve legal before every use and keep the approval record.

## Roles: who may change retention

Retention settings decide what is deleted across the whole tenant. Treat them like a privileged control [6]:

| Role or role group | Use it for |
|---|---|
| Compliance Administrator | Recommended default for the team that creates retention policies and labels |
| Retention Management (in a custom role group) | A narrower role for retention admins only |
| View-Only Retention Management | Auditors and reviewers |
| Priority Cleanup Admin | Only the few people who may bypass holds |
| Mail Recipients (Exchange) | Archiving, inactive mailboxes, PST import; part of Recipient Management and Organization Management |

Microsoft's own advice applies: use roles with the fewest permissions and keep Global Administrator use to a minimum [6]. Check the Purview audit log for changes to retention policies as part of your monthly review.

## Licensing as of December 2026

Feature-level licensing from the Purview service description [7]:

| Feature | E3 / Business Premium | E5-level (Microsoft 365 E5, Purview Suite, E5 Information Protection and Governance) |
|---|---|---|
| Org-wide or include/exclude retention policies | Yes | Yes |
| Teams retention (chats, channels) | Yes (also Business Basic and Standard) | Yes |
| Manual retention labels | Yes | Yes |
| Adaptive scopes | No | Yes |
| Auto-apply retention labels | No | Yes |
| Auto-apply with trainable classifiers | No | Yes (Office 365 E5 not listed) |
| Advanced label settings (event-based, records, disposition) | No | Yes |
| Priority cleanup | No | Yes |
| Archive size | 1.5 TB | 3 TB |

The service description also says that for Teams retention, the retention or deletion period "must be more than 30 days" for some plans; the page marks those plans by underlining [7]. Check which ones apply to you before you design a short Teams policy. Shared or resource mailboxes need a license for features that require E5-level plans [7]. Copilot and AI locations additionally need pay-as-you-go billing [6].

## Worked example: a retention baseline for a 1,500-user manufacturer

The scenario is illustrative. A manufacturer with 1,500 users on Microsoft 365 E5 for office staff and E3 for 400 plant workers wants to reduce its data footprint before rolling out Copilot. Legal sets three periods: commercial correspondence 6 years, HR files 10 years after the end of employment (handled in unit 9 as records), and chat 2 years.

**Step 1: inventory.** The team lists workloads and owners: mailboxes, 900 SharePoint sites, OneDrive, Teams, Copilot. It checks old policies and finds one called "Teams 1 year" created in 2024 that still targets "Teams chats and Copilot interactions". It opens the policy to confirm which locations now apply [4].

**Step 2: baseline policies.** Each one is created in the Microsoft Purview portal under **Solutions > Data Lifecycle Management > Policies > Retention policies > New retention policy**: name, admin units, static or adaptive scope, locations, then the retain and delete settings.

| Policy | Locations | Setting | Scope |
|---|---|---|---|
| Mail baseline | Exchange mailboxes | Retain 6 years, then delete | Static, all |
| Files baseline | SharePoint sites, Group sites, OneDrive | Retain 6 years from last modification, then delete | Static, all |
| Chat | Teams chats, Teams channel messages | Retain 2 years, then delete | Static, all |
| AI interactions | Microsoft Copilot experiences | Retain 1 year, then delete | Static, all, after pay-as-you-go setup |
| Sales region policy | Exchange mailboxes | Retain 10 years | Adaptive: Department = Sales and Country = DE, E5 users only |

**Step 3: exceptions with labels.** Two published labels, "Contract draft (2 years)" and "Signed contract (10 years)", go to the legal and sales sites. Thanks to the principles, the longer label period wins over the 6-year baseline [2].

**Step 4: validation.** The team waits a week before testing, as Microsoft advises [2]. It checks Preservation Hold library growth on the five largest sites and watches Recoverable Items quotas on 20 executive mailboxes [8].

**Step 5: the license check.** The adaptive sales policy only applies to licensed users [5]. Plant workers on E3 stay under the static baselines, which is intended.

**Result.** Old chats are deleted without user action, leavers' mailboxes become inactive without licenses [7], and auditors get one table that maps each legal requirement to a policy.

## Rollout checklist

- [ ] Retention owner named, with legal sign-off on every period.
- [ ] Old policies reviewed, especially any that targeted "Teams chats and Copilot interactions" [4].
- [ ] Baseline policies for mail, files (including Group sites and OneDrive) and Teams messages [3].
- [ ] Copilot and AI location decided, pay-as-you-go billing set up if needed [6].
- [ ] Adaptive scopes created at least five days before use, queries tested [5].
- [ ] License check for adaptive scopes and shared mailboxes [5][7].
- [ ] Labels only for documented exceptions; records left to unit 9.
- [ ] Least privilege roles assigned; Priority Cleanup Admin restricted [6].
- [ ] Preservation Lock only where a regulation requires it; exclusions treated as destructive changes [2].

## Common mistakes

**A Teams policy that misses Teams files.** Teams message locations do not include files and email. Add Group mailboxes and sites and OneDrive [3].

**Trusting what the client shows.** Teams and Copilot can still show or already hide messages that are retained or deleted. Use eDiscovery to check [3][4].

**Assuming retention is a backup.** Retention keeps copies for compliance; it is not built for fast restore of a site after ransomware. See unit 7 for recovery tools.

**Keeping everything forever "to be safe".** The video names the cost: old data confuses users, enlarges eDiscovery and increases what an attacker can take. Microsoft calls deletion a way to reduce your attack surface [1].

**Adaptive scopes on bad data.** Empty or wrong Entra attributes mean silent gaps [5].

**Locking too early.** Preservation Lock cannot be reverted [2].

## Limits to know (as of December 2026)

- Recoverable Items: 30 GB hard limit, 100 GB on hold, 105 GB with an archive on hold [8].
- Adaptive scopes: no Preservation Lock, no Skype for Business or public folders [2].
- Not retained in Teams: code snippets, mobile voice memos, thumbnails, announcement images, others' reactions [3].

## FAQ

### What is Microsoft Purview data lifecycle management?

It is the Purview solution that keeps the content you need and deletes the rest. Its main tools are retention policies, retention labels, mailbox archiving, inactive mailboxes and PST import [1].

### What is the difference between data lifecycle management and records management?

DLM manages retention and deletion for content in general. Records management adds item-level controls for high-value content, such as declaring records, event-based retention and disposition review. Microsoft directs business, legal and regulatory records to records management [1][6].

### How do I set a retention policy for Teams chats?

Create a retention policy in the Microsoft Purview portal under Data Lifecycle Management and select the Teams chats location, and Teams channel messages if needed. Add Group mailboxes and sites and OneDrive to cover files and recordings [3].

### Are Copilot prompts and responses covered by my Teams retention policy?

Not automatically anymore. Retention for Microsoft 365 Copilot and Copilot Chat is now separate from Teams chats. Use the Microsoft Copilot experiences location, which requires pay-as-you-go billing to be set up [4][6].

### Why is a deleted Teams message still found in eDiscovery?

Because the message moves to the hidden SubstrateHolds folder first. A timer job deletes it after at least one day, and the job runs every 1 to 7 days, so the full process can take more than two weeks [3].

### Do retention policies need Microsoft 365 E5?

No. Org-wide and include/exclude retention policies and Teams retention work with E3 and Business Premium. Adaptive scopes, auto-apply labels, advanced label settings and priority cleanup need E5-level licenses, as of December 2026 [7].

### What happens to a mailbox when an employee leaves?

If the mailbox is under a retention policy or hold when the account is deleted, it becomes an inactive mailbox. Inactive mailboxes do not need a license [7], and AI interactions stored there stay under the earlier retention settings [4].

## Conclusion and next steps

Data lifecycle management is where compliance and security meet. Retention keeps what law and business require; deletion shrinks the data an attacker, a misused agent or Copilot can reach. The mechanics are simple once you know where copies go: the Preservation Hold library, Recoverable Items and SubstrateHolds. The hard parts are design discipline, realistic timing, the separate Copilot and AI locations and the license line between E3 and E5.

Start this week:

1. Export a list of all existing retention policies and their locations.
2. Check every policy that once targeted "Teams chats and Copilot interactions".
3. Write down the legal period for mail, files, chat and AI interactions.
4. Decide where adaptive scopes are worth the license and the data cleanup.

Continue with [unit 9 on records management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-records-management/), which turns the labels from this unit into declared records with disposition review. If you came here after an incident, read [unit 7 on automation that deletes data](https://www.m365.fm/learn/course/data-security-compliance-professional/ai-automation-data-loss-incident/) for the recovery side. Retention for Copilot connects directly with [unit 5 on DLP for Microsoft 365 Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/) and [unit 18 on data security for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dspm-for-ai/), and holds and searches continue in [unit 10 on eDiscovery](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-ediscovery/). Glossary entries on m365.fm: [retention policies](https://www.m365.fm/entity/retention-policies/), [retention labels](https://www.m365.fm/entity/retention-labels/), [adaptive scopes](https://www.m365.fm/entity/adaptive-scopes/) and [Preservation Hold library](https://www.m365.fm/entity/preservation-hold-library/). The full course is on the [Data Security and Compliance Professional course page](https://www.m365.fm/learn/course/data-security-compliance-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened on December 4, 2026 in this session. (S) = opened today. Dates are the "last updated" dates shown on the pages.

1. Learn about data lifecycle management (page footer September 26, 2025; metadata updated June 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/data-lifecycle-management (S)
2. Learn about retention policies and retention labels (last updated July 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/retention (S)
3. Learn about retention for Microsoft Teams (last updated June 3, 2026). Microsoft Learn. https://learn.microsoft.com/purview/retention-policies-teams (S)
4. Learn about retention for Copilot and AI apps (page footer September 26, 2025; metadata updated June 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/retention-policies-copilot (S)
5. Adaptive scopes (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/purview-adaptive-scopes (S)
6. Get started with data lifecycle management (last updated February 27, 2026). Microsoft Learn. https://learn.microsoft.com/purview/get-started-with-data-lifecycle-management (S)
7. Microsoft Purview service description, Data Lifecycle Management and Records Management section (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
8. Recoverable Items folder in Exchange Online (last updated September 25, 2026). Microsoft Learn. https://learn.microsoft.com/exchange/security-and-compliance/recoverable-items-folder/recoverable-items-folder (S)
9. Learn about Microsoft Purview billing models (metadata updated October 30, 2026). Microsoft Learn (Purview), read on December 4, 2026 from the source file in the third-party mirror github.com/merill/purview-docs-mirror because the Learn fetch limit was reached. https://learn.microsoft.com/en-us/purview/purview-billing-models (S)

# Editorial notes

- Written without a pre-written source article, from Microsoft Learn research, the German transcript of the unit video (FzBhJ4Y3BrM; no English summary exists in data/video_seo) and the reviewed governance big article for cross-checks.
- Video check: the video ("Microsoft Purview Data Lifecycle Management Explained", 18:34) is conceptually accurate (three choices, policy versus label, static versus adaptive, conflict rules). It does not say that adaptive scopes need E5-level licensing; the article adds that [7].
- To verify before publishing: which plans carry the "more than 30 days" Teams retention restriction (underlining lost in the fetched text of [7]); current pay-as-you-go meter for the AI app locations [6]; the date when Copilot retention was separated from Teams chats ([4] gives none).
- Overlap control: the policy versus label table and conflict principles are only summarized and linked to the M365 Administration Professional article; records, event-based retention and disposition review are left to unit 9.
- The WebFetch budget ran out several times during research; Microsoft 365 Backup and SharePoint recycle bin pages were not opened for this unit and are not cited.

## Review log

### Round 1: draft 2026-12-04

- Opened today: [1] to [8].
- Word count (`wc -w`, H1 to end of conclusion): 4585.
- Internal links: course page (3x), unit 7 (previous, 2x), unit 9 (next, 2x), units 5, 10, 18; M365 Administration Professional article (2x); entities retention-policies, retention-labels, adaptive-scopes, preservation-hold-library, mirko-peters (all present in data/entities.json).
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Service description [7] reopened (updated November 18, 2026): the Teams note "must be more than 30 days for the plans that are underlined" covers Microsoft 365 E5/G5/A5/E3/G3/A3/F3/F1, Business Basic, Standard and Premium, Office 365 E5/G5/A5/E3/G3/A3/F3/E1/G1 and the Purview Suite FLW add-ons; the underlining is lost in fetched text, so which plans carry the 30-day rule stays open. Text unchanged.
- Pay-as-you-go: the billing models page (new source [9], read via the third-party mirror github.com/merill/purview-docs-mirror) names the meter (non-Microsoft 365 Copilot or AI app interactions under a retention policy) but no price. Sentence updated.
- Copilot retention page [4] rechecked via the mirror: location lists and timing confirmed; it says retention for Copilot is "now separate" but gives no date. Kept without a date.
- Word count: 4,596.

### Round B: critic/SEO/expert 2026-12-04

- Short answer covers the definition and toolset before the first H2; FAQ 7, course page 2x, prev unit 7 and next unit 9 links correct. Meta title 60, description 151 characters.
- The practical intent lacked the admin path: added the Purview portal path and wizard order for a new retention policy to the worked example. To stay under the cap, removed a sentence repeating the short answer and an editorial "last updated" bullet from the limits list.
- Overlap with unit 7 ("retention is not a backup") is one line each with a cross-link; kept.
- Word count: 4,588.
