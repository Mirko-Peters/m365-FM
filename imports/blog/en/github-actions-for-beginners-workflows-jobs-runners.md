---
title: "GitHub Actions for Beginners: Workflows, Jobs and Runners"
summary: "GitHub Actions for beginners: how YAML workflows, events, jobs, runners and secrets fit together, plus how to create and run your first workflow."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [github-actions, github, ci-cd, yaml, continuous-integration, secrets-management]
video: mdwuno4FHNY
video_title: "GitHub Actions for Beginners: Automation Made Simple"
video_date: 2026-12-06
keypoints:
  - "GitHub Actions automates software development workflows from within GitHub, in the same place where you store code, pull requests and issues."
  - "A workflow is a YAML file stored in the .github/workflows directory of a repository. GitHub does not pick up workflow files saved anywhere else."
  - "The on key lists the events that start a workflow, such as push, pull_request, schedule or workflow_dispatch for a manual run."
  - "Jobs run in parallel by default. The needs keyword makes one job wait for another, and steps inside a job run one after another on the same runner."
  - "A runner is the machine that executes a job. GitHub-hosted runners are provisioned per job; self-hosted runners are machines you manage yourself."
  - "Passwords, keys and tokens belong in encrypted secrets at repository, organization or environment level, referenced in YAML as secrets.NAME."
faq:
  - q: "Do I need to know programming to use GitHub Actions?"
    a: "You need to read and write YAML and understand the commands your project uses, for example the command that runs your tests. Most of the heavy lifting comes from prebuilt actions such as actions/checkout, so a first workflow is often only a few lines long."
  - q: "Why is my GitHub Actions workflow not running?"
    a: "Check the folder first: the file must sit in .github/workflows and end in .yml or .yaml. Then check the trigger under on and the branch filters. For a manual workflow_dispatch trigger, the workflow file must exist on the default branch before the Run workflow button appears."
  - q: "What is the difference between an action and a reusable workflow?"
    a: "An action is one packaged step, for example checking out code or setting up Node.js. A reusable workflow is a complete workflow with its own jobs that other workflows call through workflow_call, passing inputs and secrets. Use actions for single tasks and reusable workflows when many repositories need the same pipeline."
  - q: "Should I use self-hosted runners for a public repository?"
    a: "No. Microsoft Learn warns never to use self-hosted runners with public repositories, because anyone who opens a pull request could run code on your infrastructure. Keep self-hosted runners for private repositories."
  - q: "Is there a certification for GitHub Actions?"
    a: "Yes. The GitHub Actions certification (exam GH-200) is listed on Microsoft Learn. It covers authoring and managing workflows, troubleshooting runs, maintaining actions, enterprise management and securing automation."
---

GitHub Actions is the automation service built into GitHub. You describe tasks in a YAML workflow file in `.github/workflows`, and GitHub runs them whenever an event such as a push or pull request happens. For beginners, the model has four parts: a workflow file, an event that starts it, jobs made of steps, and a runner that executes each job.

## What is GitHub Actions and how does it work?

GitHub Actions is a CI/CD and automation platform that lets you build, test, package, release or deploy a project directly from its GitHub repository. Microsoft Learn describes it as a way to "automate your software development workflows from within GitHub."

