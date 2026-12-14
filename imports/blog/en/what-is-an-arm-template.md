---
title: "What Is an ARM Template? Structure, Deployment and Pitfalls"
summary: "An ARM template is a JSON file that declares the Azure resources you want. Learn its sections, how to deploy and preview it, and when Bicep fits better."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [arm-template, azure-resource-manager, bicep, infrastructure-as-code, azure-cli, azure-deployment-stacks]
video: ljahRIeTo4Y
video_title: "ARM Templates   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "An ARM template is a JSON file that declares the Azure resources to deploy and their properties, without scripting the order of steps."
  - "Azure Resource Manager converts each resource in a template into REST API operations, using the apiVersion set for that resource."
  - "Only three top-level elements are required in an ARM template: $schema, contentVersion and resources."
  - "A single ARM template is limited to 256 parameters, 256 variables, 800 resources and 64 outputs."
  - "The default deployment mode is incremental, which leaves resources that are not in the template unchanged but resets omitted properties of redeployed resources to their defaults."
  - "The what-if operation predicts creates, modifies and deletes without changing any existing resources."
  - "Microsoft lists the ARM Tools extension for Visual Studio Code as deprecated and no longer supported, and recommends Bicep for new infrastructure as code."
faq:
  - q: "Is an ARM template the same as Azure Resource Manager?"
    a: "No. Azure Resource Manager is the deployment and management service that handles every create, update and delete request in Azure. An ARM template is a JSON file that you hand to that service. Resource Manager reads the file and turns it into REST API calls."
  - q: "Can I turn existing Azure resources into an ARM template?"
    a: "Yes, with export from the portal, Azure CLI or PowerShell, either from the current state of a resource group or from a past deployment. Microsoft says export is not guaranteed to succeed, and resource group export is limited to 200 resources. An export of the current state hard-codes most values and usually needs adjustments, so treat it as a learning aid. An export from deployment history is an exact copy of the original template."
  - q: "Can ARM templates delete resources?"
    a: "Only in complete mode, which deletes resources in the resource group that are not in the template. Complete mode works only for root-level templates and is not available in the portal. Microsoft does not recommend complete mode and says it will be gradually deprecated. Use deployment stacks if a deployment must also remove resources."
  - q: "Where do I put passwords for an ARM template deployment?"
    a: "Not in the parameter file, because it stores values as plain text. Keep the secret in Azure Key Vault and add a Key Vault reference to the parameter file. Resource Manager retrieves the value during deployment."
  - q: "Can I convert an existing ARM template to Bicep?"
    a: "Yes. Bicep can decompile an ARM JSON template into a Bicep file, which is the usual first step when you migrate. Review the result before you use it: Microsoft says there is no guaranteed mapping from JSON to Bicep, so you may need to fix warnings, errors and generated names."
---

An ARM template is a JSON file that describes the Azure resources you want and their settings, so Azure Resource Manager can create them for you. It is declarative: you state the end result, not the steps. Deploy it again and you get the same resources in the same state, without manual clicking in the Azure portal.

