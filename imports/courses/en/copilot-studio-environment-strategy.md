# SEO metadata

| Field | Value |
|---|---|
| Meta title | Copilot Studio Environment Strategy for Developers (50 characters) |
| Meta description | Plan Copilot Studio environments, zones, data policies, connector rules and agent ALM with pac CLI, incl. the Dec 2026 developer environment changes. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-environment-strategy/` |
| Main keyword | Copilot Studio environment strategy |
| Search intent | How-to for developers and technical leads: "Which Power Platform environments should my Copilot Studio agents live in, which data policies and connector rules apply to them, how do I move agents from dev to production, and what changed in late 2026?" Audience: pro developers who build agents and the platform engineers who give them environments |
| Secondary keywords | Copilot Studio DLP, Copilot Studio data policies, Copilot Studio zoned governance, environment routing Copilot Studio, advanced connector policies agents, Copilot Studio ALM solutions, pac copilot CLI, managed environments agents, Copilot Studio sharing limits, unmanaged developer environment deprecation |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4286 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Copilot Studio environment strategy DLP governance developers" and one for Copilot Studio ALM. The first page holds the Microsoft Learn guidance series on Copilot Studio security and governance (introduction, phase 1, "Implement a zoned governance strategy", phase 3), the Learn page "Configure data policies for agents", the Learn ALM guidance and the solutions overview, a Tech Community post "Where do I govern my Copilot Studio agents?" (November 2026), Power Platform blog posts on agent governance, two community articles on dev.to and session decks from a Microsoft 365 community conference.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Learn: "Implement a zoned governance strategy" | 1,800 | three zones, tenant, environment and agent controls | admin view; no scripts; dated January 2026, before the developer environment changes and the move away from virtual connectors |
| Learn: "Configure data policies for agents" | 1,500 | full list of Copilot Studio virtual connectors, error behavior | does not mention advanced connector policies or the dedicated agent settings that replace virtual connectors |
| Learn: ALM guidance for Copilot Studio | 2,500 | three-stage model, solutions, CLI and MCP server, gotchas | does not connect ALM to data policy scope per environment |
| Tech Community "Where do I govern...?" | 1,200 | maps admin centers to tasks | no environment design, no code |
| Community articles and conference decks | 1,000 to 3,000 | practical opinions | partly outdated; many still describe the free Developer Plan environment |

**Gaps this article fills:** No single page tells an agent developer which environment to build in after the unmanaged developer environment deprecation (creation ended November 15, 2026; suspension from December 15, 2026), how the three overlapping connector controls (classic data policies, advanced connector policies, dedicated agent settings) apply to one agent, and how to script the setup with `pac admin` and the agent lifecycle with `pac copilot`. This article adds a decision table, a worked example of a three-environment helpdesk agent, and a checklist of settings that do not travel with solutions. Agent flows and their licensing (units 15 and 16) and MCP connectors (unit 17) are only linked.

---

# Copilot Studio Environment Strategy: Environments, DLP and Governance for Agent Developers

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Every Copilot Studio agent lives in a Power Platform environment, and that environment decides where its data lives, who can edit it, which connectors it can use and how dev, test and production stay apart [1]. For developers, a sound Copilot Studio environment strategy as of December 2026 is: a personal managed developer environment for experiments, a shared sandbox for development, a sandbox for test and a managed production environment, with changes flowing one way through solutions [2][3]. Connector and channel rules now come from three overlapping controls (classic data policies, advanced connector policies and dedicated agent settings), and the most restrictive one wins [4].

> **Key takeaways**
> - Microsoft's zoned governance model has three zones: citizen, partnered and professional development. Pro developers belong in zone 3 [1].
> - Unmanaged developer environments are deprecated. Creation ended November 15, 2026, suspension starts December 15, 2026, deletion starts January 15, 2027. Managed developer environments and those created by environment routing are not affected [3][6].
> - Users in a managed developer environment need premium licenses to run Power Platform assets [6].
> - Data policies are enforced for all Copilot Studio agents; the old enforcement exemption is gone. A violation disables **Publish** [5].
> - Advanced connector policies (ACP) are default-deny and govern certified and MCP connectors. Custom and HTTP connectors still need classic data policies. Channels, agent authentication, skills and knowledge sources move to dedicated agent settings [4][7].
> - Ship agents as managed solutions from one development environment. Use `pac copilot clone`, `pull`, `push` and `pack` for file-based authoring; the Copilot Studio CLI path still lacks service principal deployment [2][8].

> **About this unit:** This is unit 14 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit fixed [Power Pages form validation with JavaScript and GitHub Copilot](https://www.m365.fm/learn/course/power-platform-developer-advanced/power-pages-form-validation/). This unit sets up the environments and guardrails your [Copilot Studio](https://www.m365.fm/entity/copilot-studio/) agents run in. The next unit builds [agent flows with request for information and approvals](https://www.m365.fm/learn/course/power-platform-developer-advanced/build-agent-flows-copilot-studio/).

## Why Copilot Studio environment strategy is a developer problem

The video for this unit is a long conversation between the host and Thomas Suh, a product marketing manager for Copilot Studio. Its theme is that governance is the foundation for scaling agents, not a blocker, and that IT should move "from being the AI police" to being a facilitator. It walks through an agent readiness framework, a center of excellence, zoned governance with green, yellow and red zones, ownership, lifecycle, monitoring, Entra ID, Purview and the EU AI Act.

For a developer, the practical meaning is narrower and more urgent. Microsoft's guidance puts it in one sentence: "An environment determines where your agent's data lives, who can build or edit it, which connectors and integrations are allowed, and how development, testing, and production are isolated" [1]. If you pick the wrong environment, you meet the consequences late:

- The agent works in your dev environment, then can't be published in production because a data policy there blocks a connector or channel [5].
- The agent uses a connection that belongs to you, and nobody can maintain it after you leave.
- The agent was built in the default environment and has no solution, so there is nothing to deploy.
- Your experimental environment was an unmanaged developer environment and is suspended on December 15, 2026 [3].

## The zone model, translated for developers

Microsoft's Copilot Studio guidance describes "zoned governance": "segmenting environments and applying different governance policies based on the purpose of an agent and its risk level" [1]. The video calls the zones green, yellow and red. The Learn page numbers them instead and does not use colors [1]. The mapping below is ours.

| Zone (video color) | Who builds | Tools | Environment | Connectors and sharing |
|---|---|---|---|---|
| 1 Citizen development (green) | Anyone, for personal and team productivity | Agent Builder in Microsoft 365 Copilot, SharePoint agents | Developer environments; "Environment routing keeps agents isolated to maker" | Only Microsoft 365 and Power Platform connectors; sharing disabled [1] |
| 2 Partnered development (yellow) | IT-approved, trained makers | Copilot Studio | Admin-approved, IT-managed environments; environment groups and rules | Zone-specific connector policies; ALM pipelines; IT approval to publish [1] |
| 3 Professional development (red) | Pro developers and IT | Copilot Studio, Microsoft Foundry Agent Service | Secure, IT-managed environments | Connector policies plus Microsoft Purview; organizational ALM standards [1] |

As a pro developer you work in zone 3, but you also touch zone 1 and 2. You prototype like a zone 1 maker, you often support zone 2 makers whose agents outgrow their space, and you promote their work into zone 3 when it becomes mission-critical. That last step is the reason the environment design has to be predictable.

## Environment layout for agent developers in December 2026

### The baseline: three stages, one direction

Microsoft's ALM guidance for Copilot Studio says: "A healthy ALM strategy includes at least three environments: development, test, and production. Changes flow in one direction" [2]. Development and test are sandbox environments, production is a production environment [2]. Apply an Entra security group to each environment so only its members get in, and turn on [Managed Environments](https://www.m365.fm/entity/managed-environments/) for test and production [2]. Start with three and add more only "when a real problem requires them" [2].

### Personal developer environments after the deprecation

The free Power Apps Developer Plan used to give each developer an unmanaged developer environment. That path is closing [3]:

| Phase | Date | What happens |
|---|---|---|
| Creation ends | November 15, 2026 | Signing up for the Developer Plan no longer creates a developer environment. No new unmanaged developer environments from Power Apps, the admin center, PowerShell or the CLI. |
| Suspension starts | December 15, 2026 | Existing unmanaged developer environments are suspended. Apps, flows, agents, Power Pages developer sites and data are unavailable. |
| Deletion starts | January 15, 2027 | Suspended unmanaged developer environments are deleted. |

Managed developer environments are not affected, including those that environment routing creates. Each user can now create only one managed developer environment [3].

For your own work this means three actions before December 15, 2026: list your developer environments, export every solution you care about, and either ask an admin to convert the environment to a managed environment or move the solutions to a shared development sandbox [3]. Agents that you never put into a solution are the ones you lose.

### Environment routing

[Environment routing](https://www.m365.fm/entity/environment-routing/) is a premium governance feature. It sends new or existing makers into their own personal developer environment when they open Copilot Studio, Power Apps, Power Automate or Power Automate for desktop [6]. Routed environments are managed, are assigned to an environment group the admin chooses, and inherit that group's rules [6]. The maker gets the admin role in their environment [6]. If creation fails, the maker falls back to the default environment [6].

The licensing consequence is easy to overlook: "Users in a managed developer environment must have premium licenses to run Power Platform assets" [6]. Building and testing is your own business, but don't plan to let colleagues use an agent or flow from your personal environment. That's what the shared environments are for.

### Environment groups as the policy unit

An environment group works like a folder for environments; rules published on the group apply to all its members and lock the matching environment-level setting [9][4]. Microsoft recommends putting routed personal environments into a dedicated group, for example "Personal Productivity" [9]. For agent developers, ask for a second group for team development sandboxes and a third for test and production, so each zone has one place where its rules live.

### Scripting the environments with pac admin

Platform engineers who support developers can create and configure environments with the [Power Platform CLI](https://www.m365.fm/entity/power-platform-cli/) instead of clicking through the admin center [10]:

```powershell
# Shared development sandbox for the helpdesk agent team
pac admin create --type Sandbox --name "Helpdesk Agents DEV" `
  --domain helpdesk-agents-dev --region europe `
  --security-group-id 11111111-1111-1111-1111-111111111111

