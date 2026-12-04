# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Apps Code Apps with React: Build, Git and CI/CD (53 characters) |
| Meta description | Build a Power Apps code app with React, TypeScript and the pa CLI: data sources, generated services, Git workflow, solutions and service principal CI/CD. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/power-apps-code-apps-react/` |
| Main keyword | Power Apps code apps React |
| Search intent | How-to for developers: "How do I build a React code app for Power Apps in VS Code, keep it in Git and deploy it through a pipeline?" Audience: web and Power Platform developers who already know what code apps are and want a working, repeatable workflow |
| Secondary keywords | pa app push, pa app add data-source, code apps Dataverse generated services, code apps CI/CD service principal, code apps power.config.json, code apps environment variables, code apps solution ALM, pac code vs pa CLI |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4124 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Power Apps code apps React tutorial VS Code Git pa app push GitHub Actions". The first page holds the Microsoft Learn quickstarts (the older "create your first code app" page in several languages and the current "create an app from scratch" page), the PowerAppsCodeApps GitHub repository, the Power Platform blog post on general availability, a SharePoint Europe "let's get started" post, a 2025 blogger step-by-step guide with errors and fixes, and AI skill listings for the code apps plugin.

| Page | approx. words | Strengths | Gaps for a developer team |
|---|---|---|---|
| Microsoft Learn quickstarts and how-to pages | 500 to 1,800 each | exact commands, prerequisites, generated service APIs | spread over more than 20 pages; no end-to-end picture of repository, branches, solutions and pipeline |
| PowerAppsCodeApps GitHub repo | samples and templates | runnable React and Vite code | no ALM or governance guidance |
| Community posts from 2025 | 1,000 to 2,500 | real errors and fixes | written for the preview `pac code` commands and the old `initialize()` call, both outdated |

**Gaps this article fills:** No ranking page walks a developer from an empty folder to a governed, repeatable release: project layout, what to commit, typed Dataverse calls, environment variables and connection references, solution targeting, service principal publishing from a pipeline, and the Content Security Policy traps. Most community tutorials still use preview commands. This article uses the current `pa` CLI, shows one GitHub Actions example built from the documented environment variables, and lists the limits that matter for a release plan as of December 2026.

---

# Power Apps Code Apps with React: From VS Code to a Governed Release

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** A Power Apps code app is a single-page web app, for example React with TypeScript and Vite, that you build in Visual Studio Code and publish to Power Platform with the npm-based Power Apps CLI (`pa app init`, `pa app run`, `pa app push`) [1][3][4]. The CLI generates typed TypeScript models and services for every connector or Dataverse table you add, so your React components call data like a normal API [5][7]. Your source lives in your own Git repository, because Power Platform Git integration does not support code apps as of December 2026 [1][9]. For releases, push into a Dataverse solution, use environment variables and connection references, and publish from a pipeline with a service principal [8][9][10].

> **Key takeaways**
> - Use the npm Power Apps CLI (`@microsoft/power-apps-cli`, command `pa`). The older `pac code` commands are still marked preview, and Microsoft points to the npm CLI for current features [3][17].
> - The client library `@microsoft/power-apps` 1.0 removed `initialize()`. Delete it from older samples [15].
> - `pa app add data-source` writes typed files to `src/generated/models` and `src/generated/services` and checks data policies before it adds a connector [6][7].
> - `pa app push --solution-id <guid>` places the app in a solution. In CI, set `PA_CLI_SOLUTION_ID` and service principal variables and run `pa app push --non-interactive` [9][10].
> - Assets are served from a public endpoint. Never bundle secrets or sensitive data into the build [13].
> - End users need Power Apps Premium or an equivalent option. Premium lists at $20 per user/month and rises to $22 on January 1, 2027 [1][18].

> **About this unit:** This is unit 1 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm for professional developers. This unit is about the code-first workflow for code apps: project setup, typed data access, Git and automated releases. The next unit covers how [fusion teams split work between pro developers and makers](https://www.m365.fm/learn/course/power-platform-developer-advanced/fusion-development-teams/).

## Where Power Apps code apps fit for a React developer

Microsoft describes code apps as a way to "bring Power Apps capabilities into custom web apps built in a code-first IDE" [1]. You write a single-page application. Power Platform hosts it, signs users in with Microsoft Entra ID, and enforces sharing limits, Conditional Access and data policies [1][2]. You do not write any authentication code, and you do not run a web server.

The two unit videos show this well. The first one explains where canvas apps hit limits (custom CSS, npm libraries, animations) and how code apps remove those limits. The second one walks through the CLI workflow, Git, pipelines, Entra sign-in and GitHub Copilot as a coding partner. Two points in the videos are now outdated:

- The first video shows preview-era commands (init, dev, push through an earlier tool). The current commands are `pa app init`, `pa app run` and `pa app push` from the npm Power Apps CLI [3][4].
- The second video calls code apps "Vibe Code". Do not mix this up with Power Apps vibe, a separate AI app builder that is retiring: editing ended November 30, 2026, and apps are no longer reachable after December 31, 2026 [19]. Code apps are not affected and have been generally available since February 5, 2026 [2].

The three runtime layers are simple [5]:

| Layer | What it does | Who owns it |
|---|---|---|
| Your code | React components, state, routing, styling | You |
| Power Apps client library (`@microsoft/power-apps`) | APIs for context and data, plus the generated models and services that call connectors | Microsoft (npm package), generated into your repo |
| Power Apps host | Sign-in, app loading, error messages when the app cannot load | Microsoft |

The file that ties these together is `power.config.json`. Both the CLI and the client library read it for connections and publishing. Your app logic does not need to touch it [5]. It is a normal file in your repository, so it shows up in pull requests whenever a data source changes.

## Prerequisites and environment setup

Before the first command, check four things.

1. **Tools.** An IDE such as Visual Studio Code, Node.js LTS, npm, Git and the Power Apps CLI [1].
2. **The environment switch.** A Power Platform admin or environment admin turns code apps on per environment: Power Platform admin center, **Manage**, **Environments**, select the environment, **Settings**, **Product**, **Features**, then the **Enable code apps** toggle under **Power Apps code apps**, then **Save** [1]. Environment groups and rules can set this for many environments at once [1].
3. **A development environment with Dataverse.** You need Dataverse if you want the app inside a solution. Without Dataverse, `pa app push` publishes the app without a solution [9].
4. **Licenses for testers and users.** Anyone who runs the app needs Power Apps Premium, pay-as-you-go, an App Pass, auto-claim, or a Dynamics 365 license with Power Apps use rights [1].

A note on developer environments as of December 2026: signing up for the Power Apps Developer Plan no longer creates a developer environment since November 15, 2026. Existing unmanaged developer environments are suspended from December 15, 2026 and deleted from January 15, 2027. Managed developer environments are not affected [20]. If your personal sandbox is an unmanaged developer environment, enable Managed Environments on it or move your solution out now [20].

## Step 1: Create and initialize the React project

The current quickstart starts from Microsoft's Vite template and installs the CLI globally [3]:

```bash
npx degit github:microsoft/PowerAppsCodeApps/templates/vite my-app
cd my-app
npm install --global @microsoft/power-apps-cli
npm install --global @microsoft/power-apps
npm install
pa app init --display-name "Asset Requests" --environment-id <environment-id>
```

`pa app init` prompts you to sign in if you are not signed in yet [3]. It also accepts `--build-path` (default `./dist`), `--file-entry-point` (default `index.html`) and `--app-url` for the local dev server (default `http://localhost:3000`) [4][11]. If your Vite config uses a different port or output folder, set these values here so you do not fight them later.

