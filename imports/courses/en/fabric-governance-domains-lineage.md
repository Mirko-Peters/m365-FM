# SEO metadata

| Field | Value |
|---|---|
| Meta title | Fabric Domains and Lineage: Governance Setup Guide (50 characters) |
| Meta description | How Microsoft Fabric domains, lineage, impact analysis and permissions work together, with admin paths, a domain plan and the limits as of December 2026. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-governance-domains-lineage/` |
| Main keyword | Fabric domains and lineage |
| Search intent | Informational and practical: "How do I organize my Fabric estate with domains, trace where data comes from, and keep access under control?" Audience: Fabric admins, data platform owners, BI leads and data stewards who inherit a growing tenant |
| Secondary keywords | Microsoft Fabric domains, Fabric lineage view, Fabric impact analysis, domain admin, domain contributor, OneLake catalog Govern, Fabric governance, endorsement certified, domain default sensitivity label, Fabric audit log, Fabric permissions |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,539 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Microsoft Fabric governance domains lineage impact analysis guide". Page one is Microsoft Learn (the governance overview, the impact analysis and lineage pages, the "Govern data in Fabric" training module and its lab), a Cloud Adoption Framework article on Purview and data platforms, and vendor explainers such as Atlan's "Microsoft Fabric governance".

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com governance overview (September 1, 2026) | complete list of governance capabilities and short guidance per capability | no order of work, no domain design example, no common mistakes |
| learn.microsoft.com domains, lineage and impact analysis pages | exact roles, admin paths and limits | each page stands alone; nobody connects domains, lineage and permissions in one workflow |
| Microsoft Learn training module and lab | hands-on steps | lab level, no design decisions or rollout plan |
| Vendor explainers (for example Atlan) | catalog and data mesh angle | written from a competitor's view, light on Fabric admin paths |

**Gaps this article fills:** The top results explain each feature but not how they fit together. This article separates what domains do from what they do not do (they do not grant or block access), shows how lineage and impact analysis answer the two daily questions "where does this number come from?" and "what breaks if I change this?", and places permissions and audit next to them. It adds a domain design worked example, a 90-day rollout plan, a mistakes table and the limits as of December 2026. Row-level security and capacity costs have their own units in this course and are only linked here.

---

# Fabric Domains and Lineage: A Practical Governance Setup for Microsoft Fabric

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** In Microsoft Fabric, a domain groups workspaces by business area, such as Finance or Sales, so people can find data by domain and so some tenant settings can be delegated to domain admins [2]. Domains do not control access: visibility and access still come from workspace roles and item permissions [2][10]. Lineage shows how items in a workspace connect, from data sources to reports, and impact analysis shows which downstream items and workspaces a change would affect [6][7]. Together with endorsement, sensitivity labels and the audit log, they form the core of Fabric governance [1].

> **Key takeaways**
> - A domain is a logical grouping of workspaces. Every item in an assigned workspace inherits the domain as metadata [2].
> - Domains do not change who can see or open an item. Microsoft states this directly; plan access with workspace roles and item permissions [2][10][11].
> - Three roles matter: Fabric admin, domain admin and domain contributor. Contributors must also be admins of the workspaces they assign [2].
> - Domain admins can override some delegated tenant settings, such as certification and a default sensitivity label for the domain [2][5].
> - Lineage is automatic in every workspace. Impact analysis goes further downstream, across workspaces, and can email the affected workspace contacts [6][7].
> - The Govern section of the OneLake catalog brings domains, tags, endorsement, governance insights and admin settings together, as of December 2026 [8].

> **About this unit:** This is unit 15 of 20 in **[Fabric Analytics Professional](https://www.m365.fm/learn/course/fabric-analytics-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers domains, lineage, permissions and automated governance. The previous unit covered [row-level security in Fabric](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/); the next unit covers [Git integration and PBIP](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-git-integration-pbip/).

## Why Fabric needs domains and lineage

Most Fabric tenants grow the same way. A few workspaces turn into a few hundred. Each holds lakehouses, pipelines, notebooks, semantic models and reports. Soon nobody can say which workspace belongs to which department, which semantic model is the trusted one, or which report breaks when someone renames a column in a lakehouse table.

Microsoft frames this as a move from central IT control to a federated model, often called data mesh, where data is organized by business domain [2]. Fabric supports that model in two ways today: it lets you group data into domains so consumers can filter and find content by domain, and it lets you delegate some tenant-level governance settings to the domain level [2].

Lineage answers the other half of the problem. Microsoft describes the typical questions as "What happens if I change this data?" and "Why isn't this report up to date?" [6]. Without lineage, these questions need a team of experts. With lineage, a workspace member can open a graph and see the chain.

The first video in this unit, "Microsoft Fabric Tutorial: How to Track Data Lineage & Permissions", uses a good picture for this: data does not travel on a straight road but through an old building with side corridors and shortcuts. That is accurate. The video also says that Fabric carries permissions downstream automatically, so a restricted lakehouse table stays restricted in every report built on it. That claim is too strong, and we correct it in the permissions section below.

## What a Fabric domain is (and what it is not)

Microsoft defines a domain as "a way of logically grouping together all the data in an organization that is relevant to a particular area or field" [2]. You do not move data into a domain. You assign workspaces to it. When a workspace is assigned, all items in it are associated with the domain and get a domain attribute in their metadata [2].

You can refine a domain with **subdomains**. A subdomain has no domain admins of its own; it uses the admins of its parent domain, and subdomains currently have general settings only [2].

### What domains do

- **Discovery.** In the OneLake catalog, users can pick a domain and see only items that belong to it. You can set a domain image so users see which domain they are in [2].
- **Delegated settings.** Some tenant settings can be overridden at domain level. As of December 2026 the documented ones are certification settings and a domain-level default sensitivity label [2][5].
- **Domain-level tags.** Fabric or domain admins can define tags for a domain. Items in workspaces of that domain can use those tags in addition to tenant tags [14].
- **Scoped insights.** In the Govern section of the OneLake catalog, the domain selector scopes governance insights and recommended actions to one domain or subdomain [8].

### What domains do not do

Microsoft is explicit: "Domain assignment doesn't affect item visibility or accessibility for tenant users. Item discovery, visibility, and access depend on such things as workspace role and item permissions, but not domain assignment" [2]. Also, every user can see every domain name in the tenant, whatever their domain role [2].

This matters because the second video in this unit, "Microsoft Fabric Admin Guide: Mastering Domains & Governance", says domain roles and policies can override workspace rules and block users from publishing in their own workspace. That is not how the documented model works. Domain admins override delegated **tenant settings** for their domain, not workspace roles [2]. If a user cannot publish, look at workspace roles, item permissions, capacity and tenant settings first. The video's broader advice is still sound: decide your domain taxonomy early, name owners, and stop people from inventing near-duplicate domains.

## Domain roles and where to manage them

Domains have three roles [2]:

| Role | Who it should be | What they can do | What they cannot do |
|---|---|---|---|
| Fabric admin | Platform or IT owner | Create, edit and delete domains; name domain admins and contributors; assign workspaces; see all domains | Nothing domain-related is out of scope |
| Domain admin | Business owner or data expert for the area | Edit the description and image, manage contributors, assign workspaces, create subdomains, override delegated settings, set a default domain | Delete the domain, rename it, add or remove other domain admins |
| Domain contributor | Workspace admin authorized by a domain or Fabric admin | Assign workspaces they administer to the domain, in the workspace settings | Open the Domains tab in admin settings |

Two details cause most support tickets. First, a domain contributor must hold the **Admin** role in a workspace to assign it [2]. Being a Member is not enough. Second, by default the contributor setting is "everyone in the organization", so any workspace admin can attach a workspace to any domain unless you narrow it to specific users or groups, or to admins only [2].

### Admin paths (as of December 2026)

- **Create a domain:** Fabric, OneLake catalog, **Govern**, **Domains**, **Create new domain**. You need the Fabric admin role [2].
- **Domain settings:** open the domain, then **Domain settings**. Tabs: General settings, Image, Admins, Contributors, Default domain, Delegated settings [2].
- **Tenant setting for reassignment:** OneLake catalog, **Govern**, **Configurations**, **Tenant settings**, **Domain management settings**, "Allow tenant and domain admins to override workspace assignments (preview)". It is on by default and the domain REST APIs respect it [4].
- **Automation:** most domain actions are also available through the Fabric REST Admin APIs for domains [2].

Microsoft notes that the OneLake catalog and its Govern section roll out by region. If you do not see them, use the admin portal for the same tasks [1][8].

### Three ways to assign workspaces

In the domain page, **Assign workspaces** offers three methods [2]:

| Method | How it works | Good fit | Watch out |
|---|---|---|---|
| By workspace name | Search and select workspaces | Tenants with a naming convention such as `FIN-Accounting-Reports` | Only as good as your names |
| By workspace admin | Pick users or groups; all workspaces they administer are assigned | Stable ownership per department | Affects existing workspaces only; excludes My workspaces |
| By capacity | Pick capacities; all workspaces on them are assigned | One capacity per business unit | Affects existing workspaces only; new workspaces on that capacity are not added later |

Each method shows a warning when a workspace already belongs to another domain, and lets you override it [2]. For ongoing assignment, use the **default domain** setting: name users or security groups, and Fabric assigns their unassigned workspaces, plus every new workspace they create, to that domain. Existing assignments are kept [2].

## Delegated settings: certification and default labels

Domain settings delegation is the governance part of domains. Microsoft's guidance is that Fabric admins define tenant-wide settings and domain admins override delegated settings where their area needs it [1].

**Certification.** Endorsement has three badges: Promoted, Certified and Master data [9]. Anyone with write permission can promote an item. Only users named by a Fabric admin can certify, and certification means "an organization-authorized reviewer has certified that the item meets the organization's quality standards" [9]. At domain level you can enable or disable certification, name your own certifiers and link to domain documentation, by selecting **Override tenant admin selection** [2]. Microsoft's guidance is to delegate certification to domain admins and have data owners certify the items they test [1].

**Default sensitivity label.** If the tenant setting "Domain admins can set default sensitivity labels for their domains (preview)" is on, a domain admin can pick a label that Fabric applies to new items and to unlabeled items when they are saved [5]. It never overrides a manually applied label, and it only overrides automatic or policy labels of lower priority [5]. Two limits, as of December 2026: the feature is in preview, and deployment pipelines and Git integration are not supported [5]. Sensitivity labels themselves need Microsoft Purview Information Protection licensing [1].

For how labels and data loss prevention work across Fabric, see the unit on [Purview DLP for Fabric and Power Platform](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dlp-fabric-power-platform/) in our data security course.

## Lineage view: trace where the data comes from

Every workspace has a lineage view automatically [6]. You do not build or maintain a diagram. You open it from the workspace toolbar, from an item's menu (for example in the OneLake catalog), or from the item's details page [6].

### What you see

- All items in the workspace and how they connect [6].
- Upstream connections outside the workspace, **one level up**, with the external workspace name on the card [6].
- Data source cards for the sources of semantic models and dataflows, with details such as the database name for Azure SQL [6].
- Highlighting: select the arrow on a card to highlight that item's chain and dim the rest [6].

### What you do not see

- **Downstream items in other workspaces** are not shown in lineage view. Use impact analysis for that [6].
- **Viewers do not see data sources.** Any workspace role can open lineage, but the Viewer role hides source cards [6].
- **Hand-written dataflow connections.** Lineage between semantic models and dataflows is only guaranteed when the connection is set up through Get Data with the Dataflows connector, not with a manually written mashup query [6].

The first video describes lineage that follows a pipeline from ingestion "zurück bis zum Punkt der Aufnahme", meaning all the way back to the point of ingestion, across Fabric services. Inside one workspace that is close to what you get. Across workspaces, lineage view stops one level upstream, so a chain that spans a bronze, a silver and a gold workspace needs several hops or a catalog that aggregates lineage across the estate. Microsoft Purview can play that role for the wider estate, with its own licensing [12].

### A practical lineage routine

1. Open the lineage view of the workspace that holds the report.
2. Highlight the report's card and follow it to its semantic model.
3. Follow the model to the lakehouse, warehouse or dataflow it reads.
4. If the source sits in another workspace, open that workspace's lineage and continue.
5. Check refresh times and owners on each card before you blame the report.

Microsoft's one piece of guidance for lineage is simple: use consistent naming conventions, because names are what you read on the cards [1].

## Impact analysis: know what breaks before you change it

Impact analysis answers the forward question. Open it from a card in lineage view or from the **Lineage** option on an item's details page [7]. The pane shows [7]:

- **Child items** (one step downstream) or **All downstream items**, with counts of items and workspaces.
- A view **by item type** or **by workspace**.
- For data sources, the connection string, and only direct children.
- A **Notify contacts** button that sends an email to the contact lists of all affected workspaces, with your name on it.

You need write permission on an item to run impact analysis [7]. Items you cannot access are listed as **Limited access**, because item names may contain personal information. Your notification still reaches the contact lists of those workspaces [7].

That last point is a reason to maintain workspace contact lists. If a workspace has no contact list, nobody receives your warning.

### Worked example: renaming a column safely

A data engineer wants to rename `cust_id` to `CustomerID` in the `Sales_Silver` lakehouse table. Before the change:

1. She opens impact analysis on the lakehouse and switches to **All downstream items**. It shows 2 semantic models and 9 reports in 3 workspaces, plus 1 item with limited access.
2. She switches to **Browse by workspace** and sees that one semantic model in the Finance workspace is certified.
3. She uses **Notify contacts** with a short message: what changes, when, and which column to remap.
4. She makes the change in a development copy first. Git integration and deployment pipelines help here; they are covered in the [next unit](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-git-integration-pbip/).
5. After release she checks lineage again and confirms the reports refresh.

The numbers are illustrative. The steps follow the documented features [6][7].

## Permissions: what actually controls access

Governance without access control is labeling. Fabric access works in layers.

### Workspace roles

Workspace roles are Admin, Member, Contributor and Viewer, assigned to users, security groups, Microsoft 365 groups or distribution lists [10]. If someone is in several groups, they get the highest role [10]. A few lines from Microsoft's role table matter for governance [10]:

| Capability | Admin | Member | Contributor | Viewer |
|---|---|---|---|---|
| Add or remove people, including admins | Yes | No | No | No |
| Add members or lower roles | Yes | Yes | No | No |
| Connect the workspace to a Git repository | Yes | No | No | No |
| Read lakehouse and warehouse data with T-SQL (ReadData) | Yes | Yes | Yes | Yes |
| Read lakehouse data through OneLake APIs and Spark (ReadAll) | Yes | Yes | Yes | No |
| Write or delete pipelines, notebooks and lakehouse data | Yes | Yes | Yes | No |

### Item permissions and sharing

Item permissions "are confined to a specific item and don't apply to other items" [11]. Sharing an item grants Read by default, which shows metadata and reports but does not open the underlying data in SQL or OneLake [11]. Microsoft's own example: if you share a Direct Lake report, the recipient can view it but needs OneLake data permissions to query the Delta tables directly [11].

### OneLake security and data-level controls

OneLake security lets you define roles inside a lakehouse that grant read access to specific tables and folders [11]. Fabric also supports data-level controls for SQL analytics endpoints, warehouses, Direct Lake and KQL databases [1]. Row-level security is covered in detail in [unit 14](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-row-level-security/).

### Correcting the "permissions flow downstream" claim

The first video says that when a lakehouse table is restricted, Fabric automatically enforces the same restriction in every Power BI dataset and dashboard built on it. The documentation does not support that as a general rule. Workspace roles apply to all items in that workspace, item permissions apply to one item, and semantic model RLS applies only within that model [10][11][16]. An import-mode semantic model holds its own copy of the data, so a report reader sees whatever that model allows. The closest thing to downstream enforcement is OneLake security: Direct Lake on OneLake models apply its roles for the current user, or for the fixed identity if the model uses one [16], and SQL analytics endpoints apply them only in user identity mode [17]. Treat each layer as its own decision and use lineage to check that the decisions line up.

## Audit, tags and the Govern section

### Audit

All Fabric user activities are logged in the Microsoft Purview audit log [12]. You search them in the Purview portal; you need the Audit Logs role in Exchange Online, which the Compliance Management and Organization Management role groups have by default [13]. Domain creation, edits and deletions are audited too [2]. Use the audit log to answer "who changed this item and when", and use lineage to see what that change touched.

### Tags

Tags are text labels such as "FY 2025" that admins define at tenant or domain level [14]. Workspace admins can apply up to 10 tags to a workspace, and users with write permissions can apply up to 10 tags per item. A tenant can have up to 10,000 unique tags [14]. Tags work well for cost attribution and governance reporting. Domains answer "which business area", tags answer "which project, period or purpose".

### The Govern section of the OneLake catalog

As of December 2026, the Govern section is Microsoft's central place for governance [8]. It shows **Governance Insights**, **Recommended Actions**, and an estate-wide report with three tabs: manage your data estate, protect and comply (label coverage and DLP), and discover, trust and reuse (freshness, descriptions, endorsement, sharing) [8]. Data owners get a **My items** view for their own content [8].

Limits to know: estate insights refresh once a day from the admin monitoring workspace, subitems such as tables are not included, guest users and cross-tenant scenarios are not supported, and the section is not available when Private Link is active [8]. Do not edit the autogenerated report or semantic model; copy it instead [8].

### Metadata scanning

For a full inventory outside the portal, the scanner APIs return item name, owner, sensitivity label, tags, endorsement and, for semantic models, tables, measures and DAX expressions [15]. Microsoft states that metadata scanning needs no special license [15]. A Fabric admin has to set it up first [15].

## Automated governance with Copilot: use with care

The third video in this unit, "Microsoft Fabric Governance Automation with GPT-5 and Copilot", proposes a custom agent in Copilot Studio that reads lineage, classifications and RLS information and writes an audit summary. The idea is useful: let a model correlate signals that humans check in three different tools. Keep three caveats in mind.

1. **It is a pattern you build, not a Fabric feature.** The built-in automation is the Govern section's insights and recommended actions [8]. Model names and Copilot Studio options change often; check what your tenant offers before you plan around one.
2. **The agent sees only what its connectors and identity can read.** If it runs with broad admin rights, protect it like any admin tool.
3. **Its output is a draft.** Verify findings against the audit log, lineage and the permission tables before anyone acts on them.

Purview also governs Fabric Copilots and agents themselves, with audit coverage and risk discovery for prompts and responses [12]. Copilot in Fabric is covered in [unit 18](https://www.m365.fm/learn/course/fabric-analytics-professional/copilot-in-microsoft-fabric/).

## Worked example: a domain plan for a 2,000-person retailer

A retailer has 140 workspaces, three capacities (Dev, Test, Prod) and teams in Finance, Sales, Supply Chain and HR. Here is how we would set it up.

**Step 1: choose the structure.** Microsoft lists functional, product or project, process, region and mixed structures [3]. The retailer picks **functional domains with regional subdomains** for Sales: Sales/EMEA, Sales/Americas. Microsoft's best practices allow subdomains to follow a different logic than the parent [3].

**Step 2: name owners.** Each domain gets two domain admins from the business, not IT. Contributors are limited to a security group per domain, not "everyone".

**Step 3: assign workspaces.** Capacities are split by environment, not by department, so "by capacity" would be wrong here. The team uses **by workspace name**, because names follow `DEPT-Area-Purpose`, and then **default domain** per department group so new workspaces land in the right domain [2][3].

**Step 4: delegate.** Finance turns on domain-level certification with two named certifiers. HR sets a default sensitivity label of "Confidential" (preview) [2][5].

**Step 5: measure.** In the Govern section, the platform team scopes insights to each domain and tracks unassigned workspaces, unlabeled items and endorsement coverage per month [8].

| Domain | Subdomains | Domain admins | Delegated settings |
|---|---|---|---|
| Finance | Accounting, Controlling | 2 finance leads | Certification on, own certifiers |
| Sales | EMEA, Americas | 2 sales ops leads | Certification on |
| Supply Chain | none | 1 lead + 1 data engineer | Defaults |
| HR | none | HR analytics lead | Default label "Confidential" |

## A 90-day rollout

The second video suggests a 30/60/90-day order. We agree with the order and add concrete checks. The other units of the [Fabric Analytics Professional course](https://www.m365.fm/learn/course/fabric-analytics-professional/) cover the tools each step relies on.

| Days | Goal | Done when |
|---|---|---|
| 1 to 30 | Agree the domain taxonomy with business, CoE, security and compliance [3]; create domains; name domain admins | Every domain has a written purpose and two admins |
| 31 to 60 | Restrict contributors; assign existing workspaces; set default domains; fill workspace contact lists | Fewer than 5% of active workspaces unassigned |
| 61 to 90 | Pilot delegated certification in one domain; train owners on lineage and impact analysis; review Govern insights monthly | Certified items exist in the pilot domain; owners use impact analysis before breaking changes |

## Common mistakes

| Mistake | Why it hurts | Fix |
|---|---|---|
| Treating domains as a security boundary | Domains do not limit access [2] | Use workspace roles, item permissions, OneLake security and RLS |
| Leaving contributors as "everyone" | Any workspace admin can attach to any domain | Limit to named groups [2] |
| Near-duplicate domains (Sales, Sales Reporting, Sales 2025) | Users cannot tell which is right | One taxonomy, owned by one team; use tags for periods |
| Assigning by capacity when capacities are per environment | Dev workspaces of all departments land in one domain | Assign by name or admin [2][3] |
| Empty workspace contact lists | Impact analysis notifications reach nobody [7] | Make contact lists part of workspace creation |
| Expecting lineage to show cross-workspace downstream items | Lineage view shows only one level upstream outside the workspace [6] | Use impact analysis |
| Editing the autogenerated Govern report | Govern insights stop working [8] | Copy the report or build on the semantic model |

## Limits and licensing (as of December 2026)

- **Licensing.** Domains, lineage, impact analysis, endorsement and the Govern section are part of Fabric. Sensitivity labels, DLP and Purview Audit features need Microsoft Purview licensing [1][12]. Users viewing content in the admin monitoring workspace need a Power BI Pro license unless that workspace sits on a capacity [8].
- **Preview features.** Domain default sensitivity labels and the "override workspace assignments" tenant setting are marked preview [4][5].
- **Subdomains** have general settings only and no own admins [2].
- **Lineage** shows external sources one level upstream and no cross-workspace downstream items [6].
- **Impact analysis** requires write permission on the item [7].
- **Govern** insights refresh daily, exclude subitems, guests and cross-tenant cases, and are unavailable with Private Link [8].
- **Dates.** Some Microsoft pages behind this unit are old (lineage page dated November 2023, impact analysis May 2023). We checked them today; the features still work as described, but the UI may look different.

## FAQ

### What is a domain in Microsoft Fabric?

A domain is a logical group of workspaces for one business area, such as Finance. All items in an assigned workspace carry the domain in their metadata, so users can filter the OneLake catalog by domain, and admins can delegate some tenant settings to domain level [2].

### Do Fabric domains control who can access data?

No. Microsoft states that domain assignment does not affect item visibility or access. Access comes from workspace roles and item permissions, plus data-level controls such as OneLake security and row-level security [2][11].

### Who can assign a workspace to a domain?

Fabric admins and domain admins can assign workspaces from the domain page. Domain contributors can assign workspaces from the workspace settings, but only workspaces where they hold the Admin role [2].

### How do I see lineage in Microsoft Fabric?

Open the workspace and select the lineage view in the toolbar, or open it from an item's menu or details page. Every workspace has it automatically. Viewers can open it but do not see data sources [6].

### What is the difference between lineage and impact analysis in Fabric?

Lineage shows how items in one workspace connect, plus sources one level upstream. Impact analysis starts from one item and lists the downstream items and workspaces a change would affect, across workspaces, and lets you notify their contacts [6][7].

### Can domain admins override tenant settings?

Only the settings the Fabric admin delegates. As of December 2026 these are certification settings and the domain default sensitivity label (preview) [2][5].

### Are Fabric activities in the Purview audit log?

Yes. Microsoft says all Fabric user activities are logged and available in the Microsoft Purview audit log. You need the Audit Logs role to search it [12][13].

## Conclusion and next steps

Domains, lineage and permissions solve three different problems. Domains organize the estate and delegate a few settings. Lineage and impact analysis show how data flows and what a change will break. Workspace roles, item permissions and data-level security decide who sees what. Problems start when one is mistaken for another, as when a domain is treated as a security boundary.

Start small: agree the taxonomy, name business owners, restrict contributors, and fill contact lists. Then train owners to run impact analysis before every breaking change, and review the Govern insights each month.

Next steps:

1. Read the [Fabric domains](https://www.m365.fm/entity/fabric-domains/) and [data lineage](https://www.m365.fm/entity/data-lineage/) entries on m365.fm.
2. Continue with [unit 16: Git integration and PBIP](https://www.m365.fm/learn/course/fabric-analytics-professional/fabric-git-integration-pbip/) to put changes under version control.
3. Revisit [OneLake](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-onelake/) and [capacity planning](https://www.m365.fm/learn/course/fabric-analytics-professional/microsoft-fabric-pricing-capacity/) if you split capacities by environment.
4. Return to the [course page](https://www.m365.fm/learn/course/fabric-analytics-professional/) for the full unit list and the final test.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant.

# Sources

1. Governance overview and guidance (Governance and compliance in Microsoft Fabric; last updated September 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/governance-compliance-overview (S)
2. Fabric domains (last updated May 1, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/domains (S)
3. Best practices for planning and creating domains in Microsoft Fabric (last updated October 15, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/domains-best-practices (S)
4. Domain management tenant settings (last updated January 22, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/admin/service-admin-portal-domain-management-settings (S)
5. Domain-level default sensitivity labels in Microsoft Fabric (last updated November 11, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/domain-default-sensitivity-label (S)
6. Lineage in Fabric (last updated November 6, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/lineage (S)
7. Impact analysis (last updated May 23, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/impact-analysis (S)
8. Govern and manage your Fabric data estate with the OneLake catalog (last updated August 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/onelake-catalog-govern (S)
9. Endorsement overview (last updated July 11, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview (S)
10. Roles in workspaces in Microsoft Fabric (last updated April 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces (S)
11. Permission model (Microsoft Fabric security; last updated May 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/security/permission-model (S)
12. Use Microsoft Purview to protect Microsoft Fabric (last updated August 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/microsoft-purview-fabric (S)
13. Track user activities in Microsoft Fabric (last updated February 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/admin/track-user-activities (S)
14. Tags in Microsoft Fabric (last updated March 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/tags-overview (S)
15. Metadata scanning overview (last updated June 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/governance/metadata-scanning-overview (S)
16. Integrate Direct Lake security (last updated September 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-security-integration (S)
17. SQL analytics endpoint and OneLake security (last updated July 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/fabric/onelake/security/sql-analytics-endpoint-onelake-security (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training module "Govern data in Fabric" and its lab, Cloud Adoption Framework "Governance and security baselines with Purview", Atlan "Microsoft Fabric governance".

# Editorial notes

- Course: Fabric Analytics Professional (`fabric-analytics-professional`), unit 15 "Governance, domains and lineage". Videos: bkR5q98QjOk "Microsoft Fabric Tutorial: How to Track Data Lineage & Permissions" (22:18; German transcript read in large parts), b1f1zUIEqO4 "Microsoft Fabric Admin Guide: Mastering Domains & Governance" (18:44; German transcript read in parts), Ru0sNWGMJJA "Microsoft Fabric Governance Automation with GPT-5 and Copilot" (21:52; English summary and chapters read, transcript not read).
- Corrected video claims: (a) bkR5q98QjOk says permissions propagate automatically from a restricted lakehouse table to all downstream datasets and dashboards; contradicted by [10][11] (item permissions are confined to one item; RLS lives in the semantic model). (b) b1f1zUIEqO4 says domain roles and policies can override workspace rules and block publishing; contradicted by [2] (domain assignment does not affect visibility or access; domain admins override delegated tenant settings only). (c) bkR5q98QjOk implies end-to-end lineage across workspaces; [6] limits lineage view to one upstream level outside the workspace.
- Boundaries: RLS (unit 14), Git and deployment pipelines (unit 16), Copilot (unit 18) only linked. Purview DLP linked to the data security course unit 4.
- Our recommendation, not from a source: the 90-day plan, the retailer worked example, the lineage routine, the mistakes table, the Copilot caveats.
- Sources opened today as Markdown source files from the MicrosoftDocs/fabric-docs GitHub repository (main branch), which builds the Learn pages; dates are the `ms.date` values.
- Volatile: Govern section rollout by region, preview status of domain default labels and reassignment setting, tag limits. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcripts of bkR5q98QjOk and b1f1zUIEqO4, the English summary of Ru0sNWGMJJA and 15 sources opened today (all Microsoft Learn, read via the fabric-docs source files). No pre-written source article existed for this course.
- Internal links: course page (3x), units 14 (previous), 16 (next), 2, 6, 18 (slugs from `artikel-slugs.txt`; written in parallel); data security course unit 4 `purview-dlp-fabric-power-platform` (file exists in `imports/courses/en/`); entities fabric-domains, data-lineage, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,505.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Lineage cross-workspace depth confirmed in the fabric-docs source of [6]: external sources "one-step upstream", upstream items outside the workspace "one level up", downstream items in other workspaces not shown (use impact analysis). No change.
- Rechecked against fabric-docs source files: contributor default "everyone in the organization" [2], reassignment tenant setting (preview, on by default) and its Govern path [4], domain default label (preview; no deployment pipelines or Git) [5], impact analysis write permission and Limited access [7], Govern limits and Pro license note [8], three endorsement badges [9], workspace role table [10], tag limits (10 per workspace, 10 per item, 10,000 per tenant) [14], metadata scanning needs no special license [15]. All confirmed; no text changes.
- Consistency with unit 14 and 16: workspace roles, OneLake security and Admin-only Git connection described the same way.

### Round B: critic/SEO/expert 2026-12-08

- Expert fix: the permissions correction said "RLS lives in the semantic model", which conflicts with unit 14 (three RLS layers). Now: semantic model RLS applies only within that model, and OneLake security is the one layer that carries downstream (Direct Lake on OneLake for the user or fixed identity, SQL endpoint only in user identity mode). Sources 16 and 17 added and opened today (fabric-docs source files).
- Removed a sentence that repeated the item permissions section.
- Search intent answered before the first H2; prev (unit 14), next (unit 16), course page (3x) correct. Meta title 50, description 153 characters.
- Word count: 4,539.
