# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Governance Automation: Policy as Code at Scale (52 characters) |
| Meta description | Design Azure governance automation: policy as code pipelines, safe rollout of assignments, remediation identities, exemptions and compliance reporting. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-governance-automation/` |
| Main keyword | Azure governance automation |
| Search intent | Design and decision: "How do I automate Azure governance across hundreds of subscriptions without breaking deployments, and which tools and patterns should the platform team choose?" Audience: cloud architects and platform teams who already know what Azure Policy is |
| Secondary keywords | Azure Policy as code, policy-driven governance, DeployIfNotExists guidance, Azure Policy safe deployment, resource selectors, Azure Policy remediation at scale, Enterprise Policy as Code (EPAC), Azure Policy exemptions process, regulatory compliance initiatives, Cloud Adoption Framework govern |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,588 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure governance automation" and "Azure governance automation at scale policy as code". Page one is dominated by Microsoft Learn ("Design Azure Policy as Code workflows"), the Cloud Adoption Framework pages on policy management and Enterprise Policy as Code, Microsoft Tech Community posts on EPAC, and the azure.microsoft.com Azure Policy product page.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn "Design Azure Policy as Code workflows" | official workflow, folder layout, test gates | no tool choice, no scope or effect strategy, no exception process |
| Microsoft Learn "Safe deployment of Azure Policy assignments" | resource selectors and overrides in a tiered rollout | stands alone, not tied to a pipeline or to remediation design |
| Tech Community "Reimagining Azure Governance with Automation & EPAC" (May 2026) | sample pipeline with plan and deploy stages | one tool only, no trade-offs, no support statement |
| azure.microsoft.com Azure Policy product page | positioning | marketing level |

**Gaps this article fills:** Each Microsoft page covers one piece. Nobody puts the pieces into one decision path for a platform team: where assignments live, which effect to use per control, which policy as code tool to choose, how to roll out safely, how to design remediation identities, how to run exceptions as a process and how to report compliance. This article does that, with the trade-offs from the Cloud Adoption Framework (CAF) and the Well-Architected Framework (WAF), a reference architecture and a worked example. The basics of Policy (effects, evaluation order, exclusions versus exemptions) are covered in the admin course and only linked here.

---

# Azure Governance Automation: Designing Policy as Code, Safe Rollouts and Remediation at Scale

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Azure governance automation means you stop checking compliance by hand and let the platform enforce it. Azure Policy is the engine. Definitions, initiatives, assignments and exemptions live in source control and are deployed by one central pipeline [1]. Every assignment goes through a staged rollout: audit or `DoNotEnforce` first, then enforcement tier by tier [2][11]. Remediation runs with managed identities that you design like any other privileged identity [3], and compliance flows into dashboards and alerts [8][15]. The architect's job is to make six decisions: scope, effect, tooling, rollout, remediation and exceptions.

> **Key takeaways**
> - CAF calls this policy-driven governance: guardrails through Azure Policy let you hand subscriptions to workload teams. Without it, "you increase the operational and management overhead of maintaining compliance" [13].
> - Use a monitor-first approach. "Don't block actions unless you understand them first" [14].
> - Microsoft's policy as code workflow has fixed gates: create, test with enforcement disabled, check compliance, grant the identity, remediate, then enforce [1].
> - Resource selectors and overrides let you roll out one assignment by region or resource type and switch the effect without touching the definition. Up to 10 selectors per assignment [2][4].
> - DeployIfNotExists and Modify remove operational work, but some organizations must stay at audit. CAF supports that and shows a three-phase path [11].
> - A remediation task can handle up to 50,000 resources, 1 to 30 in parallel [3].
> - Exemptions should be code too: with a category, an expiry date and an approver [1][5].

> **About this unit:** This is unit 3 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. Unit 2 covered [Azure landing zone design](https://www.m365.fm/learn/course/azure-architecture-professional/azure-landing-zone-design/): the management group tree and the platform. This unit makes that tree enforce itself. Unit 4 then takes governance across tenant boundaries with [Azure Lighthouse and multi-tenant architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-lighthouse-multi-tenant/).

## Why governance has to become automation

The video in this unit, "Stop Manual Governance: Automating Azure Compliance at Scale", argues for a simple idea: manual reviews do not scale with subscriptions. Microsoft makes the same point in the landing zone governance design area: "Change advisory review boards can hinder your organization's innovation and business agility. Azure Policy replaces such reviews with automated guardrails and adherence audits" [12].

Three Microsoft frameworks frame the problem from different angles:

| Framework | What it asks for | Source |
|---|---|---|
| CAF Govern methodology | Enforce governance policies, preferably automatically, then monitor compliance against a baseline | [14][15] |
| CAF landing zone design principles | Policy-driven governance as the condition for subscription democratization | [13] |
| WAF Security pillar, SE:01 | A security baseline with guardrails, measured regularly; "policy-as-code practices help you to version, review, and deploy security guardrails consistently across environments" | [17] |

The link matters for architects. CAF wants workload teams to get subscriptions through self-service vending [13]. That only works if every new subscription inherits rules automatically. Automation is what makes the landing zone safe to hand out.

CAF also splits the work: platform teams apply policies that workloads inherit, and workload teams enforce governance inside their scope [14]. Mirror that split with one central pipeline for platform guardrails and policy checks in each workload pipeline.

If you need a refresher on what Policy itself does (effects, evaluation order, exclusions and exemptions), read the admin unit [Azure Policy vs RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/) first. This article assumes you know those mechanics.

## The governance automation loop

Governance automation is a loop, not a project:

| Stage | What happens | Azure building blocks |
|---|---|---|
| 1. Define | Business rule becomes a written policy statement with an owner | CAF governance policies, WAF security baseline [14][17] |
| 2. Codify | Rule becomes a definition or initiative in a Git repository | Azure Policy JSON, Bicep or Terraform, EPAC [1][18] |
| 3. Test | Assignment in a non-production scope with enforcement disabled | `enforcementMode: DoNotEnforce`, canary management groups [1][16] |
| 4. Roll out | Assignment expands tier by tier, effect switches to enforcement | Resource selectors, overrides [2][4] |
| 5. Remediate | Existing resources are fixed | Remediation tasks, managed identities [3] |
| 6. Monitor | Compliance is measured and routed to owners | Compliance data, Azure Resource Graph, Event Grid, Defender for Cloud [8][9][15] |
| 7. Review | Rules, exceptions and baselines are updated | Exemption expiry, policy version checks [5][12] |

The rest of this article walks through the six design decisions that shape this loop.

## Decision 1: where assignments live

The management group tree from unit 2 is your assignment map. The CAF governance design area gives clear recommendations [12]:

- "Establish Azure Policy definitions at the top-level root management group because they might be assigned at inherited scopes."
- "Manage policy assignments at the highest appropriate level with exclusions at bottom levels, if necessary."
- "Limit the number of Azure Policy assignments at the root management group scope to avoid managing exclusions at inherited scopes."
- "Use built-in policies to minimize operational overhead."

Read "top-level root" as your organization's intermediate management group, not the tenant root group. The trade-off:

| Assign higher | Assign lower |
|---|---|
| One assignment covers every new subscription from minute one | More assignments to manage, risk of gaps when a subscription moves |
| Fewer objects, easier reporting | Easier to tailor to one archetype (Corp, Online, Sandbox) |
| Harder to debug, exclusions pile up | Easier to test and roll back |

A practical pattern: universal rules (regions, diagnostics, Defender plans, tags) on the organization management group, archetype rules (no public IPs in Corp) on the archetype group, and only exemptions on single subscriptions. A scope can hold at most 200 policy or initiative assignments, and an assignment can hold at most 400 exclusions [6]. If you approach those numbers, your design is fighting the tree.

One boundary matters for the next unit. Management groups and Azure Policy "only support operating within a single Microsoft Entra tenant" [20]. If you run several tenants, you deploy your governance into each of them. Unit 4 covers that design.

## Decision 2: which effect for which control

Every control in your baseline needs one of three behaviors: block, report or fix. The table below is our recommendation for choosing, based on Microsoft's guidance [1][11][14].

| Control type | Effect to start with | Target effect | Why |
|---|---|---|---|
| Hard compliance boundary (data residency, forbidden SKUs) | `audit` or `DoNotEnforce` | `deny` | Blocks at request time, but only after you know the impact |
| Supporting configuration the platform owns (diagnostic settings, Defender plans, monitoring agents) | `deployIfNotExists` with `DoNotEnforce` | `deployIfNotExists` enforced | Removes manual work, keeps logs central |
| Metadata (tags) | `audit` | `modify` | Fixes the request instead of failing it |
| Settings workload teams own in their own IaC | `audit` or `auditIfNotExists` | stays at audit | Avoids two systems fighting over one setting |

### The DeployIfNotExists debate

DeployIfNotExists (DINE) and Modify policies are at the center of the Azure landing zone reference implementation. CAF lists what they do for a new subscription in the Corp group: enable Defender for Cloud, send activity logs and resource diagnostics to the central Log Analytics workspace, and deploy Azure Monitor agents to VMs, scale sets and Arc servers [11]. CAF also draws a line: "No actual workload resources are deployed via DINE or Modify policies. We don't recommend this either" [11].

Some organizations cannot accept automatic changes, for example because of regulation, strict change control or a rule that workload teams define everything in their own IaC. For them, CAF describes three phases [11]:

1. **Phase 1:** keep DINE and Modify assignments, but set enforcement mode to `DoNotEnforce`. You see compliance and can still run remediation tasks by hand.
2. **Phase 2:** enforce on a reduced scope, such as the Sandbox management group or a non-production subscription, and test the full workload lifecycle (initial deployment, code deployment, day 2 operations, decommissioning).
3. **Phase 3:** enforce everywhere, then create remediation tasks for existing resources.

Two details from CAF matter for design. First, with `DoNotEnforce`, "entries in the Azure Activity log aren't generated", so alerts built on those entries stay silent [11]. Second, if you must stay in phase 1 for years, CAF suggests switching to `AuditIfNotExists` with enforcement back to `Default`. You get the activity log entries back, but you lose manual remediation [11]. CAF is clear that this path is the exception: "Most customers can and should use DINE and Modify policies" [11].

## Decision 3: policy as code tooling

Microsoft's definition is short: "keep your policy definitions in source control and whenever a change is made, test, and validate that change" [1]. The recommended workflow has these gates [1]:

1. Create or update the definition in Git; automation updates the object in Azure.
2. Assign it in the environment farthest from production with enforcement disabled.
3. Check compliance results with the Policy SDK, the Azure Pipelines Security and Compliance Assessment task or Resource Graph. Look for false positives and false negatives.
4. Grant the assignment's managed identity its roles and run a remediation task. Validate the task, the new compliance state and the resource itself.
5. Switch to enforcement, first far from production, then environment by environment.

Microsoft also recommends a central deployment mechanism such as GitHub workflows or Azure Pipelines, so "only reviewed policy resources are deployed" and "write permissions to policy resources can be restricted to the identity used in the deployment" [1]. That last sentence is the real security win. If only the pipeline identity holds Resource Policy Contributor at the top of the tree, nobody can quietly delete a deny assignment in the portal.

### Which tool

You have three realistic options. The table reflects the sources and our assessment.

| Option | How it works | Strengths | Watch out |
|---|---|---|---|
| Native IaC (Bicep or Terraform, including the landing zone accelerator modules) | Policy objects are resources in your templates | Same language as the rest of the platform; covered in [Bicep vs ARM templates](https://www.m365.fm/learn/course/azure-administration-professional/azure-bicep-arm-templates/) and [Terraform on Azure](https://www.m365.fm/learn/course/azure-administration-professional/terraform-on-azure/) | Exemptions and exceptions often end up outside the code; deletion of removed objects depends on your tool's state or stacks |
| Enterprise Azure Policy as Code (EPAC) | PowerShell scripts in any CI/CD system; plan, then deploy policies, sets, assignments, exemptions and role assignments [18] | "A true desired state deployment technology"; single and multi-tenant deployments; integration with landing zone recommended policies; can extract an existing estate [18] | It "will delete any Policy resources not defined in the EPAC repo" unless you change the desired state strategy [18]; open source community project, support through GitHub issues [18] |
| Scripts around the Policy REST API | Custom logic | Full control | You own every edge case; CAF only suggests custom solutions "as needed" [14] |

CAF names EPAC directly: "Consider using Enterprise Azure Policy as Code (EPAC) to manage policies aligned with recommended Azure landing zone policies" [14]. EPAC's three deployment scripts need Reader, Resource Policy Contributor and Role Based Access Control Administrator, and it is published on the PowerShell Gallery as `EnterprisePolicyAsCode` [18]. Telemetry is on by default and can be turned off in `global-settings.jsonc` [18].

**Our recommendation:** with a Bicep or Terraform platform and few exceptions, keep Policy in the same code base. With many assignments, frequent exemptions, a brownfield estate or several tenants, EPAC's desired state model usually pays off. Run its first plan in a canary hierarchy.

### Policy checks inside workload pipelines

Workload pipelines need their own gate. Microsoft recommends that policy evaluation be "a step in those workflows, and fail deployments that create non-compliant resources" [1]. In practice: deploy to a test subscription, trigger an on-demand scan, and stop the release if new resources are non-compliant. The Azure Policy Compliance Scan action for GitHub can scan resources, resource groups or subscriptions and gate the workflow on the result [8].

## Decision 4: safe rollout of assignments

A new deny rule at the organization management group hits every subscription at once. Microsoft's safe deployment guidance replaces that big bang with tiers [2].

### Resource selectors and overrides

Two assignment properties make tiered rollout possible without new assignments:

- **`resourceSelectors`** narrow an assignment by resource location, resource type or whether a resource has a location. Each `in` or `notIn` list holds up to 50 values, and an assignment can have up to 10 resource selectors [4].
- **`overrides`** change the effect (`policyEffect`) or the definition version (`definitionVersion`) for all or part of the assignment. Version overrides work for built-in definitions and initiatives only [4].

The deny rollout from Microsoft's guide works like this [2]:

1. Assign at the highest scope that covers all tiers, with a selector for the least critical region and an `audit` override.
2. Wait for the compliance scan and check results automatically. If the results are unexpected, the pipeline fails.
3. Add the next region to the selector. Repeat until every tier runs in audit.
4. Switch the override to `deny` and reset the selector to the first tier.
5. Test that enforcement works, then expand tier by tier until production.

For DINE and Modify policies, the same pattern uses `enforcementMode` instead of an effect override, plus remediation tasks at each tier [2]. For new versions of built-in definitions, a `definitionVersion` override with a location selector lets you test version 2 in one region while the rest stays on version 1 [2].

Microsoft's guide tiers by region, with tier 0 as the most critical [2]. You can also tier by environment through the management group tree. Pick one axis and keep it.

### Where to test the policy itself

Before any rollout, the definition must be right. Microsoft's impact guidance recommends five steps: define the policy tightly, test it against existing resources, audit new and updated requests, deploy to a subset, then monitor continuously [10]. Test DINE templates with ARM what-if [10]. If you change the definition during testing, start over, because a false positive on new resources probably affects existing ones too [10].

For platform-level changes, CAF suggests a **canary** management group hierarchy: a full copy of the production tree under the tenant root group, with its own subscriptions, used to author and test policy and RBAC changes before production [16]. CAF lists the trade-offs of a separate canary tenant versus the same tenant. In one tenant you can reuse users and groups; separate tenants mean duplicated licensing and more complex RBAC, and privileged users who switch between tenants may change production by mistake [16].

## Decision 5: remediation identities at scale

DINE and Modify assignments act through a managed identity. Three facts from Microsoft shape the design [3]:

- "Each Azure Policy assignment can be associated with only one managed identity", but that identity can hold several roles.
- The identity can be system-assigned or user-assigned. A user-assigned identity can live at a different scope than the assignment, "but it must be in the same tenant".
- Only the portal grants the roles from `roleDefinitionIds` automatically. "For all other methods, the assignment's managed identity must be manually granted access through the addition of roles, or else the remediation deployment will fail."

### System-assigned or user-assigned

| | System-assigned | User-assigned |
|---|---|---|
| Lifecycle | Created and deleted with the assignment | Separate resource, survives reassignment |
| Role grants in pipelines | Must be scripted after each new assignment | Granted once, reused |
| Blast radius | One assignment | Every assignment that shares it |
| Review | Many identities to track | Fewer identities, each powerful |

**Our recommendation:** use user-assigned identities per domain (for example one for monitoring, one for security, one for tagging) in the management subscription, with only the roles their policies request. Treat them like privileged service principals: alert on role changes and review them in access reviews.

Remember who may wire this up. Contributor can trigger remediation but cannot create or update definitions and assignments. "User Access Administrator is necessary to grant the managed identity on `deployIfNotExists` or `modify` assignments necessary permissions" [6]. Your pipeline identity therefore needs both policy rights and the right to assign roles.

### Running remediation at scale

Remediation tasks have three parameters that matter at scale [3]:

| Parameter | Default | Range |
|---|---|---|
| `ResourceCount` | 500 | up to 50,000 |
| `ParallelDeploymentCount` | 10 | 1 to 30 |
| `FailureThreshold` | 100 percent | 0 to 100 |

Set a low failure threshold for the first run in each tier, so a broken template stops after a few failures instead of after thousands. You can also trigger remediation automatically. Azure Policy sends compliance state changes to Event Grid, and Microsoft names automatic remediation tasks as one scenario [9]. Plan for latency: Event Grid notifications for compliance changes "can take up to 20 minutes" [9].

## Decision 6: exceptions as a governed process

If exceptions live in emails, your compliance report lies. The policy as code folder layout already includes exemption files next to each assignment [1]. Treat each exemption as a pull request with:

- a **category**: `Mitigated` when the intent is met another way, `Waiver` when non-compliance is temporarily accepted [5];
- an **expiry** in `expiresOn`. After that date the exemption "is no longer honored", but the object stays for records [5];
- a **narrow target**: specific definitions inside an initiative, or a `resourceSelectors` filter on the exemption itself [5];
- an **approver** from the control owner, not the requester (our recommendation).

Newer exemption options change the design space. Identity-based exemptions can exempt requests from specific security groups, for example a privileged team that may deploy VM sizes others cannot [5]. And `assignmentScopeValidation` can allow an exemption outside the assignment scope, for situations such as moving resources between scopes [5]. Both are powerful. Keep them rare and visible.

A scope can hold up to 1,000 exemptions [6]. If you get close, the rule itself is probably wrong.

## Compliance reporting that people act on

Enforcement without measurement is guesswork. CAF's monitoring guidance asks you to establish a compliance baseline, centralize governance monitoring, route alerts to the team that owns the fix, and audit whether monitoring works, for example by checking that tags hold real values and not "NA" [15].

The Azure pieces:

- **Compliance data:** the portal, CLI and PowerShell show results per assignment and resource. "Compliance records are stored in Azure Resource Graph", so you can build your own dashboards with queries [8].
- **Activity log and Log Analytics:** non-compliance from new and updated resources can be queried in a workspace that receives the `AzureActivity` data [8]. Remember that `DoNotEnforce` assignments write no activity log entries [11].
- **Regulatory compliance initiatives:** built-in initiatives group policies into controls and compliance domains with responsibility marked as Customer, Microsoft or Shared. The feature is still labeled preview [7].
- **Defender for Cloud:** WAF recommends the regulatory compliance dashboard to track your baselines [17].
- **Governance workbook and community tools:** CAF points to the Azure governance workbook for a central view [15], and to Azure Governance Visualizer, which includes a policy version checker for landing zone policies, and AzAdvertizer for updates to built-in definitions [12].

Landing zone policies change over time, and CAF tells you to detect and apply those updates [14]. Schedule that check in the pipeline.

## Reference architecture: a governance automation platform

Putting the decisions together gives a reference design that most enterprises can adapt:

1. **Repository:** one Git repository for platform governance, with folders for definitions, initiatives, assignments per management group, and exemptions per assignment [1].
2. **Pull request gate:** review by the control owner and the platform team; static checks on JSON and parameters.
3. **Plan and canary stage:** the tool shows what it will change (EPAC plan, Bicep what-if or Terraform plan), then deploys to the canary hierarchy with on-demand scans and remediation tests [16].
4. **Production stages:** deploy with resource selectors tier by tier; switch effects with overrides; compliance gates between stages [2].
5. **Identity:** one deployment identity with Resource Policy Contributor and role assignment rights at the organization management group; user-assigned remediation identities per domain [3][6].
6. **Signals:** compliance in Resource Graph and dashboards; Event Grid events to a Logic App or Function that opens tickets or starts remediation [8][9].
7. **Review cadence:** monthly exemption expiry review, quarterly baseline and built-in version review [12][14].

Unit 11 of this course, [Azure Monitor architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-monitor-architecture/), designs the workspaces these policies send data to. Unit 19, [platform engineering on Azure](https://www.m365.fm/learn/course/azure-architecture-professional/platform-engineering-azure/), turns this pipeline into a product for workload teams.

## Worked example: an insurer with 300 subscriptions

**Situation.** An insurer runs 300 subscriptions in an Azure landing zone tree. About 120 policy assignments were created by hand over four years, half of them on single subscriptions. Auditors want evidence for ISO 27001 controls. Three teams own Bicep pipelines and complain about surprise deny errors.

**Month 1: take stock.** The platform team exports all definitions, assignments and exemptions into a new repository. They choose EPAC because of the brownfield estate and the exemption volume, and they set the desired state strategy so EPAC does not delete objects it did not create yet [18]. A canary management group tree with two subscriptions is built [16].

**Month 2: restructure scope.** Assignments move from subscriptions to the organization and archetype management groups, following CAF's "highest appropriate level" rule [12]. Duplicate assignments are removed. The count drops from 120 to 34.

**Month 3: roll out safely.** Each moved assignment goes out with a resource selector on the least critical region and an audit override, then expands [2]. Two deny rules show false positives; the team tightens them and restarts testing [10].

**Month 4: remediation.** Diagnostic settings and Defender plans run as DINE policies with three user-assigned identities. The first remediation task in each tier uses a 10 percent failure threshold and 10 parallel deployments; later runs raise parallelism to 30 [3].

**Month 5: exceptions and evidence.** Forty informal exceptions become exemption files with category, expiry and approver [5]. The ISO 27001 regulatory compliance initiative is assigned in audit mode at the organization group to give auditors a control view [7]. Workload pipelines add a compliance scan step and fail on new non-compliant resources [1][8].

**Result.** No more surprise deny errors in production, and every exception has an owner and an end date. The numbers are illustrative.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Rolling out a deny rule to the whole tree in one step | Pipelines break across every subscription | Resource selectors and tiers [2] |
| Policies edited in the portal next to the pipeline | Drift; the next deployment overwrites fixes or fails | Restrict write access to the pipeline identity [1] |
| Running a desired state tool against a brownfield estate without a plan review | Unknown assignments get deleted | Canary first, tune the desired state strategy [16][18] |
| DINE policies that deploy workload resources | Platform and workload teams fight over the same resources | DINE only for supporting settings [11] |
| `DoNotEnforce` for years while expecting alerts | No activity log entries, alerts stay silent | Switch to AuditIfNotExists with enforcement on [11] |
| Exceptions as exclusions or emails | Report looks green, risk is hidden | Exemption files with category and expiry [5] |

## Limits and caveats (as of December 2026)

Microsoft documents these maximum counts for Azure Policy [6]:

| Where | What | Maximum |
|---|---|---|
| Scope | Policy definitions | 500 |
| Scope | Policy or initiative assignments | 200 |
| Scope | Exemptions | 1,000 |
| Assignment | Exclusions (`notScopes`) | 400 |
| Remediation task | Resources | 50,000 |

Other limits that shape the design: 10 resource selectors per assignment and 50 values per selector list [4]; one managed identity per assignment [3]; up to 20 minutes for compliance events in Event Grid [9]. Regulatory compliance in Azure Policy is still a preview feature [7]. EPAC is an open source community project maintained by Microsoft employees, without a product support statement on its site [18]. Pricing for Azure Policy itself is covered in the admin unit on [Azure Policy vs RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/); budget mainly for what your DINE policies deploy, such as log ingestion and Defender plans.

## FAQ

### What is Azure governance automation?

It is the practice of enforcing and measuring cloud rules with tools instead of manual reviews. In Azure, Azure Policy enforces configuration rules, policy as code pipelines deploy them, remediation tasks fix existing resources, and compliance data feeds dashboards and alerts [1][14][15].

### Should I use EPAC or Bicep for Azure Policy?

Both work. Bicep or Terraform keeps policy in the same code as the platform. EPAC adds a desired state model, exemption handling and multi-tenant deployment, and CAF suggests it for managing landing zone policies [14][18]. EPAC deletes policy objects it does not know unless you change its strategy, so test it in a canary hierarchy first [18].

### How do I roll out an Azure Policy deny rule safely?

Assign it with an audit override and a resource selector for the least critical region, check compliance, expand region by region, then switch the override to deny and expand again [2].

### Should I use DeployIfNotExists policies?

Microsoft says most customers should, for supporting settings such as diagnostics and Defender plans [11]. If regulation or strict change control blocks automatic changes, keep them in `DoNotEnforce` or switch to AuditIfNotExists [11].

### How do I keep Azure Policy exemptions under control?

Store them as code next to the assignment, always set a category and an expiry date, target only the definitions that need it, and review them on a schedule [1][5].

### Is Azure Blueprints still an option for governance automation?

No. Azure Blueprints (preview) is in a phased retirement that began July 31, 2026 and ends January 31, 2027. Microsoft recommends migrating blueprint definitions and assignments to Deployment Stacks, with template specs as the alternative [21]. Move the policy artifacts of each blueprint into your policy as code repository.

## Conclusion and next steps

Azure governance automation is a set of design decisions, not a feature you switch on. Place assignments high in the tree and keep the root clean. Choose block, report or fix per control, and use DeployIfNotExists for supporting settings. Put every policy object, including exemptions, into one reviewed pipeline. Roll out with resource selectors and overrides, design remediation identities deliberately, and send compliance to the people who can fix it.

Next steps:

1. Write down your baseline controls and pick an effect for each, using the table in Decision 2.
2. Export your current policy objects and count assignments per scope.
3. Build a canary management group tree and run your first pipeline there.
4. Continue with unit 4, [Azure Lighthouse and multi-tenant architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-lighthouse-multi-tenant/), to extend this governance across tenants, and later with unit 5, [FinOps and Azure Cost Management](https://www.m365.fm/learn/course/azure-architecture-professional/finops-azure-cost-management/), where tag policies feed cost allocation.

All units, the final test and the certificate are on the **[Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/)**.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Dates are the `ms.date` or "last updated" value of the page.

1. Design Azure Policy as Code workflows (March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code (S)
2. Safe deployment of Azure Policy assignments (March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/how-to/policy-safe-deployment-practices (S)
3. Remediate non-compliant resources with Azure Policy (March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/how-to/remediate-resources (S)
4. Details of the policy assignment structure (July 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/concepts/assignment-structure (S)
5. Azure Policy exemption structure (July 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/concepts/exemption-structure (S)
6. Overview of Azure Policy, including "Maximum count of Azure Policy objects" and Azure RBAC permissions (March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/overview (S)
7. Regulatory Compliance in Azure Policy (March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/concepts/regulatory-compliance (S)
8. Get compliance data of Azure resources (February 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/how-to/get-compliance-data (S)
9. Reacting to Azure Policy state change events (March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/concepts/event-overview (S)
10. Evaluate the impact of a new Azure Policy definition (March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/concepts/evaluate-impact (S)
11. Adopt policy-driven guardrails (December 19, 2025). Cloud Adoption Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/enterprise-scale/dine-guidance (S)
12. Azure governance design area (December 18, 2025). Cloud Adoption Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/governance (S)
13. Azure landing zone design principles (September 3, 2025). Cloud Adoption Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-principles (S)
14. Enforce cloud governance policies (May 22, 2025). Cloud Adoption Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/enforce-cloud-governance-policies (S)
15. Monitor cloud compliance (May 22, 2025). Cloud Adoption Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/govern/monitor-cloud-governance (S)
16. Testing approach for Azure landing zone (March 31, 2025). Cloud Adoption Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/enterprise-scale/testing-approach (S)
17. Architecture strategies for establishing a security baseline (SE:01), Azure Well-Architected Framework, Security pillar (page metadata updated August 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/security/establish-baseline (S)
18. Enterprise Azure Policy as Code (EPAC) documentation. Azure on GitHub Pages. https://azure.github.io/enterprise-azure-policy-as-code/ (S)
19. Reimagining Azure Governance with Automation & EPAC (May 2, 2026). Microsoft Tech Community, Azure Infrastructure Blog. https://techcommunity.microsoft.com/blog/AzureInfrastructureBlog/reimagining-azure-governance-with-automation--epac/4516626 (S)
20. Azure landing zones and multiple Microsoft Entra tenants (December 19, 2025). Cloud Adoption Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/multi-tenant/overview (S)
21. Overview of Azure Blueprints, retirement section (ms.date October 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/blueprints/overview (S)

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 3 "Governance at scale" ("Automate compliance with Policy, initiatives and remediation"). Video: ubmg-7ULUnY "Stop Manual Governance: Automating Azure Compliance at Scale" (1:13:20). No English summary in `data/video_seo/en.json.gz` and no German transcript in `transcripts/de/`, so the video's statements could not be checked or flagged. The article only refers to the video by its title and its general argument. Recheck once a transcript exists.
- Boundaries: Policy mechanics (effects, evaluation order, exclusions vs exemptions basics, pricing) are in the admin unit azure-policy-vs-rbac and only linked. Landing zone tree design is unit 2 of this course; multi-tenant governance is unit 4; monitoring workspaces unit 11; platform engineering unit 19.
- Source 19 (Tech Community EPAC post) is used only in the competitive analysis.
- Source 17: the WAF security baseline page is served at `/security/compass/governance` (search result); the page title confirms it is the WAF Security pillar SE:01 guide.
- Our recommendation, not from a source: effect-per-control table, user-assigned identities per domain, approver rule for exemptions, tool choice guidance, the reference architecture order, the worked example (illustrative numbers).
- Volatile: regulatory compliance preview status, EPAC versions and desired state defaults, resource selector and override capabilities, identity-based exemptions. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from 20 sources opened today. Azure Policy and CAF pages read from the MicrosoftDocs GitHub source (azure-docs, cloud-adoption-framework); WAF page, EPAC site and Tech Community post via WebFetch. The Policy limits table comes from the include file `articles/governance/includes/policy/azure-policy-limits.md` that the overview page embeds.
- Internal links: course page (3x), unit 2 (previous), unit 4 (next, 2x), units 5, 11, 19; admin units azure-policy-vs-rbac (2x), azure-bicep-arm-templates, terraform-on-azure. No entity links added.
- Word count (`wc -w`, H1 to end of conclusion): 4,529. No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Re-verified on the MicrosoftDocs azure-docs and CAF sources plus Learn: policy as code workflow and central pipeline note [1]; remediation parameters (500 default, 50,000 max, 1 to 30 parallel) and one identity per assignment [3]; 10 resource selectors [4]; identity-based exemptions and `assignmentScopeValidation` [5]; object limits (500, 200, 1,000, 400, 50,000) and the User Access Administrator sentence [6]; Regulatory Compliance still preview [7]; Event Grid up to 20 minutes [9]; DINE guidance quotes [11]; EPAC quotes, roles, module and telemetry [18].
- Corrected: source 17 now points to the canonical Well-Architected URL (azure/well-architected/security/establish-baseline) instead of the security/compass alias; same page and quote.
- Word count (`wc -w`, H1 to end of conclusion): 4,529.

### Round B: critic/SEO/expert 2026-12-08

- Expert gap closed: new FAQ on Azure Blueprints, which is in a phased retirement since July 31, 2026 and retires January 31, 2027, with Deployment Stacks as the recommended target; new source [21] (Blueprints overview, ms.date October 30, 2026, opened today).
- Search intent, keyword placement, FAQ (now 6), course page links (2), previous and next unit links checked.
- No exam codes, certification names, em dashes or YouTube links. Word count (`wc -w`, H1 to end of conclusion): 4,588.
