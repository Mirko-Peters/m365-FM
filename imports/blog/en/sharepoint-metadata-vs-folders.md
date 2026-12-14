---
title: "SharePoint metadata vs folders: when to use each"
summary: "SharePoint metadata vs folders: organize files with columns and content types, keep folders shallow and use them only for permissions or large libraries."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [sharepoint-managed-metadata, sharepoint-document-libraries, sharepoint-content-types, sharepoint-autofill-columns, semantic-index]
video: MvPEF4KYgHg
video_title: "Stop Using Folders   The Future of Graph Based Architecture"
video_date: 2026-12-03
keypoints:
  - "Microsoft Learn calls columns and content types the two most important metadata elements for organizing documents in a SharePoint site."
  - "Microsoft says folder structures with more than one or two levels of nesting create a significant discoverability burden and should be avoided."
  - "Folders are not banned: Microsoft notes they can help manage performance and security in document libraries."
  - "The decoded file path in SharePoint and OneDrive, folder path plus file name, can't exceed 400 characters."
  - "Inheritance can't be broken or restored on a list, library or folder that contains more than 100,000 items."
  - "The semantic index is generated from content in Microsoft Graph and only surfaces results a user already has access to."
faq:
  - q: "Can I use folders and metadata in the same SharePoint library?"
    a: "Yes. A library can hold folders and columns at the same time, and most real libraries do. A practical mix is one shallow folder level for permission or volume boundaries and columns for everything users filter, sort or search by."
  - q: "Does metadata make Copilot find files better than folders?"
    a: "Copilot grounds on content through Microsoft Graph and the semantic index, which work on file content and permissions rather than folder paths. Clear titles and consistent columns give search and Copilot better signals, but they don't replace permission hygiene or current, accurate content."
  - q: "Should I flatten all folders before a migration to SharePoint?"
    a: "Not blindly. Flatten deep trees that only exist to express a category, and turn that category into a column. Keep a folder level where it carries different permissions, and check paths against the 400-character limit before you move anything."
  - q: "Can AI fill in metadata so users don't have to tag files?"
    a: "Yes, with autofill columns. A saved prompt processes files created or uploaded to a library and writes the answer into a column. Microsoft recommends no more than 10 autofill columns per library and files no larger than 65 pages, and the feature needs pay-as-you-go billing."
---

SharePoint metadata vs folders comes down to one rule: use metadata (columns and content types) to organize and find files, and use folders only where you need a permission or volume boundary. Microsoft Learn says nesting beyond one or two folder levels creates a significant discoverability burden, and recommends topic-specific libraries with site columns instead of deep trees.

## What is the difference between SharePoint metadata and folders?

Folders answer "Where is this file stored?" Metadata answers "What is this file?" A folder is a physical container: a file lives in exactly one folder, and its path becomes part of its URL. Metadata is a set of properties stored in library columns, so one file can carry several values at once, such as client, document type, status and year.

Microsoft's information architecture guidance names columns and content types as "the two most important metadata elements" for organizing documents. The same page calls folders "a physical construct with limited flexibility". That is the core of the comparison. A contract can belong to legal, sales and a project at the same time. A folder forces you to pick one home, which is why people start saving copies into several folders, and copies drift apart.

| Criterion | Folders | Metadata (columns, content types) |
|---|---|---|
| A file belongs to | One location only | Many values at once |
| Finding files | Users must know the path | Filter, sort and search by value |
| Permissions | Can break inheritance at folder level | No permission boundary by itself |
| Path length | Each level adds to the 400-character limit | No effect on the path |
| Changing the structure later | Moving files changes URLs | Edit a column value |
| Effort for users | Pick a folder when saving | Fill in or confirm column values |
| Fit for search and Copilot | Path carries little meaning | Values describe what the file is |

## When should you use folders in SharePoint?

Use folders when you need a security boundary or a way to split a very large library. Microsoft says folders "aren't necessarily bad" and that they "can help you manage performance and security in your document libraries".

Two cases justify a folder level:

- **Different permissions.** A folder can stop inheriting permissions from the library. The documented limits apply: inheritance can't be broken or restored on a list, library or folder that contains more than 100,000 items, and Microsoft recommends staying under 5,000 unique permissions per list or library (the supported maximum is 50,000).
- **Very large libraries.** Microsoft lists folders, next to indexed columns and filtered views, as one way to manage how many items a view returns. The list view threshold limits how many items a single database operation can process, and views that return more than 5,000 items can hit it.

