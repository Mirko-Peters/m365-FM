---
title: "What Is Terraform? Infrastructure as Code on Azure Explained"
summary: "Terraform is an open-source infrastructure as code tool that deploys cloud resources from config files. How it works on Azure: providers, plan, state, drift."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [terraform, infrastructure-as-code, terraform-state, terraform-provider, configuration-drift]
video: LTYF29spFjk
video_title: "Terraform   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Terraform is an open-source infrastructure as code tool that describes the desired state of your infrastructure in configuration files."
  - "Terraform uses HashiCorp Configuration Language (HCL), a declarative domain-specific language, and detects most dependencies between resources automatically."
  - "Providers are plugins that let Terraform manage a platform. For Azure, Microsoft lists AzureRM, AzAPI, AzureAD, AzureDevops and AzureStack."
  - "terraform plan creates an execution plan without executing it. Saving it with -out ensures the plan you reviewed is exactly what terraform apply runs."
  - "Terraform state is stored in plain text and might contain secrets. By default it lives in a local terraform.tfstate file."
  - "With the azurerm backend, state lives in Azure Blob Storage, and the blob is locked automatically before any operation that writes state."
  - "Drift is a change made outside Terraform. If a changed property can't be updated in place, Terraform might plan to delete and recreate the resource."
faq:
  - q: "Do I need to install anything to try Terraform on Azure?"
    a: "Not necessarily. Microsoft documents configuring Terraform in Azure Cloud Shell with Bash or PowerShell, as well as on Windows. Cloud Shell is a quick way to run your first terraform init and plan against a test subscription."
  - q: "Can I bring resources I already built in the portal under Terraform management?"
    a: "Yes. Azure Export for Terraform is an open-source tool owned and maintained by Microsoft that takes existing Azure infrastructure under Terraform management. For a single resource that is missing from state, terraform import is the command Microsoft points to. Don't use import for a resource Terraform already manages."
  - q: "Which Azure provider should I start with, AzureRM or AzAPI?"
    a: "Start with AzureRM for stable resources such as virtual machines, storage accounts and networking. AzAPI calls the Azure Resource Manager APIs directly, so it can use new Azure functionality without waiting for a provider update. Microsoft refers to a joint statement with HashiCorp for choosing between the two."
  - q: "Can Terraform run in Azure Pipelines or GitHub Actions?"
    a: "Yes. Microsoft's integration testing guide runs Terraform in Azure Pipelines with a Terraform build and release tasks extension from the Visual Studio Marketplace. Any pipeline that can run the Terraform CLI, such as a GitHub Actions workflow, can run the same init, plan and apply steps."
  - q: "How do I stop Terraform from deleting a storage account by accident?"
    a: "Add a lifecycle block with prevent_destroy = true to the resource. Terraform then stops the deployment instead of deleting it. It does not block in-place updates, so also consider a CanNotDelete resource lock on stateful resources."
---

HashiCorp Terraform is an open-source infrastructure as code tool that deploys and changes cloud resources from configuration files instead of portal clicks. You write the desired state in HashiCorp Configuration Language (HCL), a declarative language. Terraform then shows a plan of what it will create, change or delete, and applies it through providers. On Azure, those files describe resource groups, networks and storage accounts.

## Terraform key terms at a glance

| Term | What it means |
|---|---|
| Configuration (HCL) | Files that describe the desired state of your infrastructure |
| Provider | A plugin that lets Terraform manage one platform, such as AzureRM for Azure |
| Plan | A preview of what Terraform will create, change or delete, without executing it |
| Apply | The step that makes the planned changes |
| State | Terraform's record of what it has deployed, stored in plain text |
| Drift | A change to a managed resource made outside Terraform |

## What is Terraform used for on Azure?

Terraform builds Azure environments in a repeatable, reviewable way. Microsoft Learn describes it as a tool that "codifies infrastructure in configuration files that describe the desired state for your topology."

Typical uses Microsoft names are core platform setup (management groups, policies, users and groups), Azure DevOps projects and pipelines, and the Azure resources an application needs. Deploying the same files several times gives you identical development, test and production environments.

