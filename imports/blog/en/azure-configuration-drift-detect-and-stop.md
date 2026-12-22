---
title: "Azure Configuration Drift: How to Detect It and Stop It"
summary: "Azure configuration drift is detected by comparing code with live resources: run what-if or stack what-if, query Resource Graph changes, enforce Azure Policy."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [resource-drift, infrastructure-as-code, azure-deployment-stacks, bicep-what-if, azure-policy, azure-resource-graph]
video: Wo1w3EYTJCw
video_title: "The Death of ClickOps: Why Manual Cloud Changes Are a Liability"
video_date: 2026-12-08
keypoints:
  - "Configuration drift is when the current state of an Azure resource differs from the template and parameters that were used to deploy it."
  - "Bicep what-if predicts how resources will change if a file is deployed and makes no changes to existing resources."
  - "Deployment stacks what-if compares a stack's template with the current state of its managed resources and reports changes made outside the stack."
  - "Stacks what-if is a point-in-time check: it does not watch for changes and does not show who made a change or when."
  - "Azure Resource Graph records a change resource for every create, update and delete, including a changedBy field for who initiated it."
  - "Azure Policy reevaluates assignments once every 24 hours; existing non-compliant resources are fixed through remediation tasks, not automatically."
  - "Deployment stack deny settings DenyDelete and DenyWriteAndDelete block changes to managed resources for everyone except up to five excluded principals."
faq:
  - q: "Does redeploying my Bicep file remove configuration drift?"
    a: "It resets the properties your file defines back to the declared values. Resources or child resources that are not in the file, such as an extra NSG rule added in the portal, can stay untouched. Run what-if before the redeploy so you know what will be overwritten and nobody's emergency fix disappears without a conversation."
  - q: "Why does what-if show changes I never made?"
    a: "Microsoft documents this as noise. Properties set as defaults during deployment, default values changed in newer API versions, and expressions that what-if can't evaluate, such as utcNow() or reference(), can appear as changes. For deployment stacks created or updated on or after August 13, 2026, a stored baseline filters most of that noise out."
  - q: "Can I see who caused the drift?"
    a: "Not with what-if. Query the resourcechanges table in Azure Resource Graph: changeAttributes holds changedBy, clientType and a timestamp, so you can see whether a change came from the portal, a pipeline or a platform process. Change records should be available in less than five minutes."
  - q: "Is Azure Policy enough to prevent drift on its own?"
    a: "No. Policy enforces rules such as no public storage access, but it does not know what your template says the value should be. It complements what-if and deployment stacks: Policy blocks forbidden states, while the code comparison catches every other deviation from the declared configuration."
---

Azure configuration drift is the gap between what your infrastructure code declares and what actually runs in Azure. You detect it by comparing the two: run Bicep what-if or deployment stacks what-if against your templates, query Azure Resource Graph for who changed what, and use Azure Policy and stack deny settings so the same drift cannot come back.

Drift almost always starts with a portal click. Someone opens a port in a network security group at 11 p.m. to test a theory and promises to remove it tomorrow. The template still says the port is closed, Azure says it is open, and nobody notices until an audit or an incident.

## What is configuration drift in Azure?

Configuration drift is when the current state of a resource differs from the template and parameters used to deploy it. That is Microsoft's own definition in its deployment stacks drift guidance, and it only works if a template exists. Without [infrastructure as code](https://www.m365.fm/entity/infrastructure-as-code/) there is no declared state, so there is nothing to drift from, only an undocumented environment.

Typical examples from Microsoft: a storage account with public network access turned on, an inbound rule added to a network security group by a script, and a resource deleted by hand.

## How do you detect Azure configuration drift?

Compare declared and live state, then find out who changed it. No single tool does both.

| Tool | What it answers | Shows who changed it | Runs continuously |
|---|---|---|---|
| Bicep what-if | What would change if I deployed this file now? | No | No, run it on demand or on a schedule |
| Deployment stacks what-if | What changed outside the stack since its last deployment? | No | No, point-in-time |
| Resource Graph `resourcechanges` | Which properties changed, when, by whom, from which client? | Yes (`changedBy`, `clientType`) | Yes, records every create, update and delete |
| Azure Policy | Does the resource break a rule? | No | Yes, plus a reevaluation every 24 hours |

My rule of thumb: what-if tells you *that* something drifted, Resource Graph tells you *why*, and Policy plus deny settings make sure it doesn't happen again.

### How does Bicep what-if find drift?

Bicep what-if predicts how resources change if you deploy a file, without changing anything. Run `az deployment group what-if --resource-group <rg> --template-file main.bicep` against the file that is already deployed. If the environment matches the code, you see `NoChange`. Every `Modify` is drift.

