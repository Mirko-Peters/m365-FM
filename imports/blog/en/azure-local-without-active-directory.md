---
title: "Azure Local Without Active Directory: How to Deploy It"
summary: "Azure Local without Active Directory works with local identity and Azure Key Vault. See the prerequisites, DNS records, portal steps and limits."
status: approved
publish: true
author: mirko-p
date: 2027-01-02
render: v2
topics: [azure-local, azure-key-vault, active-directory, azure-arc, hyperconverged-infrastructure]
video: sCmv8X5RM6w
video_title: "Stop Paying for Cloud VMs: Run Azure Local on a Mini PC"
video_date: 2027-01-01
keypoints:
  - "Azure Local can be deployed without Active Directory by using local identity with Azure Key Vault, available in release 2510 or later."
  - "Microsoft's release notes list local identity with Key Vault as generally available since release 2604, published in April 2026."
  - "Each Azure Local system needs its own Key Vault, and every node needs the same local administrator credentials and a static IP address."
  - "You still need DNS. The option that lets Azure Local run its own internal DNS service was introduced in release 2609 as a preview."
  - "The supported minimum for a hyperconverged machine is 32 GB of ECC memory, TPM 2.0 and two data drives of at least 500 GB, which rules out many mini PCs."
  - "Azure Local isn't free on your own hardware. Microsoft charges a host fee per physical core after a 60-day trial, unless Azure Hybrid Benefit covers it."
faq:
  - q: "Can I switch an existing Azure Local system from Active Directory to local identity?"
    a: "I found no documented conversion path. Microsoft's guide describes local identity as a choice you make while deploying a new system. Plan on a redeployment and check with Microsoft Support before you touch a production system."
  - q: "Can my virtual machines still join an Active Directory domain?"
    a: "The identity choice applies to the Azure Local hosts and the cluster. A guest VM has its own operating system and can use its own domain, as long as it can reach a domain controller and a DNS server that resolves the domain."
  - q: "What happens if someone deletes the Key Vault?"
    a: "The backup of secrets fails and the portal shows the extension as Failed. Recover the vault, assign the managed identity the Key Vault Secrets Officer and Key Vault Certificates Officer roles again, and confirm that the status returns to Succeeded."
  - q: "Can I use one Key Vault for several sites?"
    a: "No. Microsoft's guide asks for one Key Vault per cluster. With 50 branch systems, you need 50 vaults, so define a naming standard and alert rules before the rollout."
---

You can run Azure Local without Active Directory by choosing **Local Identity with Azure Key Vault** during deployment. The nodes then use local administrator accounts and certificates instead of a domain, and their recovery secrets are backed up to Azure Key Vault. You need release 2510 or later, static IP addresses and working DNS.

[Azure Local](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-local-vs-azure-arc/) is Microsoft's platform for running virtual machines and Kubernetes on your own hardware, managed from Azure.

## Does Azure Local need Active Directory?

