---
title: "Power Platform Deployment Settings File: How to Create and Use It"
summary: "A Power Platform deployment settings file is JSON that sets connection references and environment variables at import. Create it, fill it in and use it."
status: approved
publish: true
author: mirko-p
date: 2026-12-28
render: v2
topics: [power-platform-alm, connection-references, environment-variables, power-platform-solution, power-platform-cli, azure-devops]
video: tcOjrkwLW20
video_title: "Power Platform CI/CD: Step-by-Step Azure DevOps Setup"
video_date: 2026-12-27
keypoints:
  - "A deployment settings file is JSON with two arrays: EnvironmentVariables and ConnectionReferences."
  - "The command pac solution create-settings generates the file from a solution zip or an unpacked solution folder."
  - "ConnectionId values are different in every environment, so you need one settings file per target environment."
  - "In Azure DevOps, the Import Solution task reads the file through UseDeploymentSettingsFile and DeploymentSettingsFile."
  - "OAuth connections can only be explicitly shared with a user that represents a service principal."
  - "Secrets don't belong in the file. A Secret environment variable holds a reference to Azure Key Vault instead of the value."
faq:
  - q: "Does the deployment settings file create the connections for me?"
    a: "No. It only links connection references to connections that already exist in the target environment. Create each connection there first, then copy its ID into the file."
  - q: "Can I use the same file with GitHub Actions or on my own computer?"
    a: "Yes. In GitHub Actions, set use-deployment-settings-file and deployment-settings-file on Microsoft's import-solution action. On your computer, pass it to pac solution import with the --settings-file parameter. That is also a quick way to test a file before a pipeline uses it."
  - q: "Do I have to update the file for every release?"
    a: "Only when the solution gains or loses a connection reference or an environment variable, or when a value or connection changes. Generate a fresh file from the new solution zip and compare it with the stored one."
  - q: "Why does my app still show the old environment variable value after the import?"
    a: "Canvas apps and cloud flows can take up to an hour to pick up a changed value, because the update is asynchronous. For apps, also close all browser windows and test in a new session, because values are cached in the browser. Then check the current value in the Default solution of the target environment."
  - q: "Can I commit the settings file to Git?"
    a: "Yes, as long as it holds no secrets. Connection IDs, URLs and list names are configuration. Passwords and API keys belong in Azure Key Vault."
---

A Power Platform deployment settings file is a JSON file that gives a solution its target values during import: which connection each connection reference uses and which value each environment variable gets. You generate it with `pac solution create-settings`, fill it in once per environment, and pass it to the import step of your pipeline.

Without it, someone has to enter those values by hand. If they forget, the import can succeed while flows stay off or call the wrong system.

## What is in a Power Platform deployment settings file?

The file has two arrays, `EnvironmentVariables` and `ConnectionReferences`. A filled file for a test environment looks like this:

```json
{
  "EnvironmentVariables": [
    {
      "SchemaName": "con_ApiBaseUrl",
      "Value": "https://api-test.contoso.com"
    }
  ],
  "ConnectionReferences": [
    {
      "LogicalName": "con_SharePointOrders",
      "ConnectionId": "ef3d1cbb2c3b4e7987e02486584689d3",
      "ConnectorId": "/providers/Microsoft.PowerApps/apis/shared_sharepointonline"
    }
  ]
}
```

| Field | Comes from | Changes per environment? |
|---|---|---|
| `SchemaName` | The environment variable in your solution | No |
| `Value` | You | Usually |
| `LogicalName` | The connection reference in your solution | No |
| `ConnectorId` | The connector behind the reference | Not for standard connectors |
| `ConnectionId` | A connection that exists in the target | Yes |

An environment variable is a named setting that travels with the solution. A connection reference is a pointer to a connection. The connection itself, including its sign-in, stays in its environment.

## How do you create a deployment settings file?

