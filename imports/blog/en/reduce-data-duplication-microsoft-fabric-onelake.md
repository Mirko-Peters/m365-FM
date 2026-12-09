---
title: "Reduce Data Duplication in Microsoft Fabric With OneLake"
summary: "Reduce data duplication in Microsoft Fabric: name an owner, endorse one source table, reuse it with shortcuts and Direct Lake, and keep access narrow."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [onelake, onelake-shortcuts, direct-lake, fabric-domains, onelake-security, data-governance]
video: HUHTLc6pHvw
video_title: "Stop the Data Mess: How Microsoft Fabric OneLake Works"
video_date: 2026-11-30
keypoints:
  - "Microsoft states that all Fabric analytics engines work with data directly in OneLake, so no engine needs its own copy of a table."
  - "A OneLake shortcut points to data in another workspace or external storage. Deleting the shortcut leaves the target data unchanged."
  - "For internal shortcuts, OneLake checks the calling user's identity, and that user needs read permission on the target location."
  - "A Direct Lake refresh copies only metadata (framing), while an Import refresh produces a full copy of the data for the semantic model."
  - "Certified and master data endorsement can only be applied by users a Fabric administrator specifies, which makes them useful markers for the approved source."
  - "My rule of thumb: no new pipeline that copies a Fabric table until someone has answered why a shortcut to the approved source isn't enough."
faq:
  - q: "Does a shortcut stay in sync when the source table changes?"
    a: "Yes. Microsoft states that shortcuts maintain synchronization with the source data, including automatic schema updates for shortcut tables. Propagation time can vary with source performance, cached views or network connectivity, and the Table API can take up to a minute to recognize a new shortcut."
  - q: "Can I delete the old copy right after creating a shortcut?"
    a: "Only after every consumer of the copy has moved. Check reports, notebooks and pipelines that still read the old table, ideally with lineage, and keep the copy read-only for a short period before you remove it. Deleting the shortcut later is safe, because shortcuts don't cascade deletes to the target."
  - q: "What if two teams disagree on the definition of a table?"
    a: "That is an ownership question, not a storage question. Let the domain that owns the business process define the table and publish it, and let other teams build their own views on top of it. OneLake removes technical copies, but it does not settle which definition is correct."
  - q: "Can SQL users query a shortcut instead of a copied table?"
    a: "Yes. Shortcuts in the Tables section of a lakehouse can be read through the lakehouse's SQL analytics endpoint with a normal SELECT, and Spark can load the same shortcut as a Delta table. The endpoint is read-only, so changes still happen at the source."
---

To reduce data duplication in Microsoft Fabric, stop treating every new data need as a copy job. Name one owner per business table, publish it once in OneLake, and let other teams reach it through shortcuts, the SQL analytics endpoint or Direct Lake. Copies remain the exception and need a reason, such as a different grain, history or a performance need.

The technology for this already sits in every tenant. The hard part is the habit: a finance team that copies sales data "just for now" is usually solving a real problem fast. The steps below replace those copies one table at a time, without forcing everyone into the same tool.

## Why do data copies pile up in Microsoft Fabric?

Copies pile up because each team solves its own access problem locally. Finance pulls sales data into its workspace, operations builds a second pipeline, and an analyst imports the result into a Power BI model.

Each step looks reasonable. Together they produce several versions of the same business fact, each with its own refresh schedule, permissions and failure point. When a source record is corrected, only some of the copies see the change, and the next meeting turns into a debate about which number is right.

Storage cost is rarely the main problem. The real cost is the time people spend tracing columns through pipelines and comparing refresh timestamps.

## Which OneLake features let you skip a copy?

OneLake removes the technical reason for most copies. Microsoft states that every Fabric tenant has a single OneLake, and that all Fabric analytics engines work with data directly in OneLake, so you don't need to copy data to use it with another engine. For the concept itself, see the [OneLake](https://www.m365.fm/entity/onelake/) overview; this guide covers the practical steps.

Three documented behaviors matter most when you remove copies. The engines (T-SQL, Apache Spark, Analysis Services and others) store tables in the open Delta Parquet format, so a second engine is no reason for a second copy. A lakehouse's SQL analytics endpoint exposes its Delta tables to T-SQL with no import step. And a Power BI semantic model in [Direct Lake](https://www.m365.fm/entity/direct-lake/) mode avoids the model copy: Microsoft states that an Import refresh produces a copy of the data, while a Direct Lake refresh copies only metadata.

Tools outside Fabric that use the ADLS Gen2 APIs and SDKs can connect to OneLake as well, instead of exporting into another storage account. For the wider platform context, see [What Is Microsoft Fabric?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-fabric-plain-language-guide/).

