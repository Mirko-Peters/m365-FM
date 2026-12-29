---
title: "Microsoft Fabric Architecture: Layers and Design Decisions"
summary: "Microsoft Fabric architecture explained: how tenant, capacity, domain, workspace, OneLake and semantic model fit together, and which deployment pattern to pick."
status: approved
publish: true
author: mirko-p
date: 2026-12-27
render: v2
topics: [fabric, onelake, fabric-capacity, fabric-domains, fabric-workspace, direct-lake]
video: P_RLkkJTKqw
video_title: "Microsoft Fabric Architecture: OneLake, Domains & Workspaces"
video_date: 2026-12-25
keypoints:
  - "A Fabric tenant contains capacities, capacities host workspaces, and workspaces hold items such as lakehouses, warehouses and semantic models."
  - "A Fabric domain is a logical grouping of workspaces. Assigning a workspace to a domain doesn't change who can see or open its items."
  - "Each Fabric capacity is bound to one Azure region, so the capacity you assign to a workspace decides where its data is stored."
  - "A workspace belongs to one capacity at a time and can contain up to 1,000 Fabric and Power BI items."
  - "Workspaces with non-Power BI Fabric items can't move to another region until those items are deleted."
  - "Since September 5, 2025, Fabric no longer creates a default semantic model with a new lakehouse, warehouse or mirrored item."
faq:
  - q: "Can one Fabric workspace use two capacities?"
    a: "No. A workspace belongs to one capacity at a time. If one project needs separate compute for heavy engineering jobs and for reports, split it into two workspaces and assign each to its own capacity. OneLake shortcuts let the second workspace read the data without a copy."
  - q: "Does a larger capacity change who can view Power BI reports?"
    a: "Yes. On F64 or larger, users with only a Fabric Free license and the Viewer role on the workspace can view Power BI content. On smaller F SKUs, report viewers need a Power BI Pro, Premium Per User or trial license."
  - q: "Can a company have more than one Fabric tenant?"
    a: "Yes. Microsoft documents multiple tenants as a deployment pattern, for example after an acquisition or for a separate subsidiary. Governance, administration, scale and storage are then fully separate, and each tenant has its own OneLake. For separate departments, workspaces and capacities in one tenant are usually enough."
  - q: "Does all Fabric data stay in the region of the capacity?"
    a: "Compute and storage, including OneLake, are located in the capacity's region. Some tenant metadata stays in the tenant's home region, for example permissions, semantic model credentials and dashboard and report metadata. Check that list on Microsoft Learn before you promise strict data residency."
  - q: "Can a Direct Lake semantic model be in a different region than its lakehouse?"
    a: "No. Microsoft doesn't support creating a Direct Lake semantic model in a workspace whose region differs from the data source workspace. For Direct Lake on SQL, Microsoft names a workaround: create a lakehouse in the other region and shortcut to the tables first."
---

Microsoft Fabric architecture is a hierarchy: one tenant contains capacities, capacities host workspaces, and workspaces hold items such as lakehouses, warehouses and semantic models. OneLake is the shared storage layer underneath them. Domains sit beside this hierarchy and group workspaces by business area. Each level answers a different question: who pays, where data lives, who has access and who owns it.

Most design mistakes come from using one level for another level's job, such as expecting a domain to restrict access.

## What are the layers of Microsoft Fabric architecture?

