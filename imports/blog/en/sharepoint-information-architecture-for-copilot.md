---
title: "SharePoint Information Architecture for Copilot: How to Fix It"
summary: "SharePoint information architecture organizes sites, navigation and metadata. Fix it for Copilot: align navigation, add columns, use hubs, target audiences."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [sharepoint, sharepoint-hub-sites, sharepoint-global-navigation, sharepoint-content-types, audience-targeting, copilot]
video: d9LumePYrIE
video_title: "AI Readiness: Fixing Your M365 Information Architecture"
video_date: 2026-11-26
keypoints:
  - "Microsoft names six elements of SharePoint information architecture: global, hub and local navigation, metadata, search and personalized content."
  - "In modern SharePoint, Microsoft doesn't recommend subsites. Create one site per topic, task or unit of work and connect sites through hubs."
  - "Columns and content types are the two most important metadata elements for organizing documents and pages in SharePoint."
  - "Every SharePoint navigation level is limited to 500 child links. Microsoft recommends no more than 100 sites per hub in navigation."
  - "Hub content is security trimmed, and associating a site with a hub doesn't change that site's permissions."
  - "Copilot can use column metadata as a retrieval signal when a user scopes a prompt to a specific SharePoint library or folder."
faq:
  - q: "Does Copilot read SharePoint metadata?"
    a: "Partly. Microsoft documents that when a user attaches a SharePoint library or folder in Copilot, associated column metadata can be used as a signal during retrieval. The library must stay searchable. Clean columns also help search refiners and Highlighted content web parts, which people use to find the same files."
  - q: "Should I delete all subsites before rolling out Copilot?"
    a: "No. Subsites remain a supported classic feature, and Copilot doesn't require a flat structure. Microsoft recommends one site per topic connected through hubs for new work. Convert subsite trees where reorganizations keep breaking links, starting with one high-traffic area."
  - q: "Can a site belong to more than one hub?"
    a: "No. A site can be associated with only one hub family at a time. Hubs can be connected to each other through hub-to-hub association or navigation links, and content from one site can still appear on several hubs through roll-up web parts."
  - q: "How do I keep a sensitive site out of Copilot answers?"
    a: "Copilot only grounds on content the user can already access, so fix permissions first. For truly sensitive sites such as payroll, admins can set Allow this site to appear in search results to No, which excludes the site from Microsoft Search and the semantic index."
---

SharePoint information architecture is how sites, navigation and metadata are organized so people and Copilot can find the current, correct file. Fix it in four steps: align global, hub and local navigation, add columns and content types to libraries, replace deep subsite trees with flat sites joined to hubs, and use audience targeting for role-specific content.

Copilot doesn't invent structure. It works with the content and signals your tenant already has, and it only surfaces what the user may access. If your intranet search fails today, Copilot answers built on the same content will disappoint too.

## What is SharePoint information architecture?

Information architecture (IA) is how content is structured, labeled and connected so it can be found. Microsoft lists six elements for modern SharePoint:

1. Global navigation (the SharePoint app bar)
2. Hub structure and hub navigation
3. Local site and page navigation
4. Metadata architecture
5. Search experiences
6. Personalized content (audience targeting)

These elements depend on each other. A mega menu doesn't help if every document is called "final v2".

IA is also shared work. In Microsoft's model, intranet owners set up global navigation with business owners and IT, hub owners manage hub navigation, site owners and content creators manage site navigation and content, and IT admins handle governance policies. Agree on the map before people start building sites.

## Why does information architecture matter for Copilot?

Copilot grounds answers in content the user can already access, so the quality of that content decides the quality of the answer. The semantic index builds an organization-wide index from text-based SharePoint Online files such as Word, PowerPoint, PDF and pages, and Microsoft states that indexing doesn't change access permissions.

Two details matter for IA work:

- When a user attaches a SharePoint library or folder in Copilot, or pastes its URL into the prompt, Copilot can use the library's column metadata as an extra signal to refine grounding and relevance. Microsoft documents this for library- or folder-scoped prompts in the web experience, and the site and library must stay searchable. Libraries with real columns give Copilot more to work with than a pile of folders.
- Admins can exclude a site from Microsoft Search and the semantic index by setting **Allow this site to appear in search results** to No. Microsoft suggests this only for sensitive data such as payroll or HR.

My rule of thumb: if a colleague outside the team can't find last year's travel policy in under two minutes with search and navigation, Copilot will likely return an outdated copy or nothing useful.

## How do global, hub and local navigation work together?

