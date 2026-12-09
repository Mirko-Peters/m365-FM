---
title: "Azure Policy vs RBAC: Key Differences and When to Use Each"
summary: "Azure Policy vs RBAC: RBAC controls who can perform an action on Azure resources, Azure Policy controls which resource configurations are allowed. Use both."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [azure-policy, azure-rbac, azure-resource-manager, azure-management-group, azure-policy-initiative, least-privilege]
video: LwJ2fQGjU20
video_title: "Azure Policy vs RBAC: Understanding the Key Differences"
video_date: 2026-10-21
keypoints:
  - "Azure RBAC manages user actions at a scope. Azure Policy checks resource properties against business rules, regardless of who made the change."
  - "Even if a user has permission to perform an action, Azure Policy still blocks a create or update that would result in a non-compliant resource."
  - "An Azure role assignment has three parts: a security principal, a role definition and a scope. Azure RBAC is additive."
  - "Both services follow the same scope hierarchy of management group, subscription, resource group and resource. Assignments at a parent scope apply to child scopes."
  - "Azure Policy also evaluates existing resources in a standard compliance cycle once every 24 hours and reports non-compliant ones."
  - "Managing Azure Policy is itself controlled by RBAC: Resource Policy Contributor covers most policy operations; Contributor can't create or update assignments."
faq:
  - q: "Can Azure Policy restrict what a specific user is allowed to do?"
    a: "Not as its main job. Microsoft Learn says that if control of an action depends on user information, Azure RBAC is the correct tool. Azure Policy looks at the resulting resource state, so it applies the same rule to every user and service principal."
  - q: "Does an Owner bypass Azure Policy?"
    a: "No. Owner gives full rights to perform actions, but a create or update that would produce a non-compliant resource is still blocked by a deny policy. To allow a justified exception, create a policy exemption instead of raising someone's role."
  - q: "Can I create my own deny assignments in Azure RBAC instead of using Azure Policy?"
    a: "Generally not. Microsoft Learn states that you can't directly create your own deny assignments; Azure creates and manages them, for example through deployment stacks with deny settings. Customer-managed deny assignments are in private preview. For a rule like no public storage access, use an Azure Policy deny effect."
  - q: "Who should be allowed to create Azure Policy exemptions?"
    a: "As few people as possible. Creating an exemption needs Microsoft.Authorization/policyExemptions/write on the target and the exempt action on the policy assignment. Resource Policy Contributor and Security Admin have write access to exemptions, so treat those roles as privileged."
  - q: "Why does my DeployIfNotExists policy fail to fix resources even though I am Owner?"
    a: "The remediation runs as the managed identity of the policy assignment, not as you. That identity needs a role with enough permissions to create or update the target resources, and granting it requires User Access Administrator or Owner rights at that scope."
---

Azure Policy vs RBAC comes down to one question each: Azure RBAC decides **who** may perform an action on Azure resources, and Azure Policy decides **what** the resulting resources may look like. RBAC grants a user the right to create a storage account. Policy makes sure that storage account follows your rules. You need both, because neither does the other's job.

Mixing them up causes two typical problems in practice: teams take roles away to stop risky configurations, which blocks legitimate work, or they assume strict policies replace least privilege and leave too many Owners.

## What is the difference between Azure Policy and RBAC?

Azure RBAC manages user actions at a scope. Azure Policy evaluates resource properties against business rules, without concern for who made the change or who has permission to make it.

Microsoft Learn puts it plainly: "Even if an individual has access to perform an action, if the result is a non-compliant resource, Azure Policy still blocks the create or update." That is why the two work as layers, not as alternatives.

| Question | Azure RBAC | Azure Policy |
|---|---|---|
| Controls | Who can perform which action | Which resource configurations are allowed |
| Looks at | Security principal, role, scope | Resource properties in Resource Manager |
| Building block | Role assignment (principal + role definition + scope) | Policy or initiative assignment (definition + parameters + scope) |
| Default result | No role assignment means no access | No policy means any configuration is allowed |
| Typical outcome | Access granted or not allowed | Deny, audit, modify, deployIfNotExists and other effects |
| Existing resources | Not re-checked for configuration | Evaluated again, flagged as non-compliant |
| Exceptions | Remove or narrow the role assignment | Exclusion on the assignment or a policy exemption |
| Example | A developer gets Contributor on a resource group | Storage accounts in that group must use HTTPS only |

My rule of thumb: if the sentence starts with "only these people", it is RBAC. If it starts with "every resource must", it is Azure Policy.

## How does Azure RBAC control access?

Azure RBAC is an authorization system built on Azure Resource Manager. Access exists only through a role assignment, which has three parts: a security principal, a role definition and a scope.

