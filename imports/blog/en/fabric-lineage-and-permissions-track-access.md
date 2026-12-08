---
title: "Fabric Lineage and Permissions: Track Who Can Reach Your Data"
summary: "Fabric lineage and permissions are separate systems: lineage view maps how items connect, while workspace roles, item and OneLake permissions decide access."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [data-lineage, fabric-workspace, onelake-security, microsoft-purview-audit, fabric]
video: bkR5q98QjOk
video_title: "Microsoft Fabric Tutorial: How to Track Data Lineage & Permissions"
video_date: 2026-11-29
keypoints:
  - "Every Fabric workspace has a lineage view. Any user with a workspace role can open it, but Viewers don't see data sources."
  - "Lineage view shows upstream items outside the workspace one level up. Downstream items in other workspaces appear only in impact analysis."
  - "Fabric access has four layers: workspace roles, item permissions, compute permissions such as row-level security, and OneLake security roles."
  - "Item permissions apply to one item only. Sharing a Direct Lake report doesn't give the recipient access to the Delta tables behind it."
  - "Workspace Admins, Members and Contributors read all data in the workspace and are not restricted by OneLake security roles."
  - "Fabric user activities such as ViewReport, ShareDataset and UpdateWorkspaceAccess are recorded in the Microsoft Purview audit log."
faq:
  - q: "Does removing someone's item permission on a report remove their access?"
    a: "Not if they also hold a workspace role. Microsoft Learn's example shows a Viewer who keeps seeing a report after its item permission is removed. To block access, remove the workspace role as well."
  - q: "How long do lakehouse permission changes take to apply?"
    a: "Microsoft Learn says permission updates on a lakehouse can take up to two hours to propagate for users who are already signed in. Plan access removals with that delay in mind and verify afterward."
  - q: "Can Microsoft Purview show Fabric lineage across workspaces?"
    a: "Only partly. After a tenant scan, Purview brings in item-level lineage for Fabric items, but cross-workspace lineage for non-Power BI items isn't supported. Purview data governance is also in maintenance mode through November 12, 2027, so I would not start a new lineage project on it."
  - q: "Who can search the audit log for Fabric activities?"
    a: "You need the Audit Logs role in Exchange Online. By default, the Compliance Management and Organization Management role groups have it. The search itself runs in the Microsoft Purview portal under Audit."
---

Fabric lineage and permissions answer two different questions. Lineage view shows how items connect, from data source to lakehouse, semantic model and report. Permissions decide who can open each of those items. Fabric doesn't copy access along the lineage chain, so check the path first, then the roles and permissions of every item on it.

The tempting assumption is that locking a lakehouse table also locks every report built on it, or that sharing a report hands out the raw data. Neither is true by default. This guide shows how to read lineage, which permission layer applies where, and how the audit log closes the gap.

## How do you track data lineage in Microsoft Fabric?

Open the lineage view of a workspace. Every workspace has one, and you reach it from the workspace toolbar, from an item's options menu (for example in the OneLake catalog) or from the top of an item's details page.

Lineage view shows:

- All items in the workspace and how they connect.
- Upstream items outside the workspace, one level up. The card shows the name of their workspace.
- Data sources of semantic models and dataflows, such as the database name of an Azure SQL server.

Downstream items in other workspaces are not shown. For those, run impact analysis on the item. It lists affected items and workspaces, and you need write permission on the item to run it. Items you can't access appear as **Limited access**.

Select the arrow at the bottom right of an item card to highlight its path and dim everything else.

## Who can see lineage, and what does it reveal?

Any user with a role in the workspace can open lineage view. Users with the **Viewer** role don't see data sources. Lineage itself grants no access: seeing a lakehouse card doesn't let you read its tables. One known gap is that lineage between semantic models and dataflows is guaranteed to display correctly only when the connection uses the **Get Data** UI and the **Dataflows** connector.

## Which permission layers control access in Fabric?

