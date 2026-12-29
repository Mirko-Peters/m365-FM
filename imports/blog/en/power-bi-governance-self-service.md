---
title: "Power BI Governance: How to Set Up Self-Service BI"
summary: "Power BI governance sets who may own, publish, certify and change content. Set it up with ownership models, workspace roles, tenant settings and monitoring."
status: approved
publish: true
author: mirko-p
date: 2026-12-30
render: v2
topics: [power-bi, data-governance, semantic-model, content-endorsement, fabric-tenant-settings, fabric-workspace]
video: hG87gCbmqkk
video_title: "Power BI Governance: Scaling Self-Service Without the Chaos"
video_date: 2026-12-28
keypoints:
  - "Microsoft's Fabric adoption roadmap describes three content ownership models: business-led self-service, managed self-service and enterprise."
  - "In managed self-service, a central team owns the data and semantic models, while business users own the reports and dashboards."
  - "Row-level security restricts only users with the Viewer role in a Power BI workspace, not Admins, Members or Contributors."
  - "Anyone with write permission can promote a Power BI item, except dashboards. Only users specified by a Fabric administrator can certify one."
  - "Tenant settings that control Power BI features can help establish governance policies, but Microsoft says they are not a security measure."
  - "The Power BI activity log provides up to 28 days of data, so longer audit trails require you to extract and store it."
faq:
  - q: "How many Fabric administrators should a company have?"
    a: "Microsoft recommends choosing two to four, because the role is highly privileged. For people who need it only occasionally, Microsoft suggests Privileged Identity Management, which assigns the role just in time and lets it expire. Administrators also shouldn't change tenant settings on their own decision."
  - q: "Should every user be allowed to create Power BI workspaces?"
    a: "Microsoft calls this a data culture and governance decision. The Create workspaces tenant setting can allow everybody, nobody or specific security groups. My recommendation: allow a group of trained creators from all departments, so that IT doesn't become the bottleneck."
  - q: "Who should certify Power BI content?"
    a: "Name a small group of reviewers who know the business definitions and can check the model. A Fabric administrator must enable certification and specify who may certify. My recommendation: the person who built a model shouldn't be the only one who certifies it."
  - q: "Can users still export data if I turn off the export setting?"
    a: "Possibly, yes. Microsoft says the Export data setting doesn't restrict a user's permissions on the semantic model. Someone with read access can still query the model and might save the results another way. Control access to the data itself and treat the setting as guidance."
---

Power BI governance is the set of rules that decides who may own, publish, certify and change Power BI content. To set it up for self-service BI, choose an ownership model for each data area, translate it into workspaces and roles, define who certifies, restrict risky tenant settings and monitor what people actually do.

## Which Power BI governance model fits self-service BI?

Managed self-service is the best starting point for data that several departments share. Microsoft's Fabric adoption roadmap describes three content ownership models.

| Model | Who owns the data and semantic models? | Who owns the reports? | Use it for (my recommendation) |
|---|---|---|---|
| Business-led self-service | Business unit | Business unit | Local questions with a small audience |
| Managed self-service | Central team | Business creators | Shared figures such as revenue or headcount |
| Enterprise | Central team | Central team | Critical or heavily regulated reporting |

Ownership can move. Microsoft names typical triggers for a handover to a central team: many people use a solution, it supports critical decisions, or the business unit no longer has the time or expertise.

## How do you set up Power BI governance step by step?

Work from ownership to monitoring. The order is my recommendation:

1. Choose an ownership model for each data area.
2. Put shared semantic models in a central workspace.
3. Assign workspace roles through security groups.
4. Name the people who may certify content.
5. Decide the tenant settings and who may change them.
6. Compare the rules with actual use every month.

Start where data entropy is worst. Data entropy is the gradual drift into duplicate models and conflicting definitions. To find it, list all semantic models and count how many calculate the same key figure.

## How do you create a single source of truth in Power BI?

Put shared semantic models in a central workspace, and let departments build reports on them from their own workspaces. The video calls this hub and spoke. Microsoft describes the same split as "discipline at the core and flexibility at the edge".

