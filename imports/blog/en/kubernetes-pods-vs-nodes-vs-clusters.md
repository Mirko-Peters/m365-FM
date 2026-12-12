---
title: "Kubernetes Pods vs Nodes vs Clusters: How They Differ in AKS"
summary: "Kubernetes pods vs nodes vs clusters: a pod runs your containers, a node is the VM that runs pods, and a cluster is all nodes plus the control plane."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [kubernetes, azure-kubernetes-service, container]
video: 8Bh1c76q2m4
video_title: "Kubernetes   Simply Explained"
video_date: 2026-10-20
keypoints:
  - "A pod is a group of one or more containers that share the same network and storage resources. It is the smallest unit Kubernetes schedules."
  - "A node is a machine that runs pods. In AKS every node is an Azure VM that runs the kubelet, kube-proxy or Cilium, and a container runtime."
  - "A cluster is the whole system: at least one node plus the control plane with kube-apiserver, etcd, kube-scheduler and the controller managers."
  - "In AKS, Azure manages the control plane in both AKS Automatic and AKS Standard. You decide on node pools and run your pods on them."
  - "The Horizontal Pod Autoscaler changes the number of pods. The Cluster Autoscaler changes the number of nodes when pods can't be scheduled."
  - "Pods are reached through a Kubernetes Service, which gives a group of pods a stable IP address or DNS name while the pods themselves come and go."
faq:
  - q: "Can one pod run on more than one node?"
    a: "No. The scheduler places each pod on exactly one node, and all containers in that pod run there together. If you need your app on several nodes, run several pods of it, and Kubernetes can spread them across nodes."
  - q: "How many pods can run on one AKS node?"
    a: "That depends on the VM size, the resources each pod requests and the network model. AKS also reserves CPU and memory on every node for system components, so not all of the VM's capacity is available to your pods. With Azure CNI Overlay, Microsoft documents up to 250 pods per node."
  - q: "Do I pay for pods or for nodes in AKS?"
    a: "You pay for the resources you consume, and in practice that is mainly the node VMs plus storage and networking. Pods have no separate price. The Free tier gives free cluster management, while Standard and Premium add features such as an uptime SLA for the API server."
  - q: "Should I run more than one cluster?"
    a: "Often yes, for example separate clusters for production and test, or one per region. Inside a single cluster, namespaces divide resources and access, which is enough for many teams. My rule of thumb: separate clusters for different environments, namespaces for different teams or apps within one environment."
  - q: "Where do the node VMs of an AKS cluster live?"
    a: "AKS creates a second resource group, called the node resource group, for the cluster's infrastructure. It contains the infrastructure resources of the cluster, including the VMs, Virtual Machine Scale Sets and storage. My recommendation: manage nodes through AKS and node pool operations rather than editing those resources by hand."
---

Kubernetes pods vs nodes vs clusters is a question of layers. A pod is the smallest unit and holds one or more containers that run your app. A node is a physical or virtual machine that runs pods. A cluster is the full system: all nodes plus the control plane that decides which pod runs on which node. In short, a cluster contains nodes, and nodes run pods.

