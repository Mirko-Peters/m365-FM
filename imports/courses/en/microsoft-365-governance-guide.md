# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft 365 Governance Guide: SharePoint, Purview, Copilot (59 characters) |
| Meta description | Microsoft 365 governance for admins: fix oversharing with SAM, keep records, run eDiscovery, plan backup and govern Copilot and agents. Free course guide. (154 characters) |
| Slug | `/learn/course/m365-administration-professional/microsoft-365-governance-guide/` (published URL: https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-governance-guide/; English only). Course page: https://www.m365.fm/learn/course/m365-administration-professional/ |
| Main keyword | Microsoft 365 governance (variants: Microsoft 365 governance guide, M365 governance for admins, Microsoft 365 Copilot governance) |
| Secondary keywords | SharePoint Advanced Management, oversharing, data access governance reports, site access review, Restricted Content Discovery, Restricted Access Control, Restricted SharePoint Search retirement, SharePoint Premium, document processing for Microsoft 365, autofill columns, Copilot in SharePoint, information architecture for Copilot, sensitivity labels for sites, default library label, Compliance Manager, records management, retention labels, disposition review, eDiscovery, legal hold, insider risk management, Risky AI usage, Microsoft 365 Backup, ransomware version history, Graph Data Connect, Copilot admin settings, web search in Copilot, Copilot license assignment, Copilot DLP, DSPM for AI, Copilot connectors, SharePoint lists in Copilot Studio, Agent 365, Entra Agent ID, agent registry, multitenant organization |
| Search intent | Informational and practical ("what do I have to set up, where, and in which order"). Secondary: commercial investigation (which license includes SAM, what Microsoft 365 Backup and Agent 365 cost) and training intent (free admin course, certificate). Audience: Microsoft 365 and SharePoint admins, compliance and records managers, security teams and IT leads preparing a Copilot or agent rollout |
| Target word count | 9,000 to 12,000 words (longest competitor found: about 2,200 words). Actual H1 to end of "Conclusion and first steps" incl. tables, glossary and FAQ (`wc -w`): 11,492 (after critic/SEO/expert review, December 4, 2026) |
| Language version | US English (`en-US`). New article, no German version yet: self-referencing canonical, no hreflang pair |

# Competitive analysis (google.com SERP, December 2026)

Analyzed on December 4, 2026: English results for "Microsoft 365 governance guide 2026" and "Microsoft 365 Copilot governance checklist admins SharePoint oversharing Purview". NEURONwriter was not used. Each competing page below was fetched and read. Word counts are estimates of the main text without navigation and footer.

| Page (URL) | approx. words | Strengths | Gaps |
|---|---|---|---|
| epcgroup.net/blog/microsoft-365-governance-enterprise-framework | 1,900 | updated October 2026; six-pillar model including "Copilot governance", maturity model, FAQ | no SharePoint Advanced Management, no backup, no agents or Agent 365, no multi-tenant; inconsistent timelines (8 to 16 vs. 12 to 24 weeks); "Azure AD" wording; consulting call to action |
| mrsharepoint.com/microsoft-365-governance-framework-guide/ | 1,400–1,500 | clear framework components (ownership, provisioning, IA, lifecycle) | no Purview product steps, no eDiscovery, no backup, no Copilot settings, no agents |
| learn.microsoft.com/microsoft-365/solutions/collaboration-governance-first | about 2,000 | official; governance team, roles, communication | last content update July 2023 and now archived; no Copilot, no agents, no SAM, no backup |
| learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-blueprint-oversharing | short hub | official three pillars (remediate oversharing, set up guardrails, meet regulations); states SAM is included with the Copilot license | a hub that links out; no step order across Purview, backup and agents |
| learn.microsoft.com/sharepoint/sharepoint-copilot-best-practices | medium | official five-step SAM readiness path, AI insights, Admin Agent | SharePoint only; no records, eDiscovery, Copilot settings or multi-tenant view |
| m365.fm blog posts on governance frameworks (own site) | varies | own content | narrower; this guide links to the best of them instead of competing |

**Questions people ask (collected from the pages above, Microsoft FAQ sections and comments on the course videos):** Is SharePoint Advanced Management included with Copilot? How do I find overshared SharePoint sites? What replaced Restricted SharePoint Search? What happened to SharePoint Premium and Syntex? Does Microsoft back up Microsoft 365 data? How much does Microsoft 365 Backup cost? Can ransomware destroy SharePoint version history? Are Copilot prompts discoverable in eDiscovery? Where do I turn off web search in Copilot? How do I stop Copilot from showing a site? What is Agent 365 and do I need it? How do I govern Copilot across several tenants?

**How this article beats the competition:** No ranking page covers the whole governance chain an admin owns once Copilot and agents arrive: oversharing reports, document processing, information architecture, records, eDiscovery, insider risk, backup, Copilot settings, connectors and agents. Several pages still describe Restricted SharePoint Search as the fix, treat SharePoint Premium as a current product name or say Microsoft does not back up data at all. This guide follows units 11 to 20 of the free m365.fm admin course, gives admin center paths and PowerShell cmdlets taken from Microsoft Learn, flags the course videos that are now partly outdated, and marks volatile facts "as of December 2026". Every product claim cites a page checked on December 4, 2026.

---

# Microsoft 365 Governance Guide: SharePoint, Purview, Backup and Copilot Agents

*Updated: December 2026 · Reading time: about 45 minutes (quick start: short answer, "Key takeaways" and the 30-day plan in the conclusion)*

> **Short answer:** Microsoft 365 governance in the Copilot era means four jobs. First, find and fix overshared content with SharePoint Advanced Management, which comes with Microsoft 365 Copilot. Second, keep, find and protect data with Purview: retention labels, records, eDiscovery and insider risk. Third, make sure you can restore data after ransomware, because version history is not a backup. Fourth, control Copilot settings, connectors and agents with the Microsoft 365 admin center and Agent 365. Copilot changes no permissions. It finds what users can already open, so permissions come first [1][2][10][41].

> **Key takeaways**
> - If your organization assigns at least one Microsoft Copilot license, SharePoint admins get the SharePoint Advanced Management features that support Copilot, such as oversharing reports, site access reviews, Restricted Access Control and Restricted Content Discovery [2].
> - Restricted SharePoint Search is retiring. New enablement has been blocked since July 31, 2026. Microsoft points to Restricted Content Discovery instead [8].
> - The pay-as-you-go services once sold under Syntex and SharePoint Premium are now called "document processing services". Autofill columns, OCR, prebuilt models and translation are billed by use [11].
> - Copilot prompts and responses are stored in the user's mailbox, so retention policies and eDiscovery reach them [19][25].
> - Microsoft 365 Backup costs $0.15 per GB per month for SharePoint, OneDrive and Exchange as of December 2026. Version history and the recycle bin are recovery features, not backups [28][29].
> - Web search in Copilot is controlled by the Cloud Policy setting "Allow web search in Copilot". The Microsoft Data Protection Addendum does not apply to the generated web search queries [35].
> - Agent 365 adds an agent registry, owners, blocking and risk signals. It is licensed per user, included with Microsoft 365 E7 and available as an add-on for E5, A5 and Business Premium [46][47].

> **About the course:** This guide is the second written companion to **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with 20 learning units, short explainer videos, a final test and a certificate from M365.FM. It covers units 11 to 20. Units 1 to 10 (licensing, partner tools, PowerShell and Graph, Conditional Access, Intune, mail flow, Teams and Viva, Loop and Places, permission audits and search) are in the [Microsoft 365 administration guide](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-administration-guide/). The course is our own program. It is not a Microsoft certification and is not linked to any Microsoft exam.

## Table of contents