Because Terraform is declarative, you describe the result, not the steps. In most situations it detects dependencies between resources automatically, so a virtual network is created before the subnets that reference it. For the general concept, see [infrastructure as code](https://www.m365.fm/entity/infrastructure-as-code/).

## How does Terraform talk to Azure?

Terraform reaches Azure through providers. You declare the ones you need, and `terraform init` downloads them.

| Provider | What it manages (per Microsoft Learn) |
|---|---|
| AzureRM | Stable Azure resources such as virtual machines, storage accounts and network interfaces |
| AzAPI | Azure resources through the Azure Resource Manager APIs directly, keeping up with the latest functionality without provider updates |
| AzureAD | Microsoft Entra groups, users, service principals and applications |
| AzureDevops | Azure DevOps agents, repositories, projects, pipelines and queries |
| AzureStack | Azure Stack Hub virtual machines, DNS, virtual networks and storage |

Providers are why Terraform is not tied to one cloud: one configuration can manage Azure and any other platform that has a provider. More on the [Terraform provider entity page](https://www.m365.fm/entity/terraform-provider/).

## What do terraform init, plan and apply do?

`init` prepares the folder, `plan` previews, and `apply` executes. Microsoft's quickstart uses them in this order:

1. `terraform init -upgrade` downloads the Azure provider. The `-upgrade` flag moves plugins to the newest version allowed by your version constraints.
2. `terraform plan -out main.tfplan` creates an execution plan but does not execute it. The `-out` file ensures that the plan you reviewed is exactly what gets applied.
3. `terraform apply main.tfplan` applies that saved plan.

To tear everything down, the quickstart runs `terraform plan -destroy -out main.destroy.tfplan` and then applies that file. It removes every resource the configuration manages.

My rule of thumb: in a team, the plan is a review artifact. Attach it to the pull request, let a second person read it, and apply only the saved plan file. Read every "must be replaced" line slowly. Replacement means delete and recreate, which is painful for a storage account full of data.

## What is the Terraform state file and why does it matter?

The state file is Terraform's record of what it has deployed. Microsoft says state "allows Terraform to know what Azure resources to add, update, or delete," and it is how Terraform maps real resources to your configuration.

By default, state is a local file called `terraform.tfstate`. Microsoft lists three problems: it doesn't work well in a team, it can include sensitive information, and it is easier to delete by accident. Microsoft also warns that state "is stored in plain text and might contain secrets."

My recommendation:

- Never commit state to a Git repository, because the secrets in it end up in every clone.
- Don't edit state by hand. Use Terraform's own commands, such as `terraform import` for a resource missing from state.
- Store state remotely from day one.

### How do you store Terraform state in Azure?

You use the `azurerm` backend, which keeps state as a blob in an Azure Storage account. The backend needs a storage account name, a container name and a key (the state file name), plus credentials.

What you gain, according to Microsoft Learn:

- **Locking:** the blob is locked automatically before any operation that writes state, which prevents concurrent runs from corrupting it.
- **Encryption:** blob data is encrypted at rest, and Terraform keeps retrieved state in memory instead of writing it to local disk.
- **Access control:** you restrict who can read the account. Microsoft's example uses an access key but advises more secure authentication for production and a storage firewall, service endpoint or private endpoint.

Avoid long-lived keys. My article on [managed identities](https://www.m365.fm/community/u/mirko-p/blog/azure-managed-identities-replace-hard-coded-secrets/) covers the alternative, and [Azure RBAC roles and scopes](https://www.m365.fm/community/u/mirko-p/blog/azure-rbac-explained-roles-scopes-assignments/) explains how to keep state access narrow. My rule of thumb: one state file per environment and component, so one bad apply can't touch everything.

## What is Terraform drift and how do you handle it?

Drift is any change to a Terraform-managed resource made outside Terraform, such as a quick portal fix during an incident. The next plan shows the difference.

The next apply can undo a change someone made on purpose. Worse, Microsoft warns that if a changed property can't be updated in place, Terraform might plan to delete and recreate the resource. Its example: if Terraform drives a storage account redundancy change from LRS to ZRS, the AzureRM provider plans a replacement.

Microsoft's reconciliation steps after an intended out-of-band change:

1. Run `terraform apply -refresh-only` to write the actual Azure values into state.
2. Update the configuration to match.
3. Remove any temporary `ignore_changes` settings.
4. Run `terraform plan` and confirm there are no unexpected changes.

For stateful resources, Microsoft also suggests `prevent_destroy` in a lifecycle block and a `CanNotDelete` resource lock. It also advises against automatically approving deployments that manage stateful resources, such as databases or storage accounts. I agree.

## Terraform vs. Bicep: which should you use on Azure?

Use Terraform when your infrastructure spans more than Azure. Microsoft says Terraform is likely the better option for virtualization environments, multicloud scenarios and on-premises workloads, while Bicep is Azure-specific and keeps no state file.

| Situation | Better fit |
|---|---|
| Azure only, no state file to manage | Bicep |
| Azure plus other clouds | Terraform |
| On-premises or virtualization workloads | Terraform |
| Existing Azure resources to bring under code | Either (Terraform via Azure Export for Terraform) |

My recommendation: if your team already writes Terraform, keep it. The language matters less than having every environment written down and reviewed. The [Terraform entity page](https://www.m365.fm/entity/terraform/) collects related topics.

## Sources

- https://learn.microsoft.com/en-us/azure/developer/terraform/overview
- https://learn.microsoft.com/en-us/training/modules/terraform-introduction-to-infrastructure-as-code/4-what-terraform
- https://learn.microsoft.com/en-us/azure/developer/terraform/create-resource-group
- https://learn.microsoft.com/en-us/azure/developer/terraform/store-state-in-azure-storage
- https://learn.microsoft.com/en-us/azure/developer/terraform/prevent-terraform-drift-stateful-resources
- https://learn.microsoft.com/en-us/azure/developer/terraform/comparing-terraform-and-bicep
- https://learn.microsoft.com/en-us/azure/developer/terraform/best-practices-integration-testing
