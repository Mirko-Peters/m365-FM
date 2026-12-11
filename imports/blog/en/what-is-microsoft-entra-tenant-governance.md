---
title: "Microsoft Entra Tenant Governance Explained for Beginners"
summary: "Microsoft Entra Tenant Governance discovers tenants connected to yours, lets one tenant govern the ones you own and monitors their settings for drift."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [microsoft-entra-tenant-governance, entra-id, cross-tenant-access-settings, tenant-restrictions, administrative-units, guest-access]
video: TrAOUp7BPGk
video_title: "Microsoft Entra Tenant Governance Explained for Beginners"
video_date: 2026-11-26
keypoints:
  - "Microsoft Entra Tenant Governance gives visibility across all Entra tenants of an organization, including shadow IT tenants and new tenants users create."
  - "Related tenants are discovered from three signals: B2B collaboration, multitenant applications and shared billing accounts."
  - "A related tenant is not proof of ownership. Microsoft says discovery is not an authoritative inventory of the tenants you own."
  - "A governance relationship is a directional link: the governing tenant administers the governed tenant with accounts from its own directory."
  - "A governed tenant can always terminate the relationship, and administrators in the governing tenant get an email notification."
  - "Configuration management monitors compare a tenant against a JSON baseline every six hours across more than 200 resource types in six services."
  - "Enabling related tenant discovery is permanent and can't be reversed, according to the Microsoft Learn deployment guide."
faq:
  - q: "Which role do I need to set up Microsoft Entra Tenant Governance?"
    a: "Microsoft Learn names the Tenant Governance Administrator or Global Administrator role for enabling tenant discovery. The handshake steps for governance relationships are done as Tenant Governance Administrator in the respective tenant. Configuration management permissions need a Global Administrator or Privileged Role Administrator."
  - q: "Do I need a license for Microsoft Entra Tenant Governance?"
    a: "For most features, yes. According to the Microsoft Entra licensing page, creating a new tenant with a governance relationship is free. Governance relationships with cross-tenant GDAP and single-tenant configuration monitoring need Microsoft Entra P1 or P2. Related tenant discovery, custom multitenant app injection and most resource policy (preview) operations need Microsoft Entra ID Governance."
  - q: "Can Tenant Governance and Partner Center GDAP manage the same tenant pair?"
    a: "No. The Tenant Governance FAQ states that governance relationships can't coexist with Partner Center GDAP relationships between the same two tenants. Remove the Partner Center relationship first if you want to move to Tenant Governance."
  - q: "How long are governance invitations and requests valid?"
    a: "According to the deployment guide, governance invitations are valid for 30 days and governance requests for 14 days. If the other side doesn't respond in time, you need to send a new one."
  - q: "Does a governance relationship expire?"
    a: "Only if you set a lifetime. In preview, a governance policy template can define a lifetime of 1 to 730 days. Renewal must be requested by the governing tenant and approved by the governed tenant before the deadline, otherwise the relationship terminates."
---

Microsoft Entra Tenant Governance is a set of Entra capabilities that shows you every tenant connected to yours, lets you administer the tenants you own from one governing tenant, and checks their configuration for drift. It exists because most organizations run more tenants than they think: acquisitions, test tenants and shadow IT tenants nobody in central IT administers.

A tenant is one instance of Microsoft Entra ID, the directory for one organization's users, groups, devices and app registrations. It is a security boundary. That boundary is the reason a forgotten tenant is a risk: nothing you configure in your main tenant protects it.

## What does Microsoft Entra Tenant Governance include?

Microsoft's overview page lists five capabilities.

| Capability | What it does | Typical first use |
|---|---|---|
| Related tenants | Discovers tenants with an observable connection to yours | Build the tenant inventory you never had |
| Governance relationships | Approved, directional admin access from a governing to a governed tenant | Manage subsidiaries without local admin accounts |
| Configuration management | Compares tenant settings to a baseline and reports drift | Keep test and production tenants consistent |
| Resource policy (preview) | Evaluates Microsoft Graph requests and can block noncompliant changes | Stop risky changes before they happen |
| Secure tenant creation | Creates add-on tenants that are governed from day one | End unmanaged test tenants |

## How does Tenant Governance find related tenants?

It looks at connections that already exist. You don't type in tenant names. Three signals feed discovery:

1. **B2B collaboration:** guest registrations, sign-ins and administrative access in either direction.
2. **Multitenant applications:** apps registered in one tenant that users in another tenant consent to or use.
3. **Shared billing accounts:** tenants that share one or more billing accounts with yours.

The billing signal surprises people most. Two tenants can be related without a single guest invitation, only because they pay through the same billing account.

Microsoft is explicit that a related tenant is not a tenant you own. The list will show partners, vendors, SaaS providers and Microsoft-owned infrastructure tenants, which are flagged as **Microsoft managed** and usually need no action. Metrics appear as orders of magnitude, not exact counts, to protect user privacy. Related tenant discovery requires Microsoft Entra ID Governance, according to the Microsoft Entra licensing page.

My rule of thumb: sort the list into three buckets. Owned and wanted, owned and forgotten, and external. Only the first two are candidates for a governance relationship.

