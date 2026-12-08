# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure RBAC Explained: Roles, Scopes and Assignments (51 characters) |
| Meta description | How Azure RBAC decides who can do what: security principals, built-in and custom roles, scopes, inheritance, deny assignments, limits and least privilege. (154 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-rbac-explained/` |
| Main keyword | Azure RBAC |
| Search intent | Informational with a how-to follow-up: "How does Azure role-based access control work, which role should I assign at which scope, and how do I keep it under control?" Audience: Azure administrators and cloud engineers who grant access to subscriptions and resources |
| Secondary keywords | Azure role assignment, Azure built-in roles, Owner vs Contributor, User Access Administrator, Role Based Access Control Administrator, Azure custom roles, Azure RBAC scope, Azure roles vs Entra roles, deny assignments, Azure RBAC limits |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,479 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure RBAC explained roles scopes role assignments" and related phrasing. Page one is almost entirely Microsoft: the Azure RBAC overview, "Steps to assign an Azure role", Microsoft Learn training modules on RBAC, the Cloud Adoption Framework page on Azure role-based access control, and the Azure China copy of the overview.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn "What is Azure RBAC?" | the three parts of an assignment, additive and transitive rules, evaluation logic | no advice on which role to pick, no limits, no delegation |
| Microsoft Learn "Steps to assign an Azure role" | job function vs privileged roles, the five-step flow | process only, no traps |
| Microsoft Learn training modules | beginner explanations with exercises | written for learners, not for running a real tenant |
| Cloud Adoption Framework RBAC page | enterprise role model | abstract, few concrete admin paths |

**Gaps this article fills:** The top results explain the model but not the decisions an administrator faces every week: which of the five privileged roles to avoid, where the control plane ends and the data plane starts (including one well-known exception), how to delegate role assignment safely with conditions, when a custom role is worth its upkeep, why you cannot write your own deny rule, and which limits are fixed. This article covers those with portal paths, PowerShell, a worked example and a troubleshooting checklist. The management group hierarchy (unit 1) and Azure Policy (unit 3) are only referenced.

---

# Azure RBAC Explained: Roles, Scopes and Role Assignments in Practice

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Azure RBAC (role-based access control) is the authorization system of Azure Resource Manager. It decides what a signed-in identity may do with Azure resources [1]. Every permission comes from a **role assignment** with three parts: a security principal (who), a role definition (what) and a scope (where) [1]. Assignments flow down from management groups to subscriptions, resource groups and resources, and they add up. Nothing is allowed until someone creates an assignment, and access ends when the assignment is removed [1].

> **Key takeaways**
> - Azure RBAC is free and included in every subscription [1].
> - Effective access is the **sum** of all assignments, including those inherited from higher scopes and from nested groups [1].
> - Owner, Contributor, User Access Administrator, Role Based Access Control Administrator and Reservations Administrator are **privileged administrator roles**. Use job function roles wherever possible [2][5].
> - Managing a resource (control plane) and reading its data (data plane) are separate permissions, with exceptions such as storage account keys [6][7].
> - Azure roles and Microsoft Entra roles are separate systems. A Global Administrator has no Azure access until they elevate [8][9].
> - Fixed limits as of December 2026: 5,000 role assignments per subscription, 500 per management group, 5,000 custom roles per tenant [13][10].

> **About this unit:** This is unit 2 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit explains roles, scopes and assignments. It builds on [unit 1 on management groups and subscriptions](https://www.m365.fm/learn/course/azure-administration-professional/azure-management-groups-subscriptions/), and the next unit compares [Azure Policy and RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/).

## A key card, not a light switch

The video in this unit, "Azure RBAC Explained: The Ultimate Guide for Beginners", opens with a good picture. A light switch turns a whole room on or off. A key card opens specific doors for a specific person. Many of us learned permissions the light-switch way, which is why access in real subscriptions is often wider than anyone planned.

Microsoft describes Azure RBAC as "an authorization system built on Azure Resource Manager that provides fine-grained access management to Azure resources" [1]. Authentication (signing in with Microsoft Entra ID) proves who you are. Authorization decides what you may do afterward. RBAC answers three questions for every request: who is asking, what do they want to do, and on which resources [1].

Typical uses from Microsoft's own list [1]:

- One user manages virtual machines in a subscription, another manages virtual networks.
- A database team manages SQL databases in a subscription, and nothing else.
- An application gets access to all resources in one resource group.

You manage RBAC on the **Access control (IAM)** page, which appears at every level of the hierarchy: management groups, subscriptions, resource groups and individual resources [3].

## The three parts of every role assignment

"A role assignment consists of three elements: security principal, role definition, and scope" [1]. If one part is wrong, the assignment does the wrong thing.

| Part | Question | Options | Example |
|---|---|---|---|
| Security principal | Who gets access? | User, group, service principal, managed identity [1] | The group "Finance-App-Operators" |
| Role definition | What may they do? | Built-in role or custom role | Virtual Machine Contributor |
| Scope | Where does it apply? | Management group, subscription, resource group, resource [1][4] | Resource group `rg-finance-prod` |

### Security principals

- **Users** and **groups** come from Microsoft Entra ID.
- A **service principal** is the identity of an application, so software can sign in and work without a person present.
- A **managed identity** is an identity that Azure creates and manages for a resource. Azure holds the credentials, so no secret ends up in a configuration file. You can assign roles to system-assigned and user-assigned managed identities from the same **Add role assignment** page [3].

The [managed identity](https://www.m365.fm/entity/managed-identity/) and [service principal](https://www.m365.fm/entity/service-principal/) entries in the m365.fm glossary explain the difference in more detail.

### Role definitions

"A role definition is a collection of permissions" [1]. Technically it is a JSON document with four permission lists [7]:

| Property | Meaning |
|---|---|
| `Actions` | Control plane actions the role allows, such as creating a storage account |
| `NotActions` | Control plane actions subtracted from `Actions` |
| `DataActions` | Data plane actions, such as reading blobs inside a storage account |
| `NotDataActions` | Data plane actions subtracted from `DataActions` |

Effective permissions are calculated as `Actions - NotActions` and `DataActions - NotDataActions` [1]. A `NotActions` entry is not a deny. It only removes something from that one role. If another assignment grants the same action, the user still has it.

### Scope

"Scope is the set of resources that the access applies to" [1]. In scripts and templates it is a resource ID string [4]:

| Scope | Format |
|---|---|
| Management group | `/providers/Microsoft.Management/managementGroups/{groupId}` |
| Subscription | `/subscriptions/{subscriptionId}` |
| Resource group | `/subscriptions/{subscriptionId}/resourceGroups/{resourceGroupName}` |
| Resource | `/subscriptions/{subscriptionId}/resourceGroups/{rg}/providers/{provider}/{type}/{name}` |

In the portal, the scope is simply the place where you open **Access control (IAM)**. The scope decides how large the damage can be if the principal is ever compromised. Microsoft puts it this way: "By limiting the scope, you limit what resources are at risk" [4].

## How Azure decides: inheritance, sums and groups

Three rules explain almost every "why can this person do that?" question.

**1. Inheritance runs down, never up.** "Lower levels inherit role permissions from higher levels" [4]. Reader at a management group means Reader on every resource in every subscription below it. An assignment on one resource group never grants anything on the subscription above it.

**2. Assignments add up.** "Azure RBAC is an additive model, so your effective permissions are the sum of your role assignments" [1]. Microsoft's example: Contributor at subscription scope plus Reader on a resource group is effectively Contributor on that resource group; "the Reader role assignment has no impact" [1]. Adding a small role never takes away a large one.

**3. Group assignments are transitive.** If a user is in group A, and group A is a member of group B, which has a role assignment, the user gets that role [1]. Nested groups can carry access much further than people expect.

### The evaluation order

When a request reaches Azure Resource Manager, this is the order Microsoft documents [1]:

1. The user or service principal gets a token. It includes group memberships, transitive ones too.
2. The request reaches Azure Resource Manager with the token.
3. Resource Manager collects all role assignments and **deny assignments** that apply to the resource.
4. If a deny assignment applies, access is blocked.
5. Otherwise, Resource Manager checks whether any of the user's roles at this scope include the requested action.
6. If the matching role assignment has a **condition**, the condition is evaluated. Access is allowed only if it is met.

Two consequences follow. First, deny beats allow, but you rarely create the deny yourself (see below). Second, changes are not instant: role assignment changes can take up to 10 minutes to take effect, and signing out and in again forces a refresh in the portal, PowerShell or CLI [14].

## The roles you will actually use

The built-in roles page lists roughly 500 roles as of December 2026, grouped by service [6]. The video says "more than 100", which is true but understates the current list. You do not need most of them. Microsoft splits roles into two groups on the **Add role assignment** page [2][3]:

- **Job function roles**: roles for general management or for a specific service.
- **Privileged administrator roles**: roles that can manage everything or assign access.

### The privileged administrator roles

| Role | Can manage resources | Can assign roles | Notes [2][6] |
|---|---|---|---|
| Owner | Yes, all | Yes | Full control including access |
| Contributor | Yes, all | No | Also cannot share image galleries |
| User Access Administrator | No | Yes | Can assign itself or others Owner |
| Role Based Access Control Administrator | No | Yes | Like User Access Administrator, but cannot manage access through other ways such as Azure Policy; supports delegation conditions |
| Reservations Administrator | Reservations only | For reservations | Tenant-wide reservations management |

The important column is "Can assign roles". Anyone who can assign roles can make themselves Owner. That is why Microsoft treats User Access Administrator and Role Based Access Control Administrator as privileged even though they cannot touch resources directly [2].

### Job function roles worth knowing

| Role | What it allows [6] |
|---|---|
| Reader | View all resources, no changes |
| Virtual Machine Contributor | Create and manage VMs and disks; no management access to the connected virtual network or storage account, no role assignment |
| Virtual Machine Administrator Login / User Login | View VMs in the portal and sign in as administrator or as a regular user |
| Network Contributor | Manage networks, but not deploy or manage VMs |
| Storage Blob Data Reader | Read and list containers and blobs |
| Cost Management Reader | View cost data and configuration such as budgets and exports |
| Security Reader | View Microsoft Defender for Cloud recommendations, alerts and policies |

A useful habit from the video: search the built-in roles page by service ("blob", "virtual machine", "key vault") instead of scrolling the list. In the portal, the role picker also offers **Copilot can help pick role**, where you describe the task and get role suggestions [3]. Treat those suggestions like any other: check the role's permissions under **View** before you assign it.

### Control plane versus data plane

Managing a resource and reading its data are different permissions. "Control plane access is not inherited to your data plane", and a Reader on a subscription "can view the storage account, but by default they can't view the underlying data" [7]. That is why storage, Key Vault and other services have separate data roles such as Storage Blob Data Reader.

**One correction to the video.** The video says a Storage Account Contributor can create and configure an account "but can't read a single file in it". The built-in roles page says this role "provides access to the account key, which can be used to access data via Shared Key authorization" [6]. Microsoft's own wording is careful too: the separation holds when the authentication method is Microsoft Entra ID "and not Access Key" [7]. In practice, Storage Account Contributor (and Contributor or Owner) can read data unless Shared Key access is disabled on the storage account. Plan your storage roles with that in mind.

## Azure roles are not Microsoft Entra roles

The word "role" appears in two separate systems [8]:

| | Azure roles | Microsoft Entra roles |
|---|---|---|
| Control access to | Azure resources: VMs, storage, networks, databases | Directory resources: users, groups, domains, licenses |
| Assigned at | Management group, subscription, resource group, resource | Tenant, administrative unit or a single object such as an app |
| Managed in | **Access control (IAM)** on the scope | **Roles and administrators** in Microsoft Entra ID |
| Examples | Owner, Contributor, Reader | Global Administrator, User Administrator |

"Microsoft Entra role assignments do not grant access to Azure resources, and Azure role assignments do not grant access to Microsoft Entra ID" [9]. A Global Administrator who opens a subscription and sees "no access" is seeing the system work as designed. The way in is the **Access management for Azure resources** toggle, which assigns User Access Administrator at root scope until it is turned off again [9]. Unit 1 shows the steps; use the toggle for a specific task and switch it off afterward.

### Classic administrators are gone

Before Azure RBAC, Azure had three classic roles: Account Administrator, Service Administrator and Co-Administrator. Microsoft retired them on August 31, 2024. Starting December 2025, Azure automatically gave remaining Co-Administrators and Service Administrators in the public cloud the Owner role at subscription scope, and "as of May 2026, classic administrator roles are fully retired" [8]. Two follow-ups for your tenant:

- Look for Owner assignments that appeared through that automatic conversion and check whether they are still needed.
- Update runbooks that still mention co-administrators.

## Assigning a role step by step

The portal flow has seven steps [3]:

1. **Pick the scope.** Search for **Management groups**, **Subscriptions**, **Resource groups** or the resource, and open it.
2. **Open IAM.** Select **Access control (IAM)** > **Role assignments** > **Add** > **Add role assignment**. If **Add role assignment** is disabled, you lack permission to assign roles.
3. **Select the role.** Choose the **Job function roles** or **Privileged administrator roles** tab, search, and check the permissions under **View**.
4. **Select members.** Choose **User, group, or service principal** or **Managed identity**, then **Select members**. Add a description; it helps later reviews.
5. **Add a condition (optional).** For Owner, Role Based Access Control Administrator and User Access Administrator you can limit which roles and principals the person may assign. For storage data roles you can add attribute conditions.
6. **Select the assignment type.** With Microsoft Entra ID P2 or Microsoft Entra ID Governance, you can choose **Eligible** (just-in-time, activated through PIM) or **Active**, and **Permanent** or **Time bound**.
7. **Review + assign.**

### The same in PowerShell, with a role ID

Microsoft recommends assigning roles by their unique ID in scripts, because role names can change, for example when a preview role is released and loses "(Preview)" from its name [5]. The role ID never changes. Reader's ID, for example, is `acdd72a7-3385-48ef-bd42-f606fba81ae7` [6].

```powershell
New-AzRoleAssignment -ObjectId <groupObjectId> `
  -RoleDefinitionId acdd72a7-3385-48ef-bd42-f606fba81ae7 `
  -ResourceGroupName rg-finance-prod
```

`New-AzRoleAssignment` accepts `-RoleDefinitionName` or `-RoleDefinitionId`, and the scope as `-ResourceGroupName`, `-Scope` or resource parameters [17]. [Unit 4 on Azure PowerShell](https://www.m365.fm/learn/course/azure-administration-professional/azure-powershell-for-admins/) covers scripting, and [unit 5 on Bicep and ARM templates](https://www.m365.fm/learn/course/azure-administration-professional/azure-bicep-arm-templates/) shows role assignments as code. In templates a role assignment is an extension resource of the scope it applies to [4].

## Least privilege that survives daily work

Microsoft's best practices read like a checklist [5]:

- **Grant only the access users need.** "Avoid assigning broader roles at broader scopes even if it initially seems more convenient to do so."
- **Limit subscription owners.** "You should have a maximum of 3 subscription owners." Microsoft Defender for Cloud can monitor this.
- **Limit privileged administrator assignments.** Remove unnecessary ones, use a job function role where one fits, and if you must assign a privileged role, use a resource group or resource scope instead of a management group or subscription.
- **Use Privileged Identity Management** for just-in-time, time-bound access with reports and alerts.
- **Assign roles to groups, not users.** This keeps assignments manageable and helps you stay below the subscription limit.
- **Use role IDs in automation**, and **avoid wildcards in custom roles** (see below).

The video adds a practical point: someone who needs access for a two-week migration should hold the role for two weeks, not forever. With Microsoft Entra ID P2 or Microsoft Entra ID Governance, a **Time bound** assignment does that automatically [3]. Without those licenses, put an end date in the assignment description and review it.

### Delegate role assignment without handing out Owner

Teams often need to assign a few roles themselves, for example the Virtual Machine User Login role after creating a VM, or AcrPull for a managed identity [15]. Giving them Owner or User Access Administrator lets them assign **any** role to **anyone**, including themselves, and create more owners [15].

The safer pattern: assign **Role Based Access Control Administrator** with a **condition** that limits which roles they may assign and to which principals. In the portal you choose **Allow user to only assign selected roles to selected principals (fewer privileges)** on the **Conditions** tab [3][15]. Microsoft's best practices recommend exactly this when you assign a role that can create role assignments [5].

## Custom roles: when built-in roles do not fit

Built-in roles are maintained by Microsoft. When a service gets new operations, Microsoft updates the roles. A custom role is your own list of allowed operations, and your team maintains it from then on [10].

**When a custom role makes sense:** a recurring job needs a clear set of permissions that no built-in role matches, and assigning two or three built-in roles would grant much more than needed.

**How to create one in the portal** [11]:

1. Open a subscription or resource group, then **Access control (IAM)** > **Add** > **Add custom role**.
2. Choose how to start: **Clone a role**, **Start from scratch** or **Start from JSON**. Cloning the closest built-in role is the easiest way.
3. Add or remove permissions, set the **Assignable scopes**, review the JSON, and create.
4. Test the role with a real task before you hand it out.

A minimal example, a role that can only restart and read VMs in one subscription:

```json
{
  "Name": "VM Restart Operator",
  "IsCustom": true,
  "Description": "Read and restart virtual machines.",
  "Actions": [
    "Microsoft.Compute/virtualMachines/read",
    "Microsoft.Compute/virtualMachines/restart/action"
  ],
  "NotActions": [],
  "DataActions": [],
  "NotDataActions": [],
  "AssignableScopes": [ "/subscriptions/00000000-0000-0000-0000-000000000000" ]
}
```

**Rules and limits** as of December 2026 [10]:

- Up to 5,000 custom roles per tenant.
- `AssignableScopes` cannot be the root scope (`/`) and cannot contain wildcards.
- Only one management group can be listed in `AssignableScopes`.
- Custom roles with `DataActions` cannot be assigned at management group scope. You can still list one management group as assignable scope and assign the role to subscriptions inside it.
- Only one wildcard per action string.

**Avoid wildcards in actions.** Microsoft recommends naming actions explicitly, because a wildcard such as `Microsoft.Compute/*` also grants every action Microsoft adds later, access nobody chose or reviewed [5][10].

Custom roles defined at a management group can also block subscription moves, as unit 1 explains.

## Deny assignments: why you cannot write a "deny" rule

A deny assignment blocks actions even when a role assignment grants them, and it can exclude principals and stop inheritance [12]. It sounds like the obvious fix for "everyone except X". But "you can't directly create your own deny assignments. Deny assignments are created and managed by Azure" [12].

Where you meet them in practice:

- **Deployment stacks** with deny settings create a deny assignment that protects the stack's resources from changes or deletion [12].
- Some Microsoft services create them to protect managed resources.

Microsoft notes that **customer-managed deny assignments are in private preview**, and that APIs appearing in reference documentation do not mean the feature is generally available [12]. The video's statement that you cannot create your own deny assignments is therefore still correct for production use, as of December 2026.

To take access away, remove the role assignment that grants it. To stop something from being created at all, use Azure Policy, which is the subject of [unit 3](https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/).

## Azure RBAC limits and troubleshooting

### Fixed limits (as of December 2026)

| Limit | Value | Can it be raised? |
|---|---|---|
| Role assignments per subscription (subscription, resource group and resource scopes) | 5,000 | No [13] |
| Role assignments per management group | 500 | No [13] |
| Custom roles per tenant | 5,000 | No [13][10] |

Eligible role assignments and assignments scheduled in the future do not count toward the subscription limit [13]. The usual cause of hitting the limit is many direct user assignments. Microsoft's fix is to replace them with group assignments and remove redundant ones; its troubleshooting page includes Resource Graph queries to find assignments with the same role and scope for different principals [13].

### A troubleshooting checklist

When someone "has access they should not have" or "is missing access":

1. **Check access.** On the resource, open **Access control (IAM)** > **Check access**. It lists assignments at this scope and inherited from above; assignments at child scopes are not shown [16].
2. **Look up the tree.** Most surprise access comes from an inherited assignment at a subscription or management group.
3. **Check nested groups.** Transitive group membership counts [1].
4. **Check the plane.** Is the action a control plane or a data plane action? A management role does not imply a data role, and vice versa [7].
5. **Check for deny assignments** under **Access control (IAM)** > **Deny assignments** [12].
6. **Wait and refresh.** Allow up to 10 minutes, then sign out and in again [14]. For a new group, wait a few minutes before assigning roles to it [14].
7. **Entra or Azure?** If the task concerns users, groups or licenses, the person needs a Microsoft Entra role, not an Azure role [8].

## Worked example: access for a finance application team

**Situation.** The finance application runs in the subscription `sub-finance-prod` with three resource groups: `rg-finance-app`, `rg-finance-data` and `rg-finance-network`. Today, five developers have Owner on the subscription because "they needed to assign a role once". An auditor flagged it.

**Target design:**

| Group | Role | Scope | Why |
|---|---|---|---|
| Finance-App-Operators | Contributor | `rg-finance-app` | Deploy and run the app |
| Finance-App-Operators | Virtual Machine User Login | `rg-finance-app` | Sign in to app VMs without admin rights |
| Finance-App-Operators | Role Based Access Control Administrator, with condition: may assign only Virtual Machine User Login and AcrPull | `rg-finance-app` | Self-service for routine assignments [15] |
| Finance-Data-Readers | Storage Blob Data Reader | storage account in `rg-finance-data` | Read report files only |
| Network-Team | Network Contributor | `rg-finance-network` | Manage VNets and NSGs |
| Finance-Auditors | Reader | `sub-finance-prod` | Review configuration |
| Platform-Admins (eligible, via PIM) | Owner | `sub-finance-prod` | Emergencies only, time-limited |

**Steps.**

1. The platform team exports current assignments with Resource Graph (the `authorizationresources` query from unit 1) and with **Check access** [16].
2. Groups are created in Microsoft Entra ID; the team waits a few minutes before assigning roles to them [14].
3. The new assignments are made with role IDs in a script, so they can be repeated in the test subscription [5][17].
4. Shared Key access on the finance storage account is reviewed. The data readers get a data role, but anyone with Contributor or Owner at subscription scope could still read the account keys [6].
5. The five Owner assignments are removed. Permanent Owners on the subscription: none. Eligible Owners: two platform admins, which stays within Microsoft's recommended maximum of three owners [5].

After the change, every assignment can be explained in one sentence, which is the video's closing test: could you explain why each assignment exists?

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Owner as the default role | Every owner can create more owners | Contributor or a job function role; Owner only through PIM [5] |
| Assigning roles to individual users | Hundreds of assignments, no overview, limit risk | Groups [5][13] |
| Broad assignments at subscription or management group | Inherited access nobody remembers | Narrowest scope that does the job [4][5] |
| Expecting Global Administrator to unlock Azure | "No access" on subscriptions | Elevate deliberately, then switch off [9] |
| Trying to fix access with a smaller role | Additive model ignores it | Remove the broader assignment [1] |
| Role names in scripts | Scripts break when a role is renamed | Role IDs [5] |
| Wildcards in custom roles | Future permissions granted silently | Explicit actions [10] |
| Assuming storage management roles never see data | Account keys expose data | Disable Shared Key where possible; use data roles [6][7] |

## FAQ

### What is the difference between Owner and Contributor in Azure?

Both can manage all resources at their scope. Owner can also assign roles to others, including new Owners; Contributor cannot. Contributor also cannot share image galleries [2][6].

### Is Azure RBAC free?

Yes. Microsoft states that using Azure RBAC is free and included in your Azure subscription [1]. Eligible and time-bound assignments through Privileged Identity Management need Microsoft Entra ID P2 or Microsoft Entra ID Governance [3].

### How many role assignments can an Azure subscription have?

5,000, counting assignments at the subscription, resource group and resource scopes. Management groups have their own limit of 500. Both limits are fixed and cannot be increased, as of December 2026 [13].

### Can I create a deny assignment in Azure?

Not directly in production. Deny assignments are created and managed by Azure, for example by deployment stacks with deny settings. Customer-managed deny assignments are in private preview [12].

### What is the difference between Azure roles and Microsoft Entra roles?

Azure roles control Azure resources at management group, subscription, resource group or resource scope. Microsoft Entra roles control directory objects such as users, groups and licenses at tenant, administrative unit or object scope [8].

### How long does an Azure role assignment take to work?

Up to 10 minutes. Signing out and back in forces a refresh in the portal, Azure PowerShell and Azure CLI [14].

### Should I use User Access Administrator or Role Based Access Control Administrator?

For delegation, Role Based Access Control Administrator with a condition is usually the better choice. Both can assign roles, including Owner, but RBAC Administrator cannot manage access through other ways such as Azure Policy, and with a condition you can limit which roles and principals the delegate may use [2][15].

## Conclusion and next steps

Azure RBAC is simple at its core: one principal, one role, one scope per assignment, and effective access is the sum of everything that applies, inherited and nested. The hard part is discipline: pick the smallest role at the lowest scope for a group, keep privileged roles rare and time-limited, remember that management and data access are different, and treat custom roles as code you maintain.

Start this week:

1. Count role assignments per subscription and list all Owners. Aim for three or fewer per subscription.
2. Replace direct user assignments with group assignments.
3. Review privileged administrator roles and move them to narrower scopes or to PIM.
4. Replace Owner-for-delegation with Role Based Access Control Administrator plus a condition.
5. Check storage accounts where management roles could read data through account keys.

Next, continue with [unit 3 on Azure Policy vs RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/): RBAC decides who may act, Policy decides what may exist. Delegated access across tenants follows in [unit 20 on Azure Migrate and Lighthouse](https://www.m365.fm/learn/course/azure-administration-professional/azure-migrate-lighthouse/). Glossary entries on m365.fm: [Azure RBAC](https://www.m365.fm/entity/azure-rbac/), [least privilege](https://www.m365.fm/entity/least-privilege/), [Privileged Identity Management](https://www.m365.fm/entity/privileged-identity-management/), [Microsoft Entra ID](https://www.m365.fm/entity/entra-id/) and [Global Administrator](https://www.m365.fm/entity/global-administrator/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were opened through their published source files in the MicrosoftDocs azure-docs repository on GitHub; [2] was also opened on learn.microsoft.com. "Last updated" dates as shown on the page or in its source metadata.

1. What is Azure role-based access control (Azure RBAC)? (last updated March 12, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/overview (S)
2. Steps to assign an Azure role (last updated October 15, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments-steps (S)
3. Assign Azure roles using the Azure portal (last updated March 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments-portal (S)
4. Understand scope for Azure RBAC (last updated March 30, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/scope-overview (S)
5. Best practices for Azure RBAC (last updated March 30, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/best-practices (S)
6. Azure built-in roles (last updated September 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/built-in-roles (S)
7. Understand Azure role definitions (last updated March 30, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/role-definitions (S)
8. Azure roles, Microsoft Entra roles, and classic subscription administrator roles (last updated May 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/rbac-and-directory-admin-roles (S)
9. Elevate access to manage all Azure subscriptions and management groups (last updated March 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/elevate-access-global-admin (S)
10. Azure custom roles (last updated October 23, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles (S)
11. Create or update Azure custom roles using the Azure portal (last updated May 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/custom-roles-portal (S)
12. List Azure deny assignments (last updated October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/deny-assignments (S)
13. Troubleshoot Azure RBAC limits (last updated October 15, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/troubleshoot-limits (S)
14. Troubleshoot Azure RBAC (last updated October 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/troubleshooting (S)
15. Delegate Azure access management to others (last updated March 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/delegate-role-assignments-overview (S)
16. Quickstart: Check access for a user to a single Azure resource (last updated December 12, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/check-access (S)
17. Assign Azure roles using Azure PowerShell (last updated March 30, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/role-based-access-control/role-assignments-powershell (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn training modules "Secure your Azure resources with Azure RBAC" and "Describe Azure identity, access, and security", Cloud Adoption Framework "Azure role-based access control", Azure China copy of the RBAC overview.

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 2 "Azure RBAC". Video: Y1dsVgHJhtE "Azure RBAC Explained: The Ultimate Guide for Beginners" (14:46; German transcript read in full; no English summary in `video_seo/en.json.gz`).
- Video claims checked: RBAC free [1]; three parts, four scopes, additive and transitive rules [1][4]; privileged roles [2]; max three owners [5]; role IDs instead of names [5]; 5,000 custom roles and no DataActions custom roles at management group scope [10]; 5,000 assignments per subscription and 500 per management group, fixed [13]; classic administrators retired [8]; PIM needs a paid Entra license [3]; no customer-created deny assignments [12].
- Flagged in the text: "more than 100 built-in roles" is outdated (roughly 500 rows on the built-in roles page [6], counted from the source table); "Storage Account Contributor can't read a single file" is not accurate because the role can read account keys [6][7].
- Boundaries: hierarchy, root group and elevation details are in unit 1 (only linked); Azure Policy is unit 3; scripting is unit 4; templates unit 5; Lighthouse unit 20.
- Our recommendations, not from a source: the finance worked example (illustrative), the custom role JSON example (built from documented action names), the troubleshooting checklist order, the common mistakes table.
- Volatile: customer-managed deny assignments (private preview) [12], number of built-in roles [6], Copilot role picker in the portal [3], classic administrator conversion [8]. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of Y1dsVgHJhtE and 17 Microsoft Learn sources opened today. No pre-written source article existed for this course.
- Sources were read from the MicrosoftDocs azure-docs source files on GitHub to save WebFetch calls; [2] was additionally opened on learn.microsoft.com (live "last updated" October 15, 2025; it confirms the 5,000 and 500 assignment limits). Other dates come from the source metadata.
- Internal links: course page (3x), units 1 (previous), 3 (next, twice), 4, 5 and 20 (slugs from `artikel-slugs.txt`; written in parallel, not yet live); entities managed-identity, service-principal, azure-rbac, least-privilege, privileged-identity-management, entra-id, global-administrator, mirko-peters (all in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,484.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Checked against MicrosoftDocs azure-docs source files: customer-managed deny assignments still "private preview" (deny-assignments, ms.date October 6, 2026) [12]; built-in roles page lists 505 unique role IDs, so "roughly 500" stands [6]; classic administrator timeline (August 31, 2024, December 2025 conversion, fully retired May 2026) [8]; 5,000 custom roles, one management group in AssignableScopes, DataActions rule, one wildcard per action [10]; 5,000 and 500 assignment limits fixed [13]. Privileged role list and Contributor description match [6].
- No corrections needed. Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,484. No exam codes, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered before the first H2; meta title 51 and description 154 characters; course page twice; previous (unit 1) and next (unit 3) links correct.
- Expert fix: removed "cannot manage Azure Blueprints assignments" from the Owner vs Contributor comparison (table and FAQ). Blueprints (Preview) is in a phased retirement since July 31, 2026 and retires January 31, 2027 (Blueprints overview source, ms.date October 30, 2026), so it is no longer a useful difference to teach.
- Worked example: "Microsoft's limit of three owners" corrected to "recommended maximum"; it is a best practice, not a limit [5].
- H2 renamed "Azure RBAC limits and troubleshooting" for the keyword. No overlap issues with units 1 and 3 (elevation steps only referenced).
- Word count (`wc -w`, H1 to end of conclusion): 4,479.
