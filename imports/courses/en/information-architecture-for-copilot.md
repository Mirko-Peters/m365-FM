# SEO metadata

| Field | Value |
|---|---|
| Meta title | Information Architecture for Copilot: A SharePoint Guide (56 characters) |
| Meta description | Build SharePoint information architecture for Copilot: flat sites, hubs, content types, status metadata, container and library labels, and a test plan. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/information-architecture-for-copilot/` |
| Main keyword | information architecture for Copilot |
| Search intent | Practical: "How do I structure SharePoint (sites, hubs, metadata, labels) so Microsoft 365 Copilot finds the right, current content and nothing it should not?" Audience: SharePoint and Microsoft 365 admins, intranet owners, governance leads |
| Secondary keywords | SharePoint information architecture Copilot, Copilot ready SharePoint, SharePoint hub sites Copilot, SharePoint content types metadata Copilot, container label vs file label, default sensitivity label document library, SharePoint sprawl Copilot, Copilot grounding checklist |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,298 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "information architecture for Copilot SharePoint metadata content types 2026". Page one mixes Microsoft guidance, consultants and Microsoft Tech Community posts.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| epcgroup.net "SharePoint information architecture before Copilot" (November 7, 2026) | 1,500 | six IA elements, navigation limits, content model, six-step plan | no sensitivity labels at all, no default library labels, no licensing, no test prompts, no worked example |
| techcommunity.microsoft.com "SharePoint is becoming the knowledge platform for Copilot" (October 2026) | 2,000 | metadata as "context infrastructure", Copilot in SharePoint, content types and managed metadata | strategic, no admin steps, no checklist, no label setup |
| learn.microsoft.com "optimization-sharepoint" (Employee Self-Service guidance, November 3, 2026) | n/a | concrete authoring rules (summaries, headings, status metadata, term sets) | written for one agent scenario, no hub or label design |

**Gaps this article fills:** No ranking page combines structure (flat sites, hubs), semantics (content types, status columns) and protection (container labels versus file labels, default library labels with their E5-level licensing) into one admin sequence, and none tells admins how to prove the result with repeatable Copilot test prompts. This article does that with one worked example. Search schema and refiners are left to the unit 10 article; SharePoint Advanced Management setup is left to unit 11.

---

# Information Architecture for Copilot: How to Structure SharePoint So Copilot Finds the Right Answer

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Information architecture for Copilot means organizing SharePoint so the right, current file is easy to identify and nothing sensitive is reachable by accident. Copilot only grounds answers in content the user can already view [7], so it reflects your structure, metadata and permissions as they are. Build flat sites joined to hubs [1][2], give key documents a content type and a status column [3], put container labels on sites and default file labels on sensitive libraries [4][5], then test with the same Copilot prompts every month.

> **Key takeaways**
> - Microsoft says subsites "aren't recommended" in modern SharePoint. Plan "one site for each discrete topic, task, or unit of work" [1].
> - Each site can belong to only one hub at a time. A tenant can have up to 2,000 hub sites, and there is no limit on sites associated with a hub [1][2].
> - Folder structures with "more than one or two levels of nesting create a significant discoverability burden" [1]. Use topic libraries and site columns instead.
> - Mark versions with metadata: Microsoft recommends a "current", "archived" or "superseded" status so only one authoritative copy exists [3].
> - A site label does not label the files inside. Items "do not inherit the labels" [4]. Use a default sensitivity label on the library for that [5].
> - Default library labels need an E5-level license such as Microsoft 365 E5, Office 365 E5 or the E5 Information Protection and Governance add-on, as of December 2026 [10].

> **About this unit:** This is unit 13 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers information architecture and labels as the base for trustworthy Copilot answers. The previous unit covers [SharePoint Premium and document processing](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-premium-document-processing/). The next unit covers [Compliance Manager and records management](https://www.m365.fm/learn/course/m365-administration-professional/compliance-manager-records-management/).

## Why Copilot cannot fix sprawl

Copilot does not reorganize your tenant. It reads what is there. Microsoft states that Copilot "only surfaces organizational data to which individual users have at least view permissions" and that the semantic index "honors the user identity-based access boundary" [7]. Copilot reaches that data through Microsoft Graph, including documents, email, chats and meetings [7].

That has two consequences for admins:

1. **Copilot finds what users can reach.** If a site is open to everyone, Copilot can use it for everyone. The permission model was always there. Copilot makes mistakes in it visible faster.
2. **Copilot picks from what it finds.** If ten versions of a proposal sit in nested folders with no metadata, Copilot has no signal for which one is final. The answer may cite a draft from 2023.

The first video in this unit, "Fix SharePoint Sprawl Before Copilot: Governance and Labels", names the usual causes: permission drift, orphaned teams without owners, redundant and outdated content, and stray sites. It proposes a five-part governance ritual and a way to prove results by re-running the same Copilot prompts. The second video, "Microsoft 365 Information Architecture for Copilot Search", lays out a three-part blueprint of structure, semantics and governance and ends with a grounding checklist.

Both videos give sound advice. Three things need an update as of December 2026:

- The hallucination rates and percentages in the videos (for example, "80% fewer duplicate uploads") are illustrations, not Microsoft data.
- The second video calls Viva Connections the front door. Viva Connections is now branded the **SharePoint app in Teams**, powered by the SharePoint home site [11].
- The second video mentions "SharePoint Premium classifiers". Those features now sit under document processing for Microsoft 365, which the [unit 12 article](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-premium-document-processing/) covers.

## The six elements of information architecture

Microsoft lists six elements of information architecture (IA) in modern SharePoint [1]:

| Element | What Microsoft means | What it does for Copilot |
|---|---|---|
| Global navigation | Top-level navigation across the tenant, including the home site | Shows people where official content lives |
| Hub structure | Groups of related sites | Gives related content one context and one search scope |
| Local site and page navigation | How content is organized on each site and page | Keeps libraries and pages findable by name |
| Metadata architecture | Columns and content types; "Metadata impacts search and browsing structure as well as compliance and retention policies" [1] | Separates final from draft, contract from proposal |
| Search experiences | How users "consume" IA besides browsing | Shares the same index and signals Copilot relies on |
| Personalized content | Audience targeting of content | Puts the right news and pages in front of the right groups |

You do not need all six on day one. For Copilot, the order that pays off fastest is: sites and hubs first, then metadata, then labels. Navigation and personalization help people more than they help Copilot, but they also stop users from creating new stray copies because they cannot find the official one.

## Structure: flat sites, hubs and fewer folders

### One site per unit of work

Microsoft's guidance is direct: "In the modern SharePoint experience, subsites aren't recommended" [1]. Plan "one site for each discrete topic, task, or unit of work" [1]. A site per project, department or process gives you a clean permission boundary, a clean owner and a clean lifecycle. When the project ends, the whole site can be archived or deleted. A subsite deep inside a department site cannot.

Practical rules for a Copilot-ready site map:

- **Department sites** hold reference content that lasts (policies, templates, procedures).
- **Project or case sites** hold working content with an end date.
- **Communication sites** publish official content to a wide audience. Microsoft recommends communication sites or modern team sites as hubs [2].
- **Personal OneDrive** is not a team archive. Shared work moves to a site.

### Hubs connect, they do not secure

Hubs group related sites under shared navigation and branding. The facts you need, as of December 2026:

| Fact | Value |
|---|---|
| Hubs per tenant | Up to 2,000, including hub-to-hub associations [2] |
| Sites per hub | No limit [2] |
| Hubs per site | One at a time [1] |
| Who registers a hub | SharePoint Administrator or higher [2] |
| Navigation links per level | 500 child links for site, hub, global and footer navigation [1] |

One fact is often misunderstood. Associating a site with a hub "doesn't impact the permissions of either the hub site or the associated sites" [2]. A hub is a context, not a security boundary. If you want a group of sites closed to most users, use site permissions, Restricted Access Control or a container label, not the hub.

To register a hub: in the SharePoint admin center, open **Sites > Active sites**, select the site, select **Hub > Register as hub site**, enter a display name and name the people or security groups allowed to associate sites [2]. If you leave that box empty, "any user can associate their site with the hub" [2]. Always fill it in.

### Folders: one or two levels at most

"Folders aren't necessarily bad," Microsoft writes, but folder structures with "more than one or two levels of nesting create a significant discoverability burden for users and should be avoided" [1]. Instead of one default Documents library with a deep tree, add topic-specific libraries and site columns [1].

Deep folders hurt Copilot in a quieter way too. Folder names often carry the only meaning a file has ("Final", "Old", "2024 archive"). Move that meaning into columns so it travels with the file and shows up in search and in library views.

## Semantics: content types, columns and a status field

Microsoft calls columns and content types "the two most important metadata elements" for organizing documents and pages [1]. Metadata "helps your users filter and sort content within a list or library, but also helps with search" [1].

### A minimal content model

Do not start with a 40-term taxonomy. Start with the documents people ask Copilot about most.

| Content type | Columns (three to five) | Example values |
|---|---|---|
| Policy | Owner, Effective date, Review date, Region, Status | Status: Current / Superseded |
| Procedure | Owner, Process, Effective date, Status | Process: Onboarding |
| Contract | Counterparty, Contract type, End date, Status | Status: Active / Expired |
| Proposal | Customer, Deal ID, Status | Status: Draft / Final |
| Template | Owner, Department, Status | Status: Current |

Microsoft's guidance for content that agents and Copilot use says the same thing in its own words: "Use content types consistently by defaulting to reusable content types (for example, policy, procedures, troubleshooting steps, FAQ) to standardize fields like owner, effective date, and region" [3]. It also recommends term sets for country or region, job function and document type [3].

### The status column is the most important column

If you add only one column, add Status. Microsoft recommends you "Archive or delete duplicated or outdated content to ensure only one authoritative copy exists in the published library" and "Use metadata to mark 'current,' 'archived,' or 'superseded' status" [3]. It also suggests versioning with approval for published versions and expiry rules, for example HR policies that "autoexpire after one year unless renewed" [3].

Why it matters for Copilot: when a user attaches a SharePoint library or folder to a prompt or gives its URL, Microsoft 365 Copilot can use that library's column metadata to make results more relevant, a feature Microsoft lists as generally available since late 2025 [12]. A status column gives Copilot, and the people checking its citations, a visible signal.

Making columns searchable and refinable through the search schema is a separate step. The [unit 10 article on findability](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-search-findability/) covers managed properties and when to reindex. Microsoft's Copilot content guidance says to "always map important site columns to managed properties in the SharePoint Search Schema" [3].

### Write pages Copilot can read

Pages are content too. Microsoft's authoring advice for agent-ready SharePoint content [3]:

- "Start each article with a summary" so a language model understands topic, purpose and audience.
- Use consistent heading styles (H1, H2 and so on).
- "Use tables sparingly" and prefer headings and bullet points for key information.
- Use clear, action-oriented titles in navigation, pages and metadata.

### Let AI help, but keep people in charge of the vocabulary

Copilot in SharePoint (formerly called Knowledge Agent) can suggest metadata columns and autofill them from file content. Microsoft tells you to "review the suggested columns and the associated metadata to make sure they're appropriate for your content" and to test the instruction on a few files first [13]. Use AI to fill columns at scale. Do not let it invent your content types. Autofill and document processing licensing are covered in the [unit 12 article](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-premium-document-processing/).

## Protection: container labels versus file labels

Sensitivity labels work at two levels. Admins mix them up often, and the mix-up leads to false confidence.

| | Container label (site, team, group) | File label |
|---|---|---|
| Controls | Privacy, external user access, external sharing, access from unmanaged devices, authentication contexts, private team discovery, shared channel invitations, default sharing link, default label for channel meetings [4] | Encryption, content marking, conditions for DLP and Copilot |
| Applies to files inside? | No. Items "do not inherit the labels and therefore don't apply any item-level label settings, such as content markings and encryption" [4] | Yes, per file |
| Setup | Enable label support for groups in Microsoft Entra ID, then run `Execute-AzureAdLabelSync` in Security & Compliance PowerShell [4] | Enable sensitivity labels for Office files in SharePoint and OneDrive [4][5] |

Until the label sync runs, the container settings "are visible but you can't configure them" [4]. Unmanaged device and authentication context settings also depend on Microsoft Entra Conditional Access [4]. Conditional Access itself is the topic of the [unit 4 article](https://www.m365.fm/learn/course/m365-administration-professional/conditional-access-sign-in-troubleshooting/).

### Default sensitivity label on a library

To label files by location, set a default sensitivity label on a document library. The rules, as of December 2026 [5]:

- It applies to "any new files uploaded to that library, or existing files edited in the library" that have no label or a lower-priority label.
- It "doesn't apply to existing files at rest in SharePoint." Old files get the label only when someone edits them.
- It does not override a manually applied label of any priority.
- It is not inherited from the site label. "Files don't inherit that label or its item-level encryption and content markings."
- It is set in the library settings by a site admin. The tenant must have sensitivity labels for Office files enabled. Check with `(Get-SPOTenant).EnableAIPIntegration`, which must return True.
- Libraries with SharePoint Information Rights Management (IRM) cannot get a default label.
- Labels with user-defined permissions, an expiry other than "Never", or Double Key Encryption are not suitable.

**Licensing:** the default library label needs "an eligible premium subscription" [5]. The Purview service description lists Microsoft 365 E5/A5/G5, Office 365 E5/A5/G5, the Microsoft Purview Suite and the E5 Information Protection and Governance add-on. Microsoft 365 E3 and Business Premium are not on the list [10]. Check this before you promise it to a project.

### What labels do for Copilot

Two behaviors matter most [6]:

1. **Inheritance.** When users create content with Copilot in Word, PowerPoint or Outlook based on a labeled item, "the sensitivity label from the source file is automatically inherited, with the label's protection settings."
2. **Usage rights.** For encrypted files, "users must have the EXTRACT usage right, as well as VIEW" before Copilot returns the data. Copilot honors the usage rights granted to the user [7].

So labels are not only about blocking. They also make sure that summaries and drafts built from sensitive content stay protected.

## Lifecycle: keep the index clean

Copilot grounds on what exists. Outdated sites keep showing up until you remove or archive them. Microsoft's own Copilot readiness steps for SharePoint include [8]:

- **Content management assessment** in SharePoint admin center under Advanced Management, rerun "every 30 days to track your progress".
- **Site ownership policies** to reduce ownerless sites, **inactive site policies** that notify owners, and **site attestation policies** that ask owners to confirm members, permissions and sharing.
- **Microsoft 365 Archive** for inactive content. Microsoft states "Copilot isn't trained on archived content" and that archiving helps with storage and Copilot optimization.
- **Restricted Content Discovery** for high-risk sites, which keeps content out of Copilot and organization-wide search "while leaving site permissions unchanged".

These features come with SharePoint Advanced Management. If your organization assigns at least one Microsoft Copilot license, SharePoint admins get access to the SAM features that support the Copilot deployment [9]. The [unit 11 article](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/) covers their setup. The [unit 9 article](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-permission-audit/) covers permission audits.

The first video suggests a two-owner rule with a 180-day confirmation cycle and retention tiers such as 30 days for drafts. Treat these numbers as course advice, not Microsoft defaults. Retention periods that delete content need sign-off from the business and legal team; the [unit 14 article](https://www.m365.fm/learn/course/m365-administration-professional/compliance-manager-records-management/) explains how retention decides what stays.

## A step-by-step plan for one business area

Do not try to fix the whole tenant at once. Pick one area where Copilot answers matter (HR policies, sales proposals, project documents) and run this sequence. The steps use real admin paths.

1. **Pick five test questions.** Write five questions people really ask, such as "What is our current travel policy for Europe?" Record the answer and the cited sources today. This is your baseline.
2. **Inventory the area.** In the SharePoint admin center, list the sites under **Sites > Active sites** and note owners, hub association and sharing setting. Use the data access governance reports if you have SAM [8].
3. **Decide the site map.** One site per unit of work [1]. Mark subsites and duplicate sites for migration or archive.
4. **Set the hub.** Register a hub for the area or join the right one. Restrict who can associate sites [2].
5. **Build the content model.** Create one or two content types with three to five site columns, including Status. Add them to topic libraries [1][3].
6. **Flatten folders.** Move meaning from folder names into columns. Keep one or two folder levels at most [1].
7. **Mark the authoritative copy.** Set Status to Current on the official version, Superseded on older ones, and archive or delete duplicates [3].
8. **Label the containers.** Apply a container label to the site that matches its audience (for example, Internal, Confidential) [4].
9. **Label the sensitive libraries.** Set a default file label on libraries that hold contracts, HR or finance data, if your licenses include it [5][10].
10. **Map key columns to the search schema** so search and Copilot can use them (see unit 10) [3].
11. **Re-run the five questions** two to four weeks later. Compare answers and cited sources with the baseline.
12. **Repeat monthly**, together with the content management assessment [8].

## Worked example: HR policies for a 1,200-person company

**Starting point.** A manufacturing company with 1,200 users and Microsoft 365 E5 licenses rolls out Copilot to HR and managers. Test question: "How many days of parental leave do we offer in Germany?" Copilot cites three files: a 2022 policy in a subsite of the old intranet, a draft in a OneDrive folder shared with "People in your organization", and the current policy. The answer mixes old and new numbers.

**Diagnosis.**

| Finding | Cause | IA element |
|---|---|---|
| Old policy cited | Subsite of the old intranet still active, no status metadata | Structure, metadata |
| Draft cited | OneDrive draft shared with an organization-wide link | Permissions, lifecycle |
| No signal of "current" | Folders named "Final", "Final2", "Archive" | Metadata |

**Changes.**

1. A new communication site "HR Policies" becomes the single home for published policies, joined to the existing "People" hub. Only HR's site owners may associate sites with that hub [2].
2. Content type "Policy" with Owner, Effective date, Review date, Country and Status. Country uses a term set [3].
3. The 2022 policy is marked Superseded and moved to an archive library. The old intranet subsite is set to read-only and planned for Microsoft 365 Archive [8].
4. The OneDrive draft link is removed. Drafts move to a private "HR Drafts" team site with a Confidential container label [4].
5. The "HR Drafts" document library gets a default sensitivity label "Confidential HR", so new and edited drafts are encrypted [5]. Because E5 is licensed, this feature is available [10].
6. Status and Country are mapped to managed properties (unit 10 process).

**Result after three weeks.** The same five questions now cite only the "HR Policies" site. The answer gives one number. For drafts, Copilot only answers for HR staff, because only they have access and the EXTRACT right on the encrypted files [6].

**What the team learned.** The fix took two days of work, most of it agreeing on five columns and on who owns the hub. No Copilot setting was changed.

### A second, smaller case: Business Premium

A 90-person consultancy on Microsoft 365 Business Premium wants the same result. It can do steps 1 to 4, 6, 7, 8, 10 and 11 of the plan. It cannot use default library labels, because Business Premium is not on the licensing list for that feature [10]. Instead, it asks proposal authors to apply the label manually and keeps proposals in one site with a Confidential container label. If it buys a Microsoft Copilot license, it should check in the SharePoint admin center whether the SAM features appear, because Business Premium is not among the base licenses Microsoft lists for SAM (see unit 11) [9].

## A grounding checklist

Use this checklist per business area before you widen Copilot access:

- [ ] One site per unit of work, joined to the right hub [1][2]
- [ ] Hub association restricted to named people or groups [2]
- [ ] Old subsites and deep folders flattened or archived [1][8]
- [ ] A content type and three to five site columns for the main document types [1][3]
- [ ] A Status column with Current, Superseded and Archived values [3]
- [ ] Only one authoritative copy of each official document [3]
- [ ] Container label on every site in the area [4]
- [ ] Default file label on sensitive libraries, where licensed [5][10]
- [ ] Owners confirmed through a site ownership or attestation policy [8]
- [ ] Key columns mapped to managed properties [3]
- [ ] Five test questions asked, cited sources checked and recorded

## Common mistakes

- **Treating the hub as a security boundary.** Hub association does not change permissions [2].
- **Expecting a site label to protect files.** It does not. Files need their own labels [4][5].
- **Expecting a default library label to fix old files.** It only applies to new or edited files [5].
- **Promising default labels on E3 or Business Premium.** They are not included [10].
- **Building a huge taxonomy first.** Start with the questions people ask and the five columns that answer them.
- **Fixing IA without a baseline.** Without recorded test prompts, nobody can prove that the work helped.
- **Deleting instead of archiving.** Archiving keeps content for later and removes it from Copilot's reach [8]. Deletion needs a retention decision first.
- **Leaving "anyone can associate" on a hub.** Unrelated sites join, and the hub's navigation and search scope degrade [2].

## Limits and licensing (as of December 2026)

| Item | Status | Source |
|---|---|---|
| Hub sites per tenant | 2,000, including hub-to-hub associations | [2] |
| Hubs per site | 1 | [1] |
| Navigation links per level | 500 | [1] |
| Container labels | Require label support for groups and `Execute-AzureAdLabelSync` | [4] |
| Default library label | Microsoft 365 E5/A5/G5, Office 365 E5/A5/G5, Purview Suite, E5 Information Protection and Governance; not E3 or Business Premium | [5][10] |
| SAM readiness features | Available when at least one Microsoft Copilot license is assigned | [9] |
| SharePoint app in Teams (formerly Viva Connections) | Home site powers the experience; multiple home sites still need appropriate licensing | [11] |

## FAQ

### What is information architecture for Copilot?

It is the way you organize SharePoint sites, hubs, libraries, metadata and labels so Copilot can find the right, current content and cannot reach content that is not meant for the user. Copilot only uses data the user can view [7], so structure and permissions decide what it can cite.

### Does Copilot need SharePoint metadata to work?

No. Copilot works without metadata. But without it, Copilot cannot tell a draft from a final version. Microsoft recommends status metadata and consistent content types for content that AI uses [3].

### Should I get rid of SharePoint subsites before Copilot?

Microsoft does not recommend subsites in modern SharePoint and advises one site per topic or unit of work, connected with hubs [1]. You do not have to migrate everything at once. Start with the areas where Copilot answers matter most.

### Do files inherit the sensitivity label of the SharePoint site?

No. Items in a labeled site "do not inherit the labels" [4]. Use a default sensitivity label on the document library, which labels new and edited files [5].

### Which license do I need for a default sensitivity label on a library?

As of December 2026, an E5-level license: Microsoft 365 E5/A5/G5, Office 365 E5/A5/G5, Microsoft Purview Suite or the E5 Information Protection and Governance add-on. Microsoft 365 E3 and Business Premium are not listed [10].

### Will Copilot show content from archived SharePoint sites?

No. Users cannot reach archived sites until an admin reactivates them, so Copilot cannot ground answers on them. Microsoft recommends Microsoft 365 Archive for inactive sites as part of Copilot readiness [8].

### How do I know if my information architecture work improved Copilot?

Write five real questions before you start, record the answers and cited sources, and ask the same questions after the changes. Compare which files are cited. Repeat every month alongside the content management assessment [8].

## Conclusion and next steps

Copilot is only as good as the content it can find and the signals it gets about that content. Information architecture gives it both: flat sites and hubs for context, content types and a status column for meaning, container and file labels for protection. None of this is new. Copilot just makes the cost of skipping it visible.

Start small:

1. Pick one business area and five test questions this week.
2. Fix structure and status metadata in that area.
3. Add container labels, and default library labels where your licenses allow.
4. Re-test and expand area by area.

Then move on to [unit 14, Compliance Manager and records management](https://www.m365.fm/learn/course/m365-administration-professional/compliance-manager-records-management/), to decide how long content stays and how you prove it. For the security side of Copilot, see [unit 18 on Copilot security and permissions](https://www.m365.fm/learn/course/m365-administration-professional/copilot-security-permissions/). Further reading on m365.fm: [SharePoint information architecture governance guide](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-information-architecture-governance-guide/), [SharePoint metadata vs folders in the Copilot age](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-metadata-vs-folders-copilot-age/), [sensitivity labels: site vs file](https://www.m365.fm/community/u/mirko-p/blog/sensitivity-label-site-vs-file/), [default sensitivity labels for SharePoint libraries](https://www.m365.fm/community/u/mirko-p/blog/default-sensitivity-labels-sharepoint-libraries-how-they-work/) and the glossary entries [information architecture](https://www.m365.fm/entity/information-architecture/), [SharePoint hub sites](https://www.m365.fm/entity/sharepoint-hub-sites/) and [container labels](https://www.m365.fm/entity/container-labels/). The full course is on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Information architecture in modern SharePoint (last updated June 25, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/information-architecture-modern-experience (S)
2. Create a hub site in SharePoint (last updated June 24, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/create-hub-site (S)
3. Optimizing SharePoint content for Employee Self-Service agents (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/employee-self-service/optimization-sharepoint (S)
4. Use sensitivity labels to protect content in Microsoft Teams, Microsoft 365 groups, and SharePoint sites (last updated May 7, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/purview/sensitivity-labels-teams-groups-sites (S)
5. Configure a default sensitivity label for a SharePoint document library (last updated November 23, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/sensitivity-labels-sharepoint-default-label (S)
6. Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot & Microsoft 365 Copilot Chat (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
7. Data, Privacy, and Security for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy (S)
8. Get ready for Microsoft Copilot and agents with SharePoint Advanced Management (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices (S)
9. SharePoint Advanced Management licensing (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-licensing (S)
10. Microsoft Purview service description (licensing guidance; last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
11. Updates to SharePoint home sites (SharePoint app in Teams; last updated November 2, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/homesitesimprovements (S)
12. Microsoft 365 roadmap item 516044: Metadata understanding support for queries scoped to SharePoint document libraries or folders (status Launched, GA November CY2025; last updated September 16, 2026). Microsoft 365 roadmap. https://www.microsoft.com/microsoft-365/roadmap?id=516044 (S, text read via the mc.merill.net roadmap mirror because the Microsoft page renders client-side)
13. Create autofill columns (last updated September 25, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/knowledge-agent-organize-files (S)

Competitor pages read for the competitive analysis (not cited in the article): epcgroup.net "SharePoint information architecture before Copilot 2026" (S).

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 13 "Information architecture for Copilot". Videos: wLz028kf3Ys "Why AI Cannot Fix Your SharePoint Sprawl and How Governance, IA, and Labels Make Copilot Trustworthy" (40:58; advice current; hallucination numbers and retention tiers are illustrations and course advice) and _UlUwPDKVXA "Stop Feeding Copilot Lies: The Information Architecture Blueprint for Microsoft 365 Search and Copilot" (35:27; "Viva Connections" now SharePoint app in Teams [11]; "SharePoint Premium classifiers" now document processing, see unit 12; "80% fewer duplicate uploads" is illustrative). Both flagged in the text.
- The second video also mentions result types that demote drafts. Result types are a classic SharePoint search feature and are not used by modern search or Copilot; deliberately left out of the text (Round A).
- Boundaries: search schema, managed properties and reindexing are unit 10; SAM setup is unit 11; document processing and autofill licensing are unit 12; retention and records are unit 14; Copilot permissions are unit 18. This article only links to them.
- Deviation from `microsoft-365-governance-guide.md` (Unit 13): hub limits [2], authoring and status metadata guidance [3], default label limits (IRM, unsuitable label configurations, no inheritance from site label) [5], Copilot permission and semantic index quotes [7], SAM readiness steps incl. archive and attestation [8][9], SharePoint app in Teams rename [11]. Re-verified [1][4][5][6][10].
- [12] is a roadmap entry, not Learn documentation; it backs only the scoped-library metadata claim. No Learn page states it yet. Recheck when one does. The former Tech Community blog source was replaced in Round A.
- [3] is written for the Employee Self-Service agent; the article uses its general SharePoint authoring rules. Exact title captured in Round A.
- Our recommendation, not from a source: the order structure > metadata > labels, the minimal content model table, the 12-step plan, both worked examples (illustrative) and the five-test-question method.
- Volatile: hub limits [2], default label licensing [10], SAM licensing via Copilot [9], SharePoint app in Teams branding [11]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 13 section of `microsoft-365-governance-guide.md`, the English video summaries and German transcripts of wLz028kf3Ys and _UlUwPDKVXA, and 12 sources opened today (Microsoft Learn first).
- Internal links checked in repo data: course page (3x), units 4, 9, 10, 11, 12, 14, 18 (slugs from `artikel-slugs.txt`; units 11, 12, 14 and 18 are written in parallel); blog posts sharepoint-information-architecture-governance-guide, sharepoint-metadata-vs-folders-copilot-age, sensitivity-label-site-vs-file, default-sensitivity-labels-sharepoint-libraries-how-they-work (keys in `data/sidebar_related.json`); entities information-architecture, sharepoint-hub-sites, container-labels, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,242.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Replaced Tech Community blog [12] with roadmap item 516044 (scoped-library metadata, GA) and added Learn "Create autofill columns" [13] for the review-suggestions point; softened the ranking wording.
- Fixed title of [3]. Re-checked [3] quotes and [5] (default label limits, "eligible premium subscription").
- Result types: classic search only, kept out of the text.
- SAM wording consistent with unit 11 (features that support Copilot).

### Round B: critic/SEO/expert 2026-12-04

- Prev/next links, About box, meta lengths (56/151), 7 FAQs and 2 course page links checked. No overlap with the Copilot course article on connectors; lifecycle section stays short and points to unit 11.
- FAQ on archived sites now answers the question directly (users and Copilot cannot reach archived sites until reactivation) instead of only quoting "isn't trained".
- Business Premium case: no longer promises SAM with a Copilot license, since Business Premium is not on Microsoft's SAM base license list (unit 11). Word count: 4,298.
