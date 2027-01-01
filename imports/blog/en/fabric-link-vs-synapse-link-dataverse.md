---
title: "Fabric Link vs Synapse Link for Dataverse: Which to Use"
summary: "Fabric link vs Synapse Link: use Fabric link for Power BI and Fabric, Synapse Link for CSV in your own lake. Costs, latency and the 2027 Parquet deadline."
status: approved
publish: true
author: mirko-p
date: 2027-01-02
render: v2
topics: [dataverse, fabric, azure-synapse-analytics, onelake-shortcuts, delta-lake, azure-data-lake-storage]
video: fYNNZgvS88s
video_title: "How to Connect Dataverse to Microsoft Fabric: Step-by-Step"
video_date: 2026-12-31
keypoints:
  - "Link to Microsoft Fabric keeps a Delta Parquet replica in Dataverse-managed storage. Azure Synapse Link exports data to your own Azure Data Lake Storage Gen2 account."
  - "Microsoft recommends Link to Fabric for most organizations moving off legacy export services, and Synapse Link if you must keep exporting to your own storage."
  - "The Delta Lake (Parquet) option in Azure Synapse Link closed to new customers on October 15, 2026, and existing customers must leave it by December 2027."
  - "The Fabric link replica counts toward Dataverse database capacity. Synapse Link adds no Dataverse charge, but you pay for Azure storage and compute."
  - "Incremental updates through Fabric link typically take up to one hour to appear, according to Microsoft's FAQ."
  - "Synapse Link profiles that save data as CSV files can't be linked to Microsoft Fabric."
faq:
  - q: "Is Link to Data lake the same as Azure Synapse Link?"
    a: "Yes. Link to Data lake is the label Power Apps now uses, and Microsoft says the Azure Synapse Link branding will retire soon. Existing links keep running, but the Delta Lake (Parquet) option ends in December 2027. Don't confuse it with the older Export to Data Lake add-in for finance and operations apps, which Microsoft scheduled to stop on November 30, 2026."
  - q: "Can I run Fabric link and Synapse Link in the same environment?"
    a: "The Link data page in Power Apps lists them separately, under Fabric Links and Other Links. One environment links to a single Fabric workspace but can hold up to 10 Synapse Link profiles. I found no Learn page that explicitly confirms or rules out syncing the same tables through both, so test it first. Running both means paying for two copies, so do it only during a transition."
  - q: "Can Fabric write data back to Dataverse through the link?"
    a: "No. Dataverse shortcuts are read-only, whatever permissions the user has. To write results back, use a Fabric pipeline copy activity or a Copy job. Both support Dataverse as a destination."
  - q: "Does my Fabric capacity have to be in the same region as Dataverse?"
    a: "No. Link to Fabric supports cross-region and cross-geography links. Microsoft says the replica stays in the same region as your Dataverse environment, but check your data residency rules before Fabric workloads in another region read it."
  - q: "Can I export the Dataverse audit table with Synapse Link?"
    a: "Only with a Delta Lake profile, according to the Synapse Link FAQ. That option ends in December 2027, so audit reporting built on it needs a replacement plan."
---

Fabric link vs Synapse Link comes down to who owns the storage for your Dataverse copy. Use Link to Microsoft Fabric if you report in Power BI or work in Fabric: Dataverse manages the replica. Use Azure Synapse Link only if you need the data in your own Azure data lake. For new customers, that now means CSV files, not Delta Parquet.

## What is the difference between Fabric link and Synapse Link?

Link to Microsoft Fabric (Fabric link) is a managed replica of Dataverse tables that Fabric reads through shortcuts. Azure Synapse Link for Dataverse is a continuous export to a storage account you own.

| Criterion | Link to Microsoft Fabric | Azure Synapse Link |
|---|---|---|
| Storage location | Dataverse-managed storage, shown in OneLake through shortcuts | Your Azure Data Lake Storage Gen2 account |
| Output format | Delta Parquet | CSV; Delta Parquet only for eligible existing customers until December 2027 |
| What you pay for | Dataverse database capacity plus Fabric capacity | Azure storage plus the compute and tools that read it |
| Freshness | Typically up to one hour | Near real-time files plus an hourly snapshot; no guaranteed delay |
| Table selection | Dataverse tables with Track changes preselected, finance and operations tables not | You pick the tables; Track changes required |
| Setup rights | System Administrator, workspace admin, Capacity Contributor or capacity admin | System Administrator, Owner or a custom role on the storage account |
| Who controls read access | Fabric permissions and OneLake security | You, in Azure |
| Links per environment | One Fabric workspace | Up to 10 profiles |

Microsoft calls Fabric link "no copy, no ETL". Dataverse still creates an optimized replica, and it uses your capacity.

## Is Azure Synapse Link for Dataverse deprecated?

Only in part: the Delta Lake (Parquet) export in Azure Synapse Link is deprecated, while CSV export continues. Comparisons that treat it as an equal route into Fabric are outdated.

- **October 15, 2026:** the option closed to new customers. Eligibility is checked per Dataverse organization ID, so a new environment in an existing tenant doesn't qualify.
- **December 2027:** the option ends. Existing customers must move to CSV output or to Link to Fabric.
- **Branding:** Power Apps now shows the export as **Link to Data lake** under **Link data**.

New CSV links no longer connect a Synapse workspace for you.

## Which is cheaper, Fabric link or Synapse Link?

Neither is cheaper in every case: Fabric link moves the cost into Dataverse database capacity, and Synapse Link moves it into your Azure bill.