# Make test and production managed; block imports that fail solution checker
pac admin set-governance-config --environment <test-env-id> `
  --protection-level Standard --solution-checker-mode block
pac admin set-governance-config --environment <prod-env-id> `
  --protection-level Standard --solution-checker-mode block
```

`--protection-level Standard` enables Managed Environments and `Basic` disables them [10]. `--type` accepts `Trial`, `Sandbox`, `Production`, `Developer`, `Teams` and `SubscriptionBasedTrial` [10]. `--region` takes a region name and defaults to `unitedstates`; the reference doesn't list the other names, so check `europe` or your own region before you run the script [10]. Keep these scripts in the same repository as your agent so a new stage can be rebuilt the same way.

## Connector governance: three controls, one agent

This is where December 2026 differs most from older blog posts. An agent's tools, channels and knowledge are governed by three controls at once.

### 1. Classic data policies

Data policies (the classic DLP) sort connectors into **Business**, **Non-Business** and **Blocked** groups; connectors in different groups can't be combined [11]. New policies place all connectors in **Non-Business** by default [11]. Copilot Studio adds "virtual connectors": entries that look like connectors in the policy but switch agent features on or off [5][12]. The current list [5]:

| To prevent makers from... | Virtual connector or connector |
|---|---|
| Connecting agents with Application Insights | Application Insights in Copilot Studio |
| Publishing agents without authentication | Chat without Microsoft Entra ID authentication in Copilot Studio |
| Publishing agents that make HTTP requests | HTTP (supports endpoint filtering) |
| Publishing to Direct Line channels | Direct Line channels in Copilot Studio |
| Publishing to the Dynamics 365 Customer Service channel | Omnichannel in Copilot Studio |
| Publishing to Facebook, SharePoint, Teams and Microsoft 365, WhatsApp | The matching "channel in Copilot Studio" connectors |
| Using event triggers or automated evaluations with authenticated accounts | Microsoft Copilot Studio |
| Using Azure Bot Service skills | Skills with Copilot Studio |

Enforcement is on for all tenants, and agents that were previously exempt are now enforced [5]. Because these connectors are newer, many sit in a policy's default group, which some organizations block, so a new tenant-wide policy can quietly block your Direct Line channel [5][4].

### 2. Advanced connector policies

[Advanced connector policies](https://www.m365.fm/entity/advanced-connector-policies/) (ACP) replace the three groups with a strict allowlist: everything is blocked unless explicitly allowed, and new connectors are blocked automatically [4]. ACP works per environment or per environment group, enforces at design time and can block individual actions [4]. On managed environments it can even block connectors that classic data policies can't block [4][11]. It also supports MCP connectors, including blocking a whole MCP server [4]. That matters for [unit 17 on MCP and custom connectors](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-mcp-custom-connector/).

Two limits shape your design [4]:

- ACP covers certified connectors only. **Custom connectors and HTTP connectors** are "not yet supported"; govern them with classic data policies and connector endpoint filtering.
- ACP does not support virtual connectors and never will.

ACP runs in **mixed mode** by default, where ACP and classic data policies both apply and the most restrictive result wins, or in **ACP-only mode**, where classic data policies are ignored for that scope [4].

### 3. Dedicated agent settings

Copilot Studio virtual connectors are being replaced by agent-specific settings in the Power Platform admin center [4][7]:

| What you govern | Control as of December 2026 |
|---|---|
| Certified connectors and their actions in apps, flows and agents | ACP (plus classic data policies in mixed mode) |
| MCP servers | ACP |
| Custom connectors, HTTP connectors, endpoints | Classic data policies, connector endpoint filtering |
| Publishing channels | Agent access channels (preview) |
| Agents without authentication | Authentication for agents (preview) |
| Skills | **Skills in Copilot Studio** rule |
| Knowledge sources | Knowledge sources for agents (preview) |
| Application Insights, event triggers and other remaining virtual connectors | Classic data policies |

Source: Microsoft's "Which control to use" table [4]. The skills rule is configured under **Manage** > **Environment groups** > **Rules** > **Skills in Copilot Studio**, or for one environment under **Security** > **Data and privacy** [7].

The conflict rule is simple and strict: "the most restrictive outcome wins. An allow in one control never overrides a block in another control" [4]. While data policies still apply to an environment, a channel must be allowed in both **Agent access channels** and the matching virtual connector [4]. If makers can't select a channel that admins say is allowed, check the classic data policy first [4].

### What a violation looks like

When an agent violates a data policy, the **Publish** button becomes unavailable and an error banner with **Details** appears. On the **Channels** page you can download a file with one row per violation [5]. Blocked tools and channels show as disabled, with the reason on hover [5]. Admins can add a contact email and a "learn more" URL to these messages with `New-PowerAppDlpErrorSettings` [5].

For a developer, the takeaway is to test publishing, not just the test pane, in an environment whose policies match production. Microsoft's ALM guidance says the same for knowledge: use consistent settings across stages so "an agent that passes testing doesn't fail in production because of a blocked source" [2].

## Sharing limits for agents

In managed environments, admins can limit how widely agents are shared [13]. The agent rules are separate switches for granting **Editor** permissions, granting **Viewer** permissions (including sharing with security groups), and a maximum number of viewers when only individuals are allowed [13]. Rules apply when someone shares; existing access is not removed [13]. Admins can also set the agent limits with PowerShell [13]. The `pac admin set-governance-config` sharing flags (`--limit-sharing-mode`, `--disable-group-sharing`, `--max-limit-user-sharing`) are documented for canvas apps, and `--cloud-flows-mode` for solution cloud flows, not for agents [10].

For pro developers: sharing an agent as **Editor** gives a colleague authoring rights in that environment. In development that is what you want. In test and production, nobody should author; the agent arrives by solution import.

## Application lifecycle management for agents

### Solutions, publisher, environment variables

Solutions "transport agents and their dependencies across environments" [2]. Microsoft's guidance [2]:

- Use a custom publisher and prefix, and work in a custom solution set as the preferred solution.
- Export and deploy as managed, except into development.
- "Promote the same tested artifact through every stage. Don't rebuild or edit the agent between test and production."
- Put values that change per stage into [environment variables](https://www.m365.fm/entity/environment-variables/); use the secret type for Azure Key Vault. Use connection references for connections.
- Import custom connectors before connection references and the agent solution.

### File-based authoring with pac copilot

The `pac copilot` command group now supports a local workspace [8]:

```powershell
# Connect a local workspace to an existing agent in DEV
pac copilot clone --bot contoso_helpdeskAgent `
  --environment <dev-env-id> --output-dir agents

# After edits in VS Code: compare with the server and upload only changes
cd "agents\Helpdesk Agent"   # quote paths with spaces
pac copilot pull
pac copilot push

# Build a solution zip locally (no sign-in needed, safe in CI)
pac copilot pack --publisher-prefix contoso --output-path out
```

