# SEO metadata

| Field | Value |
|---|---|
| Meta title | Azure Private Endpoint DNS: Private Link Design at Scale (56 characters) |
| Meta description | Design Azure Private Link at scale: private endpoint DNS with central private DNS zones, DNS Private Resolver, Azure Policy and on-premises forwarding. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/azure-architecture-professional/azure-private-link-private-endpoints/` |
| Main keyword | Azure private endpoint DNS |
| Search intent | Design and troubleshooting: "How do we design DNS for hundreds of private endpoints across subscriptions, regions and on-premises, so that every client resolves the private IP?" Audience: cloud and network architects and platform teams running hub-and-spoke or landing zone networks |
| Secondary keywords | Azure Private Link, private endpoint vs service endpoint, privatelink DNS zone, private DNS zone hub and spoke, Azure DNS Private Resolver, conditional forwarder private endpoint, DeployIfNotExists private DNS zone group, fallback to internet private DNS, Private Link service, private endpoint network policies |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,205 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 8, 2026 with web searches for "Azure private endpoint DNS" and "Azure private endpoint DNS at scale private DNS zones DNS private resolver hub and spoke". Page one is dominated by Microsoft Learn: "Azure Private Endpoint DNS integration", "Private resolver architecture", the Cloud Adoption Framework article "Private Link and DNS integration at scale", the Architecture Center "Azure DNS Private Resolver" and Virtual WAN DNS guides, plus Tech Community posts and a GitHub sample collection of private endpoint topologies.

| Page | Strengths | Gaps |
|---|---|---|
| Learn "Private Endpoint DNS integration" | official scenarios with diagrams | one scenario at a time; no governance, no limits, no cost |
| CAF "Private Link and DNS integration at scale" | the policy-driven pattern with DeployIfNotExists | long, Storage-only walkthrough; no resolver design choice, no troubleshooting |
| Learn "Private resolver architecture" | distributed versus centralized resolver designs | does not connect them to Private Link zones or link limits |
| Tech Community posts | practical war stories | scattered, often outdated (pre-resolver, pre-fallback) |

**Gaps this article fills:** No single page connects the pieces an architect has to decide together: where the `privatelink` zones live, how spokes and on-premises reach them, which resolver pattern to choose, how Azure Policy creates the records, what happens across regions and tenants, how private endpoints interact with NSGs, UDRs and ExpressRoute, and what it costs as of December 2026. Basic private DNS zones and the resolver's inbound and outbound endpoints are explained in the Azure Administration course and only linked here.

---

# Azure Private Endpoint DNS: Designing Private Link at Scale

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** A private endpoint puts a network interface with a private IP into your virtual network and connects it to one PaaS resource over Azure Private Link [1]. It only works when every client resolves the service's normal name to that private IP. At scale, that means one set of `privatelink` private DNS zones in a central connectivity subscription, Azure Policy that creates the records automatically, and Azure DNS Private Resolver so that spokes and on-premises servers reach those zones [4][5]. Get private endpoint DNS wrong and the endpoint is either unused or unreachable.

> **Key takeaways**
> - A private endpoint does not close the public endpoint. You must disable public network access on the resource as a separate step [1].
> - Use Microsoft's recommended zone names, such as `privatelink.blob.core.windows.net`. Automatic DNS configuration only works with them [2].
> - Keep one zone per name for the whole estate, hosted centrally. Duplicate zones per VNet need manual merging and break resolution [3][4].
> - On-premises DNS servers forward the public zone (for example `blob.core.windows.net`), not the `privatelink` zone, to a resolver inbound endpoint in Azure [3][4].
> - Let a `DeployIfNotExists` policy write the DNS records, and turn off "Integrate with private DNS zone" for workload teams [4].
> - Plan limits early: 1,000 virtual network links per private DNS zone and 1,000 private endpoints per virtual network, as of December 2026 [12].

> **About this unit:** This is unit 14 of 20 in **[Azure Architecture Professional](https://www.m365.fm/learn/course/azure-architecture-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit decided [ExpressRoute or VPN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-expressroute-vs-vpn/) for the path from on-premises to Azure. This unit makes PaaS services reachable over that private path. The next unit covers [Front Door or Traffic Manager](https://www.m365.fm/learn/course/azure-architecture-professional/azure-front-door-vs-traffic-manager/) for internet-facing apps.

## Why private endpoints are a DNS project

The video for this unit, "Azure Private Link Explained: Private Endpoints and DNS", starts with the right warning: an Azure subscription "is a billing and management boundary, not a network boundary". Storage, SQL and Key Vault have public endpoints by default. A private endpoint changes the network path. DNS decides whether clients use it.

Here is the resolution chain for a storage account `contosodata` with a blob private endpoint [2][3]:

1. The client asks for `contosodata.blob.core.windows.net`, the same name it always used.
2. Public DNS answers with a CNAME to `contosodata.privatelink.blob.core.windows.net`.
3. If the query reaches Azure DNS (168.63.129.16) from a virtual network linked to the private zone `privatelink.blob.core.windows.net`, the zone returns the A record with the private IP.
4. If it does not, the client gets the public IP and connects over the public path, or fails if public access is disabled.

The application does not change. That is the strength of the design and also why failures are silent: a wrong DNS path does not throw an error, it just sends traffic somewhere else. The video explains this chain well with its reception desk picture.

### Private endpoint, service endpoint, Private Link service

| | Private endpoint | Service endpoint | Private Link service |
|---|---|---|---|
| What it is | A NIC with a private IP from your subnet, mapped to one resource [1] | A VNet feature that lets the service accept traffic from your subnet | Your own app behind a Standard Load Balancer, published for others to consume through their private endpoints [10] |
| Address the client uses | Private IP in your address space | "A Service Endpoint remains a publicly routable IP address" [11] | Private IP of the consumer's private endpoint |
| Reachable from on-premises | Yes, over VPN or ExpressRoute [1] | No private path | Yes, through the consumer's network |
| Scope | One resource instance; separate endpoints per subresource [1] | Whole service type from the subnet | Your service only |
| Cost | Hourly plus data processed [13] | No charge | Consumer pays for endpoints |

The video makes a good security point that architects often miss: a private endpoint maps to one resource instance, not to the whole service. A compromised VM in the VNet cannot use that endpoint to reach other storage accounts [1]. That is a real data exfiltration control, and service endpoints do not give it to you.

One correction to the video: it suggests one storage endpoint can serve blob, file, table and queue "depending on your needs". Microsoft says separate subresources need separate private endpoints, for example one for blob and one for file [1]. Each subresource also has its own zone, so a storage account with four subresources needs four endpoints and records in four zones [2].

## Decision 1: where the privatelink zones live

The basic mechanics of private DNS zones, virtual network links and autoregistration are covered in the Azure Administration course unit on [virtual networks and DNS](https://www.m365.fm/learn/course/azure-administration-professional/azure-virtual-network-vnet/). At architect level, the question is ownership.

| Option | How it works | Verdict |
|---|---|---|
| Zones per workload | Each team lets the portal create `privatelink.*` zones in its own resource group | Breaks at the second team. Two zones with the same name need "manual operations to merge the DNS records" [3] |
| Zones per region | One set of zones per regional hub | Needed only when the same resource has endpoints in several regions; records must be maintained by hand [4] |
| Central zones | One set of zones in the connectivity subscription, managed by the platform team | Microsoft's recommended pattern for hub-and-spoke [4] |

The Cloud Adoption Framework states it directly: private DNS zones "are typically hosted centrally in the same Azure subscription where the hub virtual network deploys", and usually only networking and identity administrators can change records [4]. Workload teams have no rights there, which is exactly why you need automation (decision 3).

Three zone rules from Microsoft's DNS page prevent hard-to-debug failures [2]:

1. **Use the recommended names** from Microsoft's zone table. "Private endpoint private DNS zone configurations will only automatically generate if you use the recommended naming scheme."
2. **Never override a zone that resolves public endpoints.** Do not create a private zone called `blob.core.windows.net`; create `privatelink.blob.core.windows.net`.
3. **Do not mix services in one zone.** Associating one zone with private endpoints of two different services can delete the first A record.

Some services need several zones. Azure Monitor Private Link Scope uses `privatelink.monitor.azure.com`, `privatelink.oms.opinsights.azure.com`, `privatelink.ods.opinsights.azure.com`, `privatelink.agentsvc.azure-automation.net` and a blob zone [2]. A DNS zone group on a private endpoint can hold up to five zones, and a private endpoint can have one zone group [12]. Create the full zone list for all services you allow before the first workload arrives.

## Decision 2: private endpoint DNS for spokes and on-premises

A private DNS zone answers only queries that arrive at Azure DNS from a virtual network linked to it [3]. You have three ways to make that true for every client.

### Option A: link every zone to every VNet

Link each `privatelink` zone to the hub and to every spoke. Clients use Azure-provided DNS. Simple, no extra service. Microsoft documents it for peered networks: "link the same private DNS zones to all spokes and hub virtual networks that contain clients" [3].

The catch is scale. A private DNS zone supports 1,000 virtual network links [12]. With 60 zones and 400 spokes you create 24,000 links, and each new spoke needs 60 more. It also does nothing for on-premises clients.

### Option B: DNS Private Resolver in the hub with ruleset links (distributed)

The private zones are linked to the hub only. A resolver in the hub has an inbound endpoint. A forwarding ruleset, linked to the spokes, forwards the private zone suffixes to that inbound endpoint. Spokes keep Azure-provided DNS [6].

Microsoft's warning for this design: do not link a ruleset that forwards to the inbound endpoint to the hub VNet where that inbound endpoint lives. It "can cause DNS resolution loops" [6][7]. A ruleset can be linked to up to 500 virtual networks in the same region [7].

### Option C: DNS Private Resolver as custom DNS (centralized)

Spokes set their DNS servers to the IP of the resolver's inbound endpoint. All their queries go to the hub, which is linked to all zones and resolves them through Azure DNS [6]. Optional outbound endpoints with a ruleset linked to the hub send corporate domains, such as `corp.contoso.com`, to on-premises or Azure-hosted domain controllers [5][6].

| | Option A: links everywhere | Option B: ruleset links | Option C: custom DNS to inbound endpoint |
|---|---|---|---|
| Spoke DNS setting | Azure-provided | Azure-provided | Inbound endpoint IP |
| Zone links | Every spoke | Hub only | Hub only |
| Scales past 1,000 VNets | No | Ruleset: 500 links per region [7] | Yes, no per-spoke link |
| Single point of control | No | Ruleset | Resolver |
| Main risk | Link limit and drift | Resolution loops [6] | Resolver capacity: 10,000 queries per second per endpoint [12] |

For most landing zones Option C is the simplest to operate, and it matches the Cloud Adoption Framework diagram, in which "all Azure virtual networks use the DNS private resolver that's hosted in the hub" [4]. If you use Azure Firewall with FQDN-based network rules, the spokes point to the Firewall DNS proxy instead, and the proxy forwards to the resolver [4]. Virtual WAN hubs have their own DNS considerations; see [unit 12 on Virtual WAN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-virtual-wan/).

### On-premises: forward the public zone name

For on-premises clients, configure conditional forwarders on your DNS servers to the resolver's inbound endpoint. The detail that trips most teams: "The conditional forwarding must be made to the recommended public DNS zone forwarder. For example: `database.windows.net` instead of **privatelink**.database.windows.net" [3]. The public CNAME step has to happen inside Azure; forward only the `privatelink` name and the first lookup goes to public DNS.

Resolution between Azure and on-premises "requires Azure ExpressRoute or a VPN" [5]. The video names this as the most common surprise: offices connected over VPN or ExpressRoute do not resolve private endpoints automatically. Plan the forwarders in the same change as the first endpoint.

### Resolver design details

- Each endpoint needs its own dedicated subnet, delegated to `Microsoft.Network/dnsResolvers`, between /28 and /24 [5].
- A resolver is deployed into one virtual network and works only in that region. Deploy one per regional hub [5].
- A wildcard rule (`.`) that sends everything on-premises must still resolve public names, because "some Azure services have dependencies on public name resolution" [7]. Microsoft also warns against deploying the resolver with wildcard rules to a specific DNS server in a VNet that has an ExpressRoute gateway, because it can cause management connectivity problems [14].
- The resolver does not support VNet encryption or Azure Lighthouse. The FastPath page allows Azure DNS Private Resolver in the hub but not in spokes, while the resolver overview still lists FastPath as unsupported [15][5].

## Decision 3: let policy write the DNS records

Central zones plus decentralized workload teams create a permission gap. The team that creates a private endpoint cannot write the record into the central zone. The Cloud Adoption Framework closes the gap with Azure Policy [4]:

1. **Deny public endpoints.** A `Deny` policy per service blocks resources with public network access. For storage, deny `Microsoft.Storage/storageAccounts` when `networkAcls.defaultAction` is not `Deny` [4].
2. **Deny `privatelink` zones outside the connectivity subscription,** so teams cannot create shadow zones [4].
3. **`DeployIfNotExists` for DNS zone groups.** The policy matches the endpoint's `groupId` (for example `blob`) and target resource type, then deploys a DNS zone group that points to the central zone. Records are created and deleted with the endpoint's lifecycle [4].
4. **Permissions for the policy.** Assign Private DNS Zone Contributor to the policy assignment's managed identity on the resource group that holds the zones [4].

For workload teams, the process then looks like this: create the resource with public access disabled, create a private endpoint, set **Integrate with private DNS zone** to **No**, and wait a few minutes for the policy to add the record [4]. If you deploy with Bicep or Terraform, Microsoft's guidance is clear: with this policy approach, "you shouldn't integrate DNS in your code" [4]. Mixing both leads to records that fight each other. The course unit on [governance automation](https://www.m365.fm/learn/course/azure-architecture-professional/azure-governance-automation/) shows how to deploy such policies as code at the management group level.

## Multi-region and multi-tenant designs

### Same resource, several regions

A private endpoint must be in the same region and subscription as its virtual network; the target resource can be in another region [1]. So you have two choices [4]:

- **One endpoint, routed globally.** Clients in other regions reach the endpoint in region A over peering or the WAN. Simple DNS, cross-region latency.
- **One endpoint per region.** Needed for services with built-in disaster recovery, such as geo-redundant storage or SQL failover groups. Each region then needs its own zones and records, because one zone cannot return different IPs per region, and "there's currently no automated lifecycle management" for those regional record sets [4].

The video says an endpoint for a storage account in another region "does not work". That is too strong. The endpoint must sit in its VNet's region; the storage account can be elsewhere [1]. The video corrects itself in the next sentence, but the first statement is the one people remember.

### Partners, other tenants and NXDOMAIN

Once your VNet is linked to `privatelink.blob.core.windows.net`, every blob lookup goes through that zone. If a partner's storage account also has a private endpoint, but in their tenant, the CNAME points into your zone, your zone has no record, and the query fails with NXDOMAIN [2]. Teams used to build DNS forwarder VMs to work around this, which Microsoft calls operationally complex and costly [8]. Now you can set the resolution policy **NxDomainRedirect** ("fallback to internet") on the virtual network link, and Azure DNS falls back to public recursion when the private zone has no answer [8]. Enable it on the links of the zones where you consume third-party services.

## Decision 4: network controls on the endpoint

Private endpoints live in subnets, but they do not behave like VMs:

- **NSGs and UDRs are off by default.** Network policies for private endpoints are disabled by default on a subnet; you must enable them for NSGs, UDRs or both [9]. The video says NSG rules apply to the endpoint NIC like everything else in the subnet. That is only true after you enable network policies.
- **The /32 route.** Each private endpoint adds a /32 route. A 0.0.0.0/0 UDR does not override it. To force endpoint traffic through a firewall, the UDR prefix must be "equal to or smaller than the virtual network address space" [9].
- **SNAT through appliances.** Microsoft recommends SNAT on network virtual appliances for traffic to private endpoints, so return traffic is honored [1].
- **Visibility gaps.** Effective routes and security rules are not shown for the endpoint NIC, and NSG flow logs do not cover inbound traffic to private endpoints [1].
- **Gateway sizing.** Private endpoints count toward the supported resources behind an ExpressRoute gateway, and gateway maintenance can cause intermittent connectivity to private endpoint resources [14]. FastPath to private endpoints is available only on ExpressRoute Direct, in limited GA, as of December 2026 [15]; see [unit 13](https://www.m365.fm/learn/course/azure-architecture-professional/azure-expressroute-vs-vpn/).

Finally, the step the video calls the biggest pitfall: a private endpoint "doesn't necessarily restrict public network access" [1]. Disable public network access on the resource, and enforce it with the deny policy from decision 3.

## Publishing your own service with Private Link service

The video spends a chapter on Private Link service, and for platform teams it matters. You put your application behind a Standard Load Balancer, create a Private Link service, and consumers create private endpoints to its alias in their own VNets [10]. No peering, no overlapping address problem, no public exposure. You control **visibility** (who can see the alias) and **auto-approval** (which subscriptions connect without manual approval) [10].

Plan for these limits as of December 2026: 8 Private Link services per Standard Load Balancer, 1,000 private endpoints per Private Link service and 100 subscriptions each in the visibility and auto-approval lists [12]. Basic Load Balancer is not supported [10]. A Direct Connect variant that connects to any privately routable IP without a load balancer is in public preview [10].

## What it costs (as of December 2026)

Retail prices from the Azure Retail Prices API, queried December 8, 2026, in USD [13]:

| Item | Retail price |
|---|---|
| Private endpoint | USD 0.01 per hour (about 7.30 per month) |
| Data processed through private endpoints, inbound and outbound | USD 0.01 per GB each, lower above 1 PB and 5 PB |
| Private DNS zone | USD 0.50 per zone per month for the first 25, then USD 0.10 |
| Private DNS queries | USD 0.40 per million |
| DNS Private Resolver inbound endpoint | USD 180 per endpoint per month |
| DNS Private Resolver outbound endpoint | USD 180 per endpoint per month |
| DNS forwarding ruleset | USD 2.50 per ruleset per month |

The video says Private Link can be "two to three times" more expensive than a public endpoint with firewall rules. Treat that as a rough statement; the real cost depends on endpoint count and data volume. A worked number: 300 endpoints cost about USD 2,190 per month before data. Moving 20 TB per month through them adds about USD 200 per direction. Two regional resolvers, each with one inbound and one outbound endpoint, add USD 720 per month. Endpoint sprawl, not data, is usually the bigger line. Review unused endpoints with the methods from the [FinOps unit](https://www.m365.fm/learn/course/azure-architecture-professional/finops-azure-cost-management/).

## Worked example: 200 spokes, two regions, Active Directory on-premises

**Situation.** An insurer runs a landing zone with 200 spoke VNets in West Europe and North Europe, hub-and-spoke with Azure Firewall, ExpressRoute to two data centers and Active Directory DNS on-premises. Workload teams deploy Storage, SQL, Key Vault, Cosmos DB and Azure Monitor. Policy says no PaaS service may be reachable from the internet.

**Design.**

1. **Zones.** The platform team creates the recommended `privatelink` zones for all approved services in the connectivity subscription: blob, file, queue, table and dfs for storage, `privatelink.database.windows.net`, `privatelink.vaultcore.azure.net`, `privatelink.documents.azure.com` and the five Azure Monitor zones [2]. Each zone is linked to both hub VNets only.
2. **Resolvers.** One DNS Private Resolver per regional hub with inbound and outbound endpoints in dedicated /28 subnets [5]. The outbound ruleset forwards `corp.contoso.com` to the domain controllers and is linked to the hub [6].
3. **Spokes.** All spokes use the Azure Firewall DNS proxy as their DNS server, and the firewall forwards to the regional inbound endpoint. FQDN network rules keep working [4].
4. **On-premises.** AD DNS gets conditional forwarders for `blob.core.windows.net`, `database.windows.net`, `vaultcore.azure.net` and the other public zone names, pointing to both inbound endpoints [3].
5. **Policy.** Deny public access per service, deny `privatelink` zones outside connectivity, `DeployIfNotExists` for DNS zone groups with the Private DNS Zone Contributor role on the zone resource group [4].
6. **Network policies.** Enabled for NSGs and route tables on all endpoint subnets, with a UDR for the spoke address space through the firewall and SNAT on the firewall [1][9].
7. **Exceptions.** A partner's storage account sits behind their own private endpoint, so the blob zone links get NxDomainRedirect [8].

**Result.** A new spoke needs no zone links, only the DNS setting. The team counts endpoints per hub to stay below 4,000 across peered networks and checks ExpressRoute gateway sizing as endpoint numbers grow [12][14].

## Troubleshooting private endpoint DNS: "the app on-premises cannot connect"

A typical ticket after the first go-live. Work through it in order:

1. **What does the client resolve?** Run `nslookup contosodata.blob.core.windows.net` on-premises. A public IP means on-premises DNS never reached Azure.
2. **Which forwarder exists?** If the conditional forwarder is for `privatelink.blob.core.windows.net`, change it to `blob.core.windows.net` [3].
3. **Can the DNS server reach the inbound endpoint?** Check routes and firewall rules for UDP and TCP port 53 over the VPN or ExpressRoute path [5].
4. **Does the zone have the record?** If the policy did not run, check the activity log for the `DeployIfNotExists` deployment and the managed identity's role [4].
5. **Is the endpoint approved?** Only endpoints in the Approved state carry traffic; manual requests stay Pending until the resource owner approves [1].
6. **Is traffic blocked after resolution?** Check NSGs on the endpoint subnet (only if network policies are enabled), the firewall path and SNAT [1][9].

## Common mistakes

| Mistake | Consequence | Fix |
|---|---|---|
| Public access left on after creating the endpoint | Resource still exposed to the internet | Disable public network access, enforce with Deny policy [1][4] |
| Portal-created zones in workload resource groups | Duplicate zones, split records | Central zones plus policy, integration set to No [3][4] |
| Conditional forwarder on the `privatelink` name | On-premises resolves the public IP | Forward the public zone name [3] |
| One storage endpoint for all subresources | File or queue traffic goes public | One endpoint per subresource [1] |
| Ruleset with inbound-endpoint rule linked to the hub | DNS resolution loop | Link such rulesets only to spokes [6][7] |
| Expecting a 0.0.0.0/0 UDR to steer endpoint traffic | Traffic bypasses the firewall | UDR with the VNet prefix or a longer one; enable network policies [9] |
| Linking every zone to every spoke | Link limit at 1,000, drift | Resolver-based design [6][12] |
| DNS in both IaC and policy | Records overwritten or removed | Choose one owner [4] |

## Limits to know (as of December 2026)

From Microsoft's networking and DNS limits [12]:

- 1,000 private endpoints per virtual network, 4,000 across peered virtual networks, 64,000 per subscription.
- 64 private endpoints per key vault.
- 1,000 private DNS zones per subscription, 25,000 record sets per zone, 1,000 virtual network links per zone.
- 15 DNS private resolvers per subscription, 5 inbound and 5 outbound endpoints per resolver, 1,000 rules per ruleset, 500 virtual network links per ruleset, 10,000 queries per second per endpoint.

## FAQ

### Why does my private endpoint still resolve to a public IP?

The query did not reach Azure DNS from a virtual network linked to the matching `privatelink` zone, or the zone has no A record. Check the VNet's DNS setting, the zone link and the record, and for on-premises clients the conditional forwarder [3].

### Should on-premises DNS forward privatelink.blob.core.windows.net or blob.core.windows.net?

Forward the public zone name, `blob.core.windows.net`, to the DNS Private Resolver inbound endpoint. Microsoft states this explicitly [3].

### Does a private endpoint disable public access?

No. A private endpoint "doesn't necessarily restrict public network access" [1]. Disable public network access on the resource.

### What is the difference between a private endpoint and a service endpoint?

A private endpoint gives the resource a private IP in your VNet and works from on-premises. With a service endpoint the service "remains a publicly routable IP address" and only accepts traffic from your subnet [11].

### Do I need Azure DNS Private Resolver for private endpoints?

Not inside Azure, if every client VNet is linked to the zones. You need it, or a DNS forwarder VM, for on-premises clients, and it is the scalable choice for many spokes [3][5][6].

### Can a private endpoint be in a different region than the resource?

Yes. The endpoint must be in the same region as its virtual network; the target resource can be in another region [1].

### Do NSGs apply to private endpoints?

Only after you enable network policies for private endpoints on the subnet; they are disabled by default [9].

## Conclusion and next steps

Private Link is easy to switch on and hard to run at scale. The network part is one NIC per resource. The design work is DNS ownership, resolver placement, policy automation and the few rules that cause most outages: forward the public zone name, never duplicate zones, disable public access and remember that NSGs and UDRs need network policies.

Next steps:

1. List the PaaS services you allow and create their recommended `privatelink` zones centrally.
2. Choose a resolver pattern per region and set spoke DNS accordingly.
3. Deploy deny and `DeployIfNotExists` policies at the landing zone management group.
4. Add conditional forwarders on-premises for the public zone names.
5. Track endpoint counts, zone links and cost monthly.

Continue with [unit 15 on Front Door or Traffic Manager](https://www.m365.fm/learn/course/azure-architecture-professional/azure-front-door-vs-traffic-manager/), which moves from private access to global routing for internet-facing apps. For the foundations, see [unit 2 on landing zone design](https://www.m365.fm/learn/course/azure-architecture-professional/azure-landing-zone-design/) and [unit 13 on ExpressRoute or VPN](https://www.m365.fm/learn/course/azure-architecture-professional/azure-expressroute-vs-vpn/). Glossary entries on m365.fm: [Azure Private Link](https://www.m365.fm/entity/azure-private-link/), [Azure private endpoint](https://www.m365.fm/entity/azure-private-endpoint/), [Azure private DNS zone](https://www.m365.fm/entity/azure-private-dns-zone/), [virtual network service endpoints](https://www.m365.fm/entity/virtual-network-service-endpoints/), [Azure Firewall](https://www.m365.fm/entity/azure-firewall/) and [Zero Trust](https://www.m365.fm/entity/zero-trust/). The full course is on the [Azure Architecture Professional course page](https://www.m365.fm/learn/course/azure-architecture-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Azure, Copilot, security and compliance.

# Sources

All sources opened and checked on December 8, 2026. (S) = opened in this session. Microsoft Learn pages were read through their published source files in the MicrosoftDocs repositories on GitHub where learn.microsoft.com could not be fetched directly. "Last updated" dates as shown in the page metadata.

1. What is a private endpoint? (last updated August 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview (S)
2. Azure Private Endpoint private DNS zone values (last updated August 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns (S)
3. Azure Private Endpoint DNS integration scenarios (last updated June 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns-integration (S)
4. Private Link and DNS integration at scale, Cloud Adoption Framework (last updated January 10, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ready/azure-best-practices/private-link-and-dns-integration-at-scale (S)
5. What is Azure DNS Private Resolver? (last updated June 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/dns/dns-private-resolver-overview (S)
6. Private resolver architecture (last updated January 10, 2024). Microsoft Learn. https://learn.microsoft.com/en-us/azure/dns/private-resolver-architecture (S)
7. Azure DNS Private Resolver endpoints and rulesets (last updated March 21, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/dns/private-resolver-endpoints-rulesets (S)
8. Fallback to internet for Azure Private DNS zones (last updated February 4, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/dns/private-dns-fallback (S)
9. Manage network policies for private endpoints (last updated March 25, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/azure/private-link/disable-private-endpoint-network-policy (S)
10. What is Azure Private Link service? (last updated August 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/private-link/private-link-service-overview (S)
11. Azure Private Link frequently asked questions (last updated March 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/private-link/private-link-faq (S)
12. Azure subscription and service limits, quotas and constraints: Private Link, private DNS zones and DNS Private Resolver (last updated August 4, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits (S)
13. Azure Retail Prices API, queries for Virtual Network Private Link and Azure DNS (Global and Zone 1 meters), December 8, 2026. Microsoft. https://prices.azure.com/api/retail/prices (S)
14. About ExpressRoute virtual network gateways (last updated September 5, 2026; private endpoints and gateway limits, resolver warning). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/expressroute-about-virtual-network-gateways (S)
15. Azure ExpressRoute FastPath: features, availability and limitations (last updated June 15, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/azure/expressroute/about-fastpath (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Learn Architecture Center "Azure DNS Private Resolver" and "Private Link and DNS in Virtual WAN", Tech Community "Azure DNS Private Resolver topologies", GitHub "private-endpoints-topologies" sample collection.

# Editorial notes

- Course: Azure Architecture Professional (`azure-architecture-professional`), unit 14 "Private Link and private endpoints". Video: bd8-XEviTmc "Azure Private Link Explained: Private Endpoints and DNS" (English summary and chapters read; German transcript read in full).
- Video statements flagged in the text: one storage endpoint for all subresources (wrong; one endpoint per subresource [1]); cross-region endpoint "does not work" (too strong; endpoint in VNet region, resource anywhere [1]); NSG rules apply to the endpoint NIC (only with network policies enabled [9]); "two to three times" more expensive (not verifiable; replaced with list prices [13]). Correct and reused: public endpoint stays open, CNAME chain, on-premises needs forwarders or resolver, per-instance mapping as exfiltration control, Private Link service needs Standard Load Balancer, alias and approval.
- Boundaries: private DNS zone basics, autoregistration and resolver endpoint basics are in the Azure Administration Professional unit on virtual networks and DNS and only linked. ExpressRoute details are in unit 13; Virtual WAN DNS specifics in unit 12.
- Prices: Azure Retail Prices API via WebFetch. Private Link meters from location "Global"; Azure DNS meters from "Zone 1". The API lists resolver endpoints and rulesets with unit "1"; shown as monthly charges, which matches Microsoft's pricing model. Recheck on the Azure DNS pricing page.
- Our recommendation, not from a source: preference for Option C, the worked example (illustrative), the cost example, the troubleshooting order.
- Volatile: prices, limits, Private Link Service Direct Connect preview, FastPath support for private endpoints. Recheck quarterly.

## Review log

### Round 1: draft 2026-12-08

- Draft written from the video summary and German transcript of bd8-XEviTmc and 15 sources opened today (14 Microsoft Learn pages, mostly through their MicrosoftDocs GitHub source files, plus the Azure Retail Prices API). No pre-written source article existed for this course.
- Internal links: course page (3x), units 13 (previous), 15 (next), 2, 3, 5, 12 of this course (slugs from `artikel-slugs.txt`, written in parallel); Azure Administration Professional unit on virtual networks and DNS (exists in repo); entities azure-private-link, azure-private-endpoint, azure-private-dns-zone, virtual-network-service-endpoints, azure-firewall, zero-trust, mirko-peters (verified in `data/entities.json`).
- Word count (`wc -w`, H1 to end of conclusion): 4,174.
- No exam codes, no certification names, no em dashes, no YouTube links.

### Round A: fact check 2026-12-08

- Checked against current sources: all limits in the limits section (private endpoints, DNS zones, resolver, Private Link service) [12]; resolver subnet /28 to /24, VNet encryption and Lighthouse restrictions [5]; endpoint region rule [1]; Private Link Service Direct Connect still in public preview [10]; Azure DNS prices re-queried (private zone 0.50/0.10, queries 0.40 per million, resolver endpoints 180, ruleset 2.50) [13].
- Resolver price unit: the API lists unit "1"; the Azure DNS pricing page confirms the endpoint and ruleset charges are per month, prorated to hours (amounts not rendered there). Table wording "per endpoint per month" kept.
- Corrected: FastPath bullet. The resolver overview says FastPath is not supported, but the FastPath page (June 2026) allows a resolver in the hub, not in spokes; bullet now states both [5][15].
- Open: Private Link meters (0.01 per hour, 0.01 per GB) could not be re-queried today (API filter returned no rows); values kept from Round 1.
- Word count (`wc -w`, H1 to end of conclusion): 4,192.

### Round B: critic/SEO/expert 2026-12-08

- Main keyword "private endpoint DNS" added to the short answer and two H2s (Decision 2, troubleshooting); FAQ 7 questions; course page 2x; previous (unit 13) and next (unit 15) links correct.
- Meta title and description counts corrected (56 and 151 characters).
- Expert: "a resolver serves one virtual network" was misleading; now "deployed into one virtual network and works only in that region" [5]. UDR override rule rechecked against the network policy page [9].
- FastPath and DNS Private Resolver sentence now worded identically to unit 13 [15][5].
- No em dashes, no exam codes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4,205.
