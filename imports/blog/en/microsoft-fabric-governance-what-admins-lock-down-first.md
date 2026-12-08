---
title: "Microsoft Fabric Governance: What Admins Lock Down First"
summary: "Microsoft Fabric governance for admins: which tenant settings, domain roles, workspace roles and capacity checks to set first, based on Microsoft Learn."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [fabric, fabric-tenant-settings, fabric-domains, fabric-workspace, fabric-capacity, data-governance]
video: b1f1zUIEqO4
video_title: "Microsoft Fabric Admin Guide: Mastering Domains & Governance"
video_date: 2026-11-25
keypoints:
  - "Fabric governance rests on four admin levers: tenant settings, domains, workspace roles and capacity settings, each owned by a different admin role."
  - "Tenant settings can be scoped to the whole organization, to specific security groups, or to everyone except certain groups. Changes can take up to 15 minutes to apply."
  - "Microsoft states that tenant settings control which features appear in the user interface and are not a security measure. Access still depends on roles and permissions."
  - "Only Fabric administrators can create top-level domains. Domain admins cannot delete or rename a domain or add other domain admins."
  - "Assigning a workspace to a domain does not change who can see or open its items. Access depends on workspace roles and item permissions."
  - "Capacity admins can override the tenant setting Users can create Fabric items for their own capacity, because it is automatically delegated to them."
  - "The Fabric Capacity Metrics app shows a 14-day view of compute use and 30 days of storage for capacities you administer."
faq:
  - q: "Who should hold the Fabric administrator role?"
    a: "As few people as possible. The Fabric administrator and Power Platform administrator roles control organization-wide Fabric settings, usage metrics and auditing. Business ownership belongs in domain admin and capacity admin roles, which are scoped to specific domains or capacities."
  - q: "Can I stop most users from creating lakehouses and warehouses?"
    a: "Yes. Scope the tenant setting Users can create Fabric items to a security group of approved creators. Keep in mind that capacity admins can override this setting for their own capacity, so align with them before you rely on it."
  - q: "How do I see which tenant settings changed after a Fabric update?"
    a: "Microsoft shows a message at the top of the tenant settings page that lists new settings and changes to existing ones, and new settings carry a new icon. For a baseline you can compare over time, list the settings with the Fabric REST Admin API for tenant settings."
  - q: "Do domains enforce security on their own?"
    a: "No. Microsoft Learn says domain assignment does not affect item visibility or access. Domains group workspaces by business area, help users filter the OneLake catalog and let admins delegate selected settings, such as certification and a default sensitivity label."
  - q: "Where do I find who did what in Fabric?"
    a: "Use Microsoft Purview Audit, which Microsoft lists as the tool for tracking user activity on Fabric items. The Govern report in the OneLake catalog adds tenant-wide inventory, usage, sharing and protection insights for Fabric administrators."
---

Microsoft Fabric governance means controlling who can create, change, share and run Fabric items across your tenant. Admins should lock down four layers in this order: tenant settings, domains, workspace roles and capacity. Tenant settings decide who can create Fabric items, domains assign business ownership, workspace roles control who can change data, and capacity settings protect important workloads. Each layer has its own admin role.

The hard part is not the features. It is that Fabric brings lakehouses, warehouses, notebooks and pipelines into a tenant that was often governed only for Power BI reports. This guide covers what to set first, based on Microsoft Learn, plus my own rules where Learn gives no guidance.

## Who governs what in Microsoft Fabric?

Fabric splits governance across four admin roles. Knowing which role owns which setting saves time when something needs to change.

| Layer | Owner role | What it controls | Lock down first |
|---|---|---|---|
| Tenant settings | Fabric administrator or Power Platform administrator | Organization-wide features, export, sharing, labels | Who can create Fabric items and workspaces |
| Domains | Fabric administrator (create), domain admin (manage) | Business grouping of workspaces, delegated settings | Domain list, domain admins, contributor setting |
| Workspaces | Workspace admin | Admin, Member, Contributor and Viewer roles | Who can edit production items |
| Capacity | Capacity administrator | Workspace assignment, capacity permissions, delegated settings | Which workspaces share compute |

Microsoft Learn describes the Fabric administrator role as having "full access to all the Fabric management tasks", except licensing. Capacity and domain admins only act on the capacities or domains they are assigned to.

## Which Fabric tenant settings should you review first?

Review the settings that decide who can create content and where it can go. You find them under **OneLake catalog > Govern > Configurations > Tenant settings**, or under **Settings > Admin portal > Tenant settings** if OneLake catalog and Govern aren't available in your region yet.

Start with these groups:

- **Microsoft Fabric:** *Users can create Fabric items*.
- **Workspace settings:** *Create workspaces* and *Define workspace retention period*.
- **Information protection:** *Allow users to apply sensitivity labels for content* and *Automatically apply sensitivity labels to downstream content*.
- **Export and sharing settings:** *Publish to web*, *Guest users can access Microsoft Fabric*, *External data sharing* and the export settings.

