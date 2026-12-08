# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Dedicated Host vs Isolated VMs vs Confidential VMs (56 characters) |
| Meta description | Which Azure isolation option meets which requirement: dedicated hosts, isolated VM sizes or confidential VMs. Trade-offs, costs, limits and decision guide. (155 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-dedicated-host/` |
| Main keyword | Azure Dedicated Host vs isolated VM |
| Search intent | Decision: "A requirement says single-tenant hardware or protection from the cloud operator. Which Azure option do I choose, and what does it cost me in availability, operations and money?" Audience: cloud and solution architects, security architects |
| Secondary keywords | Azure Dedicated Host architecture, isolated VM sizes Azure, Azure confidential VMs, single-tenant hardware Azure, Azure compute isolation options, dedicated host availability zones, dedicated host licensing, confidential computing vs dedicated host |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,194 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure Dedicated Host vs isolated VM vs confidential VM when to use" and "Azure isolated VM sizes dedicated host confidential computing comparison". Page one is Microsoft Learn ("Virtual machine isolation in Azure", "Azure Dedicated Hosts", "About Azure confidential VMs", "Deployment models in confidential computing"), the Microsoft Learn training unit "When to use Azure dedicated hosts", an old Microsoft Q&A thread on the difference between dedicated hosts and isolated VMs, and tutorial sites.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Virtual machine isolation in Azure" (September 2026) | list of isolated sizes, retirement policy, a three-line FAQ comparing all three options | the comparison is one paragraph; no decision criteria, no cost or availability view |
| Learn "Azure Dedicated Hosts" (September 2026) | host groups, maintenance control, billing, quotas | does not mention isolated VM sizes or confidential VMs |
| Learn confidential computing pages (June to November 2026) | threat model, sizes, limitations | does not compare with physical isolation |
| Training unit "When to use Azure dedicated hosts" | benefits list | no "when not to", no alternatives |
| Microsoft Q&A and tutorial sites | short answers | outdated size lists, no sources |

**Gaps this article fills:** Nobody starts from the requirement. This article maps typical requirement wording (single-tenant hardware, data in use, licensing, maintenance windows) to the right option, compares dedicated hosts, isolated VM sizes, confidential VMs and other single-tenant choices in one table, and shows the trade-offs in availability design, lifecycle and cost. The setup steps for dedicated hosts (host groups, portal path, quotas) are in the Azure Administration course and only linked.

---

# Azure Dedicated Host vs Isolated VMs vs Confidential VMs: Choosing the Right Isolation

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Choose by the threat or rule you must satisfy. Azure Dedicated Host gives your subscription whole physical servers that can run many of your VMs, with control over placement and maintenance timing [2]. Isolated VM sizes give one large VM a whole server, with no host to manage, at roughly a 10% premium [1]. Confidential VMs do not give you your own hardware; they use hardware-based encryption so the hypervisor and host administrators cannot read your VM's memory [1][5]. If the requirement is "no other customer on my server", look at the first two. If it is "the cloud operator must not see my data in use", you need confidential computing.

> **Key takeaways**
> - Every Azure VM is already isolated from other customers by the hypervisor and the host OS [3]. Physical isolation is an extra layer for compliance, licensing or control, not a fix for weak workload security.
> - Microsoft's own one-line comparison: isolated VMs dedicate a server to one VM, dedicated hosts dedicate a server to many VMs of one customer, confidential VMs protect data "without requiring physical isolation" [1].
> - Dedicated hosts are billed per host, whether you run one VM or twenty [2]. Utilization is the main cost lever.
> - Dedicated hosts do not support live migration, and a host group lives in one availability zone [2]. You design for host failure yourself.
> - Isolated VM sizes are tied to a hardware generation. Azure gives 12 months notice before an isolated size is retired [1].
> - Confidential VMs, as of December 2026, do not support Azure Site Recovery, accelerated networking or live migration, and Azure Backup support is in preview [4].

> **About this unit:** This is unit 8 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit is about the decision: when compliance or licensing needs single-tenant hardware, and which isolation option fits. How to create host groups and hosts step by step is in the Azure Administration course article [Azure Image Builder and Azure Dedicated Host](https://www.m365.fm/learn/course/azure-administration-professional/azure-image-builder-dedicated-host/). The previous unit covered [hybrid and edge architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-arc-hybrid-architecture/); the next covers [backup, Site Recovery and BCDR](https://www.m365.fm/learn/course/azure-architecture-professional/azure-backup-site-recovery-bcdr/).

## Start with the requirement, not the product

The video in this unit, "Azure Dedicated Host Simply Explained", uses an office building: a normal VM is a locked office in a shared building, a dedicated host is a whole floor for your company. It also names the three reasons organizations ask for this: a regulation or customer contract that demands proof that no other customer runs on the server, software licenses that are counted per physical server, and control over placement and maintenance. All three are real. But architects often hear a fourth, vaguer one: "we want more security." That one needs a closer look, because it usually hides a specific threat.

Before you choose, write down which of these the requirement actually says:

| Requirement wording | What it really protects against | Option family |
|---|---|---|
| "Dedicated or single-tenant hardware", "no co-location with other customers" | Other cloud customers on the same physical server | Dedicated host or isolated VM size |
| "Protect data in use", "cloud provider must not access data in memory" | Cloud operator, hypervisor, host administrators | Confidential VMs or confidential services |
| "Licenses are assigned per physical core or per physical server" | Licensing cost and compliance | Dedicated host |
| "We decide when platform maintenance happens" | Unplanned pauses during critical windows | Dedicated host with maintenance control |
| "We control the hypervisor" or "we run VMware" | Platform compatibility and operations | Azure VMware Solution |
| "Keys in single-tenant HSMs" | Key custody | Key Vault Managed HSM |

The last two rows are not the topic of this unit, but they come up in the same workshops. Azure VMware Solution builds vSphere clusters "from dedicated bare-metal Azure infrastructure" with a minimum of three hosts [9]. Key Vault Managed HSM is "a single-tenant, standards-compliant HSM service for key protection" [6].

## What Azure isolates by default

Physical isolation is an extra layer on top of a strong default. Microsoft's "Isolation in the Azure public cloud" explains the baseline [3]:

- All customer code runs in Hyper-V virtual machines. "The hypervisor and root operating system manage the isolation of the root VM from the guest VMs and the isolation of the guest VMs from one another."
- The Azure hypervisor "acts like a microkernel" and passes hardware access through a shared-memory interface called VM Bus, which "prevents users from obtaining raw read, write, or execute access to the system."
- Network packet filters in the hypervisor and host OS stop VMs from sending spoofed traffic or receiving traffic not addressed to them.

So a normal VM is already separated from other customers. The video makes the same point when it says the virtualization layer keeps each customer's OS, files, memory and network traffic apart. Physical isolation answers the question "can you prove no one else is on this server?", which matters for auditors and some contracts. It does not answer "is my workload secure?". Patching, identity, network rules and data protection stay your job on every option in this article.

The Well-Architected Framework's segmentation guidance adds a warning for architects. Isolation has a price: "Resource isolation might result in an increase in total cost of ownership (TCO)," and "Segmentation introduces complexity because there's overhead in management" [8]. Choose the smallest isolation that satisfies the requirement.

## Dedicated host vs isolated VM vs confidential VM compared

Microsoft's isolation page answers the question in three sentences: "Isolated VMs run on a single physical server dedicated exclusively for one VM for strict compliance and isolation. Dedicated Hosts reserve an entire physical host for multiple VMs belonging to a single customer, giving full control on VM placement and maintenance scheduling. Confidential VMs use hardware-based encryption to protect data without requiring physical isolation" [1]. The table expands this for architecture decisions.

| Criterion | Isolated VM size | Azure Dedicated Host | Confidential VM |
|---|---|---|---|
| What is dedicated | One server for one VM [1] | One or more servers for one subscription [2] | Nothing physical; a hardware-enforced boundary around the VM [4] |
| Protects against co-tenant on the same server | Yes [1] | Yes, "No other customer's VMs will be placed on your hosts" [2] | No physical guarantee; memory is encrypted [5] |
| Protects data in use from host and hypervisor administrators | No | No | Yes, "the host administrator can't access it without authorization," including the hypervisor [5] |
| Protects from your own VM admins | No | No | No. "VM admins, apps, and other services running inside the VM operate beyond the protected boundaries" [5] |
| Placement control | None beyond the VM | Choose host and fault domain, or automatic placement [2] | None |
| Maintenance control | Standard | Maintenance Control with a 35-day rolling window [2] | Standard |
| Billing unit | Per VM, roughly 10% premium over non-isolated sizes [1] | Per host, "regardless how many VMs are deployed" [2] | Per VM size; encrypted OS disks cost more since March 30, 2026 [4] |
| Size choice | A short list of very large sizes (E, M, HB, HX, NC, ND and others) [1] | VM sizes of one family per host SKU [2] | DCasv5/v6, DCesv6, ECasv5/v6, ECesv6 and NCCadsH100v5 series [4] |
| Physical core licensing | No | Yes, Azure Hybrid Benefit at host level [2][13] | No |
| Live migration | Standard platform behavior | Not supported; failed hosts are healed to a new node [2] | Not supported [4] |
| Lifecycle risk | Retired with its hardware generation, 12 months notice [1] | Host size and type fixed after creation [10] | Disk encryption settings fixed after deployment [4] |

### Isolated VM sizes

Isolated sizes are the simplest form of physical isolation. "Utilizing an isolated size guarantees that your virtual machine is the only one running on that specific server instance" [1]. There is no host group, no host resource, no capacity planning. You pick a size from the list and deploy.

The catch is the size list. As of December 2026 it contains very large sizes only, for example Standard_E104i_v5, Standard_E192is_v6, M-series with 832 vCPUs, and HPC and GPU sizes such as HB176rs_v4 and ND96isr_H100_v5 [1]. If your workload needs 8 vCPUs, an isolated size is the wrong tool. Microsoft notes that you can subdivide an isolated VM with nested virtualization [3], but then you run your own hypervisor layer inside Azure, which most teams do not want to operate.

The second catch is lifetime. "Isolated VM sizes have a limited lifespan that is tied to the lifetime of the hardware they run on" [1]. Azure sends reminders 12 months before deprecation and proposes a replacement. Sizes with an "i" in their name are deprecated entirely; for sizes published as isolated without an "i", only the isolation feature is retired [1]. For example, the M192i*_v2 sizes are announced for retirement on March 31, 2027 [1]. Put isolated sizes on your lifecycle calendar the day you deploy them.

### Azure Dedicated Host

A dedicated host is "a service that provides physical servers able to host one or more virtual machines assigned to one Azure subscription" [2]. You get hardware isolation for many VMs of one VM family, placement control, maintenance timing and host-level licensing. In return you take on capacity planning and availability design that Azure normally does for you. Those two topics are covered in their own sections below.

Note what is not dedicated. Dedicated hosts "are deployed in the same data centers and share the same network and underlying storage infrastructure as other, non-isolated hosts" [2][3]. If a requirement says "dedicated network" or "dedicated storage", a dedicated host alone does not meet it.

### Confidential VMs

Confidential computing protects "data in use by performing computation in a hardware-based, attested Trusted Execution Environment" [7]. Azure confidential VMs use AMD SEV-SNP or Intel TDX and create "a hardware-enforced boundary between your workload and the virtualization stack" [4][6]. Microsoft states that "when Azure confidential computing is enabled and properly configured, Microsoft can't access unencrypted customer data" [7].

What you get, according to Microsoft [4]:

- hardware-based isolation between VMs, hypervisor and host management code,
- attestation before the VM starts, so a VM boots only on verified hardware and settings,
- optional confidential OS disk encryption with platform-managed or customer-managed keys,
- secure key release bound to successful attestation and a dedicated vTPM.

The protection depends on configuration. Microsoft says that "protection levels differ based on your configuration and preferences," for example when Microsoft manages the encryption keys for convenience [4]. If the requirement is "the cloud operator must never hold our keys", the design must use customer-managed keys and attestation-bound key release, and you must document that choice.

Confidential computing is not only a VM topic. As of December 2026 Microsoft lists confidential AKS worker nodes and confidential containers on Azure Container Instances as generally available, and confidential options for services such as Azure Database for PostgreSQL, SQL Server on confidential VMs, Azure AI Search, Service Bus Premium and Event Hubs Dedicated [6]. If the workload can be PaaS, a confidential service may be simpler than a confidential VM fleet.

## Designing Azure Dedicated Host deployments for availability

The [administration article](https://www.m365.fm/learn/course/azure-administration-professional/azure-image-builder-dedicated-host/) shows how to create host groups and hosts. Here are the design rules that follow from the platform facts.

**One host group per zone.** "A host group is created in a single availability zone... To achieve high availability across zones, you need to create multiple host groups (one per zone) and spread your hosts between them accordingly" [2]. A zone-redundant application on dedicated hosts needs at least two host groups and at least two hosts. That doubles the minimum cost before any VM runs.

**Fault domains are local to a group.** "Fault domains are scoped to the host group. You shouldn't make any assumption on anti-affinity between two host groups (unless they are in different availability zones)" [2]. Also, "having the same fault domain for two hosts doesn't mean they are in proximity with each other" [2]. In regions without zones, spread hosts across fault domains in one group.

**No live migration.** "As of today, Azure dedicated hosts do not support live migration and in case of a hardware failure, we service heal the host to a different node" [2]. On shared hardware, many maintenance events are invisible. On a dedicated host, a hardware failure restarts your VMs. The application must survive the loss of one host.

**Keep N+1 capacity.** This is our recommendation, derived from the points above: if you run two hosts per zone, size the VMs so that one host can carry the critical load when the other is being healed. Otherwise "dedicated" turns into "single point of failure."

**Maintenance control is a timing tool.** Maintenance Control lets you "skip regular platform updates scheduled on their dedicated hosts, then apply it at the time of their choice within a 35-day rolling window" [2]. Use it to move maintenance out of critical business windows, such as month-end closing. It is not a way to avoid maintenance.

**Automatic placement has limits.** With automatic placement you cannot redeploy a VM, and some series, including DCv2, Lsv2, NVasv4, NVsv3, Msv2 and M-series, cannot be used [2]. If your design depends on one of those series, check this early.

The topic of zones, SLAs and failure testing continues in the unit on [SLA, resilience and chaos engineering](https://www.m365.fm/learn/course/azure-architecture-professional/azure-sla-resilience-chaos/).

## The Azure Dedicated Host cost model

Dedicated host billing turns the usual VM cost model around. "Users are charged per dedicated host, regardless how many VMs are deployed," and VMs on the host show on the bill at a price of 0 [2]. Billing starts "as soon as you provision the host irrespective of the number of Azure VMs running on the host" [11]. Software licenses, storage and networking are billed separately [2].

That makes three numbers decisive:

1. **Utilization.** The video calls the empty host the expensive mistake: a whole floor rented for a team that fills two rooms. Your cost per VM falls as you place more compatible VMs on the host, and rises when the host is half empty.
2. **Licensing.** With Azure Hybrid Benefit at host level you "license all available physical cores and enjoy unlimited virtualization (up to the max vCPUs supported by the host)" with SQL Server Enterprise, and Windows Server Datacenter customers get the same unlimited virtualization when they license the entire host [13]. For estates with many Windows Server or SQL Server VMs and existing licenses, this can change the comparison with shared VMs. The details and the October 1, 2019 rule are in the [administration article](https://www.m365.fm/learn/course/azure-administration-professional/azure-image-builder-dedicated-host/); check them with your licensing partner.
3. **Commitment.** One- or three-year reservations exist for hosts [11]. A host reservation commits you to a host type in a region; see the unit on [savings plans vs reservations](https://www.m365.fm/learn/course/azure-architecture-professional/azure-savings-plans-vs-reservations/) for how to judge that.

Compare this with the alternatives. Isolated VM sizes cost "roughly 10% higher" than the non-isolated size [1], with no utilization risk, but only for very large VMs. Confidential VMs are priced per size, plus the VM guest state disk and, since March 30, 2026, higher costs for encrypted OS disks [4].

A simple way to compare (our method): for each option, calculate the monthly cost for the full set of VMs that must be isolated, including the minimum number of hosts for your availability design, license credits you can apply, and one host of headroom. Then divide by the number of VMs. The result is often clear: dedicated hosts win when you fill them with licensed Windows Server or SQL Server VMs, and lose when you isolate a handful of small VMs. The [FinOps unit](https://www.m365.fm/learn/course/azure-architecture-professional/finops-azure-cost-management/) shows how to track that utilization after go-live.

## Well-Architected trade-offs

| Pillar | Dedicated host | Isolated VM size | Confidential VM |
|---|---|---|---|
| Security | Physical isolation from other customers [2]; no protection from operator access to memory | Physical isolation for one VM [1] | Data in use protected from host and hypervisor [5]; your own admins remain trusted [5] |
| Reliability | No live migration, host groups per zone, you design spread and headroom [2] | Standard VM behavior; plan for size retirement [1] | No live migration, no Azure Site Recovery, Backup in preview [4] |
| Cost | Per host, utilization risk, licensing upside [2][13] | About 10% premium [1] | Size price plus disk encryption costs [4] |
| Operational excellence | Capacity planning, host lifecycle, maintenance windows | Lifecycle calendar for deprecation [1] | Attestation, key management, settings fixed at deployment [4] |
| Performance | Hosts can help workloads that benefit "from low latency and high throughput on the host machine" [10]; no accelerated networking on dedicated hosts (see administration article) | Large dedicated server | Accelerated networking not supported [4] |

The general rule from the segmentation guidance applies: more isolation means more cost and complexity [8]. Use the strongest option only for the workloads whose requirement demands it, not for the whole estate.

## Combining options

Some requirements need more than one layer. Typical combinations, as design patterns (our recommendation):

- **Regulated database with licensing pressure:** dedicated hosts for SQL Server Enterprise VMs with Azure Hybrid Benefit, plus customer-managed keys for disk encryption, plus private endpoints. See the unit on [Private Link and private endpoints](https://www.m365.fm/learn/course/azure-architecture-professional/azure-private-link-private-endpoints/).
- **Data in use from external partners:** confidential VMs or confidential containers with attestation-bound key release, keys in Key Vault Managed HSM [4][6].
- **AI on sensitive data:** confidential GPU VMs (NCCadsH100v5) where available, instead of an isolated GPU size [4][6].

If a requirement needs both single-tenant hardware and data-in-use protection, there are two ways as of December 2026. The dedicated host SKUs DCasv5-Type1 and DCadsv5-Type1 run the DCasv5 and DCadsv5 confidential VM series [12][4]. The isolated sizes Standard_EC96ias_v5 and Standard_EC96iads_v5 come from the confidential ECasv5 and ECadsv5 series [1][4]. Check regional availability before you promise either.

## Worked example: a bank with three requirements

**Situation (illustrative).** A bank moves three workloads to Azure. The security team's requirements document says: "core banking database on dedicated hardware", "fraud model scoring must protect customer data in use from the provider", and "reporting servers as cheap as possible".

**Workload 1: core banking database.** Twelve SQL Server Enterprise VMs from one VM family, licensed with Software Assurance. The requirement names dedicated hardware, and the licenses favor host-level licensing [13]. Design: two host groups in zones 1 and 2, two hosts each, VMs spread so that each zone can run the critical load on one host [2]. Maintenance Control moves updates out of the month-end window [2]. The cost model compares this with shared VMs plus per-VM licensing and includes one host of headroom per zone.

**Workload 2: fraud scoring.** The requirement is about data in use, not about co-tenants. A dedicated host would not meet it, because host administrators and the hypervisor would still be trusted. Design: confidential VMs from the DCesv6 series with confidential OS disk encryption and customer-managed keys [4]. Because confidential VMs do not support Azure Site Recovery [4], the DR design redeploys from infrastructure as code into a second region, and the data tier replicates at the application level. This is covered in the [BCDR unit](https://www.m365.fm/learn/course/azure-architecture-professional/azure-backup-site-recovery-bcdr/).

**Workload 3: reporting servers.** No isolation requirement. Standard VMs with the platform's default isolation [3]. Putting them on the database hosts "because there is room" was considered and rejected: it would mix lifecycle and maintenance windows of unrelated workloads.

**Result.** Each requirement got its matching option, and the bank avoided placing everything on dedicated hosts by default.

## Common mistakes

| Mistake | Why it hurts | Better |
|---|---|---|
| Using a dedicated host to meet a "data in use" requirement | Host and hypervisor remain trusted | Confidential computing [5] |
| Assuming a confidential VM protects from your own admins | Admins inside the VM are outside the boundary [5] | Least privilege and PIM for VM admins |
| One host group for a zone-redundant app | A host group lives in one zone [2] | One host group per zone |
| No headroom across hosts | No live migration; a host failure restarts VMs [2] | N+1 hosts per zone for critical workloads |
| Half-empty hosts | Billing per host [2] | Model utilization before provisioning |
| Isolated size for a small workload | Only very large sizes exist [1] | Dedicated host or normal VM |
| Forgetting isolated size retirement | Sizes retire with their hardware [1] | Lifecycle calendar, 12-month notice |
| Assuming a dedicated network or storage | Hosts share network and storage infrastructure [2] | Add network controls; state this to auditors |
| Planning Site Recovery for confidential VMs | Not supported [4] | Redeploy-based DR |

## Limits and licensing to know (as of December 2026)

- **Dedicated hosts:** billed per host from provisioning [2][11]; host size and type cannot change after provisioning [10]; no live migration [2]; one host group per availability zone [2]; default dedicated host quota 3,000 vCPUs per region, none for free trial and MSDN subscriptions [2]; Maintenance Control window of 35 days [2].
- **Isolated VM sizes:** roughly 10% premium [1]; 12 months notice before retirement [1]; M192i*_v2 isolated sizes announced for retirement on March 31, 2027 [1].
- **Confidential VMs:** supported sizes DCasv5, DCadsv5, DCasv6, DCadsv6, DCesv6, DCedsv6, ECasv5, ECadsv5, ECasv6, ECadsv6, ECesv6, ECedsv6 and NCCadsH100v5 [4]; no Azure Site Recovery, accelerated networking or live migration, limited Azure Compute Gallery support, Azure Backup in public preview [4]; confidential OS disk encryption settings cannot be changed after deployment [4]; available in specific regions only [4].
- **Licensing:** with host-level Azure Hybrid Benefit, license all available physical cores of a host; unlimited virtualization with Windows Server Datacenter or SQL Server Enterprise with Software Assurance or subscription [13].

## FAQ

### What is the difference between Azure Dedicated Host and isolated VMs?

An isolated VM size gives one VM a whole physical server. A dedicated host gives your subscription a whole server on which you place many VMs of one family, with control over placement and maintenance [1][2].

### Is a confidential VM more secure than a dedicated host?

They protect against different things. A dedicated host keeps other customers off your server. A confidential VM protects data in memory from the hypervisor and host administrators, without physical isolation [1][5]. Pick by the threat in your requirement.

### When should I use Azure Dedicated Host?

When a rule or contract demands single-tenant hardware for many VMs, when physical core licensing makes it cheaper, or when you must control maintenance timing [2][10]. Not for a few small VMs or for "more security" in general.

### Do isolated VMs cost more?

Yes. Microsoft states the premium is roughly 10% over the non-isolated size [1].

### Do Azure dedicated hosts support availability zones?

Yes, but a host group lives in one zone. For zone redundancy, create one host group per zone and spread hosts across them [2].

### Can my VM admins see data in a confidential VM?

Yes. Confidential VMs protect against the cloud operator and the virtualization stack. Admins, apps and services inside the VM are outside the protected boundary [5].

### Do confidential VMs support Azure Site Recovery?

No, as of December 2026. Azure Backup support for confidential VMs is in public preview [4].

## Conclusion and next steps

Physical isolation in Azure is a requirement-driven choice. Isolated VM sizes are the simple answer for one very large VM. Dedicated hosts fit many VMs of one family that need single-tenant hardware, host-level licensing or maintenance control, but you take on capacity and availability design. Confidential VMs answer a different question: protecting data in use from the operator, without physical isolation. All three sit on top of Azure's default hypervisor isolation, and none of them replaces patching, identity and network security.

Next steps:

1. Rewrite vague "more security" requirements into one of the requirement rows in this article.
2. For each isolated workload, record the option chosen and why.
3. Model dedicated host cost per VM with your real VM list, licenses and headroom.
4. Put isolated size retirements and host refresh on your lifecycle calendar.

Continue with [unit 9 on backup, Site Recovery and BCDR](https://www.m365.fm/learn/course/azure-architecture-professional/azure-backup-site-recovery-bcdr/), or go back to [unit 7 on hybrid and edge architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-arc-hybrid-architecture/). For setup steps, read the administration article [Azure Image Builder and Azure Dedicated Host](https://www.m365.fm/learn/course/azure-administration-professional/azure-image-builder-dedicated-host/). Glossary entries on m365.fm: [Azure Dedicated Host](https://www.m365.fm/entity/azure-dedicated-host/), [confidential computing](https://www.m365.fm/entity/confidential-computing/), [Azure Hybrid Benefit](https://www.m365.fm/entity/azure-hybrid-benefit/), [Azure VMware Solution](https://www.m365.fm/entity/azure-vmware-solution/) and [Azure Key Vault](https://www.m365.fm/entity/azure-key-vault/). The full course is on the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page or in the page's source file on GitHub (MicrosoftDocs).

1. Virtual machine isolation in Azure (last updated September 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/isolation (S)
2. Azure Dedicated Hosts (last updated September 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/dedicated-hosts (S)
3. Isolation in the Azure public cloud (ms.date May 5, 2026). Microsoft Learn, read from the MicrosoftDocs azure-docs source file. https://learn.microsoft.com/en-us/azure/security/fundamentals/isolation-choices (S)
4. About Azure confidential VMs (ms.date June 30, 2026). Microsoft Learn, read from the MicrosoftDocs azure-docs source file. https://learn.microsoft.com/en-us/azure/confidential-computing/confidential-vm-overview (S)
5. Deployment models in confidential computing (last updated October 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/confidential-computing/confidential-computing-deployment-models (S)
6. Azure confidential computing offerings (ms.date November 23, 2026). Microsoft Learn, read from the MicrosoftDocs azure-docs source file. https://learn.microsoft.com/en-us/azure/confidential-computing/overview-azure-products (S)
7. What is confidential computing? (ms.date June 30, 2026). Microsoft Learn, read from the MicrosoftDocs azure-docs source file. https://learn.microsoft.com/en-us/azure/confidential-computing/overview (S)
8. Architecture strategies for building a segmentation strategy (last updated September 25, 2025). Azure Well-Architected Framework, Microsoft Learn. https://learn.microsoft.com/en-us/azure/well-architected/security/segmentation (S)
9. What is Azure VMware Solution? (ms.date November 3, 2026). Microsoft Learn, read from the MicrosoftDocs azure-docs source file. https://learn.microsoft.com/en-us/azure/azure-vmware/introduction (S)
10. When to use Azure dedicated hosts (training module unit). Microsoft Learn. https://learn.microsoft.com/en-us/training/modules/intro-to-azure-dedicated-hosts/4-when-to-use-azure-dedicated-hosts (S)
11. Azure Dedicated Host pricing. microsoft.com. https://azure.microsoft.com/pricing/details/virtual-machines/dedicated-host/ (S)
12. General purpose Azure Dedicated Host SKUs (last updated September 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/dedicated-host-general-purpose-skus (S)
13. Run SQL Server VM on an Azure Dedicated Host, sections "Licensing" and "FAQ" (last updated July 10, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-sql/virtual-machines/windows/dedicated-host (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Q&A "What is the difference between Azure Host Dedicated and Azure VM Isolation?", Tech Community (Microsoft Mechanics) "Set up and manage Azure Dedicated Host", devopsschool.com "Azure Dedicated Host Tutorial", docs.azure.cn "Virtual machine sizes that provide isolation in Azure".

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 8 "Isolation with dedicated hosts". Video: mnPgXJrCpno "Azure Dedicated Host Simply Explained" (19:41; German transcript read in parts, no English summary). The office-floor analogy, the three reasons (compliance proof, licensing, placement) and the "empty host" cost warning are taken from the video and match [2] and [11]. Nothing outdated found in the parts read. The same video is used in Azure Administration Professional unit 9.
- Boundaries: host group and host creation, portal path, quotas in detail, accelerated networking and Ultra Disk limits, and the licensing details (October 1, 2019 rule) are in the administration article `azure-image-builder-dedicated-host` and only linked. BCDR (unit 9), SLA and resilience (unit 10), Private Link (unit 14), FinOps (unit 5) and reservations (unit 6) are only linked.
- Our recommendation, not from a source: requirement wording table, N+1 hosts per zone, cost comparison method, combination patterns, worked example (illustrative), common mistakes.
- Round A: confidential VM series are offered as dedicated host SKUs (DCasv5-Type1, DCadsv5-Type1) [12]; text updated.
- Volatile: isolated size list and retirements, confidential VM sizes and feature support (Backup preview), confidential services list (Ignite 2026 updates), disk encryption pricing. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcript of mnPgXJrCpno and 11 sources opened today. Sources [1], [2], [5], [8], [10], [11] via WebFetch; [3], [4], [6], [7], [9] from the MicrosoftDocs azure-docs GitHub source files (raw.githubusercontent.com). No pre-written source article existed for this course.
- Internal links: course page (3x), units 7 (previous), 9 (next), 5, 6, 10, 14 (slugs from `artikel-slugs.txt`, written in parallel); Azure Administration Professional unit 9 (`azure-image-builder-dedicated-host`); entities azure-dedicated-host, confidential-computing, azure-hybrid-benefit, azure-vmware-solution, azure-key-vault, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,151.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked [1] (isolation source file), [2] (WebFetch), [4] and [6] (source files), [11] (WebFetch).
- Confidential VM series on dedicated hosts: the open point is resolved. DCasv5-Type1 and DCadsv5-Type1 host SKUs run the DCasv5 and DCadsv5 confidential series [12]; isolated sizes EC96ias_v5 and EC96iads_v5 come from the confidential ECasv5/ECadsv5 series [1]. "Combining options" updated.
- The licensing quotes were attributed to the pricing page [11], which no longer shows them; replaced with the Learn page on SQL Server VMs on Dedicated Host [13] (host-level Hybrid Benefit, unlimited virtualization for Windows Server Datacenter and SQL Server Enterprise).
- Confirmed: no live migration, one zone per host group, 35-day maintenance window, 3,000 vCPU quota, automatic placement exclusions [2]; 10% isolated premium, 12-month notice, M192i*_v2 retirement March 31, 2027 [1]; confidential VM limits (no Site Recovery, accelerated networking or live migration; Backup in public preview; encrypted OS disk pricing since March 30, 2026) [4].
- Word count (`wc -w`, H1 to end of conclusion): 4,184.

### Round B: critic/SEO/expert 2026-12-08

- H2s renamed for the keyword: "Dedicated host vs isolated VM vs confidential VM compared", "Designing Azure Dedicated Host deployments for availability", "The Azure Dedicated Host cost model".
- Checked: short answer answers "which isolation option" before the first H2; meta title 56, description 155 characters; prev (unit 7) and next (unit 9) links correct; course page twice; FAQ 7; setup steps stay in the administration article (linked, not repeated).
- Expert: no errors found. The "no accelerated networking on dedicated hosts" statement matches the fact-checked administration article.
- Word count (`wc -w`, H1 to end of conclusion): 4,194.
- No exam codes, no certification names, no em dashes, no YouTube links.
