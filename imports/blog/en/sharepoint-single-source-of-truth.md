---
title: "SharePoint Single Source of Truth: How to Set It Up"
summary: "A SharePoint single source of truth needs one home per content type, a named owner, links instead of copies, approval before publishing and archived duplicates."
status: approved
publish: true
author: mirko-p
date: 2026-12-25
render: v2
topics: [single-source-of-truth, sharepoint, information-architecture, sharepoint-advanced-management, microsoft-search, permission-drift]
video: BlVrM0LuJVQ
video_title: "Microsoft 365 and Modern Work: Your Organization Is Not What You Think"
video_date: 2026-12-05
keypoints:
  - "A single source of truth in SharePoint is one agreed location per type of content, with an owner, where every other place links instead of storing a copy."
  - "Copy to in SharePoint copies only the latest version of a file, so every copy starts a second version history that nobody reconciles."
  - "With content approval on, a pending file is generally visible only to its author and to people who can manage the library."
  - "Admins can mark up to 100 SharePoint sites as authoritative, which signals to Copilot Search that the content is trusted."
  - "A site ownership policy can report sites with fewer owners than you require, but hard enforcement such as read-only applies only to sites with no owner."
  - "Archived SharePoint content can still appear in end-user search, but nobody can open it until it is reactivated."
faq:
  - q: "Does a single source of truth mean one big SharePoint site?"
    a: "No. It means one home per type of content, not one home for everything. Microsoft recommends one site for each discrete topic, task or unit of work, connected through hubs, navigation and roll-up web parts. One giant site makes ownership and permissions harder to manage."
  - q: "Can Microsoft Teams be the single source of truth?"
    a: "Files shared in a standard channel are stored in the SharePoint site behind the team, so the file can be the official copy. A chat message can't play that role well. If a decision is made in a chat, record it on the page or in the document that people will look up later."
  - q: "Should I move or copy a file to its official location?"
    a: "Move it. Microsoft says Copy to carries over only the latest version, and the original stays behind as a competing copy. Check the metadata afterward, because managed metadata values aren't retained when a file is copied or moved to another location."
  - q: "What if two departments both claim to own the same document?"
    a: "Ask who has to answer when the content is wrong. That department owns the official version and the other one links to it. If both really need different rules, publish two documents with clearly different names and scopes, so nobody mistakes one for a version of the other."
  - q: "Do I need a Copilot license to do this?"
    a: "Not for the basics. Libraries, versioning, content approval and links work without one. Marking sites as authoritative requires a Microsoft Copilot license. On an eligible base plan, assigning at least one also gives SharePoint administrators the SharePoint Advanced Management features that support a Copilot deployment."
---

To make SharePoint a single source of truth, give each type of content one official home, one accountable owner and one published version. Everyone else links to it instead of copying it. Then archive the old copies and tell search which source is official.

## What does a SharePoint single source of truth mean?

A SharePoint single source of truth is one agreed location per type of content that everyone treats as correct. It has a named owner, and every other place links to it instead of storing a copy. It doesn't mean one site for everything.

