---
title: "What Is Azure Resource Graph? Uses, Queries and Limits"
summary: "Azure Resource Graph is a free Azure service that queries resources across subscriptions with KQL. Learn what it does, when to use it and its key limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [azure-resource-graph, azure-resource-manager, kql, azure-portal, governance]
video: gyl7JDzNVBY
video_title: "Azure Resource Graph   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Azure Resource Graph is a free Azure service that extends Azure Resource Manager with fast resource queries across many subscriptions at once."
  - "Resource Graph queries use a subset of the Kusto Query Language (KQL); Resources is the default table when a query names none."
  - "By default, a Resource Graph query returns at most 1,000 records; larger results are paged with a $skipToken."
  - "Resource Graph enforces a 30-second query timeout, aligned with Azure Resource Manager."
  - "CSV export from Resource Graph Explorer is limited to 55,000 records, a platform limit a support ticket cannot raise."
  - "Resource Graph shows only resources you have at least read access to and keeps the last 14 days of resource configuration changes."
  - "Resource Graph data is not strongly consistent: changes are indexed with a short latency, backed by regular full scans."
faq:
  - q: "Does Azure Resource Graph cost anything?"
    a: "No. Microsoft Learn describes Resource Graph as a free service. The trade-off is throttling: queries are throttled per user, and response headers such as x-ms-user-quota-remaining tell you how much quota is left."
  - q: "Why does my Resource Graph query return exactly 1,000 rows?"
    a: "That is the default limit, not missing data. Use paging with the $skipToken in the REST API, or the skip token parameters in Azure CLI and Azure PowerShell. Note that a query with a limit, take or sample operator doesn't return a $skipToken."
  - q: "Why is a resource I just created missing from my results?"
    a: "Resource Graph data is indexed with a short latency after Azure Resource Manager notifies it of a change. Wait a moment and run the query again. If it is still missing, check the scope you selected and whether you have read access."
  - q: "Can I use Azure Resource Graph across tenants?"
    a: "Resource Graph supports Azure Lighthouse, so service providers can query subscriptions and resource groups delegated to them. Without delegation, a query covers the tenant you are signed in to, and only resources you can read."
  - q: "Can Power BI read Azure Resource Graph data?"
    a: "Yes. The Power BI connector runs at tenant level by default, and you can change the scope to a subscription or management group. It has an optional setting to return all records when results exceed 1,000."
---

Azure Resource Graph is a free Azure service that lets you query your Azure resources across many subscriptions at once, using a subset of the Kusto Query Language (KQL). It extends Azure Resource Manager with an index of resource properties, so one query returns an inventory, a count or a filtered list in seconds instead of hundreds of individual API calls.

## What is Azure Resource Graph used for?

Azure Resource Graph is used for inventory, governance and cleanup questions that span the whole estate you can read. Microsoft Learn describes it as a service "designed to extend Azure Resource Management by providing efficient and performant resource exploration."

Typical questions it answers in one query:

- How many resources do I have, grouped by type, location or subscription?
- Which resources are missing a required tag?
- Which public IP addresses or network security groups exist, and which look forgotten?
- Which policy assignments and role assignments apply where?
- Which properties of a resource changed in the last 14 days?

You already use it without noticing. The search bar in the Azure portal, the **All resources** browse experience and the visual diff in Azure Policy change history all run on Resource Graph.

## How does Azure Resource Graph differ from Azure Resource Manager?

Azure Resource Manager queries only a few basic fields across resources, while Azure Resource Graph queries detailed resource properties at scale. That is the core reason the service exists.

Resource Manager supports queries over name, ID, type, resource group, subscription and location. For anything deeper, such as a VM's OS disk settings, you call each resource provider one resource at a time. Resource Graph can access the properties resource providers return without those individual calls, because it keeps its own index.

