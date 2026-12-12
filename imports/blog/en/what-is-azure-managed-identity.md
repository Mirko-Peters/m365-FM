---
title: "What Is an Azure Managed Identity? How It Works and Its Limits"
summary: "An Azure managed identity lets a resource sign in to other services without a stored secret. How tokens and roles work, both types, and the limits to know."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [managed-identity, entra-id, azure-rbac, azure-key-vault, service-principal]
video: yZdqL1di4_k
video_title: "Azure Managed Identities: Stop Leaking Secrets in Your Code"
video_date: 2026-12-04
keypoints:
  - "An Azure managed identity is an identity in Microsoft Entra ID that an Azure resource uses to get tokens without any stored password, key or certificate."
  - "Microsoft manages the credential behind a managed identity: it's certificate-based, expires after 90 days and is rolled after 45 days."
  - "Managed identities can be used at no extra cost and work with any resource that supports Microsoft Entra authentication, including your own applications."
  - "A token only proves who the app is. The identity still needs a role assignment, such as Key Vault Secrets User, before it can read data."
  - "Managed identity tokens are cached for around 24 hours, so permission changes can take several hours to apply."
  - "Managed identities don't support cross-directory scenarios and must be re-created if a subscription moves to another tenant."
faq:
  - q: "Does a managed identity cost anything?"
    a: "No. Microsoft Learn states that managed identities can be used at no extra cost. You still pay for the Azure resources that use them, and each identity counts toward the object quota of your Microsoft Entra tenant."
  - q: "Can I see or export the credential of a managed identity?"
    a: "No. Microsoft states that credentials of managed identities aren't even accessible to you. The platform holds a certificate-based credential, rotates it on its own and only hands your code short-lived access tokens."
  - q: "Can a managed identity access resources in another tenant?"
    a: "Not directly. Managed identities don't currently support cross-directory scenarios. If you move a subscription to another directory, you have to re-create the identities and grant the Azure role assignments again."
  - q: "What happens to role assignments when a managed identity is deleted?"
    a: "They stay. Role assignments aren't deleted automatically with the identity and show up as Identity not found in the Azure portal. Remove them by hand so you don't run into the role assignment limit per subscription."
  - q: "Can I give a managed identity Microsoft Graph permissions?"
    a: "Yes, but not through the API permissions page of an app registration. A managed identity has no application object, so Microsoft Graph permissions are granted directly to its service principal."
---

An Azure managed identity is an identity in Microsoft Entra ID that Azure manages for a resource, such as a virtual machine, web app or function, so that the resource can sign in to other services without a stored secret. Your code asks a local endpoint for a token, Azure handles the credential, and access is controlled with role assignments.

Below you'll find how the token flow works, the two identity types, which services support them and the limits that often catch teams off guard. Sources are linked at the end.

## What is a managed identity in Azure?

A managed identity is a special type of service principal in Microsoft Entra ID that belongs to an Azure resource. Microsoft describes it as an identity that "replaces secrets such as access keys or passwords" for service-to-service access.

Three properties define it, according to Microsoft Learn:

- **You don't manage credentials.** Microsoft states that the credentials "aren't even accessible to you". A secret you can't see is a secret you can't paste into a ticket or commit to Git.
- **It works wherever Microsoft Entra authentication works.** That includes Azure Key Vault, Azure SQL, Azure Storage and your own APIs if they accept Microsoft Entra tokens.
- **It's free.** Managed identities can be used at no extra cost.

