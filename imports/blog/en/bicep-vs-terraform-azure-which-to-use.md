---
title: "Bicep vs Terraform for Azure: Which One Should You Use?"
summary: "Bicep vs Terraform for Azure: Bicep fits Azure-only teams with no state file to manage, Terraform fits multicloud, hybrid and on-premises infrastructure."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [bicep, terraform, terraform-state, infrastructure-as-code, azure-resource-manager, terraform-provider]
video: 9j9ruRSbLUQ
video_title: "Bicep   Simply Explained"
video_date: 2026-10-20
keypoints:
  - "Bicep is an Azure-specific infrastructure as code language. Terraform is a general-purpose tool that also targets other clouds, virtualization and on-premises."
  - "Terraform stores state in a terraform.tfstate file, locally or remotely, that you must back up and secure. Bicep keeps no state file because Azure stores the state."
  - "Bicep supports all preview and GA API versions of Azure services as soon as a resource provider introduces them."
  - "Terraform's AzAPI provider can also manage any Azure resource type with any API version, including preview services."
  - "Bicep deployments are processed by Azure, with preflight checks for Azure Policy and regional capacity. Terraform plans in the client without calling Azure."
  - "Microsoft's own Bicep FAQ says: if you're happy using Terraform, there's no reason to switch."
faq:
  - q: "Is Bicep supported by Microsoft Support?"
    a: "Yes. Starting with version 0.3, Bicep is supported by Microsoft support plans. Bicep is free and open source. Microsoft Customer Support doesn't help with issues caused by Bicep experimental features, so keep those out of production."
  - q: "Can I convert existing ARM templates or portal resources to Bicep?"
    a: "Yes. Microsoft lets you export templates from the Azure portal and decompile ARM JSON files to Bicep. Treat the result as a draft and clean it up before you commit it. Existing ARM JSON templates keep working without changes."
  - q: "Can I bring existing Azure resources under Terraform management?"
    a: "Yes. Terraform has no portal export like Bicep, but Microsoft points to Azure Export for Terraform for existing infrastructure. Changes made later in the portal must be imported into the Terraform state and reflected in your HCL code."
  - q: "Do Bicep and Terraform both work with GitHub Actions and Azure Pipelines?"
    a: "Both work with GitHub Actions. Microsoft documents a built-in way to integrate Bicep with Azure Pipelines. Terraform needs the Azure Pipelines Terraform Tasks extension."
  - q: "Should a beginner learn Bicep or Terraform first?"
    a: "If all of your work is in Azure, Bicep has fewer moving parts: no state backend and no provider plugins, and Azure CLI covers the commands. If your job already involves AWS, Google Cloud or on-premises systems, start with Terraform so you learn one workflow for all of them."
---

Bicep vs Terraform for Azure comes down to scope. Choose Bicep when you deploy only to Azure and want no state file to manage. Choose Terraform when you run multicloud, hybrid or on-premises infrastructure and want one tool across all of it. Both are declarative, both are supported on Azure, and Microsoft doesn't ask Terraform users to switch.

Neither tool is better in general. The useful questions are where your infrastructure lives and who has to maintain the code in two years.

## What is the difference between Bicep and Terraform?