`push` uploads only what changed, including knowledge files, cloud flows and connection references [8]. `pack` is local and does not deploy; follow it with `pac solution import` [8]. `pac copilot init` scaffolds a new agent workspace from a template, either locally or, with `--environment`, as a live agent in one step [8]. Microsoft lists the Copilot Studio CLI and MCP server path as preview, and it notes a gap: "Service principal deployment from CI/CD workflows isn't yet available for the CLI. Use pipelines in Power Platform or Power Platform Build Tools when you need unattended deployments today" [2]. The [Azure DevOps pipeline from unit 12](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/) is that unattended path.

Agree on one source of truth. Pushing from the VS Code extension saves directly to the cloud agent, "so push only from a branch your team agreed to treat as current" [2].

### Settings that do not travel

These are not solution-aware and must be configured again in each stage [2]:

- Application Insights
- Manual authentication settings
- Direct Line and web channel security
- Deployed channels such as Teams and Microsoft Copilot
- Sharing
- Connections

Also note [2]: topic and node comments are not exported; the agent icon and channel details can be missing after import; a topic name containing a period blocks export; managed agents on the newer Microsoft Copilot harness are read-only downstream, and upgrading an agent to that harness creates a new agent. Evaluation results stay in Copilot Studio for 89 days and evaluations consume Copilot Credits [2].

