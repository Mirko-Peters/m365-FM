# SEO metadata

| Field | Value |
|---|---|
| Meta title | Bicep vs ARM Templates: Azure IaC for Admins (44 characters) |
| Meta description | Bicep vs ARM templates for Azure admins: syntax, what-if, parameters, modules, deployment stacks, limits and a safe path from portal clicks to code. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-bicep-arm-templates/` |
| Main keyword | Bicep vs ARM templates |
| Search intent | Comparative with a practical follow-up: "Should I write Bicep or ARM JSON templates, how do they relate, and how do I deploy them safely?" Audience: Azure administrators who deploy through the portal or PowerShell today and want repeatable deployments |
| Secondary keywords | Azure Bicep, ARM template, infrastructure as code Azure, Bicep what-if, Bicep parameters file, bicepparam, Bicep modules, deployment stacks, decompile ARM to Bicep, export template Azure portal, incremental vs complete mode |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,335 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Bicep vs ARM templates". Page one shows Microsoft Learn ("Comparing JSON and Bicep for templates", "What is Bicep?", the Learn training module "Implement Bicep"), TechTarget's "Compare Azure Bicep vs ARM templates", a Microsoft Inside Track story about moving from JSON to Bicep, and several blog and community posts (cloudwards, dev.to, itnext).

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Comparing JSON and Bicep for templates" | exact side-by-side syntax for every construct | syntax only; no guidance on which to choose, no deployment workflow |
| Learn "What is Bicep?" | official benefits list, transpile model, no state files | no admin workflow, no limits, no migration path from existing templates |
| TechTarget and blog comparisons | readable pros and cons | often dated (2021 to 2023), miss deployment stacks, `.bicepparam`, the deprecation of complete mode and the retirement of non-AVM public modules |

**Gaps this article fills:** Most results stop at "Bicep is shorter". Admins need more: how Bicep and ARM JSON relate at deployment time, how to preview changes with what-if, how to handle parameters and secrets, how to reuse code with modules, why complete mode is being phased out in favor of deployment stacks, which hard limits apply, and how to turn an existing portal-built resource group into code. This article covers all of that with commands, tables and a worked example. Terraform has its own unit in this course and is only touched on here.

---

# Bicep vs ARM Templates: Which One Azure Admins Should Write in 2026

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Bicep and ARM templates are two ways to write the same thing. An ARM template is a JSON file that Azure Resource Manager deploys. Bicep is a simpler language that the Bicep CLI converts into an ARM JSON template during deployment, so both use the same engine, the same resource types and the same API versions [1][2]. Microsoft recommends Bicep for new work [2]. Write new code in Bicep, keep existing JSON templates running, and convert them when you touch them.

> **Key takeaways**
> - Bicep is "a transparent abstraction over a Resource Manager JSON template" [1]. Anything valid in an ARM template is valid in Bicep [1].
> - Both are declarative and idempotent. Deploy the same file many times and you get the same result [1][2].
> - Neither keeps a state file. Azure stores the state, and the what-if operation compares your file with what exists before you deploy [1][4].
> - Use `.bicepparam` files per environment, keep secrets in Key Vault, and mark sensitive outputs with `@secure()` [7][14].
> - Complete mode "will be gradually deprecated". Use deployment stacks when a deployment must also delete resources [6][5].
> - Hard limits still apply: 4 MB per template, 256 parameters, 800 resources and 64 outputs, and 800 deployments in the history of each scope (as of December 2026) [10][11].

> **About this unit:** This is unit 5 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. Unit 4 covered [Azure PowerShell for admins](https://www.m365.fm/learn/course/azure-administration-professional/azure-powershell-for-admins/), which is imperative: you tell Azure each step. This unit moves you to declarative infrastructure as code with Azure's native languages. The next unit covers [Terraform on Azure](https://www.m365.fm/learn/course/azure-administration-professional/terraform-on-azure/).

## Why admins move from portal clicks to templates

The first video in this unit, "Infrastructure as Code in Azure Explained for Beginners", starts with a familiar picture. You build a test environment in the portal: a resource group, a virtual network, two virtual machines and a storage account. That is dozens of clicks. Then you repeat it for test and production. Somewhere along the way one firewall rule is different, one VM size is larger, one setting was "just tried out". The video calls this configuration drift, and it is the normal result of building environments by hand.

Microsoft's own description of the problem is similar. Infrastructure as code means you define the infrastructure in code, keep it in a source repository, version it, and let anyone on the team deploy similar environments from it [2]. The practical benefits for an admin are simple:

- **Repeatable results.** Templates are idempotent: "you can deploy the same template many times and get the same resource types in the same state" [2].
- **Review before change.** A change to a file can go through a pull request. A click cannot.
- **Rollback by redeploy.** If a change breaks something, you redeploy the last known good version of the file.
- **Orchestration.** Resource Manager works out the order of interdependent resources and deploys in parallel where possible [2].
- **Validation first.** A template is deployed only after it passes validation, so a deployment is less likely to stop half-finished [2].

The second video, "ARM Templates Simply Explained", introduces the original JSON format. The third, "Bicep for Azure: Infrastructure as Code Explained", shows why Microsoft built Bicep on top of it. This article goes further into the admin workflow: preview, parameters, modules, deletions, limits and migration.

## How Bicep and ARM templates relate

The most important fact in this unit: Bicep does not replace Azure Resource Manager. It replaces the way you write for it.

When you deploy an ARM template, Resource Manager converts each resource definition into REST API calls. For a storage account it sends a `PUT` request to the `Microsoft.Storage` resource provider, using the `apiVersion` from the template [2]. When you deploy a Bicep file, the Bicep CLI first converts it into an ARM JSON template, and then the same process runs [1]. Microsoft's words: "During deployment, the Bicep CLI converts a Bicep file into a Resource Manager JSON template" [1].

That has three consequences you can rely on:

1. **Same coverage.** "Resource types, API versions, and properties that are valid in a Resource Manager template are valid in a Bicep file" [1].
2. **Same day-one support.** Bicep "immediately supports all preview and GA versions for Azure services". You don't wait for a tool update when a resource provider ships a new API version [1]. ARM templates have the same property [2].
3. **Same deployment history.** Both show up as deployments at their scope in the portal, with template, parameters and outputs [2].

The Bicep video says the name comes from "ARM" spelled backwards. Treat that as a joke from the video. The real point is the one Microsoft makes: Bicep is a layer over ARM, not a new engine [1].

### Side by side: the same storage account

Microsoft's own example shows the difference. In Bicep:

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

The equivalent ARM JSON template needs a `$schema`, a `contentVersion`, a `parameters` section with typed objects, bracketed expressions such as `"[parameters('location')]"`, and a `resources` array [1]. It is about twice as long and much easier to break with a missing comma, which is what the Bicep video demonstrates. Microsoft keeps a full construct-by-construct comparison of both syntaxes on Learn [3].

## Bicep vs ARM templates: the comparison table

| Topic | ARM template (JSON) | Bicep |
|---|---|---|
| File format | `.json`, with `$schema` and `contentVersion` | `.bicep`, its own concise syntax [1] |
| Expressions | Bracketed expressions like `"[concat(...)]"` | Direct function calls and string interpolation; no `[...]` [1] |
| Resource references | `resourceId()` and `reference()` functions | Symbolic names, for example `storageAccount.id` [1][14] |
| Dependencies | Declare `dependsOn` yourself | Inferred when you use a symbolic name [1] |
| Structure | Fixed sections for parameters, variables, outputs | Declare parameters, variables and outputs anywhere [1] |
| Reuse | Linked and nested templates | Modules, local or from a registry or template spec [12] |
| Parameters file | `.parameters.json` | `.bicepparam` (or JSON) [7] |
| Deploys through | Resource Manager | Converted to JSON, then Resource Manager [1] |
| State file | None | None [1] |
| Preview | what-if | what-if [2][4] |
| Editor support | VS Code, Visual Studio | VS Code and Visual Studio extensions with IntelliSense and validation [1] |
| Microsoft's guidance | Still supported | Recommended for new work [2] |
| Cost | Free | Free and open source, supported by Microsoft Support [1] |

Microsoft's ARM template overview says it directly: "If you're considering infrastructure as code options, we recommend looking at Bicep" [2].

### When ARM JSON still makes sense

Bicep is the default, but JSON has not disappeared. Keep or use JSON when:

- **You inherit a large template library.** Rewriting working templates for style alone is wasted effort. Convert a template when you need to change it.
- **A product or partner ships JSON.** Many Azure Marketplace offers and older quickstarts arrive as JSON. You can deploy them as they are, or call them as a module from Bicep [12].
- **A tool reads or generates JSON.** Portal export, deployment history and many APIs speak JSON [2][9].
- **You want to see exactly what was deployed.** Every Bicep deployment becomes JSON anyway. Run `az bicep build` to see it.

Our recommendation, not a Microsoft rule: one language per repository. A mix of hand-written JSON and Bicep for the same workload makes reviews slower.

## Set up your tools

You need very little:

1. **Azure CLI.** Bicep is built into the Azure CLI. Deploying Bicep files needs version 2.20.0 or later, and using a `.bicepparam` file needs Azure CLI 2.53.0 or later with Bicep CLI 0.22 or later [13]. In practice, install the current version.
2. **Azure PowerShell** if your team prefers it. What-if is available there too [4]. Azure PowerShell doesn't install the Bicep CLI for you; install it manually, or PowerShell deployments of Bicep files fail [19].
3. **Visual Studio Code with the Bicep extension.** It gives IntelliSense, type safety and syntax validation while you type [1].
4. **A Git repository** in GitHub or Azure DevOps.
5. **A test subscription or resource group** where mistakes are cheap.

If you can't install anything, Azure Cloud Shell has the Azure CLI ready [13].

### Permissions you need

To deploy a Bicep file or ARM template you need write access on the resources you deploy and access to all operations on `Microsoft.Resources/deployments`. For a virtual machine that means `Microsoft.Compute/virtualMachines/write` plus `Microsoft.Resources/deployments/*`. What-if needs the same permissions [4]. Unit 2 of this course explains how to grant this with least privilege in [Azure RBAC explained](https://www.m365.fm/learn/course/azure-administration-professional/azure-rbac-explained/).

## The anatomy of a Bicep file

A Bicep file usually contains five kinds of declarations:

| Element | Purpose | Admin tip |
|---|---|---|
| `targetScope` | Resource group (default), subscription, management group or tenant | Set it to `'subscription'` to create resource groups |
| `param` | Values that change between deployments | Use for environment, location, SKU; keep constants as variables [14] |
| `var` | Computed values | Put complex expressions here, not inside resource properties [14] |
| `resource` | What to deploy, with type and API version | Use a recent API version; new features often need it [14] |
| `module` | Another Bicep or JSON file deployed as a unit | Reuse networking, monitoring and naming logic [12] |
| `output` | Values returned after deployment | Never output secrets without `@secure()` [14] |

Microsoft's best practices add a few rules worth adopting from day one [14]:

- Use lower camel case names such as `storageAccount`.
- Build resource names from meaningful text plus `uniqueString(resourceGroup().id)`. `uniqueString()` alone is not meaningful, isn't guaranteed globally unique and can start with a number, which storage accounts don't allow.
- Give parameters safe defaults, for example low-cost SKUs, so a test deployment doesn't create cost by accident.
- Use `@allowed` sparingly. Azure adds SKUs, and a strict list can block valid deployments later.
- Prefer implicit dependencies over `dependsOn`. Reference existing resources with the `existing` keyword instead of passing values through outputs.

## Deploy safely: validate, preview, then deploy

An admin's daily workflow with Bicep has three steps. They look the same for ARM JSON.

### Step 1: choose the scope command

| Scope | Deploy | Preview |
|---|---|---|
| Resource group | `az deployment group create` | `az deployment group what-if` |
| Subscription | `az deployment sub create` | `az deployment sub what-if` |
| Management group | `az deployment mg create` | `az deployment mg what-if` |
| Tenant | `az deployment tenant create` | `az deployment tenant what-if` |

What-if is supported at all four scopes [4]. In PowerShell the equivalents are `New-AzResourceGroupDeployment -WhatIf` and `New-AzSubscriptionDeployment -WhatIf` [4].

### Step 2: run what-if and read the change types

```bash
az deployment group what-if \
  --resource-group rg-app-test \
  --template-file main.bicep \
  --parameters main.test.bicepparam
```

What-if "doesn't make any changes to existing resources" [4]. It predicts what will happen and labels each resource:

| Change type | Meaning |
|---|---|
| Create | Defined in the file, doesn't exist yet |
| Modify | Exists, will be redeployed with changed properties |
| NoChange | Exists, will be redeployed without property changes |
| Delete | Exists but isn't in the file; only with complete mode for JSON templates |
| Ignore | Exists but isn't in the file; won't be touched |
| Deploy | Will be redeployed; what-if can't tell whether properties change |
| NoEffect | Read-only property the service ignores |

Source: [4]. Expect some noise. What-if can "short-circuit" when it can't calculate a resource ID or API version before the deployment runs. Azure CLI 2.75.0 or later and Az PowerShell 13.1.0 or later show diagnostics when that happens [4]. Resources deployed through template links, including template spec references, are not visible in what-if results [4]. What-if also stops expanding nested templates after 500 nested templates, 800 resource groups or five minutes and marks the rest as Ignore [4].

With Azure CLI 2.76.0 or later you can set `--validation-level`: `Provider` (default, full validation including permissions), `ProviderNoRbac` (checks read permissions only) or `Template` (static checks only) [4]. `ProviderNoRbac` is useful when a reviewer should validate a change without holding deployment rights.

### Step 3: deploy with a confirmation prompt

```bash
az deployment group create \
  --resource-group rg-app-test \
  --template-file main.bicep \
  --parameters main.test.bicepparam \
  --confirm-with-what-if
```

`--confirm-with-what-if` (or `-c`) shows the preview and asks before it deploys [4]. Use it for every manual production deployment. In a pipeline, run what-if with `--no-pretty-print` to get JSON you can check automatically [4].

One trap from the CLI documentation: if you run concurrent deployments to the same resource group with the same deployment name, only the last one completes [13]. Give each pipeline run a unique deployment name.

## Parameters and secrets per environment

The same Bicep file should deploy development, test and production. The differences live in parameters files. Bicep supports a native `.bicepparam` file or a standard JSON parameters file [7]. A `.bicepparam` file starts with a `using` statement that points at the Bicep file:

```bicep
using 'main.bicep'

param environmentName = 'test'
param location = 'westeurope'
param vmSize = 'Standard_B2s'
```

Microsoft suggests labels such as `main.dev.bicepparam` and `main.prod.bicepparam` [7]. You can convert between formats with `build-params` and decompile a JSON parameters file into a Bicep parameters file [7].

Two security rules:

- **No secrets in parameters files.** "A parameters file saves parameter values as plain text." Keep sensitive values in Key Vault and reference them [7].
- **No secrets in outputs.** Outputs "can be accessed by anyone who has access to the deployment history" unless you mark them with `@secure()` [14].

The first video in this unit lists hardcoded secrets as one of three beginner mistakes. That matches Microsoft's guidance.

## Reuse with modules, template specs and verified modules

As soon as two teams write the same virtual network or Log Analytics workspace, you want modules. A module is a Bicep file (or ARM JSON file) deployed from another Bicep file [12]. You share modules in two ways [12]:

| Option | Works with | Deploy from | Choose it when |
|---|---|---|---|
| Private Bicep module registry (Azure Container Registry) | Bicep only | Another Bicep file | Your teams all write Bicep |
| Template spec | Bicep and JSON | API, PowerShell, CLI, portal, Bicep | Non-Bicep users or portal users must deploy the same code |

Microsoft calls the choice "mostly a matter of preference" [12]. Access to both is controlled by Azure RBAC.

For public modules, use **Azure Verified Modules (AVM)**. Microsoft describes AVM as an initiative "to consolidate and set the standards for what a good Infrastructure-as-Code module looks like", across Bicep and Terraform, "owned by Azure engineering and supported by Microsoft" [15]. AVM provides resource modules and pattern modules [15]. Note the change as of December 2026: "Non-Azure Verified Modules are retired from the public module registry" [12]. If old code references a public module that is not part of AVM, plan a replacement.

## Deleting resources: incremental mode, complete mode and deployment stacks

This is the section many comparisons get wrong.

**Incremental mode is the default.** Resource Manager leaves resources that exist in the resource group but are not in the template unchanged, and adds the resources that are in the template [6]. One misunderstanding to avoid: when you redeploy an existing resource, all its properties are reapplied. Properties are not merged. A property you leave out of the template can be reset [6].

**Complete mode is on its way out.** Complete mode deletes resources that exist in the resource group but not in the template. Microsoft now says complete mode "is not recommended" and "will be gradually deprecated" [6]. If you still use it, always run what-if first [6].

**Deployment stacks are the replacement.** A deployment stack is a resource (`Microsoft.Resources/deploymentStacks`) that manages a group of resources as one unit [5]. When you remove a resource from the template, the stack can detach it or delete it, depending on the `actionOnUnmanage` setting [5]. Stacks can also add deny settings, for example `DenyDelete`, which protect managed resources through a deny assignment [5].

What you need to know about stacks, as of December 2026:

- They work at resource group, subscription and management group scope [5].
- They need Azure CLI 2.61.0 or later or Azure PowerShell 12.0.0 or later [5].
- Two built-in roles exist: **Azure Deployment Stack Contributor** (manage stacks, but no deny assignments) and **Azure Deployment Stack Owner** (including deny assignments) [5].
- Deployment stacks are generally available since May 2024 [17]. What-if supports stacks and shows resources that would be detached or deleted [4]; that preview mode is also generally available [18].
- Microsoft keeps a separate page of known issues; check it before you use stacks in production [5].

A safe starting pattern is `actionOnUnmanage` set to `detachAll` with deny settings `none`, as in Microsoft's examples [5]. Move to delete actions only after your team trusts its what-if reviews.

## From portal to code: export and decompile

Most admins don't start from an empty file. They have resource groups built by hand. Azure gives you two tools:

**Export template.** In the portal, open the resource group, select the resources and choose **Export template** [9]. The portal shows the result as ARM JSON or, on the **Bicep** tab, directly as a Bicep file. Bicep export works only in the portal; the CLI and PowerShell export JSON [20]. Know the limits before you rely on it [9]:

- Export "is not guaranteed to succeed" and "is not a reliable way to turn pre-existing resources into templates that are usable in production".
- Some password parameters can be missing.
- Resource groups with more than 200 resources can't be exported.
- The result is a point-in-time snapshot and does not stay in sync.

**Decompile.** Turn JSON exported with the CLI, or any older template, into Bicep:

```bash
az group export --name rg-legacy > main.json
az bicep decompile --file main.json
```

Microsoft warns that "there's no guaranteed mapping from JSON ARM templates to Bicep". Expect warnings and errors to fix [8].

The video advice "export an ARM template" is a good learning step. Treat the export as a draft, not as production code. Replace hardcoded values with parameters, remove read-only properties, and run what-if against the existing resource group until it shows only NoChange or expected Modify entries.

## Limits to know (as of December 2026)

| Limit | Value | Source |
|---|---|---|
| Template size after expansion | 4 MB | [10] |
| Single resource definition | 1 MB | [10] |
| Parameters file size | 4 MB | [10] |
| Parameters per template | 256 | [10] |
| Resources per template (including copy count) | 800 | [10] |
| Outputs per template | 64 | [10] |
| Deployments in history per scope | 800; automatic cleanup starts above 700 and trims to 600 | [11] |
| Portal export | max. 200 resources per resource group | [9] |

You can work around some template limits with nested templates or by combining values into objects [10]. Automatic history cleanup removes only the deployment record, not the resources. After cleanup you can no longer see that deployment's template and parameters in the portal [11]. Your Git history becomes the real record.

## Worked example: a repeatable test environment for a 400-user company

**Situation.** A mid-sized company runs one web app on two VMs. The test environment was built by hand two years ago and no longer matches production. The admin team wants test and production from one definition.

**Week 1: capture what exists.**

1. Export the test resource group from the portal as Bicep, or export JSON with the CLI and decompile it [8][20].
2. Split the result into `network.bicep`, `compute.bicep` and `main.bicep` as modules [12].
3. Replace hardcoded names with parameters plus `uniqueString(resourceGroup().id)` [14].
4. Create `main.test.bicepparam` and `main.prod.bicepparam` [7].

**Week 2: prove it matches.**

1. Run `az deployment group what-if` against the existing test resource group [4].
2. Fix the file until the output shows NoChange for everything that should stay the same.
3. Commit to Git. From now on every change starts as a pull request.

**Week 3: deploy production from the same file.**

1. Run what-if against production. Expect Modify entries where production drifted from test, for example a different VM size.
2. Decide for each difference: is the file wrong or is production wrong?
3. Deploy with `--confirm-with-what-if` in a maintenance window [4].

**Result.** One definition for two environments, a reviewable history, and a documented answer to "what changed?". The team did not use complete mode. Clean-up of old test resources moves to a deployment stack later [5][6].

## Common mistakes

| Mistake | Why it hurts | Fix |
|---|---|---|
| Deploying without what-if | Surprises in production | Use `--confirm-with-what-if` or `-WhatIf` [4] |
| Expecting incremental mode to keep unlisted properties | Properties are reapplied, not merged | Define every property you care about [6] |
| Using complete mode to clean up | Deprecated, can delete more than intended | Use deployment stacks [5][6] |
| Secrets in `.bicepparam` or outputs | Plain text, visible in deployment history | Key Vault and `@secure()` [7][14] |
| Treating portal export as finished code | Missing values, snapshot only | Export as Bicep or decompile, clean up, verify with what-if [8][9][20] |
| Same deployment name in parallel runs | Earlier runs are replaced | Unique names per run [13] |
| Old public registry modules | Non-AVM modules are retired | Switch to Azure Verified Modules [12][15] |
| Building in production first | No safe place to learn | Separate test subscription, as the first video recommends |

## Where Bicep and ARM fit with Policy and other tools

Templates and Azure Policy work together. Resource Manager runs preflight validation before a deployment. According to Microsoft's Terraform comparison, Bicep's preflight validation stops a resource that violates a deny policy before the deployment starts [16]. The first video calls this "Policy as Code". In Azure terms, Policy defines the guardrails and templates produce resources that should already meet them. The difference between the two is covered in [Azure Policy vs RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/).

Bicep only targets Azure [16]. If you manage other clouds or on-premises platforms with the same tool, the next unit on Terraform is the better fit. Many organizations use both, as the Bicep video says: Bicep for the Azure platform, Terraform for multi-cloud workloads.

## FAQ

### Is Bicep replacing ARM templates?

Bicep replaces the JSON authoring experience, not Azure Resource Manager. Every Bicep file becomes an ARM JSON template during deployment [1]. Microsoft recommends Bicep for new work, and JSON templates continue to work [2].

### Can I convert an ARM template to Bicep?

Yes. Run `az bicep decompile --file main.json`. The conversion is best effort, and Microsoft says there is "no guaranteed mapping", so fix warnings and test with what-if [8].

### Does Bicep have a state file like Terraform?

No. "Azure stores all states" [1]. What-if compares your file with what exists in Azure at the time you run it [4].

### How do I preview changes before deploying Bicep?

Use `az deployment group what-if`, or add `--confirm-with-what-if` to the create command. In PowerShell use `-WhatIf` or `-Confirm` [4].

### How do I delete resources that are no longer in my template?

Use a deployment stack with an `actionOnUnmanage` setting that deletes. Complete mode still exists for JSON templates but is not recommended and will be gradually deprecated [5][6].

### Where do I store secrets for a Bicep deployment?

In Azure Key Vault. Parameters files are plain text, and unsecured outputs are visible in deployment history [7][14].

### What is the maximum size of an ARM template?

4 MB after expansion, with 1 MB per resource definition, 256 parameters, 800 resources and 64 outputs, as of December 2026 [10].

## Conclusion and next steps

Bicep vs ARM templates is not a contest between two engines. It is one engine with two languages. ARM JSON is what Azure Resource Manager reads; Bicep is what people should write. You keep the same coverage, the same day-one support for new API versions and no state file to protect. What changes is readability, automatic dependencies, modules and better editor support.

The admin workflow matters more than the language: parameters per environment, secrets in Key Vault, what-if before every change, Git for history, and deployment stacks instead of complete mode when deletions are needed.

Start this week:

1. Install the Azure CLI and the Bicep extension for VS Code.
2. Export one small test resource group and decompile it.
3. Clean up the file and run what-if until it shows no unexpected changes.
4. Commit it to Git and require a pull request for changes.
5. Create one `.bicepparam` file per environment.

Next, continue with [unit 6 on Terraform on Azure](https://www.m365.fm/learn/course/azure-administration-professional/terraform-on-azure/) to see when a multi-cloud tool with its own state file fits better. Later, [unit 7 on Azure virtual machines](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-machines-guide/) and [unit 12 on virtual networks](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-network-vnet/) give you resources worth describing in code. Glossary entries on m365.fm: [Bicep](https://www.m365.fm/entity/bicep/), [ARM template](https://www.m365.fm/entity/arm-template/), [Azure Resource Manager](https://www.m365.fm/entity/azure-resource-manager/), [Bicep what-if](https://www.m365.fm/entity/bicep-what-if/), [Bicep module](https://www.m365.fm/entity/bicep-module/), [Azure deployment stacks](https://www.m365.fm/entity/azure-deployment-stacks/) and [infrastructure as code](https://www.m365.fm/entity/infrastructure-as-code/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

1. What is Bicep? (last updated January 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/overview (S)
2. Templates overview (ARM templates; last updated June 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/overview (S)
3. Comparing JSON and Bicep for templates (last updated December 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/compare-template-syntax (S)
4. Bicep what-if: preview changes before deployment (last updated March 3, 2026; includes required permissions). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-what-if (S)
5. Create and deploy Azure deployment stacks in Bicep (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deployment-stacks (S)
6. Azure Resource Manager deployment modes (last updated June 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-modes (S)
7. Create parameters files for Bicep deployment (last updated June 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/parameter-files (S)
8. Decompile a JSON ARM template to Bicep (last updated July 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/decompile (S)
9. Use Azure portal to export a template (last updated June 26, 2026; limitations section updated December 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/export-template-portal (S)
10. ARM template best practices (template limits; last updated June 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/best-practices (S)
11. Automatic deletions from deployment history (last updated December 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/templates/deployment-history-deletions (S)
12. Bicep modules (last updated June 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/modules (S)
13. Deploy Bicep files with the Azure CLI (last updated May 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/deploy-cli (S)
14. Best practices for Bicep (last updated July 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/best-practices (S)
15. Azure Verified Modules (project home). Microsoft / Azure GitHub Pages. https://azure.github.io/Azure-Verified-Modules/ (S)
16. Comparing Terraform and Bicep (last updated March 30, 2023; metadata updated June 17, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/developer/terraform/comparing-terraform-and-bicep (S)
17. ARM Deployment Stacks now GA! (May 2024). Microsoft Tech Community, Azure Governance and Management Blog. https://techcommunity.microsoft.com/blog/azuregovernanceandmanagementblog/arm-deployment-stacks-now-ga/4145469 (S)
18. Now generally available: what-if for Azure deployment stacks (2026). Microsoft Tech Community, Azure Governance and Management Blog. https://techcommunity.microsoft.com/blog/AzureGovernanceandManagementBlog/now-generally-available-what-if-for-azure-deployment-stacks/4547614 (S)
19. Install Bicep tools (last updated July 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/install (S)
20. Use Azure portal to export a Bicep file (last updated June 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/bicep/export-bicep-portal (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): TechTarget "Compare Azure Bicep vs ARM templates", Microsoft Inside Track "Revolutionizing our ARM template deployment at Microsoft with shift from JSON to BICEP", Learn training "What is Bicep?" (Implement Bicep module), cloudwards.net, dev.to and itnext.io comparisons.

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 5 "Bicep and ARM templates". Videos: Yh3Gi5hZyEo "Infrastructure as Code in Azure Explained for Beginners" (16:30; English summary and German transcript read in parts; drift example, declarative vs imperative, Policy as Code, three beginner mistakes reused in prose), ljahRIeTo4Y "ARM Templates Simply Explained" (15:07; no English summary and no German transcript available, only the title was used), 9j9ruRSbLUQ "Bicep for Azure: Infrastructure as Code Explained" (16:26; English summary and German transcript read in parts).
- Video statements flagged: the Bicep video's claim that the name is "ARM spelled backwards" is treated as a joke in the text (not documented by Microsoft). The claim that the portal team ships features "twice a day" could not be verified and is not repeated. The video's "day-zero support" for Bicep matches [1]. Neither video mentions deployment stacks, `.bicepparam` or the deprecation of complete mode; added from [5][6][7].
- Boundaries: Terraform, state files, AzAPI and multi-cloud are unit 6 and only mentioned. RBAC details are unit 2, Policy vs RBAC unit 3, PowerShell unit 4.
- Sources [1] to [14] were read today as the Markdown source files of the Microsoft Learn pages in the public MicrosoftDocs/azure-docs GitHub repository (learn.microsoft.com itself was blocked for curl in this session); dates are the `ms.date` values. [15] and [16] were opened with WebFetch.
- Deployment stacks: the stack page [5] carries no preview label (December 2026). GA since May 2024 per the Tech Community announcement [17]; what-if for stacks GA per [18] (post date not shown on the page; last modified August 2026).
- Our recommendation, not from a source: one language per repository, the three-week worked example (illustrative), `detachAll` as a starting point (taken from Microsoft's examples, the advice to start there is ours), the common mistakes table.
- Volatile: CLI minimum versions, validation levels, AVM registry status, complete mode deprecation timeline. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the video summaries and transcripts listed above and 16 sources opened today. No pre-written source article existed for this course.
- Word count (`wc -w`, H1 to end of conclusion): 4,268.
- Internal links: course page (3x), units 2, 3, 4 (previous), 6 (next), 7, 12 (slugs from `artikel-slugs.txt`; written in parallel); entities bicep, arm-template, azure-resource-manager, bicep-what-if, bicep-module, azure-deployment-stacks, infrastructure-as-code, mirko-peters (`data/entities.json`).
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Re-verified against the current Learn source files (ms.date checked): Bicep overview quotes, what-if limits and CLI versions (2.75.0, 2.76.0, Az 13.1.0), deployment stack versions and roles, complete mode deprecation wording, template limits (4 MB, 256, 800, 64), history cleanup (700/600/800), export limit (200 resources), `.bicepparam` CLI 2.53.0/Bicep 0.22, AVM retirement note. All correct.
- Added: deployment stacks GA since May 2024 [17] and what-if for stacks GA [18] (Microsoft Tech Community announcements, opened today).
- Word count (`wc -w`, H1 to end of conclusion): 4,285.
- Open: [18] shows no publication date (last modified August 2026).

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer before the first H2; meta title 44 and description 148 characters; keyword in H1, intro and H2s; 7 FAQ; course page linked 2x; prev (unit 4) and next (unit 6) links match `artikel-slugs.txt`.
- Expert additions: Azure PowerShell needs a manually installed Bicep CLI [19]; the portal exports Bicep directly on the Bicep tab, CLI/PowerShell export only JSON [20] (export section, worked example and mistakes table adjusted). Both sources read today as Learn source files on GitHub.
- Less overlap with unit 6: the two Terraform-comparison quotes (Azure-only, policy preflight) are now paraphrased here; unit 6 keeps the quotes.
- Word count (`wc -w`, H1 to end of conclusion): 4,335.
