---
title: "On-Premises Data Gateway Best Practices for Production"
summary: "On-premises data gateway best practices for production: allow outbound FQDNs, run clusters of two or more members, size for load and know when VNet fits."
status: approved
publish: true
author: mirko-p
date: 2026-12-17
render: v2
topics: [on-premises-data-gateway, virtual-network-data-gateway, power-bi-service, power-bi]
video: fNsaThLAgSA
video_title: "Power BI Gateway: Why Your Production Rollout Will Fail"
video_date: 2026-12-05
keypoints:
  - "The on-premises data gateway needs no inbound ports. It only makes outbound connections, so production failures usually come from outbound filtering."
  - "Microsoft lists outbound TCP ports 80, 443, 1433, 5671, 5672 and 9350 to 9354, plus domains such as *.servicebus.windows.net and *.powerbi.com."
  - "Microsoft recommends a minimum of two gateways per business-critical cluster, and a cluster supports up to 10 gateway members."
  - "Microsoft's scale-out signals are CPU above 80 percent for extended periods, available RAM below 20 percent, free disk below 5 GB or more than 40 concurrent queries on a node."
  - "The gateway can't be installed on a domain controller, Server Core or a Windows container, and it should not run on a laptop that sleeps."
  - "A VNet data gateway is available for P, F and A4 or higher SKUs and runs inside your Azure virtual network without a gateway server to maintain."
faq:
  - q: "Should I allow IP addresses or domain names for the gateway in my firewall?"
    a: "Use domain names wherever your firewall supports wildcards. Microsoft says IP addresses taken from the Azure IP Ranges and Service Tags files must be kept in sync, and the regional JSON files are updated weekly. In HTTPS mode the gateway strictly uses FQDNs to reach Azure Relay."
  - q: "How do I test whether the gateway can reach the required endpoints?"
    a: "Open the On-premises data gateway app on the gateway machine, select Diagnostics and start a new test under Network ports test. Microsoft suggests running the Network ports test periodically, not only during installation. Run it again after every firewall or proxy change."
  - q: "Which account does the gateway Windows service run as?"
    a: "By default the service runs as NT SERVICE\\PBIEgwService. Microsoft's FAQ says it needs a valid Windows account and can't run with a Microsoft Entra ID account. The credentials for each data source are a separate thing: they are encrypted, stored in the gateway cloud service and decrypted on the gateway."
  - q: "How long should I test a gateway update before it reaches production?"
    a: "Microsoft recommends running a new gateway update for at least 24 hours on a development gateway cluster before using it on business-critical clusters. Keep all members of a cluster on the same version, because mixed versions can cause unexpected failures."
  - q: "What happens if I lose the gateway recovery key?"
    a: "Without the recovery key you can't recover, migrate or take over a gateway or add new members to its cluster. Microsoft calls an unknown recovery key a significant business risk and advises creating new clusters and moving workloads to them."
---

On-premises data gateway best practices for production come down to four things: allow the gateway's outbound domains and ports, run business-critical clusters with at least two members on separate machines, place gateways close to the data and the Power BI tenant, and monitor load before users feel it. A successful test proves little, because test networks are usually more open.

## Why does an on-premises data gateway work in test but fail in production?

A gateway usually fails in production because production firewalls filter outbound traffic that test networks allow. The gateway never accepts inbound connections, so inbound rules are rarely the problem.

By design, the gateway initiates outbound connections to the cloud and receives all requests as responses to polling over those connections. The cloud service pushes a query to Azure Relay, and the gateway picks it up, decrypts the stored data source credentials and connects to the source. A successful connection test only shows that this path worked at that moment. It doesn't prove that every endpoint, credential or peak-hour load works.

My rule of thumb: treat a pilot as passed only when it ran in the production network segment, against production data sources, during a real refresh window.

## Which firewall rules does the on-premises data gateway need?

The gateway needs outbound access on TCP ports 80, 443, 1433, 5671, 5672 and 9350 to 9354, and no inbound ports.

| Domain | Port | Used for |
|---|---|---|
| `*.servicebus.windows.net` | 443, 9350-9354 | Azure Relay over TCP and access tokens |
| `*.servicebus.windows.net` | 5671-5672 | AMQP |
| `*.powerbi.com`, `*.analysis.windows.net` | 443 | Identifying the Power BI cluster |
| `login.microsoftonline.com`, `*.login.windows.net` and related | 443 | Microsoft Entra ID sign-in for the gateway app |
| `*.download.microsoft.com` | 443 | Installer, version and region checks |
| `*.msftncsi.com` | 80 | Internet connectivity test |

Allow domains, not IP addresses, wherever the firewall supports wildcards. The Azure IP range files are updated weekly, and Microsoft notes that IP lists must be kept in sync. If only ports 80 and 443 are open, turn on **HTTPS mode** under **Network** in the gateway app; the gateway then uses FQDNs only. New installations default to HTTPS since the June 2019 release, but updated older installations don't.

Before go-live, run **Diagnostics > Network ports test** in the gateway app on the production machine. My recommendation: add that test to every firewall change request that touches the gateway subnet.

## Where should you install the gateway?