[Fabric](https://www.m365.fm/entity/fabric/) has four layers, and a user needs access at each level that a request touches.

| Layer | Scope | What it controls | Where you check it |
|---|---|---|---|
| Workspace roles (Admin, Member, Contributor, Viewer) | All items in one workspace | View, modify, share, manage | Workspace access settings |
| Item permissions | One item only | Read, plus extras such as **Read all with SQL analytics endpoint** or **Read all with Apache Spark** on a lakehouse | Item **...** > **Manage permissions** > **Direct access** |
| Compute permissions | One engine (SQL analytics endpoint, semantic model) | Table-level, row-level and column-level security | SQL endpoint or semantic model roles |
| OneLake security roles | Tables and folders in a lakehouse | Data-plane read access, including row-level and column-level security | Lakehouse roles, or the **Secure** tab of the OneLake catalog |

Three rules from Microsoft Learn explain most surprises:

1. **Workspace roles cover everything in the workspace.** Admins, Members and Contributors can read and write all data there, and OneLake security roles don't restrict them.
2. **Item permissions stay on one item.** Sharing grants **Read** by default. Read lets someone see the item's metadata and view associated reports, but not the underlying data in SQL or OneLake.
3. **Changing item permissions doesn't change workspace roles.** In Microsoft's example, a Viewer keeps seeing a report after its item permission is removed, until the workspace role is removed too.

## Do permissions flow down the lineage chain in Fabric?

No. Each item keeps its own permissions, and what a downstream consumer can reach depends on how the downstream item reads the data.

Microsoft's Direct Lake example shows it clearly. A user who receives a Direct Lake report can view it, but must also have OneLake data permissions to query the Delta tables behind it. Microsoft Learn suggests granting **ReadData** on the lakehouse or switching the semantic model to a fixed identity credential. With a fixed identity, the semantic model reads the data, so row-level security in the semantic model becomes your real filter. If security is defined in the SQL analytics endpoint a report uses, Microsoft Learn notes that queries fall back to DirectQuery.

My rule of thumb: for every edge in the lineage graph, ask "whose identity reads the data here?" If the answer is a fixed identity, the security of the upstream table no longer protects the downstream report. Security has to be rebuilt in the semantic model.

The OneLake catalog **Secure** tab gives a single view of workspace roles and OneLake security roles across items. It's the best place to review the data-plane side, as described in my guide to the [OneLake catalog](https://www.m365.fm/community/u/mirko-p/blog/onelake-catalog-find-and-govern-data-in-fabric/). Shortcuts add their own access rules, covered in [securing cross-workspace OneLake shortcuts](https://www.m365.fm/community/u/mirko-p/blog/secure-cross-workspace-onelake-shortcuts-role-based-access/).

## How do you find out who changed or accessed an item?

Search the Microsoft Purview audit log. Fabric records user activities there, and you need the Exchange Online Audit Logs role to search it. The default date range is the past seven days, shown in UTC.

Useful operations from the Fabric operation list:

- `ViewReport` and `ExportReport` for who viewed or exported a report.
- `ShareArtifact`, `ShareDataset` and `ShareReport` for new item access.
- `UpdateWorkspaceAccess` for changes to workspace access.
- `UpdateArtifactRoles` for OneLake security role changes.
- `CreateArtifact`, `UpdateArtifact` and `DeleteArtifact` for item changes. With item recovery (preview) turned on, a user's delete first appears as `ArtifactSoftDeleted`, and `DeleteArtifact` is logged only at permanent deletion.

The audit log and lineage are not linked by a button. You take the item names from lineage view and filter the audit search by them. More on filters, export and retention is in [Microsoft Purview Audit search and export](https://www.m365.fm/community/u/mirko-p/blog/microsoft-purview-audit-search-export-retention/).

## Should you use Microsoft Purview for Fabric lineage?

Only if you already have it and accept its limits. A tenant scan brings item-level lineage for Fabric items into the Purview Unified Catalog. For non-Power BI items, cross-workspace lineage and external upstream sources aren't supported, and lakehouse tables get no sub-item lineage. Microsoft is also consolidating data governance into Fabric: no new Purview data governance accounts can be created, and existing ones stay in maintenance mode through November 12, 2027. Purview data security and compliance capabilities are not affected by this retirement.

My recommendation: use Fabric lineage view and impact analysis for the [data lineage](https://www.m365.fm/entity/data-lineage/) path, the Secure tab for roles, and the Purview audit log for who did what.

## How do you review who can access a Fabric data product?

1. Open lineage view and note every item from source to report.
2. List the workspace roles for each workspace on the path. Anyone with Contributor or higher can read all data there.
3. Open **Manage permissions** on each lakehouse and warehouse and check the **Read all** grants.
4. Check which semantic models use a fixed identity, then confirm their row-level security.
5. Search the audit log for sharing and access changes since the last review.

Permission updates on a lakehouse can take up to two hours to reach signed-in users, so verify removals after that window.

## Sources

- [Lineage in Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/governance/lineage)
- [Impact analysis (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/governance/impact-analysis)
- [Permission model (Microsoft Learn)](https://learn.microsoft.com/fabric/security/permission-model)
- [OneLake security overview (Microsoft Learn)](https://learn.microsoft.com/en-gb/fabric/onelake/onelake-security)
- [How lakehouse sharing works (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/data-engineering/lakehouse-sharing)
- [OneLake catalog overview (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/governance/onelake-catalog-overview)
- [Track user activities in Microsoft Fabric (Microsoft Learn)](https://learn.microsoft.com/fabric/admin/track-user-activities)
- [Operation list (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/admin/operation-list)
- [Get lineage from Fabric items into Microsoft Purview (Microsoft Learn)](https://learn.microsoft.com/purview/data-map-lineage-fabric)
- [What is the data catalog, retirement notice (Microsoft Learn)](https://learn.microsoft.com/purview/what-is-data-catalog)
