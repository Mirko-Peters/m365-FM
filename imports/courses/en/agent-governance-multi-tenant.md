# SEO metadata

| Field | Value |
|---|---|
| Meta title | Multi-Tenant Copilot Governance: Agents and Baselines 2026 (58 characters) |
| Meta description | Govern Copilot and agents across several Microsoft 365 tenants: All tenants view, tenant governance, baselines, cross-tenant agents and rollout gates. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/agent-governance-multi-tenant/` |
| Main keyword | multi-tenant Copilot governance |
| Search intent | Practical and strategic: "We run several Microsoft 365 tenants. How do we keep Copilot settings and agents consistent across them, what can Microsoft's tools manage centrally today, and where are the gaps?" Audience: admins and architects in groups with several tenants, managed service providers, IT governance leads |
| Secondary keywords | manage agents across tenants, All tenants Microsoft 365 admin center, Microsoft Entra Tenant Governance, multitenant organization Copilot, Copilot desired-state configuration baseline, Copilot Studio multitenant mode, Power Platform tenant isolation, agent sprawl Agent 365, Copilot in SharePoint admin controls, hub-and-spoke AI governance |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,403 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "multi-tenant Copilot governance agents several tenants best practices" and "All tenants Microsoft 365 admin center manage agents across tenants". The results are young: Microsoft announced the multi-tenant management preview in mid-November 2026, and most pages are news posts or first walkthroughs.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| blog.admindroid.com "Multi-Tenant Agent Management in Microsoft 365 Admin Center" (August 18, 2026) | 1,300 | clear five-step walkthrough, role differences, Agent 365 license note | no Copilot settings, no SharePoint, no explanation of Tenant Governance versus multitenant organizations |
| michev.info "Multi-tenant management for Agent 365, Copilot and Microsoft 365" (November 18, 2026) | 2,500 | hands-on test of baselines and drift, honest limits (delegated-only APIs, audit gaps) | no governance model, no cross-tenant agent hosting, assumes deep admin knowledge |
| techcommunity.microsoft.com "Multi-tenant management: Tenants, agents, and AI spend in one place" (November 17, 2026) | 900 | official feature list and status | announcement tone, no limits, no operating model |
| learn.microsoft.com "Manage agents across multiple tenants" (November 9, 2026) | 1,500 | authoritative prerequisites and roles | agents only; no Copilot policy, SharePoint or Power Platform view |

**Gaps this article fills:** No ranking page explains in one place which multi-tenant setup does what (multitenant organization, Tenant Governance, GDAP), what the new All tenants view can and can't manage, what still has to be done tenant by tenant, how agents that cross tenant boundaries are controlled, and how to run a hub-and-spoke operating model with rollout gates. Single-tenant agent controls (agent settings, ownerless agents, Copilot Studio data policies) are covered in the Copilot course article on agent risks and only linked here.

---

# Multi-Tenant Copilot Governance: Agents, Baselines and Tenant Boundaries

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Copilot settings, agent registries and Purview policies are set per tenant, so a group with several tenants needs both a shared standard and a way to apply it. As of December 2026, the Microsoft 365 admin center has an **All tenants** view: tenant switching is generally available, while cross-tenant agent management, desired-state baselines and AI cost management are in public preview [1][2]. It needs governance relationships through Microsoft Entra Tenant Governance or, for partners, GDAP in Partner Center, not a multitenant organization [1][4]. Use it to apply a hub-and-spoke model: central standards, local execution, rollout gates and the same metrics in every tenant.

> **Key takeaways**
> - Microsoft says Tenant Governance "isn't the same as Multitenant Collaboration (MTO) in Microsoft 365". MTO is for people working together; Tenant Governance is for admins [1][4].
> - Viewing and managing agents across tenants needs no extra license. Seeing agent risk and activity needs Agent 365 licenses for end users [1].
> - In each governed tenant, AI Administrator and Global Administrator can add, install and block agents; Global Reader can only view [1].
> - Baselines cover only supported tenant-wide settings, and delegated access alone doesn't grant every setting: each workload needs its own fine-grained permissions [2][3].
> - Copilot Studio multitenant mode lets one tenant host an agent for users in another. It is in preview, has no end-user authentication yet, and the host pays [9].
> - Copilot in SharePoint (formerly Knowledge Agent) is managed with Site AI settings and Restricted Content Discovery since November 1, 2026, tenant by tenant [12].
> - Multiple account access, which let users bring Copilot from one account to another, is no longer available [8].

> **About this unit:** This is unit 20 of 20, the last unit of **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers how to stop agent sprawl and keep Copilot governance consistent when an organization runs more than one tenant. The previous unit covers [Copilot connectors and SharePoint lists](https://www.m365.fm/learn/course/m365-administration-professional/copilot-connectors-sharepoint-lists/). After this unit, take the [final test](https://www.m365.fm/learn/course/m365-administration-professional/test/).

## Why tenant boundaries break Copilot governance

A tenant is the unit of almost every Copilot control. Web search policy, agent settings, connector permissions, sensitivity labels, DLP rules for Copilot and the agent registry are all configured inside one tenant. Many groups run several: after acquisitions, for legal entities in different countries, or for a separate test tenant.

The third video in this unit, "The Multi Tenant Copilot Trap: Mastering Global AI Governance", makes three points. There is no global AI admin center. Cross-tenant identity is not cross-tenant governance. And manual per-tenant management multiplies drift. The second and third points still hold. The first is partly outdated: since mid-November 2026 there is an All tenants view in the Microsoft 365 admin center, in public preview for agents, baselines and AI cost [2][3]. It does not remove tenant boundaries, though. Microsoft says "Centralized administration doesn't remove tenant boundaries" [2], and the preview covers only part of what the video lists.

The first video, "Microsoft Agent 365: Stop AI Agent Sprawl in Your Company", explains why agents pile up and how Agent 365 acts as a registry and control room. The second, "Stop! The SharePoint Knowledge Agent Isn't What You Think", covers a feature that has since been renamed and moved to different admin controls. Both are updated below.

## Three multi-tenant setups that are easy to mix up

Admins often say "we have an MTO" when they mean something else. The three setups solve different problems.

| Setup | What it does | Who uses it | Helps Copilot governance? |
|---|---|---|---|
| Multitenant organization (MTO) | Synchronizes users as B2B members so people find each other, use Teams and share files across up to 100 tenants; needs Entra ID P1 or higher in all tenants [5] | End users | Indirectly. It changes who can open content, not how Copilot is configured |
| Microsoft Entra Tenant Governance | Discovery of related tenants, administrative access across tenants and configuration monitoring [4] | Enterprise admins | Yes. It is the enterprise prerequisite for the All tenants view [1] |
| GDAP in Partner Center | Granular delegated admin roles for a partner in customer tenants [1] | Partners and managed service providers | Yes. It is the partner prerequisite for the All tenants view and for Lighthouse [1][14] |

Microsoft states that Tenant Governance and MTO "are complementary" and that the list of tenants in governance relationships "remains independent of the list of tenants within a multitenant organization" [4]. One more rule matters for groups that also use a partner: "Tenant Governance relationships can't coexist with GDAP relationships that are configured through Partner Center between the same two tenants" [4]. Decide early which model governs which tenant pair.

### What MTO means for Copilot users

MTO itself adds little to Copilot. Three points are documented:

- **Copilot in Teams for B2B members.** Licensed B2B members of an MTO can use Copilot in Teams channels and meetings hosted by another member tenant. The setting is on by default and is controlled in the Teams admin center under **Users** > **B2B member access**, or with `Set-CsTeamsMultiTenantOrganizationConfiguration -CopilotFromHomeTenant` [7]. It works only for B2B members, not external or federated users, and both organizations must allow each other in cross-tenant access settings [7].
- **"Anyone in my organization" links.** In an MTO, these links "can be redeemed by all MTO users, since they're B2B members" [6]. If a tenant has old organization-wide links, MTO widens who can open them, and so who Copilot can answer for. Run the oversharing checks from [unit 11](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/) before you join tenants.
- **No borrowed licenses.** "Multiple account access is no longer available. The policy setting is no longer active" [8]. It used to let users apply Copilot from one account to documents of another account. Users who work in two tenants need a license in the tenant whose content Copilot should use.

## The All tenants view in the Microsoft 365 admin center

Microsoft announced the new experience on November 17, 2026 [2]. The status of each part, as of December 2026 [2]:

| Capability | What it does | Status |
|---|---|---|
| Tenant switching | Move between authorized tenants without signing out | Generally available |
| Agent management | Cross-tenant agent inventory, install approved agents, manage settings, block agents | Public preview |
| Desired-state configuration | Baselines from Microsoft-recommended templates or your own settings, applied to tenants, with drift detection and correction | Public preview |
| AI cost management | AI consumption across tenants, drill-down per tenant, reusable spending policy templates | Public preview |

### Prerequisites

From Microsoft's agent management page, last updated November 9, 2026 [1]:

1. The governing tenant has an active relationship with at least one governed tenant. "Partners establish GDAP relationships in Partner Center. Enterprises establish governance relationships through Microsoft Entra Tenant Governance."
2. The signed-in admin has a supported delegated role in each governed tenant. "Access and available actions can differ by tenant if role assignments differ."
3. Licensing: "Viewing and managing agents across connected tenants requires no additional licenses. Viewing agent risk and activity requires a Microsoft Agent 365 license assigned to the end user."

Tenant Governance has its own options. A governed tenant "can always terminate the governance relationship", relationships can be given a lifetime from 1 to 730 days (preview), and multi-tier chains don't inherit: "If A governs B and B governs C, A doesn't automatically gain access to C" [4]. Tenant Governance "offers free, basic, and premium capabilities"; check Entra licensing for the features you need [4].

### Roles per governed tenant

| Delegated role | View inventory | Add, install, block, change availability |
|---|---|---|
| AI Administrator | Yes | Yes |
| Global Administrator | Yes | Yes |
| Global Reader | Yes | No |

Source: [1]. Use AI Administrator for daily work and keep Global Administrator for emergencies. A central security team that only needs to watch can work with Global Reader.

### What you can do across tenants

Sign in with an account in the governing tenant and select **All tenants** > **Agents** [1]. The preview supports [1]:

- **View** a consolidated inventory, risky agents and the tenants each agent is assigned to, with tenant-level details, Security and compliance, and Activity.
- **Add** a custom agent to the inventory. This "doesn't automatically install the agent in other tenants."
- **Install** to **All tenants** or **Specific tenants**.
- **Block**. "Blocking is applied separately in each selected governed tenant." Tenants where you only have read access stay visible, but the block is not applied there.
- **Export** activity to CSV.

The block rule matters in an incident. If your role in one subsidiary is Global Reader, a cross-tenant block silently skips that tenant. Check role coverage before you need it.

### Honest limits of the preview

Microsoft's own wording: baselines cover "only supported tenant-wide settings", agent actions are limited to supported agents and your delegated permissions, and availability "may vary by eligibility, licensing", roles, geography and rollout status [2]. The configuration and cost pages add, as of December 2026 [3][16]:

- The settings a baseline can hold "depend on the configuration resources that the service supports". Microsoft's examples include Copilot, Entra, Exchange, Intune, Security & Compliance and Teams, and a tenant can have several assigned baselines [3].
- Delegated access through GDAP or Tenant Governance is not enough on its own. You also need the fine-grained permissions of each workload in the baseline [3].
- Drift is fixed per tenant: you review expected and actual values, select settings and choose **Fix drifts** [3]. Status reflects the last monitoring run, and the monitoring cadence is not yet published [3].
- AI cost templates are copied into an independent spending policy in each selected tenant. Later template edits don't reach existing policies, and an apply can succeed in some tenants and fail in others [16].

Microsoft's pages don't yet describe bulk remediation across tenants, app-only automation or where these operations appear in the audit log. Test those points in your own pilot before you rely on them.

## Agent sprawl starts inside each tenant

Cross-tenant tools only show what each tenant already tracks. The first video's message, an inventory before any rule, applies to each tenant first.

In every tenant, the agent registry under **Agents** > **All agents** lists agents with filters for status, publisher type, channel, platform and data source, and can export the list to Excel or CSV with more than 30 details per agent [15]. Agent 365 adds owner, usage and risk per agent, Agent Map, a fast block and Copilot Credits cost management by user, group, agent and service [11]. As of December 2026, Agent 365 "is generally available for the Commercial segment on a per user basis", and "at least one user must be licensed with a qualifying Microsoft Agent 365 license to enable Agent 365" [11].

The video quotes a standalone price per user and says Agent 365 is included in Microsoft 365 E7. Microsoft's licensing FAQ confirms both: Agent 365 is part of Microsoft 365 E7 (list price $99 per user per month) and is also sold standalone at a list price of $15 per user per month [17]. Your agreement price may differ.

How to configure agent access, sharing, ownerless agent rules and Copilot Studio data policies in one tenant is covered in the Copilot course article [Copilot agent governance: how to control agents and their risks](https://www.m365.fm/learn/course/copilot-productivity-professional/control-copilot-agents-risks/). For multi-tenant work, the point is different: write those settings down once, as a standard, and apply the same values everywhere.

### Builder zones as part of the standard

Microsoft's Copilot Studio guidance uses three zones [13]:

| Zone | Who builds | Key controls |
|---|---|---|
| 1: Citizen development | Anyone, with Agent Builder and SharePoint agents | "Only Microsoft 365 and Power Platform connectors. Agents run in user's context only." Sharing scoped to the maker |
| 2: Partnered development | IT-approved makers in Copilot Studio | Advanced connector policies, admin-approved environments, ALM pipelines, "IT-admin approval to publish agents" |
| 3: Professional development | Pro developers with Copilot Studio or Microsoft Foundry Agent Service | Strongest controls, standard ALM, Purview |

At tenant level, data policies can allow or block unauthenticated usage, channels, knowledge sources, connectors and publishing of generative AI agents [13]. In a multi-tenant group, the zone definitions belong in the hub standard. Each tenant then maps its environments to the zones.

## Agents that cross tenant boundaries

Most agents live and run in one tenant. Two features change that, and both need a decision in the hub standard.

### Copilot Studio multitenant mode (preview)

"Copilot Studio now supports multitenant mode. This new support allows an agent to be used in a different Microsoft Entra tenant than the tenant that hosts it" [9]. The *host* tenant builds, runs and pays for the agent. The *client* tenant only uses it in Microsoft Teams or Microsoft Copilot and needs no Power Platform infrastructure [9].

As of December 2026, the page is prerelease documentation and lists these limits [9]:

- Only host tenants with a full Copilot Studio license can use it.
- "Multitenant mode doesn't yet support end-user authentication."
- Conversation transcripts are turned off to protect the client tenants.
- Custom connectors, computer use, agent flows, MCP tools, group conversations, guest users and Microsoft 365 standard connectors are not supported.
- Multi-geo isn't supported; agents are hosted in one Dataverse region and "data-residency compliance remains the partner's responsibility."
- GCC and GCC High aren't supported.

For governance, the host carries the risk. "Host tenants are responsible for the billing", "data policies still run on the host tenant", and fast adoption through the Teams Store "can cause unexpected billing" [9]. Microsoft recommends a separate test tenant [9].

Without end-user authentication, a multitenant agent can't use per-user permissions. Use it for public reference content only, such as a group-wide IT FAQ, not for HR or finance data.

### Power Platform tenant isolation

Tenant isolation controls cross-tenant connections for Entra ID-based connectors in Power Platform. It is **off** by default, which means a user with valid credentials in tenant B can connect to it from tenant A [10]. To turn it on: Power Platform admin center > **Security** > **Identity and access** > **Tenant isolation** > **Restrict cross-tenant connections**, then **Add exceptions** with direction and tenant ID [10]. The allow list holds up to 500 rules, and the Azure DevOps connector is not covered [10].

Copilot Studio's documentation links the two: when tenant isolation is on, "the tenant is isolated and you can't use multitenant mode", unless an allow list permits the specific tenants [9]. In a group, the hub decides which tenant pairs may exchange data in which direction, and every spoke sets the same exceptions.

## Copilot in SharePoint, formerly the Knowledge Agent

The second video calls it the SharePoint Knowledge Agent and describes a preview in SharePoint Premium. As of December 2026, Microsoft calls it Copilot in SharePoint. General availability began rolling out on September 30, 2026, and capabilities might reach your tenant later [12]. Three things changed since the video:

**Licensing.** Understanding, creating and organizing content is included with the Microsoft 365 Copilot license. Work across large content sets, creating whole sites and solutions, multistep AI workflows, real-time Autofill, image generation and analytics need Copilot Credits through a spending policy [12]. The path: **Copilot** > **Cost management** > **Add spending policy**, then under **Agents and services** select **Advanced work in SharePoint** [12]. In a multi-tenant group, this is one of the spending policies to template centrally.

**Admin controls.** "Existing settings are honored until November 1, 2026." After that date, "manage availability by using Site AI settings and Restricted Content Discovery," and the `KnowledgeAgentScope` PowerShell parameters are retiring [12]. If the video or an old runbook tells you to run `Set-SPOTenant -KnowledgeAgentScope`, that is no longer the control.

**Restricted Content Discovery wins.** "If it's enabled on a site, Copilot in SharePoint and AI actions don't appear on that site. This rule applies regardless of your other availability settings" [12]. Site owners choose the header agent, can hide the Copilot button from visitors and enable advanced document processing under **Settings** > **Site AI** [12].

The video's containment advice still fits: start with pilot libraries, watch column creation, and train people to review every suggested column and rule before they accept it. Copilot in SharePoint is not supported in GCC, GCC High, DoD, air-gapped clouds or 21Vianet [12], which matters for groups with a government tenant.

## A hub-and-spoke operating model

The third video proposes a hub-and-spoke model. It is advice, not a Microsoft feature, but the new tools make it easier to run. This is our version, mapped to the tools above.

### 1. Hub standards

One central team writes and owns the baseline:

- Copilot settings: web search decision, agent and plugin access by publisher type, sharing scope, ownerless agent rules.
- Builder zones and the Copilot Studio data policy per zone [13].
- Connector rules: who approves a new source, no "everyone" permissions without a reason (see unit 19).
- Cross-tenant rules: tenant isolation exceptions [10] and whether multitenant mode is allowed [9].
- Spending policy templates, including **Advanced work in SharePoint** [12].
- Sensitivity labels and Copilot DLP rules.

### 2. Spoke execution

Each tenant applies the baseline. Where the All tenants view supports a setting, assign it as a baseline and watch drift [2]. Where it doesn't, apply it with scripts or a documented checklist, so the result is comparable. Local admins keep control of local exceptions, written down with an expiry date.

### 3. Rollout gates

A tenant gets more Copilot licenses or agent publishing rights only after it passes checks:

| Gate | Check | Where |
|---|---|---|
| Audit | Unified audit log on | Purview, per tenant |
| Oversharing | Overshared sites below an agreed threshold; organization-wide links reviewed | SharePoint Advanced Management (unit 11) |
| Labels | Label taxonomy published, default labels on key libraries | Purview (unit 13) |
| Agents | Every agent has an owner; ownerless rules on | Agent registry [15] |
| Connectors | No unexplained "everyone" connections | Your connections (unit 19) |
| Role coverage | Hub has AI Administrator or Global Reader in the tenant | Tenant Governance or GDAP [1] |

### 4. Shared metrics

Every tenant reports the same five numbers each month:

1. Overshared sites.
2. Agents without owners.
3. Agents blocked in the period, and why.
4. Copilot DLP matches.
5. Copilot Credits spent against the spending policy.

The All tenants view can give some of these centrally (agent inventory, AI cost) [2]. The rest comes from each tenant's reports.

## Partners: Lighthouse and GDAP

Managed service providers have a separate path. Microsoft 365 Lighthouse shows **Copilot insights** across customer tenants: an Opportunities tab with Copilot-eligible licenses, and an Adoption tab with active user rate, Copilot licenses and unassigned licenses over six months [14]. It needs GDAP for each customer and roles such as License Administrator or Global Reader for opportunities, and Reports Reader or similar for adoption [14]. Unit 2, [Microsoft 365 Lighthouse and Partner Center](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-lighthouse-partner-center/), covers GDAP setup.

The All tenants view in the admin center now also accepts partners with GDAP relationships [1]. Lighthouse remains the place for adoption and licensing insights; the admin center view is where agents, baselines and AI cost are managed.

## Worked example: a group with four tenants

A manufacturing group runs four tenants: headquarters, two acquired companies and a test tenant. Each acquired company built its own agents in 2026. Nobody knows how many exist.

**Month 1: relationships and roles.** The headquarters tenant sets up Tenant Governance relationships with the three other tenants, not an MTO, because the goal is administration, not collaboration [1][4]. The hub team gets AI Administrator in the test tenant and the smaller subsidiary, and Global Reader in the larger one, where the local IT lead wants to keep change rights.

**Month 1: inventory.** In **All tenants** > **Agents**, the hub sees 212 agents. Forty have no owner. Six in the larger subsidiary show risk signals, but risk data appears only where Agent 365 licenses are assigned [1].

**Month 2: standard.** The hub writes the baseline: Agent Builder sharing to specific users, ownerless agent rules on, external publishers off, zones mapped to environments [13]. The supported settings go into a baseline, assigned to the three tenants where the hub has change rights [2]. The larger subsidiary applies the same values by hand, because the hub only has read access there.

**Month 2: incident drill.** The hub tries to block a test agent in all tenants. The block works in three and is skipped in the subsidiary with Global Reader, as documented [1]. Lesson: the incident runbook names the local admin for that tenant.

**Month 3: gates.** The smaller subsidiary asks for 200 more Copilot licenses. It fails the oversharing gate: 300 sites with organization-wide links. The licenses wait until the SAM site access review is done.

**Result after three months:** one agent inventory, one baseline, one documented gap, and a monthly report with the same five numbers per tenant.

## Common mistakes

- **Building an MTO to govern Copilot.** MTO is for collaboration. Governance needs Tenant Governance or GDAP [1][4].
- **Assuming a cross-tenant block reaches every tenant.** It skips tenants where you only have read access [1].
- **Expecting baselines to cover everything.** Only supported tenant-wide settings are included [2]. Keep a list of what you still apply by hand.
- **Using Global Administrator for daily cross-tenant work.** AI Administrator can do everything the preview offers for agents [1].
- **Joining tenants before cleaning up links.** Organization-wide links become redeemable for all MTO users [6].
- **Hosting a sensitive agent in multitenant mode.** It has no end-user authentication yet [9].
- **Running old Knowledge Agent PowerShell.** The controls retired on November 1, 2026 [12].
- **Forgetting the bill in multitenant mode.** The host pays for every client tenant's usage [9].

## Limits and licensing as of December 2026

- All tenants view: tenant switching GA; agent management, desired-state configuration and AI cost management in public preview [2].
- Cross-tenant agent management: no extra license; agent risk and activity need Agent 365 user licenses [1].
- Agent 365: GA per user in the Commercial segment; at least one qualifying license enables it [11]; list price $15 per user per month standalone, included in Microsoft 365 E7 at $99 [17].
- Tenant Governance: free, basic and premium capabilities; several features in preview [4].
- MTO: up to 100 tenants, Entra ID P1 or higher in all tenants, same cloud only [5][6].
- Copilot Studio multitenant mode: public preview, full Copilot Studio license in the host, no end-user authentication, single Dataverse region [9].
- Tenant isolation: off by default, up to 500 allow-list rules [10].
- Copilot in SharePoint: GA rollout from September 30, 2026; advanced work billed in Copilot Credits [12].
- Multiple account access: no longer available [8].

## FAQ

### Can I manage Copilot agents across multiple tenants?

Yes, in public preview as of December 2026. In the Microsoft 365 admin center, select **All tenants** > **Agents** to view, add, install and block agents across governed tenants [1].

### Do I need a multitenant organization (MTO) to manage tenants centrally?

No. Microsoft says Tenant Governance "isn't the same as Multitenant Collaboration (MTO)". Enterprises use Tenant Governance relationships; partners use GDAP [1].

### Is there a global admin center for Microsoft 365 Copilot?

Partly. The All tenants view gives central agent management, baselines and AI cost in preview, but Microsoft says it "doesn't remove tenant boundaries", and not every setting is supported [2].

### What license do I need for multi-tenant agent management?

None for viewing and managing agents. Agent risk and activity need Agent 365 licenses assigned to end users [1].

### Can a Copilot Studio agent be used in another tenant?

Yes, with multitenant mode, in preview. The host tenant builds and pays for the agent; users in the client tenant use it in Teams or Microsoft Copilot. End-user authentication isn't supported yet [9].

### What replaced the SharePoint Knowledge Agent?

It is now Copilot in SharePoint. Since November 1, 2026, availability is managed with Site AI settings and Restricted Content Discovery instead of `KnowledgeAgentScope` [12].

### Can users in a multitenant organization use Copilot in another tenant's meetings?

Licensed B2B members can use Copilot in Teams meetings and channels of another MTO tenant. It is on by default and both tenants must allow each other in cross-tenant access settings [7].

## Conclusion and next steps

Multi-tenant Copilot governance used to mean logging in to each tenant and hoping the settings matched. Since November 2026, the All tenants view gives a shared agent inventory, baselines and AI cost in one place, but in preview, with limited settings and only where your delegated roles reach. Tenant boundaries remain. What works is a hub-and-spoke model: one written standard, applied in every tenant, with rollout gates and the same monthly numbers.

Next steps:

1. List your tenants and decide for each pair: Tenant Governance, GDAP or neither [1][4].
2. Check your delegated role in each tenant. Read-only tenants need a local runbook [1].
3. Export the agent registry of each tenant and count agents without owners [15].
4. Decide whether multitenant mode and cross-tenant connections are allowed at all [9][10].
5. Replace any old Knowledge Agent scripts with Site AI settings and Restricted Content Discovery [12].

This is the last unit of the course. If you skipped ahead, the units most relevant here are [SharePoint Advanced Management](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-advanced-management/), [Copilot admin settings](https://www.m365.fm/learn/course/m365-administration-professional/copilot-admin-settings/) and [Copilot security and permissions](https://www.m365.fm/learn/course/m365-administration-professional/copilot-security-permissions/). When you are ready, take the [final test](https://www.m365.fm/learn/course/m365-administration-professional/test/) on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/) to earn your M365.FM certificate.

Related reading on m365.fm: [Microsoft 365 tenant management for multiple tenants](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-tenant-management-multiple-tenants/), [Preventing agent sprawl in Microsoft 365](https://www.m365.fm/community/u/mirko-p/blog/preventing-agent-sprawl-in-microsoft-365/), [Agent 365 and Microsoft Entra Agent ID explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/), and the glossary entries [Microsoft Entra Tenant Governance](https://www.m365.fm/entity/microsoft-entra-tenant-governance/), [Microsoft Agent 365](https://www.m365.fm/entity/agent-365/), [Power Platform tenant isolation](https://www.m365.fm/entity/power-platform-tenant-isolation/) and [SharePoint Knowledge Agent](https://www.m365.fm/entity/sharepoint-knowledge-agent/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Manage agents across multiple tenants in the Microsoft 365 admin center (public preview; last updated November 9, 2026). Microsoft Learn (Agent 365). https://learn.microsoft.com/en-us/microsoft-agent-365/admin/agent-multi-tenant (S)
2. Multi-tenant management: Tenants, agents, and AI spend in one place (November 17, 2026). Microsoft 365 Blog, Microsoft Tech Community. https://techcommunity.microsoft.com/blog/microsoft_365blog/multi-tenant-management-tenants-agents-and-ai-spend-in-one-place/4573372 (S)
3. Manage configurations across multiple tenants (preview; last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/multi-tenant/configure-multi-tenant (S)
4. Microsoft Entra Tenant Governance FAQ (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/tenant-governance/faq (S)
5. Plan for multitenant organizations in Microsoft 365 (last updated March 31, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/enterprise/plan-multi-tenant-org-overview (S)
6. Multitenant organization FAQ. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/enterprise/multitenant-org-faq (S)
7. Copilot for B2B members in multitenant organizations (Teams; last updated February 12, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftteams/copilot-mto (S)
8. Multiple account access to Copilot for work and school documents (feature no longer available; last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/multiple-account-access (S)
9. Overview of multitenant mode in Copilot Studio (preview; last updated October 29, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/multi-tenant-overview (S)
10. Restrict cross-tenant inbound and outbound access (Power Platform tenant isolation; last updated December 16, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/cross-tenant-restrictions (S)
11. Overview of Microsoft Agent 365 (last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-agent-365/overview (S)
12. Get started with Copilot in SharePoint (last updated September 25, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/knowledge-agent-get-started (S)
13. Implement a zoned governance strategy (Copilot Studio guidance; last updated January 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-gb/microsoft-Copilot-studio/guidance/sec-gov-phase2 (S)
14. Overview of Copilot insights in Microsoft 365 Lighthouse (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/lighthouse/m365-lighthouse-copilot-insights-overview (S)
15. Agent registry in the Microsoft 365 admin center (last updated November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-registry (S)
16. Manage Copilot costs across multiple tenants (last updated November 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/multi-tenant/manage-costs-across-multiple-tenants (S)
17. Licensing FAQ: Microsoft Agent 365 (list prices for Agent 365 standalone and Microsoft 365 E7; no date shown). Microsoft Licensing. https://www.microsoft.com/licensing/faqs/122 (S)

Competitor pages read for the competitive analysis (not cited in the article): blog.admindroid.com "Multi-Tenant Agent Management in Microsoft 365 Admin Center", michev.info "Multi-tenant management for Agent 365, Copilot and Microsoft 365" (S).

# Editorial notes

- Course: M365 Administration Professional (`m365-administration-professional`), unit 20 "Agent governance across tenants", last unit; conclusion points to the final test `https://www.m365.fm/learn/course/m365-administration-professional/test/` instead of a next unit. Videos: oGyQASHkpko "Microsoft Agent 365: Stop AI Agent Sprawl in Your Company" (no English summary in repo; German transcript quotes a standalone per-user price and E7 inclusion; confirmed with Microsoft's licensing FAQ [17]: $15 standalone, included in E7 at $99 list), Wj96s6123TY "Stop! The SharePoint Knowledge Agent Isn't What You Think" (Knowledge Agent preview in SharePoint Premium; now Copilot in SharePoint, GA rollout, credits split and post-November 1, 2026 controls [12]), CXbapDxGRmE "The Multi Tenant Copilot Trap Mastering Global AI Governance" ("no global AI admin center" partly outdated since the November 2026 All tenants preview [2]; hub-and-spoke and rollout gates still valid as advice).
- Boundaries: single-tenant agent settings, ownerless rules, Copilot Studio data policies and Entra Agent ID are in the Copilot course article `control-copilot-agents-risks` (linked, not repeated). Connectors and lists in unit 19. GDAP setup in unit 2.
- Deviation from the big guide (Unit 20): the guide says no cross-tenant control plane is described; corrected with the All tenants preview [1][2][3][16]. Added Tenant Governance vs MTO vs GDAP [1][4], MTO link redemption [6], Copilot for B2B members [7], Copilot Studio multitenant mode [9], tenant isolation [10], Lighthouse Copilot insights [14], registry export [15].
- All sources are Microsoft pages after Round A. The Message center post MC1558024 (read in Round 1 through a third-party archive) and the michev.info review were replaced by Microsoft Learn pages [3][16].
- Our recommendation, not from a source: hub-and-spoke details, rollout gate table, five metrics, worked example (illustrative numbers), "public reference content only" advice for multitenant mode.
- Volatile: preview status of all All tenants features [2]; Tenant Governance licensing tiers [4]; Agent 365 licensing [11]; multitenant mode limits [9]; Copilot in SharePoint rollout and billing [12]. Recheck at GA of multi-tenant management.
- Dates: [7] body says February 12, 2025, metadata February 4, 2026. [6] showed no date in what was read.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 20 section of `microsoft-365-governance-guide.md`, English video summaries of Wj96s6123TY and CXbapDxGRmE, and the German transcript of oGyQASHkpko.
- 16 sources opened today (12 Microsoft Learn, 1 Microsoft Tech Community, 1 Message center archive, 1 third-party review, plus 1 competitor page). Re-verified from the guide: [5], [8], [11], [12], [13]. New: [1] to [4], [6], [7], [9], [10], [14] to [16].
- Internal links checked in repo data: course page (3x), final test URL (from the task brief), units 2, 11, 17, 18, 19; Copilot course unit 18 `control-copilot-agents-risks` (artikel-slugs.txt); blog keys in data/sidebar_related.json (microsoft-365-tenant-management-multiple-tenants, preventing-agent-sprawl-in-microsoft-365, agent-365-and-entra-agent-id-explained); entities microsoft-entra-tenant-governance, agent-365, power-platform-tenant-isolation, sharepoint-knowledge-agent, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4,288.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-opened [1], [2]; new Microsoft sources [3], [16], [17]. Confirmed: tenant switching GA; agent management, desired-state configuration and AI cost management in public preview [2]; prerequisites, licensing, roles table and block behavior [1].
- Corrected: tenant-boundary quote now matches [2] ("Centralized administration doesn't remove tenant boundaries"). Removed the third-party claim "one baseline per tenant": Microsoft says a tenant can have multiple assigned baselines [3].
- Replaced sources: Message center archive (mc.merill.net) by the Learn configuration page [3]; michev.info review by the Learn cost management page [16]; the MC rollout window and the reviewer-only claims (delegated-only APIs, Lighthouse audit split, Lighthouse baseline replacement, no Agent Map) were dropped and turned into an open test list.
- Agent 365 pricing added from Microsoft's licensing FAQ [17]: $15 per user per month standalone, included in Microsoft 365 E7 at $99 (list prices).
- Word count (`wc -w`, H1 to end of conclusion): 4,403.

### Round B: critic/SEO/expert 2026-12-04

- Checked short answer against the main keyword, meta title (58) and description (150), 7 FAQs, course page linked twice, Updated line, About box, previous link (unit 19) and the final test link in About box and conclusion: all correct.
- Overlap with `control-copilot-agents-risks.md`: single-tenant agent settings are linked, this unit stays with the multi-tenant standard. No text changes.
- Word count unchanged: 4,403.
