---
title: "What Is Azure Lighthouse? How It Works, Security and Limits"
summary: "Azure Lighthouse lets a managing tenant run another tenant's Azure resources without guest accounts. How delegation works, who controls it and its limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-lighthouse, azure-resource-manager, azure-rbac, privileged-identity-management, microsoft-365-lighthouse]
video: tFvR23Z8Bi4
video_title: "Azure Lighthouse Simply Explained"
video_date: 2026-11-30
keypoints:
  - "Azure Lighthouse lets users in a managing tenant work on delegated subscriptions or resource groups in a customer tenant without accounts in that tenant."
  - "Access rests on two resources in the customer tenant: a registration definition and a registration assignment. Resource Manager checks both on every request."
  - "Authorizations use Azure built-in roles only. Owner, roles with DataActions, custom roles and classic administrator roles aren't supported."
  - "Lighthouse covers Azure Resource Manager requests, not data-plane requests such as Key Vault secrets or storage data."
  - "Resource locks on a delegated scope don't stop users in the managing tenant, and customer Conditional Access policies don't apply to them."
  - "Microsoft states there's no extra cost for using Azure Lighthouse to manage Azure resources."
faq:
  - q: "Is Azure Lighthouse the same as Microsoft 365 Lighthouse?"
    a: "No. Azure Lighthouse delegates Azure subscriptions and resource groups to another tenant. Microsoft 365 Lighthouse is a separate portal that helps managed service providers secure and manage Microsoft 365 customer tenants at scale. An MSP can use both, but they are configured independently."
  - q: "Can the customer see what the service provider changed?"
    a: "Yes. Microsoft Learn states that activity from users in the managing tenant is tracked in the activity log stored in the customer's tenant, so the customer sees what changed and who changed it. Activations of eligible roles also show up in the activity log of the delegated subscription."
  - q: "Why don't I see Lighthouse role assignments under Access control (IAM)?"
    a: "For users in the managed tenant, Access control (IAM) and commands such as az role assignment list don't show assignments made through Azure Lighthouse. They are visible only in the Delegations section of Azure Lighthouse in the portal or through the Azure Lighthouse API."
  - q: "Can a provider remove its own access when a contract ends?"
    a: "Only if the delegation includes an authorization with the Managed Services Registration Assignment Delete Role. Without that role, only a user in the customer's tenant can remove access to the delegated resources."
  - q: "Can I onboard a whole management group?"
    a: "Not in one deployment. Microsoft Learn describes a policy-based approach that onboards each subscription in a management group. You then work on the subscriptions individually, not on the management group resource itself."
---

Azure Lighthouse is a free Azure service that lets one tenant manage another tenant's Azure subscriptions and resource groups from its own portal, without guest accounts in the customer's directory. The customer delegates a scope to named groups with built-in roles, can audit every action in its activity log and can remove access at any time.

The typical users are managed service providers (MSPs), enterprises that keep several tenants after an acquisition, and software vendors that operate resources inside customer subscriptions. This article explains the mechanics, the security model and the limits that decide whether Lighthouse fits your case.

## What is Azure Lighthouse used for?

Azure Lighthouse is used for multitenant management: running many customers' or subsidiaries' Azure resources from one managing tenant. Microsoft describes it as enabling "multitenant management with scalability, higher automation, and enhanced governance across resources."

Without Lighthouse, a provider typically needs accounts in each customer tenant. Lighthouse replaces that with **Azure delegated resource management**: the customer's subscriptions and resource groups appear on the provider's **My customers** page, and the provider's existing tools, APIs and automation work against them. Nothing is copied or moved. Lighthouse creates a logical projection of the resources, which stay in the customer tenant.

Three facts from Microsoft Learn define the scope:

- There's no extra cost for using Azure Lighthouse to manage Azure resources, and any Azure customer or partner can use it.
- It is a nonregional service, so delegated resources can sit in different regions.
- Access goes in only one direction, from the managing tenant to the managed tenant.

For enterprises, Microsoft still recommends one tenant where possible. Lighthouse fits when tenants must stay separate, for example independent subsidiaries, legal requirements or an acquisition without a consolidation plan yet.

## How does Azure Lighthouse delegation work?

Delegation creates two resources in the customer tenant, and Azure Resource Manager checks both on every request from the managing tenant.

- **Registration definition:** holds the managing tenant ID and the authorizations. It is created at subscription level.
- **Registration assignment:** ties that definition to a scope, either a subscription or a resource group.
- **Authorization:** one principal from the managing tenant (user, group or service principal) paired with one Azure built-in role.

When a provider user sends a request, Resource Manager confirms that the definition and the assignment are present in the customer tenant and then authorizes the request according to them. If either is missing, there is no access.

