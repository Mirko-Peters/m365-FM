# SEO metadata

| Field | Value |
|---|---|
| Meta title | SharePoint Findability: Fix Search in Microsoft 365 (50 characters) |
| Meta description | Why files go missing in SharePoint and Microsoft 365 search, how to measure findability with usage reports, and when to reindex. As of December 2026. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-search-findability/` |
| Main keyword | SharePoint findability |
| Search intent | Practical: "People in my organization can't find files in SharePoint and Microsoft 365 search. Why, how do I measure it, and what do I fix first?" Audience: SharePoint and Microsoft 365 admins, intranet owners, knowledge managers |
| Secondary keywords | SharePoint search not finding documents, Microsoft 365 search usage reports, abandoned queries, no result queries, reindex SharePoint site, managed properties refiners, Microsoft Search bookmarks, Viva Topics replacement, search tax |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3,821 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "improve findability in Microsoft 365 SharePoint search guide" and "Microsoft 365 search not finding documents SharePoint findability improve". Results split into two groups: Microsoft troubleshooting pages for missing results, and principle or vendor pages about "better search".

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| support.microsoft.com "Not getting the search results you're looking for in SharePoint?" | 700 | end-user causes: permissions, new content, major versions, wildcards, KQL syntax | no numbers, no admin measurement, no program |
| learn.microsoft.com "Search results are missing" troubleshooting (updated July 14, 2025) | 600 | exact site and library settings that hide content, Web Part indexing on subsites | no usage data, no content quality angle |
| pnp.github.io "Principles of Search" (community, undated) | 2,000 | ten principles of good enterprise search | no steps, no metrics, no Copilot, no reindex mechanics |
| techcommunity.microsoft.com and vendor posts (search snippets only) | n/a | individual fixes | anecdotal, often outdated (Viva Topics, Microsoft Search in Bing) |

**Gaps this article fills:** No ranking page connects the three things an admin needs: a diagnosis table that separates permission, crawl, setting and schema problems; the Microsoft usage reports that show what people search for and do not find; and a small program that fixes content, not only settings. This article also states what changed (Viva Topics retired, Microsoft Search in Bing retired, Restricted SharePoint Search retiring on January 31, 2027) and corrects the arithmetic in the course video. Information architecture for Copilot is left to the unit 13 article.

---

# SharePoint Findability: Why People Can't Find Files in Microsoft 365 Search and How to Fix It

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Most "search is broken" complaints are not search problems. People do not find a file because they lack permission to it, because it is not crawled yet, because a site or library is excluded from search, or because the content itself is duplicated, badly named and unowned [4][5][6]. Measure first with the Microsoft Search usage reports and the site-level search insights, which show abandoned and no-result queries [1][3]. Then fix content and structure, and reindex only after schema changes [7].

> **Key takeaways**
> - Search only shows content the user may open. Two people get different results for the same query [5][6].
> - Microsoft Search usage reports are in the Microsoft 365 admin center under **Settings > Search & intelligence > Insights**, with 28-day and 12-month views [1].
> - Site collection admins can see top, abandoned and no-result queries for a modern site under **Site settings > Microsoft Search > Configure search settings > Insights** [3].
> - Reindexing is for schema changes. Microsoft warns it "can cause a massive load on the search system" and the content is reindexed at the next scheduled crawl, not immediately [7].
> - Viva Topics retired in February 2025 and Microsoft Search in Bing on March 31, 2025 [10][11]. Restricted SharePoint Search stops working after January 31, 2027 [13].
> - Findability and Copilot quality depend on the same work: clean content, clear owners and correct permissions.

> **About this unit:** This is unit 10 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers why content is not found in SharePoint and Microsoft 365 search and how to measure and improve findability. The previous unit covers the [SharePoint permission audit](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-permission-audit/). The next unit covers [SharePoint Advanced Management](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/).

## What findability means

Findability is the chance that a person who needs a piece of content finds the right version of it in reasonable time. It is not the same as "search works". Search can work perfectly and still return ten files called "final", none of them current.

The first video in this unit, "How to Fix SharePoint Findability", splits the assessment into three layers:

| Layer | Question | Evidence |
|---|---|---|
| Structural (the "where") | Which sites, libraries and folders exist, how big, how old? | site inventory, last modified dates, storage |
| Behavioral (the "what") | Which files are opened, edited, shared and searched for? | usage reports, search queries, abandoned searches |
| Contextual (the "why") | Who owns it, which process needs it, which retention applies? | owner interviews, retention, compliance requirements |

Each layer alone misleads. A library can look perfect in an inventory and nobody opens it. A rarely opened library can still be the legal contract archive you must keep. The video's point holds: a clean site map shows where files should be, not whether people can use them.

## Two warnings about the course videos

The second video, "The Search Tax", states that 5,000 employees losing 10 minutes a day lose 20,000 hours a year. The arithmetic is wrong. 5,000 × 10 minutes is 50,000 minutes, or about 833 hours, per working day. With about 230 working days that is roughly 190,000 hours a year, close to 100 full-time people at 2,000 hours each. The same video quotes a 95 percent success rate for consumer search, 10 percent at work and 81 percent of employees interrupting a colleague. None of these figures is sourced in the video. Use your own measurements instead; this article shows where to get them.

The third video, "Viva Topics and Microsoft Search", describes Viva Topics curation. Microsoft retired Viva Topics in February 2025 [10]. The Topic Center became a normal SharePoint site, published topic pages became standard SharePoint pages that no longer update through AI, and AI-suggested topics nobody touched were removed [10]. Microsoft now recommends publishing knowledge in SharePoint, where Microsoft Search can find it and Copilot can use it [10]. The curation habits from that video, such as reviewing suggestions in the first week, merging duplicates and pinning the right files and people, still apply to SharePoint knowledge pages.

## Why content is not found: a diagnosis table

When someone says "search can't find it", work through the causes in this order. The first rows are the most common and the cheapest to check.

| Symptom | Likely cause | Check | Fix |
|---|---|---|---|
| One user finds the file, a colleague does not | permissions; search only returns items the user can view [5][6] | open the file's Manage Access | fix permission, not search |
| A brand-new file is missing | not indexed yet [5] | wait, then search again | wait for the next crawl; do not reindex the site |
| No file from a whole site ever appears | "Allow this site to appear in Search results" set to No [4] | **Site settings > Search and offline availability** | set to Yes; indexed at the next crawl [4] |
| One library never appears | "Allow items from this document library to appear in search results" set to No [4] | **Library settings > Advanced settings** | set to Yes [4] |
| Pages on a subsite with unique permissions are missing | Web Part indexing set to "Do not index Web Parts if this site contains fine-grained permissions" [4] | `<site>/_layouts/srchvis.aspx` | choose "Always index all Web Parts on this site" or restore inheritance [4] |
| Only older content of a file is found | search returns major versions only [5] | library versioning | publish a major version |
| Draft items missing | draft items are not crawled [4] | publishing status | publish |
| Filter on a custom column does nothing | no managed property, or not refinable [8] | search schema | map to a refinable managed property, then reindex [8] |
| Ten versions of "final" appear | no lifecycle, no owner, no metadata | the content, not search | owner, naming rules, archive |
| Query with quotes or brackets fails | KQL syntax error [5] | balanced brackets and quotes | correct the query |

The permission row deserves emphasis. If a file is found by its owner but not by the team, the problem is usually that it sits in someone's OneDrive or in a folder with broken inheritance. The [unit 9 article on SharePoint permission audits](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-permission-audit/) shows how to find those breaks at scale.

## Measure first: the search usage reports

You cannot improve findability you do not measure. Microsoft gives you two levels of reports.

### Tenant level: Microsoft Search usage reports

In the Microsoft 365 admin center, go to **Settings > Search & intelligence**, select the **Insights** tab and then **Summary** [1]. There are four report areas [1]:

- **User analytics:** how people use Microsoft Search and adoption across search applications.
- **Query analytics:** key query metrics and trends, including queries with no results and abandoned queries [2].
- **Connection analytics:** queries and clicks for results from your connections (connectors).
- **Answer analytics:** impressions and clicks for bookmarks, acronyms and Q&A.

Details to know, as of December 2026:

- Date ranges are the last 28 days or the last 12 months [1].
- The reports are available to search admins, search editors, global readers and global administrators [1].
- For privacy, filter combinations that show data for five or fewer people are not included [1][2].
- The query details table shows per query: users searched, users clicked, users with no clicks, users with no results and the top clicked result [2].
- The new query analytics does not show "Top 10 no-result queries" and "Top abandoned search terms"; Microsoft says you can still get those by switching to the old query analytics [2].

### Site level: search insights on a modern site

For a single site, site collection admins open **Site settings > Site collection administration > Microsoft Search > Configure search settings > Insights** [3]. The page shows query volume, top queries, abandoned queries (popular queries with low click-through), no-result queries and the impression distribution by result type [3]. A query counts as a top query when it is searched at least three times with a click on a result [3]. You can pick the past 31 days or past 12 months and download the data to Excel [3].

### What to read in the numbers

| Signal | What it usually means | First action |
|---|---|---|
| High no-result rate for a term | the content uses different words, or does not exist | add the term to the title or description, create a bookmark, or create the content |
| High abandoned rate | results exist but are not the right ones | check the top results; archive or rename the wrong ones |
| Same query, many users, top result is an old file | lifecycle problem | owner marks the current version, old one archived |
| Queries for a tool or site name | navigation gap | bookmark or link in navigation |

The first video suggests a one-week challenge: pick one site and track its use for seven days. That is a good start. For decisions, use 28 days so that weekly patterns even out.

## Fix structure and content before settings

The first video's strongest advice is that cleaning content often helps more than any search setting. Usage data shows which libraries people actually open. Put effort there first.

### Separate signal from noise

1. **Find inactive content.** Build a last-accessed or last-modified view for a set of sites. Define a review threshold that matches your retention rules.
2. **Mark it for review, not deletion.** The owner confirms what is outdated.
3. **Move confirmed old content out of the way.** A dedicated archive library or site keeps it retrievable without crowding results. For whole inactive sites, Microsoft 365 Archive moves a site into a colder storage tier; archived content is no longer directly accessible to anyone, and Microsoft states that Copilot is not trained on archived content [15]. Reactivated content cannot be archived again for 120 days [15]. Check the billing before you start; archive storage beyond the license quota is billed separately [15].
4. **Invest in the busy libraries.** Clear names, columns people filter by, and a "current version" signal.

### Structure that search can use

- **One site per purpose.** "Finance" with 40 libraries is harder to search than a finance hub with clear sites.
- **Columns for what people filter by:** customer, project, document type, status, year.
- **Titles that use the words people search for.** The query reports tell you which words those are. The first video's example: a team searches for "budget template", Finance stored the file as a planning document in a folder called "Planning", and the team ends up copying last year's version.
- **Owners with a review date** on key pages and libraries.

## Make columns searchable and refinable

If people need to filter results by a column, search needs a managed property for it.

How it works [8][9]:

- When you add a site column to a list or library and it contains values, search crawls it and automatically generates a crawled property, a managed property and the mapping between them [8].
- Auto-generated managed properties are case-sensitive; wrong casing in a REST query returns nothing [8].
- To use a column as a refiner or for sorting, map its crawled property to one of the unused refinable managed properties, for example `RefinableString00` to `RefinableString219`, and give it an alias [8].
- Change the schema at tenant level first: **SharePoint admin center > More features > Search > Open > Manage Search Schema** [8]. A site collection schema exists under **Site settings > Site Collection Administration > Search Schema** and applies only to that site collection [8].

After the mapping, the content must be recrawled. Search does not recrawl automatically when you change the schema [7][8]. That is the moment to reindex.

## When to reindex, and when not

Reindexing marks content as changed so that it is picked up again. It is meant for schema changes, such as a new mapping between crawled and managed properties [7].

Microsoft's caution: "Reindexing a site can cause a massive load on the search system. Don't reindex your site unless you've made changes that require all items to be reindexed" [7].

- **Site:** **Settings > Site settings > Search and offline availability > Reindex site**, then confirm [7].
- **Library or list:** **Library settings > Advanced settings > Reindex Document Library** (or **Reindex List**) [7].
- In both cases the content is reindexed during the next scheduled crawl. It is not immediate [7].

Do not reindex because one new file is missing. Wait for the crawl. Reindex a library rather than the whole site when only that library's schema changed. Finish all schema changes first, then reindex once [8].

Admins can also remove documents, pages or sites temporarily from search results "with immediate effect" [6]. Use that for content that must disappear now, such as a file published by mistake, while the owner fixes the permission or deletes the file.

## Curate: bookmarks and answers

Some searches have one right answer: the travel booking tool, the expense policy, the IT service desk. Curated answers help here.

- **Bookmarks** have a title, URL, keywords that trigger them and a category [11]. Search admins and editors create them in the Microsoft 365 admin center and can publish them or save them as drafts [11]. Microsoft notes that bookmarks also appear in Microsoft Teams search results, subject to a relevance threshold [11].
- **Recommended bookmarks** were retired together with Microsoft Search in Bing on March 31, 2025 [11].
- The **Answer analytics** report shows impressions and clicks for bookmarks, acronyms and Q&A, so you can see which answers are used [1].

Use the no-result queries as your bookmark backlog. Ten good bookmarks for the ten most frequent "where is" searches often help more than a redesign of the intranet.

## What changed: retired and retiring search features

Many findability guides are out of date. As of December 2026:

| Feature | Status | What to use instead |
|---|---|---|
| Viva Topics | retired February 2025 [10] | SharePoint pages for knowledge, Microsoft Search, Copilot [10] |
| Microsoft Search in Bing | retired March 31, 2025 [11] | Microsoft Search in Microsoft 365 apps |
| Recommended bookmarks | retired March 31, 2025 [11] | manually published bookmarks [11] |
| Restricted SharePoint Search | new enablement blocked since July 31, 2026; fully retired January 31, 2027; PowerShell cmdlets retired February 28, 2027 [12][13] | Restricted Content Discovery [12][13] |

Restricted SharePoint Search was an allow list of up to 100 sites for organization-wide search and, as a temporary measure, Copilot [12]. It was never a security boundary [12]. Microsoft will not migrate the settings automatically to Restricted Content Discovery, and "if no action is taken, restricted content may become discoverable after RSS retirement" [13]. If your tenant still uses it, plan the move now.

Restricted Content Discovery is a site-level setting that limits a site's content in organization-wide search and Copilot responses without changing permissions [14]. It is set with `Set-SPOSite -Identity <site-url> -RestrictContentOrgWideSearch $true` or in the SharePoint admin center [14]. It needs a Copilot license in the organization and SharePoint Advanced Management, does not work on OneDrive, and on sites with more than 500,000 items an update "could take more than a week to fully process" [14]. Microsoft calls it a temporary control and warns that excessive use reduces the completeness and relevance of search and Copilot results [14]. In other words: it hides a problem for a while. It does not fix findability, and it does not fix oversharing. The [unit 11 article](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/) covers it with the other SharePoint Advanced Management controls.

## A findability program in four steps

1. **Measure.** Pick five important sites. Export 28 days of search insights and usage. List the top no-result and abandoned queries [1][3].
2. **Structure.** One site per purpose, clear library names, columns for the attributes people filter by, refinable managed properties where needed [8].
3. **Curate.** An owner per knowledge area, a review date on key pages, bookmarks for the most frequent "where is" searches [11], and a clear "this is current" signal.
4. **Govern.** Retention for old versions, archive for inactive sites [15], and permissions that match the audience.

Repeat the measurement after 30 days. If the no-result rate for your top terms dropped and the top clicked result is the current file, the program works.

## Worked example: the missing budget template

A controller reports that nobody finds the new budget template.

1. **Check permission.** The template sits in the Finance site's "Planning" library. Members of the sales team have no access to that library. Search cannot show it [5][6]. Fix: move the template to a library shared with all budget owners.
2. **Check the words.** The site insights show "budget template" as a top abandoned query [3]. The file is called "FY27_PL_Input_v3.xlsx". Fix: rename to "Budget template FY2027", add a description.
3. **Check duplicates.** Search returns five older copies in team sites. Fix: owners archive them; the Finance owner adds a bookmark "Budget template" pointing to the current file [11].
4. **No reindex needed.** Nothing in the schema changed. The renamed file is picked up at the next crawl.
5. **Measure.** After 28 days, the query has clicks on the right file and no abandoned rate worth noting.

## Worked example: a "Department" refiner that does not work

An intranet owner added a "Department" column to all policy libraries and a refiner on the search page. The refiner shows nothing.

1. Search created an auto-generated managed property for the column, but it is not refinable [8].
2. The admin maps the column's crawled property to `RefinableString05` with the alias "Department" in the tenant search schema [8].
3. The admin reindexes only the policy libraries, not the whole intranet site, because only their schema changed [7][8].
4. After the next scheduled crawl, the refiner shows values [7].

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Reindexing the whole site for one missing file | heavy load, no faster result [7] | wait for the crawl; check permissions and settings |
| Treating findability as a search setting | the content stays duplicated and stale | owners, names, archive |
| Citing the "20,000 hours" figure from the video | the arithmetic is wrong | measure your own no-result and abandoned rates |
| Still planning a Viva Topics rollout | retired February 2025 [10] | SharePoint knowledge pages |
| Relying on Restricted SharePoint Search | stops after January 31, 2027, no automatic migration [13] | fix permissions; use Restricted Content Discovery only as a bridge [14] |
| Changing the schema at site level first | inconsistent results across sites | tenant schema first [8] |
| Expecting Copilot to fix search | Copilot uses the same content and permissions | clean content first |

## Limits and licensing (as of December 2026)

- **Usage reports:** 28 days or 12 months; groups of five or fewer people are suppressed [1][2].
- **Site search insights:** past 31 days or past 12 months [3].
- **Reindex:** happens at the next scheduled crawl, not immediately [7].
- **Refinable managed properties:** for example 220 `RefinableString` properties (`00` to `219`) [8].
- **Restricted Content Discovery:** requires Copilot licensing in the organization and SharePoint Advanced Management; SharePoint sites only [14].
- **Microsoft 365 Archive:** pay-as-you-go storage beyond the license quota; 120-day lock after reactivation [15].

## FAQ

### Why can't SharePoint search find my document?

The most common reasons are missing permission, content that is not indexed yet, a site or library excluded from search, or a draft that is not published [4][5]. Check them in that order before you reindex anything.

### How long until a new file shows up in SharePoint search?

Microsoft does not publish a fixed time. New content appears after the next scheduled crawl [5][7]. If it never appears, check the site and library search settings [4].

### Should I reindex a SharePoint site?

Only after a schema change, such as a new mapping of a crawled property to a managed property [7]. Microsoft warns that reindexing can cause a massive load on the search system [7].

### Where are the Microsoft 365 search usage reports?

In the Microsoft 365 admin center under **Settings > Search & intelligence > Insights** [1]. For one modern site, under **Site settings > Microsoft Search > Configure search settings > Insights** [3].

### What replaced Viva Topics?

Nothing with the same name. Microsoft retired Viva Topics in February 2025 and recommends publishing knowledge as SharePoint pages that Microsoft Search and Copilot can use [10].

### What is an abandoned query?

A popular query where people get results but rarely click any of them [3]. It usually means the results are there but are not the ones people need.

### Is Restricted SharePoint Search still available?

Only where it was enabled before July 31, 2026, when new enablement was blocked, and it stops working after January 31, 2027 [12][13]. Microsoft points to Restricted Content Discovery and does not migrate settings automatically [13].

## Conclusion and next steps

Findability is a content problem with a search symptom. Measure with the usage reports and site insights, fix permissions and settings that hide content, make the columns people filter by refinable, and curate the most frequent answers. Reindex only after schema changes. The same work makes Copilot answers better, because Copilot can only ground answers in content the user may open, and it repeats whatever disorder it finds.

Next steps:

1. Open the Query analytics report and list your top ten no-result and abandoned queries.
2. Fix the top five with owners: permission, title, duplicate or bookmark.
3. Check whether your tenant still uses Restricted SharePoint Search, and plan for January 31, 2027.
4. Continue with [unit 11 on SharePoint Advanced Management](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/), and read the [unit 13 article on information architecture for Copilot](https://www.m365.fm/learn/course/m365-administration-professional/information-architecture-for-copilot/) for site and metadata design.

Related reading on m365.fm: [ROT data in SharePoint: how to find and retire redundant, outdated files](https://www.m365.fm/community/u/mirko-p/blog/rot-data-sharepoint-find-and-retire/), [SharePoint usage reports: what Microsoft gives you and what is missing](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-site-usage-report/), [Restricted SharePoint Search: a bridge, not a fix](https://www.m365.fm/community/u/mirko-p/blog/restricted-sharepoint-search-a-bridge-not-a-fix/), [Restricted Content Discovery: what it hides and what it does not](https://www.m365.fm/community/u/mirko-p/blog/restricted-content-discovery-sharepoint-guide/) and the glossary entries [Microsoft Search](https://www.m365.fm/entity/microsoft-search/) and [Viva Topics](https://www.m365.fm/entity/viva-topics/). All units are on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Microsoft Search usage reports (last updated May 8, 2026). Microsoft Learn. https://learn.microsoft.com/microsoftsearch/usage-reports (S)
2. Microsoft Search usage report: query analytics (last updated June 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftsearch/queries-usage-reports (S)
3. View search usage reports in modern sites (footer: last updated November 28, 2022). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/view-search-usage-reports-modern-sites (S)
4. Search results are missing in SharePoint Online (last updated July 14, 2025). Microsoft Learn (troubleshooting). https://learn.microsoft.com/sharepoint/troubleshoot/search/search-results-missing (S)
5. Not getting the search results you're looking for in SharePoint? Microsoft Support. https://support.microsoft.com/office/not-getting-the-search-results-you-re-looking-for-in-sharepoint-d80687f7-1010-4e6d-add9-584b423289d9 (S)
6. Make sure content can be found (footer: last updated October 3, 2022). Microsoft Learn. https://learn.microsoft.com/en-us/SharePoint/make-sure-content-can-be-found (S)
7. Manually request crawling and reindexing of a site, a library or a list (last updated April 15, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/crawl-site-content (S)
8. Manage the search schema in SharePoint (footer: last updated May 29, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/manage-search-schema (S)
9. Overview of crawled and managed properties in SharePoint Online (footer: last updated March 10, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/SharePoint/crawled-and-managed-properties-overview (S)
10. Frequently asked questions about changes coming to Topics. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/topics/topics-changes-faq (S)
11. Manage bookmarks (Microsoft Search) (last updated May 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftsearch/manage-bookmarks (S)
12. Restricted SharePoint Search (footer: last updated July 6, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/restricted-sharepoint-search (S)
13. MC1395311: Microsoft SharePoint Online: Retirement of Restricted SharePoint Search (published June 18, 2026). Microsoft 365 message center, Microsoft 365 admin center > Health > Message center (sign-in required). Wording checked today in a public archive copy, because no public Microsoft Learn page states the 2027 dates yet. (S)
14. Restricted Content Discovery (last updated October 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery (S)
15. Overview of Microsoft 365 Archive (last updated October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/archive/archive-overview (S)

Competitor pages read for the competitive analysis (not cited in the article): pnp.github.io "Principles of Search" (S). Microsoft pages [4] and [5] also rank for the main keyword.

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 10 "Findability and search". Videos: DDZc1BrxqUQ "How to Fix SharePoint Findability" (three-layer model used, from the German transcript), U1IWw0bcBao "The Search Tax" (20,000-hour arithmetic wrong; 95%, 10%, 81% unsourced; flagged in the text; its "Cowork engine" and WorkIQ parts not used), lnA-DiS1RSk "Viva Topics curation" (product retired February 2025, flagged; curation habits kept).
- Boundaries: permission audits are unit 9; SharePoint Advanced Management and Restricted Content Discovery in depth are unit 11; information architecture for Copilot is unit 13. This article links to them.
- Deviation from the big guide `microsoft-365-administration-guide.md` (Unit 10): added usage reports [1][2][3], troubleshooting settings [4], search schema and refinable properties [8], Restricted SharePoint Search retirement dates [12][13], Restricted Content Discovery [14], Microsoft 365 Archive [15].
- Source [13] is now cited as the Microsoft 365 message center post itself (sign-in required). No public Microsoft page carries the January 31, 2027 and February 28, 2027 dates as of December 4, 2026: [12], [14] and the Microsoft Learn training module on Restricted SharePoint Search only state the July 31, 2026 enablement block, and [12] still lists the cmdlets without a retirement notice. Recheck in the admin center before publication and swap in a Learn page once one exists.
- [15] wording "end-user search" for archived sites is ambiguous; the article does not claim whether archived content appears in end-user search.
- Arithmetic check: 5,000 × 10 = 50,000 minutes = 833.3 hours per day; × 230 days ≈ 191,700 hours; ÷ 2,000 ≈ 96 FTE.
- Our recommendation, not from a source: the diagnosis order, the signal table, the four-step program and both worked examples (illustrative).
- Volatile: usage report features (old vs new query analytics) [2], RSS retirement [13], RCD requirements [14], Archive billing [15]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 10 section of `microsoft-365-administration-guide.md`, the German transcripts of DDZc1BrxqUQ and U1IWw0bcBao, the English summary of lnA-DiS1RSk and 15 sources opened today (Microsoft Learn and Support first).
- Re-verified: Viva Topics retirement [10], bookmarks and Microsoft Search in Bing [11], reindex steps and warning [7], immediate temporary removal [6]. New: [1] to [5], [8], [9], [12] to [15].
- Internal links checked in repo data: course page (3x), units 9, 11, 13; blog posts rot-data-sharepoint-find-and-retire, sharepoint-site-usage-report, restricted-sharepoint-search-a-bridge-not-a-fix, restricted-content-discovery-sharepoint-guide (all `status: approved`, `publish: true`); entities microsoft-search, viva-topics, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 3,819.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Restricted SharePoint Search: [12] (Learn) and the Learn training module confirm only the July 31, 2026 enablement block. January 31, 2027 and February 28, 2027 are only in message center post MC1395311 (published June 18, 2026); [13] now cites the message center itself instead of the third-party mirror. Open: replace with a Learn page once one exists.
- Viva Topics: [10] says February 2025 (no day); Topic Center and pages statements confirmed. No change.
- Word count (`wc -w`, H1 to end of conclusion): 3,821.
- No exam codes, no em dashes, no YouTube links added.

### Round B: critic/SEO/expert 2026-12-04
- Fixed the meta description character count in the SEO table (149, not 152).
- Checked: Updated/reading time line and About box (unit 10 of 20) present; short answer covers the search intent; meta title 50 characters; FAQ 7 questions; course page linked 2x; prev (unit 9) and next (unit 11) links correct; no repetition of the unit 9 permission scan.
- Word count (`wc -w`, H1 to end of conclusion): 3,821. No change.
- Open: 3,821 words is inside the 3,600 to 4,600 range but the shortest of the five.
- No exam codes, no em dashes, no YouTube links.
