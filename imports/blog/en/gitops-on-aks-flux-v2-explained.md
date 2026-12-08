---
title: "GitOps on AKS: How Flux v2 Works and When to Pick Argo CD"
summary: "GitOps on AKS uses the microsoft.flux cluster extension: Flux v2 pulls manifests from Git, re-applies them every 10 minutes by default to correct drift."
status: approved
publish: true
author: mirko-p
date: 2026-12-09
render: v2
topics: [gitops, flux-cd, azure-kubernetes-service, azure-arc, kubernetes, azure-policy]
video: c_sLtrMOJZk
video_title: "GitOps Explained: The Secret to Managing Kubernetes on Azure"
video_date: 2026-10-21
keypoints:
  - "GitOps on AKS is enabled through the microsoft.flux cluster extension, which installs Flux v2 in the flux-system namespace with cluster-wide scope."
  - "A fluxConfigurations resource maps one Git repository or bucket source to one or more Kustomizations that Flux applies to the cluster."
  - "Source and Kustomization sync intervals default to 10 minutes, and prune defaults to false, so deleted manifests stay in the cluster unless you set prune=true."
  - "Microsoft supports the latest microsoft.flux extension version and the two previous versions (N-2)."
  - "The Flux extension doesn't work with SPN-based AKS clusters. The cluster must use a managed identity."
  - "Microsoft also offers an Argo CD extension, generally available for AKS and in preview for Azure Arc-enabled Kubernetes."
faq:
  - q: "Does the Flux extension work on AKS clusters that use a service principal?"
    a: "No. Microsoft states that the microsoft.flux extension doesn't work with SPN-based AKS clusters, so the cluster must be created with a managed identity. Check this before you plan a rollout across older clusters."
  - q: "Can Flux on AKS authenticate to Azure without stored secrets?"
    a: "Yes. Workload identity is supported on AKS starting with microsoft.flux version 1.8.0 and on Azure Arc-enabled clusters from version 1.15.1. You enable it with workloadIdentity settings on the extension and set the provider to azure on the resources that should use it."
  - q: "What happens if I delete the Flux extension before the configurations?"
    a: "Microsoft warns that this can leave the cluster in an unstable condition. Delete every Flux configuration first with az k8s-configuration flux delete, then remove the extension with az k8s-extension delete."
  - q: "Why does my Flux connection to Azure Repos over SSH fail?"
    a: "Azure DevOps has deprecated SSH-RSA for SSH connections. Use RSA-SHA2-256 or RSA-SHA2-512 keys and update the source controller's host key algorithms on the extension, as shown in the Flux v2 tutorial on Microsoft Learn."
  - q: "Can I roll out the same GitOps configuration to many clusters at once?"
    a: "Yes. Microsoft documents enforcing Flux configurations at scale across subscriptions or resource groups with Azure Policy. Azure Arc-enabled Kubernetes lets you apply the same model to clusters outside Azure."
---

GitOps on AKS means Git holds the desired state of your cluster, and Flux v2 running inside the cluster pulls that state and applies it. Microsoft delivers Flux as the `microsoft.flux` cluster extension for Azure Kubernetes Service and Azure Arc-enabled Kubernetes. Flux reconciles on a schedule, 10 minutes by default, and re-applies the state from Git, which overwrites most manual changes to the objects it manages.

The model is simple. The Azure implementation adds defaults and limits that decide whether a first setup works: what the extension installs, how a Flux configuration is built, which settings to override, and where Argo CD fits as the second GitOps extension Microsoft offers.

## What is GitOps on AKS?

GitOps on AKS is an operating model in which a Git repository is the single source of truth for cluster configuration, and an agent in the cluster keeps the cluster matched to it. Changes reach production as commits and pull requests, not as `kubectl` commands.

Three terms matter:

- **Desired state:** the declarative YAML (manifests, Kustomize overlays, Helm releases) stored in Git.
- **Reconciliation:** the loop in which the agent compares Git with the cluster and applies the difference.
- **Configuration drift:** any change made directly in the cluster that Git doesn't know about. Each Kustomization reconciliation re-applies the Git state, which overwrites changes to the fields defined there. Drift detection for Helm releases is off by default.

