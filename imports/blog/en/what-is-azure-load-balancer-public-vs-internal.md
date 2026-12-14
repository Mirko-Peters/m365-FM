---
title: "What Is Azure Load Balancer? Components, Public vs Internal"
summary: "Azure Load Balancer is a layer 4 service that spreads TCP and UDP traffic across VMs. Learn its parts, public vs internal setups and when to use it."
status: approved
publish: true
author: mirko-p
date: 2026-12-15
render: v2
topics: [azure-load-balancer, azure-virtual-machines, azure-virtual-network, network-security-group, high-availability]
video: -4D7pTECfEA
video_title: "Azure Load Balancer   Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Azure Load Balancer is a layer 4 cloud service that distributes incoming TCP and UDP traffic across backend VMs or virtual machine scale sets."
  - "The core building blocks of a load balancer are a frontend IP configuration, a backend pool, health probes and load balancer rules."
  - "A public load balancer has a public IP frontend. An internal load balancer has a private IP frontend and can't accept traffic from the internet."
  - "Standard and Gateway are the current SKUs. Basic Load Balancer was retired on September 30, 2025."
  - "A public Standard Load Balancer needs a Standard public IP. Basic public IPs are not supported on Standard."
  - "Standard Load Balancer is closed to inbound flows unless a network security group allows them."
faq:
  - q: "Is Azure Load Balancer free?"
    a: "Not anymore. The retired Basic Load Balancer was offered at no charge and had no SLA. Standard Load Balancer is a paid service with a documented 99.99% SLA, and Microsoft points to the official Load Balancer pricing page for current rates."
  - q: "Can Azure Load Balancer balance traffic across two virtual networks?"
    a: "No. Microsoft states that a load balancer rule can't span two virtual networks, and all frontends and their backend instances must be in a single virtual network. For traffic across regions or networks, look at Traffic Manager, Front Door or a hub design."
  - q: "Is Azure Load Balancer layer 4 or layer 7?"
    a: "Layer 4. It doesn't terminate TLS or inspect HTTP. It works at layer 4 and forwards flows based on IP addresses, ports and protocol. TLS termination, URL path routing and a web application firewall are layer 7 features of Application Gateway or Front Door."
  - q: "What happens to open connections when a backend VM fails its health probe?"
    a: "No new flows go to that instance. If all probes fail, Standard Load Balancer still lets established TCP flows continue when the pool has more than one instance, while existing UDP flows terminate."
---

Azure Load Balancer is a layer 4 cloud service that distributes incoming TCP and UDP traffic across backend virtual machines or virtual machine scale sets. Clients connect to one frontend IP, health probes check which VMs are healthy, and rules forward each flow to a healthy instance. A public load balancer takes traffic from the internet on a public IP, and an internal load balancer serves clients inside a virtual network on a private IP.

## What does Azure Load Balancer do?

Azure Load Balancer spreads network flows across a group of VMs so that no single server is a point of failure or a bottleneck. Microsoft describes it as a service that "operates at layer 4 of the Open Systems Interconnection (OSI) model" and scales to millions of flows for TCP and UDP applications.

Layer 4 means it only looks at IP addresses, ports and protocol. It doesn't read HTTP headers, URLs or cookies, and it doesn't terminate TLS. As a pass-through service, it sends the connection straight to the backend VM, which keeps latency low.

A single VM means downtime on a crash, overload on spikes and an outage for every patch. With two or more VMs behind a load balancer, you can update one while the others keep serving.

## What are the components of Azure Load Balancer?

The core building blocks of Azure Load Balancer are a frontend IP configuration, a backend pool, health probes and load balancer rules. High availability (HA) ports, inbound NAT rules and outbound rules are optional components.

| Component | What it is | Practical note |
|---|---|---|
| Frontend IP configuration | The IP address clients connect to | Public or private. One load balancer can have multiple frontends. |
| Backend pool | The VMs or scale set instances that serve requests | Any VMs in a single virtual network (Standard) |
| Health probe | Checks whether each instance can take traffic | TCP, HTTP or HTTPS on Standard |
| Load balancer rule | Maps a frontend IP and port to the backend pool and port | Distributes to **all** healthy instances |
| Inbound NAT rule | Forwards a frontend IP and port to **one specific** instance | Use it for direct access to a single VM |
| Outbound rule | Configures outbound NAT for the backend pool | Gives VMs outbound internet access via the frontend IP |

