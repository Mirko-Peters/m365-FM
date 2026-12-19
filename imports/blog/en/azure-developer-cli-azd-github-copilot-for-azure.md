---
title: "Azure Developer CLI (azd): Commands, Templates and Copilot"
summary: "The Azure Developer CLI (azd) is an open-source tool that provisions Azure resources and deploys code. Key commands, templates and Copilot for Azure."
status: approved
publish: true
author: mirko-p
date: 2026-12-20
render: v2
topics: [azure-developer-cli, github-copilot-for-azure, bicep, terraform, infrastructure-as-code, vs-code]
video: VaYU7MuYxZQ
video_title: "Build Azure Apps Without Writing Boilerplate - GitHub Copilot for Azure, azd and Faster IaC Driven D"
video_date: 2026-12-09
keypoints:
  - "The Azure Developer CLI (azd) is an open-source tool that provisions Azure resources and deploys app code from a template. Bicep is the default IaC provider; Terraform support is in beta."
  - "azd up packages, provisions and deploys in one command. azd provision only changes infrastructure, and azd deploy only ships app code."
  - "An azd template contains azure.yaml, an infra folder with main.bicep or main.tf, optional app code and optional pipeline files."
  - "GitHub Copilot for Azure is a GitHub Copilot extension. It is generally available in VS Code and needs an Azure subscription plus a GitHub Copilot subscription."
  - "The GitHub Copilot option inside azd init is in preview and requires azd 1.23.11 or later, Git and an interactive terminal."
  - "azd provision --preview and azd deploy --preview show what would change before anything is touched in Azure."
faq:
  - q: "Do I need GitHub Copilot to use the Azure Developer CLI?"
    a: "No. azd works on its own with any template or with files you write yourself. A GitHub Copilot subscription is only needed for the Copilot setup option in azd init and for GitHub Copilot for Azure in your editor."
  - q: "Should I commit the .azure folder to Git?"
    a: "No. Microsoft Learn describes the .azure folder as local environment state and values created by azd, and says not to commit environment files that contain secrets or environment-specific values. Commit azure.yaml and the infra folder instead."
  - q: "How do I delete everything azd created?"
    a: "Run azd down. It asks for confirmation, then deletes the project's Azure resources. With --purge, it also permanently deletes resources that are soft-deleted by default, such as key vaults, without a separate confirmation. That matters if you want to reuse the same names."
  - q: "Can azd set up a CI/CD pipeline?"
    a: "Yes. azd pipeline config configures a GitHub Actions or Azure Pipelines workflow that connects securely to Azure. The command is marked Beta in the azd reference, so test it on a non-production subscription first."
  - q: "Can I use Terraform instead of Bicep with azd?"
    a: "Yes, but Terraform support in azd is still in beta. Bicep is the default provider. To switch, set infra provider to terraform in azure.yaml and put your .tf files in the infra folder. Terraform templates commonly use infra/main.tf."
---

The Azure Developer CLI (azd) is an open-source command-line tool that provisions Azure resources and deploys your app code from a template. `azd init` sets up the project, and `azd up` packages, provisions and deploys it in one command. GitHub Copilot for Azure adds a natural-language layer on top: it can generate the Bicep files and the azd template for you, then run `azd up` from VS Code.

This guide covers the core azd commands, what a template contains, where Copilot fits in, and the limits you should know before you hand infrastructure to an AI assistant. Facts come from Microsoft Learn, linked at the end.

## Azure Developer CLI vs. Azure CLI: what's the difference?

The Azure Developer CLI provisions and deploys app resources on Azure with commands that map to the stages of development. It runs in a terminal, from an IDE or inside CI/CD pipelines.

