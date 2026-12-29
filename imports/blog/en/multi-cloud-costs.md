---
title: "Multi-Cloud Costs: Hidden Fees and How to Stop Overpaying"
summary: "Multi-cloud costs hide in egress, private circuits, gateways, duplicated tools and staff time. See where Azure bills you and three ways to stop overpaying."
status: approved
publish: true
author: mirko-p
date: 2026-12-30
render: v2
topics: [multi-cloud, cloud-egress, azure-expressroute, azure-virtual-wan, microsoft-cost-management, azure-arc]
video: W1vv6sNOdkg
video_title: "The Hidden Cost of Multi-Cloud: Why Your Strategy Is a Scam"
video_date: 2026-12-29
keypoints:
  - "The hidden costs of multi-cloud are egress, private circuits, gateways, data processing, duplicated tools and the staff time to run them."
  - "Data entering Azure is free. Data leaving Azure over VPN is billed at standard data transfer rates, and over ExpressRoute by the circuit's plan."
  - "Deleting an ExpressRoute circuit doesn't end the cost if its gateway stays. The gateway keeps billing until you delete it."
  - "Microsoft offers at-cost internet data transfer for parallel multi-cloud use to organizations billed in the EEA, EFTA or UK, but only on request."
  - "Microsoft Cost Management no longer shows AWS costs. The Connector for AWS was retired on March 31, 2025."
  - "Azure Multicloud Interconnect is generally available for AWS and in public preview for Google Cloud."
faq:
  - q: "Is multi-cloud more expensive than a single cloud?"
    a: "In my view, usually yes for the same workload, because you add cross-cloud transfer, connections and a second set of tools and skills. It can still pay off if the other cloud's service is worth more than those extras. Compare the full cost per workload, not the price of individual VMs."
  - q: "Does Azure charge for data coming in from AWS or Google Cloud?"
    a: "No. Microsoft says traffic entering Azure isn't charged. The sending cloud can bill it as egress on its side, though, and a private connection adds circuit and gateway costs. ExpressRoute Global Reach is an exception, because it charges for inbound and outbound data."
  - q: "Can I move all my data out of Azure for free?"
    a: "Yes, if you leave Azure completely and ask Azure Support first. You generally get up to 60 days of internet egress credited after you cancel all subscriptions. ExpressRoute, VPN, Azure Front Door and CDN charges aren't covered. UK customers moving data from UK datacenters get 180 days and can leave single services."
  - q: "Does Azure Arc reduce multi-cloud costs?"
    a: "Not directly. Azure Arc gives you one inventory and one set of policies for servers in several clouds, which can cut duplicated operations. It doesn't remove egress or circuit charges, and services you add, such as Microsoft Defender for Cloud, are billed separately."
---

The hidden multi-cloud costs are egress fees, private circuits, gateways, data processing, duplicated tools and staff time. To stop overpaying, keep large datasets and their compute in one primary cloud, move results instead of raw data, and delete connections nobody uses. This guide focuses on Azure.

## What are the hidden costs of multi-cloud?

Hidden multi-cloud costs fall into three groups: moving data, keeping connections open and running everything twice.

| Cost | What triggers it | Where to look |
|---|---|---|
| Egress | Data leaving a cloud | Bandwidth charges in each cloud |
| Private circuit | An ExpressRoute circuit, busy or idle | ExpressRoute, plus the provider's invoice |
| Gateways and hubs | Hours deployed, scale units, connections | VPN, ExpressRoute and Virtual WAN charges |
| Data processing | Traffic through a hub router or private endpoint | Virtual WAN and Private Link charges |
| Duplicated tools | A second monitoring, security or backup stack | Licenses and log ingestion |
| Staff time | Two sets of skills, on-call and audits | Not on any cloud invoice |

## Why does multi-cloud cost more than planned?

