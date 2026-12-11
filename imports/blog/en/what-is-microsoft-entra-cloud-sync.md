---
title: "What Is Microsoft Entra Cloud Sync? How It Works, When It Fits"
summary: "Microsoft Entra Cloud Sync syncs Active Directory users, groups and contacts to Entra ID with a light agent and cloud-run engine. How it works and when it fits."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [entra-cloud-sync, entra-connect, active-directory, password-hash-synchronization, hybrid-entra-join, exchange-hybrid-deployment]
video: OMChkLFANTU
video_title: "Microsoft Entra Cloud Sync   Simply Explained"
video_date: 2026-11-01
keypoints:
  - "Microsoft Entra Cloud Sync is a hybrid identity sync service for users, groups and contacts from Active Directory to Entra ID."
  - "A lightweight provisioning agent on a domain-joined server uses outbound connections only; the sync logic runs in the Microsoft cloud."
  - "The cloud provisioning service runs on a scheduler and synchronizes every two minutes."
  - "Microsoft recommends three active agents for high availability. Failover between agents needs no configuration change."
  - "Documented limits: up to 150,000 objects per domain and groups of up to 50,000 members."
  - "Cloud Sync can't configure pass-through authentication or AD FS and has no advanced sync rule engine like Connect Sync."
  - "My rule of thumb: start with one test group, run provision on demand, then widen the scope to OUs."
faq:
  - q: "Can I install the Cloud Sync agent on a domain controller?"
    a: "Yes. Microsoft Learn says installing the agent on a domain controller is supported. The host must be domain-joined, should be treated as a tier 0 server, and Windows Server Core isn't supported. A dedicated member server keeps the domain controller cleaner, but both options are documented."
  - q: "Does Cloud Sync need inbound firewall ports?"
    a: "No. The agent keeps an outbound connection to Microsoft Entra services. Microsoft lists port 443 for all service traffic, port 80 for certificate revocation list downloads, and optional port 8080 for status reports if 443 is unavailable. The proxy must support at least HTTP 1.1 with chunked encoding."
  - q: "Why don't users from a nested group appear when I scope by security group?"
    a: "Group scoping doesn't follow nesting. Microsoft Learn states that nested objects beyond the first level aren't included. Add users directly to the scoping group, or scope by organizational unit once the pilot is done."
  - q: "What happens when Cloud Sync tries to delete too many objects?"
    a: "If you enable accidental deletion prevention, synchronization stops when the number of deletes reaches your threshold and a notification goes to the configured email. The status shows Delete threshold exceeded. You then either allow the deletes or fix the cause and restart sync."
  - q: "Can Cloud Sync and Entra Connect Sync run at the same time?"
    a: "Yes, during a pilot. Microsoft Learn describes a coexistence phase where pilot objects stay in Connect Sync scope and custom cloudNoFlow and JoinNoFlow rules stop Connect Sync from exporting them. Removing the pilot OU from Connect Sync scope too early can export group membership deletes. Microsoft recommends the guided migration tool if you're eligible."
---

Microsoft Entra Cloud Sync is Microsoft's cloud-managed service that synchronizes users, groups and contacts from on-premises Active Directory to Microsoft Entra ID. A small provisioning agent inside your network reads Active Directory and talks outbound to Entra, while the sync engine, scoping and attribute mappings run and are configured in the Microsoft Entra admin center.

In practice, Cloud Sync is the lighter alternative to Entra Connect Sync: no local sync engine or SQL database to maintain, but fewer customization options. This article covers what stays on your servers, the limits that decide whether it fits, and a safe way to start.

## How does Microsoft Entra Cloud Sync work?

Cloud Sync splits the job in two. An on-premises agent does the reading, and a cloud service does the orchestration.

- **Microsoft Entra provisioning agent.** Microsoft describes it as a lightweight agent that acts as a secure bridge between Active Directory and Entra ID. It uses the same technology as Entra Application Proxy and pass-through authentication, needs only outbound connections and updates itself from the cloud.
- **Microsoft Entra provisioning service.** The cloud service runs on a scheduler and synchronizes every two minutes. It sends requests to the agent, the agent queries Active Directory, scoping rules and attribute mappings are applied, and the service writes the changes to Entra ID.

