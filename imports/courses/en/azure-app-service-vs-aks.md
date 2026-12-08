# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure App Service vs AKS vs Virtual Desktop: What to Use (56 characters) |
| Meta description | App Service, AKS or Azure Virtual Desktop? Compare what each hosts, tiers, SLAs, costs and admin effort, with a decision table and worked example. (146 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-app-service-vs-aks/` |
| Main keyword | Azure App Service vs AKS |
| Search intent | Commercial investigation with an admin follow-up: "Should this workload run on App Service or AKS, where does Azure Virtual Desktop fit, and what does each cost to run?" Audience: Azure administrators and platform owners who must host web apps, containers and Windows desktops |
| Secondary keywords | App Service plan pricing tiers, AKS pricing tiers, AKS Automatic, AKS Free vs Standard, Azure Container Apps vs AKS, Azure Virtual Desktop host pool, AVD licensing, FSLogix, choose an Azure compute service |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,574 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Azure App Service vs AKS vs Azure Virtual Desktop when to use". Page one: Microsoft's Architecture Center ("Choose an Azure compute service", "Compute comparison", "Choose an Azure container service", "General architectural considerations for choosing an Azure container service"), the Cloud Adoption Framework page on application platforms, .NET hosting recommendations, a Tech Community thread "AKS vs Azure Web App: when to choose which", a dev.to post and several exam prep pages.

| Page | Strengths | Gaps |
|---|---|---|
| Architecture Center compute decision tree (February 19, 2026) | Official flowchart, team skills table, IaaS/PaaS/FaaS terms | No tier limits, no costs, Azure Virtual Desktop only as a "specialty workload" link |
| Architecture Center container service guides | Deep on App Service, Container Apps, AKS for containers | Developer and architect view, little on day-two admin effort |
| Tech Community thread, dev.to post | Practitioner opinions | No current limits (AKS Automatic, Premium tier, App Service PremiumV4) |
| Exam prep pages | Short lists | Memorization level, often outdated |

**Gaps this article fills:** It puts the three platforms of this course unit in one place and separates two questions that most pages mix: "how do I host an application?" (App Service, AKS, Container Apps) and "how do I give people a Windows desktop?" (Azure Virtual Desktop). It adds the tier limits and SLAs that drive cost, the AKS tier change to AKS Automatic as the recommended default, the Azure Virtual Desktop building blocks and licensing, a worked example and the statements in the unit videos that are outdated as of December 2026.

---

# Azure App Service vs AKS vs Azure Virtual Desktop: Choosing the Right Platform

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Use Azure App Service when you host a web app or API and want Azure to run the servers: you pick an App Service plan and deploy code or a container [2][3]. Use Azure Kubernetes Service (AKS) when you run many containers, need the Kubernetes API or already have Kubernetes skills; Microsoft now recommends AKS Automatic for most new clusters [5][6]. Azure Virtual Desktop is not an app hosting choice at all: it streams Windows desktops and apps to people, with host pools of session hosts you manage [9]. If you want containers without Kubernetes, look at Azure Container Apps [1].

> **Key takeaways**
> - App Service and AKS answer "where does my application run?" Azure Virtual Desktop answers "where does my user's Windows session run?" [1][9].
> - In App Service you pay per VM instance in the plan, not per app. All apps in a plan share its instances and scale together [3].
> - Autoscale and deployment slots start at the Standard tier; Always On starts at Basic; Free and Shared cannot scale out [4].
> - The AKS control plane is free. The Standard and Premium tiers add a financially backed uptime SLA of 99.95 percent with availability zones, and Premium adds 24-month long-term support [6].
> - "For most new workloads, we recommend using AKS Automatic", which comes preconfigured with the Standard tier [5][6].
> - Azure Virtual Desktop has no separate platform fee for licensed internal users: Microsoft 365 E3, E5, A3, A5, F3 and Business Premium include access rights. You pay for VMs, storage and other Azure resources [10].

> **About this unit:** This is unit 16 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit helps you pick the right hosting for web apps, containers and desktops. The previous unit compared [Azure Files and Azure NetApp Files](https://www.m365.fm/learn/course/azure-administration-professional/azure-files-vs-netapp-files/); the next covers [availability zones and Site Recovery](https://www.m365.fm/learn/course/azure-administration-professional/azure-availability-zones-site-recovery/).

## Three platforms, two different questions

Microsoft's compute decision tree sorts services by hosting model [1]:

- **IaaS:** virtual machines. You manage the VMs.
- **PaaS:** "App Service and Container Apps are PaaS services." You deploy without managing VMs.
- **FaaS:** "Azure Functions is a FaaS service."

AKS sits between IaaS and PaaS. Azure runs the Kubernetes control plane; your applications run on worker nodes, which are Azure VMs. The decision tree describes AKS as "a managed Kubernetes service for running containerized applications" that "provides direct access to the Kubernetes API and control plane" [1].

Azure Virtual Desktop does not appear in that list of compute services. The decision tree only links to it under "virtual desktop hosting" as a specialty workload [1]. That matches reality. Azure Virtual Desktop is "a desktop and app virtualization service that runs on Azure" [9]. Its users are employees who need Windows, not browsers that call an API.

So ask two questions:

1. **Is the workload an application that users reach over HTTP or an API?** Then choose between App Service, Container Apps and AKS.
2. **Do people need a Windows desktop or Windows apps that cannot run in a browser?** Then look at Azure Virtual Desktop (or Windows 365, which is outside this unit).

The three videos in this unit follow this split. "Don't Waste Money! Azure App Service Pricing & Plans Explained" covers the plan and tier model. "Azure Kubernetes Service (AKS) Explained for Beginners" covers control plane, nodes, networking, security and cost. "Azure Virtual Desktop (AVD) Explained for Beginners" covers host pools, application groups, workspaces, Entra sign-in and FSLogix.

## App Service vs AKS vs Azure Virtual Desktop: decision guide

| Requirement | App Service | Container Apps | AKS | Azure Virtual Desktop |
|---|---|---|---|---|
| Web app or API from code (.NET, Java, Node.js, Python, PHP) | Best fit [2] | Possible (as container) | Possible | Not the purpose |
| Single containerized web app | Good (custom container) [2] | Good | Overkill | Not the purpose |
| Many microservices, event-driven scaling, no Kubernetes skills | Limited | Best fit [1] | Possible | Not the purpose |
| Need the Kubernetes API, operators, Helm, custom controllers | No | No: "doesn't provide direct access to the underlying Kubernetes APIs" [1] | Best fit [1] | Not the purpose |
| Windows desktop or legacy Windows client apps for users | No | No | No | Best fit [9] |
| Team profile | "Application developers focused on code" [1] | "Teams that want modern patterns without Kubernetes complexity" [1] | "DevOps teams that have Kubernetes expertise" [1] | Desktop and endpoint admins |
| Who patches the servers | Microsoft | Microsoft | You for node images (automated in AKS Automatic) [5] | You for session host images [9] |

Rules of thumb that follow from the table:

- **Default to App Service** for a web app or API that your developers own. It has the shortest path to production and the least platform work.
- **Choose AKS only for a reason** you can name: Kubernetes API access, a portfolio of containerized services, portability or an existing Kubernetes team. Every cluster adds upgrade, networking and security work.
- **Consider Container Apps** if the only reason for AKS is "we have containers".
- **Use Azure Virtual Desktop** for people, not for applications that could be web apps.

## Azure App Service in practice

### What App Service is

App Service "lets you run web applications, mobile back ends, and RESTful APIs without worrying about managing the underlying infrastructure" [2]. It supports .NET, Java (Java SE, Tomcat, JBoss), Node.js, Python and PHP on Windows and Linux, or a custom container [2]. Built-in features include deployment slots, CI/CD from GitHub Actions or Azure Pipelines, custom domains with free managed certificates, VNet integration and authentication [2].

### The App Service plan is the unit of cost

"An app service always runs in an App Service plan" [3]. The plan defines operating system, region, the number of VM instances, the instance size and the pricing tier [3]. This has three practical effects [3]:

- All apps in a plan run on all instances of the plan, including deployment slots, WebJobs, backups and diagnostic logs.
- "All apps in an App Service plan scale together." Scaling the plan scales every app in it. Per-app scaling can limit an app to a subset of instances, but billing stays at the plan level.
- In dedicated tiers "each VM instance is charged", not each app.

Microsoft's guidance for density: B1, S1 and P1v2 plans fit about 8 apps; B2, S2 and P2v2 about 16; B3, S3 and P3v2 about 32; P0v3 and P0v4 about 8 [3]. Move an app to its own plan when it is resource intensive or needs to scale independently [3].

### Pricing tiers and limits (as of December 2026)

App Service tiers fall into three groups [3]:

| Group | Tiers | What it means |
|---|---|---|
| Shared compute | Free, Shared | Apps run on VMs shared with other customers and get CPU quotas |
| Dedicated compute | Basic, Standard, Premium, PremiumV2, PremiumV3, PremiumV4 | Dedicated VMs; only apps in the same plan share them |
| Isolated | IsolatedV2 | Dedicated VMs in dedicated virtual networks through an App Service Environment |

The limits that decide most tier choices come from the App Service limits table [4]:

| Limit | Free | Shared | Basic | Standard | Premium | Isolated |
|---|---|---|---|---|---|---|
| Apps per plan | 10 | 100 | Unlimited | Unlimited | Unlimited | Unlimited |
| Maximum instances | 1 shared | 1 shared | 3 | 10 | 20 (v1); 30 (v2 to v4) | 100 |
| CPU time per day | 60 minutes | 240 minutes | Unlimited | Unlimited | Unlimited | Unlimited |
| Storage per plan | 1 GB | 1 GB | 10 GB | 50 GB | 250 GB | 1 TB |
| Custom domains per app | 0 | 500 | 500 | 500 | 500 | 500 |
| TLS for custom domains | No | No | SNI | SNI plus 1 IP-based | SNI plus 1 IP-based | SNI plus 1 IP-based |
| Always On | No | No | Yes | Yes | Yes | Yes |
| Autoscale | No | No | No | Yes | Yes | Yes |
| Staging slots per app | 0 | 0 | 0 | 5 | 20 | 20 |

Read the table as a set of gates:

- **Free and Shared are for testing.** They cannot scale out, and Free has no custom domain [4]. Shared allows custom domains but not TLS on them [4].
- **Basic** is the first tier with dedicated VMs, Always On and TLS for your own domain [4].
- **Standard** adds autoscale and five staging slots [4]. Most production web apps start here.
- **Premium (v3, v4)** adds more instances, 20 slots and larger, memory-optimized sizes; Microsoft mentions savings of "up to 55%" with savings plans and reservations for predictable workloads [2].
- **IsolatedV2** is for network isolation through an App Service Environment [3].

You can change the tier of a plan at any time. Microsoft's own example is to start in Free and scale up "when you add your custom DNS name" [3].

### What else costs money

Except for Free, the plan charges for compute. Most features are included: custom domains, TLS/SSL certificates, deployment slots and backups [3]. Extra charges apply for App Service domains and App Service certificates bought in Azure, and for IP-based TLS connections, although "some Standard or higher tiers give you one IP-based TLS connection for free" [3]. Integrated services such as Traffic Manager bill separately [3].

### Managed Instance for legacy Windows apps

Microsoft documents a Managed Instance option on App Service for "legacy or infrastructure-bound web apps requiring Component Object Model (COM), registry access, Windows/Microsoft Installers (MSI), drive mapping, or stricter network boundaries" [2]. It supports Windows workloads only, not Linux or containers, and only PV4 and PMV4 sizes [2]. Before you move an old IIS app to a VM or to Azure Virtual Desktop as a RemoteApp, check whether Managed Instance fits and whether it is available in your region.

## Azure Kubernetes Service in practice

### What Azure manages and what you manage

"When you create an AKS cluster, Azure automatically creates and configures a control plane for you at no cost" [5]. The platform handles health monitoring and maintenance of the control plane, and "you only pay for the AKS nodes that run your applications" [5]. Nodes are Azure VMs in node pools.

AKS now comes in two experiences [5]:

| Experience | Microsoft's description | When to use |
|---|---|---|
| AKS Automatic | "A fully managed experience with production-ready defaults. Azure handles node management, scaling, security, monitoring, and upgrades automatically." | "Recommended for most teams and workloads" |
| AKS Standard | "Full control over cluster configuration and node pool management." You create and manage node pools manually. | "When you have specific infrastructure requirements or existing automation" |

The AKS video in this unit was recorded around the classic experience with manual node pools. The concepts still apply, but for a new cluster, start by checking whether AKS Automatic meets your needs.

### AKS pricing tiers and SLA

The control plane comes in three tiers [6]:

| Tier | For | Scale | SLA |
|---|---|---|---|
| Free | Development, test, learning, non-production; recommended for fewer than 10 nodes | Up to 1,000 nodes | None, best effort |
| Standard | Production workloads needing an uptime SLA; default for AKS Automatic | Up to 5,000 nodes | 99.95% API server availability with availability zones, 99.9% without |
| Premium | Production plus 24-month long-term support for Kubernetes versions | Up to 5,000 nodes | As Standard |

Three details matter for administrators [6]:

- When you deploy in a region with availability zones, "the AKS control plane is automatically distributed across multiple zones by default, regardless of whether the node pools are configured to use availability zones." Your nodes are a separate decision.
- Premium and long-term support go together: you set `--tier premium` and `--k8s-support-plan AKSLongTermSupport` when you create the cluster.
- AKS Automatic clusters add a pod readiness SLA: "99.9% of qualifying pod readiness operations complete within five minutes."

**Prices.** The AKS video quotes about 72 US dollars per month per cluster for Standard and about 432 dollars for Premium. The Azure Retail Prices API confirms this for East US, as of December 2026: $0.10 per cluster hour for the Standard uptime SLA and $0.60 for long-term support, the Premium feature, so 72 and 432 dollars for 720 hours [14]. AKS Automatic instead bills a hosted control plane at $0.16 per hour plus small compute meters by VM family [14]. Prices vary by region; check the calculator [8]. The bigger cost is almost always the nodes: they are billed as normal VMs, plus disks, load balancers, public IPs and Log Analytics.

### Networking: plan IP addresses first

The AKS video spends time on subnet sizing, and rightly so: running out of IP addresses is a classic AKS outage. AKS supports two network models [7]:

- **Overlay:** "Pods are given an IP address from a private, logically separate CIDR from the Azure virtual network subnet where AKS nodes are deployed." Microsoft says this "enables simpler, improved scalability when compared to the flat network model."
- **Flat:** pods get IP addresses "from a subnet in the same Azure virtual network as the AKS nodes" (Azure CNI Pod Subnet or Node Subnet).

With the flat model, every pod consumes a VNet address, so a small subnet fills fast. With overlay, only nodes consume VNet addresses. The video's advice to size subnets for growth, not for today's node count, still holds, but its examples assume the flat model. For new clusters, start with Azure CNI Overlay unless pods must be directly reachable from other networks [7]. VNet design itself is covered in [unit 12 on Azure virtual networks](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-network-vnet/), and ingress options in [unit 13 on Load Balancer and Application Gateway](https://www.m365.fm/learn/course/azure-administration-professional/azure-load-balancer-vs-application-gateway/).

### When AKS is the right answer

Microsoft lists typical AKS scenarios: lift and shift of applications into containers, microservices with "horizontal scaling, self-healing, load balancing, and secret management", secure DevOps, bursting to Azure Container Instances with virtual nodes, machine learning training, data streaming and Windows Server containers [5]. If none of these describe your workload, App Service or Container Apps is usually simpler.

## Azure Virtual Desktop in practice

### What it is

Azure Virtual Desktop delivers "a full Windows experience with Windows 11 or Windows 10", as full desktops or as individual apps through RemoteApp [9]. Two properties set it apart from classic Remote Desktop Services [9]:

- **Multi-session Windows client.** "Windows 11 and Windows 10 Enterprise multi-session capability, exclusive to Azure Virtual Desktop", lets several users share one VM, which reduces VM count.
- **No gateway or broker servers to run.** You "only manage the image and virtual machines you use for the sessions in your Azure subscription, not the infrastructure."

### The building blocks

| Component | What it does |
|---|---|
| Host pool | A group of session host VMs with the same configuration. Pooled (many users per host) or personal (one user per host) |
| Session host | A VM that runs Windows and accepts user sessions |
| Application group | Publishes a full desktop or RemoteApp applications to assigned users or groups |
| Workspace | Groups application groups so users see them in the client |
| FSLogix profile container | Stores the user profile on a file share so it follows the user to any pooled host |

You create and configure "host pools, application groups, workspaces, assign users, and publish resources" with the portal, Azure CLI, PowerShell or REST [9]. One host pool can publish a desktop and individual apps, and you can "assign users to multiple application groups to reduce the number of images" [9].

### Load balancing and autoscale

In pooled host pools, Azure Virtual Desktop distributes sessions with one of two algorithms [11]:

- **Breadth-first** "aims to evenly distribute new user sessions across the session hosts in a host pool."
- **Depth-first** "keeps starting new user sessions on one session host until the maximum session limit is reached." You must set a maximum session limit for depth-first.

Load balancing "doesn't apply to personal host pools because users always have a 1:1 mapping to a session host" [11].

Autoscale "lets you scale your session host virtual machines in a host pool up or down according to schedule to optimize deployment costs" [12]. A scaling plan has four phases (ramp-up, peak, ramp-down and off-peak), a capacity threshold and a minimum percentage of hosts to keep on [12]. Two methods exist: **power management**, for pooled and personal pools, and **dynamic**, only for pooled pools with session host configuration [12]. Before your first scaling plan, assign the **Desktop Virtualization Power On Off Contributor** role to the host pool's managed identity or the Azure Virtual Desktop service principal at subscription scope; "if you assign this role at any level lower than your subscription ... it prevents autoscale from working properly" [12].

The AVD video says autoscale can cut compute hours by 40 to 60 percent. That depends entirely on your working hours and minimum host settings; Microsoft does not publish a general figure on the autoscale page.

### Profiles and storage

Pooled desktops need roaming profiles, usually FSLogix profile containers. Microsoft's default is Azure Files, with Azure NetApp Files for very large, IOPS-heavy deployments [13]. Storage choice and sizing are covered in [unit 15 on Azure Files and Azure NetApp Files](https://www.m365.fm/learn/course/azure-administration-professional/azure-files-vs-netapp-files/).

### Licensing (as of December 2026)

For internal users, access to Windows 11 and Windows 10 Enterprise (including multi-session) is included in "Microsoft 365 E3, E5, A3, A5, F3, Business Premium, Student Use Benefit", Windows Enterprise E3 and E5, Windows Education A3 and A5 and Windows VDA per user [10]. Windows Server session hosts need RDS Client Access Licenses with Software Assurance or RDS User Subscription Licenses [10]. For external commercial users (for example customers of a software vendor) you must enroll in **per-user access pricing**, billed through your Azure subscription "on top of your charges for virtual machines, storage, and other Azure services" [10]. Per-user access pricing is not available for Windows Server [10].

## What you pay for: a cost comparison

| Platform | Main cost drivers | Cost lever |
|---|---|---|
| App Service | Plan tier and instance count; extra for domains, certificates, IP-based TLS [3] | Put several small apps in one plan, autoscale from Standard, savings plans for Premium [2][3] |
| Container Apps | Consumption of the apps (not covered in detail here) | Scale to zero where the workload allows |
| AKS | Node VMs, disks, networking, monitoring; Standard or Premium tier fee per cluster [5][6] | Right-size node pools, autoscaling, AKS Automatic, Free tier for dev and test |
| Azure Virtual Desktop | Session host VMs, disks, FSLogix storage, networking; per-user access pricing only for external users [10] | Pooled multi-session hosts, autoscale, depth-first load balancing at night [11][12] |

## Worked example: one company, three workloads

**Situation.** A logistics company with 600 employees has three requests on the same day:

1. A customer portal written in .NET with a REST API, about 2,000 users at peak.
2. A route optimization platform of twelve containerized services that the data team built on Kubernetes on premises, with Helm charts and a custom operator.
3. Warehouse staff need an old Windows client for the inventory system, which cannot run in a browser. The company has Microsoft 365 E3.

**Workload 1: App Service.** The portal and API go into one Linux App Service plan on PremiumV3 with two instances in production. Standard would be enough for autoscale and five slots, but Premium gives room for more instances and larger memory sizes [4]. A staging slot is used for zero-downtime releases [4]. The developers own the app; the admin team owns the plan, networking and monitoring.

**Workload 2: AKS.** The team needs Helm and a custom operator, so the Kubernetes API is a requirement, and Container Apps is ruled out [1]. They create an AKS Automatic cluster, which uses the Standard tier with the uptime SLA [5][6]. A separate Free tier cluster runs development [6]. Networking uses Azure CNI Overlay so pods do not consume addresses in the shared hub-and-spoke VNet [7].

**Workload 3: Azure Virtual Desktop.** The inventory client is published as a RemoteApp from a pooled host pool with Windows 11 Enterprise multi-session [9]. Microsoft 365 E3 covers the access rights [10]. FSLogix profiles go to an Azure Files SSD share [13]. A scaling plan keeps at least 20 percent of hosts on during ramp-up, uses breadth-first during the day for performance and depth-first in ramp-down and off-peak so fewer hosts run at night [11][12].

**Result.** Three platforms, each chosen for a reason that can be written into the design document: developer ownership (App Service), Kubernetes API need (AKS), Windows client for people (Azure Virtual Desktop).

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Choosing AKS for a single web app | Cluster upgrades, node patching and networking work for one app | App Service or Container Apps [1] |
| Running production in Free or Shared | No scale-out, no TLS on your own domain, CPU quotas | Basic or higher; Standard for autoscale and slots [4] |
| Packing every app into one plan | One noisy app slows all others; all scale together | Separate plans for heavy or independently scaling apps [3] |
| Running production clusters in the AKS Free tier | No financially backed SLA | Standard tier, or AKS Automatic [6] |
| Sizing a flat-network AKS subnet for today's pods | IP exhaustion when you add node pools | Azure CNI Overlay, or generous subnets [7] |
| Assigning the autoscale role at resource group scope | Scaling plan silently fails | Assign at subscription scope [12] |
| Using Azure Virtual Desktop to host an app that could be a web app | Paying for Windows VMs to show a browser | Move the app to App Service |

## Outdated or unverified statements in the unit videos

| Video statement | Current documentation (as of December 2026) |
|---|---|
| App Service Free tier: "one app per plan" and "1 GB memory" | Free allows 10 apps per plan; memory is 1,024 MB per plan per hour [4] |
| App Service: Free and Shared do not allow custom domains | Free has none; Shared allows 500 custom domains per app, but no TLS for them [4] |
| App Service Premium: 30 instances | 30 for PremiumV2 to V4; 20 for the original Premium (v1) [4] |
| AKS: Standard about 72 dollars, Premium about 432 dollars per cluster per month | Correct as hourly list prices in East US ($0.10 and $0.60 per cluster hour, 720 hours); prices vary by region [14] |
| AKS: up to 5,000 nodes per cluster | Correct for Standard and Premium; the Free tier supports up to 1,000 nodes [6] |
| AKS: manual node pool setup as the starting point | AKS Automatic is now the recommended default for most new workloads [5] |
| AVD: autoscale saves 40 to 60 percent of compute hours; logons drop from over 30 seconds to 7 or 8 with FSLogix | Field figures from the video, not Microsoft figures; measure in your own pilot |

## FAQ

### What is the difference between Azure App Service and AKS?

App Service is a PaaS for web apps and APIs: you deploy code or a container into an App Service plan, and Microsoft runs the servers [2][3]. AKS is managed Kubernetes: Azure runs the control plane for free, and you run containers on node pools of Azure VMs, with direct access to the Kubernetes API [1][5].

### When should I use AKS instead of App Service?

When you need the Kubernetes API, run many containerized services with their own scaling and release cycles, or have a team with Kubernetes skills. Microsoft's decision tree matches AKS with "DevOps teams that have Kubernetes expertise" and App Service with "application developers focused on code" [1].

### Is AKS free?

The control plane is free in the Free tier, which has no financially backed SLA and is meant for dev and test [6]. You always pay for the nodes and other resources [5]. Production clusters should use Standard or Premium, which add an uptime SLA [6].

### What is AKS Automatic?

A fully managed AKS experience where "Azure handles node management, scaling, security, monitoring, and upgrades automatically". Microsoft recommends it for most new workloads, and it uses the Standard tier by default [5][6].

### Which App Service tier do I need for production?

At least Basic for dedicated VMs, Always On and TLS on your own domain. Standard adds autoscale and five deployment slots, which most production apps need. Premium adds more instances and 20 slots [4].

### Is Azure Virtual Desktop included in Microsoft 365 E3?

The access rights are. Microsoft 365 E3, E5, A3, A5, F3 and Business Premium license internal users for Windows 10 and 11 Enterprise sessions, including multi-session. You still pay for the Azure VMs, storage and networking [10].

### What is the difference between Azure Container Apps and AKS?

Both run containers. Container Apps is a serverless PaaS built on Kubernetes that "doesn't provide direct access to the underlying Kubernetes APIs". Use AKS when you need that access [1].

## Conclusion and next steps

App Service, AKS and Azure Virtual Desktop solve different problems. App Service is the default for web apps and APIs, and its cost is set by the plan tier and instance count. AKS is for container platforms that need Kubernetes, and AKS Automatic with the Standard tier is now the starting point for production. Azure Virtual Desktop gives people Windows desktops and apps, with licensing often already covered by Microsoft 365 and costs driven by session hosts and storage.

Do this next:

1. List your workloads and sort them into "application" and "desktop for people".
2. For applications, start with App Service; move to Container Apps or AKS only for a reason you can name.
3. For any AKS cluster, choose the tier deliberately and plan IP addresses before you deploy.
4. For Azure Virtual Desktop, check licenses, choose pooled or personal host pools and plan FSLogix storage.
5. Set up cost alerts for each platform in its first month.

Continue with [unit 17 on availability zones and Site Recovery](https://www.m365.fm/learn/course/azure-administration-professional/azure-availability-zones-site-recovery/), which shows how to keep these platforms running through zone and region failures. Glossary entries on m365.fm: [Azure App Service](https://www.m365.fm/entity/azure-app-service/), [App Service plan](https://www.m365.fm/entity/azure-app-service-plan/), [Azure Kubernetes Service](https://www.m365.fm/entity/azure-kubernetes-service/), [Azure Container Apps](https://www.m365.fm/entity/azure-container-apps/), [Azure Virtual Desktop](https://www.m365.fm/entity/azure-virtual-desktop/), [host pool](https://www.m365.fm/entity/avd-host-pool/), [AVD scaling plan](https://www.m365.fm/entity/avd-scaling-plan/) and [FSLogix](https://www.m365.fm/entity/fslogix/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Dates are the page's last updated date where available. Pages [2] to [4] were read as Markdown source from the public MicrosoftDocs/azure-docs repository; the others through WebFetch (some served from a cached copy dated late November 2026).

1. Choose an Azure compute service (February 19, 2026). Microsoft Learn, Azure Architecture Center. https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/compute-decision-tree (S)
2. App Service overview (August 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/app-service/overview (S)
3. What are Azure App Service plans? (November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans (S)
4. Azure subscription and service limits: Azure App Service limits (page August 4, 2026; App Service table April 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits#azure-app-service-limits (S)
5. What is Azure Kubernetes Service (AKS)? (June 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/aks/what-is-aks (S)
6. Free, Standard, and Premium pricing tiers for AKS cluster management (September 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/aks/free-standard-pricing-tiers (S)
7. Networking concepts for applications in AKS (September 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/aks/concepts-network (S)
8. Azure Kubernetes Service pricing (amounts not displayed when opened). microsoft.com. https://azure.microsoft.com/en-us/pricing/details/kubernetes-service/ (S)
9. What is Azure Virtual Desktop? (September 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-desktop/overview (S)
10. Licensing Azure Virtual Desktop (November 7, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-desktop/licensing (S)
11. Host pool load balancing algorithms in Azure Virtual Desktop (June 20, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-desktop/host-pool-load-balancing (S)
12. Create and assign an autoscale scaling plan for Azure Virtual Desktop (June 20, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-desktop/autoscale-scaling-plan (S)
13. Storage options for FSLogix profile containers in Azure Virtual Desktop (June 20, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-desktop/store-fslogix-profile (S)
14. Azure Retail Prices API, service "Azure Kubernetes Service", region East US (retail list prices, queried December 8, 2026). Microsoft. https://prices.azure.com/api/retail/prices?$filter=serviceName%20eq%20%27Azure%20Kubernetes%20Service%27%20and%20armRegionName%20eq%20%27eastus%27 (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Azure Architecture Center "Compute comparison", "Choose an Azure container service" and "General architectural considerations for choosing an Azure container service", Cloud Adoption Framework "Modern application platform solutions in Azure", .NET "Azure hosting recommendations for ASP.NET Core web apps", Tech Community thread "AKS vs Azure Web App: when to choose which", a dev.to post on App Service, Functions and AKS.

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 16 "App Service, AKS or Virtual Desktop?". Videos: BfMtom7BsiU "Don't Waste Money! Azure App Service Pricing & Plans Explained" (14:31; no English summary available, German transcript read), 39nAEQ52ct0 "Azure Kubernetes Service (AKS) Explained for Beginners" (18:51) and QMX-mSDUlJM "Azure Virtual Desktop (AVD) Explained for Beginners" (18:48); English summaries and German transcripts read in parts.
- Corrections from the videos are listed in a table (App Service Free tier apps and memory, Shared custom domains, Premium v1 instances, AKS Free node limit, AKS Automatic). AKS dollar prices: the Azure pricing page showed "$-" for all paid tiers; Round A confirmed them through the Retail Prices API [14].
- Main keyword "Azure App Service vs AKS" chosen because it has the clearest search demand; Azure Virtual Desktop is covered as the third option in H1 and text.
- Boundaries: FSLogix storage sizing is in unit 15; VNet and ingress in units 12 and 13; zone and region resilience in unit 17; monitoring in unit 19. Windows 365 and Azure Functions are only mentioned.
- Our recommendation, not from a source: rules of thumb in the decision guide, the cost lever column, the worked example (illustrative), common mistakes.
- Volatile: AKS tier features and AKS Automatic defaults, App Service PremiumV4 and Managed Instance availability, AVD licensing. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the videos' English summaries (two of three) and German transcripts (all three) and 13 sources opened today. No pre-written source article exists for this course.
- Internal links: course page (3x), units 12, 13, 15 (previous), 17 (next) (slugs from `artikel-slugs.txt`); entities azure-app-service, azure-app-service-plan, azure-kubernetes-service, azure-container-apps, azure-virtual-desktop, avd-host-pool, avd-scaling-plan, fslogix, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,554.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- AKS tiers page [6] rechecked: Free up to 1,000 nodes and no SLA, Standard/Premium up to 5,000 nodes, 99.95%/99.9% SLA, Automatic defaults to Standard, zone note and pod readiness SLA confirmed. App Service limits table [4] confirmed.
- Added AKS prices from the Azure Retail Prices API (East US): Standard uptime SLA $0.10 and long-term support $0.60 per cluster hour, AKS Automatic hosted control plane $0.16 per hour plus compute meters; the video's 72 and 432 dollars match a 720-hour month. New source [14]; video table row updated.
- Open: the API also lists a "FreeTierInfrastructureCost Uptime SLA" meter at $0.05/hour effective October 1, 2026, which the AKS tiers page does not explain (it still says free cluster management). Not mentioned in the article; recheck. Mapping of Premium to the long-term support meter is inferred from meter names.
- Word count (`wc -w`, H1 to end of conclusion) after Round A: 4,587. No exam codes, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer before the first H2; main keyword added to the decision guide H2. Meta title 56, meta description 146 characters; FAQ 7; course page linked 2x; prev (unit 15) and next (unit 17) links correct.
- Expert fix: worked example scaling plan described a peak-hour minimum; autoscale sets the minimum percentage in ramp-up and ramp-down, so reworded with breadth-first by day and depth-first at night [11][12].
- Overlap with unit 15 removed: the FSLogix paragraph no longer repeats the Azure Files quote and only links to unit 15.
- Open: Windows 10 reached end of support in October 2025; the article quotes Microsoft's "Windows 11 or Windows 10" without that note (no source page reachable in this round). Round A open point on the AKS Free tier meter remains.
- Word count (`wc -w`, H1 to end of conclusion) after Round B: 4,574. No exam codes, no em dashes, no YouTube links.