azd does not replace the [Azure CLI](https://www.m365.fm/entity/azure-cli/). The Azure CLI manages individual resources. azd works one level higher: it reads a project definition, provisions all resources described in your infrastructure-as-code files and deploys your code onto them. On Windows, Microsoft Learn shows the install as `winget install microsoft.azd`.

## Which Azure Developer CLI commands do you need?

For most projects, five commands cover the whole lifecycle. The descriptions below come from the azd reference on Microsoft Learn.

| Command | What it does | When to use it |
|---|---|---|
| `azd init` | Initializes a new application, from a template, your existing code or GitHub Copilot (preview) | Once per project |
| `azd up` | Packages, provisions and deploys the project in one step | First run, or after changes to code and infrastructure |
| `azd provision` | Provisions or updates Azure resources from the IaC files | After you change Bicep or Terraform |
| `azd deploy` | Deploys project code to the existing resources | After code-only changes |
| `azd down` | Deletes the project's Azure resources | When a test or demo environment is done |

A common misunderstanding: `azd deploy` does not create infrastructure. It only ships code. If you changed a Bicep file, run `azd provision` or `azd up`.

Both `azd provision` and `azd deploy` accept `--preview`, which shows the planned changes without applying them. `azd env new` creates an additional environment, for example `dev` and `test` side by side, and `azd monitor` opens monitoring for a deployed project.

## What does an azd template contain?

An azd template is a normal repository with a fixed layout that azd understands. Microsoft Learn shows this structure:

- `azure.yaml`: project and service configuration
- `infra/main.bicep` and `infra/main.parameters.json`: the infrastructure entry point and the mapping of azd values to Bicep parameters
- `src/`: optional application code
- `.github/workflows/` or `.azdo/`: optional pipeline definitions
- `.azure/`: local environment state, not for distribution

Templates can use [Bicep](https://www.m365.fm/entity/bicep/) or Terraform. Bicep is the default provider. Terraform is still in beta in azd: you enable it with `provider: terraform` under `infra` in `azure.yaml`, and Terraform templates commonly use `infra/main.tf`. If you are still choosing a language, see [Bicep vs Terraform on Azure: which to use](https://www.m365.fm/community/u/mirko-p/blog/bicep-vs-terraform-azure-which-to-use/).

My rule of thumb: start from a gallery template that matches your hosting service and language, then change it. Writing `azure.yaml` and the infra folder from zero is where most of the boilerplate time goes.

## How does GitHub Copilot for Azure work with azd?

GitHub Copilot for Azure is a GitHub Copilot extension that lets you learn about Azure, deploy resources, query them and troubleshoot problems in natural language. It requires an Azure subscription and a GitHub Copilot subscription.

Microsoft Learn lists it as generally available in Visual Studio Code (extension ID `ms-azuretools.vscode-azure-github-copilot`), Visual Studio 2026, IntelliJ and Claude Code, and in public preview in Visual Studio 2022. Under the hood it calls the [Azure MCP Server](https://www.m365.fm/community/u/mirko-p/blog/azure-mcp-server-what-it-does-setup-security/), and Azure skills such as `azure-prepare`, `azure-validate` and `azure-deploy` install with it.

The deploy quickstart works like this in VS Code:

1. Open your project and start a chat in **Agent** mode.
2. Prompt: "Help me deploy my project to Azure". Keep the word "Azure" in prompts so the right tools are called.
3. Copilot creates Bicep deployment files and an azd template for the app.
4. It runs pre-deployment checks and then `azd up` in the VS Code terminal, which asks for an environment name and a resource group.

There is a second entry point outside the editor. In `azd init`, the option **Set up with GitHub Copilot (Preview)** starts a Copilot agent session in the terminal. It analyzes your project or helps you plan a new one, creates the template files and runs predeployment validation. It needs azd 1.23.11 or later, a GitHub Copilot subscription, Git and an interactive terminal. You review the files, then run `azd up`.

## What should you review in Copilot-generated azd templates?

Copilot speeds up the first draft. It does not make the result production-ready. Microsoft Learn says it plainly for both entry points: review all AI-generated responses, and review and validate every file before deployment.

What to check in generated templates:

- **Naming and tagging.** Generated names rarely follow your conventions or Azure Policy rules.
- **Identity and secrets.** Prefer managed identity and Key Vault references over connection strings in app settings.
- **Network exposure.** Look for public endpoints and broad firewall rules, especially on databases.
- **SKUs and regions.** Generated defaults may not match your quota, region or budget.
- **Repeatability.** Responses vary between runs. Two prompts can produce two different templates.

My recommendation: treat the generated `infra` folder like a pull request from a new colleague. Run `azd provision --preview` before the first real provisioning, deploy into a non-production subscription, and commit the reviewed files so the next `azd up` is deterministic instead of a new AI draft.

Two practical cautions. First, don't commit the `.azure` folder; it holds environment-specific values. Second, `azd down --purge` permanently deletes soft-deleted resources such as key vaults without asking again, so use it only on environments you really want gone.

## When should you use the Azure Developer CLI?

azd fits best when one team owns both the app and its infrastructure: proofs of concept, demos, developer environments and small to mid-sized services. Onboarding becomes "clone the repo, run `azd up`."

It fits less well when a platform team already owns landing zones, networking and shared resources through separate pipelines. In that case, keep azd for the application layer and let it deploy into existing resource groups, or stay with your existing [GitHub Actions or Azure DevOps](https://www.m365.fm/community/u/mirko-p/blog/customize-azure-landing-zones-bicep-github-actions-without-breaking-pipelines/) pipelines. `azd pipeline config` can generate a pipeline, but it is still marked Beta.

## Related

- [Azure Developer CLI](https://www.m365.fm/entity/azure-developer-cli/)
- [GitHub Copilot for Azure](https://www.m365.fm/entity/github-copilot-for-azure/)
- [Infrastructure as code](https://www.m365.fm/entity/infrastructure-as-code/)

## Sources

- [What is the Azure Developer CLI? (Microsoft Learn)](https://learn.microsoft.com/azure/developer/azure-developer-cli/overview)
- [Azure Developer CLI templates overview (Microsoft Learn)](https://learn.microsoft.com/azure/developer/azure-developer-cli/azd-templates)
- [Azure Developer CLI reference (Microsoft Learn)](https://learn.microsoft.com/azure/developer/azure-developer-cli/reference)
- [Use Terraform as an infrastructure as code tool for Azure Developer CLI (Microsoft Learn)](https://learn.microsoft.com/azure/developer/azure-developer-cli/use-terraform-for-azd)
- [GitHub Copilot integration in azd init (Microsoft Learn)](https://learn.microsoft.com/azure/developer/azure-developer-cli/azd-copilot-integration)
- [What is GitHub Copilot for Azure? (Microsoft Learn)](https://learn.microsoft.com/azure/developer/github-copilot-azure/introduction)
- [Quickstart: Deploy your app with GitHub Copilot for Azure in agent mode (Microsoft Learn)](https://learn.microsoft.com/azure/developer/github-copilot-azure/quickstart-deploy-app-agent-mode)
