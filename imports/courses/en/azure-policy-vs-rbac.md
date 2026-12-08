# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Policy vs RBAC: Effects, Scope and Landing Zones (54 characters) |
| Meta description | Azure Policy vs RBAC explained: what Policy enforces that roles cannot, which effects to use, how to roll out safely and how landing zones use Policy. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/` |
| Main keyword | Azure Policy vs RBAC |
| Search intent | Comparison with a practical follow-up: "What is the difference between Azure Policy and RBAC, when do I need which, and how do I roll out Policy without breaking deployments?" Audience: Azure administrators and platform engineers who already assign roles and now need guardrails for configurations |
| Secondary keywords | Azure Policy effects, deny vs audit, DeployIfNotExists remediation, policy initiative, policy exemption, enforcement mode DoNotEnforce, Azure landing zone design areas, platform landing zone, workload landing zone, resource locks vs policy |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,518 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Azure Policy vs RBAC difference". Page one is the Microsoft Learn overview "What is Azure Policy?" (several locale copies), an older Microsoft Tech Community post "Governance 101: The difference between RBAC and Policies", training notes from course vendors (KodeKloud, Tutorials Dojo), Packt book excerpts and a Cloud Security Alliance explainer.

| Page | Strengths | Gaps |
|---|---|---|
| learn.microsoft.com "What is Azure Policy?" | authoritative, has a short "Azure Policy and Azure RBAC" section, permissions and limits | the comparison is three paragraphs; no rollout order, no link to landing zones, no worked example |
| Tech Community "Governance 101" | clear "who vs what" framing | old, no current effects such as denyAction, no exemptions, no landing zones |
| Training notes and book excerpts | short comparison tables | written for test prep, little admin practice, no limits, no mistakes section |
| Cloud Security Alliance explainer | broad overview of Policy | no RBAC side, no rollout guidance |

**Gaps this article fills:** Most pages stop at "RBAC is who, Policy is what". This article adds where the two meet (the remediation identity needs RBAC roles, Policy can now look at who made a request, locks are a third tool), the effects you really use and in which order Azure evaluates them, a safe rollout path with `DoNotEnforce`, exclusions vs exemptions, the current landing zone model with its eight design areas and new names, a worked example, limits and pricing as of December 2026. Role definitions and role assignments themselves are covered in the previous unit and are not repeated here.

---

# Azure Policy vs RBAC: What Policy Enforces, How to Roll It Out and Where Landing Zones Fit

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Azure RBAC decides **who** may perform an action on which scope. Azure Policy decides **which resource configurations** are allowed, no matter who makes the change. Microsoft puts it this way: even if a person has access to perform an action, "if the result is a non-compliant resource, Azure Policy still blocks the create or update" [1]. You need both: RBAC to limit people, Policy to limit outcomes. Landing zones assign Policy at management group level so every new subscription starts with the same guardrails [10][13].

> **Key takeaways**
> - RBAC grants actions to identities at a scope. Policy evaluates resource properties against rules and can deny, audit, modify or deploy. "The combination of Azure RBAC and Azure Policy provides full scope control in Azure" [1].
> - Azure evaluates effects in a fixed order: disabled, append and modify, deny, audit, manual, auditIfNotExists, denyAction; deployIfNotExists and auditIfNotExists run again after the resource provider succeeds [2].
> - Policy is an explicit deny system. A more permissive assignment lower in the tree does not override a deny higher up. You must exclude the scope or change the denying assignment [1].
> - Start every new rule in audit mode or with enforcement mode `DoNotEnforce`, then switch to deny once you know the impact [1][4].
> - Existing non-compliant resources are not fixed automatically. You run a remediation task, which uses a managed identity that needs RBAC roles [6].
> - An Azure landing zone is an architecture, not a button. It has a platform landing zone and workload landing zones, eight design areas, and Policy assigned to a management group hierarchy [10][11].
> - Azure Policy on Azure resources has no charge; machine configuration on Arc-enabled servers costs $6 per server per month, as of December 2026 [16].

> **About this unit:** This is unit 3 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. Unit 2 explained [Azure RBAC roles, scopes and assignments](https://www.m365.fm/learn/course/azure-administration-professional/azure-rbac-explained/). This unit adds the second half of governance: rules for configurations and the landing zone model that applies them at scale. Unit 4 then shows how to [manage Azure with PowerShell](https://www.m365.fm/learn/course/azure-administration-professional/azure-powershell-for-admins/).

## Azure Policy vs RBAC side by side

The first video in this unit, "Azure Policy vs RBAC: Differences and How Policy Works", uses a simple line: RBAC says Mirko may create storage accounts, Policy says storage accounts must have HTTPS enabled. Two different things, and you need both. That framing matches Microsoft's documentation, which says RBAC "focuses on managing user actions at different scopes", while Policy "ensures that resource state is compliant to your business rules without concern for who made the change or who has permission to make a change" [1].

| Question | Azure RBAC | Azure Policy |
|---|---|---|
| What it controls | Actions (read, write, delete, specific operations) by users, groups, service principals and managed identities | Properties and state of resources, and some actions such as delete [1][3] |
| Typical rule | "The app team is Contributor on resource group rg-app-prod" | "Storage accounts must not allow public blob access" |
| Default stance | Deny until a role grants the action | Allow until an assignment denies, audits or changes the result |
| Applies to existing resources | Not applicable; it controls future actions | Yes, through regular compliance evaluation every 24 hours and on-demand scans [7] |
| Can fix things | No | Yes, with modify, append and deployIfNotExists [2][6] |
| Reporting | Role assignments and activity log | Compliance dashboard per assignment, policy and resource [1] |
| Scope | Management group, subscription, resource group, resource | Same scopes for assignments; evaluation covers resources at subscription and resource group level [1] |
| Inheritance | Assignments inherit down the hierarchy | Assignments inherit down; results are "cumulative most restrictive" [2] |

### Where the line blurs

Two newer capabilities make the "who vs what" line less sharp:

- **Policy can look at who made the request.** Microsoft's overview now says Policy can base enforcement "on *who* makes the request", using the `requestContext().identity` property. Examples are blocking manual deletes of critical resources by users, or blocking create, update and delete requests from users without MFA [1]. This does not replace RBAC. It adds conditions on top of permissions you already granted.
- **Policy can block an action.** The `denyAction` effect blocks requests by action. "The only supported action today is `DELETE`" [3]. That overlaps with what people used to solve with RBAC alone.

### And resource locks?

Locks are the third guardrail. A `CanNotDelete` lock lets authorized users read and modify but not delete; a `ReadOnly` lock blocks deletes and updates, "similar to restricting all authorized users to the permissions that the Reader role provides" [9]. Locks inherit down, and the most restrictive lock wins [9]. Use them for a few critical resources such as a hub virtual network. Use `denyAction` when you want the same protection driven by a rule, for example "no delete for anything tagged `environment=prod`" [3].

**Rule of thumb:** RBAC narrows the people. Policy narrows the outcomes. Locks protect individual crown jewels.

## How Azure Policy evaluates a request

The video describes Policy as an automatic filter in front of Azure Resource Manager. That is a good mental model for create and update requests. For a Resource Manager mode definition, Azure "processes several of the effects before handing the request to the appropriate Resource Provider" [2]. The order is fixed [2]:

1. `disabled` is checked first.
2. `append` and `modify` run next. They can change the request, so a modified request may no longer trigger a deny.
3. `deny` is evaluated. Deny before audit prevents double logging.
4. `audit`, then `manual`, then `auditIfNotExists`.
5. `denyAction` is evaluated last.
6. After the resource provider returns success, `auditIfNotExists` and `deployIfNotExists` evaluate whether more logging or a deployment is needed.

Each assignment is evaluated independently, so "there isn't an opportunity for a resource to slip through a gap from differences in scope" [2].

### When evaluation happens

Policy does not only look at new requests. Microsoft lists these triggers [1][7]:

| Trigger | Timing |
|---|---|
| Resource created or updated in a scope with an assignment | Result in portal and SDKs "around 15 minutes later" [7] |
| New policy or initiative assignment | About five minutes to apply to the scope, then evaluation starts [7] |
| Existing assignment updated | Re-evaluation of the scope [1] |
| Standard compliance cycle | Once every 24 hours, with no fixed completion time for large scopes [7] |
| On-demand scan | `Start-AzPolicyComplianceScan`, optionally with `-AsJob` [7] |

**Correction to the video:** the video says every create, update or delete request passes Policy and there is no way around it. For creates and updates that is right. Deletes are only evaluated by `denyAction`, and even that has limits: subscription deletion is not blocked, and cascade deletion of child resources is not blocked when the parent is deleted [3]. Exclusions and exemptions are also legitimate ways around a rule, by design [4][5].

## Definitions, initiatives and parameters

A **policy definition** is a JSON rule with conditions and one effect. "Each policy definition in Azure Policy has a single `effect` in its `policyRule`" [2]. Parameters make one definition reusable: the built-in *Allowed locations* definition takes a list of regions, and you fill it at assignment time [1]. The video's example (West Europe and North Europe for one subscription, other regions for another) is exactly this pattern.

Built-in definitions that admins use first, as listed by Microsoft [1], with their current portal names [17]:

| Built-in definition | Effect | Typical use |
|---|---|---|
| Allowed locations | Deny | Data residency |
| Allowed resource types / Not allowed resource types | Deny | Keep sandboxes or regulated scopes clean |
| Allowed virtual machine size SKUs | Deny | Cost control in dev subscriptions |
| Storage accounts should be limited by allowed SKUs | Deny | Standardize redundancy |
| Add a tag to resources | Modify | "Applies a required tag and its default value if the deploy request doesn't specify it" |

An **initiative** (policy set) groups definitions for one goal. Microsoft recommends "creating and assigning initiative definitions even if starting with a single policy definition", because you can add definitions later "without increasing the number of assignments to manage" [1]. Definitions added to an assigned initiative become part of the existing assignment automatically [1].

The video lists built-in compliance initiatives such as CIS, NIST, PCI DSS, HIPAA and ISO 27001, and names the "Azure Security Benchmark". In current Microsoft documentation the baseline you meet first is the **Microsoft cloud security benchmark (MCSB)**. It "builds on the cloud security principles defined by the Azure Security Benchmark", and when Defender for Cloud is enabled, MCSB "automatically starts assessing resources in scope" [14]. If a colleague cannot find "Azure Security Benchmark" in the portal, that is the reason.

## The effects you will actually use

Azure Policy supports twelve effects today: addToNetworkGroup, append, audit, auditAction, auditIfNotExists, deny, denyAction, deployIfNotExists, disabled, manual, modify and mutate [2]. The video focuses on four groups. This table shows them with the details that decide how you use them.

| Effect | What happens | Good for | Watch out |
|---|---|---|---|
| `audit` | Request succeeds, resource is marked non-compliant | Measuring impact before enforcing; naming conventions | Nobody is stopped; someone must read the report |
| `deny` | Request fails with a policy error | Regions, public access, forbidden SKUs | Breaks pipelines that never saw the rule before |
| `modify` | Adds, replaces or removes properties or tags during create or update | Default tags, enforcing a setting | Needs a managed identity with roles for remediation [6] |
| `auditIfNotExists` | Flags a resource when a related resource is missing | "Every VM should have backup" style checks | Reports only |
| `deployIfNotExists` | Deploys the missing related resource after success | Diagnostic settings, agents, Defender plans | Managed identity and RBAC required; runs after the main deployment [2][6] |
| `denyAction` | Blocks an action, today only delete | Protecting production by tag | Does not stop subscription or cascade deletes [3] |

Microsoft's guidance on interchangeable effects helps when you parameterize: "`audit`, `deny`, and either `modify` or `append` are often interchangeable", "`auditIfNotExists` and `deployIfNotExists` are often interchangeable", and `disabled` "is interchangeable with any effect" [2]. Put the effect in a parameter, and you can move the same definition from audit to deny without editing JSON.

## Assignments, scope, exclusions and exemptions

A definition does nothing until it is assigned. An assignment binds a definition or initiative to a scope: management group, subscription, resource group or a single resource. "All child resources inherit the assignments" [1]. The video mentions three scopes; Microsoft also allows individual resources.

Two Microsoft statements shape every design:

- "Although a policy can be assigned at the management group level, *only* resources at the subscription or resource group level are evaluated" [1].
- Policy "is an explicit deny system". If a management group assignment allows only some resource types and you assign a more permissive list to a child subscription, the child assignment does not help. "If any assignment results in a resource getting denied, then the only way to allow the resource is to modify the denying assignment", usually by excluding the child scope [1].

### Exclusions vs exemptions

Both create exceptions, but they mean different things for reporting.

| | Exclusion (`notScopes`) | Exemption |
|---|---|---|
| Set on | The assignment | A separate exemption object at a scope or resource [5] |
| Effect on compliance | Excluded resources "aren't evaluated or included in the compliance count" [8] | Exempt resources "count toward overall compliance" [5] |
| Reason recorded | No | Category **Mitigated** (intent met another way) or **Waiver** (non-compliance temporarily accepted) [5] |
| Expiry | No | Optional `expiresOn`; afterwards the object stays for records but "is no longer honored" [5] |
| Granularity | Whole scope | Can target single definitions inside an initiative, and newer identity-based exemptions [5] |

The video's example, a European data residency rule with one project that legitimately needs an Asian region, is a textbook **waiver** with an expiry date. Use exclusions for structural carve-outs (the networking resource group that may create networking resources [1]) and exemptions for business exceptions you want to see in reports.

### Safer rollout settings on the assignment

The assignment object has properties that many admins never touch [4]:

- **`enforcementMode`**: `Default` enforces the effect. `DoNotEnforce` evaluates and reports compliance but "the policy effect isn't enforced during resource creation or update" and no activity log entries are written. This is the cleanest way to test a deny rule against real deployments.
- **`nonComplianceMessages`**: a custom message shown when a request is denied. Put the reason and the contact in it ("Public IPs are blocked in Corp subscriptions. Ask the platform team for a private endpoint.").
- **`resourceSelectors`**: roll an assignment out gradually by location, resource type or whether a resource has a location. Up to 10 selectors per assignment [4].
- **`overrides`**: change the effect of many definitions inside an initiative without editing them, up to 50 definition references per override and 10 overrides per assignment [4].

## Remediation: where Policy needs RBAC

Here the two tools meet. `modify` and `deployIfNotExists` change resources, so they need permissions. Azure Policy does this "using a managed identity associated with the policy assignment" [6]. Each assignment can have one managed identity, system-assigned or user-assigned, and that identity needs "the minimum Azure role-based access control (Azure RBAC) role required to remediate resources" [6].

Practical consequences:

1. **Who can assign such policies?** Microsoft states that "User Access Administrator is necessary to grant the managed identity on `deployIfNotExists` or `modify` assignments necessary permissions", and that Contributor can trigger remediation but "can't *create* or *update* definitions and assignments" [1]. **Resource Policy Contributor** covers most Policy operations [1]. Plan a policy admin role that includes both, or split the duties.
2. **The portal helps once.** When you create the assignment in the portal, roles from the definition's `roleDefinitionIds` are granted automatically. If those role IDs change later, "the new permissions must be manually granted, even in the portal" [6].
3. **Existing resources stay broken until you act.** New and updated resources are handled during the request. For resources that already exist, you create a **remediation task** that runs the deployment or modify operation [6]. One remediation task handles up to 50,000 resources [1].

So Policy depends on RBAC for its own automation. Review that identity like any other privileged service principal.

## Where landing zones come in

The second video in this unit, "Azure Landing Zone Explained: 8 Design Areas in Plain English", starts with an inherited tenant: no naming, no policies, subscriptions everywhere, unclear billing. A landing zone prevents that state from the start.

Microsoft's current definition: "An Azure landing zone is a proven and flexible architecture for governing, securing, and scaling a multi-subscription Azure environment" [10]. It has two parts [10]:

- **Platform landing zone:** "The centralized foundation that establishes governance, security, and shared resources for all your Azure workloads." Most organizations should have only one per Microsoft Entra tenant.
- **Workload landing zones:** "The environments where workload teams deploy and operate workload resources within the guardrails of the platform landing zone." Each workload gets one, containing its development, test and production environments as one or more subscriptions.

The video is right that there is no "create landing zone" button and that the subscription is the unit of isolation. Policy turns the design into enforcement: assigned at management group level, it denies forbidden regions, audits what is not yet enforced and deploys diagnostics and Defender plans. The video calls this governance as code instead of a wiki page.

### The eight design areas

Microsoft groups the design areas into environment and compliance areas [11]:

| Group | Design area | What you decide | Course unit |
|---|---|---|---|
| Environment | Azure billing and Microsoft Entra tenant | Tenant, enrollment, billing setup | [Unit 1](https://www.m365.fm/learn/course/azure-administration-professional/azure-management-groups-subscriptions/) |
| Environment | Identity and access management | Roles, PIM, least privilege | [Unit 2](https://www.m365.fm/learn/course/azure-administration-professional/azure-rbac-explained/) |
| Environment | Resource organization | Management groups and subscriptions | Unit 1 |
| Environment | Network topology and connectivity | Hub and spoke or Virtual WAN, IP plan | [Unit 12](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-network-vnet/) |
| Compliance | Security | Controls and processes, Defender for Cloud | this unit (MCSB) |
| Compliance | Management | Monitoring, backup, operations baseline | [Unit 19](https://www.m365.fm/learn/course/azure-administration-professional/azure-monitor-log-analytics/) |
| Compliance | Governance | "Automate auditing and enforcement of governance policies" | this unit |
| Compliance | Platform automation and DevOps | Tools and templates to deploy landing zones | [Unit 5](https://www.m365.fm/learn/course/azure-administration-professional/azure-bicep-arm-templates/) |

### The management group hierarchy and what changed

The reference hierarchy puts an organization management group under the tenant root, with four children: **Platform**, **Workload landing zones**, **Decommissioned** and **Sandbox** [10]. Platform branches into **Security, Management, Identity and Connectivity**. Workload subscriptions go into **Online**, **Internal ("Corp")** or **Local** [10].

**Corrections to the video (as of December 2026):** the video uses the older name "application landing zones", names only Corp and Online under landing zones, and lists three platform subscriptions (identity, management, connectivity). Microsoft's current page uses "workload landing zones", adds a **Local** group (for example Azure Local clusters) and a **Security** platform group and subscription [10]. The concepts are the same; the names in the portal accelerator and new documentation follow the current model.

[Unit 1](https://www.m365.fm/learn/course/azure-administration-professional/azure-management-groups-subscriptions/) covers the general tree design (flat tree, default management group, no environment groups). Two recommendations from the management group design area matter directly for Policy [13]:

- "Limit the number of Azure Policy assignments at the root management group scope", because inherited policies are harder to debug.
- "Don't assign workload teams permissions via RBAC at management group scopes." Assign them at subscription or resource group scope, usually during subscription vending.

The last point is RBAC and Policy working together: Policy goes high in the tree, workload RBAC goes low.

### Platform vs workload, and subscription vending

The video's most useful warning is the anti-pattern of putting shared services (firewall, ExpressRoute gateway) into an application subscription. Microsoft's model keeps them in the platform landing zone and gives workload teams a repeatable process "for requesting, creating, and distributing workload landing zones" [10]. Automated, this is called subscription vending: the new subscription is placed in the right management group and inherits every policy from the first minute.

### How to build one

Microsoft recommends the **Azure Landing Zones IaC Accelerator** with Azure Verified Modules for Bicep or Terraform. It runs in four phases: planning, prerequisites, bootstrap (a PowerShell module prepares Azure and your version control system) and run (customize code, trigger the pipelines) [12]. The **portal accelerator** remains for teams without IaC skills, but Microsoft notes it "offers less flexibility and scalability" and suggests moving to IaC when possible [12]. Bicep is unit 5 and Terraform is [unit 6](https://www.m365.fm/learn/course/azure-administration-professional/terraform-on-azure/) of this course. The video's closing advice, Policy as Code, matches Microsoft: manage definitions, initiatives and assignments as code "with manual reviews on changes" [1], deployed through a central mechanism such as GitHub workflows or Azure Pipelines [15].

## Worked example: data residency and tags for a 40-subscription tenant

**Situation.** This continues the retailer from unit 1. Its 40 subscriptions now sit in a management group tree (organization, Platform, Landing zones with Corp and Online, Sandboxes as default group, Decommissioned), and workload teams keep their RBAC at subscription level. Two problems remain: the data protection officer requires that customer data stays in the EU, and 38 percent of resources still lack a cost-center tag.

**Week 1: measure.** At the organization management group, the team assigns one custom initiative "Org baseline" with:

- *Allowed locations* (parameter: West Europe, North Europe, plus `global` for global services),
- *Allowed locations for resource groups*,
- *Require a tag on resources* for `costCenter` and `environment`,
- *Add a tag to resources* (modify) for `owner` with the default value `unassigned`.

The assignment uses `enforcementMode: DoNotEnforce` and a clear `nonComplianceMessages` text [4]. A compliance scan runs with `Start-AzPolicyComplianceScan -AsJob` [7].

**Week 2: read the results.** The compliance view shows 212 resources in US regions. Most are test leftovers; three belong to a product team that uses a US-only AI service. The team decides:

- Leftovers in sandbox subscriptions are deleted.
- The product team's resource group gets a **waiver** exemption for *Allowed locations* only, expiring in six months, approved by the data protection officer [5].
- Tag gaps get a remediation task for the modify policy, using the assignment's managed identity. The built-in definition requests Contributor in its `roleDefinitionIds` [17], which the portal grants when the assignment is created [6]. A custom copy that requests only Tag Contributor would be narrower.

**Week 3: enforce.** Enforcement mode switches to `Default`. The location rule now denies. The built-in *Require a tag on resources* has a fixed deny effect [17], so the team moves it into a separate assignment that stays in `DoNotEnforce` for one more month, because two pipelines still lack tags.

**Result.** No deployment broke without warning, and the one exception is documented with an end date.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Using Policy to control who can deploy | Policies grow identity exceptions; RBAC stays too broad | Narrow people with RBAC, outcomes with Policy [1] |
| Enforcing deny on day one | Pipelines and autoscale scripts fail; Microsoft warns about this [1] | Audit or `DoNotEnforce` first, then deny |
| Expecting a child assignment to "allow" what a parent denies | Deployment still blocked | Exclude the child scope from the parent assignment [1] |
| Expecting deployIfNotExists to fix old resources | Compliance stays red | Create a remediation task [6] |
| Forgetting the managed identity's roles after editing a definition | Remediation fails with authorization errors | Re-grant roles when `roleDefinitionIds` change [6] |
| Exclusions for business exceptions | Exception disappears from reports | Exemption with category and expiry [5] |
| Many assignments at the tenant root | Hard to debug inherited rules | Assign at the organization management group and below [13] |
| Shared firewall in a workload subscription | Platform team cannot manage it | Keep shared services in the platform landing zone [10] |

## Limits and pricing (as of December 2026)

Microsoft documents these maximum counts for Azure Policy [1]:

| Where | What | Maximum |
|---|---|---|
| Management group or subscription | Policy definitions | 500 |
| Management group or subscription | Initiative definitions | 200 |
| Tenant | Initiative definitions | 2,500 |
| Any scope | Policy or initiative assignments | 200 |
| Any scope | Exemptions | 1,000 |
| Policy definition | Parameters | 20 |
| Initiative definition | Policies | 1,000 |
| Assignment | Exclusions (`notScopes`) | 400 |
| Remediation task | Resources | 50,000 |

**Pricing.** "There are no charges for using Azure Policy on Azure resources" [16]. Machine configuration on Azure resources is also free; on Azure Arc-enabled servers it costs $6 per server per month, prorated hourly [16]. The resources that deployIfNotExists creates are billed normally: diagnostic settings send data to Log Analytics, and Defender for Cloud plans have their own prices. Budget for what your policies deploy, not for Policy.

## FAQ

### What is the difference between Azure Policy and RBAC?

RBAC controls which actions an identity may perform at a scope. Azure Policy controls which resource configurations are allowed and reports or fixes non-compliant resources, regardless of who made the change [1]. RBAC stops the wrong person; Policy stops the wrong result.

### Can Azure Policy override RBAC permissions?

It does not remove permissions, but it can block the outcome. If an Owner tries to create a resource that violates a deny policy, the request fails [1]. With `denyAction`, Policy can also block deletes, and identity conditions can target requests from specific users [1][3].

### Should I use deny or audit in Azure Policy?

Start with audit (or the assignment's `DoNotEnforce` mode) to see how many resources a rule affects, then switch to deny once the impact is known. Microsoft recommends starting with audit or auditIfNotExists instead of an enforcement effect [1].

### Why is my existing resource still non-compliant after assigning a DeployIfNotExists policy?

Because deployIfNotExists and modify only act automatically on create or update. For existing resources you create a remediation task, and the assignment's managed identity must have the required RBAC roles [6].

### What is the difference between a policy exclusion and an exemption?

An exclusion (`notScopes`) removes a scope from evaluation and from the compliance count. An exemption keeps the resource in reporting, records a reason (Mitigated or Waiver) and can expire [5][8].

### What are the 8 design areas of an Azure landing zone?

Azure billing and Microsoft Entra tenant, identity and access management, resource organization, network topology and connectivity, security, management, governance, and platform automation and DevOps [11].

### Is Azure Policy free?

Yes for Azure resources, as of December 2026. Machine configuration on Arc-enabled servers costs $6 per server per month, and resources deployed by policies are billed normally [16].

## Conclusion and next steps

Azure Policy vs RBAC is not a choice. RBAC decides who can act, Policy decides what the result may look like, and locks protect a few critical resources. Policy evaluates every create and update in a fixed order, re-checks existing resources daily, and can deny, audit, modify or deploy. It only fixes old resources through remediation tasks, and those depend on a managed identity with RBAC roles. Landing zones take this to scale: a platform landing zone with a management group hierarchy, Policy assigned high in the tree, and workload subscriptions that inherit the rules the moment they exist.

Start this week:

1. Assign the built-in *Allowed locations* policy to a test subscription in audit mode, as the first video suggests.
2. List your current assignments and check for deny rules at the tenant root.
3. Convert business exceptions from exclusions to exemptions with an expiry date.
4. Check the managed identities of your deployIfNotExists and modify assignments and their roles.
5. Compare your management group tree with the reference hierarchy and note the gaps.

Next, continue with [unit 4 on PowerShell for Azure admins](https://www.m365.fm/learn/course/azure-administration-professional/azure-powershell-for-admins/), where you run compliance scans and policy queries from the shell. Glossary entries on m365.fm: [Azure Policy](https://www.m365.fm/entity/azure-policy/), [policy initiative](https://www.m365.fm/entity/azure-policy-initiative/), [Azure RBAC](https://www.m365.fm/entity/azure-rbac/), [Azure landing zone](https://www.m365.fm/entity/azure-landing-zone/), [subscription vending](https://www.m365.fm/entity/subscription-vending/), [policy as code](https://www.m365.fm/entity/policy-as-code/) and [management groups](https://www.m365.fm/entity/azure-management-group/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Dates are the "last updated" date on the page or, for pages read from the MicrosoftDocs GitHub source, the `ms.date` in the page metadata.

1. What is Azure Policy? (overview, including Azure Policy and Azure RBAC, permissions and maximum counts; ms.date March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/overview (S)
2. Azure Policy definitions effect basics (ms.date March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-basics (S)
3. Azure Policy definitions denyAction effect (ms.date March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/concepts/effect-deny-action (S)
4. Details of the policy assignment structure (ms.date July 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/concepts/assignment-structure (S)
5. Details of the policy exemption structure (ms.date July 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/concepts/exemption-structure (S)
6. Remediate non-compliant resources with Azure Policy (ms.date March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/how-to/remediate-resources (S)
7. Get compliance data of Azure resources (evaluation triggers, on-demand scan; ms.date February 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/how-to/get-compliance-data (S)
8. Understand scope in Azure Policy (ms.date March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/concepts/scope (S)
9. Lock your resources to protect your infrastructure (ms.date February 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/lock-resources (S)
10. What is an Azure landing zone? (ms.date July 24, 2025; reference hierarchy and terminology). Microsoft Learn, Cloud Adoption Framework. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/ (S)
11. Azure landing zone design areas and conceptual architecture (ms.date September 3, 2025). Microsoft Learn, Cloud Adoption Framework. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-areas (S)
12. Platform landing zone implementation options (Cloud Adoption Framework). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/implementation-options (S)
13. Management groups (resource organization design area; Cloud Adoption Framework). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/resource-org-management-groups (S)
14. The Microsoft cloud security benchmark in Microsoft Defender for Cloud (last updated June 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/defender-for-cloud/concept-regulatory-compliance (S)
15. Design Azure Policy as Code workflows (ms.date March 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-as-code (S)
16. Azure Policy pricing. microsoft.com. https://azure.microsoft.com/en-us/pricing/details/azure-policy/ (S)
17. Azure Policy built-in definitions repository (display names and effects of Allowed locations, Allowed locations for resource groups, Require a tag on resources, Add a tag to resources, Allowed virtual machine size SKUs, Storage accounts should be limited by allowed SKUs). Microsoft, GitHub. https://github.com/Azure/azure-policy/tree/master/built-in-policies/policyDefinitions (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Tech Community "Governance 101: The difference between RBAC and Policies", KodeKloud notes "Compare and contrast Azure RBAC vs Azure policies", Tutorials Dojo "Azure Policy vs Azure RBAC", Cloud Security Alliance "What is Azure Policy", Packt book excerpts on Azure Policy.

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 3 "Azure Policy and landing zones". Videos: LwJ2fQGjU20 "Azure Policy vs RBAC: Differences and How Policy Works" (14:23; English summary and German transcript read) and OHeZEhR-6tw "Azure Landing Zone Explained: 8 Design Areas in Plain English" (16:23; English summary and German transcript read).
- Video statements flagged in the text: "no way around Policy for create, update or delete" (deletes only via denyAction, with limits [3]; exclusions and exemptions by design); "Azure Security Benchmark" (now MCSB [14]); landing zone terms "application landing zones", Corp/Online only, three platform subscriptions (current model: workload landing zones, Internal/Online/Local, Security group added [10]). Video lists three assignment scopes; Microsoft also allows single resources [1].
- Boundaries: role definitions and assignments are unit 2; management group and subscription design are unit 1 (only Policy-relevant recommendations here); networking is unit 12; Bicep and Terraform are units 5 and 6; PowerShell is unit 4.
- Our recommendation, not from a source: the "who / outcome / crown jewels" rule of thumb, the worked example (illustrative numbers), the mistakes table, using exemptions instead of exclusions for business exceptions.
- Volatile: effect list (mutate, addToNetworkGroup are newer), identity-based conditions and exemptions, landing zone terminology and hierarchy, pricing. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the English summaries and German transcripts of both videos and 16 sources opened today (15 Microsoft Learn pages, one azure.microsoft.com pricing page). No pre-written source article existed for this course. Most Azure Policy and Cloud Adoption Framework pages were read from the MicrosoftDocs GitHub source (azure-docs, cloud-adoption-framework) to save WebFetch budget; dates are their `ms.date`.
- Internal links: course page (3x), units 1, 2 (previous), 4 (next), 5, 6, 12, 19 (slugs from `artikel-slugs.txt`; written in parallel); entities azure-policy, azure-policy-initiative, azure-rbac, azure-landing-zone, subscription-vending, policy-as-code, azure-management-group, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,527.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Checked against MicrosoftDocs source files and the Azure/azure-policy built-in repository: effect list (12 effects) and evaluation order [2]; maximum counts table [1]; identity-based conditions [1]; landing zone hierarchy with Internal/Online/Local and Security [10][13]; pricing (free on Azure resources, $6 per Arc server per month) [16]. All confirmed.
- Fixed built-in names: "Allowed virtual machine SKUs" is now "Allowed virtual machine size SKUs", "Allowed storage account SKUs" is now "Storage accounts should be limited by allowed SKUs" (portal names, new source [17]; the overview [1] still uses the short names). Worked example names (Allowed locations, Allowed locations for resource groups, Require a tag on resources, Add a tag to resources) confirmed.
- Fixed worked example: *Require a tag on resources* has a fixed deny effect, so it cannot "stay at audit"; it now stays in a separate `DoNotEnforce` assignment. The built-in *Add a tag to resources* requests Contributor, not Tag Contributor, in `roleDefinitionIds`; text corrected.
- Word count (`wc -w`, H1 to end of conclusion): 4,582. No exam codes, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent ("Azure Policy vs RBAC") answered in the short answer before the first H2; meta title 54 and description 150 characters; course page twice; previous (unit 2) and next (unit 4) links correct.
- Repetition with unit 1 removed: the five management group design rules are cut to the two that matter for Policy, with a link to unit 1 for the rest.
- Worked example no longer repeats unit 1's tree-building week. It now continues unit 1's retailer (same tree names, 38 percent untagged resources from unit 1's inventory) and runs three weeks: measure, read, enforce.
- Word count (`wc -w`, H1 to end of conclusion): 4,518.