## Worked example: a helpdesk agent across three zones

A mid-size company wants an IT helpdesk agent in Teams that answers from a SharePoint knowledge base, creates tickets in an internal ticket API through a custom connector, and later gets a Direct Line web chat on the intranet.

**Step 1: prototype in a personal environment.** The developer is routed into a managed personal developer environment in the "Personal Productivity" group [6][9]. The group's policy allows Microsoft 365 and Power Platform connectors only, matching zone 1 [1]. The prototype answers from SharePoint and proves the conversation design. The custom connector is blocked here, which is correct.

**Step 2: move to the team DEV sandbox.** The developer creates the solution `HelpdeskAgent` with publisher prefix `contoso` in the shared DEV sandbox, adds the agent, and runs `pac copilot clone` to get a workspace in Git [2][8]. DEV sits in an environment group "Agent Development" with a classic data policy that puts SharePoint, Microsoft Teams, the HTTP connector and the custom ticket connector in **Business**, and connector endpoint filtering that allows only the ticket API's host [5][4]. The ticket API's base URL goes into an environment variable [2].

**Step 3: align TEST with PROD.** TEST and PROD are managed environments in a group "Agent Production" [2][10]. The group uses ACP in mixed mode with an allowlist for SharePoint and Teams, plus the same classic data policy for the custom connector and HTTP, because ACP doesn't cover them [4]. **Agent access channels** allows Teams and Microsoft 365; Direct Line stays off until the security review [4].