Bicep is a domain-specific language for Azure only. Terraform is a general-purpose [infrastructure as code](https://www.m365.fm/entity/infrastructure-as-code/) tool that works with many platforms through provider plugins.

[Bicep](https://www.m365.fm/entity/bicep/) is a transparent abstraction over an ARM JSON template. During deployment, the Bicep CLI converts a Bicep file into an ARM JSON template, and Azure Resource Manager deploys it. Resource types, API versions and properties that are valid in an ARM template are valid in a Bicep file.

[Terraform](https://www.m365.fm/entity/terraform/) describes infrastructure in HCL. It installs provider plugins with `terraform init` and talks to each platform's APIs through those providers. On Azure that usually means the AzureRM provider, the AzAPI provider, or both.

Both are desired state configuration tools. You describe the end state, and the tool works out what to create or change.

## Bicep vs Terraform comparison table

The main differences between Bicep and Terraform are state, processing and platform reach. The table summarizes what Microsoft documents for both tools.

| Criterion | Bicep | Terraform |
|---|---|---|
| Language | Bicep, a domain-specific language that the Bicep CLI converts to ARM JSON | HCL, with provider plugins such as AzureRM and AzAPI |
| Targets | Azure only | Azure, other clouds, virtualization, on-premises |
| State | No state file, Azure stores the state | `terraform.tfstate`, local or remote, must be backed up and secured |
| New Azure API versions | Supported as soon as a resource provider introduces them | AzAPI provider supports all API versions and preview services |
| Where planning runs | On the Azure side, with preflight checks for policy and capacity | In the Terraform client, without Azure calls |
| Preview of changes | what-if operation | Execution plan from the Terraform CLI |
| Out-of-band portal changes | Reconcile with your Bicep code; the changes don't block deployment | Import into state and update the HCL |
| Portal export | Export templates from the Azure portal | Azure Export for Terraform |
| Azure Pipelines | Built-in integration | Terraform Tasks extension |
| GitHub Actions | Supported | Supported |

## Does Bicep need a state file like Terraform?

No. Bicep doesn't store state. Azure stores all state, and Bicep relies on incremental deployment.

Terraform keeps a [state file](https://www.m365.fm/entity/terraform-state/) named `terraform.tfstate`, either locally or in a remote backend. Microsoft calls it critical to back up and secure that state. In practice this means a secured storage location and access control for a file that describes your whole environment.

The state file is also why out-of-band changes behave differently. If someone changes a resource in the portal, Bicep users reconcile that change with their code. Terraform users have to import the change into state and update the HCL. Microsoft's comparison calls Bicep the more user-friendly option when out-of-band changes happen often.

My rule of thumb: if your team has never run a shared Terraform backend, count that setup and its operation as part of the decision, not as a footnote.

## Does Bicep get new Azure features faster than Terraform?

Bicep supports new resource types and API versions, including preview versions, as soon as a resource provider introduces them. You don't wait for a tool update.

The old argument that Terraform always lags behind is weaker today. The AzAPI provider is a thin layer on top of the Azure ARM REST APIs. It can manage any Azure resource type with any API version, including preview services, and it works alone or together with AzureRM. My take: the remaining gap is convenience. With AzAPI you work closer to the raw REST API, while the Bicep extension for VS Code gives you type safety and IntelliSense for the same resource.

## How do Bicep and Terraform handle policy and permissions?

Bicep deployments are processed by Azure. Preflight checks evaluate Azure Policy and regional capacity before any resource is created, so a non-compliant resource fails before deployment starts.

Terraform plans in the client. According to Microsoft, this preprocessing uses the state and your HCL and makes no Azure calls, so a policy violation shows up when Terraform tries to deploy the disallowed resource.

Authentication differs too. Bicep sends an authorization token with the deployment request, and Azure Resource Manager checks permissions. Terraform authenticates each API with provider credentials such as Azure CLI, a service principal or a managed identity, and one configuration can use several credentials. That flexibility is useful when one deployment touches Azure and other platforms.

## When should you use Terraform instead of Bicep?

Use Terraform when your infrastructure isn't only Azure. Microsoft's own comparison names virtualization environments, multicloud scenarios and on-premises workloads as cases where Terraform is likely the better choice.

Terraform also makes sense when your team already runs it well. Microsoft's Bicep FAQ is explicit: if you're happy using Terraform, there's no reason to switch, and Microsoft is committed to making Terraform on Azure the best it can be. Rewriting working, tested Terraform code into Bicep rarely pays off.

## When is Bicep the better choice?

Bicep is the better choice when everything you deploy is in Azure and you want the shortest path from portal clicks to code. Bicep integrates with Azure CLI through the `az bicep` and `az deployment` commands, and the Bicep extension for VS Code gives you type safety and IntelliSense.

Bicep is also the natural step for teams that already have ARM JSON templates. Existing templates keep working, and you can decompile them to Bicep when you're ready. Bicep files are idempotent: deploying the same file again changes nothing if the resources already match.

My recommendation: for an Azure-only platform team, start new projects in Bicep. For a team that manages Azure next to another cloud or a datacenter, standardize on Terraform and use AzAPI where AzureRM doesn't cover a resource yet.

## Can you use Bicep and Terraform together?

Yes, but draw a clear line. Two tools must never manage the same resource, or each one will try to undo the other's changes.

A workable split is by layer or by team, for example the Azure platform foundation in one tool and application workloads in the other. Write that boundary down, and document which repository owns which resource group or subscription. Without that rule, mixed setups turn into drift you can't trace.

## Sources

- https://learn.microsoft.com/azure/developer/terraform/comparing-terraform-and-bicep
- https://learn.microsoft.com/azure/azure-resource-manager/bicep/overview
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/frequently-asked-questions
- https://learn.microsoft.com/azure/developer/terraform/overview-azapi-provider
