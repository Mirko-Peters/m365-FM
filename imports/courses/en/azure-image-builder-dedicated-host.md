# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Image Builder and Dedicated Host: Admin Guide (51 characters) |
| Meta description | Build versioned golden VM images with Azure Image Builder and Compute Gallery, and know when Azure Dedicated Host is worth paying for a whole server. (149 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-image-builder-dedicated-host/` |
| Main keyword | Azure Image Builder |
| Search intent | Practical and informational: "How do I build a repeatable golden VM image in Azure, where do I store and version it, and when do I need my own physical host?" Audience: Azure administrators who run Windows or Linux VMs and are asked for standard images or hardware isolation |
| Secondary keywords | Azure VM Image Builder, golden image Azure, Azure Compute Gallery image version, image template, Azure Image Builder managed identity, Image Builder triggers, Azure Dedicated Host, host group fault domain, dedicated host pricing, Azure Hybrid Benefit dedicated host |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,542 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure Image Builder tutorial golden image Azure Compute Gallery" and "Azure Dedicated Host overview host group fault domain maintenance control". Page one is dominated by Microsoft Learn (Image Builder overview, the Windows and Linux gallery tutorials, the Dedicated Hosts overview and how-to), a Tech Community post "Why Azure Image Builder: getting started", and Canonical's guides for an Ubuntu Pro golden image with Image Builder.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Azure VM Image Builder overview" (May 19, 2026) | official features, regions, permissions model, costs | no order of work, no versioning strategy, no troubleshooting path |
| Learn gallery tutorials (Windows and Linux) | copy-paste CLI walk-through | one-off build, no validation, no triggers, no rollback story |
| Tech Community "Why Azure Image Builder" | motivation and quick start | older, does not cover triggers or validation |
| Canonical Ubuntu Pro guides | good Linux hardening example | vendor specific, no Windows, no gallery governance |
| Learn "Azure Dedicated Hosts" and how-to (September 27, 2026) | complete feature and quota facts | no decision help, no cost trap, no link to image strategy |

**Gaps this article fills:** No page puts image building and the decision about physical isolation into one admin workflow. This article explains the image template, the managed identity, validation and versioning in Azure Compute Gallery, gives a monthly rebuild routine with rollback, then shows when Azure Dedicated Host pays off and when it only creates an expensive half-empty server. Plain VM sizing and disks are covered in unit 7, scale sets in unit 8 and patching of running machines in unit 10; they are only linked here.

---

# Azure Image Builder and Azure Dedicated Host: Golden Images and Isolated Hardware

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Azure Image Builder is a managed Azure service that turns a source image plus your scripts into a new, generalized VM image. It is built on HashiCorp Packer, and it can publish the result to Azure Compute Gallery, as a managed image or as a VHD [1]. Use it to replace hand-built "golden images" with a template you can rerun every month. Azure Dedicated Host is a different tool for a different question: it reserves a whole physical server for one subscription, billed per host no matter how many VMs run on it [6].

> **Key takeaways**
> - An image template holds four things: the source image, the customizations, the distribution targets and the identity that is allowed to do the work [1][2].
> - Give the user-assigned managed identity only the image read and write actions it needs, not Contributor on the subscription [3].
> - Publish to Azure Compute Gallery. You get image definitions, numbered versions, regional replicas and a way to keep a bad version out of "latest" [5].
> - Validate inside the build. By default, a failed validation stops distribution of the image [2].
> - A trigger can rebuild your image automatically when the source image changes. There is a limit of 100 triggers per region per subscription [4].
> - Azure Dedicated Host is for isolation, maintenance timing and host-level licensing. You pay for the whole host from the moment it is provisioned, so an empty host is pure cost [6][8].

> **About this unit:** This is unit 9 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [VM Scale Sets and Compute Fleet](https://www.m365.fm/learn/course/azure-administration-professional/azure-vm-scale-sets/). This unit shows how to build the image those machines start from and where they can run when shared hardware is not allowed.

## Why hand-built golden images fail

The first video in this unit, "Mastering Azure Image Builder: Automate Your VM Images", starts with a familiar scene. Someone creates a VM, installs updates and agents, changes settings, runs Sysprep and captures it. A month later new updates arrive and security wants a registry change, so someone starts again from outdated notes. Two images with the same name end up with different apps and patches.

The video calls this a process problem, not a people problem. That is the right framing. A golden image is only valuable if you can answer three questions at any time:

1. Exactly what is in the image?
2. Which VMs were built from which version?
3. Can we go back to the last good version in minutes?

Hand-built images fail all three. Azure Image Builder answers them because the build instructions are an Azure resource, and you can keep using your existing scripts [1]. It also hides Azure-specific steps such as generalizing with Sysprep, while letting advanced users override them [1].

## What Azure Image Builder does and does not do

Image Builder **creates images**. It does not create the VMs your users will work on. The video makes this point with a simple order: first the image, later one VM, ten VMs or a whole scale set from it. Keep that order in mind when you read error messages: an Image Builder failure never touches production machines.

Here is what the service gives you, as of December 2026 [1]:

| Capability | What it means for you |
|---|---|
| Sources | Windows or Linux images from Azure Marketplace, existing managed images or Azure Compute Gallery versions |
| Customizers | File, PowerShell, Shell, WindowsRestart and WindowsUpdate [2] |
| Targets | Azure Compute Gallery (formerly Shared Image Gallery), managed image or VHD |
| Network | Build in a temporary network, or in your existing virtual network through Azure Private Link |
| Identity | User-assigned managed identity for the template, optionally a second identity on the build VM |
| Portal | Available in the Azure portal since March 2023, next to CLI, PowerShell, ARM and Bicep |
| Generations | Hyper-V Gen1 and Gen2; the output always has the same generation as the source |

Two limits come up early in projects. First, the service runs only in a list of supported regions (for example West Europe, North Europe, Germany West Central, Sweden Central and the main US regions), but "you can still distribute images outside these regions" [1]. Second, Trusted Launch needs care: `TrustedLaunchSupported` and `ConfidentialVMSupported` images work as sources, plain `TrustedLaunch` and `ConfidentialVM` images do not, and source and target must both be Trusted Launch supported [1]. The video names this mismatch as a common reason a build stops before the first script runs.

## How a build runs behind the scenes

When you submit a template, Azure creates an image template resource and a staging resource group named `IT_<DestinationResourceGroup>_<TemplateName>` [1]. To start a build you invoke the `Run` action on the template. Only then does the service deploy a temporary build VM, a disk, a network adapter and, if you did not choose your own virtual network, a public IP and a network security group. It connects to the build VM over SSH or WinRM [1].

The video calls this temporary VM "the workshop". Seeing a VM, disks and a storage account appear in a resource group you did not create is normal. After the build, all resources are deleted except the staging resource group and its storage account. You remove those by deleting the template [1].

A few numbers matter for planning, as of December 2026:

- The default build VM is Standard_D1_v2 for Gen1 images and Standard_D2ds_v4 for Gen2 images [1]. You can set a larger `vmSize` in the `vmProfile` [2].
- `buildTimeoutInMinutes` defaults to 240 minutes. The minimum is 6 and the maximum is 960 minutes. For Windows, Microsoft does not recommend values below 60 minutes [2].
- The File customizer is only for small downloads under 20 MB. For larger installers, download them inside a script [2].
- At the end of the customization phase, Image Builder runs deprovisioning code by default: Sysprep on Windows, `waagent -deprovision+user` on Linux. You can replace the command if your workload needs different switches [2].

### The template in one picture

The template is the work order. A trimmed JSON skeleton looks like this [2]:

```json
{
  "type": "Microsoft.VirtualMachineImages/imageTemplates",
  "identity": { "type": "UserAssigned", "userAssignedIdentities": { "<identity-id>": {} } },
  "properties": {
    "buildTimeoutInMinutes": 120,
    "source":    { "type": "PlatformImage", "publisher": "MicrosoftWindowsServer", "offer": "WindowsServer", "sku": "2022-datacenter-azure-edition", "version": "latest" },
    "customize": [ { "type": "PowerShell", "name": "InstallAgent", "scriptUri": "<uri>" },
                   { "type": "WindowsUpdate", "searchCriteria": "IsInstalled=0", "updateLimit": 20 },
                   { "type": "WindowsRestart" } ],
    "validate":  { "continueDistributeOnFailure": false, "inVMValidations": [ { "type": "PowerShell", "name": "CheckAgent", "scriptUri": "<uri>" } ] },
    "distribute": [ { "type": "SharedImage", "galleryImageId": "<image-definition-id>", "runOutputName": "win2022-std", "targetRegions": [ { "name": "westeurope", "replicaCount": 3 } ] } ]
  }
}
```

The same structure exists in Bicep, and you can deploy it like any other resource. If you followed [unit 5 on Bicep and ARM templates](https://www.m365.fm/learn/course/azure-administration-professional/azure-bicep-arm-templates/), you already know the deployment side. The template resource itself is immutable and cannot be moved; to change or move it, you create a new one and delete the old one [1].

### Customizer order is design

Image Builder runs customizers in the order you list them [2]. The video's rule: write it like a sensible work list. Install a Windows feature before the app that needs it, the app before a hardening setting that would block its installer, and a `WindowsRestart` after anything that needs a reboot.

It also warns against one giant script. Small scripts with one job each make a failed build readable. Every script must run unattended: an installer that opens a dialog stops the whole build.

The `WindowsUpdate` customizer is built on a community Packer provisioner. Microsoft tests it with Image Builder and supports investigating issues, but the provisioner itself is an open source project [2]. Use the `filters` property to exclude preview updates, as Microsoft's own example does [2].

## Permissions: the managed identity

Registering the `Microsoft.VirtualMachineImages` resource provider gives the service permission to manage its staging resource group [1]. Everything outside that group needs a **user-assigned managed identity**. Microsoft is explicit: "User-assigned managed identity is the correct way to grant permissions to the image resource groups. The SPN is deprecated for this purpose" [3].

Grant only the actions the build needs [3]:

| Task | Actions the identity needs | Scope |
|---|---|---|
| Distribute to a managed image | `Microsoft.Compute/images/write`, `/read`, `/delete` | Distribution resource group |
| Distribute to Azure Compute Gallery | above plus `galleries/read`, `galleries/images/read`, `galleries/images/versions/read` and `/write` | Gallery resource group |
| Build from a gallery version | `galleries/read`, `galleries/images/read`, `galleries/images/versions/read` | Source resource group |
| Use your own virtual network | `Microsoft.Network/virtualNetworks/read`, `virtualNetworks/subnets/join/action` | Network resource group |
| Read scripts from private storage | Storage Blob Data Reader | The container |

Wrap these actions in a custom role, as Microsoft's examples do, and assign it at resource group scope. The [RBAC unit](https://www.m365.fm/learn/course/azure-administration-professional/azure-rbac-explained/) explains custom roles in detail. Two details trip people up:

- The template identity is used when you submit the template to fetch artifacts. "The build VM doesn't have access to the identity during image build" [3]. If a script inside the VM needs to read a secret from Key Vault, assign a separate user-assigned identity to the build VM in the `vmProfile` [1][2].
- The trigger example on Microsoft Learn gives the identity Contributor for simplicity and then says you "can refine the permissions" [4]. Do that refinement. The video says the same: a build identity should never be an account with unlimited access to your subscription.

## Validate before you publish

The video's key advice: do not publish an image only because the installer reported no error. Image Builder has a `validate` section for this [2]:

- `inVMValidations` takes File, PowerShell and Shell validators. They run in the order listed, and if one fails, the whole validation fails.
- `continueDistributeOnFailure` is false by default, so a failed validation stops distribution. Microsoft warns to use the true setting "with caution".
- `sourceValidationOnly` lets you validate an existing image without building a new one.

Typical checks: is the agent service running, does the app exist in the expected version, is TLS 1.0 disabled. Keep them fast and fail with a non-zero exit code.

Set error handling deliberately. The `errorHandling` property accepts `onCustomizerError` and `onValidationError`, each either `cleanup` or `abort` [2]. While you develop a template, `abort` keeps the build VM so you can inspect it. In production, `cleanup` avoids leftover resources.

When a build fails, the video gives a good order of investigation: check the last run status first, then open the `packerlogs` container in the staging storage account. Read the customization log when a script failed and the validation log when the build finished but a check failed.

## Azure Compute Gallery: versions, replicas, rollback

A finished image is only useful if people pick the right one. The video compares a folder of "final", "final 2" and "really final" files with a proper library. Azure Compute Gallery is that library [5]:

- A **gallery** is the container.
- An **image definition** is the image family, for example "Windows Server 2022 standard app server". Keep Publisher, Offer and SKU consistent with the Marketplace source, so the OS stays obvious [5].
- An **image version** is one exact release, for example 2026.12.1. VMs deploy from versions.

Image Builder can number versions for you. With the `versioning` scheme `Latest`, it generates a strictly increasing version number, optionally under a major version you set [2]. You can also pass an explicit number.

### Limits and costs (as of December 2026)

From the gallery documentation [5]:

| Item | Limit |
|---|---|
| Galleries | 100 per subscription per region |
| Image definitions | 1,000 per subscription per region |
| Image versions | 10,000 per subscription per region |
| Replicas | 100 per image version |
| Image size | under 2 TB, larger with shallow replication up to 32 TB |

The gallery service itself has no extra charge. You pay snapshot storage for every replica, based on the occupied size, and network egress for the first copy to each additional region [5]. Image Builder adds the compute, network and storage of the temporary build, charged at your normal rates. Microsoft notes that the service "does not support Azure Hybrid Benefit for Windows Server" for that build VM [1].

### Replicas and regions

For deployments, Microsoft recommends one replica for every 20 VMs you create at the same time, one per scale set you create at the same time, and at least three replicas for production images [5]. Replication to other regions can take hours for large images, and a build that distributes to several regions does not complete until replication is done [2][5]. Replicate in advance if a large rollout is planned. In Image Builder, use `targetRegions`; the older `replicationRegions` field is deprecated for gallery distribution [2].

### Rollback without rebuilding

Versioning is your rollback. If the December version breaks a business app, deploy the November version while you investigate. Two flags help [5]:

- `excludeFromLatest` keeps a version out of "latest" for new VM and scale set deployments.
- `regionalExcludeFromLatest` does the same for a single region and takes precedence.

Microsoft also recommends a resource lock on the gallery, ZRS storage where available, separate galleries for test and production, and a second gallery in another region for disaster recovery [5].

## Automate the monthly rebuild

The video ends its Image Builder part with a recipe: start small, one source, a few scripts, one validation, gallery as target and a clear version, then put the build into Azure DevOps or another pipeline. You have three ways to start builds:

| Method | When it runs | Use it for |
|---|---|---|
| `autoRun` set to Enabled | once, when the template is created [2] | first build of a new template |
| Image Builder trigger (`SourceImage`) | whenever the source image is updated [4] | keeping a golden image on the newest Marketplace or gallery base |
| Pipeline or schedule calling `Run` | when you decide [2] | monthly patch builds, app version changes |

Triggers need API version 2022-07-01 or later and the `Triggers` feature registered on the `Microsoft.VirtualMachineImages` namespace [4]. As of December 2026 only one trigger kind exists, `SourceImage`, and only one per image. There is a limit of 100 triggers per region per subscription. If builds fail several times in a row, the trigger is deactivated until a manual build succeeds [4]. You create one with `az image builder trigger create --kind SourceImage`.

## Worked example: a monthly Windows Server image

A company of 1,200 users runs about 80 Windows Server 2022 VMs in West Europe and 20 in North Europe. Today, one admin rebuilds the image by hand every quarter.

**Setup (one time)**

1. Create a resource group `rg-images`, a gallery `gal_prod`, and an image definition `ws2022-app-std` (Gen2, Trusted Launch supported, Publisher, Offer and SKU taken from the Marketplace image).
2. Create a second gallery `gal_test` for test builds.
3. Create the user-assigned identity `id-aib`, a custom role with the gallery actions from the permissions table, and a Storage Blob Data Reader assignment on the container `aib-scripts`.
4. Write four small scripts: install the monitoring agent, install the security agent, apply company settings (time zone, TLS hardening), remove unwanted apps. Add one validation script that checks both agent services and two registry values.
5. Deploy the template with Bicep from the repository, `autoRun` disabled.

**Every month**

1. A pipeline runs on the Wednesday after the monthly Windows security release and calls `Run` on the test template that publishes to `gal_test`.
2. A test VM is built from the new version and an app owner runs a 15 minute smoke test.
3. If it passes, the production template publishes the same configuration to `gal_prod` with three replicas in West Europe and North Europe.
4. New VMs and scale sets use the new version. Running VMs are still patched in place, which is the job of [unit 10 on Update Manager](https://www.m365.fm/learn/course/azure-administration-professional/azure-update-manager-automation/).
5. If a problem appears, the admin sets `excludeFromLatest` on the new version, and deployments fall back to the previous one.

The result: one template in source control instead of a person's memory, a version on every VM and a rollback in minutes. This plan is our recommendation, not a Microsoft blueprint.

## Azure Dedicated Host: a whole server for your subscription

The second video in this unit, "Azure Dedicated Host Simply Explained", uses an office building. A normal VM is a rented office: your door is locked, but other companies rent offices in the same building. A dedicated host is a whole floor reserved for your company.

Microsoft's definition: "Azure Dedicated Host is a service that provides physical servers able to host one or more virtual machines assigned to one Azure subscription" [6]. You still create normal Azure VMs on a virtualization layer. You do not get bare-metal access, but no other customer can place VMs on that host.

### Three building blocks

1. **Host group.** A resource that represents a collection of hosts, created in a region and optionally an availability zone. "A host group is created in a single availability zone" [6]. If your app runs in zone 1 and zone 2, you need two host groups. When you create the group, you must specify the fault domain count [6].
2. **Host.** One physical server. Its SKU describes the VM size series and hardware type, for example the Esv3 family Type 1 used in Microsoft's walk-through [6][7]. "Once a Dedicated host is provisioned, you can't change the size or type" [6].
3. **VMs.** Any sizes from the same series, as long as capacity remains. You cannot mix families such as Dsv3 and Esv3 on one host [6][8].

Fault domains are scoped to the host group, and Microsoft warns that you "shouldn't make any assumption on anti-affinity between two host groups (unless they are in different availability zones)" [6]. The video's practical example matches: two app VMs behind a load balancer, host A in fault domain 1, host B in fault domain 2. If hardware under host A fails, users keep working on host B.

### Portal path

In the portal, search for **Host group**, select **Create**, choose resource group, region, availability zone, fault domain count and **Automatic placement**, then **Review + create**. Then search for **Dedicated host**, choose the size family, the host group and the fault domain, and leave **Automatically replace host on failure** enabled unless you have a reason not to [7]. When you create a VM, pick a size from the host's family and the same zone. On the **Advanced** tab you can choose a specific host; otherwise the VM is placed on a host with capacity [7].

Moving an existing VM onto a host requires a stop and deallocate, the same region, zone and size family, and no availability set or proximity placement group [7].

### What you gain

| Benefit | How it works [6] |
|---|---|
| Physical isolation | Only your subscription's VMs run on the host |
| Placement control | You choose host and fault domain per VM, or let automatic placement choose inside the group |
| Maintenance timing | Maintenance Control lets you skip regular platform updates and apply them in a 35-day rolling window |
| Host-level licensing | Azure Hybrid Benefit for Windows Server and SQL Server, with unlimited virtualization when all physical cores are licensed [8] |
| Health handling | By default Azure service-heals a failed host to healthy hardware |

The video stresses two limits. First, Maintenance Control is timing, not a permanent skip button. After 35 days, Microsoft applies the pending maintenance "in an order that may not follow the user defined fault domains" [6]. Second, dedicated hosts do not support live migration. On a hardware failure the host is healed to a different node, and the VMs restart [6]. Design the app to survive the loss of one host.

### Limits and quotas (as of December 2026)

- Dedicated host vCPU quota defaults to 3,000 vCPUs per region. Creating a host also consumes the VM family quota, but not the regional vCPU quota [6].
- Free trial and MSDN subscriptions have no quota for dedicated hosts [6].
- With automatic placement you cannot redeploy a VM, and DCv2, Lsv2, NVasv4, NVsv3, Msv2 and M-series VMs are not supported [6].
- You cannot create VMs or scale sets with accelerated networking on a dedicated host [7].
- Ultra Disk support is a host group setting that cannot be changed after creation [6][7].

## Pricing and the capacity trap

Dedicated host billing is the reverse of normal VM billing. "Users are charged per dedicated host, regardless how many VMs are deployed" [6]. The VMs on the host appear on your bill with a price of 0. Storage, networking and software licenses are billed separately [6]. The pricing page adds: "You will be billed as soon as you provision the host" [8].

The video calls this the capacity trap: a large meeting room booked for a day when only two people show up. Empty cores do not lower the bill. Before you create a host:

1. List the VMs you will place on it, with sizes and series.
2. Compare their vCPU total with the host SKU's capacity in your region. Sizes and hardware types vary by region [7].
3. Plan for growth, because you cannot resize a host later [6].
4. Check licensing with your licensing partner.

Licensing can change the math. According to the pricing page, applying Windows Server Datacenter or SQL Server Enterprise licenses with Software Assurance (or subscription licenses) to all physical cores of a host gives unlimited virtualization rights. You license only the available physical cores, which are the available vCPUs divided by the series' vCPU-to-core ratio, usually 2 [8]. For Windows Server licenses acquired after October 1, 2019, unlimited virtualization exists "only by virtue of Azure Hybrid Benefit" [8]. Licensing still does not create capacity: the host runs only the VMs that fit.

Reservations for one or three years can lower the host price [8]. They are a bet that you keep this host type in this region, so reserve only for proven, stable workloads.

### When a dedicated host fits, and when it does not

| Situation | Dedicated host? |
|---|---|
| A regulator or customer contract requires single-tenant hardware | Yes |
| Many always-on Windows Server or SQL Server VMs from one series, with Datacenter or Enterprise licenses and Software Assurance | Often yes, after a cost model |
| An app that cannot tolerate surprise platform maintenance windows | Maybe, if it can still restart after a host failure |
| Three small VMs that run during business hours | No, use regular VMs |
| Workloads that change VM family every few months | No, you cannot change the host type |
| "More security" in general | No. Patching, identity and network rules stay your job, as the video says |

## Common mistakes

| Mistake | Better approach |
|---|---|
| Contributor on the subscription for the Image Builder identity | Custom role with image and gallery actions on the right resource groups [3] |
| Publishing without validation | `inVMValidations` with `continueDistributeOnFailure` false [2] |
| Overwriting a single managed image | Gallery image definition with numbered versions [5] |
| Build VM cannot reach installers behind a firewall | Build in your own virtual network with the right routes, or check proxy rules first |
| Buying a dedicated host before sizing the VMs | Sizing first, then host SKU, then reservation |
| Treating Maintenance Control as a permanent postponement | Plan your own maintenance inside the 35-day window [6] |

## FAQ

### What is Azure Image Builder used for?

It builds custom VM images from a source image and your scripts, generalizes them and publishes them to Azure Compute Gallery, as managed images or as VHDs. It is built on HashiCorp Packer, so you do not run your own Packer server [1].

### Is Azure Image Builder free?

The service has no separate fee, but you pay for the temporary build VM, its network and storage, the staging storage account and egress for replication [1]. The gallery itself has no extra charge; you pay snapshot storage for each replica [5].

### What is the difference between Azure Image Builder and Azure Compute Gallery?

Image Builder makes images. Azure Compute Gallery stores, versions, replicates and shares them. Most teams use both: Image Builder publishes a new version into a gallery image definition [1][5].

### Can Image Builder rebuild my image automatically?

Yes. A `SourceImage` trigger starts a build whenever the source image is updated. You need API version 2022-07-01 or later and a registered feature, and there is a limit of 100 triggers per region per subscription [4].

### When should I use Azure Dedicated Host instead of a normal VM?

When you need single-tenant hardware for compliance, control over host placement and maintenance timing, or host-level licensing for many Windows Server or SQL Server VMs. For small or changing workloads, regular VMs are cheaper and more flexible [6][8].

### Do I pay for VMs on a dedicated host?

You pay for the host from the moment it is provisioned. VMs on it show a compute price of 0, but storage, network and software licenses are still billed [6][8].

## Conclusion and next steps

Azure Image Builder turns the golden image from a manual ritual into a repeatable template: source, scripts, validation, gallery version. The managed identity keeps the build in a small box. Azure Compute Gallery gives every release a number, replicas close to your workloads and a rollback path. Azure Dedicated Host answers a separate question, physical isolation, and it only pays off when you fill the host and have the licenses to match.

Start this week:

1. Pick one VM type you build often and write its customization steps as three or four small scripts.
2. Create a test gallery, an image definition and a user-assigned identity with a custom role.
3. Build once, validate inside the build, and create a test VM from the version.
4. Decide whether a trigger or a monthly pipeline should run future builds.
5. If someone asks for a dedicated host, size the VMs and check licenses before anything is provisioned.

Next, continue with [unit 10 on Azure Update Manager and Azure Automation](https://www.m365.fm/learn/course/azure-administration-professional/azure-update-manager-automation/), which keeps the machines you built from these images patched. For the VM basics behind this unit, see [unit 7 on Azure virtual machines](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-machines-guide/). The full course overview is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/). Glossary entries on m365.fm: [Azure Image Builder](https://www.m365.fm/entity/azure-image-builder/), [Azure Compute Gallery](https://www.m365.fm/entity/azure-compute-gallery/), [golden image](https://www.m365.fm/entity/golden-image/), [HashiCorp Packer](https://www.m365.fm/entity/hashicorp-packer/), [Sysprep](https://www.m365.fm/entity/sysprep/), [managed identity](https://www.m365.fm/entity/managed-identity/), [Azure Dedicated Host](https://www.m365.fm/entity/azure-dedicated-host/) and [Azure Hybrid Benefit](https://www.m365.fm/entity/azure-hybrid-benefit/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

1. Azure VM Image Builder overview (last updated May 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/image-builder-overview (S)
2. Create an Azure Image Builder Bicep or ARM template JSON template (last updated October 3, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/linux/image-builder-json (S)
3. Configure Azure VM Image Builder permissions by using the Azure CLI (last updated April 2, 2021). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/linux/image-builder-permissions-cli (S)
4. How to enable automatic image creation with Azure Image Builder triggers (last updated June 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/image-builder-triggers-how-to (S)
5. Store and share resources in an Azure Compute Gallery (ms.date September 20, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/azure-compute-gallery (S)
6. Azure Dedicated Hosts (last updated September 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/dedicated-hosts (S)
7. Deploy VMs and scale sets to dedicated hosts (last updated September 27, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-machines/dedicated-hosts-how-to (S)
8. Azure Dedicated Host pricing (billing, Azure Hybrid Benefit, reservations, FAQ). microsoft.com. https://azure.microsoft.com/pricing/details/virtual-machines/dedicated-host/ (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Tech Community "Why Azure Image Builder: getting started", Canonical "Create an Ubuntu Pro golden image with Azure Image Builder", Microsoft Learn gallery tutorials for Windows and Linux, Microsoft Learn training module "How Azure dedicated hosts work".

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 9 "Images and dedicated hosts". Videos: UGlA2QeKYbs "Mastering Azure Image Builder: Automate Your VM Images" (20:13) and mnPgXJrCpno "Azure Dedicated Host Simply Explained" (19:41). No English summaries in `data/video_seo/en.json.gz`; German transcripts read in large parts. Both videos match current documentation; no outdated statements found. The Image Builder video's sample version scheme is garbled in the transcript ("2067.1.1") and was not reused. The video does not mention triggers or the `validate` section by name; both are added here from [2][4].
- Boundaries: VM sizes, disks and availability options are unit 7; scale set orchestration is unit 8; in-place patching is unit 10. Only linked.
- Sources [1] to [5] were read from the MicrosoftDocs `azure-compute-docs` GitHub source (direct access to learn.microsoft.com was blocked by the proxy), dates from `ms.date`. [6] and [7] were read with WebFetch, which returned a stored copy retrieved November 15 and 22, 2026 (page dated September 27, 2026). [8] read with WebFetch; prices did not render, so no prices are quoted.
- Our recommendation, not from a source: the monthly worked example, the "when a dedicated host fits" table and the common mistakes table.
- Volatile: Image Builder region list, trigger limits, Trusted Launch support matrix, dedicated host SKUs and quotas, Hybrid Benefit terms. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the German transcripts of both videos and 8 sources opened today (7 Microsoft Learn, 1 microsoft.com pricing page). No pre-written source article existed for this course.
- Internal links: course page (3x), unit 8 (previous), unit 10 (next, 2x), units 2, 5 and 7 (slugs from `artikel-slugs.txt`; written in parallel); entities azure-image-builder, azure-compute-gallery, golden-image, hashicorp-packer, sysprep, managed-identity, azure-dedicated-host, azure-hybrid-benefit, mirko-peters (`data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,542.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Rechecked against the azure-compute-docs GitHub sources of [1], [2], [4], [5] and WebFetch of [6], [7]: default build VM sizes, no Azure Hybrid Benefit for the build VM, Trusted Launch constraints, Private Link for own VNet, portal since March 2023, build timeout 240/6/960 minutes, `continueDistributeOnFailure` default false, `replicationRegions` deprecated, trigger limit 100 per region per subscription, API 2022-07-01, deactivation after repeated failures; dedicated host 35-day maintenance window, 3,000 vCPU default quota, no regional vCPU consumption, no quota for free trial and MSDN, automatic placement exclusions, no live migration, per-host billing, no accelerated networking, Ultra Disk host group setting, move requirements.
- No corrections needed. Sources support what they are cited for.
- Consistency with units 10 to 12: no overlapping facts that conflict.
- Word count (`wc -w`, H1 to end of conclusion): 4,543.

### Round B: critic/SEO/expert 2026-12-08

- Search intent: the short answer before the first H2 defines Image Builder (template, Packer, gallery targets) and separates Dedicated Host; key takeaways follow. OK.
- SEO: meta title 51 characters, description 149, keyword in H1, intro and two H2s; 6 FAQ with self-contained answers; course page linked 2x; prev (unit 8) and next (unit 10) links match `artikel-slugs.txt`; all entity links exist in `data/entities.json`.
- Overlap: no repetition of units 10 to 12; patching of running VMs is only linked to unit 10.
- Expert: no wrong or misleading statements found. No text changes.
- No exam codes, no em dashes, no YouTube links. Word count (`wc -w`, H1 to end of conclusion): 4,542.