## Which option replaces which copy?

Pick the option based on where the data lives and who owns it. The table below is my decision aid, built on the documented behavior of each feature.

| Situation | Typical copy today | Replace with | Data copied? |
|---|---|---|---|
| Spark team and SQL team need the same table | Export from lakehouse into a separate SQL store | Query the lakehouse Delta tables through its SQL analytics endpoint (read-only) | No import step |
| Power BI report needs a large Fabric table | Import mode semantic model | Direct Lake semantic model | No, only metadata is framed |
| Finance needs the sales team's approved table | Second pipeline into the finance workspace | Internal OneLake shortcut | No |
| Data already sits in ADLS Gen2, S3, GCS or Dataverse | Ingestion pipeline into a lakehouse | External OneLake shortcut | No (cache optional for some sources) |
| Operational database queried all day | Nightly extract | Database [mirroring](https://www.m365.fm/entity/fabric-mirroring/) | Yes, a replica in OneLake that mirroring keeps in sync |

My rule of thumb: a copy is justified when the data changes shape, for example aggregated, historized or joined into a new data product. A copy that only exists so another team or tool can read the data is the one to remove.

## How do you replace a duplicate table step by step?

Start with one high-use dataset, not a migration program. Sales, customer, inventory or finance data usually show the problem fastest, because several teams already argue about whose version is current.

1. **Name an owner.** The team that understands the business process owns the table, defines what a record means and decides how edge cases such as canceled orders appear.
2. **Place it in the right domain.** A Fabric [domain](https://www.m365.fm/entity/fabric-domains/) groups data by business area. When a workspace is associated with a domain, all its items receive the domain attribute, which helps others find the owner.
3. **Mark it as the approved source.** Any user with write permission can promote an item. Certification and the master data label can only be applied by users a Fabric administrator specifies, and only if the administrator has enabled them.
4. **Point consumers to it.** Other teams create a shortcut in their lakehouse instead of a new pipeline. A shortcut behaves like a symbolic link: it appears as a folder, while the data stays at the target.
5. **Retire the copies.** Move reports and notebooks to the shortcut or the source, then switch off the old pipeline and delete the copy.
6. **Measure the result.** Count the pipelines and refresh schedules that disappeared and how long a team now needs to reach approved data.

## Does a shortcut give people access to the data behind it?

No. A shortcut is not a permission bypass. For internal shortcuts, OneLake uses the identity of the calling user, and that user must have permission to read the data in the target location.

There is one documented exception to watch. When users read shortcuts through a Power BI semantic model in Direct Lake over SQL, or through T-SQL in delegated identity mode, the calling item owner's identity is passed instead of the user's. Microsoft recommends Direct Lake over OneLake or T-SQL in user identity mode to avoid this.

Keep access narrow by default. Workspace Admins, Members and Contributors can read and write all data in a workspace and are not affected by [OneLake security](https://www.m365.fm/entity/onelake-security/) roles. Viewers can't read OneLake data until a role grants it, and those roles can be scoped to folders, tables, schemas, rows and columns. The setup across workspaces is covered in [Secure cross-workspace OneLake shortcuts](https://www.m365.fm/community/u/mirko-p/blog/secure-cross-workspace-onelake-shortcuts-role-based-access/).

My recommendation: give a consuming analyst read access to the one approved item, not a Contributor role on the owner's workspace.

## What doesn't OneLake fix for you?

OneLake removes copies, not responsibility. If the source arrives late, changes its structure without warning or contains poor records, every shortcut shows the same problem.

Shortcuts also depend on the target path. Microsoft notes that moving, renaming or deleting the target can break the shortcut, so owners should treat paths of shared tables like a published interface and announce changes.

Finally, people need to find the approved table before they build a new one. The [OneLake catalog](https://www.m365.fm/community/u/mirko-p/blog/onelake-catalog-find-and-govern-data-in-fabric/) lets them narrow the list by domain, workspace, item category and endorsed items, with certified items listed first. That is where certification pays off.

## Sources

- [OneLake overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/onelake/onelake-overview)
- [Unify data sources with OneLake shortcuts (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/onelake/onelake-shortcuts)
- [What is the SQL analytics endpoint for a lakehouse? (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-sql-analytics-endpoint)
- [Mirroring in Microsoft Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/mirroring/overview)
- [Direct Lake overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/fundamentals/direct-lake-overview)
- [Endorsement overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview)
- [Fabric domains (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/governance/domains)
- [Get started with OneLake security (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/onelake/security/get-started-security)
- [Explore the OneLake catalog (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/governance/onelake-catalog-explore)