GitOps replaces the deployment half of CI/CD, not the build half. Your pipeline still builds, tests and pushes images to a registry. It then commits a new image tag to the GitOps repository and stops. If you want the bigger picture of where that split sits, see the [GitOps entity page](https://www.m365.fm/entity/gitops/).

## How does the microsoft.flux extension work?

The `microsoft.flux` extension installs Flux v2 into the `flux-system` namespace with cluster-wide scope. It can't be installed at namespace scope. It's installed automatically when you create the first Flux configuration, or manually with `az k8s-extension create --extension-type microsoft.flux`.

By default the extension installs the Flux source, Kustomize, Helm and Notification controllers, plus Microsoft's `fluxconfig-agent` and `fluxconfig-controller`. The image-automation and image-reflector controllers are optional. Since extension version 1.25.0, the Helm controller uses Helm v4, which switches to server-side apply and kstatus-based health checks. Microsoft documents `helm-controller.useHelm3Defaults=true` only as a temporary fallback.

You don't create Flux custom resources by hand. You create a `Microsoft.KubernetesConfiguration/fluxConfigurations` resource in Azure, and it maps to one `GitRepository` or `Bucket` source and one or more `Kustomization` objects in the cluster. Allowed source kinds are `git`, `bucket`, `azblob` and `oci`.

In short, a change travels like this:

1. You merge a commit into the branch the Flux configuration watches.
2. At the next source sync interval, Flux fetches the new commit.
3. The Kustomization then applies the configured path to the cluster.
4. On every later Kustomization interval, Flux re-applies the same state, which typically overwrites manual `kubectl` changes to the fields defined in Git.

| Setting | Default | What it means in practice |
|---|---|---|
| `--sync-interval` (source) | 10m | How often Flux checks the repository for new commits |
| `--timeout` (source) | 10m | How long a source reconciliation may run before it fails |
| Kustomization `sync_interval` | 10m | How often Flux re-applies the path, which also corrects drift |
| Kustomization `prune` | false | Objects removed from Git stay in the cluster unless set to true |
| `--branch` | master | Many repositories use `main`, so set it explicitly |
| `--scope` | cluster | Full access; `namespace` restricts the operators to one namespace |
| Multi-tenancy | enforced | Flux impersonates the `flux-applier` service account; check manifests for cross-namespace `sourceRef` |

My rule of thumb: always set `--branch` and `prune=true` explicitly. The `master` default and a non-pruning Kustomization are the two settings that most often make a first setup look broken.

## How do you set up GitOps with Flux on an AKS cluster?

Register the `Microsoft.Kubernetes`, `Microsoft.ContainerService` and `Microsoft.KubernetesConfiguration` resource providers, add the `k8s-configuration` and `k8s-extension` Azure CLI extensions, and create a Flux configuration that points at your repository.

The Microsoft Learn tutorial uses this example for an Arc cluster and notes that it also works with AKS when you set the cluster type to `managedClusters`:

```
az k8s-configuration flux create -g my-rg -c my-aks -t managedClusters \
  -n cluster-config --namespace cluster-config --scope cluster \
  -u https://github.com/<org>/<repo> --branch main \
  --kustomization name=infra path=./infrastructure prune=true \
  --kustomization name=apps path=./apps/staging prune=true dependsOn=\["infra"\]
```

The `dependsOn` setting makes Flux apply the app layer only after the infrastructure layer has reconciled. The brackets are escaped as in the tutorial; the parameter reference spells the same setting `depends_on`. Check the result with `az k8s-configuration flux show`. The first state can be `Pending` or `Non-compliant`, and Microsoft says to query again after about a minute. In the cluster, `kubectl get kustomizations -A` should show `READY` as `True` with the applied commit.

Before you start, check two prerequisites. The AKS cluster must use a managed identity, because the extension doesn't work with SPN-based clusters. The agents need outbound access to your Git host on port 22 or 443, and to `management.azure.com`, `login.microsoftonline.com`, `mcr.microsoft.com` and the regional `dp.kubernetesconfiguration.azure.com` endpoint. Also note that GitOps is supported only in a subset of the regions AKS supports.

For private repositories you can use SSH keys, HTTPS with a token, or a local Kubernetes secret. On AKS, workload identity is supported from extension version 1.8.0, which avoids long-lived credentials. If that concept is new, read [what Microsoft Entra workload identities are](https://www.m365.fm/community/u/mirko-p/blog/what-are-microsoft-entra-workload-identities/).

## Flux or Argo CD on AKS: which should you use?

Use Flux when you want a Git-native, CLI-driven setup managed through Azure resources and Azure Policy. Use Argo CD when your team wants the Argo CD web UI. Microsoft offers both as cluster extensions.

| Criterion | Flux v2 (`microsoft.flux`) | Argo CD (`Microsoft.ArgoCD`) |
|---|---|---|
| Status on AKS | Supported, latest version plus N-2 | Generally available |
| Status on Azure Arc-enabled Kubernetes | Supported | Preview |
| Managed through | Azure CLI, portal, ARM templates or REST API | Argo CD UI; optional Microsoft Entra ID SSO on AKS clusters only |
| Configured through | `fluxConfigurations` resources | Extension configuration API (direct ConfigMap edits aren't supported) |
| AKS cluster requirement | Managed identity, not SPN | Managed identity, not SPN; default HA mode needs four nodes |

My recommendation: start with Flux unless people outside the platform team must watch deployments in a browser. It has no four-node default like Argo CD's HA mode, fits Azure Policy rollouts, and is supported on both AKS and Arc without a preview label.

## How does GitOps scale to many clusters with Azure Arc?

Azure Arc-enabled Kubernetes connects clusters running on-premises, in other clouds or at the edge to Azure, and the same `microsoft.flux` extension runs on them. Microsoft documents enforcing Flux configurations across subscriptions or resource groups with Azure Policy, so a new cluster can receive its baseline automatically.

A pattern that works: one repository with a shared `infrastructure` folder and one folder per environment, one Flux configuration per cluster, and Azure Policy to make sure no cluster runs without it. For the pipeline side, the approach in [CI/CD for Foundry agents with Azure DevOps](https://www.m365.fm/community/u/mirko-p/blog/ci-cd-for-microsoft-foundry-agents-with-azure-devops/) shows how to gate changes with pull requests before anything reaches the main branch. More on the platform itself is on the [Azure Arc entity page](https://www.m365.fm/entity/azure-arc/).

Two operational rules from the documentation: delete every Flux configuration before you delete the extension, or the cluster can end up in an unstable state. And keep the extension current, because only the latest version and the two before it are supported.

## Sources

- [GitOps Flux v2 concepts (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-arc/kubernetes/conceptual-gitops-flux2)
- [Tutorial: Deploy applications using GitOps with Flux v2 (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-arc/kubernetes/tutorial-use-gitops-flux2)
- [GitOps (Flux v2) supported parameters (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-arc/kubernetes/gitops-flux2-parameters)
- [Tutorial: Deploy applications using GitOps with Argo CD (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/azure-arc/kubernetes/tutorial-use-gitops-argocd)
