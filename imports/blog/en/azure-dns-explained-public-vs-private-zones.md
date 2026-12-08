---
title: "Azure DNS Explained: Public vs Private Zones and When to Use Each"
summary: "Azure DNS hosts your DNS zones in Azure. Use a public zone for names the internet must resolve and a private zone for names used only inside linked VNets."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-dns, azure-private-dns-zone, azure-dns-alias-record, domain-name-system, azure-virtual-network]
video: gJ_-pvkt4jg
video_title: "Azure DNS   Simply Explained"
video_date: 2026-10-31
keypoints:
  - "Azure DNS is a hosting service for DNS zones. It doesn't sell domains, so you still buy and renew them at a third-party registrar."
  - "A public DNS zone answers queries from the internet and only works after you delegate the domain to the four Azure DNS name servers."
  - "A private DNS zone resolves names only inside virtual networks that are linked to it, and one zone can be linked to VNets in different regions."
  - "Autoregistration creates A records for virtual machines only, and a virtual network can use autoregistration with just one private zone."
  - "Alias records point an A, AAAA or CNAME record set at an Azure resource, so the record follows the resource when its IP address changes."
  - "Azure Public DNS supports DNSSEC, but Azure DNS supports neither zone transfers nor URL redirects."
faq:
  - q: "Can I buy a domain name directly in Azure DNS?"
    a: "No. Microsoft's Azure DNS FAQ states that Azure DNS doesn't support buying domain names and that you need a third-party registrar. You keep renewing the domain there, and Azure DNS only hosts the zone and its records."
  - q: "How long does it take for a delegation to Azure DNS to work?"
    a: "Microsoft says you may need to wait at least 10 minutes after changing the name servers before you can verify the delegation. Microsoft also notes that changes can take a while to propagate through the DNS system, so some clients see the change later. Check it with nslookup -type=SOA against your domain."
  - q: "Can a public and a private DNS zone use the same name?"
    a: "Yes. Azure Private DNS supports a split-horizon view, where a private and a public zone share the same name. Linked virtual networks get answers from the private zone, while the internet gets answers from the public zone."
  - q: "Does autoregistration create records for load balancers or private endpoints?"
    a: "No. Microsoft states that autoregistration works only for virtual machines, and only for the primary NIC. For internal load balancers and other resources, you create the records manually in the private zone."
  - q: "Can I resolve Azure private DNS zones from my on-premises network?"
    a: "Not directly. Use Azure DNS Private Resolver: on-premises DNS servers forward the zone to the resolver's inbound endpoint IP address. This also needs network connectivity through ExpressRoute or a VPN."
---

Azure DNS is Microsoft's managed service for hosting DNS zones on Azure infrastructure, so you don't run your own DNS servers. Use a public DNS zone for names the internet must resolve, such as your website or mail records. Use a private DNS zone for names that should only resolve inside your Azure virtual networks, such as a database server.

Keep three roles apart: your registrar holds the domain registration, Azure DNS answers for the zone, and the zone type decides who may ask.

## What is Azure DNS?

