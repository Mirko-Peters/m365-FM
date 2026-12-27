---
title: "GitHub Actions for Power Platform: ALM Setup Step by Step"
summary: "GitHub Actions for Power Platform export, check, pack and import Dataverse solutions. Set up a service principal, secrets and a release workflow."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [github-actions, power-platform-alm, power-platform-cli, service-principal, environment-variables, power-platform-solution]
video: oN_CwyNgf9Y
video_title: "Master Power Platform ALM with GitHub Actions: A Complete Guide"
video_date: 2026-10-28
keypoints:
  - "GitHub Actions for Microsoft Power Platform are Microsoft-built actions that export, unpack, check, pack and import Dataverse solutions in a GitHub workflow."
  - "The actions support only Microsoft Dataverse environments with a database and run on both Windows and Linux runners. deploy-package is Windows only."
  - "Username and password connections don't support multifactor authentication, so Microsoft recommends service principal authentication with app-id, client-secret and tenant-id."
  - "The service principal needs an application user in every target environment, created under Settings > Users + permissions > Application users."
  - "A deployment settings file sets connection references and environment variable values at import, so nobody fixes them by hand in production."
  - "Microsoft's lab splits ALM into an export-and-branch workflow for development and a release workflow that builds a managed solution and imports it into production."
faq:
  - q: "Do GitHub Actions for Power Platform cost anything?"
    a: "Microsoft states the actions themselves are available at no cost. You need a valid GitHub subscription to run them. Workflow runs use GitHub Actions minutes, so check what your GitHub plan includes before you run full solution builds on every push."
  - q: "Can I authenticate without storing a client secret in GitHub?"
    a: "The Power Platform CLI has a --githubFederated switch on pac auth create that uses GitHub federation for service principal authentication. It requires the --tenant and --applicationId arguments. The Learn reference for the prebuilt actions documents app-id, client-secret and tenant-id, so with the actions you typically store the client secret as a GitHub secret."
  - q: "Does GitHub Actions for Power Platform work with Power Pages?"
    a: "Yes. Microsoft's FAQ says you can upload portal data and use a deployment profile to customize the deployment parameters. The action for this is upload-paportal, which takes an optional upload-path, deployment-profile and model-version."
  - q: "Why does my import fail on connection references even though the settings file is correct?"
    a: "During import, Dataverse validates that the connections in each connection reference can be used by the owner of that reference. Make sure the connection is owned by the same identity or shared with it. Also check that each ConnectionId comes from the target environment, not from development."
  - q: "Should I use GitHub Actions or Azure DevOps for Power Platform ALM?"
    a: "Both are built on the Power Platform CLI: Power Platform Build Tools 2.0 for Azure DevOps is CLI based, and the GitHub actions install the CLI with actions-install. Pick the platform where your code, reviews and approvals already live. If your repositories and pull requests are on GitHub, a second CI system only adds another place to manage secrets."
---

GitHub Actions for Power Platform are Microsoft-built actions that export, unpack, check, pack and import Dataverse solutions inside a GitHub workflow. To set them up, you register a service principal in Microsoft Entra ID, add it as an application user to each environment, store its secret in GitHub, and build one workflow for exporting to source control and one for releasing.

The setup in five steps:

1. Register an app in Microsoft Entra ID and create a client secret.
2. Add the app as an application user in every environment the pipeline touches.
3. Store the client secret as a GitHub Actions secret in the repository.
4. Build an export workflow that unpacks the solution into a branch for review.
5. Build a release workflow that runs solution checker, builds a managed solution and imports it with a deployment settings file.

In my experience, failed deployments rarely come from GitHub itself. They come from connection references that still point to development, environment variables nobody updated, and pipelines that run under a personal account. This guide covers the setup Microsoft documents and the guardrails against those failures.

## What are GitHub Actions for Power Platform?

GitHub Actions for Microsoft Power Platform are a collection of Power Platform–specific actions published by Microsoft in the `microsoft/powerplatform-actions` repository. They remove the need to download custom tooling and scripts to manage the lifecycle of apps built on Power Platform.

Microsoft groups them into four categories: helper, quality check, solution and environment management. The capabilities are solution import and export, deployment to downstream environments, provisioning or deprovisioning environments, and static analysis with the Power Apps solution checker.

Two requirements matter before you start:

- The actions support **only Microsoft Dataverse environments with a database**.
- They run on **Windows and Linux runners**. The `deploy-package` action is the exception: it runs on Windows only.

## Which actions does a Power Platform ALM workflow need?

A typical workflow installs the tools, verifies the connection, then moves the solution through export, unpack, check and import. These are the actions from the Learn reference that do most of the work:

| Action | What it does | Key parameters |
|---|---|---|
| `actions-install` | Installs the Power Platform CLI on the runner. Add it as the first step. | none |
| `whoAmI` | Verifies the connection to an environment | `environment-url` plus auth |
| `export-solution` | Exports a solution from an environment | `solution-name`, `solution-output-file`, `managed` |
| `unpack-solution` | Turns the zip into source-control-friendly files | `solution-file`, `solution-folder`, `solution-type` |
| `pack-solution` | Packs the source files back into a zip | `solution-file`, `solution-folder` |
| `check-solution` | Runs solution checker on a solution file | `path`, `geo`, `rule-level-override` |
| `import-solution` | Imports a solution into a target environment | `environment-url`, `solution-file` plus auth |
| `upgrade-solution` | Upgrades a solution in the target environment | `solution-name`, `async`, `max-async-wait-time` |

