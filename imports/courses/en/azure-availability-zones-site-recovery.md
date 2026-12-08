# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Availability Zones vs Site Recovery: When to Use Which (60 characters) |
| Meta description | How availability zones, availability sets, region pairs and Azure Site Recovery fit together, what each protects against and how to run a safe DR drill. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-availability-zones-site-recovery/` |
| Main keyword | Azure availability zones vs Site Recovery |
| Search intent | Informational and practical: "My VMs run in one Azure region. Are availability zones enough, or do I need Azure Site Recovery, and how do I set it up and test it?" Audience: Azure administrators who own VM workloads and have to answer for uptime and recovery |
| Secondary keywords | Azure availability zones, zonal vs zone-redundant, availability set vs availability zone, Azure region pairs, Azure Site Recovery, zone-to-zone disaster recovery, Azure VM disaster recovery, test failover, recovery plan, RPO and RTO in Azure |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,563 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure availability zones and Site Recovery zone to zone disaster recovery" and related VM availability terms. Page one is dominated by Microsoft: the Learn tutorial "Enable Azure VM disaster recovery between availability zones", "Reliability in Virtual Machines", the "Availability options for Azure Virtual Machines" page, older Azure blog posts about zonal DR and an Azure Friday episode.

| Page | Strengths | Gaps |
|---|---|---|
| Learn: Enable zone-to-zone disaster recovery | exact steps, supported regions, networking behavior | assumes you already decided zone-to-zone is right; no comparison with regional DR or plain zone redundancy |
| Learn: Reliability in Virtual Machines | clear on what a zonal VM does in a zone outage | no decision guide, no cost view, no drill routine |
| Azure blog posts on zonal DR (2020 era) | explain the original motivation | outdated region lists, no current limits |
| Community explainers and Q&A threads | quick SLA comparisons | often mix SLA numbers with recovery, rarely mention that region pairs are not automatic DR |

**Gaps this article fills:** Nobody answers the admin's real question in one place: which failure does each tool cover, and which combination fits a given workload. This article maps zones, availability sets, region pairs, zone-to-zone DR and region-to-region DR to the failures they handle, shows the Site Recovery setup path and drill routine, prices it as of December 2026 and lists the traps (logical zone numbers, ZRS disks, extensions, public load balancers). Backup has its own unit and is only touched where it overlaps.

---

# Azure Availability Zones vs Site Recovery: Design for Zone Failures and Region Outages

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Availability zones keep a workload running when one datacenter group in a region fails, but only if you deploy at least two instances in different zones or use zone-redundant services [1][2]. Azure Site Recovery replicates VMs continuously and lets you fail them over to another zone or another region when the primary location is lost [6][9]. Zones are for high availability inside a region; Site Recovery is for disaster recovery, and Microsoft says zones "don't protect against a full-region outage" [1]. Most production VMs need both, plus backup.

> **Key takeaways**
> - A zone is "a logical grouping of one or more physically separate datacenters within a region", usually within 100 km of the other zones and with round-trip latency under about 2 ms [1].
> - Zones protect nothing by default. A nonzonal resource can land in any zone, and a single zonal VM "isn't resilient to zone outages" [1][2].
> - Availability sets protect against rack and maintenance failures inside one datacenter, with up to 3 fault domains and 20 update domains, and a 99.95% SLA for two or more VMs [3][4].
> - Region pairs give you staggered updates and recovery priority, not failover. Microsoft: pairing "doesn't automatically make them more resilient" [5].
> - Site Recovery creates crash-consistent recovery points every five minutes and keeps them for one day by default, up to 15 days with managed disks [7][11].
> - Each protected VM is free for its first 31 days; after that the list price for Azure-to-Azure replication is 25 USD per VM per month in East US, plus storage and compute, as of December 2026 [11][12][13].

> **About this unit:** This is unit 17 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit compared [App Service, AKS and Azure Virtual Desktop](https://www.m365.fm/learn/course/azure-administration-professional/azure-app-service-vs-aks/). This unit covers how you keep VMs running through zone failures and recover them after a region outage. The next unit explains [Azure Backup](https://www.m365.fm/learn/course/azure-administration-professional/azure-backup-explained/).

## Four failures, four tools

Uptime planning gets easier once you name the failure first and the tool second. Most confusion comes from using a high availability tool to answer a disaster recovery question, or the other way round.

| Failure | Example | Tool that covers it | Who does the work |
|---|---|---|---|
| Host, rack or planned maintenance | A server or network switch fails, a host gets patched | Availability set or scale set with fault and update domains [4] | Azure places the VMs; you run two or more |
| One zone down | Power or cooling loss in one datacenter group | Availability zones with two or more instances, or zone-redundant services [1][2] | You deploy across zones; the load balancer routes around the failure |
| Whole region down | Regional outage, large natural disaster | Azure Site Recovery to another region, or your own multi-region design [2][6] | You replicate, plan and run the failover |
| Data deleted or corrupted | Ransomware, admin error, bad deployment | Backup with retention and immutability [14] | You restore from a clean recovery point |

Two points from this table matter for the rest of the unit:

1. **Redundancy is not backup.** Replication copies corruption and deletions just as fast as good data. Microsoft's VM reliability guide says backups "don't keep an application available during infrastructure failures", and the reverse is also true: a replica does not bring back last Tuesday's data [2]. Azure Backup is the next unit.
2. **Each layer needs your action.** Zones, sets and Site Recovery are all opt-in. The first video in this unit, "Azure Availability Zones Explained: The Complete Beginner's Guide", makes the same point: after many outages it turns out the zones were available the whole time and nobody used them.

## How availability zones work

Microsoft defines an availability zone as "a logical grouping of one or more physically separate datacenters within a region", built so that "if something goes wrong in one (like a power outage or network issue), the others keep working" [1]. What you need to know as an admin [1]:

- **Distance and latency.** Zones are "typically separated by several kilometers, and usually are within 100 kilometers of each other." Microsoft "strives to achieve an inter-zone communication with round-trip latency of less than approximately 2 milliseconds." That is fast enough for synchronous replication between zones.
- **Number of zones.** Most zone-enabled regions have three zones. East US 2 lists four. A service may use only three of them.
- **Maintenance.** "For each region, Microsoft aims to deploy updates to Azure services within a single availability zone at a time." Spreading across zones also protects you during platform updates.
- **Network cost.** "Azure doesn't charge for data transfer between availability zones in the same region, whether you use private or public IP addressing." The video says the same.
- **Limit.** "Availability zones don't protect against a full-region outage."

### Your zone 1 is not my zone 1

Each datacenter belongs to a physical zone, and "physical zones are mapped to logical zones in your Azure subscription, and different subscriptions might have a different mapping order" [1]. Subscription A's zone 1 can be subscription B's zone 3. Two teams that each deploy "to zone 1" in different subscriptions may sit in the same building. The same trap applies to Site Recovery zone-to-zone DR, where Microsoft warns: "Equal logical zone numbers don't identify equal physical zones across subscriptions or regions. For zone-to-zone recovery, select a logical zone that maps to a different physical zone for the target subscription" [7].

You can check the mapping for your subscription with the Azure CLI [1]:

```azurecli
az account list-locations \
    --query "[?availabilityZoneMappings].{availabilityZoneMappings: availabilityZoneMappings, displayName: displayName, name: name}"