Run the app locally:

```bash
pa app run
```

Open the URL labeled **Local Play** in the same browser profile you use for your Power Platform tenant [3]. Chrome and Edge block requests from public origins to local endpoints by default, so you may need to allow local network access, and embedded scenarios need `allow="local-network-access"` on the iframe [3]. Managed browsers in many companies block this by policy. Clear it with your desktop team before a workshop, not during it.

If you work with an AI coding agent, Microsoft also offers a code apps plugin for the GitHub Copilot CLI (`/plugin install code-apps-preview@power-platform-skills`). It scaffolds the project, adds connectors and deploys by running the same CLI commands [16]. The plugin name still says preview. Treat it as a fast start, then review every generated file like any other pull request.

## Step 2: Add data sources and use the generated services

### Adding data

Every data source goes through `pa app add data-source` [4]:

```bash
# Native Dataverse table
pa app add data-source --connector dataverse --table cr123_assetrequest

# Actions of a connector, for example Office 365 Users
pa app add data-source --connector shared_office365users --connection-id <connection-id>

# Several SQL tables from one database
pa app add data-source --connector shared_sql --connection-id <connection-id> \
  --dataset "<server-name,database-name>" --table "[dbo].[Assets]" --table "[dbo].[Locations]"
```

Run the command without parameters in an interactive terminal and it prompts for connections, datasets and tables [7]. For connectors that support both tables and actions, such as SharePoint and SQL Server, pass `--as table` or `--as action`. In non-interactive mode the command fails without `--as` [4].