1. [How to use this guide](#how-to-use-this-guide)
2. [Unit 11: SharePoint Advanced Management](#unit-11-sharepoint-advanced-management)
3. [Unit 12: SharePoint Premium](#unit-12-sharepoint-premium)
4. [Unit 13: Information architecture for Copilot](#unit-13-information-architecture-for-copilot)
5. [Unit 14: Compliance Manager and records](#unit-14-compliance-manager-and-records)
6. [Unit 15: eDiscovery and insider risk](#unit-15-ediscovery-and-insider-risk)
7. [Unit 16: Backup, ransomware and data access](#unit-16-backup-ransomware-and-data-access)
8. [Unit 17: Copilot admin settings](#unit-17-copilot-admin-settings)
9. [Unit 18: Copilot security and permissions](#unit-18-copilot-security-and-permissions)
10. [Unit 19: Copilot connectors and lists](#unit-19-copilot-connectors-and-lists)
11. [Unit 20: Agent governance across tenants](#unit-20-agent-governance-across-tenants)
12. [Three worked examples](#three-worked-examples)
13. [Common mistakes and how to avoid them](#common-mistakes-and-how-to-avoid-them)
14. [Limits and honest critique](#limits-and-honest-critique)
15. [Glossary: Microsoft 365 governance terms](#glossary-microsoft-365-governance-terms)
16. [FAQ: Microsoft 365 governance](#faq-microsoft-365-governance)
17. [Conclusion and first steps](#conclusion-and-first-steps)

## How to use this guide

The ten units build on each other. Units 11 to 13 clean up where content lives and who can reach it. Units 14 to 16 decide how long content is kept, how you find it for a legal case and how you get it back after an attack. Units 17 to 20 switch on Copilot, connectors and agents on top of that foundation.

Each unit section starts with the course videos for that unit, embedded on this page. The text adds what the videos cannot: current admin center paths, PowerShell cmdlets, limits and the facts that changed after a video was recorded. Where a video uses an old product name or an old limit, the text says so.

You need some basics from the first half of the course. Graph permissions, PowerShell modules and Conditional Access are explained in the [Microsoft 365 administration guide](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-administration-guide/). Unit 9 there covers permission audits and governance debt, which is the starting point for Unit 11 here.

A note on roles. Many settings below need a specific admin role. Use the least privileged role that works, such as SharePoint Administrator for SharePoint settings or AI Administrator for the Copilot page. Microsoft itself says Global Administrator "should be limited to emergency scenarios" [12][34].

## Unit 11: SharePoint Advanced Management

SharePoint Advanced Management (SAM) is the toolset that turns "we might be oversharing" into a list of sites, owners and actions. Microsoft describes it as administrative governance controls for SharePoint and OneDrive that help you "Manage content sprawl; Manage the content lifecycle; and Prevent oversharing" [1].

The first video of this unit, "Stop Copilot Data Leaks: SharePoint Advanced Management Guide", walks through data access governance reports, site owners as reviewers, block download versus Restricted Access Control and AI insights. Its chapter on "smart licensing and budgeting" predates the current licensing rule below, so skip the budgeting advice. The second video, "SharePoint Agent Data Leaks: How to Prevent Them", explains four controls for SharePoint agents: scope knowledge sources, break inheritance and label, approvals and data policies, and DLP. Those controls are still valid and are covered in Units 18 and 20.

### Who gets SAM

As of December 2026, Microsoft Learn states: "If your organization assigns at least one Microsoft Copilot license to a user, SharePoint administrators get access to the SharePoint Advanced Management (SAM) features that support your Copilot deployment" [2]. The SharePoint service description says SAM "is available as part of Microsoft 365 Copilot or as an add-on" [3].

Two exceptions matter [2]:

- The sensitivity label report in data access governance requires E5 or G5.
- Restricted site creation by apps is not included with the Copilot license. It needs the SharePoint Advanced Management Plan 1 add-on.

If your tenant has no Copilot license yet, check the SAM prerequisites page before you plan around these features.

### The SAM feature map

| Goal | Feature | What it does [1] |
|---|---|---|
| Find oversharing | Data access governance (DAG) reports | Identify sites with possibly overshared or sensitive content and start site access reviews |
| Find oversharing | Permission state report | Snapshot of permission structure across sites, OneDrive and files |
| Delegate the fix | Site access review | Sends findings to the owners of overshared sites |
| Lock a site down | Restricted Access Control (RAC) | Limits a site to users in specific groups |
| Hide a site from Copilot | Restricted Content Discovery (RCD) | Keeps high-risk sites out of Copilot and organization-wide search |
| Stop downloads | Block download policy | Blocks download of files in SharePoint, OneDrive and Teams meeting recordings |
| Clean up sprawl | Site ownership, inactive site and site attestation policies | Enforce owners, flag inactive sites, ask owners to confirm a site is still needed |
| Audit changes | Change history report | Tracks site and setting changes over the last 180 days |
| Watch agents | Agents in SharePoint insights, agent access monitoring | Shows recently created agents and how agents interact with content |
| Get advice | AI insights | Extracts patterns from admin reports and suggests actions |

### Step 1: run the data access governance reports

In the SharePoint admin center, expand **Reports** and select **Data access governance** [4]. You find five main reports [4]:

| Report | Type | What it shows |
|---|---|---|
| Site permissions across your organization | Snapshot (recommended) | Sites with the broadest access, such as thousands of users, guests or "Everyone except external users" |
| Site permissions for users or groups | Snapshot | All sites a given user or group can reach |
| Sensitivity label applied to files | Snapshot | Sites that hold files with specific labels |
| Sharing links | Activity | Sites where users created the most links in the last 28 days |
| Shared with "Everyone except external users" | Activity | Sites where content was shared with all internal users |

Microsoft recommends running the permissions snapshot quarterly and the sharing links and EEEU activity reports monthly [4]. Activity reports cover the last 28 days [4]. One trap: if your tenant hides user, group and site names in reports, a Global Administrator must clear **Display concealed user, group, and site names in all reports** in the Microsoft 365 admin center, or the reports might not work [4].

### Step 2: hand the fix to site owners

IT admins often cannot see item-level detail for compliance reasons. Site access reviews solve that. You pick sites in a DAG report, select **Initiate site access review**, customize the email and send it [5]. The owner gets a link to a review page, removes EEEU or broad links through **Manage access**, and selects **Complete review** [5]. You track status on the **My review requests** tab [5].

Limits as of December 2026 [5]:

- Up to 100 sites at a time from the web view. Use PowerShell for more.
- Up to 1,000 site access reviews per calendar month from the **Site permissions across your organization** report.
- SharePoint sites only, not OneDrive.

The process only works when every site has a real owner. That is why the site ownership policy belongs in the same sprint.

### Step 3: lock down the sites that must stay closed

Restricted Access Control limits a site to members of up to 10 Microsoft Entra security groups or Microsoft 365 groups [6]. Users outside the group cannot open the site or its files, even with an old permission or a sharing link, and "Copilot and organization wide search results also honor the policy" [6].

Turn it on for the tenant first: **Policies** > **Access control** > **Site-level access restriction** > **Allow access restriction**, or in PowerShell [6]:

```powershell
Set-SPOTenant -EnableRestrictedAccessControl $true
Set-SPOSite -Identity https://contoso.sharepoint.com/sites/HR -RestrictedAccessControl $true
Set-SPOSite -Identity https://contoso.sharepoint.com/sites/HR -AddRestrictedAccessControlGroups <group GUID>
```

The tenant command can take up to an hour to take effect [6]. Two details people miss. Group membership alone does not grant access: a user needs both site permission and group membership [6]. And sharing does not follow the policy by default. To block sharing with people outside the control groups, set `Set-SPOTenant -AllowSharingOutsideRestrictedAccessControlGroups $false` [6].

### Step 4: hide sensitive sites from Copilot while you clean up

Restricted Content Discovery limits discovery of a site's content "in organization-wide search results and Microsoft Copilot responses" and removes AI entry points such as the Copilot button and agent creation on that site [7]. It "doesn't change existing permissions" [7]. Members still open the files directly, and Copilot still works on a document a user already has open [7]. Purview eDiscovery and auto-labeling keep working [7].

Path: **Sites** > **Active sites** > select the site > **Settings** > **Restrict content from Microsoft Copilot** [7]. PowerShell:

```powershell
Set-SPOSite -Identity https://contoso.sharepoint.com/sites/Finance -RestrictContentOrgWideSearch $true
Get-SPOSite -Identity https://contoso.sharepoint.com/sites/Finance | Select RestrictContentOrgWideSearch
```

The change must propagate through the index. For sites with more than 500,000 items it can take more than a week [7]. RCD works on SharePoint sites only, not OneDrive, and Microsoft calls it "a temporary governance control" [7]. Use it selectively, because heavy use makes Copilot answers less complete [7].

### What happened to Restricted SharePoint Search

Many 2024 guides recommend Restricted SharePoint Search, an allow list of up to 100 sites for organization-wide search and Copilot. As of December 2026 the Microsoft Learn page says: "Restricted SharePoint Search is retiring. Starting July 31, 2026, new enablement is blocked" [8]. It also says the feature "isn't a security boundary" [8]. If you still run it, plan the move to RAC, RCD and real permission fixes now.

### Microsoft's five-step readiness path

Microsoft's SAM readiness page orders the work in five steps [9]: run the content management assessment (and rerun it every 30 days), apply site lifecycle policies and archiving, prevent oversharing with DAG reports, RAC and RCD, use the SharePoint Admin Agent, and set up backup and restore. Sites with overlapping risk signals, such as sensitive data plus "Anyone" links, should be treated as high risk [9].

**Checklist: SAM in the first 30 days**

- [ ] Confirm that at least one Copilot license is assigned, so SAM features are available [2]
- [ ] Run the site permissions snapshot and the EEEU and sharing link reports [4]
- [ ] Turn on the site ownership policy in simulation mode and fix ownerless sites
- [ ] Send site access reviews for the top overshared sites, at most 100 per batch [5]
- [ ] Apply RAC to HR, legal, finance and board sites [6]
- [ ] Apply RCD only where cleanup will take weeks, with an end date in your ticket [7]
- [ ] Replace Restricted SharePoint Search if it is still active [8]

## Unit 12: SharePoint Premium

SharePoint Premium was the 2023 brand for Microsoft's AI content services: document processing, content experiences and content governance. The name has changed again. As of December 2026, Microsoft Learn calls the pay-as-you-go part "document processing for Microsoft 365" and says: "The pay-as-you-go services previously offered under Microsoft Syntex are now referred to as document processing services. The features and functionality of these services remain unchanged" [11]. The governance part, SAM, now ships with Copilot (Unit 11).

Both videos in this unit use the older name. "SharePoint Premium (Syntex): Document Processing, Governance, Copilot" explains the idea well: experiences as the brain, processing as the muscles, governance as the doorman. Treat its licensing chapter as outdated. "SharePoint Premium: AI-Ready Content for Copilot" shows invoice processing, contract classification, Power Automate and image tagging. The models still exist under the new name. The setup path is different now, see below.

### What document processing includes

| Service | What it does [11] | Typical admin use |
|---|---|---|
| Autofill columns | Uses large language models to extract or generate content into library columns | Contract end date, customer name, summary |
| Prebuilt models | Extract data from contracts, invoices, receipts and other types | Invoice intake |
| Structured, freeform and unstructured models | Classify documents and extract information | Mixed inbound mail, forms |
| Optical character recognition | Extracts printed or handwritten text from images | Scanned archives |
| Taxonomy tagging | Tags terms from term sets automatically | Consistent metadata |
| Image tagging | Finds and sorts images in libraries | Marketing asset libraries |
| Content assembly | Generates repetitive documents such as contracts and letters | Standard agreements |
| Document translation | Creates a translated copy that keeps the format | Policies in several languages |
| eSignature | Sends signature requests while content stays in Microsoft 365 | Simple approvals |

Billing is pay-as-you-go: "Use the document processing services without any license commitment or upfront purchasing" [11]. Any user can use enabled services, and you pay only when they run [11]. That makes budget controls important.

### Setup path

You need SharePoint Administrator or Global Administrator rights, and pay-as-you-go billing must be set up first [12]. Then [12]:

1. In the Microsoft 365 admin center, select **Setup** and view **Billing and licenses**.
2. Select **Activate pay-as-you-go services** and then **Get started**.
3. On the **Pay-as-you-go services** page, open **Settings** and select **Document processing services**.
4. Select the service, choose which sites can use it and save.

Start with "selected sites" rather than all sites. A pilot library with a named owner tells you the real cost per document before anyone else can run models.

### Autofill columns in practice

Autofill columns write the answer to a prompt into a library column [13]. Microsoft's recommended limits are "no more than 10 columns per library and processing files no larger than 65 pages" [13]. Encrypted files are not analyzed, and Person, Location, Image and Lookup columns are not supported [13]. Changed documents are reprocessed only when a user triggers it [13]. And Microsoft warns: "AI-generated content might be incorrect. Be sure to check the column results" [13].

Autofill also appears inside Copilot in SharePoint. There, everyday autofill is included with the Microsoft 365 Copilot license, while real-time autofill is advanced work billed in Copilot Credits [14]. Decide which path you use per library, or you pay twice for the same metadata.

### Why this matters for Copilot

Copilot and search work better with metadata. Microsoft says columns and content types "are the two most important metadata elements" for organizing documents, and that metadata also "helps with search" [15]. Document processing is one way to add that metadata at scale. It is not a substitute for a clean library structure (Unit 13).

**Checklist: a safe document processing pilot**

- [ ] Pay-as-you-go billing linked and a budget owner named [12]
- [ ] One service, one site, one library for the pilot
- [ ] Prompt text for each autofill column reviewed by the business owner
- [ ] Ten sample files checked by hand before the library goes live [13]
- [ ] Monthly cost review, then decide on more sites

## Unit 13: Information architecture for Copilot

Copilot does not invent your structure. It reads what is there. If ten versions of a proposal sit in nested folders with no metadata, Copilot cannot know which one is final. Information architecture (IA) is how you fix that before you scale AI.

The first video, "Fix SharePoint Sprawl Before Copilot: Governance and Labels", names the usual problems: permission drift, orphaned teams, outdated content and stray sites, and proposes a five-part governance ritual. The second, "Microsoft 365 Information Architecture for Copilot Search", covers hubs, content types, metadata and Viva Connections as a front door, and ends with a grounding checklist. Both are current in their advice. Their numbers about hallucination rates are illustrations, not Microsoft data.

### The six elements of IA

Microsoft lists six elements of information architecture in modern SharePoint [15]:

1. Global navigation
2. Hub structure and organization
3. Local site and page navigation
4. Metadata architecture
5. Search experiences
6. Personalized content experiences

### Flat sites, hubs and metadata

Microsoft's guidance is clear: "In the modern SharePoint experience, subsites aren't recommended" [15]. Plan "one site for each discrete topic, task, or unit of work" and connect related sites with hubs [15]. Each site can belong to only one hub at a time [15]. Folders beyond "one or two levels of nesting" create "a significant discoverability burden" [15]. Use topic-specific libraries with site columns instead.

Navigation is part of IA too. Microsoft recommends planning navigation "from the perspective of the user", deleting the default navigation of communication sites before launch and testing with card sorting and tree testing [16].

### Labels: container versus file

Sensitivity labels work at two levels, and admins mix them up often.

| | Container label (site, team, group) | File label |
|---|---|---|
| Controls | Privacy, guest access, external sharing, access from unmanaged devices, authentication context [17] | Encryption, content marking, DLP conditions |
| Applies to files inside? | No. "Items in these containers however, do not inherit the labels" [17] | Yes, per file |
| Setup step | Enable label support for groups and run `Execute-AzureAdLabelSync` in Security & Compliance PowerShell [17] | Enable sensitivity labels for Office files in SharePoint and OneDrive |

To label files by location, use a default sensitivity label on a document library. It applies to new files and to edited files without a label or with a lower-priority label. It does not override manual labels and does not touch files at rest [18]. Check prerequisites with `(Get-SPOTenant).EnableAIPIntegration`, which must return True [18]. The feature needs an eligible premium subscription [18]. As of December 2026 that means an E5-level license such as Microsoft 365 E5, Office 365 E5 or the E5 Information Protection and Governance add-on; Microsoft 365 E3 and Business Premium do not include it [53].

Labels matter for Copilot in two ways. New content Copilot drafts in Word, PowerPoint or Outlook from a labeled file inherits that label and its protection [19]. And for encrypted files, users need both the VIEW and EXTRACT usage rights before Copilot returns the data [19].

### A grounding checklist for one business area

- [ ] One site per unit of work, joined to the right hub [15]
- [ ] Old subsites and nested folders flattened where possible [15]
- [ ] A content type and three to five site columns for the main document types [15]
- [ ] A "Status" column or naming rule that marks final versions
- [ ] Container label on the site, default file label on sensitive libraries [17][18]
- [ ] Owners confirmed through the site ownership policy (Unit 11)
- [ ] Five typical questions asked in Copilot, and cited sources checked

For a longer treatment of SharePoint IA and governance, read the m365.fm post [SharePoint information architecture governance guide](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-information-architecture-governance-guide/).

## Unit 14: Compliance Manager and records

Governance is not only about who can see content. It is also about how long you keep it and how you prove what you did. This unit covers two Purview tools: Compliance Manager for the big picture and records management for the content itself.

The first video, "Microsoft Purview Compliance Manager: The Ultimate Beginner's Guide", explains assessments, improvement actions and the compliance score with the shared responsibility model. The second, "Microsoft Purview Records Management Simply Explained", walks through retention labels, record declaration, disposition review and audit history. Both match current Microsoft documentation in substance.

### Compliance Manager in one page

Microsoft describes Compliance Manager as a solution that "helps you automatically assess and manage compliance across your multicloud environment" [20]. It has five building blocks [20]:

| Element | Meaning |
|---|---|
| Control | "A requirement of a regulation, standard, or policy." Microsoft managed, customer managed or shared |
| Assessment | A group of controls from one regulation or standard |
| Regulation template | Microsoft offers "over 360 regulatory templates"; you can also build your own |
| Improvement action | Guidance for a control. You can assign it, store evidence and add notes |
| Compliance score | Points for completed actions, starting from the "Microsoft 365 data protection baseline" |

Which assessments you can use depends on your licensing agreement [20]. For Microsoft managed controls you see "implementation details and audit results" [20]. That is the shared responsibility model in practice: Microsoft documents its part, you document yours.

Compliance Manager also offers regulatory templates "for all generative AI apps", according to the Purview page for Copilot [19]. If your board asks how Copilot fits your compliance program, an AI assessment is a structured answer.

**How to use it without drowning:**

1. Start with the default data protection baseline. Do not add ten regulations on day one.
2. Add the one or two regulations your auditors actually test.
3. Assign improvement actions to named owners with due dates.
4. Store evidence in the action, not in a separate spreadsheet.
5. Review the score monthly and explain changes, not just the number.

The score is a progress tracker, not proof of compliance. An auditor will still ask for evidence.

### Retention policies versus retention labels

Retention is the base of records management. Microsoft compares the two tools like this [22]:

| Capability | Retention policy | Retention label |
|---|---|---|
| Scope | Site or mailbox level | Item level (document, email, folder) |
| Applied manually by users | No | Yes |
| Applied by conditions (sensitive info, keywords, classifiers) | No | Yes |
| Persists when content moves in the tenant | No | Yes |
| Declare an item as a record | No | Yes |
| Start retention from an event | No | Yes |
| Disposition review | No | Yes |

When several settings apply, Purview decides with four principles in order: retention wins over deletion, the longest retention period wins, explicit wins over implicit for deletions, and the shortest deletion period wins [22]. An item can have only one retention label at a time [22].

One cost to plan for: when retained content is edited or deleted in SharePoint or OneDrive, a copy goes to the Preservation Hold library, which counts against site storage [22]. Copilot and Teams content is kept in a hidden SubstrateHolds folder in the mailbox [22].

### Records and regulatory records

A retention label can mark an item as a record. A record is locked against certain edits and deletion. A regulatory record goes further: "after it is applied to content, nobody, not even a global administrator, can remove the label" [21]. Its retention period can only be extended, it cannot be applied by auto-labeling policies, and the option must first be enabled with PowerShell [21]. Use regulatory records only when a law demands that level. A wrong regulatory label cannot be taken back.

Records management also includes file plans, event-based retention and export of disposed items [21].

### Disposition review

Disposition review lets people confirm before records are deleted. Facts as of December 2026 [23]:

- Reviewers need the **Disposition Management** role, which is in the Records Management role group. A Global Administrator does not have it by default.
- Up to five review stages and up to 10 users or mail-enabled security groups per stage. Microsoft 365 groups are not supported.
- Reviewers can approve, relabel or extend. On the final stage, approved items are deleted within 15 days.
- Turn on auditing at least one day before the first disposition action.
- Disposition review only works with retention labels, not with retention policies.

**Checklist: records management basics**

- [ ] A file plan with label names that business users understand [21]
- [ ] Retention labels published to the right locations [22]
- [ ] Default labels on libraries that hold contracts or HR files (Unit 13)
- [ ] Records Management role group populated, not just Global Administrators [23]
- [ ] Disposition reviewers named for every label with review [23]
- [ ] Regulatory records only after legal sign-off [21]

## Unit 15: eDiscovery and insider risk

eDiscovery answers the question "can we find and preserve everything about this matter?" Insider risk management answers "is someone inside misusing data right now?" Both are Purview solutions, and both reach Copilot interactions.

The video "Microsoft Purview eDiscovery Explained: Cases, Holds, Export" follows a case from data sources to legal hold, search, review set and export. The workflow is current. Some screens differ because Microsoft moved eDiscovery to a new experience in the Purview portal (below). "Microsoft Purview Insider Risk Management: The Ultimate Guide" introduces policies, indicators and alerts. Check its template list against the current one below, because Microsoft added AI-related templates.

### eDiscovery: what changed

In the new eDiscovery experience in the Microsoft Purview portal [24]:

- Cases are "the primary component of the eDiscovery workflow".
- Content Search functionality "is now included in a system generated eDiscovery case by default" for the eDiscovery Manager and Administrator role groups.
- Advanced indexing runs automatically during searches and when you add results to a review set.
- Exports use one structure for premium and standard features.

The workflow stays the same: create a case, add data sources, place holds, search, add results to a review set (premium), tag and review, export.

**Standard versus premium:** Standard eDiscovery covers search, holds, statistics, export, case management and search and delete. Premium adds review sets, tagging, analytics, OCR, conversation threading and decryption. Premium features come with Office 365 E5, Microsoft 365 E5 or related E5 add-ons [24].

### Copilot data in eDiscovery

"All user prompts and responses from AI applications are stored in a user's mailbox" [25]. To find them, build a search with the **Item class** condition and select **Copilot activity** [25]. Copilot memories also show up, as contacts [25]. Deleting Copilot data needs the Search And Purge role [25].

For retention, use a retention policy with the **Microsoft Copilot Experiences** location [19]. Prompts and responses are also captured in the unified audit log [19].

### A legal hold in five steps

1. Create a case in eDiscovery and add the case team (only people with eDiscovery Manager rights).
2. Add custodians' mailboxes and OneDrive accounts as data sources, plus the SharePoint sites of the project.
3. Place a hold on those sources before anyone is told about the matter.
4. Search with keywords and a date range. Add the Copilot activity condition if prompts are relevant [25].
5. Review statistics, add results to a review set (premium) or export directly (standard).

Holds also override library version limits. Versions under a retention policy or eDiscovery hold are not trimmed until the hold is released [29]. That fact matters again in Unit 16.

### Insider risk management

Insider risk management is built with privacy in mind. User names are pseudonymized by default for analysts and investigators, Global Administrators have no access by default, admin actions are audited, and indicators are off until an admin opts in [26].

Policy templates as of December 2026 include [27]:

| Template | Key prerequisite |
|---|---|
| Data theft by departing users | Optional HR connector or Entra account deletion |
| Data leaks | A DLP policy with high-severity incident reports |
| Data leaks by priority users / risky users | Priority user groups, HR connector or Communication Compliance |
| Risky AI usage | Purview browser extension and at least one browsing indicator |
| Risky Agents (preview) | Copilot Studio or Microsoft Foundry agents; applied by default |
| Security policy violations (several variants) | Microsoft Defender for Endpoint integration |
| Patient data misuse (preview) | Healthcare connectors |

The Risky AI usage template scores risky prompts and responses in Microsoft 365 Copilot, Microsoft Copilot and agents, and visits to generative AI websites [27]. You can create it with one click from DSPM for AI through the recommendation **Detect risky interactions in AI apps** [27]. Microsoft says it detects "prompt injection attacks and accessing protected materials" [19].

**Checklist: eDiscovery and insider risk readiness**

- [ ] eDiscovery Manager role group limited to legal and named admins [24][25]
- [ ] A test case with a hold and an export, run once before you need it
- [ ] Copilot retention policy decided with legal [19]
- [ ] Insider risk roles assigned; pseudonymization left on [26]
- [ ] Indicators selected deliberately, with works council or HR sign-off where required [26]
- [ ] Risky AI usage policy created before the Copilot rollout [27]

## Unit 16: Backup, ransomware and data access

Microsoft keeps the service running. Whether you can get last Tuesday's version of a deleted site back is a different question. This unit separates availability from recoverability and adds Graph Data Connect for bulk data access.

There are three videos. "Does Microsoft 365 Back Up Your Data? (The Truth)" is a long episode (about 87 minutes, with a sponsor segment) on shared responsibility, native tools, Microsoft 365 Backup and third-party backup. It quotes the Microsoft Services Agreement. Note that this agreement "governs your use of Microsoft consumer online products and services", and work or school accounts may fall under your organization's own agreements [31]. The advice to back up is still sound. "The M365 Ransomware Trap: How the 501 Version Attack Wipes Data" explains why a 500-version limit can be flooded. Its regulatory chapters (SEC 17a-4, NIS2, DORA) are the host's view, not legal advice. "Microsoft Graph Data Connect: Bulk M365 Data Extraction" opens with a conference announcement that is now past; the technical part is current.

### Native recovery is not backup

| Feature | What it gives you | Why it is not a backup |
|---|---|---|
| Version history | Earlier versions of a file | Limited count; trimmed versions over the limit "can't be recovered from recycle bin" [29] |
| Recycle bin | Deleted items for a period | Time-limited and inside the same tenant |
| Retention and holds | Copies kept for compliance | Built for legal preservation, not fast restore of a site |
| Microsoft 365 Backup | Point-in-time restore of sites, OneDrive, mailboxes, Entra objects | Separate product, billed per GB |

### The 501-version problem

As of December 2026, the default for new libraries is "Manual version history limits with 500 major version count limit and no expiration" [30]. Ransomware that syncs encrypted files can create new versions quickly. Once the limit is passed, the oldest clean versions are trimmed permanently [29].

Your options:

- Switch the org default to automatic limits in **SharePoint admin center** > **Settings** > **Version history limits**, or with PowerShell [30]:

```powershell
Get-SPOTenant | Select EnableAutoExpirationVersionTrim, ExpireVersionsAfterDays, MajorVersionLimit
Set-SPOTenant -EnableAutoExpirationVersionTrim $true
```

- Know that the org setting applies only to new libraries and OneDrive accounts. Existing libraries keep their limits [30].
- Do not set very low limits. Microsoft warns that values under 100 versions or 30 days "can result in the user activity causing an inadvertent data loss" [29].
- Remember that content under a retention policy or eDiscovery hold keeps its versions until the hold ends [29].

None of this replaces a backup. It only buys time.

### Microsoft 365 Backup

Microsoft 365 Backup protects "all or select SharePoint sites, OneDrive accounts, Exchange mailboxes, and Entra directory objects" [28]. Facts as of December 2026 [28]:

| Item | SharePoint and OneDrive | Exchange Online |
|---|---|---|
| Restore points | Every 10 minutes for the last two weeks, then weekly | Every 10 minutes for 52 weeks |
| Recovery window | 3 or 6 months, or 1 to 10 years (default 1 year) | 3 or 6 months, 1 or 2 years |
| Restore | Full site or account rollback to same or new URL | Mail, contacts, calendar and task items |
| Price | $0.15 per GB per month, restores free | $0.15 per GB per month, restores free |

Microsoft Entra Backup and Recovery Premium (public preview as of December 2026) has a fixed 30-day recovery window and costs $0.025 per protected object per month [28]. Microsoft says backups are "immutable unless expressly deleted by the Backup tool admin via product offboarding", with a 90-day grace period after offboarding [28]. Purview retention and deletion policies do not affect the backup window [28]. "Data never leaves the Microsoft 365 data trust boundary" [28].

Note the design question the ransomware video raises: Microsoft 365 Backup lives inside your tenant and uses your admin identities. If an attacker controls a Global Administrator account, your recovery plan must still hold. Protect the backup admin role with phishing-resistant MFA and Conditional Access (see Unit 4 in the [first guide](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-administration-guide/)). Some organizations add a partner backup in a separate tenant. Partners can build on the Microsoft 365 Backup Storage platform and bill through their own application [28].

**Checklist: recovery in 60 minutes**

- [ ] Version limits reviewed; automatic limits on for new libraries [30]
- [ ] Microsoft 365 Backup policies for critical sites, executive mailboxes and OneDrive accounts [28]
- [ ] Backup admin role held by a small group with strong authentication
- [ ] One test restore to a new URL every quarter [28]
- [ ] A written runbook: who decides, which restore point, how users are informed

### Graph Data Connect for bulk access

The Graph API is built for transactions. When you need permissions for every site in a large tenant, Microsoft Graph Data Connect (MGDC) is the better tool. It "provides secure, scalable access to relevant Microsoft 365 datasets in Microsoft Fabric, Azure Synapse, and Azure Data Factory" [32]. Datasets come from Entra ID, Outlook, Teams, SharePoint, Viva Insights and groups [32]. Consent requests are monitored in the Microsoft 365 admin center or PowerShell, you register an Entra app, and charges go to an Azure subscription [32].

For governance, the SharePoint datasets are the interesting part. The permissions dataset lists permissions granted directly or through sharing links, per scope, with role and recipient [33]. That is how very large tenants build their own oversharing reports when the DAG reports are not enough.

Setup outline:

1. Enable Graph Data Connect and approve consent in the Microsoft 365 admin center [32].
2. Register an Entra app and create the Azure resources (storage, Data Factory or Fabric) [32].
3. Request the datasets you need, such as SharePoint sites and permissions [33].
4. Model the data in Fabric or Power BI and share only aggregated results.

Treat the output as sensitive. A full permissions export is a map of where your most valuable data lives.

## Unit 17: Copilot admin settings

Once the data is in shape, you switch on Copilot. Most settings now sit on one page. Some still live elsewhere, which is where mistakes happen.

The video "PowerShell vs M365 Admin Center for Copilot Governance" argues that the admin center alone is not enough for audits and multi-tenant work, and that scripts give repeatability. That argument still holds, but its "the admin center is a toy" framing undersells the current Copilot settings page. "Microsoft 365 Copilot Settings Admins Often Miss" covers web access, license assignment, Copilot in Edge, Loop and DLP gaps and agent preparation. Its web access chapter predates the current Cloud Policy setting described below.

### Where Copilot is managed

In the Microsoft 365 admin center, expand **Copilot** and select **Settings** [34]. Use a role such as **AI Administrator**. Global Reader can view but not change [34]. As of December 2026 the settings fall into four groups [34]:

| Group | Examples |
|---|---|
| User access | Copilot Frontier, Copilot in Edge, Copilot pay-as-you-go billing, self-service purchases, Pin Microsoft Copilot Chat |
| Data access | Agents, AI providers operating as Microsoft subprocessors, Data security and compliance, Web search for Microsoft Copilot and Microsoft Copilot Chat |
| Copilot actions | Copilot image generation, Copilot in Teams meetings, screen and camera sharing |
| Other settings | Copilot custom dictionary, Copilot diagnostics logs |

Some settings open another service. Cloud Policy settings for Microsoft 365 apps need the Office Apps admin role [34].

### Web search: decide on purpose

Web search is controlled by the policy **Allow web search in Copilot** in the Cloud Policy service [35]. Options are enabled everywhere, disabled everywhere, or disabled in Copilot work mode but enabled in web mode and Copilot Chat [35]. The work mode option also turns off web search in Researcher and Cowork [35].

If you do not configure the policy, web search is available unless the policy **Allow the use of additional optional connected experiences in Office** is disabled [35]. Why it matters: "The Microsoft Products and Services Data Protection Addendum (DPA) doesn't apply to the use of generated web search queries", and HIPAA and the EU Data Boundary do not apply to them either [35]. Regulated teams should get a documented decision, not a default.

### Licenses: what to buy and how to check

As of December 2026 [36][38]:

- Microsoft 365 Copilot is included in Microsoft 365 E7 and sold as an add-on for eligible plans, including E3, E5, F1, F3 and Business plans.
- The US list price of the add-on is $30.00 per user per month, paid yearly.
- Copilot Business, for up to 300 users with eligible Business plans, is listed at a promotional $18.00 per user per month (paid yearly, regular $21.00) until December 31, 2026.
- Copilot Chat is available at no additional cost for Entra account users with an eligible subscription. Agents there are metered.

The license difference is not cosmetic. Copilot Chat (Basic) and Microsoft 365 Copilot (Basic) "can't use organizational data via Microsoft Graph" in Copilot Chat. Only the Premium experience pulls work data automatically [37].

Check seat usage with Microsoft Graph PowerShell. Listing subscribed SKUs needs at least `LicenseAssignment.Read.All` [39]:

```powershell
Connect-MgGraph -Scopes "LicenseAssignment.Read.All"
Get-MgSubscribedSku | Where-Object SkuPartNumber -like "*Copilot*" |
  Select-Object SkuPartNumber, ConsumedUnits, @{n="Enabled";e={$_.PrepaidUnits.Enabled}}
```

`ConsumedUnits` is "the number of licenses that have been assigned" [39]. Compare it with usage reports each month and move seats from inactive users to people on the waiting list. Group-based licensing makes that a group change rather than a ticket.

Microsoft's setup guide in the admin center walks through five steps: readiness assessment, license choice, apps and network, license assignment and a welcome message [40].

### Settings people overlook

| Setting | Why it matters |
|---|---|
| Copilot in Edge [34] | Behaves differently from Copilot in the Office apps; test your DLP rules there too |
| Copilot pay-as-you-go billing [34] | Turns on metered agents and services; set spending policies first |
| Copilot Frontier [34] | Gives early features to selected users; keep it to a pilot group |
| Copilot diagnostics logs [34] | Lets admins submit diagnostics for users who cannot send feedback |
| Multiple account access (Cloud Policy) [51] | Was used to allow Copilot from a personal license on work files. Microsoft says the feature "is no longer available" as of December 2026 |

**Checklist: Copilot settings review (quarterly)**

- [ ] AI Administrator role assigned; Global Administrator not used for routine changes [34]
- [ ] Web search decision documented per user group [35]
- [ ] Pay-as-you-go and Frontier limited to named groups [34]
- [ ] License report run and inactive seats reassigned [39]
- [ ] Change log of Copilot settings kept, for example by exporting settings with a script

## Unit 18: Copilot security and permissions

Microsoft's core promise is short: "Microsoft Copilot only surfaces organizational data to which individual users have at least view permissions" [41]. Copilot does not leak beyond permissions. It makes every existing permission mistake easy to find.

The video "Microsoft Copilot Security: Contracts, Licenses and Controls" goes through product terms and the DPA, data residency, licenses and roles, Graph exposure, labels, and the admin center, Purview and Defender. It ends with three checks for your tenant. The long episode "Microsoft Copilot Security: Why Your Data Permissions Are Dangerous" (about 54 minutes) goes deeper into the permission risk. Both remain accurate on the principle. Check product names against the current Purview terms below (DSPM, the Copilot DLP location).

### What Microsoft commits to

As of December 2026, Microsoft Learn states [41]:

- "Prompts, responses, and data accessed through Microsoft Graph aren't used to train foundation LLMs."
- The semantic index "honors the user identity-based access boundary".
- For encrypted content, Copilot "honors the usage rights granted to the user".
- "Models provided by Anthropic as a subprocessor are currently excluded from the EU Data Boundary."
- Prompts and responses, including citations, are stored, and admins can manage them with Content search and Purview retention.

The Anthropic point is easy to miss. If you have strict EU Data Boundary requirements, review the **AI providers operating as Microsoft subprocessors** setting on the Copilot settings page [34].

### The four layers of Copilot security

| Layer | Question | Main tools |
|---|---|---|
| Identity | Who is the user, from which device? | Entra ID, Conditional Access (Unit 4 in the [first guide](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-administration-guide/)) |
| Permissions | What can the user open? | SAM reports, site access reviews, RAC (Unit 11) |
| Content protection | What may happen with sensitive content? | Sensitivity labels, Purview DLP for Copilot, DSPM |
| Monitoring | What happened? | Unified audit log, insider risk, eDiscovery (Unit 15) |

### Purview controls for Copilot

Microsoft lists 11 Purview capabilities for AI interactions [19]. The ones admins use first:

- **DSPM and DSPM for AI** as the "front door" to discover and secure AI usage, including a default weekly data risk assessment for oversharing [19].
- **DLP with the Copilot policy location.** With a sensitivity label condition, labeled files and emails still appear in citations, but "Copilot and Cowork don't access or use the content of the item in the response" [42]. With sensitive information types (preview as of December 2026), Copilot does not answer prompts that contain that data [42]. A third rule blocks web search when a prompt contains sensitive data [42]. Licensing differs: the label rule that keeps files out of Copilot needs an E5-level license, while DLP for prompts is available to all users of Microsoft Copilot and Copilot Chat [53].
- **Audit.** "Prompts and responses are captured in the unified audit log" [19].
- **Label inheritance** and the VIEW plus EXTRACT rule for encrypted files [19].

### Three steps before the first license

1. **Fix the top of the oversharing list.** Run the DAG reports and close EEEU and "Anyone" exposure on sensitive sites (Unit 11).
2. **Label what matters.** Publish labels, set default labels on HR, legal and finance libraries, and create one DLP rule for the Copilot location that excludes your "Highly confidential" label [18][42].
3. **Turn on monitoring.** Confirm audit is on, run the DSPM for AI recommendations and create the Risky AI usage policy [19][27].

Microsoft's oversharing blueprint uses the same three ideas: remediate oversharing, set up guardrails, meet regulations [10].

For the user view of the same topic, the sister course [Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/) explains what Copilot shows employees and how they should check sources.

**Checklist: Copilot security sign-off**

- [ ] Contracts reviewed: enterprise data protection, DPA scope, EU Data Boundary exceptions [35][41]
- [ ] Oversharing report run within the last 30 days [4]
- [ ] Default labels on sensitive libraries [18]
- [ ] DLP rule for the Copilot location tested with a pilot user [42]
- [ ] Audit search for Copilot interactions tested [19]
- [ ] Owner named for Copilot governance and a monthly review on the calendar

## Unit 19: Copilot connectors and lists

By default, Copilot with the Premium experience sees Microsoft 365 data through Microsoft Graph [37]. Your CRM, ticket system and wiki are invisible until someone connects them. Every connection is also a new path for data, so admins should own it.

The three videos in this unit use names that changed. "Copilot Connectors: The Missing Link That Turns Microsoft 365 BizChat into a Real Business Copilot" says "BizChat", which is now Copilot Chat. Its Teams Toolkit references now point to the Microsoft 365 Agents Toolkit [43]. "Stop Copilot's Blind Spots! How to Use Copilot Connectors" uses the older term Graph connectors but explains synchronized and federated connectors correctly. "SharePoint Lists in Copilot Studio Without Migration" is partly outdated; see the list section below.

### Synced and federated connectors

| | Synced connector | Federated connector |
|---|---|---|
| How it works | "Index data into Microsoft Graph for Copilot and search" [43] | Uses the Model Context Protocol "to fetch data in real time, without indexing content into Microsoft 365" [43] |
| Permissions | Each item carries an access control list; Copilot shows items only to users who have access in the source [43] | Respects source permissions and authentication |
| Write back | No | Read-only; the overview still says write actions "will be available starting early October 2026", so check your tenant [43] |
| Good for | Wikis, knowledge bases, document archives | Live data such as open tickets |

Microsoft offers "over 100 prebuilt connectors", and admins set them up in the Microsoft 365 admin center [43]. Custom connectors are built with the Microsoft 365 Agents Toolkit or the Microsoft Graph connectors API [43].

### A six-step connector checklist

1. **One workflow.** Name the business question the connector answers, such as "open opportunities for my accounts".
2. **Minimal data.** Index only the objects and fields that question needs.
3. **Identity-based access.** Make sure the ACL from the source system is mapped. Without it, a synced connector can show restricted records to everyone [43].
4. **A business owner.** Someone outside IT who decides what may be indexed.
5. **A test group.** Limit visibility to pilot users first.
6. **A review.** Ask the pilot group what Copilot now shows them that surprised them.

### SharePoint lists as knowledge in Copilot Studio

Many teams keep reference data in SharePoint lists: holidays, product codes, contacts. Copilot Studio can use those lists as knowledge directly. In the agent, select **Add knowledge**, choose **SharePoint** under **Upload file**, browse or paste the list URL, confirm and add a description [44].

What the documentation says as of December 2026 [44]:

- A list connection is "a real-time connection to the source".
- "The selected SharePoint lists are ingested into Dataverse and indexed to improve search results."
- "You can select up to 10 lists at a time. For the best results, only use up to 10 lists per agent."
- "Lists that contain more than 35,000 rows affects quality and latency."
- Users need at least Read permission on the list. Otherwise the agent answers with "no response".
- "If Restricted SharePoint Search is enabled, use of SharePoint is blocked."

**Correction to the video:** it speaks of up to 15 lists, a 5,000-item limit and no data movement to Dataverse. The current documentation says you select up to 10 lists at a time and recommends no more than 10 per agent, quality drops above 35,000 rows, and lists are ingested into Dataverse for indexing [44]. Permissions still follow the list's ACL [45]. The feature appeared as a public preview in May 2025, and the release plan still lists no general availability date [45].

Govern list-based agents like any other agent (Unit 20): an owner, a purpose, a review date.

## Unit 20: Agent governance across tenants

Agents are easy to build and easy to forget. A finance user can build one before lunch, and nobody in IT knows it exists. This unit covers how to keep an inventory, set rules and act, and what changes when your organization runs several tenants.

The videos: "Microsoft Agent 365: Stop AI Agent Sprawl in Your Company" explains agents, why they accumulate and how Agent 365 adds a control room. "SharePoint Knowledge Agent: What It Can and Can't Do" covers the preview that is now called Copilot in SharePoint; its rollout and admin controls changed (below). "The Multi Tenant Copilot Trap: Mastering Global AI Governance" argues that there is no global AI admin center and proposes a hub-and-spoke model with rollout gates. That is still an accurate description of the architecture problem.

### Agent 365 and the agent registry

Microsoft calls Agent 365 "the observability platform for AI" [46]. As of December 2026 it is "generally available for the Commercial segment on a per user basis" [46]. Microsoft Entra documentation adds that Agent 365 "is included with Microsoft 365 E7 and is available as an add-on to Microsoft E5/A5/Business Premium" [47].

What it gives admins [46]:

- An agent registry in the Microsoft 365 admin center with owner, usage and risk for each agent, from Microsoft, partners and your own teams.
- Agent Map, grouped by build platform.
- Approval before publishing, owner reassignment, tool controls and policy templates.
- Risk signals from Defender, Entra and Purview, and the option to block a risky agent immediately.
- Cost management for Copilot Credits by user, group, agent and service.

Entra Agent ID gives agents their own identities, based on blueprints, with Conditional Access, Identity Protection and logging [47]. Agent ID is "available for all Microsoft Entra customers", but extending Entra security features to agents requires Agent 365 [47].

### Daily agent administration

Go to **Agents** > **All agents** in the Microsoft 365 admin center [48]. Available actions include [48]:

| Action | Use it when |
|---|---|
| Block and unblock | An agent misbehaves or reaches data it should not |
| Delete, restore, permanently delete | Clean-up; deleted agents can be restored for 30 days |
| Assign a new owner | The builder left the company |
| Publish to store / reject submission | A team asks to share an agent organization-wide |
| Install and uninstall | You want an agent available to users without self-install |

Under **Agents** > **Settings** [49]:

- **Agent and plugin access**: allow agents built by Microsoft, by your organization and by external publishers, separately.
- **Sharing**: who can share Agent Builder agents (all users, no users, specific users).
- **User access**: who can access and install agents.
- **Agent management rules**: bulk rules, such as blocking ownerless agents without usage or rejecting old publish requests.
- **Tags**: up to 50 labels to organize agents.

### Zones for agent builders

Microsoft's Copilot Studio guidance uses three zones [50]:

| Zone | Who builds | Controls |
|---|---|---|
| 1: Citizen development | Anyone, with Agent Builder and SharePoint agents | Read-only, private, only Microsoft 365 and Power Platform connectors |
| 2: Partnered development | IT-approved makers in Copilot Studio | Admin-approved environments, IT approval to publish, ALM pipelines |
| 3: Professional development | Pro developers with Copilot Studio or Foundry | Strongest controls, standard ALM, Purview |

Tenant-level data policies in the Power Platform admin center can block unauthenticated usage, channels, knowledge sources, connectors and publishing of generative AI agents [50].

### Copilot in SharePoint

The preview called Knowledge Agent in the video is now Copilot in SharePoint. Microsoft's page says general availability began rolling out on September 30, 2026, and that features might reach your tenant later as the rollout progresses [14]. Everyday features are included with the Microsoft 365 Copilot license. Work across large content sets, whole sites, real-time autofill, image generation and analytics need Copilot Credits, set up under **Copilot** > **Cost management** > **Add spending policy** > **Advanced work in SharePoint** [14].

Admin controls changed on November 1, 2026. Before that date, `Set-SPOTenant -KnowledgeAgentScope` decided which sites had the feature. After it, availability is managed with Site AI settings and Restricted Content Discovery [14]. RCD always wins: on a site with RCD, Copilot in SharePoint and AI actions do not appear [14]. Site owners control the header agent and visitor access to the Copilot button under **Settings** > **Site AI** [14]. Treat suggested metadata and rules from the agent like any AI output: review before you rely on it.

### Governance across several tenants

Many groups run more than one tenant after mergers or for legal reasons. Copilot settings, SAM policies, Purview policies and agent registries are all per tenant. Nothing in the sources above describes a single cross-tenant control plane for Copilot, which matches the video's point.

What exists:

- **Multitenant organizations** in Microsoft 365 synchronize users as B2B members across up to 100 tenants for people search, Teams and file collaboration, and need Entra ID P1 or higher in every tenant [52]. They do not merge Copilot governance.
- **Cross-account Copilot use** through "multiple account access" is no longer available [51].

A practical hub-and-spoke model:

1. **Hub standards.** One central team writes the baseline: web search decision, label taxonomy, DLP rules for Copilot, agent zones, connector rules.
2. **Spoke implementation.** Each tenant applies the baseline with scripts, so settings are comparable.
3. **Rollout gates.** A tenant gets more Copilot licenses or agent publishing only after it passes checks: oversharing report under a threshold, labels published, audit on, agent owners at 100%.
4. **Shared metrics.** Each tenant reports the same numbers monthly: overshared sites, ownerless agents, blocked agents, DLP matches for Copilot.

For partners managing many customer tenants, the delegated admin and Lighthouse tools from Unit 2 in the [first guide](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-administration-guide/) carry the scripts.

**Checklist: agent governance**

- [ ] Agent registry reviewed monthly; every agent has an owner and purpose [46][48]
- [ ] Agent and plugin access set deliberately for external publishers [49]
- [ ] Agent Builder sharing restricted to a pilot group at first [49]
- [ ] Agent management rule that blocks ownerless agents without usage [49]
- [ ] Copilot Studio zones and data policies defined [50]
- [ ] Spending policy for Copilot in SharePoint advanced work [14]
- [ ] Per-tenant baseline script and rollout gates for multi-tenant groups [52]

## Three worked examples

### Example 1: a 200-person company before its first 50 Copilot licenses

**Situation:** Microsoft 365 Business Premium, 140 SharePoint sites, no labels. Management bought 50 Copilot Business seats.

1. **Week 1.** Assigning the first Copilot license unlocks SAM [2]. The admin runs the site permissions snapshot and the EEEU report [4]. Result: 23 sites with EEEU access, 6 with HR or salary files.
2. **Week 2.** Site access reviews go to the owners of the 23 sites [5]. Nine sites have no owner; the site ownership policy in simulation lists them, and department heads take over. RAC goes on the HR site [6]. RCD goes on two finance sites that need a month of cleanup [7].
3. **Week 3.** Labels are published and HR staff label salary files "Confidential" by hand. Business Premium includes neither default library labels nor the DLP rule that keeps labeled files out of Copilot, so RAC stays the main control on the HR site [53]. One DLP rule for the Copilot location blocks prompts that contain sensitive information types, which all Copilot users can get [42][53]. Web search stays on for most users, but is disabled in work mode for the legal team [35].
4. **Week 4.** Pilot users ask Copilot ten real questions and report any surprising sources. Two more sites get fixed. RCD on finance is removed after cleanup, as planned.

Cost: no extra license beyond Copilot; time about four admin days plus owner time. If HR needs label-based Copilot blocking later, budget an E5 compliance add-on for those users [53].

### Example 2: ransomware hits a project site

**Situation:** A user's device syncs encrypted files into a large project library on Friday night.

1. The security team isolates the device and resets the user's credentials (identity first).
2. The admin checks version history. Many files show hundreds of new versions. Some files have passed the 500-version limit, so clean versions are gone [29][30].
3. The site is covered by Microsoft 365 Backup. The admin picks the restore point from Friday at 6 p.m. and restores the site to a new URL, to compare before switching [28].
4. Users get the new URL on Monday. Legal checks whether a hold applies; held versions were kept anyway [29].
5. Follow-up: automatic version limits for new libraries, backup policies for all project sites, a quarterly restore test [28][30].

Without the backup, the team would have rebuilt the library from email attachments.

### Example 3: an HR agent nobody approved

**Situation:** The agent registry shows an Agent Builder agent "HR Helper" shared with 900 users. It is grounded on an HR site that holds salary files.

1. The admin blocks the agent in **Agents** > **All agents** [48].
2. The DAG report shows the HR site has EEEU access [4]. A site access review goes to the HR site owner [5], and RAC limits the site to HR staff [6].
3. Sharing for Agent Builder agents is set to specific users [49]. An agent management rule now blocks ownerless agents without usage [49].
4. HR rebuilds the agent on a cleaned "HR policies" site that holds only public policies, with a named owner. The admin unblocks it after review [48].
5. The Risky Agents (preview) and Risky AI usage policies in insider risk are checked for related alerts [27].

## Common mistakes and how to avoid them

| Mistake | Why it hurts | Better approach |
|---|---|---|
| Buying Copilot before running oversharing reports | Copilot surfaces every broad permission in seconds | Run DAG reports first; SAM comes with the first Copilot license [2][4] |
| Relying on Restricted SharePoint Search | Retiring, not a security boundary, new enablement blocked [8] | Fix permissions; use RAC and RCD as interim controls [6][7] |
| Using RCD as a permanent fix | Members still see the content; heavy use weakens Copilot answers [7] | Set an end date and fix the site |
| Assuming a site label protects files | Files do not inherit container labels [17] | Default library labels plus file labels [18] |
| Applying regulatory records casually | Nobody can remove the label afterwards [21] | Legal sign-off first |
| Treating version history as backup | Trimmed versions cannot be recovered [29] | Microsoft 365 Backup or a partner backup [28] |
| Leaving web search at the default for regulated teams | Web queries fall outside the DPA [35] | Documented Cloud Policy decision |
| Letting every user share agents with everyone | Unknown agents grounded on sensitive sites | Restrict Agent Builder sharing; review the registry [49] |
| Indexing a source system without ACLs | Restricted records become visible to all | Map permissions before the first crawl [43] |
| Copying settings tenant by tenant by hand | Drift between tenants | Baseline scripts and rollout gates |

## Limits and honest critique

**Licensing is a moving target.** SAM moved from add-on to Copilot benefit. SharePoint Premium became document processing. Copilot in SharePoint split features between the license and Copilot Credits. Agent 365 is per user. Pricing pages change, so every number in this guide carries a date for a reason [2][11][14][38].

**Many controls are temporary by design.** Microsoft calls RCD "a temporary governance control" [7] and retired Restricted SharePoint Search [8]. These tools buy time. They do not make an overshared tenant safe.

**Reports have blind spots.** DAG activity reports look back 28 days [4]. Snapshot reports show one moment. Very large tenants may need Graph Data Connect and their own analytics [32][33].

**Backup inside the tenant shares the tenant's identity risk.** Microsoft 365 Backup is append-only and keeps data inside the Microsoft 365 trust boundary [28]. That is good for residency. It also means your admin accounts are part of the recovery chain. Protect them accordingly.

**AI output needs review.** Microsoft itself warns that autofill results "might be incorrect" [13]. The same applies to suggested rules and metadata from Copilot in SharePoint.

**Multi-tenant governance is manual work.** Multitenant organizations solve collaboration, not Copilot policy [52]. Expect scripts, not a console.

**Some preview features are in this guide.** DLP for sensitive data in prompts, Risky Agents and Entra Backup and Recovery Premium were preview as of December 2026 [27][28][42]. Test before you promise them to auditors.

## Glossary: Microsoft 365 governance terms

| Term | Meaning |
|---|---|
| Agent 365 | Microsoft's observability and control layer for agents: registry, owners, risk, blocking [46] |
| Agent registry | The list of agents in the Microsoft 365 admin center with owner, usage and risk [46] |
| Autofill column | A library column filled by an AI prompt per document [13] |
| Compliance score | Compliance Manager's points-based progress measure [20] |
| Copilot in SharePoint | Agentic Copilot features inside SharePoint sites, partly billed in Copilot Credits [14] |
| Data access governance (DAG) reports | SAM reports on permissions, sharing links, EEEU and labels [4] |
| Disposition review | Human approval before records are deleted [23] |
| Document processing | Current name for the pay-as-you-go content AI services formerly under Syntex [11] |
| DSPM for AI | Purview's posture view for AI use, including data risk assessments [19] |
| EEEU | "Everyone except external users", a built-in group that often causes oversharing [4] |
| Entra Agent ID | Identities for AI agents in Microsoft Entra [47] |
| Federated connector | A Copilot connector that fetches data live through MCP without indexing [43] |
| Graph Data Connect | Bulk, governed access to Microsoft 365 datasets in Azure or Fabric [32] |
| Microsoft 365 Backup | Microsoft's point-in-time backup for SharePoint, OneDrive, Exchange and Entra [28] |
| Multitenant organization | Several tenants that sync users as B2B members for collaboration [52] |
| Regulatory record | A record whose label nobody can remove [21] |
| Restricted Access Control (RAC) | Limits a site to members of specified groups [6] |
| Restricted Content Discovery (RCD) | Hides a site from Copilot and organization-wide search without changing permissions [7] |
| Site access review | A SAM workflow that asks site owners to fix oversharing [5] |
| Synced connector | A Copilot connector that indexes items with ACLs into Microsoft Graph [43] |

## FAQ: Microsoft 365 governance

### Is SharePoint Advanced Management included with Microsoft 365 Copilot?

Yes, for the features that support a Copilot deployment. Once at least one Copilot license is assigned, SharePoint admins get them. Restricted site creation by apps still needs the SAM Plan 1 add-on, and the sensitivity label report needs E5 or G5 [2].

### How do I find overshared SharePoint sites?

Open **Reports** > **Data access governance** in the SharePoint admin center and run the site permissions snapshot, the sharing links report and the EEEU report. Then send site access reviews to the owners [4][5].

### What replaced Restricted SharePoint Search?

Microsoft blocked new enablement from July 31, 2026, and points to Restricted Content Discovery [8]. For real protection, fix permissions and use Restricted Access Control on sensitive sites [6].

### How do I stop Copilot from showing content from one site?

Turn on **Restrict content from Microsoft Copilot** for the site, or run `Set-SPOSite -RestrictContentOrgWideSearch $true`. Members keep access; the content just stops appearing in Copilot and organization-wide search [7].

### What happened to SharePoint Premium and Syntex?

The pay-as-you-go services are now called document processing services for Microsoft 365. Features did not change [11]. The governance features that were part of SharePoint Premium now come with Copilot as SAM [2].

### Does Microsoft back up my Microsoft 365 data?

Microsoft runs the service and offers recovery features such as version history and recycle bins. A point-in-time backup is a separate product, Microsoft 365 Backup, priced at $0.15 per GB per month as of December 2026 [28].

### Can ransomware destroy SharePoint version history?

It can push clean versions past the library limit. New libraries default to 500 major versions, and versions trimmed over the limit cannot be recovered from the recycle bin [29][30]. Use a backup.

### Are Copilot prompts discoverable in eDiscovery?

Yes. Prompts and responses are stored in the user's mailbox. Search with the Item class condition **Copilot activity** [25].

### Where do I turn off web search in Copilot?

In the Cloud Policy service, with the policy **Allow web search in Copilot**. You can disable it everywhere or only in Copilot work mode [35].

### What is Agent 365 and do I need it?

Agent 365 is Microsoft's platform to see, govern and secure agents: registry, owners, risk signals and blocking. It is licensed per user, included with Microsoft 365 E7 and available as an add-on for E5, A5 and Business Premium [46][47]. Basic agent actions such as blocking also appear in the admin center's agent pages [48].

### How do I govern Copilot across several tenants?

Each tenant has its own settings and policies. Use a central baseline, apply it with scripts in each tenant, and gate further rollout on measurable checks [52].

### Is this course a Microsoft certification?

No. M365 Administration Professional is a free m365.fm course with a final test and a certificate from M365.FM. It is not a Microsoft certification and is not linked to a Microsoft exam. See the [course page](https://www.m365.fm/learn/course/m365-administration-professional/).

## Conclusion and first steps

Copilot and agents did not create a new governance problem. They removed the obscurity that hid old ones. Oversharing, missing owners, unlabeled files, untested restores and unmanaged agents were always risks. Now they are visible in a chat answer.

The order of work matters. Fix access first (Units 11 to 13). Decide on retention, discovery and recovery next (Units 14 to 16). Then switch on Copilot, connectors and agents with clear settings and owners (Units 17 to 20).

**Your first 30 days:**

1. Run the three DAG reports and send reviews for the top 20 sites [4][5].
2. Put RAC on HR, legal and finance; RCD only with an end date [6][7].
3. Publish labels and, where your license includes it, set default labels on two sensitive libraries [18][53].
4. Create one Copilot DLP rule and the Risky AI usage policy [27][42].
5. Check version limits and back up your ten most critical sites [28][30].
6. Document the web search decision [35].
7. Review the agent registry and restrict Agent Builder sharing [48][49].

Then continue with the videos and the final test on the [course page](https://www.m365.fm/learn/course/m365-administration-professional/).

## Further reading

**The course and its companion guide**
- [M365 Administration Professional: free video course with final test and certificate](https://www.m365.fm/learn/course/m365-administration-professional/)
- [Microsoft 365 administration guide (units 1 to 10)](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-administration-guide/)
- [Copilot Productivity Professional: the user side of Copilot](https://www.m365.fm/learn/course/copilot-productivity-professional/)

**Blog posts on m365.fm**
- [How to Build a Future-Ready M365 Governance Framework for 2026](https://www.m365.fm/community/u/mirko-p/blog/m365-governance-framework-2026-best-practices-checklists/)
- [Why Copilot Turns Oversharing into an Urgent Problem](https://www.m365.fm/community/u/mirko-p/blog/why-copilot-turns-oversharing-into-an-urgent-problem/)
- [What Can Microsoft 365 Copilot Actually See in SharePoint?](https://www.m365.fm/community/u/mirko-p/blog/what-can-copilot-access-in-sharepoint/)
- [Microsoft Copilot Privacy Controls: Sensitivity Labels, Permissions, DLP and Audit Logs](https://www.m365.fm/community/u/mirko-p/blog/copilot-privacy-controls-labels-permissions-audit/)
- [Agents in SharePoint: Who Can Create Them and What They Can Reach](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-agents-access-who-can-create-and-reach/)
- [Agent 365 and Microsoft Entra Agent ID Explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/)
- [Microsoft 365 Copilot License Types Explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-copilot-license-types-and-requirements/)

**Glossary terms (entities)**
[SharePoint Advanced Management](https://www.m365.fm/entity/sharepoint-advanced-management/) · [Oversharing](https://www.m365.fm/entity/oversharing/) · [Restricted Content Discovery](https://www.m365.fm/entity/restricted-content-discovery/) · [Microsoft Purview](https://www.m365.fm/entity/purview/) · [Microsoft 365 Backup](https://www.m365.fm/entity/microsoft-365-backup/) · [Copilot connectors](https://www.m365.fm/entity/copilot-connectors/) · [Agent 365](https://www.m365.fm/entity/agent-365/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and works as a Microsoft 365 consultant. On m365.fm he publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform, and he writes about how admins keep SharePoint, Purview and AI agents under control.

# Sources

All sources accessed December 4, 2026. Sources marked (S) were opened and checked in this research session. Microsoft pages change often; "last updated" dates are those shown in the page footer at the time of access.

1. What is SharePoint Advanced Management? (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/advanced-management (S)
2. SharePoint Advanced Management licensing (SAM features in Microsoft Copilot licenses; last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-licensing (S)
3. SharePoint service description (last updated June 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/sharepoint-online-service-description/sharepoint-online-service-description (S)
4. Data access governance reports for SharePoint sites. Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/data-access-governance-reports (S)
5. Initiate site access reviews for data access governance reports (last updated July 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/SharePoint/site-access-review (S)
6. Restrict SharePoint site access with Microsoft 365 groups and Microsoft Entra security groups (Restricted Access Control; last updated July 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/restricted-access-control (S)
7. Restrict discovery of SharePoint sites and content (Restricted Content Discovery; last updated October 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery (S)
8. Restricted SharePoint Search (retirement notice; last updated July 6, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/restricted-sharepoint-search (S)
9. Get ready for Microsoft Copilot and agents with SharePoint Advanced Management (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices (S)
10. Microsoft deployment blueprint: address oversharing (last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-blueprint-oversharing (S)
11. Overview of document processing for Microsoft 365 (last updated August 4, 2025). Microsoft Learn. https://learn.microsoft.com/microsoft-365/syntex/syntex-overview (S)
12. Set up pay-as-you-go services for SharePoint (document processing; last updated August 4, 2025). Microsoft Learn. https://learn.microsoft.com/microsoft-365/syntex/set-up-microsoft-syntex (S)
13. Overview of autofill columns (last updated April 23, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/syntex/autofill-overview (S)
14. Get started with Copilot in SharePoint (last updated September 25, 2026; GA rollout from September 30, 2026; PowerShell settings valid until November 1, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/knowledge-agent-get-started (S)
15. Information architecture in modern SharePoint (last updated June 25, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/information-architecture-modern-experience (S)
16. Navigation principles / information architecture principles in SharePoint (last updated June 25, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/information-architecture-principles (S)
17. Use sensitivity labels to protect content in Microsoft Teams, Microsoft 365 groups, and SharePoint sites (last updated May 7, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/purview/sensitivity-labels-teams-groups-sites (S)
18. Configure a default sensitivity label for a SharePoint document library (last updated November 23, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/sensitivity-labels-sharepoint-default-label (S)
19. Use Microsoft Purview to manage data security & compliance for Microsoft 365 Copilot & Microsoft 365 Copilot Chat. Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
20. Microsoft Purview Compliance Manager (last updated December 3, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/purview/compliance-manager (S)
21. Learn about records management (last updated September 26, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/records-management (S)
22. Learn about retention policies and retention labels (last updated July 22, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/retention (S)
23. Disposition of content. Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/disposition (S)
24. Learn about eDiscovery (last updated June 29, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/purview/edisc (S)
25. Search for and delete Copilot data in eDiscovery (last updated June 29, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/edisc-search-copilot-data (S)
26. Microsoft Purview Insider Risk Management and Communication Compliance privacy guide (last updated August 20, 2025). Microsoft Learn. https://learn.microsoft.com/purview/insider-risk-solution-privacy (S)
27. Insider risk management policy templates (last updated November 21, 2025). Microsoft Learn (Purview). https://learn.microsoft.com/purview/insider-risk-management-policy-templates (S)
28. Overview of Microsoft 365 Backup (incl. pricing; last updated November 21, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/backup/backup-overview (S)
29. Overview of version history limits for document libraries and OneDrive (last updated April 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/document-library-version-history-limits (S)
30. Set default organization version limits for new document libraries and OneDrive accounts (last updated January 8, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/set-default-org-version-limits (S)
31. Microsoft Services Agreement (published July 30, 2026; effective September 30, 2026). Microsoft. https://www.microsoft.com/en-GB/servicesagreement (S)
32. Microsoft Graph Data Connect overview (last updated November 7, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/graph/data-connect-concept-overview (S)
33. Barreto, J.: MGDC for SharePoint FAQ: What is in the Permissions dataset? (March 4, 2024; updated October 30, 2024). Microsoft Tech Community. https://techcommunity.microsoft.com/t5/microsoft-graph-data-connect-for/mgdc-for-sharepoint-faq-what-is-in-the-permissions-dataset/ba-p/4075447 (S)
34. Configure Microsoft Copilot settings in the Microsoft 365 admin center (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-page (S)
35. Data, privacy, and security for web search in Microsoft Copilot and Microsoft Copilot Chat (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/manage-public-web-access (S)
36. License options for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/copilot-license-options (S)
37. What is Microsoft Copilot? (license experience comparison). Microsoft Learn. https://learn.microsoft.com/copilot/plan/copilot-overview (S)
38. Microsoft 365 Copilot Chat (US price page with Microsoft 365 Copilot and Copilot Business prices). Microsoft. https://www.microsoft.com/en-us/microsoft-365-copilot/chat (S)
39. subscribedSku resource type (last updated July 24, 2024) and List subscribedSkus (permissions; last updated March 7, 2026). Microsoft Learn (Microsoft Graph). https://learn.microsoft.com/en-us/graph/api/resources/subscribedsku and https://learn.microsoft.com/graph/api/subscribedsku-list (S)
40. Microsoft Copilot adoption guide and overview for IT admins (last updated November 4, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-setup (S)
41. Data, Privacy, and Security for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy (S)
42. Learn about the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location (DLP; last updated November 10, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about (S)
43. Microsoft 365 Copilot connectors overview (last updated October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftsearch/connectors-overview (S)
44. Add SharePoint as a knowledge source (Copilot Studio; last updated October 5, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/knowledge-add-sharepoint (S)
45. Add SharePoint lists as knowledge source (Power Platform release plan 2025 wave 1). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/release-plan/2025wave1/microsoft-copilot-studio/add-sharepoint-lists-as-knowledge-source (S)
46. Overview of Microsoft Agent 365 (last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-agent-365/overview (S)
47. What is Microsoft Entra Agent ID? (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id (S)
48. Governance and lifecycle actions for agents available in Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-agent-365/admin/agent-actions (S)
49. Agent settings in Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-settings (S)
50. Implement a zoned governance strategy (Copilot Studio security and governance guidance). Microsoft Learn. https://learn.microsoft.com/en-gb/microsoft-Copilot-studio/guidance/sec-gov-phase2 (S)
51. Multiple account access to Copilot for work and school documents (feature no longer available; last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/multiple-account-access (S)
52. Plan for multitenant organizations in Microsoft 365. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/enterprise/plan-multi-tenant-org-overview (S)
53. Microsoft Purview service description (licensing for default library labels and the Copilot DLP location). Microsoft Learn. https://learn.microsoft.com/en-us/office365/servicedescriptions/microsoft-365-service-descriptions/microsoft-365-tenantlevel-services-licensing-guidance/microsoft-purview-service-description (S)

# Editorial notes

**Course context and update rule**

1. This article is the second learning article of the free course "M365 Administration Professional" (course data: id `m365-administration-professional`, playlist `PLPAefYcfc51k`, guide slug `microsoft-365-governance-guide`, units 11 to 20; the course is still `hold: true` in `data/courses.json`). Each unit has an H2 "Unit N: <title>" with the title from `admin-20-einheiten.txt`; the site embeds the unit's videos right after it, so the text names videos in prose and contains no YouTube link lists. No Microsoft exam code appears; the course is described as an M365.FM certificate, not a Microsoft certification.
2. Article 1 (units 1 to 10) is written by another writer at `microsoft-365-administration-guide`. This guide links to it (About box, "How to use", Units 16, 18, 20, Further reading) and refers to its Units 2 and 4 for Lighthouse and Conditional Access without covering them.

**Outdated videos (flagged in the text)**

3. E28PF-duA2M and j1VYFR6VE-0: "SharePoint Premium" and Syntex naming, licensing chapters; now document processing services [11] and SAM with Copilot [2]. sYLqzUVuwcU: "smart licensing and budgeting" predates the Copilot licensing rule [2]. kSKdmMhPvcM: BizChat (now Copilot Chat) and Teams Toolkit (now Microsoft 365 Agents Toolkit). SrBSvmxQaYM: "Graph connectors" (now Copilot connectors). UDHqlFVqkx8: 15 lists, 5,000 items, "no migration to Dataverse" vs. current docs: 10 lists, 35,000-row quality threshold, lists ingested into Dataverse [44]. Wj96s6123TY: "Knowledge Agent" preview; now Copilot in SharePoint with GA rollout and post-November 1, 2026 controls [14]. 1YghO6lJGQY and bAkJW8LO4xE open with conference announcements that are now past. PwD2CGvqrjw quotes the consumer Microsoft Services Agreement [31]. 1YghO6lJGQY web access chapter predates the Cloud Policy setting [35].
4. Videos without summaries or German transcripts in the repo: 9hf0Ijh8ENA (insider risk) and MkUG2b_OsVY (Copilot permissions, 54 min). The text describes them only by title and duration from `data/course_videos.json`; an editor should watch them and add any flags.

**Volatile facts to recheck (as of December 4, 2026)**

5. Copilot prices and Copilot Business promo ending December 31, 2026 [38] (update January 1, 2027); Microsoft 365 E7 inclusion [36]; SAM licensing exceptions [2]; Restricted SharePoint Search retirement status for existing tenants [8]; Microsoft 365 Backup prices and preview parts of Entra backup [28]; Copilot in SharePoint billing split [14]; DLP for prompts (preview) [42]; federated connector write actions (announced for October 2026, not confirmed live) [43]; Agent 365 licensing [46][47]; Risky Agents preview [27]; list limits in Copilot Studio [44].
6. Pricing page [28] states the prices; the separate backup pricing page still shows "preview list price" wording and was not used.

**Assumptions and gaps**

7. Example 1 assumes Copilot Business counts as "a Microsoft Copilot license" for the SAM rule in [2]; the page does not name Copilot Business explicitly. Recheck.
8. Graph Data Connect pricing units and region rules were not on [32]; the text only says charges go to an Azure subscription. The SharePoint dataset names come from a Microsoft employee's Tech Community FAQ [33], not Learn.
9. The DAG reports page [4] names no PowerShell cmdlets; the article does not give any for DAG. RCD, RAC, version limit and Copilot in SharePoint cmdlets are quoted from their pages [6][7][14][30].
10. The PowerShell license query in Unit 17 is our own example built on the documented `subscribedSku` properties and the least privileged permission `LicenseAssignment.Read.All` [39]; test it before publishing.
11. "Copilot in Edge behaves differently from Copilot in the Office apps" and the hub-and-spoke model are course and author advice, not Microsoft statements; worded as advice.
12. The Agent 365 E7/E5 add-on statement comes from the Entra Agent ID page [47]; the Agent 365 overview [46] gives no prices and does not mention E7.

**Links**

13. Internal links verified against repo data, not live HTTP (www.m365.fm was not reachable from this session through the proxy): entity ids in `data/entities.json` (mirko-peters, sharepoint-advanced-management, oversharing, restricted-content-discovery, purview, microsoft-365-backup, copilot-connectors, agent-365) and blog keys `blog:mirko-p/<slug>` in `data/sidebar_related.json` (all eight blog posts linked). 18 unique internal URLs. The course page is linked four times (About box, FAQ, conclusion, further reading). Recheck links after the course goes live.
14. Cannibalization: m365.fm blog posts on governance frameworks rank for "Microsoft 365 governance guide 2026". This guide targets the admin course intent and links to the framework post; add a link back from that post with the anchor "Microsoft 365 governance guide".

## Review log

### Round 1: draft

- Draft written December 4, 2026 from the unit list, course video data (`data/course_videos.json`, `data/video_seo/en.json.gz`), German transcripts of V2zQpmsBuJA, oGyQASHkpko and PwD2CGvqrjw, the verified facts of the sister guide (re-opened: [36][37][38][41][42][19][46][47][10][8][14][43]) and 52 sources, all opened in this session.
- Competitive analysis: three competitor pages fetched and read, two Microsoft pages reviewed; NEURONwriter not used.
- Style: plain US English, no em dashes, no marketing claims; volatile facts dated "as of December 2026".
- Word count (`wc -w`, H1 through the end of "Conclusion and first steps"): 11,322.
- Pending reviews: fact checker, critic, SEO specialist, subject-matter expert (Microsoft 365 admin and Purview).

### Fact check 2026-12-04

- Re-opened 30 sources on December 4, 2026 and checked the volatile claims against them: [2][5][7][8][11][13][14][19][20][23][24][27][28][30][34][35][36][37][38][41][42][43][44][45][46][47][48][49][51][52]. Licensing (SAM via Copilot license, Copilot E7 inclusion, $30.00 and $18.00 prices, Copilot Business 300-seat cap, Agent 365 per user and E7/E5/A5/Business Premium), Backup prices and windows, RSS retirement date, RCD, RAC and site access review limits, disposition limits, version defaults, web search policy, DLP preview status, insider risk templates and agent admin settings all matched.
- Corrections: federated connector write actions softened (page still says "will be available starting early October 2026"); Entra backup now named Entra Backup and Recovery Premium (public preview, fixed 30-day window); Copilot settings name "AI providers operating as Microsoft subprocessors"; Copilot Business $18.00 marked promotional (regular $21.00); Copilot Studio list limit reworded (10 per selection, 10 per agent recommended); release plan shows no GA date for lists; Copilot in SharePoint rollout may still be reaching tenants.
- Open: whether Copilot Business counts for the SAM rule [2] (page names no SKUs); Restricted SharePoint Search end date for existing tenants not published [8]; Copilot Business price after January 1, 2027.

### critic/SEO/expert 2026-12-04

- SEO: meta description shortened to 154 characters; meta title 60 characters; keyword in H1, short answer, glossary and FAQ H2s; course page and first guide linked; actual word count updated.
- Expert: licensing caveat added from the Purview service description [53]: default library labels and the label-based Copilot DLP rule need E5-level licensing (not E3 or Business Premium); DLP for prompts is available to all Copilot users. Example 1 (Business Premium) and the 30-day plan corrected accordingly.
- Critic: "Global Administrator" used consistently; one filler sentence removed in Unit 18; author bio placeholder replaced with a neutral bio.
- Word count (`wc -w`, H1 through the end of "Conclusion and first steps"): 11,492.
- Open: Copilot Business and the SAM rule [2]; the two videos without transcripts (note 4); Restricted SharePoint Search end date for existing tenants [8].
