---
title: "SharePoint Intranet Audit Checklist: Navigation, Metadata, Search"
summary: "A SharePoint intranet audit checklist: test global, hub and local navigation, metadata, search reports and audience targeting, then validate with real users."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [intranet, sharepoint, sharepoint-global-navigation, sharepoint-hub-sites, sharepoint-content-types, audience-targeting]
video: 3vl7utOpo9w
video_title: "Intranet Search That Works   Information Architecture, Metadata and Why Your SharePoint IA Is Failin"
video_date: 2026-12-08
keypoints:
  - "A SharePoint intranet audit checks the six information architecture elements Microsoft names: global, hub and local navigation, metadata, search and personalized content."
  - "Global navigation in the SharePoint app bar requires a home site and can take up to 24 hours to show for users after you turn it on."
  - "Every SharePoint navigation level is limited to 500 child links. For listing all hub sites in navigation, Microsoft recommends no more than 100 in practice."
  - "Site search usage reports list Top, Abandoned and No Results Queries and export the past 31 days or 12 months to Excel."
  - "Hub content is security trimmed, and associating a site with a hub doesn't change that site's permissions."
  - "Microsoft recommends card sorting for planning navigation, tree testing for proposed paths and usability testing with task-based scenarios."
faq:
  - q: "How often should I audit a SharePoint intranet?"
    a: "Microsoft calls intranets a constant work in progress and asks you to monitor and maintain the intranet as the organization changes. My rule of thumb: check search reports monthly, run the full checklist once a year, and run it again after every reorganization or merger."
  - q: "Who should own the intranet audit?"
    a: "Microsoft splits the work across roles. Intranet owners plan global and hub navigation with business owners and IT admins, hub owners manage hub content and navigation, site owners manage their own sites, and IT admins implement hubs and governance policies. One person should coordinate the audit and collect findings in a single backlog."
  - q: "Can I audit navigation without third-party tools?"
    a: "Yes. The navigation checks in this list only need the site settings, the app bar and a browser. Card sorting and tree testing work with paper cards or a spreadsheet of labels. Dedicated research tools make tree testing faster with many participants, but they aren't required."
  - q: "Why do users see different navigation links than I do?"
    a: "Usually because of audience targeting or permissions. Targeted links show only to members of the chosen groups, and hub roll-ups are security trimmed. Test with an account in the target group, and remember that changes to a group can take some time before targeting applies."
---

A SharePoint intranet audit tests whether people find content through navigation and search. Check six things: global navigation in the app bar, hub navigation, local site navigation, metadata in key libraries, search usage reports and audience targeting. Then validate with card sorting, tree testing and usability tests instead of trusting the site map.

Most intranets fail quietly. People stop using search, bookmark a few pages and send emails instead. An audit turns that quiet loss of trust into concrete fixes with owners.

## What does a SharePoint intranet audit check?

It checks the six information architecture elements Microsoft names for modern SharePoint: global navigation, hub structure, local site and page navigation, metadata, search experiences and personalized content. The elements depend on each other, so audit all six before fixing one.

| Element | What to check | Where | Owner | Red flag |
|---|---|---|---|---|
| Global navigation | App bar links cover broad categories | Home site, Settings, Global navigation | Intranet owner | Links mirror the org chart |
| Hub navigation | Consistent labels, scannable menu | Hub site navigation | Hub owner | More than 100 site links |
| Local navigation | Top tasks in few clicks | Quick launch or top menu | Site owner | Default links like Site contents still shown |
| Metadata | Columns and content types filled in | Library views | Site owner | Titles like "final_v2", empty status fields |
| Search | Failed and abandoned queries | Site search usage reports | Site owner, search admin | Same no-result query every month |
| Personalization | Targeting on key links and web parts | Navigation and web part settings | Intranet and hub owners | Links to sites users can't open |

For background on each element, see [SharePoint information architecture for Copilot](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-information-architecture-for-copilot/). This checklist tests what you already have.

## How do you audit global navigation in the SharePoint app bar?

Open the app bar on a modern site and check that global navigation shows a few tenant-wide categories. It requires a SharePoint home site and is turned on from the home site under **Settings**, **Global navigation**.

- Is **Enable global navigation** on, with the intended navigation source?
- Do the links describe broad destinations such as news, policies, tools and departments, or try to list every site?
- Are menu links for restricted areas audience targeted? Global navigation supports this.

Microsoft says changes can take up to 24 hours to reach users, so don't judge a fix the same day.

## How do you check hub and local navigation?

Compare labels across all three levels. If global navigation says "HR", the hub says "People services" and the site says "Employee hub", users get lost.