Without a [single source of truth](https://www.m365.fm/entity/single-source-of-truth/), the same answer gets built three times, in three team spaces, by three groups. I see that mostly as a trust problem. People copy a file because they doubt they'll find it again or fear someone will change it.

## Where should each type of content live in SharePoint?

Decide by who relies on the content, not who wrote it. This is my recommended starting point.

| Content | Official home | Owner | Everyone else |
|---|---|---|---|
| Policies and standards | Library with content approval on a communication site | Policy owner | Links to it |
| How-to answers and FAQs | SharePoint page | Subject expert | Links to the page |
| Working project files | The project team's site | Project lead | Works in the same file |
| Templates | One template library | Process owner | Starts new files from it |
| Decisions | Page or list on the project site | Decision maker | Links from chat |
| Personal drafts | OneDrive | Author | Sees it once it moves |
| Structured records, such as customers | The business system | System owner | Uses reports, not exported copies |

Microsoft recommends one site for each discrete topic, task or unit of work. Web parts such as News and Highlighted content can surface it elsewhere.

Prefer a page over a document when the content is an answer people read. Use a document when it must be signed, sent or printed. See [how to build a knowledge base in SharePoint](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-a-knowledge-base-in-sharepoint/) for the page setup.

## How do you set up a single source of truth in SharePoint?

Start with one content type that causes arguments, such as travel policy or pricing, and finish it before you touch the next one.

1. **Name the owner.** One person or role answers for accuracy.
2. **Pick the official library or page.** Use the table above and choose only one.
3. **Move the best version there.** Use **Move to**, not **Copy to**. Copy to takes only the latest version. Neither option retains managed metadata values, so check the columns.
4. **Add a few columns.** Owner, status and review date are enough to begin with.
5. **Limit who can edit.** For published content, I'd let the owner and a deputy edit and everyone else read.
6. **Turn on content approval** where a wrong version does damage.
7. **Replace the copies with links.** Then archive or delete the old files.
8. **Point search to it.** Create a bookmark for the terms people type.

## How do you stop duplicate files and "final_v2" versions?

Keep the file name fixed and let version history do the counting. In Microsoft 365, versioning is on by default for SharePoint libraries, and the default limit is 500 major versions, although your admin may have changed it.

Three habits replace most copies:

- **Send links.** In new Outlook you can attach a OneDrive or SharePoint file as a link or as a copy. Microsoft warns that changes a recipient makes in a copy aren't synchronized with the original.
- **Use major and minor versions.** A major version usually marks a milestone, such as publication. Minor versions are the drafts in between.
- **Require approval.** Go to **Settings** > **Library settings** > **Versioning settings** and answer Yes to "Require content approval for submitted items?". You need Full Control or Design permission. Pending items are then generally visible only to the author and to people who manage the library.

When you switch approval on for a library that already has files, they are marked Approved. Review them first, or you'll approve old errors.

## How do you find and remove old copies in SharePoint?

Search for the document's title and one distinctive sentence from its text, then ask the owner which copy to keep. The content management assessment in SharePoint Advanced Management reports inactive sites and sites with one owner or none, but its documentation lists no duplicate file report.

Sort every copy into one of three groups:

- **Identical:** delete it and share the link, after checking retention rules.
- **Older:** archive it or delete it.
- **Different on purpose:** rename it so the scope is obvious, for example "Travel policy, Switzerland".

If a whole site is obsolete, Microsoft 365 Archive keeps its content, permissions and metadata, but nobody can open it until it's reactivated. Archived content can still turn up in end-user search. The full process is in [ROT data in SharePoint](https://www.m365.fm/community/u/mirko-p/blog/rot-data-sharepoint-find-and-retire/).

## How do you tell search and Copilot which source is official?

Create a Microsoft Search bookmark to guide people, and mark the site as authoritative to guide Copilot Search.

**Bookmarks.** Search admins and editors create them in the Microsoft 365 admin center. Microsoft suggests at least five keywords per bookmark. A reserved keyword triggers one specific bookmark only, which suits a term like "travel policy".

**Authoritative sites.** A SharePoint admin who is also a site collection admin can mark a site with PowerShell:

```powershell
Set-SPOSite -Identity "https://<tenant>.sharepoint.com/sites/<siteName>" -IsAuthoritative $true
```

Visual signals such as a "From your organization" label then identify trusted items. The limits matter: up to 100 sites, whole sites only, no personal sites, and up to 72 hours before a change shows. It also requires a Microsoft Copilot license. I wouldn't mark a site that mixes approved policies with drafts.

Marking a site doesn't remove competing copies. Copilot can surface content a user has permission to view, so I'd assume an old copy can still turn up. If wrong answers persist, work through [why Copilot gives outdated information](https://www.m365.fm/community/u/mirko-p/blog/copilot-outdated-information-fix/).

## How do you keep a single source of truth up to date?

Check ownership and access on a schedule, because both can drift when people change roles. Two policies in [SharePoint Advanced Management](https://www.m365.fm/entity/sharepoint-advanced-management/) help:

- **Site ownership policy:** set a minimum of two owners to find sites that depend on one person. Hard enforcement, such as read-only access, applies only to sites with no owner at all.
- **Site attestation policy:** asks site owners or admins every 3, 6 or 12 months to confirm that the site is still needed and its ownership, membership, permissions and sharing settings are appropriate.

For the accuracy of each document, use your review date column.

I'd also count the new copies found each quarter. If copies return, ask why people didn't trust the original, and fix that.

## Sources

- [Mark SharePoint sites as authoritative (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/sharepoint-authoritative-sites)
- [Set-SPOSite (Microsoft Learn)](https://learn.microsoft.com/en-us/powershell/module/microsoft.online.sharepoint.powershell/set-sposite?view=sharepoint-ps)
- [Data, privacy, and security for Microsoft Copilot (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/microsoft-365-copilot-privacy)
- [Information architecture in modern SharePoint (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/information-architecture-modern-experience)
- [Move or copy files in SharePoint (Microsoft Support)](https://support.microsoft.com/en-us/SharePoint/libraries/move-or-copy-files-in-sharepoint)
- [How versioning works in lists and libraries (Microsoft Support)](https://support.microsoft.com/en-US/SharePoint/lists/documents-and-library/how-versioning-works-in-lists-and-libraries)
- [Set default organization version limits (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/set-default-org-version-limits)
- [Require approval of items in a list or library (Microsoft Support)](https://support.microsoft.com/en-us/sharepoint/lists/documents-and-library/require-approval-of-items-in-a-list-or-library)
- [Add pictures or attach files to emails in Outlook (Microsoft Support)](https://support.microsoft.com/en-us/outlook/mail/add-pictures-or-attach-files-to-emails-in-outlook)
- [Manage bookmarks in Microsoft Search (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftsearch/manage-bookmarks)
- [Where Teams stores files (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoftteams/sharepoint-onedrive-interact)
- [Site ownership policy (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/site-ownership-policy)
- [Request site attestations (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/request-site-attestations)
- [SharePoint Advanced Management licensing (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-licensing)
- [SharePoint Advanced Management prerequisites (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-prerequisites)
- [Content management assessment (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/content-management-assessment)
- [Get ready for Copilot and agents with SharePoint Advanced Management (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices)
- [Microsoft 365 Archive overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/archive/archive-overview)
