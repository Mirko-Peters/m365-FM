---
title: "What Is Microsoft Defender EASM? Discovery, Billing, Limits"
summary: "Microsoft Defender EASM maps your internet-facing assets from the outside. How discovery works, which assets are billed, and how results reach Sentinel."
status: approved
publish: true
author: mirko-p
date: 2026-12-03
render: v2
topics: [microsoft-defender-easm, microsoft-security-exposure-management, microsoft-sentinel, microsoft-defender-for-cloud, log-analytics, microsoft-security-copilot]
video: nYXRwGuEhV0
video_title: "Microsoft Defender EASM: Finding Your Hidden Attack Surface"
video_date: 2026-12-02
keypoints:
  - "Defender EASM maps what the internet can see of your organization, starting from known seeds such as domains, IP blocks, hosts, ASNs and Whois organizations."
  - "Only assets in the Approved Inventory state are billed. Candidate, Dependency, Monitor Only and Requires Investigation assets cost nothing."
  - "Billing is per asset per day, and your first Defender EASM resource comes with a 30-day free trial."
  - "Data connections export approved assets, insights or both to Log Analytics (workspace in the same tenant) or Azure Data Explorer; EASM also feeds the Exposure Management EASM initiative."
  - "Cross-tenant access, including through Azure Lighthouse, is not supported, so MSPs need one Defender EASM resource per customer tenant."
faq:
  - q: "What is Microsoft Defender EASM?"
    a: "Microsoft Defender External Attack Surface Management is an Azure service that continuously discovers and maps your internet-facing infrastructure from the outside. It starts from known seeds such as domains or IP blocks, follows public connections recursively, and builds an inventory of domains, hosts, IP addresses, certificates, pages and more, with dashboards that flag vulnerabilities and hygiene issues."
  - q: "Is Microsoft Defender EASM being retired?"
    a: "As of 2 December 2026, the Defender EASM documentation on Microsoft Learn shows no retirement or deprecation notice. The Defender EASM data-connections documentation states that the HTTP Data Collector API, used by the older Log Analytics data connection, is deprecated as of 14 September 2026. New connections use the Logs Ingestion API, so check connections you created earlier."
  - q: "How can I estimate my Defender EASM bill before approving assets?"
    a: "Use the 30-day free trial on your first Defender EASM resource. Under Manage > Billable assets you see a 30-day chart and current counts by asset type, including approved host:IP combinations, domains and active IP addresses with duplicates excluded. Microsoft's pages do not publish a fixed list price, so use the Azure pricing calculator or your Microsoft contact."
  - q: "Does Defender EASM work with Microsoft Sentinel?"
    a: "Yes, through data connections. You can export asset data, attack surface insights or both to a Log Analytics workspace, which Sentinel can use, or to Azure Data Explorer. Only approved assets are exported, the workspace must be in the same tenant, and private links are not supported."
  - q: "Do I need Defender EASM if I have Defender for Cloud?"
    a: "Defender CSPM already includes outside-in scanning of your cloud resources through the EASM integration, without a separate EASM license. That covers internet exposure of Azure and multicloud workloads. Defender EASM goes further and maps everything tied to your organization on the internet, including sites hosted by agencies and assets you never put in a cloud subscription."
---

Microsoft Defender External Attack Surface Management (Microsoft Defender EASM) is the Azure service that maps your organization from the outside, the way an attacker sees it. Starting from seeds such as domains and IP blocks, it builds an inventory of your internet-facing assets, including the forgotten test site and the server a former contractor set up.

Most security tools look at your company from the inside: known devices, known users, known subscriptions. An attacker starts with nothing but your company name.

Below: discovery, billing, integrations and limits.

## How does Microsoft Defender EASM discovery work?

Discovery starts with seeds, the assets you know are yours. Defender EASM accepts organization names, domains, IP blocks, hosts, email contacts, ASNs and Whois organizations. It first finds strong connections to those seeds, then recurses: a domain leads to a host, the host's certificate names other hosts, those resolve to IP addresses with services answering on them.

Two points save time on day one:

- **Private IP addresses can't be seeds.** EASM is an outside view only.
- **Prebuilt attack surfaces exist.** Microsoft has already mapped many organizations. Under **Getting Started** you can search for yours and select **Build my Attack Surface** instead of starting from scratch.

For more control, you create discovery groups under **Manage > Discovery**. Each group is its own seed cluster with its own schedule. The default recurrence is Weekly, which Microsoft recommends; Never gives you a one-time run. Exclusions keep known noise, such as a shared hosting provider's IP range, out of future runs of that group.

## Which Defender EASM assets are billed?

Only assets in the Approved Inventory state. The asset state also records whether something is really yours. A connection doesn't prove ownership: a certificate can list several customers. Defender EASM handles this with asset states:

| State | Meaning | Billed |
|---|---|---|
| Approved Inventory | Part of your owned attack surface, you're directly responsible | Yes |
| Dependency | Owned by a third party but supports your owned assets, such as a hosting provider's IP | No |
| Monitor Only | Relevant but not controlled by you, such as franchisees or related companies | No |
| Candidate | Some relationship to your seeds, needs manual review | No |
| Requires Investigation | Weak connection by confidence score, needs manual validation | No |

Within Approved Inventory, Microsoft counts three billable types: host:IP combinations that resolved in the last 30 days, domains not already covered by a billable host, and active IP addresses (an open port or SSL certificate seen in the last 30 days) not already covered by a billable host. An approved host counts even if its IP address is not approved itself. Duplicate hosts are excluded, so `www.contoso.com` and `contoso.com` on the same IP count once.

My rule of thumb: approving an asset is a billing decision as well as an ownership decision. Review candidates with the teams who actually run websites, cloud and network, and approve only what someone will take responsibility for.

