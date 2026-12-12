---
title: "Create an Azure Compute Fleet: Step-by-Step Setup Guide"
summary: "Create an Azure Compute Fleet in five decisions: VM sizes, Spot and Standard capacity, allocation strategy, eviction policy and mode, then deploy and clean up."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [azure-compute-fleet, azure-spot-virtual-machines, azure-virtual-machines, availability-zones]
video: 74Uo3AVdp_Q
video_title: "Azure Compute Fleet Explained: Scalable VM Management"
video_date: 2026-12-02
keypoints:
  - "Creating an Azure Compute Fleet means one request with a VM image, a network, a list of 1 to 10 VM sizes and separate target capacities for Spot and Standard VMs."
  - "Compute Fleet doesn't raise quota. Azure rejects the request if the subscription lacks enough Spot or Standard quota for the target capacity."
  - "Standard VMs use Lowest price (default) or Prioritized. Spot VMs use Lowest price (default), Capacity optimized or Price capacity optimized."
  - "The default Spot eviction policy in Compute Fleet is Delete, which also removes data on the VM's disks."
  - "Managed or Launch mode is chosen at creation and can't be changed. Launch mode fleets delete themselves after about five hours while the VMs keep running."
  - "My rule of thumb: decide the Standard baseline, the Spot surplus and the retry path for unfinished tasks before you open the portal."
faq:
  - q: "Do I need to register a resource provider before creating a Compute Fleet?"
    a: "Microsoft's Azure CLI quickstart registers the Microsoft.AzureFleet resource provider first with az provider register. Registration can take up to 30 minutes, so do it ahead of time."
  - q: "Can I mix x64 and Arm64 VM sizes in one fleet?"
    a: "No. Microsoft's FAQ allows only one CPU architecture per fleet request. To use both, create one fleet per architecture on the same job queue."
  - q: "Can I change the target capacity after the fleet is running?"
    a: "In Managed mode you can change the Standard target capacity at any time. Changing the Spot target capacity requires the Maintain capacity preference. A Launch mode fleet can't be updated, so create a new one instead."
  - q: "Can I schedule a Compute Fleet to start and stop automatically?"
    a: "No. Microsoft's FAQ says fleets have no start or stop time setting. Trigger creation and deletion from your job pipeline instead, with teardown as a fixed step."
  - q: "How do I find the VMs a Launch mode fleet created?"
    a: "Call the Fleet List VMs API on the fleet's virtualMachines endpoint. Each VM reports its name, resource ID and a status of Launching, Creating, Succeeded or Failed. Save the resource IDs before the fleet object deletes itself."
---
To create an Azure Compute Fleet, you submit one request that names a VM image, a network, a list of acceptable VM sizes and separate target capacities for Spot and Standard VMs. Azure then provisions up to 10,000 VMs from those options. In the portal, open **Compute Fleet** and select **Create**. In the Azure CLI, run `az compute-fleet create`.