No, not for the hosts. Microsoft first offered local identity as a preview. Its [release notes](https://learn.microsoft.com/en-us/azure/azure-local/whats-new) list the feature as generally available since release 2604, published in April 2026.

| | Active Directory | Local identity with Key Vault |
|---|---|---|
| Domain controller needed | Yes | No |
| Preparation | Organizational unit and deployment account | Local administrator on every node |
| Node-to-node trust | Domain | Certificates |
| DNS | Must resolve the domain | Zone with records for nodes and cluster |
| Key Vault | Required | Required, also used to back up recovery secrets |
| Good fit | Data centers with an existing domain | Branches, shops, edge sites and labs |

My recommendation: use local identity if the site has no domain today. If you already run Active Directory there and your team depends on domain-based tools, keep it.

## What are the limits of Azure Local without AD?

Check these points before you decide:

- **Management tools:** You manage the system through the Azure portal and PowerShell. According to [Microsoft's overview](https://learn.microsoft.com/en-us/azure/azure-local/deploy/deployment-local-identity-with-key-vault-overview), Windows Admin Center isn't supported, System Center Virtual Machine Manager is expected to have limited or no support, and Hyper-V Manager and Failover Cluster Manager might not work in all scenarios.
- **Local accounts:** You're responsible for rotating and securing the local administrator. You need this account whenever you add or repair a node.
- **Azure Virtual Desktop:** The portal only adds session hosts on Azure Local to [an AD DS domain](https://learn.microsoft.com/en-us/azure/virtual-desktop/azure-local-overview). Entra join works through PowerShell and other methods. See the [AVD prerequisites on Azure Local](https://www.m365.fm/community/u/mirko-p/blog/setting-up-azure-virtual-desktop-on-azure-local-prerequisites-and-pitfalls/).
- **Cost:** Dropping the domain controllers doesn't remove the Azure Local bill. The video promises no hourly compute charge, but Microsoft bills [a host fee per physical core](https://azure.microsoft.com/en-us/pricing/details/azure-local/) after a 60-day trial. Azure Hybrid Benefit can waive the fee for hyperconverged systems without external storage if you have Windows Server Datacenter licenses with active Software Assurance. Windows Server guests need licensing too, and Key Vault adds a charge.

## What do you need to deploy Azure Local without Active Directory?

You need the normal Azure Local prerequisites without the Active Directory part, plus these items from [Microsoft's local identity guide](https://learn.microsoft.com/en-us/azure/azure-local/deploy/deployment-local-identity-with-key-vault):

- **Local administrator:** Create a new local user with the same name and password on every node and add it to the Administrators group. Don't use the built-in Administrator account. The password needs at least 14 characters.
- **Static IP addresses:** The nodes don't support DHCP in this setup.
- **DNS:** Create host (A) records for each node and one for the cluster. The cluster record uses the first address of the IP range you reserve for the system. I recommend your own DNS server for production.
- **SSH:** Enable it on each node for remote access from the Azure portal.
- **Key Vault:** Plan one per cluster, with [public network access](https://learn.microsoft.com/en-us/azure/azure-local/concepts/system-requirements-23h2) and [without private endpoints](https://learn.microsoft.com/en-us/azure/azure-local/deploy/deploy-via-portal).
- **Azure roles:** You need [Contributor and User Access Administrator](https://learn.microsoft.com/en-us/azure/azure-local/deploy/deployment-prerequisites) on the subscription.
- **Cloud witness:** A system with two nodes needs an Azure Storage account.

### Can you deploy without your own DNS server?

Yes, but only as a preview. Since release 2609, Azure Local can run an internal DNS service for the cluster itself. It isn't meant for your VMs or Kubernetes workloads, so those still need another DNS server. To use it, select **No** on the **Networking** tab when asked whether you have an existing DNS service.

## How do you deploy Azure Local with local identity?

Prepare the nodes and DNS first, then use the normal portal deployment with a different identity choice.

1. Install the Azure Local operating system on each node and set the IP address, gateway and DNS server with SConfig.
2. Create the local administrator with SConfig option 3 or with `New-LocalUser` and `Add-LocalGroupMember`.
3. Create the DNS records and test each one:

   ```powershell
   Resolve-DnsName "node01.edge.contoso.com"
   ```

4. Restart the nodes and register them with [Azure Arc](https://www.m365.fm/entity/azure-arc/).
5. Start the Azure Local deployment in the Azure portal and add the machines.
6. On the **Networking** tab, enter the **Zone name** and the DNS server.
7. Select **Local Identity with Azure Key Vault** as the identity provider and create or select the vault. Microsoft's guides place this choice on the **Management** tab or the **Basics** tab, so check both.
8. Run the validation, fix any errors and select **Create**.

Microsoft estimates 1.5 to 2 hours for a single machine and about 2.5 hours for two nodes.

## How do you verify that Azure Local uses local identity?

Run two commands on a node:

```powershell
(Get-WmiObject Win32_ComputerSystem).Domain
Get-ClusterResource "Cluster Name" | Get-ClusterParameter ADAware
```

The first should return `WORKGROUP`. The second should show the value 2, which stands for local identity. A value of 1 means Active Directory.

Then open the vault's **Secrets** page and check that the BitLocker keys and the recovery administrator password are there. I'd also make sure someone is notified about the two Key Vault alerts Microsoft documents, `KeyVaultDoesNotExist` and `KeyVaultAccess`.

## Can you run Azure Local without AD on a mini PC?

Usually not for production, because many mini PCs miss Microsoft's minimum hardware. The video on this page calls 16 to 32 GB of memory and one extra SSD enough. Microsoft's [minimum for hyperconverged deployments](https://learn.microsoft.com/en-us/azure/azure-local/concepts/system-requirements-23h2) is higher:

| Component | Microsoft's minimum per machine |
|---|---|
| Memory | 32 GB with error correction (ECC) |
| Boot drive | 200 GB |
| Data drives | Two, at least 500 GB each |
| Network | Two adapters from the Windows Server Catalog |
| Security | TPM 2.0 and Secure Boot |

Microsoft may only provide support for hardware in the Azure Local catalog. If you can't meet the memory and ECC requirements, Microsoft points to a virtual deployment.

Mini PCs such as the ASUS NUC 14 Pro fit a different variant, [small form factor deployments](https://learn.microsoft.com/en-us/azure/azure-local/small-form-factor/small-form-factor-overview), which are in preview. They're Linux-based, run containers and Kubernetes, and [don't support Azure Local VMs](https://learn.microsoft.com/en-us/azure/azure-local/plan/find-your-deployment-type).

## Sources

- [Microsoft Learn: Deploy Azure Local using local identity with Azure Key Vault](https://learn.microsoft.com/en-us/azure/azure-local/deploy/deployment-local-identity-with-key-vault)
- [Microsoft Learn: Local identity with Key Vault overview](https://learn.microsoft.com/en-us/azure/azure-local/deploy/deployment-local-identity-with-key-vault-overview)
- [Microsoft Learn: What's new in Azure Local](https://learn.microsoft.com/en-us/azure/azure-local/whats-new)
- [Microsoft Learn: Deployment prerequisites](https://learn.microsoft.com/en-us/azure/azure-local/deploy/deployment-prerequisites)
- [Microsoft Learn: Deploy Azure Local using the Azure portal](https://learn.microsoft.com/en-us/azure/azure-local/deploy/deploy-via-portal)
- [Microsoft Learn: System requirements](https://learn.microsoft.com/en-us/azure/azure-local/concepts/system-requirements-23h2)
- [Microsoft Learn: Small form factor deployments](https://learn.microsoft.com/en-us/azure/azure-local/small-form-factor/small-form-factor-overview)
- [Microsoft Learn: Find your deployment type](https://learn.microsoft.com/en-us/azure/azure-local/plan/find-your-deployment-type)
- [Microsoft Learn: Azure Virtual Desktop on Azure Local](https://learn.microsoft.com/en-us/azure/virtual-desktop/azure-local-overview)
- [Microsoft Azure: Azure Local pricing](https://azure.microsoft.com/en-us/pricing/details/azure-local/)
