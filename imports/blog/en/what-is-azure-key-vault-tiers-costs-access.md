---
title: "What Is Azure Key Vault? Tiers, Costs and Access Explained"
summary: "Azure Key Vault is Microsoft's managed cloud service for secrets, encryption keys and certificates. Learn the tiers, how billing works and who gets access."
status: approved
publish: true
author: mirko-p
date: 2026-12-11
render: v2
topics: [azure-key-vault, secrets-management, managed-identity, azure-rbac, azure-key-vault-managed-hsm]
video: 3-glyvBK8fM
video_title: "Azure Key Vault Tutorial: Stop Leaking Your Secrets!"
video_date: 2026-10-20
keypoints:
  - "Azure Key Vault stores three object types: secrets (passwords, API keys, connection strings), cryptographic keys and TLS/SSL certificates."
  - "Standard uses software keys validated to FIPS 140 Level 1. Premium adds HSM-protected keys on FIPS 140-3 Level 3 validated HSMs."
  - "Billing is per 10,000 transactions plus a monthly fee per HSM-protected key. Only HSM keys used in the prior 30 days are charged."
  - "Owner, Contributor and Key Vault Contributor manage the vault, not the data. Reading a secret needs a data plane role such as Key Vault Secrets User."
  - "Since API version 2026-02-01, Azure RBAC is the default for new vaults. Older control plane API versions retire on February 27, 2027."
  - "Under the access policy model, anyone with Contributor rights on the vault can grant themselves access to every secret."
faq:
  - q: "Is Azure Key Vault free?"
    a: "No, but it's cheap for most apps. There is no fixed monthly fee for a vault. You pay per 10,000 transactions, plus a monthly fee for each HSM-protected key on Premium and for certificate renewals. Check current prices for your region in the Azure pricing calculator, because the public pricing page varies by region."
  - q: "How many secrets can one key vault hold?"
    a: "Microsoft sets no limit on the number of keys, secrets or certificates per vault, or on versions per object. The real limits are throttling: 4,000 transactions per 10 seconds per vault for most secret operations, and 300 per 10 seconds for creating secrets and importing keys or certificates combined."
  - q: "Does my app pick up a rotated secret automatically?"
    a: "It depends on how the app reads it. App Service, Azure Functions and Logic Apps (Standard) with an unversioned Key Vault reference refetch the latest version within 24 hours, or immediately when the app configuration changes. A reference pinned to a specific secret version never picks up the new value."
  - q: "What is the difference between Azure Key Vault and Managed HSM?"
    a: "A key vault stores secrets, certificates and software- or HSM-backed keys. A Managed HSM pool stores only HSM-backed keys and has its own role model and limits, such as 5,000 keys per HSM instance. Use Managed HSM only when compliance demands a dedicated, single-tenant HSM."
---

Azure Key Vault is Microsoft's managed cloud service for storing secrets, encryption keys and TLS/SSL certificates in one place, with access controlled by Microsoft Entra ID. Applications fetch values at runtime instead of keeping passwords and API keys in code or config files, and every access can be logged.

This guide covers what Key Vault stores, which tier to pick, how billing works and the access model that trips up most teams.

## What can you store in Azure Key Vault?

You can store three object types: secrets, cryptographic keys and certificates. All three can live in the same vault.

| Object | Typical content | What Key Vault does with it |
|---|---|---|
| Secret | Database passwords, API keys, connection strings, storage account keys | Stores the value, keeps every version, returns it to authorized callers |
| Key | RSA, EC and (Premium only) AES keys for encryption at rest, customer-managed keys | Creates, imports and uses keys for crypto operations; HSM keys never leave the HSM boundary |
| Certificate | Public and private TLS/SSL certificates | Provisions, stores and renews certificates for Azure services and your own apps |

Updating a secret doesn't overwrite it. Key Vault creates a new version and keeps the old ones. A backup fails once an object has more than 500 versions, and old versions can't be deleted, so don't let a script rewrite a secret every few minutes.

## What is Azure Key Vault used for?

Use it whenever an Azure workload needs a credential, key or certificate that a human shouldn't paste into a config file. Microsoft lists integrations with Azure Disk Encryption, Always Encrypted and Transparent Data Encryption in SQL, and App Service.

The most common pattern is App Service or Azure Functions: an app setting holds a reference like `@Microsoft.KeyVault(VaultName=myvault;SecretName=mysecret)` instead of the password. The app's managed identity reads the secret, and the value never appears in the portal or the repo.

My rule of thumb: one vault per application per environment. Dev, test and production never share a vault. If one vault is compromised, only that workload's secrets are exposed.

## Azure Key Vault Standard vs Premium: which tier do you need?

Standard protects keys in software. Premium adds keys protected by hardware security modules (HSMs). Secrets and certificates work the same in both tiers.

| | Standard | Premium | Managed HSM |
|---|---|---|---|
| Key protection | Software, FIPS 140 Level 1 validated | Software plus HSM-protected keys, FIPS 140-3 Level 3 validated | HSM-backed keys only |
| Stores secrets and certificates | Yes | Yes | No |
| HSM key types | None | RSA-HSM, EC-HSM, OCT-HSM (AES) | HSM keys |
| Typical use | App secrets, certificates, software keys | Customer-managed keys with a compliance requirement for HSMs | Dedicated HSM pool for strict key custody rules |

