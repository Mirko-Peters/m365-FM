---
title: "On-Premises Data Gateway Firewall Rules: Ports, Domains, Fixes"
summary: "On-premises data gateway firewall rules: the outbound ports and domains Microsoft lists, service tags, HTTPS mode, proxy files and how to find a blocked port."
status: approved
publish: true
author: mirko-p
date: 2026-12-21
render: v2
topics: [on-premises-data-gateway, azure-relay, azure-service-tags, power-bi-service]
video: r1QY6EJTHNs
video_title: "The Power BI Gateway Horror Story No One Warned You About   Firewall Rules, Outbound Traffic and How"
video_date: 2026-12-09
keypoints:
  - "The on-premises data gateway needs no inbound ports. It opens outbound connections to Azure Relay in its associated Azure region."
  - "Microsoft lists outbound TCP ports 80, 443, 1433, 5671, 5672 and 9350 through 9354 for the gateway."
  - "Azure Relay has no service tag of its own. Microsoft lists PowerBI, ServiceBus, AzureActiveDirectory and AzureCloud as the gateway's service tag dependencies."
  - "In HTTPS mode the gateway talks to Azure Relay over port 443 and uses FQDNs only, never IP addresses."
  - "The Network ports test under Diagnostics in the gateway app reports either Completed (Succeeded) or Completed (Failed, see last test results)."
  - "Behind a proxy, the proxy settings in the configurator and the gateway service config files must be identical."
faq:
  - q: "Does the gateway server need a public IP address or an inbound NAT rule?"
    a: "No. Microsoft's gateway FAQ states that the gateway uses outbound connections to Azure Relay. Queries and results travel over those outbound connections, so no inbound rule is needed."
  - q: "How often do I have to update IP-based gateway firewall rules?"
    a: "Microsoft publishes the Azure IP Ranges and Service Tags files as JSON downloads that are updated weekly, and says IP-based rules need to be kept in sync each month. If your firewall supports wildcard domains or Azure service tags, use those instead so you don't chase address changes."
  - q: "Does HTTPS mode slow down refreshes?"
    a: "Microsoft's FAQ says that turning on HTTPS mode has little effect on performance. If the gateway can't communicate over TCP, it switches to HTTPS automatically anyway, and the toggle in the gateway app shows the protocol currently in use."
  - q: "Can I put the gateway in a DMZ to simplify firewall rules?"
    a: "Only if the gateway can still reach the data sources from there. Microsoft notes that a gateway in a perimeter network can't refresh a SQL Server that isn't reachable from that perimeter network. Placing the gateway close to the data source is the better default."
  - q: "Does ExpressRoute remove the need for these firewall rules or the gateway?"
    a: "No. Microsoft's FAQ says a gateway is still required to connect to on-premises data sources. The gateway still has to reach the same Azure endpoints, so the outbound rules stay in place."
---

On-premises data gateway firewall rules are outbound only: the gateway needs TCP ports 80, 443, 1433, 5671, 5672 and 9350 through 9354 to Microsoft domains such as `*.servicebus.windows.net` and `*.powerbi.com`, and no inbound ports at all. Gateway connectivity problems usually trace back to outbound filtering or to a proxy that only allows ports 80 and 443.