Companies choose [multi-cloud](https://www.m365.fm/entity/multi-cloud/) to avoid lock-in, gain negotiating power, meet regulatory demands or use one provider's special service. Costs grow when they spread every workload across clouds.

- **Lock-in:** an app that depends on two providers is tied to both.
- **Resilience:** a second cloud helps only if the workload can really fail over to it.

The video calls redundancy inside one region free. It isn't: Azure doesn't charge for data transfer between availability zones in the same region, but you still pay for the extra instances. Zones also don't protect against a full-region outage.

## What do you pay for when connecting Azure to another cloud?

The cost depends on which option you choose.

| Option | What you pay for in Azure | Good fit |
|---|---|---|
| Site-to-site VPN | Gateway and standard egress | Tests, backup, modest traffic |
| ExpressRoute with your own routing | Circuit, gateway and data plan | Full control over routing |
| ExpressRoute through a cloud exchange | The same, plus the exchange's fees | Private links with less routing work |
| Azure Multicloud Interconnect | By location, SKU and bandwidth | Managed private link to AWS |

**VPN can be faster.** The video puts the ceiling at around 1 Gbps. Microsoft's benchmark for the largest gateway, VpnGw5AZ, is 10 Gbps in aggregate and 2.3 Gbps for a single tunnel with GCMAES256. AWS tunnels default to 1.25 Gbps, or up to 5 Gbps on Transit Gateway or Cloud WAN.

**The managed option is new.** Microsoft's documentation from November 2026 lists Azure Multicloud Interconnect as generally available for AWS (1 to 100 Gbps) and in public preview for Google Cloud (1 Gbps). Regions are limited, and the other provider can charge separately.

For circuits and peering, see [how Azure ExpressRoute works](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-expressroute/).

## What do you pay to move data between clouds?

You pay the sending cloud for egress, plus fixed charges that keep the path open. The video calls this the network tax.

### Egress and data plans

Data entering Azure isn't charged. Data leaving over a VPN is billed at standard data transfer rates. With ExpressRoute, it depends on the plan:

- **Metered:** outbound data is charged per GB, based on the peering location.
- **Unlimited:** outbound data is included in the circuit price, with exceptions for Microsoft peering.
- **Local:** this SKU always includes an unlimited data plan.

A nightly two-way sync therefore creates egress on both sides.

### Fixed costs: circuits, gateways and hubs

An ExpressRoute gateway is charged hourly on top of the circuit. If you delete the circuit but keep the gateway, the gateway keeps billing.

Azure Virtual WAN adds a base fee per hour for each Standard hub, plus scale units and connection units. Its hub router also charges for processing VNet-to-VNet traffic, and hub-to-hub traffic is billed as inter-region transfer. Traffic to a private endpoint in a connected network is billed as data processed on the Private Link resource.

### Can you get multi-cloud egress at cost?

Yes, if you qualify and ask. Microsoft offers at-cost transfer to European customers who use Azure and another provider in parallel. Main conditions:

1. Your billing address is in the EEA, EFTA or the UK, and your data isn't stored outside those areas by choice.
2. The traffic goes over the internet (UK rules are broader), using the transit ISP routing preference where the service supports it.
3. Both ends belong to the same organization. CDN delivery is out of scope.
4. You open an Azure support request with the subscription ID, the network number (ASN) of each external endpoint and the estimated share of traffic.

After validation, Microsoft applies a refund to the next bill and to later ones automatically. If you buy through a partner, the partner makes the request.

## How do you calculate the full cost of multi-cloud?

Calculate it per workload: compute and storage, plus egress from each cloud, connections, data processing, duplicated tools and staff time. No single staff figure fits every company, so count these for each additional cloud:

- hours for identity, network, patching and incident work
- a second on-call rotation, training and certifications
- extra monitoring, security and backup licenses

[Azure Arc](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-arc/) can reduce some of that work. Its multicloud connector is free, supports AWS, and has Google Cloud in preview. Microsoft's connector documentation lists no interconnect management or throughput view, so check circuit use in each provider's own monitoring.

## Can Azure Cost Management show AWS costs?

No, not anymore. Microsoft retired the Connector for AWS on March 31, 2025, and announced that the AWS data stored in Cost Management would be removed. Your report files in Amazon S3 aren't deleted.

Microsoft points to FOCUS instead, an open format for billing data. You can export Azure costs in FOCUS format and combine them with other providers' data in a tool such as Microsoft Fabric. [Azure Cost Management](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-cost-management/) still covers the Azure side.

## How do you reduce multi-cloud costs?

Pick a primary cloud, move results instead of raw data, and place unavoidable connections close together. I recommend this order.

1. **Pick a primary cloud.** Put your largest datasets, and the compute that reads them, in one place. Every workload elsewhere needs a named reason.
2. **Move results, not datasets.** Process data where it is stored and send the aggregated result through an API.
3. **Place connections close together.** Choose neighboring regions and a shared peering location. For critical workloads, don't rely on one site: a standard ExpressRoute circuit has two connections but a single peering location.

Before you redesign anything, delete what nobody uses. List each circuit, gateway and sync job with its owner, monthly cost and last month's traffic. My rule of thumb: if nobody can name the workload behind a connection, schedule its shutdown, with a rollback plan. Repeat this in a regular [FinOps](https://www.m365.fm/community/u/mirko-p/blog/what-is-finops-azure-microsoft-365/) review.

### When is multi-cloud worth the cost?

Multi-cloud is worth it when a specific benefit exceeds the full extra cost. Examples are a regulatory requirement or a service your primary cloud can't match.

## Sources

- [At-cost data transfer between Azure and another provider](https://learn.microsoft.com/en-us/azure/cost-management-billing/manage/data-transfer-fees)
- [Cancel your Azure subscription: free egress when leaving Azure](https://learn.microsoft.com/en-gb/azure/cost-management-billing/manage/cancel-azure-subscription)
- [Plan and manage costs for ExpressRoute](https://learn.microsoft.com/en-us/azure/expressroute/plan-manage-cost)
- [Hybrid connectivity: VPN and ExpressRoute costs](https://learn.microsoft.com/en-us/azure/networking/design-guide/hybrid-connectivity)
- [Create an ExpressRoute circuit: when billing starts](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-howto-circuit-portal-resource-manager)
- [ExpressRoute FAQ](https://learn.microsoft.com/en-us/azure/expressroute/expressroute-faqs)
- [Design ExpressRoute for resiliency](https://learn.microsoft.com/en-us/azure/expressroute/design-architecture-for-resiliency)
- [Virtual WAN pricing concepts](https://learn.microsoft.com/en-us/azure/virtual-wan/pricing-concepts)
- [VPN gateway SKUs](https://learn.microsoft.com/en-us/azure/vpn-gateway/about-gateway-skus)
- [AWS Site-to-Site VPN tunnel options](https://docs.aws.amazon.com/vpn/latest/s2svpn/VPNTunnels.html)
- [Connectivity to other cloud providers](https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/connectivity-to-other-providers)
- [Azure Multicloud Interconnect: availability and limits](https://learn.microsoft.com/en-us/azure/multicloud-interconnect/availability-limits)
- [Azure availability zones overview](https://learn.microsoft.com/en-us/azure/reliability/availability-zones-overview)
- [Multicloud connector enabled by Azure Arc](https://learn.microsoft.com/en-us/azure/azure-arc/multicloud-connector/overview)
- [Microsoft Cost Management updates, March 2025](https://azure.microsoft.com/en-us/blog/microsoft-cost-management-updates-march-2025/)
- [FinOps data ingestion and FOCUS](https://learn.microsoft.com/en-us/cloud-computing/finops/framework/understand/ingestion)
