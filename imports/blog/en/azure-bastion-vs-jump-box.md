---
title: "Azure Bastion vs Jump Box: Which Should You Use for VM Access?"
summary: "Azure Bastion vs jump box: Bastion brokers RDP and SSH over TLS on port 443, so VMs need no public IP. A jump box is a VM you patch and expose yourself."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-bastion, azure-virtual-machines, network-security-group, entra-id, conditional-access, microsoft-defender-for-servers]
video: l9Lh_b41OlY
video_title: "Azure Bastion vs Jump Box: Why You Should Stop Using RDP Port 3389"
video_date: 2026-10-31
keypoints:
  - "Azure Bastion is a fully managed PaaS service that provides RDP and SSH to Azure VMs over TLS on port 443."
  - "VMs reached through Azure Bastion don't need a public IP address, an agent or special client software."
  - "A jump box is an ordinary VM that you patch, harden and monitor yourself, and it usually exposes RDP or SSH to the internet."
  - "Basic, Standard and Premium Bastion need a dedicated subnet named AzureBastionSubnet of /26 or larger that holds no other resources."
  - "With Microsoft Entra ID authentication, MFA and Conditional Access policies are evaluated before Bastion brokers the VM connection."
  - "Microsoft calls Premium the recommended Bastion SKU for production; Developer is not suitable for production workloads."
faq:
  - q: "Can Azure Bastion and an existing jump box run side by side during a migration?"
    a: "Yes. Bastion deploys into its own AzureBastionSubnet and doesn't replace anything in your other subnets. You can move teams over one by one, then remove the jump box public IP and finally the jump box itself once nobody signs in to it anymore."
  - q: "Does Azure Bastion work for VMs in peered virtual networks?"
    a: "Yes, with the Basic, Standard and Premium SKUs. Microsoft describes this as deploy once and use virtual network peering to serve multiple networks. The Developer SKU does not support peered virtual networks."
  - q: "Can I still use my local RDP client with Azure Bastion?"
    a: "Yes, with the Standard or Premium SKU through native client support, which the Azure CLI starts. Basic and Developer only connect from the browser in the Azure portal. Native client support also adds file transfer."
  - q: "Do I need Defender for Servers JIT access if I already use Azure Bastion?"
    a: "Not for the Bastion path itself, because the VMs have no public management port to open. JIT VM access matters for VMs that must keep a reachable RDP or SSH port. It is part of Defender for Servers Plan 2 and opens NSG or Azure Firewall rules only for an approved time window."
  - q: "Does Microsoft Entra ID login through Bastion work for every connection type?"
    a: "No. Portal RDP to Windows VMs is in public preview, portal SSH to Linux VMs is generally available, and native client logins need the Standard SKU. Entra ID authentication isn't supported for IP-based RDP connections, and portal RDP with Entra ID can't be used concurrently with graphical session recording."
---

Azure Bastion vs jump box comes down to who carries the risk. Azure Bastion is a fully managed PaaS service that brokers RDP and SSH to your VMs over TLS on port 443, so the VMs need no public IP and no open port 3389. A jump box is a VM you patch, harden and expose yourself. For most production environments, Bastion is the safer default.

The jump box pattern still works, but it only stays safe as long as someone keeps patching and monitoring it. Below you'll find a side-by-side comparison, the Bastion requirements and SKU choice, the cases where a jump box still fits, and the steps to replace one.

## What is the difference between Azure Bastion and a jump box?

A jump box is a regular VM with a public IP that admins connect to first, then hop to other servers. Azure Bastion is a platform service deployed into your virtual network that connects to VMs over their private IP addresses.

| Question | Jump box VM | Azure Bastion |
|---|---|---|
| What is it? | A VM you run | Fully managed PaaS service |
| Public exposure | Public IP with RDP 3389 or SSH 22 open, ideally restricted by NSG | Clients connect over TLS on port 443; target VMs keep private IPs only |
| OS patching and hardening | Your job | Not a VM you manage |
| Sign-in to target VMs | Local accounts or domain accounts | Local credentials, SSH keys or Microsoft Entra ID |
| MFA and Conditional Access | Only if you build it in | Evaluated by Entra ID before the connection is brokered (with Entra ID authentication) |
| Client needed | RDP or SSH client | Browser; native client with Standard or Premium |
| Session recording | Third-party tooling | Premium SKU |
| Reach other networks | Whatever the jump box can route to | Peered virtual networks (Basic and higher), IP-based connections (Standard and higher) |

My rule of thumb: if you can name the person who patches your jump box every month, it is still a defensible design. If you can't, replace it.

## Why is exposing RDP port 3389 a problem?

Any management port reachable from the internet gets scanned and attacked with password guessing. NSG rules that limit the source IP reduce the risk, but the port still exists and the VM still has a public address.

Microsoft states that VMs behind Azure Bastion are protected from port scanning, because they don't need a public IP address. The jump box itself moves the problem rather than removing it: it becomes the one internet-facing VM that gives access to everything else, which makes it an attractive target. Every jump box also drifts over time. One team applies the security baseline, another forgets, and the oldest one still runs an image nobody remembers building.

## How does Azure Bastion work?

Your browser or native client opens a TLS session to Bastion on port 443. Bastion then opens RDP or SSH to the target VM over the private network, so the VM only sees traffic from inside the virtual network.

The building blocks, per Microsoft Learn:

