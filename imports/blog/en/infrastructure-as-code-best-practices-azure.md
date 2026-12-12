---
title: "Infrastructure as Code Best Practices for Azure: 7 Rules"
summary: "Infrastructure as code best practices for Azure: deploy only through code, keep secrets in Key Vault, preview with what-if and block drift with deny settings."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [infrastructure-as-code, bicep, configuration-drift, azure-key-vault, bicep-what-if, azure-deployment-stacks]
video: Yh3Gi5hZyEo
video_title: "Infrastructure as Code Simply Explained"
video_date: 2026-10-20
keypoints:
  - "Microsoft's Well-Architected guidance says infrastructure changes, including configuration changes, should be deployed only through code and CI/CD pipelines."
  - "A Bicep getSecret call reads a Key Vault secret at deployment time, so the password never appears in the repository."
  - "getSecret works only in a module's params section, only for @secure() parameters, and the vault needs enabledForTemplateDeployment set to true."
  - "The what-if operation previews creates, modifications and deletions before deployment, but its output can contain noise (false positives)."
  - "In incremental mode, properties missing from a template are reset to default values when an existing resource is redeployed."
  - "Deployment stacks with DenyDelete or DenyWriteAndDelete block control plane changes to managed resources made outside the stack."
  - "Portal export of a template is a starting point, not production code, and fails for resource groups with more than 200 resources."
faq:
  - q: "Should I use complete mode to remove resources that are no longer in my Bicep file?"
    a: "No. Microsoft states that complete mode is not recommended and will be gradually deprecated. If a deployment should also delete resources that were removed from the template, use a deployment stack and set actionOnUnmanage to deleteResources or deleteAll. The default, detachAll, only detaches them."
  - q: "Can deny settings on a deployment stack lock out my pipeline?"
    a: "The pipeline identity updates resources through the stack, so normal deployments keep working. For a person or service that must change resources directly, add up to five Microsoft Entra object IDs as excluded principals. Microsoft warns that listing more than five returns no error, so exclude a group instead and test it."
  - q: "Does a secure parameter show up in deployment history?"
    a: "No. A parameter with the @secure() decorator is not saved to deployment history and is not logged. Outputs are different: an output without @secure() is visible to anyone who can read the deployment, so never return keys or connection strings as plain outputs."
  - q: "Is Azure Policy enough to stop insecure templates?"
    a: "Azure Policy with the deny effect fails a create or update request with 403 Forbidden before it reaches the resource provider, so it also stops insecure Bicep deployments. It works best together with code review and the Bicep linter, which catch problems before anyone deploys."
---

Infrastructure as code best practices for Azure come down to one principle: every change to your environment goes through code. Write Bicep or ARM templates, keep them in Git, preview each change with what-if, pull secrets from Key Vault and block manual portal edits. These seven rules keep dev, test and production identical and auditable.

