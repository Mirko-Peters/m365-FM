# SEO metadata

| Field | Value |
|---|---|
| Meta title | Platform Engineering on Azure: IDPs and Golden Paths (52 characters) |
| Meta description | How to build an internal developer platform and golden paths on Azure in 2026, and what the Deployment Environments and Dev Box retirements mean. (145 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/platform-engineering-azure/` |
| Main keyword | platform engineering on Azure |
| Search intent | Informational and practical: "What is platform engineering, what goes into an internal developer platform on Azure, and how do I build my first golden path now that Azure Deployment Environments and Microsoft Dev Box are retiring?" Audience: cloud architects, platform team leads and DevOps engineers |
| Secondary keywords | internal developer platform Azure, golden paths, paved paths, Azure Deployment Environments retirement, Microsoft Dev Box retirement, Platform Engineering Capability Model, start right templates, Azure Developer CLI templates, Azure Verified Modules, Managed DevOps Pools |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,555 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "platform engineering on Azure golden paths internal developer platform" and "Microsoft Learn platform engineering guide". Page one shows Microsoft's platform engineering guide on Microsoft Learn ("What is platform engineering?", "Apply software engineering systems", "Define the problem space"), a microsoft.com article for software companies, a Microsoft engineering blog post on paved paths from 2023, a Tech Community post on golden paths as a product, vendor reference architectures (platformengineering.org, Humanitec) and a Google Cloud blog post on golden paths.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Learn platform engineering guide (pages last updated October 2025) | principles, capability model, journey, tool list | still names Azure Deployment Environments and Dev Box as building blocks; no word on their retirement; no worked example |
| Vendor reference architectures (Humanitec, platformengineering.org) | layered IDP diagrams on Azure | centered on the vendor's own orchestrator, not on native Azure options |
| Google Cloud and generic golden path articles | good product thinking | not Azure specific |

**Gaps this article fills:** No page on the first results connects Microsoft's platform engineering guidance with the December 2026 reality on Azure: Azure Deployment Environments retires on February 22, 2027 and Microsoft Dev Box on September 18, 2028. This article explains the concepts briefly, maps each IDP layer to Azure services that are not retiring, shows how to build one golden path with Azure Developer CLI templates, Azure Verified Modules and CI/CD, and gives a migration checklist. Landing zones, governance automation and the AI gateway have their own units in this course and are only linked.

---

# Platform Engineering on Azure: Internal Developer Platforms and Golden Paths in 2026

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Platform engineering on Azure means a central team builds an internal developer platform (IDP): a self-service layer of templates, pipelines, infrastructure modules and guardrails that lets product teams ship without becoming experts in every Azure service. Microsoft defines it as a practice built on DevOps that improves security, compliance, cost and time to value "through better developer experiences and self-service within a secure, governed framework" [1]. The core of an IDP is a small set of golden paths (Microsoft says "paved paths"): supported, tested routes from idea to production [1][5]. As of December 2026, build those paths on Bicep or Terraform, Azure Verified Modules, Azure Developer CLI templates and GitHub or Azure DevOps pipelines, because Azure Deployment Environments retires on February 22, 2027 and Microsoft Dev Box on September 18, 2028 [7][9].

> **Key takeaways**
> - Platform engineering is a product mindset plus tooling. Developers are the customers, and the platform is never "done" [1].
> - An IDP is not one product you buy. Microsoft calls platform engineering "a set of patterns and practices (not an off-the-shelf product)" [2].
> - Golden paths are recommended, not mandatory. Leaving the path is allowed, and every exit is feedback for the platform team.
> - Microsoft's Platform Engineering Capability Model rates six capabilities: investment, adoption, governance, provisioning and management, interfaces, and measurement and feedback [3].
> - Azure Deployment Environments retires on February 22, 2027. Microsoft Dev Box entered its closing-down period on September 14, 2026 and retires on September 18, 2028; Windows 365 is the recommended path forward [7][9].
> - Managed DevOps Pools is not affected by either retirement [7][10].

> **About this unit:** This is unit 19 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers internal developer platforms and golden paths on Azure. The previous unit covers [migration strategy](https://www.m365.fm/learn/course/azure-architecture-professional/azure-migration-strategy/). The next and final unit covers [the AI gateway and scaling AI to production](https://www.m365.fm/learn/course/azure-architecture-professional/azure-ai-gateway/).

## What platform engineering is, and what it is not

DevOps tore down the wall between development and operations. "Shift left" then moved testing, security and operations earlier in the process. The video in this unit, "Platform Engineering Explained: IDPs and Golden Paths", describes what happened next: shift left did not just move responsibility, it piled it up. A developer who used to write code and open a ticket now owns infrastructure, security, monitoring, Kubernetes, pipelines and secret management. Setting up one test environment can take three days of YAML and Terraform instead of one hour of someone else's time. The video calls the result "faster chaos": AI coding tools produce more code than ever, but every line still needs infrastructure, security and monitoring.

Platform engineering is the answer to that overload. Microsoft describes it as "a practice built on DevOps principles" that improves "each development team's security, compliance, costs, and time-to-business value through better developer experiences and self-service within a secure, governed framework" [1]. Two parts matter in that sentence:

- **Built on DevOps.** Platform engineering does not replace DevOps. Teams still own their services end to end. They just stop rebuilding the same plumbing 50 times.
- **Self-service within a governed framework.** The platform team does not take tickets. It builds self-service paths that already contain the security, cost and compliance rules.

Microsoft also states what platform engineering is not: it is "a set of patterns and practices (not an off-the-shelf product)" [2]. You can buy portals, orchestrators and template engines. You cannot buy the decisions about which paths your organization supports.

The scale argument is real. Microsoft's guide says platform teams with fewer than 20 people can support thousands of developers and hundreds of projects [1]. That only works if the team builds reusable building blocks instead of doing work for each project.

## The internal developer platform: what goes into it

An internal developer platform is the product the platform team ships. Microsoft lists what IDP tools do: help developers be self-sufficient (starter kits, IDE plugins), assist with common tasks, wrap common patterns into reusable building blocks, give early feedback on problems and security risks, and simplify operations by managing the underlying infrastructure [1]. The video uses a vending machine picture: instead of cooking from scratch, the developer presses a button and gets a consistent result.

Microsoft's self-service principle uses a similar image: an IDP works like a digital storefront where developers pick pre-approved items from a catalog [5]. Behind the storefront sit two kinds of templates [5]:

- **Start right templates** bootstrap a project the right way: repository with boilerplate code, CI/CD pipeline, infrastructure, tool setup.
- **Stay right governance** keeps the project compliant over its life with policy, security scanning and branch protection rules.

The following table maps the usual IDP layers to Azure and Microsoft tools that are current as of December 2026. The tools come from Microsoft's engineering systems page [4] and the service pages cited; the layering is our own.

| IDP layer | What it does | Azure and Microsoft options (December 2026) |
|---|---|---|
| Interface | Where developers start a path | Azure Developer CLI (`azd`), GitHub template repositories, Backstage or another portal, IDE extensions [4][11] |
| Application templates | Start right repositories with code, pipeline and infrastructure | `azd` templates, GitHub template repositories, cookiecutter or Yeoman [4][11] |
| Infrastructure building blocks | Tested modules with secure defaults | Bicep or Terraform with Azure Verified Modules [12] |
| Delivery | Build, test, deploy | GitHub Actions or Azure Pipelines; Managed DevOps Pools for private build agents [4][10] |
| Guardrails | Policy as code, security scanning | Azure Policy, Open Policy Agent, GitHub Advanced Security, Defender for Cloud [4][5] |
| Environments | Where the code lands | Subscriptions and resource groups in your landing zone, created through pipelines |
| Developer workstations | Where developers code | GitHub Codespaces, Windows 365 Cloud PCs; Microsoft Dev Box only until its retirement in September 2028 [4][9] |
| Feedback and measurement | Adoption, usage, satisfaction | Pipeline data, template usage, surveys (see capability model below) [3] |

Notice what is missing: a single "IDP service" in Azure. That is by design. Microsoft recommends reusing existing engineering systems first and growing toward a full self-service foundation over time [2][4].

## Golden paths: a track, not a cage

A golden path is a recommended, prebuilt workflow that makes the right way the easiest way. Microsoft's guide uses the term "paved paths" and compares them to dirt trails that get paved as more people use them [1]. Some paths are only partly paved. A fully paved path reduces cognitive load for everyone involved [1].

The video makes three points about golden paths that match Microsoft's guidance and are worth keeping:

1. **Recommended, not mandatory.** The platform team says "this is how we recommend you do it, we tested it, and we support you if it breaks." Developers can leave the path.
2. **Rails, not guard rails.** A guard rail only catches you when you crash. Train tracks carry you forward. A golden path should save work, not only block mistakes.
3. **Escape hatches are feedback.** When a team leaves the path, either the path lacks a feature or the use case does not belong on it. Both signals are useful.

Microsoft's engineering systems page quotes a platform lead at a European retailer with the same idea: "you can change whatever you want, but this becomes your responsibility. You own the changes, you own the sharp knives" [4]. That is the deal behind every golden path: stay on it and the platform team supports you; leave it and you own the consequences.

### What a good golden path contains

Microsoft lists what a start right template should cover: sample code, build and deploy scripts, CI/CD configuration, infrastructure as code, security and policy assets, observability, coding environment setup, test configuration and collaboration tool setup [4]. In practice, a first golden path for a web API on Azure looks like this:

- A repository template with a working "hello world" service and tests.
- An `azure.yaml` file and an `infra` folder with Bicep or Terraform, so `azd up` provisions, packages and deploys in one step [11].
- Infrastructure built from Azure Verified Modules, which are Microsoft-supported Bicep and Terraform modules with Well-Architected Framework defaults [12].
- A GitHub Actions or Azure Pipelines workflow with build, test, security scan and deployment to dev, test and production.
- Logging and health checks wired in from day one.
- A CODEOWNERS file and branch protection, so stay right rules apply from the first commit [4][5].
- A one-page README that says what the path covers, what it does not cover, and how to ask for changes.

### Golden path design rules

- **Design for developers, not for the platform team.** The video warns that many paths are optimized for architectural purity. They look great on the whiteboard, and then developers quietly route around them.
- **Start with the most common request.** If most new services are containerized APIs, start there, not with the rare edge case.
- **Version the path.** Templates change. Projects created from version 1 need a way to adopt version 2, or they drift.
- **Keep guardrails in policy, not only in templates.** A template only helps at creation time. Azure Policy and branch protection keep projects compliant after day one [5].

## Microsoft's platform engineering guidance in four ideas

Microsoft's platform engineering guide on Microsoft Learn is the main vendor guidance for this topic. Its core pages were last updated in October 2025 [1][2][3][4][5]. Four ideas from it are worth using in architecture work.

### 1. Treat the platform as a product

Developers, and also data scientists and machine learning engineers, are the customers of the IDP [1]. Microsoft recommends building incrementally, not with a big-bang or top-down effort, and starting with a "thinnest viable platform": a minimum viable product that you grow from there [1]. The video adds the practical side: a platform team acts like a product team. It talks to its users, publishes a roadmap and measures adoption.

### 2. Four principles

Microsoft names four principles [5]:

- Recognize that each customer is important.
- Adopt a product mindset.
- Empower developers through self-service with guardrails.
- Use inventories to manage assets and prevent duplication.

The last one is often forgotten. If nobody knows which templates, modules and services exist, teams build duplicates, and the platform loses its point.

### 3. The Platform Engineering Capability Model

Microsoft's customer research identified six core capabilities [3]. Use them to assess where you are today and to set goals. Microsoft notes that your organization "is likely not at the same level for each capability" and that you do not need to move from the initial to the optimizing stage all at once [3]. The capabilities also align with the CNCF platform engineering maturity model [3].

| Capability | Guiding question [3] | What to check on Azure |
|---|---|---|
| Investment | How are staff and funds allocated to platform capabilities? | Is there a funded platform team with a product owner, or a side project? |
| Adoption | Why and how do users discover and use the platform? | How many new services start from a template? |
| Governance | How do users get the resources they need while costs, data and IP stay managed? | Are Azure Policy assignments and tagging part of every path? |
| Provisioning and management | How do users create, deploy and manage resources? | Infrastructure as code and pipelines, or portal clicks? |
| Interfaces | How do users interact with and consume platform capabilities? | CLI, portal, templates, API, documentation |
| Measurement and feedback | How do you gather feedback and measure success? | Surveys, template usage, lead time, support tickets |

### 4. An incremental journey

Microsoft's journey page suggests three steps that you take in order of value, not all at once [2]:

1. **Apply software engineering systems.** Use centrally managed infrastructure as code or "everything as code" artifacts as building blocks in start right templates.
2. **Refine your application platform.** This step "can be more costly but can also provide significant benefits", for example by standardizing on fewer hosting platforms.
3. **Design a developer self-service foundation.** This is "an evolution", so "step in this direction over time rather than starting here" [2].

For most Azure customers in 2026, step 1 is where the value is. A good set of templates and modules on top of a solid landing zone beats a custom portal that nobody maintains.

## Azure Deployment Environments and Microsoft Dev Box: the 2026 reality

For several years, Microsoft positioned two Azure services as the native platform engineering building blocks. Microsoft's own platform engineering guide still names both [4][5]. As of December 2026, both are retiring. If you read older blog posts or watch older talks, check this first.

| Service | What it did | Status as of December 2026 | Recommended direction |
|---|---|---|---|
| Azure Deployment Environments (ADE) | Developers created app infrastructure from curated templates (environment definitions) in catalogs, organized in dev centers and projects, with environment types mapping to subscriptions and identities [6] | Retires on February 22, 2027. After that date, create, deploy and redeploy operations are expected to be blocked; read and delete stay available for a time-bound cleanup period [7] | No one-to-one replacement. Microsoft suggests Bicep or ARM directly, Azure Verified Modules, and Azure DevOps or GitHub workflows [7] |
| Microsoft Dev Box | Self-service cloud workstations from pools, with image definitions, Intune enrollment and project policies [8] | Closing-down period since September 14, 2026; retires at 17:00 UTC on September 18, 2028. Remaining workloads are expected to be deleted after retirement [9] | Windows 365 is the recommended path forward. It is not a one-to-one replacement and there is no automated migration tool [9] |
| Managed DevOps Pools | Managed Azure Pipelines agent pools with custom images and network access | Not retiring and not affected by either retirement [7][10] | Keep using it |

Three details matter for architects:

- **Dev centers are shared.** ADE and Dev Box share dev centers and projects [6]. Do not delete a dev center after you move off ADE until you confirm there are no Dev Box pools or Managed DevOps Pools associations left [7].
- **Deleting an ADE environment does not always stop costs.** Resources outside the managed deployment resource group can keep running. Check Azure Cost Management after cleanup [7].
- **ADE environments have no Azure Resource Manager resource IDs.** Inventory them through the developer portal, Azure CLI, data-plane APIs or your own telemetry; the Service Retirement workbook in Azure Advisor and Azure Resource Graph only find the host and control-plane resources [7].

The video for this unit does not name Azure services. Its concepts (IDP, golden paths, platform as product) are still correct. Only the Azure tool choice has changed.

### ADE migration checklist

Based on Microsoft's retirement guide [7], plus our ordering:

1. Inventory dev centers, projects, catalogs, environment definitions, environment types, deployment subscriptions, identities and role assignments.
2. Export the templates and catalog references. Environment definitions are infrastructure as code, so they move into a Git repository almost unchanged.
3. Decide the replacement per scenario: CI/CD pipeline environments, sandboxes, on-demand test environments, training labs.
4. Rebuild provisioning in pipelines or `azd`. Rewrite anything that calls ADE commands, SDKs or `azd` configuration that targets the Dev Center platform [7].
5. Rebuild the guardrails ADE gave you: separate deployment identities per environment type, Azure Policy, budgets and an expiry rule for sandboxes.
6. Move users and automation before February 22, 2027.
7. Delete environments, check leftover resources and costs, then remove ADE-only definitions, identities and role assignments.

## Building your first golden path on Azure, step by step

This is our recommended sequence for a first path. It assumes you already have an Azure landing zone (see [unit 2 on landing zone design](https://www.m365.fm/learn/course/azure-architecture-professional/azure-landing-zone-design/)) and policy automation (see [unit 3 on governance automation](https://www.m365.fm/learn/course/azure-architecture-professional/azure-governance-automation/)).

**Step 1: Pick one path and one pilot team.** Choose the most common workload type, for example "containerized web API with a database". Pick a team that is about to start a new service and is willing to give feedback.

**Step 2: Write down the current pain.** How long does it take today from "we need a new service" to "running in test"? Which tickets are involved? This becomes your baseline.

**Step 3: Build the infrastructure from Azure Verified Modules.** AVM resource modules deploy one resource with Well-Architected Framework high-priority practices on by default, such as availability zones and Microsoft Entra ID authentication [12]. Pattern modules combine several resources for a common architecture [12]. Resource modules do not deploy external dependencies such as the virtual network, which is a good fit for a landing zone where networking comes from the platform [12].

**Step 4: Wrap it in an `azd` template.** An `azd` template is a repository with an `azure.yaml` file, an `infra` folder for Bicep or Terraform, optional source code, and optional `.github` or `.azdo` pipeline folders [11]. `azd up` provisions, packages and deploys in one command [11]. Store the template in your own organization. Microsoft notes that templates from the community are not screened for security, privacy or compatibility, so check the license and content before you reuse one [11].

**Step 5: Add the pipeline.** Use GitHub Actions or Azure Pipelines with a reusable workflow or pipeline template, so a fix in the template reaches all projects. Use workload identity federation or managed identities instead of stored secrets. If builds need private network access, run them on Managed DevOps Pools [10].

**Step 6: Add stay right controls.** Branch protection, CODEOWNERS, dependency updates and security scanning in the repository [5]. Azure Policy and budgets on the target subscriptions. Required tags so costs map to teams (see [unit 5 on FinOps and cost management](https://www.m365.fm/learn/course/azure-architecture-professional/finops-azure-cost-management/)).

**Step 7: Document the exit.** Write down which parts teams can change, which they cannot, and who owns what once they leave the path.

**Step 8: Measure and iterate.** Compare the new lead time with the baseline from step 2. Ask the pilot team what was annoying. Fix that before you add a second path.

## Worked example: one golden path in six weeks

*Illustrative example, not a customer case.* An insurance company has 40 development teams on Azure. A new service takes about three weeks from request to first deployment in test, mostly waiting on network, identity and pipeline tickets. Five teams used ADE for sandboxes in 2025.

| Week | Work | Result |
|---|---|---|
| 1 | Interview six teams, measure today's lead time, choose "container app API with Azure SQL" as path 1 | Baseline: 15 working days |
| 2 | Build infrastructure from AVM modules, connect to the existing hub network and private DNS | Tested Bicep in one repository |
| 3 | Wrap it as an `azd` template with GitHub Actions, managed identity and Application Insights | `azd up` works in a dev subscription |
| 4 | Add branch protection, CODEOWNERS, code scanning, Azure Policy assignments and budgets | Stay right controls in place |
| 5 | Pilot team creates a real service; platform team watches and takes notes | First service in test after 2 days |
| 6 | Fix the top three complaints, publish the README, move the five ADE sandbox users to a pipeline with an automatic delete after 14 days | Path 1 version 1.1; ADE sandboxes gone ahead of February 2027 |

What the company did not build: a portal. The interface is a template repository plus one CLI command. A portal can come later if the capability model shows the interface is the weak point [3].

## How to measure whether the platform works

Microsoft's capability model asks how you gather feedback and measure success [3], but it does not prescribe metrics. These are our recommended starting metrics:

| Metric | Why it matters | Where the data comes from |
|---|---|---|
| Lead time from "new service" to "running in test" | The main promise of a golden path | Repository creation date and first successful deployment |
| Share of new services started from a template | Adoption | Template usage, repository topics or tags |
| Number of path exits and their reasons | Feedback for the roadmap | Short form when a team overrides a default |
| Platform-related support tickets per month | Hidden toil | Service desk |
| Developer satisfaction with the platform | Product health | Short survey every quarter |
| Policy non-compliance in platform-created resources | Stay right works or not | Azure Policy compliance view |

Measure before you build. Without a baseline, you cannot show the value, and the platform team loses its funding at the next budget round.

## Common mistakes

| Mistake | Why it hurts | Better approach |
|---|---|---|
| Starting with a portal | Months of work before the first developer benefits | Start with templates and pipelines; add a portal later if needed [2] |
| Making the golden path mandatory | Teams route around it quietly | Recommend it, make it the easiest option, allow documented exits |
| Building paths for the platform team | High purity, low adoption | Interview developers, pilot with one team |
| New investment in ADE or Dev Box in late 2026 | ADE retires February 22, 2027; Dev Box is in its closing-down period [7][9] | Pipelines, `azd`, AVM; Windows 365 for workstations |
| Guardrails only in templates | Projects drift after day one | Azure Policy, branch protection, security scanning [5] |
| No inventory of templates and modules | Duplicates and forgotten versions | Catalog in a central repository; Microsoft's inventory principle [5] |
| Deleting shared dev centers too early | Breaks Dev Box pools or Managed DevOps Pools links | Check dependencies first [7] |
| No baseline metrics | No proof of value | Measure lead time before you build |

## Limits, licensing and status (as of December 2026)

- **Microsoft's platform engineering guide is partly outdated.** Its main pages date from October 2025 and still describe ADE and Dev Box as building blocks [4][5]. The concepts remain valid; check every named service against its retirement status.
- **Azure Deployment Environments:** retires February 22, 2027. Microsoft found no partner solution that directly supports a Bicep or ARM lifecycle and recommends using Bicep or ARM directly [7].
- **Microsoft Dev Box:** closing-down period since 16:00 UTC on September 14, 2026; retirement at 17:00 UTC on September 18, 2028 [9]. Microsoft says to check in your subscription whether new resource creation is still possible and to avoid new long-lived dependencies [9].
- **Windows 365:** recommended path for developer workstations, with options such as 16 vCPU, 32 vCPU and GPU-enabled Cloud PCs, and a Windows 11 developer configuration image [9]. It is licensed separately; validate licensing and capacity before migration.
- **Managed DevOps Pools:** not affected by the retirements [10]. Agents run in a Microsoft-managed subscription, can reach your private network, keep agent state for up to seven days and support jobs up to two days long [10].
- **Azure Verified Modules:** officially supported by Microsoft and published for Bicep and Terraform [12]. Check that the modules you need exist and how they are versioned before you depend on them [7].
- **Costs:** you pay for the Azure resources a path deploys and for CI/CD minutes or agents. Sandboxes without an expiry date leak money.

## FAQ

### What is platform engineering in Azure?

It is the practice of building an internal developer platform on top of Azure: templates, infrastructure modules, pipelines and policies that let development teams create and run services through self-service within guardrails. Microsoft defines it as a practice built on DevOps that focuses on developer experience and self-service within a governed framework [1].

### What is the difference between DevOps and platform engineering?

DevOps asks each team to own its service end to end, including infrastructure. Platform engineering keeps that ownership but gives teams shared, tested building blocks so they do not rebuild the same plumbing. Microsoft describes platform engineering as built on DevOps principles, not as a replacement [1].

### What is a golden path in platform engineering?

A golden path is a recommended, supported route for a common task, for example "create a new web API and deploy it to production". It bundles a repository template, pipeline, infrastructure and guardrails. Microsoft calls them paved paths [1][5]. Teams can leave the path, but then they own what they change [4].

### Is Azure Deployment Environments being retired?

Yes. Azure Deployment Environments retires on February 22, 2027. Microsoft recommends moving to Bicep or ARM deployments, Azure Verified Modules and Azure DevOps or GitHub workflows, and says there is no single one-to-one replacement [7].

### What replaces Microsoft Dev Box?

Microsoft recommends Windows 365 Cloud PCs. Dev Box retires on September 18, 2028 and has been in a closing-down period since September 14, 2026. Windows 365 is not a one-to-one replacement, and there is no automated migration tool [9].

### Do I need Backstage to build an internal developer platform on Azure?

No. Microsoft lists Backstage as one option among many [4]. Many organizations start with template repositories, `azd` and pipelines, and add a portal only when the interface becomes the bottleneck.

## Conclusion and next steps

Platform engineering on Azure is not a product decision. It is a product mindset applied to your own developers: find the most common path from idea to production, pave it with tested templates and guardrails, measure whether it saves time, and improve it based on feedback. Microsoft's guidance gives you the vocabulary, the four principles and a capability model to check where you stand [1][3][5]. The video for this unit gives you the right attitude: golden paths are tracks, not cages.

The Azure tool picture changed in 2026. Do not start new work on Azure Deployment Environments, and plan your move off Microsoft Dev Box. Build on infrastructure as code, Azure Verified Modules, `azd` templates and CI/CD, which are not retiring.

Your next steps:

1. Rate your organization on the six capabilities of the capability model.
2. Run the Azure Advisor Service Retirement workbook to find ADE and Dev Box resources.
3. Measure today's lead time for a new service.
4. Build one golden path with one pilot team, using the eight steps above.
5. Publish the path, its exits and its owner.

Continue with the final unit on [the AI gateway and scaling AI from pilot to production](https://www.m365.fm/learn/course/azure-architecture-professional/azure-ai-gateway/). AI workloads are a natural next golden path: model access through a gateway is exactly the kind of shared building block a platform team should own. Glossary entries on m365.fm: [platform engineering](https://www.m365.fm/entity/platform-engineering/), [internal developer platform](https://www.m365.fm/entity/internal-developer-platform/), [Microsoft Dev Box](https://www.m365.fm/entity/microsoft-dev-box/), [Windows 365](https://www.m365.fm/entity/windows-365/), [Bicep](https://www.m365.fm/entity/bicep/), [Terraform](https://www.m365.fm/entity/terraform/), [GitHub Actions](https://www.m365.fm/entity/github-actions/) and [Azure Policy](https://www.m365.fm/entity/azure-policy/). The full course is on the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page or in the source file where available. Sources 6 to 9 were read from the public source files of Microsoft Learn on GitHub (MicrosoftDocs/azure-docs, main branch).

1. What is platform engineering? (last updated October 23, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/platform-engineering/what-is-platform-engineering (S)
2. Platform engineering journey (last updated October 22, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/platform-engineering/journey (S)
3. Platform Engineering Capability Model (last updated October 27, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/platform-engineering/platform-engineering-capability-model (S)
4. Apply software engineering systems (last updated October 20, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/platform-engineering/engineering-systems (S)
5. Platform engineering principles and "Empower developers through self-service with guardrails" (last updated October 27 and October 15, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/platform-engineering/about/principles and https://learn.microsoft.com/en-us/platform-engineering/about/self-service (S)
6. What is Azure Deployment Environments? (ms.date May 19, 2026, with retirement note dated September 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/deployment-environments/overview-what-is-azure-deployment-environments (S)
7. Azure Deployment Environments retirement guide (ms.date November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/deployment-environments/deployment-environments-retirement-guide (S)
8. What is Microsoft Dev Box? (ms.date October 31, 2025, with retirement note dated September 8, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/dev-box/overview-what-is-microsoft-dev-box (S)
9. Microsoft Dev Box retirement guide (ms.date November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/dev-box/dev-box-retirement-guide (S)
10. What is Managed DevOps Pools? (last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/devops/managed-devops-pools/overview (S)
11. Azure Developer CLI templates overview (last updated September 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/developer/azure-developer-cli/azd-templates (S)
12. Azure Verified Modules (last updated March 4, 2025). Microsoft Learn community content. https://learn.microsoft.com/en-us/community/content/azure-verified-modules (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): microsoft.com "Platform engineering" article for software development companies, Microsoft Engineering blog "Building Paved Paths: The Journey to Platform Engineering" (2023), Tech Community "Golden paths are a product, treat them like one", platformengineering.org and Humanitec reference architectures on Azure, Google Cloud blog on golden paths.

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 19 "Platform engineering". Video: J0Z7sb8BWUU "Platform Engineering Explained: IDPs and Golden Paths" (English summary and chapters read; German transcript read in parts). The video names no Azure services; its concepts (DevOps overload, IDP as vending machine, golden paths as train tracks, escape hatches as feedback, platform as product, AI coding tools increase urgency) are used in prose. Nothing in it is outdated; the article adds the Azure tool status that the video does not cover.
- Key finding: Azure Deployment Environments retires February 22, 2027; Microsoft Dev Box closing-down period since September 14, 2026, retirement September 18, 2028 [7][9]. Microsoft's platform engineering guide (October 2025) still names both services [4][5]; flagged in text as outdated on this point.
- Boundaries: landing zones (unit 2), governance automation (unit 3), FinOps (unit 5) and the AI gateway (unit 20) are only linked.
- Our recommendation, not from a source: the IDP layer table structure, the eight-step first path, the six-week worked example (illustrative), the metrics table, the common mistakes table, the ordering of the ADE checklist.
- Volatile: retirement dates, Windows 365 developer offers, Dev Box new-resource creation during closing-down period, AVM coverage. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the video summary and German transcript of J0Z7sb8BWUU and 12 sources opened today. Sources 6 to 9 were read from the MicrosoftDocs/azure-docs GitHub source files (learn.microsoft.com blocks curl); the rest with WebFetch.
- Internal links: course page (3x), units 2, 3, 5, 18 and 20 (slugs from `artikel-slugs.txt`; written in parallel); entities platform-engineering, internal-developer-platform, microsoft-dev-box, windows-365, bicep, terraform, github-actions, azure-policy, mirko-peters (all in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,553.
- No exam codes, no certification names, no em dashes, no YouTube links.
- Open: the Microsoft Learn platform engineering guide could not be opened via GitHub (repository not reachable); WebFetch copies dated October and November 2026 were used.

### Round A: fact check 2026-12-08

- Verified against the retirement guides (MicrosoftDocs/azure-docs, ms.date November 6, 2026): Azure Deployment Environments retires February 22, 2027, write operations expected to be blocked, read/delete kept for cleanup, no partner tool supports a Bicep/ARM lifecycle, ADE environments have no ARM resource IDs [7]; Microsoft Dev Box closing-down period from 16:00 UTC September 14, 2026, retirement 17:00 UTC September 18, 2028, Windows 365 the recommended path, not one-to-one, no automated migration tool, remaining workloads expected to be deleted [9]; Managed DevOps Pools not retiring or affected, seven-day agent state, two-day jobs (Learn page, last updated November 30, 2026) [10]. Platform engineering guide claims (fewer than 20 people, paved paths, thinnest viable platform) re-checked [1].
- Corrected: "Microsoft Dev Box only for existing customers until 2028" softened to "only until its retirement in September 2028" (the guide says to check whether new resource creation is still possible, not that it is limited to existing customers).
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,555. No exam codes, no certification names, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Worked example moved from a logistics company to an insurance company, because unit 18 already uses a logistics company.
- Checked: meta title 52 and description 145 characters, short answer, FAQ (6), course page (2x), prev/next (units 18 and 20), no repetition of landing zone or governance units. No factual corrections.
- Open: none.
- Word count (`wc -w`, H1 to end of conclusion): 4,555. No exam codes, no certification names, no em dashes, no YouTube links.
