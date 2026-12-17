---
title: "What Is Azure Resource Manager? How ARM Works in Azure"
summary: "Azure Resource Manager (ARM) is the deployment and management service for Azure. See how it handles requests, scopes, locks, policy and templates."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [azure-resource-manager, azure-resource-group, azure-rbac, azure-policy, azure-resource-locks, arm-template]
video: KPykErejZEE
video_title: "Azure Resource Manager (ARM) Explained: How It Works"
video_date: 2026-12-11
keypoints:
  - "Azure Resource Manager is the deployment and management service for Azure that creates, updates and deletes resources in an Azure account."
  - "Every management request from the portal, Azure CLI, PowerShell, REST APIs or SDKs goes to Resource Manager, which authenticates and authorizes it before forwarding it to the Azure service."
  - "Azure has four management scopes: management groups, subscriptions, resource groups and resources. Lower levels inherit settings from higher levels."
  - "Each Azure resource can exist in only one resource group, and deleting a resource group deletes all resources in it."
  - "Management locks override user permissions, but they only apply to control plane operations, not to data plane operations."
  - "Resource Manager applies features such as Azure RBAC, Azure Policy, management locks and activity logs to control plane requests sent to management.azure.com."
faq:
  - q: "Is Azure Resource Manager the same as an ARM template?"
    a: "No. Azure Resource Manager is the service that receives and processes every management request in Azure. An ARM template is a JSON file that declares resources and is handed to that service. Bicep files are a second declarative format that Resource Manager accepts."
  - q: "Do I need to install or enable Azure Resource Manager?"
    a: "No. Resource Manager is built into Azure, and every portal click, CLI command and SDK call already goes through it. What you configure are the features it enforces: role assignments, policy assignments, locks and tags."
  - q: "Does a resource group's region matter if my resources are elsewhere?"
    a: "Yes, for management operations. The resource group stores metadata about its resources, and its location decides where that metadata is stored. Microsoft recommends keeping resources and their resource group in the same region to reduce the impact of regional outages."
  - q: "Can Azure Resource Manager roll back a failed deployment automatically?"
    a: "Only if you ask for it. Rollback on error, for example with the Azure CLI flag --rollback-on-error, redeploys the last successful deployment or a named one. It runs in complete mode, only works for resource group deployments and does not revert data changes."
  - q: "What happens when two people change the same resource at once?"
    a: "Resource Manager detects the conflict, lets only one operation complete and blocks the others with an error. Microsoft's example shows the second request returning a 409 error. Retry the blocked operation after the first one finishes."
---

Azure Resource Manager (ARM) is the deployment and management service for Azure. Every request to create, update or delete a resource, from the portal, Azure CLI, PowerShell, REST APIs or an SDK, goes to Resource Manager first. ARM authenticates and authorizes the request, enforces governance features such as Azure Policy and locks, and forwards it to the Azure service that does the work.

## What does Azure Resource Manager do?

Because every tool talks to the same API, the portal and a script produce the same result for the same request. Microsoft Learn states that all capabilities available in the Azure portal are also available through PowerShell, Azure CLI, REST APIs and client SDKs.

Resource Manager does not build a virtual machine itself. It hands the request to a **resource provider**, the service that supplies a resource type. `Microsoft.Compute` supplies virtual machines, and `Microsoft.Storage` supplies storage accounts.

Key terms:

- **Resource:** a manageable item in Azure, such as a VM, storage account or virtual network. Resource groups, subscriptions, management groups and tags are resources too.
- **Resource group:** a container for related resources of one solution.
- **Extension resource:** a resource that adds to another resource's capabilities. A role assignment is an example.
- **Declarative syntax:** you state what you want to exist, not the commands to create it. ARM templates and Bicep files use it.

## Why use Azure Resource Manager?

The main benefit of Azure Resource Manager is that you manage a whole solution as one unit, not resource by resource. Microsoft Learn lists these benefits:

- Manage infrastructure through declarative templates rather than scripts.
- Deploy, manage and monitor all resources of a solution as a group.
- Redeploy throughout the lifecycle with resources in a consistent state.
- Define dependencies between resources so they deploy in the correct order.
- Apply access control to all services, because Azure RBAC is built into the platform.
- Apply tags to organize resources and view costs for all resources that share a tag.

## How does Azure Resource Manager process a request?

Resource Manager checks who you are, what you may do and whether the result is allowed before any resource changes. Microsoft Learn does not document a fixed order for the policy and lock checks, so treat them as gates that all must pass:

