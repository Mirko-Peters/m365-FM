# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Studio Knowledge Sources: Lists, Limits, Governance (59 characters) |
| Meta description | Which knowledge sources Copilot Studio supports, how SharePoint lists really work, the limits that break answers, and the data policies IT should set. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-knowledge-sources/` |
| Main keyword | Copilot Studio knowledge sources |
| Search intent | Practical: "Which knowledge sources can my Copilot Studio agent use, how do I add SharePoint lists, what limits apply, why does it return no response, and how does IT keep agent knowledge under control?" Audience: Power Platform makers, solution architects and Power Platform admins |
| Secondary keywords | Copilot Studio SharePoint list knowledge, SharePoint lists as knowledge source, Copilot Studio knowledge limits, Copilot Studio 7 MB SharePoint, Copilot Studio no response SharePoint, file upload vs SharePoint connector, Dataverse knowledge source, data policies for agents, Copilot Studio connector endpoint filtering, zoned governance Copilot Studio, agent inventory Microsoft 365 admin center |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,328 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Copilot Studio knowledge sources SharePoint list limits governance". Page one is Microsoft Learn in several locales ("Quotas and limits", "Add SharePoint as a knowledge source", "Unstructured data as a knowledge source", the troubleshooting article for SharePoint "no response", the Agent Builder knowledge page) and a Microsoft Tech Community thread about knowledge limits when iterating over several SharePoint sites.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Add SharePoint as a knowledge source" | 2,000 | official steps for sites and lists, auth scopes, list limits | no comparison of the three SharePoint options, no cost or storage view |
| learn.microsoft.com "Unstructured data as a knowledge source" (updated August 26, 2026) | 2,500 | sync timing, Dataverse storage, live permission checks | separate page; does not say when to choose which option |
| learn.microsoft.com "Quotas and limits" (updated October 28, 2026) | 3,000 | all numbers | a table, no design advice |
| Tech Community thread on knowledge limits | short | real maker problem | no verified answer |

**Gaps this article fills:** No ranking page puts the maker view (which source, which SharePoint option, which limits) next to the admin view (data policies for agents, endpoint filtering, zones, agent inventory). This article does both with Microsoft sources opened on December 4, 2026, corrects outdated numbers from the course video and gives a troubleshooting table and a starter policy. Grounding settings (ungrounded responses, web search, topic-level source restriction) are covered in the previous unit and only linked here.

---

# Copilot Studio Knowledge Sources: SharePoint Lists, Limits and Governance

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Copilot Studio agents can use public websites, uploaded documents, SharePoint, Dataverse and enterprise data through connectors as knowledge sources [1]. SharePoint lists work without a migration project, but as of December 2026 they are ingested into Dataverse and indexed, with up to 10 lists recommended per agent and quality dropping above 35,000 rows [2]. Users only get answers from content they can read [2][3]. IT controls which knowledge, connectors and channels agents may use with data policies for agents in the Power Platform admin center [6].

> **Key takeaways**
> - SharePoint has three paths: a site or library URL, a file upload synced from SharePoint, and lists. They differ in freshness, storage and limits [2][3].
> - Without a Microsoft 365 Copilot license in the tenant, generative answers only use SharePoint files under 7 MB. With one and tenant graph grounding turned on, up to 200 MB [4].
> - SharePoint list knowledge needs Dataverse search turned on in the environment [5].
> - Permission checks run live against the source, for every query [3]. A user without access gets "no response", not an error [5].
> - Data policy enforcement for agents applies to all tenants. The old exemption "is no longer supported" [6].
> - Blocking a connector or channel in a data policy disables it in the maker experience, and the **Publish** button becomes unavailable on a violation [6].

> **About this unit:** This is unit 14 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. It covers knowledge sources, SharePoint lists as knowledge and the IT side of agent governance. The previous unit covers [topics, variables and grounding](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-topics-and-variables/). The next unit covers [request for information actions](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-request-for-information/).

## What the videos cover and what is outdated

This unit has two videos. The first, "Stop Migrating Data! Use SharePoint Lists with Copilot Studio", argues that you no longer need to move list data to Dataverse just to use it in an agent. It walks through adding a list as knowledge, a live holiday list demo, permissions, performance and a checklist for when migration still makes sense. Its main advice, "connect first, migrate later", holds.

Three statements in it are outdated as of December 2026:

| Video says | Documentation says (December 2026) |
|---|---|
| Up to 15 lists per agent | "You can select up to 10 lists at a time. For the best results, only use up to 10 lists per agent" [2] |
| The 5,000-item view threshold is the main performance limit | "Lists that contain more than 35,000 rows affects quality and latency" [2] |
| No migration to Dataverse | "The selected SharePoint lists are ingested into Dataverse and indexed to improve search results" [2] |

The last point does not undo the video's argument. You do not build tables, columns and an import process. The platform indexes the list for you, and permissions still come from SharePoint [2].

The second video, "Microsoft Copilot Studio: Agent Governance and Strategy for IT", is a long strategy session (almost an hour). No summary or transcript was available when this article was written, so the governance part below relies on Microsoft documentation and does not quote the video. Watch it for the strategic framing, and use the tables here for the current settings.

## Which knowledge sources Copilot Studio supports

As of December 2026, the knowledge overview lists five source types: public websites, documents, SharePoint, Dataverse and enterprise data through connectors [1].

| Source | Typical use | Key limit (generative orchestration) | Notes |
|---|---|---|---|
| Public website | Product pages, public regulations | 25 websites [1] | Only the sites you add, unlike general web search |
| Documents (upload) | Policies, manuals | 512 MB per file [4] | Copied to Dataverse, indexed |
| SharePoint | Sites, libraries, pages, lists | 25 URLs [1] | Runs with the user's permissions |
| Dataverse | Business tables | 2 Dataverse sources per agent, 15 tables per source [4] | Good for structured records |
| Enterprise data via connectors | ServiceNow, Salesforce and others | Depends on connector | Real-time Power Platform connectors are covered in [unit 12](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-on-premises-data-gateway/) |

The overall ceiling is "500 across all types" per agent [4]. Two numbers interact with that ceiling. With generative orchestration, "Generative orchestration filters knowledge sources by using an internal GPT model when there are more than 25 different knowledge sources" [1]. And "files uploaded to the agent aren't part of the 25 knowledge source search limit" [1]. In practice, an agent with 40 SharePoint sources does not search all 40 for each question. A model picks a subset first.

That makes descriptions the most important field you fill in. Generative orchestration selects knowledge sources mainly by "the description of the topics, tools, agents, and knowledge sources" [11]. "Policies" is a bad description. "Travel and expenses policy for employees in Germany, valid from 2026, covering hotels, meals and mileage" is a good one.

## SharePoint: three ways in, three different behaviors

SharePoint is the most common source in Microsoft 365 tenants, and it has three distinct options. Choosing the wrong one causes most "stale answer" and "no answer" tickets.

| Option | What happens | Freshness | Dataverse storage | Best for |
|---|---|---|---|---|
| SharePoint site or library URL | Agent searches the URL and its subpaths at query time [2] | "Real time" [3] | No [3] | Large, changing libraries |
| File upload from SharePoint | A copy of the file is stored in Dataverse with a sync relationship [3] | Every four to six hours [3] | Yes, for files and indexes [3] | Key documents, large files, full-document search |
| SharePoint list | Lists "ingested into Dataverse and indexed" [2] | Described as "a real-time connection to the source" [2] | Not stated separately | Structured reference data |

### Site and library URLs

The agent searches the registered URL "and all subpaths" and "never accesses parent folders, sibling folders, or other sites unless you register them separately" [2]. Communication sites and team sites behave the same [2]. "Hyperlinks contained inside a registered document or page aren't crawled or followed" [2]. If your policy page only links to PDFs in another library, register that library too.

Supported content for generative answers is modern SharePoint pages, Word, PowerPoint and PDF [12]. Modern pages with SharePoint Framework components and classic `.aspx` pages are not used [5].

The size limit is the one that surprises teams most. "For makers without the Microsoft 365 Copilot license in the same tenant as their agent, due to memory limitations, generative answers can only use SharePoint files that are under 7 MB" [4]. With a Microsoft 365 Copilot license in the same tenant and **Tenant graph grounding with semantic search** turned on, the limit rises to 200 MB [1][4][5]. A long policy PDF with images can pass 7 MB. Check your largest files before you promise answers from them.

You can filter SharePoint results by **Title**, **Author**, **Modified by** or **Modified on** [2]. Filters that are too tight produce "no response", so test them with real questions [5].

### File upload with sync

The file upload option "uploads a copy of the file from SharePoint to Dataverse and maintains a synchronous relationship to keep the file up to date" [3]. Dataverse "automatically processes them into semantic indexes and vector embeddings" [3]. Uploaded files can be up to 512 MB [4], which is the standard workaround for the 7 MB limit [5].

The trade-offs are freshness and storage. Content syncs "every four to six hours, based on ingestion completion", and "currently, you can't manually trigger a refresh" [3]. Copied files and indexes count against your Dataverse storage entitlement [3]. For a folder, Copilot Studio indexes up to the file limit and "doesn't indicate which items are or aren't processed" [3]. Keep folders small and purposeful.

### SharePoint lists

**Steps to add a list** [2]:

1. Open the agent and select **Add knowledge** (from **Overview**, **Knowledge** or a generative answers node's properties).
2. In the **Upload file** section, select **SharePoint**.
3. Select **Browse items**, or paste the list URL. Lists missing from **Recent Lists** can be added by URL [5].
4. Select **Confirm selection**.
5. Enter a name and a detailed description.
6. Select **Add to agent**.

**Prerequisites and limits:**

- The environment needs Dataverse search: "Copilot Studio agents require Dataverse search to use a SharePoint list as a knowledge source" [5]. If it is off, ask a Power Platform admin to turn it on.
- Up to 10 lists per selection, and up to 10 per agent for best results [2].
- Above 35,000 rows, quality and latency suffer [2]. Split or archive.
- Users need at least Read permission to the site or list [2].

**Design lists for the agent.** The agent answers from what it finds, so list design matters. Use clear column names ("Office city", not "Field_7"). Put the key fact in a text column, not only in an attachment. Keep one topic per list: a holiday list, a product code list, an office contact list. Then write a description per list that says what one row means, such as "One row per public holiday per country for 2026 and 2027."

**When to move to Dataverse anyway.** The video's checklist still fits. Move when you need relationships between tables, row-level security beyond list permissions, tens of thousands of rows with frequent writes from several apps, or business logic on the data. The choice between lists and Dataverse is covered in depth in [unit 6](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-vs-sharepoint-lists/), and the Dataverse security model in [unit 7](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-security-roles/).

## Permissions: what users can see

Copilot Studio does not create a second permission system for knowledge. For SharePoint, "users authenticate by using their SharePoint credentials, which ensures they have permission to access the data before your agent provides a response" [2]. For ingested content, "even though the system stores chunks and indexes locally in Dataverse, it performs a live check on the queries to make sure the current user has access" [3]. "The system doesn't store content permission information locally" [3].

That is good news for governance and bad news for oversharing. An agent does not leak a list to people who cannot read it. But if a site is shared with "Everyone except external users", the agent will happily answer from it for everyone. Fix oversharing in SharePoint before you point an agent at it.

**Authentication.** By default, agents use **Authenticate with Microsoft** [2]. If a maker switches the agent to **No authentication**, the agent "doesn't retrieve information from SharePoint" [2]. Public website agents therefore cannot also answer from SharePoint. With manual authentication, SharePoint supports Microsoft Entra ID variants but "doesn't support manual authentication using Generic OAuth", and the app registration must include `Sites.Read.All` and `Files.Read.All` [2][5].

**Blockers outside Copilot Studio.** "If Restricted SharePoint Search is enabled, use of SharePoint is blocked" [2]. Content with encrypting sensitivity labels, Double Key Encryption or passwords cannot be used for grounding [5]. And "generative answers from SharePoint sources aren't available to guest users in SSO-enabled apps" [2].

## Troubleshooting "no response"

The most common support ticket for knowledge is an agent that answers for the maker and stays silent for users. Microsoft's troubleshooting article lists the causes [5]:

| Symptom | Likely cause | Fix |
|---|---|---|
| No answer for some users, fine for the maker | Missing permissions; "no results, nor any errors" | Grant Read on the site, list or files; test the same query in Microsoft 365 Copilot Chat |
| No answer from a large PDF | File over 7 MB without a Microsoft 365 Copilot license in the tenant | Upload the file (up to 512 MB) or plan licensing |
| No answer from a page | SPFx components or classic `.aspx` page | Move content to a supported page or document |
| No answer from protected files | Encrypting label, DKE or password | Publish an unprotected copy if policy allows |
| Source broke after a rename | Renamed site or folder | Generate a new link and update the source |
| List not usable | Dataverse search off, list too big, more than 10 lists | Turn on Dataverse search, split lists |
| SharePoint never answers | Restricted SharePoint Search on, or agent set to **No authentication** | Ask the SharePoint admin to allow the sites; switch the agent to Microsoft authentication [2] |
| Answer missing for some questions | Filters exclude content, or **Search only selected sources** with no match | Relax filters, add the source |
| Silent on some topics | Content moderation filtered the answer | Check logs; adjust moderation with care |

Also check indexing. If a site was just created or changed, wait or have a site admin re-index the site under **Site Information** > **View all site settings** > **Search and offline availability** > **Re-index site** [5].

Our post [Copilot Studio SharePoint knowledge works for the maker but not for users](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-sharepoint-knowledge-works-for-maker-not-users/) shows the permission case step by step.

## Worked example: an HR and office agent for 1,200 employees

**Scenario.** A company with 1,200 employees in four countries wants one agent in Teams for office questions: public holidays, office addresses and contacts, and the HR handbook. 300 employees have Microsoft 365 Copilot licenses.

**Sources chosen:**

| Content | Where it lives | Option | Why |
|---|---|---|---|
| Public holidays per country | SharePoint list, 600 rows | List knowledge | Structured, small, changes yearly |
| Office contacts | SharePoint list, 40 rows | List knowledge | Structured |
| HR handbook | 14 MB PDF in a library | File upload | Over 7 MB; the tenant has Microsoft 365 Copilot, but the team wants full-document search and accepts a four to six hour sync |
| HR news pages | Modern SharePoint pages | Site URL | Changes weekly, needs real-time freshness |

**Steps.**

1. A Power Platform admin confirms Dataverse search is on in the HR team's environment [5].
2. The maker adds both lists with descriptions: "One row per public holiday per country, 2026 to 2027" and "One row per office with address, reception phone and facility contact."
3. The handbook is uploaded from SharePoint with sync. The maker notes in the agent documentation that updates appear within four to six hours [3].
4. The HR news site is added by URL. The maker checks that no news page uses SPFx web parts for the content itself [5].
5. Grounding settings follow [unit 13](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-topics-and-variables/): ungrounded responses off, web search off.
6. Two test accounts, one in Germany and one in Spain, run 20 questions in Teams. The Spanish account gets no answer for a German HR page. That is correct, because the page is restricted to German staff.

**Cost note.** As of December 2026, tenant graph grounding for messages is listed at 10 Copilot Credits and a generative answer at 2 [9]. The rate table shows "No charge" for Microsoft 365 Copilot licensed users in employee-facing scenarios when the agent runs as that user [9]. Turning on **Tenant graph grounding with semantic search** for the 900 unlicensed users improves quality "at an extra cost" [1]. Pilot with real traffic before deciding.

## Governance: the IT side of agent knowledge

A maker can build the agent above in a day. IT has to make sure it lives in the right environment, reads only approved sources, publishes only to approved channels and always has an owner. Four layers do that.

### Layer 1: Zones and environments

Microsoft's Copilot Studio guidance describes "zoned governance": "segmenting environments and applying different governance policies based on the purpose of an agent and its risk level" [7].

| Zone | Who builds | Tools | Main controls |
|---|---|---|---|
| 1: Citizen development | Anyone, for personal and team productivity | Agent Builder, SharePoint agents | "Agents have read-only permissions and stay private" [7] |
| 2: Partnered development | IT-approved makers, for other teams | Copilot Studio | Admin-approved environments, scoped sharing, ALM pipelines, "IT-admin approval to publish agents" [7] |
| 3: Professional development | Pro developers, for mission-critical agents | Microsoft Foundry Agent Service, Copilot Studio | Standard ALM, strongest controls, Purview [7] |

The HR agent above is a zone 2 agent. It belongs in a dedicated environment, not the default environment. Environment strategy and managed environments are covered in [unit 8](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/). Environment-level controls for agents include data policy scope, allowing or blocking the public data source (Bing), and network isolation [7].

### Layer 2: Data policies for agents

Data policies are the Power Platform data loss prevention policies, extended to Copilot Studio. Go to the Power Platform admin center, then **Security** > **Data and privacy** > **Data policy** [6]. You need tenant admin rights or the Environment Admin role [6].

Enforcement is not optional anymore. "Since early 2025, data policy enforcement is in effect for all tenants", and the agent exemption "is no longer supported" [6].

Copilot Studio adds connectors you can classify as Business, Non-business or Blocked [6]:

| Connector in the data policy | Blocking it prevents makers from |
|---|---|
| Chat without Microsoft Entra ID authentication in Copilot Studio | Publishing agents that aren't configured for authentication |
| HTTP | Publishing agents that make HTTP requests |
| SharePoint channel, Teams + Microsoft 365 channel, Direct Line, Facebook, WhatsApp, Omnichannel | Publishing to that channel |
| Microsoft Copilot Studio | Using event triggers or automated evaluations with authenticated accounts |
| Skills with Copilot Studio | Using Azure Bot Service skills |
| Application Insights in Copilot Studio | Connecting agents to Application Insights |
| Prebuilt and custom connectors | Using them as tools in agents |

All rows from [6].

**Endpoint filtering for knowledge.** This is the knowledge-specific control. For SharePoint and public websites configured as knowledge sources, and for HTTP requests, you can allow or deny endpoints: **Configure connector** > **Connector endpoints**, add endpoints or patterns, then **Save** [6]. A rule that allows only your tenant's SharePoint host and a short list of public sites stops makers from grounding agents in random websites.

**What makers see.** A blocked connector "appears disabled when a maker adds tools to an agent", a restricted channel appears disabled at publish time, and "when a data policy violation occurs, the **Publish** button becomes unavailable" [6]. Makers can download a row-by-row violation file from the error banner [6]. Tell makers this before they hit it.

**Scope.** "Policies with a tenant scope apply to all agents in all environments across the tenant" [6]. Use a tenant-scope baseline and environment-scope policies for exceptions. Our [Power Platform data policies guide](https://www.m365.fm/community/u/mirko-p/blog/power-platform-data-policies-guide/) covers policy design beyond agents.

### Layer 3: Agent inventory and lifecycle

In the Microsoft 365 admin center, **Agents** > **All agents** lists agents and offers lifecycle actions: block and unblock, delete with a 30-day recovery window, restore, assign a new owner to ownerless agents, and approve or reject publishing to the organization's store [8]. Ownership can only be reassigned for shared Agent Builder and Copilot Studio agents [8]. Blocking a Copilot Studio agent affects its availability in Microsoft Copilot [8].

Microsoft Agent 365 builds on this. Microsoft calls it "the observability platform for AI", with an agent registry, Agent Map and risk signals from Defender, Entra and Purview in one place [10]. As of December 2026 it is "generally available for the Commercial segment on a per user basis" [10]. Check plans and pricing before you assume it is included in your licenses. Our post on [preventing agent sprawl in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/preventing-agent-sprawl-in-microsoft-365/) covers the operating model.

### Layer 4: An agent strategy you can write down

Tools do not replace decisions. A one-page agent strategy should answer:

1. **Who may build what, where?** Map makers to zones and environments.
2. **Which knowledge is allowed?** SharePoint sites by sensitivity, public websites by allow list, Dataverse by environment.
3. **Which channels?** Teams and Microsoft 365 for employee agents; public channels only with a business owner and a security review.
4. **Who owns each agent?** A named owner and a backup, reviewed quarterly.
5. **How do agents ship?** Solutions and pipelines from development to production, covered in [unit 19](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/).
6. **How is cost watched?** Copilot Credits per environment, with alerts.

### A starter data policy for zone 2 environments

- [ ] Block "Chat without Microsoft Entra ID authentication" everywhere except a named public-site environment.
- [ ] Block HTTP, or allow it only with endpoint filtering to approved hosts.
- [ ] Restrict SharePoint knowledge endpoints to your tenant's hosts; allow public websites by list.
- [ ] Block Facebook and WhatsApp channels unless there is an approved customer scenario.
- [ ] Put Microsoft 365, Dataverse and approved line-of-business connectors in Business.
- [ ] Block the "Microsoft Copilot Studio" connector in the default environment, so event triggers only run where planned.
- [ ] Review the policy every quarter, because new connectors land in the default group.

These are our recommendations, built on the controls in [6] and the zones in [7].

## Common mistakes

| Mistake | What happens | Fix |
|---|---|---|
| One-word source descriptions | Orchestrator picks the wrong source | Describe content, audience and period [11] |
| More than 25 broad sources | Internal filtering drops the right one | Fewer, focused sources [1] |
| Large PDFs on a site URL without a Copilot license | Silent gaps | Upload, or split the file [4][5] |
| Expecting instant updates from uploaded files | Answers lag by hours | Use a site URL for fast-changing content [3] |
| Lists without Dataverse search | List knowledge fails | Turn on Dataverse search [5] |
| Pointing agents at overshared sites | Everyone gets the answers | Fix SharePoint permissions first [3] |
| Building in the default environment | No policy separation | Zone 2 environment with data policies [7] |
| Surprise "Publish" lockouts | Frustrated makers | Publish the data policy and explain violations [6] |

## Limits and licensing (as of December 2026)

- 500 knowledge sources per agent across all types; 25 websites and 25 SharePoint URLs with generative orchestration [1][4].
- 512 MB per uploaded file; SharePoint files under 7 MB without a Microsoft 365 Copilot license in the tenant, up to 200 MB with one and tenant graph grounding on [4].
- 10 SharePoint lists per agent recommended; quality drops above 35,000 rows [2].
- 2 Dataverse sources per agent, 15 tables per source [4].
- File upload sync every four to six hours, no manual refresh [3].
- Uploaded files and indexes use Dataverse storage [3].
- Tenant graph grounding for messages: 10 Copilot Credits [9].
- Agent 365 is licensed per user [10].

## FAQ

### Can Copilot Studio use SharePoint lists as a knowledge source?

Yes. Add the list under **Add knowledge** > **SharePoint**. As of December 2026, up to 10 lists per agent are recommended, and lists are ingested into Dataverse and indexed [2]. Dataverse search must be on [5].

### How many SharePoint lists can I add to a Copilot Studio agent?

You can select up to 10 at a time, and Microsoft recommends no more than 10 per agent [2]. Older videos and posts that say 15 are outdated.

### Why does my Copilot Studio agent ignore my SharePoint PDF?

Often the file is over 7 MB and the tenant has no Microsoft 365 Copilot license, or it is encrypted by a sensitivity label [4][5]. Upload the file instead, up to 512 MB.

### Does a Copilot Studio agent respect SharePoint permissions?

Yes. Permission checks run live for every query, even for content indexed in Dataverse [3]. Users without access get no answer [5].

### How often does Copilot Studio refresh uploaded SharePoint files?

Every four to six hours, and you cannot trigger a refresh manually [3]. Site URLs are searched in real time [3].

### How do I stop makers from using public websites as knowledge?

Use a data policy for agents with endpoint filtering under **Configure connector** > **Connector endpoints** [6]. You can also block the public data source per environment [7].

### Where do admins see all Copilot Studio agents?

In the Microsoft 365 admin center under **Agents** > **All agents**, with block, delete and owner actions [8]. Agent 365 adds a registry with risk signals [10].

## Conclusion and next steps

Knowledge is where agent quality is won or lost. Pick the SharePoint option that matches how fast the content changes. Keep sources few and well described. Respect the size limits. And remember that the agent sees exactly what the user sees, so fix permissions before you connect a site. On the IT side, data policies for agents now apply to every tenant. Use them, with endpoint filtering for knowledge, a zone model and a named owner for every agent.

**Next steps:**

1. List your agent's knowledge sources and rewrite every description in one sentence: content, audience, period.
2. Check your largest SharePoint files against the 7 MB limit and decide: upload, split or license.
3. Confirm Dataverse search is on in every environment where makers use list knowledge.
4. Review your tenant data policy for the Copilot Studio connectors and add endpoint filtering for knowledge.
5. Open **Agents** > **All agents** in the Microsoft 365 admin center and assign owners to ownerless agents.

The next unit lets agent flows pause and ask people for missing input: [request for information actions in Copilot Studio](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-request-for-information/). Watch the videos and take the final test on the [course page](https://www.m365.fm/learn/course/power-platform-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and works as a Microsoft 365 consultant. On m365.fm he publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked in this session. Dates are the "last updated" dates shown on the pages.

1. Knowledge sources overview (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-copilot-studio (S)
2. Add SharePoint as a knowledge source (last updated October 5, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/knowledge-add-sharepoint (S)
3. Unstructured data as a knowledge source (last updated August 26, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/knowledge-unstructured-data (S)
4. Quotas and limits (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-quotas (S)
5. SharePoint knowledge source returns no response (last updated August 6, 2026). Microsoft Learn (Troubleshoot). https://learn.microsoft.com/en-us/troubleshoot/power-platform/copilot-studio/knowledge/sharepoint-no-response (S)
6. Configure data policies for agents (last updated October 22, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/admin-data-loss-prevention (S)
7. Implement a zoned governance strategy (last updated January 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-gb/microsoft-Copilot-studio/guidance/sec-gov-phase2 (S)
8. Governance and lifecycle actions for agents in the Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions (S)
9. Copilot Credits billing rates and management (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
10. Overview of Microsoft Agent 365 (last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-agent-365/overview (S)
11. Orchestrate agent behavior with generative AI (last updated November 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/advanced-generative-actions (S)
12. Generative answers node (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/nlu-boost-node (S)

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 14 "Agent knowledge and governance". Videos: UDHqlFVqkx8 "Stop Migrating Data! Use SharePoint Lists with Copilot Studio" (English summary and German transcript available; 15 lists, 5,000 items and "no Dataverse" flagged and corrected against [2]); ddaZl_F0uqg "Microsoft Copilot Studio: Agent Governance and Strategy for IT" (no summary, no transcript in the repo; not quoted; an editor should watch it and add flags).
- Boundaries: grounding settings and the generative answers node are unit 13 (linked); real-time connectors and the gateway are unit 12; environments and managed environments are unit 8; lists vs Dataverse is unit 6; event triggers are unit 18; ALM is unit 19.
- Contradiction in [2]: lists are "ingested into Dataverse and indexed" and also described as "a real-time connection to the source". Both quoted; sync behavior for lists is not stated further. Recheck.
- Billing: [9] shows "No charge" for Microsoft 365 Copilot licensed users, with a footnote that generative answers incur charges unless built in Agent Builder without tenant graph grounding. Not resolved on the page; the cost note avoids a firm per-user claim.
- Agent 365: [10] confirms per-user GA for Commercial and "works best" with E5; the guide's claim "included with E7, add-on for E5, A5, Business Premium" was not found on the page and is not used.
- Our own content, not Microsoft statements: list design tips, the worked example (company, sources, test accounts), the agent strategy questions and the starter data policy.
- Volatile, recheck: list limits [2], file size limits [4], sync interval [3], data policy connector list [6], Agent 365 licensing [10], rates [9].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 14 section of `grossartikel/copilot-studio-guide.md`, course data, the video summary and German transcript of UDHqlFVqkx8, and 12 Microsoft sources opened today.
- Re-verified from the guide: [1][2][4][6][7][8][9][10]. New: [3][5][11][12].
- Corrections against the guide: Agent 365 licensing claim (E7, add-on) not confirmed on [10] and dropped; added the Dataverse search prerequisite for lists [5], the 4 to 6 hour sync and storage consumption of uploaded files [3], and the 2 Dataverse sources / 15 tables limit [4].
- Internal links: course page (3x), units 13 and 15 (previous, next), units 6, 7, 8, 12, 19; blog keys `blog:mirko-p/copilot-studio-sharepoint-knowledge-works-for-maker-not-users`, `blog:mirko-p/power-platform-data-policies-guide`, `blog:mirko-p/preventing-agent-sprawl-in-microsoft-365` (present in `data/sidebar_related.json`); entity `mirko-peters` (`data/entities.json`). Links not tested live.
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,275.

### Round A: fact check 2026-12-04

- Reopened all 12 sources on Microsoft Learn (WebFetch). Confirmed: five source types and the 25 websites / 25 URLs / more-than-25 filtering rules [1]; list limits (10 lists, 35,000 rows), Dataverse ingestion and "real-time connection" wording, filters, auth scopes, Generic OAuth, Restricted SharePoint Search, guest users [2]; four to six hour sync, no manual refresh, storage, live permission checks [3]; 500 sources, 512 MB upload, 7 MB, 2 Dataverse sources and 15 tables [4]; Dataverse search requirement, SPFx and classic pages, encryption, re-index path, renamed sites [5]; data policy path, roles, enforcement since early 2025, connector table, endpoint filtering, Publish button [6]; zones [7]; admin center lifecycle actions [8]; rates [9]; Agent 365 per-user GA for Commercial [10].
- Corrections: the 200 MB SharePoint limit also needs tenant graph grounding with semantic search turned on [1][4] (key takeaway, body, limits); removed the unverified zone 1 connector restriction; added the October 5, 2026 date to [2].
- Open: the "ingested into Dataverse" vs "real-time connection" wording for lists is still both on [2].
- Word count (`wc -w`, H1 to end of conclusion): 4,288.

### Round B: critic/SEO/expert 2026-12-04

- SEO: meta title 59 and description 150 characters; keyword in H1, short answer and H2; FAQ 7 questions; course page 2x; previous (unit 13) and next (unit 15) links correct; blog links present in `data/sidebar_related.json`.
- Expert addition (verified on [2] today): an agent set to **No authentication** does not retrieve SharePoint content; added to the authentication paragraph and the troubleshooting table.
- Open: governance video ddaZl_F0uqg still unreviewed (no transcript).
- Word count (`wc -w`, H1 to end of conclusion): 4,328.
