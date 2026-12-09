---
title: "Microsoft Copilot Search: What It Fixes and What It Can't"
summary: "Microsoft Copilot Search is the AI search tab in the Copilot app. What it finds, who gets it, and why it can't fix outdated, overshared or unlabeled content."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [copilot-search, microsoft-search, semantic-index, copilot-connectors, sharepoint]
video: U1IWw0bcBao
video_title: "The Search Tax: Why Your Company Loses 20,000 Hours a Year"
video_date: 2026-11-22
keypoints:
  - "Microsoft Copilot Search is an AI-powered search tab in the Microsoft Copilot app on desktop, web and mobile, for users with an eligible Microsoft Copilot license."
  - "Copilot Search returns emails, files, chats and meetings from Microsoft 365 plus content indexed through Copilot connectors, and can show an AI-generated Copilot Answer above the results."
  - "Microsoft Search stays free for Entra ID users, while Copilot Search requires a Microsoft Copilot license. Neither changes permissions."
  - "Excluding a SharePoint site from search also removes it from the semantic index. Microsoft offers no option to exclude it from only one of the two."
  - "Admins improve both experiences with bookmarks, acronyms and people answers in Microsoft 365 admin center under Settings > Search & intelligence."
  - "My rule of thumb: Copilot Search shortens the hunt, but only curated, current and correctly permissioned content shortens it reliably."
faq:
  - q: "Do admins have to turn on Microsoft Copilot Search?"
    a: "No. Microsoft states that no action is required by admins or users. If a user has an eligible Microsoft Copilot license, Copilot Search appears as a tab in the Microsoft Copilot app. Admins can still curate bookmarks and acronyms to improve results."
  - q: "Can Copilot Search find content in Salesforce, ServiceNow or Confluence?"
    a: "Yes, if the system is connected through a Copilot connector. Microsoft says Copilot Search supports all tenant-enabled connectors without extra setup. Users only see connector items that the source system's access control list allows them to see."
  - q: "Why does Copilot Search show an old draft instead of the final document?"
    a: "Copilot Search ranks what it is allowed to see. It doesn't know which version your organization treats as final unless the content shows it. Delete or archive outdated copies, add a status column or managed metadata, and create a bookmark for the authoritative file."
  - q: "Is Copilot Search available in US government clouds?"
    a: "It is available in GCC, but Microsoft lists several features as not yet available, such as the Copilot Search tab in the admin center and admin analytics in all US government clouds. Connectors in DoD and admin-ingested acronyms in GCC-High and DoD are listed with an estimated 2026 availability."
---

Microsoft Copilot Search is an AI-powered enterprise search tab in the Microsoft Copilot app that finds emails, files, chats, meetings and connected third-party content in one place, using natural language or keywords. It cuts the time spent hunting for information, but it can only rank what exists: duplicate drafts, overshared sites and stale files still produce wrong hits.

That limit is the real point of the "search tax" discussed in the video. A better search box helps, yet the cost of searching mostly comes from how content is stored, named and permissioned. This guide covers what Copilot Search does, how it differs from classic Microsoft Search, and which content fixes make it reliable.

## What is Microsoft Copilot Search?

Microsoft Copilot Search is a dedicated **Search** module in the Microsoft Copilot app, available on desktop, web and mobile for work or school (Entra) accounts. It appears automatically for users with an eligible Microsoft Copilot license, so admins don't have to turn it on. The [Copilot license types](https://www.m365.fm/community/u/mirko-p/blog/microsoft-copilot-license-types-and-requirements/) article lists which plans qualify. Microsoft describes it as the organizing layer for AI, while chat remains the workspace for doing the task.

Three capabilities define it:

- **Natural language and keyword queries.** Users can type "how do I file an expense report" or a short exact phrase.
- **Copilot Answers.** For some natural language queries, a short AI-generated answer, powered by Copilot Chat, appears above the results. It can include web content and optional connected services.
- **Curated answers.** Admin-defined acronyms, bookmarks and people answers appear for matching queries.

Microsoft states that Copilot Search follows the same data protection, privacy and security configuration as Microsoft Copilot. Answers and summaries link through to Chat, so a user can move from finding a document to working with it.

## Microsoft Copilot Search vs Microsoft Search: what's the difference?

Microsoft Search is the free, built-in search box in Outlook, SharePoint, Teams and the Microsoft 365 app. Copilot Search is the licensed, AI-first search experience in the Copilot app. Both include indexed connector content, and Microsoft Search only shows results a user already has access to.

| | Microsoft Search | Microsoft Copilot Search |
|---|---|---|
| Where | Search box in Microsoft 365 apps | Search tab in the Microsoft Copilot app |
| License | Available to unpaid Entra ID users | Eligible Microsoft Copilot license, no extra cost |
| Query style | Keyword-based | AI-powered semantic search, natural language and keywords |
| AI answer on top | No | Copilot Answer for suitable questions |
| Connector content | Yes, synced connectors, admin setup for verticals, no semantic search | Yes, all tenant-enabled connectors, with semantic search |
| Admin curation | Bookmarks, acronyms, answers, verticals | Bookmarks, acronyms, people |
| Setup | On by default | Appears automatically for licensed users |

