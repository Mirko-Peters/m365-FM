---
title: "Continuous Delivery vs Continuous Deployment: Key Differences"
summary: "Continuous delivery vs continuous deployment: delivery keeps every build releasable with a manual production approval, deployment ships every passing change."
status: approved
publish: true
author: mirko-p
date: 2026-12-06
render: v2
topics: [continuous-delivery, ci-cd, azure-devops, github-actions, power-platform-pipelines, canary-release]
video: Xnu34XEsj_U
video_title: "Continuous Delivery vs Deployment: What’s the Difference?"
video_date: 2026-11-27
keypoints:
  - "Continuous delivery keeps software in a deployable state at all times, but the final release to production needs a manual approval."
  - "Continuous deployment sends every change that passes the pipeline into production automatically, without a person pressing release."
  - "You must already practice continuous delivery before you can switch on continuous deployment. The pipeline stages are the same in both."
  - "In Azure Pipelines, the manual approval is a check on the production environment, configured by the resource owner and not in the YAML."
  - "Azure Pipelines deployment jobs support three strategies: runOnce, rolling (virtual machines only) and canary with traffic increments."
  - "Power Platform pipelines export a solution once and move that same artifact through each stage, so changes can't bypass QA or approval steps."
faq:
  - q: "Is CI/CD the same as continuous deployment?"
    a: "No. CI stands for continuous integration, and the CD part can mean continuous delivery or continuous deployment. Microsoft Learn notes that the two are sometimes confused. Ask which one a team means before you compare pipelines."
  - q: "Can a team use continuous deployment for some apps and continuous delivery for others?"
    a: "Yes. The choice is made per pipeline and per environment. A low-risk internal tool can ship automatically while a regulated system keeps a manual approval on its production stage."
  - q: "Do approvals in Azure Pipelines expire?"
    a: "Yes. Each approval has a timeout. If nobody approves within it, the stage is marked as skipped and the deployment doesn't run. Set the timeout to match how quickly your approvers usually respond."
  - q: "Can the person who started a run approve its production deployment?"
    a: "That's configurable. When you add an approval check in Azure Pipelines, you choose whether approvers may approve their own runs. GitHub environments offer a similar option to prevent self-review."
  - q: "Do feature flags replace continuous deployment?"
    a: "No, they complement it. Feature flags turn features on or off for user groups, so code can reach production through continuous deployment while the feature stays hidden until the business is ready to release it."
---

Continuous delivery vs continuous deployment comes down to one step: who releases to production. With continuous delivery, every change is built, tested and kept in a deployable state, but a person approves the final production release. With continuous deployment, every change that passes the pipeline goes live automatically. Everything before that last step is identical.

The two terms share an acronym, which is why they get mixed up in job ads, architecture reviews and tool comparisons. This article gives you the definitions Microsoft uses, a side-by-side table, and how each model looks in Azure Pipelines, GitHub Actions and Power Platform pipelines.

## What is the difference between continuous delivery and continuous deployment?

In short: continuous delivery means you *can* release any time. Continuous deployment means you *do* release every time a change passes.

