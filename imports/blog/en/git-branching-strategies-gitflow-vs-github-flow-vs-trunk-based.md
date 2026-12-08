---
title: "Git Branching Strategies: GitFlow vs GitHub Flow vs Trunk-Based"
summary: "Git branching strategies compared: GitFlow for versioned releases, GitHub Flow for continuous web delivery, trunk-based for fast teams with strong tests."
status: approved
publish: true
author: mirko-p
date: 2026-12-07
render: v2
topics: [gitflow, github-flow, git-branch, pull-request, azure-repos, github]
video: eg3tqj5nY94
video_title: "Git Branching Strategies: GitFlow vs GitHub Flow vs Trunk-Based"
video_date: 2026-11-24
keypoints:
  - "A branching strategy is a team agreement on where work happens, how long branches live and how changes are reviewed before they reach main."
  - "GitFlow uses two permanent branches, main and develop, plus feature, release and hotfix branches, and fits software shipped in numbered versions."
  - "GitHub Flow uses only a deployable default branch and short-lived branches that are merged through a reviewed pull request and then deleted."
  - "Microsoft's own release flow is trunk-based: short-lived topic branches into main, timed release branches that never merge back, fixes cherry-picked."
  - "Azure Repos branch policies can require a pull request, a minimum number of reviewers and a successful build before anything reaches main."
  - "Rebase rewrites commits, so use it only on branches nobody else works on. If in doubt, merge."
faq:
  - q: "Does Azure Repos support GitFlow?"
    a: "Yes. Azure Repos is a standard Git host, so any branch model works, including a develop branch. Microsoft's own branching guidance for Azure Repos recommends a simpler model, though: feature branches merged into a protected main through pull requests, plus release branches cut from main when you get close to a release."
  - q: "How many reviewers should a pull request have?"
    a: "Microsoft's Azure Repos guidance states that two reviewers is an optimal number based on research. In Azure Repos you enforce a minimum with the branch policy Require a minimum number of reviewers. On GitHub, branch protection can require a number of approving reviews before merging."
  - q: "Should I squash merge pull requests?"
    a: "Squash merge turns all commits of a pull request into one new commit on the target branch, which keeps main easy to read. You lose the individual commits and their timing on main. Delete the source branch afterwards, because the squash commit has no reference to it."
  - q: "What is a good branch naming convention?"
    a: "Microsoft suggests prefixes such as feature/feature-name, bugfix/description, hotfix/description or users/username/description. Folders like these keep the branch list readable, and Azure Repos can enforce them through Git repository permissions that allow branch creation only in folders such as feature/ and users/."
  - q: "Can I push directly to main if a branch policy is set?"
    a: "Not if the policy is required. Azure Repos blocks direct pushes to branches with required policies unless you have permission to bypass them, so all changes must come through pull requests. Optional policies alone don't block pushes."
---

Git branching strategies are team rules for how copies of a codebase are created and merged back. GitFlow fits software released in numbered versions with several versions under support. GitHub Flow fits web apps deployed continuously from one main branch. Trunk-based development fits teams that merge small changes into main daily and trust their automated tests.

The choice matters more than the tool. Azure Repos and GitHub both handle every model. What they enforce is the review gate in front of main, and that gate is where most strategies succeed or fail.

## What is a Git branching strategy?

A Git branching strategy is a shared agreement about who works where, how long a branch may live and how changes are reviewed before they land in main. It is not a setting you install.

A branch in Git is a lightweight pointer to a line of commits, so creating one is instant. Microsoft's Azure Repos guidance puts it plainly: Git branches are inexpensive to create and maintain, and even small fixes should get their own feature branch. Cheap branches create the actual problem. Without rules, half-finished work collides with finished work, and nobody knows which version is real.

Almost every model uses the same three building blocks:

- **Main** (sometimes called master or trunk): the always-working version you ship from.
- **Feature branches** (Microsoft calls them topic branches): short-lived, one per task, deleted after merge.
- **Release branches**: a frozen snapshot for final fixes, only needed when you ship versions.

## GitFlow vs GitHub Flow vs trunk-based: what is the difference?

The difference is how much they branch. GitFlow adds a second permanent branch and dedicated release and hotfix branches. GitHub Flow keeps only main and feature branches. Trunk-based development keeps branches so short that work lands in main at least daily.

| | GitFlow | GitHub Flow | Trunk-based development |
|---|---|---|---|
| Permanent branches | main and develop | main only | main (trunk) only |
| Feature branch lifespan | Days to weeks | Short, until the PR merges | Hours to a day |
| Release branches | Yes, cut from develop | No | Optional, timed snapshots |
| Hotfixes | Hotfix branch off main, merged into main and develop | Normal branch and PR | Fix in main, cherry-pick to release |
| Best for | Versioned software, several supported versions | Web apps and small teams deploying on demand | Larger teams shipping constantly with strong tests |
| Main risk | Extra branches cost more than they save | Assumes you never patch old versions | Breaks down without fast, reliable tests |