Export the solution, then let the [Power Platform CLI](https://www.m365.fm/entity/power-platform-cli/) generate the file:

```powershell
pac solution create-settings --solution-zip ./Orders.zip --settings-file ./settings/test.json
```

You can also point `--solution-folder` at an unpacked solution. The generated file already lists the schema names, logical names and connector IDs. The connection IDs are still empty. Fill the gaps:

1. **Create the connections** in the target environment, one for each connection reference.
2. **Copy the connection IDs.** In Power Apps, select the target environment, open **Connections**, select the connection and read the ID from the browser address. `pac connection list` lists connections too.
3. **Enter the variable values** for this environment.
4. **Save one file per target,** for example `settings/test.json` and `settings/prod.json`.

Before you generate the file, remove your development values from the solution. Open the environment variable and, under **Current Value**, select **...** > **Remove from this solution**. Otherwise the development value travels with the export.

## How do you use the file in an Azure DevOps pipeline?

Set two inputs on the Import Solution task: `UseDeploymentSettingsFile` and `DeploymentSettingsFile`. This stage imports a managed solution into production:

```yaml
- stage: Prod
  jobs:
  - deployment: ImportProd
    pool:
      vmImage: 'ubuntu-latest'
    environment: 'power-platform-prod'
    strategy:
      runOnce:
        deploy:
          steps:
          - checkout: self
          - task: microsoft-IsvExpTools.PowerPlatform-BuildTools.tool-installer.PowerPlatformToolInstaller@2
          - task: microsoft-IsvExpTools.PowerPlatform-BuildTools.import-solution.PowerPlatformImportSolution@2
            inputs:
              authenticationType: PowerPlatformSPN
              PowerPlatformSPN: 'Dataverse Prod'
              SolutionInputFile: '$(Pipeline.Workspace)/solution/Orders_managed.zip'
              AsyncOperation: true
              MaxAsyncWaitTime: 60
              UseDeploymentSettingsFile: true
              DeploymentSettingsFile: '$(Build.SourcesDirectory)/settings/prod.json'
```

I put this example together from Microsoft's task reference and haven't run it. Replace the names with yours and try it against a sandbox first.

To test a file without a pipeline, import with the CLI:

```powershell
pac solution import --path ./Orders_managed.zip --settings-file ./settings/test.json
```

Three details matter in the pipeline:

- **`checkout: self`** is required. A deployment job doesn't clone your repository by itself, so the settings file would be missing.
- **The solution artifact** is downloaded automatically in the `deploy` hook. The path assumes an earlier build stage published it as `solution`.
- **`AsyncOperation: true`** avoids the four-minute timeout of the synchronous import.

For the test stage, copy the block and change the environment, the service connection and the settings file. The complete setup with service connections, solution checks and backups is in [Azure DevOps pipeline for Power Platform](https://www.m365.fm/community/u/mirko-p/blog/azure-devops-pipeline-power-platform-solutions/).

## Why do connection references fail even with a settings file?

A common cause is that the owner of the connection reference isn't allowed to use the connection. Dataverse checks this during import.

If a pipeline signs in with a service principal, share each connection with it:

1. In Power Apps, open **Connections** in the target environment.
2. Select the connection, then **Share**.
3. Enter the name of the service principal, choose **Can use**, then select **Save**.

OAuth connections can only be explicitly shared with a user that represents a service principal. You can't share them with a colleague's account the same way.

| Symptom | Likely cause | Fix |
|---|---|---|
| Import complains about a connection | Connection not shared, or ID from another environment | Share it, then compare the ID with the target |
| Flows stay off after the import | The identity can't use one of the connections, or the flow was already off in the source or the target | Share all connections the flow uses, then turn the flow on once in the target |
| Custom connector reference fails | The connector wasn't imported before its reference | Import a solution with only the connector first |
| App calls the development API | Development value was exported, or `Value` is wrong | Remove the value from the solution and correct the file |

## Can you put secrets in a deployment settings file?

No, don't put secret values in the file. Use an environment variable of type **Secret**. It stores a reference to an Azure Key Vault secret: subscription, resource group, vault and secret name. The Dataverse service principal needs the Key Vault Secrets User role on the vault. Users who create or use the variable also need permission to read the secret. Secret variables work in Power Automate flows, Copilot Studio agents and custom connectors, not in canvas apps.

Credentials for the pipeline itself are a separate topic. Keep them in the service connection or in a variable group linked to Key Vault.

## How do you check the settings file before a release?

My recommendation is a short check that runs before the import:

- Generate a fresh settings file from the new solution zip and compare its names with the stored file. A new name means someone added a reference or a variable.
- Fail the build when a `ConnectionId` or a required `Value` is empty.
- Review changes to `prod.json` in a pull request, just like code.
- After the import, run one test flow that uses every connection.

The last check matters most. A successful import proves that the file was accepted. Only a real run proves that the values are right.

## Sources

- [Pre-populate connection references and environment variables for automated deployments (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/alm/conn-ref-env-variables-build-tools)
- [Microsoft Power Platform Build Tools tasks (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/alm/devops-build-tool-tasks)
- [Power Platform CLI: solution commands (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/solution)
- [Power Platform CLI: connection commands (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/developer/cli/reference/connection)
- [Use a connection reference in a solution (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/create-connection-reference)
- [Use environment variables in solutions (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/environmentvariables)
- [Use environment variables for Azure Key Vault secrets (Microsoft Learn)](https://learn.microsoft.com/en-us/power-apps/maker/data-platform/environmentvariables-azure-key-vault-secrets)
- [Import a solution with flows (Microsoft Learn)](https://learn.microsoft.com/en-us/power-automate/import-flow-solution)
- [Troubleshoot Dataverse environment variables (Microsoft Learn)](https://learn.microsoft.com/en-us/troubleshoot/power-platform/dataverse/working-with-solutions/dataverse-environment-variables)
- [import-solution action (Microsoft on GitHub)](https://github.com/microsoft/powerplatform-actions/blob/main/import-solution/action.yml)
- [Deployment jobs in Azure Pipelines (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/deployment-jobs)