My rule of thumb: one folder level is a design decision, two is a warning sign, three means a category is hiding in the path and should become a column.

## Why is SharePoint metadata better than folders for findability?

Metadata is better for findability because users filter by what a file is instead of remembering where someone once put it. Microsoft states that metadata helps users filter and sort content within a list or library and also helps with search.

Deep folder trees also cause hard failures. The entire decoded file path, including the file name, can't exceed 400 characters in SharePoint and OneDrive. Every nested level with a descriptive name eats into that budget, which can show up as sync and migration errors. If you're planning a move, the [SharePoint path length checklist](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-url-length-limit/) helps you find the long paths first.

Microsoft's own alternative to nesting is concrete: instead of using only the default Documents library, add topic-specific libraries and use site columns to organize content within them. Content types then bundle the columns for a kind of document, such as a contract or an invoice. The article [Content types done right](https://www.m365.fm/community/u/mirko-p/blog/content-types-done-right/) covers how to plan them.

### Does managed metadata replace folders?

Managed metadata replaces the categorizing job of folders, not the permission job. A [managed metadata](https://www.m365.fm/entity/sharepoint-managed-metadata/) column lets users pick from a central term set, so "Legal", "legal-docs" and "Contracts 2024" become one term. The background is in [managed metadata for search and Copilot](https://www.m365.fm/community/u/mirko-p/blog/managed-metadata-why-it-matters-for-search-and-copilot/).

## Do folders matter for SharePoint search and Copilot?

Hardly, when it comes to finding files. Microsoft Graph and the semantic index find files by content and meaning, not by folder path. Microsoft describes the semantic index as "generated from content in Microsoft Graph". It creates vectorized indices, numerical representations in which semantically similar data points sit close together, so queries work beyond exact keyword matches.

Two facts matter for architecture decisions:

- The semantic index only surfaces results a user already has access to. Permissions still decide what Copilot and search can return.
- The organization-wide index is built from text-based SharePoint Online files. Microsoft says a user-level index will add text-based content the user creates or interacts with, such as email and documents they share or comment on.

So the folder no longer helps much with finding files, but it still matters for access. That is the real argument for flat, well-described libraries: the path adds little for search, while titles, columns and content describe the file. For the wider site design, see [SharePoint information architecture for Copilot](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-information-architecture-for-copilot/).

## Can AI fill in SharePoint metadata automatically?

Yes. Autofill columns use large language models to extract, summarize or generate content from files and save the answer into a library column. You write a prompt per column, and the system processes files created or uploaded to the library.

The documented limits keep expectations realistic:

- Supported column types include text, number, yes/no, date and time, choice, currency and managed metadata (term sets with up to 100 terms). Person or Group, Location, Image and Lookup columns aren't supported.
- Microsoft recommends no more than 10 autofill columns per library and files no larger than 65 pages.
- Changed documents are only reprocessed when a user does it manually, and encrypted files aren't analyzed.
- Subsites aren't supported, and billing runs through pay-as-you-go.

Microsoft also warns that AI-generated content might be incorrect, so check the results. My recommendation: start with one library where documents follow a pattern, such as invoices or contracts, and let autofill populate two or three columns that people actually filter by.

## How do you move from folders to metadata?

Move in small steps, library by library, and keep folders that carry permissions. A practical order:

1. List the folder levels and decide what each one really means (client, year, status, document type).
2. Create site columns or a content type for those meanings.
3. Fill the columns manually, by script or with autofill columns. Then build filtered views.
4. Flatten the categorizing folders and keep only permission or volume folders.
5. Teach users to filter and search instead of browsing. If leaders keep asking for "the latest version in folder X", the old habit returns.

## Sources

- https://learn.microsoft.com/en-us/sharepoint/information-architecture-modern-experience
- https://learn.microsoft.com/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-limits
- https://support.microsoft.com/en-us/office/manage-large-lists-and-libraries-b8588dae-9387-48c2-9248-c24122f07c59
- https://learn.microsoft.com/en-us/microsoftsearch/semantic-index-for-copilot
- https://learn.microsoft.com/en-us/microsoft-365/documentprocessing/autofill-overview
