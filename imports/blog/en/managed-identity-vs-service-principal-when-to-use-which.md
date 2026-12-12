---
title: "Managed Identity vs Service Principal: When to Use Which"
summary: "Managed identity vs service principal: use a managed identity for workloads hosted in Azure, a service principal for code outside Azure or multitenant apps."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [managed-identity, service-principal, workload-identity-federation, azure-rbac, entra-workload-id, default-azure-credential]
video: 7VEK1XX9xj0
video_title: "Managed Identities Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Microsoft recommends a managed identity for services hosted in Azure and a service principal when a managed identity isn't possible."
  - "Managed identities can't be used for services hosted outside Azure, and they don't support cross-tenant scenarios."
  - "A managed identity's credential expires after 90 days, and Azure rolls it after 45 days. You never see it."
  - "For service principals, Microsoft says certificates are more secure than client secrets and should be used if possible."
  - "Workload identity federation lets GitHub Actions, Kubernetes or other clouds get Entra tokens without a stored secret."
  - "Managed identity tokens are cached for around 24 hours, so new role assignments can take several hours to apply."
faq:
  - q: "Is a managed identity a service principal?"
    a: "Under the hood, yes. When you enable a managed identity, Azure creates a service principal of a special type in Microsoft Entra ID, without an app registration. The difference is that Azure manages the credential: it isn't accessible to you, and Azure rotates it."
  - q: "Does mandatory MFA for Azure affect service principals or managed identities?"
    a: "No. Microsoft states that workload identities such as managed identities and service principals aren't impacted by either phase of the mandatory MFA enforcement. User accounts used for automation are affected, and Microsoft recommends moving them to workload identities."
  - q: "Can I use a managed identity from my laptop during development?"
    a: "No, the managed identity only exists on the Azure resource. Locally, the Azure Identity library can use your own developer sign-in, for example from Visual Studio or the Azure CLI. Grant your developer account the same roles in a dev environment so the code path stays identical."
  - q: "Do managed identities cost extra?"
    a: "No. Microsoft's overview states that managed identities can be used at no extra cost. You pay only for the Azure resources that use them."
  - q: "Can one managed identity access resources in another Entra tenant?"
    a: "Not directly. Microsoft's FAQ says managed identities don't currently support cross-directory scenarios. For multitenant access, Microsoft recommends a service principal. Alternatively, a multitenant app registration can trust a user-assigned managed identity as its federated credential; Microsoft documents that this supports access to resources in another tenant."
---

Managed identity vs service principal comes down to where your code runs. Use a managed identity whenever the workload runs on an Azure resource that supports one: Azure creates the identity and handles the credential. Use a service principal with a certificate or federated credential when the code runs outside Azure, in another cloud, or must work across tenants.

Both are workload identities in Microsoft Entra ID, and both get access through Azure RBAC roles. The real difference is who owns the credential: with a managed identity there is no secret for you to store, leak or rotate.

## What is the difference between a managed identity and a service principal?

A service principal is the identity of an application in a tenant, and you manage its credential. A managed identity is backed by a special type of service principal that Azure creates for an Azure resource, and its credential is never accessible to you.

| | Managed identity | Service principal (app registration) |
|---|---|---|
| Who creates the credential | Azure | You (secret, certificate or federated credential) |
| Credential visible to you | No | Yes, unless federated |
| Rotation | Automatic: 90-day credential, rolled after 45 days | Your job |
| Works outside Azure | No | Yes |
| Multitenant apps | No | Yes |
| Lifecycle | System-assigned: deleted with the resource. User-assigned: independent | Independent, must be cleaned up |

Microsoft's guidance for service accounts is short: for services hosted in Azure, use a managed identity if possible, and a service principal if not. For services outside Azure or multitenant services, a service principal is the recommended option. A user account used as a service account is not recommended in any case.

## When should you use a managed identity?

Use a managed identity for any workload that runs on an Azure resource that supports one and calls a service that accepts Microsoft Entra authentication. Typical cases: an App Service calling Storage and Key Vault, a Function writing to Service Bus, a VM reading secrets, a Logic App calling Microsoft Graph.

The key benefit is that there is no secret. On a VM, code requests a token from the Instance Metadata Service (IMDS) endpoint, and the Azure platform vouches for the resource. Nothing sits in app settings, a config file or a pipeline variable that someone could copy into a chat or commit to GitHub.

Pick the type by lifecycle:

- **System-assigned** when one resource needs its own identity and the permissions should disappear with it. It also gives you audit logs that point to the exact resource.
- **User-assigned** when several resources share the same permissions, or when access must exist before the resource is deployed. Microsoft calls user-assigned identities more efficient in a broader range of scenarios.

