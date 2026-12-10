---
title: "What Is CI/CD? Pipeline Stages, Tools and Metrics Explained"
summary: "What is CI/CD? Continuous integration builds and tests every change automatically; continuous delivery keeps it ready to ship. Stages, tools, metrics."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [ci-cd, continuous-integration, azure-devops, github-actions, dora-metrics, power-platform-pipelines]
video: 98fnjGXkANY
video_title: "CI/CD Explained: What It Is and Why You Need It"
video_date: 2026-11-28
keypoints:
  - "Continuous integration (CI) automatically builds and tests code every time a team member commits a change to version control."
  - "Continuous delivery (CD) automates build, test, configuration and deployment so every passing build can reach production."
  - "A CI/CD pipeline runs the same steps every time: trigger, build, automated tests, then deployment through test, staging and production."
  - "In the Microsoft stack, CI/CD runs in Azure Pipelines or GitHub Actions, and Power Platform has its own pipelines for solutions."
  - "Blue/green deployments, canary rings and feature flags limit how many users a bad release can reach and make rollback fast."
  - "DORA measures delivery with five metrics: change lead time, deployment frequency, change fail rate, failed deployment recovery time and deployment rework rate."
  - "A pipeline with flaky tests or hour-long runs gets bypassed, so pipeline speed and test reliability matter as much as the tool."
faq:
  - q: "Do I need Azure DevOps to do CI/CD with Microsoft tools?"
    a: "No. Microsoft offers two CI/CD engines: Azure Pipelines for teams on Azure DevOps and GitHub Actions for teams on GitHub. Azure Pipelines can also build code stored in GitHub. Pick the one that sits next to your source code and your work tracking."
  - q: "Is there a free tier for Azure Pipelines?"
    a: "Yes. Organizations with billing set up through a valid Azure subscription get one free parallel job for private projects. It can run up to 60 minutes per job and up to 1,800 minutes per month. Paid parallel jobs can run up to 360 minutes and have no monthly limit."
  - q: "Can a CI/CD pipeline require a human approval before production?"
    a: "Yes. In Azure Pipelines, the owner of an environment or service connection adds approvals and checks that a stage must pass, and pipeline authors can't change them in the YAML file. In GitHub Actions, a deployment environment can require up to six reviewers, and one approval is enough."
  - q: "Does CI/CD only matter for developers?"
    a: "No. Power Platform pipelines bring CI/CD to makers who build Power Apps and Power Automate solutions, moving them from development to QA to production. All target environments must be Managed Environments, which need premium licenses."
---

CI/CD stands for continuous integration and continuous delivery (or deployment): a set of practices that uses an automated pipeline to build, test and deploy every code change the same way. Continuous integration (CI) merges and tests changes as soon as they are committed. Continuous delivery (CD) keeps the result ready for production at all times. The payoff is that bugs surface early, when they are cheaper to fix, and small changes are easier to roll back than large, infrequent releases.

The idea is simple, but most explanations stop at the acronym. This guide covers what happens inside a pipeline, where Azure Pipelines and GitHub Actions fit, how to measure whether CI/CD works, and the traps that make teams ignore their own pipeline.

## What do CI and CD stand for?

CI stands for continuous integration, and CD stands for continuous delivery or continuous deployment. The two CD terms differ in one decision: who releases to production.

- **Continuous integration** is, in Microsoft's words, "the process of automatically building and testing code every time a team member commits code changes to version control." GitHub describes it as a practice "that requires frequently committing code to a shared repository."
- **Continuous delivery** is "the process of automating build, test, configuration, and deployment from a build to a production environment." A person can still decide when the release goes live.
- **Continuous deployment** removes that person: every change that passes the pipeline ships automatically.

| Practice | What is automated | Who releases to production |
|---|---|---|
| Continuous integration | Build and test on every commit | Not covered |
| Continuous delivery | Build, test, configuration and deployment | A person decides when |
| Continuous deployment | The full path to production | The pipeline, automatically |

Microsoft lists the cost of skipping CI plainly: waiting days or weeks to integrate creates merge conflicts, hard-to-fix bugs, diverging code and duplicated effort. CI catches bugs earlier, when they are cheaper to fix.

## What happens inside a CI/CD pipeline?

A CI/CD pipeline is an automated sequence of steps that turns source code into a tested, deployable version and moves it toward production. It runs the same way every time, which removes "it works on my machine" from the release process.

| Stage | What happens | What stops the line |
|---|---|---|
| Trigger | A commit, pull request or schedule starts the pipeline | Nothing; it runs on its own |
| Build | Source code is compiled or packaged on a clean build agent | Build errors |
| Test | Unit and integration tests run automatically | Any failing test |
| Deploy to test/staging | The same build is deployed to environments that mirror production | Failing integration, load or acceptance tests |
| Release to production | The build goes live, manually (delivery) or automatically (deployment) | Approvals, checks or a failed health signal |