By default, Azure Load Balancer picks an instance with a five-tuple hash (source IP, source port, destination IP, destination port, protocol), so traffic stays on the same VM only within one transport session. Session persistence by client IP is optional. Details are in [Azure Load Balancer distribution mode and health probes](https://www.m365.fm/community/u/mirko-p/blog/azure-load-balancer-distribution-mode-health-probes/).

## What is the difference between a public and an internal load balancer?

The difference is the frontend: a public IP address for a public load balancer, a private IP address inside your [virtual network](https://www.m365.fm/entity/azure-virtual-network/) for an internal one. Both use the same probes, rules and distribution logic.

- **Public load balancer:** maps the public IP and port of incoming traffic to the private IP and port of a VM. It also provides outbound connectivity for the VMs.
- **Internal load balancer:** distributes traffic inside a virtual network and can't accept traffic from the internet. It can also serve clients reaching it from on-premises over a hybrid connection.

Multi-tier apps often use both: a public load balancer for the web tier, an internal one for the application or database tier.

My rule of thumb: if a service never needs internet access, give it an internal frontend. No public IP beats any firewall rule.

## Which Azure Load Balancer SKU should you use?

Use Standard for almost everything. The current SKUs are Standard and Gateway. Basic was retired on September 30, 2025.

| | Standard | Basic (retired) |
|---|---|---|
| Status | Current, default choice | Retired September 30, 2025 |
| Health probes | TCP, HTTP, HTTPS | TCP, HTTP |
| Availability zones | Zone-redundant or zonal frontends | Not available |
| HA ports | Internal load balancer | Not available |
| SLA | 99.99% | None |
| Default security | Closed unless an NSG allows inbound | Open by default |
| Public IP SKU | Standard only | Basic only |

Gateway Load Balancer is a specialist SKU. You chain it to a Standard public load balancer or a VM's Standard IP configuration so traffic passes through firewalls, intrusion detection or packet analytics appliances before it reaches your app. A normal web app doesn't need it.

Zone-redundant frontends keep the load balancer reachable if one zone fails. The trade-offs are explained in [Azure availability zones: zonal vs zone-redundant](https://www.m365.fm/community/u/mirko-p/blog/azure-availability-zones-explained-zonal-vs-zone-redundant/).

## What are the most common Azure Load Balancer mistakes?

Most problems come from the configuration around the load balancer. I check these five first:

1. **Probe traffic blocked.** All probes come from 168.63.129.16. If a [network security group](https://www.m365.fm/entity/network-security-group/) or a local firewall blocks it, the instance is marked down even though the app runs. The `AzureLoadBalancer` service tag allows it by default, so check custom deny rules.
2. **Wrong probe port or protocol.** A TCP probe on port 80 fails if the app listens on 8080. An HTTP probe confirms the application answers, not just the port.
3. **SKU mismatch.** A public Standard Load Balancer needs a Standard public IP. Basic public IPs are not supported.
4. **Missing NSG on Standard.** Standard is closed to inbound flows unless a network security group allows them. Only virtual network traffic to an internal load balancer is allowed without a rule.
5. **One VM in the pool.** One backend instance means zero redundancy.

## Azure Load Balancer vs Application Gateway, Front Door and Traffic Manager

Use Azure Load Balancer for TCP or UDP traffic inside one region. For web traffic that needs URL routing, TLS termination or a WAF, use Application Gateway in one region or Front Door globally. For DNS-based routing across regions, use [Traffic Manager](https://www.m365.fm/community/u/mirko-p/blog/azure-traffic-manager-routing-methods/).

| Service | Layer | Scope | Use it for |
|---|---|---|---|
| Azure Load Balancer | 4 (TCP/UDP) | Regional | Non-HTTP workloads, internal services, network appliances |
| Application Gateway | 7 (HTTP/HTTPS) | Regional | URL routing, TLS termination, WAF in one region |
| Front Door | 7 (HTTP/HTTPS) | Global | Web apps that need routing, TLS and WAF across regions |
| Traffic Manager | DNS | Global | DNS-based routing across regions |

My recommendation: for every new VM workload, ask what happens if this VM fails. If the answer is downtime, put a Standard Load Balancer in front of at least two VMs, add a health probe, then stop one VM on purpose and watch traffic keep flowing.

## Sources

- [What is Azure Load Balancer? (Microsoft Learn)](https://learn.microsoft.com/azure/load-balancer/load-balancer-overview)
- [Azure Load Balancer components (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/load-balancer/components)
- [Azure Load Balancer SKUs (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/load-balancer/skus)
- [Azure Load Balancer health probes (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview)
- [Azure Load Balancer distribution modes (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts)
- [Gateway Load Balancer overview (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/load-balancer/gateway-overview)
