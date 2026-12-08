# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Load Balancer vs Application Gateway: L4 or L7? (53 characters) |
| Meta description | When to use Azure Load Balancer (layer 4) or Application Gateway (layer 7), how health probes work in each, and what changed with retirements in 2025/26. (153 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-administration-professional/azure-load-balancer-vs-application-gateway/` |
| Main keyword | Azure Load Balancer vs Application Gateway |
| Search intent | Decision with a practical follow-up: "Which of the two do I need for this workload, how do they differ, and how do I set up health probes so traffic only reaches healthy servers?" Audience: Azure administrators who build or inherit VM and web workloads |
| Secondary keywords | layer 4 vs layer 7 load balancing Azure, Azure Load Balancer health probe, Application Gateway health probe, Application Gateway WAF, Application Gateway v2 autoscaling, Basic Load Balancer retirement, Application Gateway v1 retirement, Azure Front Door vs Application Gateway, session persistence Azure Load Balancer |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,593 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with a web search for "Azure Load Balancer vs Application Gateway". Page one shows an old Microsoft archive blog post ("What's the difference, aka.ms/azureloadbalancers"), the Microsoft Learn training unit "When to use Azure Application Gateway", the Azure networking design guide page on application delivery, Medium posts, the Site24x7 explainer "Application Gateway vs Front Door vs Load Balancer", TechTarget and a G2 comparison page.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft archive blog post | the classic layer 4 vs layer 7 picture | years old, still shows Basic Load Balancer and v1 gateways as options |
| Learn training unit and design guide | correct current positioning | no health probe defaults side by side, no admin steps, no mistakes list |
| Medium, Site24x7, TechTarget explainers | readable comparisons, Front Door context | mostly feature lists, no retirement dates, no subnet or NSG requirements, no cost model |
| G2 comparison | user ratings | no technical depth |

**Gaps this article fills:** Most comparisons stop at "layer 4 versus layer 7". This article adds what an administrator needs to decide and to operate: the distribution method each service really uses (hash versus round robin), health probe defaults side by side, the dedicated subnet and NSG rules Application Gateway needs, the cost model, the two retirements that invalidate many older guides (Basic Load Balancer on September 30, 2025 and Application Gateway v1 on April 28, 2026), two worked examples and a list of mistakes. Virtual networks and peering are covered in the previous unit; VPN Gateway and Bastion in the next one.

---

# Azure Load Balancer vs Application Gateway: Layer 4 or Layer 7, and How Health Probes Decide

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Use **Azure Load Balancer** when you need fast layer 4 distribution of any TCP or UDP traffic to VMs or scale sets in one region. Use **Azure Application Gateway** when the traffic is HTTP or HTTPS and you need decisions based on the request: URL path, host name, TLS termination or a web application firewall [1][6]. Both send new traffic only to backends that pass a health probe, but they probe differently [3][9]. Many production designs use both, and Azure Front Door in front when users are global [14].

> **Key takeaways**
> - Load Balancer works at layer 4. It sees IP addresses, ports and protocol, never a URL or a cookie [1][14].
> - Application Gateway works at layer 7. It reads the HTTP request and routes by path or host name, terminates TLS and can run a WAF [6].
> - Load Balancer distributes with a five-tuple hash by default, not round robin. Application Gateway uses round robin across healthy servers [4][7].
> - Probe defaults differ: Load Balancer probes every 5 seconds when created in the portal (15 seconds through templates or CLI); Application Gateway's default probe runs every 30 seconds with a 30-second timeout and a threshold of 3 [3][9].
> - Two retirements matter: Basic Load Balancer retired on September 30, 2025, and Application Gateway v1 retired on April 28, 2026 [1][13]. Build only Standard Load Balancer and Application Gateway v2.
> - Application Gateway needs its own subnet (/24 recommended) and specific NSG rules. Load Balancer needs neither, but it is closed to inbound traffic until an NSG allows it [2][8].

> **About this unit:** This is unit 13 of 20 in **[Azure Administration Professional](https://www.m365.fm/learn/course/azure-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The unit compares layer 4 and layer 7 load balancing in Azure and shows how health probes keep traffic away from broken servers. The previous unit covers [virtual networks and DNS](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-network-vnet/); the next one covers [VPN Gateway and Bastion](https://www.m365.fm/learn/course/azure-administration-professional/azure-vpn-gateway-bastion/).

## Azure Load Balancer vs Application Gateway: the decision in one table

Microsoft's overview reduces the choice to traffic type and scope [14]. The table adds the operational details.

| Question | Azure Load Balancer | Application Gateway v2 |
|---|---|---|
| OSI layer | Layer 4 (TCP, UDP), pass-through [1] | Layer 7 (HTTP, HTTPS, WebSocket, HTTP/2 to clients) [6][14]; optional TCP/TLS proxy, no UDP [21] |
| Scope | Regional (a global tier exists for public load balancers) [2] | Regional [14] |
| What it can route on | Five-tuple hash, or client IP affinity [4] | URL path, host name (multi-site), redirects, rewrites [6][17] |
| TLS termination | No, traffic passes through [14] | Yes, plus end-to-end TLS [6] |
| Web application firewall | No | Yes, with the WAF_v2 SKU [6][12] |
| Cookie-based session affinity | No (client IP affinity only) [4][14] | Yes [6] |
| Outbound internet access for VMs | Yes, with outbound rules on a public load balancer [1][5] | No |
| Dedicated subnet | No | Yes, /24 recommended [8] |
| Backends | VMs or scale sets in one virtual network [2] | VMs, scale sets, IPs, FQDNs, App Service, on-premises servers [18] |
| Typical use | SQL Server listeners, custom TCP apps, UDP, RDP farms, network virtual appliances | Web apps and APIs in one region |

The short rule: if the service must understand the request, you need layer 7. If it only spreads connections to healthy machines, layer 4 is enough and simpler.

The unit videos cover the layer 4 service, general load-balancing ideas (a shop that opens twelve checkouts instead of one) and Application Gateway's listeners, rules, probes, TLS and WAF.

## How Azure Load Balancer works

Microsoft describes Azure Load Balancer as the "single point of contact for clients" that distributes inbound flows arriving at its frontend to backend pool instances, "according to configured load-balancing rules and health probes" [1]. It comes in two flavors:

- **Public load balancer:** inbound internet traffic to your VMs, and optionally outbound translation of private VM addresses to public ones [1].
- **Internal load balancer:** traffic inside a virtual network or from on-premises over a hybrid connection [1].

### The building blocks

| Component | What it does |
|---|---|
| Frontend IP configuration | The address clients connect to: a public IP or a private IP in your virtual network |
| Backend pool | The VMs or scale set instances that receive traffic, by NIC or by IP address [2] |
| Health probe | Decides which backend instances get new flows [3] |
| Load-balancing rule | Maps a frontend port to a backend port and a pool, with a probe |
| Inbound NAT rule | Sends one frontend port to one specific VM, for example RDP to a single server; it does not need a probe [3][5] |
| Outbound rule | Declarative outbound NAT for the backend pool [2] |

### Distribution is a hash, not round robin

This is the point where general explanations and Azure differ. The "Load Balancing 101" video presents round robin, least connections, weighted and fastest-response algorithms. Those are real algorithms in the industry, but Azure Load Balancer uses none of them. By default it uses "a five-tuple hash based distribution mode" over source IP, source port, destination IP, destination port and protocol [4]. Each flow is hashed to a healthy instance. A new connection from the same client usually has a new source port, so it may land on another server [4].

You can switch to session persistence (also called client IP affinity) with two settings in the portal: **Client IP** (two-tuple) or **Client IP and protocol** (three-tuple) [4]. Microsoft names two typical cases: Remote Desktop Gateway and media upload where a TCP control channel and a UDP data channel must reach the same server [4]. Switching modes causes no downtime [4].

Two warnings from the same page explain "uneven" distribution [4]:

1. When few clients send traffic, or a firewall in front performs SNAT, the hash has little variation to work with. Distribution can be "highly skewed" or absent.
2. With client IP affinity, clients behind one proxy look like one client and all land on one server.

### Secure by default

Standard Load Balancer "is built on the Zero Trust network security model" [1]. Standard load balancers and Standard public IPs are "closed to inbound connections by default", and traffic is blocked if no NSG exists on the subnet or NIC [1]. That is the opposite of the retired Basic SKU, which was open by default [2]. If you build a public load balancer and nothing answers, check the NSG first.

Outbound is the other trap. Default outbound access for VMs is being retired: with API versions released after March 31, 2026, subnets in new virtual networks are private by default (the portal already did this), and VMs need an explicit method such as a NAT gateway, load balancer outbound rules or a public IP on the VM [20]. Existing virtual networks keep their behavior [20]. A backend pool behind an internal load balancer has no internet access unless you add one of these.

### SKUs as of December 2026

Azure Load Balancer now has two current SKUs, Standard and Gateway. Basic "was retired on September 30, 2025" [1]. Gateway Load Balancer is for chaining third-party network virtual appliances [2]. For normal workloads, Standard is the only choice, with a 99.99 percent SLA [2].

## How Application Gateway works

Application Gateway is "a web traffic load balancer" that "makes intelligent routing decisions based on HTTP request attributes like URL paths and host headers" [6]. Microsoft's own example: requests with `/images` go to image-optimized servers, requests with `/video` to video-optimized servers [6].

### Follow one request

Microsoft's "How an application gateway works" page describes the path of a request [7]. In admin terms:

1. **DNS** resolves the gateway's frontend address.
2. A **listener** accepts the request. It checks port, protocol, host and IP address. Basic listeners take everything on a port; multi-site listeners match a host name [17].
3. If a **WAF policy** is attached, the gateway checks headers and body. In prevention mode a bad request is blocked; in detection mode it is logged and passed on [7][12].
4. A **routing rule** links the listener to a **backend pool** and to **backend settings** (port, protocol, timeout, host name override). Path-based rules choose different pools by URL path [17].
5. The gateway picks a healthy server with "a round-robin algorithm" [7] and opens a new connection to it.
6. Before forwarding, it adds six headers, including `x-forwarded-for`, `x-forwarded-proto` and `x-original-host`, so the app can still see the real client and original host [7].

This explains a classic support call: the web server log shows the gateway's IP for every request. The client IP is in `x-forwarded-for`.

### TLS termination and end-to-end TLS

The gateway can end TLS at the frontend so backends receive plain HTTP, or re-encrypt to the backend for end-to-end TLS [6]. Terminating at the gateway puts certificates in one place and removes crypto work from the servers, as the video says. The backend then sees plain traffic, so use end-to-end TLS if a policy requires encryption everywhere.

### Web application firewall

The WAF_v2 SKU adds a web application firewall based on the OWASP core rule sets [17]. The behavior an administrator must understand [12]:

- **Detection mode** logs threats and blocks nothing.
- **Prevention mode** blocks. "The attacker receives a '403 unauthorized access' exception, and the connection is closed."
- Microsoft recommends to "run a newly deployed WAF in detection mode for a short period in a production environment" so you can tune exclusions before you block real traffic.
- The default rule sets use **anomaly scoring**. A Critical match adds 5, Error 4, Warning 3 and Notice 2. The blocking threshold is 5, so one Critical match blocks, one Warning does not [12].

The video says one gateway can put "up to 400 sites" behind the same firewall. Microsoft's limits table lists 100 sites per gateway (one per HTTP listener) and 400 load-balancing rules, and only 40 sites for WAF SKUs that still run CRS 3.1 or older [19]. Plan with 100.

### Scale, zones and the dedicated subnet

Application Gateway v2 autoscales. You set a minimum instance count from 0 to 100 and optionally a maximum; instance counts can range up to 125, and the default maximum is 10 [10]. Each instance is roughly 10 capacity units [10]. Even with a minimum of zero, the gateway stays highly available because the service always runs on multiple instances [10]. Two timings from the scaling page matter for capacity planning [10]:

- A new instance takes "approximately three to five minutes" to come online in the Standard tier.
- On scale-in, the gateway drains connections for five minutes before it removes an instance.

Microsoft also lists an Accelerated deployment tier in preview with sub-minute scale-out [10]. Treat it as preview, as of December 2026.

The gateway "is a dedicated deployment in your virtual network" and its subnet "can't contain other resource types" [6]. For v2, the subnet can hold up to 125 instances, and Microsoft recommends a /24 [8]. If you attach an NSG, you must allow inbound traffic from the **GatewayManager** service tag on ports **65200 to 65535**, and you must not block the **AzureLoadBalancer** service tag [8]. Microsoft also recommends not using user-defined routes on the subnet, because backend health can show as Unknown and logs and metrics can fail [8].

### Non-HTTP traffic: the TCP/TLS proxy

Application Gateway v2 can also proxy plain TCP or TLS connections [21]. Unlike Load Balancer, which passes flows through, it is a "terminating" proxy: the client connects to the gateway, and the gateway opens a separate connection to the backend [21]. So the backend sees the gateway's address, and UDP is not supported. Use it when one frontend IP must serve web and non-HTTP workloads; otherwise Load Balancer is simpler.

### v1 is gone

Microsoft deprecated Application Gateway v1 on April 28, 2023 and retired it on April 28, 2026. There is no SLA for v1, and "traffic passing through remaining V1 resources can't be guaranteed" [13]. Any tutorial that tells you to choose "Standard" or "WAF" without "_v2" is out of date.

## Health probes compared

Both services stop sending new traffic to a backend that fails its probe, and both resume when it passes again. The details differ, and those details explain most "why is this server still getting traffic" questions.

| Setting | Azure Load Balancer (Standard) | Application Gateway v2 |
|---|---|---|
| Protocols | TCP, HTTP, HTTPS [3] | HTTP, HTTPS (match the backend settings) [9] |
| Default interval | 5 seconds in the portal; 15 seconds via ARM, REST, CLI or PowerShell (minimum 5) [3] | 30 seconds [9] |
| Timeout | HTTP/S: 30 seconds; TCP: next interval [3] | 30 seconds [9] |
| Healthy response | TCP handshake, or HTTP 200 only [3] | HTTP status 200 to 399 by default; custom match possible [9] |
| Threshold | Consecutive successes or failures; for HTTP it only applies to timeouts [3] | Unhealthy threshold 3 by default [9] |
| Source | 168.63.129.16 (service tag AzureLoadBalancer) [3] | Gateway subnet address or frontend public IP [9] |
| When all probes fail | Established TCP flows continue; no new flows [3] | No healthy server; clients get errors (often 502) |

### Design rules for probes

1. **Probe what the user needs.** Microsoft advises probing "a port on a backend endpoint that reflects the health of the instance and the application service" [3]. A TCP probe on port 80 passes even when the app behind it returns errors. Use an HTTP path such as `/health` that checks the app's own dependencies.
2. **Remember the status codes.** A Load Balancer HTTP probe accepts only 200. A redirect to a login page (302) marks the server down. Application Gateway accepts 200 to 399 by default [3][9].
3. **Allow the probe source.** For Load Balancer, 168.63.129.16 must be allowed in NSGs and local firewalls. The AzureLoadBalancer service tag permits it by default [3]. Do not overlap your address space with that IP.
4. **Use the probe for maintenance.** You can fail the probe on purpose to drain an instance before patching [3]. Standard Load Balancer also has an **Admin State** feature to override probe behavior during maintenance [1].
5. **Check custom probes on Application Gateway.** The default probe calls `http://127.0.0.1:<port>/` [9]. If your site needs a host name, the default probe fails. A wrong custom probe path is a common reason for 502 errors, as the Application Gateway video points out.
6. **Do not proxy probes.** For appliances behind a load balancer, probe the appliance itself, not a port it forwards to other servers; otherwise one failing server can mark down the whole appliance [3].

## Where Front Door and Traffic Manager fit

Load Balancer and Application Gateway are regional. For users spread across regions, Microsoft points to two global services [6][14]:

| Service | Layer | What it does |
|---|---|---|
| Azure Front Door | Layer 7, global | Routes HTTP and HTTPS at Microsoft's edge, caches content, runs a WAF at the edge and fails over across regions. Microsoft cites "more than 118 edge locations across 100 metro areas" [15] |
| Azure Traffic Manager | DNS, global | "A DNS-based traffic load balancer" that returns the address of a healthy endpoint; traffic then flows directly from client to endpoint [16] |

Microsoft states that "end-to-end scenarios can benefit from combining these solutions" [6]. A common pattern, also shown in the "101" video, is Front Door for global entry, Application Gateway for regional routing and WAF, and Load Balancer for tiers behind it. With Traffic Manager, clients cache DNS answers, so failover depends on DNS time to live.

## Setting it up: admin paths

### Standard Load Balancer in the portal

1. **Load balancers > Create.** Choose SKU **Standard**, type **Public** or **Internal**, and tier **Regional**.
2. **Frontend IP configuration:** a Standard public IP (zone-redundant where the region supports zones) or a private IP.
3. **Backend pools:** add the VMs or the scale set by NIC or by IP address.
4. **Inbound rules > Load balancing rule:** frontend port, backend port, protocol, a new **health probe**, session persistence **None** unless you need affinity.
5. **NSG:** allow the application port on the backend subnet or NIC. Without it, nothing gets through [1].
6. **Outbound:** add an outbound rule or use a NAT gateway if the VMs need internet access [5].

The same with Azure CLI:

```bash
az network lb create -g rg-app -n lb-app --sku Standard \
  --public-ip-address pip-lb-app --frontend-ip-name fe-app --backend-pool-name bp-app
az network lb probe create -g rg-app --lb-name lb-app -n probe-http \
  --protocol Http --port 80 --path /health
az network lb rule create -g rg-app --lb-name lb-app -n rule-http \
  --protocol Tcp --frontend-port 80 --backend-port 80 \
  --frontend-ip-name fe-app --backend-pool-name bp-app --probe-name probe-http
```

If you create the probe with the CLI and do not pass an interval, it uses 15 seconds, not the portal's 5 [3]. Two load balancers built by two methods can react at different speeds.

### Application Gateway v2 in the portal

1. Create a dedicated subnet first, /24 recommended [8].
2. **Application gateways > Create.** Tier **Standard V2** or **WAF V2**. Enable autoscaling, set a minimum that covers normal load and choose availability zones where offered.
3. **Frontends:** public, private or both.
4. **Backends:** add a backend pool (VMs, scale set, IPs, FQDNs or App Service).
5. **Configuration > Add a routing rule:** a listener (HTTPS with a certificate, ideally from Key Vault) and backend settings. The portal creates one rule, one listener and one pool to start with.
6. Add a **custom health probe** with a host name and a `/health` path. Then open **Backend health** to confirm every server shows Healthy before you switch DNS [9].
7. For WAF_v2: attach a WAF policy in **detection** mode, review logs, add exclusions, then switch to **prevention** [12].

## Worked example 1: an internal line-of-business app

**Situation.** A logistics company moves an order portal to Azure. It has three IIS web servers, an API on port 8443 used by warehouse scanners, and a SQL Server Always On availability group. All users are in one country. Security asks for a WAF on anything that serves browsers.

**Decision.**

| Tier | Service | Why |
|---|---|---|
| Browser traffic to the portal | Application Gateway WAF_v2, private and public frontend | HTTPS, path routing for `/api` and `/`, central certificate, WAF required |
| Scanner API on TCP 8443 with client certificates | Internal Standard Load Balancer | The scanners use mutual TLS end to end; the load balancer passes it through untouched |
| SQL availability group listener | Internal Standard Load Balancer with a TCP probe on the probe port | Non-HTTP traffic, needs a fast layer 4 path |

**Probes.** The web servers get a `/health` page that checks the database connection and returns 200 only if it works. The Application Gateway custom probe uses the portal host name, a 15-second interval and an unhealthy threshold of 3. The SQL load balancer uses a TCP probe on the cluster probe port.

**Network.** The gateway gets its own /24 subnet. The NSG on it allows GatewayManager on 65200 to 65535 and keeps the AzureLoadBalancer rule [8]. The web subnet NSG allows 443 only from the gateway subnet.

**WAF rollout.** Two weeks in detection mode. The team finds a false positive on a free-text field in the order form, adds a targeted exclusion, then switches to prevention mode [12].

## Worked example 2: "half our users see the old version"

**Symptom.** After a release, some users see the new version of a web app and others the old one. The app runs on four VMs behind a public Standard Load Balancer with an HTTP probe on `/`.

**Investigation.**

1. **Backend health.** The health probe status metric shows all four instances up, but one VM was not updated because its deployment step failed.
2. **Why the probe did not catch it.** The probe only checks that `/` returns 200. The old version also returns 200.
3. **Why "half" the users.** About half the users come through one corporate proxy. With session persistence set to **Client IP**, everyone behind the proxy lands on the same backend [4].

**Fix.** The team adds a `/health` endpoint that returns the build number and fails if it does not match the expected release. They switch session persistence back to **None** because the app keeps session state in a shared cache. For the next release, they use **Admin State** to take one instance out at a time [1].

**Lesson.** "Healthy" must mean "serves the right version correctly", not "answers on port 80".

## Common mistakes

| Mistake | What happens | Better |
|---|---|---|
| Choosing Load Balancer for a web app that needs path routing or WAF | Routing logic moves into the app; no WAF | Application Gateway v2 or Front Door [14] |
| Choosing Application Gateway for UDP, or for TCP that must keep the client IP | UDP is not supported; the TCP/TLS proxy terminates connections [21] | Standard Load Balancer [14] |
| Following a tutorial that uses Basic Load Balancer or Application Gateway v1 | Both are retired [1][13] | Standard Load Balancer and v2 SKUs only |
| No NSG rule on the backend of a Standard Load Balancer | Traffic is silently dropped | Allow the app port; Standard is closed by default [1] |
| Blocking 168.63.129.16 or the AzureLoadBalancer tag | All instances marked down [3] | Keep the default rule |
| An NSG on the Application Gateway subnet without GatewayManager 65200 to 65535 | Gateway health and management fail [8] | Add the required inbound rule |
| Default probe on a site that needs a host name | 502 errors | Custom probe with host name and path [9] |
| WAF straight to prevention mode | Real users blocked by false positives | Detection first, then prevention [12] |
| Expecting round robin from Azure Load Balancer | Confusion about skewed distribution | It uses a five-tuple hash [4] |

## Limits, retirements and pricing (as of December 2026)

- **Basic Load Balancer** retired on September 30, 2025 [1]. Basic public IPs are not supported on Standard Load Balancer [2].
- **Application Gateway v1** retired on April 28, 2026. Microsoft will notify owners and delete unmigrated deployments [13].
- **Subscription moves** are not supported for Standard Load Balancers; resource group moves are [2].
- **Application Gateway Accelerated tier** and **Basic_v2** are in preview [10][11].
- **Default outbound access:** new virtual networks created with API versions released after March 31, 2026 get private subnets by default; plan explicit outbound for backend VMs [20].
- **Application Gateway pricing** has two parts: a fixed hourly cost while the gateway exists, and capacity units. Microsoft's example lists $0.246 per hour fixed for Standard_V2 and $0.443 for WAF_V2 in East US, plus $0.008 and $0.0144 per capacity unit hour [11]. One capacity unit is the highest of 2,500 persistent connections, 2.22 Mbps throughput or one compute unit [11]. The video's "about a quarter dollar per hour" matches this example. Prices vary by region and change; always check the pricing page.
- **Load Balancer pricing:** check the pricing page linked from the overview for your region [1].

## FAQ

### What is the difference between Azure Load Balancer and Application Gateway?

Azure Load Balancer is a layer 4 service for any TCP or UDP traffic. It spreads flows with a hash and does not read the request [1][4]. Application Gateway is a layer 7 service for HTTP and HTTPS. It reads URL paths and host names, terminates TLS and can run a WAF [6]. It can also proxy TCP and TLS, but not UDP [21].

### Can I use Azure Load Balancer and Application Gateway together?

Yes. Microsoft says end-to-end scenarios "can benefit from combining these solutions" [6]. A common design is Application Gateway for the web tier and an internal Load Balancer for non-HTTP tiers such as SQL Server listeners, with Front Door in front for global users.

### Does Azure Load Balancer use round robin?

No. It uses a five-tuple hash of source IP, source port, destination IP, destination port and protocol by default, or a two- or three-tuple hash with session persistence [4]. Application Gateway uses round robin across healthy servers [7].

### How often does an Azure health probe check my servers?

Azure Load Balancer probes every 5 seconds by default when you create the probe in the portal and every 15 seconds when you use templates, CLI or PowerShell [3]. Application Gateway's default probe runs every 30 seconds with a 30-second timeout and marks a server down after 3 failures [9].

### Why does Application Gateway return 502 Bad Gateway?

Most often because no backend passes the health probe. Typical causes are a wrong probe path or host name, a backend that answers outside 200 to 399, an NSG that blocks the probe, or a certificate mismatch with end-to-end TLS. Check **Backend health** first [9].

### Is Application Gateway v1 still supported?

No. It retired on April 28, 2026, has no SLA, and remaining deployments can lose traffic and will be deleted after notice [13]. Migrate to Standard_v2 or WAF_v2.

### When should I use Front Door instead of Application Gateway?

When your users are in several regions or you want edge caching and global failover. Front Door is global and runs at Microsoft's edge; Application Gateway is regional and runs in your virtual network [14][15].

## Conclusion and next steps

The choice is not about which service is better. It is about how much of the request the service must understand. Load Balancer moves TCP and UDP flows fast and keeps them on healthy instances. Application Gateway reads HTTP, routes by path and host, holds your certificates and filters attacks. Health probes decide what "healthy" means in both, so design them as carefully as the routing.

Do this next:

1. List your workloads by protocol: HTTP(S) or other TCP/UDP.
2. Search your subscriptions for Basic Load Balancers and v1 gateways and migrate any that are left.
3. Add a real `/health` endpoint to every web app and point custom probes at it.
4. Check NSGs: the app port allowed behind Standard Load Balancer, GatewayManager and AzureLoadBalancer allowed on the gateway subnet.
5. Run any new WAF in detection mode first.

Continue with [unit 14 on VPN Gateway and Bastion](https://www.m365.fm/learn/course/azure-administration-professional/azure-vpn-gateway-bastion/), where you connect sites and users and reach VMs without public IPs. Related units: [virtual machine scale sets](https://www.m365.fm/learn/course/azure-administration-professional/azure-vm-scale-sets/) as backend pools, [App Service or AKS](https://www.m365.fm/learn/course/azure-administration-professional/azure-app-service-vs-aks/) for platform options behind a gateway, [availability zones and Site Recovery](https://www.m365.fm/learn/course/azure-administration-professional/azure-availability-zones-site-recovery/) for zone design, and [Azure Monitor and Log Analytics](https://www.m365.fm/learn/course/azure-administration-professional/azure-monitor-log-analytics/) for probe and WAF logs. Glossary entries on m365.fm: [Azure Load Balancer](https://www.m365.fm/entity/azure-load-balancer/), [Azure Application Gateway](https://www.m365.fm/entity/azure-application-gateway/), [Azure Web Application Firewall](https://www.m365.fm/entity/azure-web-application-firewall/), [Azure Front Door](https://www.m365.fm/entity/azure-front-door/), [Azure Traffic Manager](https://www.m365.fm/entity/azure-traffic-manager/) and [network security group](https://www.m365.fm/entity/network-security-group/). The full course is on the [Azure Administration Professional course page](https://www.m365.fm/learn/course/azure-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read from their published source in the MicrosoftDocs GitHub repositories (azure-docs); "last updated" is the page's ms.date.

1. What is Azure Load Balancer? (last updated July 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-overview (S)
2. Azure Load Balancer SKUs (last updated June 27, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/load-balancer/skus (S)
3. Azure Load Balancer health probes (last updated September 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-custom-probe-overview (S)
4. Azure Load Balancer distribution modes (last updated May 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/load-balancer/distribution-mode-concepts (S)
5. Azure Load Balancer frequently asked questions (last updated February 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/load-balancer/load-balancer-faqs (S)
6. What is Azure Application Gateway? (last updated September 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/application-gateway/overview (S)
7. How an application gateway works (last updated August 19, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/application-gateway/how-application-gateway-works (S)
8. Application Gateway infrastructure configuration (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/application-gateway/configuration-infrastructure (S)
9. Application Gateway health probes overview (last updated August 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-probe-overview (S)
10. Scaling Application Gateway v2 and WAF v2 (last updated November 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-autoscaling-zone-redundant (S)
11. Understanding pricing for Azure Application Gateway and Web Application Firewall (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/application-gateway/understanding-pricing (S)
12. What is Azure Web Application Firewall on Azure Application Gateway? (last updated April 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/web-application-firewall/ag/ag-overview (S)
13. Migrate from Application Gateway V1 to V2 (retirement; last updated August 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/application-gateway/v1-retirement (S)
14. What is load balancing and content delivery? (last updated August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/networking/load-balancer-content-delivery/load-balancing-content-delivery-overview (S)
15. What is Azure Front Door? (last updated August 28, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/frontdoor/front-door-overview (S)
16. What is Traffic Manager? (last updated October 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/traffic-manager/traffic-manager-overview (S)
17. Azure Application Gateway features (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/application-gateway/features (S)
18. Application Gateway components (last updated September 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-components (S)
19. Azure subscription and service limits: Application Gateway limits (include last updated June 19, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits#application-gateway-limits (S)
20. Default outbound access in Azure (last updated July 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/virtual-network/ip-services/default-outbound-access (S)
21. Application Gateway TCP/TLS proxy overview (last updated November 26, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/application-gateway/tcp-tls-proxy-overview (S, opened December 8, 2026 in Round B)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft archive blog "What's the difference, aka.ms/azureloadbalancers", Microsoft Learn training unit "When to use Azure Application Gateway", Azure networking design guide "Application delivery", Medium "Difference between Azure Load Balancer and Application Gateway", Site24x7 "Azure Application Gateway vs Front Door vs Load Balancer", TechTarget "Pick a load balancer: Azure Front Door vs Application Gateway", G2 comparison page.

# Editorial notes

- Course: Azure Administration Professional (`azure-administration-professional`), unit 13 "Load Balancer or Application Gateway?" (modules[12], guide slug `azure-load-balancer-vs-application-gateway`). Videos: -4D7pTECfEA "Azure Load Balancer Simply Explained" (15:57; no summary and no German transcript in the repo, so only mentioned by title), GOGjaqmVgLU "Azure Load Balancing 101: Algorithms & Health Checks" (14:00; German transcript read), lqfyU6zcqaY "Azure Application Gateway Explained: The Layer 7 Advantage" (15:20; German transcript read).
- Video statements checked: "101" video presents round robin, least connections and weighted algorithms generically; Azure Load Balancer uses a five-tuple hash [4], flagged in text. "5 seconds by default in the portal" correct, but 15 seconds via templates/CLI [3], added. Application Gateway video: v1 retired (correct [13]), autoscaling 0 to 100 minimum and default maximum 10 (correct [10]), 3 to 5 minutes per new instance and 5-minute drain (correct [10]), anomaly scores and threshold 5 (correct [12]), detection-first advice (correct [12]), default probe 30 s / 30 s (correct [9]), about $0.25/h fixed (matches East US example [11]), Front Door 118 edge locations in 100 metro areas (correct [15]). "Up to 400 sites behind one firewall": limits table says 100 sites and 400 rules [19], corrected in Round A.
- Boundaries: VNets, subnets, peering and DNS are unit 12; VPN Gateway, Bastion and NSG basics for management access are unit 14; zone design is unit 17. Not repeated here.
- Our recommendation, not from a source: the decision table's "typical use" row, both worked examples (illustrative), the common mistakes table, the "do this next" list. Load Balancer pricing: no figure stated because the Azure pricing pages did not render numbers.
- Volatile: SKU retirements, Accelerated tier and Basic_v2 preview status, prices, default outbound access change. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- No source article existed for this course. Draft written from the German transcripts of GOGjaqmVgLU and lqfyU6zcqaY and 18 Microsoft Learn pages opened today via the MicrosoftDocs azure-docs GitHub source (WebFetch used once for the Bastion pricing page in unit 14; Azure pricing pages render prices only with JavaScript).
- Internal links: course page (3x), units 12 (previous), 14 (next), 8, 16, 17, 19 (slugs from `artikel-slugs.txt`, written in parallel); entities azure-load-balancer, azure-application-gateway, azure-web-application-firewall, azure-front-door, azure-traffic-manager, network-security-group, mirko-peters (verified in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,532.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Checked against current Microsoft Learn sources (MicrosoftDocs azure-docs GitHub source): Basic Load Balancer retirement September 30, 2025 [1]; Application Gateway v1 retirement April 28, 2026 [13]; probe defaults 5 s portal / 15 s CLI and 200-only HTTP probes [3]; v2 autoscaling 0 to 100 minimum, 125 maximum, default 10, 3 to 5 minutes, 5-minute drain, Accelerated tier preview [10]; pricing example $0.246/$0.443 fixed and $0.008/$0.0144 per CU, Basic_v2 preview [11]. All confirmed.
- Corrected: the video's "400 sites" claim. The limits table lists 100 sites per gateway and 400 load-balancing rules (40 for WAF with CRS 3.1 or older); new source [19].
- Made precise: default outbound access change applies to new virtual networks created with API versions released after March 31, 2026; existing VNets unchanged; new source [20].
- Open: Load Balancer prices not stated (no figure in sources).
- Word count (`wc -w`, H1 to end of conclusion) after Round A: 4,570. No exam codes, no em dashes, no YouTube links.

### Round B: critic/SEO/expert 2026-12-08

- Search intent answered in the short answer before the first H2; main keyword added to the first H2. Meta title 53, meta description 153 characters; FAQ 7; course page linked 2x (About box, conclusion); prev (unit 12) and next (unit 14) links correct.
- Expert fix: Application Gateway v2 also offers a layer 4 TCP/TLS proxy (terminating, no UDP). The article said it cannot carry non-HTTP traffic; corrected in the decision table, a new short subsection, the mistakes table and the first FAQ; new source [21].
- Worked example 2: "most users" changed to "about half the users" so the symptom matches. Removed repeated video remarks (probe interval and WAF scoring were stated three times).
- No overlap with units 14 to 16 found. Open: SQL Server availability groups can now avoid a load balancer with a multi-subnet setup; not added (no source opened).
- Word count (`wc -w`, H1 to end of conclusion) after Round B: 4,593. No exam codes, no em dashes, no YouTube links.
