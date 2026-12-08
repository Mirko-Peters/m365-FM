# SEO metadata

| Field | Value |
|---|---|
| Meta title | AI Knowledge Management Strategy for Microsoft 365 Leaders (58 characters) |
| Meta description | Fix your Microsoft 365 information architecture before you scale Copilot: ownership, authoritative sources, metadata, lifecycle and a 90-day plan. (146 characters) |
| Slug | `https://www.m365.fm/learn/course/ai-transformation-leader/ai-knowledge-management-strategy/` |
| Main keyword | AI knowledge management strategy |
| Search intent | Strategic: "What do we as leaders have to decide and fund so that our Microsoft 365 knowledge is ready for Copilot and agents, and how do we know it worked?" Audience: business and IT leaders, intranet and knowledge owners, transformation leads |
| Secondary keywords | knowledge management for Copilot, Microsoft 365 information architecture strategy, Copilot knowledge readiness, SharePoint knowledge ownership, authoritative sources for AI, content lifecycle Copilot, findability metrics |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4300 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "AI knowledge management strategy Microsoft 365 Copilot SharePoint". Page one is dominated by Microsoft material: the Microsoft adoption site's knowledge management pages and a "Go Forward Knowledge Management Strategy" PDF, a Tech Community post "SharePoint is becoming the knowledge platform for Copilot", Microsoft Inside Track case stories, an analyst white paper on AI in SharePoint, and vendor guides such as syskit.com "Knowledge management in Microsoft 365".

| Page type | Strengths | Gaps |
|---|---|---|
| Microsoft adoption pages and PDFs | official framing, scenario ideas, playbooks | product-led, little on decision rights, funding or how to measure findability |
| Microsoft Inside Track stories | real internal experience with AI features in SharePoint | one company, few numbers, no plan for other organizations |
| Vendor guides | tool overviews for Teams, SharePoint and Viva | admin-heavy, little on leadership decisions, licensing dates or test methods |

A second search for the bare keyword "AI knowledge management strategy" (Round B) returns vendor blogs (IBM, ClickUp, monday.com, Box, Upland), an EDUCAUSE piece on knowledge management for safer AI, a Gartner roundtable and an academic paper. They explain why AI needs curated knowledge but stay tool-neutral or sell a knowledge base product; none covers Microsoft 365 structure, ownership roles or Copilot's permission model.

Note: the vendor and Tech Community pages were assessed from their search listing; the WebFetch budget for this session ran out before they could be read in full (see Editorial notes).