With Fabric link, you pay for the extra database storage, and Microsoft says the compute for data updates is factored in. Queries and reports then use your Fabric capacity. Microsoft's example: syncing 500 GB could add around 100 GB of Dataverse storage, assuming five to eight times compression.

Synapse Link adds no Dataverse charge. You pay for the data lake and for whatever processes the files.

Check your free database capacity first. If you're close to the limit, [find your largest Dataverse tables](https://www.m365.fm/community/u/mirko-p/blog/reduce-dataverse-storage-use-find-big-tables-free-up-capacity/).

## Is Fabric link or Synapse Link real-time?

Neither comes with a guaranteed delay. With Fabric link, Microsoft's FAQ says incremental updates typically take up to one hour, depending on table size and change volume.

New Fabric links use a low-latency sync engine once Microsoft's staged rollout reaches your environment. Microsoft describes it as faster but gives no fixed number.

Synapse Link provides near real-time data and a read-only snapshot refreshed every hour. Its incremental change folders can be updated as often as every five minutes.

The video says linked tables are available "in real time". Microsoft Learn doesn't support that claim.

## Which Dataverse tables should you sync?

Sync the tables that answer your first business questions, not everything preselected. Every selected table in Fabric link consumes storage. The video suggests a sound start: sales tables, contacts and activities, plus the tables that join them.

Three limits matter:

- Tables without change tracking can't be synced by either option.
- Fabric link can fail in environments with more than 2,000 active tables.
- Some system tables, such as `workflow` and `bot`, always sync with Fabric link and can't be removed.

Finance and operations tables have extra requirements: see [troubleshooting Dynamics 365 Finance exports](https://www.m365.fm/community/u/mirko-p/blog/troubleshoot-dynamics-365-finance-fabric-link-synapse-link-direct-lake/).

## Which permissions do you need?

Fabric link requires the Dataverse System Administrator role, admin rights on the workspace, and Capacity Contributor or capacity administrator access. The video mentions System Customizer, but in a dataflow example. That role doesn't meet the Fabric link requirement.

Synapse Link also requires System Administrator. In Azure, you need Owner or a custom role on the storage account, plus Reader access to its resource group. The account must be in the same Microsoft Entra tenant and have hierarchical namespace enabled.

Don't rely on Dataverse row-level permissions to filter data for report users. Dataverse shortcuts authorize all access with the credential their creator specified, not with each reader's own Dataverse roles. Microsoft points to OneLake security for restricting the lakehouse and its tables, so set up access again in Fabric. For the click path, follow the [Fabric link setup guide](https://www.m365.fm/community/u/mirko-p/blog/dynamics-365-fabric-link-embed-power-bi/).

## How do you move from Synapse Link to Fabric link?

I found no documented in-place conversion, so I recommend a parallel run, starting with a few tables:

1. List every report, pipeline and tool that reads the Synapse Link output, including non-Microsoft tools.
2. Create the Fabric link with only the tables those consumers need.
3. Compare row counts, deleted rows and choice labels between both copies.
4. Repoint reports and pipelines, then unlink the old profile.

Watch for two traps. Azure Synapse serverless SQL pools don't support the newer Delta features of low-latency sync in all scenarios, so Microsoft advises moving those queries to the Fabric SQL analytics endpoint. Unlinking a Synapse Link profile also deletes custom database objects in its database, so save your scripts first.

An existing Delta profile can still be connected to Fabric, but only as a bridge until December 2027. Profiles secured with managed identities can't be connected.

## Are there alternatives to both links?

Yes, for narrower jobs:

| Option | Use it when | Watch out for |
|---|---|---|
| Dataverse shortcut created in Fabric | Tables are already in the Dataverse Managed Lake and you want them in another lakehouse | It doesn't replace the link; missing tables must be linked first |
| Dataflow Gen2 | You want selected columns, joins and cleaned data types | You own the refresh schedule |
| Pipeline or Copy job | You need scheduled loads or must write to Dataverse | You build and monitor it |

For other sources, compare [mirroring, shortcuts and pipelines](https://www.m365.fm/community/u/mirko-p/blog/fabric-mirroring-vs-shortcuts-vs-pipelines/).

## Which option should you choose?

Make Link to Fabric the default and require a reason for anything else.

- **You use Power BI or Fabric:** Link to Fabric.
- **You need files in your own storage or feed non-Microsoft tools:** Synapse Link with CSV.
- **You run Synapse Link with Delta Parquet:** start the transition plan now.

## Sources

- [Microsoft Learn: Link your Dataverse environment to Microsoft Fabric](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-view-in-fabric)
- [Microsoft Learn: Configure your environment and link to Microsoft Fabric](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/fabric-link-to-data-platform)
- [Microsoft Learn: Fabric link FAQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/fabric-link-faq)
- [Microsoft Learn: Export Dataverse data in Delta Lake format](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-delta-lake)
- [Microsoft Learn: Synapse Link FAQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/export-data-lake-faq)
- [Microsoft Learn: Create an Azure Synapse Link with Azure Data Lake](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-data-lake)
- [Microsoft Learn: Create an Azure Synapse Link with a Synapse workspace](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-synapse)
- [Microsoft Learn: Transition from legacy data integration services](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-transition-from-fno)
- [Microsoft Learn: Transition FAQ](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-transition-faq)
- [Microsoft Learn: Create a Dataverse shortcut](https://learn.microsoft.com/en-us/fabric/onelake/create-dataverse-shortcut)
- [Microsoft Learn: Dataverse connector in Fabric](https://learn.microsoft.com/en-us/fabric/data-factory/connector-dataverse-overview)
