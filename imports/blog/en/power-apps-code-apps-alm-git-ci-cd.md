---
title: "Power Apps Code Apps ALM: Git, Solutions and CI/CD Deployment"
summary: "Power Apps code apps ALM: keep the React source in your own Git repo, publish into a solution with pa app push, deploy with pipelines and a service principal."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [code-apps, power-platform-alm, power-platform-solution, connection-references, service-principal, git]
video: m84qKMJBxDM
video_title: "PowerApps VibeCode: Building with React, VS Code, and Git"
video_date: 2026-10-26
keypoints:
  - "Code apps don't support Power Platform Git integration, so the source code belongs in your own Git repository, not in the environment's source control."
  - "pa app push --solution-id places a code app in a Dataverse solution, which then moves between environments by export and import or Power Platform Pipelines."
  - "On the first publish without a solution ID, the CLI uses the preferred solution, then the Default solution, or publishes without a solution if Dataverse is missing."
  - "Connection references bind a code app to a solution component instead of a personal connection, which keeps it portable across Dev, Test and Prod."
  - "Unattended publishing uses PA_CLI_USE_SP_AUTH=true, three PA_CLI_SP_ credential variables and pa app push --non-interactive."
  - "A service principal can only update an app the maker has shared with it using pa app share --access edit."
faq:
  - q: "Can I use Power Platform Git integration for a code app?"
    a: "No. Microsoft Learn lists source code integration as not supported for code apps. Keep the project in a normal Git repository on GitHub or Azure DevOps, and use solutions for moving the published app between environments."
  - q: "Can I pass a solution name instead of an ID to pa app push?"
    a: "No. Explicit solution targeting requires the solution ID as a GUID, and solution names aren't accepted. Get the ID with pa solution list or copy it from the solution URL in Power Apps."
  - q: "What happens if the service principal credentials are missing in the pipeline?"
    a: "pa app push in non-interactive mode with service principal authentication returns exit code 4 when one of the three credential variables is missing or blank. The CLI doesn't fall back to a cached user account, so the job fails instead of publishing under the wrong identity."
  - q: "Can I add an app I already published to a solution later?"
    a: "Yes. Run pa app push with --solution-id on the next publish, and the CLI adds the app to that solution. In Power Apps you can also open the solution and select Add existing > App > Code app."
  - q: "Do I need the old pac code commands for deployment?"
    a: "No. The current Microsoft Learn documentation uses the Power Apps CLI with pa commands, such as pa app push, pa solution list and pa app share. Older tutorials and videos show pac code commands; follow the Learn reference when they don't match."
---

Power Apps code apps ALM works in two layers: the React or TypeScript source lives in your own Git repository, and the published app moves between environments inside a Dataverse solution. You publish with `pa app push --solution-id`, use connection references for data, and let a service principal run the push from your CI/CD pipeline.

The split exists because a code app is a web project while you build it and a Power Platform component once it's published. Git covers the first part; solutions and pipelines cover the second.

## How does ALM work for Power Apps code apps?

Code app ALM means versioning the code in Git and promoting the published app through solutions. Microsoft Learn describes the goal as consistent environments, governance and predictable deployments.

A code app has two identities:

- **The project**: source files, `package.json`, `power.config.json` and generated connector services. This is a normal web project you build with `npm run build`.
- **The app in the environment**: what `pa app push` publishes. It can be a member of a Dataverse solution, which is the unit Power Platform uses to move components between environments.

