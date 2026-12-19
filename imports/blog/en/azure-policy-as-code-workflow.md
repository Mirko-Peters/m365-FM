---
title: "Azure Policy as Code: Workflow, Repo Layout and Safe Rollout"
summary: "Azure Policy as code keeps definitions, initiatives, assignments and exemptions in Git, deployed by a pipeline: test unenforced, then enforce in rings."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [policy-as-code, azure-policy, azure-policy-initiative, github-actions, azure-devops, azure-management-group]
video: ubmg-7ULUnY
video_title: "Stop Manual Governance: Automating Azure Compliance at Scale"
video_date: 2026-12-07
keypoints:
  - "Microsoft defines Azure Policy as Code as keeping policy definitions in source control and testing and validating every change before it reaches production."
  - "An initiative definition can only be created or updated after the policy definitions it references already exist in Azure."
  - "An assignment with enforcementMode DoNotEnforce evaluates compliance but does not enforce the effect or write deny entries to the Activity log."
  - "Remediation tasks can be started for deployIfNotExists policies even when the assignment's enforcementMode is DoNotEnforce."
  - "resourceSelectors and overrides let one assignment roll out by region in tiers, first with an Audit effect and later with Deny."
  - "A policy exemption is not deleted when its expiresOn date passes; the object stays for record-keeping but is no longer honored."
  - "Microsoft recommends a centralized pipeline such as GitHub workflows or Azure Pipelines so that write access to policy resources can be limited to the deployment identity."
faq:
  - q: "Should I use Bicep, Terraform or Enterprise Azure Policy as Code for Azure Policy?"
    a: "All three can deploy definitions, initiatives and assignments from a repository. Keep Bicep or Terraform if your team already uses it and manages a moderate number of policies. EPAC, an open-source PowerShell module, suits larger organizations with many teams or tenants and treats the repository as desired state, deleting unmanaged policy resources below its root scope by default. The Cloud Adoption Framework suggests considering EPAC for policies aligned with the Azure landing zone recommendations. Test any tool on a non-production scope first."
  - q: "How do I bring existing portal-created policies into Git?"
    a: "Microsoft suggests exporting existing definitions with PowerShell, Azure CLI or Azure Resource Graph queries and committing them to GitHub or Azure DevOps. After the export, treat the repository as the source of truth and stop editing those objects in the portal, otherwise the next pipeline run overwrites manual changes."
  - q: "Who should have write access to Azure Policy once it runs from a pipeline?"
    a: "Microsoft recommends limiting write permissions on policy resources to the identity that the deployment pipeline uses. People keep read access and change policy through pull requests. My rule of thumb: keep one break-glass path documented, and alert on any policy write that does not come from the pipeline identity."
  - q: "Do exemptions belong in the repository too?"
    a: "Yes. Microsoft's recommended layout includes an exemptions folder per assignment. Storing them in Git means each exemption has a reviewer, a category such as Waiver or Mitigated and an expiresOn date, and an auditor can read the history of who approved it and when."
  - q: "How long should a policy stay in audit mode before I switch to deny?"
    a: "Microsoft does not give a fixed duration. It says to validate compliance results after each stage and fail the pipeline if they are not as expected. My recommendation: keep audit until the non-compliant count is stable and explained, which in most estates takes at least a few weeks, not days."
---

Azure Policy as code means storing policy definitions, initiatives, assignments and exemptions in a Git repository and deploying them only through a CI/CD pipeline. Every change is reviewed in a pull request, tested in a non-production scope with enforcement turned off, and then enforced ring by ring until it reaches production. Nobody edits policy in the portal.

Below: Microsoft's workflow, a repository layout you can copy, and a ring-based rollout from audit to deny. For the basics, read [Azure Policy vs RBAC](https://www.m365.fm/community/u/mirko-p/blog/azure-policy-vs-rbac-differences/) first.

## What is Azure Policy as code?

