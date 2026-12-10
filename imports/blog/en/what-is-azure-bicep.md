---
title: "What Is Azure Bicep? Infrastructure as Code for Azure Explained"
summary: "Azure Bicep is Microsoft's free, declarative language for deploying Azure resources as code: what it is, how it relates to ARM and when to use it."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [bicep, infrastructure-as-code, arm-template, azure-resource-manager, bicep-what-if, azure-verified-modules]
video: vlyuUxoVSHE
video_title: "What is Azure Bicep? Infrastructure as Code Made Easy"
video_date: 2026-11-22
keypoints:
  - "Azure Bicep is a domain-specific language with declarative syntax for deploying Azure resources. It is free, open source and supported by Microsoft Support."
  - "During deployment, the Bicep CLI converts a Bicep file into an ARM JSON template, and Azure Resource Manager does the actual deployment."
  - "Bicep supports all resource types and API versions, including preview versions, as soon as a service publishes them."
  - "Bicep keeps no state file because Azure stores the state. Terraform, by contrast, keeps its own terraform.tfstate file."
  - "The what-if operation previews creates, modifications and deletions without changing anything, but can show false positives."
  - "A Bicep file deploys to a resource group by default. targetScope can also be subscription, managementGroup or tenant."
faq:
  - q: "Do I need to know programming to write Bicep?"
    a: "No. Microsoft states that Bicep doesn't require prior knowledge of programming languages. A Bicep file declares resources and their properties instead of a sequence of commands. If you can read the settings of a resource in the Azure portal, you can read the matching Bicep file."
  - q: "Does Bicep cost anything?"
    a: "No. Bicep is free and open source, and there are no premium features to pay for. You only pay for the Azure resources you deploy with it. Microsoft Support covers Bicep, except for experimental features."
  - q: "Can I deploy Bicep with Azure PowerShell instead of Azure CLI?"
    a: "Yes, with Azure PowerShell 5.6.0 or later, but PowerShell doesn't install the Bicep CLI for you. Install it manually first, for example with winget or Homebrew, or deployments fail. Azure CLI 2.20.0 or later installs its own Bicep CLI automatically when a command needs it."
  - q: "Can I export my existing Azure resources to Bicep?"
    a: "Yes. You can export Bicep files from the Azure portal, or export a resource group template with az group export and convert it with az bicep decompile. Treat the result as a draft: Microsoft says there is no guaranteed mapping, and you might need to fix warnings, errors and unusual variable names."
  - q: "Where do I find ready-made Bicep modules?"
    a: "Use Azure Verified Modules in the public Bicep registry, referenced with the br/public alias. Microsoft employees create and own these modules, and they align with the Azure Well-Architected Framework. Other modules have been retired from the public registry."
---

Azure Bicep is Microsoft's domain-specific language for deploying Azure resources with declarative syntax. You describe the resources you want in a `.bicep` file, and Azure Resource Manager creates them in the right order. Bicep is free, open source and supported by Microsoft Support, and it supports every Azure resource type that ARM templates support.

Clicking through the portal works once. The second time you need the same setup, the definition exists only in someone's memory. Bicep turns that definition into a file you can review, version and redeploy.

## What is Azure Bicep, in plain terms?