If you need the basics first, the [code apps entity page](https://www.m365.fm/entity/code-apps/) explains what code apps are and how they differ from canvas apps.

## Can you use Git with Power Apps code apps?

Yes, but only your own Git repository. Code apps don't support Power Platform Git integration (source code integration), so the environment won't sync the app to Azure DevOps for you.

In practice this is less of a loss than it sounds. A code app is already text: components, TypeScript services, configuration. Branches, pull requests and code reviews work exactly as in any React project.

My rule of thumb for the repository:

- Commit the source, `package.json`, the lock file and `power.config.json`. The CLI writes flow connection references and app settings into `power.config.json`, so it describes how the app is wired.
- Commit the generated model and service files, or regenerate them with `pa app refresh data-source` in the build. Pick one approach and stick to it.
- Never commit client secrets. They belong in the secret store of GitHub or Azure DevOps.

AI coding assistants such as GitHub Copilot fit into the same flow. My recommendation: let them write components and service calls, but merge only through a reviewed pull request, so generated code gets a second look before the pipeline publishes it.

## How do you publish a code app into a solution?

Run `pa app push --solution-id <solution-id>` from the project root. Once the app is in a solution, exporting and importing that solution carries it to the next environment.

Without `--solution-id`, the CLI decides on the first publish in this order:

| First publish situation | Result |
|---|---|
| Dataverse enabled, preferred solution set | App goes into the preferred solution |
| Dataverse enabled, no preferred solution set explicitly | App goes into the Common Data Service Default Solution, which Dataverse uses as the preferred solution |
| No preferred solution available | App goes into the all-components Default solution |
| No Dataverse or no solution resolved | App publishes without a solution |

On later publishes without `--solution-id`, the CLI doesn't change the app's solution membership. With `--solution-id`, it adds the app to that solution, even if the app already exists.

Three rules for the solution ID:

- The ID must be a GUID. Solution names aren't accepted.
- Find it with `pa solution list` or in the solution URL in Power Apps (`.../solutions/<solution-id>/overview`).
- In pipelines, set `PA_CLI_SOLUTION_ID` instead of the flag. Microsoft describes this as deterministic, noninteractive and identical to local publishing.

You can also add an existing app manually: **Solutions** > select the solution > **Add existing** > **App** > **Code app**.

My recommendation: always pass the solution ID explicitly, even locally. Relying on the preferred or Default solution is how apps end up in a solution you never meant to ship.

## How do connection references help across environments?

A connection reference is a solution component that points to a connection. Binding the code app to a reference instead of a personal connection keeps it portable between Dev, Test and Prod.

The workflow from Learn:

```shell
pa solution list
pa connection list-references --solution-id <solution-id>
pa app add data-source --connector <connector-id> --connection-ref <logical-name> --solution-id <solution-id>
```

Use the logical name of the reference, for example `cr123_sharedsharepointonline_1a2b3`, not its display name. For connectors that support tables, such as SharePoint, add `--dataset` and `--table`, or `--as action` for actions. In a non-interactive run, the command fails on such a connector until you pass `--as table` or `--as action` (or `--table` or `--procedure`). More on the concept: [connection references](https://www.m365.fm/entity/connection-references/).

## How do you deploy code apps with CI/CD and a service principal?

A pipeline publishes the app with `pa app push --non-interactive` and service principal authentication. Before the first automated publish, the app maker shares the app with the service principal using edit access.

**Step 1, once, as the maker:** sign in with `pa auth login --account <maker-email>`, then run `pa app share --principal <enterprise-application-object-id> --access edit` from the app folder. Use the Enterprise Application object ID, not the App Registration object ID. A service principal can't grant itself access, and environment permissions alone don't let it update an existing app.

**Step 2, in every pipeline run:** set the variables and publish.

| Variable | Value |
|---|---|
| `PA_CLI_USE_SP_AUTH` | `true` (lowercase) |
| `PA_CLI_SP_CLIENT_ID` | Application (client) ID |
| `PA_CLI_SP_CLIENT_SECRET` | Client secret, from the pipeline secret store |
| `PA_CLI_SP_TENANT_ID` | Directory (tenant) ID |
| `PA_CLI_SOLUTION_ID` | Target solution GUID (optional) |

Then run `npm run build` and `pa app push --non-interactive`. Exit code 0 means the update was published. Missing or blank credentials return exit code 4, and the CLI doesn't fall back to a cached user account. `CI=true` also selects service principal authentication, but Microsoft recommends `PA_CLI_USE_SP_AUTH=true` to make the mode explicit.

For handling the identity itself, see my notes on [service principals in Microsoft Entra ID](https://www.m365.fm/community/u/mirko-p/blog/service-principals-in-entra-id-best-practices-and-pitfalls/).

## Which deployment path should you choose?

Use the pipeline push for the development environment and solutions for everything after it. Microsoft points to Power Platform Pipelines for Dev, Test and Prod stages, with preflight checks for dependencies and connection references.

| Goal | Path |
|---|---|
| Publish every merged commit to Dev | CI job with `pa app push --non-interactive` |
| Promote a tested version to Test and Prod | Solution export/import or [Power Platform Pipelines](https://www.m365.fm/entity/power-platform-pipelines/) |
| Ship a custom control inside an existing app | PCF component with solution-based ALM |

My rule of thumb: the CLI builds and publishes, the solution carries. Pushing directly into production from a build job skips the preflight checks that catch missing connection references. If your team already runs [React PCF controls across environments](https://www.m365.fm/community/u/mirko-p/blog/deploy-react-pcf-controls-across-power-apps-environments/), the same solution discipline applies to code apps.

## Sources

- [Code apps overview (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/overview)
- [Code apps, solutions and ALM (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/alm)
- [Power Apps CLI reference (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/reference/cli)
- [Power Apps CLI environment variables (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/reference/environment-variables)
- [Publish code apps with a service principal (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/use-service-principal)
- [Connect a code app to data (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/developer/code-apps/how-to/connect-to-data)
