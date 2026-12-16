---
title: "Internal Developer Platform: What It Is, Golden Paths on Azure"
summary: "An internal developer platform (IDP) is a self-service layer of paved paths to production. See how golden paths, catalogs and guardrails map to Azure."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [internal-developer-platform, platform-engineering, azure-policy, managed-identity, azure-landing-zone, infrastructure-as-code]
video: vIQ-yk67lN0
video_title: "What is an Internal Developer Platform? IDP & Golden Paths Explained"
video_date: 2026-12-07
keypoints:
  - "An internal developer platform (IDP) builds on a set of recommended, supported paths to production that a company paves step by step with an internal platform."
  - "A golden path is a fully paved route for a common job, such as a standard web service, and Microsoft says it reduces cognitive load for everyone involved."
  - "A portal is only one interface to an IDP. The platform also includes the team, the standards, the automation and the guardrails behind it."
  - "Azure Policy can enforce guardrails such as allowed regions and required tags, and policy assignments inherit from management groups to child scopes."
  - "Managed identities let a service authenticate to Azure without developers handling credentials, which removes a common reason for secrets in code."
  - "Microsoft's Platform Engineering Capabilities Model has six capabilities: investment, adoption, governance, provisioning and management, interfaces, and measurement and feedback."
faq:
  - q: "Is Backstage an internal developer platform?"
    a: "Not on its own. Microsoft describes Backstage.io as a custom developer portal toolkit, originally built for Spotify, with its own software catalog and templating. It can be the front door of an IDP, but the platform also needs the automation, identity rules and policies that do the work after someone clicks a button. Without those, a portal is a list of links."
  - q: "Do I need Kubernetes to build an internal developer platform?"
    a: "No. A golden path can deploy to Azure App Service, Azure Kubernetes Service or any other approved hosting option. Pick the hosting your teams already run most often and pave that first."
  - q: "Who should own the internal developer platform?"
    a: "A platform team that treats the platform as an internal product and developers as its customers. It works with cloud, security and operations teams, turning their shared knowledge into reusable paths instead of replacing them."
  - q: "How do I measure whether an IDP is working?"
    a: "Measure what changed for developers: time from request to a running service, repeat tickets for the same setup, failed setup steps, adoption of each path and direct developer feedback. Microsoft lists measurement and feedback as one of the six platform engineering capabilities."
  - q: "Where should a small team start with an IDP on Azure?"
    a: "Start with one painful, repeated request and one team, and pave a single golden path for it. Build on an Azure landing zone so policy, identity and subscriptions are already governed before you add a portal."
---

An internal developer platform (IDP) is a self-service layer that gives developers approved, repeatable paths from code to a running, monitored service. Microsoft describes it as a set of recommended and supported development paths to production that a company "paves" step by step with an internal platform. On Azure, those paths combine infrastructure as code, pipelines, identity and policy behind one simple request.

## What is an internal developer platform used for?

An IDP is used to replace tickets and handoffs for routine setup work with self-service that already follows company rules. The typical trigger is a team that needs a new service and has to request a repository, a subscription, network rules, an identity, a secret store, a pipeline and monitoring from different people.

Without an IDP, every team solves the same setup again. The result is many slightly different services: one with a solid pipeline, one with a password in a configuration file, one where nobody knows the owner when it fails at night.

Microsoft defines platform engineering as "a practice built up from DevOps principles" that improves security, compliance, costs and time-to-business value "through improved developer experiences and self-service within a secure, governed framework." The IDP is what that practice builds.

## What is a golden path in an internal developer platform?

A golden path is an approved, fully automated route for a job teams do often, such as creating a standard web service. Microsoft's platform engineering guidance compares paths to trails: they start as dirt trails and get paved as more people use them, and "a fully paved, golden path reduces cognitive load for everyone involved."

A golden path for a web service on Azure might:

1. Create a Git repository with starter code and a standard folder layout.
2. Add a build and release pipeline in Azure DevOps or GitHub Actions.
3. Deploy the hosting resources with Bicep or Terraform, for example Azure App Service or a namespace on Azure Kubernetes Service.
4. Give the service a managed identity and a place in Azure Key Vault for any remaining secrets.
5. Connect logs and alerts in Azure Monitor and create an ownership record.

The developer only enters a few values: service name, owning team, environment and runtime. Everything else has a sensible default.

My rule of thumb: a golden path must not become a locked hallway. Give it an escape hatch and a clear review process for special cases, and turn repeated exceptions into new paths. Otherwise teams build workarounds outside the platform.

## What are the building blocks of an internal developer platform?

An IDP is built from a small set of parts that work together. The tools vary, but the jobs stay the same.

