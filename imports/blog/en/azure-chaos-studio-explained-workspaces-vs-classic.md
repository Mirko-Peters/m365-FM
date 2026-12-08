---
title: "Azure Chaos Studio Explained: Workspaces, Scenarios and Safety"
summary: "Azure Chaos Studio is Microsoft's managed chaos engineering service: it injects real faults into Azure resources so you can prove your app survives outages."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-chaos-studio, chaos-engineering, managed-identity, azure-well-architected-framework, availability-zones]
video: QymbNYEi950
video_title: "Azure Chaos Studio   Simply Explained"
video_date: 2026-10-31
keypoints:
  - "Azure Chaos Studio is a managed Azure service for chaos engineering that injects real faults, such as VM shutdowns or CPU pressure, into your resources."
  - "Chaos Studio Workspaces is the current resource model. Experiments (classic) receives only critical fixes, such as security updates, and no new features."
  - "A Workspace is scoped to a subscription, resource group or service group, discovers supported resources and runs preconfigured Scenarios made of Actions."
  - "Every Action runs under a managed identity, never under your personal credentials, so the roles you grant that identity define the blast radius."
  - "Workspaces and Scenarios are in public preview, and Microsoft states the preview isn't meant for production use."
  - "Classic experiments are still needed for dynamic targeting, scheduled runs, customer-managed keys and most in-guest agent faults."
faq:
  - q: "Does Azure Chaos Studio simulate failures or cause real ones?"
    a: "It causes real ones. A VM shutdown fault shuts the VM down through Azure Resource Manager, and CPU pressure really loads the processor. That is why Microsoft builds in a layered permission model and why you should start in a preproduction environment."
  - q: "Do I need to install an agent on my virtual machines?"
    a: "Only for in-guest faults such as CPU or memory pressure. Service-direct faults run through the Azure management API without an agent. In Workspaces, Chaos Studio installs the agent extension automatically when an agent-based Scenario starts and leaves it installed afterward, but the VM needs a managed identity and public outbound connectivity to Chaos Studio."
  - q: "Can I run Chaos Studio from a CI/CD pipeline?"
    a: "Yes. Microsoft lists continuous validation as a use case and suggests running Scenarios or experiments as deployment gates. For Workspaces you can start a Scenario with the az chaos CLI and define Scenarios as Bicep or ARM resources. PowerShell doesn't support Workspaces. Deploying a Scenario template doesn't start a run, so the pipeline needs a separate start step."
  - q: "Should I migrate my existing classic experiments now?"
    a: "Migrate the ones the Scenario catalog already covers, and keep the rest in classic for now. Microsoft recommends running each replacement Scenario in preproduction and comparing its report with the classic execution details before you delete the old experiment, its role assignments and unused targets."
---

Azure Chaos Studio is Microsoft's managed service for chaos engineering and resilience testing on Azure. It injects real, controlled faults into your resources, such as shutting down a virtual machine, failing over a database or loading a CPU, so you can check with evidence whether your application stays available when a component fails.

The concept is simple, but the product has changed. Microsoft's current resource model is Chaos Studio Workspaces, in public preview. The model most tutorials show, built from targets, steps and branches, is now called Experiments (classic). This guide explains both models, which one to use and how to stay safe.

## What is Azure Chaos Studio used for?

Azure Chaos Studio is used to prove resilience before an outage proves the opposite. You state a hypothesis, inject a failure and observe whether monitoring, failover and scaling behave as designed.

Microsoft names five use cases:

- **Incident reproduction:** recreate a past failure pattern to verify the fix.
- **Game days:** run Scenarios against a preproduction environment before a major event.
- **Business continuity testing:** validate failover behavior and recovery time objectives.
- **Continuous validation:** use Scenarios or experiments as deployment gates in CI/CD to catch resilience regressions.
- **Compliance evidence:** Scenario reports can serve as supporting evidence for operational resilience frameworks such as DORA.

