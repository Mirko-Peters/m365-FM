---
title: "What Is a Power BI Gateway? How It Works and When You Need One"
summary: "A Power BI gateway is Windows software that lets the Power BI service refresh data it cannot reach over the internet. How it works, which type to pick."
status: approved
publish: true
author: mirko-p
date: 2026-12-18
render: v2
topics: [on-premises-data-gateway, power-bi-service, virtual-network-data-gateway, azure-relay, power-bi]
video: ZpCI8sbTO9E
video_title: "Power BI Gateway Explained: Why Your Reports Stop Updating"
video_date: 2026-12-05
keypoints:
  - "The on-premises data gateway is a locally installed Windows application that bridges on-premises data sources and Microsoft cloud services."
  - "The gateway opens only outbound connections. It polls Azure Relay for pending queries, so no inbound firewall ports are needed."
  - "There are three types: standard mode (shared), personal mode (one Power BI user) and the virtual network data gateway (Microsoft managed)."
  - "For on-premises sources, DirectQuery and live connections need a standard mode gateway. Personal mode only refreshes the user's own import semantic models."
  - "A gateway cluster supports up to 10 members and 1,000 data sources. Microsoft supports only the last six monthly gateway releases."
  - "Microsoft cannot retrieve a lost gateway recovery key, and you need the key to recover or move a gateway."
faq:
  - q: "Is the Power BI gateway free?"
    a: "Microsoft states that there are no licensing restrictions for installing and registering a gateway. You still need a machine to run it on and the Power BI or Fabric licenses your reports already require. The virtual network data gateway is different: it is available only on P, F and A4 or higher capacity SKUs."
  - q: "Can I install the gateway on my laptop?"
    a: "Microsoft advises against it. The gateway can't run while the computer is off, asleep or disconnected from the internet, so scheduled refreshes fail. Use an always-on, wired Windows machine or server instead."
  - q: "Does ExpressRoute replace the gateway?"
    a: "No. Microsoft's gateway FAQ says a gateway is still required to connect to on-premises data sources. ExpressRoute can keep the traffic between the gateway, Azure Relay and the Power BI backend off the public internet, but it doesn't take the gateway's place."
  - q: "Why does refresh keep failing after I changed the data source password?"
    a: "The gateway caches credentials on the client side. Microsoft notes that changed credentials can take about five hours to apply, and refreshes may fail in that window. Update the credentials on the gateway connection and allow for the cache before troubleshooting further."
  - q: "Can the same gateway serve Power Automate and Power Apps?"
    a: "Yes. A standard mode gateway is used by Power BI, Power Apps, Power Automate, Microsoft Fabric, Azure Analysis Services, Azure Data Factory and Azure Logic Apps. Personal mode works only with Power BI."
---

A Power BI gateway, officially the on-premises data gateway, is a Windows application installed inside your network that lets the Power BI service query and refresh data it cannot reach over the internet. It opens only outbound connections, so no inbound firewall ports are needed. You need one for on-premises sources and for cloud sources inside a private network.

## What does a Power BI gateway do?

