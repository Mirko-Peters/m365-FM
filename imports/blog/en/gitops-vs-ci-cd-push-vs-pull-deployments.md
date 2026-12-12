---
title: "GitOps vs CI/CD: Push vs Pull Deployments Compared"
summary: "GitOps vs CI/CD: GitOps replaces the push-based deploy step. CI still builds and tests, then an agent in the cluster pulls the desired state from Git."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [gitops, ci-cd, flux-cd, argo-cd, azure-kubernetes-service, azure-policy]
video: -1AX7jBcEx8
video_title: "GitOps Simply Explained"
video_date: 2026-12-03
keypoints:
  - "GitOps does not replace CI/CD. It replaces the deployment step: CI still builds, tests and publishes images, while an agent in the cluster applies the desired state from Git."
  - "In a push-based pipeline, the pipeline holds credentials to the cluster API. In a pull-based GitOps model, the cluster agent polls Git, so build agents need no cluster endpoint."
  - "Microsoft lists four GitOps principles: declarative, versioned and immutable, pulled automatically, and continuously reconciled."
  - "Flux and Argo CD are both graduated CNCF projects. On AKS, Flux runs as the microsoft.flux cluster extension and Argo CD as the Microsoft.ArgoCD extension."
  - "GitOps with Argo CD is generally available for AKS and in preview for Azure Arc-enabled Kubernetes clusters."
  - "Azure Policy for Kubernetes extends Gatekeeper v3 and can deny admission requests that violate a policy, such as images from registries you haven't allowed."
faq:
  - q: "Do I still need Azure Pipelines or GitHub Actions if I use GitOps?"
    a: "Yes. GitOps covers deployment, not the build. A pipeline still compiles, tests, scans and pushes the container image to a registry such as Azure Container Registry. In Microsoft's reference workflow, the CD pipeline then opens a pull request against the GitOps repository instead of calling the cluster."
  - q: "Should the application code and the Kubernetes manifests live in the same repository?"
    a: "Microsoft's Flux tutorial suggests two separate repositories, one for the application and one for GitOps, because their permissions and visibility can be tuned individually. Developers own the app repo, while cluster administrators review and merge changes to the GitOps repo."
  - q: "How do I roll back a bad deployment with GitOps?"
    a: "You revert the commit or pull request in the GitOps repository. The agent sees the older desired state on its next reconciliation and applies it. Because the rollback is itself a commit, it shows up in the history with author and time."
  - q: "Can a GitOps pipeline be compromised like a push pipeline?"
    a: "The attack surface moves rather than disappears. A compromised pipeline can still change manifests in the GitOps repo, so branch protection, required reviewers and signed commits matter. What it can't do in a pull model is call the cluster API directly, because it holds no cluster credentials."
---

GitOps vs CI/CD is not a choice between two alternatives. GitOps changes how the deployment step of CI/CD works: instead of a pipeline pushing manifests into Kubernetes with cluster credentials, an agent inside the cluster pulls the desired state from a Git repository and keeps reconciling to it. Building and testing stay in your CI pipeline.

In short: CI/CD is the whole build-test-release process, and GitOps is one way to run its release step. Teams that treat GitOps as a replacement for Azure Pipelines or GitHub Actions end up without a build. Below, you'll find the push and pull models side by side, what changes on Azure Kubernetes Service (AKS), and a rule for when the switch is worth it.

## What is the difference between GitOps and CI/CD?

CI/CD is the practice of building, testing and releasing software automatically. GitOps is an operating model for the release part, in which Git is the single source of truth and an agent applies it to the target system. So the real comparison is not GitOps vs CI/CD, but push-based vs pull-based deployment.

Microsoft's AKS GitOps blueprint lists four principles that define GitOps:

- **Declarative:** the desired state is described, not scripted step by step.
- **Versioned and immutable:** the desired state is stored with a complete version history.
- **Pulled automatically:** software agents pull the desired state from the source.
- **Continuously reconciled:** agents observe the actual state and keep applying the desired state.