Global navigation shows the major areas of the whole intranet, hub navigation connects related sites, and local navigation moves people inside one site. Problems start when the three use different names for the same thing.

| Layer | Where it appears | Who owns it | Purpose |
|---|---|---|---|
| Global navigation | SharePoint app bar on modern sites | Intranet owner | Top-level areas such as home, news, policies and tools |
| Hub navigation | Below the suite bar, above local navigation | Hub owner | Related sites, for example all HR sites |
| Local navigation | Left on team sites, top on communication sites | Site owner | Pages, libraries and lists inside one site |

Global navigation requires a home site. On the home site, go to **Settings** > **Global navigation**, switch **Enable global navigation** to On, choose a navigation source and save. Microsoft notes that changes can take up to 24 hours to reach all users.

Every navigation type (site, hub, global and footer) is limited to 500 child links per level. Hub navigation can have up to three levels, and Microsoft recommends a maximum of 100 sites per hub when showing hub sites in navigation.

My recommendation: use the same label in all three layers. If global navigation says "HR", the hub shouldn't say "People Services" and the site shouldn't hide benefits under "Archive".

## How should you structure metadata in SharePoint?

Columns and content types are the two most important metadata elements in SharePoint. They drive filtering, sorting and search, and they affect compliance and retention policies.

Practical rules from Microsoft's guidance:

- Avoid folder structures with more than one or two levels of nesting. Deep folders make content hard to discover.
- Add topic-specific libraries with site columns instead of putting everything in the default Documents library.
- Add columns to the Site Pages library, so Highlighted content web parts can connect related pages by shared metadata.
- Define shared terms centrally with [managed metadata](https://www.m365.fm/entity/sharepoint-managed-metadata/) in the term store.

In practice, I make only four fields mandatory: content type, owner, status and region. A short required set gets filled in. A long one gets "n/a" in every field. A status column also lets you mark expired policies, which keeps them out of roll-ups and makes it obvious which version is current.

## Should you replace subsites with flat sites and hubs?

Yes, for new structures. Microsoft states that subsites aren't recommended in modern SharePoint and suggests one site per discrete topic, task or unit of work, connected through hubs, roll-up web parts and links.

Flat sites hold up better during reorganizations. Subsites are part of the URL, so restructuring them breaks links. Hubs model relationships as links instead of URL hierarchy, so you can move the HR site to a different hub without breaking links in Teams chats or emails. Each site can belong to only one hub family, but hubs can be associated with each other.

[Hubs](https://www.m365.fm/entity/sharepoint-hub-sites/) also roll up content. News, Highlighted content, Sites and Events web parts can show content from all sites in the hub, and associated sites are included in the hub's search scope. Roll-ups are security trimmed: users only see content from sites they can access, and associating a site doesn't change its permissions.

Don't try to flatten everything at once. Pick one high-traffic function, rebuild it as a standalone site joined to a hub, and use that as the pattern. The step-by-step move is in [replacing SharePoint subsites with hub sites](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-subsites-to-hub-sites/), and the terms are explained in [site collection vs site vs hub site](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-site-collection-vs-site-vs-hub-site/).

## How does audience targeting improve findability?

Audience targeting shows navigation links, web parts and news to specific groups, so each person sees content that applies to them. It works in global navigation links, hub navigation links and SharePoint web parts.

Audience targeting is not a security control. A hidden link still points to a site with its own permissions. Without targeting, a link to a private site is visible to everyone, including people who can't open it. Microsoft suggests adding "(restricted)", "(private)" or "(external)" to such link names if you don't target them.

My recommendation: target at group level for regions and roles, and leave personal quick links as a small extra. Many people never customize their intranet, so the defaults must already be right.

## Where should you start fixing SharePoint information architecture?

Run three short checks this week:

1. Open the app bar. Do the global links match your real top-level areas?
2. Pick one site. Can you reach its three most-used tasks in two clicks?
3. Pick one library. Are content type, owner and status filled in on most files?

Then deal with permissions, which IA alone doesn't fix. The [Copilot readiness checklist for SharePoint](https://www.m365.fm/community/u/mirko-p/blog/a-copilot-readiness-checklist-for-sharepoint/) covers oversharing and sensitivity labels.

## Sources

- https://learn.microsoft.com/en-us/sharepoint/information-architecture-modern-experience
- https://learn.microsoft.com/en-us/sharepoint/planning-hub-sites
- https://learn.microsoft.com/en-us/sharepoint/sharepoint-app-bar
- https://learn.microsoft.com/en-us/microsoftsearch/semantic-index-for-copilot
- https://learn.microsoft.com/en-us/sharepoint/managed-metadata
