# SEO metadata

| Field | Value |
|---|---|
| Meta title | Power Platform Build Tools for Azure DevOps: YAML Guide (55 characters) |
| Meta description | Deploy Power Platform solutions with Azure DevOps and Build Tools v2: workload identity, YAML stages, Checker gates, backups and rollback. (138 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-developer-advanced/azure-devops-power-platform-build-tools/` |
| Main keyword | Power Platform Build Tools Azure DevOps |
| Search intent | How-to for developers: "How do I build a reliable Azure DevOps YAML pipeline that exports, checks and deploys Power Platform solutions, and how do I roll back when a release fails?" Audience: pro developers and DevOps engineers who own Power Platform releases |
| Secondary keywords | Power Platform Build Tools YAML, PowerPlatformImportSolution@2, Power Platform service connection workload identity federation, pac admin create-service-principal, deployment settings file, Power Platform Checker pipeline, Power Platform solution rollback, Azure DevOps self-hosted agent Power Platform |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3943 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Power Platform Build Tools Azure DevOps pipeline YAML tutorial". Page one holds the two Microsoft Learn pages (Build Tools overview and the task reference), a Power Platform blog post from December 2022, a DevOps Lab video page, a 2020 Premier Developer blog post, two Packt book chapters, a community conference write-up (techtweedie.github.io) and a consultancy post on advanced pipelines (nagarro.com).

| Page | approx. words | Strengths | Gaps for a developer team |
|---|---|---|---|
| Learn: Build Tools overview | 1,500 | connection types, service principal commands, FAQ | no end-to-end pipeline, no rollback |
| Learn: Build Tools tasks | 7,000 | every task with YAML snippets and parameters | reference only; examples mix Windows paths and old connection types |
| Power Platform blog (2022) and Premier Developer blog (2020) | 800 to 1,500 | first steps with the classic editor | written for v0 PowerShell tasks or the preview, no workload identity |
| Community and consultancy posts | 1,500 to 3,000 | real pipelines, practical tips | rarely cover backups, deployment settings files and the 2026 environment changes together |

**Gaps this article fills:** One current YAML pipeline from export to production with Build Tools v2, a least-privilege identity setup, workload identity federation and its 2027 issuer change, per-environment deployment settings files, Checker gates with thresholds, the agent pool decision with current Azure DevOps prices, and an honest rollback plan built on what Dataverse actually allows (no downgrade button, backups restore only to sandboxes). It also lists the December 2026 changes that affect pipelines: managed environment enforcement for Power Platform pipelines and the end of unmanaged developer environments.

---

# Power Platform Build Tools for Azure DevOps: A Release Pipeline That Holds Up

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Install Microsoft Power Platform Build Tools from the Azure DevOps Marketplace, use only the version 2 tasks (`@2`), and connect each environment through a Power Platform service connection backed by a service principal, ideally with workload identity federation [1][3]. A solid YAML pipeline has three stages: export and unpack from development into Git, pack and check a managed solution as a build artifact, then back up and import into test and production with a deployment settings file [2][5]. Plan rollback as "roll forward or restore", because Dataverse has no undo for an import [7][8].

> **Key takeaways**
> - Build Tools v2 is based on the Power Platform CLI and runs on Linux agents. The PowerShell-based v0 tasks are deprecated, and you can't mix task versions in one pipeline [1][3].
> - Workload identity federation is the recommended connection type. It avoids client secrets and supports tenants that require MFA [1].
> - `pac admin create-service-principal` assigns **System Administrator** by default. Pass a narrower role where you can; the Checker needs the `prvAppendmsdyn_analysisjob` privilege [1].
> - Import with `AsyncOperation: true` for larger solutions. Otherwise the task times out after 4 minutes [2].
> - Connection references and environment variables go into a deployment settings file per environment, generated with `pac solution create-settings` [5].
> - System and manual backups are kept 7 days (up to 28 days for production managed environments), and you can't restore directly to a production environment [8].

> **About this unit:** This is unit 12 of 20 in **[Power Platform Developer Advanced](https://www.m365.fm/learn/course/power-platform-developer-advanced/)**, a free video course on m365.fm for professional developers. This unit is about deploying Dataverse solutions with Azure DevOps YAML pipelines and Power Platform Build Tools. The previous unit covers [Copilot in Power Automate for flows and expressions](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-in-power-automate-expressions/). The next unit covers [Power Pages form validation with JavaScript](https://www.m365.fm/learn/course/power-platform-developer-advanced/power-pages-form-validation/).

## What the unit video gets right, and what to update

The unit video, "Azure DevOps Pipelines for Power Platform Deployments", explains why manual deployments fail: environments drift, a connection reference or child flow is missing, and nobody knows who exported which ZIP file. It then covers service connections with a dedicated service principal and minimal Dataverse roles, Microsoft-hosted versus self-hosted agents, a test export before the first real release, Solution Checker as a guardrail, and a rollback plan built on automated exports, source control and backups. The structure of this article follows the same path, with current commands.

Points to update or treat with care:

- **"Azure Active Directory".** The identity service is now Microsoft Entra ID. Learn uses "Microsoft Entra ID application" for the service principal [1].
- **Custom PowerShell checks.** Fine as script steps. Do not confuse them with the old PowerShell-based Build Tools tasks (`@0`), which are deprecated and get no updates [3].
- **Authentication.** The video talks about secrets that expire. Since then, workload identity federation became the recommended connection type and removes the secret entirely [1][3].
- **"Checks catch up to 70% of issues".** The video attributes this to community studies. We found no Microsoft source for the number. Treat it as anecdotal.
- **"Always take a full environment backup before production."** Good advice, but know the limits: backups are kept 7 days by default and restore only to sandbox-type targets [8].
- **"Redeploy the previous build."** This works only as a roll forward with a higher version number, and it can delete components. See the rollback section.

The video opens with an event ad, which you can skip.

## Build Tools, Power Platform pipelines or GitHub Actions?

Microsoft offers three ways to automate deployments. They are not exclusive.

| Option | Best for | Identity | Notes (as of December 2026) |
|---|---|---|---|
| Power Platform Build Tools for Azure DevOps | Teams that already use Azure Repos, Boards and Azure DevOps approvals | Service connection per environment [1] | Free extension; needs an Azure DevOps organization [1] |
| Power Platform Actions for GitHub | Teams on GitHub | Service principal | Same CLI-based tasks as Build Tools v2 [1] |
| [Pipelines in Power Platform](https://www.m365.fm/entity/power-platform-pipelines/) | Makers and admins who want in-product deployments | Pipelines host | Targets must be managed environments; from October 2026, admins have 30 days to approve before deployments to unmanaged targets are blocked [6] |

Microsoft says pipelines in Power Platform can be extended and used together with Azure DevOps or GitHub [6]. For this course the developer view matters: Azure DevOps gives you code review, branch policies and a full audit trail for every component that ships.

## Step 1: Install the extension and pin your tool versions

Install **Power Platform Build Tools** from the Visual Studio Marketplace into your [Azure DevOps](https://www.m365.fm/entity/azure-devops/) organization [1]. You need permission to install extensions; if the install button is missing, ask a collection admin [1]. As of December 2026, the Marketplace lists version 2.0.158, which uses pac CLI 2.13 [3].

Rules that save time:

- Use only `@2` tasks. "You can't mix and match task versions" [1], and v0 tasks are deprecated [3].
- Add **Power Platform Tool Installer** once, before any other Power Platform task, in every job [2].
- Set `AddToolsToPath: true` if you want to call `pac` from script steps [2].
- If a new CLI version breaks a pipeline, pin tool versions with `DefaultVersion: false` and the version parameters [2].

Build Tools work only with Dataverse environments that have a database [1].

## Step 2: Create a least-privilege identity

The pipeline needs an identity in Microsoft Entra ID, a [service principal](https://www.m365.fm/entity/service-principal/), that is also an application user in each Dataverse environment.

### Option A: service principal with a client secret

The fastest path is the CLI [1]:

```powershell
# Registers an app in Entra ID and adds it as application user to the environment
pac admin create-service-principal --environment <environment-id> --role "<security role>"
```

The command prints the tenant ID, application ID, client secret (in clear text) and its expiration [1]. Copy the secret into the service connection right away; you can't retrieve it again [1]. Then add the same application to the other environments [1]:

```powershell
pac admin assign-user --user "<application-id>" --role "<security role>" --environment <environment-id> --application-user
```

The default role is **System Administrator** [1]. That is convenient and too broad for production. The unit video makes the same point: give each environment its own identity with the minimal Dataverse role for the job. Learn's own guidance still asks for the system administrator role on the application user [1], so test a narrower custom role in a sandbox first. Whatever role you choose, the Checker needs a role with the `prvAppendmsdyn_analysisjob` privilege [1].

### Option B: workload identity federation (recommended)

Learn lists "Service Principal via [Workload Identity Federation](https://www.m365.fm/entity/workload-identity-federation/)" as the recommended connection type and the right one for tenants that require MFA [1]. It uses federated credentials instead of a stored secret. The Marketplace release notes introduced it as a preview in version 2.0.71 [3].

One date to plan for: Azure DevOps is moving workload identity service connections from the Azure DevOps token issuer (`https://vstoken.dev.azure.com`) to the Microsoft Entra issuer (`https://login.microsoftonline.com/`). New connections use the Entra issuer since November 2025, the old issuer was deprecated on July 1, 2026, and it reaches end of life on July 1, 2027 [4]. Affected connections show a warning in the service connection list and can be converted with **Update**; pipeline tasks need no change [4]. Microsoft's post describes Azure public cloud connections with single-tenant apps or managed identities; check whether your Power Platform connections show the warning.

Build Tools also support authentication with Azure managed identities since version 2.0.13, which is an option for self-hosted agents in Azure [3].

Avoid username/password connections. They don't support accounts that require MFA [1].

## Step 3: One service connection per environment

In **Project settings > Service connections**, create a **Power Platform** connection for each environment: `pp-dev`, `pp-test`, `pp-prod`. The service connection stores the environment URL, for example `https://contoso-test.crm.dynamics.com` [2].

Then verify each connection with the **WhoAmI** task early in the pipeline [2]. The video's advice fits here: run a test export before the first real release. A green connection only proves sign-in, not that the identity can export or import.

```yaml
- task: microsoft-IsvExpTools.PowerPlatform-BuildTools.whoami.PowerPlatformWhoAmi@2
  displayName: Check connection
  inputs:
    authenticationType: PowerPlatformSPN
    PowerPlatformSPN: pp-test
```

A detail that surprises people: if a pipeline creates, copies or restores an environment, the task sets `BuildTools.EnvironmentUrl`, and later tasks use that URL instead of the service connection's endpoint [2]. Keep environment-creating jobs separate from deployment jobs.

## Step 4: Microsoft-hosted or self-hosted agents

| Question | Microsoft-hosted | Self-hosted |
|---|---|---|
| Setup | None | You install, patch and secure the machine |
| Tools | Installed per run by Tool Installer [2] | Pre-installed; stable versions |
| Network | Public internet | Can reach private resources |
| Price (as of December 2026) | 1 free parallel job with 1,800 minutes per month, then $40 per extra parallel job [9] | 1 free parallel job with unlimited minutes, then $15 per extra parallel job [9] |
| Good for | Most solution pipelines | Custom modules, private networks, managed identity |

Because v2 tasks are CLI-based, both Windows and Linux agents work [1]. The video's warning about shared images is fair: if you depend on extra PowerShell modules or specific SDK versions, a self-hosted agent or an explicit install step makes runs repeatable.

Azure DevOps itself: the first 5 Basic users are free, then $6 per user/month [9]. The Build Tools extension costs nothing [1].

## Step 5: Source control for solutions

Store the unpacked solution in Git, not the ZIP. The **Unpack Solution** task "decomposes it into multiple XML files" so that diffs and reviews work [2]. Microsoft recommends unpacking the **Unmanaged** type and packing the **Managed** type for deployment [2].

A layout that works for most teams (team practice):

```text
/solutions/ContosoProjects/src         # unpacked unmanaged solution
/deployment/settings.test.json         # deployment settings per environment
/deployment/settings.prod.json
/pipelines/export.yml
/pipelines/build-release.yml
```

Code apps have their own source and publish path through `pa app push`; see [unit 1](https://www.m365.fm/learn/course/power-platform-developer-advanced/power-apps-code-apps-react/) for that part. Plug-in assemblies from [unit 4](https://www.m365.fm/learn/course/power-platform-developer-advanced/dataverse-web-api-plugins/) are built by your .NET steps and registered into the solution.

## Step 6: Deployment settings files for connection references and environment variables

The most common silent failure, also described in the video, is a flow that imports fine but never runs because its connection reference points nowhere. Interactive imports prompt for these values, which "does not work well for fully automated" CI/CD [5]. The fix is a deployment settings file:

```powershell
pac solution create-settings --solution-zip ./out/ContosoProjects_managed.zip --settings-file ./deployment/settings.test.json
```

The file lists `EnvironmentVariables` (by `SchemaName`) and `ConnectionReferences` (by `LogicalName` with `ConnectionId` and `ConnectorId`) [5]:

```json
{
  "EnvironmentVariables": [
    { "SchemaName": "cp_ApiBaseUrl", "Value": "https://api-test.contoso.com" }
  ],
  "ConnectionReferences": [
    {
      "LogicalName": "cp_SharePointConnRef",
      "ConnectionId": "<connection id in the target environment>",
      "ConnectorId": "/providers/Microsoft.PowerApps/apis/shared_sharepointonline"
    }
  ]
}
```

The `ConnectionId` values must exist in the target environment before the import. Create those connections once, ideally with a dedicated service account, and record their IDs [5]. Then pass the file to the import task with `UseDeploymentSettingsFile: true` and `DeploymentSettingsFile` [2], or to the CLI with `pac solution import --settings-file` [10].

Do not put secrets into this file. It lives in Git. Keep secret values in Azure Key Vault-backed environment variables or Azure DevOps secret variables.

## Step 7: The Power Platform Build Tools YAML pipeline

The following pipeline is an example built from the documented tasks and parameters [2]. Adjust names, paths and the Checker rule set ID to your project. It assumes an export pipeline has already committed the unpacked solution to `main`.

```yaml
trigger:
  branches:
    include: [ main ]

variables:
  SolutionName: ContosoProjects
  SolutionVersion: 1.0.$(Build.BuildId).0

stages:
- stage: Build
  jobs:
  - job: Pack
    pool: { vmImage: ubuntu-latest }
    steps:
    - task: microsoft-IsvExpTools.PowerPlatform-BuildTools.tool-installer.PowerPlatformToolInstaller@2
      inputs:
        AddToolsToPath: true

    - task: microsoft-IsvExpTools.PowerPlatform-BuildTools.pack-solution.PowerPlatformPackSolution@2
      inputs:
        SolutionSourceFolder: solutions/$(SolutionName)/src
        SolutionOutputFile: $(Build.ArtifactStagingDirectory)/$(SolutionName)_managed.zip
        SolutionType: Managed

    - task: microsoft-IsvExpTools.PowerPlatform-BuildTools.checker.PowerPlatformChecker@2
      inputs:
        authenticationType: PowerPlatformSPN
        PowerPlatformSPN: pp-dev
        FilesToAnalyze: $(Build.ArtifactStagingDirectory)/*.zip
        RuleSet: '<solution checker rule set id>'
        ErrorLevel: HighIssueCount
        ErrorThreshold: '0'
        FailOnPowerAppsCheckerAnalysisError: true
        ArtifactDestinationName: CheckerLogs

    - publish: $(Build.ArtifactStagingDirectory)
      artifact: solution

- stage: Test
  dependsOn: Build
  jobs:
  - deployment: DeployTest
    environment: power-platform-test
    pool: { vmImage: ubuntu-latest }
    strategy:
      runOnce:
        deploy:
          steps:
          - checkout: self
          - task: microsoft-IsvExpTools.PowerPlatform-BuildTools.tool-installer.PowerPlatformToolInstaller@2
          - task: microsoft-IsvExpTools.PowerPlatform-BuildTools.whoami.PowerPlatformWhoAmi@2
            inputs:
              authenticationType: PowerPlatformSPN
              PowerPlatformSPN: pp-test
          - task: microsoft-IsvExpTools.PowerPlatform-BuildTools.import-solution.PowerPlatformImportSolution@2
            inputs:
              authenticationType: PowerPlatformSPN
              PowerPlatformSPN: pp-test
              SolutionInputFile: $(Pipeline.Workspace)/solution/$(SolutionName)_managed.zip
              AsyncOperation: true
              MaxAsyncWaitTime: 60
              UseDeploymentSettingsFile: true
              DeploymentSettingsFile: $(Build.SourcesDirectory)/deployment/settings.test.json
              PublishWorkflows: true

- stage: Prod
  dependsOn: Test
  jobs:
  - deployment: DeployProd
    environment: power-platform-prod     # add an approval check on this environment
    pool: { vmImage: ubuntu-latest }
    strategy:
      runOnce:
        deploy:
          steps:
          - checkout: self
          - task: microsoft-IsvExpTools.PowerPlatform-BuildTools.tool-installer.PowerPlatformToolInstaller@2
          - task: microsoft-IsvExpTools.PowerPlatform-BuildTools.backup-environment.PowerPlatformBackupEnvironment@2
            inputs:
              authenticationType: PowerPlatformSPN
              PowerPlatformSPN: pp-prod
              BackupLabel: 'Pre-release $(Build.BuildNumber)'
          - task: microsoft-IsvExpTools.PowerPlatform-BuildTools.import-solution.PowerPlatformImportSolution@2
            inputs:
              authenticationType: PowerPlatformSPN
              PowerPlatformSPN: pp-prod
              SolutionInputFile: $(Pipeline.Workspace)/solution/$(SolutionName)_managed.zip
              AsyncOperation: true
              MaxAsyncWaitTime: 60
              UseDeploymentSettingsFile: true
              DeploymentSettingsFile: $(Build.SourcesDirectory)/deployment/settings.prod.json
              PublishWorkflows: true
```

Notes on the example:

- **Checkout in deployment jobs.** Deployment jobs don't check out the repository by default in Azure DevOps. Both deploy stages use `checkout: self` so the settings files are available.
- **`authenticationType`.** The task reference marks it as required for service principal connections [2]. Set it on every task that talks to an environment, including the Checker.
- **Version numbers.** Set the version in development with **Set Solution Version** before export, using a pipeline variable such as `$(Build.BuildId)` instead of a hard-coded number, as Microsoft suggests [2]. The `SolutionVersion` variable above is meant for that export pipeline.
- **Async import.** Without `AsyncOperation: true`, the import task "will automatically timeout after 4 minutes" [2].
- **`PublishWorkflows`** activates processes after import [2]. Leave it off if flows must stay off until a later step.
- **Approvals.** Put the approval on the Azure DevOps environment `power-platform-prod`, so nobody can skip it from YAML.
- **Export pipeline.** The export side uses **Export Solution** (unmanaged), **Unpack Solution** and a Git commit step, with `SolutionName` set to the solution's *Name*, not its display name [2].

## Step 8: Quality gates that stop bad releases

The **Power Platform Checker** task runs static analysis against best-practice rules [2]. Configure it as a real gate:

- `RuleSet`: the Solution checker rule set (same as the maker portal) or the stricter Marketplace set used for certification [2].
- `ErrorLevel` plus `ErrorThreshold`: for example, zero `HighIssueCount` allowed [2].
- `FailOnPowerAppsCheckerAnalysisError: true` fails the stage when the analysis itself fails [2].
- `RulesToOverride`: a JSON array to lower specific rules you consciously accept [2].
- The output is a SARIF file, which you can open in VS Code or Visual Studio [1].

The Checker analyzes exported solution ZIP files, not the unpacked source folder [2]. That is why the pipeline checks the packed artifact.

Add your own gates where the Checker is blind:

1. **Dependency check.** Import into a test environment that is built only from your pipeline. A missing child flow or table shows up there, not in production.
2. **Settings check.** Fail the build if any `ConnectionId` or required environment variable value in a settings file is empty. A short script step is enough.
3. **Smoke test.** After the test import, check that the imported flows are turned on, then call one flow or Web API endpoint and check the response.

## Rollback: what Dataverse allows and what it does not

The video is right that there is no big undo button. An import changes the environment immediately. Plan for three levels.

**Level 1: roll forward.** Build the last known-good source from Git again, give it a higher version number, and import it. Know the side effect: a default upgrade "upgrades your solution to the latest version and rolls up all previous patches in one step. Any components associated to the previous solution version that aren't in the newer solution version will be deleted" [7]. If the bad release added a table, rolling forward without it deletes that table and its data. Decide that consciously.

**Level 2: staged upgrade.** For risky releases, import as a holding solution (`HoldingSolution: true`) and run **Apply Solution Upgrade** later [2]. With this option both versions stay installed until you apply the upgrade, which leaves room for data migration [7].

**Level 3: restore a backup.** Use the pre-release backup your pipeline took. The constraints, as of December 2026 [8]:

| Rule | Detail |
|---|---|
| Retention | 7 days for system and manual backups; production managed environments can extend to 7, 14, 21 or 28 days |
| Manual backups | Production and sandbox, not the default environment |
| Restore target | Production and sandbox backups restore only to sandbox environments |
| Restore to production | Change the environment type to sandbox, restore, switch back |
| Managed environments | Restore only to another managed environment |
| Scope | Includes only apps and flows that are in a Dataverse solution |
| Capacity | Restoring needs 1 GB of free capacity |

A restore also rolls back business data to the backup time. Records created after it are lost. That is why level 1 or 2 is usually the better first move, and level 3 is for corrupted data.

Two CLI flags help keep releases idempotent: `pac solution import --skip-lower-version` skips the import if the same or a higher version is already installed, and `pac solution online-version` reads or sets the version in an environment [10].

## Worked example: a three-stage release for a project tracking solution

A team of three developers maintains `ContosoProjects`: two model-driven apps, eight cloud flows with five connection references, one plug-in and three environment variables. Before the pipeline, each release took half a day and failed about once a month because of a missing connection reference.

Setup:

1. Three environments: managed developer environments per developer, one sandbox for test, one production [managed environment](https://www.m365.fm/entity/managed-environments/).
2. One app registration per environment. Workload identity federation for test and production. Custom security role in test, verified with WhoAmI and a test export.
3. `settings.test.json` and `settings.prod.json` in `/deployment`, generated once with `pac solution create-settings` and filled with connection IDs created by a service account.
4. Export pipeline on demand, with **Set Solution Version** `1.0.$(Build.BuildId).0`, export unmanaged, unpack, pull request.
5. Build-release pipeline as above: pack managed, Checker with zero high issues, test import, approval, backup, production import.
6. Production backup retention set to 14 days, because it is a managed environment [8].

One release later, a flow failed in test because a new environment variable had no value in `settings.test.json`. The pipeline stopped at the test stage. Fixing the file took five minutes, and production never saw the error.

## December 2026 changes that affect pipelines

- **Unmanaged developer environments are deprecated.** Since November 15, 2026, signing up for the Power Apps Developer Plan no longer creates a developer environment, and new unmanaged developer environments can't be created from Power Apps, the admin center, PowerShell or the Power Platform CLI [11]. Existing unmanaged ones are suspended from December 15, 2026 and deleted from January 15, 2027 [11]. Users can create only managed developer environments, one per user [11]. If your pipelines create throwaway developer environments with **Create Environment**, switch them to sandboxes or managed developer environments.
- **Pipelines in Power Platform enforce managed environments.** From October 2026, admins get 30 days (plus one extension) before deployments to unmanaged targets are blocked [6].
- **Premium use rights in managed environments.** Microsoft states that licenses granting premium use rights are required for all managed environments [6]. Check your user licenses before you convert test or production.
- **Power Apps Premium price.** $20 per user/month, $22 from January 1, 2027 [12].

## Common mistakes

1. **Mixing `@0` and `@2` tasks.** Not supported [1][3].
2. **System Administrator everywhere.** One leaked secret then opens every environment.
3. **Importing synchronously.** Large solutions hit the 4-minute timeout [2].
4. **Checking source folders.** The Checker needs ZIP files [2].
5. **Using the display name.** Export and version tasks need the solution *Name* [2].
6. **Empty connection IDs.** Flows import but don't run [5].
7. **Creating environments in the deployment job.** `BuildTools.EnvironmentUrl` then overrides your service connection [2].
8. **Trusting backups older than a week.** Default retention is 7 days [8].
9. **Hot-fixing in production.** The next managed import overwrites the fix or fails on unmanaged layers. Fix in development and run the pipeline.

## Limits and licensing (as of December 2026)

- Build Tools: free; need an Azure DevOps subscription [1]; Dataverse with a database only [1]; available in GCC and GCC High [1].
- Azure DevOps: 5 free Basic users, then $6 per user/month; Microsoft-hosted: 1 free parallel job with 1,800 minutes/month, $40 per extra job; self-hosted: 1 free job, $15 per extra job [9].
- Import timeout without async: 4 minutes; async default wait 60 minutes [2].
- Backups: 7 days, up to 28 days for production managed environments [8].
- Workload identity: Azure DevOps issuer end of life July 1, 2027 [4].
- Power Apps Premium: $20, $22 from January 1, 2027 [12].

## FAQ

### How do I deploy a Power Platform solution with Azure DevOps?

Install Power Platform Build Tools, create a Power Platform service connection per environment, then build a YAML pipeline: pack the managed solution from source, run the Checker, and import it with **Power Platform Import Solution** and a deployment settings file [1][2][5].

### What is the difference between Power Platform Build Tools v0 and v2?

Version 0 is PowerShell-based and deprecated. Version 2 is based on the Power Platform CLI, runs on Windows and Linux agents and gets new features. You can't mix the versions in one pipeline [1][3].

### Which service connection type should I use for Power Platform in Azure DevOps?

Service principal via workload identity federation. Learn marks it as recommended and it works in tenants that require MFA. Username/password connections don't support MFA [1].

### How do I set connection references in an Azure DevOps pipeline?

Generate a deployment settings file with `pac solution create-settings`, fill in the connection IDs of the target environment, and pass it to the import task with `UseDeploymentSettingsFile` [2][5].

### Why does my solution import time out in Azure DevOps?

Synchronous imports stop after 4 minutes. Set `AsyncOperation: true` and a `MaxAsyncWaitTime` [2].

### How do I roll back a failed Power Platform deployment?

Roll forward with the last good source and a higher version, use a holding solution for staged upgrades, or restore the pre-release backup to a sandbox-type environment. A default upgrade deletes components missing from the new version [7][8].

### Can the Power Platform Checker fail my build?

Yes. Set `ErrorLevel`, `ErrorThreshold` and `FailOnPowerAppsCheckerAnalysisError` on the Checker task [2].

## Conclusion and next steps

A reliable Power Platform release in Azure DevOps rests on a few decisions: v2 tasks only, one least-privilege identity per environment, deployment settings files in Git, a Checker gate on the packed artifact, a backup before production, and a rollback plan that respects how Dataverse upgrades work. None of this needs custom tooling. It needs discipline in the pipeline, so people don't have to remember every setting.

Next steps:

1. Install Build Tools and run WhoAmI against your test environment with a new service connection.
2. Generate deployment settings files for test and production and commit them.
3. Build the three-stage pipeline above and add an approval to the production environment.
4. Check backup retention for your production managed environment.
5. Continue with [unit 13: Power Pages form validation](https://www.m365.fm/learn/course/power-platform-developer-advanced/power-pages-form-validation/), then plan environments for agents in [unit 14 on Copilot Studio environment strategy](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-studio-environment-strategy/).

Flows you fixed with Copilot in [unit 11](https://www.m365.fm/learn/course/power-platform-developer-advanced/copilot-in-power-automate-expressions/) should reach production only through this pipeline. All units are on the [course page](https://www.m365.fm/learn/course/power-platform-developer-advanced/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "GitHub" = read from raw.githubusercontent.com/MicrosoftDocs/<repo>/main, the source of the Learn page; the date is the file's ms.date. (R) = not reopened in this session; opened and checked today in a sibling unit of this course series.

1. Microsoft Power Platform Build Tools for Azure DevOps (ms.date August 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/devops-build-tools (S, GitHub)
2. Microsoft Power Platform Build Tools tasks (ms.date August 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/devops-build-tool-tasks (S, GitHub)
3. Power Platform Build Tools, extension page and release notes (version 2.0.158). Visual Studio Marketplace. https://marketplace.visualstudio.com/items?itemName=microsoft-IsvExpTools.PowerPlatform-BuildTools (S)
4. Retirement of Azure DevOps issuer in workload identity federation service connections (June 22, 2026). Azure DevOps Blog. https://devblogs.microsoft.com/devops/retirement-of-azure-devops-issuer-in-workload-identity-federation-service-connections/ (S)
5. Pre-populate connection references and environment variables for automated deployments (ms.date August 20, 2021). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/conn-ref-env-variables-build-tools (S, GitHub)
6. Overview of pipelines in Power Platform (ms.date November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/alm/pipelines (S, GitHub)
7. Update a solution (ms.date May 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-apps/maker/data-platform/update-solutions (S, GitHub)
8. Back up and restore environments (ms.date October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/admin/backup-restore-environments (S, GitHub)
9. Azure DevOps Services pricing. Microsoft Azure. https://azure.microsoft.com/pricing/details/devops/azure-devops-services/ (S)
10. Microsoft Power Platform CLI solution command group (generated reference). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/solution (S, GitHub)
11. Important changes (deprecations) coming in Power Platform: deprecation of unmanaged developer environments and the Power Apps Developer Plan (ms.date November 23, 2026; phase dates from the sibling unit's check of the page's include files). Microsoft Learn. https://learn.microsoft.com/en-us/power-platform/important-changes-coming (S, GitHub)
12. New pricing for Power Apps Premium (effective January 1, 2027). Microsoft Licensing News. https://www.microsoft.com/en-us/licensing/news/power-apps-premium-price-update (S, Round A; page dated September 9, 2026)

# Editorial notes

- Course: Power Platform Developer Advanced (`power-platform-developer-advanced`, Advanced), unit 12 "Azure DevOps pipelines". Video: tkdW7chHB24 "Azure DevOps Pipelines for Power Platform Deployments" (English summary and chapters plus German transcript reviewed).
- Scope: Pipelines in Power Platform and maker ALM are covered in the sister course Power Platform Advanced (not live, not linked). This article stays on Azure DevOps YAML and Build Tools.
- Video flags: Azure AD renamed [1]; v0 deprecation [3]; workload identity [1][3][4]; "70%" claim unverified; backup limits [8]; rollback nuance [7]. Opening event ad ignored.
- Not from a source (team practice or example, marked as such): repository layout, the YAML pipeline as a whole (built from documented task names and parameters, not run against a tenant), the extra gates (dependency, settings, smoke test), approval on the Azure DevOps environment, the worked example and its numbers, the advice to keep secrets out of the settings file. The note that deployment jobs don't check out the repository by default is general Azure DevOps behavior, not taken from an opened source this session.
- The Entra issuer change [4] is written for Azure Resource Manager style workload identity connections; applicability to Power Platform service connections is not confirmed in a Power Platform source.
- Volatile: extension version and pac CLI version [3], pricing [9][12], pipelines enforcement [6], developer environment phases [11], issuer timeline [4]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the English video summary, the German transcript and 12 sources (11 opened today in this session: Learn pages via raw.githubusercontent.com/MicrosoftDocs/power-platform and powerapps-docs; Marketplace, Azure pricing and the Azure DevOps blog via WebFetch).
- Verified today: connection types, recommended WIF, create-service-principal default role, Checker privilege, v1/v2 statement, no mixing, cost, SARIF, GCC [1]; task names, YAML parameters, 4-minute timeout, BuildTools.EnvironmentUrl override, unpack/pack recommendations, version variable tip [2]; version 2.0.158, pac CLI 2.13, v0 deprecation, WIF preview in 2.0.71, managed identity in 2.0.13 [3]; issuer timeline [4]; settings file format and create-settings [5]; managed environment requirements and October 2026 enforcement [6]; upgrade deletes missing components, holding solution [7]; backup retention and restore rules [8]; Azure DevOps prices [9]; import flags and online-version [10]; developer environment deprecation text [11].
- Open: YAML not tested against a tenant; [12] reused from the sibling unit; phase dates in [11] come from include files checked in the sibling unit (the main file shows include placeholders).
- Internal links: course page (3x), unit 11 (previous, 2x), unit 13 (next, 2x), units 1, 4, 14. Entities checked in data/entities.json: azure-devops, service-principal, workload-identity-federation, power-platform-pipelines, managed-environments, mirko-peters.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-checked: WIF recommended for MFA tenants, no mixing of task versions, default role System Administrator, `prvAppendmsdyn_analysisjob`, Linux runners, no-cost extension, GCC/GCC High [1]; 4-minute timeout without `AsyncOperation`, `MaxAsyncWaitTime` default 60 minutes [2]; Marketplace 2.0.158 with pac CLI 2.13, `@0` tasks deprecated [3]; backup retention 7 days, 7/14/21/28 days for production managed environments [8]; pipelines premium use rights and October 2026 enforcement [6]; Azure DevOps prices $6, $40, $15, 1,800 minutes [9]; Power Apps Premium $20 to $22 from January 1, 2027 [12], now opened (S). All confirmed, no text changes needed.
- Issuer retirement [4]: dates confirmed (Entra issuer for new connections since November 2025, deprecated July 1, 2026, end of life July 1, 2027). The post scopes it to WIF service connections in Azure public cloud with single-tenant apps or managed identities and names no connection type, so applicability to Power Platform service connections stays unconfirmed; the article's caution stays.
- Open: the YAML pipeline is still untested against a tenant.

### Round B: critic/SEO/expert 2026-12-04

- Search intent answered in the short answer before the first H2 (install, connect, three-stage YAML, rollback). FAQ 7 questions, course page 2x, prev unit 11 and next unit 13 links correct. Meta title 55, description 138 characters.
- YAML fixes: `checkout: self` added to the Test stage (it read `settings.test.json` without a checkout); `authenticationType: PowerPlatformSPN` added to the Checker task, which the task reference marks as required for SPN connections [2]; note rewritten.
- Keyword added to the Step 7 H2; smoke test now checks that flows are on after import.
- Open: YAML still untested against a tenant.
