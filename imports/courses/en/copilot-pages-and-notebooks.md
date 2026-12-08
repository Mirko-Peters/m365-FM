# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Pages vs Notebooks: When to Use Which (2026) (52 characters) |
| Meta description | Copilot Pages vs Notebooks, now Copilot Workspaces: what each does, how to set them up, sharing, storage, licenses and limits as of December 2026. (146 characters) |
| Slug | https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-pages-and-notebooks/ |
| Main keyword | Copilot Pages vs Notebooks |
| Search intent | Comparison and how-to: "What is the difference between Copilot Pages and Copilot Notebooks, which one do I use, and how do I set it up?" Secondary: "What happened to Copilot Notebooks?" (renamed Copilot Workspaces). Audience: Copilot users who want to keep and reuse results, project leads, admins who answer storage and compliance questions |
| Secondary keywords | Copilot Pages, Copilot Notebooks, Copilot Workspaces, Copilot Projects, Edit in Pages, Copilot notebook 300 files, audio overview Copilot, share Copilot notebook, where are Copilot Pages stored, Copilot Pages license, Researcher agent |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3,904 (`wc -w`, H1 to end of "Conclusion and next steps", after round B) |

# Competitive analysis

Checked on December 4, 2026, for "Copilot Pages vs Notebooks", "Copilot Pages vs Copilot Notebooks difference" and "Copilot Notebooks Workspaces" (web search, US results).

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| support.microsoft.com "Compare Microsoft Loop, Copilot Pages, and Copilot Notebooks" (November 2026) | 600 | official comparison of purpose, structure, storage and sharing | still says full notebooks are private, while the sharing page and the Workspaces page describe sharing; no setup steps, no limits |
| support.microsoft.com FAQ pages for Pages and Notebooks | 800 each | definitions, storage, accuracy notes | split across many pages; the Pages FAQ still names the old storage location |
| c-sharpcorner.com "A deep dive into Copilot Notebooks and Copilot Pages" (March 2026) | 400 | short comparison table | no sources, no licensing, no storage; states a 20-reference limit that Microsoft's current page does not (300 files) |
| office-watch.com "Copilot Notebooks is now Workspaces and Projects" (November 10, 2026) | 1,200 | explains the rename and the new Projects | news piece; no setup routine, no compliance view |

**Gaps this article fills:** one page that answers "Pages or Notebooks?" with the December 2026 names (Notebooks became Copilot Workspaces, Projects is the personal space), a decision table, a five-step notebook setup, sharing rules and their side effects, where content is stored now (OneDrive for Business for new content, a SharePoint Embedded container for legacy content), compliance support, licenses and limits. Every claim is checked against Microsoft pages opened on December 4, 2026.

---

# Copilot Pages vs Notebooks: When to Use Which

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Copilot Pages keeps one result: you turn a Copilot answer into a page you can edit, refine with Copilot and share. Copilot Notebooks keep a set of sources: you add the files, pages and links that matter, and Copilot answers only from them. As of December 2026, Microsoft is renaming Notebooks to **Copilot Workspaces**, a shared place for teams, and existing notebooks become workspaces automatically [1][3][6].

> **Key takeaways**
> - Use a Page for a durable output, such as a vendor comparison or a project brief. Use a Notebook (Workspace) for repeated work on a fixed set of sources [1][3][8].
> - Pages work for work accounts with SharePoint or OneDrive storage, even without a Microsoft 365 Copilot license [1]. Notebooks need a Microsoft Copilot or Copilot Chat license and a SharePoint or OneDrive service plan [3].
> - A notebook uses up to 300 files. For a SharePoint folder or site it picks the 300 most relevant files you can access, so add key files directly [3].
> - Sharing a notebook invites recipients to its linked files too, as far as your own sharing rights allow [5].
> - New Pages and Notebooks are stored in OneDrive for Business. Content created before November 2025 stays in a user-owned SharePoint Embedded container [9].
> - Deleting a page or notebook in the app is described as permanent; Microsoft's admin page points to the OneDrive recycle bin for current content. Treat deletion as final [3][9].