The deployment takes minutes. The decisions before it decide whether the fleet finishes your job or just burns budget. This guide walks through those decisions, then the portal and CLI steps and cleanup. New to Compute Fleet? Start with the [Azure Compute Fleet entity page](https://www.m365.fm/entity/azure-compute-fleet/).

## What do you need before you create an Azure Compute Fleet?

You need enough Spot and Standard quota, a registered resource provider, a tested VM image and a virtual network.

Compute Fleet doesn't raise quota. Microsoft's FAQ says Azure rejects the request if your Spot or Standard quota can't cover the target capacity. Quota applies per subscription, region and VM family, so check every family on your size list.

For the CLI, Microsoft's quickstart registers the provider with `az provider register --namespace 'Microsoft.AzureFleet'`. Registration can take up to 30 minutes.

A fleet acquires capacity. It doesn't hand out work, save progress or retry failed tasks. Ask one question first: if a worker disappears mid-task, does that task return to a queue without manual repair? If not, fix the job design first.

## Which VM sizes should you list?

List only sizes your image and software already run correctly on. A fleet request accepts 1 to 10 VM sizes, and all of them must share one CPU architecture.

| Decision | Options | Default | My recommendation |
|---|---|---|---|
| VM sizes | 1 to 10 sizes, one architecture | None | 3 to 5 tested sizes from related families |
| Standard allocation | Lowest price, Prioritized | Lowest price | Prioritized if one size performs clearly better |
| Spot allocation | Lowest price, Capacity optimized, Price capacity optimized | Lowest price | Price capacity optimized (Microsoft's recommendation) |
| Spot eviction policy | Delete, Deallocate | Delete | Delete, with all state outside the VM |
| Spot capacity preference | Maintain capacity (Managed mode only, set at creation) | Not selected | On for long overnight runs |
| Mode | Managed, Launch | Managed | Launch only if Slurm or your own scheduler takes over |

More sizes give Azure more places to find capacity, but each one needs testing. B-series and promo sizes aren't supported for Spot VMs. If you turn on Maintain capacity, Microsoft recommends at least three sizes and all qualified availability zones, so three is a sensible floor.

Attribute-based VM selection lets you describe vCPU, memory or accelerator needs instead of keeping a list. It's still in preview and isn't compatible with the Prioritized or Price capacity optimized strategies.

## How do you split capacity between Spot and Standard VMs?

Set the Standard target to the minimum throughput your deadline needs, then add Spot VMs as extra capacity.

Microsoft's FAQ states that a Spot eviction never triggers extra Standard VMs, and Spot VMs aren't converted to Standard. If half your Spot workers disappear at 2 a.m., only the Standard baseline keeps going.

My rule of thumb: divide the work that must finish by the deadline by the throughput of one worker over the available hours. Use that number as the Standard target. Everything above it can be Spot.

In Compute Fleet the default is **Delete**, which removes the VM and the data on its disks. Regular Spot VMs default to Deallocate, so don't assume the same behavior. Deallocated Spot VMs still count toward your Spot target and keep billing for attached resources. For Spot trade-offs, see [where Azure Spot VMs work and where they don't](https://www.m365.fm/community/u/mirko-p/blog/azure-spot-vms-for-avd-where-they-work-and-where-they-dont/).

You can also set a maximum hourly price per Spot VM. When the Spot price for a size rises above it, the fleet doesn't deploy new Spot VMs of that size.

## How do you create an Azure Compute Fleet in the portal?

Search for **Compute Fleet** in the Azure portal, select the Marketplace result and select **Create**.

1. On **Basics**, pick the subscription, resource group, fleet name and region.
2. Under **Availability zones**, select the zones your workload can use, or leave it empty and Azure picks a qualified zone. More zones mean more placement options; see [zonal vs zone-redundant](https://www.m365.fm/community/u/mirko-p/blog/azure-availability-zones-explained-zonal-vs-zone-redundant/).
3. Choose the **Security type**, **Image** and **Architecture** (x64 or Arm64).
4. Under **Virtual machine types**, select Spot, Standard or both.
5. Add your **Sizes**, then set the Spot and Standard instance counts under **VM capacity**.
6. Pick the **Allocation strategy** and the **Max hourly price per Spot VM (USD)**.
7. Set the administrator account (password or SSH key for Linux).
8. Select **Next: Networking**, choose your virtual network, select **Review + create** and, after validation passes, **Create**.

The portal quickstart (last updated April 2025) still says to specify 3 to 15 sizes. The newer FAQ and Launch mode pages say 1 to 10 per request. Follow what the portal validates.

## How do you create an Azure Compute Fleet with the Azure CLI?

Register the provider, define a compute profile, then run `az compute-fleet create` with Spot and Standard capacities and a size list.

Microsoft's CLI quickstart uses this call; `$COMPUTE_PROFILE` is a JSON string with the image reference, the OS profile with admin credentials and the network profile with your subnet ID:

```bash
az provider register --namespace 'Microsoft.AzureFleet'

az compute-fleet create --name $MY_FLEET_NAME --resource-group $MY_RESOURCE_GROUP_NAME --location $REGION \
    --spot-priority-profile "{ 'capacity': 5 }" \
    --regular-priority-profile "{ 'capacity': 5 }" \
    --compute-profile "$COMPUTE_PROFILE" \
    --vm-sizes-profile "[{ 'name': 'Standard_F1s' }]"
```

The `capacity` values are your Spot and Standard targets. Add entries to `--vm-sizes-profile` for each size you tested. The quickstart cleans up with `az group delete` on the whole resource group.

## Should you choose Managed mode or Launch mode?

Choose Managed mode if Azure should keep the fleet running and replace evicted Spot VMs. Choose Launch mode if another scheduler manages the VMs after provisioning.

Managed is the default. It supports Maintain capacity and lets you change capacity and sizes later. Launch mode requires API version 2026-08-01. It provisions the VMs and deletes the fleet object about five hours later, while the VMs keep running as standalone resources. The mode can't be changed after creation.

## How do you monitor and clean up a fleet?

Watch the job, not just the VM count, and delete the fleet as soon as the work is done.

Healthy VMs can still miss the deadline if the queue grows. Track queue backlog, failed tasks, retries, eviction events and completion rate alongside acquired capacity.

Deleting a Managed fleet deletes all its VMs. Launch mode VMs survive the fleet and must be deleted separately. Standard VMs bill until you delete them, and a fleet request stays active for 365 days, so forgotten fleets get expensive. Fleets have no start or stop schedule, so teardown is a step your pipeline has to own.

My recommendation: run the whole sequence once with a small target, such as five Spot and five Standard VMs, before scaling to thousands.

## Sources

- [Create an Azure Compute Fleet using Azure portal](https://learn.microsoft.com/en-us/azure/azure-compute-fleet/quickstart-create-portal)
- [Create an Azure Compute Fleet using Azure CLI](https://learn.microsoft.com/en-us/azure/azure-compute-fleet/quickstart-create-azure-cli)
- [What is Azure Compute Fleet?](https://learn.microsoft.com/en-us/azure/azure-compute-fleet/overview)
- [Azure Compute Fleet FAQ](https://learn.microsoft.com/en-us/azure/azure-compute-fleet/faq)
- [Allocation strategies](https://learn.microsoft.com/en-us/azure/azure-compute-fleet/allocation-strategies)
- [Spot VM configuration in Compute Fleet](https://learn.microsoft.com/en-us/azure/azure-compute-fleet/spot-vm-configuration)
- [Launch mode](https://learn.microsoft.com/en-us/azure/azure-compute-fleet/launch-mode)