Bicep is a language for writing down the end state of your Azure environment. You say what should exist, not which steps to run. This is called declarative [infrastructure as code](https://www.m365.fm/entity/infrastructure-as-code/).

Microsoft's own definition: a Bicep file "declares Azure resources and resource properties without writing a sequence of programming commands to create them." Bicep is not a general programming language, and it doesn't expect you to be a developer.

Here is a complete, deployable Bicep file from Microsoft's overview. It creates one storage account:

```bicep
param location string = resourceGroup().location
param storageAccountName string = 'toylaunch${uniqueString(resourceGroup().id)}'

resource storageAccount 'Microsoft.Storage/storageAccounts@2023-05-01' = {
  name: storageAccountName
  location: location
  sku: {
    name: 'Standard_LRS'
  }
  kind: 'StorageV2'
  properties: {
    accessTier: 'Hot'
  }
}
```

## How does Azure Bicep relate to ARM templates?

Bicep is a cleaner way to write ARM templates, not a replacement for Azure Resource Manager. During deployment, the Bicep CLI converts the Bicep file into an ARM JSON template, and Resource Manager deploys it.

Microsoft calls Bicep "a transparent abstraction" over ARM JSON that doesn't lose any of its capabilities. Every resource type, API version and property that is valid in an ARM template is valid in Bicep. What changes is the authoring: no bracketed `[...]` expressions, symbolic names instead of `resourceId()` calls, and dependencies that Bicep works out from references, so `dependsOn` is often unnecessary. More background on the JSON format is on the [ARM template](https://www.m365.fm/entity/arm-template/) page.

## What are the parts of a Bicep file?

A Bicep file is a set of declarations in any order. Microsoft states that the order of elements doesn't affect how a deployment is processed.

| Element | Keyword | What it does |
|---|---|---|
| Parameter | `param` | Input value that can change per deployment, optionally with a default |
| Variable | `var` | Reusable expression, for example a composed resource name |
| Resource | `resource` | One Azure resource with a symbolic name, type and API version |
| Module | `module` | Calls another Bicep file as a reusable building block |
| Output | `output` | Value returned after deployment, for example an endpoint |
| Scope | `targetScope` | `resourceGroup` (default), `subscription`, `managementGroup` or `tenant` |

Parameters take decorators that act as guardrails. `@description` documents a value, `@allowed` restricts it to a list, `@minLength` and `@maxLength` limit strings, and `@secure()` keeps a value out of deployment history, logs and command-line output. A file can hold up to 256 parameters. Conditions (`if`) and loops (`for`) let one file deploy a resource only in production or create several copies from a list.

## How do you preview a Bicep deployment before it runs?

Run the what-if operation. It compares your file with what already exists and lists what would be created (`+`), modified (`~`) or deleted (`-`), without changing anything.

```bash
az deployment group what-if --resource-group ExampleGroup --template-file main.bicep
```

What-if has known limits. Properties that the service fills with defaults can appear as deleted, values from `reference()` show as changing on every run, and functions such as `utcNow()` or `newGuid()` are shown unevaluated. My rule of thumb: read every `-` line slowly and treat the rest with judgment. The [Bicep what-if](https://www.m365.fm/entity/bicep-what-if/) entity collects more detail.

## Bicep vs ARM vs Terraform: which should you use?

Bicep fits teams that work only in Azure. Terraform fits teams that manage several clouds or already know HCL. ARM JSON is still fully supported, so a working ARM library is no emergency.

| | Bicep | ARM JSON | Terraform |
|---|---|---|---|
| Clouds | Azure only | Azure only | Many, through providers |
| State | None, Azure holds it | None, Azure holds it | A `terraform.tfstate` file that you must back up and secure |
| Policy checks | Preflight validation flags non-compliant resources early | Same as Bicep | Fails when a disallowed resource is deployed |
| Readability | Concise | Verbose JSON | Concise HCL |
| Preview | what-if | what-if | Execution plan (`terraform plan`) |

My recommendation: write anything new for Azure in Bicep, and convert existing ARM templates only when you touch them anyway. `az bicep decompile --file main.json` creates a starting point, but Microsoft says there is no guaranteed mapping, so expect to fix warnings and rename symbols. If your company also runs on another cloud, look at [Terraform](https://www.m365.fm/entity/terraform/) instead.

## What do you need to start with Bicep?

You need Visual Studio Code with the Bicep extension and Azure CLI 2.20.0 or later. The extension adds IntelliSense, type safety and syntax validation, and Azure CLI installs its own Bicep CLI automatically when a command needs it.

Azure PowerShell 5.6.0 or later also works, but you must install the Bicep CLI manually first. For reusable building blocks, start from [Azure Verified Modules](https://www.m365.fm/entity/azure-verified-modules/) in the public registry (`br/public:`) instead of a blank file. Bicep also shows up in larger setups, such as [building AVD images as code](https://www.m365.fm/community/u/mirko-p/blog/azure-image-builder-for-avd-building-images-as-code/) or landing zones designed along the [Cloud Adoption Framework](https://www.m365.fm/community/u/mirko-p/blog/azure-caf-vs-waf-cloud-adoption-vs-well-architected/).

## Which beginner mistakes should you avoid?

Four mistakes cost the most time:

1. **Hard-coded names.** A fixed name collides on the second deployment. Build names with `uniqueString(resourceGroup().id)` as in the example above.
2. **Trusting decompiled files.** Clean up names and split large files into modules before you build on them.
3. **Wrong scope.** A file with `targetScope = 'subscription'` needs `az deployment sub create`, not the resource group command.
4. **Manual `dependsOn`.** Reference the other resource by its symbolic name and let Bicep derive the order.

Behind all four: treat the Bicep file as the record that matters, not a one-time script. If you can't rebuild an environment from your repository, it isn't really managed as code yet.

## Sources

- https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/file
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/parameters
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/modules
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-what-if
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-to-subscription
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/decompile
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/install
- https://learn.microsoft.com/en-us/azure/developer/terraform/comparing-terraform-and-bicep