Two behaviors matter for teams:

- The command checks advanced connector policies and data policies. A blocked connector cannot be added. If only some actions are blocked, the CLI skips them and generates the rest. If a method you expect is missing, read the skipped-action notice [7].
- `pa app refresh data-source --name <name>` regenerates files after a schema change. Refresh does not repeat the policy check and can bring back actions that were skipped before [7]. Review the diff.

As of December 2026, all connectors are supported except Excel Online (Business) and Excel Online (OneDrive) [7]. You can also call solution-aware Power Automate flows with `pa app add flow --flow-id <id>`. The person who runs it needs access to the flow and its connections [4].

### Calling Dataverse from React

Adding a table generates a model and a service, for example `AccountsModel` and `AccountsService` [6]. You import them like any module:

```typescript
import { AccountsService } from './generated/services/AccountsService';
import type { Accounts } from './generated/models/AccountsModel';

export async function loadUsAccounts(): Promise<Accounts[]> {
  const result = await AccountsService.getAll({
    select: ['name', 'accountnumber', 'address1_city'],
    filter: "address1_country eq 'USA'",
    orderBy: ['name asc'],
    top: 50,
  });
  if (!result.success) {
    throw result.error ?? new Error('Failed to fetch accounts.');
  }
  return result.data;
}
```

The query options are `select`, `filter`, `orderBy`, `top`, `skip`, `skipToken`, `maxPageSize`, `expand` and `apply` [6]. `create`, `get`, `update` and `delete` follow the same pattern [6]. Since CLI 1.4.0 and client library 1.6.0 you also get expanded queries, OData aggregation with `apply` and `getSavedQuery` for system views. If you regenerate services with CLI 1.4.0 or later, update the client library to 1.6.0 or later before you build [6].

Keep one rule: generated files are build input, not your code. Wrap them in your own small data layer (a hook such as `useAccounts`, or a module like the one above) so that a regeneration does not ripple through 40 components.

As of December 2026, Dataverse in code apps does not support polymorphic lookups, metadata CRUD, FetchXML or alternate keys [6]. If you need those, call a Dataverse custom API through `pa app add dataverse-api` or move the logic server side. Unit 4 of this course covers [the Dataverse Web API and plug-ins](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/).

### Reading context instead of asking for it

`getContext()` from `@microsoft/power-apps/app` returns app, user and host data: `appId`, `environmentId`, `queryParams`, `dataverseOrgUrl`, the user's `objectId`, `userPrincipalName`, `systemUserId` and the host `sessionId` [14]. Use `ctx.user.systemUserId` when you need the user's Dataverse row; it differs from the Entra `objectId` [14]. This saves a "who am I" query on every load.

### Migrating older code

Many samples from 2025 call `initialize()` and wait for an `isInitialized` flag before any data call. Client library 1.0 removed `initialize`. Delete the import, the wait logic and the flags [15]. Version 1.0 added `setConfig`, which lets you plug in a logger with a `logMetric` function, for example to send session and network metrics to Azure Application Insights [15].

## Step 3: Structure the Git repository

Your Git repository is the source of truth for a code app. Power Platform Git integration, which syncs solutions to Azure DevOps or GitHub, does not support code apps as of December 2026 [1][9]. That is fine for a developer team, because you would keep React source in Git anyway. It does mean you need your own rules.

A layout that works:

```text
asset-requests/
  src/
    components/
    data/            # your wrappers around generated services
    generated/       # created by pa app add/refresh data-source
  power.config.json  # app and data source metadata
  package.json
  package-lock.json
  vite.config.ts
  .github/workflows/release.yml
```

