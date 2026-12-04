# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Platform ALM with GitHub Actions: A Practical Guide (57 characters) |
| Meta description | Ship Power Platform solutions and agents with GitHub Actions, settings files and service principals, and decide when custom connectors pay off. (143 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-advanced/power-platform-alm-pipelines/` |
| Main keyword | Power Platform ALM with GitHub Actions |
| Search intent | Practical and comparative: "How do I move solutions, flows and agents from dev to test to production with GitHub Actions, what breaks on the way, and when should I build a custom connector?" Audience: Power Platform makers moving to pro ALM, solution architects, platform admins |
| Secondary keywords | GitHub Actions for Power Platform, Power Platform pipelines vs GitHub Actions, deployment settings file, connection references, environment variables, service principal application user, Copilot Studio ALM, custom connector vs MCP, Dataverse MCP server |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,556 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Power Platform ALM GitHub Actions pipeline tutorial service principal" and "Power Platform pipelines deployment settings connection references". Page one is almost entirely Microsoft Learn: the GitHub Actions overview, the "Available GitHub Actions" reference, the "Automate solution deployment" tutorial, the pipelines overview and a training module. A PnP script sample and Microsoft's `copilot-alm-starter` repository follow.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com "GitHub Actions for Microsoft Power Platform" (August 20, 2026) | 900 | official scope, authentication types, runner OS, free minutes | no pipeline design, no agent specifics, no comparison with in-product pipelines |
| learn.microsoft.com "Available GitHub Actions" (October 28, 2026) | 2,500 | every action with parameters | a reference table; no order, no gotchas |
| learn.microsoft.com tutorial "Automate solution deployment using GitHub Actions" (October 30, 2026) | 1,200 | working sample with export, branch and release | lab scenario only: one target, no test stage, no settings file, no agents |
| learn.microsoft.com "Pipelines in Power Platform" (November 6, 2026) | 2,000 | managed environment rules, delegated deployments, FAQ | does not explain when GitHub Actions is the better choice |
| learn.microsoft.com "Copilot Studio ALM guidance" (November 25, 2026) | 2,500 | the rules for agents and what does not travel | no worked pipeline, no connector decision |

**Gaps this article fills:** No page joins the three decisions a team really has to make: which deployment tool, how to carry configuration (settings file, environment variables, connection references, application user), and whether a new integration should be a custom connector, an MCP server or a standard connector. This article gives a pipeline you can copy step by step, the list of agent settings that do not travel with a solution, a post-deployment checklist, a decision table for connectors and two worked examples. Governance and Managed Environments are left to the unit 8 article; autonomous triggers to unit 18.

---

# Power Platform ALM with GitHub Actions: Ship Solutions and Agents Without Surprises

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Power Platform ALM with GitHub Actions means you keep your solution as source code in a GitHub repository and let workflows export, check, pack and import it into test and production. Microsoft's actions cover import, export, pack, unpack and the solution checker, and they run on Windows or Linux runners [2][3]. Authenticate with a service principal, carry environment differences in environment variables and connection references, and promote the same managed artifact through every stage [1][2]. Build a custom connector only when you own an API that no standard connector or MCP server covers.

> **Key takeaways**
> - Use at least three environments (development, test, production) and work only inside solutions with your own publisher and prefix [1].
> - Deploy managed solutions everywhere except development, and "promote the same tested artifact through every stage" [1].
> - Use a service principal, not a user account. Username and password authentication "doesn't support multifactor authentication" [2].
> - A deployment settings file fills connection references and environment variable values during automated imports [6].
> - Several Copilot Studio settings never travel with a solution: channels, sharing, manual authentication, Direct Line security, Application Insights and the actual connections. Plan a post-deployment step for them [1].
> - In-product pipelines are the low-effort option. GitHub Actions is the moderate-effort option for teams that already live in GitHub [1][5].
> - Custom connectors are fine for APIs you own. For many new AI scenarios, an MCP server or a standard connector is the smaller long-term cost [9][11].

> **About this unit:** This is unit 19 of 20 in **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers application lifecycle management (ALM) for solutions and agents and the custom connector decision. The previous unit explains [autonomous agents in Copilot Studio](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-autonomous-agents/). The next and final unit builds a [Planner automation agent](https://www.m365.fm/learn/course/power-platform-advanced/planner-automation-agent/) that you can ship with the pipeline from this unit.

## Why Power Platform deployments break

Failed deployments look different on the surface but share a few causes. A flow imports but stays off. An agent works in test and fails in production. Something true in development was carried silently into the solution, or never carried at all.

The first video of this unit, "Master Power Platform ALM with GitHub Actions" (about 23 minutes), names these causes well: hidden connection references, missing environment variables and deployments run under personal accounts. Skip the first minute and a half; it opens with a conference announcement. The rest is current as of December 2026.

Here are the usual suspects and what fixes them:

| Symptom after import | Usual cause | Fix |
|---|---|---|
| Flow is off, connection error | Connection reference has no connection in the target | Bind connections with a deployment settings file or in the import wizard [6] |
| App or agent calls the dev SharePoint site | Site URL hard-coded in the flow or topic | Move it into an environment variable [7] |
| Deployment fails when an admin leaves | Pipeline runs under that admin's account | Service principal plus application user [2][8] |
| Agent works, but not in Teams | Channels don't travel with a solution | Configure channels in the target after import [1] |
| Unexpected layers in production | Someone edited directly in test or production | Managed solutions and "don't customize outside of a development environment" [1] |
| Export fails for an agent | A topic name contains a period | Rename the topic before export [1] |

A solution carries definitions, not values, connections, channels or permissions. ALM is mostly handling that gap on purpose.

## The ALM rules Microsoft recommends for agents and flows

Microsoft's ALM guidance for Copilot Studio was updated on November 25, 2026, and it applies just as well to apps and cloud flows [1]. The core rules:

1. **Three environments to start.** "A healthy ALM strategy includes at least three environments: development, test, and production. Changes flow in one direction." Production is a production-type environment; development and test are sandboxes [1].
2. **Lock down each environment.** Apply a Microsoft Entra security group to each environment so only its members can access it, and apply Managed Environments to test and production [1].
3. **Work in solutions.** "Always work in the context of solutions. Set a custom solution as your preferred solution so new agents and components land in it automatically." Use a custom publisher and prefix [1].
4. **Split solutions only for a reason.** "Create separate solutions only if you need to deploy components independently" [1].
5. **Separate configuration from logic.** "Use environment variables for environment-specific settings, and connection references for environment-specific connections and credentials." For secrets, use the secret data type backed by Azure Key Vault [1].
6. **Managed downstream.** "Export and deploy solutions as managed, unless you're setting up a development environment" [1].
7. **One artifact.** "Promote the same tested artifact through every stage. Don't rebuild or edit the agent between test and production" [1].
8. **Order matters.** "Import custom connectors before you import the connection references and the agent solution" [1].

Rule 7 is the one teams break most often. A build that packs the managed solution once and stores it as an artifact makes it easy to follow.

Environment strategy and Managed Environments are covered in depth in the unit on [governance at scale](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/). This article assumes those environments exist.

## Choose the deployment tool

Microsoft lists four ways to deploy agents and solutions, with honest setup ratings [1]:

| Tool | Best for (Microsoft's wording) | Setup effort |
|---|---|---|
| Pipelines in Power Platform | "Organizations that want makers to deploy safely without ALM expertise" | Low |
| GitHub Actions for Power Platform | "Developer and admin teams managing multiple environments" | Moderate (GitHub setup and scripts) |
| Azure DevOps (Power Platform Build Tools) | "Enterprise teams that need full ALM control" | High |
| Copilot Studio CLI and MCP server (preview) | "Pro-code teams that author agents as local files or from AI coding tools" | Moderate |

One limit matters for automation: "Service principal deployment from CI/CD workflows isn't yet available for the CLI. Use pipelines in Power Platform or Power Platform Build Tools when you need unattended deployments today" [1]. As of December 2026, the CLI is a tool for authoring, not yet for unattended releases.

### When in-product pipelines are enough

Pipelines run inside the service. A maker opens an unmanaged solution in development and deploys it with a few clicks [5]. Facts to know as of December 2026 [5]:

- The pipelines host should be a production environment. All target environments must be Managed Environments, and Managed Environments need premium licenses for their users.
- Connections and environment variables "are provided upfront and validated before the deployment begins," and admins can preconfigure connections.
- Approvals come through delegated deployments, which run as a service principal or a named user. In that case the deploying identity owns the deployed objects.
- Pipelines deploy managed solutions only, one solution at a time, within one tenant. The import behavior is "Upgrade without Overwrite customizations."
- Starting in October 2026, admins are notified when pipelines deploy to unmanaged targets. They have 30 days to enable Managed Environments before further deployments to that target are blocked, with one possible 30-day extension per environment.

Microsoft's own advice is to use pipelines "for core deployment functionality, and when needed, extend pipelines to integrate with other CI/CD tools" [5]. That is a good default.

### When GitHub Actions is the better fit

Choose GitHub Actions when at least one of these is true:

- You want every change to a solution reviewed as a diff in a pull request.
- You need deployment rules that pipelines don't offer, for example a required reviewer on the production environment, scheduled releases or many target environments.
- Your developers already use GitHub and you don't want a second release process.

GitHub Actions for Power Platform are free to use. You need a GitHub subscription, and you get 2,000 action minutes per month at no cost [2]. They work only with environments that have a Dataverse database [2].

## Set up GitHub Actions for Power Platform

### Step 1: Create the service principal and application users

The workflows need an identity that does not belong to a person.

1. Register an app in Microsoft Entra ID and create a client secret. Note the application (client) ID and the tenant ID [4].
2. In the Power Platform admin center, go to **Manage** > **Environments**, select the environment, then **Settings** > **Users + permissions** > **Application users** > **+ New app user** [8].
3. Select **+ Add an app**, pick the app registration, choose a business unit, enter an email address and assign security roles. Select **Create** [8].
4. Repeat for each environment the workflow touches: development (for export), a build environment if you use one, test and production.

Two details from the documentation save time. Only app registrations appear in the picker; "Enterprise applications don't show in the list" [8]. And "You can create an unlicensed application user in your environment" [8]. One app registration can have only one application user per environment [8].

Give the application user the least role that can import solutions, not System Administrator everywhere.

### Step 2: Store secrets in GitHub environments

Microsoft's deployment tutorial stores the client secret as a repository secret named `PowerPlatformSPN` [4]. For a real setup, create one GitHub environment per stage (for example `test` and `production`), store the secret in each, and add a protection rule with required reviewers on `production`. The first video covers this pattern: separate jobs and environment-scoped secrets, so a test job never sees production credentials.

Authentication options in the actions are [2]:

- **Username and password:** "Username/password authentication doesn't support multifactor authentication." Avoid it.
- **Service principal and client secret:** "supports multifactor authentication." Use it. The import and export actions take `app-id`, `client-secret` and `tenant-id` for this [3].

### Step 3: Know the actions you will use

The reference page lists the actions by category [3]. The ones most pipelines need:

| Action | What it does |
|---|---|
| `actions-install` | Installs the Power Platform CLI on the runner; Microsoft recommends it as the first step when an automatic install times out |
| Who Am I (`whoAmI` on the reference page) | Checks the connection to an environment with a WhoAmI request |
| `export-solution` | Exports a solution as managed or unmanaged |
| `unpack-solution` | Splits the solution zip into files for source control |
| `pack-solution` | Packs the source files back into a zip |
| `check-solution` | Runs the solution checker; logs go to an artifact named `CheckSolutionLogs` by default |
| `import-solution` | Imports a solution into a target environment |
| `publish-solution` | Publishes customizations |
| `upgrade-solution` | Applies a staged upgrade |

Actions are referenced as `microsoft/powerplatform-actions/<name>@v1`. The reference warns that `@v1` "might update existing actions," so pin a release once your workflows are stable [3]. Release notes are in the `powerplatform-actions` repository [2].

### Step 4: Build the pipeline

Microsoft's tutorial builds three workflows: `export-and-branch-solution` (manual, exports from development, unpacks and commits to a new branch), a reusable `release-solution-to-prod-with-inputs` that creates the managed solution, publishes it as an artifact and imports it, and a small workflow that calls it when a GitHub release is published [4]. That lab goes straight from build to production. A team setup adds a test stage. A practical layout:

1. **Export (manual, development).** `actions-install`, Who Am I, `export-solution` as unmanaged, `unpack-solution`, then commit to a feature branch and open a pull request.
2. **Validate (on pull request).** Pack the solution, run `check-solution` and fail the job on critical findings. Reviewers read the diff of the unpacked files.
3. **Build (on merge to main).** Import the unmanaged source into a clean build environment, export it as managed, and upload the managed zip as a workflow artifact. This is the one artifact that moves forward.
4. **Deploy to test.** `import-solution` with the test settings, then automated or manual tests.
5. **Deploy to production.** The same artifact, in a job bound to the `production` GitHub environment with required reviewers.
6. **Post-deployment.** A checklist or script for the settings that don't travel (see below).

Microsoft's sample workflow files are in the GitHub Actions lab repository [2]. Start from them rather than from a blank YAML file.

### Step 5: Carry configuration with a deployment settings file

Automated imports can't stop and ask for values. The answer is a deployment settings file: JSON with two arrays, `EnvironmentVariables` (each with `SchemaName` and `Value`) and `ConnectionReferences` (each with `LogicalName`, `ConnectionId` and `ConnectorId`) [6]. Generate a template from the solution with the Power Platform CLI [6]:

```
pac solution create-settings --solution-zip <solution_zip_file_path> --settings-file <settings_file_name>
```

Fill in one file per target environment. A connection ID can be read from the URL of the connection under **Data** > **Connections** in Power Apps [6]. The connections must be owned by, or shared with, the owner of the connection reference, or flows can't be turned on [6].

In GitHub workflows, `import-solution` takes `use-deployment-settings-file: true` and `deployment-settings-file: <path>` [14]. The Learn reference page doesn't list these inputs yet [3], so check `action.yml` for the version you pin. In-product pipelines prompt for and validate the same values instead [5].

### Step 6: Treat environment variables carefully

Environment variables support decimal number, text, JSON, two options, data source and secret types [7]. Values are limited to 2,000 characters [7]. Three rules prevent most surprises:

- **Don't ship the value.** Microsoft's answer to "Should I include the value in my solution?" is "No." Remove the current value from the solution before export so each environment supplies its own [7].
- **Know the precedence.** A current value wins over the default value. The default is used only when there is no current value [7].
- **Use secrets for secrets.** The secret type reads from Azure Key Vault and needs extra Key Vault setup [7].

## What does not travel with an agent solution

This list is the single most useful thing in this unit for anyone shipping Copilot Studio agents. According to Microsoft, these settings "aren't solution-aware. They don't move with the solution and need configuration in each downstream environment" [1]:

- Azure Application Insights settings
- Manual authentication settings
- Direct Line and web channel security settings
- Deployed channels, including Microsoft Teams and Microsoft Copilot
- Sharing with other makers or with end users
- Connections that connection references bind to in the target environment

Known export and import issues to add to your checklist [1]:

- Topic-level and node-level comments aren't exported.
- The imported agent might lack its icon and channel details.
- A topic name with a period blocks the export.
- Components added in Copilot Studio must be added to the agent's solution before export. Use **Add required objects** for dependencies.

Multistage approvals from the unit on [approvals with agents](https://www.m365.fm/learn/course/power-platform-advanced/copilot-studio-approvals/) belong on the same list: they were in preview without ALM support in December 2026, so plan to recreate them after import.

### Post-deployment checklist

- [ ] Connections bound for every connection reference, owned or shared correctly [6]
- [ ] Environment variable values present in the target, no dev values [7]
- [ ] Channels configured, including Teams and Microsoft 365 Copilot [1]
- [ ] Agent shared with the right users or security groups [1]
- [ ] Manual authentication and web channel security set [1]
- [ ] Application Insights connected, if you use it [1]
- [ ] Preview features without ALM support rebuilt and tested
- [ ] Smoke test as a normal user in the target channel, not in the test pane

## Custom connectors: when they help and when they hurt

The second video of this unit, "Why Custom API Connectors Are Killing Your AI Strategy" (about 78 minutes), is an opinion piece. Its argument: point-to-point custom connectors were the right answer when systems were isolated, but every new AI tool now needs another wrapper, and the maintenance cost grows quietly. It argues that Dataverse is becoming a context layer that agents reach through MCP. Treat the cost and percentage figures in it as the speaker's estimates. Its description of Dataverse MCP features as "on the roadmap" has partly been overtaken: the documented tool list now includes create, update and delete operations [12].

The fair conclusion is not "never build custom connectors." It is "know what you are signing up for."

### What a custom connector is

A custom connector "is a wrapper around a REST API" with its own actions and triggers [9]. Connectors created in Power Automate or Power Apps are available in Power Apps, cloud flows, "Copilot Studio agents and workflows" and Microsoft Copilot plugins [9]. The lifecycle has six steps: build the API, secure it, describe it, use it, and optionally share or certify it [9].

Facts that matter in practice, as of December 2026 [9]:

- **Authentication:** generic OAuth 2.0, OAuth 2.0 for specific services (Microsoft Entra ID is recommended), basic authentication or API key.
- **Redirect URI:** OAuth 2.0 connectors use a per-connector redirect URI. Connectors created before February 2024 that used the global redirect URI had to be updated or they stopped working for new connections.
- **Changes are expensive:** if you add, remove or change a field in the API, you republish the connector, remove the connection in every app that uses it and add it again.
- **Sharing:** within your organization is optional; certification is needed only to share with all customers.
- **For agents:** "For your agent to use it, the connector must be viewable and shared across your organization" [10].

The republish rule is where the hidden cost comes from. Every change to the API means work in every consumer.

### The alternatives you should check first

| Option | Use it when | Watch out for |
|---|---|---|
| Standard or certified connector | A connector for the service already exists | Premium connectors need premium licenses for flows and apps |
| MCP server as a tool | The service offers an MCP server, or you can host one | Streamable transport only; SSE is no longer supported after August 2025 [11] |
| Dataverse MCP server | The data already lives in Dataverse | Credit costs per call; the admin must enable it and allowed clients [12] |
| REST API tool in Copilot Studio | One agent needs a few endpoints | Lives with that agent, less reusable [10] |
| Custom connector | You own the API, several apps and flows need it, and no standard option fits | Republish and reconnect on every change [9] |

Some details for the MCP options:

- In Copilot Studio, you add an MCP server under **Tools** > **Add a tool** > **New tool** > **Model Context Protocol** [11]. Authentication can be none, API key or OAuth 2.0 [11].
- MCP is not a way around governance: "if a data policy regulates Power Platform connectors, it also regulates access to the MCP server and its tools for your agent" [11].
- The Dataverse MCP server lives at `https://{dataverseOrgName}.crm.dynamics.com/api/mcp` and offers tools such as `search_data`, `create_record`, `update_record` and `read_query`. Delete operations run "only after explicit user approval" [12].
- Billing as of December 2026: `search_data` uses usage-based Copilot Credit billing; the other Dataverse MCP tools follow the "text and generative AI tools (basic)" rate [12], which is 1 Copilot Credit per 10 responses [13].

### If you build one, make it agent-ready

Agents choose tools by name and description. Copilot Studio's tool page says it plainly: "Generative orchestration uses the description to decide when to use the tool. Say what the tool does and when to use it" [10]. For a custom connector this means:

- One clear summary per operation, written as an action: "Create customer complaint," not "POST /complaints."
- A plain-English description for every parameter, with required fields marked.
- Small, typed responses. Agents and flows handle a short object better than a large nested payload.
- The connector inside a solution, imported before the connection references and the agent [1].
- Classified in your data policies like any other connector (see the unit on [governance at scale](https://www.m365.fm/learn/course/power-platform-advanced/power-platform-managed-environments/)).

Keep the number of tools on an agent reasonable. An agent can have up to 128 tools with generative orchestration, but Microsoft recommends 25 to 30 for the best results [10].

## Worked example 1: an expense agent from dev to production

**Situation:** a team of four builds an expense agent with two agent flows, a SharePoint list and a custom connector to the finance system API. The company has GitHub Enterprise and three environments.

1. **Solution setup.** One solution with the publisher prefix `fin`. It contains the agent, both agent flows, the custom connector, two connection references (SharePoint and finance API) and three environment variables: list URL, finance API base URL and approval threshold [1][7].
2. **Configuration hygiene.** The current values of the environment variables are removed from the solution before export [7]. The finance API key is a secret-type environment variable read from Azure Key Vault [7].
3. **Identity.** One app registration, one application user in each environment with an import-capable role [8]. The client secret lives in the GitHub environments `test` and `production` [4].
4. **Pipeline.** Pull requests run `check-solution`. A merge builds the managed zip once. Test receives it with the test settings file; production receives the identical file after a reviewer approves in GitHub [6][14].
5. **Order.** Because the solution contains a custom connector, the team checks that the connector is created before connection references bind to it [1].
6. **After import.** The admin binds production connections, turns on the Teams and Microsoft 365 Copilot channel, shares the agent with the finance security group and runs a smoke test as a normal user [1].

**Result:** nobody edits anything directly in test or production.

## Worked example 2: build the connector or not?

**Situation:** a sales operations team wants an agent to read and update records in a third-party CRM. The vendor offers a certified connector with read actions only, a public REST API and, since last quarter, an MCP server.

The team asks four questions. Does the certified connector cover the actions? Reads yes, updates no. Does the MCP server cover updates? Yes, with OAuth 2.0 [11]. Do apps and cloud flows need the updates too? No, only the agent. Who maintains the integration? The vendor.

**Decision:** the team uses the MCP server as a tool in Copilot Studio, scoped to the update operations it needs, and keeps the certified connector for read-only flows. The data policy covers both, because MCP access in Copilot Studio relies on Power Platform connectors [11]. A custom connector would have made sense only if several apps and flows needed the update actions and the MCP server did not exist.

## Common mistakes

| Mistake | Better approach |
|---|---|
| Building in the default environment and exporting from there | Dedicated development environment and a preferred custom solution [1] |
| Shipping environment variable values in the solution | Remove current values before export; supply them per environment [7] |
| Rebuilding the managed solution for production | Promote the same artifact that passed test [1] |
| Floating `@v1` forever | Pin a tested version and read the release notes [3] |
| One custom connector per AI tool | Check standard connectors, MCP servers and REST tools first [10][11] |

## Limits and licensing (as of December 2026)

- **GitHub Actions:** free actions; 2,000 free action minutes per month with a GitHub subscription; only environments with a Dataverse database [2]. `deploy-package` runs on Windows only [3].
- **Pipelines in Power Platform:** target environments must be Managed Environments, which require premium licenses; managed solutions only; no cross-tenant deployment [5].
- **Copilot Studio CLI:** no service principal deployment from CI/CD yet [1].
- **Environment variables:** 2,000 characters per value; maximum solution size 95 MB [7].
- **Custom connectors:** republish and reconnect after field changes; per-connector redirect URI for OAuth 2.0 [9].
- **MCP in Copilot Studio:** streamable transport only [11]. Dataverse MCP tools are billed in Copilot Credits [12][13].
- **Agent runtime cost:** the pipeline itself does not consume Copilot Credits; the agents and flows you deploy do. See the unit on [agent flows or Power Automate](https://www.m365.fm/learn/course/power-platform-advanced/agent-flows-vs-power-automate/) for the cost model.

## FAQ

### Should I use Power Platform pipelines or GitHub Actions?

Start with pipelines if your makers need a simple, safe deployment button and your targets are Managed Environments. Choose GitHub Actions when you want source control, pull request reviews and release rules in the tool your developers already use. Microsoft rates pipelines as low effort and GitHub Actions as moderate [1][5].

### Do GitHub Actions for Power Platform cost money?

The actions are free. You need a GitHub subscription, and you get 2,000 action minutes per month at no cost; extra minutes follow GitHub pricing [2].

### Can I deploy Copilot Studio agents with GitHub Actions?

Yes, as part of a solution. The agent, its topics and flows travel in the solution. Channels, sharing, authentication settings and the actual connections must be configured in each target environment [1].

### How do I set connection references in an automated deployment?

Use a deployment settings file with `ConnectionReferences` entries that map each logical name to a connection ID in the target environment. Generate the template with `pac solution create-settings` [6].

### Is a custom connector or an MCP server better for an agent?

If a maintained MCP server exists for the service, it is often the smaller long-term cost for agent scenarios. Build a custom connector when you own the API and apps and flows also need it. Both are governed by your data policies [9][11].

## Conclusion and next steps

Power Platform ALM with GitHub Actions is less about YAML than about discipline. Keep everything in solutions and keep values out of them. Deploy as a service principal. Build the managed artifact once, promote it, and check the settings that never travel after every release. For connectors, ask the cheaper question first: does a standard connector, an MCP server or a REST tool already do the job?

Your next steps:

1. List every connection reference and environment variable in your main solution and remove the current values from it.
2. Create an app registration and application users in development, test and production.
3. Fork Microsoft's GitHub Actions lab samples and add a test stage.
4. Write your post-deployment checklist from the list in this article.
5. Continue with the final unit, the [Planner automation agent](https://www.m365.fm/learn/course/power-platform-advanced/planner-automation-agent/), and ship it with this pipeline.

More on the topic: our posts [Why Power Platform ALM breaks and how to fix it](https://www.m365.fm/community/u/mirko-p/blog/why-power-platform-alm-breaks-and-how-to-fix-it/), [Copilot Studio ALM: move agents between environments](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-alm-move-agents-between-environments-step-by-step/) and [Stop paying the API tax](https://www.m365.fm/community/u/mirko-p/blog/stop-paying-the-api-tax-why-custom-connectors-are-draining-your-budget/), plus the glossary entries for [service principal](https://www.m365.fm/entity/service-principal/), [connection references](https://www.m365.fm/entity/connection-references/) and [custom connectors](https://www.m365.fm/entity/custom-connectors/). The full course is at **[Power Platform Advanced](https://www.m365.fm/learn/course/power-platform-advanced/)**.

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and works as a Microsoft 365 consultant. On m365.fm he publishes explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026 (S). Dates are the "last updated" dates shown on the pages.

1. Establish an application lifecycle management strategy (Copilot Studio guidance; last updated November 25, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/guidance/alm (S)
2. GitHub Actions for Microsoft Power Platform (last updated August 20, 2026). Microsoft Learn. https://learn.microsoft.com/power-platform/alm/devops-github-actions (S)
3. Available GitHub Actions for Microsoft Power Platform (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/devops-github-available-actions (S)
4. Tutorial: Automate solution deployment using GitHub Actions for Microsoft Power Platform (last updated October 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-gb/power-platform/alm/tutorials/github-actions-deploy (S)
5. Overview of pipelines in Power Platform (last updated November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/pipelines (S)
6. Pre-populate connection references and environment variables for automated deployments (page date February 25, 2022; metadata July 29, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/conn-ref-env-variables-build-tools (S)
7. Environment variables overview (last updated October 9, 2026). Microsoft Learn. https://learn.microsoft.com/powerapps/maker/data-platform/environmentvariables (S)
8. Manage application users in the Power Platform admin center (last updated April 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/manage-application-users (S)
9. Custom connectors overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/connectors/custom-connectors/ (S)
10. Add tools to custom agents (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/add-tools-custom-agent (S)
11. Connect your agent to an existing Model Context Protocol (MCP) server (last updated November 18, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/mcp-add-existing-server-to-agent (S)
12. Dataverse as an MCP server (last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/data-platform-mcp (S)
13. Copilot Credits billing rates and management (last updated November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/requirements-messages-management (S)
14. import-solution action definition (`action.yml`, main branch). Microsoft, GitHub repository microsoft/powerplatform-actions. https://github.com/microsoft/powerplatform-actions/blob/main/import-solution/action.yml (S)

# Editorial notes

**Course context:** Unit 19 of 20 of "Power Platform Advanced" (`power-platform-advanced`, slug `power-platform-alm-pipelines`, videos oN_CwyNgf9Y and XQiweTktF0w, embedded by the site before the first H2). Main keyword "Power Platform ALM with GitHub Actions"; the slug says "pipelines", so in-product pipelines are covered as a comparison. Neighbours: unit 18 (autonomous agents) and unit 20 (Planner agent); governance (unit 8) and agent flow cost (unit 17) are linked, not repeated. No exam codes.

**Video flags:** oN_CwyNgf9Y opens with a conference announcement (about the first 80 seconds); content otherwise current. XQiweTktF0w is an opinion piece; its cost and percentage figures are the speaker's estimates and are not repeated. Its statement that Dataverse MCP create/update/delete are "on the roadmap" is partly outdated: create_record, update_record and delete_record are documented [12].

**Open points:** (a) Resolved in Round B: [3] doesn't list a settings file parameter, but the action definition [14] has `use-deployment-settings-file` and `deployment-settings-file`. (b) GA status of MCP in Copilot Studio and of the Dataverse MCP server is not stated on [11][12]; the article avoids a GA claim. (c) The Who Am I action full path is not shown on [3]; the article uses the page name `whoAmI`.

**Internal links (verified against repo data, not live HTTP):** course page (3x), unit articles 18, 20, 8, 16, 17; entities service-principal, connection-references, custom-connectors, mirko-peters (data/entities.json); blog keys why-power-platform-alm-breaks-and-how-to-fix-it, copilot-studio-alm-move-agents-between-environments-step-by-step, stop-paying-the-api-tax-why-custom-connectors-are-draining-your-budget (data/sidebar_related.json).

## Review log

### Round 1: draft 2026-12-04

- Draft written December 4, 2026 from the unit 19 section of copilot-studio-guide.md, `data/video_seo/en.json.gz` (oN_CwyNgf9Y), German transcripts of oN_CwyNgf9Y and XQiweTktF0w, and 13 Microsoft sources opened today with WebFetch.
- Style: plain US English, no em dashes, volatile facts dated "as of December 2026".
- Word count (`wc -w`, H1 through conclusion): 4588.
- Pending reviews: fact checker, SME (Power Platform ALM).

### Round A: fact check 2026-12-04

- Re-opened [1], [2], [3], [5], [7], [8], [9], [10], [11], [12], [13] today. Confirmed: ALM guidance quotes, deployment tool table with "(preview)" for the CLI and MCP server, CLI service principal limit, non-solution-aware settings and export issues [1]; free actions, 2,000 minutes, Dataverse requirement, Windows and Linux runners, MFA wording [2]; action names, `CheckSolutionLogs`, `@v1` warning, `deploy-package` Windows only, no settings file parameter on `import-solution` [3]; pipelines host, managed targets, premium licenses, one solution at a time, single tenant, "Upgrade without Overwrite customizations", October 2026 notice [5]; environment variable types, 2,000 characters, 95 MB, precedence [7]; application user path and notes [8]; custom connector facts [9]; 128 tools, 25 to 30 recommended [10]; MCP path, auth types, streamable only, data policy sentence [11]; Dataverse MCP endpoint, tools, delete approval, billing [12][13].
- Fixed: added the one-time 30-day extension to the pipelines notice [5]; updated open point (a).
- Still open: GA status of MCP in Copilot Studio and of the Dataverse MCP server (not stated on [11][12]). [4] and [6] not re-opened (no volatile claims).

### Round B: critic/SEO/expert 2026-12-04

- Expert fix: Step 5 said GitHub `import-solution` has no deployment settings file option and suggested a `pac` workaround. The action's `action.yml` in microsoft/powerplatform-actions (opened today) has `use-deployment-settings-file` and `deployment-settings-file`; text corrected, source [14] added, open point (a) closed.
- SEO: meta title 57, description 143 characters; keyword in H1, short answer, conclusion and the H2 "Set up GitHub Actions for Power Platform". FAQ 5 questions; course page 2x; prev (unit 18) and next (unit 20) links correct. Word count kept under the 4,600 limit.

