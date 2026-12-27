---
title: "Audit-Ready ESG Reporting in Microsoft Fabric: How to Build It"
summary: "Audit-ready ESG reporting needs locked raw data, versioned emission factors, lineage and separate approvers. How to build it with Fabric and Azure Storage."
status: approved
publish: true
author: mirko-p
date: 2026-12-28
render: v2
topics: [esg, audit-readiness, data-lineage, fabric-lakehouse, purview-unified-catalog, microsoft-cloud-for-sustainability]
video: o6neyo25fCo
video_title: "ESG Reporting: Why Your Dashboards Are Failing Audits"
video_date: 2026-12-26
keypoints:
  - "An ESG figure is audit-ready when you can trace it to its source records, reproduce it with the same factors and logic, and show who approved it."
  - "Azure Data Lake Storage supports container-level WORM policies; a locked policy can be extended but not shortened or deleted."
  - "Fabric's VACUUM removes unreferenced Delta files after 7 days by default, so time travel alone is not a long-term audit archive."
  - "The calculation data trail report in Dynamics 365 Sustainability captures inputs, models, factors and outputs, but it is still in preview."
  - "Microsoft is retiring Purview Unified Catalog and classic Purview data governance; existing capabilities stay in maintenance mode through November 12, 2027."
  - "Microsoft moved Sustainability data solutions in Fabric to a GitHub repository on November 14, 2025."
faq:
  - q: "Can Power BI be part of an audit-ready ESG process?"
    a: "Yes, as the presentation layer. My recommendation is to calculate emissions upstream, store the approved result per period, and let Power BI read that table. If the emission logic lives in DAX measures, an edit to the model can change last year's figure without a new reported version."
  - q: "Do you need Dynamics 365 Sustainability for an ESG audit trail?"
    a: "No. You can build the trail yourself with Fabric, Azure Storage and Git. Dynamics 365 Sustainability saves work on calculation models, factor libraries and data collection, but its data approval management and calculation data trail report are previews that Microsoft does not intend for production use."
  - q: "How long are Fabric audit logs kept?"
    a: "Fabric user activities go to the Microsoft Purview audit log. Audit (Standard) keeps records for 180 days by default, which is shorter than a yearly reporting cycle. Export the relevant activity at every period close, or check whether your license allows a longer audit retention policy."
  - q: "What do you do when an error is found after the period is closed?"
    a: "Keep the reported version and publish a new one next to it. Record the reason, the affected figures, the approver and the date. Whether prior-year figures must be restated is a decision for your reporting team and your assurance provider, not for the data pipeline."
---

Audit-ready ESG reporting means that every published figure can be traced to its source, recalculated with the same result, and tied to a named approver. In Microsoft Fabric, you build it with three data zones, versioned emission factors, separate roles and a locked copy of each closed period. Dashboards only display it.

The five steps:

1. Store raw files unchanged with a load ID.
2. Calculate in Fabric with a pinned emission factor version.
3. Have a second person approve the result.
4. Lock a copy of the closed period in Azure Storage.
5. Rebuild a published figure as a test.

## What makes ESG reporting audit-ready?

ESG reporting is audit-ready when sustainability data runs like financial data: controlled inputs, documented calculations, approvals and a formal period close. Prepare evidence for four questions:

| Audit question | Evidence to have ready | Where it can live |
|---|---|---|
| Where did this number come from? | Source file, load ID, transformation run | Raw zone, Fabric lineage |
| Can you reproduce it? | Inputs, factor version and code version | Reported table, Git |
| Who approved it? | Name, date, decision | Approval record |
| Could someone have changed it later? | Locked copy, access history | Azure immutable storage, audit log |

For financial years starting on or after January 1, 2027, EU CSRD reporting covers undertakings and groups above both 1,000 employees on average and EUR 450 million net turnover. Non-EU parent groups have separate thresholds.

## Which Microsoft tools should you use for audit-ready ESG reporting?

Use Fabric for data and calculations, Azure Data Lake Storage for locked evidence, and Dynamics 365 Sustainability for prebuilt emission models. Some older advice, including the video's on Purview, is outdated:

