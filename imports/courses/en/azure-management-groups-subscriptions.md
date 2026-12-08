# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Management Groups and Subscriptions Explained (51 characters) |
| Meta description | How Azure management groups, subscriptions and resource groups fit together, how to design the tree and how Resource Graph finds every resource in it. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-management-groups-subscriptions/` |
| Main keyword | Azure management groups and subscriptions |
| Search intent | Informational with a practical follow-up: "How do management groups and subscriptions relate, how should I structure them, and how do I see everything that sits in them?" Audience: Azure administrators who inherit a growing tenant or set up a new one |
| Secondary keywords | Azure resource hierarchy, tenant root group, Azure management group hierarchy, Azure landing zone management groups, default management group, Azure subscription limits, Azure Resource Graph, Resource Graph Explorer, KQL resource inventory |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,571 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure management groups vs subscriptions hierarchy guide" and related phrasing. Page one is dominated by Microsoft Learn: the management groups overview, the Cloud Adoption Framework pages on organizing subscriptions and on the management group design area, and a Microsoft Learn training unit on Azure management infrastructure. Third-party results include a TechTarget explainer on the Azure resource hierarchy and exam-prep notes from training vendors.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn "What are Azure management groups?" | authoritative limits, root group rules, move permissions | no design advice, no inventory method, nothing on cost views |
| Cloud Adoption Framework management group design area | the landing zone tree and clear recommendations | assumes a greenfield landing zone, little on fixing an existing tenant |
| Microsoft Learn training unit on management infrastructure | simple beginner picture of the four levels | no limits, no root group protection, no Resource Graph |
| TechTarget and training-vendor notes | short summaries | often outdated, exam-oriented, no practical queries |

**Gaps this article fills:** No single page connects the hierarchy (what each level is for), the protective settings almost nobody switches on (default management group, authorization for creating groups), the cost and identity consequences of the tree, and the tool that shows you what is actually inside it: Azure Resource Graph. This article covers all four, with ready-to-run queries and a worked example of cleaning up a tenant with 40 subscriptions. Role assignments (unit 2) and Azure Policy (unit 3) are only introduced here.

---

# Azure Management Groups and Subscriptions: How the Resource Hierarchy Works and How Resource Graph Finds Everything in It

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Azure organizes everything in four levels: management groups, subscriptions, resource groups and resources. Subscriptions hold the resources, carry the bill and the limits, and trust exactly one Microsoft Entra tenant. Management groups sit above subscriptions, hold no resources and exist only so that access and policy assigned once flow down to every subscription below [1][4]. Azure Resource Graph is the query service that lets you search all of it at once, across subscriptions and management groups, with a KQL-based language [7].

> **Key takeaways**
> - Every tenant has exactly one tree. Its top is the **Tenant root group**, whose ID equals the Microsoft Entra tenant ID. Nobody has access to it by default [1].
> - New subscriptions land in the root group automatically unless you set a **default management group** [1][2].
> - Limits as of December 2026: 10,000 management groups per directory, six levels of depth below the root, 980 resource groups per subscription [1][5].
> - Microsoft recommends a flat tree with three to four levels, and management groups for policy rather than for daily workload permissions [3].
> - A management group cost view adds up usage from its subscriptions but leaves out purchases such as reservations and Marketplace items, and it is not supported for Microsoft Customer Agreement subscriptions [6].
> - Resource Graph is free, returns only what your role assignments let you read, and returns at most 1,000 records per page [7][8].

> **About this unit:** This is unit 1 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit gives you the map: the levels of the Azure hierarchy, how to design the management group tree and how to inventory what lives in it. The next unit explains [Azure RBAC: roles, scopes and assignments](https://www.m365.fm/learn/course/azure-administration-professional/azure-rbac-explained/).

## Why the hierarchy matters before you build anything

The first video in this unit, "Azure Management Groups & Subscriptions: The Ultimate Guide", describes the usual path: one subscription becomes dozens, permissions are recreated by hand for each one, a storage account appears in a region another team blocked, and costs arrive as separate bills nobody adds up. Azure is not hard because the parts are complicated. It becomes hard because the parts multiply without structure.

Microsoft gives the same reason for management groups: if your organization has many subscriptions, "you might need a way to efficiently manage access, policies, and compliance for those subscriptions", and when you organize subscriptions into management groups, "the governance conditions that you apply cascade by inheritance to all associated subscriptions" [1].

The hierarchy decides three things for every resource: **who can touch it** (inherited role assignments, unit 2), **what may exist** (inherited policy, unit 3) and **who pays** (charges belong to a subscription, cost views roll up the tree).

## The four levels at a glance

Azure Resource Manager lets you apply management settings at four levels of scope, and "lower levels inherit settings from higher levels" [4].

| Level | What it holds | What it is for | Key facts (as of December 2026) |
|---|---|---|---|
| Management group | Subscriptions and other management groups, never resources | Governance at scale: policy and access for many subscriptions at once | 10,000 per directory, six levels deep below the root, one parent each [1] |
| Subscription | Resource groups and resources | Billing unit, limit boundary, identity trust boundary | Trusts exactly one Entra tenant; 980 resource groups per subscription [1][5] |
| Resource group | Resources that share a lifecycle | Deploy, update and delete together | A resource lives in exactly one resource group; up to 800 instances of a resource type per group (some types exempt) [4] |
| Resource | The actual service (VM, storage account, VNet) | The work | Has its own region, which can differ from its resource group [4] |

Above all of this sits the Microsoft Entra tenant, the directory that says who you are when you sign in. The management groups overview puts it plainly: "all subscriptions within a single management group must trust the same Microsoft Entra tenant" [1].

### Subscriptions: money, limits and identity

The video describes the subscription as the center of gravity with three jobs. That matches the documentation well.

- **Money.** Every charge is attached to a subscription, and Cost Management treats subscriptions as a core scope [6].
- **Limits.** Many quotas apply per subscription. The best-known Resource Manager limit is 980 resource groups per subscription [5]. Other service quotas (vCPUs per region, public IP addresses and so on) are also counted per subscription, which is why large workloads often get their own.
- **Identity.** A subscription trusts one Entra tenant. If you ever move a subscription to another directory, Microsoft warns that "all role assignments in the source directory are permanently deleted and cannot be restored", and custom roles are deleted as well [11]. Moving a subscription between tenants is a project, not a click.

A subscription is not tied to a region. The region belongs to the resource, as the video correctly points out.

### Resource groups: lifecycle, not department

Microsoft's rule for resource groups is about lifecycle: "All resources in your resource group should share the same lifecycle. You deploy, update, and delete them together" [4]. Three details are worth knowing:

- Deleting a resource group deletes every resource in it [4].
- Tags on a resource group are **not** inherited by the resources inside it [4]. If you want cost-center tags on resources, you need Azure Policy (unit 3).
- The resource group's location is where its metadata is stored, which can matter for compliance [4].

### Management groups: governance only

A management group never contains resources. It contains subscriptions and other management groups. Assign a role or a policy to it, and the assignment flows down. Microsoft's example: assign Virtual Machine Contributor to a management group, and the role "has no action on the management group but inherits to all VMs under that management group" [1].

## The tenant root group and how to protect it

Every directory gets one built-in management group at the top. The facts that matter in practice [1]:

- Its default display name is **Tenant root group**, and its ID is the same as the Microsoft Entra tenant ID.
- It cannot be moved or deleted.
- All subscriptions and management groups fold up into it, so there is only one hierarchy per directory.
- **New subscriptions automatically default to the root management group when they are created.**
- **No one has default access to it.** Global Administrators are the only users who can elevate themselves to gain access.
- Anything assigned at the root applies to every resource in the directory. Microsoft says assignments at this scope should be "must have" only.

### How a Global Administrator gets in

Microsoft Entra roles and Azure roles are separate. A Global Administrator can manage the directory but does not see subscriptions automatically. To get in, the Global Administrator opens **Microsoft Entra ID > Manage > Properties**, sets **Access management for Azure resources** to **Yes** and saves. This assigns the User Access Administrator role at root scope (`/`), which allows role assignments in every subscription and management group of the tenant [10].

The setting is per user, not global. Microsoft says you should remove the elevated access once you have made your changes, by setting the toggle back to **No** as the same user [10]. If you use Privileged Identity Management, deactivating the Global Administrator role does not switch the toggle back, so switch it off first [10]. Unit 2 explains why this elevated role is so powerful.

### Two hierarchy settings to turn on early

The root management group has hierarchy settings that protect the whole tree [2]. You find them in the Azure portal under **Management groups**, select the root management group, then **Settings**.

| Setting | Default | What to change | Why |
|---|---|---|---|
| Default management group for new subscriptions | Root management group | **Change default management group** to a dedicated group, for example a sandbox or "new subscriptions" group | New subscriptions then get a defined set of policies and roles instead of landing at the root [2][3] |
| Permissions for creating new management groups | Any user can create management groups | Turn on the toggle so that creating groups needs write permission on the root group | Keeps the hierarchy consistent; only authorized people can change it [2][3] |

To change these settings you need the `Microsoft.Management/managementgroups/settings/write` operation on the root group. The built-in role **Hierarchy Settings Administrator** has exactly that, and nothing else [2]. Azure PowerShell has no dedicated `Az` command for these two settings; Microsoft shows a REST call through `Invoke-RestMethod` as the workaround [2].

The Cloud Adoption Framework makes both settings explicit recommendations: configure a dedicated default management group for new subscriptions "so that no subscriptions go under the root management group", and enable authorization for management group operations because "by default, all users can create their own management groups under the root management group" [3].

## Designing the management group tree: the landing zone pattern

Microsoft's reference design is the Azure landing zone hierarchy in the Cloud Adoption Framework [3]. You do not have to deploy the full landing zone accelerator to use its management group layout.

| Management group | Purpose [3] |
|---|---|
| Intermediate root (named after your company) | Sits directly under the tenant root group so the organization does not have to use the root group |
| Platform | Parent of the shared platform groups |
| Security | Dedicated subscription for security and SIEM tooling, for example Microsoft Sentinel |
| Management | Dedicated subscription for monitoring, including the Azure Monitor Logs workspace |
| Connectivity | Dedicated subscription for networking: hub, Azure Firewall, private DNS zones, Virtual WAN |
| Identity | Dedicated subscription for domain controllers or Microsoft Entra Domain Services |
| Landing zones | Parent of all workload groups, with workload-agnostic policies (the landing zone overview calls it "Workload landing zones") |
| Corp | Workloads that need connectivity back to the corporate network through the hub |
| Online | Workloads that need direct internet access or no virtual network |
| Local | Workloads running on Azure Local clusters, and the clusters themselves |
| Sandboxes | Testing and exploration, isolated from corp and online, with less restrictive policies |
| Decommissioned | Cancelled landing zones; Azure deletes them after 30 to 60 days |

The video walks through the same tree and its description matches the current Cloud Adoption Framework page, including the Local branch for Azure Local clusters, which older guides do not show.

### The design rules that matter most

From the Cloud Adoption Framework recommendations [3]:

1. **Keep it flat.** "Ideally with no more than three to four levels." The six-level limit is a ceiling, not a target.
2. **Do not copy the org chart.** Group subscriptions by the rules they need (security, compliance, connectivity), not by department.
3. **No environment groups.** "Don't create management groups for production, testing, and development environments." Separate environments into different subscriptions inside the same management group.
4. **No region groups**, unless data residency or sovereignty rules require them.
5. **Policy at management groups, access at subscriptions.** "Don't assign workload teams permissions via RBAC at management group scopes." Platform teams may get management group access, but through PIM.
6. **Few assignments at the root.** Limit policy assignments at the root to reduce debugging of inherited policies.
7. **Use tags for horizontal views.** Tags and queries let you find "all finance resources" without building a branch for finance.

### A minimum tree for smaller tenants

Management groups are optional, and with one subscription nothing breaks without them. With a handful of subscriptions, a practical minimum looks like this:

| Group | Subscriptions |
|---|---|
| Company (intermediate root) | none directly |
| Platform | one shared subscription for networking, monitoring and identity |
| Landing zones | production and non-production subscriptions per workload |
| Sandboxes | developer and Visual Studio subscriptions, set as the default management group |

That is three levels, one default group and room to grow into the full pattern later.

### Service groups: a different kind of grouping

For views that cut across the tree, such as "all networking resources in all subscriptions", Microsoft offers **Azure Service Groups**. A resource can belong to many of them, and access on a service group "doesn't grant access to the underlying resources" [12]. Management groups are for "governance hierarchy and policy inheritance", service groups for "flexible cross-boundary views and data aggregation" [12]. As of December 2026, the overview still marks service groups as public preview; check before you build on them.

## Naming, moving and caching

### IDs versus display names

Every management group has an ID and a display name. When you reference a management group in a custom role definition, use its ID, not its display name. Microsoft calls mixing them up a "common error" [1]. Use short display names such as "Platform" or "Sandboxes", and subscription names that combine workload and environment. Keep personal or confidential information out of names and tags: they show up in billing exports and in Resource Graph.

### Moving subscriptions between management groups

Moving a subscription needs permissions in three places [1]:

- On the subscription being moved: management group write and role assignment write permissions (built-in example: Owner).
- On the target parent management group: management group write access (Owner, Contributor or Management Group Contributor).
- On the current parent: management group write access.

The root group is the exception. Because it is the default landing spot, you do not need permissions on the root to move an item to or from it [1].

Two traps:

- **Inherited ownership.** If your Owner role on the subscription is inherited from the current management group, you can only move the subscription to a management group where you are also Owner [1].
- **Custom roles that break.** If a custom role is defined at one management group and assigned on a subscription, moving that subscription to another branch fails, because it would break the path from assignment to definition. Fix it by removing the assignment, widening the role's assignable scope or creating a role in the other branch [1].

After a move, be patient. "Azure Resource Manager caches details of the management group hierarchy for up to 30 minutes", so the portal might not show the change right away [1].

### Auditing changes

Role and policy assignment changes on a management group appear in the Azure Monitor activity log [1]. Unit 19 covers [Azure Monitor and Log Analytics](https://www.m365.fm/learn/course/azure-administration-professional/azure-monitor-log-analytics/) in depth.

## Costs in the tree: the bill and the report

The video gives a good memory aid: the subscription is where a charge is anchored, the management group is where the view comes together. The documentation adds the details that cause confusion in finance meetings [6]:

- Management groups "roll up usage-based costs from all nested subscriptions."
- They "don't include purchases such as reservations and third-party Marketplace offerings." A management group total and a billing account total can therefore differ, and both are correct.
- Management group scopes in Cost Management are not supported for Microsoft Customer Agreement (MCA) accounts, and Cost Management does not support management groups in CSP scopes [6]. The management groups overview repeats the MCA limitation [1].
- Billing roles do not give access to management groups. Access to a management group cost view must be granted with Azure RBAC on the management group [6].

**In practice:** On an Enterprise Agreement, a management group per business unit gives finance a usage view without opening ten invoices. On an MCA or through a CSP, report on billing scopes and tags instead. For [Microsoft Cost Management](https://www.m365.fm/entity/microsoft-cost-management/) and [FinOps](https://www.m365.fm/entity/finops/), cost-center tags usually help more than a deeper tree.

## Azure Resource Graph: seeing everything in the tree

The second video in this unit, "Azure Resource Graph Simply Explained", covers the tool you need once the tree exists: a way to answer "what do we have, where is it and how is it configured" across every subscription at once.

### What Resource Graph is

Microsoft describes Azure Resource Graph as a service "designed to extend Azure Resource Management by providing efficient and performant resource exploration", able "to query at scale across a given set of subscriptions" [7]. Facts you should know [7]:

- It powers the Azure portal search bar and the **All resources** view.
- Resource Manager alone queries only basic fields (name, ID, type, resource group, subscription, location). Resource Graph returns the full provider properties without calling each provider.
- It keeps 14 days of configuration changes and uses a KQL-based language.
- Its data "isn't strongly consistent". A resource created seconds ago may not show yet.
- It is a free service, throttled per user.

### Permissions: it only shows what you can read

"No results are returned if you don't have at least `read` permissions to the Azure object or object group" [7]. Resource Graph never shows more than your role assignments allow. If a colleague's inventory has 2,000 resources and yours has 1,400, the difference is access, not a bug. A Reader role at the intermediate root management group is the usual way to give an inventory or audit team the full picture. Also note that Resource Graph uses the subscriptions available when you signed in; after you get access to a new subscription, sign out and in again [7].

### The tables you will use first

Resource Graph organizes data in tables. These four cover most daily administration [9]:

| Table | Contains |
|---|---|
| `resources` | Most Azure resources: VMs, storage accounts, networks and so on |
| `resourcecontainers` | Management groups, subscriptions and resource groups (and service groups) |
| `authorizationresources` | Role assignments, role definitions and classic administrators |
| `resourcechanges` | Change history for resources |

### Running a query in the portal

1. Sign in to the Azure portal, search for **resource graph** and open **Resource Graph Explorer** [13].
2. Select **Directory** to change the scope to a directory, a management group or a subscription [13].
3. Paste a query, select **Run query**, and check the **Messages** tab for result count and duration [13].
4. Use the schema browser on the left to find tables, types and property names [13].

Always sort before you limit; without `order by`, results can differ on each run [13].

### Five queries for a new administrator

**1. How many resources live in each subscription?**

```kusto
resources
| summarize resourceCount = count() by subscriptionId
| join kind=leftouter (
    resourcecontainers
    | where type == 'microsoft.resources/subscriptions'
    | project subscriptionId, subscriptionName = name
  ) on subscriptionId
