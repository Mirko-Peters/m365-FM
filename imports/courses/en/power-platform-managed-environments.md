# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Platform Managed Environments: Governance Guide (52 characters) |
| Meta description | Power Platform Managed Environments in practice: environment groups, routing, data policies, the February 2027 license block and a Purview GRC agent. (150 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/` |
| Main keyword | Power Platform Managed Environments |
| Search intent | Practical and commercial investigation: "What do Managed Environments give me, what do they cost in licenses, and how do I roll them out across many environments without blocking users?" Audience: Power Platform admins, Microsoft 365 admins who inherited the Power Platform admin center, CoE leads |
| Secondary keywords | Managed Environments licensing, environment groups and rules, environment routing, developer environment deprecation, Power Platform governance at scale, data policies, CoE Starter Kit replacement, Power Platform audit logs Purview, GRC agent Power Automate |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,010 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Power Platform Managed Environments governance environment strategy data policies 2026". Microsoft Learn dominates: the Managed Environments overview, "Managed governance", the white paper "Activating Managed Environments", the environment strategy guidance and environment groups pages. A practitioner series on dev.to ("Power Platform governance: a practitioner's reference") and the 2022 launch post on the Power Platform blog follow.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "Managed Environments overview" (updated October 16, 2026) | 800 | complete feature list, developer environment deadline | no rollout order; licensing only in two sentences |
| learn.microsoft.com white paper "Activating Managed Environments" | long | phased activation advice | not dated for the 2026/2027 license enforcement; no audit pipeline |
| learn.microsoft.com "Managed governance" | 1,000 | maps features to governance goals | concept page; no steps, no costs |
| dev.to practitioner reference (search result only) | n/a | community view | not opened in depth |

**Gaps this article fills:** No ranking page combines the three things an admin must decide this winter: the license enforcement that blocks unlicensed users from February 2027, the deadline of December 15, 2026 for unmanaged developer environments, and a rollout order for environment groups and routing. None shows how to replace the CoE Starter Kit or how to build an audit-based governance report with Purview and Power Automate. Dataverse row and column security is unit 7; the beginner-level data policy basics are in the sister course, so data policies appear here only as part of the rollout.

---

# Power Platform Managed Environments: Governance at Scale Without Blocking Your Makers

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Managed Environments are "a suite of premium capabilities that allow admins to manage Power Platform at scale with more control, less effort, and more insights" [1]. They add environment groups with central rules, sharing limits, usage insights, pipelines, Solution Checker enforcement, IP firewall and more to any environment type [1]. The price is licensing: every user who runs an app or flow in a managed environment needs a premium license or capacity, and from February 2027 unlicensed users are blocked [2]. Roll them out environment group by environment group, after a license check.

> **Key takeaways**
> - Unmanaged developer environments are deprecated. New ones cannot be created since November 15, 2026, existing ones are suspended starting December 15, 2026 [3] and deleted starting January 15, 2027 [13]. Enable Managed Environments on any developer environment you want to keep before December 15, 2026 [1].
> - From February 2027, "an appropriate license is strictly required for a user to open an app in a managed environment" [2].
> - Environment groups act like folders with rules. Published rules lock the setting in every member environment, and "per-environment exceptions aren't currently supported" [4].
> - Environment routing sends makers to their own managed developer environment instead of the default environment. It is off by default [5].
> - The CoE Starter Kit "is no longer actively maintained" [8]. Use Inventory, Usage, Monitor and Actions in the admin center instead.
> - Power Platform activity lands in Microsoft Purview audit, but only for production environments and only after you turn it on per environment [9].

> **About this unit:** This is unit 8 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers environments, data policies, Managed Environments and an audit-based governance agent. The previous unit covers [Dataverse security roles and the layers around them](https://www.m365.fm/learn/course/power-platform-advanced/dataverse-security-roles/). The next unit covers [flows that never fail silently](https://www.m365.fm/learn/course/power-platform-advanced/power-automate-error-handling/).

## Why governance at scale needs a different tool

Governance is the topic most teams skip until something breaks. The first video in this unit, "Power Platform Governance: The Secret to Scalable Low-Code" (about 15 minutes), uses a good picture: a guardrail on a mountain road does not slow you down; it is the reason you can take the curve fast. It explains environments, data policies and ownership in plain words, and makes one point that matters for this article: a rule that nobody understands is a rule people work around.

The second video, "AI GRC Agent with Purview, Power Automate & Copilot Studio", replaces manual governance, risk and compliance reporting in Excel with an agent. Purview supplies the audit data, Power Automate filters and scores events on a schedule, and Copilot Studio writes the summary. We use that pattern at the end of this article.

What has changed since many governance videos were recorded:

| Then | As of December 2026 |
|---|---|
| Install the CoE Starter Kit for inventory and alerts | Kit no longer maintained; use admin center Inventory, Usage, Monitor and Actions [8] |
| Makers get unmanaged developer environments with the Developer Plan | Only managed developer environments, one per user; unmanaged ones suspended from December 15, 2026 [3] |
| Managed Environments as an optional extra | Licensing enforced: unlicensed users blocked from February 2027 [2] |
| "DLP policies" | The admin center says "data policies" [7] |

## What Managed Environments add

Microsoft lists these features, noting the list "isn't limited to" them [1]:

| Area | Features [1] |
|---|---|
| Scale and structure | Environment groups, default environment routing, administer the catalog |
| Sharing and access | Limit sharing, conditional access on individual apps, control which apps are allowed in the environment |
| Quality and ALM | Pipelines in Power Platform, Solution Checker, maker welcome content, app descriptions with Copilot |
| Visibility | Weekly usage insights, export data to Azure Application Insights |
| Data protection | Data policies, data policies for desktop flows, masking rules |
| Network and keys | IP firewall, IP cookie binding, Virtual Network support, customer-managed key, Lockbox |
| Recovery | Extended backup |

Microsoft's "managed governance" framework groups the same tools by goal: manage at scale (environment groups, rules, delegated admin), environment strategy (routing, maker welcome), reactive governance (Actions page and recommendations), full visibility (inventory, environment explorer, weekly digest) and capacity and cost management [6]. That grouping is a useful agenda for a governance team.

## Licensing first: the February 2027 rule

Managed Environments are included with standalone Power Apps, Power Automate, Copilot Studio, Power Pages and Dynamics 365 licenses [1]. The catch is the other direction. "When you activate managed environments in an environment, all active usage requires one of these standalone licenses or pay-as-you-go meters" [2].

| Usage | What covers it [2] |
|---|---|
| A user runs an app | Power Apps Premium, Power Automate Premium or a qualifying Dynamics 365 Enterprise license, or per-app capacity (app passes) allocated to the environment |
| A user runs a cloud flow | The same user licenses, or a per-flow plan such as Flow per business process |
| Flows triggered from an app or agent | Covered by the Power Apps or Copilot Studio standalone license in that context |
| Per-app pay-as-you-go meter | Power Apps usage only; flows need their own coverage |
| Developer Plan | Not an entitlement for running assets in a managed environment |
| Trial licenses | Allowed, but only for 30 days |

**Enforcement timeline as of December 2026 [2]:**

| Date | What happens |
|---|---|
| March 2026 | Admin notifications in the Message center and admin center |
| June 2026 | In-app notifications for end users, from Informational to Warning to Error, each stage after 7 days without a license |
| February 2027 | Unlicensed users are blocked: "You need a Power Apps license to use this app" |

Apps are not removed, and access returns once a license is detected [2]. Users can select **Request License**. Requests appear in the Power Platform admin center under **Actions** > **Recommendations** and in the Microsoft 365 admin center under **Billing** > **Licenses** > **Requests** [2].

**Find affected users now:** run the report **Users requiring licenses in Managed Environments** under **Licensing** > **Power Apps** > **Summary** > **Download report** [2].

**Budget note:** Power Apps Premium rises from $20 to $22 per user per month, and the 2,000-seat tier from $12 to $14, for new purchases and renewals from January 1, 2027 [11]. Existing subscriptions keep their price until the end of the term [11]. If the report shows hundreds of unlicensed users, the decision per app is: license the users, move the app to an unmanaged environment, or retire the app.

## How to turn on Managed Environments

You need the Power Platform Administrator or Dynamics 365 Administrator role. Environment admins and delegated admins can't change the setting [14].

1. Power Platform admin center > **Manage** > **Environments**.
2. Select the ellipsis (**...**) next to the environment, then **Enable Managed Environments** (or **Edit Managed Environments** if it is already managed).
3. Configure the settings and select **Enable** [14].

Production, sandbox and trial environments need Dataverse; developer environments don't. Copy and restore need the same Managed Environments setting on source and target. Turning it off again is documented only through PowerShell, and only when no Managed Environments capability is in use [14]. Adding an environment to an environment group can also upgrade it [4].

## Environment strategy before features

Managed Environments work on any environment type, but the strategy decides where you turn them on. The environment types and their control level [3]:

| Environment | Control | Use for | Managed? |
|---|---|---|---|
| Default | Limited | Personal productivity only | Yes, with strict sharing and a strict data policy |
| Developer | Limited | One maker's sandbox | Must be managed to survive December 15, 2026 [3] |
| Sandbox | Full | Test and user acceptance per solution | Yes, same group as production |
| Production | Full | Business-critical apps per solution or department | Yes |
| Trial | Full | 30-day experiments; creation can be restricted to admins [3] | Usually not needed |
| Dataverse for Teams | Limited | Deprecated; no new environments since November 15, 2026 [3] | Plan migration instead |

### The default environment

The default environment is shared by all users. Every new Power Apps user is added to its Maker role, and nobody is added to its Environment Admin role automatically [3]. You cannot delete it or back it up manually, it "doesn't provide any backup guarantees and shouldn't be used for production workloads", and Power Platform administrators are no longer automatically Dataverse System Administrators there [3]. Security groups cannot be assigned to it [12].

That leaves three levers for the default environment: a strict data policy, Managed Environments sharing limits and environment routing that keeps makers out in the first place.

### Developer environments: act before December 15, 2026

"New unmanaged developer environments can't be created starting November 15, 2026, and existing ones are suspended starting December 15, 2026" [3]. Each user can now create only one managed developer environment [3]. To keep an existing one, enable Managed Environments on it before December 15, 2026 [1]. Suspended unmanaged developer environments are deleted starting January 15, 2027 [13].

Today is eleven days before that date. Export the list of developer environments, ask owners which ones matter, enable Managed Environments on those, and let the rest go.

## Environment groups and rules

"Think of an environment group as a 'folder' for your environments" [4]. Groups can only contain managed environments; when you add an unmanaged environment with Dataverse, you can upgrade it as part of the step [4].

**Create a group [4]:**

1. Sign in to the Power Platform admin center as a tenant administrator.
2. Select **Manage** > **Environment groups** > **New group**.
3. Enter a name and description, then **Create**.
4. Open the group, select the **Rules** tab, adjust each rule and **Save**.
5. Select **Publish rules**. "Only published rules are enforced across environments."

Rules cover "security and sharing, AI feature enablement, data retention policies, and application lifecycle management (ALM)" [4]. Named examples are sharing limits, maker welcome content, Solution Checker, usage insights, backup retention and generative AI settings [4].

Three behaviors to plan around [4]:

- A published rule becomes **read-only** in every member environment. Local system administrators cannot override it.
- "Each environment can belong to only one group, and groups can't overlap or be nested."
- "Per-environment exceptions aren't currently supported." If one environment needs different rules, it needs a different group.

### A group design that works

These are our recommendations:

| Group | Members | Key rules |
|---|---|---|
| Personal development | Routed developer environments | Sharing limited to a few individuals, no security groups, Solution Checker on Warn, usage insights on |
| Department apps | Production and sandbox environments of one department | Sharing to security groups allowed, Solution Checker on Block for imports, maker welcome text with support contacts |
| Business-critical | Production environments of critical solutions | Pipelines required, longer backup retention, generative AI features only after review |

Keep the number of groups small. Each extra group is another set of rules to review.

## Environment routing: keep makers out of the default environment

Environment routing sends makers who open Power Apps, Power Automate or Copilot Studio to their own developer environment instead of the default one [5]. It is off by default, and only Power Platform admins can enable it [5].

**Turn it on [5]:**

1. Power Platform admin center > **Manage** > **Tenant settings** > **Environment routing**.
2. Under **Turn on environment routing for**, select the portals.
3. Select **New rule**, name it, and apply it to **Everyone** or to security groups.
4. Choose the **environment group** that new developer environments join.
5. Save, order the rules with the arrows, and save again. "The system evaluates the rules in order and applies the first matching rule."

What the routed environments look like [5]:

- They are managed by default and inherit the group's rules.
- Sharing is limited to five individuals with no security groups, Solution Checker is on **Warn**, usage insights are on.
- Makers get the admin role in their own environment. No environment-specific data policy is created; tenant-level policies apply.
- "A premium license isn't required for the creation or preview of an app or flow in a managed developer environment." Running it requires one.
- Developer environments "don't affect your tenant Dataverse quota."
- If creation fails, the maker lands in the default environment.

Power Pages is not supported by routing [5].

## Data policies in the rollout

Data policies sort connectors into **Business**, **Non-business** and **Blocked**. Connectors in one group cannot share data with connectors in another [7]. Our sister beginner course explains the basics; here is what matters at scale.

- **Path:** **Security** > **Data and privacy** > **Data policy** > **+ New Policy** [7].
- **Tenant versus environment:** tenant-level policies need the Power Platform Administrator role. Environment-level policies "can't override tenant-wide data policies", and environment admins cannot edit tenant policies [7].
- **Default group:** new connectors that Microsoft adds later go to the default group. Microsoft recommends **Non-business** [7].
- **Excluded environments** have no policy at all, so "apps and flows can use any set of connectors together in these environments" [7]. Never exclude production to fix a single app.
- **Enforcement on existing connections** is a separate step through PowerShell that disables violating connections [7]. Announce it before you run it.

**A layered starting set:**

| Policy | Scope | Business group | Blocked |
|---|---|---|---|
| Tenant baseline | All environments | Approved Microsoft 365 connectors | Consumer storage, social media, unknown HTTP |
| Default environment | Default only | Microsoft 365 core | Everything outside Microsoft 365 that can be blocked |
| Integration | Selected production environments | Dataverse, SQL Server, approved SaaS | Consumer services |

Unit 7 adds tenant isolation for cross-tenant connections, which data policies do not cover.

## Replacing the CoE Starter Kit

Many governance videos, including older ones on m365.fm, recommend installing the Center of Excellence (CoE) Starter Kit. As of December 2026, Microsoft says: "The Power Platform CoE Starter Kit is no longer actively maintained. Its core capabilities are part of the Power Platform admin center" [8]. Issues are no longer reviewed. The kit stays available but gets no new features [8].

| CoE scenario | Admin center replacement [8] |
|---|---|
| Govern all apps, flows and agents | **Inventory** |
| Track adoption, top resources and owners | **Usage** |
| Monitor health of heavily used resources | **Monitor** |
| Identify risks and enforce best practices | **Actions** (Power Platform advisor) |

For automation, Microsoft points to the Power Platform CLI, the Power Platform API, the inventory API and the Power Platform for Admins V2 connector [8]. A Center of Excellence is still a good idea as a team and a routine. It just does not start with installing the kit anymore.

## Build an audit-based GRC agent

The second video builds an agent that turns audit logs into a governance report. Here is the architecture with current documentation.

### Step 1: make sure the data exists

Power Platform activity from Copilot Studio, Dataverse and model-driven apps, Power Apps, Power Automate, Power Pages, connectors and the admin center can be logged to Microsoft Purview [9]. Three prerequisites [9]:

1. Allow `https://*.api.powerplatformusercontent.com` in your network.
2. In each production environment, turn on **Enable SAS Logging in Purview** under **Settings** > **Product** > **Privacy and Security**.
3. Configure Dataverse auditing for the environment.

"Microsoft Purview auditing solutions capture user activity logs only for production environments" [9]. Sandbox and developer activity is not in the report. Viewers need the **Audit Logs** or **View-Only Audit Logs** role [9].

### Step 2: pull the events on a schedule

The video uses a scheduled Power Automate flow. For a programmatic pull, the Microsoft Purview Audit Search API in Microsoft Graph lets you create a query with `POST /security/auditLog/queries` and filters such as `filterStartDateTime`, `filterEndDateTime`, `recordTypeFilters`, `serviceFilter`, `operationFilters` and `userPrincipalNameFilters` [10]. The query runs asynchronously and returns a status such as `notStarted`, `running` or `succeeded` [10].

Permissions are split by service. `AuditLogsQuery.Read.All` covers all services; narrower per-service permissions exist [10]. Use an app registration with application permission and least privilege, and keep the secret in a key vault, not in the flow. Queries are subject to tenant-level daily and concurrency limits [10].

### Step 3: filter, score and store

In the flow, after the query succeeds:

1. Parse the JSON records.
2. Apply risk rules, for example: a data policy changed, an environment created outside the request process, an app shared with a large group, a flow owner left the company.
3. Store each scored event in a Dataverse table or SharePoint list with date, actor, environment, rule and score.
4. Add retries and an error log. Unit 9 covers the try and catch pattern in detail.

### Step 4: let the agent write the report

A Copilot Studio agent reads the stored events and writes a weekly summary for the governance team, published to Teams or SharePoint. The video adds two guardrails we agree with: give the prompt a fixed structure (counts, top risks, open actions) and version the prompt, so a report from March and one from June are comparable. The agent writes prose; the numbers come from the table.

**Worked example.** A company with 40 environments runs the flow every Monday at 6:00. Last week it found 312 Power Platform events. Rules scored 9 as high: 4 apps shared with more than 100 users, 3 environments created without a ticket, 2 data policy edits. The agent's summary lists the 9 items with owners, and the team closes them in the Thursday governance call. The arithmetic is illustrative; the point is that humans review 9 items, not 312.

## A governance routine that lasts

| Rhythm | Task |
|---|---|
| Weekly | Read the usage insights digest; handle license requests; review the GRC report |
| Monthly | Review **Actions** recommendations, ownerless apps and flows; check capacity |
| Quarterly | Review data policies, environment group rules and security group membership of production environments |
| Before renewals | Compare premium licenses with real app users from the license report [2] |

Orphaned flows are a classic monthly item. Our community post [Orphaned Power Automate flows: find them and reassign ownership](https://www.m365.fm/community/u/mirko-p/blog/orphaned-power-automate-flows-reassign/) shows the steps.

## Rollout plan in six steps

1. **This week:** decide which developer environments to keep and enable Managed Environments on them before December 15, 2026 [1][3].
2. **License check:** download the license report, decide per app, and request budget at the 2027 prices [2][11].
3. **Groups:** create two or three environment groups and publish their rules [4].
4. **Routing:** turn on environment routing for a pilot security group, then everyone [5].
5. **Data policies:** tenant baseline, strict default environment policy, integration policy [7].
6. **Visibility:** turn on Purview logging in production environments and build the GRC flow [9][10].

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Enabling Managed Environments on the default environment without a license check | Unlicensed users blocked from February 2027 [2] | Run the license report first |
| Ignoring the developer environment deadline | Unmanaged developer environments suspended from December 15, 2026 [3], deleted from January 15, 2027 [13] | Enable Managed Environments on the ones to keep [1] |
| One environment group per team | Too many rule sets; no exceptions per environment [4] | Two or three groups by risk level |
| Routing turned on for everyone on day one | Surprised makers, support tickets | Pilot with a security group [5] |
| Excluding production from a data policy to fix one app | No policy at all there [7] | Environment-specific policy or app redesign |
| Building new governance on the CoE Starter Kit | Not maintained [8] | Inventory, Usage, Monitor, Actions |
| Expecting audit data from sandboxes | Purview logs production only [9] | Treat sandboxes through Inventory and rules |

## Limits and honest critique (as of December 2026)

- **Licensing drives the design.** Managed Environments are technically available everywhere, but each one turns every user into a premium license question [2].
- **No exceptions inside a group** [4]. Real organizations always have one environment that needs something different.
- **No easy way back.** Turning Managed Environments off requires PowerShell and no active capability [14], so pilot on one group first.
- **Audit coverage** is limited to production environments [9], and licensing and retention details for Purview audit sit in separate documents.
- **Some pages are older than their features.** The environment groups page shows a last update in December 2025 [4]. Check the admin center before you plan around a missing rule.

## FAQ

### What are Managed Environments in Power Platform?
A set of premium governance capabilities, such as environment groups, sharing limits, usage insights, pipelines and IP firewall, that admins can turn on for any environment type [1].

### Do users need a premium license in a Managed Environment?
Yes. Every user who runs an app or cloud flow needs Power Apps Premium, Power Automate Premium, a qualifying Dynamics 365 license, or the environment needs per-app or per-flow capacity. Unlicensed users are blocked from February 2027 [2].

### What happens to my developer environment on December 15, 2026?
Unmanaged developer environments are suspended starting December 15, 2026. Enable Managed Environments on it before then to keep it [1][3].

### How do I enable Managed Environments?
In the Power Platform admin center, open **Manage** > **Environments**, select the ellipsis next to the environment and choose **Enable Managed Environments**. You need the Power Platform Administrator or Dynamics 365 Administrator role [14].

### What is an environment group in Power Platform?
A folder for managed environments with central rules. Published rules lock settings in all member environments, and each environment belongs to one group only [4].

### How do I stop makers building in the default environment?
Turn on environment routing so makers land in their own managed developer environment, and apply a strict data policy and sharing limits to the default environment [5][7].

### Is the CoE Starter Kit still supported?
It is available but no longer actively maintained. Microsoft recommends Inventory, Usage, Monitor and Actions in the Power Platform admin center [8].

### Where do I find Power Platform audit logs?
In Microsoft Purview audit, after you turn on logging per production environment. Developers can also query them through the Office 365 Management API or the Purview Audit Search API in Microsoft Graph [9][10].

## Conclusion and next steps

Governance at scale means rules that apply to many environments at once and data that shows whether the rules work. Managed Environments, environment groups and routing give you the first. Purview audit and a small scheduled flow give you the second. The constraint is licensing: from February 2027, a managed environment is a premium environment.

Next steps:

1. Save the developer environments you need before December 15, 2026.
2. Run the license report and decide per app.
3. Create two or three environment groups, then pilot routing.
4. Continue with [unit 9 on flows that never fail silently](https://www.m365.fm/learn/course/power-platform-advanced/power-automate-error-handling/), which hardens the flow pattern used in the GRC agent. For shipping solutions between the environments described here, see [unit 19 on ALM pipelines](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/), and for agent governance, [unit 14 on agent knowledge and governance](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-knowledge-sources/).

All units are on the [Power Platform Advanced course page](https://www.m365.fm/learn/course/power-platform-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked today.

1. Managed Environments overview (last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/managed-environment-overview (S)
2. Licensing requirements for Managed Environments (last updated September 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-licensing (S)
3. Environments overview (last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/environments-overview (S)
4. Environment groups (last updated December 16, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/environment-groups (S)
5. Environment routing (last updated October 6, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/default-environment-routing (S)
6. Managed governance overview (last updated September 18, 2025). Microsoft Learn. https://learn.microsoft.com/power-platform/admin/managed-governance (S)
7. Manage data policies (last updated April 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/prevent-data-loss (S)
8. Microsoft Power Platform CoE Starter Kit (last updated May 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/guidance/coe/starter-kit (S)
9. Activity logs overview (Power Platform activity logging in Microsoft Purview) (last updated April 21, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/activity-logging-auditing/activity-logs-overview (S)
10. Create auditLogQuery, Microsoft Graph v1.0 (last updated September 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/graph/api/security-auditcoreroot-post-auditlogqueries?view=graph-rest-1.0 (S)
11. Power Apps Premium price update, effective January 1, 2027. Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
12. Control user access to environments with security groups and licenses (last updated August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/control-user-access (S)
13. Important changes (deprecations) coming in Power Platform: unmanaged developer environments deprecation (last updated November 23, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/important-changes-coming (S)
14. Enable Managed Environments (last updated June 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-enable (S)

Competitor pages read for the competitive analysis (not cited in the article): Microsoft Learn "Activating Managed Environments" white paper and environment strategy guidance (search results only), dev.to "Power Platform governance: a practitioner's reference" (search result only).

# Editorial notes

- Course: Power Platform Advanced (`power-platform-advanced`), unit 8 "Governance at scale". Videos: dVITW_2y5F8 "Power Platform Governance: The Secret to Scalable Low-Code" (14:31; concepts current, any CoE Starter Kit recommendation is outdated [8]), l9d4Wd7tsSI "AI GRC Agent with Purview, Power Automate & Copilot Studio" (pattern current; Graph Audit Search API added as programmatic option [10]).
- The line "a rule that nobody understands is a rule people work around" paraphrases the German transcript of dVITW_2y5F8 ("Eine Regel, die niemand versteht, ist eine Regel, die die Leute umgehen."); since round A it is no longer presented as a direct quote.
- Boundaries: Dataverse roles and tenant isolation are unit 7; error handling is unit 9; agent governance is unit 14; ALM is unit 19. Data policy basics are in the sister beginner course (unit 18 there); only rollout-level points here.
- Our recommendation, not from a source: group design table, rollout plan, risk rules in the GRC flow, governance routine, worked example (illustrative numbers).
- Graph permission names: only `AuditLogsQuery.Read.All` and the existence of per-service variants are stated; the page lists `AuditLogsQuery-Entra.Read.All` as least privileged. Power Platform record type enum names were not verified and are not named.
- Source [12] last updated August 28, 2026 (confirmed in round A).
- Volatile: license enforcement dates [2], Premium price [11], developer environment deadlines [1][3], environment group rules [4]. Recheck monthly until March 2027.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the Unit 8 section of `microsoft-power-platform-guide.md`, the English video summary of l9d4Wd7tsSI, sampled German transcript of dVITW_2y5F8 and 12 sources opened today (11 Microsoft Learn or microsoft.com).
- Re-verified from the guide: Managed Environments features [1], licensing timeline [2], environment types and developer deadlines [3], routing [5], data policies [7], CoE status [8]. New: environment groups behavior [4], managed governance framework [6], Purview prerequisites [9], Graph Audit Search API [10], price update [11].
- Internal links: course page (3x), units 7, 9, 14, 19; community post orphaned-power-automate-flows-reassign (verified in data/sidebar_related.json).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 3,839.

### Round A: fact check 2026-12-04

- Re-verified: definition and feature list [1], licensing timeline, license coverage, blocked message, report path [2], environment types, developer and Dataverse for Teams dates, default environment [3], environment groups [4], routing defaults (five individuals, Warn) [5], data policies [7], CoE status [8], Purview prerequisites [9], price update [11]. All correct.
- Added: unmanaged developer environments are deleted starting January 15, 2027 (new source [13], Microsoft Learn deprecations page). The German-transcript line is now a paraphrase, not a quote (writer open issue resolved). Added last-updated date to [12].
- Open: Graph audit query permission names [10] not re-opened in this round.
- Word count (`wc -w`, H1 to end of conclusion): 3,878.

### Round B: critic/SEO/expert 2026-12-04

- Expert/search intent: the article never said how to turn Managed Environments on. Added an H2 with the admin center path, required roles, Dataverse prerequisite, copy/restore rule and PowerShell-only disable (new source [14], opened today), plus a matching FAQ. Replaced the reader-irrelevant "dates in the documentation" bullet with the "no easy way back" limit.
- SEO: meta title 52 and description 150 characters; keyword in H1, intro, new H2; 8 FAQ; course page 2x; prev (unit 7) and next (unit 9) links correct.
- Open: Graph audit permission names [10] still not re-opened (from round A).
- Word count (`wc -w`, H1 to end of conclusion): 4,010.