What to commit and what not:

| Item | Commit? | Why |
|---|---|---|
| `src/`, including `src/generated/` | Yes | Builds must be reproducible without a signed-in developer re-running the CLI |
| `power.config.json` | Yes, reviewed | Holds data source metadata used for publishing [5]; check that it carries `@envvar:` references and not hard-coded sites |
| `package-lock.json` | Yes | Pins the client library version, which must match the generated services [6] |
| `dist/` | No | Build output, recreated by `npm run build` |
| Secrets, `.env` with client secrets | Never | The pipeline secret store holds them [10] |

Branching does not need anything special. A short-lived feature branch per change, a pull request with a build check, and a protected main branch are enough. Add one review rule: any change to `power.config.json` or `src/generated/` needs a second look, because it means a data source, connection or schema changed.

If the solution also contains canvas apps, flows or tables built by makers, that solution can use Power Platform Git integration on its own, while the code app source stays in your repository. Microsoft's Git integration guidance recommends building code-first components through a build process and importing the result, so source code stays the single source of truth [21]. Unit 2 explains how to organize that split in a fusion team.

## Step 4: Make the app portable across environments

A code app that reads `https://contoso.sharepoint.com/sites/dev-assets` in production is a classic bug. Two features prevent it.

**Environment variables in data sources.** Reference environment variable schema names with the `@envvar:` prefix [8]:

```powershell
pa app add data-source --connector shared_sharepointonline --connection-id <connection-id> `
  --dataset "@envvar:crd1b_SharepointSiteVar" --table "@envvar:crd1b_sharepointList"
```

`power.config.json` then stores the references, and each target environment resolves its own values [8]. `pa app list-environment-variables` shows what the app can see [4].

**Connection references.** Bind the data source to a connection reference instead of a personal connection [7]:

```bash
pa connection list-references          # find the logical name
pa app add data-source --connector shared_sharepointonline \
  --connection-ref <connection-reference-logical-name> \
  --solution-id <solution-id> --as table
```

A connection reference is a solution component that points to a connection, so the solution stays portable across Dev, Test and Prod [7].

## Step 5: Publish into a solution

`pa app push` packages the compiled app and publishes it [5]. Solution placement follows clear rules [9]:

| Situation | What the CLI does |
|---|---|
| First publish, no `--solution-id` | Uses the environment's preferred solution; if none is set, Dataverse uses the Common Data Service Default Solution; then the Default solution; without Dataverse, no solution |
| Later publish, no `--solution-id` | Keeps the current solution membership |
| Any publish with `--solution-id <guid>` | Adds the app to that solution; names are not accepted, only GUIDs |
| `--solution-id` in an environment without Dataverse | Stops with an error |

Set a preferred solution in your dev environment, or always pass the GUID. Otherwise the first push from a new developer can land in the Default solution and never travel. You can also add an existing code app in the maker portal: **Solutions**, select the solution, **Add existing**, **App**, **Code app** [9].

From there, the solution moves like any other: Power Platform Pipelines for Dev, Test and Prod with preflight checks for dependencies and connection references, or your own pipeline [9]. Unit 12 covers [Azure DevOps pipelines with Power Platform Build Tools](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/) for the solution side.

## Step 6: Publish from CI with a service principal

For a build server, the CLI supports service principal authentication [10]. The flow has a one-time step and a recurring step.

**One time, from a maker's machine:** share the app with the service principal with edit rights. Use the object ID from **Enterprise applications**, not the object ID from **App registrations** [10]:

```console
pa auth login --account <maker-email>
pa app share --principal <enterprise-application-object-id> --access edit
```

A service principal cannot grant itself access, and environment permissions alone do not allow it to update an existing app [10]. Keep the share command out of the pipeline [10].

**Every release, in the pipeline:** set `PA_CLI_USE_SP_AUTH=true` (or `CI=true`), plus `PA_CLI_SP_CLIENT_ID`, `PA_CLI_SP_CLIENT_SECRET` and `PA_CLI_SP_TENANT_ID`, then build and run `pa app push --non-interactive` [10][11]. Both selectors need the literal lowercase value `true`. Missing or blank credentials end with exit code 4, and the CLI does not fall back to a cached user [4][10]. Exit code 0 means the update was published [10].

The following GitHub Actions workflow is an example built from those documented variables. It is not a Microsoft template; adapt names and triggers to your repository:

```yaml
name: release-code-app
on:
  push:
    branches: [main]
