# SEO metadata

| Field | Value |
|---|---|
| Meta title | AI Data Governance in Microsoft 365: A Leader's Guide (53 characters) |
| Meta description | Clean data and SharePoint governance for useful Copilot answers: quality rules, owners, Purview and SAM controls, a cleanup sprint and monthly metrics. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/ai-transformation-leader/ai-data-governance/` |
| Main keyword | AI data governance |
| Search intent | Strategic and practical: "How do we govern data in Microsoft 365 so that Copilot and agents give correct, safe answers, and what do we need to fund and decide?" Audience: business and IT leaders, data and governance owners, transformation leads |
| Secondary keywords | Copilot data governance, data quality for Copilot, SharePoint governance for AI, Copilot oversharing, DSPM for AI, Copilot data cleanup, Power Platform data policies, AI-ready data |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3899 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "AI data governance Microsoft 365 Copilot data quality framework". Page one shows Microsoft Inside Track stories on governance and AI-ready data, a Microsoft Learn training unit "Prepare your data for searches in Microsoft 365 Copilot", the Microsoft Zero Trust workshop guidance on AI, and a consultancy article on securing data behind AI.

| Page type | Strengths | Gaps |
|---|---|---|
| Microsoft Inside Track stories | real internal experience, culture and process | one company, no plan for others, few current license facts |
| Microsoft Learn training unit | clear admin steps for permissions and labels | written for admins, nothing on data quality, ownership or measuring answer quality |
| Consultancy and workshop guidance | security framing, risk language for executives | security only; no quality dimensions, no Power Platform, no cleanup method |

A second search for the bare keyword "AI data governance" (Round B) is dominated by data platform vendors (Snowflake, Domo, Box, Salesforce, Cohesity). They define governance for training data and analytics platforms; none addresses Copilot's permission-based grounding, SharePoint oversharing or who decides which document is current.

Note: these pages were assessed from their search listing; the WebFetch budget for the session ran out before they could be read in full (see Editorial notes).

**Gaps this article fills:** It treats AI data governance as two problems, safety (who can reach what) and quality (is it current, unique and correct), and gives leaders one model for both. It maps the Microsoft controls (SharePoint Advanced Management, Purview DSPM, retention, Power Platform data policies) to business decisions with license notes as of December 2026, adds a one-dataset cleanup sprint, extends governance to lists, apps, flows and agents, and defines monthly metrics.

---

# AI Data Governance in Microsoft 365: Clean Data and SharePoint Governance for Useful Copilot Answers

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** AI data governance in Microsoft 365 makes sure Copilot and agents only reach data they should, and that the data they reach is current, unique and correct. Copilot uses only content a user can already view [1], so oversharing becomes exposure and outdated files become wrong answers. Fix both with named data owners, a cleanup sprint on one data set at a time, SharePoint Advanced Management for oversharing and site lifecycle [2], Purview for labels, retention and AI monitoring [5][6], and Power Platform data policies for apps, flows and agents [10].

> **Key takeaways**
> - AI data governance has two halves: **safety** (who can reach what) and **quality** (is it current, unique, correct). Most programs fund only the first.
> - If at least one user has a Microsoft Copilot license, SharePoint admins get the SharePoint Advanced Management features that support Copilot [3].
> - Microsoft's blueprint has three pillars: remediate oversharing, set up guardrails, meet regulations [4].
> - Purview DSPM runs data risk assessments that "identify and fix potential data oversharing risks" [6].
> - Archiving stale sites in Microsoft 365 Archive takes them out of Copilot answers without deleting them [2].
> - Clean one data set, prove better answers, then scale. A tenant-wide cleanup stalls.

> **About this unit:** This is unit 8 of 20 in **[AI Transformation Leader](https://www.m365.fm/learn/course/ai-transformation-leader/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit is about clean data and SharePoint governance as the base for useful AI answers. The previous unit covers [information architecture for AI](https://www.m365.fm/learn/course/ai-transformation-leader/ai-knowledge-management-strategy/). The next unit covers [why AI rollouts fail](https://www.m365.fm/learn/course/ai-transformation-leader/why-ai-rollouts-fail/).

## What AI data governance means in Microsoft 365

Classic data governance asks where data lives, who owns it and how long it is kept. AI adds a new reader that reads everything a user can reach, at machine speed, and writes fluent summaries from it.

Microsoft is explicit about the rules this reader follows. Copilot "only surfaces organizational data to which individual users have at least view permissions" [1]. The semantic index "honors the user identity-based access boundary" [1]. Prompts, responses and data accessed through Microsoft Graph "aren't used to train foundation LLMs" [1]. So the risk is not that Microsoft learns your secrets. The risk is that your own people see what they should not, and that they believe what is no longer true.

That gives leaders two questions:

1. **Safety:** Can the wrong people reach this data through Copilot or an agent?
2. **Quality:** If the right people reach it, is it current, unique and correct?

The previous unit on [information architecture for AI](https://www.m365.fm/learn/course/ai-transformation-leader/ai-knowledge-management-strategy/) covered how knowledge is structured and described. This unit covers how it is kept clean and safe over time.

The two videos in this unit show both halves. "Tame the Data Goblins: The Secret to Microsoft Copilot Success" tells the story of a contract library where expired agreements, mislabeled files and old drafts in "final" folders led Copilot to claim a 2019 partnership was still active. Its advice: clean one small data set, test again, and only then scale. "SharePoint Is Broken for AI" traces a night of failing flows and unticketed permission changes back to missing governance and walks through SharePoint lists, Power Apps, Power Automate, AI Builder and Copilot Studio. Both are current in their advice. Three notes as of December 2026:

- The stories and times in the videos (the 2019 contract, the "03:47" failure) are illustrations, not documented incidents.
- The second video calls the Power Platform controls "DLP". Microsoft now calls them **data policies** in the Power Platform admin center [10].
- Copilot Studio controls are moving. Microsoft says Copilot Studio virtual connectors "are evolving into their own dedicated governance rules, separate from both data policies" and advanced connector policies [10].

## Five quality dimensions for Copilot answers

Leaders need a shared language for "good data". These five dimensions explain almost every wrong Copilot answer we see. The first four are about quality, the fifth about safety.

| Dimension | Question | Typical failure in Copilot | Control |
|---|---|---|---|
| Currency | Is this the valid version? | Quotes a policy that was replaced last year | Status metadata, review dates, retention, archive [2][8][9] |
| Uniqueness | Is there one authoritative copy? | Mixes three versions of a price list | Archive duplicates, "only one authoritative copy" [9] |
| Correctness | Is the content right and complete? | Summarizes a draft with wrong numbers | Approval before publishing, versioning [9] |
| Ownership | Does someone answer for it? | Nobody fixes the reported error | Site ownership policies, attestation [2] |
| Access scope | Should this user see it at all? | Shows salary data to a project member | Permissions, labels, restricted discovery [2][5] |

Microsoft's agent content guidance supports the first three. It says to "use metadata to mark 'current,' 'archived,' or 'superseded' status", to "archive or delete duplicated or outdated content to ensure only one authoritative copy exists", and to consider "requiring approval for published versions" so drafts stay hidden [9]. It also recommends periodic audits of libraries with views and reports to find outdated or duplicate content [9].

Use the table in steering meetings. When someone reports a wrong answer, classify it by dimension. After a month you will know whether your problem is mostly currency, mostly duplicates or mostly access. That tells you where to spend.

## The governance stack Microsoft gives you

You do not need a third-party platform to start. Microsoft's blueprint for a secure and governed Copilot foundation groups the work into three pillars: "remediate oversharing", "set up guardrails" and "meet regulations" [4]. It aims "to reduce Copilot exposure quickly, then harden your environment with enforceable defaults" [4]. The table maps the main tools to the leadership question they answer.

| Tool | What it does | Leader question it answers |
|---|---|---|
| Content management assessment (SAM) | Identifies "potentially overshared content"; Microsoft says to rerun it "every 30 days" [2] | Where is our exposure today, and is it shrinking? |
| Data access governance reports (SAM) | Site permissions baseline, "Everyone except external users" report, sharing links activity [2] | Which sites are open to everyone? |
| Restricted Content Discovery (SAM) | Reduces "accidental exposure while leaving site permissions unchanged" [2] | Can we keep a site out of Copilot while we fix it? |
| Restricted Access Control (SAM) | Users outside a specified group "can't access the site or its contents" [2] | Can we lock down our most sensitive sites now? |
| Inactive site, ownership and attestation policies (SAM) | Notify owners, reduce ownerless sites, confirm site information [2] | Who owns each site, and is it still needed? |
| Microsoft 365 Archive | Keeps inactive sites out of reach; in Microsoft's words, "Copilot isn't trained on archived content" [2] (read: not used for grounding, since Copilot is not trained on tenant data at all [1]) | How do we remove stale content from answers without deleting it? |
| Purview Data Security Posture Management (DSPM) | Data risk assessments, objectives such as preventing data exposure in Copilot interactions, AI observability [6] | Is sensitive data showing up in AI use? |
| Sensitivity labels | Copilot honors encryption usage rights; new content inherits the source label [1][5] | Is our most sensitive content protected wherever it goes? |
| Retention policies and labels | Retain, delete, or retain then delete after a set period [8] | Does old content leave on schedule? |
| Audit and eDiscovery for Copilot | Prompts and responses are "captured in the unified audit log" and are searchable [5] | Can we investigate an AI incident? |
| Power Platform data policies | Guardrails "to help reduce the risk of users unintentionally exposing organizational data" through connectors [10] | Can makers connect business data to the wrong services? |

A few details matter for decisions:

- **DSPM has a new version.** The older experience is now "Data Security Posture Management for AI (classic)", which Microsoft says is "now replaced with a new version" with support for AI apps and agents [7]. The classic version runs a weekly assessment for "the top 100 SharePoint sites based on usage" [7]. Plan new work in the current DSPM [6].
- **Item-level remediation is limited.** In the classic DSPM for AI, item-level scanning for overshared items is restricted to SharePoint and "a current maximum of 10 SharePoint sites" [7]. It is a targeting tool, not a tenant-wide cleanup.
- **Agents act, people approve.** DSPM can use Security Copilot agents, but Microsoft states: "You review, approve, or customize automated actions taken by AI agents, and these actions are always audited" [6].
- **Labels need the right usage rights.** For encrypted content, Copilot needs the EXTRACT and VIEW usage rights to return the data [5].

## The operating model: who decides what

Tools without decision rights create tickets nobody closes. A simple operating model has four roles.

| Role | Decides | Does |
|---|---|---|
| Executive sponsor | Scope, priorities, budget, risk acceptance | Chairs a monthly 30-minute data review |
| Data owner (per domain, for example HR or sales) | What is current, what is retired, who may access | Signs off on cleanups and access changes |
| Data steward (per domain) | How metadata and status are applied | Runs the monthly checks, triages wrong-answer reports |
| Platform team (IT, security, compliance) | How controls are configured | Runs SAM reports, DSPM, labels, retention, data policies |

Two rules keep the model honest.

**IT never decides what is true.** IT can find duplicates. Only the data owner can say which one stays. When IT archives without that decision, the business restores everything and trust drops.

**Every control has an owner and a review date.** A Restricted Content Discovery setting added "temporarily" during a pilot should have a date when someone checks whether it is still needed. The same applies to exceptions in data policies.

Microsoft's own deployment guidance for SharePoint content asks to "confirm each site has an assigned site owner" and suggests flows that "notify owners when a document is due for review" [9]. These are small steps that make the model work in practice.

## The one-dataset cleanup sprint

The first video's central advice is to clean one small data set first, then test. This matches Microsoft's blueprint idea of reducing exposure quickly before hardening [4]. Here is a two-week sprint a leader can sponsor without a large project.

**Day 1: pick the data set.** Choose one library or site that pilot users ask about daily, for example the contract library, the HR policy library or the sales price lists. Keep it small enough to clean in two weeks.

**Day 2: write test questions.** Ten questions the pilot users really ask. Run them in Copilot. Record the answer, the cited file and a score (correct, partly correct, wrong).

**Days 3 to 5: classify the failures.** Use the five dimensions. Expired contract quoted: currency. Three price lists: uniqueness. Salary file cited: access scope.

**Days 6 to 9: fix with the data owner.**
- Archive or delete duplicates so one copy remains [9].
- Set status to current, archived or superseded [9].
- Remove "Everyone except external users" access where it is not needed, using the data access governance reports [2].
- Apply Restricted Content Discovery to sensitive sites you cannot fix in time [2].
- Add a retention label or policy so expired content leaves on schedule [8].

**Day 10: re-test and publish the result.** Run the same ten questions. Show the before and after to pilot users and the sponsor. A visible improvement on real questions does more for trust than any training session.

Then repeat with the next data set. The first video's checklist ends with ten actions, starting with "limit your sources" and "clean the worst folders first" and ending with "keep a rollback plan". The sprint above covers the data part. The people part belongs to the next unit on [why AI rollouts fail](https://www.m365.fm/learn/course/ai-transformation-leader/why-ai-rollouts-fail/).

## Governance beyond documents: lists, apps, flows and agents

Copilot and agents do not only read documents. They read SharePoint lists, use Power Automate flows and call connectors. The second video argues that AI failures in Microsoft 365 often start in this layer. Leaders do not need to know the code, but they need to fund five disciplines.

**1. Schema discipline for lists.** Business lists that feed AI need agreed columns, required fields and owners. If anyone can add a column or change a choice value, reports and agents break silently. Treat key lists like small databases with a change process.

**2. Deterministic apps.** Apps that write business data should validate input and handle conflicts when two people edit the same record. The video shows how to do this in Power Apps. The leader point: an AI answer is only as good as the record an app saved.

**3. Flows with logs and guardrails.** Flows should log what they do and fail visibly. A flow that fails at night without an alert produces stale data for every Copilot answer the next morning. Ask for an owner and an alert route for every business-critical flow.

**4. Human review for AI extraction.** When AI extracts data from documents, a person should review uncertain results before they become business data. The same applies to AI-generated metadata in SharePoint, where suggested columns are marked as AI-generated and can be edited before saving [11].

**5. Data policies and environments.** Power Platform data policies control which connectors apps, flows and agents may use. If a policy blocks a connector, "a maker can't save their flow or app that uses this connector", and running resources that use a blocked connection "fail at runtime" [10]. Full enforcement can take up to 24 hours, though "in most cases, it's within an hour" [10]. Combine data policies with a clear environment strategy (separate development, test and production) and solution-based deployment.

Agents need their own boundaries. Keep each Copilot Studio agent on a narrow task with named knowledge sources, an owner and a review date. The broader governance of agents follows in [unit 13 on stopping agent sprawl](https://www.m365.fm/learn/course/ai-transformation-leader/agent-sprawl/).

## Worked example: the contract library

*This example is illustrative and follows the story in the first video.*

A professional services firm with 800 employees gave Copilot to 60 people in legal and sales. In week two, a sales director asked Copilot for open agreements with a key supplier. Copilot listed an agreement that had expired in 2021 and a draft that was never signed. Legal escalated. Usage in the pilot group fell by half.

**Diagnosis.** The contract library had 4,000 files. Many signed contracts sat next to drafts with names like "final_v3". There was no status column. The library was shared with "Everyone except external users" because a past project needed quick access. Nobody was named as owner.

**Decisions.** The general counsel became data owner for contracts. A legal operations manager became data steward. The sponsor accepted a two-week pause for the sales part of the pilot.

**Sprint.** The platform team ran the data access governance reports and removed the broad access group from the library [2]. While permissions were being fixed, the site was kept out of Copilot with Restricted Content Discovery [2]. The steward added a status column and a contract end date. Drafts older than one year were moved to an archive site, which takes them out of Copilot answers once the site is archived [2]. A retention label now keeps signed contracts for the legal period and then deletes them [8]. A flow notifies the owner 60 days before a contract's end date.

**Result.** Nine of ten test questions were answered correctly after the sprint, against four of ten before. Restricted Content Discovery was removed once permissions were clean. The firm used the same pattern for HR policies next.

**What the example teaches.** The wrong answer had three causes at once: currency (expired contract), correctness (unsigned draft) and access scope (open library). One owner and one short sprint fixed all three.

## Metrics leaders should see every month

Keep the dashboard short. Six numbers are enough for a monthly review.

| Metric | Source | Why it matters |
|---|---|---|
| Test question accuracy per domain | Your own scoring sheet | The only direct measure of answer quality |
| Overshared sites found and fixed | Content management assessment, rerun every 30 days [2] | Shows exposure trend |
| Sites shared with "Everyone except external users" | Data access governance reports [2] | Most common source of accidental reach |
| Sites without an active owner | Site ownership policy results [2] | No owner means no fixes |
| DSPM data risk assessment findings | Purview DSPM [6] | Shows sensitive data in AI use |
| Wrong-answer reports by dimension | Feedback channel triage | Shows where to invest next |

Avoid vanity numbers. "Number of labels created" or "number of policies deployed" says nothing about whether answers improved. Tie every metric to either exposure or answer quality.

## Common mistakes

- **Funding security, ignoring quality.** Locking down data stops leaks but not wrong answers. Both halves need an owner.
- **Tenant-wide cleanup first.** It takes months and shows nothing. Start with one data set that pilot users care about.
- **IT deciding what is true.** IT finds duplicates. The data owner decides which one stays.
- **Temporary restrictions that never end.** Every Restricted Content Discovery or Restricted Access Control setting needs a review date.
- **Ignoring lists and flows.** A broken flow or an uncontrolled list damages answers as much as a messy library.
- **Deleting instead of archiving.** If you are unsure, archive. Archived content is out of Copilot answers [2] but still retrievable.
- **Planning in the old DSPM.** New work belongs in the current DSPM; the classic version will not get new features [7].
- **No incident path.** If nobody knows how to investigate a wrong or risky answer, every incident becomes a crisis. Audit and eDiscovery for Copilot exist [5]; agree in advance who uses them.

## Limits and licensing (as of December 2026)

- **SharePoint Advanced Management with Copilot.** If your organization assigns at least one Microsoft Copilot license, SharePoint admins get the SAM features that support Copilot [3]. In that feature list, the sensitivity labels feature requires E5 or G5 [3]. "Restricted site creation by apps" is not included and needs the SAM Plan 1 add-on [3].
- **Purview DSPM.** The Learn pages for DSPM [6][7] and the Purview service description [12] name no plan for DSPM. The service description points to the DSPM for AI considerations page, which sets prerequisites instead: Microsoft 365 Copilot licenses for Copilot and agents, and pay-as-you-go billing for other AI apps [13]. That page describes the classic version, so confirm the new DSPM with your licensing partner.
- **Classic DSPM for AI limits.** Weekly default assessment covers the top 100 SharePoint sites by usage; item-level scanning covers up to 10 SharePoint sites and not OneDrive [7].
- **Retention.** Retention wins over deletion, and "the longest retention period wins" [8]. Retention policies and basic retention labels are included in Microsoft 365 E3, E5 and Business Premium; event-based retention, disposition review and records need E5-tier or Microsoft Purview Suite licenses. Retention for Copilot interactions needs Microsoft 365 E3 or E5 plus Microsoft 365 Copilot [12].
- **Copilot interaction data.** Retention policies can retain or delete Copilot prompts and responses using the "Microsoft Copilot Experiences" location [5].
- **Power Platform data policies.** Enforcement can take up to 24 hours [10]. Copilot Studio controls are moving to dedicated governance rules [10]; check the Copilot Studio documentation when you set agent rules.
- **Autofill metadata.** Processing new files in a library with autofill columns is covered by the Copilot license; Advanced Autofill uses Copilot Credits [11].

## FAQ

### What is AI data governance?

It is the set of rules, owners and controls that make sure AI tools reach only the data they should, and that this data is current, unique and correct. In Microsoft 365 it combines permissions, SharePoint Advanced Management, Purview and Power Platform data policies with business ownership.

### Does Copilot see all data in our tenant?

No. Copilot only uses data a user can at least view [1]. But if a site is shared with everyone, Copilot can use it for everyone. That is why oversharing reports come first [2].

### Is SharePoint Advanced Management included with Microsoft 365 Copilot?

The features that support Copilot are. If at least one user has a Microsoft Copilot license, SharePoint admins get them [3]. The sensitivity labels feature needs E5 or G5, and restricted site creation by apps needs the SAM Plan 1 add-on [3], as of December 2026.

### How do we stop Copilot from using outdated documents?

Mark status as current, archived or superseded, keep one authoritative copy [9], and archive inactive sites, which takes them out of Copilot answers [2]. Retention labels can delete expired content on schedule [8].

### What is DSPM for AI?

It is the Microsoft Purview tool for discovering and reducing data risk in AI use. The classic "DSPM for AI" has been replaced by a new Data Security Posture Management that covers AI apps and agents [6][7]. It includes data risk assessments for oversharing [6].

### How long does a Copilot data cleanup take?

One data set can be cleaned in about two weeks if a data owner decides quickly. A whole tenant takes many months. Start with the data sets your pilot users depend on and repeat the sprint.

### Who should own AI data governance?

The business owns the data and decides what is current. IT, security and compliance own the controls. An executive sponsor sets priorities and accepts risks. Without a business data owner per domain, cleanups stall.

## Conclusion and next steps

Copilot turns data problems into answer problems. Overshared sites become exposure. Old drafts become confident wrong answers. AI data governance fixes both with the same pattern: a business owner who decides, a steward who maintains, and Microsoft controls that find, restrict, archive and expire content. Start with one data set, prove better answers, and repeat.

This month:

1. Name a data owner and a steward for your first pilot domain.
2. Run the content management assessment and the data access governance reports.
3. Run a two-week cleanup sprint on one data set with ten test questions.
4. Set up a monthly review with the six metrics above.

Continue with [unit 9 on why AI rollouts fail](https://www.m365.fm/learn/course/ai-transformation-leader/why-ai-rollouts-fail/), which covers the people and process side. For the structure behind clean data, revisit [unit 7 on information architecture for AI](https://www.m365.fm/learn/course/ai-transformation-leader/ai-knowledge-management-strategy/). Policy questions for agents follow in [unit 16 on control beyond the admin center](https://www.m365.fm/learn/course/ai-transformation-leader/ai-governance-framework/). Further reading on m365.fm: [conquering data rot](https://www.m365.fm/community/u/mirko-p/blog/conquering-data-rot-how-clean-data-powers-better-ai/), [Copilot data quality issues and risks](https://www.m365.fm/community/u/mirko-p/blog/copilot-data-quality-issues-and-risks-a-deep-dive/), [Purview oversharing and Copilot tenant readiness](https://www.m365.fm/community/u/mirko-p/blog/microsoft-purview-oversharing-copilot-tenant-readiness/) and the glossary entries [data governance](https://www.m365.fm/entity/data-governance/), [data quality](https://www.m365.fm/entity/data-quality/), [oversharing](https://www.m365.fm/entity/oversharing/) and [DSPM for AI](https://www.m365.fm/entity/dspm-for-ai/). All units are on the [AI Transformation Leader course page](https://www.m365.fm/learn/course/ai-transformation-leader/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Data, Privacy, and Security for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy (S)
2. Get ready for Microsoft Copilot and agents with SharePoint Advanced Management (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices (S)
3. SharePoint Advanced Management licensing (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-licensing (S)
4. Secure and govern Microsoft Copilot: Foundational deployment guidance (last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/secure-govern-copilot-foundational-deployment-guidance (S)
5. Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot & Microsoft 365 Copilot Chat (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
6. Learn about Data Security Posture Management (last updated May 26, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/data-security-posture-management-learn-about (S)
7. Learn about Data Security Posture Management for AI (classic) (last updated December 15, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/dspm-for-ai (S)
8. Learn about retention policies and retention labels (last updated July 22, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/retention (S)
9. Optimizing SharePoint content for Employee Self-Service agents (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/employee-self-service/optimization-sharepoint (S)
10. Data policies (Power Platform; last updated October 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention (S)
11. Create autofill columns (last updated September 25, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/knowledge-agent-organize-files (S)
12. Microsoft Purview service description (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)
13. Considerations for deploying Microsoft Purview Data Security Posture Management for AI (classic; last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ai-microsoft-purview-considerations (S)

# Editorial notes

- Course: AI Transformation Leader (`ai-transformation-leader`), unit 8 "Data quality and governance". Videos: 7MFLaeAS8zw "Tame the Data Goblins: The Secret to Microsoft Copilot Success" (18:01) and q_cIG2nhclE "SharePoint Is Broken for AI: How Better Governance and Data Strategy Fix Microsoft 365 AI Failures" (34:19). Flagged in the text: stories and times are illustrative; "DLP" now "data policies" [10]; Copilot Studio virtual connectors moving to dedicated governance rules [10]. The first video's ADKAR, champions and training parts are left to units 9 and 10.
- Boundaries: unit 7 covers structure, metadata model and navigation; unit 9 covers rollout mistakes and recovery; unit 13 covers agent sprawl; unit 16 covers governance beyond the admin center. Admin configuration of SAM and labels is not repeated.
- Our recommendation, not from a source: the five quality dimensions, the operating model, the two-week sprint, the six metrics, the worked example (illustrative, based on the video story). Technical claims from the second video about list indexing, delegation and ETag concurrency were kept at principle level because no source was opened for them.
- [2]: last-updated date not captured in this session (an earlier unit article recorded November 20, 2026).
- Licensing for DSPM and retention: verified against the Purview service description [12] and the DSPM for AI considerations page [13] in a Round B addendum. The new DSPM's licensing is not stated on any opened page.
- Competitive analysis based on search listings only (budget). Recheck in Round A.
- Volatile: SAM licensing [3], DSPM version and limits [6][7], Copilot Studio governance rules [10]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the English video summaries and German transcripts of 7MFLaeAS8zw and q_cIG2nhclE and 11 sources opened today (Microsoft Learn first). No pre-written source article for this course.
- Internal links: course page (3x), units 7, 9, 13, 16 (slugs from `artikel-slugs.txt`), blog posts conquering-data-rot-how-clean-data-powers-better-ai, copilot-data-quality-issues-and-risks-a-deep-dive, microsoft-purview-oversharing-copilot-tenant-readiness (keys in `data/sidebar_related.json`), entities data-governance, data-quality, oversharing, dspm-for-ai, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 3,812.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-opened and checked: [2] (assessment every 30 days, RCD, RAC, lifecycle policies, archive quote; last updated November 20, 2026, added to the source), [3] (SAM with at least one Microsoft Copilot license, E5/G5 only for sensitivity labels, SAM Plan 1 for restricted site creation by apps), [6] (oversharing assessment quote, Copilot exposure objective, AI observability, agent approval quote; no license named; May 26, 2026), [7] (classic replaced, top 100 sites weekly, 10 sites item-level, OneDrive not supported; December 15, 2025), [11] (autofill licensing and AI-generated column review).
- Fixed: sensitivity label wording aligned with [3] (one feature, not several).
- Open: Purview DSPM and retention licensing still unverified; the Purview service description could not be opened (WebFetch budget exhausted). The text already says Microsoft points to it. [1], [4], [5], [8], [9], [10] not re-opened.
- Word count (`wc -w`, H1 to end of conclusion): 3814.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer before the first H2 answers "AI data governance"; keyword in H1, intro, first H2. Meta title 53, description 151 characters. Prev (unit 7) and next (unit 9) links correct; course page 2x in the article.
- Expert fix: "Copilot isn't trained on archived content" reworded in takeaways, tool table and FAQ to "archived sites drop out of Copilot answers", with a note that Copilot is not trained on tenant data [1].
- Competitive analysis: added results of a search for the bare main keyword (Snowflake, Domo, Box, Salesforce, Cohesity), assessed from listings only (WebFetch budget).
- Open: Purview DSPM and retention licensing still unverified (Round A note).
- Word count (`wc -w`, H1 to end of conclusion): 3836.

### Round B addendum: Purview licensing 2026-12-04

- Opened the Purview service description [12] (last updated November 18, 2026) and the DSPM for AI considerations page [13] (classic, May 1, 2026). Retention bullet now names the plans and the Copilot retention combinations; DSPM bullet states the prerequisites (Copilot licenses, pay-as-you-go for other AI apps). Resolves the Round A open point, except the new DSPM's licensing, which no opened page states.
- Word count (`wc -w`, H1 to end of conclusion): 3899.
