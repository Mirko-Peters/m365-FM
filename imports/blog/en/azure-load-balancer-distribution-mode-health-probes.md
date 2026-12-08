---
title: "Azure Load Balancer Distribution Mode and Health Probes Explained"
summary: "Azure Load Balancer distribution mode is a hash of five, three or two tuples, not round robin. Health probes decide which backend VMs are in that hash."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-load-balancer, azure-virtual-machines, network-security-group, high-availability]
video: GOGjaqmVgLU
video_title: "Azure Load Balancing 101: Algorithms & Health Checks"
video_date: 2026-11-24
keypoints:
  - "Azure Load Balancer distributes new flows with a hash. The default mode hashes five tuples: source IP, source port, destination IP, destination port and protocol."
  - "Session persistence Client IP uses a two-tuple hash, Client IP and protocol a three-tuple hash. Switching between modes causes no downtime."
  - "Adding or removing backend pool members recomputes the distribution, so new connections from existing clients may land on a different VM."
  - "Health probes decide which instances the hash can use. A Standard load balancer supports TCP, HTTP and HTTPS probes."
  - "The probe interval defaults to 5 seconds in the portal but 15 seconds in ARM templates, REST, Azure CLI and PowerShell."
  - "All probes come from 168.63.129.16. If an NSG or local firewall blocks that address, the instance is marked down."
faq:
  - q: "Can I set Azure Load Balancer to round robin or least connections?"
    a: "No. Microsoft documents three distribution modes for Azure Load Balancer, and all of them are hash based: five-tuple (None), two-tuple (Client IP) and three-tuple (Client IP and protocol). If you need request-level routing decisions for web traffic, look at Application Gateway or Front Door instead."
  - q: "Does session persistence survive scaling the backend pool?"
    a: "Not reliably. Microsoft states that adding or removing backend pool members recomputes the distribution, and new connections from existing clients are not guaranteed to reach the same server. Store session state outside the VM if users must not lose it during scale events."
  - q: "Why does one VM get most of the traffic even with the default hash?"
    a: "The five-tuple hash needs variation in source IPs and ports. When a firewall doing SNAT or a small number of clients sends all traffic, the load balancer may not have enough flow information to spread it evenly. Microsoft suggests more clients through the intermediate device or changing the number of device instances or backends."
  - q: "Do health probe failures affect outbound traffic from the VM?"
    a: "No. Microsoft states that probe failures affect inbound traffic only, so outbound connectivity of a VM marked down keeps working. Stopped VMs are not probed until they start again."
  - q: "Do inbound NAT rules need a health probe?"
    a: "No. Microsoft's probe guidance says inbound NAT rules don't need health probes. Probes matter for load-balancing rules, where they decide which backend instances receive new flows."
---

Azure Load Balancer distribution mode is a hash, not round robin: by default the load balancer hashes five values of each flow (source IP, source port, destination IP, destination port, protocol) and maps the result to a healthy backend instance. Health probes decide which instances count as healthy, so distribution mode and probes together determine where traffic lands.

Round robin, least connections and least response time are not settings in Azure Load Balancer. This guide covers what you can actually configure on a load-balancing rule and on a probe, and the behavior that surprises people in production.

## What distribution modes does Azure Load Balancer support?

Azure Load Balancer supports three distribution modes, set through the **Session persistence** option of a load-balancing rule. Each one is a hash over a different number of tuples.

| Portal setting | Hash | REST value | Same client goes to the same VM? |
|---|---|---|---|
| None (default) | Five-tuple: source IP, source port, destination IP, destination port, protocol | `Default` | Only within one transport session |
| Client IP | Two-tuple: source IP, destination IP | `SourceIP` | Yes, for the same client IP |
| Client IP and protocol | Three-tuple: source IP, destination IP, protocol | `SourceIPProtocol` | Yes, for the same client IP and protocol |

With the default five-tuple hash, stickiness exists only inside one transport session. When the client opens a new connection, the source port changes and the flow may go to a different VM.

## How do you change the distribution mode?

You change the distribution mode per load-balancing rule, not on the load balancer as a whole. The portal steps:

1. In the Azure portal, open the load balancer.
2. Select **Load-balancing rules** under **Settings** and pick the rule.
3. Change the **Session persistence** drop-down to None (hash-based), Client IP or Client IP and protocol.
4. Select **Save**.

In the REST API, the same setting uses the values `Default`, `SourceIP` and `SourceIPProtocol` from the table above. Microsoft states that switching between distribution modes causes no downtime.

## Why doesn't Azure Load Balancer use round robin?