The index is updated in two ways: Resource Manager notifies Resource Graph when a resource changes, and Resource Graph runs regular full scans to catch missed notifications. The consequence is that the data is not strongly consistent. A resource you created a minute ago can take a moment to appear. If you want the basics of the layer underneath, the [Azure Resource Manager entity page](https://www.m365.fm/entity/azure-resource-manager/) is a good start.

## When should you use Resource Graph instead of the portal or Log Analytics?

Use Resource Graph when the question is about the current state of resources across scopes. Use the portal for a single resource and Log Analytics for logs and metrics over time.

| Need | Best tool | Why |
|---|---|---|
| Inspect or change one resource | Azure portal resource page | Full detail and actions in one place |
| Count or list resources across many subscriptions | Azure Resource Graph | One query over an index, scoped to subscriptions, management groups or the directory |
| Find configuration changes in the last 14 days | Azure Resource Graph | Resource change data is queryable |
| Analyze logs, sign-ins or performance over weeks | Log Analytics (Azure Monitor) | Built for collected log and metric data |
| Create or update resources | Azure Resource Manager (portal, CLI, Bicep) | Resource Graph only reads |

My rule of thumb: if you are about to write a loop over subscriptions in PowerShell just to read properties, stop and write a Resource Graph query instead.

## How do you write an Azure Resource Graph query?

You write a short KQL query that starts with a table and pipes the data through operators. Resource Graph supports a subset of KQL, including `where`, `project`, `extend`, `summarize`, `order`, `join`, `union` and `mv-expand`.

The simplest useful query counts everything you can see:

```kusto
Resources
| summarize count()
```

Add a filter and the same shape counts only key vaults:

```kusto
Resources
| where type =~ 'microsoft.keyvault/vaults'
| summarize count()
```

`Resources` is the default table when a query names none, but Microsoft Learn recommends always naming the table. Other tables cover specific areas, for example `ResourceContainers` for subscriptions, resource groups and management groups, `PolicyResources` for policy data, `AuthorizationResources` for role assignments and `ResourceChanges` for change history. The query language overlaps with what you use in Log Analytics, so the learning carries over; see the [KQL entity page](https://www.m365.fm/entity/kql/).

You can run queries in Resource Graph Explorer in the Azure portal, with Azure CLI, with Azure PowerShell or through the REST API. Resource Graph Explorer adds a schema browser and lets you pin results as dynamic charts in the portal.

## What are the limits of Azure Resource Graph?

Azure Resource Graph has limits on result size, runtime, query structure and request rate. Most "missing data" reports are one of these.

| Limit | Value (Microsoft Learn) |
|---|---|
| Default records returned per query | 1,000 (`first` maximum is 1,000; page with `$skipToken`) |
| Query timeout | 30 seconds, aligned with Azure Resource Manager |
| CSV export from Resource Graph Explorer | 55,000 records, cannot be raised by support ticket |
| `join` / `union` operations | Three per query, counted together (SDK default; you can request an increase through Help + support) |
| `mv-expand` operations | Three per query; row limit default 128, max 2,000 |
| Management group scope | First 10,000 subscriptions in or under the group |
| Throttling example | 15 queries per 5-second window per user; subject to change |
| Change history | Last 14 days |

Two details catch people. First, a query with `limit`, `take` or `sample` doesn't return a `$skipToken`, so paging won't work with it. Second, throttling comes from two layers: Resource Graph's own per-user quota and Azure Resource Manager's limits, which Microsoft Learn calls hard limits that can't be increased. The error message tells you which layer pushed back: Resource Graph returns `RateLimiting`, while Resource Manager reports exceeded read requests for a subscription.

Permissions are simple: you need at least read access through Azure RBAC, and you see nothing you can't read. For how RBAC and policy split responsibilities, read [Azure Policy vs RBAC differences](https://www.m365.fm/community/u/mirko-p/blog/azure-policy-vs-rbac-differences/).

My recommendation: when a result looks too small, check in this order. Is it exactly 1,000 rows? Is the scope (directory picker) what you meant? Do you have read access to the missing subscription? Only then suspect the query.

## How does Azure Resource Graph help with governance and cost?

Azure Resource Graph turns governance checks into repeatable queries. Untagged resources, orphaned network objects and policy coverage are all one query away, and saved queries can be rerun every week.

Tag queries are where I see the fastest return, since tagging feeds cost reporting. Pair the results with [Azure Cost Management](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-cost-management/) to see which untagged resources actually cost money.

## Sources

- https://learn.microsoft.com/azure/governance/resource-graph/overview
- https://learn.microsoft.com/azure/governance/resource-graph/concepts/query-language
- https://learn.microsoft.com/azure/governance/resource-graph/concepts/work-with-data
- https://learn.microsoft.com/azure/governance/resource-graph/concepts/guidance-for-throttled-requests
