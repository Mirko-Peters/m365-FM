---
title: "Azure RBAC Explained: Roles, Scopes and Role Assignments"
summary: "Azure RBAC explained: how role assignments combine principal, role and scope, how inheritance adds up, which roles to start with, and the limits to know."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-rbac, azure-subscription, azure-management-group, least-privilege, privileged-identity-management, entra-id]
video: Y1dsVgHJhtE
video_title: "Azure RBAC Explained: The Ultimate Guide for Beginners"
video_date: 2026-11-24
keypoints:
  - "Azure RBAC is an authorization system built on Azure Resource Manager. It is free and included in every Azure subscription."
  - "Every role assignment has three parts: a security principal, a role definition and a scope. Access exists only while that assignment exists."
  - "Scopes are management group, subscription, resource group and resource. Access granted at a parent scope applies to everything below it."
  - "Azure RBAC is additive: your effective permissions are the sum of all your role assignments, including those received through nested groups."
  - "Owner, Contributor, Role Based Access Control Administrator, User Access Administrator and Reservations Administrator are privileged roles."
  - "Azure supports up to 5000 role assignments per subscription and 500 per management group. Both limits are fixed."
  - "Azure roles manage Azure resources. Microsoft Entra roles manage directory objects. A Global Administrator has no Azure resource access by default."
faq:
  - q: "Can I block one user from a resource that a group role gives them?"
    a: "Not with your own deny rule. Microsoft states that you can't directly create deny assignments, because Azure creates and manages them, for example through deployment stacks. Remove the user from the group or narrow the assignment instead, and use a separate group for the exception."
  - q: "Why can a Contributor on a storage account still read blobs in the portal?"
    a: "Contributor doesn't grant blob data access through Microsoft Entra ID. But the role includes the listKeys action, and the portal then uses the account key through Shared Key authorization. Microsoft recommends disabling Shared Key authorization on the storage account to close that path."
  - q: "Do eligible PIM assignments count toward the 5000 role assignment limit?"
    a: "No. Microsoft states that eligible role assignments and role assignments scheduled in the future do not count toward the subscription limit. Making assignments eligible through Privileged Identity Management is one of the documented ways to reduce the count, and it requires Microsoft Entra ID P2."
  - q: "Who can create custom Azure roles?"
    a: "Anyone who holds Microsoft.Authorization/roleDefinitions/write on all assignable scopes of the role, for example Owners and User Access Administrators of those scopes. The AssignableScopes property also controls who can view, update or delete the custom role."
  - q: "Do classic Co-Administrator roles still work in Azure?"
    a: "No. Microsoft retired the classic administrator roles on August 31, 2024, and states that they are fully retired as of May 2026. Access to Azure resources is now managed only through Azure RBAC role assignments."
---

Azure RBAC (Azure role-based access control) is the authorization system that decides what a signed-in user, group or app may do with Azure resources. It is built on Azure Resource Manager, costs nothing extra, and works through role assignments: a principal gets a role at a scope. Nothing is accessible until someone creates such an assignment.

Most access problems in Azure come down to two questions: at which scope does an assignment sit, and how do several assignments add up? This guide answers both and adds the rules I apply when I review a subscription.

## What is Azure RBAC and how does it decide access?

Azure RBAC is the layer Azure Resource Manager checks on every management request, after authentication has already proved who you are. Microsoft describes it as "an authorization system built on Azure Resource Manager that provides fine-grained access management to Azure resources", and it is free and included in your Azure subscription.

On each request, Azure Resource Manager collects all role assignments and deny assignments that apply to the resource. If a deny assignment applies, access is blocked. Otherwise it checks whether any of your roles contains the requested action at that scope, evaluates conditions if there are any, and then allows or denies. In the portal, you manage role assignments on the **Access control (IAM)** page at every level of the hierarchy.

## What are the three parts of an Azure role assignment?

A role assignment is made of a security principal, a role definition and a scope. Only the combination has meaning.