[Chaos engineering](https://www.m365.fm/entity/chaos-engineering/) is not random destruction. It is a repeatable experiment with a defined scope. It fits the Reliability pillar of the [Azure Well-Architected Framework](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-azure-well-architected-framework-five-pillars/), which asks you to test failure modes rather than assume them.

## How does Azure Chaos Studio work?

Chaos Studio disrupts resources in one of two ways: it calls Azure APIs through a managed identity, or it runs an in-guest agent inside a VM. The fault is real, not simulated.

There are two kinds of faults:

- **Service-direct faults** run against a resource through its management API, with no agent. Examples: shutting down a VM, triggering a SQL Database failover or flushing a Redis cache.
- **Agent-based faults** run inside a VM or virtual machine scale set and inject in-guest failures such as CPU pressure, memory pressure or process kills.

## What is the difference between Chaos Studio Workspaces and Experiments (classic)?

Workspaces is the current resource model, and Experiments (classic) is the legacy model it replaces. Microsoft no longer adds features to classic and ships only critical fixes, such as security updates. No retirement date is published.

| | Experiments (classic) | Chaos Studio Workspaces |
|---|---|---|
| Setup | Enable a target and capabilities on each resource | Scope a Workspace to a subscription, resource group or service group; resources are discovered |
| Test definition | Experiment built from steps (sequential), branches (parallel) and actions | Scenario from a template or the Scenario designer; Actions sequenced with `runAfter` |
| Identity | Managed identity and role assignments per experiment | One Workspace identity executes the Actions; missing permissions are reported when you save a Scenario |
| Agent | Installed by you on each VM | Installed automatically when the run starts and left installed afterward |
| Region | Targets co-located with resources | Workspace can act on resources in any Azure region |
| Results | Experiment execution details | Scenario report with action summary, timeline and execution flow |
| Status | Legacy, critical fixes only | Current model, public preview |

The classic model still covers things Workspaces doesn't yet. Microsoft lists dynamic targeting, scheduled runs, customer-managed keys, PowerShell, AKS Chaos Mesh faults, and agent-based faults other than CPU and physical memory pressure as not available in Workspaces.

My recommendation: build new tests in Workspaces, and keep a classic experiment only where you need one of those gaps closed.

## Which Azure resources can Chaos Studio test?

Chaos Studio tests resources such as virtual machines, scale sets, AKS clusters, SQL Database, Azure Cache for Redis and networking components. The exact list depends on the model.

In Workspaces, Microsoft describes Scenarios for zone and networking outages, database failovers, cache stampedes and messaging disruptions. Agent-based Scenarios support only CPU pressure and physical memory pressure, on Windows and Linux VMs and scale sets that have a managed identity. Arm-based VM sizes and VMs restricted to private networking aren't supported for agent Scenarios yet. For AKS, the Chaos Studio AKS extension, in a separate limited preview for allow-listed subscriptions, adds pod delete, pod CPU hog, pod memory hog, pod network latency and pod network loss.

## Is Azure Chaos Studio safe to use in production?

Only with care. Chaos Studio performs real actions, and Microsoft states that Workspaces and Scenarios are in public preview and the preview isn't meant for production use.

The built-in safety layers are about permissions:

1. **Identity:** Actions run under a managed identity, never under your personal credentials. A system-assigned identity is deleted with its Workspace; a user-assigned identity can be shared across Workspaces.
2. **Least privilege:** in classic, an experiment identity without permission on a resource can't run a fault against it. In Workspaces, you exclude resources from a Scenario to protect them.
3. **Opt-in faults (classic):** if a target or the capability for a fault isn't enabled, the experiment fails without affecting the resource.
4. **Role separation (classic):** built-in roles split duties, for example Chaos Studio Operator can run experiments but can't create them or manage targets.

Microsoft also warns that causing failures can have more impact than intended.

My rule of thumb: start with one fault against one resource in a dev or staging environment, confirm your alerts fire and that someone can cancel the run, then widen the scope. Pair each test with good observability. If an alert doesn't fire during a planned failure, it won't fire during a real one. The [Azure Copilot observability agent](https://www.m365.fm/community/u/mirko-p/blog/azure-copilot-observability-agent-incident-investigation-explained/) can help with the investigation side afterwards.

## How do you run your first Chaos Studio Scenario?

Create a Workspace, grant its identity the required roles, pick a Scenario and run it in preproduction. Then read the Scenario report.

A classic first hypothesis: "If one [availability zone](https://www.m365.fm/entity/availability-zones/) is lost, the load balancer routes traffic to the remaining instances and the app stays available." Run a zone-outage Scenario against a zone-redundant scale set and watch three things: whether users notice, whether alerts fire, and whether the remaining capacity absorbs the load. The last point is the one teams most often miss. An app that survives a zone outage at 100% CPU is technically up but practically down.

If you're moving from classic, Microsoft's migration path is: create the Workspace, grant roles, confirm discovery, configure Actions and exclusions, run the Scenario, compare its report with the old experiment, then delete the experiment, its role assignments and unused targets.

## Sources

- [What is Azure Chaos Studio?](https://learn.microsoft.com/azure/chaos-studio/chaos-studio-overview)
- [Chaos Studio Workspaces overview](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-workspaces-overview)
- [Move from Experiments (classic) to Chaos Studio Workspaces](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-migrate-from-classic)
- [Chaos Studio Scenarios](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-scenarios)
- [Chaos Studio Workspaces limitations and known issues](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-workspaces-limitations)
- [Azure Chaos Studio limitations and known issues (classic)](https://learn.microsoft.com/en-us/azure/chaos-studio/chaos-studio-limitations)
- [Permissions and security in Azure Chaos Studio](https://learn.microsoft.com/azure/chaos-studio/chaos-studio-permissions-security)
- [Chaos experiments (classic)](https://learn.microsoft.com/azure/chaos-studio/chaos-studio-chaos-experiments)
