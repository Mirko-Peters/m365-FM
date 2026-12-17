---
title: "What Is Azure DevOps? Services, Free Tier and First Steps"
summary: "Azure DevOps is Microsoft's cloud platform to plan, code, build, test and ship software. Learn the five services, the free tier and where to start."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [azure-devops, azure-boards, azure-repos, azure-test-plans, azure-artifacts, ci-cd-pipeline]
video: t9iMIHXbUP0
video_title: "Azure DevOps   Simply Explained"
video_date: 2026-10-20
keypoints:
  - "Azure DevOps is a cloud-based Microsoft platform with integrated tools to plan work, collaborate on code, build, test and deploy software."
  - "Azure DevOps consists of five services: Azure Boards, Azure Repos, Azure Pipelines, Azure Test Plans and Azure Artifacts."
  - "The first five users with Basic access are free, and Stakeholder access is free for an unlimited number of users."
  - "Stakeholders can create and edit work items in Boards but have no access to Azure Repos in private projects."
  - "Project Administrators can turn individual services off per project in Project settings > Overview without deleting the service's data."
  - "Azure DevOps Server is the on-premises edition with the same core services, running on your own infrastructure."
faq:
  - q: "Is Azure DevOps free?"
    a: "For small teams, largely yes. The first five users with Basic access are free, Stakeholder access is free for unlimited users, and the free tier includes unlimited private Git repos, one Microsoft-hosted parallel job (up to 30 hours per month), one self-hosted parallel job and 2 GiB of Azure Artifacts storage. More users, more parallel jobs, more storage and Basic + Test Plans access are paid."
  - q: "Can stakeholders see the code in Azure DevOps?"
    a: "Not in a private project. Stakeholders have no access to Azure Repos there and need at least Basic access to contribute code. They can still create and edit work items, save their own queries and approve release pipelines."
  - q: "Can I use Azure Pipelines with code stored in GitHub?"
    a: "Yes. Microsoft lists integration with GitHub and other Git providers, and Pipelines builds and deploys any language to Azure, AWS, Google Cloud or on-premises targets. You don't have to move your code into Azure Repos to use the pipeline service."
  - q: "What happens to my data if I turn off a service like Test Plans?"
    a: "Nothing is deleted. Turning a service off only hides it from all project members. If you turn it back on later, Microsoft states that the existing data for that service remains intact and accessible."
  - q: "What is the difference between Azure DevOps Services and Azure DevOps Server?"
    a: "Azure DevOps Services is the cloud service Microsoft hosts for you. Azure DevOps Server is for organizations that must keep data on-premises or need customizations the cloud service doesn't offer. It has the same core services, but you run and maintain the infrastructure."
---

Azure DevOps is Microsoft's cloud-based platform with integrated tools for software teams to plan work, collaborate on code, build applications, test them and deploy to production. Instead of a separate tool for each step, it bundles five connected services (Boards, Repos, Pipelines, Test Plans and Artifacts) that share work items, permissions and history in one organization. Small teams can start for free, and an on-premises edition, Azure DevOps Server, also exists.

## What is Azure DevOps used for?

Azure DevOps is used to run the whole software delivery life cycle in one place, from a user story on a backlog to tested code running in production. Its main value is the traceable link between those steps.

Without a connected platform, a team often tracks tasks in one product, stores code in another, runs builds in a third and keeps test results in spreadsheets. Nothing links a bug to the commit that fixed it. In Azure DevOps, a work item can be linked to its branch, commits, pull request, build and test results, so you can trace a production change back to the requirement that started it.

