---
title: "AI-Ready Cloud Migration: Why Lift and Shift Falls Short"
summary: "An AI-ready cloud migration fixes data, permissions and governance while moving workloads. Why lift and shift falls short and the checks to add to your plan."
status: approved
publish: true
author: mirko-p
date: 2026-12-16
render: v2
topics: [cloud-migration, lift-and-shift, data-governance, purview, azure-policy, managed-identity]
video: 0-yrv9yhD78
video_title: "Why Your Cloud Migration is an AI Disaster Waiting to Happen"
video_date: 2026-12-05
keypoints:
  - "In the Cloud Adoption Framework, rehost changes only the hosting location and does not fix existing performance or reliability problems."
  - "Microsoft says AI workloads do not need a different Azure landing zone architecture or governance model; the existing baseline is extended where AI services add requirements."
  - "Microsoft 365 Copilot only surfaces organizational data to which individual users have at least view permissions, so migrated permissions decide what AI can show."
  - "Data lineage in Microsoft Purview describes where data comes from and how it moves across the data estate, which supports compliance and impact analysis."
  - "Azure Policy compares resource properties to business rules and can enforce tags, deny non-compliant deployments and remediate existing resources."
  - "Managed identities replace secrets such as access keys or passwords, and you don't manage their credentials, which aren't even accessible to you."
faq:
  - q: "Do I need a separate landing zone for AI workloads?"
    a: "No. Microsoft's Cloud Adoption Framework says AI workloads use the same Azure landing zone principles as other workloads, and organizations generally don't need AI-specific management groups. Platform teams add Azure Policy definitions for the AI services they approve and check region support for the models they need."
  - q: "Do I need a complete data strategy before starting with AI?"
    a: "No. Microsoft states that AI doesn't require an entirely new data strategy before adoption begins. You do need to identify the data each AI use case requires and make sure you can access it securely and govern it. Start with the data sets your first use case touches."
  - q: "Is rehosting always the wrong choice if we plan to use AI later?"
    a: "Not always. Rehost is valid when you need minimal disruption, for example to exit a data center on a deadline. Microsoft notes that if a workload has modernization planned in the next year or two, funding that work as part of the migration is often the better choice."
  - q: "Which data should I clean up first before rolling out Copilot?"
    a: "Start with content that is broadly shared and sensitive at the same time: old sites, shares and groups with wide read access. Copilot respects existing permissions, so narrowing access and applying sensitivity labels there addresses the content most likely to be overshared."
---

An AI-ready cloud migration moves workloads to Azure and, in the same project, fixes the data structure, permissions and governance that AI depends on. Plain lift and shift (rehost) changes only where servers run. It carries over old access groups, untagged resources and undocumented data flows, and AI tools then work on top of that mess. The fix is not a second project: add inventory, re-permissioning, governance as code and AI monitoring to each migration wave.

## Why does lift and shift fail AI readiness?

Lift and shift fails AI readiness because it preserves every existing problem and adds no data or governance improvements. In the Microsoft Cloud Adoption Framework (CAF), rehost changes "the hosting location only" and doesn't fix existing performance or reliability problems.

That is fine when the goal is closing a data center quickly. It becomes a problem as soon as someone connects AI to the migrated estate, because AI reads data across silos. Three things carry over unchanged:

- **Permissions:** Microsoft 365 Copilot only surfaces organizational data to which individual users have at least view permissions. If a decades-old group with broad read access moves one-to-one, every member can now ask an AI to summarize that content.
- **Data structure:** duplicated stores, inconsistent schemas and missing metadata migrate as they are. AI answers built on them can be just as inconsistent.
- **Governance:** manual compliance checks and spreadsheets don't scale with the rate at which AI creates and recombines data.

For more on the identity and content side, see [SharePoint information architecture for Copilot](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-information-architecture-for-copilot/).

## Which migration strategy works best for an AI-ready cloud migration?

The best strategy depends on the workload, but an AI-ready cloud migration rarely uses rehost alone for data-heavy systems. CAF lists five migration strategies:

| Strategy | What changes (CAF) | Fit for AI plans |
|---|---|---|
| Rehost | The hosting location only | Fast exit, but no data or governance gain |
| Replatform | The hosting platform, with small code changes | Good for databases moving to PaaS |
| Refactor | The code, with the same architecture | Useful when apps need cloud SDKs and better observability |
| Rearchitect | The architecture and the code | For apps that should consume AI services directly |
| Rebuild | The whole solution | When the workload is reimagined with PaaS or AI |