Use `--no-pretty-print` for JSON output in a pipeline, and expect noise: defaults set during deployment can show up as changes. What-if also stops expanding at 500 nested templates, 800 resource groups in a cross-resource-group deployment or 5 minutes of expansion, and marks the remaining resources as `Ignore`. For the full walkthrough, see [Bicep what-if](https://www.m365.fm/entity/bicep-what-if/).

### What does deployment stacks what-if add?

Deployment stacks what-if evaluates the template against the current state of the resources a stack manages and shows the change needed to restore the template. Microsoft announced it as generally available in all regions in 2026. Run it with `az stack-whatif group create`, passing the stack ID, the template and the same `actionOnUnmanage` and deny settings mode as the last deployment.

The big improvement is the baseline. When you deploy or update a stack, Azure stores a what-if result as a baseline, and later runs remove properties that are unchanged from it. This noise reduction applies to stacks created or updated on or after August 13, 2026. Older stacks need one update to set the baseline. Run what-if first, because that update also puts the drifted resources back.

Results are kept one to three hours (`--retention-interval PT1H` to `PT3H`); a scope holds up to 800 results.

### How do you find out who made the change?

Query the `resourcechanges` table in [Azure Resource Graph](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-resource-graph/). Each create, update or delete produces a change record with `changeType`, the changed properties with `previousValue` and `newValue`, and `changeAttributes` such as `changedBy`, `clientType` and `timestamp`. Records should be available in less than five minutes.

A query filtered on `ago(7d)` and grouped by `changedBy` and `clientType` shows whether changes come from your pipeline or from people in the portal. Two limits: deleted resources have no snapshot, and new properties from a newer API version don't show up as changes.

## How do you fix Azure configuration drift that already happened?

Either reset the resource to the code or write the change into the code. Decide per finding, because some drift is an emergency fix that should stay.

- **Reset to the code:** redeploy the Bicep file or update the stack. Properties your file defines go back to the declared values; resources not in the file, such as an extra NSG rule, can stay.
- **Accept the change:** add it to the template and parameters so the next what-if shows `NoChange`.

Run what-if first, so you know what a redeploy will overwrite.

## How do you stop configuration drift from coming back?

Make manual changes impossible where you can and visible where you can't. Detection alone just grows the list.

### Deny settings on deployment stacks

A deployment stack manages a group of resources as one unit and can lock them. `DenySettingsMode` accepts `None`, `DenyDelete` and `DenyWriteAndDelete`, and the restriction applies to everyone unless explicitly excluded. You can exclude up to five principals, usually the pipeline identity, and up to 200 actions.

Watch the default: deny settings don't apply to child resources the stack doesn't manage, such as a security rule someone adds to a managed NSG. Set `DenySettingsApplyToChildScopes` to close that gap.

### Azure Policy as the guardrail

[Azure Policy](https://www.m365.fm/entity/azure-policy/) blocks forbidden states with `deny` and reports them with `audit`. A resource created or updated through Resource Manager shows its compliance about 15 minutes later, and all assignments are reevaluated once every 24 hours. Trigger an on-demand scan with `az policy state trigger-scan`.

Existing non-compliant resources are not fixed automatically. `modify` and `deployIfNotExists` policies need a remediation task, which runs under the assignment's managed identity.

## What does a practical drift detection routine look like?

My recommendation for teams moving away from ClickOps:

1. Put every production resource group into a deployment stack, starting with networking.
2. Run stacks what-if nightly in your pipeline and fail the job on any `Modify` or `Delete`.
3. Check Resource Graph weekly for changes where `clientType` is not your pipeline.
4. Turn on `DenyWriteAndDelete` once the nightly run stays clean for two weeks.
5. Keep a break-glass account in the excluded principals and write every emergency fix back into code the next day.

Terraform users get the same comparison from `terraform plan`; see [Terraform on Azure](https://www.m365.fm/community/u/mirko-p/blog/what-is-terraform-on-azure/). For the wider rule set, read [infrastructure as code best practices for Azure](https://www.m365.fm/community/u/mirko-p/blog/infrastructure-as-code-best-practices-azure/).

## Sources

- [Drift detection with stacks what-if (Microsoft Tech Community)](https://techcommunity.microsoft.com/blog/AzureGovernanceandManagementBlog/drift-detection-with-stacks-what-if/4571779)
- [Now generally available: what-if for Azure deployment stacks (Microsoft Tech Community)](https://techcommunity.microsoft.com/blog/AzureGovernanceandManagementBlog/now-generally-available-what-if-for-azure-deployment-stacks/4547614)
- [Deployment stacks what-if (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deployment-stacks-what-if)
- [Deployment stacks (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deployment-stacks)
- [Bicep deployment what-if operation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-what-if)
- [Get resource changes with Azure Resource Graph (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/governance/resource-graph/changes/get-resource-changes)
- [Get compliance data of Azure resources (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/governance/policy/how-to/get-compliance-data)
- [Remediate non-compliant resources with Azure Policy (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/governance/policy/how-to/remediate-resources)
- [Azure Policy effect basics (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-basics)
