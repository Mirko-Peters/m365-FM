# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Lighthouse Multi-Tenant Architecture: Design Guide (56 characters) |
| Meta description | When to run several Entra tenants, how Azure Lighthouse, B2B and Tenant Governance divide the work, and how identities and policies span tenants. (145 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-lighthouse-multi-tenant/` |
| Main keyword | Azure Lighthouse multi-tenant architecture |
| Search intent | Design and decision: "We have (or need) several Microsoft Entra tenants. How do we manage Azure across them, where does Lighthouse fit, and how do we keep identities and governance consistent?" Audience: cloud architects in enterprises after mergers, regulated groups, managed service providers and ISVs |
| Secondary keywords | multiple Microsoft Entra tenants, Azure landing zones multiple tenants, cross-tenant management Azure, Lighthouse vs B2B, Lighthouse vs Tenant Governance, cross-tenant synchronization, multitenant organization, Entra Cloud Sync multi-forest, Lighthouse Azure Policy at scale, managed service provider Azure architecture |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,565 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure Lighthouse multi-tenant architecture" and "Azure landing zones multiple tenants". Page one is almost entirely Microsoft Learn: "Azure Lighthouse architecture", "Azure Lighthouse in enterprise scenarios", "Cross-tenant management experiences", "Tenants, users, and roles", the Cloud Adoption Framework page "Azure Lighthouse usage in Azure landing zones multitenant scenarios", plus an older Tech Community post "Manage multiple Azure tenancies with Azure Lighthouse" and an Azure blog post from the managed service provider perspective.

| Page | Strengths | Gaps |
|---|---|---|
| Lighthouse architecture and enterprise pages | mechanics of delegation, one-direction access, enterprise onboarding | no tenant strategy, no identity sync, no comparison with other cross-tenant tools |
| CAF multi-tenant landing zone pages | strong "single tenant first" guidance, scenarios, automation approaches | spread over five pages, Lighthouse only as a side note |
| Tech Community and Azure blog posts | MSP view | from 2019 and 2020, before PIM eligibility, Tenant Governance and cross-tenant sync |

**Gaps this article fills:** No single page answers the architect's question in order: do we need more than one tenant, which access model fits which job (Lighthouse, B2B, Tenant Governance, multitenant app registrations), how identities flow from Active Directory into each tenant and between tenants, and how governance and platform automation reach every tenant. This article does that with two reference architectures and a decision table. Lighthouse onboarding steps and its security gaps are covered in the admin course and Cloud Sync setup in the identity course; both are linked, not repeated.

---

# Azure Lighthouse Multi-Tenant Architecture: When to Split Tenants and How to Run Them as One

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Azure Lighthouse lets one managing tenant operate Azure subscriptions and resource groups in other Microsoft Entra tenants through delegated, audited access, without guest accounts for administrators [1][2][14]. It is one piece of a multi-tenant architecture, not all of it. Start with one tenant: Microsoft says multiple tenants "are not the recommended approach for most customers" [10]. When you need several (mergers, regulation, national clouds, ISVs), deploy a landing zone into each tenant, because management groups and Azure Policy work inside one tenant only [10][12]. Then use Lighthouse for operations [3], cross-tenant synchronization for user accounts in other tenants [15], and a pipeline identity per tenant to deploy the platform [13].

> **Key takeaways**
> - Every extra tenant adds identities, policies, licenses and attack surface. Only split when the corporate tenant can't meet a requirement [10][12].
> - Lighthouse projects customer subscriptions and resource groups into a managing tenant. It is free, one-directional and limited to the Azure Resource Manager control plane [1][2][4].
> - Lighthouse can't grant Owner, User Access Administrator (except to assign roles to managed identities) or roles with data actions. That rules it out for full landing zone deployment, but not for daily operations [5][13].
> - Users move between tenants through cross-tenant synchronization: a push from the source tenant that creates B2B users in the target, on a 40-minute cycle [15].
> - Entra Cloud Sync brings disconnected Active Directory forests into one tenant; it does not spread one forest across tenants [17].
> - Customer Conditional Access does not apply to Lighthouse users. Enforce MFA and eligible (just-in-time) roles in the managing tenant [6][7].

> **About this unit:** This is unit 4 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. Unit 3 built [Azure governance automation](https://www.m365.fm/learn/course/azure-architecture-professional/azure-governance-automation/) inside one tenant. This unit takes that platform across tenant boundaries. Unit 5 then turns to money with [FinOps and Azure Cost Management](https://www.m365.fm/learn/course/azure-architecture-professional/finops-azure-cost-management/).

## Two meanings of "multi-tenant"

Search for "Azure multi-tenant architecture" and you find two different topics. The Azure Architecture Center series on multitenant solutions is about SaaS: "A multitenant solution is a solution used by multiple customers, or *tenants*" [20]. There, a tenant is your customer, not a Microsoft Entra directory, and Microsoft explicitly says managed service providers managing multiple Entra tenants are out of scope [20].

This unit covers the other meaning: one organization, or one service provider, that operates Azure across several **Microsoft Entra tenants**. An Entra tenant is the identity boundary for Azure. "Each subscription can only rely on a single Microsoft Entra tenant" [10]. The questions are how many of those boundaries you need and how you work across them.

The first video, "Azure Lighthouse Simply Explained", pictures two houses with their own locks and Lighthouse as a signed door that opens in one direction only. The second, "Microsoft Entra Cloud Sync Explained: Setup and Limits", shows how Active Directory identities reach Entra ID, including multiple forests after a merger. The videos explain the tools; this article covers the architecture around them.

## Decision 1: do you really need more than one tenant?

The Cloud Adoption Framework (CAF) is blunt. A single tenant "should be the default starting point for all organizations", usually the corporate tenant that already runs Microsoft 365 [10]. "Only create more Microsoft Entra tenants when there are requirements that can't be met by using the corporate Microsoft Entra tenant" [12].

The reason is cost and complexity. CAF lists what each extra tenant brings [10]:

- multiple identities and credentials for users and administrators, unless B2B is used;
- Azure services that only support identities from their home tenant;
- no central configuration: separate security policies, portals, APIs and joiner, mover and leaver processes;
- billing and licensing duplication, because licenses such as Entra ID P1 or P2 "don't span across Microsoft Entra tenants" [12].

There is also a hidden workload cost. Many Azure services integrate natively with Entra ID only for their home tenant. CAF names Azure Virtual Desktop, Azure Files and Azure SQL and warns that B2B support often arrives "6 months or more" after a service launches, if at all [12]. Teams in a secondary tenant may lose integrations that the corporate tenant takes for granted.

### Legitimate reasons to split

CAF lists the scenarios where multiple tenants are common [11]:

| Scenario | Why a separate tenant | CAF's caveat |
|---|---|---|
| Mergers and acquisitions | The acquired company arrives with its own tenant, Microsoft 365 data and domains | Consolidation is usually preferred; a custom domain can belong to only one tenant at a time |
| Regulatory or national cloud requirements | Azure Government and Azure operated by 21Vianet need their own tenants | Most frameworks can be met in one tenant with PIM and administrative units |
| Business unit autonomy | A unit must be isolated beyond what a single tenant can provide | Often an operating model problem in disguise; fix the RACI first |
| ISV delivering SaaS | Keep the corporate tenant and the SaaS tenant apart | Reduces blast radius between corporate and product operations |
| Tenant-level testing | Test Entra ID and Microsoft 365 settings | Azure itself can usually be tested in the corporate tenant |
| Grassroots or shadow IT tenants | Created without central IT | Find and govern them, don't build on them |

Before you approve a new tenant, check the single-tenant alternatives: administrative units, sandbox subscriptions and PIM [11][12]. If a requirement survives, write it down.

For discovering tenants you already have, the identity course unit on [Microsoft Entra tenant governance](https://www.m365.fm/learn/course/identity-access-professional/microsoft-entra-tenant-governance/) covers related tenant discovery.

## Decision 2: which cross-tenant tool for which job

Once you have several tenants, people ask for "one tool" to connect them. There isn't one. Each tool solves one job.

| Job | Best fit | Direction and scope | Key limit |
|---|---|---|---|
| Operate Azure resources in other tenants from one place | Azure Lighthouse | Managing tenant acts on delegated subscriptions or resource groups; control plane only [1][2][4] | No Owner, no data actions, no custom roles [5] |
| Administer another tenant's directory, security and Azure, with the governed tenant's own policies | Microsoft Entra Tenant Governance (governance relationships) | Governing tenant administers a governed tenant | Newer service; governance relationships generally available since August 2026, several features still in preview [18][19] |
| Give users an account in another tenant to use apps and Microsoft 365 | Cross-tenant synchronization (B2B collaboration users) | Push from source to target tenant [15] | Users and security groups only; not a migration tool [15] |
| Microsoft 365 collaboration across your own tenants (Teams, Viva Engage) | Multitenant organization | Group of up to 100 active tenants [16] | Needs B2B member users, best provisioned with cross-tenant sync [16] |
| Deploy the platform (management groups, policy, RBAC) into many tenants | Multitenant app registration with a service principal per tenant, or fully isolated pipelines | Pipeline signs in to each tenant [13] | Highly privileged identity; monitor it in your SIEM [13] |
| Manage Microsoft 365 for customers as a partner | Microsoft 365 Lighthouse with GDAP | Partner to customer | Different product from Azure Lighthouse [1] |

Two points from this table shape most designs.

**Lighthouse is not a platform deployment tool.** CAF's automation guidance notes that Lighthouse doesn't allow Owner, User Access Administrator or roles with data actions, while "the owner and user access roles are typically required in all Azure landing zone deployment scenarios". That "removes Azure Lighthouse as an option for the entire platform automation deployment aspect of Azure landing zones, but it's still useful in some scenarios" [13]. Use Lighthouse to run things. Use a pipeline identity per tenant to build things.

**Lighthouse and Tenant Governance point in opposite directions.** Lighthouse brings the customer's Azure resources into the managing tenant's view. Tenant Governance gives the governing tenant delegated administration inside the governed tenant [19]. The admin course unit on [Azure Migrate and Lighthouse](https://www.m365.fm/learn/course/azure-administration-professional/azure-migrate-lighthouse/) compares the two in detail, including whose Conditional Access applies. Note that the Entra release notes list governance relationships and related tenants as generally available in August 2026 [18]; the admin unit was written against older Learn pages that still showed preview, so check the current status before you plan.

## How Lighthouse works, in one paragraph

You need just enough mechanics to design with Lighthouse. Onboarding creates two resources in the customer tenant: a **registration definition** with the managing tenant ID and the authorizations, and a **registration assignment** that binds it to a subscription or resource group [2]. Resource Manager checks both on every request from the managing tenant, and all actions land in the customer's activity log [2]. Access "always goes in only one direction, from the managing tenant to the managed tenants" [3]. A customer can delegate the same scope to several providers [2]. Lighthouse is free and nonregional, but it can't cross between a national cloud and the public cloud [1].

Onboarding steps and security gaps are in the admin unit linked above.

## Decision 3: the identity architecture across tenants

Identity is where multi-tenant designs succeed or fail. Three layers have to fit together.

### Layer 1: Active Directory into each tenant

Most enterprises still master users in Active Directory. Microsoft Entra Cloud Sync synchronizes from multiple disconnected forests into a single tenant "without forest consolidation" [17]. That is the classic merger case from the Cloud Sync video: two forests, one target tenant.

The supported topology list for Active Directory to Entra ID shows only single-tenant targets: one forest to one tenant, several forests to one tenant, and Connect Sync plus Cloud Sync side by side during migration [17]. Design implications:

- Each tenant gets its own sync from the forests that belong to it. Don't plan one forest feeding several tenants with Cloud Sync.
- "Users and groups must be uniquely identified across all forests" and "Matching across forests doesn't occur with cloud sync" [17]. Clean up duplicates before the merger sync, not after.
- The source anchor is chosen automatically (`ms-DS-ConsistencyGuid` if present, else `objectGUID`) and can't be changed [17].

Setup, scoping, the comparison with Connect Sync and the 2026 changes are in the identity course unit on [Entra Cloud Sync and Domain Services](https://www.m365.fm/learn/course/identity-access-professional/entra-cloud-sync-domain-services/).

### Layer 2: users between tenants

Once each tenant has its own users, people still need to work across tenants. Cross-tenant synchronization "automates creating, updating, and deleting" B2B collaboration users and groups across tenants of one organization [15]. Its properties drive the design [15]:

- It is a **push** from the source tenant. Scope and attribute mapping are configured in the source; the target only allows inbound sync in its cross-tenant access settings and can stop it at any time.
- Only **internal members** of the source are synced, which prevents loops. Users arrive as external members by default, or as external guests.
- One sync instance exists per source and target pair. You can fan out (one source to many targets) or fan in (many sources to one target), which supports hub, satellite or mesh topologies.
- The sync cycle starts at **40-minute intervals**.
- Users removed from scope are soft deleted in the target. Users restored within 30 days come back.
- It is **not a migration tool**: synced users still authenticate in their source tenant.
- Security groups can be synced (generally available since May 2026 [18]), but no nested groups, and role assignments are not copied [15].

Licensing, as of December 2026: each synced user needs Entra ID P1 in the source tenant; syncing groups needs Entra ID Governance or Entra Suite licenses for each synced user; the target tenant needs no license for the sync itself [15].

On top of that, a **multitenant organization** draws a boundary around your tenants for Teams and Viva Engage collaboration. It allows up to 100 active tenants and needs Entra ID P1, one license per employee per multitenant organization and at least one per tenant [16]. Microsoft says it is "best deployed with the use of a bulk provisioning engine for B2B collaboration users, for example with cross-tenant synchronization" [16].

### Layer 3: administrators and automation

Administrators should not get a synced account in every tenant just to manage Azure. That is Lighthouse's job: authorizations go to Entra security groups in the managing tenant, and membership in those groups controls access everywhere [5][6]. For the platform pipeline, CAF describes two approaches [13]:

| | Approach 1: complete isolation | Approach 2: shared multitenant app registration |
|---|---|---|
| How | Separate repository, pipelines, runners and identities per tenant | One app registration in the managing tenant, a service principal in each managed tenant |
| Typical user | Regulated groups, divisions that may be sold | Managed service providers, "deployment stamps" of near-identical tenants |
| Admin accounts | Separate account per tenant | Admins mainly need the managing tenant |
| Risk | More components to run | One highly privileged identity; monitor it in your SIEM and alert on abnormal activity |

Managed identities don't support cross-tenant access in a generally available way. CAF notes one workaround: a user-assigned managed identity can be trusted by a multitenant app through workload identity federation [13].

## Decision 4: governance in every tenant

Unit 3 built a governance pipeline for one tenant. In a multi-tenant estate, CAF is explicit: "you must deploy Azure landing zones within each of those tenants individually" [12]. You can't assign a policy at a management group in tenant A and have it reach tenant B.

You have three ways to keep the tenants consistent:

1. **One code base, many deployments.** The policy as code repository targets each tenant as a separate environment. Approach 1 or 2 from the table above decides the identities. Enterprise Policy as Code (from unit 3) supports multi-tenant deployment for this reason.
2. **Lighthouse for policy at scale.** The managing tenant can deploy policy definitions and assignments across delegated subscriptions [4]. For DeployIfNotExists and Modify policies, the managing tenant needs an authorization with User Access Administrator plus `delegatedRoleDefinitionIds` that list the roles it may give to the policy's managed identity [9]. Those role assignments and policy assignments must be created through APIs, not the portal, and the managed identity lives in the customer tenant [9].
3. **Automatic Lighthouse onboarding by policy.** A DeployIfNotExists policy at a management group can delegate every subscription in it, so new subscriptions are onboarded automatically [8]. Every subscription then gets the same authorizations, and you still work on subscriptions, not on the management group itself [8]. CAF ties this to its policy-driven governance principle [14].

One gap matters for reporting: through Lighthouse, "viewing compliance details for noncompliant resources in customer tenants is not currently supported" [4]. Plan compliance reporting per tenant, or use Defender for Cloud's cross-tenant regulatory compliance view, which requires the whole subscription to be delegated [4].

## Decision 5: operations and security across tenants

Lighthouse supports a long list of cross-tenant scenarios [4]. The ones that shape a central operations design:

| Area | What works across tenants | Design note |
|---|---|---|
| Azure Monitor | Alerts, activity logs, queries across workspaces in several tenants, diagnostic settings that send logs to the managing tenant, alerts that call automation in the managing tenant | Automation accounts that read customer workspaces must sit in the same tenant as the workspace [4] |
| Microsoft Sentinel | Manage Sentinel in customer tenants, view incidents across workspaces | Keeps data in each tenant, central triage |
| Defender for Cloud | Cross-tenant secure score, regulatory compliance and threat detection | Whole subscriptions only, not resource groups [4] |
| Azure Resource Graph | Results include the tenant ID | One inventory query across customers |
| Azure Backup | VMs, Azure Files, SQL Server and SAP HANA on VMs | Backup vault workloads not fully supported [4] |
| Azure Arc | Onboard and govern servers and Kubernetes in delegated subscriptions | Same policies across hybrid estates |

Unit 11 of this course, [Azure Monitor architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-monitor-architecture/), decides where those workspaces live.

### Security design for the managing tenant

The managing tenant becomes the most valuable target in the estate. Design it that way:

- **Conditional Access lives in the managing tenant.** "Conditional access policies on customer tenants don't apply to users who access the customer's resources through Azure Lighthouse. Only policies set on the managing tenant apply" [6]. Require MFA for every user in the managing tenant and ask customers to do the same [6].
- **Groups, not people.** Authorizations should target Entra security groups (group type Security) or service principals, with least privilege per group, and membership reviews [5][6].
- **Just-in-time for write roles.** Eligible authorizations let users activate a role for 30 minutes to 8 hours, optionally with MFA and up to 10 approvers. They need a license for Privileged Identity Management in the managing tenant, a permanent Reader-style authorization next to each eligible one, and they don't work for service principals [7]. The Lighthouse page names Entra ID Governance [7], CAF names Entra ID P2 [14]; both are right, because PIM works with either Entra ID P2 or Entra ID Governance licenses [21].
- **An exit door.** Include the Managed Services Registration Assignment Delete Role so the provider can remove its own access; otherwise only the customer can [5].
- **Don't rely on locks.** Resource locks don't stop managing tenant users. System-assigned deny assignments, such as those of managed applications, do [4].
- **Data stays out.** Lighthouse covers `management.azure.com` requests only. Key Vault secrets and storage data need a separate, deliberate access path [4].

CAF adds a pattern for enterprises with several tenants: use Lighthouse "in both directions between Microsoft Entra tenants" to remove the need for B2B guest accounts for administrators and workload identities [14].

## Reference architecture 1: an enterprise after two acquisitions

CAF's own example is Contoso with four tenants: the corporate tenant, two acquired tenants (Fabrikam and Tailwind) kept separate because parts of the group might be sold, and a test tenant for Entra ID and Microsoft 365 only [12]. Here is how the decisions above fit together. The design choices are our recommendation based on the cited guidance.

| Layer | Design |
|---|---|
| Tenants | Corporate tenant is home for all new Azure work. Fabrikam and Tailwind keep their tenants and existing subscriptions. Test tenant has no Azure [12] |
| Landing zones | One landing zone per tenant with Azure resources, deployed from one repository with Approach 1 (isolated pipelines), because a sale must be easy [12][13] |
| Operations | Fabrikam and Tailwind delegate their subscriptions to the corporate tenant through Lighthouse, onboarded by policy at their landing zone management group [3][8] |
| Admin access | Corporate security groups with Reader permanent and Contributor eligible; MFA and Conditional Access in the corporate tenant [6][7] |
| Identity | Each forest syncs to its own tenant with Cloud Sync. Cross-tenant sync pushes selected corporate users into Fabrikam and Tailwind and back for shared apps [15][17] |
| Collaboration | Multitenant organization across the three business tenants for Teams [16] |
| Networking | Central Private DNS zones in the corporate tenant; Lighthouse lets policy link private endpoints in the acquired tenants to them [14] |

The networking row comes from a CAF scenario: with Lighthouse, a policy can link private endpoints in spoke tenants to centralized Private DNS zones in the hub tenant [14]. Unit 14 of this course covers [Private Link and private endpoints](https://www.m365.fm/learn/course/azure-architecture-professional/azure-private-link-private-endpoints/) in detail.

If the group later decides to consolidate, remember that cross-tenant sync is not a migration tool [15], and moving subscriptions between tenants is complex. CAF says "it's easier to rebuild the workload in a new Azure subscription in the destination tenant" [12].

## Reference architecture 2: a managed service provider

The video's second user type is the provider that runs Azure for many customers. The pieces:

| Layer | Design |
|---|---|
| Onboarding | ARM templates per customer for tailored access, or private Marketplace offers; a public offer gives every customer the same authorizations [3][6] |
| Authorizations | Groups per job (assessment, VM operations, architects) and one automation service principal, as in Microsoft's example structure [6] |
| Just-in-time | Contributor-level roles eligible, Reader permanent [7] |
| Policy | Baseline initiative assigned across delegated subscriptions from the provider tenant; remediation through User Access Administrator with `delegatedRoleDefinitionIds` [4][9] |
| Monitoring | Customer alerts trigger provider runbooks through webhooks; cross-workspace queries for reporting [4] |
| Offboarding | Delete role included in every delegation [5] |
| Microsoft 365 side | Separate model: Microsoft 365 Lighthouse with GDAP, covered in the [Microsoft 365 Lighthouse unit](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-lighthouse-partner-center/) |

For providers, Approach 2 from CAF fits the platform pipeline: one multitenant app registration and a service principal per customer tenant, with SIEM monitoring on that identity [13].

## Worked example: choosing tools for a retail group

**Situation.** A retail group buys a logistics company. The logistics company has its own tenant with 25 Azure subscriptions, an Active Directory forest and Microsoft 365. The group wants central Azure operations within three months, shared access to a warehouse app, and an option to sell the logistics unit in five years.

**Step 1: tenant decision.** Consolidation would bring the best collaboration, but the sale option and the Microsoft 365 data move argue against it now. The team records the requirement "separable within 90 days" as the reason for a second tenant [11].

**Step 2: governance.** The group's policy repository gets a second environment for the logistics tenant. An isolated pipeline identity with Owner at the logistics root management group deploys the landing zone, because Lighthouse can't grant Owner [13].

**Step 3: operations.** A management group policy onboards all 25 subscriptions to Lighthouse, delegating to three group-owned security groups: Reader for the service desk, eligible Contributor for operations, eligible Monitoring Contributor for the observability team [7][8]. Defender for Cloud cross-tenant views work because whole subscriptions are delegated [4].

**Step 4: identity.** The logistics forest keeps syncing to its own tenant with Cloud Sync [17]. Cross-tenant sync pushes 400 warehouse planners from the group tenant into the logistics tenant as external members, scoped by a security group. Each needs Entra ID P1 in the group tenant, which they already have [15].

**Step 5: security.** Conditional Access in the group tenant now protects access to logistics resources through Lighthouse, so the group adds a policy requiring phishing-resistant MFA for the three security groups [6].

**Result.** Central operations without guest admin accounts, automatic leaver handling, and a clean exit path: remove the delegations, stop the sync. The numbers are illustrative.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| New tenant per project or environment | Duplicate identities, licenses and policies | Subscriptions and management groups in one tenant [12] |
| Expecting Lighthouse to deploy the landing zone | Owner and User Access Administrator can't be delegated; deployment fails | Pipeline identity per tenant [13] |
| Relying on customer Conditional Access for provider staff | Provider sign-ins bypass customer policies | Enforce in the managing tenant [6] |
| Using cross-tenant sync to migrate users | Users still depend on the source tenant | Plan a real tenant migration [15] |
| One Cloud Sync forest feeding several tenants | Not a supported topology | Sync each forest to its own tenant, then cross-tenant sync [17] |
| Expecting compliance details through Lighthouse | Noncompliant resource details aren't shown | Report compliance per tenant [4] |

## Limits and licensing (as of December 2026)

| Item | Detail |
|---|---|
| Azure Lighthouse cost | No extra cost to manage Azure resources [1] |
| Lighthouse scope | Subscriptions and resource groups, not management groups or tenants [14] |
| Lighthouse roles | Built-in only; no Owner; no data actions; User Access Administrator only to assign roles to managed identities [5] |
| Lighthouse clouds | No delegation between national and public clouds [1] |
| Eligible authorizations | Entra ID P2 or Entra ID Governance licenses (PIM) in the managing tenant; 30 minutes to 8 hours; up to 10 approvers; not in national clouds [7] |
| Cross-tenant sync | Entra ID P1 per synced user in the source; Entra ID Governance or Entra Suite per user for group sync; 40-minute cycle [15] |
| Multitenant organization | Up to 100 active tenants; Entra ID P1 [16] |

## FAQ

### When should I use multiple Microsoft Entra tenants for Azure?

Only when the corporate tenant can't meet a requirement, for example a national cloud, a planned divestiture, strict isolation for an ISV or a regulatory mandate that PIM and administrative units can't satisfy [11][12].

### Is Azure Lighthouse only for managed service providers?

No. Microsoft documents enterprise scenarios where one tenant manages the others, for example after acquisitions [3]. CAF even suggests Lighthouse in both directions between an enterprise's tenants [14].

### Can Azure Lighthouse deploy an Azure landing zone in another tenant?

Not completely. Landing zone deployments typically need Owner and User Access Administrator, which Lighthouse doesn't delegate. Use a pipeline identity per tenant for the platform and Lighthouse for operations [13].

### Does Azure Policy work across tenants?

Assignments in one tenant don't reach another. You deploy a landing zone per tenant [12], or deploy policies into delegated subscriptions through Lighthouse [4][9].

### Can Entra Cloud Sync sync one Active Directory forest to several tenants?

The current supported topology list only includes single-tenant targets for Active Directory to Entra ID [17]. Sync each forest to its own tenant and use cross-tenant synchronization between tenants.

### What is the difference between Azure Lighthouse and Microsoft 365 Lighthouse?

Azure Lighthouse delegates Azure subscriptions and resource groups to a managing tenant through Azure Resource Manager [1][2]. Microsoft 365 Lighthouse is a partner portal for managing customers' Microsoft 365 tenants, using GDAP for access. They are separate products with separate permission models [1].

## Conclusion and next steps

Multi-tenant architecture is mostly about saying no to extra tenants, and then running the ones you keep as one estate. Deploy a landing zone into each tenant from one code base. Use Azure Lighthouse to operate Azure resources from a well-protected managing tenant, with groups, eligible roles and MFA. Sync identities from each forest into its own tenant, and connect users across tenants with cross-tenant synchronization. Keep platform deployment identities separate from operations access.

Next steps:

1. List your tenants and write down the requirement that justifies each one.
2. Map each cross-tenant job to the tool in the Decision 2 table.
3. Pilot Lighthouse delegation with policy-based onboarding on one non-production management group.
4. Continue with unit 5, [FinOps and Azure Cost Management](https://www.m365.fm/learn/course/azure-architecture-professional/finops-azure-cost-management/), to see how costs roll up when subscriptions sit in several tenants. Unit 2, [Azure landing zone design](https://www.m365.fm/learn/course/azure-architecture-professional/azure-landing-zone-design/), remains the blueprint for each tenant.

All units, the final test and the certificate are on the **[Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/)**.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Dates are the `ms.date` or "last updated" value of the page.

1. What is Azure Lighthouse? (January 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/overview (S)
2. Azure Lighthouse architecture (September 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/concepts/architecture (S)
3. Azure Lighthouse in enterprise scenarios (April 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/concepts/enterprise (S)
4. Cross-tenant management experiences, including current limitations (January 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/concepts/cross-tenant-management-experience (S)
5. Tenants, users, and roles in Azure Lighthouse scenarios (April 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/concepts/tenants-users-roles (S)
6. Recommended security practices for Azure Lighthouse (January 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/concepts/recommended-security-practices (S)
7. Create eligible authorizations (April 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/how-to/create-eligible-authorizations (S)
8. Onboard all subscriptions in a management group (January 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/how-to/onboard-management-group (S)
9. Deploy a policy that can be remediated within a delegated subscription (January 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/how-to/deploy-policy-remediation (S)
10. Azure landing zones and multiple Microsoft Entra tenants (December 19, 2025). Cloud Adoption Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/multi-tenant/overview (S)
11. Scenarios for multiple Microsoft Entra tenants (December 19, 2025). Cloud Adoption Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/multi-tenant/scenarios (S)
12. Considerations and recommendations for multitenant Azure landing zone scenarios (December 18, 2025). Cloud Adoption Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/multi-tenant/considerations-recommendations (S)
13. Automate an Azure landing zone across multiple tenants (December 19, 2025). Cloud Adoption Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/multi-tenant/automation (S)
14. Azure Lighthouse usage in Azure landing zones multitenant scenarios (December 19, 2025). Cloud Adoption Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/design-area/multi-tenant/lighthouse (S)
15. What is cross-tenant synchronization? (November 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/cross-tenant-synchronization-overview (S)
16. What is a multitenant organization in Microsoft Entra ID? (March 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/multi-tenant-organization-overview (S)
17. Microsoft Entra Cloud Sync supported topologies and scenarios (October 21, 2026), and What is Microsoft Entra Cloud Sync? (October 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/plan-cloud-sync-topologies and https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/what-is-cloud-sync (S)
18. What's new in Microsoft Entra (December 2, 2026; entries "General Availability - Tenant governance relationships" and "General Availability - Related tenants" in August 2026, "General Availability - Cross tenant group synchronization" in May 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/whats-new (S)
19. What is Microsoft Entra Tenant Governance? (November 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/overview (S)
20. Architect multitenant solutions on Azure (May 16, 2025). Azure Architecture Center, Microsoft Learn. https://learn.microsoft.com/en-us/azure/architecture/guide/multitenant/overview (S)
21. Microsoft Entra ID Governance licensing fundamentals, section Privileged Identity Management (last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/licensing-fundamentals (S)

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 4 "Multi-tenant architecture" ("Lighthouse delegation and identity sync across tenants"). Videos: tFvR23Z8Bi4 "Azure Lighthouse Simply Explained" (14:44; no English summary; full German transcript read) and OMChkLFANTU "Microsoft Entra Cloud Sync Explained: Setup and Limits" (20:31; English summary read, German transcript read in part).
- Video statements checked: Lighthouse video (two houses, one-direction door, registration definition and assignment, check on every request, activity log, up to 15 minutes in the portal, MSP/enterprise/ISV users, template vs Marketplace offer, public offer same for all, no Owner, no data roles, no custom roles, delete role, customer Conditional Access not applied, PIM with license, locks don't stop provider, national cloud limit, hidden IAM assignments, Microsoft 365 Lighthouse is separate) all confirmed by [1]-[7]. Nothing outdated found; the video does not cover Entra Tenant Governance or cross-tenant sync, which this article adds. Cloud Sync video: only the multi-forest and merger angle is used; details are in the identity course unit.
- Status conflict to flag: the admin unit azure-migrate-lighthouse (Round A) says Tenant Governance is public preview on Learn. The Entra "What's new" page (ms.date December 2, 2026) lists governance relationships and related tenants as generally available in August 2026, matching the identity course unit microsoft-entra-tenant-governance. This article follows "What's new" [18] and mentions the difference. The admin unit was updated in Round A on December 8, 2026.
- Licensing for eligible authorizations settled in Round A: CAF [14] says Entra ID P2, the Lighthouse page [7] names Entra ID Governance; Entra licensing fundamentals [21] accept either license for PIM.
- Boundaries: Lighthouse onboarding steps and gap table (admin unit azure-migrate-lighthouse), Cloud Sync setup (identity unit entra-cloud-sync-domain-services), tenant discovery (identity unit microsoft-entra-tenant-governance), Microsoft 365 Lighthouse and GDAP (M365 admin unit) are linked, not repeated.
- Our recommendation, not from a source: the decision table in Decision 2 (tool per job), both reference architecture tables (built from cited pieces), the worked example (illustrative numbers).
- Volatile: Tenant Governance feature status, cross-tenant sync licensing and group sync limits, Lighthouse supported scenario list, eligible authorization licensing. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of the Lighthouse video, the English summary of the Cloud Sync video and 20 sources opened today. CAF and Entra pages read from the MicrosoftDocs GitHub source (cloud-adoption-framework, entra-docs); Lighthouse pages are no longer in the azure-docs repository and were read via WebFetch, as was the Architecture Center page.
- Internal links: course page (3x), unit 3 (previous), unit 5 (next, 2x), units 2, 11, 14; admin unit azure-migrate-lighthouse; identity units microsoft-entra-tenant-governance and entra-cloud-sync-domain-services; M365 admin unit microsoft-365-lighthouse-partner-center. No entity links added.
- Word count (`wc -w`, H1 to end of conclusion): 4,482. No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Eligible authorizations license settled: Microsoft Entra ID Governance licensing fundamentals say PIM needs "either Microsoft Entra ID Governance licenses or Microsoft Entra ID P2 licenses" [21]. Text and limits table now say Entra ID P2 or Entra ID Governance; new source [21].
- Tenant Governance status confirmed on the entra-docs source: What's new (ms.date December 2, 2026) lists GA of governance relationships, related tenants and secure add-on tenant creation in August 2026, and November 2026 previews for relationship expiration, multi-tier governance, cross-tenant drift and configuration deployments; overview (ms.date November 11, 2026) marks resource policy as preview [18][19]. Admin unit azure-migrate-lighthouse corrected to match.
- Re-verified: cross-tenant sync licensing, 40-minute cycle, 30-day restore, not a migration tool, no nested groups, group sync GA May 2026 [15][18]; multitenant organization 100 active tenants and P1 licensing [16]; Lighthouse eligible authorization limits [7]; compliance details, Defender whole-subscription rule, locks, Backup vault limit and management.azure.com scope [4]; CAF P2 wording [14].
- Word count (`wc -w`, H1 to end of conclusion): 4,499.

### Round B: critic/SEO/expert 2026-12-08

- Short answer now opens with what Azure Lighthouse does (search intent of the main keyword), then the tenant guidance; removed the repeated tool list.
- New FAQ: Azure Lighthouse vs Microsoft 365 Lighthouse (common search). Removed a filler sentence about the video.
- Previous and next unit links, course page links (2), meta lengths checked.
- No exam codes, certification names, em dashes or YouTube links. Word count (`wc -w`, H1 to end of conclusion): 4,565.