[Infrastructure as code](https://www.m365.fm/entity/infrastructure-as-code/) means describing your Azure resources in a file that Azure Resource Manager reads and builds for you. The idea is simple. Keeping templates and reality in sync over months is the hard part, so this article focuses on the rules that make that work.

## What are the most important infrastructure as code best practices for Azure?

The rules with the biggest effect are deploying only through code, keeping secrets out of files, previewing every change and preventing drift.

| Rule | Problem it prevents | How to enforce it in Azure |
|---|---|---|
| 1. Deploy only through code and pipelines | Configuration drift between environments | CI/CD pipeline, deployment stacks |
| 2. Never hardcode secrets | Passwords in the Git history | Key Vault `getSecret`, `@secure()` |
| 3. Preview before you deploy | Surprise deletions or overwrites | what-if, `--confirm-with-what-if` |
| 4. Declare every non-default property | Settings silently reset to defaults | Complete resource definitions in the template |
| 5. Block changes outside the template | Portal "quick fixes" | Deny settings on deployment stacks |
| 6. Enforce security as policy | Insecure resources slipping through | Azure Policy deny effect, Bicep linter |
| 7. Write for the next maintainer | Unreadable templates | Bicep best practices: descriptive names, parameters at the top |

My rule of thumb: rules 1 through 3 are non-negotiable from day one. Rules 4 to 7 matter once more than one person deploys.

## Why should infrastructure changes go only through code?

Because one manual change is enough to make code and reality disagree. Microsoft's Well-Architected Framework asks for "a strict policy of deploying infrastructure changes (including configuration changes) only through code" through CI/CD pipelines, to minimize the risk of [configuration drift](https://www.m365.fm/entity/configuration-drift/).

Drift is the gap between what your template says and what actually runs. It usually starts with a five-minute fix in the portal. Either the next pipeline run reverts the fix without warning, or the gap grows until production behaves differently from dev. Store templates in a Git repository, require a pull request review for every change, and let the pipeline deploy the same files to dev, test and production with different parameter files.

## How do you keep secrets out of Bicep files?

Reference the secret in Azure Key Vault instead of writing it into the file. In Bicep, declare the vault with the `existing` keyword and pass `kv.getSecret('secretName')` to a module parameter.

Microsoft documents three conditions. The `getSecret` function works only in the `params` section of a module and only for parameters with the `@secure()` decorator. The vault needs `enabledForTemplateDeployment` set to `true`. The deploying identity needs `Microsoft.KeyVault/vaults/deploy/action`, which Owner and Contributor include. In a `.bicepparam` file, use `az.getSecret()` instead.

The Bicep linter helps. The rule `secure-secrets-in-params` flags parameters with names like password, pwd or secret that lack `@secure()`. A secure parameter is not saved to deployment history and is not logged. Mark sensitive outputs with `@secure()` as well, because plain outputs are visible to anyone with access to the deployment history.

## How do you preview changes before deploying infrastructure as code?

Run the what-if operation. `az deployment group what-if` shows which resources will be created, modified or deleted without changing anything, and `az deployment group create --confirm-with-what-if` shows the preview and asks before deploying.

Read the output carefully. Microsoft lists seven change types: Create, Delete, Ignore, NoChange, NoEffect, Modify and Deploy. The output can contain noise: properties that Azure sets by default can appear as deleted, and expressions like `reference()` or `utcNow()` always show a change. A detailed walkthrough of [Bicep what-if](https://www.m365.fm/entity/bicep-what-if/) is worth bookmarking.

My recommendation: make what-if a mandatory pipeline stage before production, with a human approval on the output.

## Why do settings get reset after a redeployment?

Because incremental mode reapplies every property of a resource. Microsoft states: "Properties that aren't included in the template are reset to the default values." Incremental mode is the default, but it doesn't merge your template with existing settings.

If someone enabled a setting in the portal and the template doesn't contain it, the next deployment turns it off again. The fix is to declare all non-default values in the template. If you also want deployments to delete resources that were removed from the template, Microsoft recommends deployment stacks, because complete mode is not recommended and will be gradually deprecated.

## How do you stop people from changing resources in the portal?

Deploy through a [deployment stack](https://www.m365.fm/entity/azure-deployment-stacks/) with deny settings. A deployment stack is an Azure resource that manages a group of resources as one unit. `DenyDelete` blocks deletion, and `DenyWriteAndDelete` blocks changes and deletion outside the stack.

Know the limits before you turn it on. Deny settings cover control plane operations only, not data plane operations such as blob containers or secrets. You can exclude up to five principals and up to 200 actions. Combined with [Azure RBAC](https://www.m365.fm/community/u/mirko-p/blog/azure-rbac-explained-roles-scopes-assignments/) that gives most people read-only access, the portal becomes a viewer instead of an editor.

## How do you enforce security rules in infrastructure as code?

Write the security baseline into the templates and enforce it with Azure Policy. A policy with the deny effect fails any create or update request that doesn't meet the definition with `403 (Forbidden)`, whether it comes from the portal, a script or a Bicep deployment. Existing resources that match are marked non-compliant.

This is often called policy as code: HTTPS-only storage, blocked public access or allowed regions become rules that no deployment can skip. For an applied example, see [Azure Policy governance for Azure Virtual Desktop](https://www.m365.fm/community/u/mirko-p/blog/azure-policy-governance-for-azure-virtual-desktop/).

## How should beginners start with infrastructure as code in Azure?

Start with something small that already exists. In the Azure portal, open a resource group, select the resources, select **Export template** and choose **Bicep**. Microsoft says the export isn't reliable for production and usually needs adjustments. It fails for resource groups with more than 200 resources and can miss password parameters.

Treat the export as a reading exercise, then rewrite it cleanly in a test subscription. This is where rule 7 applies, and Microsoft's Bicep best practices help: use descriptive lower camel case names, put parameters at the top, and give them safe defaults such as low-cost SKUs. The same approach works for images: [Azure Image Builder for AVD](https://www.m365.fm/community/u/mirko-p/blog/azure-image-builder-for-avd-building-images-as-code/) applies it to golden images. Production comes last, after the pipeline has deployed the same files to test without surprises.

## Sources

- https://learn.microsoft.com/azure/well-architected/devops/automation-infrastructure
- https://learn.microsoft.com/azure/azure-resource-manager/bicep/best-practices
- https://learn.microsoft.com/azure/azure-resource-manager/bicep/key-vault-parameter
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/parameters
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/linter-rule-secure-secrets-in-parameters
- https://learn.microsoft.com/azure/azure-resource-manager/bicep/deploy-what-if
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-modes
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deployment-stacks
- https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-deny
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/export-bicep-portal