This article covers the full rule set from Microsoft Learn, when to use domains, service tags or IP ranges, HTTPS mode, proxy configuration and a diagnostic order for a gateway that works in test but goes offline in production. For the basics of what the gateway does, read [What Is a Power BI Gateway?](https://www.m365.fm/community/u/mirko-p/blog/what-is-power-bi-gateway/).

## Does the on-premises data gateway need inbound firewall ports?

No. The on-premises data gateway needs no inbound ports, no public IP address and no inbound NAT rule. It relies on [Azure Relay](https://www.m365.fm/entity/azure-relay/) for cloud connectivity and opens outbound connections to the Azure region associated with your tenant. By default, that is the region of your tenant.

Power BI, Power Apps or Fabric place a query in Azure Relay, the gateway picks it up over its outbound connection, runs it against the local source and sends the result back through the relay. That design is why opening inbound ports does nothing, and why a strict egress policy can break a gateway that looked healthy in a lab with relaxed outbound filters.

## Which ports and domains does the on-premises data gateway firewall need?

Allow these outbound connections from the gateway server (public cloud), on the firewall and on any proxy in the path.

| Domain | Outbound port | What it's for |
|---|---|---|
| `*.download.microsoft.com` | 443 | Installer download, version and gateway region check |
| `*.powerbi.com`, `*.analysis.windows.net` | 443 | Identify the relevant Power BI cluster |
| `*.login.windows.net`, `login.live.com`, `aadcdn.msauth.net`, `login.microsoftonline.com`, `*.microsoftonline-p.com` | 443 | Microsoft Entra ID and OAuth2 sign-in for the gateway app |
| `*.servicebus.windows.net` | 5671-5672 | AMQP |
| `*.servicebus.windows.net` | 443, 9350-9354 | Azure Relay over TCP; 443 for access tokens |
| `*.msftncsi.com` | 80 | Internet connectivity test |
| `*.dc.services.visualstudio.com` | 443 | Application Insights telemetry |
| `ecs.office.com` | 443 | ECS configuration for Mashup features |
| `gatewayadminportal.azure.com` | 443 | Gateway management in the portal |
| `*.cloudapp.azure.com` | 1433 | Azure Cloud Services and virtual machines |

Microsoft adds that tenant-specific URLs can be needed during Entra ID sign-in, so check the proxy log if sign-in fails while everything else passes. Government clouds, China and Fabric workloads have their own tables on the same Learn page.

My rule of thumb: copy the table into your firewall change request as is. Teams that open "the usual Microsoft 365 URLs" often miss ports 5671-5672 and 9350-9354.

## Should you allow domains, service tags or IP addresses?

Use domain names (FQDNs) first, service tags second and raw IP ranges only when nothing else works.

- **FQDNs** are the most stable option, because Microsoft's endpoints change IP addresses but not names. The gateway reaches Azure Relay by FQDN.
- **Service tags** fit Azure Firewall and network security groups. Microsoft lists four dependencies: **PowerBI**, **ServiceBus**, **AzureActiveDirectory** and **AzureCloud**. Azure Relay has no service tag of its own; its public IPs are a subset of AzureCloud, which covers all global Azure data center addresses.
- **IP ranges** come from the Azure IP Ranges and Service Tags JSON files, which Microsoft updates weekly. Microsoft states that IP-based rules need to be kept in sync each month. Note that the files use CIDR notation: `10.0.0.0/24` is not "10.0.0.0 through 10.0.0.24".

My recommendation: if your firewall team insists on IP lists, ask who owns the recurring update before go-live. An IP list without an owner turns into a refresh outage sooner or later.

## When should you turn on HTTPS mode?

Turn on HTTPS mode when your firewall or proxy only allows ports 80 and 443. By default, communication with Azure Relay uses ports other than 443.

In the gateway app, select **Network** and turn on **HTTPS mode**, then select **Apply**. The gateway Windows service restarts automatically. In HTTPS mode the gateway uses FQDNs only. Since the June 2019 release, new installations default to HTTPS, but updated older installations keep TCP. If TCP fails, the gateway falls back to HTTPS on its own, and the toggle shows the current protocol. Microsoft says HTTPS mode has little effect on performance.

## How do you configure the gateway behind a proxy?

Put the same proxy settings in two files: `enterprisegatewayconfigurator.exe.config` and `Microsoft.PowerBI.EnterpriseGateway.exe.config` in `C:\Program Files\On-premises data gateway\`. Microsoft requires both to be identical.

Two more files matter for specific workloads:

- `m\Microsoft.Mashup.Container.NetFX45.exe.config` for cloud data sources. Without it, the gateway may seem to work until a mashup container makes an external query, for example a dataflow writing to Azure Data Lake Storage.
- `FabricIntegrationRuntime\5.0\Shared\FabricPipelineworker.exe.config` for Fabric pipelines (since version 3000.258).

If the proxy requires a domain account, the default virtual service account won't pass those credentials. Change the gateway service account to a domain user; Microsoft recommends a managed service account. Microsoft advises against basic proxy authentication because it can cause proxy authentication errors.

## How do you find which firewall rule blocks the gateway?

Start with the built-in test, then check the logs of the device that drops traffic.

1. On the gateway machine, open the **On-premises data gateway** app, select **Diagnostics** and, under **Network ports test**, select **Start new test**. The result is "Completed (Succeeded)" or "Completed (Failed, see last test results)". **Open last completed test results** shows which endpoints failed.
2. Compare the failed endpoints with the table above and check the firewall log for dropped outbound traffic from the gateway IP.
3. If a proxy is in use, verify that the config files match and read the proxy log for blocked requests.
4. If only 80 and 443 are open, confirm that HTTPS mode is on.

Typical symptoms of a blocked path are the gateway showing **offline** on the Manage gateways page, the refresh error "Your data gateway is offline or couldn't be reached", and "Network request returned unexpected error" when signing in to the gateway app.

My recommendation: rerun the Network ports test after every firewall, proxy or TLS inspection change, and store the result file with the change ticket. For clustering, sizing and placement, see [On-Premises Data Gateway Best Practices for Production](https://www.m365.fm/community/u/mirko-p/blog/on-premises-data-gateway-best-practices-production/).

## Sources

- [Adjust communication settings for the on-premises data gateway (Microsoft Learn)](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-communication)
- [Configure proxy settings for the on-premises data gateway (Microsoft Learn)](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-proxy)
- [Troubleshoot the on-premises data gateway (Microsoft Learn)](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-tshoot)
- [On-premises data gateway FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem-faq)
- [Azure IP Ranges and Service Tags – Public Cloud (Microsoft Download Center)](https://www.microsoft.com/en-us/download/details.aspx?id=56519)