This guide covers the structure, safe deployment and where ARM JSON still fits now that Microsoft recommends [Bicep](https://www.m365.fm/entity/bicep/).

## How does an ARM template work?

[Azure Resource Manager](https://www.m365.fm/entity/azure-resource-manager/) is the service behind every action in Azure, whether you use the portal, Azure CLI, PowerShell or an SDK. An ARM template is the file format that service reads.

When you deploy a template, Resource Manager converts each resource definition into REST API operations. A storage account in your template becomes a PUT request to management.azure.com, using the `apiVersion` you set on that resource. Resource Manager also works out the order. It deploys dependent resources in sequence and unrelated resources in parallel.

Because templates are idempotent, one file reliably represents the desired state, which makes ARM templates a form of [infrastructure as code](https://www.m365.fm/entity/infrastructure-as-code/).

## What are the sections of an ARM template?

An ARM template has up to ten top-level elements, but only three are required: `$schema`, `contentVersion` and `resources`. Most real templates also use parameters, variables and outputs.

| Element | Required | What it does |
|---|---|---|
| `$schema` | Yes | Points to the JSON schema for the template language and deployment scope |
| `contentVersion` | Yes | Your own version number, such as 1.0.0.0. Any value is allowed |
| `parameters` | No | Values supplied at deployment time, for example VM size or location |
| `variables` | No | Values built inside the template, often from parameters, to avoid repetition |
| `functions` | No | User-defined functions that simplify template expressions |
| `resources` | Yes | The resources to deploy or update, each with type, apiVersion, name and properties |
| `outputs` | No | Values returned after deployment, such as a resource ID |

Other optional elements are `languageVersion`, `apiProfile` and `definitions`. A single template can hold 256 parameters, 256 variables, 800 resources and 64 outputs. If you hit those limits, split the template into linked or nested templates.

## How do you reuse an ARM template for dev, test and production?

You reuse an ARM template by keeping the template fixed and changing a parameter file per environment. Microsoft's naming convention is `azuredeploy.parameters-dev.json` and `azuredeploy.parameters-prod.json` next to `azuredeploy.json`.

Three more features reduce duplication:

- **Conditions.** The `condition` element deploys a resource only when it evaluates to true, for example a jump box only in production. The condition does not cascade to child resources, so repeat it on each one.
- **Copy loops.** The `copy` element creates several instances of a resource. The count can't exceed 800, and instances are created in parallel by default.
- **Linked and nested templates.** You break a large deployment into smaller files, such as networking and compute, and combine them at deployment time.

Parameter files store values as plain text. Keep passwords and keys in Azure Key Vault and reference them from the parameter file.

## How do you deploy and preview an ARM template?

You deploy an ARM template through the portal, Azure CLI, Azure PowerShell or a CI/CD pipeline. Run validation and a what-if preview first.

The core [Azure CLI](https://www.m365.fm/entity/azure-cli/) commands are:

- `az deployment group validate` checks whether the template is valid for the resource group.
- `az deployment group what-if` predicts which resources will be created, modified or deleted, without changing anything.
- `az deployment group create` starts the deployment. Add `--confirm-with-what-if` to preview and confirm in one step.

In PowerShell, the equivalents are `Test-AzResourceGroupDeployment` and `New-AzResourceGroupDeployment` with `-WhatIf`.

Know your deployment mode. **Incremental** is the default and the recommended mode: resources in the resource group that aren't in the template stay untouched. Resources that are in the template get all their properties reapplied, so a property you leave out is reset to its default value. **Complete** mode deletes resources that aren't in the template. It works only for root-level templates, isn't available in the portal, and Microsoft says it will be gradually deprecated. If you need deletions, use [deployment stacks](https://www.m365.fm/entity/azure-deployment-stacks/) instead.

Each scope keeps up to 800 deployments in its history. Past 700, Azure deletes the oldest entries until 600 remain, so export history you need for audits.

My rule of thumb: never deploy to production without a what-if run in the pipeline log. A deployment also needs write rights on the target resources, an RBAC question rather than a policy one (see [Azure Policy vs RBAC](https://www.m365.fm/community/u/mirko-p/blog/azure-policy-vs-rbac-differences/)).

## Should you still write ARM templates or use Bicep?

For new work, use Bicep. Microsoft Learn says Bicep offers the same capabilities as ARM templates with easier syntax, and each Bicep file is converted to an ARM template during deployment.

| Situation | Better choice |
|---|---|
| New infrastructure as code project on Azure | Bicep |
| Existing ARM JSON templates that work and change rarely | Keep ARM JSON, migrate when you touch them |
| Reading deployment history or export output | ARM JSON knowledge is required |
| Debugging a failed Bicep deployment | ARM knowledge helps, because errors come from Resource Manager |

ARM knowledge stays useful anyway: exports come out as ARM JSON, and services such as [Azure VM Image Builder](https://www.m365.fm/community/u/mirko-p/blog/azure-image-builder-for-avd-building-images-as-code/) accept image templates written in ARM JSON or Bicep.

## What are the most common ARM template mistakes?

Most failures come from tooling and expectations, not JSON commas.

1. **Installing the ARM Tools extension.** Microsoft Learn says the ARM Tools extension for Visual Studio Code is deprecated and no longer supported, and tells you not to install it. Built-in JSON support does not validate template expressions or recent API versions, so validate with Azure CLI or PowerShell before every deployment.
2. **Using an exported template as production code.** Export supports at most 200 resources per resource group, hard-codes most values and can miss password parameters.
3. **Misreading incremental mode.** Removing a resource from the template does not delete it from Azure, but omitting a property resets it to the default.
4. **Adding `dependsOn` everywhere.** Unnecessary dependencies stop parallel deployment and slow things down. Use `reference` by name for implicit dependencies, and set `dependsOn` for child resources, which don't get one automatically.
5. **Ignoring the error details.** In the portal, open the resource group, select **Settings** > **Deployments** and then **Error details**. Validation errors appear in the activity log, not in the deployment history.

My recommendation: export one small resource group to learn the structure, then write your first real template in Bicep.

## Sources

- https://learn.microsoft.com/azure/azure-resource-manager/templates/overview
- https://learn.microsoft.com/azure/azure-resource-manager/templates/syntax
- https://learn.microsoft.com/azure/azure-resource-manager/templates/parameter-files
- https://learn.microsoft.com/azure/azure-resource-manager/templates/conditional-resource-deployment
- https://learn.microsoft.com/azure/azure-resource-manager/templates/copy-resources
- https://learn.microsoft.com/azure/azure-resource-manager/templates/resource-dependency
- https://learn.microsoft.com/azure/azure-resource-manager/templates/deploy-what-if
- https://learn.microsoft.com/azure/azure-resource-manager/templates/deployment-modes
- https://learn.microsoft.com/azure/azure-resource-manager/templates/deployment-history-deletions
- https://learn.microsoft.com/azure/azure-resource-manager/templates/export-template-portal
- https://learn.microsoft.com/azure/azure-resource-manager/templates/quickstart-create-templates-use-visual-studio-code
- https://learn.microsoft.com/azure/azure-resource-manager/troubleshooting/find-error-code
- https://learn.microsoft.com/cli/azure/deployment/group
- https://learn.microsoft.com/azure/azure-resource-manager/bicep/decompile
- https://learn.microsoft.com/azure/virtual-machines/linux/image-builder-json