Azure DevOps is not only for developers. Product owners plan in Boards, testers work in Test Plans, and managers approve releases. For the general concept behind the pipeline part, see [what a CI/CD pipeline is](https://www.m365.fm/community/u/mirko-p/blog/what-is-ci-cd-pipeline-explained/).

## What are the five Azure DevOps services?

Azure DevOps consists of five integrated services, and Project Administrators can turn off the ones a project doesn't need. Microsoft Learn describes them like this:

| Service | What it does | Typical user |
|---|---|---|
| Azure Boards | Plans and tracks work with Kanban boards, backlogs, sprints, queries and dashboards | Product owner, whole team |
| Azure Repos | Hosts unlimited private Git repositories (or TFVC) with branch policies and pull requests | Developers |
| Azure Pipelines | Builds, tests and deploys code with CI/CD for any language, platform and cloud | Developers, platform engineers |
| Azure Test Plans | Manages manual test cases, exploratory testing and test results | Testers, QA leads |
| Azure Artifacts | Hosts and shares NuGet, npm, Maven, Python and Universal packages | Developers, build engineers |

### What does Azure Boards do?

Azure Boards is the planning service. You create work items such as user stories, bugs and tasks, order them in a backlog, plan sprints and follow progress with burndown charts and velocity. Queries filter work items, and saved queries feed dashboards, so status is visible without a separate report.

### What is Azure Repos?

Azure Repos is source control. It hosts unlimited private Git repositories, or centralized Team Foundation Version Control (TFVC). Git in Azure DevOps is standard Git, so any Git client works. Branch policies and pull requests with code review protect the main branch. If Git itself is new to you, read [Git vs GitHub](https://www.m365.fm/community/u/mirko-p/blog/git-vs-github-difference-explained/) first.

### What is Azure Pipelines?

Azure Pipelines is the CI/CD service. It builds, tests and deploys applications written in any language, and deploys to Azure, AWS, Google Cloud or on-premises targets. It supports Docker containers and Kubernetes, and includes parallel jobs, deployment gates and release approvals. Pipelines can also build code stored in GitHub or other Git providers, so you don't have to use Azure Repos to use Pipelines.

### What are Azure Test Plans and Azure Artifacts?

Azure Test Plans handles structured manual and exploratory testing: test cases with steps and expected results, grouped into test suites, with results, screenshots and videos captured per run. Azure Artifacts is a private package feed. A team publishes a shared library once, and other projects consume a specific version. Upstream sources let one feed also serve public packages.

## Is Azure DevOps free?

Yes, for small teams. The first five users with Basic access are free, and Stakeholder access gives an unlimited number of users free, limited access.

The free tier on Microsoft Learn includes:

- **Users:** the first five users with Basic access.
- **Azure Repos:** unlimited private Git repositories.
- **Azure Pipelines:** one Microsoft-hosted parallel job (up to 30 hours per month) and one self-hosted parallel job.
- **Azure Artifacts:** 2 GiB per organization.

Stakeholders can view, add and edit work items, create their own queries and view and approve release pipelines. They cannot open Azure Repos in a private project, and their Test Plans access is limited, for example to giving feedback with the Test & Feedback extension. Basic + Test Plans is a separate paid access level. I don't list prices here because they change; check the official Azure DevOps pricing page before you plan a budget.

My rule of thumb: give everyone who only reads or writes work items Stakeholder access, and spend Basic licenses only on people who touch code or pipelines.

## Azure DevOps Services vs Azure DevOps Server: which one do you need?

Azure DevOps Services is the cloud version, hosted by Microsoft. Azure DevOps Server is the on-premises version for organizations that must keep data in their own data center or need customizations the cloud service doesn't offer.

| Question | Azure DevOps Services | Azure DevOps Server |
|---|---|---|
| Who runs the infrastructure? | Microsoft | You |
| Core services | Boards, Repos, Pipelines, Test Plans, Artifacts | Same core services |
| Where does data live? | Microsoft cloud | Your own servers |
| Good fit | Most new teams | Strict on-premises or customization needs |

My recommendation: start with Azure DevOps Services unless a written compliance rule forces on-premises hosting. Running your own server adds patching, backups and upgrades that the cloud service handles for you.

## How do you get started with Azure DevOps?

Create an organization at dev.azure.com, create a project and start with Azure Boards. You don't need all five services on day one.

1. **Create an organization and a project.** Choose private visibility for internal work.
2. **Turn off what you don't use yet.** Project Administrators can open **Project settings > Overview** and switch individual services off. Turning a service off only hides it; the data stays intact if you switch it back on.
3. **Plan in Boards.** Create a few user stories and tasks and move them across the Kanban board for a week.
4. **Add Repos and a first pipeline.** Link commits and pull requests to work items so changes are traceable.
5. **Add Test Plans and Artifacts when the need appears**, for example when manual release checks or shared libraries become a pain point.

For AI assistance, the Azure DevOps MCP Server lets you query work items, review pipelines and manage projects in natural language. Microsoft offers a remote, Azure DevOps-hosted version (recommended, requires a Microsoft Entra-backed organization) and a local one. For a real-world pipeline example, see [Azure DevOps pipelines for Power Platform solutions](https://www.m365.fm/community/u/mirko-p/blog/azure-devops-pipeline-power-platform-solutions/). The [Azure DevOps entity page](https://www.m365.fm/entity/azure-devops/) collects related topics.

## Sources

- https://learn.microsoft.com/en-us/azure/devops/user-guide/what-is-azure-devops
- https://learn.microsoft.com/en-us/azure/devops/user-guide/services
- https://learn.microsoft.com/en-us/azure/devops/organizations/billing/overview
- https://learn.microsoft.com/en-us/azure/devops/organizations/security/stakeholder-access
- https://learn.microsoft.com/en-us/azure/devops/organizations/settings/set-services
- https://learn.microsoft.com/en-us/azure/devops/mcp-server/mcp-server-overview
