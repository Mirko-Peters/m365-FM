---
title: "Dynamics 365 Fabric Link: Set It Up and Embed Power BI Reports"
summary: "Dynamics 365 Fabric link syncs Dataverse tables into a Fabric lakehouse. Prerequisites, setup steps, sync delay and embedding Power BI reports in forms."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [dynamics-365, dataverse, fabric, power-bi, model-driven-app, row-level-security]
video: 73Q0JtMMiGk
video_title: "Stop Exporting Dynamics 365 to Excel! Use Microsoft Fabric"
video_date: 2026-11-23
keypoints:
  - "Link to Fabric syncs Dataverse tables, including Dynamics 365 tables, into a Fabric lakehouse via OneLake shortcuts. No storage account or Synapse workspace is needed."
  - "Creating the link requires the System Administrator role in the environment, admin rights on the Power BI workspace, and Power BI Premium or Fabric capacity."
  - "Premium per user is not enough for Fabric link. The capacity can be in a different region from the Dataverse environment."
  - "Microsoft says data can take up to 60 minutes to reach OneLake, so Fabric link is near real time, not instant."
  - "Power BI reports embedded in a model-driven form ignore Dataverse security roles. Use row-level security in Power BI to limit what each user sees."
  - "Tables linked to Fabric consume Dataverse storage, so link only the tables your reports need."
faq:
  - q: "Do I need Azure Synapse Link to get Dynamics 365 data into Fabric?"
    a: "No. Link to Fabric works without a storage account or Synapse workspace. Existing Azure Synapse Link profiles can be connected to Fabric only if they use Delta parquet output. The Delta parquet conversion option isn't available for profiles that use the CSV output format. Microsoft has deprecated the Delta Lake (Parquet) export: it closed to new customers on October 15, 2026, and existing customers must move to CSV output or Link to Fabric by December 2027."
  - q: "Does Fabric link pick up new columns automatically?"
    a: "No. Microsoft's troubleshooting page says a column added to a Dataverse table isn't added to the Fabric-linked workspace automatically. Use Refresh Fabric tables on the link to bring the new column across."
  - q: "What happens if I unlink Fabric from my environment?"
    a: "The Fabric lakehouse is removed with the link, and relinking triggers a full initial sync for all configured tables. Remove or update reports and other Fabric items that depend on that lakehouse before you unlink."
  - q: "Do users need a Power BI license to see reports embedded in Dynamics 365?"
    a: "Yes. Microsoft states that users need the relevant Power BI license and authorization to consume the embedded content. They sign in to Power BI with the same account they use in Power Apps."
  - q: "What breaks Fabric link if the person who created it leaves?"
    a: "The data connection uses the creator's credentials. If that account is disabled or deleted, access errors follow. To fix it, open the Fabric link details page in Power Apps, select Update connection and choose or create another connection. You don't need to unlink and recreate the link. Microsoft recommends workspace identity where available, so the link doesn't depend on one person's account."
---

The Dynamics 365 Fabric link (Link to Microsoft Fabric) copies Dataverse tables into a Fabric lakehouse automatically, so you build Power BI reports on synced data instead of Excel exports. You enable it in Power Apps under **Link data**, model the data in Fabric, then embed the report in a model-driven form or dashboard where users already work.

This guide covers the documented setup, the prerequisites that block most first attempts, how fresh the data is, and one security limit of embedded reports that many teams miss.

## What is the Dynamics 365 Fabric link?

Link to Fabric is a Dataverse feature that keeps an analytics copy of your tables in OneLake. Because Dynamics 365 customer engagement apps store their data in [Dataverse](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-dataverse-beginners-guide/), the same link covers accounts, opportunities, cases and orders.

According to Microsoft Learn, the system creates a Fabric lakehouse, a SQL endpoint and a Power BI dataset (now called a semantic model), and links your tables to the lakehouse through shortcuts. The data is stored as Delta parquet. You don't provision a storage account or a Synapse workspace.