**Gaps this article fills:** a leader's view of knowledge management for AI. It names the five decisions only leaders can make (authoritative sources, structure, a minimal metadata set, lifecycle, front door and audiences), assigns owners using Microsoft's own role model, gives a 90-day plan and a small set of metrics, and separates what AI can maintain for you from what it cannot. Admin steps are left to the related admin article on [information architecture for Copilot](https://www.m365.fm/learn/course/m365-administration-professional/information-architecture-for-copilot/).

---

# AI Knowledge Management Strategy: Fix Your Microsoft 365 Information Architecture Before You Scale Copilot

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** An AI knowledge management strategy decides which content in Microsoft 365 counts as the truth, who owns it, how it is described and when it expires. Copilot grounds answers only in content a user can already open [2], so it repeats whatever your structure, metadata and permissions say. Before you scale Copilot or agents, name authoritative sources, move to flat sites joined by hubs [1], agree on a small mandatory metadata set with a status field [3], give every site an owner, and measure findability with a fixed set of test questions every month.

> **Key takeaways**
> - AI does not repair information architecture. It reads it. Copilot "only surfaces organizational data to which individual users have at least view permissions" [2].
> - Microsoft names six elements of information architecture: global navigation, hubs, local navigation, metadata, search and personalized content [1]. All six need an owner.
> - Information architecture is a team sport. Microsoft lists intranet owners, business owners, IT admins, hub owners, site owners and content creators as roles [1].
> - Leaders own five decisions: authoritative sources, structure, a minimal metadata set, lifecycle and the front door. Admins implement them.
> - Mark content as "current", "archived" or "superseded" and keep "only one authoritative copy" [3].
> - AI can now suggest and fill metadata in SharePoint libraries [5], but it cannot decide what is true or who owns it.

> **About this unit:** This is unit 7 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit is about fixing the knowledge base of Microsoft 365 before AI is scaled. The previous unit covers [AI across CRM, ERP and data](https://www.m365.fm/learn/course/ai-transformation-leader/ai-crm-erp-data-strategy/). The next unit covers [data quality and governance](https://www.m365.fm/learn/course/ai-transformation-leader/ai-data-governance/).

## Why knowledge management decides what Copilot says

Most complaints about Copilot sound like model problems. "It quoted an old policy." "It summarized the draft, not the final." "It could not find the price list." In most cases the model did what it was built to do. It searched what the user can reach and picked what looked most relevant.

Microsoft describes the mechanism plainly. Copilot "accesses content and context through Microsoft Graph", including documents, email, calendar, chats and meetings [2]. The semantic index "honors the user identity-based access boundary", so grounding "only accesses content that the current user is authorized to access" [2]. Nothing in that sentence says Copilot knows which file is current, which team owns it, or whether it was ever approved. Those signals come from your information architecture.

This has three consequences for leaders:

1. **Copilot multiplies the state of your content.** Good structure makes good answers more frequent. Sprawl makes wrong answers more frequent and more convincing.
2. **Knowledge management is no longer a side project for the intranet team.** It is a precondition for the return you promised in the Copilot business case. If you built that case in [unit 3 on Copilot ROI](https://www.m365.fm/learn/course/ai-transformation-leader/copilot-roi-business-case/), knowledge quality is one of its hidden assumptions.
3. **Agents raise the stakes.** A user can spot a wrong answer and ignore it. An agent that uses the same content as a knowledge source may act on it.

The two videos in this unit make the same point from two angles. "AI Readiness: Fixing Your M365 Information Architecture" walks through the six elements, the three navigation levels, metadata rules, flat sites and audience targeting. "Stop Feeding Copilot Lies" shows three failure cases (oversharing, metadata deserts, hub sprawl) and a blueprint of structure, semantics and governance. Both are sound. Four statements need an update as of December 2026:

- Both videos call Viva Connections the way to bring the intranet into Teams. That experience is now branded the **SharePoint app in Teams**, powered by the SharePoint home site [4].
- The first video says to keep hub navigation under 100 links. That is a useful rule of thumb, not a Microsoft limit. The documented limit is 500 child links at each navigation level [1].
- The second video mentions "SharePoint Premium classifiers" for tagging. For most organizations the practical option today is AI-generated autofill columns in Copilot in SharePoint [5].
- Percentages in both videos, such as "four fields cover 90% of scenarios", are illustrations, not Microsoft data.

## The six elements, translated for leaders

Microsoft's guidance lists six elements of information architecture [1]. The table turns them into the question a leader should ask and the person who usually answers it.

| Element [1] | What it does | Typical owner [1] | Leader question |
|---|---|---|---|
| Global navigation | Shows everyone the main areas of the intranet | Intranet owner | Can a new employee name our five main areas after one look? |
| Hub structure | Groups related sites, for example HR or a region | Hub owners with business owners | Does each hub map to a real business area, not to an old org chart? |
| Local site and page navigation | Leads users through one site | Site owners | Can people reach their top tasks in two clicks? |
| Metadata architecture | Describes what a file or page is | Business owners, content creators, IT | Do we have one shared vocabulary for type, owner, status and region? |
| Search experiences | Finds content when users do not know where it lives | IT admins | Do search and Copilot return the current version first? |
| Personalized content | Shows the right content to the right group | Intranet and hub owners | Do frontline staff see different links than managers, on purpose? |

Microsoft states that search "uses your information architecture investments to help users find content when they don't know where it might be" [1]. Copilot works the same way. It does not replace navigation and metadata. It consumes them.

The weakest element sets the ceiling. A three-level mega menu does not help if every file is called "Final_v2". A perfect term store does not help if the global links are six clicks deep. When you review the six elements, look for the one nobody owns. That is usually where Copilot answers go wrong.

## Who owns knowledge: the operating model

Microsoft's role list is a good starting point for an operating model [1]:

| Role | Responsibility (Microsoft wording, shortened) [1] | What changes with AI |
|---|---|---|
| Organization intranet owners | Establish global and hub level navigation with business owners and IT | Also own the list of authoritative sources for Copilot and agents |
| Departmental business owners | Join early in planning so business and user needs are met | Decide what is "current" in their area and sign off on retirements |
| IT admins | Plan, implement and maintain the architecture as the business changes | Implement labels, lifecycle policies and test prompts |
| Hub owners | Manage hub content, branding, permissions and navigation | Check that hub sites do not mix current and archived content |
| Site owners | Manage site content, branding, permissions and navigation | Attest that their site is still needed and correctly shared |
| Content creators | Keep site content updated and publish news | Fill the mandatory metadata and set status when content is replaced |
| Content consumers | Give feedback so content is findable and usable | Report wrong Copilot answers through one agreed channel |

Two additions make this model work for AI.

**A knowledge owner per business domain.** Someone in HR, finance, sales and operations must have the right to say "this is the current travel policy" and "this old one goes". Without that right, IT cannot clean up, because IT does not know which version is valid.

**A single feedback path.** When Copilot gives a wrong answer, users should know where to report it, and the report should reach the knowledge owner, not only the help desk. Most wrong answers are content defects with an address.

Microsoft's own experience points the same way. In its Inside Track story on AI in SharePoint, Microsoft describes site owners and program managers as the people who keep content healthy, with AI tools taking manual maintenance work off their plate [6]. One product manager scans sites every six months for pages to retire or refresh [6]. The tool helps. The ownership comes first.

## Five decisions only leaders can make

Admins can configure SharePoint. They cannot decide what the organization treats as true. These five decisions need a business sponsor.

### 1. Name your authoritative sources

Write down, per domain, where the official version lives. For example: "HR policies: HR policy library on the HR communication site. Nothing else counts." This list becomes the input for three things:

- the cleanup scope (duplicates outside the source get archived),
- the knowledge sources you allow for agents,
- the test questions you use to measure progress.

Microsoft's guidance for agent content says to "archive or delete duplicated or outdated content to ensure only one authoritative copy exists in the published library" [3]. That is a leadership decision before it is an admin task.

### 2. Move to a flat structure

Microsoft states that "in the modern SharePoint experience, subsites aren't recommended" and that you should "plan to create one site for each discrete topic, task, or unit of work" [1]. Hubs then connect related sites. The business value for leaders is resilience. When a department is reorganized, you move a site to another hub instead of rebuilding a tree of subsites, links and permissions.

Folders are not forbidden. Microsoft says folders "aren't necessarily bad", but structures "with more than one or two levels of nesting create a significant discoverability burden for users and should be avoided" [1]. The fix is topic libraries plus site columns [1].

There is also a practical AI reason. The autofill column feature in SharePoint is available for sites and hub sites, but "subsites aren't supported" [5]. Organizations that keep deep subsite trees cut themselves off from part of the AI tooling.

### 3. Agree on a minimal mandatory metadata set

Microsoft calls columns and content types "the two most important metadata elements" for organizing documents and pages, and notes that metadata helps with filtering and with search [1]. The mistake is to tag everything. Pick four or five fields that every authoritative document must carry:

| Field | Why it matters for AI |
|---|---|
| Content type (policy, procedure, contract, FAQ) | Lets search and agents tell a policy from a draft note |
| Owner | Gives every wrong answer an address |
| Status (current, archived, superseded) | Microsoft recommends exactly this status field [3] |
| Scope (region, country, business unit) | Lets Copilot return the German policy to a German employee |
| Review date | Microsoft lists review dates as metadata that helps agents filter for current content [3] |

Define the values centrally, for example as managed metadata term sets for country, job function and document type [3], so every library uses the same words.

### 4. Decide the lifecycle

Content without an end date becomes noise. Decide per content type how long it stays current and what happens after that. Microsoft's guidance gives an example: HR policies that "autoexpire after one year unless renewed", using retention labels [3]. Purview retention can retain, delete, or retain and then delete content after a set period [9].

Sites need a lifecycle too. SharePoint Advanced Management offers inactive site policies that "notify site owners by email", site ownership policies that "reduce the risk of ownerless sites", and site attestation policies that ask owners to "check and confirm the accuracy of site information" [7]. Inactive sites can move to Microsoft 365 Archive, which takes them out of Copilot answers; Microsoft phrases it as "Copilot isn't trained on archived content" [7]. Copilot is not trained on tenant content in the first place [2], so read this as "not used for grounding". The details belong to the next unit on [data quality and governance](https://www.m365.fm/learn/course/ai-transformation-leader/ai-data-governance/). The leader decision here is simple: no site without an owner and an end date.

### 5. Choose the front door and the audiences

Where do employees start? For most organizations it is the SharePoint home site. It is "a special communication site" that serves "as the gateway to other portals" [4]. In Teams, home site technology now powers the experience branded as the SharePoint app in Teams [4]. Existing Viva Connections configurations keep working [4].

Audience targeting decides who sees which links, news and web parts. Microsoft describes it as the way "specific content is prioritized to specific audiences through SharePoint web parts, page libraries, and navigational links" [1]. Important: audience targeting is not a security control. It shows or hides links. Permissions decide what Copilot can reach [2]. If a group must not see a document, fix the permissions, not the menu.

If you operate in several languages, budget for translation. Microsoft notes that the site name, navigation and footer "must be translated manually" [1].

## Where AI helps maintain knowledge, and where it cannot

AI is now part of the maintenance toolkit. Leaders should know what it can take over, so they fund the right people.

**What AI can do as of December 2026:**

- **Suggest and fill metadata.** Copilot in SharePoint can create autofill columns. It "analyzes files in the library and suggests metadata columns and extraction prompts", and new uploads are then processed automatically [5]. It looks at "up to 20 recent files" to suggest columns [5].
- **Help with content health.** Microsoft describes AI features in SharePoint that find content gaps, fix broken links and recommend inactive pages for retirement [6].
- **Draft pages.** Microsoft mentions creating a news page from a Teams meeting and building page sections from a prompt [6].

**What AI cannot do:**

- Decide which of two conflicting policies is valid.
- Assign an owner who will answer for a document.
- Retire content that a department still needs for legal reasons.
- Process what it cannot read. Encrypted files "cannot be analyzed" by autofill, and autofill "can only process files in English" as of December 2026 [5].

The limits of autofill also matter for planning. Microsoft recommends "no more than 10 columns per library" and files "no larger than 65 pages" [5]. Person or Group and Lookup columns are not supported [5]. That fits the minimal metadata set from decision 3. Owner fields that use Person or Group still need people or a flow.

The rule for leaders: let AI do the tagging, keep humans on the truth. A human reviews every AI-suggested column before it goes live, and the knowledge owner decides what "current" means.

## Write content that AI can use

Structure and metadata are half the work. The other half is how pages are written. Microsoft's guidance for agent-ready SharePoint content is practical and applies to Copilot in general [3]:

- **Start every article with a summary** that states topic, purpose and audience [3].
- **Use consistent heading levels** so the model can find the right section [3].
- **Prefer lists to dense paragraphs**, and "use tables sparingly" [3].
- **Use descriptive link text** such as "Download Company Portal app" [3].
- **Turn on versioning and approval** so drafts stay hidden until approved [3].

None of this needs new licenses. It needs an editorial standard and a few hours of training for content creators. Leaders can make it part of the publishing checklist for every authoritative source.

## A 90-day plan

This plan assumes one sponsor, one intranet owner, one admin and knowledge owners from two pilot domains. It is our recommendation, not a Microsoft program.

| Weeks | Goal | Activities | Output |
|---|---|---|---|
| 1 to 2 | Baseline | Pick two domains (for example HR and sales). Write ten test questions per domain. Run them in Copilot and record answer quality. Run the 90-second test (below). | Baseline score per domain |
| 3 to 4 | Decisions | Name authoritative sources. Agree on the minimal metadata set and status values. Name a knowledge owner per domain. | One-page knowledge standard |
| 5 to 8 | Fix the pilot domains | Move content into topic libraries. Archive duplicates. Add content types and the status column. Try autofill columns on one library. Set owners on every site. | Clean pilot domains |
| 9 to 10 | Front door | Align global navigation, hub navigation and local navigation. Set audiences for key links. Check the SharePoint app in Teams. | Consistent navigation |
| 11 to 12 | Measure and decide | Re-run the test questions. Compare with the baseline. Decide the next two domains and the budget. | Go or adjust decision for scale |

Run this before you extend Copilot licenses to the next wave. If you already rolled out widely, run it anyway, domain by domain. The adoption side of the rollout belongs to [unit 10 on a governed learning center](https://www.m365.fm/learn/course/ai-transformation-leader/ai-center-of-excellence/).

## How to measure progress

Leaders need a few numbers that move when knowledge gets better. These five are cheap to collect:

| Metric | How to measure | Target idea |
|---|---|---|
| Test question accuracy | Same ten questions per domain, scored correct, partly correct or wrong, monthly | Rising trend, no "wrong" on top five questions |
| 90-second findability | Can someone outside the team find last year's travel policy in under 90 seconds (test from the first video)? | Yes for all authoritative sources |
| Metadata completeness | Share of documents in authoritative libraries with type, owner and status filled | Above 90% in pilot domains |
| Ownership | Share of sites with at least one active owner | 100% for sites used as sources |
| Duplicates retired | Number of superseded copies archived or deleted | Tracked per domain |

Keep the scoring sheet simple. A spreadsheet with question, expected source, answer, cited file and score is enough. The cited file is the most useful column. When Copilot cites the wrong file, you know which document to fix.

Do not report AI-generated "time saved" numbers from these tests. They measure knowledge quality, not productivity. Productivity belongs in your ROI tracking.

## Worked example: a 2,000-person manufacturer

*This example is illustrative.*

A manufacturer with 2,000 employees bought 300 Copilot licenses. After six weeks, managers complained that Copilot quoted a travel policy from 2022 and mixed sales price lists from three regions.

**Baseline.** The intranet owner wrote ten HR and ten sales questions. Copilot answered six of twenty correctly. The cited files showed the cause: four copies of the travel policy in three sites, two of them in subsites under an old "Admin" site. Price lists sat in nested folders named by year, without a region field.

**Decisions.** The HR director named the HR policy library as the only valid source and agreed that HR owns all policy retirements. The sales director decided that price lists carry a region field and a status field, and that only one list per region is "current".

**Fix.** The admin moved the HR policies into one topic library on a flat HR site joined to the People hub. Old copies were archived. Policies got a content type with owner, status and review date. In sales, the team tested autofill columns on one library to suggest region and validity date from the file content [5], and a sales operations manager reviewed each suggested column before saving. Every site got two named owners.

**Front door.** Global navigation was cut from 40 to 8 links. Frontline staff saw shift and safety links through audience targeting. Managers saw approval and budget links.

**Result after 12 weeks.** Sixteen of twenty test questions were answered correctly. The four misses all pointed to price lists outside the pilot scope. That gave the sponsor a clear case to fund the next domain.

**What the example teaches.** The fix was not a new tool. It was two business decisions, one content type and a cleanup. AI helped with tagging. People decided what was true.

## Common mistakes

- **Starting with tools instead of decisions.** Buying a tagging tool before naming authoritative sources produces well-tagged duplicates.
- **Tagging everything.** Twenty mandatory fields lead to empty fields. Four or five good fields beat twenty bad ones.
- **Treating audience targeting as security.** It hides links. It does not stop Copilot from using content a user can open [2].
- **Mirroring the org chart in hubs.** Org charts change every year. Hubs should follow stable business areas.
- **Keeping subsite trees "for now".** They break on every reorganization and some AI features do not support them [5].
- **No owner for wrong answers.** If users report errors to the help desk only, content never gets fixed.
- **Measuring only adoption.** High usage with wrong answers destroys trust faster than low usage.
- **One big-bang cleanup.** A tenant-wide cleanup stalls. Domain by domain shows results in weeks.

## Limits and licensing (as of December 2026)

- **Permissions decide reach.** Copilot uses only content a user can at least view [2]. Information architecture improves relevance, not access control.
- **Navigation limits.** All navigation types are "limited to 500 child links at each level" [1]. Fewer links are better for people.
- **Autofill columns** are part of Copilot in SharePoint. Processing of new files is "covered by the Copilot license", even if the uploader has no Copilot license [5]. Advanced Autofill uses Copilot Credits and needs usage-based billing [5]. Files must be in English, unencrypted, and on a site that is not a subsite [5].
- **SharePoint Advanced Management.** If at least one user has a Microsoft Copilot license, SharePoint admins get the SAM features that support Copilot, with exceptions [8]. Unit 8 lists them.
- **SharePoint app in Teams.** Microsoft planned general availability of the rename from Viva Connections by the end of June 2026 (roadmap ID 557983); the page does not confirm completion, so check your tenant [4].
- **Retention** settings come from Microsoft Purview [9]. Retention policies and basic retention labels are included in Microsoft 365 E3, E5 and Business Premium. Event-based retention, disposition review and marking items as records need E5-tier or Microsoft Purview Suite licenses [10].

## FAQ

### What is an AI knowledge management strategy?

It is a plan that decides which content counts as the truth, who owns it, how it is described and when it expires, so that Copilot and agents find the right answer. It covers the six elements of information architecture [1] plus ownership and lifecycle.

### Do we need to fix information architecture before rolling out Copilot?

You do not need a perfect tenant. You need clean authoritative sources for the questions your pilot users will ask. Copilot grounds answers in what users can reach [2], so start with the domains your first users depend on.

### Who should own knowledge management for AI?

The business owns the content and decides what is current. IT owns the platform and controls. Microsoft lists intranet owners, business owners, IT admins, hub owners, site owners and content creators as roles [1]. Add one knowledge owner per domain.

### Can Copilot tag our SharePoint documents automatically?

Partly. Autofill columns in Copilot in SharePoint suggest metadata columns and fill them for new files [5]. A person should review the suggested columns. Autofill cannot process encrypted files and, as of December 2026, only processes English files [5].

### Should we get rid of SharePoint subsites?

For content you want Copilot to use, plan to move it. Microsoft says subsites "aren't recommended" in modern SharePoint [1], and autofill columns do not support subsites [5]. Migrate domain by domain, starting with authoritative sources.

### Does audience targeting stop Copilot from showing content?

No. Audience targeting controls which links and web parts a group sees [1]. Copilot follows permissions [2]. Use permissions, labels and restricted discovery for protection, which the next unit covers.

### How do we measure whether our knowledge is AI-ready?

Use a fixed set of test questions per domain, scored monthly, and record which file Copilot cites. Add metadata completeness, site ownership and the number of retired duplicates. When the score rises, scale to the next domain.

## Conclusion and next steps

Copilot does not know your organization. It knows your content and your permissions. An AI knowledge management strategy makes sure that content tells one story: one authoritative source per topic, a clear owner, a small set of shared metadata, an end date, and a front door that leads people to it. AI can help tag and maintain. Leaders have to decide what is true.

Start this month:

1. Pick two domains and write ten test questions each.
2. Name the authoritative source and the knowledge owner for each domain.
3. Agree on four or five mandatory fields, including status.
4. Clean the pilot domains, then re-test and decide on the next wave.

Continue with [unit 8 on data quality and governance](https://www.m365.fm/learn/course/ai-transformation-leader/ai-data-governance/), which covers cleanup, oversharing and the controls that keep the base clean. If your rollout has already lost trust, [unit 9 on why AI rollouts fail](https://www.m365.fm/learn/course/ai-transformation-leader/why-ai-rollouts-fail/) shows the common mistakes. Admins who implement the plan will find the configuration steps in the [information architecture for Copilot](https://www.m365.fm/learn/course/m365-administration-professional/information-architecture-for-copilot/) unit of the administration course. Further reading on m365.fm: [knowledge management in Teams](https://www.m365.fm/community/u/mirko-p/blog/knowledge-management-in-teams-foundations-best-practices-and-microsoft-integration/), [managed metadata explained](https://www.m365.fm/community/u/mirko-p/blog/managed-metadata-explained-why-sharepoint-governance-starts-here/), [folder structures vs metadata in SharePoint](https://www.m365.fm/community/u/mirko-p/blog/folder-structures-vs-metadata-in-sharepoint-the-definitive-guide/) and the glossary entries [knowledge management](https://www.m365.fm/entity/knowledge-management/), [information architecture](https://www.m365.fm/entity/information-architecture/) and [audience targeting](https://www.m365.fm/entity/audience-targeting/). All units are on the [AI Transformation Leader course page](https://www.m365.fm/learn/course/ai-transformation-leader/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Information architecture in modern SharePoint (last updated June 25, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/information-architecture-modern-experience (S)
2. Data, Privacy, and Security for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy (S)
3. Optimizing SharePoint content for Employee Self-Service agents (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/employee-self-service/optimization-sharepoint (S)
4. Updates to SharePoint home sites (SharePoint app in Teams; last updated November 2, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/homesitesimprovements (S)
5. Create autofill columns (last updated September 25, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/knowledge-agent-organize-files (S)
6. Keeping our content fresh, findable, and governed at Microsoft with AI-powered SharePoint (January 15, 2026). Microsoft Inside Track. https://www.microsoft.com/insidetrack/blog/keeping-our-content-fresh-findable-and-governed-at-microsoft-with-ai-powered-sharepoint (S)
7. Get ready for Microsoft Copilot and agents with SharePoint Advanced Management (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices (S)
8. SharePoint Advanced Management licensing (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-licensing (S)
9. Learn about retention policies and retention labels (last updated July 22, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/retention (S)
10. Microsoft Purview service description (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)

# Editorial notes

- Course: AI Transformation Leader (`ai-transformation-leader`), unit 7 "Information architecture for AI". Videos: d9LumePYrIE "AI Readiness: Fixing Your M365 Information Architecture" (18:20) and _UlUwPDKVXA "Stop Feeding Copilot Lies: The Information Architecture Blueprint for Microsoft 365 Search and Copilot" (35:27). Outdated points flagged in the text: Viva Connections now SharePoint app in Teams [4]; "under 100 hub links" is a rule of thumb, limit is 500 [1]; "SharePoint Premium classifiers" replaced in practice by autofill columns [5]; percentages are illustrative. The first video also says "Azure AD groups" for audience targeting; the current name is Microsoft Entra ID (not cited, kept out of the text).
- Boundaries: unit 8 covers cleanup, oversharing, SAM and Purview controls in depth; unit 9 covers rollout mistakes; unit 10 covers the learning center. Admin configuration (hubs, content types, labels) stays in the administration course article information-architecture-for-copilot, linked, not repeated.
- Our recommendation, not from a source: the five leader decisions, the minimal metadata table, the 90-day plan, the five metrics and the worked example (illustrative).
- [7]: last-updated date not captured in this session (an earlier unit article recorded November 20, 2026). [6] describes "Knowledge Agent" as public preview in January 2026; the current Learn page [5] uses "Copilot in SharePoint", so the article avoids the old product name.
- Competitive analysis: WebFetch budget for the session ran out after the Microsoft sources; competitor pages were assessed from search listings only. Recheck in Round A.
- Volatile: autofill licensing and limits [5], SAM licensing [8], SharePoint app in Teams branding [4]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the English video summaries and German transcripts of d9LumePYrIE and _UlUwPDKVXA and 9 sources opened today (Microsoft Learn first). No pre-written source article for this course.
- Internal links: course page (3x), units 3, 6, 8, 9, 10 (slugs from `artikel-slugs.txt`), related live article information-architecture-for-copilot, blog posts knowledge-management-in-teams-foundations-best-practices-and-microsoft-integration, managed-metadata-explained-why-sharepoint-governance-starts-here, folder-structures-vs-metadata-in-sharepoint-the-definitive-guide (keys in `data/sidebar_related.json`), entities knowledge-management, information-architecture, audience-targeting, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,258.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-opened and checked: [4] (home site wording, existing Viva Connections configurations keep working; November 2, 2026), [5] (20 recent files, 10 columns, 65 pages, English only, encrypted files, subsites, unsupported column types, Copilot license coverage, Advanced Autofill with Copilot Credits; September 25, 2026), [7] (lifecycle quotes and "Copilot isn't trained on archived content"; last updated November 20, 2026, added to the source), [8] (at least one Microsoft Copilot license, E5/G5 only for sensitivity labels, restricted site creation by apps needs SAM Plan 1; August 18, 2026).
- Fixed: "Three statements need an update" corrected to four (four bullets follow); SharePoint app in Teams GA softened, since [4] only states the plan (GA by end of June 2026, roadmap 557983) and does not confirm completion; sensitivity label wording aligned with [8] (one feature).
- Open: retention licensing (Purview service description) not opened, WebFetch budget ran out; text only points to it. [1], [2], [3], [6], [9] not re-opened.
- Word count (`wc -w`, H1 to end of conclusion): 4271.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 answers "AI knowledge management strategy"; keyword in H1, intro. Meta title 58, description 146 characters. Prev (unit 6) and next (unit 8) links correct; course page 2x in the article.
- Expert fix: Microsoft's quote "Copilot isn't trained on archived content" could suggest Copilot is trained on tenant data; text now says archived sites drop out of Copilot answers and that Copilot is not trained on tenant content [2].
- Removed the SAM licensing details, which repeat unit 8; bullet points there.
- Competitive analysis: added results of a search for the bare main keyword (vendor blogs, EDUCAUSE, Gartner); pages assessed from listings only (WebFetch budget).
- Open: some overlap with unit 8 (status values, test questions) is intentional so each unit stands alone.
- Word count (`wc -w`, H1 to end of conclusion): 4279.

### Round B addendum: Purview licensing 2026-12-04

- Opened the Purview service description [10] (last updated November 18, 2026). Retention licensing bullet now names the plans: retention policies and basic labels in E3/E5/Business Premium; event-based retention, disposition review and records in E5-tier or Purview Suite. Resolves the Round A open point.
- Word count (`wc -w`, H1 to end of conclusion): 4300.