Before choosing a strategy, CAF rationalizes each workload as Retire, Retain, Replace or Migrate. Replace covers moving to SaaS, and CAF names simpler operations through SaaS or AI services as its business driver. CAF also notes that a workload with modernization planned in the next year or two is often better served by funding that modernization during the migration.

My rule of thumb: rehost servers that only run legacy apps, but never rehost the data platforms your first AI use cases need without at least classifying and re-permissioning them.

## What does data readiness for AI mean?

Data readiness means you know what your data is, where it came from and who can use it. Microsoft's CAF guidance says organizations must identify the data each AI capability requires and ensure they can access it securely and govern it appropriately. It also says AI doesn't require an entirely new data strategy before adoption begins.

Three properties matter:

1. **Structure:** consistent schemas and metadata so systems can find and join data. Microsoft Fabric is an analytics platform for end-to-end data workflows, and OneLake is its centralized, logical data lake that allows zero-copy reuse of data.
2. **Lineage:** in Microsoft Purview, data lineage is the lifecycle that spans the data's origin and where it moves over time. It supports root-cause tracing, compliance and impact analysis.
3. **Classification and protection:** sensitivity labels travel with content. When a label applies encryption, users need the EXTRACT usage right as well as VIEW for AI apps to return the data.

My practical test: if you can't trace the origin, transformations and access rights of your ten most important data sets within an hour, the estate is not ready for AI.

## How do you plan an AI-ready cloud migration? Five steps

Add these steps to the migration plan instead of running them as a separate AI project afterward.

### Step 1: Inventory and classify before you move

Run discovery for servers and data together. Find orphaned storage accounts, shadow databases and file shares, then decide per item: retire, consolidate or migrate. The [Azure Migrate planning guide](https://www.m365.fm/community/u/mirko-p/blog/azure-migrate-planning-discover-assess-waves/) covers the server side.

### Step 2: Re-permission instead of copying groups

Don't replicate on-premises groups one-to-one. Rebuild access around current roles, remove broad read groups and use managed identities for workload-to-service access. A managed identity replaces secrets such as access keys or passwords, and its credentials aren't accessible to you.

### Step 3: Write governance as code

Azure Policy evaluates resources against business rules written as JSON policy definitions. Use it to enforce tags, allowed regions and approved services. Microsoft recommends starting with `audit` or `auditIfNotExists` before switching to enforcing effects such as `deny`, `modify` or `deployIfNotExists`. Azure Policy can also remediate existing non-compliant resources in bulk.

### Step 4: Fit AI into the existing landing zone

Microsoft states that AI workloads don't require a different [Azure landing zone](https://www.m365.fm/community/u/mirko-p/blog/what-is-an-azure-landing-zone/) architecture or governance model. Platform teams start from the baseline policies and add Azure Policy definitions for approved AI services, such as Microsoft Foundry models and Azure AI Search. Because model availability and capacity vary by region, identify supported regions first and check them against data residency rules.

### Step 5: Monitor AI data use continuously

Use Data Security Posture Management (DSPM) in Microsoft Purview, or Data Security Posture Management for AI (classic), to discover, secure and apply compliance controls to AI usage across the organization.

## Lift and shift vs AI-ready cloud migration: what's the difference?

| Area | Lift and shift | AI-ready migration |
|---|---|---|
| Goal | Move fast, close data centers | Move and make data usable for AI |
| Permissions | Copied as is | Rebuilt around roles, least privilege |
| Data | Moved as is | Inventoried, classified, consolidated |
| Governance | Documents and manual checks | Azure Policy and labels, enforced automatically |
| Success metric | Percentage of servers moved | Share of data sets with owner, label and lineage |

My recommendation: keep the migration timeline, but make classification, re-permissioning and policy part of each wave's definition of done. That costs some speed per wave but saves a second project later. For why strategies stall on unclear goals, see [why a cloud adoption strategy fails](https://www.m365.fm/community/u/mirko-p/blog/cloud-adoption-strategy-why-it-fails/).

## Sources

- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/plan/select-cloud-migration-strategy
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/ai/ready
- https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy
- https://learn.microsoft.com/en-us/purview/concept-data-lineage
- https://learn.microsoft.com/en-us/purview/ai-microsoft-purview
- https://learn.microsoft.com/en-us/fabric/fundamentals/microsoft-fabric-overview
- https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview
- https://learn.microsoft.com/en-us/azure/governance/policy/overview
