---
title: "Azure Private Link Explained: How Private Endpoints Work"
summary: "Azure Private Link gives a PaaS resource such as Azure Storage a private IP in your VNet through a private endpoint, so traffic stays on the Microsoft backbone."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-private-link, azure-private-endpoint, azure-virtual-network, azure-storage-account, azure-private-dns-zone, virtual-network-service-endpoints]
video: bd8-XEviTmc
video_title: "Azure Private Link Explained: Stop Using Public Endpoints"
video_date: 2026-10-28
keypoints:
  - "Azure Private Link lets you reach Azure PaaS services and your own services through a private endpoint in your virtual network."
  - "A private endpoint is a read-only network interface with a private IP from your subnet, and that IP stays the same for the endpoint's lifetime."
  - "Creating a private endpoint doesn't block the public endpoint. You must set public network access to Disabled or deny it in the service firewall."
  - "Each private endpoint maps to one resource instance, not the whole service, which Microsoft describes as protection against data leakage."
  - "Azure Storage needs a separate private endpoint per subresource, such as blob, file, queue, table, dfs or web."
  - "Private Link service lets you publish your own app behind a Standard Load Balancer to consumers in other virtual networks and tenants."
faq:
  - q: "Can a private endpoint be in a different region than the storage account?"
    a: "Yes. Microsoft states that the private endpoint must be in the same region and subscription as its virtual network, but the target resource can be in another region. A VNet in West Europe can reach a storage account in East US through an endpoint deployed in West Europe."
  - q: "Do I need to change connection strings after adding a private endpoint?"
    a: "No. Microsoft says connection URLs for existing applications don't change, because DNS redirects the public name to the privatelink zone. For Azure Storage, Microsoft explicitly warns against connecting with the privatelink subdomain URL. Keep the normal account name."
  - q: "Do network security groups apply to private endpoints?"
    a: "Yes, once network policies are enabled for private endpoints. Private endpoints then support NSGs, user-defined routes and application security groups. Some limits apply: the portal doesn't show effective rules for the endpoint NIC, and NSG flow logs don't cover inbound traffic to a private endpoint."
  - q: "Can on-premises clients use a private endpoint?"
    a: "Yes, over ExpressRoute private peering, a VPN tunnel or peered virtual networks. They also need DNS that resolves the service name to the private IP, for example through a DNS forwarder or Azure DNS Private Resolver. Without that, on-premises clients still resolve the public address."
  - q: "Is Azure Private Link free?"
    a: "No. Private Link is a billed Azure service with its own pricing page, linked from the Private Link overview on Microsoft Learn. Check the current rates there before you put a private endpoint in front of every resource, especially in test environments."
---

Azure Private Link is the Azure service that lets you reach PaaS services such as Azure Storage and Azure SQL Database through a private endpoint in your own virtual network. The endpoint gets a private IP from your subnet. Traffic between your network and the service travels over the Microsoft backbone, so you can switch off the public endpoint.

The catch: a private endpoint doesn't necessarily restrict public network access to the service. Private Link changes the network path, but you still have to close the public door.

## Azure Private Link vs private endpoint: what's the difference?

Private Link is the umbrella service, and a private endpoint is the network interface you create in your virtual network to use it. Microsoft defines Private Link as access to Azure PaaS services and Azure hosted customer or partner services "over a private endpoint in your virtual network". It has two parts:

- **Private endpoint:** the consumer side. You create it in your virtual network to reach a specific resource.
- **Private Link service:** the provider side. You put your own application behind it so others can create private endpoints to it.

## How does a private endpoint work?

A private endpoint is a network interface that uses a private IP address from your virtual network and connects to one Private Link resource. Azure creates this read-only network interface automatically, and its private IP doesn't change for the lifetime of the endpoint.

When you create one, you choose:

1. The **subnet** where the private IP comes from.
2. The **Private Link resource**, by resource ID or alias.
3. The **target subresource**, for example `blob` on a storage account.
4. The **approval method**: automatic if you have the Azure RBAC permissions on the resource, manual if you don't.

Only endpoints in the **Approved** state can send traffic. The other states are Pending, Rejected and Disconnected.

Two placement rules matter. The endpoint must sit in the same region and subscription as its virtual network. The target resource can live in another region.

Each endpoint maps to one resource instance, not to the whole service. A compromised VM can use your endpoint to reach your storage account, but not other storage accounts behind the same service. Microsoft calls this protection against data leakage.

## How does DNS work with Azure Private Link?