My rule of thumb: system-assigned for a single app, user-assigned as soon as you deploy the same thing more than once.

## When do you still need a service principal?

You need a service principal whenever the caller isn't an Azure resource or must cross tenant boundaries. Managed identities can't be used outside Azure, and Microsoft's FAQ states they don't support cross-directory scenarios.

That covers more than people expect:

- an on-premises server or backup tool that writes to Azure Storage
- a self-hosted build agent outside Azure
- workloads in AWS or Google Cloud
- a SaaS product or a multitenant app that customers consent to
- moving a subscription to another directory, after which managed identities must be re-created and roles re-granted anyway

For these, the [service principal](https://www.m365.fm/entity/service-principal/) is the right tool. The choice of credential then matters. Microsoft states that certificates are more secure than client secrets because they can't accidentally be embedded in code. More on the setup in [service principals in Entra ID: best practices and pitfalls](https://www.m365.fm/community/u/mirko-p/blog/service-principals-in-entra-id-best-practices-and-pitfalls/).

## Can workload identity federation replace client secrets?

In many cases, yes. [Workload identity federation](https://www.m365.fm/entity/workload-identity-federation/) configures a user-assigned managed identity or an app registration to trust tokens from an external identity provider, such as GitHub, Google or a Kubernetes cluster. The external workload swaps its own token for an Entra token, so no secret is stored anywhere.

Microsoft lists GitHub Actions, Kubernetes clusters (AKS, EKS, GKE or on-premises), AWS, Google Cloud, Azure Pipelines service connections and SPIFFE/SPIRE as supported scenarios. The issuer, subject and audience must match the incoming token exactly and are case-sensitive, so a small mismatch is a frequent reason a federation setup fails.

My recommendation: for CI/CD pipelines, use federation before you reach for a certificate. A pipeline with a client secret in a variable is the classic leak.

## Which one should you use for a new workload?

Ask three questions in order: does it run on Azure, does it need to cross tenants, and can it present a token from a trusted identity provider?

| Where the code runs | Recommended identity |
|---|---|
| Azure resource with managed identity support, same tenant | Managed identity |
| Several Azure resources sharing permissions | User-assigned managed identity |
| GitHub Actions, Kubernetes, AWS, Google Cloud | App registration or user-assigned managed identity with workload identity federation |
| On-premises server without a federation-capable IdP | Service principal with a certificate |
| Multitenant app or SaaS integration | Service principal (app registration) |
| A user account running scripts | Migrate to a workload identity |

That last row matters now: under Azure's mandatory MFA enforcement, user accounts that run automation must sign in with MFA once enforcement applies to their tenant. Microsoft states that managed identities and service principals aren't affected and recommends migrating such scripts to workload identities.

## What are the pitfalls when switching to managed identities?

Most problems come from caching, cleanup and code that falls back silently.

1. **Delayed permissions.** The managed identity back end caches tokens per resource URI for around 24 hours, and you can't force a refresh. A new role assignment can take several hours to work, so assign roles before you deploy.
2. **Orphaned role assignments.** Role assignments aren't deleted automatically when a managed identity is deleted. They show up as "Identity not found" in the portal and still count toward the role assignment limit per subscription.
3. **Shared identity, shared blast radius.** Anyone who can run code on a resource can use every identity attached to it. Keep user-assigned identities scoped to one job, and grant [Azure RBAC](https://www.m365.fm/community/u/mirko-p/blog/azure-rbac-explained-roles-scopes-assignments/) roles at the smallest scope.
4. **DefaultAzureCredential in production.** It is convenient locally, but Microsoft warns that you can't predict which credential in the chain succeeds. If managed identity fails, it may fall back to an Azure CLI login on the same VM. In production, use `ManagedIdentityCredential` explicitly.

For the wider picture of app registrations, managed identities and Conditional Access for workloads, see [what are Microsoft Entra workload identities](https://www.m365.fm/community/u/mirko-p/blog/what-are-microsoft-entra-workload-identities/).

## Sources

- https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview
- https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/managed-identity-best-practice-recommendations
- https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/managed-identities-faq
- https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/how-to-use-vm-token
- https://learn.microsoft.com/en-gb/entra/architecture/secure-service-accounts
- https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation
- https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation-config-app-trust-managed-identity
- https://learn.microsoft.com/en-us/entra/identity/authentication/concept-mandatory-multifactor-authentication
- https://learn.microsoft.com/en-us/dotnet/azure/sdk/authentication/best-practices