- **Subnet:** Basic, Standard and Premium need a dedicated subnet named `AzureBastionSubnet`, /26 or larger, in the same virtual network and resource group as the bastion host. The subnet can't contain other resources.
- **Public IP:** a Standard SKU public IP with static allocation, except for the Developer SKU and private-only Premium deployments.
- **NSG on the target subnet:** if the VM subnet has an NSG, allow inbound 3389 and 22 from the AzureBastionSubnet address range. Without this rule Bastion can't reach the VMs.
- **NSG on AzureBastionSubnet (optional):** if you attach one, you must create all the rules Microsoft lists, including inbound 443 from Internet and GatewayManager. Omitting any rule blocks platform updates.

The [network security group](https://www.m365.fm/entity/network-security-group/) on the target subnet is the part people skip. Without it, a VM with no public IP can still be reached from anywhere inside the virtual network, which is exactly the lateral movement path you want to close.

## How does Microsoft Entra ID authentication change Azure Bastion?

It removes local VM passwords from the sign-in. Bastion redirects the user to Microsoft Entra ID, where MFA and [Conditional Access](https://www.m365.fm/entity/conditional-access/) policies are evaluated before the connection is brokered.

Requirements Microsoft lists:

1. The VM runs Windows 10 20H2 or later, Windows 11 21H2 or later, Windows Server 2022 or later, or a Linux distribution that supports the extension.
2. The `AADLoginForWindows` or `AADSSHLoginForLinux` extension is installed on the VM.
3. Users hold **Virtual Machine User Login** or **Virtual Machine Administrator Login**, plus **Reader** on the VM, its NIC and the Bastion resource, and on the target virtual network if Bastion sits in a peered network.

Portal connections need at least the Basic SKU, native client connections need Standard. Portal RDP with Entra ID is still in public preview, while portal SSH is generally available. Microsoft Entra ID login isn't supported for IP-based RDP connections, and portal RDP with Entra ID can't be used concurrently with graphical session recording. To keep the admin role temporary rather than permanent, assign it through Privileged Identity Management (PIM), as described in [Entra built-in roles and PIM explained](https://www.m365.fm/community/u/mirko-p/blog/entra-built-in-roles-and-pim-explained/).

## Which Azure Bastion SKU replaces a jump box?

Basic, Standard or Premium. Developer is free and uses shared infrastructure, but Microsoft says it isn't suitable for production: it connects to one VM at a time and doesn't support peered virtual networks.

| Need | Lowest SKU that covers it |
|---|---|
| Browser access to VMs in the same or peered VNets | Basic |
| Native RDP/SSH client, file transfer, shareable links | Standard |
| Reach on-premises machines by IP over VPN or ExpressRoute | Standard |
| Session recording for audits | Premium |
| No public IP on Bastion itself (private-only) | Premium |

Microsoft notes that the cost difference between Standard and Premium is marginal and calls Premium the recommended choice for production deployments. When you compare costs with a jump box, count the admin hours for patching, monitoring and incidents, not only the VM itself.

## When does a jump box still make sense?

When admins need tools installed in the middle of the path, such as management consoles or scripts that must run inside the network. A hardened jump box without a public IP, reached through Bastion, is a reasonable pattern for that.

If some VMs must keep a reachable management port, use [Defender for Servers](https://www.m365.fm/community/u/mirko-p/blog/defender-for-servers-plans-setup-and-licensing/) Plan 2 just-in-time VM access. It adds deny rules for the selected ports and only opens the NSG or Azure Firewall for an approved IP address and time window, then restores the NSGs to their previous state.

## How do you replace a jump box with Azure Bastion?

You don't need a big-bang cutover, because Bastion lives in its own subnet and doesn't touch the jump box:

1. Create the `AzureBastionSubnet` (/26 or larger) and deploy Basic, Standard or Premium, based on the SKU table above.
2. On every VM subnet with an NSG, allow inbound 3389 and 22 from the AzureBastionSubnet address range.
3. Install the Microsoft Entra ID login extension on the VMs and assign the Virtual Machine User Login or Virtual Machine Administrator Login role plus Reader.
4. Move teams over one by one and check that nobody still signs in to the jump box.
5. Remove the jump box public IP, then the jump box itself.

My recommendation: make [Azure Bastion](https://www.m365.fm/entity/azure-bastion/) with Entra ID authentication the default entry point, remove public IPs from every VM, and keep JIT for the exceptions you can't move yet.

## Sources

- [What is Azure Bastion? (Microsoft Learn)](https://learn.microsoft.com/azure/bastion/bastion-overview)
- [Choose the right Azure Bastion SKU (Microsoft Learn)](https://learn.microsoft.com/azure/bastion/bastion-sku-comparison)
- [About Azure Bastion configuration settings (Microsoft Learn)](https://learn.microsoft.com/azure/bastion/configuration-settings)
- [Working with NSG access and Azure Bastion (Microsoft Learn)](https://learn.microsoft.com/azure/bastion/bastion-nsg)
- [Microsoft Entra ID authentication with Azure Bastion (Microsoft Learn)](https://learn.microsoft.com/azure/bastion/bastion-entra-id-authentication)
- [Connect to a VM via specified private IP address (Microsoft Learn)](https://learn.microsoft.com/azure/bastion/connect-ip-address)
- [Understanding just-in-time machine access (Microsoft Learn)](https://learn.microsoft.com/azure/defender-for-cloud/just-in-time-access-overview)