The security principal is a user, group, service principal or managed identity. The role definition is a collection of permissions, and the scope is the set of resources the access applies to. Azure RBAC is additive, so your effective permissions are the sum of all your role assignments. Roles can also include data actions, for example reading blobs inside a storage account. Using Azure RBAC is free and included in your Azure subscription.

For background on roles, scopes and inheritance, see the [Azure RBAC entity page](https://www.m365.fm/entity/azure-rbac/). If you confuse Azure roles with directory roles, the guide on [Entra built-in roles and PIM](https://www.m365.fm/community/u/mirko-p/blog/entra-built-in-roles-and-pim-explained/) covers the other side.

## How does Azure Policy enforce rules?

Azure Policy compares resource properties with rules in a policy definition and applies an effect when a rule matches. A definition contains conditions, an effect and optional parameters, so one definition such as allowed locations can be reused with different values.

Supported effects include audit, auditIfNotExists, deny, denyAction, deployIfNotExists, modify, append, manual and disabled. The order matters: disabled is checked first, then append and modify, then deny, then audit. Because append and modify run before deny, a change they make, such as an added tag, might prevent a deny or audit from triggering.

Azure Policy evaluates when a resource is created or updated in an assigned scope, when an assignment is new or changed, and in a standard compliance cycle once every 24 hours. That last point is something RBAC never does: Policy finds configuration drift on resources that already exist. More detail is on the [Azure Policy entity page](https://www.m365.fm/entity/azure-policy/).

## Do Azure Policy and RBAC use the same scopes?

Yes. Both follow the same hierarchy of management group, subscription, resource group and resource. Azure RBAC roles can be assigned at any of these four levels, and an Azure Policy assignment covers all child resource containers and child resources below its scope. With notScopes you can exclude parts of that hierarchy.

One detail differs. You can assign a policy at management group level, but only resources at subscription or resource group level are evaluated. In practice that means you assign broad rules such as allowed locations at a management group, and they reach every subscription below.

## Which roles do you need to manage Azure Policy?

Managing Azure Policy is itself controlled by Azure RBAC. Resource Policy Contributor includes most Azure Policy operations, and Owner has full rights.

Contributor and Reader can read all policy objects. Contributor can trigger remediation but can't create or update definitions and assignments. User Access Administrator is needed to grant the managed identity of a deployIfNotExists or modify assignment the permissions it needs.

Exemptions need special care. Creating one requires Microsoft.Authorization/policyExemptions/write on the target and the exempt action on the assignment. Resource Policy Contributor and Security Admin have write access to exemptions.

My recommendation: keep Resource Policy Contributor and exemption rights in a small platform team, ideally with just-in-time activation. Whoever can write exemptions can switch off your guardrails for a resource.

## When should you use Azure Policy, RBAC or both?

Use RBAC to decide who acts, Policy to decide what is allowed, and both for every production subscription.

| Requirement | Use | Why |
|---|---|---|
| Only the network team may change virtual networks | RBAC | Depends on who the user is |
| All resources must stay in EU regions | Policy (deny) | Applies to every deployment path and user |
| Every resource needs a cost center tag | Policy (modify) | Adds the tag instead of blocking the deployment |
| Diagnostic settings on every storage account | Policy (deployIfNotExists) | Deploys the missing configuration |
| Auditors need read-only access | RBAC (Reader) | Read access, no configuration rule involved |
| A pilot project needs one region outside the EU | Policy exemption | Keeps the rule for everyone else, visible as Exempt |

A deny assignment in RBAC is not a replacement for a deny policy. Microsoft Learn states that you can't directly create your own deny assignments; Azure creates them, for example for deployment stacks.

## What are common mistakes when combining Policy and RBAC?

The most frequent mistake is starting with deny. Assign new rules with the audit effect first, check how many resources would be affected, then switch to deny. The [Azure Policy rollout for Azure Virtual Desktop](https://www.m365.fm/community/u/mirko-p/blog/azure-policy-governance-for-azure-virtual-desktop/) shows this staged approach with enforcement mode.

Other mistakes I see:

- **Forgetting the managed identity.** A remediation runs as the assignment's identity, not as the admin who started it.
- **Assuming Owner bypasses Policy.** It doesn't. A deny blocks Owner too, which surprises teams during deployments. The article on [Windows 365 VNet deployments blocked by Azure Policy](https://www.m365.fm/community/u/mirko-p/blog/windows-365-vnet-deployment-fails-azure-policy/) is a real example.
- **Using exemptions without an end date.** Set expiresOn on every waiver. When that date passes, the exemption stays for record-keeping but is no longer honored.

## Sources

- [What is Azure Policy? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
- [What is Azure role-based access control (Azure RBAC)? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/role-based-access-control/overview)
- [Azure Policy definitions effect basics (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-basics)
- [Azure Policy exemption structure (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/exemption-structure)
- [Understand Azure deny assignments (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/role-based-access-control/deny-assignments)
