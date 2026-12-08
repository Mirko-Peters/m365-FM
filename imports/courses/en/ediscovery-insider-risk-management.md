# SEO metadata

| Field | Value |
|---|---|
| Meta title | Purview eDiscovery and Insider Risk: Admin Guide 2026 (52 characters) |
| Meta description | Run Purview eDiscovery cases, legal holds and Copilot searches, and set up insider risk management with privacy in mind. Steps, roles and licensing. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/ediscovery-insider-risk-management/` |
| Main keyword | Purview eDiscovery and insider risk management |
| Search intent | Practical and informational: "How do I set up eDiscovery cases and legal holds in the new Purview experience, how do I find Copilot data for a legal matter, and how do I start insider risk management without breaking privacy rules?" Audience: Microsoft 365 admins, compliance admins, legal and HR partners who work with IT |
| Secondary keywords | Purview eDiscovery legal hold, eDiscovery hold policy, new eDiscovery experience, eDiscovery standard vs premium, search Copilot prompts eDiscovery, Copilot activity item class, insider risk management policy templates, Risky AI usage policy, Risky Agents policy, insider risk pseudonymization, insider risk licensing |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,546 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Purview eDiscovery legal hold insider risk management admin guide" and "Microsoft Purview eDiscovery and insider risk management guide 2026". Microsoft Learn dominates with single-topic pages (eDiscovery overview, hold creation, policy templates). Third-party results treat the two solutions separately.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| alwaysbeyond.com "Microsoft Purview eDiscovery: A Guide for IT Admins" (May 18, 2026) | 1,700 | clear tier comparison, seven-step case workflow, FAQ on holds versus retention | no Copilot data, no insider risk, new experience only mentioned in passing; closes with a services pitch |
| kloudvin.com "Deploying Microsoft Purview Insider Risk Management" (June 4, 2026) | 4,000 to 4,500 | deep on indicators, pseudonymization, forensic evidence, escalation to eDiscovery | no Risky AI usage or Risky Agents templates; many unsourced numbers; script names inconsistent |
| learn.microsoft.com eDiscovery, hold and template pages | varies | authoritative, current | spread over many pages; no end-to-end admin path that joins legal hold, Copilot data and insider risk |

**Gaps this article fills:** No ranking page explains, in one place, what changed in the new eDiscovery experience, how holds interact with Teams and Copilot data, which license unlocks premium search for Copilot interactions, and how to start insider risk management with the AI templates and privacy controls that works councils ask about. This article does that with Microsoft Learn sources checked on December 4, 2026. Retention labels and records are left to unit 14, backup to unit 16.

---

# Purview eDiscovery and Insider Risk Management: Cases, Holds, Copilot Data and Risky AI Usage

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft Purview eDiscovery finds, preserves and exports content for a legal matter. In the new experience you work inside a case: add data sources, create a hold policy, search, review and export [1][2]. Copilot prompts and responses sit in the user's mailbox, so the same case reaches them with the item class **Copilot activity** [3]. Insider risk management is a separate solution that scores risky behavior, including risky AI use, with user names pseudonymized by default and all indicators off until you turn them on [6][7].

> **Key takeaways**
> - Cases are now "the primary component of the eDiscovery workflow". Content Search lives in a system-generated case, statistics replace collections, and advanced indexing runs automatically [1].
> - A new hold can take up to 24 hours to take effect. Adding a Microsoft 365 group does not hold members who join later [2].
> - Search, hold and export of Copilot interactions work with Microsoft 365 E3. Premium search for Copilot interactions needs Microsoft 365 E5 or a Purview Suite license together with Copilot, as of December 2026 [5].
> - Deleting Copilot data needs the Search And Purge role and removes at most 10 items per mailbox at a time. Deleting a conversation does not delete the related Copilot memory [3].
> - Insider risk management is licensed through Microsoft 365 E5, the Purview Suite or the E5 Insider Risk Management add-on. E3 and Business Premium are not listed [5].
> - The Risky AI usage template needs a browser extension on user devices. The Risky Agents template (preview) is applied by default for all organizations [7].

> **About this unit:** This is unit 15 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers eDiscovery and insider risk management in Microsoft Purview. The previous unit covers [Compliance Manager and records management](https://www.m365.fm/learn/course/m365-administration-professional/compliance-manager-records-management/). The next unit covers [Microsoft 365 backup and ransomware recovery](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-backup-ransomware/).

## Two questions, two solutions

eDiscovery and insider risk management are both in the Microsoft Purview portal. They answer different questions, and they are run by different people.

| | eDiscovery | Insider risk management |
|---|---|---|
| Question | "Can we find and preserve everything about this matter?" | "Is someone inside misusing data right now?" |
| Trigger | A lawsuit, a regulator, an internal investigation, a data subject request | Signals: downloads, sharing, DLP alerts, departures, risky AI prompts |
| Output | A case with holds, searches, review sets and exports | Alerts and cases with a risk score per user |
| Typical owner | Legal, with a named eDiscovery manager in IT | Security or compliance, with HR and legal involved |
| Privacy model | Access controlled by case membership | Pseudonymized users, separated admin and investigator roles |

The first video in this unit, "Microsoft Purview eDiscovery: The Ultimate Beginner's Guide", walks through a case from data sources to legal hold, search, review set and export. The workflow in the video is still correct. Some screens and terms changed when Microsoft moved to the new eDiscovery experience, covered below. The second video, "Microsoft Purview Insider Risk Management: The Ultimate Guide", introduces policies, indicators and alerts. Compare its template list with the current list in this article, because Microsoft added AI-related templates.

## What changed in the new eDiscovery experience

If you learned eDiscovery in the old compliance portal, several terms moved. Microsoft retired all classic eDiscovery experiences, including classic Content Search, classic eDiscovery (Standard) and classic eDiscovery (Premium), on August 31, 2025 [9]. Microsoft Learn lists the main changes [1]:

| Before | Now (as of December 2026) |
|---|---|
| Custodians were the center of the workflow | "Cases are the primary component of the eDiscovery workflow" |
| Content Search was a separate tool | Content Search "is now included in a system generated eDiscovery case by default" for the eDiscovery Manager and Administrator role groups |
| Collections | "Statistics in searches replace collections" |
| Advanced indexing as a manual step | Runs automatically during searches scoped for statistics and when you add results to a review set or export |
| Jobs | Now called "processes" |

Two consequences matter for admins. First, everyone in the eDiscovery Manager role group can reach Content Search in the system-generated case. Limit membership in that case through **Case settings** if not every manager should see it [1]. Second, searches are not frozen. Microsoft says searches "aren't immutable in eDiscovery, even after the results are added to a review set" [1]. Document the query you used at each step, so you can explain later what was collected and why.

### Standard versus premium features

The workflow is the same in both tiers. Premium adds analysis on top [1].

| Standard | Premium adds |
|---|---|
| Search, keyword queries, statistics and samples | Review sets |
| Holds | Tagging and analytics |
| Export | Conversation threading |
| Case management and role-based permissions | OCR and decryption |
| Search and delete | Review set filtering and the Process report |
| Graph API with delegated authentication | Graph API with app-only authentication |

Premium features require Office 365 E5, Microsoft 365 E5 or a related E5 add-on [1]. The Purview service description adds an important rule: when premium features are used, "both the user whose data is being analyzed and the administrator performing the analysis must have the appropriate license or add-on" [5]. Licensing one compliance officer is not enough.

## Roles first: who may do what

eDiscovery gives access to everyone's mail, chats and files. Treat the role groups like a privileged admin role.

- **eDiscovery Manager.** Creates cases, searches and holds. Members see Content Search by default [1][3].
- **eDiscovery Administrator.** Same rights as a manager plus access to all cases. Keep this group very small.
- **Reviewer.** Reads review sets. Guest access with this role is in preview [1].
- **Search And Purge.** Needed to delete content found in a search, including Copilot data. Data Investigator and Organization Management have it by default [3].

A practical rule for most organizations: two named eDiscovery managers in IT, one administrator from legal, reviewers only per case. Review the membership every quarter, just like Global Administrator assignments.

## A legal hold in the Purview portal, step by step

A hold preserves content so that nobody can delete it for good while the matter is open. Here is the current path from Microsoft Learn [2]:

1. Sign in to the Microsoft Purview portal with an account that has eDiscovery permissions.
2. Open the **eDiscovery** solution card, then **Cases**, and open or create the case.
3. Select the **Hold policies** tab and then **Create policy**.
4. Enter a policy name. It "must be unique in your organization". Add a description that names the matter, not the people.
5. Select **Create**. In **Manage data sources**, add at least one data source and select **Save**.
6. On the **Hold policy** tab, add conditions with the condition builder or paste a KeyQL query. Leave the query empty to hold everything in the selected locations.
7. Select **Apply hold**, then check the **Details** tab for status.

Plan for the delay. Microsoft says "it might take up to 24 hours for the hold to take effect" [2]. If someone is about to leave or delete data, place the hold before anyone is told about the matter.

### What a hold actually covers

The locations are mailboxes, SharePoint sites, OneDrive accounts, and Teams, Microsoft 365 groups and Viva Engage groups through their mailboxes and sites [2]. The details decide whether your hold is complete:

| Content | Where it lives | What you must hold [2] |
|---|---|---|
| Teams channel messages | Group mailbox of the team | The team's group mailbox |
| Files shared in a channel | The team's SharePoint site | The team site |
| 1:1 and group chats | Participants' mailboxes | Each participant's mailbox |
| Files shared in a chat | The sharer's OneDrive | Each relevant OneDrive |
| Meeting and call summaries, private channel data | Mailboxes | The relevant mailboxes |
| Copilot prompts and responses | The user's mailbox [3] | The user's mailbox |

Watch these limits and traps [2]:

- Group membership is a snapshot. "Members added to the group later are not automatically placed on hold."
- Holding a group does not hold its members' own mailboxes and OneDrive accounts.
- Distribution list expansion is limited to 100 members.
- A SharePoint site must have a title to be held. If you pick a subsite, the hold goes on the parent site.
- The SharePoint recycle bin is not indexed, so you cannot search it.

### Query-based holds

A hold with conditions first preserves everything in the locations. The system then clears content that does not match the query "every seven to 14 days" [2]. It does not clear anything when "you apply more than five holds of any type to a content location" [2]. Partially indexed and unindexed items are always kept. For encrypted or partially indexed items, use only the Date, Participants and Type conditions [2].

Query-based holds save storage, but they are harder to defend. If legal is unsure about the scope, hold the whole location and filter later in the search.

### Holds and SharePoint storage

Held content is kept even when users delete or edit it. On SharePoint sites, the Preservation Hold library keeps those copies, and a timer job removes deleted documents that do not match a query-based hold [2]. Holds also override library version limits. Versions under a retention policy or an eDiscovery hold are not trimmed until the hold is released [8]. Expect site storage to grow while a hold is active, and release holds when legal closes the matter. Our blog explains [why the Preservation Hold library fills up storage](https://www.m365.fm/community/u/mirko-p/blog/preservation-hold-library-sharepoint/) and [what site owners should know about eDiscovery holds](https://www.m365.fm/community/u/mirko-p/blog/ediscovery-hold-sharepoint-site/).

## Search, review and export

After the hold, search. A good search is narrow and documented.

1. **Start with statistics.** Run the search scoped for statistics to see hit counts per location before you collect anything [1].
2. **Add conditions.** Date range, participants, keywords, item type. Use KeyQL for long queries.
3. **Look at samples.** Check a sample of hits. If most are noise, refine the query before you move on.
4. **Premium: add to a review set.** Tag items as relevant, privileged or not relevant. Use conversation threading for Teams chats and OCR for scanned files [1].
5. **Export.** Export from the search (standard) or from the review set (premium). Exports now use one structure for both tiers [1].

Write down each query, the date you ran it and the result count. Because searches can change after you collect results, this log is your evidence of what you did [1]. For more background on Teams exports and indexing, see [eDiscovery Premium indexing and Teams conversation exports](https://www.m365.fm/community/u/mirko-p/blog/ediscovery-premium-indexing-and-teams-conversation-exports-purview/).

## Copilot data in eDiscovery

Copilot changes what a legal matter can contain. Prompts can reveal what an employee asked about a customer, a deal or a colleague. Responses show what the employee was told.

### Where it is stored

"All user prompts and responses from AI applications are stored in a user's mailbox" [3]. Each interaction is an item in the user's Exchange Online mailbox, with the user and the Copilot app as the two participants [3]. That is why a mailbox hold also preserves Copilot data.

### How to find it

In a search on the user's mailbox, add the **Item class** condition and select **Copilot activity**. Microsoft says this "includes all Copilot and other AI application data" [3]. The Purview page for Copilot describes the same filter as **Add condition** > **Type** > **Contains any of** > **Copilot activity** [4]. Narrow with a date range or keywords [3].

Item classes differ by app, for example `IPM.SkypeTeams.Message.Copilot.BizChat` for Microsoft 365 Copilot Chat and `IPM.SkypeTeams.Message.Copilot.Teams` for Copilot in Teams [3]. Copilot memories are stored as `IPM.Contact` items and show up as contacts [3].

### Licensing for Copilot searches (as of December 2026)

The Purview service description splits Copilot eDiscovery into two levels [5]:

| Capability | Microsoft 365 E3 + Copilot | Microsoft 365 E5 + Copilot | Purview Suite or E5 eDiscovery and Audit + Copilot |
|---|---|---|---|
| Content search, legal hold, export of Copilot interactions | Included | Included | Included |
| Premium search for Copilot interactions | Not included | Included | Included |
| eDiscovery premium | Not included | Included | Included |

The Purview Suite and the E5 eDiscovery and Audit add-on require Microsoft 365 E3 as a base [5]. Check the service description again before you buy, because this table has changed more than once.

### Deleting Copilot data

Sometimes legal or a data protection officer asks you to delete Copilot interactions, for example after a user pasted personal data into a prompt. The process has sharp edges [3]:

- You need the **Search And Purge** role.
- Holds and retention policies on the mailbox must be removed first, or the data is kept. Record each one so you can reapply it.
- You can remove "up to 10 items per mailbox at one time", using a Graph `purgeData` call on the search.
- Deleted items move to the hidden SubstrateHolds folder for at least one day and are then deleted, "typically between 1-7 days".
- "Deleting a conversation or message from Microsoft Purview or eDiscovery doesn't delete the associated Copilot memory." Inferred memories can be deleted separately with Microsoft Graph.
- The user is not notified.

### Retention for Copilot data

eDiscovery finds data. Retention decides how long it exists. Use a retention policy with the **Microsoft Copilot Experiences** location to keep or delete prompts and responses [4]. Prompts and responses are also captured in the unified audit log [4]. Retention design is covered in unit 14 on [Compliance Manager and records management](https://www.m365.fm/learn/course/m365-administration-professional/compliance-manager-records-management/).

## Insider risk management: privacy by design

Insider risk management watches user activity. That makes it powerful and sensitive. Microsoft built it with privacy controls that you should keep, not switch off [6].

| Control | Default | What it means |
|---|---|---|
| Pseudonymization | On for analysts and investigators | "John Smith is pseudonymized into a nonpersonal identifier such as ANON2340" |
| Global Administrator access | None | "By default, global administrators don't have access to insider risk management and communication compliance features" |
| Indicators | Off | Admins "must explicitly select and opt in to one or more indicators in settings before a policy can detect those activities" |
| Role separation | By role group | Insider risk admins configure policies but "can't access or investigate alerts or cases"; investigators investigate but "can't configure policies" |
| Audit | On | Audit logs "record all admin actions" |

This is the material your works council, HR and data protection officer will ask about. Bring the table to the first meeting. Agree on which indicators you turn on, who can de-pseudonymize a user and when, and how long alerts are kept. In many organizations, especially in Europe, you need this agreement before the first policy goes live.

### Licensing (as of December 2026)

The Purview service description lists insider risk management for Microsoft 365 E5, A5 and G5, the Microsoft Purview Suite variants, and the Microsoft 365 E5 Insider Risk Management add-on [5]. Microsoft 365 E3 and Business Premium are not listed. Forensic evidence is "an opt-in, capacity add-on feature" sold in units of 100 GB per month [5].

## Insider risk policy templates (as of December 2026)

You build insider risk policies from templates. The current list from Microsoft Learn [7]:

| Template | Status | Key prerequisite |
|---|---|---|
| Data theft by departing users | GA | Optional HR connector for termination and resignation dates |
| Data leaks | GA | DLP policy with high severity alerts, or custom triggering indicators |
| Data leaks by priority users | GA | As above, plus priority user groups |
| Data leaks by risky users | GA | HR connector for disgruntlement indicators and/or Communication Compliance integration |
| Risky AI usage | GA | Insider risk extension (Edge) or Purview extension (Chrome) on devices; at least one browsing indicator |
| Risky Agents | Preview | Copilot Studio or Microsoft Foundry agents; applied by default |
| Risky browser usage | Preview | Browser signal detection |
| Security policy violations (four variants) | GA | Microsoft Defender for Endpoint subscription and integration |
| Patient data misuse | Preview | Healthcare access indicators and a healthcare or Epic connector |

### Risky AI usage

This is the template most admins add when Copilot arrives. It detects "user browsing activities to generative AI websites, user prompts and AI responses containing sensitive information in Microsoft 365 Copilot, Microsoft Copilot, and agents" [7]. The Purview page for Copilot adds that it detects "prompt injection attacks and accessing protected materials" [4]. Its detections also feed the user risk score in Adaptive Protection [7].

Two facts decide whether it works. You must deploy the Microsoft Insider risk extension for Edge or the Microsoft Purview extension for Chrome, and you must select at least one browsing indicator [7]. You can create the policy in one click from DSPM for AI with the recommendation **Detect risky interactions in AI apps** [7].

### Risky Agents (preview)

This template looks at agents, not people. It covers agents on Copilot Studio and Microsoft Foundry and detects "risky prompts, agents generating sensitive responses, agents accessing sensitive or priority SharePoint files, agents accessing risky websites, and agents sharing SharePoint files with people outside of the organization" [7]. It also tracks activity above an agent's baseline. Microsoft states the template "is applied by default for all organizations" [7]. Check whether it is running in your tenant and who reads its alerts. Agent governance itself is unit 20 of the course.

## Setting up insider risk management in six steps

1. **Assign roles.** Use the narrowest role groups: admins for policy setup, analysts and investigators for alerts and cases. Do not add Global Administrators by habit [6].
2. **Agree on privacy.** Keep pseudonymization on. Write down who may reveal identities and under which conditions [6].
3. **Select indicators.** They are off by default. Turn on only the ones your policies need, for example downloads from OneDrive or sharing with external people [6].
4. **Connect prerequisites.** HR connector for departing users, DLP high severity alerts for data leaks, browser extensions for Risky AI usage [7].
5. **Create one or two policies.** Start with Data theft by departing users and Risky AI usage. Add others when the team can handle the alert volume.
6. **Escalate cleanly.** When an investigation needs evidence for legal, open an eDiscovery case, place a hold on the user's locations and continue there.

For a practical audit of the departing users template, see [auditing insider risk policies for departing user data theft](https://www.m365.fm/community/u/mirko-p/blog/audit-insider-risk-policies-departing-user-data-theft/).

## Worked example: a departing sales manager and a Copilot question

**Situation:** A 600-person company with Microsoft 365 E5 and Copilot. A sales manager resigns and starts at a competitor in four weeks. Two days later, the Data theft by departing users policy raises an alert: large downloads from the CRM export library to a personal device.

1. **Insider risk.** The investigator sees the alert for "ANON4471", with downloads well above the user's baseline. HR confirms the resignation date through the HR connector [7]. The investigator escalates to a case. Legal approves revealing the identity, following the agreed process [6].
2. **eDiscovery case.** The eDiscovery manager opens a case, adds the user's mailbox and OneDrive and the sales team site, and creates a hold policy without a query [2]. The hold takes effect within 24 hours [2].
3. **Copilot search.** Legal wants to know whether the manager asked Copilot to summarize key accounts. The manager adds the Item class condition **Copilot activity** with a date range for the last 30 days [3]. Twelve interactions match. Three ask for "top 20 customers with contract end dates".
4. **Review.** Results go to a review set. Reviewers tag the three interactions and the related downloads as relevant [1].
5. **Export.** Legal receives an export of the tagged items and the query log.
6. **Follow-up.** The company adds Risky AI usage to cover sensitive prompts, deploys the Edge extension to sales devices and reviews which sales sites Copilot can reach [7].

Without the hold in step 2, the user could have deleted the Copilot conversations before leaving. With the hold, they were preserved in the mailbox [3].

## Worked example: a test case before you need one

Run this once, in an afternoon, with a test user:

1. Create a case named "TEST - eDiscovery readiness 2026".
2. Add the test user's mailbox and OneDrive and one small team.
3. Create a hold policy and note the time. Check after 24 hours that it shows as applied [2].
4. Search with the Copilot activity condition. Confirm that the test user's Copilot prompts appear [3].
5. Export ten items and open them. Check that legal can read the format.
6. Release the hold and close the case.

Note every problem you hit: a missing role, a site without a title, a chat that was not in scope. Fix them now, not on the day legal calls.

## Common mistakes

| Mistake | Why it hurts | Better approach |
|---|---|---|
| Too many people in eDiscovery Manager | Everyone in the group can reach Content Search [1] | Two or three named managers; limit case membership |
| Holding a group but not members' mailboxes | Chats and files in personal locations are not preserved [2] | Add each custodian's mailbox and OneDrive |
| Assuming the hold is instant | It can take up to 24 hours [2] | Hold first, notify later |
| Licensing only the investigator for premium | Both data subject and admin need the license [5] | Check licenses of custodians before you rely on premium |
| Deleting Copilot data while a hold is active | The held data is kept, so the deletion has no effect [3] | Remove and record holds first, reapply afterwards |
| Switching off pseudonymization | Loses trust with HR and the works council [6] | Keep it on; define a reveal process |
| Turning on every indicator | Alert flood, privacy concerns [6] | Opt in to the indicators each policy needs |
| Creating Risky AI usage without the browser extension | The policy has no browsing signals [7] | Deploy the Edge or Chrome extension first |

## Limits and licensing (as of December 2026)

- **eDiscovery premium:** Office 365 E5, Microsoft 365 E5 or a related E5 add-on. Both the analyzed user and the admin need the license [1][5].
- **Copilot interactions:** Search, hold and export work with Microsoft 365 E3 plus Copilot. Premium search for Copilot interactions needs E5 plus Copilot, or the Purview Suite or E5 eDiscovery and Audit add-on plus Copilot [5].
- **Insider risk management:** Microsoft 365 E5, A5, G5, Purview Suite or the E5 Insider Risk Management add-on. Forensic evidence is a capacity add-on in 100 GB units per month [5].
- **Holds:** up to 24 hours to take effect; distribution lists expand to at most 100 members; query-based clearing runs every 7 to 14 days and stops when more than five holds apply to a location [2].
- **Copilot deletion:** at most 10 items per mailbox per run; final deletion typically 1 to 7 days later [3].
- **Previews:** Risky Agents, Risky browser usage, Patient data misuse, review set KQL queries, Query Report and guest reviewer access are in preview [1][7].

An honest note on the AI templates: they are young. Risky Agents is still in preview, and Risky AI usage depends on browser extensions that you must deploy and keep current. Treat them as early signals, not as proof.

## FAQ

### How do I place a legal hold in Microsoft Purview eDiscovery?

Open **eDiscovery** > **Cases**, select the case, open **Hold policies** and select **Create policy**. Name it, add data sources, add conditions or leave them empty, and select **Apply hold**. It can take up to 24 hours to take effect [2].

### Are Copilot prompts discoverable in eDiscovery?

Yes. Prompts and responses are stored in the user's mailbox. Search the mailbox with the Item class condition **Copilot activity** [3][4].

### Do I need E5 for eDiscovery?

Not for the basics. Standard eDiscovery (search, holds, export) is included with Microsoft 365 E3. Review sets, analytics and premium search for Copilot interactions need E5 or a premium add-on, as of December 2026 [1][5].

### What replaced Content Search in Purview?

Content Search is now part of eDiscovery. It appears as a system-generated case for members of the eDiscovery Manager and Administrator role groups [1].

### Can a Global Administrator see insider risk alerts?

Not by default. Global Administrators have no access to insider risk management unless they are added to an insider risk role group [6].

### What does the Risky AI usage policy detect?

Risky prompts and responses with sensitive information in Microsoft 365 Copilot, Microsoft Copilot and agents, visits to generative AI websites, and, according to Microsoft, prompt injection attacks and access to protected materials [4][7].

### Is insider risk management included in Business Premium?

No. As of December 2026, the Purview service description lists it for E5, A5, G5, the Purview Suite and the E5 Insider Risk Management add-on only [5].

## Conclusion and next steps

eDiscovery and insider risk management are the two Purview tools you hope never to need in a hurry. Both work best when they are prepared. Keep the eDiscovery roles small, run a test case with a hold and a Copilot search, and write down how your team logs queries. For insider risk, agree on privacy first, opt in to a few indicators and start with the departing users and Risky AI usage templates.

Next steps:

1. Review eDiscovery Manager and Administrator membership this week [1].
2. Run the test case from the worked example above and fix what breaks [2][3].
3. Check custodian licenses before you promise premium features to legal [5].
4. Present the privacy table to HR and the works council, then create your first insider risk policy [6][7].
5. Continue with unit 16 on [Microsoft 365 backup and ransomware recovery](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-backup-ransomware/), because a hold preserves data but does not restore a site.

Related reading on m365.fm: [What is eDiscovery in Microsoft Purview? Cases, holds and export](https://www.m365.fm/community/u/mirko-p/blog/what-is-ediscovery-in-microsoft-purview-cases-holds-export/), [Insider risk management basics with trainable classifiers and retention](https://www.m365.fm/community/u/mirko-p/blog/purview-insider-risk-trainable-classifiers-retention-basics/), and the glossary entries [eDiscovery](https://www.m365.fm/entity/ediscovery/), [eDiscovery review sets](https://www.m365.fm/entity/ediscovery-review-sets/) and [Microsoft Purview Insider Risk Management](https://www.m365.fm/entity/insider-risk-management/). Copilot data protection in depth is unit 18, [Copilot security and permissions](https://www.m365.fm/learn/course/m365-administration-professional/copilot-security-permissions/). The full course is on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Learn about eDiscovery (last updated June 29, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/purview/edisc (S)
2. Create holds in eDiscovery (last updated June 19, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/edisc-hold-create (S)
3. Search for and delete Copilot data in eDiscovery (last updated June 29, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/edisc-search-copilot-data (S)
4. Use Microsoft Purview to manage data security and compliance for Microsoft 365 Copilot and Microsoft 365 Copilot Chat (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
5. Microsoft Purview service description (last updated November 18, 2026). Microsoft Learn (service descriptions). https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
6. Microsoft Purview Insider Risk Management and Communication Compliance privacy guide (last updated August 20, 2025). Microsoft Learn. https://learn.microsoft.com/purview/insider-risk-solution-privacy (S)
7. Insider risk management policy templates (last updated November 21, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/purview/insider-risk-management-policy-templates (S)
8. Overview of version history limits for document libraries and OneDrive (last updated April 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/document-library-version-history-limits (S)
9. Retirement of legacy eDiscovery tools (retirement notice; last updated February 12, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ediscovery-legacy-retirement (S)

Competitor pages read for the competitive analysis (not cited in the article): alwaysbeyond.com "Microsoft Purview eDiscovery: A Guide for IT Admins" (S), kloudvin.com "Deploying Microsoft Purview Insider Risk Management" (S).

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 15 "eDiscovery and insider risk". Videos: E4JnKzsY7xA "Microsoft Purview eDiscovery: The Ultimate Beginner's Guide" (workflow current; screens and terms predate the new experience: collections, jobs, custodian-centric flow), 9hf0Ijh8ENA "Microsoft Purview Insider Risk Management: The Ultimate Guide" (no transcript or summary in repo data; template list not verified against the video, so the article tells viewers to compare with the current list).
- Boundaries: retention policies, labels and records are unit 14; backup and version-based ransomware are unit 16; Copilot DLP and DSPM for AI are unit 18; agent governance is unit 20. This article only links to them.
- Deviation from the big guide `microsoft-365-governance-guide.md` (Unit 15): added hold creation path, Teams coverage, 24-hour delay and query-based hold rules [2]; Copilot item classes, memory deletion caveat and purge limits [3]; licensing table for Copilot eDiscovery and IRM entitlements from the service description [5]; role separation quotes [6]; Risky browser usage and full Security policy violations variants [7]. The guide's "Risky Agents applied by default" and Risky AI usage prerequisites were re-verified [7].
- Template page [7] shows "last updated November 21, 2025" in the footer but metadata `updated_at` 2026-05-05; Risky AI usage is not labeled preview there. Privacy guide [6] footer date August 20, 2025.
- Our recommendation, not from a source: role staffing rule (two managers, one administrator), query log practice, six-step IRM rollout, the test case and both worked examples (illustrative company and numbers).
- Volatile: licensing table [5], preview status of templates [7], new eDiscovery features in preview [1]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 15 section of `microsoft-365-governance-guide.md`, the English video summary of E4JnKzsY7xA and 8 sources opened today (all Microsoft Learn).
- Re-verified: [1], [3], [4], [6], [7], [8]. New: [2], [5].
- Internal links checked in repo data: course page (3x), units 14, 16, 18; blog posts what-is-ediscovery-in-microsoft-purview-cases-holds-export, ediscovery-hold-sharepoint-site, ediscovery-premium-indexing-and-teams-conversation-exports-purview, preservation-hold-library-sharepoint, audit-insider-risk-policies-departing-user-data-theft, purview-insider-risk-trainable-classifiers-retention-basics (all `status: approved`, `publish: true`, author mirko-p); entities ediscovery, ediscovery-review-sets, insider-risk-management, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4,521.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Added the retirement of all classic eDiscovery experiences on August 31, 2025, new source [9].
- Re-checked [1] (standard vs premium table, premium licenses, preview features, quotes), [7] (12 templates; Risky AI usage not labeled preview; Risky Agents, Risky browser usage, Patient data misuse in preview; Risky Agents applied by default) and [5] (eDiscovery standard in E3, premium both-users rule, IRM entitlements). No other corrections needed.

### Round B: critic/SEO/expert 2026-12-04

- Prev/next links, About box, meta lengths (52/150), 7 FAQs and 2 course page links checked.
- Common mistakes: removed the unsupported claim that Copilot deletion "fails silently"; now says held data is kept. Word count: 4,546.