| project subscriptionName, subscriptionId, resourceCount
| order by resourceCount desc
```

**2. Which subscriptions sit directly under the tenant root group?** Every subscription record carries its management group ancestors chain [9]. A chain with only one entry means the root group is its only ancestor.

```kusto
resourcecontainers
| where type == 'microsoft.resources/subscriptions'
| where array_length(properties.managementGroupAncestorsChain) == 1
| project subscriptionName = name, subscriptionId
```

**3. How many subscriptions are under each management group, including nested ones?**

```kusto
resourcecontainers
| where type == 'microsoft.resources/subscriptions'
| mv-expand mg = properties.managementGroupAncestorsChain
| summarize subscriptions = count() by managementGroup = tostring(mg.displayName)
| order by subscriptions desc
```

**4. Which resources have no cost-center tag?** Tag keys are case-sensitive in this comparison, so use the exact key your policy enforces.

```kusto
resources
| where isnull(tags['costCenter'])
| summarize missing = count() by subscriptionId, type
| order by missing desc
```

**5. How many role assignments does each subscription have?** This is the query to run before unit 2. It reads the `authorizationresources` table [9].

```kusto
authorizationresources
| where type =~ 'microsoft.authorization/roleassignments'
| summarize assignments = count() by subscriptionId
| order by assignments desc
```

### The same queries from the command line

Resource Graph works the same in Azure PowerShell (`Search-AzGraph`), Azure CLI (`az graph query`) and the REST API [7]. A query returns at most **1,000 records** per page, and `-First` (PowerShell) or `--first` (CLI) cannot go higher. `Search-AzGraph` returns only 100 rows unless you set `-First` [14]. For larger sets, page with skip tokens, always with `order by`. CSV export from Resource Graph Explorer stops at 55,000 records [8].

```powershell
Search-AzGraph -Query "resources | summarize count() by type | order by count_ desc" -First 50
```

Unit 4 on [Azure PowerShell for admins](https://www.m365.fm/learn/course/azure-administration-professional/azure-powershell-for-admins/) shows how to wrap such queries in scripts.

## Worked example: cleaning up a tenant with 40 subscriptions

**Situation.** A mid-sized retailer has 40 subscriptions that grew over five years. All of them sit directly under the tenant root group. Three teams have Owner on "their" subscriptions, finance gets 40 separate cost reports, and a security review found a storage account in a region the company does not allow.

**Week 1: see what exists.**

- A Global Administrator elevates access, assigns the platform team's group the Reader role at the root group for the inventory, and switches the elevation off again [10].
- The platform team runs queries 1, 2 and 4 above in Resource Graph Explorer and exports the results. Result: 40 subscriptions, 11,800 resources, 38 percent without a cost-center tag. Six subscriptions have no resources at all.

**Week 2: build the tree.**

- They create an intermediate root ("Contoso"), then Platform, Landing zones (with Corp and Online), Sandboxes and Decommissioned. That is three levels below the root [3].
- Shared subscriptions move under Platform, workload subscriptions under Corp or Online, nine Visual Studio subscriptions under Sandboxes, and the six empty ones to Decommissioned. Before each move they check for custom roles defined at the old location [1].

**Week 3: protect the tree.**

- In the root group's settings, Sandboxes becomes the default management group and creating management groups now requires authorization [2].
- A dedicated group gets Hierarchy Settings Administrator, so nobody needs Owner at the root to manage these settings [2].
- The allowed-regions policy and the tag policy are planned for the Landing zones group. That is the job of unit 3.

**Week 4: report.**

- Because the company is on an Enterprise Agreement, finance gets a cost view per management group, with a note that reservations appear only at billing account level [6].
- Query 2 now returns no subscriptions. It becomes a weekly check: any result means a subscription bypassed the default group.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Leaving every subscription under the tenant root group | No place to apply rules to a subset; any root assignment hits everything | Intermediate root plus a few purpose-based groups [3] |
| Copying the org chart into a deep tree | Moves and reorganizations break inheritance; nobody can explain the tree | Three to four levels, grouped by rules, not departments [3] |
| Management groups for prod, test and dev | Policies drift between environments of the same workload | Separate subscriptions inside one management group [3] |
| Daily workload access at management group scope | Over-permissioning through inheritance | Workload access at subscription or resource group scope [3] |
| Trusting one person's Resource Graph result as "the inventory" | Results depend on that person's read access | Run inventory with a principal that has Reader at the intermediate root [7] |

## Limits to know (as of December 2026)

- Hierarchy changes can take up to 30 minutes to show because of caching [1].
- Custom roles defined at a management group can block subscription moves (rules in unit 2) [1].
- Resource Graph: 1,000 records per page, 55,000 records per CSV export, 14 days of change history [7][8].
- Management group cost views: usage only, no MCA or CSP support [6].

## FAQ

### What is the difference between a management group and a subscription in Azure?

A subscription holds resources, receives the charges and has its own limits. A management group holds subscriptions and other management groups, never resources. It exists so that policies and role assignments made once apply to every subscription below it [1][4].

### Do I need management groups if I only have one subscription?

No. They are optional, and nothing breaks without them. Every tenant still has a tenant root group once management groups are used. As soon as you have several subscriptions that should follow the same rules, management groups are the simplest way to apply those rules once [1][3].

### Why did my new subscription end up in the tenant root group?

Because new subscriptions automatically default to the root management group [1]. A user with Hierarchy Settings Administrator or equivalent permissions can set a different default management group in the root group's settings [2].

### How many levels can an Azure management group hierarchy have?

Up to six levels of depth, not counting the root level or the subscription level [1]. Microsoft recommends staying at three to four levels [3].

### Can a Global Administrator see all Azure subscriptions?

Not by default. Entra roles and Azure roles are separate. A Global Administrator can elevate access under **Microsoft Entra ID > Properties > Access management for Azure resources**, which assigns User Access Administrator at root scope. Microsoft recommends removing it again after use [10].

### Why does Resource Graph show fewer resources than I expect?

Usually missing read access: Resource Graph returns only resources you can read [7]. Other causes are a recently created resource (data is eventually consistent), a new subscription you have not signed in again for, or the page limit (1,000 records; 100 by default in `Search-AzGraph`) [7][8][14].

## Conclusion and next steps

Azure's hierarchy has a clear division of labor. Management groups carry rules. Subscriptions carry money, limits and the link to one Entra tenant. Resource groups carry lifecycles, and resources carry the work. A flat, purpose-based tree under an intermediate root, with a default management group and protected hierarchy settings, keeps a growing tenant explainable. Resource Graph then tells you what is actually in that tree, within the limits of what you are allowed to read.

Start this week:

1. Open Resource Graph Explorer and run the "directly under the root" query.
2. Check the root group's settings: default management group and authorization for creating groups.
3. Sketch your target tree with no more than three to four levels.
4. Decide where cost reporting comes from: management groups (Enterprise Agreement) or billing scopes and tags (MCA, CSP).
5. Count role assignments per subscription, because that is where unit 2 starts.

Next, continue with [unit 2 on Azure RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-rbac-explained/), which explains how role assignments travel down this tree. After that, [unit 3 on Azure Policy vs RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/) adds the rules that decide what may exist, and [unit 20 on Azure Migrate and Lighthouse](https://www.m365.fm/learn/course/azure-administration-professional/azure-migrate-lighthouse/) shows how the tree works across tenants. Glossary entries on m365.fm: [Azure subscription](https://www.m365.fm/entity/azure-subscription/), [Azure Resource Manager](https://www.m365.fm/entity/azure-resource-manager/), [Azure landing zone](https://www.m365.fm/entity/azure-landing-zone/), [Cloud Adoption Framework](https://www.m365.fm/entity/cloud-adoption-framework/) and [Azure Resource Graph](https://www.m365.fm/entity/azure-resource-graph/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were opened through their published source files in the MicrosoftDocs GitHub repositories; [1] was also opened on learn.microsoft.com. "Last updated" dates as shown on the page or in its source metadata.

1. What are Azure management groups? (last updated July 21, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/management-groups/overview (S)
2. Protect your resource hierarchy (last updated July 23, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/management-groups/how-to/protect-resource-hierarchy (S)
3. Management groups, Azure landing zone design area (Cloud Adoption Framework; last updated December 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/resource-org-management-groups (S)
4. What is Azure Resource Manager? (last updated August 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/overview (S)
5. Azure subscription and service limits, quotas, and constraints (last updated August 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits (S)
6. Understand and work with scopes (Cost Management; last updated July 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/understand-work-scopes (S)
7. What is Azure Resource Graph? (last updated June 18, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/resource-graph/overview (S)
8. Working with large Azure resource data sets (last updated June 3, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/resource-graph/concepts/work-with-data (S)
9. Azure Resource Graph table and resource type reference (last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/resource-graph/reference/supported-tables-resources (S)
10. Elevate access to manage all Azure subscriptions and management groups (last updated March 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/elevate-access-global-admin (S)
11. Transfer an Azure subscription to a different Microsoft Entra directory (last updated June 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/transfer-subscription (S)
12. What are Azure Service Groups? (last updated May 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/service-groups/overview (S)
13. Quickstart: Run Resource Graph query using Azure Resource Graph Explorer (last updated April 23, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/governance/resource-graph/first-query-portal (S)
14. Search-AzGraph (Az.ResourceGraph cmdlet reference; read from its source file in the Azure/azure-powershell repository). Microsoft Learn. https://learn.microsoft.com/en-us/powershell/module/az.resourcegraph/search-azgraph (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Cloud Adoption Framework "Organize and manage multiple Azure subscriptions", Microsoft Learn training unit "Describe Azure management infrastructure", TechTarget "Get to know the Azure resource hierarchy", KodeKloud notes on the Azure hierarchy.

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 1 "Management groups and subscriptions". Videos: KkTS4edTVQM "Azure Management Groups & Subscriptions: The Ultimate Guide" (14:29; German transcript read in full; no English summary in `video_seo/en.json.gz`) and gyl7JDzNVBY "Azure Resource Graph Simply Explained" (13:51; no transcript and no English summary available, so only its title and topic are used; the Resource Graph section is built from Microsoft Learn alone).
- Video 1 claims checked against sources: 980 resource groups per subscription [5], 10,000 management groups and six levels [1], root group with no default access [1], three to four levels recommended [3], landing zone tree including Local and Decommissioned (30 to 60 days) [3], region groups only for data residency [3], cost roll-up without reservations and Marketplace and no MCA support [6]. No outdated statements found. The video's policy details (evaluation at subscription scope and below, deny cannot be overridden lower down) belong to unit 3 and are not repeated here.
- Boundaries: role assignments, built-in roles and least privilege are unit 2; Azure Policy is unit 3; PowerShell scripting is unit 4; Lighthouse is unit 20. Only introduced here.
- Our recommendations, not from a source: the small-tenant minimum tree, the 40-subscription worked example (illustrative numbers), the five KQL queries (written for this article from the documented tables and the `managementGroupAncestorsChain` property; query 5 adapted from Microsoft's role assignment sample), the common mistakes table.
- Volatile: Service Groups preview status [12], Cost Management scope support for MCA and CSP [6], Resource Graph limits [8]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of KkTS4edTVQM, the title of gyl7JDzNVBY and 13 Microsoft Learn sources opened today. No pre-written source article existed for this course.
- Sources were read from the MicrosoftDocs source files on GitHub (azure-docs, cloud-adoption-framework) to save WebFetch calls; [1] was additionally opened on learn.microsoft.com and its live "last updated" date (July 21, 2025) is used. Other dates come from the source metadata.
- Internal links: course page (3x), units 2, 3, 4, 19 and 20 (slugs from `artikel-slugs.txt`; written in parallel, not yet live); entities azure-subscription, azure-resource-manager, azure-landing-zone, cloud-adoption-framework, azure-resource-graph, microsoft-cost-management, finops, mirko-peters (all in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,554.
- No exam codes, no certification names, no em dashes, no YouTube links.
- Open: the KQL queries were not run against a live tenant in this session.

### Round A: fact check 2026-12-08

- Checked against MicrosoftDocs source files (azure-docs, cloud-adoption-framework) and the Search-AzGraph cmdlet reference source: 10,000 management groups, six levels, 30-minute cache, root group defaults, MCA cost limitation [1]; 980 resource groups [5]; 800 instances per resource type [4]; Local and Decommissioned (30 to 60 days) groups, three to four levels [3]; 1,000 records per page and 55,000 CSV export [8]. All confirmed.
- Service Groups: overview (ms.date May 19, 2025) still says public preview; web search found no GA announcement. Text now says "as of December 2026".
- Added: `Search-AzGraph` returns 100 rows unless `-First` is set (new source [14]); FAQ answer adjusted.
- Open: KQL queries still not run against a live tenant.
- Word count (`wc -w`, H1 to end of conclusion): 4,573. No exam codes, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer before the first H2; meta title 51 and description 150 characters; course page linked twice, next unit (2) correct.
- Removed the unsupported claim that "almost nobody"/"most tenants" change the hierarchy settings. H2 renamed to "Designing the management group tree" for the keyword.
- Consistency with unit 3: noted that the landing zone overview calls "Landing zones" "Workload landing zones"; the worked example now also creates Decommissioned (it moves subscriptions there). Unit 3 continues this example.
- Overlap with unit 2: custom role scope limits now only referenced (detail lives in unit 2).
- Word count (`wc -w`, H1 to end of conclusion): 4,571. Open: KQL queries not run against a live tenant.
