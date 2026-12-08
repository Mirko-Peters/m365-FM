---
title: "Azure App Service Pricing Tiers: Which Plan Do You Need?"
summary: "Azure App Service pricing tiers decide features as much as cost: Free and Shared for tests, Basic for a real site, Standard for slots and autoscale."
status: approved
publish: true
author: mirko-p
date: 2026-12-05
render: v2
topics: [azure-app-service, azure-app-service-plan, azure-autoscale, microsoft-cost-management, azure-reservations, cloud-cost-optimization]
video: BfMtom7BsiU
video_title: "Don't Waste Money! Azure App Service Pricing & Plans Explained"
video_date: 2026-11-25
keypoints:
  - "An App Service plan defines the operating system, region, number and size of VM instances and the pricing tier. Every app runs inside a plan."
  - "Free and Shared run on VMs shared with other customers, get a daily CPU quota, can't scale out and carry no SLA."
  - "On Basic and higher you pay for each VM instance in the plan, not for each app, and the plan keeps charging even when no app is left in it."
  - "Custom domain TLS and Always On start at Basic. Deployment slots and autoscale start at Standard. Automatic scaling needs Premium v2 or higher."
  - "Custom domains, managed certificates, deployment slots and backups carry no extra App Service charge. Purchased domains, purchased certificates and IP-based TLS do."
  - "My rule of thumb: Free to learn, Basic for a small real site, Standard or Premium v3 as soon as you need slots, autoscale or production SLAs."
faq:
  - q: "Can I change the App Service pricing tier later without redeploying?"
    a: "Yes. Microsoft documents that you can scale a plan up or down at any time by changing its pricing tier, for example from Free to a paid tier once you add a custom domain. One exception: an app with more deployment slots than the target tier allows can't be scaled down, so more than five slots blocks a move to Standard."
  - q: "Do I still pay if I delete all apps in an App Service plan?"
    a: "Yes. Microsoft states that an empty plan keeps accruing charges based on its tier and instance count. Delete the plan or scale it down to Free. Related resources such as backup storage accounts, Log Analytics workspaces or Key Vault keep charging until you delete them too."
  - q: "What happens when a Free tier app runs out of CPU minutes?"
    a: "If an app exceeds its CPU (Short), CPU (Day) or bandwidth quota, App Service stops it until the quota resets and returns HTTP 403 to every request. The daily quotas reset at midnight UTC. Upgrading the plan removes or raises these quotas."
  - q: "Can I get a discount on App Service for steady workloads?"
    a: "Yes, for Premium v3 and later and Isolated v2 and later. Microsoft offers one-year and three-year reserved instances for these plans. The discount is applied automatically to running instances that match the reservation's scope and attributes."
  - q: "Is Premium v3 the right Premium tier for new apps?"
    a: "Microsoft's training material calls Premium v3 the current Premium tier and recommends it for new deployments, and the cost guidance calls it the most cost-effective way to serve an app at scale. Premium v4 is also listed as a tier and is required for Managed Instance."
---

Azure App Service pricing tiers decide what your app is allowed to do, not just how big its machine is. Free and Shared are for testing, Basic is the floor for a real site with your own domain and TLS, Standard adds deployment slots and autoscale, Premium adds scale and density, and Isolated adds private networking.

The costly mistake is picking a tier by machine size alone. Here is what each tier switches on and what drives the bill.

## What is an Azure App Service plan?

