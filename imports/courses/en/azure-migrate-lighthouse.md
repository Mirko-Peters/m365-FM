# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Migrate (now Azure Catalyst) and Azure Lighthouse (55 characters) |
| Meta description | How Azure Migrate (now Azure Catalyst) plans and runs a move to Azure, and how Azure Lighthouse lets one team manage many tenants safely. As of Dec 2026. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-migrate-lighthouse/` |
| Main keyword | Azure Migrate and Azure Lighthouse (Azure Migrate is now Azure Catalyst; both names used in title, H1, short answer and an H2) |
| Search intent | Informational with a practical follow-up: "How do I plan and run a migration to Azure, and how does a partner or central IT team manage the migrated resources across tenants?" Audience: Azure administrators, managed service providers and central IT teams after mergers |
| Secondary keywords | Azure Catalyst, Azure Migrate appliance, Azure Migrate assessment, performance-based sizing, comfort factor, agentless dependency analysis, agentless vs agent-based migration, migration waves, Azure Lighthouse delegated resource management, registration definition, eligible authorizations, Lighthouse limitations, Microsoft Entra Tenant Governance |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,556 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Azure Migrate and Azure Lighthouse explained". Page one shows Microsoft Learn "Manage migration projects at scale with Azure Lighthouse" (in several locales), a 2020 Tech Community post on the same topic, Microsoft Learn "About Azure Migrate", "What's new" and the FAQ, the 2019 InfoQ and VentureBeat launch news for Lighthouse and the original "Announcing Azure Migrate" blog.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn "Migration at scale" with Lighthouse | official cross-tenant pattern | narrow, assumes you know both services |
| Tech Community post (2020) | partner scenario | six years old, pre-dates new assessments, wave planning and the rename |
| Microsoft Learn "About Azure Migrate" / "What's new" | current, now titled Azure Catalyst | reference style, no decision help, no Lighthouse security view |
| InfoQ, VentureBeat (2019) | launch context | outdated |

**Gaps this article fills:** No current page explains both halves of the job together: planning and executing a migration, then running the result for several tenants without guest accounts. This article covers the November 2026 rename of Azure Migrate to Azure Catalyst, assessment math (percentiles, comfort factor), dependency analysis, agentless vs agent-based replication, wave planning (preview), and Azure Lighthouse with its role rules, security gaps and the new Entra Tenant Governance alternative. VM design, Site Recovery, RBAC basics and monitoring have their own units in this course and are only linked.

---

# Azure Migrate (Now Azure Catalyst) and Azure Lighthouse: Plan the Move, Then Manage Many Tenants

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Azure Migrate, renamed Azure Catalyst in November 2026, is Microsoft's free service to discover what you run, assess readiness, size and cost, map dependencies and then migrate servers, databases and web apps to Azure [1][2]. Azure Lighthouse is a free service that lets one tenant manage Azure resources in other tenants through delegated, role-based access, without accounts in the customer's directory [9]. Together they cover a common partner and central IT job: move workloads to Azure, then operate them across tenants.

> **Key takeaways**
> - Azure Migrate is now Azure Catalyst. Microsoft says existing projects and workflows keep working [2]. Portal and documentation use the new name; many people still search for the old one.
> - Discovery, assessment and planning are free. Migration tooling has no usage charge for 180 days from the start of replication per VM; you pay for storage, network and test compute [1][8].
> - Use performance-based sizing with a comfort factor, and agentless dependency analysis, before you move anything [4][5].
> - Agentless replication is recommended for VMware and Hyper-V; agent-based replication covers physical servers, other clouds and cases where agentless prerequisites fail [6].
> - Azure Lighthouse is free, works only on the Azure Resource Manager control plane, supports only built-in roles and never the Owner role [9][10][11].
> - Customer Conditional Access does not apply to provider users who work through Lighthouse, and customer resource locks do not stop them [11][14].

> **About this unit:** This is unit 20 of 20, the last unit of **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit shows how to plan and run a move to Azure and how to manage many tenants from one place. The previous unit covered [Azure Monitor and Log Analytics](https://www.m365.fm/learn/course/azure-administration-professional/azure-monitor-log-analytics/). There is no next unit; the course page has the final test.

## Why these two services belong together

A migration has two phases. First someone finds out what runs in the datacenter, what it costs in Azure and in which order it can move. Then someone runs the new estate. When that second team is a managed service provider, or central IT after a merger, it works across tenant boundaries.

Azure Migrate solves the first phase. Azure Lighthouse solves the second. Microsoft lists Azure Migrate as a supported cross-tenant scenario: a provider can "create migration projects in the customer tenant and migrate VMs" through Lighthouse [11]. That is the link this unit builds on.

The video "Azure Migrate Tutorial: How to Plan Your Cloud Move for Free" was recorded before the rename. "Azure Lighthouse Simply Explained" uses the picture of two houses and a signed door that opens in one direction only.

## Azure Migrate is now Azure Catalyst

In its November 2026 update, Microsoft writes: "Azure Migrate is now Azure Catalyst." It describes the move as bringing migration "into a broader vision for intelligent, agent-powered modernization across infrastructure, applications, and data" and states that "your current migration experience and capabilities aren't impacted by this change. Existing projects and workflows continue to work as they do today" [2]. The documentation still lives under the `/azure/migrate/` path and still uses Azure Migrate in role names [1][2].

We use "Azure Migrate" here because most admins still search for it. In the portal, look for Azure Catalyst.

Other recent changes that matter for planning, as of December 2026 [2]:

- **Guided journey:** a redesigned overview with four stages: Discover, Decide, Plan and Execute.
- **Decision Insights:** generates a business case, application-aware assessments and proposed migration waves in one step.
- **Two ways to execute:** migrate in waves, or start server replication directly without a wave. Direct migration is supported only for servers.
- **Least privilege roles** (since November 2025): Azure Migrate Owner, Azure Migrate Decide & Plan Expert and Azure Migrate Execute Expert replace the old need for Contributor or Owner on the subscription. Creating a project needs Azure Migrate Owner or higher.

## Step 1: Discover what you actually run

The video describes servers nobody can name, running things nobody remembers setting up. Discovery replaces memory with data.

Microsoft offers three ways to discover [1]:

| Method | How it works | When to use |
|---|---|---|
| Azure Migrate appliance (recommended) | A lightweight VM in your datacenter that collects configuration and performance data and sends it continuously | Most VMware, Hyper-V and physical estates |
| Azure Migrate Collector | A one-time snapshot without continuous Azure connectivity | Air-gapped or restricted networks |
| Import | Upload inventory data, for example a CSV; AI-assisted import of CMDB exports is in preview [2] | You already have a clean inventory |

Appliance limits, as documented by Microsoft [3]:

- **VMware:** up to 10,000 servers across up to 10 vCenter Servers per appliance.
- **Hyper-V:** up to 5,000 servers on up to 300 Hyper-V hosts.
- **Physical:** up to 1,000 servers.
- One appliance registers with one project; one project can have many appliances.

The appliance talks to vCenter on port 443 and to Hyper-V hosts and Windows servers over WinRM 5986 (HTTPS), falling back to 5985 unless you enforce HTTPS; Linux servers are reached over SSH on port 22 [3]. Clear those ports with the network team before the appliance arrives. If your servers are already connected with Azure Arc, Arc-based discovery (preview) can assess them without an appliance [2]. Unit 11 on [Azure Arc and Azure Local](https://www.m365.fm/learn/course/azure-administration-professional/azure-arc-azure-local/) explains Arc.

## Step 2: Decide with a business case

A business case compares running on-premises with running in Azure. Microsoft lists what it shows: total cost of ownership on-premises versus Azure, a year-over-year cash flow comparison, utilization-based insights on Azure targets, and the shift from capital to operating expenditure [1]. It includes savings from Azure Hybrid Benefit and Extended Security Updates on Azure [16].

A business case is a decision tool, not a quote. Do not use it as the year-one budget before assessments with real performance data exist.

## Step 3: Plan with assessments

An assessment answers three questions in a fixed order: is the workload ready for Azure, what size should it be, and what will it cost per month [1][4]. If a server fails the readiness check, it gets no size and no price. There are assessment types for Azure VMs, SQL, web apps and Azure VMware Solution; web app assessments now compare App Service, Container Apps and AKS targets (some in preview) [2].

### As-is vs performance-based sizing

| Sizing | What it uses | Effect |
|---|---|---|
| As-is on-premises | Allocated CPU, RAM and disks | Copies today's overprovisioning into Azure |
| Performance-based | CPU and RAM utilization, disk IOPS and throughput | Sizes for what the server actually uses [4] |

Use performance-based sizing whenever you have enough history.

### How the numbers are calculated

Microsoft documents the math, and it matches the video [4]:

1. The appliance samples performance every 20 seconds for VMware, every 30 seconds for Hyper-V and every five minutes for physical servers.
2. It combines samples into one data point every 10 minutes (VMware, Hyper-V) or 5 minutes (physical), keeping the peak value.
3. The assessment sorts the data points for the chosen performance history and picks a percentile. The 95th percentile ignores outliers; pick the 99th if you don't want to miss peaks.
4. It multiplies that value by the **comfort factor**, a buffer for seasonal use, short history and growth.

Microsoft's own example: "a 10-core VM with 20% utilization normally results in a two-core VM. With a comfort factor of 2.0, the result is a four-core VM instead" [4].

Each performance-based assessment also gets a **performance coverage** rating from one to five stars that tells you how reliable the size recommendation is [4]. A one-star result after two days of data is not a basis for a budget.

Readiness limits worth knowing: a server must have no more than 128 cores and 3,892 GB of RAM to fit an Azure VM [4].

Rerun assessments during the project. An assessment is a snapshot, and it improves as more performance data arrives.

## Step 4: Map dependencies

The video's example: a web server moves over the weekend, and on Monday nobody can sign in because its authentication server stayed on-premises.

Dependency analysis prevents this. Microsoft says it lets you group interdependent servers into applications, identify servers that must move together, and avoid "surprise outages after migration" [5].

| Option | How it works | Status (as of December 2026) |
|---|---|---|
| Agentless (recommended) | The appliance polls TCP connection data from servers every five minutes; no agents on the servers | Generally available for VMware, Hyper-V, physical and other-cloud servers, in Azure public cloud and Azure Government [5] |
| Agent-based | Uses agents and a Log Analytics workspace (Service Map) | Only in the classic view, no new onboarding; the classic view is scheduled for deprecation by the end of 2026 [5] |

You can view dependencies as a map or export them as CSV [5]. Since October 2025, a multi-server view (preview) lets you visualize dependencies across servers discovered by different appliances, filter by process and port, and tag tightly coupled servers as an application group [2]. Dependency data in Log Analytics from the agent-based option was free for the first 180 days of a server assessment [17]; the agentless option does not use a workspace.

## Step 5: Choose agentless or agent-based replication

Once you know what moves together, you decide how servers are copied. Microsoft's current guidance [6]:

| Source | Recommended | Alternative |
|---|---|---|
| VMware vSphere | Agentless replication with the appliance, using snapshots and Changed Block Tracking | Agent-based with a replication appliance and the Mobility service agent in each VM |
| Hyper-V | Agentless: providers on the Hyper-V hosts or cluster nodes, nothing inside the VMs | Agent-based, treating the VM as a physical server |
| Physical, AWS, GCP, Xen, KVM, private clouds | Agent-based with replication appliance and Mobility service agent | None |

Choose agent-based when one of these applies [6]:

1. Agentless prerequisites are not met: no snapshots or Changed Block Tracking, restricted vCenter access, or snapshots must be avoided.
2. The guest operating system is not supported by agentless hydration (older or uncommon OS or kernel versions).
3. Disk or boot configurations need agent-based support, such as some passthrough disks.
4. The source is not VMware or Hyper-V.

Before the final cutover, run a **test migration** into an isolated network. Test compute is one of the costs you pay during the free tooling period [8].

## Step 6: Move in waves

A wave is a group of applications and workloads that move together. Moving in waves means you learn from each batch before the next one. Microsoft's wave planning (preview) recommends both the grouping and the sequence [7]. It uses discovery data, application mappings, dependency analysis and assessments. It plans simpler applications before complex ones, subject to dependencies and business requirements [7].

What you get [7]:

- A **Waves** table with sequence, status (Proposed or Committed), number of applications and workloads, risks and estimated Azure cost.
- **Wave plan reasoning** with cross-wave dependencies, risks and recommendations.
- Per-wave reports that you can download as Markdown for stakeholder review.
- An inventory-to-wave mapping CSV you can edit to reflect business needs.

Two details to know. First, the engine is deterministic: the same inputs produce the same plan [7]. Second, "committing a wave doesn't start migration" [7]. Committing only marks the wave as accepted.

The video says Azure Migrate scores every workload from 0 to 100 for migration priority and returns a confidence level. The current wave planning documentation does not describe a 0 to 100 score; it describes priority from factors such as size, complexity and support status, and constraint optimization over planning conditions [7]. Treat the score as an outdated or simplified description.

A practical wave order, consistent with Microsoft's guidance and the video:

1. **Wave 0:** a test or development environment. Low risk, high learning.
2. **Wave 1:** an internal departmental app with clear dependencies. Include one complex workload early so hard problems appear while stakes are low.
3. **Later waves:** production systems grouped by dependency, most critical systems last.
4. **Parallel waves** only when they share no dependencies.

## Azure Lighthouse: manage many tenants from one place

After the move, someone has to run the estate. When that someone sits in another tenant, the old answer was a guest or local account in every customer tenant. The Lighthouse video describes a provider with 40 customers and a spreadsheet of accounts nobody can keep honest.

Microsoft defines Azure Lighthouse as a service that "enables multitenant management with scalability, higher automation, and enhanced governance across resources" [9]. A customer delegates subscriptions or resource groups to users and groups in the managing tenant. Those users then work on the customer's resources from their own tenant, without switching context [9]. Nothing is copied or moved. The customer still owns and pays for the resources.

Key facts, as of December 2026 [9]:

- **No extra cost** for using Lighthouse to manage Azure resources. Any Azure customer or partner can use it.
- **Nonregional:** you can manage delegated resources in any region.
- **Not across clouds:** delegation between a national cloud and the public cloud, or between two national clouds, is not supported.
- **Two portal pages:** **My customers** in the managing tenant and **Service providers** in the customer tenant.
- **Microsoft 365 Lighthouse is a different product** for managing Microsoft 365 customers.

### How the delegation works

The video calls it a handshake with two parts. The **registration definition** says which tenant is trusted and with which authorizations; the **registration assignment** binds it to a subscription or resource group. Each **authorization** pairs a user, group or service principal in the managing tenant with a built-in role [10][12]. As the video explains, Azure checks that both parts exist on every request, so access ends when the delegation is removed.

Two onboarding paths [9][12]:

| Path | Best for | How |
|---|---|---|
| ARM template | Known relationships, enterprises, individual customers | Provider creates the template (portal: My customers > Create ARM Template); customer deploys it per subscription |
| Managed Service offer in Microsoft Marketplace | Providers selling the same service to many customers | Customer accepts a public or private offer; onboarding happens automatically |

In a public offer, every group or user you include gets the same permissions at every customer who buys the plan [14]. If customers need different access, use private offers or templates.

### Onboarding with a template: step by step

1. In the managing tenant, open **My customers** and select **Create ARM Template**. Enter an offer name, choose Subscription or Resource group scope, add authorizations and download the template [12].
2. Use Microsoft Entra security groups, not individual users. Group type must be **Security**, not Microsoft 365 [10][12].
3. Give every user who should see the customer in the portal the Reader role (or a role that includes it) [10].
4. Add the **Managed Services Registration Assignment Delete Role**, so your side can remove the delegation later. Without it, only the customer can remove access [10].
5. The customer deploys the template. The deploying user needs Owner, or another role with `Microsoft.Authorization/roleAssignments/write`, `delete` and `read`, on the subscription [12].
6. The `Microsoft.ManagedServices` resource provider is registered automatically during deployment. Changes can take up to 15 minutes to show in the portal [12].
7. Confirm in **My customers** (provider) and **Service providers** (customer) [12].

One deployment covers one subscription; several resource groups in the same subscription can share one deployment [12].

### Role rules you must design around

Lighthouse supports only Azure built-in roles [10][11]:

- **Owner is not supported.** A provider never gets full control.
- **Custom roles and classic administrator roles are not supported.**
- **Roles with DataActions are not supported.** Some supported roles can still expose data through access keys; Microsoft names Virtual Machine Contributor, which includes the storage account `listKeys` action [10].
- **User Access Administrator** is supported only to assign roles to managed identities in the customer tenant, for example for policy remediation [10].

### Eligible authorizations (just-in-time access)

Instead of permanent roles, a provider can define **eligible** authorizations. Users activate the role for a limited time, from 30 minutes to 8 hours, optionally with Microsoft Entra MFA and with up to 10 approvers [13]. Requirements and limits [13]:

- The managing tenant needs a Microsoft Entra ID Governance license that supports Privileged Identity Management. Extra costs apply only while a user is elevated.
- Service principals cannot be eligible users or approvers.
- User Access Administrator cannot be an eligible role.
- Each eligible user also needs a permanent authorization with another role, such as Reader.
- Not supported in national clouds.

## Lighthouse security: what the customer controls, and the gaps

The customer chooses the scope and the roles, can see all provider actions in the activity log, and can remove the delegation at any time [9]. Microsoft's recommended practices are short [14]:

1. Require Microsoft Entra MFA for all users in the managing tenant, and ask customers to do the same.
2. Use security groups per role and the principle of least privilege; review membership regularly.
3. Consider eligible authorizations to reduce permanent privileged assignments.

Now the gaps. Know them before you sign the contract:

| Gap | Microsoft's wording | What to do |
|---|---|---|
| Customer Conditional Access does not apply | "Conditional access policies on customer tenants don't apply to users who access the customer's resources through Azure Lighthouse. Only policies set on the managing tenant apply" [14] | Require MFA and strong Conditional Access in the provider tenant; make it part of the contract |
| Resource locks do not stop provider users | Locks "don't prevent actions from being performed by users in the managing tenant" [11] | Rely on roles and scope, not locks |
| Assignments are hidden from normal IAM views | Access Control (IAM) and `az role assignment list` don't show Lighthouse assignments; use the Delegations section or the API [11] | Review delegations in the Lighthouse pages |
| Control plane only | Only requests to Azure Resource Manager; data operations such as Key Vault secrets or blob data are not supported [11] | Plan separate access for data tasks |
| Some features need the whole subscription | Defender for Cloud scenarios require the entire subscription to be delegated [11] | Delegate subscriptions for security work |

### What works across tenants

Microsoft lists many supported scenarios [11]. For this course the most relevant are:

- **Azure Monitor:** view alerts and activity logs, query Log Analytics workspaces across tenants, create alerts in customer tenants and send them to provider automation via webhooks, and send diagnostic logs to workspaces in the managing tenant. Unit 19 covers the workspace side.
- **Azure Policy:** deploy and assign policies across delegated subscriptions. Viewing compliance details for noncompliant resources in customer tenants is not supported yet.
- **Azure Backup and Site Recovery:** back up and restore Azure VMs, Azure Files and SQL on VMs; manage disaster recovery for Azure VMs. Units 17 and 18 cover these services.
- **Azure Migrate:** create migration projects in the customer tenant and migrate VMs.
- **Azure Resource Graph:** results include the tenant ID, so cross-tenant inventory queries work.

## Lighthouse or Entra Tenant Governance?

In July 2026, a Microsoft Tech Community post compared Azure Lighthouse with the new **Microsoft Entra Tenant Governance**, "the capability that lets one tenant securely administer another" [15]. The post says the two models "project access in opposite directions": Lighthouse brings customer Azure resources into the provider's view and is "scoped to the Azure Resource Manager control plane", while Tenant Governance places a governed proxy of the provider's identity in the customer tenant and can hold Entra directory roles as well as Azure roles [15].

| | Azure Lighthouse | Entra Tenant Governance |
|---|---|---|
| Scope | Azure resources (control plane) | Directory, identity, security and Azure resources |
| Conditional Access | Provider's policies | Customer's policies apply to the provider's sign-in |
| Console | One view across all customers | Per customer |
| Licensing | No extra charge | Free, basic and premium capabilities; a multitenant app registration needs an Entra ID Governance license [15][18] |
| Data plane | Not delegated | Not delegated |

Source: Tech Community comparison, July 2026 [15]. The post calls Tenant Governance "newly available" without stating preview or general availability. On Microsoft Learn, the Entra release notes list tenant governance relationships and related tenants as generally available since August 2026; relationship expiration, multi-tier governance, cross-tenant drift reporting and resource policy are still in preview [18][19]. The post's advice: Lighthouse for operating Azure resources across many customers, Tenant Governance when you also need identity administration, and both together when you need both [15].

## Worked example: a partner migrates and runs three customers

*Illustrative example, not a customer case.* A small managed service provider takes on three customers. Customer A has 80 VMware VMs, customer B has 25 Hyper-V VMs and four physical servers, customer C already runs in Azure and wants monitoring only.

**Month 1: access first.** The provider builds Entra security groups: Support (Reader), Migration (Contributor at selected resource groups during the project), Monitoring (Monitoring Contributor), Automation (a service principal with the narrowest built-in role) and an offboarding group with the Registration Assignment Delete role. Migration engineers get eligible Contributor access with MFA and approval instead of a permanent role [10][13]. Each customer deploys the template in its subscription [12]. Customer C gets only Reader and Monitoring.

**Month 1 to 2: discover and decide.** One appliance per customer datacenter, registered to a project in that customer's subscription [11]. After 30 days of data, the provider runs performance-based assessments with the 95th percentile and a comfort factor of 1.3 [4].

**Month 2 to 4: waves.** Agentless dependency analysis shows that customer A's intranet depends on an old file server and a license server. They go into the same wave. Customer B's physical servers use agent-based replication; its Hyper-V VMs use agentless replication [6]. Each wave has a test migration and a rollback plan.

**After cutover:** alerts go to the provider's action groups and policies are assigned across all three tenants [11]. At contract end, the provider removes its own delegation with the Delete role [10].

## Common mistakes

| Mistake | Consequence | Fix |
|---|---|---|
| Migrating without discovery and assessment | Surprise costs and outages | Use the free Decide and Plan stages first [1] |
| As-is sizing | Overprovisioning copied into Azure | Performance-based sizing with a comfort factor [4] |
| Ignoring dependencies | Half an application moves, the other half breaks | Agentless dependency analysis before wave planning [5] |
| Assuming agentless always works | Replication fails on unsupported OS or disks | Check the four agent-based criteria [6] |
| Treating "committed" waves as migrated | False status reports | Committing doesn't start migration [7] |
| Delegating to individual users | Every staff change needs a new deployment | Use security groups [10] |
| Expecting customer Conditional Access to protect the tenant | Provider users bypass it | Enforce MFA and Conditional Access in the managing tenant [14] |
| Forgetting the Delete role | Provider cannot offboard itself | Include it in every template [10] |

## Limits and licensing (as of December 2026)

- **Azure Migrate (Azure Catalyst):** free for discovery, assessment, planning and migration tooling. No tool usage charge for 180 days per VM from the start of replication; you pay for replication storage and network and for test migration compute. Partner tools may charge separately [1][8].
- **Agent-based dependency analysis:** classic view only, no new onboarding; classic view scheduled for deprecation by the end of 2026 [5].
- **Wave planning, Azure Copilot migration agent, Arc-based discovery, network assessments:** preview [2][7].
- **Azure Lighthouse:** no extra cost; built-in roles only, no Owner, no DataActions roles; no delegation across national and public clouds [9][10][11].

## FAQ

### Is Azure Migrate free?

Yes, the service is free for discovery, assessment and planning. Migration tooling has no usage charge for 180 days per VM from the start of replication. You pay for the Azure resources you run, replication storage and network, and test compute [1][8].

### What is Azure Catalyst?

The new name of Azure Migrate since November 2026. Microsoft says existing projects and workflows keep working unchanged [2].

### When should I use agent-based migration?

For physical servers and VMs in other clouds, and for VMware or Hyper-V VMs when snapshots or Changed Block Tracking are unavailable, the OS isn't supported for agentless hydration, or disk and boot configurations need it [6].

### What is the difference between Azure Lighthouse and Microsoft 365 Lighthouse?

Azure Lighthouse delegates management of Azure resources across tenants. Microsoft 365 Lighthouse is a separate tool for service providers who manage Microsoft 365 customers [9].

### Can a provider get Owner rights through Azure Lighthouse?

No. Owner, custom roles and roles with DataActions are not supported. User Access Administrator is allowed only to assign roles to managed identities [10].

### Does the customer's Conditional Access apply to provider users?

No. Only the managing tenant's policies apply to users who access customer resources through Lighthouse. Microsoft recommends MFA in both tenants [14].

### How does a customer remove a service provider?

In the customer tenant, open **Service providers** and remove the offer or delegation. The provider can remove it too if the template included the Registration Assignment Delete role [9][10].

## Conclusion and next steps

A migration is a plan that starts long before the first server moves. Azure Migrate, now Azure Catalyst, gives you that plan for free: discovery, a business case, sized and costed assessments, dependency maps and waves. Azure Lighthouse then lets a partner or central IT team run the result across tenants with scoped, audited, removable access. Its security depends on the managing tenant, so MFA, groups and least privilege are not optional.

Start this week:

1. Open Azure Catalyst in the portal and check who has the new Azure Migrate roles.
2. Deploy one appliance in a test datacenter segment and collect at least a few weeks of performance data.
3. Enable agentless dependency analysis on one application you know well and compare the map with your documentation.
4. If you work with a provider, list every Lighthouse delegation in **Service providers** and check roles and scope.
5. If you are a provider, add the Delete role and eligible authorizations to your template.

This is the last unit of the course. Go back to the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/) for the final test and the certificate. Related units to revisit: [management groups and subscriptions](https://www.m365.fm/learn/course/azure-administration-professional/azure-management-groups-subscriptions/), [Azure RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-rbac-explained/), [Azure virtual machines](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-machines-guide/) and [availability zones and Site Recovery](https://www.m365.fm/learn/course/azure-administration-professional/azure-availability-zones-site-recovery/). Glossary entries on m365.fm: [Azure Migrate](https://www.m365.fm/entity/azure-migrate/), [Azure Lighthouse](https://www.m365.fm/entity/azure-lighthouse/), [Microsoft 365 Lighthouse](https://www.m365.fm/entity/microsoft-365-lighthouse/), [Azure Arc](https://www.m365.fm/entity/azure-arc/) and [Privileged Identity Management](https://www.m365.fm/entity/privileged-identity-management/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown in the page metadata.

1. What is Azure Catalyst (formerly Azure Migrate)? (last updated October 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/migrate/migrate-services-overview (S)
2. What's new in Azure Catalyst (last updated November 26, 2026; rename and November 2026 update, earlier 2025 and 2026 updates). Microsoft Learn. https://learn.microsoft.com/en-us/azure/migrate/whats-new (S)
3. Azure Catalyst appliance (last updated February 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/migrate/migrate-appliance (S)
4. Assessment calculations: Azure VM assessment (last updated February 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/migrate/concepts-assessment-calculation (S)
5. Dependency analysis (last updated June 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/migrate/concepts-dependency-visualization (S)
6. Agentless and agent-based migration methods (last updated May 9, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/migrate/server-migrate-overview (S)
7. Wave planning overview in Azure Catalyst (preview) (last updated November 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/migrate/wave-plan-overview (S)
8. Azure Migrate: common questions (last updated June 20, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/migrate/resources-faq (S)
9. What is Azure Lighthouse? (last updated January 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/overview (S)
10. Tenants, users, and roles in Azure Lighthouse scenarios (last updated April 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/concepts/tenants-users-roles (S)
11. Cross-tenant management experiences, including current limitations (last updated January 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/concepts/cross-tenant-management-experience (S)
12. Onboard a customer to Azure Lighthouse (last updated September 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/how-to/onboard-customer (S)
13. Create eligible authorizations (last updated April 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/how-to/create-eligible-authorizations (S)
14. Recommended security practices for Azure Lighthouse (last updated January 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/lighthouse/concepts/recommended-security-practices (S)
15. Should you use the new Microsoft Entra Tenant Governance or Azure Lighthouse? (July 2026). Microsoft Tech Community, Core Infrastructure and Security blog. https://techcommunity.microsoft.com/t5/core-infrastructure-and-security/should-you-use-the-new-microsoft-entra-tenant-governance-or/ba-p/4532297 (S)
16. Business case calculation (last updated November 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/migrate/concepts-business-case-calculation (S)
17. Azure Monitor Logs cost calculations and options (last updated September 2, 2026; free dependency visualization data for 180 days). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/logs/cost-logs (S)
18. Microsoft Entra tenant governance FAQ (last updated November 17, 2026) and documentation hub "Microsoft Entra tenant governance documentation" (ms.date November 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/faq and https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/ (S, December 8, 2026)
19. What's new in Microsoft Entra (ms.date December 2, 2026; August 2026 entries "General Availability - Tenant governance relationships" and "General Availability - Related tenants", November 2026 preview entries for relationship enhancements and cross-tenant drift reporting). Microsoft Learn. https://learn.microsoft.com/en-us/entra/fundamentals/whats-new (S, December 8, 2026)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn "Manage migration projects at scale with Azure Lighthouse", Microsoft Tech Community "Manage migration projects at scale with Azure Lighthouse and Azure Migrate" (2020), InfoQ and VentureBeat Lighthouse launch news (2019), Azure blog "Announcing Azure Migrate".

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 20 "Azure Migrate and Lighthouse". Videos: yMjVM1P8UkE "Azure Migrate Tutorial: How to Plan Your Cloud Move for Free" (14:52; no English summary; full German transcript read) and tFvR23Z8Bi4 "Azure Lighthouse Simply Explained" (14:44; no English summary; full German transcript read).
- Video statements flagged in the text: the service was renamed Azure Catalyst in November 2026, after the video [2]; the 0 to 100 wave priority score with confidence level is not in the current wave planning documentation [7]. Not repeated: the video's tool list (Data Migration Assistant, Database Migration Service, App Service Migration Assistant) and partner list, which now appear only in the classic view of the overview page [1], and partner names were garbled in the transcript. Confirmed: appliance limits [3], sampling intervals, percentiles and comfort factor example [4], agentless dependency polling every five minutes [5], four agent-based criteria [6], Lighthouse free, one-direction delegation, 15-minute portal delay, Owner and DataActions not supported, Delete role, locks gap, Conditional Access gap, hidden IAM assignments, national clouds, Microsoft 365 Lighthouse distinction [9]-[14].
- Entra Tenant Governance: comparison from a Tech Community post [15]; Round A added Microsoft Learn status (public preview in March 2026 release notes, docs hub labeled preview, parts still preview in the FAQ) [18][19]. Corrected on December 8, 2026: Microsoft Learn release notes confirm GA of governance relationships and related tenants in August 2026; some features remain preview.
- Boundaries: VM sizing families (unit 7), Site Recovery (unit 17), Backup (unit 18), RBAC basics (unit 2), Arc onboarding (unit 11), workspaces and alerts (unit 19) only linked.
- Our recommendation, not from a source: wave order list (based on the video and the planning guidance), the partner worked example (illustrative), comfort factor 1.3 in the example, mistakes table selection.
- Volatile: Azure Catalyst naming and portal layout, preview features (wave planning, agent, Arc-based discovery, network assessments), classic view deprecation date, Tenant Governance status. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcripts of both videos and 17 sources opened today (Azure Migrate pages read from the MicrosoftDocs azure-docs repository source; Lighthouse pages and the Tech Community post via WebFetch; cost-logs from the azure-monitor-docs repository source). No pre-written source article existed for this course.
- Internal links: course page (3x), unit 19 (previous; unit 20 is the last unit, so the course page with the final test replaces the next link), units 1, 2, 7, 11, 17, 18 (slugs from `artikel-slugs.txt`; articles written in parallel); entities azure-migrate, azure-lighthouse, microsoft-365-lighthouse, azure-arc, privileged-identity-management, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,546.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rename confirmed on Microsoft Learn source (azure-docs `migrate/whats-new.md`, ms.date November 26, 2026: "Azure Migrate is now Azure Catalyst", existing projects unaffected; overview titled "What is Azure Catalyst (formerly Azure Migrate)?") [1][2]. Kept.
- Re-verified: three least-privilege roles (November 2025), Arc-based discovery and wave planning preview, guided journey, Decision Insights, direct server migration [2]; appliance limits and WinRM/SSH ports [3]; sampling, 95th percentile, comfort factor example, star coverage, 128 cores and 3,892 GB [4]; agentless dependency GA and classic view deprecation by end of 2026 [5]; 180 days no tool charge [8]; deterministic wave engine, commit does not start migration [7].
- Corrected: "Catalyst agent" renamed to "Azure Copilot migration agent" (Microsoft's name) [2]. Tenant Governance: status set to preview per Microsoft Learn, licensing row softened to free/basic/premium plus the multitenant app license note; new sources [18][19].
- Consistency: Resiliency and Site Recovery/Backup statements match units 17 and 18; free 180-day dependency data matches unit 19.

### Round B: critic/SEO/expert 2026-12-08

- Azure Catalyst rename: meta title and H1 now carry both names ("Azure Migrate (now Azure Catalyst)"); short answer, key takeaways, an H2 and the FAQ already used both. Main keyword kept on "Azure Migrate" for search.
- About box now says there is no next unit and the course page has the final test; prev link (unit 19) correct; course page 3x; FAQ 7.
- Expert: eligible authorization license (Entra ID Governance with PIM) and the permanent Reader requirement re-checked on Learn [13]. Removed two filler sentences (target audience repeat, "not a step back").
- Word count (`wc -w`, H1 to end of conclusion): 4,570.

### Round A: fact check 2026-12-08

- Corrected (cross-check from the Azure Architecture Professional unit 4 fact check): Entra Tenant Governance is not preview overall. Microsoft Learn release notes (What's new, ms.date December 2, 2026) list governance relationships and related tenants as generally available since August 2026; relationship expiration, multi-tier governance and cross-tenant drift reporting (November 2026) and resource policy remain preview. Status sentence, sources [18][19] and the editorial note updated; the docs hub no longer carries "(preview)" in its title.
- Word count (`wc -w`, H1 to end of conclusion): 4,556.
