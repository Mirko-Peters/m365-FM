---
title: "Application Gateway Without a Public IP: How to Set It Up"
summary: "Application Gateway without a public IP works on v2 with network isolation. See how to enable it, which NSG, route and DNS rules change, and the limits."
status: approved
publish: true
author: mirko-p
date: 2026-12-31
render: v2
topics: [azure-application-gateway, application-gateway-network-isolation, azure-virtual-network, azure-private-link, zero-trust]
video: oIHXmiT2iSY
video_title: "Azure App Gateway Network Isolation: The End of Public IPs"
video_date: 2026-12-30
keypoints:
  - "Azure Application Gateway v2 can run with a private frontend IP only, as long as it is created with network isolation."
  - "Existing gateways can't be converted. Network isolation applies only to gateways created with it, so plan a new gateway."
  - "With network isolation, the subnet needs no inbound GatewayManager rule. It can route 0.0.0.0/0 to a firewall and deny all outbound traffic except what your backends and other dependencies need."
  - "The inbound rule for the AzureLoadBalancer service tag stays mandatory, because health probes depend on it."
  - "Private Application Gateway deployments require the subnet to be delegated to Microsoft.Network/applicationGateways."
  - "Application Gateway Private Link isn't available with network isolation. Microsoft lists it as the one feature the Network Isolated tier lacks."
faq:
  - q: "Is Application Gateway network isolation still in preview?"
    a: "No. Private frontend IP, NSG and route table control are generally available and supported in production. The registration still sits under Preview features in the Azure portal, which causes the confusion. Microsoft states that this portal experience is covered by the Application Gateway SLA too."
  - q: "Does WAF work on an Application Gateway without a public IP?"
    a: "Yes. Network isolation is available for the Standard_v2 and WAF_v2 SKUs. It changes how Azure manages the gateway and what the subnet rules may contain. Your WAF policy still inspects the HTTP traffic that reaches the private listener."
  - q: "Can I keep a public IP and still use network isolation?"
    a: "Yes. A gateway can have a public and a private frontend IP, and each network control can be used independently. For example, you can accept internet traffic on the public IP and still add a Deny All outbound rule, after allow rules for your backends, to make data exfiltration harder."
  - q: "What happens if I unregister the network isolation feature?"
    a: "Gateways keep the capabilities they were created with. Unregistering affects only gateways you create afterwards. That lets you create a classic gateway for a Private Link scenario without breaking the isolated ones."
  - q: "Does the Application Gateway Ingress Controller support a private-only gateway?"
    a: "Yes, but Microsoft requires AGIC version 1.7 for a private-only frontend IP. Check the version in your AKS cluster before you replace a public gateway with a private one."
---

You can run Azure Application Gateway without a public IP if you create a v2 gateway with network isolation. In the portal, select **Network Isolated** as the deployment tier, or register the subscription feature first and deploy with a private frontend IP only. Gateways you already have can't be converted.

## How do you create an Application Gateway without a public IP?

Create a new v2 gateway with network isolation and give it only a private frontend IP. There are two ways to do this.

**Option 1: one gateway in the portal.** Select **Network Isolated** under **Deployment tier** when you create the gateway. You don't have to register anything, but the subnet still has to be delegated (step 4 below).

**Option 2: the subscription feature.** Use this for templates and pipelines.

1. Open your subscription in the Azure portal and go to **Settings** > **Preview features**.
2. Search for `EnableApplicationGatewayNetworkIsolation`, select it and choose **Register**.
3. Wait until the state is **Registered**. This can take up to 30 minutes.
4. Create a dedicated subnet and delegate it to `Microsoft.Network/applicationGateways`. Microsoft recommends a /24 for v2.
5. Deploy a Standard_v2 or WAF_v2 gateway with a private frontend IP and no public IP. Bicep, ARM, Terraform, PowerShell, CLI and the portal all work.
6. Add the NSG and route table, then check backend health before you move any traffic.

Registration covers the whole subscription and affects every gateway created afterwards. My recommendation: register it in a test subscription first, because colleagues' pipelines will also start producing isolated gateways.

## Why does a classic Application Gateway v2 need a public IP?

A classic v2 gateway needs a public IP because Azure manages it through that address. The management service, called Gateway Manager, shares the network path with your users' requests. That is why an internal HR portal could end up with a public address nobody wanted.

Network isolation removes that dependency. Management no longer needs a public IP, an inbound GatewayManager rule or open outbound internet access in your NSG.

| Setting on the gateway subnet | Classic v2 gateway | v2 with network isolation |
|---|---|---|
| Public IP | Required | Optional |
| Inbound from `GatewayManager`, ports 65200-65535 | Required | Not needed |
| Inbound from `AzureLoadBalancer` | Required | Required |
| Outbound internet | Must stay open | Can be denied |
| 0.0.0.0/0 route to a firewall | Not supported | Supported |
| Custom DNS servers | Must resolve public names | Used for your data path only |