Install the gateway on an always-on Windows Server close to your data sources and your Power BI tenant region. Microsoft's capacity guidance says to keep the gateway, the data sources and the tenant as close together as possible to reduce latency.

Microsoft's install requirements set these limits:

- No domain controllers, Server Core installations or Windows containers.
- No laptops or machines that might sleep or lose internet access.
- Other applications are allowed, but they can degrade gateway performance, so monitor for resource contention.
- For Windows authentication, the gateway machine must be in the same Microsoft Entra environment as the data sources.

The recommended hardware is an 8-core CPU, 8 GB of memory, a 64-bit Windows Server 2019, 2022 or 2025 and SSD storage for spooling. Import refreshes are limited by memory, while DirectQuery and Live Connection are limited by CPU. If one server handles a big morning refresh and heavy DirectQuery traffic, Microsoft suggests separating those sources so interactive queries don't queue behind the refresh.

## How do you make an on-premises data gateway highly available?

Run a gateway cluster with at least two members on separate machines. Microsoft recommends that minimum for business-critical clusters, and a cluster supports up to 10 members.

By default, the service uses the primary member and fails over to the next one. With **Distribute requests across all active gateways in this cluster** enabled, requests are spread across members. Remove or disable offline members, because the service might try them first and slow down queries. Keep every member on the same gateway version.

Two members on one host are not high availability, because one host outage takes both down. My rule of thumb: put members in different failure domains, such as different hypervisor hosts or availability zones.

You can also set CPU and memory thresholds in `Microsoft.PowerBI.DataMovement.Pipeline.GatewayCore.dll.config` (`CPUUtilizationPercentageThreshold`, `MemoryUtilizationPercentageThreshold`), so a busy member passes requests to another one. Both are disabled by default.

## When should you scale out a gateway cluster?

Scale out when one of Microsoft's documented signals appears regularly: CPU above 80 percent for extended periods, available memory below 20 percent, free disk below 5 GB or more than 40 queries running at once on a node. Short CPU spikes under five minutes are normal.

Microsoft generally prefers adding members over bigger servers. Scaling up can still be needed when one or more queries hit the CPU or memory limit of a server, because a query runs on only one gateway member. Microsoft also recommends clusters per business unit instead of one company-wide cluster, plus separate development and production clusters. New gateway updates should run at least 24 hours on a development cluster first. Store every recovery key in a password safe. Without it, you can't recover a gateway or add members.

## When is a VNet data gateway the better choice?

A virtual network data gateway is the better choice when your data sources sit in Azure, behind private endpoints, and your capacity is a P, F or A4-or-higher SKU. It runs inside your [Azure virtual network](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-virtual-network-vnet-basics/) and its hardware is fully managed by Microsoft.

| Criterion | On-premises data gateway | VNet data gateway |
|---|---|---|
| Runs on | Your Windows servers | Managed service in your VNet subnet |
| Data sources | On-premises and cloud | Azure, private endpoints, other clouds and on-premises via public endpoints |
| Private Link | Not supported when tenant-level Private Link is enabled | Supported |
| Capacity requirement | None listed in the install requirements | P, F or A4 and higher SKUs |
| Patching and sizing | Your job | Microsoft's job |

Microsoft states that on-premises data gateways aren't supported and fail to register when Private Link is enabled for the Fabric tenant, and that VNet data gateways work in that setup. VNet gateways have their own limits: Power BI dataflows and datamarts aren't supported, OAuth2 access tokens aren't refreshed automatically when they expire (typically about an hour into a refresh), and you can't change the region, subscription or resource group of the VNet after the gateway is created.

My recommendation: keep the on-premises gateway for true on-premises sources, and move Azure-hosted sources to a [VNet data gateway](https://www.m365.fm/entity/virtual-network-data-gateway/). If refresh fails with greyed-out credentials after go-live, see [this gateway checklist](https://www.m365.fm/community/u/mirko-p/blog/power-bi-data-source-credentials-greyed-out-scheduled-refresh-gateway/). More context is on the [on-premises data gateway entity page](https://www.m365.fm/entity/on-premises-data-gateway/).

## Sources

- [What is an on-premises data gateway? (Microsoft Learn)](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem)
- [Adjust communication settings for the on-premises data gateway (Microsoft Learn)](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-communication)
- [On-premises data gateway architecture (Microsoft Learn)](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem-indepth)
- [Install an on-premises data gateway (Microsoft Learn)](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-install)
- [Plan capacity and placement for a Power BI gateway machine (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/connect-data/service-gateway-deployment-guidance)
- [Manage on-premises data gateway high-availability clusters and load balancing (Microsoft Learn)](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-high-availability-clusters)
- [Plan, scale, and maintain a business-critical gateway solution (Microsoft Learn)](https://learn.microsoft.com/en-us/data-integration/gateway/plan-scale-maintain)
- [On-premises data gateway FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem-faq)
- [What is a virtual network (VNet) data gateway? (Microsoft Learn)](https://learn.microsoft.com/en-us/data-integration/vnet/overview)
- [About private links for secure access to Fabric (Microsoft Learn)](https://learn.microsoft.com/en-us/power-bi/enterprise/service-security-private-links)