DNS decides whether Azure Private Link works, because your application still uses the public name. Azure adds a CNAME on the public DNS record that redirects `mystorageaccount.blob.core.windows.net` to `mystorageaccount.privatelink.blob.core.windows.net`. A [private DNS zone](https://www.m365.fm/entity/azure-private-dns-zone/) linked to your VNet answers that name with the endpoint's private IP.

That is why connection URLs for existing applications don't change. Clients that can't see the private zone still get the public IP.

Three DNS rules from Microsoft Learn are worth memorizing:

- Use the recommended zone names, such as `privatelink.blob.core.windows.net`. Automatic DNS configuration only works with them.
- Create one zone per service type. Don't put records for different services into the same zone.
- Once a resource type uses a private zone in your network, a resource of that type that has private endpoint connections elsewhere, but no record in your zone, resolves to NXDOMAIN.

DNS and access control are separate. If public network access is disabled, the service rejects public connections no matter how DNS resolves.

## Azure Private Link vs service endpoints, VPN and ExpressRoute

Private Link gives one resource a private IP. The other options either protect the public endpoint or connect whole networks.

| Option | What it does | Service keeps a public endpoint? | Works from on-premises? |
|---|---|---|---|
| Private endpoint (Private Link) | Private IP for one resource in your VNet | Yes, until you disable public access | Yes, via ExpressRoute private peering, VPN or peering |
| [Service endpoints](https://www.m365.fm/entity/virtual-network-service-endpoints/) | Lets a subnet reach a service over the backbone; a firewall rule allows that subnet | Yes, DNS still resolves to public IPs | No |
| VPN gateway | Encrypted tunnel between networks over the internet | Not affected | Yes, connects the network |
| ExpressRoute | Private circuit from your data center to Microsoft | Not affected | Yes, connects the network |

Microsoft recommends Private Link and private endpoints for secure, private access to services on the Azure platform. VPN and ExpressRoute don't replace Private Link. They carry your traffic into Azure, and Private Link gives the service a private address at the end of that path.

My rule of thumb: VPN or ExpressRoute answers "How does my network reach Azure?" Private Link answers "How does my client reach this one resource without its public endpoint?"

## How do you lock down a storage account with Azure Private Link?

Create the private endpoint, check DNS, then disable public network access. Microsoft is explicit: "Creating a private link does not automatically block connections on the public endpoint."

A working order for Azure Storage:

1. Create one private endpoint per subresource you use. Blob, file, queue, table, dfs and web each need their own endpoint. If you use Data Lake Storage, create both `dfs` and `blob`, because some operations get redirected between them.
2. Let Azure create the private DNS zones, or link existing zones to every VNet whose clients must resolve the account name.
3. From a VM in the VNet, run `nslookup` on the normal account name and confirm it returns a private IP.
4. Set public network access to **Disabled**, or deny it in the storage firewall. Traffic from the VNet with the private endpoint is still allowed.
5. Keep the same connection strings. Don't switch to the `privatelink` URL.

Private endpoints aren't available for general-purpose v1 storage accounts. For read access to the secondary region of a geo-redundant account, you need a separate endpoint for the secondary instance. The same pattern applies to SQL, which I cover in [what Azure SQL Database is](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-sql-database-beginners-guide/).

## What is Azure Private Link service?

Private Link service is how you offer your own application privately. You place the app behind an Azure Standard Load Balancer, enable Private Link service, and consumers create private endpoints in their own virtual networks, even in other Microsoft Entra tenants.

Your service gets an alias in the format *prefix*.*GUID*.*region*.azure.privatelinkservice. You choose who can see it: RBAC only, a list of subscriptions, or anyone with the alias. New connections arrive as Pending unless the subscription is on your auto-approval list.

Limits to plan for: Basic Load Balancer isn't supported, the backend pool must be configured by NIC, only IPv4 with TCP and UDP is supported, and idle connections time out after about 300 seconds, so use TCP keepalives below that.

## When do you need Azure Private Link?

My recommendation: use it for production resources that hold sensitive data and are only used by your own workloads. Skip it for anything that must be public, like a website, and think twice for short-lived test environments, because each endpoint adds cost, DNS work and one more thing to troubleshoot.

Before you roll it out, check NSGs. Private endpoints support NSGs, user-defined routes and application security groups once network policies are enabled. Then test name resolution from every client location. For a service-specific example, see [securing the AVD control plane with Private Link](https://www.m365.fm/community/u/mirko-p/blog/securing-the-azure-virtual-desktop-control-plane-with-private-link/).

## Sources

- https://learn.microsoft.com/en-us/azure/private-link/private-link-overview
- https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-overview
- https://learn.microsoft.com/en-us/azure/private-link/private-endpoint-dns
- https://learn.microsoft.com/en-us/azure/private-link/private-link-service-overview
- https://learn.microsoft.com/en-us/azure/storage/common/storage-private-endpoints
- https://learn.microsoft.com/en-us/azure/virtual-network/virtual-network-service-endpoints-overview
