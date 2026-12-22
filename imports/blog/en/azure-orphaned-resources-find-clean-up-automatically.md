---
title: "Azure orphaned resources: how to find and clean them up"
summary: "Azure orphaned resources keep costing money after a project ends. Find them with Resource Graph, tag them with Azure Policy and delete them by runbook."
status: approved
publish: true
author: mirko-p
date: 2026-12-23
render: v2
topics: [azure-resource-graph, azure-policy, azure-automation, azure-resource-tags, azure-resource-locks, cloud-cost-optimization]
video: iQPlx7QDJzQ
video_title: "Stop Paying for Nothing Build an Automated Azure Cleanup Engine"
video_date: 2026-12-05
keypoints:
  - "Orphaned Azure resources are resources that nothing uses anymore, such as managed disks without a VM or NAT gateways without a subnet."
  - "Static public IP addresses incur costs whether or not they are associated with a resource."
  - "Unattached network interfaces have no direct charge, but they can hold on to public IP addresses that do."
  - "Azure Resource Graph finds cleanup candidates across subscriptions, but its data is indexed with a short latency, so check each resource again before deleting it."
  - "A Delete lock on one resource blocks the deletion of its whole resource group; a partial deletion isn't possible."
  - "Azure Policy can add and require the tags a cleanup needs, and its denyAction effect can protect resources from deletion."
faq:
  - q: "Is there a ready-made report for orphaned resources in Azure?"
    a: "Yes. The Cost Optimization workbook (Preview) in the Azure Advisor workbooks gallery lists unattached disks, unattached public IPs and several idle network resources. For unattached disks, it has a Quick Fix column to remove a disk you don't need."
  - q: "Does deleting a VM also delete its disks, network interface and public IP?"
    a: "Not always. It depends on the delete option of each resource. When you create a VM in the portal, a new OS disk defaults to Delete with VM, while data disks, the public IP and the network interface are your choice. Anything kept stays in the subscription until you delete it."
  - q: "How can I see how long a disk has been unattached?"
    a: "Check the LastOwnershipUpdateTime property. For an unattached disk, it shows when the disk was detached. The property is blank for newly created disks until their state changes, so treat a blank value as unknown, not as old."
  - q: "What permissions do I need to find orphaned resources?"
    a: "You need at least read access to the resources you query. Resource Graph returns no results for resources you can't read, so an empty list can mean missing access instead of a clean environment. Deleting needs separate permissions."
  - q: "How often should an automated cleanup run?"
    a: "Azure Automation schedules can run as often as once an hour, but cleanup rarely needs that. My recommendation is a weekly run outside business hours. That gives owners a predictable window to react before anything is removed."
---

Azure orphaned resources are resources that nothing uses anymore but that still exist, such as a disk whose VM was deleted. To clean them up, find candidates with Azure Resource Graph, use tags to establish owner and expiry, and let a scheduled runbook report them first. Delete only what passes a second check.

## What are orphaned resources in Azure?

An orphaned resource has lost the parent or connection that gave it a purpose. The usual cause is a deleted VM: depending on their delete options, its disks, network interface and public IP can stay behind.

Not every orphan costs money:

| Resource | Orphaned when | Cost impact according to Microsoft | My cleanup risk rating |
|---|---|---|---|
| Managed disk | No VM manages it | Charged by disk type and size | Medium: it holds data |
| Static public IP | No IP configuration or NAT gateway | Charged whether associated or not | Medium: the address may be on an allowlist |
| NAT gateway | No subnet | Incurs charges | Low |
| Standard load balancer | No backend pool | Incurs costs while idle | Low to medium |
| Virtual network gateway | No connections | Hourly charge based on SKU | High: check VPN plans first |
| DDoS protection plan | No virtual network | Fixed monthly charge | Medium: ask the security team |
| Network interface | No VM or private endpoint | No direct charge, may hold a public IP | Low |

For cost reports and budgets, start with [Azure Cost Management](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-cost-management/).

## How do you find orphaned resources in Azure?

Use a ready-made workbook or your own queries:

- **Without a query:** open the Cost Optimization workbook (Preview) in the Azure Advisor workbooks gallery. It lists unattached disks, unattached public IPs, idle load balancers, idle application gateways and virtual network gateways without connections.
- **With a query:** run one query for each resource type in Resource Graph Explorer in the Azure portal. The runbook below uses this route.