Azure DNS provides DNS hosting, resolution and load balancing on Azure infrastructure. [Domain Name System](https://www.m365.fm/entity/domain-name-system/) (DNS) translates a name like contoso.com into an IP address, and Azure DNS provides the authoritative servers that answer for your zones.

Microsoft lists these components:

- **Azure Public DNS** hosts internet-facing domains and lets you manage records with the same credentials, APIs, tools and billing as other Azure services.
- **Azure Private DNS** resolves names inside virtual networks without a custom DNS server.
- **Azure DNS Private Resolver** connects private zones with on-premises DNS in both directions.
- **Azure Traffic Manager** is a DNS-based traffic load balancer for public-facing applications across Azure regions.
- **DNS Resolver Policy** filters and logs queries at the virtual network level. Its threat intelligence feed can block known malicious domains sourced by the Microsoft Security Response Center (MSRC).

Azure DNS uses anycast, so the closest available name server answers each query. It doesn't sell domains. You buy them from a third-party registrar.

## Azure DNS public vs private zones: what is the difference?

A public zone answers anyone on the internet, while a private zone answers only virtual networks you link to it. Public zones go live through delegation, private zones through virtual network links.

| | Public DNS zone | Private DNS zone |
|---|---|---|
| Who can resolve it | Anyone on the internet | Only linked virtual networks |
| How it goes live | Delegation at your registrar to four Azure name servers | Virtual network link |
| Automatic VM records | No | Yes, with autoregistration |
| Typical records | Website, API, MX, TXT for SPF and domain verification | Databases, internal APIs, VMs |
| Use it when | The name must resolve from the internet | The name should resolve only inside your virtual networks |

Private zones are stored as a global resource, so one zone can be linked to virtual networks in different regions. Both zone types can even share the same name. Microsoft calls this split-horizon: internal clients get the private answer, and the internet gets the public one.

When to use each: If a name never needs to be reachable from outside, it belongs in a private zone. Everything the internet must find goes in a public zone. Don't use `.local` as a private zone name. Microsoft advises against it because not all operating systems support that domain.

## How do you delegate a domain to Azure DNS?

You create the public zone in Azure, then replace the name server (NS) records at your registrar with the four name servers Azure assigned to that zone. The zone's Overview page shows them, in a form like `ns1-37.azure-dns.com` and `ns2-37.azure-dns.net`.

Microsoft's instructions have three details that matter:

1. **Use all four name servers**, whatever your domain's top-level domain is. Delegation doesn't require the name servers to use the same top-level domain as your domain.
2. **Copy the trailing period** at the end of each name if your registrar doesn't add it.
3. **Verify** with `nslookup -type=SOA contoso.com`. The primary name server in the answer should be an Azure DNS server. Wait at least 10 minutes before testing. Propagation can take longer.

Delegation moves only the answering role. Registration and renewal stay with your registrar.

My recommendation: recreate every record in Azure before you switch the name servers. Once the delegation takes effect, the old provider stops answering, and a forgotten MX or TXT record means broken mail or a failed domain verification. If you also host Microsoft 365 mail, double-check the DKIM CNAMEs. A missing one leads to the problem described in [DKIM signs with onmicrosoft.com instead of your custom domain](https://www.m365.fm/community/u/mirko-p/blog/dkim-signs-with-onmicrosoft-domain-instead-of-custom-domain/).

## Which DNS record types does Azure DNS support?

Public zones support A, AAAA, CAA, CNAME, MX, NS, PTR, SOA, SRV and TXT records. Private zones support A, AAAA, CNAME, MX, PTR, SOA, SRV and TXT. SPF must be created as a TXT record.

Azure groups records into **record sets**: all records with the same name and type. The TTL is set per record set, not per record. A record set holds up to 20 records by default, but CNAME and SOA record sets can hold only one record. You can't create a CNAME at the zone apex (`@`), because the apex already holds the NS and SOA record sets.

## What is an Azure DNS alias record?

An alias record is an A, AAAA or CNAME record set that references an Azure resource instead of a fixed value. When the target changes, the record follows it automatically.

Supported targets are a Standard SKU public IP address, an Azure Front Door endpoint, an Azure CDN endpoint, another record set of the same type and, for backward compatibility, a Traffic Manager profile. [Alias records](https://www.m365.fm/entity/azure-dns-alias-record/) also solve the apex problem: you can't put a CNAME on contoso.com itself, but you can create an alias record there.

Whenever a public record points to something you deployed in Azure, use an alias instead of a hard-coded IP.

## How do private DNS zones and autoregistration work?

A [private DNS zone](https://www.m365.fm/entity/azure-private-dns-zone/) does nothing until you link it to a virtual network. Every linked network can resolve all records in the zone. When you enable autoregistration on a link, Azure creates an A record for each VM in that network and removes it when the VM is deleted or stopped.

The limits matter for hub-and-spoke designs:

- Autoregistration works **only for virtual machines** and only for the primary NIC. Internal load balancers need manual records.
- A virtual network can be linked with autoregistration to **only one** private zone. Many networks can link to the same zone for resolution.
- Autoregistration doesn't create PTR records.

In practice, enable registration only on the networks where the servers live and keep spoke networks resolution-only. For how DNS fits into a broader VNet design, see [Azure Virtual Desktop networking basics](https://www.m365.fm/community/u/mirko-p/blog/azure-virtual-desktop-networking-basics-vnets-dns-and-udp/).

To resolve private zones from on-premises, deploy Azure DNS Private Resolver and point a conditional forwarder at its inbound endpoint. That path needs ExpressRoute or a VPN.

## How do you protect and monitor Azure DNS zones?

Deleting a zone deletes all its record sets and can't be undone. The built-in **DNS Zone Contributor** role manages public zones only. It grants no permissions on private zones. Add a ReadOnly lock to freeze a zone, or a CanNotDelete lock on the zone's SOA record set to block deletion while still allowing record changes.

For monitoring, Azure Monitor exposes **QueryVolume**, **RecordSetCount** and **RecordSetCapacityUtilization** for DNS zones (private zones add virtual network link metrics), and you can build metric alerts on them. If query volume stays near zero after a name server change, check the delegation first.

## Sources

- https://learn.microsoft.com/en-us/azure/dns/dns-overview
- https://learn.microsoft.com/en-us/azure/dns/dns-faq
- https://learn.microsoft.com/en-us/azure/dns/private-dns-overview
- https://learn.microsoft.com/en-us/azure/dns/private-dns-autoregistration
- https://learn.microsoft.com/en-us/azure/dns/dns-delegate-domain-azure-dns
- https://learn.microsoft.com/en-us/azure/dns/dns-zones-records
- https://learn.microsoft.com/en-us/azure/dns/dns-alias
- https://learn.microsoft.com/en-us/azure/dns/dns-private-resolver-overview
- https://learn.microsoft.com/en-us/azure/dns/dns-protect-zones-recordsets
- https://learn.microsoft.com/en-us/azure/dns/monitor-dns-reference
- https://learn.microsoft.com/en-us/azure/dns/dns-alerts-metrics