- **Security principal:** the identity receiving access. Microsoft lists four types: user, group, service principal and managed identity. A service principal is the identity an application signs in with. A [managed identity](https://www.m365.fm/entity/managed-identity/) is one where Azure handles the credential, so no secret sits in a config file.
- **Role definition:** a list of allowed operations. `Actions` and `NotActions` cover management of resources, `DataActions` and `NotDataActions` cover access to data inside them.
- **Scope:** the set of resources the role applies to.

The same role name produces very different outcomes depending on scope. Contributor on one resource group lets someone manage that group. Contributor on the subscription lets the same person manage every resource in it.

## How do scopes and inheritance work in Azure RBAC?

Azure RBAC has four scope levels in a parent-child relationship: management group, subscription, resource group and resource. A role assigned at a parent scope applies to every child scope below it. Access never flows upward.

| Scope | What it covers | Typical use |
|---|---|---|
| Management group | All subscriptions in that group | Central platform or security teams, read-only auditors |
| Subscription | All resource groups and resources in it | A small number of owners, billing and governance |
| Resource group | All resources in the group | Project or application teams |
| Resource | One storage account, VM or database | Narrow access for one person, app or managed identity |

Two rules surprise people. First, **Azure RBAC is additive**: your effective permissions are the sum of your role assignments. Someone with Reader on the subscription and Contributor on one resource group is a Contributor in that resource group, and adding another small role never takes rights away. Second, **group assignments are transitive**: if you are in a group that is a member of another group with a role assignment, you get those permissions.

Microsoft states that you can't directly create your own deny assignments. Azure creates and manages them. To take access away, remove the assignment that grants it.

## Which Azure built-in roles should beginners know?

Start with Owner, Contributor and Reader, plus the two access-management roles. Microsoft's built-in roles reference is grouped by category, so search by service when you need a job function role.

| Role | Manage resources | Assign roles | Privileged |
|---|---|---|---|
| Owner | Full access | Yes | Yes |
| Contributor | Full access | No | Yes |
| Reader | View only | No | No |
| User Access Administrator | No | Yes, including Owner | Yes |
| Role Based Access Control Administrator | No | Yes, including Owner | Yes |

Microsoft's privileged list also includes Reservations Administrator. Job function roles are narrower: Virtual Machine Contributor manages VMs but not the virtual network or storage account they connect to, and Storage Blob Data Reader reads and lists containers and blobs.

Managing a resource and reading its data are separate. Owner, Contributor and Storage Account Contributor don't grant blob data access through Microsoft Entra ID. Microsoft adds a caveat: a role with `Microsoft.Storage/storageAccounts/listKeys/action` can read data through the account keys, which is why disabling Shared Key authorization matters.

My rule of thumb: Reader first, a job function role second, Contributor only for a resource group a team fully owns.

## What are the Azure RBAC best practices for least privilege?

Grant the smallest role at the smallest scope, assign it to groups, and keep privileged roles rare and temporary. Microsoft's best practices say to avoid broader roles at broader scopes "even if it initially seems more convenient".

- Keep a maximum of **3 subscription owners**. Defender for Cloud can monitor this recommendation.
- Prefer a job function role over a privileged administrator role. If you need a privileged one, use a resource group or resource scope.
- Assign roles to **groups, not users**. This keeps assignments explainable, and each group assignment counts against the limit only once.
- Use [Privileged Identity Management](https://www.m365.fm/entity/privileged-identity-management/) for just-in-time, time-bound access to privileged roles.
- In scripts, assign roles by **role ID** instead of name. Preview roles are renamed when they release, but the ID stays.
- In custom roles, list `Actions` and `DataActions` explicitly instead of a wildcard, so future permissions aren't granted silently.

## What are the Azure RBAC limits?

Limits matter once teams grow. Azure supports 5000 role assignments per subscription and 500 per management group, both fixed. A tenant can hold up to 5000 custom roles, and a custom role with `DataActions` can't be assigned at management group scope. The first solution Microsoft lists for a full subscription is replacing assignments to individual principals with group assignments.

## Are Azure roles the same as Microsoft Entra roles?

No. Azure roles control management of Azure resources at management group, subscription, resource group or resource scope. Microsoft Entra roles control directory resources such as users, licenses and domains, at tenant, administrative unit or single-object scope.

A Global Administrator has no access to Azure resources by default. They can switch on **Access management for Azure resources**, which grants User Access Administrator on all subscriptions in the tenant. That is useful to regain access, and worth auditing. The Entra side is covered in [Microsoft Entra built-in roles and PIM explained](https://www.m365.fm/community/u/mirko-p/blog/entra-built-in-roles-and-pim-explained/).

The classic roles Account Administrator, Service Administrator and Co-Administrator no longer play a role. Microsoft states they are fully retired as of May 2026, so every Azure access decision now runs through Azure RBAC.

My recommendation: export the role assignments of each subscription once a quarter and check that you can explain every one. If you can't, remove it.

## Sources

- https://learn.microsoft.com/en-us/azure/role-based-access-control/overview
- https://learn.microsoft.com/en-us/azure/role-based-access-control/best-practices
- https://learn.microsoft.com/en-us/azure/role-based-access-control/rbac-and-directory-admin-roles
- https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles
- https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles
- https://learn.microsoft.com/en-us/azure/role-based-access-control/deny-assignments
- https://learn.microsoft.com/en-us/azure/role-based-access-control/troubleshoot-limits
- https://learn.microsoft.com/en-us/azure/storage/blobs/authorize-access-azure-active-directory
- https://learn.microsoft.com/en-us/entra/id-governance/privileged-identity-management/pim-configure