Environments connected to finance and operations apps can select those tables too. If that is your scenario, also read [troubleshooting Dynamics 365 Finance exports to Fabric](https://www.m365.fm/community/u/mirko-p/blog/troubleshoot-dynamics-365-finance-fabric-link-synapse-link-direct-lake/).

## How does Fabric link compare to Excel exports and direct connections?

Fabric link trades a short sync delay for one shared, modeled copy of the data. Excel exports are snapshots, and a direct Dataverse connection in Power BI skips the shared analytics layer.

| Approach | Freshness | Shared copy for all reports | Combine with other sources | Best for |
|---|---|---|---|---|
| Export to Excel | Snapshot at export time | No, one file per person | Manually | One-off checks |
| Power BI connected straight to Dataverse | Depends on refresh or query mode | Per semantic model | In Power Query | Small, single-app reports |
| Link to Fabric | Up to 60 minutes per Microsoft | Yes, one lakehouse | Yes, in Fabric | Cross-team reporting and embedded reports |

My rule of thumb: if two or more teams report on the same Dynamics 365 tables, put them in Fabric once and point every report there.

## What do you need before you link Dynamics 365 to Fabric?

You need the System Administrator role in the environment, admin rights on the target Power BI workspace, and Power BI Premium or Fabric capacity. Microsoft's troubleshooting page adds that Premium per user capacity isn't sufficient.

The full checklist from Learn:

- **Dataverse:** System Administrator security role.
- **Power BI workspace:** you are an administrator, and it isn't My workspace.
- **Capacity:** Trial or Premium/Fabric capacity selected on the workspace. If the wizard should create the workspace, you need Power BI Capacity Administrator access.
- **Tenant settings:** users can create workspaces and Fabric items.
- **Connections:** permission to manage connections under **Settings** > **Manage connections and gateways**.
- **Region:** no match required. The Fabric capacity can be in a different region or geography from the Dataverse environment.

One hard limit: Fabric link can't be enabled on environments with more than 2,000 tables that have change tracking enabled.

## How do you set up the Dynamics 365 Fabric link?

In Power Apps, select **Link data** > **+ New link** > **Link data via Fabric**, and finish the four wizard steps: Getting started, Setup Configuration, Select Tables, Review and create.

1. In **Setup Configuration**, pick the workspace and create the connection. Microsoft recommends workspace identity over an organizational account, because a user-based connection runs with the creator's credentials.
2. In **Select Tables**, choose what you need. By default, the wizard selects tables that have **Track changes** enabled. Clear any tables you don't need.
3. In **Review and create**, confirm the settings. The system creates the lakehouse and shortcuts and runs the initial sync.

The new link appears under **Fabric Links** on the **Link data** page. Select it, then select **View in Microsoft Fabric** to open Fabric. In the lakehouse, the tables show as unidentified until the initial sync completes.

Every linked table consumes Dataverse storage, which admins can see in the Power Platform admin center. My recommendation: start with the five to ten tables your first report needs and add more through **Manage tables** later.

## How fresh is Dynamics 365 data in Fabric?

Microsoft says it can take up to 60 minutes for data to update in OneLake, especially at peak load. A low-latency sync engine is rolling out, but no guaranteed latency is published.

That matters for the promise of "live" numbers. For a weekly pipeline review or a backlog trend, an hour is fine. For a figure an agent must see the second a case changes, keep that field on the form itself, not in the embedded report.

## How do you embed a Power BI report in Dynamics 365?

There are two documented options: a Power BI embedded system dashboard added as a page in the model-driven app, or a report embedded in a table's main form.

- **System dashboard:** in a solution, select **New** > **Dashboard** > **Power BI embedded**, choose the workspace and report, save, then add it in the app designer under **Add page** > **Dashboard**. Turn on **Use environment variable** if the solution moves between environments.
- **Main form:** add a placeholder subgrid, export the solution as unmanaged, replace the control in `customizations.xml` with the Power BI control, and import it again. A `PowerBIFilter` element passes a field from the current record, such as the account ID, to filter the report.

Contextual filtering is what makes embedded reports worth the effort: an account form shows numbers for that account only. Data types must match on both sides, and string values need quoted placeholders.

## Does an embedded report respect Dynamics 365 security?

No. Microsoft states that Power Apps security roles and privileges don't affect the data an embedded report shows. Users see what the Power BI semantic model allows.

To mirror territory or business unit access, define [row-level security](https://www.m365.fm/entity/row-level-security/) in the [semantic model](https://www.m365.fm/community/u/mirko-p/blog/what-is-a-semantic-model-in-fabric-and-the-basics/), for example a dynamic rule such as `[UserEmail] = USERPRINCIPALNAME()`. Two details from Learn: RLS only restricts users with Viewer permissions, not workspace Admins, Members or Contributors, and `USERPRINCIPALNAME()` returns the sign-in name, which can differ from the email address. For hierarchy-based rules, see [dynamic row-level security with an org hierarchy](https://www.m365.fm/community/u/mirko-p/blog/power-bi-dynamic-row-level-security-with-org-hierarchy/).

My recommendation: give report consumers Viewer access only and test each role with **Test as role** before you put the report on a form.

## Sources

- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-view-in-fabric
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/fabric-link-to-data-platform
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/fabric-troubleshoot
- https://learn.microsoft.com/en-us/power-apps/maker/data-platform/azure-synapse-link-delta-lake
- https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/embed-powerbi-report-in-system-form
- https://learn.microsoft.com/en-us/power-apps/maker/model-driven-apps/create-edit-powerbi-embedded-page
- https://learn.microsoft.com/en-us/power-bi/service-admin-rls
