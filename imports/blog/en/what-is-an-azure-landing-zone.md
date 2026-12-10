---
title: "What Is an Azure Landing Zone? Design Areas, Types, First Steps"
summary: "An Azure landing zone is a governed multi-subscription Azure foundation: management groups, policy, networking and identity set up before workloads arrive."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-landing-zone, cloud-adoption-framework, azure-management-group, azure-policy, azure-subscription]
video: OHeZEhR-6tw
video_title: "What is an Azure Landing Zone? (Explained in Plain English)"
video_date: 2026-10-21
keypoints:
  - "An Azure landing zone is an architecture for governing, securing and scaling a multi-subscription Azure environment, not a product you switch on."
  - "Microsoft splits it into one platform landing zone per Microsoft Entra tenant and one workload landing zone per workload."
  - "The Cloud Adoption Framework defines eight design areas, from Azure billing and Microsoft Entra tenant to platform automation and DevOps."
  - "Azure Policy assigned at management group scope is inherited by every subscription below it, which makes governance enforceable."
  - "Subscriptions, not resource groups, are the primary unit of workload management and scale in a landing zone."
  - "Microsoft recommends the Azure Landing Zones IaC Accelerator with Bicep or Terraform; the portal accelerator is the fallback without IaC skills."
faq:
  - q: "Is an Azure landing zone the same as the Cloud Adoption Framework?"
    a: "No. The Cloud Adoption Framework is Microsoft's overall guidance for cloud adoption. The landing zone is the part of its Ready phase that describes the actual Azure environment: management groups, subscriptions, policies, networking and identity."
  - q: "Do small organizations need an Azure landing zone?"
    a: "They need the decisions, not necessarily the full hierarchy. Even with two or three subscriptions, a management group, a few policies, central logging and a planned IP range prevent cleanup work later on. Keep it small and grow it when a second team or a regulated workload appears."
  - q: "Can I apply a landing zone to an existing Azure environment?"
    a: "Yes. Microsoft documents transition scenarios for existing environments, for example a single subscription without management groups or an existing management group structure. A common path is to create the target hierarchy, move subscriptions in, and run policies in audit first so you see the impact before anything gets blocked."
  - q: "Should dev, test and production get their own management groups?"
    a: "Microsoft advises against it. Create separate subscriptions for each environment inside the same management group instead, and use a sandbox management group for experiments that must stay isolated from real workloads."
---

An Azure landing zone is a pre-planned, multi-subscription Azure environment where governance, security, networking and identity are set up before any workload arrives. Microsoft defines it as "a proven and flexible architecture for governing, securing, and scaling" Azure. It's an architecture you build, mostly from code, and there's no single portal button that creates one.

In practice, every new subscription lands in a place where policy, logging, network and access are already decided, so workload teams can deploy without rebuilding the basics. This article covers what a landing zone contains, how platform and workload landing zones differ, and how to start without spending six months on design.

## What are the two types of Azure landing zones?

An Azure landing zone has two components: one platform landing zone and many workload landing zones. Each is a set of Azure subscriptions placed in a management group hierarchy that passes policies down to them.

- **Platform landing zone:** the shared foundation for governance, security and shared resources. Microsoft says most organizations should have only one per Microsoft Entra tenant.
- **Workload landing zone:** the subscriptions where workload teams deploy their resources inside the platform's guardrails. Each workload has a single workload landing zone. Older docs and many blogs call these *application landing zones*; current Microsoft Learn pages use *workload*.

The core idea: a subscription, not a resource group, is the unit you hand to a team. Microsoft states that "subscriptions, not resource groups, are the primary units of workload management and scale." Policy, budgets, access and networking attach to that subscription.

## What are the eight Azure landing zone design areas?

The design areas are the eight decisions you make before deploying anything. The Cloud Adoption Framework splits them into environment and compliance areas.

| Design area | Group | The question it answers |
|---|---|---|
| Azure billing and Microsoft Entra tenant | Environment | Which agreement, tenant and billing structure do we use? |
| Identity and access management | Environment | Who gets access, and how is privilege controlled? |
| Resource organization | Environment | How are management groups and subscriptions laid out? |
| Network topology and connectivity | Environment | Hub-and-spoke or Virtual WAN, and how do we reach on-premises? |
| Security | Compliance | What is the security baseline across all subscriptions? |
| Management | Compliance | Where do logs, monitoring and backup live? |
| Governance | Compliance | Which rules does Azure Policy enforce, and where? |
| Platform automation and DevOps | Compliance | How do we deploy and change the platform as code? |