For `solution-name`, Microsoft says to always use the solution's name, not its display name. For `unpack-solution`, Microsoft recommends the `Unmanaged` solution type.

## How do you set up the service principal for GitHub Actions?

Use a service principal, not a user account. Microsoft states that username and password authentication doesn't support multifactor authentication and recommends a service principal when MFA is enabled. A pipeline that runs under a person's account also breaks when that person leaves or resets a password.

Microsoft's tutorial covers three steps:

1. **Register an app in Microsoft Entra ID.** Record the Directory (tenant) ID and the Application (client) ID. Under **API permissions**, add the Dynamics CRM `user_impersonation` delegated permission, the PowerApps Runtime Service `user_impersonation` permission, and `Analysis.All` on PowerApps-Advisor for solution checker.
2. **Create a client secret** under **Certificates & secrets** and copy it right away, because you can't view it again.
3. **Create an application user** in every environment the pipeline touches: in the Power Platform admin center, open the environment, then **Settings** > **Users + permissions** > **Application users** > **+ New app user**, pick the app registration, select the business unit and assign a security role.

The tutorial assigns **System administrator** and creates an app registration for each of the dev, build and prod environments. My recommendation: keep separate registrations per stage so a leaked development secret can't import into production, and review whether a smaller role is enough outside development.

In GitHub, store the secret under the repository **Settings** in the Actions secrets. Microsoft's lab names it `PowerPlatformSPN`. The actions then authenticate with `app-id`, `client-secret` and `tenant-id`.

## How do you build the export and release workflows?

Microsoft's lab uses two workflows. Separating them keeps exporting from development and releasing to production as distinct, deliberate steps.

- **export-and-branch-solution** runs manually. It runs Who Am I, exports the solution from development, unpacks it and creates a new branch with the unpacked files. You review the change in a pull request and merge it into `main`.
- **release-solution-to-prod-with-inputs** is a reusable workflow that builds a managed solution, publishes it as a GitHub artifact and imports it into production. A small **release-action-call** workflow triggers it on the GitHub `release` event, with the build and production environment URLs as inputs.

My rule of thumb: never trigger a production import from a plain push. Tie it to a release or a protected branch, so a deliberate action by a person starts it. The full sample files are in the Power Platform actions lab repository that the Learn tutorial links to.

## How do you handle connection references and environment variables?

Use a deployment settings file. It is a JSON file with two arrays: `EnvironmentVariables` (schema name and value) and `ConnectionReferences` (logical name, connection ID and connector ID). Supplied at import, it creates the connection references and environment variables with the right values, so no interactive input is needed.

Generate the file with the Power Platform CLI:

```
pac solution create-settings --solution-zip C:\SampleSolution.zip --settings-file .\SampleDeploymentSettingsDev.json
```

The generated `ConnectionId` values are empty. Create the connections in the target environment first, then copy each ID from **Data** > **Connections** in Power Apps. Keep one settings file per environment in the repository.

The `pac solution import` command accepts the file through `--settings-file`. In a workflow, set `use-deployment-settings-file: true` and `deployment-settings-file` on the `import-solution` action. The Learn reference doesn't list these inputs, but the [action definition on GitHub](https://github.com/microsoft/powerplatform-actions/blob/main/import-solution/action.yml) does.

## How do you run solution checker in GitHub Actions?

Run `check-solution` in the build job, before anything reaches production. It sends the solution to the Power Platform checker service in the geo you set with `geo` (default: United States), and `rule-level-override` points to a JSON file that sets the level of specific rules. Logs land in the artifact named `CheckSolutionLogs` by default.

My recommendation: run the checker on every pull request and fail the build on critical findings. A broken reference caught in a pull request costs minutes. The same issue found after a production import costs a rollback.

If you also move agents, see [Copilot Studio ALM between environments](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-alm-move-agents-between-environments-step-by-step/), and for flows that still run on personal connections, [migrate Power Automate flows to service principal ownership](https://www.m365.fm/community/u/mirko-p/blog/migrate-power-automate-flows-to-service-principal-ownership/). More background on the concept is on the [Power Platform ALM](https://www.m365.fm/entity/power-platform-alm/) page.

## Sources

- https://learn.microsoft.com/en-us/power-platform/alm/devops-github-actions
- https://learn.microsoft.com/en-us/power-platform/alm/devops-github-available-actions
- https://learn.microsoft.com/en-us/power-platform/alm/tutorials/github-actions-start
- https://learn.microsoft.com/en-us/power-platform/alm/tutorials/github-actions-deploy
- https://learn.microsoft.com/en-us/power-platform/alm/conn-ref-env-variables-build-tools
- https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/solution
- https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/auth
