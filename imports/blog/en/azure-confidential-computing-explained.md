---
title: "Azure Confidential Computing: What It Is and How It Works"
summary: "Azure confidential computing protects data in use by processing it in a hardware-based, attested TEE. Learn how it works, what it covers and when you need it."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [azure-confidential-computing, confidential-computing, azure-key-vault-managed-hsm, secure-key-release, azure-virtual-machines]
video: AC9XIu56jXk
video_title: "What is Azure Confidential Computing? Data in Use Explained"
video_date: 2026-12-04
keypoints:
  - "Azure confidential computing protects data in use by running computation in a hardware-based, attested Trusted Execution Environment (TEE)."
  - "Azure already encrypts data at rest and in transit. Confidential computing adds protection while the CPU processes the data, including protection for cryptographic keys."
  - "Microsoft Learn says that when confidential computing is enabled and properly configured, Microsoft can't access unencrypted customer data."
  - "Azure confidential VMs run on AMD SEV-SNP or Intel TDX hardware and create a hardware-enforced boundary between the workload and the hypervisor and host management code."
  - "Secure Key Release in Azure Key Vault Premium and Managed HSM releases a key only to a TEE whose attestation token, typically from Microsoft Azure Attestation, meets the key's release policy."
  - "Confidential computing does not replace identity, permissions, patching or secure code. It only narrows who can see data during processing."
faq:
  - q: "Do I need to rewrite my application to use Azure confidential computing?"
    a: "Usually not for confidential VMs. Microsoft Learn says you can use them for cloud migrations without modifying your code. Application enclaves such as Intel SGX are different: they need enclave-aware development with compatible SDKs, and you decide which part of the application runs inside the enclave."
  - q: "Can Microsoft administrators see data inside a confidential VM?"
    a: "Microsoft Learn states that when Azure confidential computing is enabled and properly configured, Microsoft can't access unencrypted customer data. The protection comes from a hardware root of trust that the cloud provider does not control, not from policy alone."
  - q: "Which Azure features don't work with confidential VMs?"
    a: "The confidential VM overview lists Azure Site Recovery, Accelerated Networking, live migration, dynamic memory and screenshots under boot diagnostics as not supported, plus limited Azure Compute Gallery support. Azure Backup for confidential VMs is in public preview. Check the current list before you migrate a workload."
  - q: "Can I turn on confidential OS disk encryption after deployment?"
    a: "No. Microsoft Learn says the confidential OS disk encryption setting can't be changed after the VM is deployed. Decide at creation time whether you want it, and whether it uses platform-managed or customer-managed keys."
  - q: "Is confidential computing the same as Trusted Launch?"
    a: "No. Trusted Launch protects the boot chain of Generation 2 VMs with Secure Boot and a virtual TPM. Confidential VMs add hardware-based isolation from the hypervisor and host management code. They are separate options: Learn lists the confidential DC and EC VM families as not supported for Trusted Launch."
---

Azure confidential computing is a set of Azure services that protect data in use. Data is processed inside a hardware-based, attested Trusted Execution Environment (TEE), so the host, the hypervisor and the cloud operator can't read it while the CPU works on it. It closes the gap that encryption at rest and in transit leaves open. The most direct entry point is a confidential VM, which needs no code changes. Attestation and Secure Key Release make sure keys reach only verified environments.

## What is Azure confidential computing?

Azure confidential computing is the Azure implementation of the Confidential Computing Consortium (CCC) definition: "Confidential Computing protects data in use by performing computation in a hardware-based, attested Trusted Execution Environment." Microsoft co-founded the CCC in 2019 and provides TEEs in Azure that follow this definition.

Three terms carry the whole concept:

- **Data in use** is data loaded into memory while an application processes it, for example a payroll run, a payment check or an AI prompt.
- **A Trusted Execution Environment (TEE)** is a hardware-protected area inside the processor where approved code handles sensitive data. The processor, not the host software, decides who can read that memory.
- **Attestation** is signed evidence from the hardware about what started inside the TEE. Other systems check it before they hand over secrets.

## Why encryption at rest and in transit is not enough

Encryption at rest protects stored data, and encryption in transit protects data on the network. Neither protects the moment a processor works on the data, because the data must be readable in memory.

| Data state | Example | Standard protection | Who could still see it |
|---|---|---|---|
| At rest | Database file, backup, disk | Storage encryption | Only someone with the key |
| In transit | Browser to app, app to database | TLS | Only the endpoints |
| In use | Payroll calculation in memory | Confidential computing (TEE) | Without a TEE: privileged host-level software |

Microsoft Learn puts it this way: Azure already encrypts data at rest and in transit, and confidential computing helps protect data in use, including cryptographic keys. The threat model reduces the trust you need in operators and other privileged actors while code and data are running.

## How does a Trusted Execution Environment protect data?

A TEE protects data by letting the CPU enforce the memory boundary. On Azure, the hypervisor still schedules and runs your VM, but it sits outside that boundary and can't simply read the protected memory.

The Learn use-case page says confidential computing helps protect workloads from the host, the hypervisor, host administrators and other privileged actors. Azure uses a hardware root of trust that the cloud provider does not control. The protection covers code as well as data, which matters when the application contains private logic such as a fraud rule or a pricing model.

## How does attestation work in Azure?