Hub navigation sits above each site's local navigation, is shared by all associated sites and can have up to three levels. Every navigation type is limited to 500 child links per level. If you list all hub sites in the navigation, Microsoft recommends no more than 100. Hub content is security trimmed, and associating a site with a hub doesn't change its permissions.

Local navigation sits on the left (quick launch) on team sites and at the top on communication sites. Microsoft notes that default links such as Documents, Pages and Site contents rarely help readers once a communication site launches.

My rule of thumb: count the clicks from a site's home page to its three top tasks. More than two clicks means the local navigation needs work. If deep subsite trees block this, plan the move described in [replacing subsites with hub sites](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-subsites-to-hub-sites/).

## How do you audit metadata in SharePoint libraries?

Pick the five busiest libraries and check for consistent column values. Microsoft calls columns and content types the two most important metadata elements for organizing documents and pages; they drive filtering, sorting and search.

- Required columns left empty or filled with placeholders
- A status or review date column, so outdated policies don't look current
- Content types applied, not just the default Document type
- Highlighted content web parts that filter on those columns and return items

My recommendation: make a small set mandatory, such as content type, owner, status and region. A short required list gets filled in. A long one gets skipped.

## Which search reports should an intranet audit include?

Include the site search usage reports of your home site and main hubs, under **Site settings**, **Site collection administration**, **Microsoft Search**, **Configure search settings**, **Insights**. They cover searches in modern sites.

- **Top Queries:** queries searched at least three times with a click on a result
- **Abandoned Queries:** popular queries with low click-through
- **No Results Queries:** popular queries that returned nothing

Export the past 31 days or 12 months to Excel and map each frequent failed query to the page that should answer it. Also check that key sites and libraries aren't excluded from search: **Allow this site to appear in Search results** and the library's **Allow items from this document library to appear in search results** must be set to Yes. Results are always security trimmed; these settings only decide what gets indexed. Detailed fixes are in [SharePoint findability](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-findability-fix-users-cant-find-files/).

## How do you check audience targeting and personalization?

On the home site and each hub, check whether [audience targeting](https://www.m365.fm/entity/audience-targeting/) is on for navigation and key web parts. It works on navigation links (including hub and footer menus), pages in a page library, the News, Highlighted content, Quick links and Events web parts, and Viva Connections Dashboard cards.

Targeting uses Microsoft Entra groups: security groups, Microsoft 365 groups and dynamic groups. Test with an account from each main audience. A frontline account that sees links to sites it can't open means targeting is missing. Microsoft advises against showing links to private sites people can't access.

## How do you validate the audit with real users?

Run the three tests Microsoft recommends for navigation:

1. **Card sorting** to plan or rework navigation labels
2. **Tree testing** to check whether people find items along the proposed paths
3. **Usability testing** with task-based scenarios

My rule of thumb for a task: "Find last year's travel policy." If someone outside the owning team can't do it in about 90 seconds, the architecture hides content. Repeat the tests after fixes and compare search reports a month later.

## How do you turn audit findings into fixes?

Log every finding in one backlog with element, evidence, owner and next step. Evidence is a screenshot, a failed query or a task testers couldn't finish.

| Finding | Element | Evidence | Owner | Next step |
|---|---|---|---|---|
| "Travel policy" returns nothing | Search | No Results Queries, last 31 days | Site owner | Fix title and metadata on the policy page |
| Hub menu lists every site | Hub navigation | Tree test: wrong paths | Hub owner | Group links into categories |
| Frontline users see HR admin links | Personalization | Frontline test account | Intranet owner | Add audience targeting |

My rule of thumb: fix the most frequent failed queries and top tasks first, then labels across navigation levels, then metadata. Search and navigation fixes show results within weeks. Metadata cleanup takes longer because owners must retag files.

## Sources

- https://learn.microsoft.com/en-us/sharepoint/information-architecture-modern-experience
- https://learn.microsoft.com/en-us/sharepoint/information-architecture-principles
- https://learn.microsoft.com/en-us/sharepoint/sharepoint-app-bar
- https://learn.microsoft.com/en-us/sharepoint/planning-hub-sites
- https://learn.microsoft.com/en-us/sharepoint/view-search-usage-reports-modern-sites
- https://learn.microsoft.com/en-us/sharepoint/make-site-content-searchable
- https://learn.microsoft.com/en-us/sharepoint/intranet-overview
- https://support.microsoft.com/office/target-content-to-a-specific-audience-on-a-sharepoint-site-68113d1b-be99-4d4c-a61c-73b087f48a81
