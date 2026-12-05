---
title: "DLP for Fabric and Power Platform: Two Engines, Five Gaps"
summary: "DLP for Fabric and Power Platform runs on two engines: Purview DLP checks content in Fabric items, data policies control connectors. Here is where each misses."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [dlp, power-platform, fabric, purview, power-platform-environment, custom-connectors]
video: B6rwvw_huPQ
video_title: "Data Loss Prevention Policies for Fabric and Power Platform   How Hidden Connectors and Environments"
video_date: 2026-10-30
keypoints:
  - "Power Platform data policies control which connectors Power Apps, Power Automate and Copilot Studio can combine. They don't inspect the data itself."
  - "Purview DLP for Fabric inspects content in workspaces on Fabric or Premium capacity and matches sensitivity labels or sensitive info types, but not advanced classifiers."
  - "When several data policies apply to one environment, Blocked always wins and the most restrictive grouping is imposed."
  - "An environment outside every policy's scope has no connector rules at all, so apps and flows there can combine any connectors."
  - "Fabric DLP does not evaluate semantic models refreshed by a service principal, DirectQuery models or non-Delta tables."
  - "Power Platform data policy changes usually apply within an hour, but can take up to 24 hours in large tenants."
faq:
  - q: "Does a Power Platform data policy protect Power BI and Fabric items?"
    a: "Microsoft describes data policies as governing connector use in Power Apps, Power Automate and Copilot Studio. Fabric and Power BI items are covered by a Purview DLP policy with the location Fabric and Power BI workspaces. You need both if data moves between the two platforms."
  - q: "Why does my Fabric DLP policy show no matches even though the data is sensitive?"
    a: "Check the classifier first. If the rule uses an advanced classifier such as EDM or a trainable classifier, Microsoft says the policy returns no results. Then check whether the workspace runs on Fabric or Premium capacity, whether a service principal owns or refreshes the semantic model, and whether the table is in Delta format."
  - q: "Which licenses do I need for DLP in Fabric?"
    a: "The admin who creates the policy needs Microsoft 365 E5, E5 Compliance, E5 Information Protection and Governance, or Purview capacities. The workspaces must be hosted on Fabric or Premium capacity, and DLP evaluation consumes capacity."
  - q: "Can I use a DLP policy template for Fabric?"
    a: "No. Microsoft states that templates aren't supported for Fabric. Choose the Custom category and the Custom policy template, then build rules with sensitivity labels or sensitive info types as conditions."
  - q: "How long does a changed Power Platform data policy take to apply?"
    a: "Microsoft says enforcement usually happens within an hour and can take up to 24 hours in extreme cases, depending on the number of environments and resources. Plan a change window that covers the full 24 hours."
---

DLP for Fabric and Power Platform is not one policy but two engines. Power Platform data policies decide which connectors Power Apps, Power Automate and Copilot Studio may combine. Microsoft Purview DLP inspects the content of Fabric and Power BI items. Leaks happen in the gaps: unscoped environments, new or custom connectors, and data that Fabric DLP never evaluates.

Most tenants configure one engine and assume the other is covered. This guide compares both, then walks through the five gaps I see most often and how to test changes before they break production flows:

1. **Unscoped environments:** an environment outside every data policy can combine any connectors.
2. **New connectors:** connectors added after a policy was created land in its default group.
3. **Custom and nonblockable connectors:** custom connectors need their own classification, and some connectors, such as SharePoint, can't be blocked by a data policy.
4. **Unevaluated Fabric items:** Fabric DLP skips semantic models refreshed or owned by a service principal, DirectQuery models and non-Delta tables.
5. **Unsupported classifiers:** Fabric DLP rules that use EDM or trainable classifiers return no results.

## How does Fabric DLP differ from Power Platform data policies?

The two engines answer different questions. A Power Platform data policy asks "may these connectors share data?", while Purview DLP for Fabric asks "does this item contain sensitive data, and who should see it?"

| | Power Platform data policies | Purview DLP for Fabric |
|---|---|---|
| Protects | Connector use in Power Apps, Power Automate, Copilot Studio | Semantic models, lakehouses, warehouses, KQL, mirrored, SQL and Cosmos databases |
| Configured in | Power Platform admin center: Security > Data and privacy > Data policy | Purview portal: Data loss prevention > Policies, location **Fabric and Power BI workspaces** |
| Decides on | Connector groups: Business, Non-business, Blocked | Sensitivity labels or sensitive info types (no advanced classifiers) |
| Scope | Tenant (all, all except, selected environments) or one environment | Workspaces on Fabric or Premium capacity |
| Effect | Apps and flows suspended, connections disabled, runtime failures | Policy tip, alert, restricted access |
| Admin role | Power Platform Administrator (tenant) or Power Apps Environment Admin (environment) | Member of the Compliance administrator, Compliance data administrator, Information Protection, Information Protection Admin or Security administrator role group |