My recommendation: treat them as one system. Bookmarks and connectors you set up serve both experiences, and a permission fix protects both.

## What does Copilot Search actually search?

Copilot Search covers Microsoft 365 content, such as emails, files, chats and meetings, plus third-party sources connected through [Copilot connectors](https://www.m365.fm/entity/copilot-connectors/). Microsoft lists more than 100 connectors in its catalog, support for custom connectors and hundreds more from software vendors.

Underneath sits the [semantic index](https://www.m365.fm/entity/semantic-index/), generated from Microsoft Graph content. Microsoft documents these behaviors:

- New documents in SharePoint sites that two or more users can access are indexed daily. Updates to already indexed documents are indexed immediately.
- PDF, PPTX and DOCX files up to 512 MB are supported.
- Copilot connector data is indexed at the tenant level only. Archived SharePoint content is not indexed.
- Results only surface if the user already has access, and the SharePoint site must remain searchable.

In my experience, when connector content shows up in search but not in Copilot, the cause is usually a visibility setting on the connection. I cover that case in [connector content in search but not in Copilot](https://www.m365.fm/community/u/mirko-p/blog/copilot-connector-content-in-search-but-not-in-copilot/).

## Why doesn't Copilot Search fix the search tax on its own?

Because search ranks what users are allowed to see, not what is true. If five versions of a contract sit in five libraries, Copilot Search can find all five, and a Copilot Answer may quote the wrong one.

The video frames the problem as an architecture issue, and I agree with the direction. Three content problems keep the search tax alive even with AI search:

1. **Redundant and outdated files.** Old drafts compete with the final version. Retire them with a process like the one in [ROT data in SharePoint](https://www.m365.fm/community/u/mirko-p/blog/rot-data-sharepoint-find-and-retire/).
2. **Missing metadata.** Without a status, owner or document type column, nothing marks the authoritative file. [Managed metadata](https://www.m365.fm/community/u/mirko-p/blog/managed-metadata-why-it-matters-for-search-and-copilot/) gives search and Copilot consistent terms to work with.
3. **[Oversharing](https://www.m365.fm/community/u/mirko-p/blog/what-oversharing-in-sharepoint-online-really-is/).** Microsoft Search doesn't change permissions. If a site is open to everyone, its content is findable by everyone.

There is no switch to hide a site only from AI. Microsoft states that excluding SharePoint content applies to both Microsoft Search and the semantic index at the same time. [Restricted SharePoint Search](https://www.m365.fm/community/u/mirko-p/blog/restricted-sharepoint-search-a-bridge-not-a-fix/) can buy time, but it does not replace fixing permissions.

## How do you make Copilot Search find the right document?

Curate the top answers, clean the sources behind them, and measure the result. Admins with the Search admin or Search editor role do the curation in the Microsoft 365 admin center under **Settings > Search & intelligence**.

- **Bookmarks** promote a specific page or tool for given keywords. Microsoft suggests at least five keywords per bookmark, titles of no more than eight words, and allows up to 5,000 bookmarks. A reserved keyword can trigger only one bookmark.
- **Acronyms** define internal terms so "QBR" or a project code returns an explanation.
- **People** answers show a colleague's role and place in the organization.
- **Connectors** bring line-of-business content into the same index instead of leaving users to open another tab.

My rule of thumb: start with the 20 questions your help desk or intranet team hears most often. Each one should end in a bookmark pointing to a single, current, owned document. If you can't name that document, the problem isn't search.

## How do you measure whether search got better?

Measure the time to a usable answer, not the number of searches. Pick one recurring task, such as a weekly status report or vendor review, and note how many folders, mailboxes and chats people open before they have the facts.

Repeat the same check after you add bookmarks and retire outdated content. Microsoft lists admin analytics reports for Copilot Search in its comparison table, so use them alongside your own before-and-after measurement.

## Sources

- [Microsoft Learn: Microsoft Copilot Search](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-search)
- [Microsoft Learn: Overview of Microsoft Search](https://learn.microsoft.com/en-us/microsoftsearch/overview-microsoft-search)
- [Microsoft Learn: Semantic indexing for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/microsoftsearch/semantic-index-for-copilot)
- [Microsoft Learn: Copilot connectors overview](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/overview)
- [Microsoft Learn: Set up Microsoft Search](https://learn.microsoft.com/en-us/microsoftsearch/setup-microsoft-search)
- [Microsoft Learn: Manage bookmarks](https://learn.microsoft.com/en-us/microsoftsearch/manage-bookmarks)
- [Microsoft Learn: Licensing for Copilot connectors and Microsoft Search](https://learn.microsoft.com/en-us/microsoftsearch/licensing)