My recommendation: start with Standard. Move a vault to Premium only when an auditor or a contract asks for HSM-protected keys. Managed HSM is a separate service billed per pool per hour, not an upgrade path for app secrets.

## How much does Azure Key Vault cost?

There is no fixed fee per vault and no line item for storing a secret. You pay per 10,000 transactions, plus a monthly fee for each HSM-protected key and a fee per certificate renewal request.

Billing details from Microsoft's pricing page:

- Secrets operations are billed per 10,000 transactions in both tiers.
- HSM-protected keys on Premium are billed per key per month. Only keys used in the prior 30 days are charged, but each key version counts as a separate key.

Prices differ by region and currency, so take the exact figures from the Azure pricing calculator for your region. A web app that reads a few secrets at startup costs little. The expensive mistake is code that reads a secret on every request: it drives up transactions and can hit throttling, which is 4,000 transactions per 10 seconds per vault for most secret operations. Cache secrets in the app or use App Service Key Vault references, which refetch values every 24 hours.

## How does access to Azure Key Vault work?

Every request is authenticated by Microsoft Entra ID. Authorization then runs through one of two permission models: Azure RBAC or the legacy vault access policy.

Access has two layers. The control plane manages the vault itself: create, delete, network settings, tags. The data plane is the content: reading a secret, using a key. Microsoft is explicit that the Key Vault Contributor role is for control plane operations only and does not allow access to keys, secrets and certificates. For the content you assign data plane roles:

| Role | What it allows |
|---|---|
| Key Vault Reader | Read metadata of the vault and its objects, not secret values |
| Key Vault Secrets User | Read secret contents |
| Key Vault Secrets Officer | Any action on secrets except managing permissions |
| Key Vault Certificates Officer | Any action on certificates except managing permissions |
| Key Vault Crypto User | Perform cryptographic operations with keys |
| Key Vault Administrator | All data plane operations, but no role assignments |

These roles only work on vaults that use the Azure RBAC permission model.

Applications should authenticate with a managed identity. Microsoft recommends managed identities and lists service principals with a secret or certificate as not recommended, because the bootstrap secret is hard to rotate. For the identity side, see our guides to [Microsoft Entra workload identities](https://www.m365.fm/community/u/mirko-p/blog/what-are-microsoft-entra-workload-identities/) and [service principals in Entra ID](https://www.m365.fm/community/u/mirko-p/blog/service-principals-in-entra-id-best-practices-and-pitfalls/).

## Should you use access policies or Azure RBAC?

Use Azure RBAC. Microsoft calls access policies a legacy model and recommends RBAC for improved security.

The reason is the trap from the video. Under the access policy model, users with Contributor, Key Vault Contributor or any role that includes `Microsoft.KeyVault/vaults/write` can grant themselves data plane access by writing an access policy. Under RBAC, granting data access requires Owner or User Access Administrator, and RBAC works with Privileged Identity Management for time-limited access.

Two dates matter right now:

- Starting with API version 2026-02-01, new vaults are created with Azure RBAC by default. Existing vaults keep their current model, and access policies remain supported.
- All Key Vault control plane API versions before 2026-02-01 retire on February 27, 2027. Update your deployment tooling before then.

My recommendation: check the Access configuration of every vault this month. If it says Vault access policy, plan the migration to RBAC and review who holds Contributor on the vault.

## Which safety settings should every vault have?

Turn on purge protection and keep soft delete on. Soft delete is on by default for new vaults and can't be disabled once enabled. Deleted vaults and objects stay recoverable for 7 to 90 days, 90 by default. You set the retention period at creation and can't change it later.

Purge protection is off by default. Once enabled, nobody, including Microsoft, can disable it or permanently delete the vault before the retention period ends. Services such as Azure Storage require it for customer-managed keys.

## Related

- [Azure Key Vault](https://www.m365.fm/entity/azure-key-vault/)
- [Managed identity](https://www.m365.fm/entity/managed-identity/)

## Sources

- [About Azure Key Vault (Microsoft Learn)](https://learn.microsoft.com/azure/key-vault/general/overview)
- [Azure Key Vault basic concepts (Microsoft Learn)](https://learn.microsoft.com/azure/key-vault/basic-concepts)
- [Key Vault pricing (Microsoft Azure)](https://azure.microsoft.com/pricing/details/key-vault/)
- [Azure Key Vault service limits (Microsoft Learn)](https://learn.microsoft.com/azure/key-vault/general/service-limits)
- [Provide access with Azure RBAC (Microsoft Learn)](https://learn.microsoft.com/azure/key-vault/general/rbac-guide)
- [Azure RBAC vs. access policies (legacy) (Microsoft Learn)](https://learn.microsoft.com/azure/key-vault/general/rbac-access-policy)
- [Prepare for Key Vault API version 2026-02-01 (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/key-vault/general/access-control-default)
- [Soft-delete overview (Microsoft Learn)](https://learn.microsoft.com/azure/key-vault/key-vault-ovw-soft-delete)
- [Recovery management with soft delete and purge protection (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/key-vault/general/key-vault-recovery)
- [Use Key Vault references as app settings (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/app-service/app-service-key-vault-references)
