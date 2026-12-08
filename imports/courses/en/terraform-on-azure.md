# SEO metadata

| Field | Value |
|---|---|
| Meta title | Terraform on Azure: When It Beats Bicep, How State Works (56 characters) |
| Meta description | Terraform on Azure for admins: when it fits better than Bicep, how state works, a secure Azure Storage backend, AzureRM 5.0 vs AzAPI, imports, licensing. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/terraform-on-azure/` |
| Main keyword | Terraform on Azure |
| Search intent | Decision plus how-to: "When should I use Terraform instead of Bicep for Azure, and how do I set up and protect Terraform state?" Audience: Azure administrators who know the portal and some Bicep or PowerShell and are asked to run or review Terraform |
| Secondary keywords | Terraform state Azure Storage, azurerm backend, Terraform vs Bicep, AzureRM provider 5.0, AzAPI provider, aztfexport, Terraform import block, Terraform state locking, OpenTofu, Terraform license |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,032 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Terraform on Azure state Azure Storage backend" and "terraform on azure guide state backend azurerm best practices 2026". Page one shows Microsoft Learn ("Store Terraform state in Azure Storage", "Comparing Terraform and Bicep"), the HashiCorp `azurerm` backend documentation, a Microsoft Tech Community post on securing Terraform state (2023), and tutorials from DataCamp and KodeKloud.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Store Terraform state in Azure Storage" | short, working CLI steps | uses an access key and a `~>3.0` provider pin; no Entra ID auth, no roles, no state layout |
| HashiCorp `azurerm` backend docs | every auth option, Entra ID recommended | reference only, no decision help, no Azure admin context |
| Learn "Comparing Terraform and Bicep" | fair comparison of state, scope and policy behavior | dated 2023, no AzAPI, no AzureRM 5.0, no licensing context |
| DataCamp, KodeKloud tutorials | beginner walk-throughs | provider 3.x era examples, no 2026 changes |

**Gaps this article fills:** Most results either compare Terraform with Bicep in the abstract or show a quick backend setup with an access key. This article combines the decision ("when Terraform fits better") with the operational side admins actually own: a state backend with Entra ID authentication and least privilege, state layout per environment, the AzureRM 4.0 and 5.0 changes, AzAPI for new features, importing portal-built resources, drift handling, and the licensing situation as of December 2026.

---

# Terraform on Azure: When It Fits Better Than Bicep and How State Works

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Use Terraform on Azure when one tool must manage more than Azure, such as other clouds, virtualization platforms or on-premises systems, or when your team already runs Terraform [1]. Use Bicep when you only deploy to Azure and want no state to manage [1]. Terraform's key difference is state: it keeps a file that maps your code to real resources [4]. On Azure you store that file in a locked, encrypted Azure Storage blob, ideally with Microsoft Entra ID authentication instead of access keys [2][3].

> **Key takeaways**
> - Terraform is multi-cloud and runs its logic in the Terraform client. Bicep is Azure-only and runs inside Azure Resource Manager [1].
> - The state file is the heart of Terraform. It is stored in plain text and "might contain secrets" [2]. Protect it like a password vault.
> - Use the `azurerm` backend with Entra ID (`use_azuread_auth`), OIDC for pipelines and the Storage Blob Data Contributor role. HashiCorp marks access keys and SAS tokens as not recommended for new workloads [3].
> - AzureRM 4.0 made `subscription_id` mandatory for plan and apply. AzureRM 5.0 (GA July 2026) registers no resource providers by default [6][7][8].
> - AzAPI covers any Azure resource type and API version, including preview, so Terraform users are no longer stuck waiting for AzureRM updates [10].
> - Terraform is under the Business Source License since 2023 and HashiCorp is part of IBM since February 2025. OpenTofu is the open source fork (as of December 2026) [15][16][17].

> **About this unit:** This is unit 6 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [Bicep vs ARM templates](https://www.m365.fm/learn/course/azure-administration-professional/azure-bicep-arm-templates/), Azure's native languages. This unit covers the main alternative and the one concept Bicep doesn't have: state. The next unit starts the compute block with [Azure virtual machines](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-machines-guide/).

## When Terraform fits better than Bicep

The video in this unit, "Terraform Simply Explained", introduces Terraform as a general infrastructure as code tool. The videos in unit 5 already gave the short version: if you manage AWS, Google Cloud and Azure at the same time, Terraform is the stronger choice; if you only use Azure, start with Bicep. Microsoft's own comparison draws the same line. It says Terraform "is likely the better option" when you automate deployments to virtualization environments, multicloud scenarios such as Azure and other clouds, or on-premises workloads [1]. And it is equally clear about Bicep: "Bicep is Azure-specific and not designed to work with other cloud services" [1].

For an Azure admin, the decision usually depends on five questions:

| Question | Points to Terraform | Points to Bicep |
|---|---|---|
| Do we manage more than Azure with the same tool? | Yes: other clouds, SaaS, on-premises, virtualization [1] | No, Azure only |
| Does the team already know Terraform? | Yes, existing modules and pipelines | No, team knows ARM or PowerShell |
| Who changes resources outside of code? | Rarely; everything goes through pipelines | Often; portal changes are common [1] |
| Can we operate and secure a state backend? | Yes | We would rather not [1] |
| Do we need the newest Azure API versions on day one? | Possible with AzAPI [10] | Built in [1] |

Two rows need explanation.

**Out-of-band changes.** Microsoft writes: "if an environment involves frequent out-of-band changes, Bicep is more user-friendly. When you use Terraform, minimize out-of-band changes" [1]. The reason is state. Terraform compares your code with its state and the real resources. A colleague's portal change shows up as drift that the next `terraform apply` may undo.

**Day-one support.** The Bicep video in unit 5 says Terraform must wait for a provider update, "sometimes weeks", and that Bicep is "the only option" for brand-new features. That can still happen with AzureRM resource blocks, but it is wrong for Terraform as a whole. The AzAPI provider "supports any Azure resource type at any API version, including preview features and services not yet supported in AzureRM" [10]. The delay only applies if you insist on AzureRM resource blocks.

Many organizations use both tools, as the unit 5 Bicep video points out: Bicep for the Azure platform and landing zones, Terraform for workloads that span clouds. That is a valid design. Just decide per repository, not per resource, so two tools never manage the same resource.

## How Terraform works on Azure

Terraform has three building blocks that matter for an admin.

**Providers.** Terraform talks to Azure through plugins called providers [1]. On Azure, two providers from the same family matter:

| Provider | What it is | Use it for |
|---|---|---|
| AzureRM (`hashicorp/azurerm`) | "curated, typed resource blocks with integrated validation" [10] | The default for most resources |
| AzAPI (`azure/azapi`) | "a thin layer on top of the Azure Resource Manager (ARM) REST APIs" [10] | New or preview features, properties AzureRM doesn't expose |

Microsoft's guidance: "Most teams should start with an AzureRM-primary strategy and adopt AzAPI as needed" [10].

**Configuration.** You write `.tf` files in HashiCorp Configuration Language (HCL). Like Bicep, it is declarative: you describe the end state, not the steps.

**The client.** This is the biggest architectural difference from Bicep. "With Bicep, processing occurs within the core Azure infrastructure service side. With Terraform, processing is done within the Terraform client" [1]. Terraform calculates the plan on the machine or pipeline agent where it runs, then calls Azure APIs.

### The core workflow

The Terraform CLI lets you validate and format code and create and apply an execution plan [1]:

| Command | What it does | Admin note |
|---|---|---|
| `terraform init` | Downloads providers, connects the backend | Run once per working folder and after backend changes |
| `terraform fmt` | Formats code | Run in pull request checks |
| `terraform validate` | Checks syntax and references | Doesn't need `subscription_id` [5] |
| `terraform plan` | Compares code, state and Azure; shows changes | Review this like a Bicep what-if |
| `terraform apply` | Executes the plan and updates state | Apply a saved plan in pipelines |
| `terraform destroy` | Deletes everything in this state | Protect production from it |

One behavior differs from Bicep's what-if: policy. "Bicep's preflight validation determines whether a resource doesn't comply with a policy so that it fails before a deployment. Terraform, however, fails when a resource is deployed that is disallowed due to policy" [1]. A clean `terraform plan` does not prove that Azure Policy will accept the change. Expect some apply-time failures when you have deny policies, covered in [Azure Policy vs RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/).

## How Terraform state works

Bicep has no state file. "Azure stores all states" for Bicep, as unit 5 explained. Terraform is different. "Terraform stores state about your managed infrastructure and configuration" [1].

### What state is for

HashiCorp names three purposes: state is used to "map real world resources to your configuration, keep track of metadata" and improve performance [4]. In practice:

- **Mapping.** Your code says `azurerm_storage_account.logs`. The state file records that this name belongs to a specific Azure resource ID.
- **Metadata.** Dependencies and provider details that Terraform needs to destroy resources in the right order.
- **Performance.** Terraform doesn't have to discover everything from scratch on each run.

### Where state lives

"By default, Terraform stores each workspace's state in a local file named `terraform.tfstate`" [4]. That is fine for a lab and dangerous for a team. A local state file lives on one laptop, has no locking and no backup. HashiCorp recommends "a remote backend to securely store state and collaborate with team members" and warns against storing state anywhere that "does not support Terraform state locking and secure access control" [4].

### Why state is sensitive

Microsoft is blunt: "Terraform state is stored in plain text and might contain secrets. If you don't secure the state correctly, unauthorized users can access systems and cause data loss" [2]. A storage account key, a database connection string or a VM admin password set through Terraform can end up in the state file. Anyone who can read the blob can read them.

### Locking

Two people running `terraform apply` against the same state at the same time can corrupt it. With the Azure Storage backend, "Azure Storage blobs are automatically locked before any operation that writes state. This pattern prevents concurrent state operations, which can cause corruption" [2]. You can see the lock on the blob in the portal [2]. If a pipeline crashes mid-run, the lock can remain. Release it with `terraform force-unlock` and the lock ID Terraform prints, and only after you are sure no run is active; HashiCorp warns that unlocking someone else's run "could cause multiple writers" [18].

### Drift and the refresh

On each plan, Terraform compares three things: your code, your state and the real resources in Azure. If someone changed a resource in the portal, the plan shows a difference, and apply puts the resource back to what the code says. That is the "minimize out-of-band changes" advice from Microsoft [1]. Our recommendation: treat every unexpected change in a plan as an incident question first ("who changed this and why?"), not as noise to apply over.

## Set up a secure state backend in Azure Storage

Microsoft's Learn article shows the basic steps with the Azure CLI [2]:

```bash
RESOURCE_GROUP_NAME=tfstate
STORAGE_ACCOUNT_NAME=tfstate$RANDOM
CONTAINER_NAME=tfstate