## How much does Defender EASM cost?

Microsoft bills Defender EASM **per asset per day** and shows it as its own line on your Azure invoice. Microsoft publishes no fixed rate. Your first Defender EASM resource comes with a **30-day free trial**. Use the trial to size your bill: under **Manage > Billable assets** you see a 30-day chart and current counts by asset type, and trial users see it too. Check it before you approve candidates in bulk; the last couple of days may not be counted yet.

## What do the Defender EASM dashboards show?

Defender EASM has eight dashboards, including the Overview. Start with the Attack surface summary and Security posture dashboards; they answer "what do we have and what is broken". Inventory changes shows added and removed assets. GDPR compliance, OWASP Top 10, CWE top 25 software weaknesses and CISA known exploits are compliance lenses. The Attack surface summary ranks insights as High, Medium or Low, updated daily. CVEs are matched against detected web components such as frameworks, server software and plugins.

Watch for these:

- Insights prefixed with **Potential** mean EASM couldn't confirm the version, so a person has to check.
- Assets not seen in a scan for 30 to 60 days, depending on type, become eligible for automatic pruning. Manually added assets are never pruned.

If a CVE doesn't apply to your version or is mitigated, mark it non-applicable.

## How do you send Defender EASM data to Sentinel and Exposure Management?

Data connections export asset data, attack surface insights or both to Log Analytics or Azure Data Explorer, on a daily, weekly or monthly schedule. Only Approved Inventory assets are exported. The workspace must be in the same tenant as the EASM resource, private links aren't supported, and Log Analytics or Azure Data Explorer usage is billed separately under that platform's own pricing. In a Log Analytics workspace, [Microsoft Sentinel](https://www.m365.fm/entity/microsoft-sentinel/) analysts can join EASM data with alerts. Tune analytics rules first; see how to [reduce false positive alert storms in Defender XDR and Sentinel](https://www.m365.fm/community/u/mirko-p/blog/reduce-false-positive-alert-storms-defender-xdr-sentinel/).

The data-connections documentation states that the HTTP Data Collector API behind the older Log Analytics connection is deprecated as of 14 September 2026; new connections use the Logs Ingestion API without an API key. Before you create one, assign the Monitoring Contributor, Log Analytics Contributor and Monitoring Metrics Publisher roles to the EASM API app on the workspace's resource group. Check older connections: if one shows as Disconnected, reenter its configuration with those roles in place.

In [Microsoft Security Exposure Management](https://www.m365.fm/entity/microsoft-security-exposure-management/), the External Attack Surface Management initiative offers two options. A pre-built footprint gives high-level metrics without an EASM subscription and fills in within about an hour. Full integration connects your EASM resource for asset-level detail, and metrics appear within 32 hours. You need Global Administrator or Core security settings (manage) permissions, and external assets don't support scoping, so everyone with access sees all of them. Security Copilot adds Defender EASM skills that summarize an attack surface, find assets affected by a CVE and turn questions into EASM queries. Microsoft states the skills can be used without buying Defender EASM, for example to query the prebuilt attack surface of a named company; you still need access to Security Copilot.

## Limits to know before you start

- **No cross-tenant access.** Microsoft Learn states that cross-tenant access, including through Azure Lighthouse, isn't supported. MSPs need a resource per customer tenant.
- **Defender CSPM overlap.** Defender for Cloud's Defender CSPM plan includes outside-in scanning of your cloud resources through the EASM integration without a separate EASM license. If you only care about Azure and multicloud workloads, start there. Our guide on [Defender for Servers plans and licensing](https://www.m365.fm/community/u/mirko-p/blog/defender-for-servers-plans-setup-and-licensing/) covers the Defender for Cloud licensing side.
- **It finds, it doesn't fix.** EASM doesn't patch, block traffic or protect endpoints. Every finding still needs an owner and a decision.

My recommendation:

1. Start with the prebuilt attack surface during the trial.
2. Invite the web, cloud and network owners to one review session. Mark a candidate as Approved Inventory only when an owner accepts it, otherwise as Dependency or Monitor Only.
3. Add true noise to the discovery group's exclusions.
4. Switch on weekly discovery. Export to Log Analytics daily or weekly if Sentinel analysts will use the data, monthly if it is only for reporting.

## Related

- [Microsoft Defender EASM](https://www.m365.fm/entity/microsoft-defender-easm/)
- [Microsoft Security Exposure Management](https://www.m365.fm/entity/microsoft-security-exposure-management/)
- [Microsoft Defender for Cloud](https://www.m365.fm/entity/microsoft-defender-for-cloud/)

## Sources

- [Defender External Attack Surface Management documentation (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/)
- [Microsoft Defender External Attack Surface Management overview (Microsoft Learn)](https://learn.microsoft.com/azure/external-attack-surface-management/overview)
- [Use and manage discovery (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/using-and-managing-discovery)
- [Understand inventory assets (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/understanding-inventory-assets)
- [Understand billable assets (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/understanding-billable-assets)
- [Understand dashboards (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/understanding-dashboards)
- [Defender EASM data connections (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/data-connections)
- [Microsoft Security Copilot and Defender EASM (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/external-attack-surface-management/easm-copilot)
- [External attack surface management initiative (Microsoft Learn)](https://learn.microsoft.com/security-exposure-management/external-attack-surface-management-initiative)
- [External attack surface management in Defender for Cloud (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/defender-for-cloud/concept-easm)
- [Defender External Attack Surface Management product page, asset-per-day billing (Microsoft Azure)](https://azure.microsoft.com/en-us/products/defender-external-attack-surface-management/)
- [Defender EASM pricing (Microsoft)](https://www.microsoft.com/en-us/security/pricing/microsoft-defender-external-attack-surface-management)