Attestation proves that a workload runs in a genuine TEE with the expected settings before any secret reaches it. Microsoft Azure Attestation is the service that receives evidence from the hardware, turns it into claims, checks them against your policy and issues a signed token.

The typical flow with customer-managed keys:

1. The confidential VM or container starts on supported hardware.
2. It sends hardware evidence to Microsoft Azure Attestation.
3. Azure Attestation validates the evidence and returns a signed token.
4. Azure Key Vault checks that token against the key's release policy.
5. Only if the claims match does Key Vault release the key into the TEE.

This is **Secure Key Release (SKR)**. Learn describes it as a feature of Azure Key Vault Premium and [Azure Key Vault Managed HSM](https://www.m365.fm/entity/azure-key-vault-managed-hsm/) that releases an HSM-protected key only to an attested TEE. The key must be created as exportable with an SKR policy attached, and Azure Attestation is the natively integrated attestation service for SKR. No valid proof, no key: a copied workload in the wrong environment can't decrypt the data.

## Which Azure services support confidential computing?

Confidential VMs are the most direct entry point. Several services build on them. The Learn products page lists, among others:

| Offering | What it does | Status (Learn, late 2026) |
|---|---|---|
| Confidential VMs, AMD SEV-SNP (DCasv5, ECasv5, DCasv6, ECasv6) | Memory protection against privileged access for whole VMs | Generally available |
| Confidential VMs, Intel TDX (DCesv6, ECesv6) | VM-level confidentiality | Generally available |
| Confidential GPU VMs (NCCadsH100v5) | Linked CPU and GPU TEEs for AI workloads | Generally available |
| Confidential containers on Azure Container Instances | Container-level integrity and attestation | Generally available |
| Confidential containers on AKS | Container-level isolation for Kubernetes pods | Public preview |
| Always Encrypted with secure enclaves | Query processing on encrypted columns inside a TEE | Generally available |
| Azure Virtual Desktop and Azure Databricks on confidential VMs | Protected desktops and lakehouse compute | Generally available |

**Confidential VMs** need no code changes. Learn says you can use them for cloud migrations without modifying your code. They boot only after the platform passes attestation, and they can use confidential OS disk encryption, which binds the disk keys to the VM's TPM. You choose between platform-managed and [customer-managed keys](https://www.m365.fm/entity/customer-managed-keys/) for it at deployment, and the setting can't be changed later.

**Application enclaves such as Intel SGX** are the more granular option: you decide which part of the application runs in the enclave, but the code must be written for it with enclave-aware SDKs.

## When should you use confidential computing?

Use confidential computing when the risk sits in the moment data is processed, not only where it is stored. Learn names regulated industries such as government, financial services and healthcare, and multiparty scenarios where several banks or hospitals run agreed analytics on combined data without seeing each other's raw records.

Good candidates:

- Payroll, payment and identity systems that hold personal or financial data in memory
- Analytics across organizations, such as joint fraud detection
- AI workloads that process internal documents or private prompts
- Workloads where policy requires that the cloud operator can't access data during processing

Weak candidates are workloads with low-sensitivity data, or apps that rely on features confidential VMs don't support. The confidential VM overview lists Azure Site Recovery, Accelerated Networking, live migration and dynamic memory as unsupported.

My recommendation: start with one workload, not a platform decision. Ask "who can see this data in memory while it runs?" If the answer is a problem for your auditors, move the processing part to a confidential VM and connect attestation and Secure Key Release before you load real data.

## What does confidential computing not protect?

A TEE limits access from outside the boundary. It does not fix problems inside it. A bug in your code, a stolen password or broad permissions still expose data, because the attacker then acts as an approved user. You still need [Microsoft Entra ID](https://www.m365.fm/entity/entra-id/), least-privilege access, network rules, patching, backups and logging.

My rule of thumb: confidential computing is the third lock next to encryption at rest and in transit, not a replacement for the other two or for identity. For the boot-chain side of VM security, see [Trusted launch for Azure VMs and session hosts explained](https://www.m365.fm/community/u/mirko-p/blog/trusted-launch-for-azure-vms-and-session-hosts-explained/).

## Sources

- [What is confidential computing? (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/confidential-computing/overview)
- [Azure confidential computing products (Microsoft Learn)](https://learn.microsoft.com/azure/confidential-computing/overview-azure-products)
- [About Azure confidential VMs (Microsoft Learn)](https://learn.microsoft.com/en-ca/azure/confidential-computing/confidential-vm-overview)
- [Microsoft Azure Attestation overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/attestation/overview)
- [Secure Key Release with Azure Key Vault and confidential computing (Microsoft Learn)](https://learn.microsoft.com/en-ca/azure/confidential-computing/concept-skr-attestation)
- [Confidential computing use cases (Microsoft Learn)](https://learn.microsoft.com/en-ca/azure/confidential-computing/use-cases-scenarios)
- [Confidential containers on AKS (Microsoft Learn)](https://learn.microsoft.com/en-ca/azure/confidential-computing/confidential-containers-on-aks-preview)
- [Application enclaves (Microsoft Learn)](https://learn.microsoft.com/en-ca/azure/confidential-computing/application-development)
- [Trusted Launch for Azure virtual machines (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/virtual-machines/trusted-launch)