- **Authentication:** the caller sends a Microsoft Entra ID token with the request.
- **Authorization:** [Azure RBAC](https://www.m365.fm/community/u/mirko-p/blog/azure-rbac-explained-roles-scopes-assignments/) decides whether the caller's role allows the action at that scope.
- **Governance:** Azure Policy and management locks can still block the change, even for a caller with the right role.
- **Forwarding:** ARM sends the operation to the resource provider, and the operation shows up in the activity log.

### What is the difference between control plane and data plane?

The control plane manages resources, and the data plane uses them. Control plane requests go to `https://management.azure.com`. Data plane requests go to the resource's own endpoint, such as `https://myaccount.blob.core.windows.net`.

Microsoft states that a lock preventing deletion of a database does not prevent users from deleting data through queries. The upside: during a control plane outage, you can still reach the data plane of your resources.

| Operation | Plane | Goes through ARM? | Locks apply? |
|---|---|---|---|
| Create a VM or storage account | Control | Yes | Yes |
| Change a VM size or delete a resource group | Control | Yes | Yes |
| Connect to a VM over RDP | Data | No | No |
| Read or write blobs in a storage account | Data | No | No |
| Query data in Azure Cosmos DB | Data | No | No |

My rule of thumb: if the protection you need is about the data inside a resource, ARM features alone don't cover it. Use the service's own data protection, such as soft delete or backup.

## What are Azure Resource Manager scopes?

Azure has four management scopes: management groups, subscriptions, resource groups and resources. You can apply role assignments, policies and locks at any scope, and lower levels inherit them.

A policy assigned to a subscription applies to every resource group and resource in it. Templates can be deployed to tenants, management groups, subscriptions or resource groups.

One exception that catches people out: tags. You can tag a resource group, but the resources inside it don't inherit those tags. Use Azure Policy if you need tags passed down.

## What are the rules for resource groups in Azure Resource Manager?

A resource group holds resources that share the same lifecycle. Microsoft Learn sets these rules:

- Each resource can exist in only one resource group.
- You can move a resource from one resource group to another.
- Deleting a resource group deletes all resources in it.
- Resources can sit in a different region than their group, but Microsoft recommends the same location.
- You can deploy up to 800 instances of a resource type per resource group, with some types exempt.

My recommendation: group by application and lifecycle, not by resource type. One group per workload and environment, such as the web app, its database and its storage for production, gives you one place for access, cost views and cleanup.

## How do locks, policy and RBAC work together?

RBAC decides who may act, Azure Policy decides whether the resulting state is allowed, and locks block changes for everyone. They complement each other, and a request must pass all three.

| Feature | Question it answers | Applies to |
|---|---|---|
| Azure RBAC | Is this person allowed to do this action? | Specific users, groups, identities |
| Azure Policy | Is the resulting resource compliant? | Every request at the scope, whoever sends it |
| Management lock | May anyone delete or change this? | All users and roles |

Azure Policy evaluates a resource when it is created or updated, when an assignment is new or changes, and in a standard compliance cycle every 24 hours. A Modify effect can add a required tag with a default value. For more on the split, see [Azure Policy vs RBAC](https://www.m365.fm/community/u/mirko-p/blog/azure-policy-vs-rbac-differences/).

Locks come in two levels: **CanNotDelete** (Delete in the portal) and **ReadOnly**. Microsoft Learn says the lock overrides any user permissions. A ReadOnly lock has side effects: on a resource group with a VM, it stops all users from starting or restarting the VM, and on a storage account it prevents listing the account keys. My recommendation: use CanNotDelete on production resource groups, and use ReadOnly only after testing what it breaks.

## How do ARM templates and Bicep fit in?

ARM templates and Bicep files are declarative files that you hand to Resource Manager. An [ARM template](https://www.m365.fm/community/u/mirko-p/blog/what-is-an-arm-template/) is a JSON file that defines resources to deploy. [Azure Bicep](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-bicep/) is the simpler language for the same deployments.

Templates go through the same RBAC, policy and lock checks as a portal click. A failed deployment does not undo itself by default. Rollback on error must be requested, and it runs in complete mode, which deletes resources not in the earlier deployment.

## Sources

- [What is Azure Resource Manager? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview)
- [Azure control plane and data plane (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/control-plane-and-data-plane)
- [Lock your resources to protect your infrastructure (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources)
- [Rollback on error to successful deployment (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/rollback-on-error)
- [What is Azure Policy? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
