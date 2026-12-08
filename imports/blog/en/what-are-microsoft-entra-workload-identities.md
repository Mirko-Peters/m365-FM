---
title: "What Are Microsoft Entra Workload Identities? A Practical Guide"
summary: "Microsoft Entra workload identities are the identities software uses to sign in: app registrations, service principals and managed identities. Types, licensing, security."
status: approved
publish: true
author: mirko-p
date: 2026-12-04
render: v2
topics: [entra-workload-id, managed-identity, workload-identity-federation, conditional-access, entra-id, non-human-identity]
video: 0KS6c2W6914
video_title: "Microsoft Entra Workload Identities Explained"
video_date: 2026-12-01
keypoints:
  - "Every workload identity needs a named owner, only the permissions its job requires, and sign-in logs that someone actually reviews."
  - "The app registration is the global template. The service principal is the local identity in each tenant that gets the permissions."
  - "A managed identity is a special service principal for an Azure resource. You never see or rotate its credentials, and it costs nothing extra."
  - "Workload identity federation lets GitHub Actions, Kubernetes, Google Cloud or AWS workloads get Entra tokens without a stored secret."
  - "Conditional Access and ID Protection for workload identities need Workload ID Premium, listed at $3 per workload identity per month."
  - "Microsoft's credential order: managed identity, then federation, then a certificate. Avoid client secrets."
faq:
  - q: "What are Microsoft Entra workload identities?"
    a: "They are identities for software, not people: applications, service principals and managed identities. An app, script, pipeline or container uses one to authenticate and get tokens for other services, with its own permissions and its own sign-in logs."
  - q: "What is the difference between an app registration and a service principal?"
    a: "The app registration (application object) is the one global definition of an app in its home tenant. A service principal is the local instance of that app in each tenant where it is used, and it is the object that receives permissions. You manage app registrations under App registrations and service principals under Enterprise applications."
  - q: "Should I use a system-assigned or user-assigned managed identity?"
    a: "System-assigned fits one resource with its own identity, because it is deleted with that resource. User-assigned is a standalone resource you can attach to several resources and pre-authorize before deployment. Microsoft calls user-assigned the recommended type for Microsoft services."
  - q: "Do I need a license for workload identities?"
    a: "No for the basics. Creating workload identities, managed identities, federation, sign-in logs and app management policies are free. Conditional Access, ID Protection, access reviews for privileged service principals and App Health Recommendations need Workload ID Premium."
  - q: "Can Conditional Access require MFA for a service principal?"
    a: "No. For workload identities, Block access is the only grant control. Policies apply only to single-tenant service principals registered in your tenant, not to managed identities or multitenant SaaS apps, and you must add the service principal directly, not through a group."
---

Microsoft Entra workload identities are the identities software uses to sign in: applications, service principals and managed identities. An app, script, pipeline or container uses one to get tokens for other services, with its own permissions and sign-in logs. A pipeline at 2 a.m. can't approve an MFA prompt, and it shouldn't share a service account with a password in a config file.

My recommendation: start with an inventory. In the Microsoft Entra admin center, go to **Entra ID** > **Enterprise apps** > **All applications** and use the **Application Type** filter to list Enterprise Applications and Managed Identities separately.

## How Microsoft Entra workload identities differ from user identities

Microsoft Learn defines a workload identity as an identity assigned to an application, service, script or container so it can access other services. Unlike a person, a workload often juggles several credentials, and nobody tracks when they should be removed.

## App registration vs service principal vs managed identity: what is the difference?

The app registration is the global template, the service principal is the local identity in each tenant that gets the permissions, and a managed identity is a special service principal for an Azure resource.

| Object | What it is | Where you find it | Credentials |
|---|---|---|---|
| App registration (application object) | The one global definition of an app, in its home tenant | App registrations | Secrets, certificates or federated credentials you manage |
| Service principal | The local instance of the app in one tenant. It gets the permissions | Enterprise applications | Uses the app's credentials |
| Managed identity | A special service principal for an Azure resource, with no app object | Enterprise applications (and the Azure resource) | Handled by Azure, never visible to you |

A single-tenant app has one service principal in its home tenant. A multitenant app gets one in every tenant that consents to it, and each tenant decides what it may do.