| Older advice | Status in December 2026 | What I would do |
|---|---|---|
| Purview as the lineage and governance hub | Unified Catalog and classic data governance are being retired; maintenance mode through November 12, 2027 | Start new projects with Fabric lineage and the [OneLake catalog](https://www.m365.fm/community/u/mirko-p/blog/onelake-catalog-find-and-govern-data-in-fabric/) |
| Sustainability data solutions in Fabric | Moved to a GitHub repository on November 14, 2025 | Request access from Microsoft and treat it as your own code |
| Microsoft Sustainability Manager | Documented as Dynamics 365 Sustainability | See [what it does and which plan you need](https://www.m365.fm/community/u/mirko-p/blog/microsoft-cloud-for-sustainability-explained/) |

Purview data security and compliance capabilities are not affected.

## How do you structure raw, curated and reported data zones?

Keep raw data unchanged, clean it in a curated zone, and publish approved figures to a reported zone. This is a [medallion architecture](https://www.m365.fm/community/u/mirko-p/blog/medallion-architecture-in-fabric-workspace-setup/) plus a period close. Microsoft recommends a separate workspace per lakehouse.

- **Raw:** original invoices, meter exports and supplier files. Give every load a unique ID and never overwrite a file.
- **Curated:** standardized units, site codes and dates. Flag estimates and gaps.
- **Reported:** one row per metric, period and version, with load IDs, factor version, code version and approver.

### How do you lock ESG data after the period close?

Copy the closed period to an Azure Data Lake Storage container with a time-based retention policy, then lock the policy. Nobody can change or delete the files until the interval ends. Three limits matter:

- **OneLake is not your WORM archive.** The OneLake immutability policy has one documented scope: diagnostic logs.
- **Delta time travel is temporary.** VACUUM removes unreferenced files after 7 days by default. For long-term needs, Microsoft recommends a full copy.
- **A lock is final.** You can extend a locked container policy up to five times, but never shorten or remove it. Agree on the period with legal first.

My recommendation: export the closed inputs, factors and results as plain files and lock those. Keep working Delta tables elsewhere; VACUUM must delete files.

## How do you set up data lineage and separation of duties for ESG?

[Data lineage](https://www.m365.fm/entity/data-lineage/) shows how a number was produced; separation of duties shows that no single person controlled it.

**Lineage.** The Fabric lineage view shows how items connect, not which invoice sits behind a figure. Carry `load_id`, `factor_version` and `code_version` through every table to close that gap.

**Separation of duties.** Split at least four jobs: submit, change logic, approve, publish. Fabric workspace roles alone won't do this: Contributors, Members and Admins can all write and delete lakehouse data. Give approvers and auditors the Viewer role, which hides data sources in the lineage view. Run production loads under a separate identity.

In Dynamics 365 Sustainability, data collection (preview) separates data owners from data approvers. Admins can do both. Data approval management (preview) is off by default. Microsoft doesn't document whether self-approval is blocked, so test it.

## How do you make HR, procurement and Scope 3 data traceable?

Import only the detail the metric needs, and label values as measured or estimated.

- **HR data:** import approved totals, not employee records. Store and version the definition, such as whether contractors count.
- **Procurement data:** keep the ERP extract with supplier, spend, currency and category. Dynamics 365 Sustainability uses a spend-based method by default for Scope 3 categories 1 and 2. Its EPA supply chain factors date from 2018, so adjust spend for inflation and currency.
- **Supplier data:** save the original response, its date and the contact.

The GHG Protocol Scope 3 Standard requires you to describe data sources and quality, justify excluded categories, and report the percentage of emissions calculated with supplier data.

Value chain companies with up to 1,000 employees may decline CSRD reporting requests that go beyond the voluntary standards.

## How do you version emission factors for an audit?

Treat each factor release as a new, approved set. Never update a factor in place, and store the version in every calculated row. My minimum fields, besides activity, region and unit:

| Field | Example | Why it matters |
|---|---|---|
| `factor_version` | `DEFRA-2026-v1` | Links each result to one set |
| `source_file` | Link to the locked original | Proves where the value came from |
| `valid_from`, `valid_to` | Reporting period | Prevents wrong years |
| `approved_by`, `approved_on` | Name, date | Shows the review happened |

This untested query pins the version:

```sql
SELECT a.load_id, a.period, f.factor_version,
       a.quantity * f.factor_value AS emissions
FROM curated.activity AS a
JOIN ref.period_close AS p ON p.period = a.period
JOIN ref.emission_factor AS f
  ON f.factor_version = p.factor_version
 AND f.activity = a.activity
 AND f.region = a.region
 AND f.unit = a.unit;
```

Check for rows without a factor; an inner join drops them silently.

Dynamics 365 Sustainability ships yearly libraries, such as Defra 2022 to 2026, and accepts custom ones. Its calculation data trail report (preview) captures factors and mappings per run, but only if you turn the trail on **before** the calculation.

## How do you test your ESG audit trail?

Ask someone outside the team to rebuild a figure published last year. My rule of thumb: if they need your help or more than a day, fix the trail first.

## Sources

- [What's deprecated in Microsoft for Sustainability](https://learn.microsoft.com/en-us/dynamics365/sustainability/whats-new/whats-new-deprecations)
- [Microsoft Purview Unified Catalog (retirement notice)](https://learn.microsoft.com/en-us/purview/unified-catalog)
- [Generate a calculation data trail report (preview)](https://learn.microsoft.com/en-us/dynamics365/sustainability/report-data-trail)
- [Data approval management (preview)](https://learn.microsoft.com/en-us/dynamics365/sustainability/import-data-approval-management)
- [Data collection in Dynamics 365 Sustainability](https://learn.microsoft.com/en-us/dynamics365/sustainability/data-collection)
- [Configure emission factors](https://learn.microsoft.com/en-us/dynamics365/sustainability/calculate-emission-factors)
- [Calculate Scope 3 emissions](https://learn.microsoft.com/en-us/dynamics365/sustainability/calculate-scope-3)
- [Medallion lakehouse architecture in Fabric](https://learn.microsoft.com/en-us/fabric/onelake/onelake-medallion-lakehouse-architecture)
- [Lineage in Fabric](https://learn.microsoft.com/en-us/fabric/governance/lineage)
- [Roles in Fabric workspaces](https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces)
- [Delta Lake time travel in Fabric](https://learn.microsoft.com/en-us/fabric/data-engineering/delta-lake-time-travel)
- [OneLake immutability policy (REST API)](https://learn.microsoft.com/en-us/rest/api/fabric/core/onelake-settings/modify-immutability-policy)
- [Immutable storage for Azure Blob Storage](https://learn.microsoft.com/en-us/azure/storage/blobs/immutable-storage-overview)
- [Track user activities in Fabric](https://learn.microsoft.com/en-us/fabric/admin/track-user-activities)
- [Audit log retention policies](https://learn.microsoft.com/en-us/purview/audit-log-retention-policies)
- [Directive (EU) 2026/470 (EUR-Lex)](https://eur-lex.europa.eu/legal-content/EN/TXT/PDF/?uri=OJ:L_202600470)
- [GHG Protocol Scope 3 Standard (PDF)](https://ghgprotocol.org/sites/default/files/standards/Corporate-Value-Chain-Accounting-Reporing-Standard_041613_2.pdf)