[Azure Resource Graph](https://www.m365.fm/entity/azure-resource-graph/) is free and searches all subscriptions you can read.

### Unattached managed disks

This is Microsoft's FinOps query with a shorter column list. It skips disks in an active SAS transfer and Azure Site Recovery disks.

```kusto
resources
| where type =~ 'microsoft.compute/disks' and managedBy == ""
| extend diskState = tostring(properties.diskState)
| where diskState != 'ActiveSAS'
    and tags !contains 'ASR-ReplicaDisk'
    and tags !contains 'asrseeddisk'
| project id, name, resourceGroup, location, subscriptionId
| order by id asc
```

### Unassociated public IP addresses

Microsoft's full query also finds IPs attached to unused network interfaces.

```kusto
resources
| where type =~ 'Microsoft.Network/publicIPAddresses'
    and isempty(properties.ipConfiguration)
    and isempty(properties.natGateway)
    and properties.publicIPAllocationMethod =~ 'Static'
| project id, name, resourceGroup, location, subscriptionId
```

Microsoft's FinOps networking guide has similar queries for NAT gateways, load balancers, application gateways, virtual network gateways and network security groups.

A query result is a list of candidates, not a delete list: someone may have detached a disk on purpose.

## Which tags does an automated Azure cleanup need?

An automated cleanup needs tags that answer three questions: who owns the resource, when it should end and what should happen then. My recommendation is this small set:

- **owner:** a team mailbox or queue that someone reads
- **environment:** fixed values such as `dev`, `test` and `prod`
- **expiryDate:** one date format everywhere
- **cleanupAction:** `delete`, `notify` or `keep`
- **exceptionReason:** required when the action is `keep`

In my view, an expiry date is a better signal than age: an old disk can be a valid archive.

### How does Azure Policy help with cleanup?

Azure Policy keeps the tags in place; it doesn't delete the orphans for you. Roll it out in this order:

1. Tag resource groups first, because owner and end date are usually the same for everything inside.
2. Assign the built-in policy **Inherit a tag from the resource group if missing**. It covers new and updated resources; a remediation task fixes existing ones.
3. Assign **Require a tag on resource groups** once teams know the rules. It denies creating or updating a group without the tag.

To block expensive deployments, see [Azure Policy cost control](https://www.m365.fm/community/u/mirko-p/blog/azure-policy-cost-control/).

## How do you automate the cleanup of orphaned resources?

Use a scheduled Azure Automation runbook with a managed identity. Start with a report-only version.

1. In the Automation account, open **Identity** and turn on the system-assigned identity.
2. Give the identity the Reader role on the scope you want to scan.
3. Make sure the `Az.Accounts` and `Az.ResourceGraph` modules are available to the runbook.
4. Create a PowerShell runbook that signs in and runs your query. This one reports unattached disks:

```powershell
$null = Disable-AzContextAutosave -Scope Process
Connect-AzAccount -Identity | Out-Null

$query = @"
resources
| where type =~ 'microsoft.compute/disks' and managedBy == ""
| extend diskState = tostring(properties.diskState)
| where diskState != 'ActiveSAS'
    and tags !contains 'ASR-ReplicaDisk'
    and tags !contains 'asrseeddisk'
| project id, name, resourceGroup, subscriptionId
| order by id asc
"@

Search-AzGraph -Query $query -First 1000
```

5. Publish the runbook, create a recurring schedule under **Schedules** and link the two.

I assembled this report from Microsoft's documented commands; test it in a non-production subscription. `Search-AzGraph` can default to the subscriptions in the current context, so set `-Subscription` or `-ManagementGroup` explicitly. One call returns at most 1,000 records; use `-Skip` for more.

### When is it safe to switch on deletion?

Switch it on when several reports in a row contain no surprises. My rule of thumb: four weekly reports, one resource type, non-production only.

The delete step should then do the following for each candidate:

1. Read the resource again, because Resource Graph data is indexed with a short latency. For disks, confirm that `diskState` is `Unattached`.
2. Skip it if the owner or expiry tag is missing, or if the environment is `prod`.
3. Check for locks. If the resource has one, log it as protected.
4. Notify the owner and wait for a fixed period.
5. Delete it, then confirm that it is gone.

For disks, the delete cmdlet is `Remove-AzDisk`. Give the identity a custom role that can delete only that resource type. For disks you keep, see [how to reduce managed disk costs](https://www.m365.fm/community/u/mirko-p/blog/reduce-azure-managed-disk-costs/).

### Should you use Azure Automation or Logic Apps?

My recommendation: use an Azure Automation runbook for one or two resource types and Logic Apps when you need owner approval, email or Teams steps. A one-time cleanup needs neither.

## Why can't you delete an orphaned Azure resource?

If Azure refuses to delete an orphaned resource, check for a lock, a policy or a remaining dependency. A retry alone won't fix any of them.

- **Locks:** A Delete or Read-only lock stops the deletion even if the identity has the right role. One resource with a Delete lock also blocks the deletion of its entire resource group.
- **Policy:** A `denyAction` policy returns 403 (Forbidden) for delete requests. Exclude those resources.
- **Dependencies:** A resource that is still in use has to be released first. For example, you can't delete a public IP address while it is associated with an IP configuration or network interface.

Don't give the cleanup identity the right to remove locks.

## Sources

- [FinOps best practices for Storage (Microsoft Learn)](https://learn.microsoft.com/en-us/cloud-computing/finops/best-practices/storage)
- [FinOps best practices for Networking (Microsoft Learn)](https://learn.microsoft.com/en-us/cloud-computing/finops/best-practices/networking)
- [Cost Optimization workbook in Azure Advisor (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/advisor/advisor-workbook-cost-optimization)
- [Find and delete unattached Azure disks (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/virtual-machines/windows/find-unattached-disks)
- [Disk properties in the Compute REST API (Microsoft Learn)](https://learn.microsoft.com/en-us/rest/api/compute/disks/get)
- [Delete a VM and attached resources (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/virtual-machines/delete)
- [Azure Resource Graph overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/governance/resource-graph/overview)
- [Work with large Resource Graph data sets (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/governance/resource-graph/concepts/work-with-data)
- [Run a Resource Graph query with Azure PowerShell (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/governance/resource-graph/first-query-powershell)
- [Built-in policies for tags (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-policies)
- [Azure Policy denyAction effect (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-deny-action)
- [Lock Azure resources (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources)
- [Manage public IP addresses (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/virtual-network-public-ip-address)
- [Enable a managed identity for Azure Automation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/automation/enable-managed-identity-for-automation)
- [PowerShell runbook with a managed identity (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/automation/learn/powershell-runbook-managed-identity)
- [Manage runbooks in Azure Automation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/automation/manage-runbooks)
- [Schedules in Azure Automation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/automation/shared-resources/schedules)