A managed identity isn't an app registration. An app registration has an application object and a service principal. A managed identity only has the service principal, because there's no app to register. For the wider picture, see [What Are Microsoft Entra Workload Identities?](https://www.m365.fm/community/u/mirko-p/blog/what-are-microsoft-entra-workload-identities/) and [Service Principals in Entra ID](https://www.m365.fm/community/u/mirko-p/blog/service-principals-in-entra-id-best-practices-and-pitfalls/).

## How does an Azure managed identity get a token?

Your code calls a local token endpoint, names the service it wants to reach, and gets back a short-lived Microsoft Entra access token. No password is involved at any point.

The endpoint depends on where the code runs:

- **Virtual machines** use the Azure Instance Metadata Service (IMDS) at `http://169.254.169.254/metadata/identity/oauth2/token`. Each request needs the header `Metadata: true`, which Microsoft uses as a mitigation against server-side request forgery (SSRF).
- **App Service and Azure Functions** expose the local token service through two environment variables, `IDENTITY_ENDPOINT` and `IDENTITY_HEADER`. The header value is rotated by the platform.

Microsoft's sample response for a VM token shows `expires_in` of 3599 seconds, so plan for tokens that last about an hour. Behind the scenes, the managed identity uses a certificate-based credential that expires after 90 days and is rolled after 45 days. You never store or rotate it.

In practice, few developers call these endpoints by hand. Microsoft points to the Azure SDK with the Azure Identity library or the Microsoft Authentication Library (MSAL), which request, cache and refresh the token for you.

## System-assigned vs user-assigned: what's the difference?

A system-assigned identity is part of one resource and is deleted with it. A user-assigned identity is a standalone Azure resource that you can attach to several resources.

| | System-assigned | User-assigned |
|---|---|---|
| Created | As part of the resource, for example a VM or App Service app | As a standalone Azure resource |
| Life cycle | Deleted when the resource is deleted | Independent, must be deleted explicitly |
| Sharing | One resource only | Can be shared by many resources |
| Name | Always the resource's name | Set when you create it |
| Microsoft recommends it for | Audit logs per resource, permissions that disappear with the resource | Fast-changing or replicated resources, access granted before deployment |

Microsoft calls user-assigned identities the recommended type for Microsoft services. The best-practice page gives a simple example: four VMs that need two storage accounts require eight role assignments with system-assigned identities and two with one shared user-assigned identity.

My rule of thumb: start with a user-assigned identity per workload. Use system-assigned when your audit trail must show exactly which resource acted.

## Why does my managed identity get access denied?

Usually because the identity has no role on the target yet. A token proves who the app is. Azure role-based access control (Azure RBAC) decides what it may do.

You grant access with a role assignment on the target resource at the narrowest scope that works: a single resource, a resource group or a subscription. For Azure Key Vault with the Azure RBAC permission model, the read-only role for secrets is **Key Vault Secrets User**, which can "read secret contents". Starting with API version 2026-02-01, Azure RBAC is the default access control model for new key vaults.

Microsoft's guidance on scope is direct: grant the least permissions needed. Making an identity Contributor on a subscription when it isn't needed "increases the security blast radius".

This also breaks the classic Key Vault loop. Without a managed identity, the app needs a secret to open the vault that holds its secrets. With one, the app requests a Key Vault token and reads the secret through its role. No connection string sits in the app settings.

## Which Azure services support managed identities?

The list is long. Microsoft Learn names more than 60 services, among them Azure Virtual Machines and Virtual Machine Scale Sets, Azure App Service, Azure Kubernetes Service, Azure Container Apps, Azure Logic Apps, Azure Data Factory, Event Hubs, Service Bus, Azure SQL and API Management. Check the current list for your service before you design around it.

There are exceptions. Managed identities aren't available for App Service apps deployed in Azure Arc, and Azure Cloud Services (classic) doesn't support them.

## What are the limits of Azure managed identities?

The design has sharp edges. These are the ones I'd brief every team on:

| Limit | What Microsoft Learn says | What to do |
|---|---|---|
| Security boundary | Any code running on the resource can request tokens for its identities | Control who can deploy or run code there |
| Indirect access | Someone who can run code in a Logic App can use its identity's storage access | Treat "run code" rights as data access rights |
| Token cache | Tokens are cached per resource URI for around 24 hours; a refresh can't be forced | Expect role changes to take hours |
| Tenants | No cross-directory scenarios | Re-create identities and roles after a tenant move |
| Cleanup | Role assignments survive deletion and show "Identity not found" | Remove orphaned assignments by hand |
| Creation rate | Many system-assigned identities at once can hit HTTP 429 | Use a shared user-assigned identity for ephemeral resources |
| IMDS throttling | Managed identity requests limited to 20 per second and 5 concurrent | Cache tokens in your code |

My recommendation: none of these is a reason to keep secrets. They're deployment rules. Write them into your landing zone or pipeline once, and the managed identity becomes the default way your apps sign in. If you work with Azure Automation and Microsoft Graph, our fix for [the "Insufficient privileges" error](https://www.m365.fm/community/u/mirko-p/blog/automation-managed-identity-graph-insufficient-privileges/) shows how to grant Graph app roles to a managed identity.

## Related

- [Managed identity](https://www.m365.fm/entity/managed-identity/)
- [Azure Key Vault](https://www.m365.fm/entity/azure-key-vault/)
- [Azure RBAC](https://www.m365.fm/entity/azure-rbac/)

## Sources

- [What are managed identities for Azure resources? (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview)
- [Managed identities for Azure resources FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/managed-identities-faq)
- [Managed identity best practice recommendations (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/managed-identity-best-practice-recommendations)
- [How to use managed identities on an Azure VM to acquire an access token (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/how-to-use-vm-token)
- [Use managed identities for App Service and Azure Functions (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/app-service/overview-managed-identity)
- [Azure services that support managed identities (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/managed-identities-status)
- [Provide access to Key Vault with Azure RBAC (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/key-vault/general/rbac-guide)