Two terms explain the purpose. [Continuous integration](https://www.m365.fm/entity/continuous-integration/) means every change is built and tested automatically instead of at the end. Continuous delivery means a tested change is ready to ship without manual steps. GitHub Actions handles both, plus chores such as labeling issues. For the wider concept, see [what a CI/CD pipeline is](https://www.m365.fm/community/u/mirko-p/blog/what-is-ci-cd-pipeline-explained/).

| Building block | What it is | Example |
|---|---|---|
| Workflow | A YAML file that defines an automated process | `.github/workflows/ci.yml` |
| Event | The signal that starts a workflow, listed under `on` | `push`, `pull_request`, `schedule` |
| Job | A set of steps that runs on one runner | `test`, `deploy` |
| Step | One command or one action, run in order | `npm test` |
| Action | A packaged, reusable step | `actions/checkout@v6` |
| Runner | The machine that executes a job | `ubuntu-latest` or a self-hosted server |

If you know Power Automate, the pattern is familiar: a trigger followed by actions. The difference is that a GitHub workflow is a text file inside the project, so it is reviewed, versioned and copied like any other code.

## Where do GitHub Actions workflow files live?

Workflow files live in the `.github/workflows` directory of your repository and are written in YAML. A file saved anywhere else never runs.

The file ends in `.yml` or `.yaml`. YAML is sensitive to indentation, so most beginner errors are spacing errors. A minimal workflow:

```yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v6
      - name: Run tests
        run: npm test
```

Each run appears on the repository's **Actions** tab, where every job and step has its own log. Diagnosing failed runs from logs and run history is listed as a core skill in the GH-200 study guide.

## How do you create your first GitHub Actions workflow?

You can run the minimal workflow above in four steps:

1. In your repository, create the folder `.github/workflows`.
2. Add a file such as `ci.yml` and paste the workflow. Replace `npm test` with the command your project uses to run its tests.
3. Commit and push the file to `main`. The `push` trigger starts the workflow right away.
4. Open the **Actions** tab, select the run and read the log of each step.

A failed run usually means an indentation error or a failing command. The step log shows which one.

## What triggers a GitHub Actions workflow?

Events trigger workflows, and you list them under the `on` key. The most common are `push` (code pushed to a branch) and `pull_request` (a pull request opened or updated).

Other useful events:

- **schedule:** runs on a cron expression, in UTC by default (an optional IANA `timezone` is supported), for example `"0 8 * * 1-5"` for weekdays at 8 AM UTC.
- **workflow_dispatch:** a manual run from the Actions tab, optionally with inputs such as a choice between staging and production.
- **issues, release, gollum:** react to issues, published releases or wiki edits.
- **repository_dispatch:** start a workflow from an external system through GitHub's REST API.

One rule trips up beginners: a `workflow_dispatch` workflow only appears in the manual trigger UI when the file exists on the default branch. My rule of thumb: if a workflow seems dead, check the folder path, the branch filters and the default branch, in that order.

## What are jobs, steps and runners in GitHub Actions?

A job is a group of steps that runs on one runner; steps run in order and share the same file system. Jobs run in parallel by default.

When one job depends on another, add `needs`, for example `needs: build`. If any step fails, the job fails, dependent jobs do not run and the workflow is marked as failed. A `strategy.matrix` runs the same job across several operating systems or language versions from one definition.

A runner is the machine that executes a job. You pick it with `runs-on`.

| Option | Who manages it | Good fit | Watch out for |
|---|---|---|---|
| GitHub-hosted runner | GitHub, provisioned on demand, one runner per job | Most builds and tests | Usage-based billing for minutes beyond the free tier; 6-hour job timeout |
| Self-hosted runner | You | Special hardware, operating systems or network access | You pay for infrastructure, maintenance and security; never use with public repositories |

My recommendation: start with GitHub-hosted runners. A self-hosted runner moves patching and security to your team, and Microsoft Learn warns that using one with a public repository lets anyone run code on your infrastructure through a pull request.

## What are actions and where do you find them?

An action is a packaged script that automates one task, such as checking out code, setting up a language version or signing in to Azure. You reference it with `uses:` instead of writing the logic yourself.

The GitHub Marketplace offers thousands of prebuilt actions from GitHub and the community. You can also build your own with Docker containers, JavaScript or composite actions. Because a third-party action runs with access to whatever you pass it, the GH-200 study guide lists pinning third-party actions to full commit SHAs and choosing trustworthy Marketplace actions as security skills.

When many repositories need the same pipeline, use a reusable workflow: one central definition that other workflows call through `workflow_call`, passing inputs and secrets.

## How do you store secrets in GitHub Actions?

Store passwords, API keys and tokens as encrypted GitHub secrets, never in the workflow file. Secrets can be scoped at repository, organization and environment level.

To add a repository secret, open the repository and go to **Settings > Security > Secrets and variables > Actions > New repository secret**. A workflow reads it by name, for example `${{ secrets.AZURE_CLIENT_ID }}`. Microsoft recommends GitHub secrets over passing values directly. For public repositories, it recommends environment secrets: if the environment requires approval, a job cannot read them until a reviewer approves.

Values that are not confidential, such as a URL or version number, belong in plain variables. For Azure deployments, OpenID Connect removes the need to store a client secret; the [Power Platform ALM setup with GitHub Actions](https://www.m365.fm/community/u/mirko-p/blog/github-actions-for-power-platform-alm-setup/) shows a full real-world workflow. The [GitHub Actions entity page](https://www.m365.fm/entity/github-actions/) collects related topics.

## Sources

- [GitHub Actions for Azure (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/developer/github/github-actions)
- [Understand workflows (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/introduction-to-github-actions/4-understand-workflows)
- [Explore events (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/introduction-to-github-actions/6-explore-events)
- [Explore jobs (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/introduction-to-github-actions/7-explore-jobs)
- [Explore runners (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/introduction-to-github-actions/8-explore-runners)
- [What are actions? (Microsoft Learn training)](https://learn.microsoft.com/en-us/training/modules/introduction-to-github-actions/2-what-are-actions)
- [Authenticate to Azure from GitHub Actions by OpenID Connect](https://learn.microsoft.com/en-us/azure/developer/github/connect-from-azure-openid-connect)
- [Workflow syntax for GitHub Actions (GitHub Docs)](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax)
- [Variables (GitHub Docs)](https://docs.github.com/en/actions/concepts/workflows-and-actions/variables)
- [OpenID Connect (GitHub Docs)](https://docs.github.com/en/actions/concepts/security/openid-connect)
- [Study guide for Exam GH-200: GitHub Actions](https://learn.microsoft.com/en-us/credentials/certifications/resources/study-guides/gh-200)
- [GitHub Actions certification](https://learn.microsoft.com/en-us/credentials/certifications/github-actions/)