| Building block | What it does | Typical Microsoft option |
|---|---|---|
| Interface (portal, CLI, API) | Accepts the developer's request | Web portal, CLI, API or a request file in Git |
| Golden paths | Turn a request into a working setup | Templates with Bicep or Terraform |
| Automation | Builds, tests and deploys | Azure Pipelines, GitHub Actions |
| Service catalog | Records owner, code, docs, dependencies | Catalog entry linking to repos and dashboards |
| Guardrails | Enforce security, location and cost rules | Azure Policy, management groups |
| Identity and access | Decides who and what may do what | Microsoft Entra ID, managed identities |
| Visibility | Shows whether services are healthy | Azure Monitor, Application Insights |

The service catalog answers the questions that come months later: who owns this API, where is the code, what does it depend on, and who gets the alert. A portal is where you request something. A catalog is the map of what already runs. They can share one website, but they do different jobs.

## Is an internal developer platform just a portal?

No. A portal is one interface to an IDP, not the platform itself. The platform includes the people who run it, the standards they agree on, the automation that does the work and the guardrails that keep it safe.

Microsoft's Platform Engineering Capabilities Model makes the same point by naming six capabilities: investment, adoption, governance, provisioning and management, interfaces, and measurement and feedback. Interfaces are one of six. A portal toolkit such as Backstage.io can be the front door, but a button only helps when the system behind it knows what to do.

| Term | What it is | Question it answers |
|---|---|---|
| Platform engineering | The practice, built up from DevOps principles | How do we give developers self-service within a governed framework? |
| Internal developer platform | The product that practice builds: paths, automation, guardrails, team | How does a request become a running, monitored service? |
| Developer portal | One interface to the platform | Where does a developer click or type the request? |
| Service catalog | The record of what already runs | Who owns this service, and where is its code? |

## How do guardrails work in an internal developer platform on Azure?

Guardrails are rules and defaults built into the platform, so routine requests go through automatically and risky ones stop early. They replace two bad options: approving every request by hand, or giving everyone broad access and hoping they remember every rule.

On Azure, the main guardrail tools are:

- **Azure Policy** evaluates resources against rules. Microsoft's examples include deploying "only to allowed regions" and enforcing "the consistent application of taxonomic tags." The built-in Allowed Locations policy uses the Deny effect. Assignments at a management group are inherited by child scopes. See [Azure Policy vs RBAC](https://www.m365.fm/community/u/mirko-p/blog/azure-policy-vs-rbac-differences/) for where each fits.
- **Microsoft Entra ID** groups control which teams may create or manage which resources, following least privilege.
- **Managed identities** let a service authenticate to Azure, and Microsoft says they "eliminate the need for developers to manage these credentials." Details are in [Azure managed identities replace hard-coded secrets](https://www.m365.fm/community/u/mirko-p/blog/azure-managed-identities-replace-hard-coded-secrets/).
- **Azure Key Vault** securely stores and controls access to tokens, passwords, certificates and API keys that still need to exist.

My recommendation: require an owner tag, a cost center tag and an environment tag on every resource the platform creates. They answer "who owns this and why are we paying for it" long after the request is forgotten.

## How do you start building an internal developer platform on Azure?

Start with one painful, repeated request, one team and one golden path. Do not start with a portal.

1. Write down one developer request that comes back again and again, and list every ticket, approval, tool and person involved before it becomes a running service.
2. Build on an [Azure landing zone](https://www.m365.fm/entity/azure-landing-zone/). Microsoft separates the platform landing zone, "the centralized foundation that establishes governance, security, and shared resources," from workload landing zones where teams deploy "within the guardrails of the platform landing zone."
3. Pave the path with infrastructure as code. If you are choosing a tool, see [Bicep vs Terraform on Azure](https://www.m365.fm/community/u/mirko-p/blog/bicep-vs-terraform-azure-which-to-use/).
4. Add guardrails from day one and create the catalog entry automatically.
5. Measure waiting time, repeat tickets, failed setup steps and adoption, then ask developers what still hurts.

The [platform engineering entity page](https://www.m365.fm/entity/platform-engineering/) collects related topics.

## Sources

- [What is platform engineering? (Microsoft Learn)](https://learn.microsoft.com/en-us/platform-engineering/what-is-platform-engineering)
- [Platform Engineering Capabilities Model (Microsoft Learn)](https://learn.microsoft.com/en-us/platform-engineering/platform-engineering-capability-model)
- [Design a developer self-service foundation (Microsoft Learn)](https://learn.microsoft.com/en-us/platform-engineering/developer-self-service)
- [Overview of Azure Policy (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/governance/policy/overview)
- [What are managed identities for Azure resources? (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/managed-identities-azure-resources/overview)
- [About Azure Key Vault (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/key-vault/general/overview)
- [What is an Azure landing zone? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/landing-zone/)