**Step 4: deploy.** The pipeline exports a managed solution from DEV and imports it into TEST and then PROD with stage-specific environment variable values. The custom connector is imported first [2]. After import, the team sets up connections, the Teams channel and Application Insights in each stage, because they don't travel [2].

**Step 5: add the web chat.** Months later the business wants Direct Line. The developer changes nothing in the agent. The admin allows the channel in **Agent access channels** and in the **Direct Line channels in Copilot Studio** virtual connector of the classic policy, because both still apply in mixed mode [4]. Without the second change, **Publish** would stay disabled [5].

The example shows the pattern: code and configuration travel in solutions, rules live in environment groups, and each stage's rules are written down before the first deployment.

## Beyond the environment: identity, data and observability

Environments decide what an agent may connect to. Other admin surfaces decide the rest. Microsoft's own map, as published on the Copilot Studio blog in November 2026 [14]:

| Surface | What it covers for agents |
|---|---|
| Power Platform admin center | Environment routing, environment groups and rules, connector policies, sharing |
| Microsoft Entra | Agent identities, resource access, Conditional Access for agents |
| Microsoft Purview | Data risk, sensitivity labels, DLP and audit of agent interactions |
| Microsoft 365 admin center | Agent registry, agent map and agent details; Copilot Studio agents appear in the registry |
| [Microsoft Agent 365](https://www.m365.fm/entity/agent-365/) | Estate-wide observability, ownership and usage, tool governance, Copilot Credit spend policies |
| Microsoft Defender | Agent security posture and threat investigation |

The post warns that coverage differs by agent and interaction type, so verify which controls apply to your agent [14]. The video's chapters on Entra ID and [Purview](https://www.m365.fm/entity/purview/) cover the same ground from a strategy angle. For developers, the action item is to record in the agent's README which of these surfaces watches it and who owns it.

## Common mistakes

| Mistake | Effect | Fix |
|---|---|---|
| Keeping work in an unmanaged developer environment | Suspended December 15, 2026, deleted from January 15, 2027 [3] | Export solutions now; use a managed or shared environment |
| Building agents in the default environment | No ALM path, mixed ownership | Use a solution in a dedicated DEV sandbox [2] |
| Testing in an environment with looser policies than PROD | **Publish** disabled in production [5] | Same groups and rules for TEST and PROD |
| Assuming ACP governs custom connectors | Custom and HTTP connectors stay ungoverned in ACP-only mode | Keep classic data policies for them [4] |
| Allowing a channel only in **Agent access channels** | Channel still blocked by the virtual connector [4] | Allow it in both while data policies apply |
| Editing agents directly in TEST or PROD | Drift, overwritten at next import | Managed solutions; one-way flow [2] |
| Expecting channels, auth and App Insights to import | Missing configuration after deployment [2] | Post-deployment checklist per stage |
| Sharing a personal-environment agent with users | Users need premium licenses in managed environments [6] | Deploy to a shared environment |

## Limits and licensing (as of December 2026)

- **Developer environments:** only managed developer environments can be created, one per user; unmanaged ones are suspended from December 15, 2026 and deleted from January 15, 2027 [3]. Users running assets in a managed developer environment need premium licenses [6].
- **Environment routing:** premium governance feature; created environments are managed by default [6].
- **ACP:** certified and MCP connectors; custom and HTTP connectors not yet supported; works on non-managed environments in single-environment mode, but nonblockable connectors stay nonblockable there [4].
- **Agent access channels, Authentication for agents, Knowledge sources for agents:** preview [4].
- **Copilot Studio CLI and MCP server path:** preview; no service principal deployment from CI/CD yet [2].
- **Evaluations:** results kept 89 days; consume Copilot Credits [2]. Agent and agent flow billing is covered in [unit 16](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-agent-flow-licensing/).
- **Zoned governance guidance:** last updated January 2026, so it predates some of the controls above; use it for the model, and the admin pages for the current switches [1][4].

## FAQ

### How many environments do I need for Copilot Studio?

At least three: development, test and production, with changes flowing one way. Add more only when a real problem requires them. Personal developer environments for experiments come on top [2][6].

### Can I still use the Power Apps Developer Plan environment for Copilot Studio?

Signing up for the Developer Plan no longer creates an environment since November 15, 2026. Existing unmanaged developer environments are suspended from December 15, 2026. Managed developer environments keep working [3].

### Do DLP policies apply to Copilot Studio agents?

Yes. Data policy enforcement is on for all tenants, and the old agent exemption is no longer supported. Violations disable publishing [5].

### Why can't I publish my Copilot Studio agent?

Usually a data policy blocks a connector, channel or unauthenticated access. Open the error **Details** and download the violation file on the **Channels** page [5]. Then check ACP and the dedicated agent settings, since the most restrictive control wins [4].

### Do advanced connector policies replace DLP for Copilot Studio?

Not completely. ACP governs certified and MCP connectors. Custom connectors, HTTP connectors and remaining virtual connectors still need classic data policies, and channels, authentication, skills and knowledge move to dedicated agent settings [4][7].

### How do I move a Copilot Studio agent from dev to production?

Put it in a solution with a custom publisher, export it as managed, and import it into test and production with pipelines, Build Tools or the CLI. Reconfigure the settings that don't travel, such as channels and connections [2][8].

### What is zoned governance in Copilot Studio?

A model from Microsoft's guidance that segments environments by agent purpose and risk: citizen, partnered and professional development, each with its own builders, environments, connectors and sharing rules [1].

## Conclusion and next steps

A Copilot Studio environment strategy for developers fits on one page: a managed personal environment for experiments, a shared DEV sandbox with the solution, TEST and PROD as managed environments with identical rules, and one-way promotion of managed solutions. What changed in late 2026 is the ground under it. Unmanaged developer environments are going away, and connector governance has split into classic data policies, advanced connector policies and dedicated agent settings, where the strictest rule wins. Write the rules per environment group before the first deployment, script the environments, and test publishing in a stage that matches production.

Next steps:

1. Before December 15, 2026, list your developer environments and export every solution from unmanaged ones.
2. Ask your admins for the "Which control to use" mapping for your DEV, TEST and PROD groups, and write it into the agent repository.
3. Clone one agent with `pac copilot clone` and put the workspace under source control.
4. Continue with [unit 15 on building agent flows](https://www.m365.fm/learn/course/power-platform-developer-advanced/build-agent-flows-copilot-studio/), or return to the [course overview](https://www.m365.fm/learn/course/power-platform-developer-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. (S, GitHub) = opened today as the Markdown source of the Microsoft Learn page on raw.githubusercontent.com/MicrosoftDocs, because WebFetch has an hourly limit; the date is the page's `ms.date`. Copilot Studio Learn pages are not available that way and were opened live.

1. Implement a zoned governance strategy (last updated January 20, 2026). Microsoft Learn, Copilot Studio guidance. https://learn.microsoft.com/en-us/microsoft-copilot-studio/guidance/sec-gov-phase2 (S)
2. Establish an application lifecycle management (ALM) strategy (last updated November 25, 2026). Microsoft Learn, Copilot Studio guidance. https://learn.microsoft.com/microsoft-copilot-studio/guidance/alm (S)
3. Important changes (deprecations) coming in Power Platform: Deprecation of unmanaged developer environments and the Power Apps Developer Plan (ms.date November 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/important-changes-coming (S, GitHub: MicrosoftDocs/power-platform/main/power-platform/important-changes-coming.md and the date include files)
4. Advanced connector policies (ms.date November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/advanced-connector-policies (S, GitHub: .../power-platform/admin/advanced-connector-policies.md)
5. Configure data policies for agents (last updated October 22, 2026). Microsoft Learn, Copilot Studio. https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention (S)
6. Environment routing (ms.date October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/default-environment-routing (S, GitHub: .../power-platform/admin/default-environment-routing.md)
7. Configure skills in the Power Platform admin center (ms.date October 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/skills-copilot-studio-rule (S, GitHub: .../power-platform/admin/skills-copilot-studio-rule.md)
8. Microsoft Power Platform CLI copilot command group (generated reference, current version, with include files). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/copilot (S, GitHub: .../power-platform/developer/cli/reference/copilot.md)
9. Environment groups (ms.date July 28, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/environment-groups (S, GitHub: .../power-platform/admin/environment-groups.md)
10. Microsoft Power Platform CLI admin command group (generated reference, current version). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/admin (S, GitHub: .../power-platform/developer/cli/reference/admin.md)
11. Connector classification (ms.date November 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/dlp-connector-classification (S, GitHub: .../power-platform/admin/dlp-connector-classification.md)
12. Data policies (ms.date October 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/wp-data-loss-prevention (S, GitHub: .../power-platform/admin/wp-data-loss-prevention.md)
13. Limit sharing (ms.date March 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-sharing-limits (S, GitHub: .../power-platform/admin/managed-environment-sharing-limits.md)
14. Where do I govern my Copilot Studio agents? (November 11, 2026, updated November 12, 2026). Microsoft Tech Community, Copilot Studio Blog. https://techcommunity.microsoft.com/blog/copilot-studio-blog/where-do-i-govern-my-copilot-studio-agents/4572592 (S)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`), unit 14 "Copilot Studio environments and governance". Video: ddaZl_F0uqg "Microsoft Copilot Studio: Agent Governance & Strategy for IT" (58:33, interview with Thomas Suh). No English summary in data/video_seo and no transcript; only the YouTube description and chapter list from data/live.json were available. The article therefore refers to the video only at chapter level.
- Video flags: green, yellow and red zones are not used on Learn; the mapping to zones 1 to 3 is ours. "Agent Readiness Framework" and "maturity model" were not verified on Learn and are not described. Description spells the show "MC65 FM", a typo.
- Dates for the developer environment phases come from include files of [3]: all three include files (creation November 15, 2026; suspension December 15, 2026; deletion January 15, 2027) were opened today.
- Not from a source (our guidance): the worked example, the group names, the "test publishing" advice, the README ownership tip, the zone color mapping.
- Boundaries: agent flows (unit 15), licensing and credit prices (unit 16), MCP (unit 17), Build Tools (unit 12) only linked. No prices quoted. No exam codes, no em dashes, no YouTube links.
- Volatile: preview status of agent access channels, authentication for agents, knowledge sources rule, CLI; deprecation dates. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from sources [1] to [14], all opened today ([1], [2], [5], [14] live via WebFetch; others as GitHub Markdown). Competitive analysis from two web searches.
- Internal links checked: course page (About box and conclusion), units 12, 13, 15, 16, 17 (slug list). Entities copilot-studio, managed-environments, environment-routing, power-platform-cli, advanced-connector-policies, environment-variables, agent-365, purview, mirko-peters (data/entities.json).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4235.

### Round A: fact check 2026-12-04

- Re-opened [3], [4], [6], [10], [13] as GitHub sources. Confirmed: developer environment phase dates and one managed developer environment per user, routing premium license rule, ACP default-deny, mixed and ACP-only modes, custom/HTTP not yet supported, virtual connectors never, the "Which control to use" table with three controls, `pac admin create` types and flags, `--protection-level` and `--solution-checker-mode` values.
- Corrected: the `pac admin set-governance-config` sharing flags apply to canvas apps (and `--cloud-flows-mode` to solution cloud flows), not to agents; agent limits via admin center or PowerShell [13].
- Open: `--region europe` is not listed in [10] (only the default `unitedstates`); text now tells readers to check the value.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer; meta title 50 and description 149 characters; keyword added to the first H2; 7 FAQs; course page linked twice; prev (unit 13) and next (unit 15) links match the slug list.
- Expert fixes: PowerShell `cd` to a path with a space now quoted; misleading comment on `--solution-checker-mode block` corrected. Checked `pac copilot clone --bot`, `pack --publisher-prefix` and `--output-path` against [8].
- Open (from Round A): `--region europe` not listed in [10].
- Word count (`wc -w`, H1 to end of conclusion): 4286.