```

### Zonal, zone-redundant and nonzonal resources

Every resource you deploy falls into one of three groups [1]:

| Type | Microsoft's definition | What happens if a zone fails | Examples |
|---|---|---|---|
| Zone-redundant | "replicated or distributed across multiple availability zones by the service" | The service keeps running from the other zones | Zone-redundant storage, a Standard load balancer frontend configured as zone-redundant |
| Zonal | "deployed to a single availability zone that you select yourself" | The resource goes down with its zone | A single VM pinned to zone 2, a zonal managed disk |
| Nonzonal (regional) | "Azure might place nonzonal resources across any zones in the region. You don't choose which resources go into which zones." | You may or may not be affected; you cannot predict it | A VM created without a zone setting |

The useful question for every service you use is the one the video asks: does the service spread itself across zones, or do I have to do it? For VMs the answer is always "you do". Microsoft is direct: "By itself, a zonal VM isn't resilient to zone outages." To stay up, "you can deploy multiple VMs in different zones and configure your application to use them" [2].

### What happens to a zonal VM when its zone fails

This is the part most admins get wrong. Microsoft writes that during a zone failure, "an affected zonal VM remains down until its availability zone recovers" [2]. There is a newer zone resilience capability in preview where you can move the VM yourself, but even then "Azure doesn't automatically move the VM. You select a target zone, force-deallocate the VM, change its zone placement, and start it" [2]. And: "You're responsible for detecting and responding to zone failures that affect your VMs" and "Microsoft doesn't automatically notify you when a zone is down" [2].

So a single zonal VM gives you a predictable location, not resilience. Resilience comes from two or more VMs in different zones behind a load balancer, or from Site Recovery zone-to-zone replication for VMs that cannot be clustered.

## Availability sets and scale sets: the in-datacenter layer

Before zones were common, availability sets were Azure's answer, and they are still valid in regions without zones. Microsoft describes an availability set as "a logical grouping of VMs that allows Azure to understand how your application is built to provide for redundancy and availability" [3]. The facts [3][4]:

- "Each availability set can have up to 3 fault domains and 20 update domains. These settings can't be changed after the availability set is created."
- A fault domain groups VMs "that share a common power source and network switch"; update domains ensure "only a subset of your VMs is restarted for updates at one time" [2].
- Two or more VMs in a set meet the "99.95% Azure SLA". "There is no cost for the Availability Set itself, you only pay for each VM instance that you create" [3].
- "Availability sets provide high availability but don't offer the same level of resiliency as availability zones" [4].

Microsoft's current recommendation for new designs is to "choose Virtual Machine Scale Sets with flexible orchestration mode for high availability with the widest range of features" [4]. Scale set VMs can be deployed across multiple zones, a single zone or regionally [3]. Scale sets are covered in [unit 8 on VM scale sets](https://www.m365.fm/learn/course/azure-administration-professional/azure-vm-scale-sets/).

**Video check.** The first video gives the SLA ladder as roughly 99.9% for a single VM on premium disks, 99.95% for an availability set and 99.99% across zones. The 99.95% figure is confirmed on Microsoft Learn [3][4], and Microsoft states a "single-VM SLA of 99.9% with premium storage" [16]. For the zone figure, Microsoft's reliability guide only points to the SLA document [2]; check it before you quote a number in a contract. And an SLA pays service credits, it does not bring your users back.

| Option | Protects against | Does not protect against | Cost of the option itself |
|---|---|---|---|
| Single VM | Nothing beyond the host's own recovery | Host, rack, zone, region | VM only |
| Availability set (2+ VMs) | Rack and maintenance failures | Datacenter, zone, region | Free; pay per VM [3] |
| VMs across zones (2+) | Zone failure | Region failure | Free inter-zone traffic; pay per VM [1] |
| Site Recovery zone-to-zone | Zone failure for VMs you cannot cluster | Region failure | Per protected VM plus storage [9][12] |
| Site Recovery region-to-region | Region failure | Data corruption (replicated too) | Per protected VM plus storage and compute after failover [11][12] |

## Region pairs: a bonus, not a plan

Microsoft pairs some regions with another region, "usually in the same geography" [5]. The pair gives you three things [5]:

- **Recovery sequence.** In a geography-wide outage, "one region in every region pair is prioritized for recovery."
- **Sequential updating.** Azure "strives to stagger any planned system updates across region pairs."
- **Data residency.** "Almost all regions reside within the same geography as their pair."

Geo-redundant storage (GRS) uses the pair: it "can automatically replicate data to a paired region" [5]. What the pair does not give you is failover. Microsoft writes: "Deploying resources to a region in a pair doesn't automatically make them more resilient, nor does it provide automatic high availability, disaster recovery capabilities, or failover." And: "don't rely on Microsoft-managed failover between those pairs as your primary disaster recovery approach" [5].

The video adds an important trend that Microsoft confirms: "Many of the newer regions provide multiple availability zones for higher resiliency and don't have a region pair" [5]. That is not a problem for Site Recovery. You "can select almost any Azure region as your secondary region, including nonpaired region combinations" [2], and the support matrix says you can "replicate and recover VMs between any two Azure regions in the world", or limit replication to a geographic cluster for data sovereignty [8].

## Azure Site Recovery in one page

Microsoft describes Azure Site Recovery as a service that "provides infrastructure resiliency for your business-critical workloads by providing continuous replication, failover, and recovery capabilities", protecting VMs "against planned and unplanned disruptions, ranging from zonal failures to regional outages" [6]. The second video in this unit, "Azure Site Recovery Simply Explained", introduces the service; this section gives you the admin details.

### Components

| Component | What it does | Default |
|---|---|---|
| Recovery Services vault | Holds the replication settings and metadata; "The Recovery Services vault contains metadata but no actual customer data" [9] | You create it or let the portal create one |
| Mobility service extension | Installed automatically on each VM when you enable replication; sends disk writes [7] | Automatic |
| Cache storage account | Source-region account where changes land before they move to the target [7] | Created for you |
| Replica managed disks | Copies of each disk in the target, named with an `-ASRReplica` suffix [7] | Created for you |
| Target resources | Resource group, VNet and availability set or zone with an "asr" suffix [7] | Created for you; can be customized |
| Replication policy | Recovery point retention and app-consistent snapshot frequency | One day retention, app-consistent snapshots off [7] |

Requirements to remember: source VMs "must use managed disks" [7], the VM must have "at least two active vCPUs and 1 GiB RAM" [8], and Site Recovery "never needs inbound connectivity to the VM"; it needs outbound HTTPS on port 443 to storage, Microsoft Entra ID, Event Hubs and Site Recovery service tags [7].

### Recovery points: crash-consistent and app-consistent

- **Crash-consistent** points capture what was on disk, like pulling the power cord. "Site Recovery creates crash-consistent recovery points every five minutes by default. This setting can't be modified." Microsoft says "most apps can recover well from crash-consistent points" [7].
- **App-consistent** points also flush memory and in-flight transactions through VSS on Windows. They are off by default, "take longer to complete" and "affect the performance of apps running on a VM" [7]. Site Recovery uses a VSS copy-only backup, so it does not break your SQL Server log backup chain [7].
- **Retention.** "The oldest recovery point that you can use is 15 days with Managed disk" [11]. Longer retention means more storage cost [7][11].

For multi-tier apps that must recover to the same moment, put the VMs in a **replication group** for multi-VM consistency. Microsoft warns that it "impacts workload performance", and the VMs talk to each other on port 20004 [7].

### Churn limits

"Normal Churn supports up to 54 MB/s per VM", and eligible High Churn configurations support "up to 500 MB/s per VM and 250 MB/s per disk" [8]. Check the disk write rates of busy database VMs before you enable replication.

### Zone-to-zone or region-to-region?

Site Recovery can replicate to another region or to another zone in the same region. Microsoft calls Site Recovery "the disaster recovery option for protecting applications from availability zone failures within an Azure region" [9].

| Question | Zone-to-zone DR | Region-to-region DR |
|---|---|---|
| Protects against | One zone failing | The whole region failing |
| Data leaves the region | No: "Site Recovery doesn't move or store data out of the region" [9] | Yes, to the target region |
| Networking after failover | Same VNet and subnet, same static IP possible, same Standard load balancer [9] | New or mapped VNet in the target region; load balancers and public IPs prepared separately [8] |
| RPO | Lower, because of shorter distance [9] | Higher latency to the target |
| Region support | Limited list of zone-enabled regions, for example Germany West Central, West Europe, North Europe, UK South, Sweden Central, East US 2 [9] | Almost any region pair or combination [2][8] |
| Disks | ZRS managed disks not supported [8][9] | ZRS source disks supported [8] |
| Backup interoperability | File-level backup and restore only; "Disk and VM level backup and restore aren't supported" [9] | Normal Azure Backup alongside |

Microsoft's own caution: zone-to-zone DR "can fall short of resilience requirements in the event of a region-wide natural disaster" [9]. It fits three cases: a metro-style DR strategy you knowingly accept, complex networking you do not want to rebuild elsewhere, and regions without a pair inside the same legal jurisdiction [9].

## Set up and test Site Recovery for a VM

The portal path is short. The planning around it is not.

### Before you click

1. **Write down RPO and RTO per workload.** RPO is how much data you can lose, RTO is how long you can be down. These numbers decide between zones, zone-to-zone and region-to-region. The [RTO and RPO glossary entry](https://www.m365.fm/entity/recovery-time-objective/) explains both.
2. **Check target capacity.** Microsoft asks you to "validate the exact source and target VM sizes" and to check that your subscription quotas allow the VM sizes in the target [7][8].
3. **Check unsupported items.** Extensions are not replicated; "it needs to be installed manually after failover". Azure RBAC assignments on VMs are not replicated. Public (internet) load balancers are not supported in the DR region [8].
4. **Open outbound access** for the service tags listed above if you filter traffic with network security groups [7].

### Enable replication (portal)

1. Open **Virtual machines**, select the VM, then **Operations > Disaster recovery** [9].
2. On **Basics**, choose the target region. For zone-to-zone, set **Disaster recovery between availability zones?** to **Yes**; the VM must already be zonal [9].
3. On **Advanced settings**, review the target subscription, resource group, VNet, availability option and replication policy. You can change most settings later, but not the availability type (single instance, set or zone) without disabling and re-enabling replication [7].
4. Start replication. The initial copy runs first; after that, changes stream continuously.

### Build a recovery plan

A recovery plan lets you "customize and sequence the failover and recovery of multi-tier applications running on multiple VMs", with scripts, manual actions and Azure Automation runbooks [6]. Typical groups: database first, application tier second, web tier last. Use runbooks to attach the internal load balancer and public IPs in the target, because Site Recovery does not do that for you in regional DR [8].

### Run a drill (test failover)

Microsoft's tutorial gives the minimal path [10]:

1. In the vault, open **Replicated items**, select the VM and check that it is protected and healthy.
2. Select **Test Failover** and choose a recovery point: **Latest processed** (lowest RTO), **Latest** (lowest RPO), **Latest app-consistent** or **Custom**.
3. Select a target VNet. Microsoft recommends "a non-production network for the drill", so production IPs stay free. For zone-to-zone, the test network must differ from the source VNet [9][10].
4. Check that the VM boots and the app works. Then run **Cleanup test failover** to delete the test resources.

Drills cost nothing extra in Site Recovery; you pay compute while the test VMs run [11]. The first video's advice is worth repeating: a recovery plan you have never tested is only a guess dressed up as a plan.

### Failover, commit and reprotect

In a real event you run **Failover** on the VM or recovery plan. After you verify the workload, you **Commit**. Microsoft explains that commit "isn't the end of your replication process"; you can **Re-protect** later to replicate back to the original region and fail back [11]. If you are moving for good, **Complete Migration** triggers commit and then disables replication [11].

## Worked example: an order system in West Europe

**Situation.** A mid-sized retailer runs its order system in West Europe: two web VMs, two application VMs and one SQL Server VM. Today all five are regional VMs, created without zone settings. The business wants the shop to survive a zone failure without manual work and to be back within four hours after a regional outage, with no more than 15 minutes of data loss.

**Design.**

| Tier | High availability (zone failure) | Disaster recovery (region failure) |
|---|---|---|
| Web | Recreate as a flexible scale set across zones 1, 2 and 3 behind a zone-redundant Standard load balancer | Web tier rebuilt by infrastructure as code in North Europe; no replication needed for stateless VMs |
| Application | Two VMs in different zones behind an internal load balancer | Site Recovery to North Europe, in a recovery plan group after SQL |
| SQL Server | Second SQL VM in another zone with SQL Server Always On; Site Recovery supports Always On failover management [6] | Site Recovery for the primary SQL VM to North Europe with app-consistent points every hour, plus native log backups |

**Why North Europe.** It is in the same geography, which helps with data residency [5]. Zone-to-zone DR was rejected because the requirement includes a regional outage [9]. A valid alternative for the database tier is an asynchronous Always On replica in North Europe instead of Site Recovery. Microsoft says to choose by RTO and RPO, and to combine Site Recovery with that technology's failover in the recovery plan [17].

**Cost sketch, list prices as of December 2026.** Three VMs are protected by Site Recovery (two application VMs and the primary SQL VM). At 25 USD per protected VM per month in East US list pricing, that is 75 USD per month for Site Recovery after the first 31 days, plus cache storage, replica disks and storage transactions [11][12]. West Europe prices can differ; check the pricing calculator for your region and agreement. The scale set and extra zonal VMs cost what the VMs cost; inter-zone traffic is free [1].

**Drill routine.** A quarterly test failover of the whole recovery plan into an isolated VNet in North Europe. Checklist: app login works, the last order is within 15 minutes of the drill start, extensions are reinstalled.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| "We are in a region with zones, so we are covered" | VMs were created regional or all in one zone; one zone failure takes the app down | Pin two or more instances to different zones; check each resource's zone setting [1][2] |
| Comparing zone numbers across subscriptions | Two "zone 1" deployments sit in the same physical zone | Check `availabilityZoneMappings` per subscription [1][7] |
| Trusting the region pair as DR | Nothing fails over; GRS data waits for Microsoft-managed failover | Build your own DR with Site Recovery or a multi-region design [5] |
| Using replication as backup | Ransomware encryption replicates to the target within minutes | Keep Azure Backup with immutability next to Site Recovery [14] |
| Never running a test failover | Missing extensions, wrong IPs or quotas surface during the real outage | Quarterly drills in an isolated network [10] |
| Forgetting the public load balancer | Failed-over web VMs are unreachable | Pre-create load balancers and public IPs in the target; attach with runbooks [8] |

## Limits and licensing (as of December 2026)

- **Pricing.** Each protected instance is free for its first 31 days. You still pay for storage, transactions and data transfer during that period, and for compute after a failover [11][13]. The Azure retail price list shows 25 USD per month per "VM Replicated to Azure" in East US [12]. Cache storage is charged separately [11]. There is no separate charge for drills beyond compute [11].
- **Retention and churn.** Up to 15 days of recovery points with managed disks [11]; 54 MB/s per VM in normal churn mode [8].
- **Zone-to-zone regions.** A limited list; regions without zones cannot use it [9].
- **Not replicated.** Extensions, Azure RBAC assignments on the VM and public load balancers [8].
- **Zone resilience for single VMs.** The feature to move a zonal VM to another zone during an outage is in preview, and it is a manual action [2].
- **Management experience.** Microsoft's at-scale view for backup and DR is now called Resiliency in Azure; it "extends the capabilities previously available in Azure Business Continuity Center" [15].

## FAQ

### Are Azure availability zones enough for disaster recovery?

No. Zones protect against the failure of one zone in a region if you deploy across them. Microsoft states that "availability zones don't protect against a full-region outage" [1]. For a regional disaster you need Site Recovery to another region or your own multi-region design [2][6].

### What is the difference between zonal and zone-redundant?

A zonal resource lives in one zone you pick and fails with it. A zone-redundant resource is "replicated or distributed across multiple availability zones by the service" and keeps running if one zone fails [1]. VMs are always zonal or nonzonal; you get zone resilience by running several VMs in different zones.

### Availability set or availability zone: which should I use?

Use zones where the region supports them, because availability sets protect only within one datacenter [4]. Use availability sets in regions without zones, or when VMs need the lowest latency between them. For new designs Microsoft recommends scale sets with flexible orchestration [4].

### Does Azure fail over my VMs to the paired region automatically?

No. Microsoft writes that a region pair does not "provide automatic high availability, disaster recovery capabilities, or failover" [5]. You have to replicate and fail over yourself, for example with Site Recovery.

### How much does Azure Site Recovery cost?

Every protected VM is free for its first 31 days [13]. After that, the retail list price for Azure-to-Azure replication is 25 USD per VM per month in East US, plus cache storage, replica disks and transactions, as of December 2026 [11][12]. Prices vary by region and agreement.

### What RPO can Azure Site Recovery achieve?

Replication is continuous for Azure VMs, and crash-consistent recovery points are created every five minutes [6][7]. Failing over to the **Latest** point processes all data already sent to Site Recovery, which gives the lowest RPO [10]. Actual RPO depends on churn and network.

## Conclusion

Availability zones and Site Recovery answer different questions. Zones, used correctly, keep a workload running through the failure of one datacenter group. Site Recovery protects VMs you cannot cluster and gives you a tested way out of a region that is down. Region pairs are not a plan, and none of these replaces backup.

Your next steps:

1. List your production VMs and mark each as regional, zonal or spread across zones.
2. Check the zone mapping for every subscription that hosts related workloads.
3. Set RPO and RTO per workload with the business, then choose zones, zone-to-zone DR or region-to-region DR.
4. Enable Site Recovery for the VMs that need it and build one recovery plan per application.
5. Schedule a test failover every quarter and record the results.

Next, continue with [unit 18 on Azure Backup](https://www.m365.fm/learn/course/azure-administration-professional/azure-backup-explained/), because replication does not protect you from deleted or encrypted data. Related units: [VM scale sets](https://www.m365.fm/learn/course/azure-administration-professional/azure-vm-scale-sets/), [Load Balancer vs Application Gateway](https://www.m365.fm/learn/course/azure-administration-professional/azure-load-balancer-vs-application-gateway/) and [Azure Monitor and Log Analytics](https://www.m365.fm/learn/course/azure-administration-professional/azure-monitor-log-analytics/) for alerting on replication health. Glossary entries on m365.fm: [availability zones](https://www.m365.fm/entity/availability-zones/), [Azure region pairs](https://www.m365.fm/entity/azure-region-pairs/), [Azure Site Recovery](https://www.m365.fm/entity/azure-site-recovery/), [disaster recovery](https://www.m365.fm/entity/disaster-recovery/) and [SLA](https://www.m365.fm/entity/service-level-agreement/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Dates are the page's "last updated" date or the `ms.date` in the Microsoft Docs source where the page was read from the public MicrosoftDocs/azure-docs repository on GitHub.

1. What are availability zones? (last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview (S)
2. Reliability in Virtual Machines (last updated November 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/reliability/reliability-virtual-machines (S)
3. Availability options for Azure Virtual Machines (last updated November 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/availability (S)
4. Availability sets overview (last updated April 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/availability-set-overview (S)
5. Azure region pairs and nonpaired regions (last updated October 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/reliability/regions-paired (S)
6. About Site Recovery (ms.date September 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-overview (S, read from the GitHub source)
7. Azure to Azure disaster recovery architecture (ms.date September 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-architecture (S, read from the GitHub source)
8. Support matrix for Azure VM disaster recovery between Azure regions (ms.date November 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-support-matrix (S, read from the GitHub source)
9. Enable Azure VM disaster recovery between availability zones (ms.date November 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-how-to-enable-zone-to-zone-disaster-recovery (S, read from the GitHub source)
10. Tutorial: Run a disaster recovery drill for Azure VMs (ms.date September 8, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/site-recovery/azure-to-azure-tutorial-dr-drill (S, read from the GitHub source)
11. Azure Site Recovery general questions (FAQ; ms.date September 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-faq (S, read from the GitHub source)
12. Azure Retail Prices API, service "Azure Site Recovery", region East US (meter "VM Replicated to Azure", 25 USD per month). Microsoft. https://prices.azure.com/api/retail/prices (S)
13. Azure Site Recovery pricing (31-day free period; prices render only in the browser). Microsoft Azure. https://azure.microsoft.com/en-us/pricing/details/site-recovery/ (S)
14. What is the Azure Backup service? (ms.date September 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/backup/backup-overview (S, read from the GitHub source)
15. What is Resiliency? (ms.date November 9, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/resiliency/resiliency-overview (S, read from the GitHub source)
16. High-availability architecture and scenarios for SAP NetWeaver (last updated March 9, 2026; single-VM and availability set SLA wording). Microsoft Learn. https://learn.microsoft.com/azure/sap/workloads/sap-high-availability-architecture-scenarios (S, December 8, 2026)
17. Set up disaster recovery for SQL Server (BCDR technology table and recovery plan guidance). Microsoft Learn. https://learn.microsoft.com/en-us/azure/site-recovery/site-recovery-sql (S, December 8, 2026)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Azure blog "Expanding our DR scenarios to new zonal capabilities with Azure Site Recovery", Azure Friday "Zone to zone disaster recovery with Azure Site Recovery", Microsoft Q&A "SLA for Virtual Machines", TechNet Wiki archive "Azure VMs availability sets and availability zones".

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 17 "Availability zones and Site Recovery". Videos: x9ZylBqdQos "Azure Availability Zones Explained: The Complete Beginner's Guide" (13:47; German transcript read; no English summary in video_seo) and xTVYMUF0HB4 "Azure Site Recovery Simply Explained" (14:10; no transcript and no summary available, only the title; statements in it could not be checked).
- Video checks (x9ZylBqdQos): zone distance (within about 100 km), latency under 2 ms, East US 2 with four zones, logical vs physical zone mapping, free inter-zone traffic, availability set limits (3 fault domains, 20 update domains), 99.95% availability set SLA, region pairs not automatic DR and newer regions without pairs: all confirmed by [1][3][4][5]. "More than 70 regions" not checked (no source opened). Single-VM 99.9% with premium storage confirmed in Round A [16]; zone SLA (99.99%) still not confirmed: the SLA document is only offered as downloadable files, the index page has no figures and [2] gives no percentage; text tells readers to check the current SLA.
- Boundaries: backup only as "redundancy is not backup" (unit 18 owns Azure Backup); load balancer details only linked (unit 13); scale sets only linked (unit 8); monitoring only linked (unit 19).
- Pricing: list price from the Azure Retail Prices API (East US, USD); the pricing page shows placeholders without JavaScript. Worked example uses East US list pricing for a West Europe scenario and says so.
- Our recommendation, not from a source: the four-failures table, the worked example design, the quarterly drill routine, the common mistakes table.
- Volatile: zone-to-zone region list, churn limits, VM zone resilience preview, Resiliency naming, prices. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of x9ZylBqdQos, the title of xTVYMUF0HB4 and 15 sources opened today (Microsoft Learn pages via WebFetch, Microsoft Docs source files from the public MicrosoftDocs/azure-docs GitHub repository, Azure Retail Prices API). No pre-written source article existed for this course.
- Internal links: course page (3x), units 16 (previous), 18 (next), 8, 13, 19 (slugs from `artikel-slugs.txt`; written in parallel); entities availability-zones, azure-region-pairs, azure-site-recovery, disaster-recovery, recovery-time-objective, service-level-agreement, mirko-peters (`data/entities.json`).
- No exam codes, no certification names, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,522.

### Round A: fact check 2026-12-08

- Re-verified today against Microsoft Docs source files and the Azure Retail Prices API: Site Recovery 25 USD per "VM Replicated to Azure" per month, East US [12]; crash-consistent points every five minutes, `-ASRReplica`, port 20004 [7]; churn 54 MB/s and 500/250 MB/s, two vCPUs and 1 GiB, any two regions [8]; zone-to-zone region list, data stays in region, no ZRS disks, metro use case [9]; availability set 99.95% [4]; Resiliency extends Azure Business Continuity Center [15].
- Corrected: SLA "video check" now cites Microsoft's 99.9% single-VM premium storage wording (new source [16]) and says Learn gives no zone percentage. 99.99% across zones remains unconfirmed and is not stated as fact.
- Consistency: Site Recovery and Backup boundary, Resiliency naming and pricing method match units 18, 19 and 20.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer before the first H2; meta title 60, description 152 characters; keyword in H1, short answer and H2s; FAQ 6; course page 2x; prev (unit 16) and next (unit 18) links correct.
- Expert: worked example now says Site Recovery protects the primary SQL VM and names an asynchronous Always On replica in the DR region as the alternative, choosing by RTO and RPO (new source [17], opened today). Video-check paragraph and a redundant sentence tightened.
- Overlap: "redundancy is not backup" stays here; unit 18 now links back instead of repeating it.
- Word count (`wc -w`, H1 to end of conclusion): 4,563.
