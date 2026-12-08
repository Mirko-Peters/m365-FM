# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Arc vs Azure Local: Hybrid Server Admin Guide (51 characters) |
| Meta description | Azure Arc vs Azure Local explained for admins: onboarding, costs, ESUs, hardware, and where Entra Domain Services fits for legacy apps. (135 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-arc-azure-local/` |
| Main keyword | Azure Arc vs Azure Local |
| Search intent | Comparative with a practical follow-up: "What is the difference between Azure Arc and Azure Local, which one do I need for my on-premises servers, and what does it cost?" Audience: Azure and Windows Server admins who run servers outside Azure or move legacy apps into Azure |
| Secondary keywords | Azure Arc-enabled servers, Connected Machine agent, onboard server to Azure Arc, Azure Local pricing, Azure Local requirements, Windows Server Management enabled by Azure Arc, Extended Security Updates Azure Arc, Microsoft Entra Domain Services legacy apps, hybrid Azure management |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,578 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Azure Arc vs Azure Local difference". Page one shows the azure.microsoft.com Azure Local product pages, Microsoft Learn pages on Azure Local VM management, a news explainer from The Register (January 2025) and a community post on m365.fm that clarifies the naming.

| Page | Strengths | Gaps |
|---|---|---|
| azure.microsoft.com Azure Local product page | positioning, use cases | marketing level, no admin steps, no Arc-only option |
| Microsoft Learn Azure Local VM management pages | exact procedures for VMs on Azure Local | assume you already chose Azure Local; nothing on plain Arc servers |
| The Register explainer (January 2025) | good history of the rename from Azure Stack HCI | dated, no pricing tiers, no 2026 changes |
| Community naming post | clears up the confusion between the two names | short, no onboarding steps, no costs |

**Gaps this article fills:** Most pages describe one product. Admins need the decision: Arc is a management layer for servers you already have, Azure Local is a hardware-plus-software platform you buy and run. This article puts both side by side, shows the onboarding path for Arc-enabled servers, lists what is free and what is billed as of December 2026 (including the end of Windows Server 2012 ESUs in October 2026), gives the Azure Local hardware and pricing basics, and explains where Microsoft Entra Domain Services fits when legacy apps move into Azure. Patching with Update Manager is unit 10 and monitoring is unit 19, so they are only touched here.

---

# Azure Arc vs Azure Local: Manage Hybrid Servers from Azure and Keep Legacy Apps Running

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Azure Arc is a management layer. You install the Connected Machine agent on servers you already run outside Azure, and they appear as Azure resources that you govern with RBAC, Policy, tags, Defender and Update Manager [1][2]. Azure Local is an infrastructure platform. You buy validated hardware, deploy Microsoft's hyperconverged software, pay per physical core and run VMs and containers on-premises, managed through Arc [7][9]. Arc is the answer for most existing servers; Azure Local is for workloads that must stay on-site on new hardware. For legacy apps that move into Azure but still need a Windows domain, use Microsoft Entra Domain Services [12].

> **Key takeaways**
> - Arc projects a server into Azure. It does not move it, host it or virtualize it [2].
> - The Arc control plane (management groups, tags, Resource Graph, RBAC, templates and extensions) costs nothing extra. Services you add on top, such as Defender for Cloud or Azure Monitor, are billed at their own rates [1].
> - With active Software Assurance or Windows Server pay-as-you-go, Windows Server Management enabled by Azure Arc adds Update Manager, Machine Configuration, Change Tracking and more at no extra cost, as of December 2026 [5].
> - Windows Server 2012 and 2012 R2 ESUs through Arc ended on October 13, 2026. Arc now offers ESU licenses for Windows Server 2016 [6].
> - Azure Local is billed per physical core, has a 60-day free trial, and must connect to Azure at least once every 30 days for billing [9][10].
> - Microsoft Entra Domain Services gives Azure VMs a managed domain (domain join, Group Policy, LDAP, Kerberos, NTLM) without your own domain controllers, but no domain admin rights and no schema changes [12][14].

> **About this unit:** This is unit 11 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers hybrid operations: managing servers outside Azure, running Azure services on your own hardware, and keeping legacy domain-bound apps alive in Azure. The previous unit covered [Update Manager and Azure Automation](https://www.m365.fm/learn/course/azure-administration-professional/azure-update-manager-automation/); the next one covers [virtual networks and DNS](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-network-vnet/).

## Azure Arc vs Azure Local at a glance

The names sound like two versions of the same thing. They are not. Arc is software that connects; Azure Local is a platform that hosts. The table compares them on the points admins ask about first.

| Question | Azure Arc (Arc-enabled servers) | Azure Local |
|---|---|---|
| What is it? | A management platform that extends Azure governance to resources outside Azure [1] | "Microsoft's distributed infrastructure solution that extends Azure capabilities to customer-owned environments" [7] |
| What do you install? | The Connected Machine agent on each existing Windows or Linux server [2] | The Azure Local solution on 1 or more validated physical machines [8] |
| Hardware | Any supported physical server or VM: VMware, Hyper-V, other clouds, bare metal [2][5] | Validated nodes or integrated systems from the Azure Local catalog, TPM 2.0 and Secure Boot required [8] |
| Runs your workloads? | No. Workloads stay where they are | Yes. VMs, AKS and other Azure services run on the cluster [7][10] |
| Management | Azure portal, CLI, Policy, RBAC, extensions [1] | Same Azure tooling; Arc is "the unifying control plane" [7] |
| Pricing model | Control plane free; pay per Azure service you use [1] | Per physical core per month, plus Azure services you use [9] |
| Typical use | Govern, patch, secure and inventory servers you already have | Keep compute on-site for latency, sovereignty, outages or local AI [7] |

So the usual answer to "Arc or Local?" is "Arc first". Every Azure Local cluster uses Arc, but most Arc-enabled servers never run on Azure Local. The videos "Azure Arc Simply Explained" and "Azure Local Simply Explained" introduce both products; this article adds the 2026 details.

## What Azure Arc does for a server

Microsoft describes Arc-enabled servers like this: they let you "manage Windows and Linux physical servers and virtual machines hosted *outside* of Azure, on your corporate network or with another cloud provider" [2]. Each connected machine gets an Azure resource ID and becomes a "hybrid machine" resource in a resource group [2]. From that moment it behaves like an Azure resource for management purposes: you can tag it, scope Policy to it, grant RBAC on it and query it with Resource Graph.

What you can do with an Arc-enabled server, grouped the way Microsoft groups it [2]:

| Area | Capability |
|---|---|
| Govern | Azure Machine Configuration to audit settings inside the operating system |
| Protect | Microsoft Defender for Endpoint through Defender for Cloud; Microsoft Sentinel for security events |
| Configure | Azure Automation runbooks, Change Tracking and Inventory, Azure Update Manager, VM extensions |
| Monitor | VM insights and Azure Monitor Agent sending logs and metrics to a Log Analytics workspace |

Arc also covers Kubernetes clusters, SQL Server, Arc-enabled data services, and VMs in VMware vCenter and SCVMM, where it adds inventory and lifecycle operations from Azure at no extra cost [1].

### How the agent stays connected

The agent "sends a regular heartbeat message to the service every five minutes" [2]. If heartbeats stop, the status turns **Disconnected** within 15 to 30 minutes. After 45 days without contact a machine can become **Expired**, and then "can't be managed through Azure Arc until a server administrator disconnects and then reconnects it to Azure" [2]. The machine's managed identity credential is "valid for up to 90 days and renews every 45 days" [2].

So a DR server that stays powered off for months drops out of Arc. Check for disconnected machines monthly with Resource Graph.

### What Arc is not for

- **Azure VMs.** Don't install Arc on VMs in Azure, Azure Stack Hub or Azure Stack Edge; they already have these capabilities (testing excepted) [3].
- **Cloned machines.** If you onboard a golden image and clone it, several agents can share a source ID and behave inconsistently. Microsoft recommends onboarding with automation after cloning or restoring [3]. Frequent HTTP 429 errors or flapping status are a typical symptom [2].
- **Moving workloads.** Arc migrates nothing; that is [unit 20 on Azure Migrate and Lighthouse](https://www.m365.fm/learn/course/azure-administration-professional/azure-migrate-lighthouse/).

## Onboard servers to Azure Arc: step by step

Onboarding one server takes minutes. Onboarding 500 needs a plan for permissions, network and naming. Here is the order that works.

### 1. Prepare the subscription

Register the resource providers **Microsoft.HybridCompute**, **Microsoft.GuestConfiguration** and **Microsoft.HybridConnectivity**. Add **Microsoft.AzureArcData** if you will Arc-enable SQL Server, and **Microsoft.Compute** for Update Manager and automatic extension upgrades [3].

Create a resource group per site or business unit and pick the region closest to the servers. Metadata such as OS version, computer name and FQDN "stays within the region the customer deploys the service instance in" [2].

### 2. Grant least-privilege roles

| Task | Role |
|---|---|
| Onboard machines | Azure Connected Machine Onboarding (or Contributor) on the resource group [3] |
| Read, change or delete Arc machines | Azure Connected Machine Resource Administrator [3] |
| Generate the onboarding script in the portal | Reader on the resource group, in addition [3] |

For at-scale onboarding, use a service principal with only the onboarding role, never a Contributor secret. Role design is covered in [unit 2 on Azure RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-rbac-explained/).

### 3. Open the network path

The agent "securely communicates outbound to Azure Arc over TCP port 443" [4]. The network requirements page lists no inbound ports [4]. Your options, from simplest to strictest:

| Option | When to use |
|---|---|
| Direct outbound HTTPS to the listed endpoints | Small sites with a normal internet breakout |
| Proxy server | Networks that force all web traffic through a proxy; the agent supports it, but not a Log Analytics gateway as proxy [4] |
| Azure Arc gateway | Reduce the number of endpoints you must allow in the firewall (Azure public cloud) [4] |
| Azure Arc private link scope | Keep agent traffic on ExpressRoute or VPN; some endpoints remain public, for example `management.azure.com` unless you also set up resource management private link [4] |

Use TLS 1.2 or 1.3 [4]. Endpoints you always need include `login.microsoftonline.com`, `*.his.arc.azure.com` and `*.guestconfiguration.azure.com`; `download.microsoft.com` and `packages.microsoft.com` are needed at install time [4]. Give your firewall team the full list from the network requirements page.

### 4. Install the agent

For one server: in the Azure portal, open **Azure Arc** > **Machines** > **Add/Create** > **Add a machine**, generate the script for Windows or Linux and run it as an administrator. For many servers, use the script with a service principal and push it with Configuration Manager, Group Policy or Ansible.

As of December 2026, Windows Server 2012 R2 is the oldest supported Windows version; Windows Server 2012 is limited to agent 1.69 as the final compatible version [3]. Arc support does not extend the ESU period [3].

### 5. Tag, scope and verify

Add tags at onboarding (site, owner, patch ring) so Policy and Update Manager can target them. Check that the status is **Connected**, then assign Policy initiatives to the resource group, as explained in [unit 3 on Azure Policy vs RBAC](https://www.m365.fm/learn/course/azure-administration-professional/azure-policy-vs-rbac/).

## What Azure Arc costs (as of December 2026)

### The free part

The overview lists the Arc control plane features that are "offered at no extra cost" [1]:

- Resource organization through Azure management groups and tags
- Searching and indexing through Azure Resource Graph
- Access and security through Azure RBAC
- Environments and automation through templates and extensions

"Any Azure service that is used on Azure Arc-enabled servers, such as Microsoft Defender for Cloud or Azure Monitor, will be charged as per the pricing for that service" [1]. In practice the bill comes from Log Analytics ingestion, Defender for Servers plans and paid management services, not from Arc itself.

### Windows Server Management enabled by Azure Arc

For Windows Server, there is a second layer. Customers "with Windows Server licenses that have active Software Assurances or Windows Server licenses that are active subscription licenses" get a set of management services at no extra cost [5]. Servers enrolled in Windows Server pay-as-you-go enabled by Azure Arc are enrolled automatically [5].

| Included service | Windows Server versions |
|---|---|
| Azure Update Manager | 2012 and later |
| Change Tracking and Inventory | 2012 and later |
| Azure Machine Configuration | 2012 and later |
| Windows Admin Center in Azure for Arc | 2016 and later |
| Remote Support | 2016 and later |
| Best Practices Assessment | 2016 and later |
| Azure Site Recovery configuration | 2016 and later |
| Azure File Sync (discounted per-server price) | 2016 and later |
| Network HUD | 2025 only |

Source: [5], as of December 2026.

How to activate it: in **Azure Arc**, open **Licenses**, select **Azure Benefits - Windows Server**, pick eligible servers, choose **Activate benefits**, confirm the attestation and select **Activate**. Within ten minutes the status changes to **Activated** [5]. The server must be **Connected** (disconnected and expired servers are not eligible), run agent 1.47 or later, and run Windows Server 2012 or later Standard or Datacenter [5].

Caveats [5]:

- "Eligibility isn't inferred directly from the enablement to Azure Arc." You attest, and the attestation is your licensing statement.
- Change Tracking and Best Practices Assessment need a Log Analytics workspace, which may cost ingestion. Site Recovery itself is still billed.
- Without SA or pay-as-you-go, you can buy only Update Manager, Change Tracking and Machine Configuration; the other services "aren't available through Azure Arc for non-SA and non-pay-as-you-go customers."

The unit 10 article explains [Update Manager patch schedules in detail](https://www.m365.fm/learn/course/azure-administration-professional/azure-update-manager-automation/).

### Extended Security Updates through Arc

This changed in 2026. Microsoft states: "The Windows Server 2012 and Windows Server 2012 R2 ESU period ends on October 13, 2026. The October 13, 2026 security update is the final update provided through ESUs. At midnight Coordinated Universal Time (UTC) on October 14, 2026, ESU licenses enabled by Azure Arc deactivate" [6].

The same page now covers Windows Server 2016 [6]. Key points for 2016 ESU licenses:

- You choose the edition (Standard or Datacenter) and the number of cores when you create the license; the core type (physical or virtual) comes later, when you link machines [6].
- You attest that your Windows Server licenses have Software Assurance [6].
- "You pay for all of the cores provisioned with an ESU license." You can provision a license deactivated so that it does not start billing [6].
- Tagging dev/test servers does not reduce chargeable cores [6].

The ESU page does not state an end date for the 2016 program, so check it before you budget beyond one year. Any Windows Server 2012 R2 still running in December 2026 gets no security updates: migrate or isolate it.

## What Azure Local is

Azure Local is the product formerly known as Azure Stack HCI. Microsoft's current definition: "Azure Local is Microsoft's distributed infrastructure solution that extends Azure capabilities to customer-owned environments" [7]. It runs modern and legacy apps on-site, connected or disconnected, and uses "Azure Arc as the unifying control plane" [7]. You manage it with the Azure portal, Azure CLI and ARM templates, and you can attach Azure Policy, Defender for Cloud, Azure Monitor and Copilot in Azure [7].

Microsoft names four reasons to choose it [7]:

1. **Local AI inferencing** where data must be processed at the source, for example self-checkout in retail.
2. **Mission-critical continuity** through network outages, for example production lines and ticketing systems.
3. **Near real-time control systems** with extreme latency needs, such as manufacturing execution systems.
4. **Strict sovereignty and regulation** where data must stay under local control.

If none applies, Azure itself or Arc-enabled servers on your existing hypervisor are usually simpler.

### Hardware and connectivity requirements

The system requirements page (last updated October 15, 2026) lists the minimum hardware [8]:

| Component | Minimum |
|---|---|
| Machines | 1 to 64 machines per system; same model, CPU, NICs and drives on every node |
| CPU | 64-bit Intel Nehalem grade or AMD EPYC or later with SLAT |
| Memory | 32 GB ECC RAM per machine |
| Boot drive | 200 GB (400 GB recommended for machines with more than 768 GB RAM) |
| Data drives | At least two disks per server, 500 GB minimum each |
| Security | TPM 2.0 present and on; Secure Boot present and on |
| GPU | Optional, up to 192 GB GPU memory per machine |

RAID controllers and shared SAS enclosures are not supported for Storage Spaces Direct [8]. Azure Local needs connectivity to public Azure endpoints; for hyperconverged clusters the minimum is "10 Mbit" [8]. Integrated systems and validated nodes from the Azure Local catalog already meet the hardware rules [8].

### Releases

Azure Local ships monthly solution versions; the latest on the What's new page as of December 2026 is **2610** [11]. Rack aware clustering (2601) and GPU acceleration for Azure Local VMs (2604) are generally available, while 2610 adds previews such as enabling the Azure Arc gateway after deployment and moving to private-path outbound connectivity [11].

## Azure Local pricing and billing (as of December 2026)

Azure Local "appears on your Azure subscription bill just like any other Azure service" and is "priced per core on your on-premises servers" [9]. It does not need a traditional on-premises software license, but guest VMs may need their own OS licensing [9].

| Item | What it means |
|---|---|
| Tier L1 | Hyperconverged deployments with local storage, up to 16 nodes [9] |
| Tier L2 | Disaggregated deployments, external SAN storage or multi-rack [9] |
| Tier L3 | Disconnected operations with a locally hosted control plane; price through your account team [9][10] |
| Windows Server subscription for guests | USD 23.30 per physical core per month on the pricing page [10] |
| Free trial | 60 days after registration for the host software [10] |
| Azure Hybrid Benefit | For L1 only: Windows Server Datacenter with active SA (EA or CSP) can waive the host fee and the Windows Server subscription [10] |
| AKS enabled by Azure Arc | No extra charge on Azure Local 2402 and later [10] |

The pricing page showed placeholders instead of USD amounts for the L1 and L2 host fees when we checked on December 8, 2026 [10]. Use the Azure pricing calculator or your reseller for current numbers.

How billing works [9]:

- Per physical core, not per VM or vCPU, so higher density lowers the cost per workload.
- Azure Local "periodically checks the number of physical cores and reports them to Azure. ... You must connect to Azure at least once every 30 days to allow for billing."
- From solution version 2504 onward, billing comes from the Azure Local resource in Azure. "If you shut down or decommission your system without deleting the Azure Local resource in Azure, billing continues until the Azure Local resource in Azure is disconnected for more than 31 days."
- Azure commitments, EA discounts and Azure credits apply.

When you retire a cluster, delete its Azure resource on the same day.

## Decision guide: Arc only, Azure Local, or neither

| Situation | Recommendation |
|---|---|
| 300 Windows and Linux servers on VMware, hardware has three years left | Arc-enable the servers; use Policy, Defender and Update Manager; no new platform |
| Branch offices need local apps that must keep running when the WAN fails | Azure Local on small validated clusters at each site, managed centrally |
| Factory needs local AI inference on camera data with GPUs | Azure Local with GPU nodes |
| Windows Server 2012 R2 still in production | Migrate or isolate; ESUs through Arc ended October 13, 2026 [6] |

## Legacy apps in Azure: where Microsoft Entra Domain Services fits

The third video, "Microsoft Entra Domain Services Explained for Legacy Apps", covers apps that move into Azure but still expect a Windows domain. Its core message matches the documentation: Entra ID handles modern sign-in, but older apps need LDAP, Kerberos, NTLM, Group Policy and domain join.

Microsoft Entra Domain Services "provides managed domain services such as domain join, group policy, lightweight directory access protocol (LDAP), and Kerberos/NTLM authentication" without the need to "deploy, manage, and patch domain controllers" [12]. When you create a managed domain, "two Windows Server domain controllers are deployed into your selected Azure region as part of a replica set," fully managed by Microsoft [12].

### Your three options compared

| Option | You run the DCs? | Domain Admin rights | Schema extensions | Best for |
|---|---|---|---|---|
| Microsoft Entra Domain Services | No | No [14] | No [14] | Lift-and-shift apps that need domain join, LDAP read, Kerberos or NTLM |
| AD DS on Azure VMs (your own DCs) | Yes | Yes | Yes [13] | Apps that need schema changes, domain admin or full control |
| Extend on-premises AD over VPN or ExpressRoute | Yes, on-premises | Yes | Yes [13] | Short transitions where the link is reliable |

The compare page adds detail: Kerberos constrained delegation is resource-based only in a managed domain, and AD forest trusts need the Enterprise SKU [13].

### Five facts to know before you enable it

1. **Identity flows one way.** "A managed domain is configured to perform a one-way synchronization from Microsoft Entra ID" [12]. In hybrid setups, on-premises AD syncs to Entra ID first [12]. You manage users where they come from, never in the managed domain.
2. **Cloud users must change their password.** "For cloud-only user accounts, users must change their passwords before they can use Domain Services," because the change generates the Kerberos and NTLM hashes [15]. Synced users need password hash synchronization through Entra Connect; the tutorial states that Entra Cloud Sync isn't supported with Domain Services [15]. Federated tenants without password hash sync cannot use it [14]. Guest (B2B) users cannot sign in to the managed domain [14].
3. **No domain admin.** "Domain Administrator and Enterprise Administrator privileges aren't available" [14]. You administer through a delegated admin group, not with full control.
4. **One VNet, DNS required.** The managed domain lives in one virtual network; other VNets reach it through peering or VPN [14]. After deployment, point the VNet DNS servers to the two managed domain IP addresses [15]. Network design is the subject of [unit 12](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-network-vnet/).
5. **No pause button.** "There's no way to pause the service. Billing continues on an hourly basis until you delete the managed domain" [14].

**One correction to the video.** It says Domain Services doesn't fit if an app needs LDAP write access. Microsoft's overview is more precise: "LDAP write support is available for objects created in the managed domain, but not resources synchronized from Microsoft Entra ID" [12]. So an app that writes to its own service objects may work; an app that writes to synced users will not. The video's other limits (no schema extensions, no domain admin) are correct [14].

The managed domain also has its own 90-day default password lifetime, not synced from Entra ID [14]. Hybrid identity sync itself is covered in the Identity and Access Professional unit on [Entra Cloud Sync and Domain Services](https://www.m365.fm/learn/course/identity-access-professional/entra-cloud-sync-domain-services/).

## Worked example: a manufacturer with two plants and a head office

**Situation.** A manufacturer runs 180 servers: 130 VMware VMs in the head office, five of them Windows Server 2012 R2 machines that run a quality app, and 25 servers in each of two plants. Windows Server licenses have Software Assurance. The plants lose WAN connectivity a few times a year. A legacy timesheet app will move to Azure and needs domain join and LDAP read.

**Step 1: visibility with Arc (weeks 1 to 4).**

- Register resource providers, create resource groups `rg-arc-hq`, `rg-arc-plant1`, `rg-arc-plant2`, and a service principal with Azure Connected Machine Onboarding only [3].
- The firewall team opens outbound 443 to the Arc endpoints through the existing proxy [4].
- All 180 servers are onboarded by script with tags `site`, `owner` and `patchring`.
- Windows Server Management benefits are activated with SA attestation [5].

**Step 2: deal with Windows Server 2012 R2 (immediately).** ESUs ended on October 13, 2026 [6]. The five servers are moved to an isolated VLAN and the quality app is scheduled for migration to Windows Server 2025 within the quarter.

**Step 3: plants on Azure Local (months 3 to 9).** The plant hardware is due for replacement, so each plant gets a two-node validated Azure Local system [8]. Apps keep running during WAN outages; the clusters must reach Azure at least once every 30 days for billing [9]. Datacenter licenses with SA can waive the L1 host fee through Azure Hybrid Benefit [10].

**Step 4: timesheet app to Azure.** A Domain Services managed domain is created in the hub VNet, VNet DNS points to its two IPs, and cloud-only users change their passwords [15]. On-premises AD stays for the plants.

**Result.** One Azure view of all servers, one patch tool, a plan for the unsupported OS, and no self-managed domain controllers in Azure.

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Onboarding a golden image before cloning | Duplicate source IDs, flapping status, 429 errors [2][3] | Onboard after cloning, by automation |
| Assuming Arc means free patching | Unexpected charges | Check SA or pay-as-you-go eligibility and attest, or budget for Update Manager [5] |
| Leaving a decommissioned Azure Local resource in Azure | Billing continues up to 31 days after disconnection [9] | Delete the Azure Local resource when you retire the cluster |
| Enabling Domain Services and forgetting passwords | Users can sign in to Microsoft 365 but not to domain-joined VMs | Plan password changes for cloud-only users before go-live [15] |

## Limits and licensing to know (as of December 2026)

- Windows Server Management enabled by Azure Arc is not available in US Gov Virginia, US Gov Arizona, China North 2, China North 3 and China East 2 [5].
- Azure Local systems can have up to 64 machines, but the L1 hyperconverged price tier covers only up to 16 nodes; disaggregated, SAN-based and multi-rack designs fall into L2 [8][9].

## FAQ

### What is the difference between Azure Arc and Azure Local?

Azure Arc connects existing servers, Kubernetes clusters and SQL Server instances outside Azure to Azure management [1]. Azure Local is an on-premises infrastructure platform on validated hardware that runs your VMs and containers, billed per physical core and managed through Arc [7][9].

### Is Azure Arc free?

The control plane is free: tags, management groups, Resource Graph, RBAC, templates and extensions [1]. Services you use on Arc machines, such as Defender for Cloud or Azure Monitor, are billed at their own prices [1]. With Software Assurance or pay-as-you-go, Windows Server Management enabled by Azure Arc adds several management services at no extra cost [5].

### Which ports does the Azure Arc agent need?

Outbound TCP 443 only, to the endpoints on the network requirements page. A proxy, the Azure Arc gateway or a private link scope are optional [4].

### Can I still get Windows Server 2012 R2 updates through Azure Arc?

No. The ESU period for Windows Server 2012 and 2012 R2 ended on October 13, 2026, and ESU licenses through Arc deactivated on October 14, 2026 (UTC) [6]. Arc now offers ESUs for Windows Server 2016 [6].

### Can Microsoft Entra Domain Services replace my on-premises Active Directory?

No. Microsoft positions it as "a transitional capability for Azure-hosted workloads that require legacy authentication, rather than as a general replacement for your on-premises Active Directory" [12].

## Conclusion and next steps

Azure Arc and Azure Local solve different problems. Arc brings servers you already own into Azure governance, with a free control plane and paid services on top. Azure Local replaces on-site infrastructure when workloads must stay local, with Azure billing and Arc management. For legacy apps that move into Azure but still need a domain, Entra Domain Services gives you a managed domain with clear limits.

Start this week:

1. Run an inventory: which servers outside Azure have no central patching or security agent?
2. Register the Arc resource providers and create an onboarding service principal with the minimal role.
3. Check Software Assurance coverage and activate Windows Server Management benefits where eligible.
4. List every Windows Server 2012 R2 and 2016 machine and decide: migrate, isolate or buy 2016 ESUs.

Next, continue with [unit 12 on Azure virtual networks and DNS](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-network-vnet/), because managed domains, hybrid connectivity and every VM depend on a clean network plan. For the architecture view of hybrid estates, see the Azure Architecture Professional unit on [Azure Arc hybrid architecture](https://www.m365.fm/learn/course/azure-architecture-professional/azure-arc-hybrid-architecture/). Glossary entries on m365.fm: [Azure Arc](https://www.m365.fm/entity/azure-arc/), [Azure Local](https://www.m365.fm/entity/azure-local/), [Azure Connected Machine agent](https://www.m365.fm/entity/azure-connected-machine-agent/), [Azure Hybrid Benefit](https://www.m365.fm/entity/azure-hybrid-benefit/) and [Entra Domain Services](https://www.m365.fm/entity/entra-domain-services/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. "Last updated" dates as shown on the page or in the page's source file on GitHub (MicrosoftDocs).

1. Azure Arc overview (last updated August 26, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-arc/overview (S)
2. Azure Arc-enabled servers overview (last updated February 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-arc/servers/overview (S)
3. Connected Machine agent prerequisites (last updated November 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-arc/servers/prerequisites (S)
4. Connected Machine agent network requirements (last updated April 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-arc/servers/network-requirements (S)
5. Windows Server Management enabled by Azure Arc (last updated November 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-arc/servers/windows-server-management-overview (S)
6. Deliver Extended Security Updates for Windows Server (last updated October 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-arc/servers/deliver-extended-security-updates (S)
7. What is Azure Local? (last updated November 18, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-local/overview (S)
8. System requirements for Azure Local (last updated October 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-local/concepts/system-requirements-23h2 (S)
9. Azure Local billing and payment (last updated June 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-local/concepts/billing (S)
10. Azure Local pricing. microsoft.com. https://azure.microsoft.com/pricing/details/azure-local/ (S)
11. What's new in hyperconverged deployments of Azure Local (last updated November 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-local/whats-new (S)
12. What is Microsoft Entra Domain Services? (last updated February 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/domain-services/overview (S)
13. Compare self-managed AD DS, Microsoft Entra ID and managed Microsoft Entra Domain Services (last updated June 30, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/domain-services/compare-identity-solutions (S)
14. Frequently asked questions about Microsoft Entra Domain Services (last updated January 21, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/domain-services/faqs (S)
15. Tutorial: Create and configure a Microsoft Entra Domain Services managed domain (last updated February 19, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/entra/identity/domain-services/tutorial-create-instance (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): azure.microsoft.com Azure Local product page, Microsoft Learn "Azure Arc VM management overview" for Azure Local, The Register "Microsoft's latest on-prem Azure is for apps you don't want in the cloud, but will manage from it" (January 15, 2025), m365.fm community post "Azure Arc vs Azure Local: Clarifying Microsoft's Hybrid Infrastructure Terminology".

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 11 "Hybrid with Azure Arc and Azure Local". Videos: f3TTbgQoNcc "Azure Arc Simply Explained" (17:24), RVIbo9S9u9o "Azure Local Simply Explained" (17:12), 0CI-mzhWEWE "Microsoft Entra Domain Services Explained for Legacy Apps" (17:21). For f3TTbgQoNcc and RVIbo9S9u9o there was no English summary and no German transcript, so the article makes no claims about their content beyond the titles. For 0CI-mzhWEWE the English summary and the German transcript were read; the LDAP write statement is corrected in the text with [12].
- Boundaries: Update Manager schedules (unit 10), Azure Monitor (unit 19), Azure Migrate and Lighthouse (unit 20) and VNet design (unit 12) are only linked. Arc architecture is in the Azure Architecture Professional course (unit 7); hybrid identity sync in Identity and Access Professional (unit 3).
- Our recommendation, not from a source: "Arc first" rule, decision table, worked example (illustrative), common mistakes, monthly Resource Graph check, the portal click path "Azure Arc > Machines > Add/Create > Add a machine" (standard portal flow, not quoted from a fetched page).
- Volatile: Azure Local prices (L1/L2 placeholders on the pricing page on 2026-12-08), WS2016 ESU end date not stated on [6], preview features in Azure Local 2610, Entra Cloud Sync support statement in [15] (tutorial dated February 2025, recheck).

## Review log

### Round 1: draft 2026-12-08

- Draft written from the video titles, the English summary and German transcript of 0CI-mzhWEWE, and 15 sources opened today. No pre-written source article existed for this course.
- Sources [7], [8], [9], [11], [12], [13], [14], [15] read from the MicrosoftDocs GitHub source files of the Learn pages (raw.githubusercontent.com, `azure-stack-docs` and `entra-docs` repos); [1] to [6] and [10] via WebFetch.
- Internal links: course page (3x), units 2, 3, 10 (previous), 12 (next), 20; Identity and Access Professional unit 3 and Azure Architecture Professional unit 7 (slugs from `artikel-slugs.txt`, written in parallel); entities azure-arc, azure-local, azure-connected-machine-agent, azure-hybrid-benefit, entra-domain-services, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,585.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked: ESU page [6] (WebFetch, updated October 5, 2026): 2012/2012 R2 end October 13, 2026, deactivation October 14 UTC, 2016 license creation (edition, cores, core type later), billing of all provisioned cores, tags do not reduce chargeable cores, no 2016 end date stated. Prerequisites [3] (November 6, 2026): resource providers, roles, 2012 R2 oldest supported, 2012 final agent 1.69. Windows Server Management [5] (November 11, 2026): service table, agent 1.47, activation path, excluded regions.
- Azure Local pricing [10] and billing [9]: L1/L2 still shown as placeholders, L3 via account team, Windows Server subscription USD 23.30 per core, 60-day trial, Hybrid Benefit for L1 only, AKS included from 2402, 30-day connection, 31-day billing after disconnection from 2504. What's new [11]: 2610 latest; rack aware clustering GA (2601) and GPU acceleration GA (2604) confirmed.
- Entra Cloud Sync with Domain Services: the tutorial [15] still says Cloud Sync isn't supported; the Cloud Sync overview, decision guide (October 2026) and FAQ have no contrary statement. Kept, volatile note stays.
- Wording: "Arc now delivers ESUs for Windows Server 2016" changed to "offers ESU licenses" (2016 ESU coverage starts after the end of extended support; the page gives no dates).
- Consistent with unit 10 (Update Manager pricing exceptions, Arc requirement) and unit 12 (DNS for the managed domain).
- Word count (`wc -w`, H1 to end of conclusion): 4,587.

### Round B: critic/SEO/expert 2026-12-08

- Search intent: the short answer states the Arc vs Azure Local difference, who needs which and the cost model. OK.
- SEO: meta title 51 characters, description 135, keyword in H1, intro and first H2; 5 FAQ; course page linked 3x; prev (unit 10) and next (unit 12) links correct; entity links exist.
- Corrected: worked example numbers did not add up (140 + 2 x 25 + 5 = 195, not 180); now 130 head office VMs including the five 2012 R2 machines.
- Removed repetition in "Limits and licensing": the 2012 R2 agent bullet repeated the onboarding section; the 64-machine bullet now adds the tier contrast (L1 up to 16 nodes, L2 for disaggregated, SAN or multi-rack) instead of repeating the hardware table. 64 machines rechecked in the requirements source [8].
- Overlap with units 10 and 12: Update Manager and DNS only linked.
- No exam codes, no em dashes, no YouTube links. Word count (`wc -w`, H1 to end of conclusion): 4,578.