An App Service plan is the set of compute resources your apps run on. Microsoft states that an app always runs in a plan, and the plan fixes five things: operating system, region, number of VM instances, size of those instances and pricing tier. For more on the concept, see the [App Service plan entity page](https://www.m365.fm/entity/azure-app-service-plan/).

This has a consequence people miss. On Basic and higher, all apps in a plan run on all instances of that plan, and so do their deployment slots, backups, diagnostic logs and WebJobs. All apps scale together. Compute is dedicated at the plan level, not per app. If one app needs its own capacity, the documented answer is a separate plan.

Microsoft gives guidance on density: about 8 apps on B1, S1 or P0v3, 16 on B2, S2 or P1v3, and 32 on B3, S3 or P2v3. An active deployment slot counts as an app.

## Which Azure App Service pricing tiers exist?

An App Service pricing tier is the plan setting that decides which features and which VM sizes the apps in that plan get. There are three categories: shared compute (Free, Shared), dedicated compute (Basic, Standard, Premium v2, v3 and v4) and Isolated (Isolated v2 in an App Service Environment).

| Feature | Free | Shared | Basic | Standard | Premium | Isolated |
|---|---|---|---|---|---|---|
| Compute | Shared VMs, CPU quota | Shared VMs, CPU quota | Dedicated | Dedicated | Dedicated | Dedicated, own VNet |
| CPU time per day | 60 min | 240 min | Unlimited | Unlimited | Unlimited | Unlimited |
| Max instances | 1 shared | 1 shared | 3 | 10 | 30 (v2 to v4) | 100, more on request |
| Storage per plan | 1 GB | 1 GB | 10 GB | 50 GB | 250 GB | 1 TB |
| Custom domains per app | 0 | 500 | 500 | 500 | 500 | 500 |
| TLS for custom domains | No | No | SNI | SNI + 1 IP SSL | SNI + 1 IP SSL | SNI + 1 IP SSL |
| Always On | No | No | Yes | Yes | Yes | Yes |
| Deployment slots per app | No | No | No | 5 | 20 | 20 |
| Autoscale | No | No | Manual only | Rules | Rules, automatic scaling | Rules |
| SLA | None | None | 99.95% | 99.95% | 99.95% | 99.95% |

Production features are spread over three rungs: domain TLS and Always On at Basic, slots and autoscale at Standard, HTTP-based automatic scaling at Premium v2 and higher.

## How is Azure App Service billed?

Except for Free, you pay for compute. On Shared, each app is charged for its CPU quota. On Basic through Premium v4, every VM instance the plan is scaled to is billed by the second. On Isolated v2, you pay for each isolated worker in the App Service Environment.

Neither the number of apps nor traffic changes the bill on dedicated tiers: instances are charged while allocated, busy or idle. The hourly rate itself depends on tier, instance size, operating system and region, so check the current figure on the official [App Service pricing page](https://azure.microsoft.com/pricing/details/app-service/) or in the Azure pricing calculator before you commit.

### What is free and what costs extra?

App Service features themselves carry no extra charge: custom domains, managed TLS certificates, deployment slots and backups. These do cost extra:

- **App Service domains:** charged at purchase and at each yearly renewal.
- **App Service certificates:** charged at purchase and renewal, and stored in Key Vault, which bills separately.
- **IP-based TLS bindings:** charged per binding, though Standard and higher include one. SNI bindings are free.
- **Supporting services:** the storage account for backups, Log Analytics for logs, and the virtual network for Isolated.

The free App Service managed certificate needs Basic or higher, is issued by DigiCert, renews itself, and doesn't support wildcards or export.

## Which App Service pricing tier should you choose?

Choose by the first feature you can't live without, not by machine size.

- **Free:** learning and demos. When the app exceeds its CPU or bandwidth quota, App Service stops it and answers HTTP 403 until the quota resets at midnight UTC.
- **Shared:** rarely worth it. Still shared machines, no TLS for your own domain, no scale out.
- **Basic:** dedicated instances, custom domain with free managed certificate, Always On and an SLA. Good for an internal tool or a small client site.
- **Standard:** deployment slots, and rule-based [autoscale](https://www.m365.fm/entity/azure-autoscale/). The first tier for releases without downtime.
- **Premium v3:** Microsoft recommends it for new Premium deployments and calls it the most cost-effective way to run an app at scale.
- **Isolated v2:** only when you need a dedicated, network-isolated environment.

My recommendation: start small on purpose. You can change the tier at any time, and nothing forces you to redeploy. Move up when a real requirement appears.

## What drives Azure App Service costs up?

Four settings account for most surprises:

1. **Instance count.** Every instance added by hand or by an autoscale rule is billed. Automatic scaling on Premium also bills prewarmed instances once traffic starts.
2. **Forgotten plans.** An empty plan still charges by tier and instance count. Delete it or scale it to Free.
3. **Dev and prod in one plan.** They share capacity, so the plan gets sized for both and a busy test can slow production. Split them, then size each one on its own.
4. **Wrong tier for one feature.** Jumping to Premium just to get slots wastes money, because Standard already has five.

Turn on Always On to avoid cold starts: without it, an app unloads after 20 idle minutes.

For steady workloads, Premium v3 and later and Isolated v2 and later support one-year and three-year reserved instances. Track the rest with budgets and alerts in [Microsoft Cost Management](https://www.m365.fm/entity/microsoft-cost-management/). If several teams share plans, a clear [showback or chargeback model](https://www.m365.fm/community/u/mirko-p/blog/showback-vs-chargeback-allocating-cloud-cost-to-teams/) keeps the conversation honest.

## Do deployment slots cost extra in Azure App Service?

No. Microsoft states there's no extra charge for deployment slots, so the real price is the move to Standard or higher. Slots run on the same instances as the production app, which is why they count toward plan density.

One trap: app settings and connection strings swap with the code unless you mark them as slot settings. Custom domains, scale settings, IP restrictions and Always On stay with the slot. The [Azure Well-Architected Framework](https://www.m365.fm/community/u/mirko-p/blog/what-is-the-azure-well-architected-framework-five-pillars/) treats cost and operations as separate pillars, and slots touch both.

My rule of thumb: once real users depend on the app, pay for Standard and use a staging slot. One failed release costs more than the tier difference.

## Sources

- https://learn.microsoft.com/en-us/azure/app-service/overview-hosting-plans
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/azure-subscription-service-limits
- https://learn.microsoft.com/en-us/training/modules/configure-app-service-plans/3-determine-plan-pricing
- https://learn.microsoft.com/azure/app-service/overview-manage-costs
- https://learn.microsoft.com/azure/app-service/web-sites-monitor
- https://learn.microsoft.com/azure/app-service/deploy-staging-slots
- https://learn.microsoft.com/azure/app-service/manage-automatic-scaling
- https://learn.microsoft.com/azure/app-service/configure-common
- https://learn.microsoft.com/azure/app-service/configure-ssl-certificate
- https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/prepay-app-service