Azure Load Balancer is a layer 4 service for TCP and UDP. It doesn't read requests; it sees flows. A hash keeps every packet of a flow on the same backend without the load balancer tracking turns or counting connections per server.

The video describes round robin, least connections, weighted rules and least response time as the classic families. In Azure those request-aware ideas live higher up the stack: [Azure Load Balancer](https://www.m365.fm/entity/azure-load-balancer/) works at layer 4, while Application Gateway and Front Door work at layer 7 and make decisions per HTTP request. Traffic Manager is a separate DNS-based option that only hands clients an endpoint address.

My rule of thumb: if you catch yourself wanting "least connections" on Azure Load Balancer, the real question is usually whether the workload belongs behind a layer 7 service instead.

Compare this with Azure Virtual Desktop, where "load balancing" means something else: breadth-first and depth-first decide which session host gets the next user session. See [breadth-first vs depth-first in AVD](https://www.m365.fm/community/u/mirko-p/blog/breadth-first-vs-depth-first-which-load-balancing-algorithm-should-a-host-pool-use/) for that setting.

## When should you turn on session persistence?

Turn on session persistence only when the application needs related connections from one client on the same VM. Microsoft names two cases:

- **Remote Desktop Gateway:** Client IP and protocol (three-tuple) affinity resolves an incompatibility between Azure Load Balancer and RD Gateway.
- **Media upload:** a client keeps a TCP control channel and uploads over UDP. With source IP affinity, the UDP session goes to the same backend as the TCP session.

The cost is uneven distribution. Microsoft warns that clients behind a proxy can look like one client, so one VM can carry a whole office. And when you add or remove backend pool members, the distribution is recomputed; new connections from existing clients may reach a different server.

My recommendation: keep the default five-tuple hash and keep session state out of the VM (database, cache or storage). Use affinity as a targeted fix, not a default.

## Why is traffic uneven with the default hash?

A hash spreads traffic only when the inputs vary. Microsoft notes that when intermediate devices such as firewalls doing SNAT reduce the number of visible source IPs, or assign source ports in predictable patterns, the load balancer may not have enough flow information to distribute evenly. This shows up mostly with few clients.

Microsoft's mitigations: increase the number of clients sending traffic through the intermediate device, or change the number of device instances or load balancer backends to break the hashing symmetry. Load tests from a single machine are a classic trap here, because they produce exactly this low-variation pattern.

## How do Azure Load Balancer health probes work?

A health probe is a regular check against each backend instance; only instances that pass receive new flows. On a Standard load balancer you can use TCP, HTTP or HTTPS probes.

| Probe setting | Behavior per Microsoft Learn |
|---|---|
| Interval | 5 seconds default in the portal; 15 seconds default in ARM, REST, CLI and PowerShell; minimum 5 seconds |
| TCP probe down | No response before the next interval, or a TCP reset |
| HTTP/HTTPS probe up | Returns HTTP 200 within the timeout |
| HTTP/HTTPS probe down | Any non-200 code, no response within 30 seconds (or the interval if shorter), or a TCP reset |
| Threshold | Consecutive results needed to change state; for HTTP(S) it applies only to timeouts |
| Source | 168.63.129.16 (IPv4), covered by the `AzureLoadBalancer` service tag |

When one instance goes down, new TCP connections go to the remaining healthy instances and established TCP connections continue. Existing UDP flows move to another healthy instance. When all instances are down, no new flows are sent; on Standard, established TCP flows continue if the pool has more than one instance. Probe failures affect inbound traffic only.

## Which probe should you configure?

Probe a port that reflects the health of the application, ideally the same port the application uses. A TCP probe only proves that something listens. An HTTP probe against a path that checks the application's own dependencies tells the load balancer much more.

Watch for these details:

- The deployment tool changes the default interval. Unless you set the interval, a probe built with a template, CLI or PowerShell runs every 15 seconds, one built in the portal every 5 seconds.
- HTTP probes don't support hostnames, and HTTPS probes don't support client certificates.
- Probe validation runs only in the portal. CLI, PowerShell, templates and the API don't check probe definitions.
- Fluctuating instances take longer to return to healthy. Microsoft says this is intentional.
- Never block 168.63.129.16 in a [network security group](https://www.m365.fm/entity/network-security-group/) or a local firewall; the instance is then marked down.

My rule of thumb: an endpoint like `/health` that returns 200 only when the app can reach its database beats any TCP probe. Keep it cheap, because it runs every few seconds on every VM.

## Sources

- https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts
- https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-distribution-mode
- https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview
- https://learn.microsoft.com/en-us/azure/architecture/guide/technology-choices/load-balancing-overview