A **data policy** (Power Platform's term for what many admins still call a DLP policy) groups connectors. Connectors in the Business group can't share data with connectors in other groups, and blocked connectors can't be used at all. A **Purview DLP policy for Fabric** is a custom policy whose rules match content and then notify, alert or restrict access.

My rule of thumb: if data leaves through an app or a flow, the data policy is your control. If data sits in a lakehouse or semantic model and the wrong people can open it, Purview DLP is your control.

## Which environments does a Power Platform data policy miss?

It misses any environment that no policy covers. Microsoft's walkthrough for creating a data policy states that because no data policy applies to the test environments, apps and flows there "can use any set of connectors together".

That is the dev/test gap. Someone copies production data into a sandbox for testing, and the sandbox sits in the "All environments, except" list of your tenant policy. Microsoft's strategy guidance recommends a restrictive tenant-wide policy for all environments except selected ones, which also catches every new environment. The catch is the exclusion list: every excluded environment needs its own policy, or it has none.

Two more rules matter here:

- Environment-level policies can't override tenant-level policies, and environment admins can't edit or delete tenant policies.
- When several policies apply to one environment, all are evaluated together. **Blocked** always wins, and the most restrictive grouping is imposed. Three overlapping policies can split connectors into eight groups, which makes violations hard to explain to makers. Microsoft recommends applying as few policies as possible to any environment.

For the wider environment design, see [Power Platform environments](https://www.m365.fm/entity/power-platform-environment/).

## What happens to new and custom connectors?

New connectors that Microsoft adds after you create a policy land in the policy's **default group**. Microsoft recommends Non-business as the default. If you set the default to Blocked, new blockable connectors are blocked, but unblockable ones still go to Non-business.

The risk the video describes is the connector nobody reviewed: a [custom connector](https://www.m365.fm/entity/custom-connectors/) built for a proof of concept, or a business-grade connector that can call a public API. Microsoft says custom connectors need careful consideration to make sure they comply with data policies, and its strategy guidance suggests using environment policies to classify custom connectors as business data where needed.

Some connectors, SharePoint for example, can't be blocked by a data policy. To restrict nonblockable certified connectors and MCP connectors, Microsoft points to [advanced connector policies](https://www.m365.fm/entity/advanced-connector-policies/).

My recommendation: review the default group and the custom connector list every quarter, not only when a policy is created.

## Where does Fabric DLP not look?

Fabric DLP evaluates only what Microsoft documents as supported. The blind spots are specific:

1. **Capacity:** only workspaces hosted in Fabric or Premium capacities are supported.
2. **Service principals:** a semantic model isn't evaluated if a service principal starts the refresh or owns the model.
3. **Model types:** DirectQuery, live connection, streaming, sample and mixed-storage models with DirectQuery data aren't supported.
4. **File formats:** policies apply only to tables in Delta format, and several Parquet types and compression codecs aren't supported.
5. **Classifiers:** advanced classifiers such as EDM and trainable classifiers return no results.

Evaluation also runs on events. Semantic models are checked on publish, republish and refresh. Lakehouses and other Fabric items are checked when data changes, for example when a table is added or updated.

The practical consequence: an automated pipeline that runs under a service principal is exactly the path a policy should see, yet for semantic models it isn't checked. Cover it with workspace permissions and [sensitivity labels](https://www.m365.fm/community/u/mirko-p/blog/sensitivity-labels-in-microsoft-365-create-apply-troubleshoot/), not with DLP alone.

## How do you test DLP changes without breaking flows?

Roll out in stages and inventory the impact first. Power Platform enforcement suspends or quarantines violating apps, flows and agents, disables connections to blocked connectors, and makes running resources fail at runtime. It usually applies within an hour and can take up to 24 hours.

A rollout order that works:

1. **Inventory before you change.** Microsoft publishes PowerShell scripts that list flows whose triggers a policy would block, written to an ImpactedFlows CSV.
2. **Pilot on one environment.** Apply the change to a single scoped environment and watch which flows fail.
3. **Start Fabric policies soft.** Use a policy tip and an alert first, review alerts on the Alerts tab in the Microsoft Purview portal, then add the restrict access action.
4. **Publish an exception path.** Microsoft suggests a SharePoint site or wiki that explains the policies and how makers request an exception.

If a flow is already suspended, [this guide finds the policy behind it](https://www.m365.fm/community/u/mirko-p/blog/power-automate-flow-suspended-dlp-violation-find-the-policy/).

## Sources

- [Data policies (Power Platform)](https://learn.microsoft.com/power-platform/admin/wp-data-loss-prevention)
- [Manage data policies](https://learn.microsoft.com/power-platform/admin/prevent-data-loss)
- [Create a data policy](https://learn.microsoft.com/power-platform/admin/create-dlp-policy)
- [Connector classification](https://learn.microsoft.com/power-platform/admin/dlp-connector-classification)
- [Combined effect of multiple data policies](https://learn.microsoft.com/power-platform/admin/dlp-combined-effect-multiple-policies)
- [Data policy strategy](https://learn.microsoft.com/power-platform/guidance/adoption/dlp-strategy)
- [Identify blocked Power Automate flows from data policies](https://learn.microsoft.com/power-platform/admin/identify-blocked-flows-data-policies)
- [Data loss prevention policies in Fabric](https://learn.microsoft.com/fabric/governance/data-loss-prevention-overview)
- [Configure data loss prevention policies for Fabric](https://learn.microsoft.com/fabric/governance/data-loss-prevention-configure)