> **About this unit:** This is unit 6 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The unit shows how to turn chat answers into shared pages and how to ground answers in your own notebook. The previous unit is [Copilot in Teams and Designer](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-in-teams-and-designer/). The next unit is [Loop vs SharePoint vs Teams](https://www.m365.fm/learn/course/copilot-productivity-professional/loop-vs-sharepoint-vs-teams/).

## The problem both features solve

The first video of this unit calls it "the quiet problem of every AI chat": you get a good answer, scroll away, and it is gone. The other two videos (one is a shorter cut of the other) name a second problem: Copilot feels random until you give it a home. In a normal chat, Copilot draws on everything it can reach. It does not know that only five of your files matter.

Pages and Notebooks fix these two problems in different ways:

- **Pages** keep an *output*. The answer becomes a document you own.
- **Notebooks** keep an *input*. You decide which sources Copilot may read for one job.

Everything else in this unit follows from that difference.

## Pages vs Notebooks at a glance

| | Copilot Pages | Copilot Notebooks (now Copilot Workspaces) |
|---|---|---|
| What it is | An editable, shareable canvas made from Copilot answers [1][8] | An AI workspace that brings together your content and sources [3] |
| What Copilot uses | Your chat and the current content of the page [1] | Only the references you added [3] |
| What goes in | Copilot-generated text, tables and visuals [8]; pages can include interactive charts and dashboards [1] | Word, PowerPoint, Excel, PDF, Copilot pages, Loop and OneNote content, specific web URLs [3] |
| Structure | Flat; each page stands alone [8] | Grouped by project: pages, files and chats [8] |
| Typical use | Capture and refine one result, then share it [8] | Deep work, research and synthesis over a project [8] |
| Where you find it | Microsoft Copilot app or Copilot Chat; earlier pages in the Copilot Library [1][8] | Microsoft Copilot app, also in OneNote [3][4] |
| License (work account) | SharePoint or OneDrive storage; no Copilot license needed [1] | Microsoft Copilot or Copilot Chat license, plus SharePoint or OneDrive service plan [3] |
| Charts and images | Yes, charts, visuals and dashboards [1] | No charts, graphs or images inside the notebook [3] |

A simple rule: if you would otherwise copy the answer into Word, make a Page. If you keep re-attaching the same files to every prompt, make a Notebook.

## What changed in late 2026: Workspaces and Projects

As of December 2026, the names are moving. Microsoft's support page says: "Copilot Notebooks is now called Copilot Workspaces," a shared place where teams work with Copilot [6]. Key points from that page [6]:

- "Your existing notebooks automatically become workspaces." You do not need to move anything.
- Notebooks you shared stay shared; notebooks you never shared stay private.
- To invite people, select **Invite** in the upper-right corner of a workspace. Members can edit shared files and pages together and see each other's cursors.
- "Everything you could do in Copilot Notebooks still works in Copilot Workspaces."
- The rollout runs in phases starting late October 2026, so your tenant may still show "Notebooks."

Microsoft's Copilot blog (October 30, 2026, updated November 13) says Workspaces reached Frontier customers in October. Creating, editing and co-authoring Word, Excel and PowerPoint files inside a workspace also started in Frontier in October and rolls out worldwide in January 2027, with live cursors and presence [7].

**Projects** are the personal counterpart. "Projects are for your own work. A project keeps your chats, tasks, files, and results in one place" [6]. Projects reached Cowork in October 2026 and roll out in Copilot Chat from November [7]. In Copilot Cowork, projects hold related tasks, instructions and context and are "private to the individual creator" [12]. Cowork projects are covered in [unit 15, Copilot Cowork in practice](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-cowork-in-practice/).

This article uses "Notebook" as the main term, because most Microsoft help pages, the unit videos and many tenants still use it. Read it as "Workspace" where your app already shows the new name.

## Copilot Pages: make an answer durable

### Create a page

There are four ways in, as of December 2026 [1]:

1. **From a chat answer:** select the ellipsis (...) below the response, then **Edit in Pages**. Add it to a new page or an existing one.
2. **From a new chat:** select the plus button, hover over **More**, select **Draft page or code**, then describe the content.
3. **With the pencil button:** this creates a page that opens side by side with Copilot Chat.
4. **By asking:** prompts like "Create a page..." may create one automatically.

Sign in at copilot.cloud.microsoft to work with pages; earlier pages are in the Copilot Library [1]. Microsoft notes that the new Home experience is still rolling out, so menus may look different [1].

### Work on a page with Copilot

Chat and page sit side by side. You can ask Copilot to update the page or add new content, ask questions about the page (Copilot answers from what is currently on it), and edit the page yourself at any time [1]. That loop is the real value: talk, change, check.

Prompts that work well on a page:

- "Shorten section 2 to five bullets. Keep all numbers."
- "Add a table comparing price, contract length and support hours for both vendors."
- "Which statements on this page have no source? List them."
- "Rewrite the summary for a manager who has two minutes."

### Share and co-edit

You can share a page with colleagues and co-create in real time; you and others can also ask Copilot and agents to update it [1]. Copilot Pages are .page files with the same capabilities as Loop pages, so a shared link can open in the Loop app [2].

**How to use a page well (our recommendation):**

1. Give it a clear name: "Vendor comparison, CRM, Q1 2027, draft."
2. Delete what you cannot verify. Microsoft says answers "may not always be accurate" and should be checked before you act on them [2].
3. Share it with the two or three people who need it, not with the whole department.
4. When it becomes a decision, move the content into the official document or SharePoint page that has an owner. Microsoft links help articles for turning a page into a Word document or a PDF from the Pages help [1].

A page is a working draft. Do not let it become the only copy of a decision that twelve people depend on.

## Copilot Notebooks: give Copilot a smaller world

### Create a notebook

Steps as of December 2026 [4]:

1. Go to m365.cloud.microsoft and select **Notebooks** in the left navigation. If it is not there, open the app launcher and select **Workspaces**.
2. Select **Notebooks** > **All notebooks** > **New notebook**, or the plus button next to **Notebooks**.
3. Enter a name.
4. Under **Add content to References**, add sources: filter by All, Files, Meetings, Emails or Sites; search by name; upload; pick from OneDrive; or drag and drop.
5. Select **Create**.

The same notebook opens in the Copilot app and in OneNote, which offers a fuller workspace view [3][4].

### What Copilot reads in a notebook

This is the point of the feature. Copilot does not access your entire OneDrive, your email, Teams chats or the web inside a notebook. It "only uses the references you've added to the notebook to generate responses" [3]. Web content counts only when you add a specific URL [3].

Limits that matter [3]:

- Copilot uses up to 300 files per notebook.
- For a SharePoint folder or site, it selects the 300 files most relevant to your prompt among those you can access. Add important files directly.
- You can't create charts, graphs or images inside the notebook.
- Custom instructions can set tone or format.
- Audio overviews are limited to English, Spanish, Japanese, French, German, Portuguese, Italian and Chinese.

The notebook video says the references stay live, so Copilot reads the latest version of a SharePoint file a colleague updated. Microsoft's pages opened for this article do not state this, so test it with one file before you rely on it.

### Set up a project notebook in five steps (our recommendation)

1. **Name it after the project.** "Office move Hamburg 2027" helps both you and Copilot's file suggestions.
2. **Add five to ten defining files:** brief, plan, budget, risk log, last status report.
3. **Leave out drafts and old versions.** A notebook with last quarter's plan will quote last quarter's plan.
4. **Write instructions:** "Current plan is Plan_v4. Budget figures come only from Budget_2027.xlsx. Answer in bullets and name the source file for each fact."
5. **Test with three questions you can answer yourself,** such as "What is the current go-live date?" Check the citations.

Good notebook prompts:

- "What changed between the last two status reports?"
- "List all risks with owner and mitigation, from the risk log only."
- "Draft this week's status report in the same structure as last week's."
- "Summarize the latest reference updates and create discussion points for a team meeting" (a Microsoft example [4]).

When an answer is worth keeping, turn it into a Page. That is where the two features meet. For more project patterns, see our posts [Copilot Notebooks for Every Project](https://www.m365.fm/community/u/mirko-p/blog/copilot-notebooks-for-every-project-how-to-use/) and [Copilot Notebooks: Combine Files, Emails and Meetings in One Project](https://www.m365.fm/community/u/mirko-p/blog/copilot-notebooks-combine-files-mail-meetings-project/).

### Share a notebook

Open the notebook, select **Share** in the upper-right corner, enter names or email addresses and select **Invite** [5]. In the renamed experience the button is **Invite** [6]. Side effects [5]:

- Recipients are automatically invited to all linked files, so Copilot can answer for them right away.
- That only works for files you have sharing rights to; otherwise recipients must request access.
- Premium sources (Teams, SharePoint and OneDrive content, internal URLs) are accessible only to Microsoft Copilot users.
- If the notebook contains a OneNote section or page, share the whole OneNote notebook.

Read the reference list before you share. Sharing a notebook can widen access to every file in it. Microsoft's own comparison page still says "full notebooks are private" [8]; the sharing and Workspaces pages describe sharing [5][6]. Check what your tenant shows.

## Where Pages and Notebooks are stored

This is the question admins ask first, and Microsoft's pages changed during 2026.

| Content | Storage as of December 2026 | Quota | When the owner leaves | Recycle bin |
|---|---|---|---|---|
| Pages and Notebooks created since November 2025 | OneDrive for Business [9] | User's OneDrive storage [9] | OneDrive deletion lifecycle [9] | OneDrive recycle bin [9] |
| Legacy Pages and Notebooks (before November 2025) | User-owned SharePoint Embedded container shared with Loop My workspace [9][11] | Organization's SharePoint quota; container max 25 TB [9] | Container scheduled for deletion; one manual handoff step, optional permanent reassignment [9] | No end-user recycle bin for legacy notebooks [9] |

Note: the Pages FAQ still says a page "is saved as a .page file in a new user-owned SharePoint Embedded container" [2]. The admin page on storage, updated November 14, 2026, is the more specific source and is used here [9].

**Compliance support** for Pages and Notebooks, as of the Microsoft summary [10]:

| Capability | Status |
|---|---|
| Sensitivity labels | Copilot Pages only; Notebooks have no container labels |
| Retention policies | Supported via "All SharePoint Sites" |
| Retention labels | Limited manual application |
| eDiscovery | Supported |
| Legal hold | Supported |
| DLP | Supported with policy tips |
| Information barriers | Not supported for content in SharePoint Embedded containers |

**Admin controls:** to stop new Pages and Notebooks, disable the Copilot Pages/Notebooks creation policy; for legacy containers, disable both the Loop and the Copilot Pages/Notebooks creation policies for the same user [9]. If you need information barriers, Microsoft suggests disabling Pages and Notebooks [10]. Storage choices between Loop, SharePoint and Teams are the topic of [unit 7](https://www.m365.fm/learn/course/copilot-productivity-professional/loop-vs-sharepoint-vs-teams/).

## Researcher and Analyst: when a page is not enough

Two built-in agents produce heavier results that often end up on a page. **Researcher** handles deep, multi-step research with citations, using Microsoft Graph, connectors and the Bing index. Simple queries typically take under five minutes, complex ones 10 to 45 minutes, with a maximum of 25 queries per user per month as of December 2026 [13]. **Analyst** calculates statistics, finds trends and outliers in Excel, CSV and other data, and returns a plain-language report with charts and tables; you find it under **Agents** in the left navigation [14]. Admins can block both [13].

Use Researcher for a cited report and Analyst for numbers. Save the result as a Page if others need it. Automating such reports is the topic of [unit 14](https://www.m365.fm/learn/course/copilot-productivity-professional/automate-reports-with-copilot/).

## Which tool for which job?

| You want to | Use | Stays where |
|---|---|---|
| Ask a quick question or draft something once | Copilot Chat | Chat history |
| Keep and co-edit one result | Copilot Pages [1] | OneDrive for Business (new content) [9] |
| Work repeatedly with a fixed set of sources | Notebook / Workspace [3][6] | OneDrive for Business (new content) [9] |
| Keep your own chats, tasks and files together | Project [6][12] | Your project, private to you [12] |
| Get a cited multi-source report | Researcher [13] | Chat, then a Page |
| Calculate trends from a spreadsheet | Analyst [14] | Chat, then a Page or the workbook |
| Store the official record | Word file or SharePoint page | A SharePoint site with an owner |

## Worked example 1: a vendor comparison that becomes a decision

**Situation.** A team lead must recommend one of two CRM vendors by Friday.

1. In Copilot Chat she asks: "Compare vendor A and vendor B on price, contract terms, support and data residency. Use the two offer PDFs I attach. Table first, then risks."
2. She selects the ellipsis under the answer and **Edit in Pages** [1].
3. On the page she asks: "Which statements have no source in the PDFs?" She deletes two claims she cannot verify.
4. She shares the page with the purchasing lead and the IT architect. Both add comments and a row on integration effort.
5. On Thursday she copies the final table into the decision memo in the team's SharePoint library, where the record has an owner and retention. The page stays a working draft.

## Worked example 2: a project notebook for a weekly status report

**Situation.** A project manager writes the same status report every Monday from the same eight files.

1. She creates a notebook "ERP rollout 2027" and adds the charter, plan, budget workbook, risk log, the last two status reports and two steering committee minutes [4].
2. She writes instructions: "Plan_v6 is current. Budget only from Budget_2027.xlsx. Bullets, source file per fact."
3. Every Monday she asks: "Draft this week's status report in the structure of the last one. Mark anything that changed since last week."
4. She checks each fact against the cited file, fixes two dates, and saves the result as a Page to share with the steering committee.
5. Before she invites a new team member to the notebook, she reviews the reference list, because sharing invites the recipient to linked files too [5].

## Common mistakes

| Mistake | Why it hurts | Fix |
|---|---|---|
| Leaving good answers in chat history | They are hard to find later | Use **Edit in Pages** right away [1] |
| Treating a page as the official record | Lifecycle follows one user's account [9] | Move final results into an owned document |
| Adding a whole SharePoint site to a notebook | Copilot picks only the 300 most relevant files [3] | Add key files directly |
| Keeping old versions in the notebook | Copilot quotes what you gave it | Remove drafts and outdated plans |
| Asking a notebook for a chart | Notebooks can't create charts or images [3] | Ask on a Page or use Analyst [1][14] |
| Sharing a notebook without reading the references | Recipients get invited to linked files [5] | Review the list first |
| Deleting a notebook "to tidy up" | Deletion is described as permanent [3] | Delete only what you are sure about |

## Limits and licensing as of December 2026

- **Pages:** available to work accounts with SharePoint or OneDrive storage, including users without a Microsoft 365 Copilot license; for personal accounts with Microsoft 365 Personal, Family, Premium or Pro [1].
- **Notebooks:** available to Microsoft Copilot and Copilot Chat licensed users; creating one requires a SharePoint or OneDrive service plan; also available to Microsoft 365 Personal, Family, Premium and Pro subscribers [3].
- **Rename:** Notebooks to Workspaces rolls out in phases from late October 2026, starting with Frontier customers [6][7].
- **Notebook limits:** 300 files used for answers, no charts or images, audio overviews in eight languages [3].
- **Researcher:** 25 queries per user per month [13].
- **Deletion:** "Deleting a Copilot page or notebook is currently permanent and can't be undone"; a recycle bin was announced as in development [3]. The admin storage page lists the OneDrive recycle bin for current content [9].
- **Compliance:** sensitivity labels only on Pages; no information barriers [10].

## Notes on the unit videos

The Pages video says pages are stored as a file "in your own storage" and in SharePoint Embedded. For content created since November 2025, Microsoft's admin page now names OneDrive for Business [9]. The video also says shared pages inherit the sensitivity label of the most sensitive source and that guests can't open shared pages; the Microsoft pages opened for this article do not confirm either, so check your tenant. The notebook videos send you to "m365cloud.microsoft"; the address is m365.cloud.microsoft [4]. All three videos say "Notebooks"; in many tenants the feature now appears as Workspaces [6].

## Unit 6 checklist

- [ ] I saved one useful answer with **Edit in Pages** and shared it with two people
- [ ] I built one notebook with no more than ten curated files and written instructions
- [ ] I tested the notebook with three questions I can answer myself
- [ ] I know whether my tenant shows Notebooks or Workspaces
- [ ] I review the references before I share a notebook
- [ ] I moved one finished result into an official, owned document

## FAQ

### What is the difference between Copilot Pages and Copilot Notebooks?

A Page holds one result that you edit and share with Copilot's help [1]. A Notebook holds a set of sources, and Copilot answers only from those references [3]. Microsoft describes Pages for capturing and refining Copilot output and Notebooks for deep work, research and synthesis [8].

### What happened to Copilot Notebooks?

As of December 2026, Copilot Notebooks is being renamed Copilot Workspaces. Existing notebooks become workspaces automatically, sharing stays as it was, and the features remain [6]. Personal work moves to Projects [6].

### Do I need a Copilot license for Copilot Pages?

No, not for a work account with SharePoint or OneDrive storage. Microsoft says Pages is available "including ones without a Microsoft 365 Copilot license" [1]. Notebooks need a Microsoft Copilot or Copilot Chat license [3].

### How many files can a Copilot notebook use?

Up to 300 files. For a SharePoint folder or site, Copilot selects the 300 most relevant files you can access, so add the important ones directly [3].

### Where are Copilot Pages stored?

As of December 2026, new Pages and Notebooks are stored in OneDrive for Business and count against the user's OneDrive storage. Content created before November 2025 stays in a user-owned SharePoint Embedded container [9].

### Can I share a Copilot notebook?

Yes. Select **Share** (or **Invite** in Workspaces), enter names and invite them. Recipients are automatically invited to the linked files you have permission to share [5][6].

### Does a Copilot notebook search my email and Teams chats?

No. Copilot uses only the references you add to the notebook, not your entire OneDrive, email, Teams chats or the web [3]. You can add specific meetings, emails or web URLs as references [3][4].

## Conclusion and next steps

Pages and Notebooks solve two different problems. Pages keep an answer: one result you edit, check and share. Notebooks, now Copilot Workspaces, keep the sources: a small, curated world in which Copilot answers only from what you chose. Use both together: work in the notebook, keep the result on a page, and move the final version into an owned document.

Your next steps:

1. Turn one useful answer from this week into a Page and share it.
2. Build one notebook for your current project with five to ten files and short instructions.
3. Check whether your tenant already shows Workspaces and Projects.
4. Admins: confirm the creation policy, the storage location and how departures are handled.
5. Continue with [unit 7, Loop vs SharePoint vs Teams](https://www.m365.fm/learn/course/copilot-productivity-professional/loop-vs-sharepoint-vs-teams/), to decide where shared work should live. For what Copilot can and cannot see in your files, see [unit 10](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/); for better prompts on pages and notebooks, [unit 3](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-prompts-that-save-time/).

All units, videos, the final test and the certificate are on the [course page](https://www.m365.fm/learn/course/copilot-productivity-professional/). Related terms: [Copilot Pages](https://www.m365.fm/entity/copilot-pages/), [Copilot Notebooks](https://www.m365.fm/entity/copilot-notebooks/), [SharePoint Embedded](https://www.m365.fm/entity/sharepoint-embedded/), [Researcher agent](https://www.m365.fm/entity/copilot-researcher-agent/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

All sources opened and checked on December 4, 2026 (S).

1. Get started with Microsoft Copilot Pages (updated November 18, 2026). Microsoft Support. https://support.microsoft.com/en-US/microsoft-copilot/using-copilot-pages (S)
2. Frequently asked questions about Microsoft 365 Copilot Pages (updated December 3, 2026). Microsoft Support. https://support.microsoft.com/en-US/microsoft-365-copilot/frequently-asked-questions-about-microsoft-365-copilot-pages (S)
3. How Microsoft Copilot Notebooks works (November 2026). Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/how-microsoft-365-copilot-notebooks-works (S)
4. Get started with Microsoft Copilot Notebooks (December 2026). Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-microsoft-365-copilot-notebooks (S)
5. Share a Microsoft Copilot Notebook (November 2026). Microsoft Support. https://support.microsoft.com/microsoft-365-copilot/share-a-microsoft-365-copilot-notebook (S)
6. Copilot Notebooks is now Copilot Workspaces (updated November 6, 2026). Microsoft Support. https://support.microsoft.com/microsoft-365-copilot/copilot-notebooks-to-copilot-workspaces (S)
7. What's New in Microsoft Copilot: October 2026 (published October 30, 2026; updated November 13, 2026). Microsoft Copilot Blog, Microsoft Tech Community. https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/what%E2%80%99s-new-in-microsoft-copilot--october-2026/4568528 (S)
8. Compare Microsoft Loop, Copilot Pages, and Copilot Notebooks (November 2026). Microsoft Support. https://support.microsoft.com/en-US/Microsoft-365-Copilot/compare-microsoft-loop-copilot-pages-and-copilot-notebooks (S)
9. Storage for Copilot Pages and Copilot Notebooks (last updated November 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/loop/cpcn-storage (S)
10. Compliance summary for Copilot Pages and Copilot Notebooks (last updated July 6, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/loop/cpcn-compliance-summary (S)
11. Overview of Loop storage (last updated June 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/loop/loop-workspaces-storage-permission (S)
12. Use projects in Copilot Cowork (last updated October 27, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/cowork/cowork-projects (S)
13. Microsoft Copilot Researcher agent frequently asked questions (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/faq-researcher (S)
14. Get started with Analyst in Microsoft 365 Copilot. Microsoft Support. https://support.microsoft.com/Microsoft-365-Copilot/get-started-with-analyst-in-microsoft-365-copilot (S)

# Editorial notes

- Unit 6 of 20, course `copilot-productivity-professional`, videos e2tovymugPs (Copilot Pages, 14:00), dH82ii6hVHI and DTvI_G9q7oQ (Copilot Notebooks, 14:00 each; one is a shorter cut). The site embeds them before the first H2; no YouTube links in the text.
- Main keyword "Copilot Pages vs Notebooks" (comparison intent). Blog posts on Notebooks target narrower how-to intents and are linked. Unit 5 owns Teams and visuals, unit 7 owns Loop/SharePoint/Teams storage decisions, unit 14 owns report automation, unit 15 owns Cowork projects; this article only points to them.
- Practical guidance without a Microsoft source is marked as our recommendation: page habits, five-step notebook setup, prompts (except the Microsoft example), both worked examples (illustrative).

## Review log

### Round 1: draft 2026-12-04

- Read the brief, the unit 6 section, sources [26] to [30] and the fact-check log of the big article "How to Use Microsoft 365 Copilot", and the German transcripts of the Pages and Notebooks videos.
- Re-opened every source today. **Corrections against the big article:** (1) storage: the big article says Pages and Notebooks live in a user-owned SharePoint Embedded container [old 30]; Microsoft's storage page [9] (November 14, 2026) says new content is stored in OneDrive for Business and only content created before November 2025 stays in that container. The big article's Unit 6 and its storage table should be updated. (2) Rename: Notebooks is now Copilot Workspaces, with Projects for personal work [6][7]; the big article does not mention this. (3) Audio overview languages are now eight, including Japanese, French, Portuguese, Italian and Chinese [3].
- Conflicting Microsoft statements, flagged in the text: Pages FAQ [2] still names the SharePoint Embedded container; comparison page [8] still says full notebooks are private, while [5] and [6] describe sharing; [3] calls deletion permanent while [9] lists the OneDrive recycle bin for current content.
- Source [7] was a public mirror of the Microsoft 365 message center; replaced in round A by the Microsoft Copilot Blog.
- Not claimed because no opened source states it: label inheritance from sources, guest access to pages, live updating of notebook references, Projects licensing, Analyst licensing.
- Checked: no exam codes, no Microsoft certification wording, no em dashes, no YouTube links. Internal links: course page (3), units 3, 5, 7 (2), 10, 14, 15; blog posts verified in `imports/blog/en/` (author mirko-p); entities `copilot-pages`, `copilot-notebooks`, `sharepoint-embedded`, `copilot-researcher-agent`, `mirko-peters` verified in `data/entities.json`.
- Open: recheck Workspaces rollout and naming in January 2027; if "Notebooks" disappears from Microsoft help pages, consider a title update ("Copilot Pages vs Workspaces") while keeping the slug.

### Round A: fact check 2026-12-04

- Re-opened [6] (rename, Invite, Projects, rollout from late October 2026), [8] (comparison ratings, "full notebooks are private"), [9] (OneDrive for Business since November 2025, legacy container, 25 TB, recycle bin, policies), [10] (compliance table), [13] (25 Researcher queries per month, run times, admin block). All claims confirmed.
- Replaced [7] (mc.merill.net mirror of MC1559638) with Microsoft's Copilot Blog "What's New in Microsoft Copilot: October 2026". Removed the MC-only claims (activity feed, suggested workspaces, group ownership, worldwide start December 2026); now states Frontier rollout in October 2026, Office file editing in workspaces worldwide from January 2027, Projects in Copilot Chat from November.
- Consistency: unit 7 now uses the same storage split (OneDrive for Business since November 2025, legacy container before).
- `wc -w` H1 to end of conclusion: 3904.

### Round B: critic/SEO/expert 2026-12-04

- Short answer covers the main keyword intent (difference, which to use, rename to Workspaces) before the first H2; no change needed.
- SEO: meta title 52 and description 146 characters (counts corrected); keyword in H1, intro and H2s; 7 FAQs; course page linked 3 times; prev unit 5 and next unit 7 links correct.
- Overlap with unit 7: unit 6 keeps the full Pages/Notebooks storage and compliance view; unit 7's duplicate Pages/Notebooks compliance list was cut and now points here.
- No factual changes; round A corrections kept.
- `wc -w` H1 to end of conclusion: 3904.