Microsoft Learn describes [continuous delivery](https://www.m365.fm/entity/continuous-delivery/) as an approach where software can be reliably released at any time and is released manually. Continuous deployment means every change goes through the pipeline and automatically gets put into production, which results in many production deployments per day. Microsoft also states the dependency directly: you must be doing continuous delivery to do continuous deployment.

| Aspect | Continuous delivery | Continuous deployment |
|---|---|---|
| Production release | Manual decision (approval or button) | Automatic after all checks pass |
| Pipeline stages | Build, test, integrate, acceptance test, deploy | Same stages |
| Who decides timing | The business or release owner | The pipeline |
| Typical gate before production | Manual approval check | Automated checks such as tests, alerts, health monitoring |
| Prerequisite | Continuous integration | Continuous delivery |
| Good fit | Regulated systems, coordinated launches, business-driven release dates | High test coverage, small frequent changes, fast rollback |

My rule of thumb: if someone in your organization must sign off on a release for audit or business reasons, you're doing continuous delivery, and that's fine. Microsoft Learn points out that CD can create an auditable record of the approval to satisfy regulatory procedures.

## How does continuous integration fit into CI/CD?

Continuous integration (CI) is the base layer. Developers merge into a shared main branch often, and an automated build with tests checks every merge.

Microsoft Learn puts it plainly: CI starts the CD process. Without a reliable automated build, there's nothing trustworthy to deliver. The order runs one way: integration first, then delivery, then optionally deployment. If your builds stay red for days, automating the production release will only ship problems faster.

## How do you set up continuous delivery in Azure Pipelines?

Add a manual approval check to the production environment. The pipeline runs automatically up to that point and then waits for a named person.

In [Azure DevOps](https://www.m365.fm/entity/azure-devops/), approvals and checks aren't written in the pipeline YAML. The owner of a resource, such as an environment, service connection or variable group, configures them in the web interface, so pipeline authors can't remove them. Microsoft's documentation says the approval check is commonly used to control deployments to production environments.

Useful details:

- An approval that isn't completed within its timeout marks the stage as skipped.
- You can permit or restrict approvers from approving their own runs.
- Besides approvals, checks include branch control, required template, evaluate artifact, business hours, Invoke Azure Function, Invoke REST API, query Azure Monitor alerts and exclusive lock.

To move from delivery to deployment, you replace the human approval with automated checks, for example a query on Azure Monitor alerts or a business hours window, and let the stage run without waiting.

## What changes when you switch to continuous deployment?

The release decision moves from a person to the pipeline, so rollback and progressive exposure become your safety net.

Azure Pipelines deployment jobs support three strategies:

- **runOnce:** every lifecycle hook runs once. Simple, and the riskiest for users.
- **rolling:** replaces the old version on a fixed set of virtual machines in batches set by `maxParallel`. Microsoft currently supports rolling only for VM resources.
- **canary:** deploys in increments, for example 10% and then 20% of pods, with a `postRouteTraffic` hook to monitor health before going further.

Each strategy has `on: failure` and `on: success` hooks for rollback or cleanup steps. Microsoft Learn also describes blue/green deployment (keep the blue version live, shift traffic to green, reroute back if monitoring finds an incident) and feature flags for dark launches. A [canary release](https://www.m365.fm/entity/canary-release/) is the pattern I'd reach for first if you're moving to automatic production releases.

My recommendation: don't switch on continuous deployment until you can answer one question with a number. How many minutes does it take to put the last good version back?

## Does GitHub Actions support continuous delivery?

Yes. GitHub Actions models the production gate with environments and protection rules.

According to GitHub's documentation, an environment can require reviewers (up to six users or teams, and one approval is enough), can prevent self-review, and can restrict which branches deploy. On GitHub Free, Pro and Team, required reviewers for private repositories aren't available, so check your plan before you design the gate. Without reviewers, a job that targets the environment runs on its own, which is continuous deployment.

## How do Power Platform pipelines handle delivery?

[Power Platform pipelines](https://www.m365.fm/entity/power-platform-pipelines/) bring the same model to makers. Admins configure the stages, and makers deploy a solution in a few clicks.

Three details from Microsoft Learn matter here. The solution is exported once when the deployment is submitted, and that same artifact moves through the stages without re-export. The artifact is protected from tampering, so changes can't bypass QA or approval steps. Solutions are prevalidated against the target environment to catch missing dependencies. With gated extensions, admins can add approvals, for example a delegated deployment that needs approval from an authorized identity, or a pre-deployment step for a final sign-off. All target environments except developer environments must be Managed Environments.

That's continuous delivery by design. For the full setup, see [Copilot Studio ALM across dev, test and production](https://www.m365.fm/community/u/mirko-p/blog/copilot-studio-alm-move-agents-between-environments-step-by-step/). For a pro-code example with an evaluation gate, see [CI/CD for Microsoft Foundry agents with Azure DevOps](https://www.m365.fm/community/u/mirko-p/blog/ci-cd-for-microsoft-foundry-agents-with-azure-devops/).

## Which one should you choose?

Start with continuous delivery and earn continuous deployment. Continuous delivery gives you most of the value: a releasable build, repeatable stages and an artifact that's built once and promoted, not rebuilt per environment.

Move a pipeline to continuous deployment when tests are reliable (no flaky tests that teach people to ignore red), changes are small, monitoring can detect a bad release within minutes, and rollback is automated. If any of those is missing, keep the approval and fix that gap first.

## Sources

- [Use Continuous Delivery to release faster, with smaller costs and risks (Microsoft Learn)](https://learn.microsoft.com/en-us/training/modules/explain-devops-continous-delivery-quality/2-use-continuous-delivery-release-faster)
- [Explore continuous delivery (Microsoft Learn)](https://learn.microsoft.com/en-us/training/modules/deliver-with-devops/2-explore-continuous-delivery)
- [What is continuous delivery? (Microsoft Learn)](https://learn.microsoft.com/devops/deliver/what-is-continuous-delivery)
- [Define approvals and checks (Azure Pipelines)](https://learn.microsoft.com/azure/devops/pipelines/process/approvals)
- [Deployment jobs (Azure Pipelines)](https://learn.microsoft.com/en-us/azure/devops/pipelines/process/deployment-jobs)
- [Overview of pipelines in Power Platform](https://learn.microsoft.com/en-us/power-platform/alm/pipelines)
- [Extend pipelines in Power Platform](https://learn.microsoft.com/en-us/power-platform/alm/extend-pipelines)
- [Deployments and environments (GitHub Docs)](https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments)