[Microsoft Fabric](https://www.m365.fm/entity/fabric/) has five organizational levels plus a shared storage layer. The table shows what each one decides.

| Layer | What it is | What it decides | What it doesn't do |
|---|---|---|---|
| Tenant | Identity and administrative boundary | Tenant settings, one OneLake | Separate departments |
| Capacity | Pool of compute in one Azure region | Performance, billing, data location | Grant access to data |
| Domain | Logical group of workspaces | Business ownership, some delegated settings | Change visibility or permissions |
| Workspace | Container for items | Roles, Git integration, deployment scope | Guarantee its own compute |
| Item | Lakehouse, warehouse, pipeline, report | How data is processed and served | Exist outside a workspace |
| OneLake | One data lake per tenant | Common storage for every engine | Replace ownership rules |

The last column is my summary of the documentation.

## How do capacity, domain and workspace fit together?

A workspace has two independent assignments: a capacity, which gives it compute and a region, and, optionally, a domain, which gives it a business owner. Capacity is a technical and financial decision; domain is an organizational one.

**Capacity.** Each [Fabric capacity](https://www.m365.fm/entity/fabric-capacity/) is bound to a specific Azure region and has an F SKU that sets its compute, measured in capacity units (CUs). Workspaces on the same capacity compete for the same CUs, so a heavy Spark job can slow down someone else's report. On-demand billing for Spark, an opt-in per capacity, moves Spark jobs outside those CUs.

**Workspace.** A workspace belongs to one capacity at a time and can contain up to 1,000 items. Access is granted through four roles: Admin, Member, Contributor and Viewer.

**Domain.** Microsoft Learn is explicit that domain assignment doesn't affect item visibility or accessibility. Domains help people find data, and some tenant settings can be delegated to them, such as certification and a default sensitivity label. Only a Fabric admin can create one.

So a finance domain can have workspaces on two capacities in two regions, and one capacity can serve workspaces from five domains.

## Where does OneLake sit, and how does data flow through Fabric?

OneLake sits underneath every workspace. Each Fabric tenant has exactly one, and you can't delete it or create a second. Tables are stored in the open Delta Parquet or Iceberg formats, so Spark, T-SQL and Power BI can work on the same data.

"One lake" doesn't mean one location. Each workspace is tied to its capacity's region, so a single OneLake can span regions. For the storage side, see [OneLake and the one copy principle](https://www.m365.fm/community/u/mirko-p/blog/what-is-onelake-one-copy-principle/).

The data flow is short: sources land in OneLake, Spark or T-SQL works on the tables, a semantic model adds business definitions, and Power BI reports read the model. Data usually arrives in three ways:

- **Dataflow Gen2** prepares and transforms data without code, using Power Query, and writes to destinations such as lakehouse tables or a warehouse.
- **Database mirroring** continuously replicates an operational database into OneLake as Delta tables.
- **Shortcuts** reference data in another workspace or external storage without copying it.

If you're unsure which one fits, see [mirroring vs shortcuts vs pipelines](https://www.m365.fm/community/u/mirko-p/blog/fabric-mirroring-vs-shortcuts-vs-pipelines/).

## What does the semantic model do in Fabric architecture?

A semantic model is the business layer between stored tables and reports. It holds the measures, relationships and business-friendly names, typically as a star schema, so that "revenue" is calculated the same way in every report.

Older architecture diagrams often show a default semantic model with each lakehouse. That is out of date: since September 5, 2025, Fabric no longer creates one for a new warehouse, lakehouse or mirrored item. Plan the model as its own item with an owner.

[Direct Lake](https://www.m365.fm/entity/direct-lake/) is the storage mode in which the model reads its tables from OneLake. An import refresh copies the data into the model. A Direct Lake refresh copies only metadata, which can take a few seconds. Direct Lake has two architectural consequences: it needs a Fabric capacity, and the model's workspace must be in the same region as the source workspace.

## Which Fabric deployment pattern should you choose?

Choose by isolation: start with several workspaces on one capacity, and add capacities when you need a second region or predictable performance. Microsoft's Azure Architecture Center describes four patterns.

| Pattern | Choose it when | Main trade-off |
|---|---|---|
| One workspace for everything | Small user base, one region, simple needs | No deployment pipelines, no workload isolation |
| Several workspaces, one capacity | Teams need their own access rules and dev/test/prod stages | One region, and workloads compete for CUs |
| Several workspaces, separate capacities | Several regions, or jobs that must finish on time | More capacities to size, pay for and monitor |
| Several tenants | Acquisition or a separate subsidiary | Separate governance, administration and storage |

My rule of thumb: split workspaces when access or lifecycle differs, split capacities when region, budget or performance differs, and create domains when ownership differs. If none of these differ, don't split.

I would put production on its own capacity before giving each department one. Then a runaway development job can't throttle the reports that management reads.

## Which Fabric architecture decisions are hard to change later?

The region is the hardest decision to change. Workspaces with non-Power BI Fabric items can't be moved between regions: you must delete those items first and re-create them afterwards. Semantic models in the large storage format shouldn't be moved to another region either, because reports based on them fail to load. Changing capacity within a region is simpler.

Two more points to settle early:

- **OneLake security and roles.** OneLake security roles grant data access to workspace Viewers and to users with Read permission on an item, down to rows and columns. Workspace Admins, Members and Contributors bypass these roles, so giving analysts Contributor "to make it work" undoes the restrictions.
- **Workspace boundaries.** Splitting a crowded workspace later means moving items and updating everything that depends on them.

## In what order should you set up a Fabric architecture?

Settle region and ownership first, then structure, then protection. This order is my recommendation, not a Microsoft standard:

1. Choose the region, name an owner for each business area and create a few domains.
2. Create development and production workspaces for one pilot area.
3. Load one real data source, build one semantic model and move it through a deployment pipeline.
4. Review roles, apply sensitivity labels and check capacity use before you repeat the pattern.

For the settings behind each step, use our [Fabric governance guide for admins](https://www.m365.fm/community/u/mirko-p/blog/microsoft-fabric-governance-what-admins-lock-down-first/).

## Sources

- [Choose a Microsoft Fabric deployment pattern (Azure Architecture Center)](https://learn.microsoft.com/en-us/azure/architecture/data-guide/technology-choices/fabric-deployment-patterns)
- [Microsoft Fabric licenses and capacity (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/enterprise/licenses)
- [OneLake, the unified data lake (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/onelake/onelake-overview)
- [Domains in Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/governance/domains)
- [Workspaces in Microsoft Fabric and Power BI (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/fundamentals/workspaces)
- [Roles in workspaces (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces)
- [OneLake security overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/onelake/security/fabric-onelake-security)
- [Multi-Geo support for Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/admin/service-admin-premium-multi-geo)
- [Power BI semantic models in Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-warehouse/semantic-models)
- [Direct Lake overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview)
- [On-demand billing for Spark (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-engineering/autoscale-billing-for-spark-overview)
- [Dataflow Gen2 overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-factory/dataflows-gen2-overview)