The three terms get mixed up because each one wraps the next. Once the layers are clear, questions about scaling, failure and cost get easier. The examples below use [Azure Kubernetes Service (AKS)](https://www.m365.fm/entity/azure-kubernetes-service/), where Microsoft documents each layer.

## What is the difference between a pod, a node and a cluster?

A pod runs your containers, a node provides the compute for pods, and a cluster manages all nodes as one system.

| | Pod | Node | Cluster |
|---|---|---|---|
| What it is | Group of one or more containers | Machine that runs pods (in AKS: an Azure VM) | All nodes plus the control plane |
| Contains | Containers that share network and storage | Pods, kubelet, kube-proxy or Cilium, container runtime | Node pools, namespaces, all workloads |
| Lifetime | Short; replaced, not repaired | Longer; added and removed with the node pool | Long; the environment your workloads live in |
| Who scales it | Horizontal Pod Autoscaler | Cluster Autoscaler | You (more clusters, regions) |
| Failure impact | One instance of your app | All pods on that machine | Every workload in the cluster |
| What you pay for in AKS | Nothing directly | The VM and its disks | Cluster management tier (Free, Standard, Premium) |

A simple way to remember it: pods are your app, nodes are rented capacity, and the cluster is the boundary for operations and security.

## What is a Kubernetes pod?

A pod is a group of one or more containers that share the same network and storage resources, plus a specification for how to run them. Microsoft notes that pods typically map 1:1 to a container, but you can run several containers in one pod.

Containers in the same pod share an IP address, so they can talk to each other over localhost. Unrelated services belong in separate pods.

Pods are temporary by design. When a pod fails or its node goes away, Kubernetes doesn't repair it; it creates a new pod, often on a different node and with a new IP address. That is the reason you rarely address pods directly.

### How do you reach pods if they keep changing?

You use a Kubernetes Service. Microsoft defines Services as a way to "logically group pods and provide network connectivity" through a specific IP address or DNS name on a designated port. AKS supports four types:

- **ClusterIP:** an internal IP address for use within the cluster.
- **NodePort:** a port mapping on the node, reachable with the node IP and port.
- **LoadBalancer:** creates an Azure load balancer with an external IP and puts the pods in its backend pool.
- **ExternalName:** creates a specific DNS entry.

## What is a Kubernetes node?

A node is a machine that runs pods. In AKS, each cluster has at least one node, and each node is an Azure VM that runs three Kubernetes node components:

- **kubelet** ensures that containers are running in a pod.
- **kube-proxy** maintains network rules on the node. Clusters that use Azure CNI powered by Cilium use Cilium instead.
- **Container runtime** manages the execution and lifecycle of containers. Linux node pools use containerd.

AKS groups nodes with the same configuration into node pools, which use Virtual Machine Scale Sets by default. A **system node pool** hosts critical system pods such as CoreDNS and konnectivity. A **user node pool** hosts your application pods. AKS Standard uses Ubuntu as the default Linux node OS, while AKS Automatic preconfigures Azure Linux for its managed system node pool. Windows Server 2022 and 2025 are available for Windows node pools.

AKS reserves CPU and memory on every node for system components, so size nodes with that reservation in mind and don't plan to fill a VM to 100% with your own pods.

## What is a Kubernetes cluster?

A cluster is the collection of all nodes, managed as one system by the control plane. The control plane makes every placement and recovery decision. In AKS it consists of:

- **kube-apiserver**, which exposes the Kubernetes API for requests from inside and outside the cluster.
- **etcd**, a highly available key-value store that holds the cluster's state and configuration.
- **kube-scheduler**, which watches for new pods with no assigned node and selects a node for them.
- **kube-controller-manager**, which runs controller processes, such as noticing and responding when nodes go down.
- **cloud-controller-manager**, which runs controllers specific to the cloud provider, in AKS for Azure.

In AKS, Azure manages the control plane in both AKS Automatic and AKS Standard. Your work is in the layers below: node pools, namespaces and workloads. Namespaces divide one cluster into logical areas for resources and access. Microsoft doesn't recommend deploying your own apps to the `kube-system` namespace.

## How do pods and nodes scale differently?

Pods scale with the Horizontal Pod Autoscaler; nodes scale with the Cluster Autoscaler. They work in sequence, not as alternatives.

The Horizontal Pod Autoscaler adds or removes pods based on CPU or memory, application metrics such as requests per second, or external queue and backlog metrics. When new pods don't fit on the existing nodes, they stay in the Pending state. The Cluster Autoscaler detects pods that can't be scheduled because of node pool resource constraints and adds nodes. When nodes are underused and their pods can run elsewhere, it removes them.

One practical consequence: a new pod that fits on an existing node can start right away, but Microsoft notes that provisioning VM-based nodes can take several minutes. For workloads with sharp traffic peaks, keep some spare node capacity, or a burst of new pods will wait in Pending.

## What happens when a pod, a node or a cluster fails?

The failure scope grows with each layer. A failed pod is replaced by a new pod. A failed node takes all its pods with it. Pods managed by a controller, such as a Deployment, are recreated on healthy nodes if capacity is available. A cluster-level failure, such as an unreachable API server, stops all changes until it is back. The Free tier has no financially backed uptime SLA, while the Standard tier guarantees 99.95% API server availability with availability zones and 99.9% without.

My rule of thumb: run at least two pods of every important app, spread node pools across [availability zones](https://www.m365.fm/community/u/mirko-p/blog/azure-availability-zones-explained-zonal-vs-zone-redundant/), and use the Standard tier for production. Free is for learning, testing and clusters with fewer than 10 nodes, which is also what Microsoft recommends.

## Sources

- [Core concepts for Azure Kubernetes Service (AKS)](https://learn.microsoft.com/en-us/azure/aks/core-aks-concepts)
- [Kubernetes core concepts for AKS: clusters and workloads](https://learn.microsoft.com/en-us/azure/aks/concepts-clusters-workloads)
- [Kubernetes Services in AKS](https://learn.microsoft.com/en-us/azure/aks/concepts-network-services)
- [Scaling options for applications in AKS](https://learn.microsoft.com/en-us/azure/aks/concepts-scale)
- [Free, Standard and Premium pricing tiers for AKS cluster management](https://learn.microsoft.com/en-us/azure/aks/free-standard-pricing-tiers)
- [Azure CNI networking overview for AKS](https://learn.microsoft.com/en-us/azure/aks/concepts-network-cni-overview)