1. **Separate the workspaces.** Keep shared models in one workspace and departmental reports in others.
2. **Name two owners per model.** My recommendation: a business owner for the definition and a technical owner for refresh and performance, plus a backup for each.
3. **Grant Build permission.** Report creators need it to build on a model. The setup is covered in [shared semantic models, Build permission and certification](https://www.m365.fm/community/u/mirko-p/blog/power-bi-shared-semantic-model-build-permission-certify/).
4. **Endorse the model.** Anyone with write permission can promote an item, except dashboards. Only users specified by a Fabric administrator can certify it.

*Promoted* means the creator considers the item ready for reuse. *Certified* means an authorized reviewer confirmed that it meets the organization's quality standards.

## Which Power BI workspace role should each user get?

Give each person the lowest role that covers their task, assigned through security groups.

| Role | Can do | Give it to |
|---|---|---|
| Viewer | View and interact with content | Readers with workspace access |
| Contributor | Create, edit and delete content | Report and model creators |
| Member | Also publish apps and add users, except as Admins | Content leads |
| Admin | Also remove users and delete the workspace | At least two people |

The last column is my recommendation, except for the two admins: Microsoft recommends at least two, so that one can act as a backup.

The video needs correcting on two points:

- **Row-level security.** The video says rules defined in the hub are inherited everywhere. Learn says row-level security restricts only Viewers. If report creators must see filtered data, don't make them Contributors in the hub. Grant Build instead, on its own or with the Viewer role.
- **Leavers.** The video says removing someone from Entra strips every Power BI permission. Learn is more precise: a disabled user can't access content, but the permission records remain until the account is permanently deleted.

## Which Power BI tenant settings matter most for governance?

Decide the three settings below first. Restrict only what you need to: Microsoft recommends the lightest governance model that meets your objectives.

- **Create workspaces:** everybody, nobody or specific security groups.
- **Publish to web:** Microsoft strongly recommends enabling it only for a very limited set of users.
- **Use semantic models across workspaces:** the hub model depends on it. Users still need Build permission.

Open **OneLake catalog** > **Govern** > **Configurations** > **Tenant settings**. Where that isn't available yet, use **Settings** > **Admin portal** > **Tenant settings**. Changes can take up to 15 minutes.

Tenant settings that control Power BI features aren't a security measure. Sensitivity labels have limits too: in the Power BI service they don't affect access, and they aren't applied to CSV exports.

## Who decides what in Power BI governance?

Business owners decide definitions, named reviewers certify, and a governance board decides tenant settings and capacity. That split is my recommendation. Microsoft says Fabric administrators shouldn't decide on tenant settings alone.

| Decision | Who decides | Who carries it out |
|---|---|---|
| Definition of a key figure | Business owner | Technical owner |
| Certification | Named reviewers | Named reviewers |
| Tenant setting | Governance board | Fabric administrator |
| New workspace on capacity | Governance board | Capacity admin |

For capacity decisions, the Fabric Capacity Metrics app shows 14 days of compute use. Capacity admins can also set surge protection, which rejects new background operations above a threshold and can cap the compute of a single workspace. Interactive operations can still be delayed or rejected. To fully protect critical solutions, Microsoft advises isolating them in their own capacity.

## How do deployment pipelines and gateways fit into governance?

Deployment pipelines control how content moves between stages such as development, test and production. Data gateways control how the Power BI service reaches on-premises sources.

**Pipelines:** Deploying requires the pipeline admin permission plus at least Contributor in the workspaces involved. Pipelines don't copy data, permissions, refresh schedules, credentials or endorsement, so you have to certify the production item itself. The steps are in [how to use Fabric deployment pipelines](https://www.m365.fm/community/u/mirko-p/blog/use-fabric-deployment-pipelines-promote-dev-test-production/).

**Gateways:** The video says pipeline rules swap gateway clusters automatically. Deployment rules can change data sources and parameters, but Learn says you map the gateway manually in the target item after the first deployment, and later deployments keep that mapping. Gateway permissions are managed separately from workspace roles. For self-service, Microsoft strongly recommends a central gateway in standard mode. See [what a Power BI gateway is](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-bi-gateway/).

## How do you monitor Power BI governance?

The admin monitoring workspace contains a Govern report on inventory, sharing, endorsement and label coverage, refreshed once a day.

The Power BI activity log provides up to 28 days of data, so extract and store it if you need a longer history. My monthly checklist:

1. Workspaces without two current admins
2. Certified items without a named owner
3. New Publish to web codes
4. Changed tenant settings (`UpdatedAdminFeatureSwitch`)

For the technical side, see [how to audit lineage and access drift](https://www.m365.fm/community/u/mirko-p/blog/audit-power-bi-semantic-model-lineage-access-drift/).

## Sources

- [Fabric adoption roadmap: Content ownership and management](https://learn.microsoft.com/en-us/power-bi/guidance/fabric-adoption-roadmap-content-ownership-and-management)
- [Fabric adoption roadmap: Governance](https://learn.microsoft.com/en-us/power-bi/guidance/fabric-adoption-roadmap-governance)
- [Managed self-service BI usage scenario](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-usage-scenario-managed-self-service-bi)
- [Roles in workspaces in Power BI](https://learn.microsoft.com/en-us/power-bi/collaborate-share/service-roles-new-workspaces)
- [Row-level security in Power BI](https://learn.microsoft.com/en-us/fabric/security/service-admin-row-level-security)
- [Endorsement overview](https://learn.microsoft.com/en-us/fabric/governance/endorsement-overview)
- [About tenant settings](https://learn.microsoft.com/en-us/fabric/admin/about-tenant-settings)
- [Workspace tenant settings](https://learn.microsoft.com/en-us/fabric/admin/portal-workspace)
- [Content creator security planning](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-security-content-creator-planning)
- [Tenant administration planning](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-tenant-administration)
- [Sensitivity labels in Power BI](https://learn.microsoft.com/en-us/fabric/enterprise/powerbi/service-security-sensitivity-label-overview)
- [Surge protection](https://learn.microsoft.com/en-us/fabric/enterprise/surge-protection)
- [Fabric Capacity Metrics app](https://learn.microsoft.com/en-us/fabric/enterprise/metrics-app)
- [Understand the deployment process](https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/understand-the-deployment-process)
- [Create deployment rules](https://learn.microsoft.com/en-us/fabric/cicd/deployment-pipelines/create-rules)
- [Admin monitoring workspace](https://learn.microsoft.com/en-us/fabric/admin/monitoring-workspace)
- [Tenant-level auditing](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-auditing-monitoring-tenant-level-auditing)