A classic pipeline meets the first two if your manifests live in Git. The last two are what make it GitOps. If you need a refresher on the CD side itself, see [continuous delivery vs continuous deployment](https://www.m365.fm/community/u/mirko-p/blog/continuous-delivery-vs-continuous-deployment/).

## GitOps vs CI/CD: how do push and pull deployments compare?

In a push deployment, the pipeline runs `kubectl` or Helm against the cluster. In a pull deployment, the pipeline only commits to Git and an operator such as [Flux](https://www.m365.fm/entity/flux-cd/) or [Argo CD](https://www.m365.fm/entity/argo-cd/) applies the change from inside the cluster.

| Aspect | Push-based CI/CD | Pull-based GitOps |
|---|---|---|
| Who applies changes | The pipeline agent | An operator running in the cluster |
| Cluster credentials | Stored in the pipeline | Stay in the cluster |
| Cluster API exposure | Must be reachable from build agents | Agent polls Git, no inbound access needed |
| Manual changes (drift) | Stay until the next deploy overwrites them | Detected and corrected on reconciliation |
| Rollback | Rerun an old release or manual commands | Revert the commit in Git |
| Audit trail | Pipeline logs | Git history and pull requests |
| Multi-cluster | One deploy job per cluster | Many clusters reconcile from the same repo |
| Fits best | Single apps, non-Kubernetes targets | Kubernetes, many clusters, regulated teams |

Microsoft describes the security effect directly: Flux is a poll-based process, so it can detect, pull and reconcile changes "without exposing cluster endpoints to your build agents." The same page notes that this follows least privilege because DevOps teams don't need write permissions to the Kubernetes API.

## Does GitOps replace your CI pipeline?

No. CI still does everything up to a deployable artifact: lint, unit tests, image build, vulnerability scan and push to a registry. The difference is the last step.

In Microsoft's reference workflow for Flux v2, the CD pipeline substitutes environment-specific values into templates and "a new pull request is raised against the GitOps repository with these values." Cluster administrators review and merge it. Flux in each cluster polls the GitOps repo at a user-defined interval and reconciles. A GitOps Connector component updates the Git commit status with the sync progress and notifies the CD pipeline when the deployment finishes, so it can run post-deployment tests such as integration testing.

Microsoft's tutorial suggests two separate repositories, one for application code and one for GitOps manifests, so you can tune permissions and visibility for each. Promotion from dev to staging to production becomes a series of pull requests, which fits well with [trunk-based development or GitHub flow](https://www.m365.fm/community/u/mirko-p/blog/git-branching-strategies-gitflow-vs-github-flow-vs-trunk-based/).

## Which GitOps tool fits AKS: Flux or Argo CD?

Both work. Flux is a cluster extension that integrates natively with AKS, while Argo CD suits teams that want a web dashboard and manual sync control.

Microsoft states that Flux and Argo CD are both graduated CNCF projects. On AKS, Flux runs as the `microsoft.flux` cluster extension, which installs the Source, Kustomize, Helm and Notification controllers and can sync from Git repositories, buckets or Azure Blob Storage. Argo CD runs as the `Microsoft.ArgoCD` extension. It is generally available for AKS and in preview for Azure Arc-enabled Kubernetes. Argo CD compares live and desired state and lets you sync automatically or manually.

Flux is free on AKS. On other Arc-connected distributions, the first six vCPUs per subscription are free and charges apply after that, according to Microsoft's Flux concepts page.

A practical starting point: use Flux if your team lives in the CLI and the Azure portal. Pick Argo CD if application teams want to see sync status and diffs without touching `kubectl`.

## How do you keep changes from bypassing GitOps?

Restrict direct cluster access and protect the GitOps branches. Otherwise, a quick `kubectl edit` creates drift that the operator silently reverts, and nobody understands why the fix vanished.

Microsoft's guidance for GitOps on AKS names these controls:

1. Use Azure RBAC or admission controllers so changes reach the cluster only through GitOps.
2. Protect branches that represent cluster state from direct pushes.
3. Require at least one reviewer per pull request.
4. Allow only new commits on top of existing history, and allow only signed commits.

For guardrails on what may be deployed at all, Azure Policy for Kubernetes extends Gatekeeper v3 as an admission controller webhook. With enforcement enabled, admission requests that violate a policy are denied, for example an image from a registry you haven't allowed. Existing non-compliant resources keep running. Gatekeeper blocks them only when they are recreated, for example after being rescheduled on a different node.

My recommendation: keep secrets out of Git entirely, even in private repos. Reference them from Azure Key Vault through the Azure Key Vault Provider for Secrets Store CSI Driver, which Microsoft's blueprint lists among the AKS add-ons that shared services can configure.

## When is push-based CI/CD still the better choice?

When the target isn't Kubernetes, or when you run a single small app on a single cluster, a push pipeline is simpler and perfectly adequate.

GitOps is worth it where continuous reconciliation pays off: many clusters, several environments, audits that ask who changed what, or teams that keep fighting configuration drift. For App Service, Functions or a single Container App, a well-guarded push pipeline with approvals and Key Vault-backed secrets is usually enough. You still get most of the audit benefit by storing infrastructure as code in Git and changing it only through pull requests.

My rule of thumb: if you can't say with confidence what is running in production right now without opening the cluster, move the deploy step to GitOps.

## Sources

- https://learn.microsoft.com/azure/architecture/example-scenario/gitops-aks/gitops-blueprint-aks
- https://learn.microsoft.com/en-us/azure/azure-arc/kubernetes/conceptual-gitops-ci-cd
- https://learn.microsoft.com/en-us/azure/azure-arc/kubernetes/tutorial-gitops-flux2-ci-cd
- https://learn.microsoft.com/en-us/azure/azure-arc/kubernetes/conceptual-gitops-flux2
- https://learn.microsoft.com/en-us/azure/azure-arc/kubernetes/tutorial-use-gitops-argocd
- https://learn.microsoft.com/en-us/azure/governance/policy/concepts/policy-for-kubernetes
- https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/scenarios/hybrid/arc-enabled-kubernetes/eslz-arc-kubernetes-cicd-gitops-disciplines