Azure Policy as code is the practice of managing [Azure Policy](https://www.m365.fm/entity/azure-policy/) objects like application code: version control, peer review, automated tests and pipeline deployment. Microsoft's own definition is short: keep your policy definitions in source control and, whenever a change is made, test and validate that change.

The main benefit is traceability. When an auditor asks which policies were active on a given date, the answer is the Git history, not a portal screenshot. The broader idea is [policy as code](https://www.m365.fm/entity/policy-as-code/): rules as versioned code that a machine evaluates.

## How should you structure an Azure Policy as code repository?

Microsoft recommends one folder per policy and one per initiative, each with a `versions` subfolder, assignment files and an exemptions folder per assignment. Splitting files makes pull request diffs readable.

| File | Contains |
|---|---|
| `policy-v#.json` | The entire policy definition for that version |
| `policy-v#.rules.json` | Only the `properties.policyRule` part |
| `policy-v#.parameters.json` | Only the `properties.parameters` part |
| `policyset-v#.json` | The entire initiative definition |
| `policyset-v#.definitions.json` | The list of policies in the initiative |
| `assign.<name>.json` | One assignment of that policy or initiative |
| `exemptionName.json` | One exemption on a specific assignment |

Put initiatives in a separate `initiatives/` root folder. An [initiative](https://www.m365.fm/entity/azure-policy-initiative/) groups many policies into one assignable object.

## What are the steps in an Azure Policy as code pipeline?

The pipeline deploys definitions, then initiatives, then assignments, and tests each stage before it widens scope. Order matters: an initiative can't be created or updated until the policy definitions it references exist in Azure.

1. **Create or update definitions.** A merged change automatically updates the policy definition in Azure.
2. **Create or update initiatives.** Only after step 1 succeeded.
3. **Test and validate.** Assign with enforcement disabled to a resource group or subscription for policy testing in the environment farthest from production, typically Dev.
4. **Check results.** Query compliance through the Azure Policy SDK, Azure Resource Graph or the Azure Pipelines Security and Compliance Assessment task.
5. **Test remediation.** For `modify` and `deployIfNotExists`, grant the assignment the roles from the definition, run a remediation task and confirm the properties changed.
6. **Enforce.** Enable enforcement, then expand environment by environment until production is covered.

Microsoft recommends a centralized deployment mechanism such as GitHub workflows or Azure Pipelines, so write permissions on policy resources can be limited to the deployment identity.

### How do you test a policy definition before deployment?

Microsoft says to test definitions with `PUT` and `PATCH` REST calls, with compliant and non-compliant resources, and with edge cases such as a missing property.

## How do you roll out deny policies safely with enforcementMode?

Start every new assignment with `enforcementMode` set to `DoNotEnforce`. The policy then evaluates compliance but doesn't enforce the effect during create or update and writes no deny entries to the Activity log.

Two details are easy to miss:

- Remediation tasks for `deployIfNotExists` policies can run even while the assignment is in `DoNotEnforce`, so you can fix existing violations before enforcement.
- `nonComplianceMessages` adds your own text to the default error, for example how to comply. It only works for definitions with Resource Manager modes.

Microsoft's safe deployment guidance uses `resourceSelectors` and `overrides` instead of one assignment per ring:

| Stage | Assignment setting | Goal |
|---|---|---|
| 1 | `resourceSelectors` on the least critical region, `overrides` effect Audit | See what would be caught |
| 2 | Add regions to the selector, still Audit | Validate across all tiers |
| 3 | Reset selector to the first tier, override effect Deny | Enforce where risk is lowest |
| 4 | Add tiers until production is covered | Full enforcement |

An assignment accepts up to 10 resource selectors with up to 50 values each, and up to 10 overrides. For `modify` and `deployIfNotExists`, the same guidance moves from `DoNotEnforce` to `Default` instead of using an Audit override. If compliance results at any stage aren't as expected, the pipeline should fail.

My rule of thumb: every future deny policy runs as audit for weeks, and you flip it only once the non-compliant list contains resources you can name.

## How do you handle exemptions in policy as code?

Store each exemption as a file under its assignment, with a category, a justification and an expiry date, so it goes through the same review as policy changes.

There are two categories. **Mitigated** means the intent is met another way. **Waiver** means the non-compliance is temporarily accepted. When `expiresOn` passes, the exemption stops being honored but the object stays for record-keeping. Creating one needs `Microsoft.Authorization/policyExemptions/write` on the scope plus the `exempt/Action` permission on the assignment. Resource Policy Contributor and Security Admin have read and write on exemptions.

My recommendation: make `expiresOn` mandatory in your pipeline's validation step. An exemption without an end date is a permanent hole.

## Should you use Bicep, Terraform or Enterprise Azure Policy as Code (EPAC)?

Use a plain Bicep or Terraform pipeline if you already deploy infrastructure with that tool and manage a moderate number of policies. Use Enterprise Azure Policy as Code (EPAC) if you run many policies and assignments across several teams or tenants and want the repository to be the complete desired state.

| Option | What it is | Best fit |
|---|---|---|
| Bicep | Azure-native IaC language, listed by the Cloud Adoption Framework for automated deployments | Teams already deploying with Bicep |
| Terraform | IaC tool listed by the Cloud Adoption Framework alongside Bicep | Teams already running Terraform |
| EPAC | Open-source PowerShell module, maintained by Microsoft employees, with separate plan and deploy steps | Medium and large organizations, multiple teams or tenants |

The key difference is desired state. EPAC takes control of all policy resources below its `deploymentRootScope` and deletes any that aren't defined in the repository, unless you change that strategy. EPAC's documentation suggests the Azure landing zones policy implementation for teams with lower DevOps maturity. The Cloud Adoption Framework says to consider EPAC when you manage policies aligned with the Azure landing zone recommended policies.

My recommendation: if your Bicep or Terraform pipeline covers your needs, keep it. Try EPAC on a test scope first, because its first run removes unmanaged policy objects. More in [customizing Azure landing zones with Bicep and GitHub Actions](https://www.m365.fm/community/u/mirko-p/blog/customize-azure-landing-zones-bicep-github-actions-without-breaking-pipelines/).

Whichever you pick, assign at [management group](https://www.m365.fm/entity/azure-management-group/) scope. Policies set there automatically apply to subscriptions and resource groups below. The rules from [infrastructure as code best practices for Azure](https://www.m365.fm/community/u/mirko-p/blog/infrastructure-as-code-best-practices-azure/) apply to policy code too.

## Sources

- [Design Azure Policy as Code workflows (Microsoft Learn)](https://learn.microsoft.com/azure/governance/policy/concepts/policy-as-code)
- [Azure Policy assignment structure (Microsoft Learn)](https://learn.microsoft.com/azure/governance/policy/concepts/assignment-structure)
- [Azure Policy exemption structure (Microsoft Learn)](https://learn.microsoft.com/azure/governance/policy/concepts/exemption-structure)
- [Safe deployment of Azure Policy assignments (Microsoft Learn)](https://learn.microsoft.com/azure/governance/policy/how-to/policy-safe-deployment-practices)
- [Enforce cloud governance policies (Cloud Adoption Framework)](https://learn.microsoft.com/azure/cloud-adoption-framework/govern/enforce-cloud-governance-policies)
- [Enterprise Azure Policy as Code documentation (GitHub)](https://azure.github.io/enterprise-azure-policy-as-code/)