## How does GitFlow work?

[GitFlow](https://www.m365.fm/entity/gitflow/) runs on two permanent branches. Main holds production-ready code and develop collects finished work that isn't released yet. Feature branches come off develop and merge back into it. Release branches come off develop, get final fixes, and merge into both main and develop. Hotfix branches come off main and also merge into both, so the fix isn't lost in the next release.

That structure pays off when a customer on version 1 needs a patch while version 3 is in progress. For a web app that deploys daily, the develop branch is mostly overhead.

## How does GitHub Flow work?

[GitHub Flow](https://www.m365.fm/entity/github-flow/) is a branch-per-change workflow around one default branch. GitHub's documentation describes these steps:

1. Create a branch with a short, descriptive name.
2. Make changes and commit, ideally one isolated, complete change per commit.
3. Push often, which also backs up your work.
4. Open a pull request, optionally as a draft for early feedback.
5. Address review comments by pushing more commits. The pull request updates automatically.
6. Merge once approved.
7. Delete the branch. The pull request and commit history are kept.

Branch protection settings can block a merge until a pull request has a set number of approvals or an approval from a specific team. If a branch lives longer than planned, merge the latest main into it so it doesn't drift.

## How does trunk-based development work in practice?

In trunk-based development, everyone commits small changes into one shared branch. Branches live for hours, not weeks, so merges stay small and conflicts stay cheap.

Microsoft uses this model itself. Its release flow is a trunk-based branching strategy: developers create short-lived topic branches for every contribution and avoid long-running feature branches by using feature flags. Teams usually batch deployments into timed releases aligned with a three-week sprint. At the end of each sprint they cut a release branch from main, for example `releases/M129`. Release branches never merge back into main. A hotfix is always made in main first and then cherry-picked into the release branch, which guarantees the fix isn't lost.

The catch: no long stabilization phase catches mistakes at the end. Without fast automated tests and feature flags, trunk-based development ships bugs faster.

## How do you enforce a branching strategy in Azure Repos?

Use branch policies on main. In [Azure Repos](https://www.m365.fm/entity/azure-repos/), Microsoft recommends a policy that requires a pull request, adds reviewers automatically and requires a successful build before a pull request can complete.

Useful settings in the branch policy:

- **Require a minimum number of reviewers**, with options such as resetting votes when new changes are pushed.
- **Build validation**, set to trigger automatically whenever the source branch is updated.
- **Limit merge types**: Basic merge (no fast-forward), Squash merge, Rebase and fast-forward, or Rebase with merge commit.

To enforce naming such as `feature/` or `users/`, deny branch creation at the repository root and allow it only in those folders through Git repository permissions. That is a permission, not a branch policy.

With required policies, nobody can push directly to main unless they have permission to bypass policies. Keep the pull request build fast so it doesn't stall reviews. If your pipeline also deploys, see [CI/CD for Microsoft Foundry agents with Azure DevOps](https://www.m365.fm/community/u/mirko-p/blog/ci-cd-for-microsoft-foundry-agents-with-azure-devops/) for a full example.

## Merge or rebase: which should you use?

Merge when the branch is shared, rebase only on private branches. A merge commit keeps both histories as they happened. Rebase replays your commits on top of the latest main and creates new commits, which gives a straight history but rewrites it.

GitHub's documentation describes the pull request options: rebase and merge rewrites commits with new SHAs, and squash and merge combines the pull request into a single commit. Rebasing a branch that teammates are building on breaks their copies, and the force push that follows can overwrite their work.

My rule of thumb: rebase your own branch to tidy commits before you open the pull request, then never rewrite it again.

## Which branching strategy should your team choose?

Answer four questions: how often you ship, whether you support old versions, how many people touch the same code at once, and how much you trust your tests. The answers point to one model:

- **Choose GitFlow** if you ship numbered versions and must patch older versions that customers still run.
- **Choose GitHub Flow** if you deploy a web app on demand from one main branch and never patch old versions.
- **Choose trunk-based development** if a larger team ships constantly and has fast, reliable automated tests plus feature flags.

My recommendation: start with GitHub Flow plus a protected main branch. Add release branches only when you must support a shipped version, and move toward trunk-based development once your tests are fast enough to trust on every merge. Pick the lightest model that works and add ceremony only when something breaks.

## Sources

- https://learn.microsoft.com/en-us/azure/devops/repos/git/git-branching-guidance
- https://learn.microsoft.com/en-us/devops/develop/how-microsoft-develops-devops
- https://learn.microsoft.com/en-us/azure/devops/repos/git/branch-policies
- https://learn.microsoft.com/en-us/azure/devops/repos/git/merging-with-squash
- https://learn.microsoft.com/en-us/azure/devops/repos/git/require-branch-folders
- https://docs.github.com/en/get-started/using-github/github-flow
- https://docs.github.com/en/repositories/configuring-branches-and-merges-in-your-repository/configuring-pull-request-merges/about-merge-methods-on-github