The practical difference from [Entra Connect](https://www.m365.fm/entity/entra-connect/) Sync is that there is no local sync engine with its own SQL database to patch and troubleshoot. You manage the configuration under **Entra ID > Entra Connect > Cloud sync**, with at least the Hybrid Identity Administrator role.

## What are the Microsoft Entra Cloud Sync requirements?

The provisioning agent needs a domain-joined Windows Server with at least 4 GB RAM, .NET Framework 4.7.1 or later and TLS 1.2 enabled. Microsoft recommends Windows Server 2025 or 2022, and Server Core isn't supported.

| Requirement | What Microsoft Learn documents |
|---|---|
| Host | Domain-joined server, treated as tier 0; a domain controller is supported |
| Service account | A gMSA created during setup (`domain\provAgentgMSA$`), needs Domain or Enterprise Admin credentials once |
| Network | Outbound 443 for service traffic, 80 for CRL checks, 8080 optional for status |
| High availability | Three active agents recommended |
| Scale | Up to 150,000 objects per domain, groups up to 50,000 members |

Multiple agents are active at the same time. If one goes offline, another healthy agent continues the work without a configuration change. That replaces the active and staging server pattern many teams run with Connect Sync.

## What can Microsoft Entra Cloud Sync synchronize?

Cloud Sync synchronizes users, groups and contacts, with [password hash synchronization](https://www.m365.fm/entity/password-hash-synchronization/) as an option you select when you create the configuration. It also covers a few scenarios beyond basic object sync.

- **Disconnected forests.** Each forest gets its own agents, and all of them report to the same tenant. Microsoft names mergers and acquisitions as a typical case. The feature also covers forests that can't be connected to each other.
- **Device sync for hybrid join.** With device sync enabled, Cloud Sync synchronizes computer objects so devices can become Microsoft Entra hybrid joined. It is off by default, needs agent version 1.1.1107 or later, and requires a service connection point configured once per forest with Enterprise Admin rights.
- **Exchange hybrid writeback.** Cloud Sync can write Exchange Online attributes such as `msExchArchiveStatus` and the safe and blocked sender hashes back to Active Directory. It is off by default, needs the Exchange schema in Active Directory and agent 1.1.1107.0 or later. Learn also describes a Microsoft Graph setup path that appears to be in public preview, so check its current status before you depend on it.
- **Group provisioning to Active Directory.** Cloud Sync can provision cloud security groups back to Active Directory for on-premises apps. Microsoft Learn lists Microsoft Entra ID P1 for the first two new configurations per tenant and Microsoft Entra ID Governance for more than two.

## What are the limitations of Microsoft Entra Cloud Sync?

Cloud Sync is the wrong choice when you depend on something it doesn't do. Microsoft's decision guide lists these gaps compared with Connect Sync:

- Pass-through authentication and AD FS can't be configured from Cloud Sync. PTA and Seamless SSO keep working, but they are managed separately.
- No advanced sync rule engine. Cloud Sync uses an expression builder for attribute changes, and attribute-based filtering is limited.
- No cross-forest references, no merging of attributes from several domains and no reconciliation of out-of-band changes.
- More than 150,000 objects in one domain or groups above 50,000 members.

My recommendation: if your current Connect Sync server carries years of custom rules that nobody has documented, export and review them before you plan anything. A tool that does less is only simpler if you don't need the missing part. For a feature-by-feature view, see [Entra Connect Sync vs Cloud Sync](https://www.m365.fm/community/u/mirko-p/blog/entra-connect-sync-vs-cloud-sync-differences/).

## How do you set up Microsoft Entra Cloud Sync safely?

Install the agents, create a narrow configuration, and test one user before you widen the scope.

1. Install the provisioning agent on three servers.
2. In the admin center, select **New configuration** and **AD to Microsoft Entra ID sync**, then pick the domain and decide on password hash sync.
3. Scope to **Selected security groups** for the pilot. Microsoft advises group scoping only for pilots, and nested members beyond the first level aren't included.
4. Keep the default attribute mappings unless you have a written business reason to change one.
5. Open **Provision on demand**, enter a user's distinguished name and read the four steps: import, scope, match, action. The match step shows whether Entra ID joins an existing account or creates a new one.
6. Turn on **Prevent accidental deletions** under **Properties** (pencil next to **Basics**) and set a threshold and a notification email.
7. Widen the scope to **Selected organizational units** once the pilot users look right.

One trap: provision on demand ignores scoping filters for the selected user. A green result proves the mapping works, not that the user is in scope. Check the scope separately.

My rule of thumb: if the agent installs but never syncs, look at the network path first. The [Cloud Sync agent timeout checklist](https://www.m365.fm/community/u/mirko-p/blog/fix-entra-cloud-sync-agent-timeout/) walks through DNS, proxy, TLS inspection and certificates in that order.

## Sources

- [What is Microsoft Entra Cloud Sync?](https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/what-is-cloud-sync)
- [Migration decision guide: Connect Sync to Cloud Sync](https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/connect-to-cloud-sync-decision-guide)
- [Prerequisites for Microsoft Entra Cloud Sync](https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-prerequisites)
- [Configure Cloud Sync](https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-configure)
- [Provision on demand](https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-on-demand-provision)
- [Accidental deletion prevention](https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-accidental-deletes)
- [Device sync with Cloud Sync](https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/device-sync)
- [Exchange hybrid writeback with Cloud Sync](https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/exchange-hybrid)
- [Prerequisites for provisioning from Microsoft Entra ID to Active Directory](https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/how-to-prerequisites-provision-entra-to-active-directory)
- [Pilot: migrate from Connect Sync to Cloud Sync](https://learn.microsoft.com/en-us/entra/identity/hybrid/cloud-sync/tutorial-pilot-aadc-aadccp)