Onboarding works in two ways: an ARM template deployed in the customer subscription, or a managed service offer in Microsoft Marketplace (public or private). The deployment must be run by a customer account that can write, delete and read role assignments on the subscription, such as Owner. Each subscription needs its own deployment; several resource groups in the same subscription can be onboarded in one. Microsoft notes it can take up to 15 minutes after deployment before changes appear in the portal. The step-by-step procedure is in Microsoft Learn's onboarding guide listed in the sources.

| Question | ARM template | Marketplace managed service offer |
|---|---|---|
| Best for | Known customers, enterprise tenants | Selling the same service to many customers |
| Who deploys | Customer account with role assignment permissions | Customer accepts the offer in the portal |
| Different roles per customer | Yes, one template per customer | Only with a separate private plan per customer |
| Microsoft guidance for enterprises | Usually faster and more direct | Use private plans |

## Who controls access in Azure Lighthouse?

The customer controls access: it chooses the scope, sees the roles in the definition, audits actions and can delete the delegation whenever it wants.

Role rules from Microsoft Learn:

- Only Azure built-in roles. Custom roles and classic subscription administrator roles aren't supported.
- **Owner** isn't supported, and neither are roles with **DataActions** or roles that include restricted actions such as writing role assignments or locks.
- **User Access Administrator** is allowed only to assign roles to managed identities in the customer tenant.

One caveat: some supported roles can still reach data through access keys. Microsoft's example is Virtual Machine Contributor, which includes the action to list storage account keys.

The managing side should assign roles to Microsoft Entra security groups rather than individual users, so staff changes don't require a new delegation. See [Microsoft Entra built-in roles and PIM explained](https://www.m365.fm/community/u/mirko-p/blog/entra-built-in-roles-and-pim-explained/) and, for the automation identity, [service principals in Entra ID](https://www.m365.fm/community/u/mirko-p/blog/service-principals-in-entra-id-best-practices-and-pitfalls/).

**Eligible authorizations** add just-in-time access. A user activates a role for a preset window between 30 minutes and 8 hours. This uses [Privileged Identity Management](https://www.m365.fm/entity/privileged-identity-management/), so the managing tenant needs a Microsoft Entra ID Governance license that supports PIM. Eligible authorizations don't work with service principals, and each eligible principal also needs a permanent role such as Reader.

My recommendation: give support staff Reader permanently, make Contributor eligible, and always include the Managed Services Registration Assignment Delete Role so the provider can clean up its own access when a contract ends.

## What are the limits of Azure Lighthouse?

The main limit is that Azure Lighthouse handles management requests through Azure Resource Manager, not data access inside resources.

| Limit | What it means in practice |
|---|---|
| No data-plane access | Key Vault secrets or blob data aren't reachable through the delegation |
| Resource locks don't apply to provider users | A delete lock is no barrier for the managing tenant |
| Customer Conditional Access doesn't apply | Only the managing tenant's policies govern provider sign-ins |
| Assignments hidden from IAM | Check the Delegations section of Azure Lighthouse instead |
| No national cloud bridging | No delegation between a national cloud and public Azure, or between two national clouds |
| Azure Databricks | Provider users can't launch workspaces on a delegated subscription |

The Conditional Access gap matters most. Microsoft strongly recommends multifactor authentication in both the managing and the customer tenant. As a customer, ask your provider to show its Conditional Access setup before you sign.

My rule of thumb: treat any principal with Contributor through Lighthouse like a privileged admin in your own tenant, because locks and your sign-in policies won't stop it.

## Azure Lighthouse vs. Microsoft 365 Lighthouse: what's the difference?

The names overlap, the products don't. [Azure Lighthouse](https://www.m365.fm/entity/azure-lighthouse/) delegates Azure resources through Resource Manager. [Microsoft 365 Lighthouse](https://www.m365.fm/entity/microsoft-365-lighthouse/) is a separate portal that helps managed service providers secure and manage Microsoft 365 customer tenants from one place. An MSP that runs both Azure and Microsoft 365 for clients sets up each one on its own.

## Sources

- https://learn.microsoft.com/en-us/azure/lighthouse/overview
- https://learn.microsoft.com/en-us/azure/lighthouse/concepts/architecture
- https://learn.microsoft.com/en-us/azure/lighthouse/concepts/tenants-users-roles
- https://learn.microsoft.com/en-us/azure/lighthouse/concepts/cross-tenant-management-experience
- https://learn.microsoft.com/en-us/azure/lighthouse/concepts/recommended-security-practices
- https://learn.microsoft.com/en-us/azure/lighthouse/concepts/enterprise
- https://learn.microsoft.com/en-us/azure/lighthouse/how-to/create-eligible-authorizations
- https://learn.microsoft.com/en-us/azure/lighthouse/how-to/onboard-customer
- https://learn.microsoft.com/en-us/microsoft-365/lighthouse/m365-lighthouse-overview