Microsoft recommends a "fail fast" order: run the tests most likely to fail first, and start longer-running tests only after the fast ones pass. Successive environments then run progressively longer integration, load and user acceptance tests. For how to test safely in each environment, see [running automated tests in dev, staging and production](https://www.m365.fm/community/u/mirko-p/blog/run-automated-tests-in-staging-production/).

## Which tools run CI/CD in the Microsoft world?

Azure Pipelines and GitHub Actions are Microsoft's two CI/CD engines, and Power Platform pipelines cover low-code solutions.

| Tool | Best fit | Notable facts |
|---|---|---|
| Azure Pipelines | Teams on Azure DevOps (Boards, Repos, Test Plans) | Builds Node.js, Python, Java, .NET, Go, iOS, Android and more; works with GitHub and Azure Repos; runs on Windows, Linux and macOS |
| GitHub Actions | Teams whose code lives on GitHub | Triggers on push, schedule or webhook; reports test results directly in the pull request; GitHub-hosted or self-hosted runners |
| Power Platform pipelines | Makers shipping Power Apps and Power Automate solutions | Deploys solutions plus connections, connection references and environment variables; target environments must be Managed Environments |

My rule of thumb: run CI/CD where your code already lives. Splitting source control and pipelines across platforms adds service connections and permissions without adding value. A worked Azure DevOps example is in [CI/CD for Microsoft Foundry agents with Azure DevOps](https://www.m365.fm/community/u/mirko-p/blog/ci-cd-for-microsoft-foundry-agents-with-azure-devops/).

Both engines support release gates. Azure Pipelines uses **approvals and checks** on environments, service connections, repositories, variable groups, secure files and agent pools, such as branch control, business hours or a query of Azure Monitor alerts. GitHub Actions uses **deployment protection rules** on environments: required reviewers (up to six), a wait timer of up to 43,200 minutes (30 days) and branch or tag restrictions.

## How do teams release without breaking production?

Teams limit how many users a new version reaches and keep a fast way back. Microsoft's continuous delivery guidance names three techniques.

- **Blue/green deployment** keeps the current (blue) version live while the new (green) version deploys. A load balancer shifts traffic to green, and if monitoring finds an incident, traffic goes back to blue.
- **Deployment rings** expose a release to one user group at a time. The first ring can be a [canary release](https://www.m365.fm/entity/canary-release/) that tests the new version in production before the wider rollout. Moving to the next ring can require a recorded manual approval.
- **Feature flags** turn features on or off for user groups based on identity and group membership, so deploying code and releasing a feature become separate events.

My recommendation: start with feature flags. They need no second environment and give the biggest safety gain for the effort.

## How do you measure whether CI/CD works?

Use the [DORA metrics](https://www.m365.fm/entity/dora-metrics/), five measures of software delivery that DORA applies to one application or service at a time.

- **Change lead time:** time from commit to deployment in production.
- **Deployment frequency:** number of deployments in a period, or time between them.
- **Change fail rate:** share of deployments that need immediate intervention.
- **Failed deployment recovery time:** time to recover from such a failure.
- **Deployment rework rate:** share of deployments that are unplanned and happen because of an incident in production.

DORA explicitly warns against making teams compete on these numbers or blending them across very different applications. The goal is that each team improves its own figures. My rule of thumb: pick one metric, measure it honestly for a month, then try to move it.

## Why do CI/CD pipelines fail in practice?

Most CI/CD problems are habits, not tooling. Four patterns show up again and again:

1. **Flaky tests.** When a red pipeline means "just rerun it," nobody trusts the signal anymore. See [why flaky end-to-end tests fail and how to cut them down](https://www.m365.fm/community/u/mirko-p/blog/flaky-end-to-end-tests-causes-fixes/).
2. **Slow pipelines.** If a run takes an hour, people work around it. Keep fast tests first and watch run time as the project grows.
3. **Environments that lie.** A staging environment that differs from production gives confidence without protection.
4. **Treating CI/CD as an install.** Merging often, keeping changes small and fixing broken builds immediately are daily team choices no product makes for you.

## Sources

- https://learn.microsoft.com/en-us/devops/develop/what-is-continuous-integration
- https://learn.microsoft.com/en-us/devops/deliver/what-is-continuous-delivery
- https://learn.microsoft.com/en-us/azure/devops/pipelines/get-started/what-is-azure-pipelines
- https://learn.microsoft.com/en-us/azure/devops/pipelines/process/approvals
- https://learn.microsoft.com/en-us/power-platform/alm/pipelines
- https://docs.github.com/en/actions/get-started/continuous-integration
- https://docs.github.com/en/actions/reference/workflows-and-actions/deployments-and-environments
- https://dora.dev/guides/dora-metrics/
