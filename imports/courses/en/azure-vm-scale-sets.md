# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure VM Scale Sets and Compute Fleet: Scaling Guide (52 characters) |
| Meta description | When to use Azure VM Scale Sets or Compute Fleet: orchestration modes, autoscale, health repair, rolling upgrades and Spot mixing, as of December 2026. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-vm-scale-sets/` |
| Main keyword | Azure VM Scale Sets |
| Search intent | Practical how-to and decision: "How do Azure VM Scale Sets scale my VMs automatically, how do I set them up safely, and when is Compute Fleet the better tool?" Audience: Azure admins who run groups of VMs |
| Secondary keywords | Virtual Machine Scale Sets Flexible vs Uniform, VMSS autoscale rules, predictive autoscale, automatic instance repairs, rolling upgrade policy, scale-in policy, Spot Priority Mix, instance mix, standby pools, Azure Compute Fleet, Compute Fleet vs VMSS |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,557 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure Virtual Machine Scale Sets vs Azure Compute Fleet" and "Azure VM Scale Sets". Page one is Microsoft Learn ("What are Virtual Machine Scale Sets?", "Orchestration modes", "Design considerations for scale sets", "Compare VM-based compute products"), Learn training modules, the azure.microsoft.com Compute Fleet product page and an m365.fm episode on Compute Fleet.

| Page | Strengths | Gaps |
|---|---|---|
| Learn scale set overview and orchestration modes | authoritative limits and feature tables | split over many pages; no order of setup |
| Learn "Compare VM-based compute products" | positions scale sets among other options | brief on Compute Fleet modes |
| Compute Fleet product page and Learn overview | capabilities, limits, Launch vs Managed mode | little guidance on how a VMSS admin should decide |
| Training modules | step-by-step labs | older examples, Uniform-first, no Flexible features such as instance mix or standby pools |

**Gaps this article fills:** It puts the operating decisions for a scale set in the order an admin makes them (orchestration mode, health signal, autoscale, upgrade policy, scale-in, cost features) with the current limits, and then answers the question the documentation splits across pages: when a scale set is enough and when Compute Fleet fits better. VM sizes and disks are covered in unit 7, golden images in unit 9, load balancers in unit 13; they are only linked here.

---

# Azure VM Scale Sets and Compute Fleet: Scale VMs from a Few to Thousands

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Azure VM Scale Sets run a group of VMs from one configuration and add or remove instances manually, on a schedule, by metric rules or by predictive autoscale [1][3]. Create new scale sets in Flexible orchestration mode, which Microsoft recommends and which you can't change later [2]. Add a health signal, automatic repairs and a rolling upgrade policy before you go to production [5][6]. Use Azure Compute Fleet instead when the problem is getting large amounts of capacity (up to 10,000 VMs per fleet) across many sizes and Spot and standard pricing, for batch or HPC work that an orchestrator manages [11].

> **Key takeaways**
> - Scale sets cost nothing extra; you pay for the VMs, disks and network they use [1].
> - Orchestration mode is set at creation and can't be changed. Flexible is recommended; Uniform remains for AKS and Service Fabric node pools [2].
> - Autoscale supports manual, schedule, metric and predictive scaling, with up to 20 rules per scale set. Predictive autoscale only scales out and needs seven days of CPU history [3][4].
> - Automatic instance repairs replace unhealthy VMs in batches of no more than 5% of the scale set, but only if your health endpoint tells the truth [5].
> - Flexible scale sets can mix Spot and standard VMs (Spot Priority Mix), mix up to five VM sizes (instance mix) and keep prepared VMs in standby pools [8][9][10].
> - Compute Fleet is a capacity provisioning tool, not a lifecycle manager. In Launch mode it hands the VMs to you or your orchestrator and deletes itself [11].

> **About this unit:** This is unit 8 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. It covers scaling groups of VMs. The previous unit covered [VM sizes and disk types](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-machines-guide/); the next unit covers [golden images and dedicated hosts](https://www.m365.fm/learn/course/azure-administration-professional/azure-image-builder-dedicated-host/).

## What a scale set does and what it doesn't

A single VM has a fixed ceiling. You can resize it, but that restarts it, there's always a largest size, and a single machine is still a single point of failure. The first video in this unit, "Azure Virtual Machine Scale Sets: Scale Your App Automatically", explains this with a reception desk: you don't ask one receptionist to work ten times faster, you open more identical desks. That is horizontal scaling, and it's what a scale set automates.

Microsoft describes Virtual Machine Scale Sets as a way to "create and manage a group of load balanced virtual machines" whose number "can automatically increase or decrease in response to demand or a defined schedule" [1]. The benefits Microsoft lists are consistent configuration ("all VM instances are created from the same base OS image and configuration"), high availability by spreading instances across availability zones or fault domains, automatic scaling and large scale [1].

Three things a scale set does not do for you:

- **It doesn't make your application stateless.** If a VM keeps the only copy of data on its local disk, scaling in deletes that data. The video makes this point well: put business data in a database, shared files in storage and secrets in a vault, so any instance can disappear.
- **It doesn't protect against a datacenter failure on its own.** Microsoft says "a scale set alone can't protect you against data center failures"; you need to deploy across availability zones [1].
- **It doesn't fix a slow application.** If every instance waits on the same slow database query, more instances add more pressure on the same bottleneck.

### Limits and cost

- Up to **1,000 VM instances** per scale set with Marketplace images or custom images from Azure Compute Gallery; **600** if you use a legacy managed image [1].
- "There's no extra cost for using scale sets. You're charged based on the compute, network, and storage resources that the scale set uses" [1].
- Scale sets work with Azure Load Balancer for layer-4 traffic and Application Gateway for layer-7 traffic and TLS termination [1]. Which one to use is covered in [unit 13](https://www.m365.fm/learn/course/azure-administration-professional/azure-load-balancer-vs-application-gateway/).

## Decision 1: Flexible or Uniform orchestration

The orchestration mode decides how Azure treats the VMs in the set. Microsoft is explicit: "The orchestration mode is defined when you create the scale set and cannot be changed or updated later" [1][2]. The first video's German version says the mode can be changed later; the documentation says the opposite, so plan as if it's permanent.

**Flexible orchestration** "is the recommended orchestration mode when deploying scale sets in Azure" [2]. Instances are standard Azure VMs (`Microsoft.Compute/virtualMachines`), so you manage them with normal VM APIs, tags, RBAC, Azure Backup and Site Recovery [2]. Flexible supports "metrics-based autoscaling, instance protection, standby pools, upgrade policies, and more" and can mix VM types and Spot with standard VMs [2].

**Uniform orchestration** uses a fixed VM profile and treats the instances as a group. Individual instances use scale set VM APIs and "lack compatibility with standard Azure IaaS VM API commands, Azure Resource Manager tagging, RBAC, Azure Backup, or Azure Site Recovery" [2].

The differences that matter most in practice, from Microsoft's comparison tables [2]:

| Feature | Flexible | Uniform |
|---|---|---|
| VM type | Standard Azure VM | Scale set specific VM |
| Max instances with fault domain guarantees | 1,000 | 100 |
| Spot and regular in one set | Yes | No, all Spot or all regular |
| Mix Linux and Windows | Yes | No |
| Add an existing VM to the set | Yes | No |
| Automatic OS image upgrades | No | Yes |
| Automatic VM guest patching | Yes | No |
| Health monitoring | Application Health extension | Application Health extension or load balancer probe |
| AKS and Service Fabric node pools | No | Yes |
| Default outbound internet access | No, needs explicit outbound connectivity | Yes |
| Availability SLA | 99.95% across fault domains; 99.99% across zones | 99.95% (FD > 1, single placement group); 99.99% across zones |

Two rows cause most surprises:

1. **Outbound connectivity.** Flexible scale sets have no default outbound access. You need a NAT gateway, a load balancer outbound rule or a public IP, or your VMs can't reach the internet to install software [2].
2. **Uniform is still in use, by platforms.** The video notes that AKS and Service Fabric run on scale sets. The comparison table confirms both use Uniform, not Flexible [2]. You'll see Uniform scale sets in node resource groups; leave their management to the platform.

Also note a default change: since November 2023, scale sets created with PowerShell or Azure CLI default to Flexible if you don't specify a mode [5]. Older scripts that assumed Uniform behavior may now create a different kind of scale set.

## Decision 2: a health signal you can trust

Every scale set feature that keeps the fleet healthy depends on knowing which instances are healthy. "VM is running" is not the same as "the application works". The video says it clearly: treat health checks as a real test, not a box to tick.

Two health sources are available: the **Application Health extension**, which runs inside each VM, and **load balancer health probes**; only one can be active at a time [5]. Flexible scale sets need the Application Health extension for rolling upgrades [6]. The extension or probe pings an endpoint in each VM. "If the endpoint responds with a status 200 (OK), then the instance is marked as 'Healthy'. In all the other cases (including if the endpoint is unreachable), the instance is marked 'Unhealthy'" [5].

Build a health endpoint that checks what users need (web server, database connection, configuration) and keep it fast, because it's called constantly.

### Automatic instance repairs

With a health signal in place, automatic instance repairs replace broken VMs for you. How it works, as of December 2026 [5]:

- The default repair action is **Replace**: delete the unhealthy instance and create a new one from the latest scale set model. **Reimage** and **Restart** are also available.
- Repairs run in batches: "no more than 5% of the total instances in the scale set are repaired" at a time. With fewer than 20 instances, one at a time.
- A **grace period** of 10 to 90 minutes (portal setting) prevents repairs while an instance is still starting or updating.
- If replacements stay unhealthy, the platform **suspends** repairs as a safety measure. You can create an alert on that state change.
- Protected instances are skipped, and repairs don't support instances that failed provisioning. Resource and subscription moves aren't supported while repairs are on.

The repair actions differ in what survives [5]:

| Repair action | Instance ID kept | Private IP kept | Data disks kept | OS disk kept |
|---|---|---|---|---|
| Replace (default) | No | No | No | No |
| Reimage | Yes | Yes | Yes | No |
| Restart | Yes | Yes | Yes | Yes |

Replace fits stateless tiers. If anything on the instance must survive, the workload isn't ready for a scale set.

## Decision 3: how the scale set scales

Microsoft lists four ways to change instance count: manually, on a schedule, by metric rules and by predictive AI [3].

### Manual scaling

In the portal, open the scale set, select **Settings > Scaling**, choose **Manual Scale** and set the instance count [3]. With Azure CLI: `az vmss scale --new-capacity 5 --name <scale set> --resource-group <group>` [3]. Useful before a known event, not a strategy.

### Metric-based autoscale

You define a minimum, a maximum and rules. The video explains the two bounds well: the minimum keeps capacity for the first request, the maximum caps cost if a rule misfires or traffic explodes.

Rules can use host metrics without any agent [3]:

| Host metric | Typical use |
|---|---|
| Percentage CPU | Web and API tiers |
| Network In / Network Out | Network-heavy services |
| Disk Read/Write Bytes and Operations/Sec | I/O-bound workers |
| CPU Credits Remaining / Consumed | B-series burstable VMs |

For better signals, use in-guest metrics, Application Insights (response time, failed requests) or a Service Bus queue as the metric source [3]. A queue length is often the best signal for worker pools: the work waiting tells you more than CPU does.

Microsoft's limit: "You can have up to 20 Autoscale rules for a given scale set" [3]. The video's advice holds: start with one scale-out and one scale-in rule you understand, and add rules only when data shows you need them.

### Schedule-based autoscale

If you know the pattern (Monday morning logons, month-end reports, a planned sale), scale before the load arrives. Microsoft notes that with performance rules "there may be a performance impact on the application before the autoscale rules trigger" [3], because new VMs need time to boot and start the app.

### Predictive autoscale

Predictive autoscale "uses machine learning" to forecast CPU load from history and scale out in time [4]. Facts to know [4]:

- It needs at least **seven days** of history and uses a rolling 15-day window.
- It supports only **Percentage CPU** with Average aggregation, and only scale-out. Scale-in still comes from your standard rules.
- You must set up standard reactive autoscale first. Then choose **Forecast only** to compare predictions with reality, or enable it fully.
- Instances can be prelaunched between 5 and 60 minutes before the predicted need.
- It's for cyclical daily or weekly patterns; for monthly or yearly patterns use schedules. It's available in the commercial cloud only.

The predictive autoscale page dates from November 2024; check the portal for current options.

### Scale-in policy

Scaling in deletes VMs. Which ones is decided by the scale-in policy [7]:

- **Default:** balance across availability zones, then across fault domains (best effort), then delete the VM with the highest instance ID.
- **NewestVM:** delete the most recently created VM after balancing zones.
- **OldestVM:** delete the oldest VM after balancing zones.

OldestVM is useful when you want new instances on the latest image to replace old ones gradually. Instance protection lets you keep specific VMs out of scale-in [6].

## Decision 4: how updates reach the instances

When you change the scale set model (new image, new size, new extension, new data disk), existing instances don't change by themselves. The **upgrade policy mode** decides how they catch up [6]:

| Mode | Behavior | Best for |
|---|---|---|
| Automatic | "The scale set might take down all virtual machines at the same time" | Dev/test only |
| Manual | Nothing happens to existing VMs until you update them; new VMs use the latest model | Full control over timing |
| Rolling | Updates in batches with batch size, max healthy percentage, pause time and cross-zone options | Production |

Microsoft calls rolling upgrades "the safest way to upgrade instances to the latest model without compromising availability and uptime" [6]. Typical settings are a batch size of 10 to 20 percent and a maximum unhealthy percentage that stops the rollout if the new version is broken. With **MaxSurge**, the scale set first creates new instances with the new model, waits until they're healthy, and only then deletes old ones, so capacity never drops during the upgrade.

Some changes need a restart, reimage or redeploy of each VM: password or SSH key updates, custom data changes, image reference updates, VM size changes, adding availability zones and proximity placement group changes [6]. Plan those with rolling upgrades and a health signal in place.

How golden images are built and versioned for this is the topic of [unit 9](https://www.m365.fm/learn/course/azure-administration-professional/azure-image-builder-dedicated-host/).

## Cost and capacity features in Flexible scale sets

Three Flexible-only features help with cost and with the problem of capacity not being available when you scale out.

### Spot Priority Mix

Spot Priority Mix runs standard and Spot VMs in one scale set [9]. Two settings control it:

- `baseRegularPriorityCount`: the minimum number of standard VMs that are always kept.
- `regularPriorityPercentageAboveBase`: the share of standard VMs for capacity above the base.

Microsoft's example: with a base of 10 and 50 percent above base, a scale set of 30 VMs has 20 standard VMs and 10 Spot VMs [9]. Microsoft says Spot can save "up to 90%" on compute for interruptible workloads [9]. Spot VMs have no SLA and can be evicted with up to 30 seconds of warning through Scheduled Events [14]. Changes to the mix apply only to future scaling; existing VMs aren't rebalanced [9].

### Instance mix

Instance mix lets you list **up to five VM sizes** in one scale set [8]. Azure then allocates across them by strategy [8]:

| Strategy | Behavior |
|---|---|
| `lowestPrice` (default) | Uses the cheapest sizes first as capacity allows; best for Spot |
| `capacityOptimized` | Picks sizes most likely to be available; ignores cost |
| `Prioritized` (preview) | Follows your ranking, for example to match reservations |

All sizes must share architecture (x64 or Arm64), storage interface, local disk configuration and security profile, and you need quota for each size [8]. Test your image on every size you list.

### Standby pools

Standby pools keep "pre-provisioned virtual machines" that have already finished post-provisioning steps such as installing applications, so scale-out is faster [10]. VMs in the pool can be running, stopped (deallocated) or hibernated (preview) [10]. Deallocated pool VMs incur no compute cost, but their disks and networking still cost money [10]. Limits as of December 2026: Flexible orchestration only, one pool per scale set, same region and subscription, and no support for scale sets with a fault domain count above 1. Microsoft suggests deallocated or hibernated pools when autoscale is on, because running pool VMs are counted in autoscale calculations [10].

## Azure Compute Fleet: when the problem is capacity

The second and third videos in this unit, "Azure Compute Fleet Explained: Scalable VM Management" and "Azure Compute Fleet Explained: Scale to 10,000 VMs Easily", cover the same content with small wording differences. Watching one is enough. Their core message matches Microsoft's documentation: Compute Fleet answers "how do I get a lot of acceptable compute capacity" rather than "how many web servers does my app need right now".

Microsoft calls Compute Fleet "a building block that gives you accelerated access to Azure's capacity in a given region" [11]. What it offers, as of December 2026 [11][13]:

- Up to **10,000 VMs or 100,000 vCPUs** per fleet, using Spot and standard VMs together.
- Between **1 and 10 VM sizes** per fleet request. You can't mix CPU architectures in one request.
- Allocation strategies for cost, capacity or both.
- Automatic replacement of evicted Spot VMs when the fleet maintains capacity.
- No extra charge: "You're only charged for the VMs your Compute Fleet launches per hour" [15].
- Compute Fleet itself is generally available since April 2025 [16]; Managed and Launch mode carry no preview label in the documentation [11].
- Up to 5,000 fleets per subscription per region; a fleet can span up to three regions, with multi-region fleets in preview.
- Attribute-based VM selection (describe vCPU, memory, storage instead of naming sizes) is in preview. The videos describe it as preview too, which is still correct.
- Available in all Azure public regions, not in sovereign clouds [13].
- Normal VM and vCPU quotas still apply per subscription, region and family; Compute Fleet "doesn't raise these quotas" [11].

### Managed mode and Launch mode

The videos don't cover the two fleet modes, which Microsoft documents now. You choose the mode at creation and can't change it [11]:

| | Managed mode (default) | Launch mode |
|---|---|---|
| Who owns the VM lifecycle | Azure maintains capacity | You or your orchestrator after hand-off |
| Fleet object | Persists (requests are active for a year) | Deletes itself a few hours after provisioning |
| Spot capacity maintained | Yes | Not applicable |
| Modify a running fleet | Yes (capacity and VM sizes) | No, create a new request |
| Best for | Long-running or capacity-maintained work | Bulk, short-lived, orchestrator-managed work |

Launch mode fits when an external scheduler such as Slurm, Karpenter or a custom job system decides what each VM does [11].

### Allocation strategies

For standard VMs, Compute Fleet offers **lowest price** (default) and **prioritized** [12]. For Spot VMs, it offers **price capacity optimized** (recommended), **capacity optimized** and **lowest price** (default) [12]. These map directly to the videos' three choices: finish the job (capacity), save money (price) or balance both. Note that a Spot eviction doesn't trigger extra standard VMs; capacity is managed separately per pricing type [13].

### Scale set or Compute Fleet?

Microsoft puts it in one line: scale sets are "a VM lifecycle orchestrator", Compute Fleet is "a capacity provisioning construct" [11].

| Question | Scale set | Compute Fleet |
|---|---|---|
| Main job | Create, monitor, repair, scale, update | Acquire capacity across sizes, zones and pricing |
| Scaling | Built-in autoscale (metric, schedule, predictive) | External: your code, scheduler or orchestrator |
| Health and repair | Automatic instance repairs | None after hand-off in Launch mode |
| Updates | Rolling upgrades | Not applicable in Launch mode |
| Maximum | 1,000 instances per scale set | 10,000 VMs per fleet |
| Typical workload | Web apps, APIs, long-running services | Batch, HPC, simulations, rendering, test runs |

Both can live in one architecture. The video gives an example: a scale set runs the customer-facing app tier while Compute Fleet supplies temporary workers for background jobs.

Whatever you choose, the work itself must survive lost workers. Put tasks in a durable queue, write results and checkpoints to storage, and make each task safe to retry. Compute Fleet finds capacity; your job system makes sure an evicted Spot VM only loses one small task.

## Worked example: an order portal and its nightly pricing run

**Situation.** A retailer runs an order portal on six VMs behind Application Gateway. Traffic doubles between 8:00 and 18:00 on weekdays and triples during monthly sales. Each night, a pricing engine recalculates 2 million products and must finish by 6:00. Today the six web VMs run all day, and the pricing run uses 200 standard VMs of one size, which sometimes can't be allocated.

**Web tier: a Flexible scale set.**

1. Create a **Flexible** scale set across three availability zones from a Compute Gallery image, with an explicit outbound path through a NAT gateway [2].
2. Add the **Application Health extension** pointing to `/health`, which checks the app and its database connection. Turn on **automatic repairs** with a 30-minute grace period [5].
3. Set **autoscale**: minimum 4, maximum 24. Scale out by 2 when average CPU stays above 65 percent for 10 minutes; scale in by 1 below 30 percent for 20 minutes [3]. Add a **schedule** profile that raises the minimum to 8 on weekdays from 7:30 to 18:30, and a separate profile for sale days.
4. After seven days, turn on **predictive autoscale in forecast-only mode**. Compare the forecast with real CPU for two weeks before enabling it [4].
5. Set the upgrade policy to **Rolling** with 20 percent batches and MaxSurge, so a new image never reduces capacity [6].
6. Use **Spot Priority Mix** with a base of 6 standard VMs and 25 percent standard above base, so peak capacity is partly Spot while the core stays safe [9].

**Nightly pricing run: Compute Fleet in Launch mode.**

1. Split the pricing run into small tasks (one product category per task) in a durable queue. Workers write results to storage.
2. Test the worker image on four compute optimized sizes of the same architecture [13].
3. Create a Compute Fleet in **Launch mode** each night: 40 standard VMs as a guaranteed base, plus a Spot target of 260 VMs with the **price capacity optimized** strategy [11][12].
4. The job scheduler deletes the VMs when the queue is empty. The fleet object deletes itself [11].

**Result.** The web tier runs 4 VMs at night instead of 6 and scales up for real peaks. The pricing run no longer depends on one VM size, and most of its compute runs at Spot prices.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Choosing Uniform out of habit | Locked into scale set VM APIs, no tags or RBAC per VM, no Spot mix | Flexible for new scale sets [2] |
| No outbound path in a Flexible scale set | VMs can't reach the internet to install packages | NAT gateway or other explicit outbound connectivity [2] |
| Health endpoint that only returns 200 | Broken apps stay "healthy", or repairs loop | Check real dependencies in the health endpoint [5] |
| Automatic upgrade policy in production | All instances can go down at once | Rolling upgrades with MaxSurge [6] |
| Scaling a stateful VM | Scale-in deletes data | Keep state outside the VMs |
| Spot-only fleet with no base | Mass eviction stops the job | Keep a standard base [9][11] |

## Limits to know (as of December 2026)

- Scale sets: 1,000 instances (600 with managed images); Flexible with fault domain spreading for VM sizes without memory preserving updates: 200 [1][2].
- Autoscale: up to 20 rules per scale set [3]. Predictive: CPU only, scale-out only, seven days of history [4].
- Compute Fleet: 10,000 VMs or 100,000 vCPUs per fleet, 1 to 10 sizes per request, 5,000 fleets per subscription per region, up to three regions (multi-region in preview) [11][13].

## FAQ

### What is the difference between Flexible and Uniform scale sets?

Flexible scale sets contain standard Azure VMs that you manage with normal VM tools, can mix sizes, operating systems and Spot with standard VMs, and are Microsoft's recommended mode. Uniform scale sets use scale set specific VMs from one fixed profile and are still used by AKS and Service Fabric [2].

### Can I change the orchestration mode of an existing scale set?

No. The mode is set at creation and can't be changed. Create a new scale set and move the workload [1][2].

### How many VMs can an Azure scale set have?

Up to 1,000 with Marketplace or Compute Gallery images, 600 with a legacy managed image [1]. For larger capacity across many sizes, look at Compute Fleet, which supports up to 10,000 VMs per fleet [11].

### Does Azure charge for VM Scale Sets?

No. You pay for the VMs, disks and networking the scale set uses [1]. Compute Fleet also has no extra charge [15].

### What is predictive autoscale in Azure?

A feature that forecasts CPU load from at least seven days of history and adds instances before the predicted peak. It supports only Percentage CPU, only scale-out, and needs standard autoscale rules as well [4].

### What is Azure Compute Fleet used for?

Getting large amounts of VM capacity quickly across up to 10 VM sizes and Spot and standard pricing, for batch, HPC, rendering, simulation or test workloads. It doesn't autoscale on metrics or repair instances like a scale set [11][13].

### Can a scale set mix Spot and standard VMs?

Yes, in Flexible orchestration mode with Spot Priority Mix. You set a base of standard VMs and a percentage of standard VMs above that base [9].

## Conclusion and next steps

A scale set turns many VMs into one managed group, but its value comes from the decisions you make: Flexible mode, a health endpoint that tells the truth, simple autoscale rules with sensible bounds, rolling upgrades and a scale-in policy. Flexible features such as Spot Priority Mix, instance mix and standby pools then lower cost and capacity risk. When the problem is getting thousands of VMs across sizes and prices for a job, Compute Fleet is the better tool, and Launch mode hands the VMs to your own scheduler.

Your next steps:

1. List your scale sets and their orchestration modes. Plan new deployments as Flexible.
2. Check every production scale set for a health signal, automatic repairs and a rolling upgrade policy.
3. Review autoscale rules: are the minimum and maximum still right, and do you have a scale-in rule?
4. For one batch workload, test Compute Fleet with a standard base and Spot capacity.

Continue with [unit 9 on golden images and dedicated hosts](https://www.m365.fm/learn/course/azure-administration-professional/azure-image-builder-dedicated-host/), because every scale set is only as good as the image it starts from. Spreading instances across zones is covered in [unit 17](https://www.m365.fm/learn/course/azure-administration-professional/azure-availability-zones-site-recovery/), and watching scale events and health in [unit 19 on Azure Monitor](https://www.m365.fm/learn/course/azure-administration-professional/azure-monitor-log-analytics/). Related m365.fm pages: the episodes [Azure Virtual Machine Scale Sets](https://www.m365.fm/azure-virtual-machine-scale-sets/) and [Azure Compute Fleet Simply Explained](https://www.m365.fm/azure-compute-fleet-simply-explained/), and glossary entries for [Azure Virtual Machine Scale Sets](https://www.m365.fm/entity/azure-virtual-machine-scale-sets/), [Azure Compute Fleet](https://www.m365.fm/entity/azure-compute-fleet/), [Azure Autoscale](https://www.m365.fm/entity/azure-autoscale/) and [Azure Spot Virtual Machines](https://www.m365.fm/entity/azure-spot-virtual-machines/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026; (S) = opened in this session. Sources [1] to [14] were read as the Microsoft Learn source files in the public MicrosoftDocs repositories on GitHub (azure-compute-docs, azure-docs, azure-monitor-docs), which are published at the URLs given; "last updated" is the page's ms.date. [15] (Azure product page) and [16] (Tech Community post) were opened directly on their websites.

1. What are Virtual Machine Scale Sets? (last updated May 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/overview (S)
2. Orchestration modes for Virtual Machine Scale Sets in Azure (last updated May 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-orchestration-modes (S)
3. Overview of autoscale with Azure Virtual Machine Scale Sets (last updated May 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-autoscale-overview (S)
4. Use predictive autoscale to scale out before load demands in virtual machine scale sets (last updated November 12, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-monitor/autoscale/autoscale-predictive (S)
5. Automatic instance repairs for Azure Virtual Machine Scale Sets (last updated May 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-automatic-instance-repairs (S)
6. Upgrade policy modes for Virtual Machine Scale Sets, and Configure rolling upgrades (both last updated May 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-upgrade-policy and https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-configure-rolling-upgrades (S)
7. Use scale-in policies with Azure Virtual Machine Scale Sets (last updated May 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/virtual-machine-scale-sets-scale-in-policy (S)
8. Use multiple Virtual Machine sizes with instance mix (last updated May 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/instance-mix-overview (S)
9. Spot Priority Mix for high availability and cost savings (last updated May 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/spot-priority-mix (S)
10. Standby pools for Virtual Machine Scale Sets (last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machine-scale-sets/standby-pools-overview (S)
11. What is Azure Compute Fleet? (last updated September 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-compute-fleet/overview (S)
12. Allocation strategies for Azure Compute Fleet (last updated April 21, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-compute-fleet/allocation-strategies (S)
13. Azure Compute Fleet frequently asked questions (last updated July 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-compute-fleet/faq (S)
14. Azure Spot Virtual Machines (last updated November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/spot-vms (S)
15. Azure Compute Fleet (product page, FAQ section). Microsoft Azure. https://azure.microsoft.com/en-us/products/compute-fleet (S)
16. Azure Compute Fleet: Generally Available (April 2025). Microsoft Tech Community, Azure Compute Blog. https://techcommunity.microsoft.com/blog/azurecompute/azure-compute-fleet---generally-available/4408859 (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn "Compare VM-based compute products" and "Design considerations for scale sets", Learn training modules on scale sets, azure.microsoft.com Compute Fleet product page, G2 comparison page.

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 8 "VM Scale Sets and Compute Fleet". Videos: L8nJi5Fs8IA "Azure Virtual Machine Scale Sets: Scale Your App Automatically" (21:45), 74Uo3AVdp_Q "Azure Compute Fleet Explained: Scalable VM Management" (21:09) and zrBeAEbvb2g "Azure Compute Fleet Explained: Scale to 10,000 VMs Easily" (21:11). No English summaries in the repo; German transcripts read (the two Compute Fleet videos are nearly identical; the article says one is enough).
- Video checks: 1,000/600 instance limits, no extra cost, 20 autoscale rules, AKS and Service Fabric on scale sets, 10,000 VMs per fleet and attribute-based selection in preview all match the docs. The German transcript of L8nJi5Fs8IA says the orchestration mode can be changed later; docs say it can't (likely a translation error; flagged in text). The Compute Fleet videos don't cover Managed vs Launch mode, flagged as missing.
- Boundaries: VM sizes and disks are unit 7; images and Compute Gallery are unit 9; load balancers unit 13; zones unit 17; monitoring unit 19.
- Not from a source: the decision order, the worked example (illustrative numbers and rule thresholds), the common mistakes table, the "typical 10 to 20 percent batch" guidance (the docs show 20 percent defaults in examples).
- Volatile: preview status of Prioritized instance mix, hibernated standby pools, attribute-based selection and multi-region fleets; Compute Fleet modes are new. Predictive autoscale page is from 2024. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcripts of the three videos and 14 Microsoft Learn sources opened today (source files on GitHub, because no pre-written source article exists for this course).
- Internal links: course page (3x), units 7, 9, 13, 17, 19 (slugs from `artikel-slugs.txt`); episodes azure-virtual-machine-scale-sets and azure-compute-fleet-simply-explained (`data/sidebar_related.json`); entities azure-virtual-machine-scale-sets, azure-compute-fleet, azure-autoscale, azure-spot-virtual-machines, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,533.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Verified: orchestration mode can't be changed after creation (overview and orchestration modes pages; the migration page only describes moving to a new Flexible scale set), Flexible/Uniform table, November 2023 CLI/PowerShell default to Flexible (stated in [5] and [7]), repair batches/grace period/actions, autoscale 20 rules, predictive autoscale limits, instance mix and standby pool limits, Spot Priority Mix example.
- Compute Fleet: overview, modes, limits, allocation strategies and FAQ checked (source files in MicrosoftDocs/azure-docs). Managed (default) and Launch mode have no preview label; multi-region and attribute-based selection are preview. Added GA date (April 2025) [16]. The "only charged per hour" quote comes from the product page, now cited as [15] instead of [11].
- Word count (`wc -w`, H1 to end of conclusion): 4,557.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered before the first H2; meta title 52, description 151 characters; 7 FAQ; course page linked 2x; prev (unit 7) and next (unit 9) links correct.
- Sources header corrected: only [1] to [14] were read as Learn source files on GitHub; [15] (product page) and [16] (Tech Community) were opened on their websites.
- Expert check: Flexible/Uniform table rechecked against the current orchestration modes source file (automatic OS image upgrades Uniform only, guest patching Flexible only, health extension rows). No change needed.
- Overlap with unit 7 checked (sizes, disks, Spot basics only linked or brief).
- Word count (`wc -w`, H1 to end of conclusion): 4,557 (no text change in the article body).