My rule of thumb: if you can't answer the question in the right column in one sentence, that area isn't designed yet.

## How does the management group hierarchy work?

Management groups sit above subscriptions, and policy or role assignments made on a group apply to everything below it. The Microsoft reference hierarchy uses an intermediate root group with these children:

- **Platform** with Management, Connectivity and Identity, plus a Security group for SIEM tooling such as Microsoft Sentinel
- **Landing zones** with Corp, Online and Local
- **Sandboxes** for isolated experiments
- **Decommissioned** for subscriptions on their way out

A management group tree supports up to six levels of depth, but Microsoft recommends staying at three to four. It also says not to create management groups for production, test and development. Put those into separate subscriptions in the same group instead. For the governance side of this, see [Azure Policy](https://www.m365.fm/entity/azure-policy/) and [management groups](https://www.m365.fm/entity/azure-management-group/).

## How does Azure Policy enforce a landing zone?

Azure Policy turns written rules into rules the platform enforces. You assign a policy or initiative once at a management group, and every subscription underneath inherits it. Three effects do most of the work:

- **deny** blocks a create or update request that breaks the rule, for example a disallowed region.
- **audit** reports non-compliant resources without blocking them.
- **deployIfNotExists** runs a template deployment when a required setting is missing, such as diagnostic settings that send logs to Log Analytics. It needs a managed identity, and existing resources need a remediation task.

My recommendation: assign new policies in audit first, read the compliance results for a few weeks, then switch the important ones to deny. Microsoft also advises keeping the number of assignments at the root management group low, because inherited policies are harder to debug the higher they sit.

## What is the difference between hub-and-spoke and Virtual WAN?

Both connect workload networks (spokes) to shared services such as Azure Firewall and VPN or ExpressRoute gateways. Hub-and-spoke gives you full control over routing; Virtual WAN is Microsoft-managed and fits global, branch-heavy networks.

Microsoft points to Virtual WAN if you need global connectivity across several regions and on-premises sites, SD-WAN integration or more than 30 branch sites with native IPsec termination, or transitive routing between VPN and ExpressRoute. A traditional hub-and-spoke fits fewer than 30 site-to-site tunnels and teams that want to configure routing themselves.

Plan IP ranges up front. Azure now lets you resize the address space of a peered virtual network without downtime, so growing a spoke is less painful than it used to be. Keep in mind: resizing helps you grow, but it doesn't untangle ranges that already clash with the hub, another spoke or on-premises.

## How do you deploy an Azure landing zone?

Microsoft lists three options for the platform landing zone:

1. **Azure Landing Zones IaC Accelerator (recommended):** Bicep or Terraform based on Azure Verified Modules, with Azure DevOps or GitHub pipelines.
2. **Azure Verified Modules on their own:** building blocks if you assemble your own deployment.
3. **Portal accelerator:** a visual deployment for teams without IaC skills. Microsoft says it offers less flexibility and recommends moving to IaC when possible.

For workload landing zones, Microsoft recommends **subscription vending**: an automated process that issues subscriptions to workload teams, places them in the right management group, creates a budget, sets up a virtual network peered to the hub and assigns access. Microsoft provides Bicep and Terraform vending modules.

## What should a minimal first landing zone include?

Start with the smallest version that is still governed, then onboard one real workload and learn from the friction.

My recommendation for a first iteration:

- The reference management group hierarchy, even if most groups stay empty
- A few policies: allowed regions, required tags, encryption, diagnostic settings
- One hub virtual network, one spoke, and a documented IP plan
- One central Log Analytics workspace, which Microsoft recommends unless RBAC, data sovereignty or retention rules require separate ones. The [Log Analytics beginner's guide](https://www.m365.fm/community/u/mirko-p/blog/what-is-log-analytics-azure-monitor-beginners-guide/) explains the workspace model.
- Microsoft Defender for Cloud across all subscriptions

Three mistakes show up again and again: designing every edge case before shipping anything, deploying with no guardrails at all, and treating the landing zone as a one-time project. Shared services like the firewall or ExpressRoute gateway belong in the platform subscriptions, never in a workload subscription. Treat the landing zone like a product with an owner and a backlog. If you are still sorting out where the landing zone sits in Microsoft's frameworks, read [Azure CAF vs WAF](https://www.m365.fm/community/u/mirko-p/blog/azure-caf-vs-waf-cloud-adoption-vs-well-architected/).

## Sources

- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-areas
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/resource-org-management-groups
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/implementation-options
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/subscription-vending
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/management-platform
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/define-an-azure-network-topology
- https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-peering-overview
- https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effects
- https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-deploy-if-not-exists