Most settings can be enabled for the whole organization, for specific security groups, or for everyone except certain groups. When a setting is enabled for specific groups but excludes others, the most restrictive setting for a user applies. Changes can take up to 15 minutes to reach everyone.

One point is easy to miss. Microsoft states that tenant settings control which features appear in the interface and are not a security measure. Microsoft's own example: the *Export data* setting does not restrict a user with read access to a semantic model, who can still query it and may persist the results another way. Real protection comes from roles, permissions and sensitivity labels.

My recommendation: export a baseline with the Fabric REST Admin API for tenant settings before you change anything, and compare it after each Fabric update. Microsoft marks new settings with a "new" icon on the settings page, but a stored baseline shows you what changed.

## How do you set up Fabric domains for governance?

Create a short list of domains that match business owners, name a domain admin for each, and restrict who may assign workspaces. Only Fabric administrators can create top-level domains, which prevents domain sprawl as long as that role stays small.

Domain admins can update the description and image, set contributors, assign workspaces and override settings a Fabric admin delegates to the domain. They cannot delete or rename a domain or add other domain admins. Subdomains use the parent's domain admins.

Two delegated settings matter most for governance: certification, where a domain can name its own certifiers, and a default sensitivity label for items in the domain's workspaces, if that feature is enabled in your organization.

A common misunderstanding: assigning a workspace to a domain does not change who can see or open its items. Access still depends on workspace roles and item permissions. If users report they "can't publish", look at workspace roles and tenant settings, not the domain. For the full domain setup, see the [Fabric domains entity page](https://www.m365.fm/entity/fabric-domains/).

My rule of thumb: decide whether domains mean departments or data products before the first one exists, and check the domain **Contributors** setting early, because it defines which workspace admins may assign their own workspaces.

## How should Fabric workspace roles be split?

Separate staging, production and experimentation into different workspaces, and give Contributor rights only where people should change items. Fabric has four workspace roles: Admin, Member, Contributor and Viewer.

- **Admin** can update or delete the workspace, manage all people and connect Git or a workspace identity.
- **Member** can add people with lower permissions.
- **Contributor** can create, edit and run warehouses, pipelines and notebooks.
- **Viewer** can read content and execution output but cannot create or run items.

Roles can go to security groups and Microsoft 365 groups. A user in several groups gets the highest permission. My recommendation: assign roles only to groups, keep Contributor out of production workspaces for anyone outside the owning team, and give every workspace a named owner and a naming pattern that shows its stage.

## How do you keep Fabric capacity under control?

Put critical workspaces on their own capacity and watch consumption with the Microsoft Fabric Capacity Metrics app. Capacity administrators assign workspaces to a capacity and manage who may use it.

The tenant setting *Users can create Fabric items* is automatically delegated to capacity admins, who can override it per capacity with **Override tenant admin selection**. That is useful: you can allow item creation on a sandbox capacity and block it on the capacity that serves executive reports.

The Capacity Metrics app gives a 14-day view of compute use and 30 days of storage for capacities you administer. Usage data appears 10 to 15 minutes after the activity. For throttling stages and fixes, read [prevent Fabric capacity throttling](https://www.m365.fm/community/u/mirko-p/blog/prevent-fabric-capacity-throttling-and-smoothing-overages/).

## How do you audit Fabric governance over time?

Use Microsoft Purview Audit to track user activity on Fabric items. For tenant-wide inventory, usage, sharing and protection insights, Fabric administrators use the Govern report in the OneLake catalog. Its report and semantic model are stored in the Admin monitoring workspace. The [OneLake catalog Govern tab](https://www.m365.fm/community/u/mirko-p/blog/onelake-catalog-find-and-govern-data-in-fabric/) adds governance insights for data owners. Information protection (sensitivity labels) and DLP for Fabric need additional Microsoft Purview licensing.

My rule of thumb: review tenant settings, domain admins and capacity assignments every quarter, and pilot any setting change with one security group before you widen the scope.

## Microsoft Fabric governance checklist

1. Keep the Fabric administrator role small.
2. Scope *Users can create Fabric items* and *Create workspaces* to security groups.
3. Review the export, sharing and sensitivity label settings, and store a baseline with the Fabric REST Admin API.
4. Create a short list of domains, name a domain admin for each and check the domain **Contributors** setting.
5. Assign workspace roles to groups and keep Contributor out of production for anyone outside the owning team.
6. Put critical workspaces on their own capacity and agree with capacity admins on item creation overrides.
7. Track activity with Microsoft Purview Audit and the Govern report, and review the setup every quarter.

## Sources

- [Domains (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/governance/domains)
- [About tenant settings (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/admin/about-tenant-settings)
- [Tenant settings index (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/admin/tenant-settings-index)
- [Enable Microsoft Fabric for your organization (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/admin/fabric-switch)
- [Understand Microsoft Fabric admin roles (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/admin/roles)
- [Roles in workspaces in Microsoft Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/fundamentals/roles-workspaces)
- [What is the Microsoft Fabric Capacity Metrics app? (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app)
- [Governance and compliance in Microsoft Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/fabric/governance/governance-compliance-overview)