If you are new to the service, start with [how Azure Application Gateway works](https://www.m365.fm/community/u/mirko-p/blog/what-is-azure-application-gateway-how-it-works/).

## Which NSG rules does a private Application Gateway need?

It needs one platform rule: allow inbound traffic from the `AzureLoadBalancer` service tag. Everything else depends on your application.

| Direction | Rule | Why |
|---|---|---|
| Inbound | Allow your clients to the listener ports, for example 443 | User traffic |
| Inbound | Allow `AzureLoadBalancer`, any port | Health probes |
| Inbound | Deny everything else | Default deny |
| Outbound | Allow the gateway subnet to each backend and port | Requests and backend probes |
| Outbound | Allow your DNS servers and Key Vault endpoint, if used | Name resolution and certificates |
| Outbound | Allow Azure Monitor, if used | Logs and metrics |
| Outbound | Deny everything else | Blocks internet egress |

The video says you can block all outbound traffic without worry. That holds for Azure's management traffic, but not for your own. A Deny All rule without allow rules for the backends causes unhealthy backends and 5xx errors. If that happens, use the [Application Gateway 502 checklist](https://www.m365.fm/community/u/mirko-p/blog/application-gateway-502-bad-gateway-find-the-cause-checklist/).

## What changes for routing, internet access and DNS?

You may send 0.0.0.0/0 to a firewall or another virtual appliance, which a classic v2 gateway doesn't allow. Three details matter:

- **Default routes learned over BGP cause problems.** Management traffic still follows the subnet's routing. Microsoft warns that a default route advertised through ExpressRoute or VPN sends it on-premises and can cause provisioning failures. Add a user-defined route for 0.0.0.0/0 with next hop **Internet**, or stop advertising the default route to that subnet.
- **There is no outbound internet by default.** A private-only gateway can't reach the internet. If a backend, a certificate revocation endpoint or a publicly reachable Key Vault needs it, add a NAT gateway or route through your firewall.
- **DNS needs forwarding.** Your custom DNS servers now answer data path queries. They must forward all domains they don't host, including private endpoint zones such as `privatelink.vaultcore.azure.net`, to 168.63.129.16. Keep the private DNS zone linked to the gateway's virtual network. If you change that network's DNS servers, stop and start the gateway.

## What are the limitations of a private-only Application Gateway?

The biggest one is Private Link: you can't publish a network-isolated gateway through its own private link configuration.

| Limitation | What to do |
|---|---|
| Existing gateways can't be converted | Build a new gateway and switch DNS |
| No Private Link with network isolation | Use VNet peering or a classic gateway |
| Old and new gateways in one subnet break the NSG and route features | Give isolated gateways their own subnet |
| Backends or Key Vaults behind a private endpoint in a globally peered VNet are unreachable | Put the private endpoint in the gateway's region |
| Network Watcher connection troubleshoot and NSG diagnostics return errors | Rely on backend health and access logs |

If several teams with overlapping address ranges need the same app, Private Link is often the reason to stay with a classic gateway. See [how Azure Private Link and private endpoints work](https://www.m365.fm/community/u/mirko-p/blog/azure-private-link-explained-private-endpoints/).

## How do you move an existing Application Gateway to a private IP only?

Build a second gateway and move the traffic. This is the order I recommend:

1. Export the configuration of the current gateway: listeners, rules, probes, certificates and WAF policy.
2. Create a separate delegated subnet. Don't reuse the old one.
3. Deploy the isolated gateway from a template with the same settings.
4. Test with a hosts file entry that points to the new private IP.
5. Lower the TTL of the internal DNS record, then switch it.
6. Watch backend health and 5xx responses for a few days, then delete the old gateway and its public IP.

## Is a private Application Gateway more secure?

Yes, because it removes one exposure: the internet can't reach the gateway, and with outbound traffic denied the subnet has no open path out. That alone isn't Zero Trust, which also needs identity checks, least privilege and inspection. Users on the internal network aren't trustworthy just because the IP is private. Keep authentication in the app and keep the WAF in prevention mode.

## Sources

- [Private Application Gateway deployment](https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-private-deployment)
- [Application Gateway deployment tiers](https://learn.microsoft.com/en-us/azure/application-gateway/deployment-tier)
- [General availability of private Application Gateway](https://techcommunity.microsoft.com/t5/azure-infrastructure-blog/general-availability-of-private-application-gateway-on-azure/ba-p/4508294)
- [Application Gateway infrastructure configuration](https://learn.microsoft.com/en-us/azure/application-gateway/configuration-infrastructure)
- [DNS resolution in Application Gateway](https://learn.microsoft.com/en-us/azure/application-gateway/application-gateway-dns-resolution)
- [Application Gateway Private Link](https://learn.microsoft.com/en-us/azure/application-gateway/private-link)