A Power BI gateway carries queries and results between a private network and the Microsoft cloud. Microsoft Learn defines the [on-premises data gateway](https://www.m365.fm/entity/on-premises-data-gateway/) as "a locally installed Windows client application that acts as a bridge between your local on-premises data sources and services in the Microsoft cloud."

It is not hardware and, with one exception covered below, not a service Microsoft runs for you. Your team installs and maintains it.

The gateway is not limited to Power BI. In standard mode it also serves Power Apps, Power Automate, Microsoft Fabric, Azure Analysis Services, Azure Data Factory and Azure Logic Apps. Assume a gateway installed for one report will become shared infrastructure, and plan ownership accordingly.

## How does a Power BI gateway work?

The gateway always starts the conversation over an outbound connection, and the cloud only answers. Microsoft Learn describes the round trip in six steps:

1. The cloud service creates the query and the encrypted data source credentials and queues them for the gateway.
2. The gateway cloud service analyzes the query and pushes the request to [Azure Relay](https://www.m365.fm/entity/azure-relay/).
3. Azure Relay hands pending requests to the gateway when it polls. Both the gateway and the Power BI service accept only TLS 1.2 traffic.
4. The gateway decrypts the credentials locally and connects to the data source.
5. The data source runs the query.
6. Results go back through the gateway to the cloud service.

For large results, such as import refreshes, the gateway buffers data on its own disk until everything has arrived, then sends it on. Microsoft calls this spooling and recommends SSD storage for it.

This explains the classic Monday-morning symptom: if the gateway machine is off or asleep, nothing collects the queued request, the refresh fails and the report keeps its old data.

## When do you need a Power BI gateway?

You need a gateway when the Power BI service cannot reach the data source directly over the internet. Microsoft's gateway FAQ says services can generally connect to cloud data sources without one, but a gateway may still be needed if the source is behind a firewall, requires a VPN or sits in a virtual network.

The Power BI implementation planning guidance lists four cases: the source is on-premises, the source is in a private network, you need a host for connector software, or you need security isolation for certain connectors. It also calls it "a common misconception that you don't need a gateway for cloud data sources": a PaaS database inside a VNet still needs one.

Check where the data lives first. An on-premises SQL Server needs a gateway. A publicly reachable Azure database usually doesn't, and adding one only means another machine to maintain.

## Which type of Power BI gateway should you choose?

Choose standard mode for anything more than one person relies on, personal mode only for one user's own import refreshes, and the virtual network data gateway for data in an Azure virtual network.

| | Standard mode | Personal mode | Virtual network data gateway |
|---|---|---|---|
| Users | Many, centrally managed connections | One user, can't be shared | Many |
| Installation | Windows machine you run | Windows machine you run | None, Microsoft managed |
| Services | Power BI, Fabric, Power Apps, Power Automate, Logic Apps, Azure Data Factory, Azure Analysis Services | Power BI only | Fabric and Power BI items |
| DirectQuery and live connection | Yes | No (import refresh only) | Import and DirectQuery semantic models; live connections not documented |
| High-availability cluster | Yes | No | Managed by Microsoft |
| Prerequisite | None for licensing | None for licensing | P, F or A4+ capacity SKU |

Microsoft's guidance is blunt about personal mode: "Don't use a personal gateway with team, departmental, or enterprise BI solutions" and "Whenever possible, avoid using a personal gateway."

The [virtual network data gateway](https://www.m365.fm/entity/virtual-network-data-gateway/) supports Power BI semantic models, paginated reports, Dataflow Gen2, Fabric data pipelines, Copy job and Mirroring. Power BI dataflows and datamarts aren't supported.

For how gateway use differs between storage modes, see [Direct Lake vs Import vs DirectQuery](https://www.m365.fm/community/u/mirko-p/blog/direct-lake-vs-import-vs-directquery/).

## How do you set up a Power BI gateway?

Setting up a standard mode gateway takes four steps:

1. **Pick the machine.** Use an always-on, wired Windows machine that can reach the data source, not a laptop.
2. **Install and register.** [Install the gateway](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-install), choose standard mode and sign in with a work account.
3. **Save the recovery key.** Store it where other trusted admins can find it.
4. **Add data source connections.** Create the connections on the gateway in the Power BI service, then map your semantic models to them.

In production, add a second cluster member so one offline machine doesn't stop every refresh.

## What are the Power BI gateway requirements and limits?

A Power BI gateway runs only on supported Windows versions and has hard capacity limits:

- **Operating system:** Windows 10, Windows 11 or Windows Server 2019, 2022 or 2025 with .NET Framework 4.8. Not on Server Core, not in Windows containers, not on a domain controller.
- **Sizing:** Microsoft recommends an 8-core CPU, 8 GB of memory and SSD storage for spooling. Wired networking performs better than wireless.
- **Clusters:** up to 10 members per cluster. Offline members hurt performance, and all members should run the same version.
- **Data sources:** 1,000 per gateway cluster.
- **DirectQuery:** a 16 MB uncompressed response limit in Power BI.
- **Credentials:** cached client-side, so a changed password can take about five hours to apply.
- **Updates:** a new release ships monthly and only the last six are supported.

## Why do Power BI gateway refreshes fail?

Most refresh failures come from how the gateway is run, not from the software. Check these first:

- The gateway sits on a laptop or a PC that is shut down at night.
- A team report runs through a personal gateway that only one person can use.
- A cluster still contains an offline or outdated member.
- The machine is undersized for a department's refreshes.
- Nobody owns the gateway, so it drops out of the six-release support window.
- The recovery key is lost. Microsoft can't retrieve it, and without it you can't recover or move the gateway.

Name a gateway owner. If scheduled refresh settings look locked, see [Power BI data source credentials greyed out](https://www.m365.fm/community/u/mirko-p/blog/power-bi-data-source-credentials-greyed-out-scheduled-refresh-gateway/). For Fabric, see [connect on-premises SQL Server to a Fabric lakehouse](https://www.m365.fm/community/u/mirko-p/blog/connect-on-premises-sql-server-to-fabric-lakehouse-gateway/).

## Sources

- [What is an on-premises data gateway? (data integration)](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem)
- [What is an on-premises data gateway? (Power BI)](https://learn.microsoft.com/power-bi/service-gateway-onprem)
- [On-premises data gateway architecture](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem-indepth)
- [Install an on-premises data gateway](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-install)
- [On-premises data gateway FAQ](https://learn.microsoft.com/en-us/data-integration/gateway/service-gateway-onprem-faq)
- [Power BI implementation planning: Data gateways](https://learn.microsoft.com/en-us/power-bi/guidance/powerbi-implementation-planning-data-gateways)
- [What is a virtual network data gateway?](https://learn.microsoft.com/en-us/data-integration/vnet/overview)
- [Use virtual network data gateway and data sources in Power BI](https://learn.microsoft.com/en-us/data-integration/vnet/use-data-gateways-sources-power-bi)