## What is a governance relationship in Microsoft Entra?

A governance relationship is a directional connection between two Entra tenants. The governing tenant administers the governed tenant, and admins sign in with accounts from the governing tenant. That removes the need for local or B2B admin accounts in every governed tenant. Both tenants remain separate directories.

The standard setup is a three-step handshake:

1. The future governed tenant sends a **governance invitation**.
2. The future governing tenant answers with a **governance request** that carries a **governance policy template** with the roles and permissions it wants.
3. The governed tenant reviews and accepts the request.

If the tenants share a billing account, the invitation step can be skipped. Invitations are valid for 30 days, requests for 14 days.

### Can a tenant govern and be governed at the same time?

Yes, through multi-tier governance (A governs B, B governs C), which is in preview. One-to-many and many-to-one relationships are fully supported. Access is not inherited: A has no access to C without its own approved relationship. Check the current Learn page before you design a multi-tier structure.

A governed tenant can always terminate the relationship, and administrators in the governing tenant get an email notification. Termination removes access that was granted only through that relationship.

## How does Tenant Governance detect configuration drift?

Configuration management compares a tenant against a baseline you define. You describe the expected settings as a JSON baseline, or generate a starting baseline with the Snapshot APIs from the current configuration of a known good tenant. A monitor then compares the real state to that baseline every six hours and reports drift down to the property level. Coverage spans more than 200 resource types across Entra, Intune, Exchange Online, Teams, Purview and Defender.

Plan for the limits: up to 200 resource instances per baseline and 800 resource instances per day across all monitors in a tenant. With Microsoft Entra P1 or P2, a tenant gets up to 30 monitors.

## How is Tenant Governance different from cross-tenant access settings?

Tenant Governance is for tenants you own. [Cross-tenant access settings](https://www.m365.fm/entity/cross-tenant-access-settings/) control how your tenant works with any other Entra organization, usually partners and customers.

| Question | Tool |
|---|---|
| Which tenants are connected to ours? | Related tenants |
| How do we administer a subsidiary tenant centrally? | Governance relationship |
| Which external people can reach our apps? | Cross-tenant access, inbound |
| Which external apps can our users reach? | Cross-tenant access, outbound |
| Which external accounts can our users use on managed devices? | Tenant restrictions |

By default, B2B collaboration is enabled with all external Entra organizations, while B2B direct connect is blocked. Microsoft warns that blocking defaults can break business-critical access and that in some cases the sign-in logs you need are retained for only 30 days. Collect usage data before you tighten anything. For the guest side, see [how Entra B2B collaboration and guest users work](https://www.m365.fm/community/u/mirko-p/blog/entra-b2b-collaboration-guest-users-how-they-work/).

## Which beginner mistakes should you avoid?

Most problems come from defaults and assumptions, not from technology:

- **Assuming one company means one tenant.** Run discovery before you claim your inventory is complete.
- **Treating "related" as "owned".** Confirm ownership through the billing account. The Microsoft Entra ID Free billing asset in a billing account demonstrates commercial and legal ownership, and Microsoft support can use it to restore access.
- **Enabling discovery casually.** The deployment guide states that enabling tenant discovery is permanent and can't be reversed.
- **Leaving guest invitations open.** By default, all users, including guests, can invite external users. Change it under Entra ID > External Identities > External collaboration settings.
- **Scoping a role without membership.** A role assignment that isn't scoped to an [administrative unit](https://www.m365.fm/community/u/mirko-p/blog/entra-administrative-units-what-they-are-and-how-to-use/) applies to the whole tenant. Adding a group to an administrative unit doesn't bring its members into scope.
- **Mixing Partner Center GDAP and Tenant Governance.** Both can't exist between the same two tenants.

## How do you get started with Microsoft Entra Tenant Governance?

Follow the five phases of Microsoft's deployment guide:

1. **Discover and classify.** Enable related tenant discovery as Tenant Governance Administrator or Global Administrator, then sort the results into owned and external tenants. Enabling discovery can't be reversed.
2. **Create governance policy templates.** Define the roles and permissions the governing tenant will request. Template changes don't apply to existing relationships automatically.
3. **Set up governance relationships.** Run the handshake for each tenant you own: two steps with a shared billing account, three steps without one.
4. **Use cross-tenant delegated administration.** Add admins to the security groups named in the template, then sign in to the governed tenant with governing tenant accounts.
5. **Set up configuration management.** Author a JSON baseline or generate one with the Snapshot APIs, then create a monitor in each tenant you want to watch.

If admins also need to switch between tenants day to day, read [how to manage multiple tenant accounts in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/manage-multiple-tenant-accounts-in-microsoft-365/).

## Sources

- https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/overview
- https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/related-tenants
- https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/governance-relationships
- https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/deployment-guide
- https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/faq
- https://learn.microsoft.com/en-us/entra/fundamentals/licensing
- https://learn.microsoft.com/en-us/entra/external-id/cross-tenant-access-overview
- https://learn.microsoft.com/en-us/entra/external-id/external-collaboration-settings-configure
- https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/administrative-units