jobs:
  publish:
    runs-on: ubuntu-latest
    environment: test
    env:
      PA_CLI_USE_SP_AUTH: "true"
      PA_CLI_SP_CLIENT_ID: ${{ vars.PA_SP_CLIENT_ID }}
      PA_CLI_SP_TENANT_ID: ${{ vars.PA_SP_TENANT_ID }}
      PA_CLI_SP_CLIENT_SECRET: ${{ secrets.PA_SP_CLIENT_SECRET }}
      PA_CLI_ENVIRONMENT_ID: ${{ vars.PA_ENVIRONMENT_ID }}
      PA_CLI_SOLUTION_ID: ${{ vars.PA_SOLUTION_ID }}
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: lts/*
      - run: npm ci
      - run: npm install --global @microsoft/power-apps-cli
      - run: npm run build
      - run: pa app push --non-interactive
```

`PA_CLI_ENVIRONMENT_ID` and `PA_CLI_SOLUTION_ID` are documented counterparts of `--environment-id` and `--solution-id` [9][11]. Use a GitHub environment per stage so each stage has its own variables and approval rules. Pin the CLI version once your team has settled on one, so a new CLI release does not change generated output in the middle of a sprint.

One design choice to make early: either publish the code app into each environment directly from CI (as above), or publish only to a dev or build environment and let the solution carry the app to Test and Prod through a pipeline [9]. Both work. Do not mix them for the same app, or you will get unmanaged layers on top of managed ones.

## Step 7: Security settings you must plan for

**Content Security Policy.** Code apps enforce a CSP by default. `connect-src` is `'none'`, `script-src` is `'self'` plus platform values, `frame-ancestors` is `'self' https://*.powerapps.com` [12]. Custom values are appended to a default, except where the default is `'none'`, where your values replace it [12]. CSP is set per environment in the Power Platform admin center, or through the REST API when there is no Dataverse [12]. In practice: a React app that calls a third-party REST API directly with `fetch` fails until an admin allows that origin. Route such calls through a connector or a custom connector instead, so they stay under data policies. Use report-only mode first when you change CSP [12].

**Public assets.** Published assets sit on a publicly accessible endpoint without IP restrictions. Use Conditional Access for location rules, and do not put sensitive data in the app bundle [13]. Anything in your JavaScript is readable by anyone who finds the URL. Keys belong in connections or server-side services.

**Known gaps as of December 2026:** no Storage SAS IP restriction, no Secure Implicit Connections, no Power Platform Git integration, no Power Apps for Windows, no Power BI data integration function (embedding through the Power Apps visual works), no SharePoint forms integration [1].

**What you get for free:** consent dialogs for connector permissions, canvas app sharing limits, app quarantine, data policy enforcement at launch, Conditional Access per app, tenant isolation, B2B guest access and health metrics in the admin center [1].

You can hide the Power Apps header and customize the request-access text through app settings in `power.config.json`; `pa app push` validates those settings before publishing [4][13].

## Worked example: an asset request app

A facilities team wants a request app with a drag-and-drop floor plan. A canvas app cannot do the floor plan well. Two developers build a code app.

1. **Setup.** Admin enables code apps in `Facilities-Dev`, `Facilities-Test` and `Facilities-Prod` through an environment group rule [1]. The team creates the solution `FacilitiesAssets` in Dev and sets it as preferred solution [9].
2. **Scaffold.** `npx degit ... templates/vite asset-requests`, `pa app init --display-name "Asset Requests"`, commit to a new GitHub repository [3].
3. **Data.** A maker already built the Dataverse table `cr123_assetrequest` and a SharePoint list for floor plan images. The developers add the table natively and the list through a connection reference with `@envvar:` site and list values [7][8].
4. **Code.** React components use a `useAssetRequests` hook that wraps `AssetrequestsService.getAll` and `create`. The current user's Dataverse ID comes from `getContext()` for the "my requests" filter [6][14].
5. **Flow.** Approval routing stays a Power Automate flow owned by the maker, called with `pa app add flow` [4].
6. **CI.** The pipeline above publishes to Dev on every merge to main. The solution moves to Test and Prod through Power Platform Pipelines with approvals [9].
7. **Licensing.** 120 requesters run the app. At $20 per user/month that is $2,400 per month; from January 1, 2027 at $22 it is $2,640 [18]. Users who already hold Premium for other apps add no cost [1].

What the team avoided: a personal connection in `power.config.json`, a dev SharePoint URL in production, and a developer's laptop as the only machine that can release.

## Common mistakes

- **Following a 2025 tutorial.** It uses `pac code` and `initialize()`. Use `pa` and remove `initialize` [15][17].
- **Not committing `src/generated`.** CI then needs a signed-in user to regenerate files. Commit them and review diffs.
- **Upgrading the CLI but not the library.** Services generated by CLI 1.4.0 or later need `@microsoft/power-apps` 1.6.0 or later [6].
- **Using the wrong object ID for sharing.** Use the Enterprise application object ID [10].
- **Expecting `--solution-id` to take a name.** It takes a GUID only [9].
- **Calling external APIs with `fetch`.** CSP `connect-src` is `'none'` by default [12].
- **Assuming Git integration covers everything.** It does not include code apps [1].
- **Shipping secrets in the bundle.** Assets are public [13].

## Code apps limits and licensing (as of December 2026)

| Topic | Status |
|---|---|
| Availability | Generally available since February 5, 2026 [2] |
| Connectors | "1,500+" in Learn [1], "1,400+" in the GA blog [2]; all supported except the two Excel Online connectors [7] |
| CLI | npm Power Apps CLI `pa`; `pac code` still labeled preview [4][17] |
| Dataverse gaps | Polymorphic lookups, metadata CRUD, FetchXML, alternate keys [6] |
| Platform gaps | Git integration, Power Apps for Windows, SharePoint forms, SAS IP restriction, Secure Implicit Connections [1] |
| End-user license | Power Apps Premium, pay-as-you-go, App Pass, auto-claim or qualifying Dynamics 365 [1] |
| Price | Power Apps Premium $20 per user/month, $22 from January 1, 2027; 2,000-seat plan $12, then $14 [18] |
| Developer sandboxes | Unmanaged developer environments suspended from December 15, 2026 [20] |

## FAQ

### How do I create a Power Apps code app with React?

Start from the Vite template with `npx degit github:microsoft/PowerAppsCodeApps/templates/vite my-app`, install `@microsoft/power-apps-cli` and `@microsoft/power-apps`, then run `pa app init`, `pa app run` and, after `npm run build`, `pa app push` [3].

### What is the difference between pac code and pa app?

`pac code` is the command group in the Power Platform CLI and is still labeled preview. Microsoft recommends the npm-based Power Apps CLI with `pa app` commands for current features [17][4].

### Can I use Git with Power Apps code apps?

Yes, your own Git repository holds the source. Power Platform Git integration, which syncs solutions to a Git provider, does not support code apps as of December 2026 [1][9].

### How do I deploy a code app with a pipeline?

Share the app once with the service principal with edit access, then in the pipeline set `PA_CLI_USE_SP_AUTH=true` and the three `PA_CLI_SP_*` variables, build, and run `pa app push --non-interactive` [10].

### How do I add a code app to a solution?

Run `pa app push --solution-id <guid>`, set `PA_CLI_SOLUTION_ID` in CI, or add it in the maker portal under **Add existing**, **App**, **Code app** [9].

### Why does my code app fail to call an external API?

The default Content Security Policy sets `connect-src` to `'none'`. Use a connector or ask an admin to allow the origin in the environment's CSP settings [12].

### Do code app users need a premium license?

Yes. They need Power Apps Premium or one of the listed alternatives such as pay-as-you-go, an App Pass or auto-claim [1].

## Conclusion and next steps

Code apps let a developer team use React, TypeScript, npm and Git without giving up Entra sign-in, connectors and data policies [1][2]. The hard part is not the first build. It is a release process that works without a specific laptop: typed services committed to Git, environment variables and connection references instead of hard-coded sources, solution targeting by GUID, and a service principal that publishes from CI [7][8][9][10]. Plan for the Content Security Policy and the public asset endpoint from day one [12][13].

**Your next steps**

- [ ] Ask your admin to enable code apps in a managed dev environment and set a preferred solution [1][9]
- [ ] Scaffold the Vite template, add one Dataverse table and wrap the generated service in your own hook
- [ ] Replace any personal connection with a connection reference and `@envvar:` values
- [ ] Set up the service principal share once and add a CI job with `pa app push --non-interactive`
- [ ] Continue with unit 2 on [fusion development teams](https://www.m365.fm/learn/course/power-platform-developer-advanced/fusion-development-teams/), and later unit 10 on [Azure Functions as code glue](https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-functions-power-automate/), or go back to the [course overview](https://www.m365.fm/learn/course/power-platform-developer-advanced/)

Glossary on m365.fm: [code apps](https://www.m365.fm/entity/code-apps/), [Power Apps SDK](https://www.m365.fm/entity/power-apps-sdk/), [React](https://www.m365.fm/entity/react/), [GitHub Actions](https://www.m365.fm/entity/github-actions/), [Pipelines in Power Platform](https://www.m365.fm/entity/power-platform-pipelines/), [Managed Environments](https://www.m365.fm/entity/managed-environments/), [Power Apps Premium](https://www.m365.fm/entity/power-apps-premium/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. Microsoft Learn pages marked "GitHub" were read from raw.githubusercontent.com/MicrosoftDocs/<repo>/main, the source of the Learn page; "ms.date" is the date in that file.

1. Power Apps code apps overview (ms.date September 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview (S, GitHub)
2. Chodak, J.: Generally available: host and run code apps in Power Apps (February 5, 2026). Microsoft Power Platform Blog. https://www.microsoft.com/en-us/power-platform/blog/power-apps/generally-available-host-and-run-code-apps-in-power-apps/ (S)
3. Quickstart: Create a code app using the Power Apps CLI (ms.date August 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/create-an-app-from-scratch (S, GitHub)
4. Power Apps CLI command reference (ms.date November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/reference/cli (S, GitHub)
5. Power Apps code apps architecture (ms.date November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/architecture (S, GitHub)
6. How to: connect your code app to Dataverse (ms.date November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-dataverse (S, GitHub)
7. How to: Connect your code app to data (ms.date November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-data (S, GitHub)
8. How to: Use environment variables in code app data sources (ms.date August 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/use-environment-variables (S, GitHub)
9. How to: Application Lifecycle Management (ALM) for code apps (ms.date August 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/alm (S, GitHub)
10. Publish Power Apps code apps with a service principal (ms.date November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/use-service-principal (S, GitHub)
11. Power Apps CLI environment variables (ms.date November 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/reference/environment-variables (S, GitHub)
12. How to: Configure Content Security Policy (ms.date April 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/content-security-policy (S, GitHub)
13. Power Apps code apps system configuration (ms.date November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/system-limits-configuration (S, GitHub)
14. How to: Get context data (ms.date October 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/retrieve-context (S, GitHub)
15. Power Apps client library for code apps v1.0 migration guide (ms.date March 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/migrate-to-v1 (S, GitHub)
16. Quickstart: Build a code app with GitHub Copilot (ms.date June 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/quickstart-github-copilot (S, GitHub)
17. Microsoft Power Platform CLI code command group (generated reference). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/code (S, GitHub)
18. New pricing for Power Apps Premium. Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S)
19. Migrate apps from Power Apps Vibe (ms.date December 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/vibe/migrate-apps (S, GitHub)
20. Important changes (deprecations) coming in Power Platform: deprecation of unmanaged developer environments and the Power Apps Developer Plan (ms.date November 23, 2026; phase dates from the page's include files). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/important-changes-coming (S, GitHub)
21. Overview of Git integration in Power Platform (ms.date April 21, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/git-integration/overview (S, GitHub)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`, Advanced), unit 1 "Code apps with React and Git". Videos: mAg-uTC27LU "Power Apps Code Apps Explained: React, VS Code and SDK" and m84qKMJBxDM "Power Apps Code Apps: Build with React, VS Code and Git" (English summaries and chapters reviewed).
- Scope: the beginner orientation (what code apps are, code apps vs canvas vs PCF) is covered by the Power Platform Foundations unit `power-apps-code-apps`, which is not linked here per brief. This article stays on the developer workflow.
- Video flags: preview-era commands in mAg-uTC27LU replaced by `pa app` [3][4]; the "Vibe Code" nickname in m84qKMJBxDM separated from Power Apps vibe, which is retiring [19]. The opening event ad in mAg-uTC27LU ignored.
- Not from a source (team practice, marked as such or written as advice): repository layout, commit table, review rule for `power.config.json`, the wrapper-hook advice, the GitHub Actions YAML (labeled as an example built from documented variables), the advice not to mix direct publish and pipeline promotion, the worked example and its arithmetic.
- Arithmetic: 120 × $20 = $2,400; 120 × $22 = $2,640.
- Connector count differs between Learn (1,500+) [1] and GA blog (1,400+) [2]; both shown.
- Volatile: limitations [1][6][7], CLI and library versions [6], CSP defaults [12], prices [18], developer environment phases [20]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the English video summaries and 21 sources opened today (Learn pages via raw.githubusercontent.com/MicrosoftDocs/powerapps-docs and power-platform; blog and licensing news via curl).
- Verified today: overview prerequisites, admin path, license options, limitations, managed platform table [1]; GA date and wording [2]; quickstart commands [3]; CLI commands, options, exit code 4 [4]; architecture layers and power.config.json [5]; Dataverse services, options, version requirement, unsupported list [6]; policy check, refresh behavior, unsupported Excel connectors, connection references [7]; `@envvar:` syntax [8]; solution selection rules [9]; service principal flow [10]; PA_CLI variables [11]; CSP defaults and merge rule [12]; public assets [13]; getContext properties [14]; initialize removal and setConfig [15]; Copilot plugin [16]; pac code preview note [17]; prices [18]; vibe timeline [19]; developer environment phases (November 15, 2026; December 15, 2026; January 15, 2027) [20]; Git integration code-first guidance [21].
- Internal links from the slug list: course page (2x), unit 2 (next, 2x), units 4, 10, 12. Entities checked in data/entities.json: code-apps, power-apps-sdk, react, github-actions, power-platform-pipelines, managed-environments, power-apps-premium, mirko-peters.
- No exam codes, no em dashes, no YouTube links.
- Open: the GitHub Actions YAML is not tested against a tenant; telemetry setup page not opened.

### Round A: fact check 2026-12-04

- Rechecked against the GitHub sources of [1], [3], [4], [6], [7], [9], [10], [11], [12] and live [2], [18]: `PA_CLI_USE_SP_AUTH`, `PA_CLI_SP_CLIENT_ID`, `PA_CLI_SP_CLIENT_SECRET`, `PA_CLI_SP_TENANT_ID`, `CI=true`, exit code 4 [10][11]; `pa app push --non-interactive` and `PA_CLI_SOLUTION_ID` [4][9]; `PA_CLI_ENVIRONMENT_ID` is a documented global option [11]. The GitHub Actions YAML uses only these names and stays labeled as an untested example.
- Connector count confirmed as differing: "1,500+" in [1], "1,400+" in [2]; both kept as shown.
- Confirmed: CLI 1.4.0 / client 1.6.0 rule and Dataverse gaps [6]; Excel exceptions [7]; CSP defaults [12]; quickstart commands [3]; $20 to $22 and $12 to $14 from January 1, 2027 [18]; developer environment dates consistent with the course-wide fact (November 15, 2026; December 15, 2026).
- No text changes needed. Word count (`wc -w`, H1 to end of conclusion): 4119.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: the short answer covers build, typed data, Git and pipeline release. Meta title 53 and description 153 characters; FAQ 7 real-search questions; course page linked 2x; next unit (2) correct, no previous unit (unit 1).
- Two H2s now carry the keyword ("Where Power Apps code apps fit for a React developer", "Code apps limits and licensing").
- Expert check: quickstart install commands rechecked against the GitHub source of [3] (global install of `@microsoft/power-apps` is as documented). No other corrections.
- No exam codes, no em dashes, no YouTube links. Word count (`wc -w`, H1 to end of conclusion): 4124.
