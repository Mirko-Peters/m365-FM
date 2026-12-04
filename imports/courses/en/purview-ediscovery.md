# SEO metadata

| Field | Value |
|---|---|
| Meta title | Purview eDiscovery Workflow: Case, Hold, Search, Export (55 characters) |
| Meta description | Run a defensible Purview eDiscovery case in the new experience: scope data sources, read statistics, handle partially indexed items, review and export. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/purview-ediscovery/` |
| Main keyword | Purview eDiscovery workflow |
| Search intent | Practical: "How do I run an eDiscovery case end to end in the new Microsoft Purview experience, from case setup and data sources to searches, review sets, export and closing, so that the result holds up when legal or a regulator asks how we collected it?" Audience: compliance, legal operations and security practitioners who run or support investigations |
| Secondary keywords | new eDiscovery experience, eDiscovery case settings, eDiscovery data sources, KeyQL eDiscovery query, eDiscovery search statistics, partially indexed items eDiscovery, add to review set options, eDiscovery review set analytics, eDiscovery export options, eDiscovery limits, close eDiscovery case holds |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,566 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft Purview eDiscovery new experience cases holds search export guide 2026" and "Microsoft Purview eDiscovery how to guide cases holds export". Page one is Microsoft Learn (the eDiscovery overview, "Get started with eDiscovery (Standard)", the workflow page, single pages on search, export and review sets), followed by Microsoft Tech Community posts such as "Getting started with the new Purview eDiscovery (E3)" and university IT guides.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Learn about eDiscovery" (last updated June 29, 2026) | 2,500 | what changed, standard versus premium list | no end-to-end procedure, no limits |
| learn.microsoft.com single pages (create a search, export, add to review set, limits) | 1,500 to 3,500 each | complete options and numbers | spread over a dozen pages; traps such as location-scoped partially indexed items or the 14-day export expiry are easy to miss |
| Tech Community "Getting started with the new Purview eDiscovery (E3)" (2025) | short | quick orientation after the classic retirement | written for the switch, not for running a defensible case |
| University and partner guides | 1,000 to 2,500 | screenshots, local procedures | often still show classic screens and collections |

**Gaps this article fills:** No ranking page walks a practitioner through one case in the new experience with the decisions that make it defensible: who is a case member, how to scope data sources, how to read statistics and the keyword report, how to treat partially indexed items, which review set and export options change what you hand over, what the limits are, and what happens to holds when you close the case. The admin course article on [eDiscovery and insider risk](https://www.m365.fm/learn/course/m365-administration-professional/ediscovery-insider-risk-management/) already covers roles, hold creation, hold coverage for Teams and Copilot data. This unit links there and goes deeper on search, review, export and closing.

---

# Purview eDiscovery Workflow: Cases, Holds, Searches and Exports in the New Experience

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** The Purview eDiscovery workflow runs inside a case: add members and data sources, place holds, build a search with the condition builder or KeyQL, read the statistics, then add results to a review set (premium) or export them [1][2]. Searches are no longer frozen collections; they can change at any time, so you document each query and run [1]. Search exports expire after 14 days [6], and closing or deleting a case turns off all its holds [8].

> **Key takeaways**
> - Cases are the center of the new experience. Content Search now lives in a system-generated case for all eDiscovery managers and administrators [1].
> - Only eDiscovery Administrators can remove members from a case. Even the case creator can't [9].
> - An empty keyword condition returns all content in the selected data sources, not nothing. All searches run in UTC [2].
> - Partially indexed items are about 1% of content. One export option includes them per location with hits, ignoring your query conditions [2][6].
> - Review sets, analytics, OCR, versions and cloud attachments are premium features [1]. Cloud attachments in messages ignore SharePoint compliance boundaries [4].
> - Search exports are deleted after 14 days, and exports that run longer than seven days are cancelled [6].
> - Closing or deleting a case releases all its holds. Treat it as a legal decision, not housekeeping [8].

> **About this unit:** This is unit 10 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit runs one eDiscovery case end to end in the new Purview experience. The previous unit covers [records management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-records-management/). The next unit covers [SharePoint governance for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-governance-for-ai/).

## What the video covers and what changed

The video for this unit, "Microsoft Purview eDiscovery: The Ultimate Beginner's Guide" (about 21 minutes), explains eDiscovery as a locked archive room with a search counter in front. It covers why normal search is not enough, where data lives across Exchange Online, Teams, SharePoint and OneDrive, how a legal hold differs from a retention policy, how to search with conditions and KQL, and how review sets, tags and export fit together. Its advice to start narrow and widen only when the results show where to look is the most useful lesson in the video.

Watch it with four updates in mind:

1. **Content Search is not a separate tool any more.** The video presents it as a quick check before a formal case. Today all Content Search functionality sits in a system-generated case that eDiscovery managers and administrators see by default [1].
2. **Review sets are premium.** The video says review tools depend on licensing. To be precise: review sets, tagging, analytics and conversation threading are premium features [1].
3. **Closing a case.** The video says holds "can be" released when a case is closed. Microsoft is firmer: "Closing or deleting a case turns off all holds" [8].
4. **"KQL" means KeyQL here.** Microsoft calls the search syntax KeyQL. Kusto Query Language (also KQL) is a different language, used in the preview review set explorer [1][2].

The video opens with a promotion for an online event in January 2027. It is not part of the course content.

## The eDiscovery workflow at a glance

| Stage | What you do | What you keep as evidence |
|---|---|---|
| Case | Create the case, add members, set case settings | Case name, number, member list, settings |
| Data sources | Add people, groups, sites; decide on tenant-wide sources | Data source list with the reason for each |
| Hold | Preserve content for the matter | Hold policy, locations, query, status |
| Search | Build the query, run statistics and samples | Exact KeyQL, run timestamp, statistics report |
| Review (premium) | Add to review set, run analytics, tag | Add-to-review-set settings, tag definitions |
| Export | Export items and reports | Export settings, item report, package hashes |
| Close | Release holds with legal approval, close the case | Approval, close date, audit log export |

Microsoft's own support checklist asks for "the exact KeyQL of the search, the case ID, the data sources selected, and the run timestamp" [3]. That is a good minimum for your case log too.

## Set up the case so it stays defensible

### Create the case

In the Microsoft Purview portal, open the **eDiscovery** card, then **Cases** and **Create case**. The case name "must be unique in your organization". The creator becomes a member automatically [8]. Use the optional number field for your docket or matter number, and agree a naming pattern with legal before the first real case, as the video recommends. A name such as `2026-HR-014 Grievance` tells colleagues what it is without naming the people.

All cases created in the Purview portal are of the premium type, "regardless of your license or subscription", and access to premium features isn't controlled by a case setting [8]. Some older cases from the classic experience show a "limited format" status. In those, advanced indexing isn't available for searches, exports and review sets [8]. If you inherit an important limited-format case, plan a new case for further work.

### Decide who is in the case

Membership is the access control of eDiscovery. The rules in **Case settings > Access and permissions** are strict [9]:

- A user must be in the eDiscovery Manager role group before you can add them to a case.
- You can add a role group to a case only if you are a member of that role group.
- If someone changes a role in a role group that was added to a case, that role group is removed from the case.
- "You can't remove yourself or other members from a case unless you're also an eDiscovery Administrator."

Guests, such as outside counsel, can join as reviewers once an eDiscovery admin has turned guest access on. Each invitation needs approval from an admin with the Role Management role. First-time guests need two approvals, and account creation "might take up to 24 hours" [9]. Guests have Reviewer permissions only, so they can't tag items, and they can't download exports [9][6]. Removing a guest from their last case removes them from the Reviewer role group, but their Entra guest account stays, so review guest accounts regularly [9].

Two settings are worth a look before the first search. First, the system-generated Content Search case is visible to every eDiscovery manager; limit it in **Case settings** if not every manager should see all content searches [1]. Second, case-level data sources (premium) let you define locations once for all searches and holds in the case [8].

Role group design and the hold procedure are covered in the [admin course article](https://www.m365.fm/learn/course/m365-administration-professional/ediscovery-insider-risk-management/). Read it once if you have not set up the role groups yet.

## Scope the data sources deliberately

eDiscovery searches Exchange Online mailboxes, SharePoint sites, OneDrive accounts, Microsoft Teams, Microsoft 365 groups and Viva Engage [2]. You add sources on the **Query** tab of a search, then check the resolved mailboxes and sites with **Manage** [2].

For a user source, the menu offers useful expansions: **Frequent collaborators**, **Manager**, **Direct reports**, **Groups the user owns** and **Groups the user is in**. For a group source, **Members** adds the members' mailboxes and sites [2]. These options are easy to overuse: "Frequent collaborators" on a sales manager can pull in half the sales team.

A good scoping sequence, in line with the video:

1. Start with the people named in the matter and their mailboxes and OneDrive accounts.
2. Add the team sites and groups that the facts point to, such as the project team.
3. Run statistics. If the results point to another site or person, add that source and note why.
4. Use expansions such as Frequent collaborators only when the statistics or samples justify it.

**Tenant-wide sources.** The **All people and groups** source can also include unlicensed and on-premises users, guest users, shared Teams channels and departed users [2]. Microsoft warns that tenant-wide searches in large organizations "are long-running processes" and recommends compliance boundaries and batches [2]. Tenant-wide searches also have tighter limits: five keyword segments instead of 20 (standard) or 100 (premium) [7].

**From hold to search.** If the case already has a hold, open the hold policy on the **Hold policies** tab and select **Create search**. The new search copies the hold's sources and is prefixed "Copy of". You need the Compliance Search role [2]. This keeps hold scope and search scope aligned.

## Build queries that hold up

You can build the query with the condition builder or paste KeyQL into the editor, which shows hints for errors [2]. A preview option drafts KeyQL from a natural-language prompt with Copilot; you copy the generated query into the KeyQL tab [2]. Treat a drafted query like a colleague's draft: read every operator before you run it.

Syntax rules that change results [2]:

| Rule | Example |
|---|---|
| Keywords are case-insensitive; operators must be uppercase | `redwood AND settlement` |
| A space between terms means OR | `redwood settlement` returns either term |
| Exclude with a minus sign | `-from:"Sara Davis"` |
| Phrases in quotes | `subject:"budget Q1"` |
| Message type | `kind:email`, `kind:im`, `kind:microsoftteams` |
| Site paths need a trailing slash | `path:sites/HelloWorld/` |
| Only prefix wildcards | `redwood*` works, `*wood` does not |

Two traps deserve their own line. An empty keyword condition "returns all content in the selected data sources, not no content", which in a broad case "can return millions of items" [2]. And all searches use UTC, which can't be changed [2]. A date range that ends at midnight local time may cut off the evening before or include the morning after. Note the time zone in your case log.

Limits per query, as of December 2026 (standard / premium): 10,000 characters, 100 operators, 20 sensitive information types, 25 / 50 participants, and 20 / 100 keyword segments in a targeted search. "Each keyword segment is executed as a separate search operation" [7]. Microsoft recommends up to 1,000 locations for a targeted search [7].

## Read the statistics before you collect

Run the search for **Statistics** first. The dashboard shows search hits and volume, locations with hits (failed locations in red, with **Retry failed locations**), data sources with hits, partially indexed items and trends: top data sources, top sensitive information types, top keywords, top item types, indexing status, top communication participants and mailbox versus site counts [3].

How to use it:

- **Keyword report.** Turn on **Include query keywords report** to see which term drives the volume [2]. It needs at least two keyword rows; a single keyword produces no report [3]. If "settlement" brings 40,000 hits and "Redwood" 300, the problem is obvious.
- **Participants.** Top communication participants show who really talked about the topic. Unexpected names are leads, or noise.
- **Errors.** Retry failed locations before you rely on any count [3].
- **Samples.** Generate a sample with 1, 10 or 100 items per location across up to 10,000 locations and read it [2]. Samples are valid for 24 hours [3].

Three facts keep expectations realistic. Statistics "expire after 14 days" [3]. They are estimates, and the size and number of exported results will differ [3]. And searches are not immutable; they can be updated at any time, even after results were added to a review set [1]. Export the statistics report (**Download report**) and file it with the query and timestamp each time you run a version that matters.

## Handle partially indexed items on purpose

Partially indexed items are files and messages that the index could not fully process, such as unsupported or encrypted formats. They "typically account for approximately 1% of content in data sources by count" [2]. A keyword search can't see their full content, so the question is whether to include them.

You choose at three points:

1. **Statistics.** **Investigate partially indexed items** shows counts and locations without processing anything [2]. **Perform advanced indexing on partially indexed items** runs a statistical sample, and Microsoft notes that actual hits "might be more" [2][3].
2. **Add to review set** and 3. **Export** each have their own choice: indexed items that match, indexed items plus partially indexed items that might not match, or partially indexed items only [4][6]. The search-time choice only affects statistics and preview [2].

The trap: **Exclude partially indexed items in locations without search hits** "scopes by location ... not by KQL conditions". If a mailbox has a hit, "every partially indexed item in that location is included, regardless of any path, URL, or property restriction in your query" [6]. One relevant email can bring every unreadable attachment in that mailbox into the export. Use **Perform advanced indexing on partially indexed items** to apply your conditions to them instead [6].

Write the decision into the case log. Opposing counsel may ask what you did with items you could not search.

## Review sets: where people decide

A review set is a static copy of content in a Microsoft-provided Azure Storage location that you can search, filter, tag and analyze [1]. It is a premium feature [1].

### Add to review set: the options that matter

On the **Searches** tab, select **Add to review set** [4]. The flyout decides what you will later review and hand over:

| Option | Choices [4] | Advice |
|---|---|---|
| Sampling | all results, sample by confidence (default 95% level, 5% interval), sample by percentage | Requires **Generate statistics**; use samples to test a query, not for production |
| SharePoint versions | latest, recent 10, recent 100, all | Latest unless the matter is about how a document changed |
| Folder items | matching only, or all items in a matched folder | Matching only by default |
| SharePoint lists | all items of a list if one matches, optional list attachments | Only for list-based processes |
| Loop and Pages | convert `.loop` and `.page` files to HTML for indexing | Turn on if teams work in Loop |
| Conversation threading | HTML transcripts; Teams and Viva Engage context up to 12 hours around a hit | On for chat-heavy matters |
| Cloud attachments | collect files linked in messages, with version choice | On when people share links instead of attachments |

Know these side effects [4]:

- **The search runs again** when you add to a review set, so the copy may differ from the estimate.
- **Cloud attachments ignore SharePoint and OneDrive compliance boundaries.** If your boundaries separate regions or subsidiaries, a linked file from another boundary can enter the review set.
- **OCR runs only when content is added to a review set**, and you enable it per case.
- **Decryption needs the RMS Decrypt role.**

### Analytics and tagging

Run **Analytics > Run document & email analytics** on the review set. It provides near duplicate detection, email threading and themes, and an analytics report [5]. Two saved filters help:

- **[AutoGen] For Review - Unique items only (preview)** shows inclusive emails (the message that contains the whole thread) and unique documents, attachments and conversations [5].
- **[AutoGen] Potentially Immaterial Items** finds compressed files and images under 3 KB, such as icons and thumbnails [5].

Define tags before reviewers start: for example "Responsive", "Not responsive", "Privileged", "Needs second look". Keep the tag set short and written down. Tagging needs the **Manage review set tags** role, which the Reviewer role group does not include [9].

Limits as of December 2026: 100 review sets per case, 1 TB per review set, 40 million documents per case, and a single review set export of 5 million documents or 500 GB, whichever is smaller [7].

## Export without surprises

From a search, select **Export**, name the export and pick the options [6]. From a review set, export the tagged items. The new export uses one structure for standard and premium [1].

### The options

- **Items to include:** indexed items, plus or minus partially indexed items (see above) [6].
- **Versions and cloud attachments:** the same version choices as the review set; cloud attachments "increase the size and quantity" of the export [6].
- **Teams and Viva Engage:** HTML transcripts and context messages 12 hours before and after each hit [6].
- **Export type:** **Export items report only** (summary and item report, CSV strings cut at 255 characters) or **Export items with items report** [6].
- **Format:** PSTs or .msg files for messages. PST packages of 1, 2, 5 (default) or 10 GB; .zip packages of 2, 10 (default), 20 or 40 GB [6].
- **Package options:** separate folders or PSTs per location (otherwise all mail lands in one `exchange.pst`), keep the source folder path, condense long paths, and friendly file names for SharePoint and OneDrive files [6].

Ask the recipient which format their review platform needs before you export.

### Timing, download and handling

- Search exports "expire 14 days after you create the export" and are deleted for good [6]. Download and verify them within that window.
- An export that runs for more than seven days is cancelled automatically [6]. Split large exports by date range or data source [6].
- Download with the latest Microsoft Edge, allow pop-ups and automatic downloads for Purview, and unzip with 7-Zip or a similar tool, not the built-in Windows utility [6].
- Pre-authorized download links, when enabled, "act like bearer tokens". Treat them like passwords [6].
- Track progress in **Process manager**; finished exports are on the case's **Exports** tab [6].

Export limits as of December 2026 (standard / premium): 2 TB / 5 TB per search and per organization per day, 500,000 items and 100,000 locations per export, 40 GB per package, 10 GB per PST, 5 GB per file, and about 2 GB per hour per mailbox [7].

An export is sensitive data outside Purview's controls. Store it in a restricted location with its own retention, record who received it, and delete working copies when the matter ends.

## Close the case on purpose

The video calls the case status a detail that is often overlooked. Microsoft's warning is direct: "Closing or deleting a case turns off all holds. Any content that was on hold is released, which might result in data loss" [8]. Released content falls back to the normal retention rules, which may delete it.

A short closing procedure:

1. Get written confirmation from legal that the duty to preserve has ended for this matter.
2. Check whether the same people or sites are on hold in another case or need to be. If so, create that hold before you close this case.
3. Export the final statistics, the case log and the audit records for the case (see below).
4. Close the case with **Actions > Close case**. A case with active holds shows "Closing" while holds are released; "Closed with errors" usually means a hold was not released [8].
5. Delete the case only when your own retention rule for case records says so. A case with a hold in pending deletion can't be deleted until you fix the hold [8].

Held content in SharePoint sits in the Preservation Hold library and counts toward site storage, so closing old cases also frees storage. Our blog explains [what site owners should know about eDiscovery holds](https://www.m365.fm/community/u/mirko-p/blog/ediscovery-hold-sharepoint-site/).

## Prove what you did: the audit trail

eDiscovery activities in the portal and in PowerShell are audited: case management, search creation and edits, statistics, samples, exports, holds, review sets and review activities [10]. Search them in **Audit** under the activity group **eDiscovery activities**, plus **eDiscovery cmdlet activities** for PowerShell [10]. The IP address column is filled for all activities in the new experience; a blank value means the activity happened in the legacy experience [10].

The audit log is also how you supervise eDiscovery itself. A monthly review of who ran tenant-wide searches and who exported what is a reasonable control for a tool that can read everyone's mail.

Audit records don't last forever. Audit (Standard) keeps them for 180 days, Audit (Premium) for one year for core services [12]. Export the eDiscovery audit records for each case when you close it, and file them with the case log.

## Worked example: a whistleblower report about a supplier

A logistics company with 3,000 users receives a whistleblower report: a buyer may have favored a supplier in exchange for gifts between March and June 2026. Legal opens a matter. The company has Microsoft 365 E5. Names and numbers are illustrative.

1. **Case.** `2026-COMP-031 Supplier review`, matter number in the number field. Members: one eDiscovery manager from compliance, one from IT, and the internal lawyer. No guests yet.
2. **Hold first.** Hold on the buyer's mailbox and OneDrive and the procurement team site, without a query. Legal decides to inform nobody until the hold shows as applied.
3. **Search 1.** From the hold, **Create search**. Query: supplier name OR the supplier's mail domain OR "gift", date range March 1 to June 30, 2026 (noted as UTC). Statistics with keyword report: "gift" drives 70% of the hits, mostly an internal "gift policy" newsletter.
4. **Refine.** Replace the bare term "gift" with a NEAR proximity condition next to the supplier name and exclude the newsletter sender with `-from:`. Statistics drop to a manageable set. Top participants show a second buyer. Legal approves adding her mailbox, and the reason goes into the log.
5. **Partially indexed.** 212 items, mostly encrypted PDFs. The team uses advanced indexing with conditions rather than location-based inclusion.
6. **Review set.** Add with conversation threading (12 hours of Teams context) and cloud attachments, latest version only. Run analytics; reviewers use the "Unique items only" filter and tag "Responsive" or "Privileged".
7. **Export.** Responsive items as .msg plus item report for outside counsel, 10 GB zip packages. Downloaded and checked on day 2, well inside the 14-day window.
8. **Close.** Three months later, legal confirms the matter is settled with no litigation. The team exports the audit records and statistics reports, releases the holds by closing the case and records the date.

## Common mistakes

- **Searching before holding.** Content can disappear while you refine the query.
- **One giant search.** Split by question: one search for messages between two people, one for documents, one for a key week, as the video suggests.
- **Empty keyword conditions or forgotten UTC.** Both change what you collect [2].
- **Trusting estimates as final numbers.** Statistics and exports differ [3].
- **Location-based inclusion of partially indexed items.** It ignores your query conditions [6].
- **Cloud attachments across compliance boundaries.** They are collected anyway [4].
- **Letting exports expire.** Search exports are deleted after 14 days [6].
- **Closing a case to tidy up.** All holds are released [8].

## eDiscovery limits and licensing (as of December 2026)

| Limit | Standard / Premium [7] |
|---|---|
| Cases per organization | 10,000 / 50,000 |
| Hold policies per case | 100 / 200 |
| Mailboxes or sites in one case hold | 1,000 / 2,000 each |
| Query length | 10,000 characters |
| Keyword segments, targeted search | 20 / 100 |
| Concurrent processes per organization | 50 / 200 |
| Jobs per day per organization | 500 / 1,000 |
| Locations in a tenant-wide search | 500,000 |
| Exportable data per search and per day | 2 TB / 5 TB |

Licensing per the Purview service description [11]:

- eDiscovery (standard) for email, sites and files is included in Microsoft 365 E3 and Office 365 E3 and the other listed plans.
- Premium features need Microsoft 365 E5, Office 365 E5, the E5 eDiscovery and Audit add-on, Microsoft Purview Suite, or the A5, F5 and G5 variants. "When eDiscovery (premium) features are used, both the user whose data is being analyzed and the administrator performing the analysis must have the appropriate license or add-on."
- Holds on shared mailboxes follow Exchange Online rules and need Exchange Online Plan 2 or Plan 1 with Exchange Online Archiving.
- Premium search for Copilot interactions needs E5 + Copilot or Purview Suite + Copilot; content search, hold and export of Copilot interactions are included with E3 + Copilot.

How to find Copilot prompts and responses in a case is covered in the [admin course article](https://www.m365.fm/learn/course/m365-administration-professional/ediscovery-insider-risk-management/).

## FAQ

### How do I search in the new Purview eDiscovery?

Open **eDiscovery > Cases**, open or create a case, select **Create a search**, add data sources on the **Query** tab, build the query with the condition builder or KeyQL, and run it for statistics or a sample [2]. Content Search runs in the system-generated Content Search case [1].

### Where did Content Search go in Purview?

It is part of eDiscovery. All Content Search functionality is in a system-generated case that eDiscovery managers and administrators see by default [1].

### How long are eDiscovery exports available?

Search exports expire 14 days after you create them and are then deleted permanently [6]. Exports that run longer than seven days are cancelled [6].

### Does closing an eDiscovery case release the hold?

Yes. "Closing or deleting a case turns off all holds", and the content is released [8].

### Why does my eDiscovery export contain items that don't match my query?

Usually because partially indexed items were included by location. That option includes every partially indexed item in a location with hits, regardless of your query conditions [6]. Cloud attachments and conversation context also add items [6].

### Do I need E5 for eDiscovery?

Not for searches, holds and export. Those are included in E3 [11]. Review sets, analytics, OCR, versions and cloud attachments are premium features that need E5 or an E5 add-on for both the analyst and the custodians [1][11].

### Can outside counsel access an eDiscovery case?

Yes, as guests with Reviewer permissions, after guest access is enabled and approved. Guests can't tag items or download exports [9][6].

## Conclusion and next steps

A defensible Purview eDiscovery workflow is a chain of documented decisions: who is in the case, which sources and why, which query on which date, what happened to partially indexed items, which options shaped the review set and export, and who approved closing. The new experience makes each step faster. It also makes searches editable at any time, so your case log is the only fixed record.

Next steps:

1. Run a test case this month with two volunteer mailboxes and one site, from hold to export to close.
2. Write a one-page case log template with the fields Microsoft support asks for: KeyQL, case ID, data sources, timestamp.
3. Check your licenses against the review set and cloud attachment features you plan to use.
4. Continue with the next unit on [SharePoint governance for AI](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-governance-for-ai/), or revisit [insider risk management](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-insider-risk-management/), which can escalate cases to eDiscovery.

The full course is at **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**. Related entity pages: [eDiscovery](https://www.m365.fm/entity/ediscovery/), [eDiscovery review sets](https://www.m365.fm/entity/ediscovery-review-sets/) and [Microsoft Purview Content search](https://www.m365.fm/entity/microsoft-purview-content-search/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He works with organizations on Microsoft 365 governance, security and compliance.

# Sources

1. Learn about eDiscovery (last updated June 29, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/edisc (S)
2. Create a search for a case in eDiscovery (last updated September 19, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/edisc-search-query (S)
3. Evaluate and refine search results in eDiscovery (last updated June 29, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/edisc-search-results (S)
4. Add search results to a review set in eDiscovery (last updated June 29, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/edisc-search-add-to-review-set (S)
5. Analyze data in a review set in eDiscovery (last updated June 29, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/edisc-review-set-analytics (S)
6. Export search results in eDiscovery (last updated June 23, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/edisc-search-export (S)
7. Limits in eDiscovery (last updated June 8, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/edisc-ref-limits (S)
8. Create and manage cases in eDiscovery (last updated September 19, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/edisc-cases-manage (S)
9. Learn about access and permission settings in eDiscovery cases (last updated September 18, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/edisc-settings-access-permissions (S)
10. Search for eDiscovery activities in the audit log (last updated June 25, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/edisc-ref-audit-log (S)
11. Microsoft Purview service description (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
12. Manage audit log retention policies (last updated June 19, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/audit-log-retention-policies (S)

# Editorial notes

- Course: Data Security and Compliance Professional (`data-security-compliance-professional`), unit 10 "eDiscovery". Video: E4JnKzsY7xA "Microsoft Purview eDiscovery: The Ultimate Beginner's Guide" (20:33). English summary and chapters from `data/video_seo/en.json.gz` and the German transcript were used. The same video is used in the admin course unit `ediscovery-insider-risk-management`. Video statements flagged in the text: Content Search as a separate pre-case tool, review tools "depend on licensing" (made precise: premium), holds "can be" released on case close (Microsoft: all holds turned off), "KQL" naming. Event promotion at the start not mentioned beyond one line.
- Boundaries: the admin course article covers roles, the hold procedure, hold coverage for Teams and Copilot, query-based holds and Copilot data; this unit links it twice and does not repeat those parts. Unit 6 covers insider risk; unit 9 records; unit 18 DSPM for AI.
- Source access: all 12 sources were opened today with WebFetch on learn.microsoft.com ([11] and [12] were opened for unit 9 in the same session). The shared WebFetch budget ran out once (17:37 to 18:00 UTC); work resumed after the reset. The Tech Community post was only available as a teaser and is used only in the competitive analysis.
- Source quirks: [6] gives both 259 and 256 characters for condensed paths, so the article gives no number. Learn page titles in the source list are taken from the pages as returned; [9] and [10] titles checked in Round A against the page H1s; [9] corrected.
- Our recommendations, not Microsoft statements: the workflow evidence table, the scoping sequence, the case naming pattern, the tag set, the closing procedure, the monthly audit review, and the worked example (illustrative company, query and numbers).
- Volatile, recheck: limits [7]; preview features (Copilot query drafting, For Review filter, review set KQL, guest access) [1][2][5]; licensing [11].

## Review log

### Round 1: draft 2026-12-04

- Draft written from course data, the video summary, chapters and German transcript of E4JnKzsY7xA, and 12 Microsoft sources opened today.
- Internal links: course page (3x), unit 9 (previous), unit 11 (next, file being written in parallel), unit 6; admin course article `ediscovery-insider-risk-management` (file exists in `imports/courses/en/`); blog post `ediscovery-hold-sharepoint-site` (key present in `data/sidebar_related.json`); entities `ediscovery`, `ediscovery-review-sets`, `microsoft-purview-content-search`, `mirko-peters` (present in `data/entities.json`). Links not tested live.
- Word count (`wc -w`, H1 to end of conclusion): 4,565.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Opened again on Learn today: [7] limits (all numbers in the text and table match, page dated June 8, 2026), [9] (H1 "Learn about access and permission settings in eDiscovery cases", Sept 18, 2026: member removal, role group rules, guest approvals, 24 hours, Reviewer-only and no tagging all confirmed), [10] (H1 and date as listed; activity groups and IP address statement confirmed). [11] rechecked for unit 9 (Nov 18, 2026).
- Fix: title of [9] corrected (was paraphrased). [10] title was already exact.
- Export path limit (259 vs 256 characters in [6]): not reopened because of the WebFetch limit; the article still names no number, which is safe.
- Consistency with unit 9: audit retention (180 days / one year) and service description date match.
- Word count (`wc -w`, H1 to end of conclusion): 4,565, unchanged.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer lists the full case workflow before the first H2; kept.
- SEO: keyword added to two H2s ("The eDiscovery workflow at a glance", "eDiscovery limits and licensing"). Meta title 55, description 151 characters. Course page linked twice in the article, prev/next correct (units 9 and 11). FAQ 7 real-search questions.
- Expert fix: key takeaway said including partially indexed items in an export is always scoped by location; only one export option does that. Reworded. Comma splice in the member-removal takeaway fixed.
- Word count (`wc -w`, H1 to end of conclusion): 4,566.