az group create --name $RESOURCE_GROUP_NAME --location eastus
az storage account create --resource-group $RESOURCE_GROUP_NAME \
  --name $STORAGE_ACCOUNT_NAME --sku Standard_LRS --encryption-services blob
az storage container create --name $CONTAINER_NAME --account-name $STORAGE_ACCOUNT_NAME
```

The Learn example then authenticates with a storage account access key and says itself that "in a production deployment" you should evaluate the backend's authentication options "and use the most secure option" [2]. It also uses a `~>3.0` provider pin, which is two major versions behind as of December 2026 [9]. Treat it as a lab example.

### Production configuration with Entra ID

HashiCorp's backend documentation (Terraform v1.17.x) lists Microsoft Entra ID as the recommended method and marks SAS tokens, access keys and access key lookup as "not recommended for new workloads" [3]. Within Entra ID, OpenID Connect (workload identity federation) is the recommended option for pipelines, with managed identity and Azure CLI login as alternatives [3].

```hcl
terraform {
  required_providers {
    azurerm = {
      source  = "hashicorp/azurerm"
      version = "~> 5.16"
    }
  }

  backend "azurerm" {
    use_oidc             = true
    use_azuread_auth     = true
    tenant_id            = "00000000-0000-0000-0000-000000000000"
    client_id            = "00000000-0000-0000-0000-000000000000"
    storage_account_name = "sttfstateprod001"
    container_name       = "tfstate"
    key                  = "platform/network.tfstate"
  }
}
```

The shape follows HashiCorp's OIDC example; each value also has a matching `ARM_*` environment variable [3]. Keep tenant and client IDs in pipeline variables rather than in code if your team prefers.

### Permissions for the state backend

| Identity | Role | Scope | Source |
|---|---|---|---|
| Pipeline identity (per environment) | Storage Blob Data Contributor | The state container | [3] (recommended for least privilege) |
| Same identity, only if `lookup_blob_endpoint = true` | Reader | Storage account | [3] |
| Admins who must inspect state | Storage Blob Data Reader | The state container | Our recommendation |
| Everyone else | None | | Our recommendation |

Granting data roles is covered in unit 2, [Azure RBAC explained](https://www.m365.fm/learn/course/azure-administration-professional/azure-rbac-explained/). Remember that Contributor on the subscription does not by itself give Entra ID data access to blobs; that needs a data role.

### Hardening checklist

From Microsoft's article [2]:

- Restrict network access with the storage firewall, a service endpoint or a private endpoint. The Learn example allows public access only for simplicity.
- Data in the blob is encrypted before it is persisted. With the remote backend, state is held in memory and "never written to your local disk" [2].
- If you must use an access key, keep it in Key Vault and pass it as an environment variable, never in a file [2].

Our additional recommendations (not from a source, but standard Azure Storage practice):

- Enable blob versioning and soft delete on the state account, so you can recover a corrupted or deleted state file.
- Put a delete lock on the state resource group.
- Use one storage account (or at least one container) per environment, so a test pipeline can't touch production state.
- Disable shared key access once every pipeline uses Entra ID.

## Lay out state so failures stay small

One state file for everything is the most common design mistake. A bad apply then puts the entire estate at risk, and every plan becomes slow. A layout that works well for Azure admins:

| State file (`key`) | Contents | Changed by |
|---|---|---|
| `platform/management.tfstate` | Management groups, policy assignments | Platform team, rarely |
| `platform/network.tfstate` | Hub VNet, firewall, DNS | Network team |
| `workloads/app1-prod.tfstate` | One application's resources in production | App team pipeline |
| `workloads/app1-test.tfstate` | Same application in test | App team pipeline |

Read values across state files through data sources or outputs, not by copying IDs. Management groups and subscriptions are the topic of [unit 1](https://www.m365.fm/learn/course/azure-administration-professional/azure-management-groups-subscriptions/); match your state boundaries to those organizational boundaries.

## Provider configuration in 2026: what changed

Older tutorials break on current providers. Three changes matter.

### AzureRM 4.0: subscription ID is mandatory

"In version 4.0 of the Azure Provider, it's now required to specify the Azure Subscription ID when configuring a provider instance" [6]. Set `subscription_id` in the provider block or export `ARM_SUBSCRIPTION_ID` [6]. The current provider documentation clarifies that it is required for plan and apply, but not for `terraform validate` [5]. HashiCorp's 4.0 announcement (August 2024) also introduced provider-defined functions such as `parse_resource_id` and more control over which resource providers are registered [14].

### AzureRM 5.0: no automatic resource provider registration

AzureRM 5.0 is generally available since July 2026 [8]. The headline change: `resource_provider_registrations` "now defaults to `none` instead of `legacy`" [7]. Earlier versions tried to register about 60 resource providers at startup [8]. Now Terraform registers none. If a subscription has never used, say, `Microsoft.ContainerService`, the first deployment of an AKS cluster fails until the resource provider is registered.

You have two choices [7]:

1. Register resource providers deliberately, for example in your subscription vending process. This fits least privilege, because the pipeline identity doesn't need registration rights.
2. Set `resource_provider_registrations = "legacy"` to keep the 4.x behavior during migration.

AzureRM 5.0 also removed older App Service and Function App resources and resources for retired Azure services, and moved storage account queue properties and static website settings into dedicated resources [8]. It added an opt-in preflight validation during `terraform plan` that covers only a subset of resources [8].

As of December 2026 the latest AzureRM release is 5.16.0 (December 3, 2026) [9]. HashiCorp recommends pinning provider versions and using the latest Terraform version with 5.0 [7].

### AzAPI next to AzureRM

Use AzAPI as a bridge where AzureRM lags. Microsoft lists three patterns [10]:

- `azapi_update_resource` sets properties on an AzureRM-managed resource that AzureRM doesn't expose.
- `azapi_resource` manages a new service or preview feature while the rest stays in AzureRM.
- `azapi_resource_action` runs operations that don't fit create, read, update and delete.

When AzureRM catches up, Microsoft's `aztfmigrate` tool moves AzAPI resources to AzureRM [10].

## Bring existing Azure resources under Terraform

Most admins inherit resources built in the portal. There are two routes.

**Azure Export for Terraform (`aztfexport`).** Microsoft's CLI tool can "export user-specified sets of resources to Terraform HCL code and state with a single command" [11]. It works on a single resource (`aztfexport resource <resource id>`), a resource group (`aztfexport resource-group <name>`) or an Azure Resource Graph query (`aztfexport query <predicate>`) [11]. It defaults to AzureRM and can export to AzAPI with `--provider-name=azapi` [11]. The portal also has a Terraform export, limited to 1,000 resources and a 4 MB payload, and some resource types or properties can't be exported there [11].

**Import blocks.** In plain Terraform, you write an `import` block with the resource ID and a matching `resource` block, then run `terraform apply`. Or you write only the `import` block and run `terraform plan` with `-generate-config-out` to have Terraform generate the resource blocks [12].

Whichever route you take, the first plan after the import is the test: it should show no changes. Any change it proposes means your code doesn't yet describe reality.

## Licensing and the ecosystem (as of December 2026)

Admins get asked about this in budget and architecture meetings, so know the facts:

- **License.** In August 2023 HashiCorp moved future releases of its products, including Terraform, from the open source MPL 2.0 to the Business Source License. The restriction targets vendors "providing a competitive offering to HashiCorp". HashiCorp APIs, SDKs and almost all libraries stayed MPL 2.0 [16]. Using Terraform to manage your own company's Azure resources is not a competitive offering. If you build a product on top of Terraform, ask your legal team.
- **Ownership.** IBM completed its acquisition of HashiCorp on February 27, 2025 [15]. The products continue under the HashiCorp name.
- **OpenTofu.** The community forked Terraform after the license change; the fork, first named OpenTF, became the Linux Foundation project OpenTofu in September 2023 [17]. For basic Azure work, the same AzureRM and AzAPI providers are used. Check compatibility of newer language features before you switch.
- **Microsoft's position.** Microsoft documents Terraform on Azure, publishes AzAPI and `aztfexport` [10][11], and Azure Verified Modules include Terraform modules, "owned by Azure engineering and supported by Microsoft" [13].

## Worked example: a platform team adds Terraform for a multi-cloud workload

**Situation.** A 1,500-user company runs its Azure platform with Bicep. A new analytics workload uses Azure plus a SaaS data platform, and the data team already knows Terraform.

**Decision.** Keep Bicep for the platform (management groups, policy, hub network). Use Terraform for the new workload, because it spans Azure and a non-Azure platform [1]. Document in the repository README which tool owns which resources.

**Setup steps.**

1. Create a state storage account per environment in a dedicated management subscription. Enable versioning, soft delete and a private endpoint (our recommendations, plus network restriction from [2]).
2. Create one user-assigned managed identity or app registration per environment for the pipeline, with federated credentials for OIDC [3].
3. Grant Storage Blob Data Contributor on the state container and the needed roles on the workload resource group only [3].
4. Register the resource providers the workload needs in the subscription, because AzureRM 5.x won't [7].
5. Pin `azurerm` to `~> 5.16` and pin AzAPI as well [7][9].
6. Pipeline: `fmt` and `validate` on pull requests, `plan` saved as an artifact and reviewed, `apply` of the saved plan after approval.

**Check after two weeks.** Plans for production show no unexpected changes. Azure Policy blocked one storage account with public access at apply time, which confirmed that Terraform policy failures surface late [1]. The team added the same rule as a check in the pull request stage.

## Common mistakes

| Mistake | Why it hurts | Fix |
|---|---|---|
| Local state on a laptop | No locking, no backup, one person holds the truth | Remote backend in Azure Storage [2][4] |
| Access key in backend config | Key gives full account access and leaks easily | Entra ID with `use_azuread_auth`, OIDC in pipelines [3] |
| Everyone can read the state container | State may contain secrets in plain text [2] | Data roles for pipeline identities only |
| One state file for the whole estate | Large blast radius, slow plans | Split by layer and environment |
| Portal changes to Terraform-managed resources | Next apply reverts them | Change through code; minimize out-of-band changes [1] |
| Copying 3.x examples | Provider 4.0 and 5.0 break them | Set `subscription_id`, handle resource provider registration [6][7] |
| Waiting weeks for a new Azure feature | Unnecessary | Use AzAPI for that resource [10] |
| Treating a clean plan as policy-approved | Policy denies show up at apply time [1] | Add policy checks to pull requests |
| Bicep and Terraform on the same resource | Two tools overwrite each other | One owner per resource |

## Limits and caveats to know (as of December 2026)

- AzureRM supports "only a subset of Azure resource types and API versions" and doesn't support preview API versions; AzAPI does [10].
- Portal export to Terraform: maximum 1,000 resources and 4 MB [11].
- AzureRM 5.0 preflight validation is opt-in and covers a subset of resources [8].
- The Learn backend article still shows an access key and a 3.x provider pin; follow the HashiCorp backend documentation for authentication [2][3].
- Terraform's documentation shows v1.17.x as the latest version line [3][4].

## FAQ

### Is Terraform better than Bicep for Azure?

Not in general. Terraform is the better fit when you manage other clouds, virtualization or on-premises systems with the same tool [1]. For Azure-only work, Bicep avoids state management and runs its validation inside Azure [1].

### Where should I store Terraform state for Azure?

In an Azure Storage blob container using the `azurerm` backend. It supports locking and encryption at rest [2][3]. Use Entra ID authentication and restrict network access [2][3].

### What permissions does Terraform need for the state backend?

With Entra ID authentication, Storage Blob Data Contributor on the state container is the recommended least-privilege role. Reader on the storage account is only needed when `lookup_blob_endpoint` is enabled [3].

### Why does Terraform say subscription_id is required?

Since AzureRM 4.0 you must set the subscription ID in the provider block or in `ARM_SUBSCRIPTION_ID` for plan and apply [5][6].

### What changed in AzureRM 5.0?

Resource provider registration now defaults to none, several retired resources were removed, some storage settings moved to dedicated resources, and an opt-in preflight validation was added [7][8].

### Can Terraform use new Azure features on day one?

Yes, through the AzAPI provider, which supports any resource type and API version, including preview [10].

### Is Terraform still free to use?

Terraform is under the Business Source License since 2023. The restriction targets competing commercial offerings, not companies managing their own infrastructure [16]. OpenTofu is the open source fork [17]. Check with your legal team for product scenarios.

### How do I import existing Azure resources into Terraform?

Use Azure Export for Terraform (`aztfexport`) for resource groups or queries, or Terraform `import` blocks for individual resources [11][12]. Then run a plan and make sure it shows no changes.

## Conclusion and next steps

Terraform on Azure is the right tool when your infrastructure doesn't stop at Azure, or when your team already lives in Terraform. It costs you one thing Bicep doesn't: state. Handle state well and Terraform is reliable. Handle it badly and it becomes your biggest single risk, a plain-text file that maps, and sometimes exposes, your whole environment.

The 2026 baseline is clear: a remote `azurerm` backend with Entra ID and OIDC, least-privilege data roles, network restrictions, state split by layer and environment, pinned AzureRM 5.x and AzAPI for anything AzureRM doesn't yet cover.

Start this week:

1. Find every local `terraform.tfstate` in your organization and move it to a remote backend.
2. Switch backend authentication from access keys to Entra ID.
3. Review who can read the state containers.
4. Check provider pins; plan the 4.x to 5.x upgrade with resource provider registration in mind.
5. Agree on which tool owns which resources if you also use Bicep.

Next, continue with [unit 7 on Azure virtual machines](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-machines-guide/), the first resource type you'll likely describe in code, and later [unit 8 on VM scale sets](https://www.m365.fm/learn/course/azure-administration-professional/azure-vm-scale-sets/). If you skipped it, go back to [unit 5 on Bicep vs ARM templates](https://www.m365.fm/learn/course/azure-administration-professional/azure-bicep-arm-templates/) for Azure's native option. Glossary entries on m365.fm: [Terraform](https://www.m365.fm/entity/terraform/), [Terraform state](https://www.m365.fm/entity/terraform-state/), [Terraform provider](https://www.m365.fm/entity/terraform-provider/), [OpenTofu](https://www.m365.fm/entity/opentofu/) and [infrastructure as code](https://www.m365.fm/entity/infrastructure-as-code/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

1. Comparing Terraform and Bicep (last updated March 30, 2023; metadata updated June 17, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/developer/terraform/comparing-terraform-and-bicep (S)
2. Store Terraform state in Azure Storage (last updated September 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/developer/terraform/store-state-in-azure-storage (S)
3. Backend type: azurerm (Terraform v1.17.x). HashiCorp Developer. https://developer.hashicorp.com/terraform/language/backend/azurerm (S)
4. State (Terraform language documentation, v1.17.x). HashiCorp Developer. https://developer.hashicorp.com/terraform/language/state (S)
5. Azure Provider (AzureRM) documentation, provider arguments. HashiCorp, terraform-provider-azurerm repository. https://github.com/hashicorp/terraform-provider-azurerm/blob/main/website/docs/index.html.markdown (S)
6. Azure Provider 4.0 Upgrade Guide. HashiCorp, terraform-provider-azurerm repository. https://github.com/hashicorp/terraform-provider-azurerm/blob/main/website/docs/guides/4.0-upgrade-guide.html.markdown (S)
7. Azure Provider 5.0 Upgrade Guide. HashiCorp, terraform-provider-azurerm repository. https://github.com/hashicorp/terraform-provider-azurerm/blob/main/website/docs/guides/5.0-upgrade-guide.html.markdown (S)
8. Terraform AzureRM provider 5.0 now generally available (July 29, 2026). Microsoft Tech Community, Azure Tools Blog. https://techcommunity.microsoft.com/blog/AzureToolsBlog/terraform-azurerm-provider-5-0-now-generally-available/4542085 (S)
9. terraform-provider-azurerm CHANGELOG (5.16.0, December 3, 2026). HashiCorp. https://github.com/hashicorp/terraform-provider-azurerm/blob/main/CHANGELOG.md (S)
10. Choose between AzureRM and AzAPI Terraform providers (last updated May 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/developer/terraform/provider-selection-azurerm-vs-azapi (S)
11. Overview of Azure Export for Terraform (last updated March 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/developer/terraform/azure-export-for-terraform/export-terraform-overview (S)
12. Import existing resources (import block, Terraform v1.17.x). HashiCorp Developer. https://developer.hashicorp.com/terraform/language/import (S)
13. Azure Verified Modules (project home). Microsoft / Azure GitHub Pages. https://azure.github.io/Azure-Verified-Modules/ (S)
14. Terraform AzureRM provider 4.0 adds provider-defined functions (August 22, 2024). HashiCorp blog. https://www.hashicorp.com/blog/terraform-azurerm-provider-4-0-adds-provider-defined-functions (S)
15. IBM Completes Acquisition of HashiCorp (February 27, 2025). IBM Newsroom. https://newsroom.ibm.com/2025-02-27-ibm-completes-acquisition-of-hashicorp,-creates-comprehensive,-end-to-end-hybrid-cloud-platform (S)
16. HashiCorp adopts Business Source License (August 10, 2023). HashiCorp blog. https://www.hashicorp.com/blog/hashicorp-adopts-business-source-license (S)
17. Linux Foundation Launches OpenTofu: A New Open Source Alternative to Terraform (September 20, 2023). Linux Foundation press release. https://www.linuxfoundation.org/press/announcing-opentofu (S)
18. State locking (Terraform v1.17.x). HashiCorp Developer. https://developer.hashicorp.com/terraform/language/state/locking (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Tech Community "Securing Terraform State in Azure" (2023, body not retrievable), DataCamp "Terraform on Azure" tutorial, KodeKloud "Azure Storage Backend" notes, older version pages of the HashiCorp `azurerm` backend documentation.

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 6 "Terraform on Azure". Video: LTYF29spFjk "Terraform Simply Explained" (14:46). No English summary and no German transcript available; only the title was used. Content claims about Terraform from the unit 5 videos (Yh3Gi5hZyEo, 9j9ruRSbLUQ, German transcripts) were checked: "Terraform waits weeks for provider updates, Bicep is the only option for new features" is flagged as outdated because of AzAPI [10]; "Bicep for platform, Terraform for multi-cloud" matches [1].
- Boundaries: Bicep syntax, what-if, deployment stacks and modules are unit 5 and only referenced. RBAC (unit 2), Policy (unit 3) and management groups (unit 1) are linked.
- [1] is old (2023) but is still Microsoft's live comparison page; its statements on state, scope, policy and processing remain valid. It doesn't cover AzAPI, which is why [10] is used for day-one support.
- [2] still shows an access key and an `azurerm ~>3.0` pin; the article calls this a lab example and uses [3] for production authentication.
- [5], [6], [7], [9] were read as raw files from the public hashicorp/terraform-provider-azurerm GitHub repository (the Terraform Registry pages are script-rendered). learn.microsoft.com was blocked for curl in this session; Learn pages were opened with WebFetch.
- [16] and [17] are the primary announcements (HashiCorp blog, Linux Foundation press release); they replaced the InfoQ and TechTarget articles in Round A. The article still doesn't state OpenTofu's license.
- Our recommendation, not from a source: blob versioning, soft delete, delete lock, one account per environment, disabling shared key, Storage Blob Data Reader for admins, the state layout table, the worked example (illustrative), the common mistakes table, the "Contributor doesn't grant blob data access" remark (general Azure RBAC behavior, covered in unit 2).
- Volatile: AzureRM version (5.16.0), Terraform version line (1.17.x), license and ownership, AzAPI scope. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the video title, the related unit 5 transcripts and 17 sources opened today. No pre-written source article existed for this course.
- Word count (`wc -w`, H1 to end of conclusion): 4,009.
- Internal links: course page (3x), units 1, 2, 3, 5 (previous), 7 (next), 8 (slugs from `artikel-slugs.txt`; written in parallel); entities terraform, terraform-state, terraform-provider, opentofu, infrastructure-as-code, mirko-peters (`data/entities.json`).
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Verified: AzureRM 4.0 subscription_id rule and validate exception, 5.0 GA (July 29, 2026) and its changes, latest release 5.16.0 (December 3, 2026), `azurerm` backend auth recommendations and roles (v1.17.x), Learn state article (access key, `~>3.0`, quotes), AzAPI page quotes, aztfexport commands and portal limits (1,000 resources, 4 MB), IBM close date February 27, 2025.
- Replaced press sources with primary ones: [16] HashiCorp BSL announcement (August 10, 2023; MPL 2.0 to BSL 1.1, "competitive offering" wording confirmed) and [17] Linux Foundation OpenTofu press release (September 20, 2023). OpenTofu sentence adjusted ("first named OpenTF").
- Word count (`wc -w`, H1 to end of conclusion): 4,008.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered before the first H2; meta title corrected to 56 characters (was listed as 55), description 153; 8 FAQ; course page linked 2x; prev (unit 5) and next (unit 7) links correct.
- Clarified the day-one note: the provider delay can still apply to AzureRM resource blocks, not to Terraform as a whole.
- Expert addition: stale locks are released with `terraform force-unlock` and the lock ID, with HashiCorp's warning [18] (opened today with WebFetch).
- Overlap with unit 5 checked: Bicep basics only referenced.
- Word count (`wc -w`, H1 to end of conclusion): 4,032.