A practical trap: when you scope a policy, use the object ID from **Enterprise applications**. The one on App registrations belongs to the application object. More in [Service principals in Entra ID: best practices and pitfalls](https://www.m365.fm/community/u/mirko-p/blog/service-principals-in-entra-id-best-practices-and-pitfalls/).

## System-assigned or user-assigned managed identity: which should you use?

My rule of thumb: system-assigned for one self-contained resource, user-assigned when you redeploy often or need the role assignment before the resource exists.

A [managed identity](https://www.m365.fm/entity/managed-identity/) removes the credential problem for code running in Azure. Azure handles the credentials, you can't see them, and managed identities come at no extra cost.

| | System-assigned | User-assigned |
|---|---|---|
| Created | As part of an Azure resource (VM, App Service, Function, Logic App) | As a standalone Azure resource |
| Lifecycle | Deleted with the parent resource | Independent, must be deleted explicitly |
| Sharing | One resource only | Can be attached to several resources |
| Good for | One workload on one resource | Several resources needing the same access, pre-authorization before deployment, resources that are recycled often |

Microsoft's overview calls user-assigned the recommended type for Microsoft services.

Enabling a managed identity grants nothing. Assign the smallest role or Graph permission the job needs. For permission errors, see [Automation managed identity: Graph insufficient privileges](https://www.m365.fm/community/u/mirko-p/blog/automation-managed-identity-graph-insufficient-privileges/).

## How do workloads outside Azure sign in without a secret?

With [workload identity federation](https://www.m365.fm/entity/workload-identity-federation/). It lets a user-assigned managed identity or an app registration trust tokens from an external identity provider. No secret sits in the pipeline.

Supported scenarios include GitHub Actions, Kubernetes, Google Cloud, AWS and Azure Pipelines. The federated credential's issuer, subject and audience must match the incoming token exactly, and the match is case-sensitive. For GitHub Actions, a job tied to an environment sends `repo:contoso/infra:environment:prod`, while a job without an environment sends a ref subject like `repo:contoso/infra:ref:refs/heads/main`. A credential for the first won't match the second. A wrong subject saves without error and fails only at token exchange.

## Workload ID Premium: what is free and what costs extra?

The basics are free. Premium security features such as Conditional Access and ID Protection for workload identities need Workload ID Premium.

According to the Workload identities FAQ, these are **free**: creating and managing workload identities, authenticating and getting tokens, sign-in activity and audit logs, managed identities, workload identity federation and application management policies.

These need **Workload ID Premium**: Conditional Access for workload identities, ID Protection for workload identities, access reviews for service principals in privileged roles, and App Health Recommendations. Microsoft lists it as a standalone SKU at $3 per workload identity per month, not included in other plans, with a 90-day free trial (30 days in the Modern channel). The FAQ states that only workload identities eligible for premium features require licensing, and license assignment isn't required. Access reviews of managed identities are the exception: you license by the number of managed identities.

My recommendation: license only the identities that need premium features, such as your privileged service principals. Twenty of them cost 20 x $3 = $60 per month.

## How does Conditional Access work for workload identities?

It can block a service principal by location or risk, but it can't require MFA, and it covers only some workload identities:

- Policies apply only to **single-tenant service principals registered in your tenant**. Managed identities, Microsoft apps and multitenant SaaS apps are not covered.
- The main conditions are **locations** and **service principal risk** (from ID Protection). The page also lists use in combination with authentication contexts.
- **Block access** is the only grant control. There is no MFA for apps.
- Assigning a group that contains a service principal doesn't work. Add the service principal directly as a workload identity.
- Report-only mode is available.

My recommendation: start with a location policy for privileged service principals, run it in report-only for two weeks, then enable it.

## Secret hygiene for workload identities

Where neither managed identity nor federation works, Microsoft recommends a certificate, preferably from a trusted CA and stored in Azure Key Vault, and no client secrets. Also:

- Use application management policies to limit secret lifetimes or block new secrets.
- Rotate credentials often and don't share them across apps.
- Keep owners to a small set of people and review them every few months.
- Scan pipelines so credentials never reach code repositories.

For certificate-based scripts, see [Connect-MgGraph with a certificate for unattended automation](https://www.m365.fm/community/u/mirko-p/blog/connect-mggraph-with-a-certificate-for-unattended-automation/).

## Which workload identity should you use? Decision table

| Where the workload runs | Use | Avoid |
|---|---|---|
| Azure resource that supports managed identities | Managed identity (system- or user-assigned) | App registration with a secret |
| GitHub Actions, Kubernetes, AWS, Google Cloud | Workload identity federation | Secret stored in the pipeline |
| On-premises server or script, no federation option | App registration with a certificate | Client secret, shared user account |
| Legacy app that only supports secrets | Secret with short lifetime, owner and expiry alert | Secrets with no owner |

## Checklist before go-live

My rule of thumb: answer five questions for every workload identity. Who owns it? What can it access? How does it sign in? Where are its sign-in logs reviewed? When is it removed?

## Sources

- [What are workload identities? (Microsoft Learn)](https://learn.microsoft.com/entra/workload-id/workload-identities-overview)
- [Workload identities FAQ (Microsoft Learn)](https://learn.microsoft.com/entra/workload-id/workload-identities-faqs)
- [Application and service principal objects (Microsoft Learn)](https://learn.microsoft.com/entra/identity-platform/app-objects-and-service-principals)
- [What are managed identities for Azure resources? (Microsoft Learn)](https://learn.microsoft.com/entra/identity/managed-identities-azure-resources/overview)
- [Workload identity federation (Microsoft Learn)](https://learn.microsoft.com/entra/workload-id/workload-identity-federation)
- [Configure an app to trust an external identity provider (Microsoft Learn)](https://learn.microsoft.com/entra/workload-id/workload-identity-federation-create-trust)
- [View enterprise applications (Microsoft Learn)](https://learn.microsoft.com/entra/identity/enterprise-apps/view-applications-portal)
- [Conditional Access for workload identities (Microsoft Learn)](https://learn.microsoft.com/entra/identity/conditional-access/workload-identity)
- [Security best practices for application properties (Microsoft Learn)](https://learn.microsoft.com/entra/identity-platform/security-best-practices-for-app-registration)
- [Application management policies API (Microsoft Learn)](https://learn.microsoft.com/graph/api/resources/applicationauthenticationmethodpolicy?view=graph-rest-1.0)
- [Microsoft Entra Workload ID (Microsoft)](https://www.microsoft.com/security/business/identity-access/microsoft-entra-workload-id)
