---
title: "What Is Azure Cost Management? Tools, Data and Limits"
summary: "Azure Cost Management, now Microsoft Cost Management, is a free suite to analyze, monitor and optimize Azure spend. Tools, data delays and limits explained."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [microsoft-cost-management, azure-advisor, azure-resource-tags, azure-reservations, azure-savings-plans, finops]
video: cEXwZVeO5s4
video_title: "Azure Cost Management Simply Explained"
video_date: 2026-12-03
keypoints:
  - "Microsoft Cost Management, often still called Azure Cost Management, is a suite of FinOps tools to analyze, monitor and optimize Microsoft Cloud costs."
  - "Cost Management features in the Azure portal are free for Azure customers. You pay for the resources, not for the reporting."
  - "For EA and MCA subscriptions, cost data typically arrives within 8 to 24 hours. Pay-as-you-go subscriptions can take up to 72 hours."
  - "Budgets only send notifications and never stop resources. To act automatically, attach an action group, which works only at subscription or resource group scope."
  - "Anomaly alert rules can only be created at subscription scope, and anomaly detection compares each day against a forecast from the last 60 days."
  - "Resources don't inherit tags from their resource group or subscription, so cost allocation by tag needs Azure Policy or tag inheritance."
faq:
  - q: "Is Azure Cost Management the same as Azure billing?"
    a: "No. Billing covers invoices, payment methods and billing accounts. Cost Management sits on top of the same data and adds analysis, budgets, alerts, exports and recommendations. In the Azure portal both live under Cost Management + Billing, which is why people mix them up."
  - q: "Can Azure Cost Management stop a resource automatically when a budget is reached?"
    a: "Not by itself. A budget sends an alert. To act on it, you connect an action group that starts an Automation runbook, a Logic App or a function, which then stops or scales the resources you choose. Action groups only work with budgets at subscription or resource group scope."
  - q: "Why don't I see today's costs in cost analysis?"
    a: "Cost data is delayed. For EA and MCA subscriptions it typically appears within 8 to 24 hours, and pay-as-you-go subscriptions can take up to 72 hours. Charges for the current period can still change until the period closes, so treat recent days as an estimate."
  - q: "Does Azure Cost Management work for CSP or sponsorship subscriptions?"
    a: "Not for classic CSP subscriptions or sponsorship offers. Microsoft lists them as unsupported and says they will be supported once they move to the Microsoft Customer Agreement. Subscriptions under a Microsoft Customer Agreement supported by a partner are supported."
  - q: "Do I need Power BI to use Azure Cost Management?"
    a: "No. Cost analysis in the Azure portal covers most day-to-day questions. Power BI and exports become useful when you need to group by several attributes at once, combine cost with other data or build reports for people without portal access."
---

Azure Cost Management, now officially called Microsoft Cost Management, is a built-in suite of tools that lets you analyze, monitor and optimize what you spend in Azure. It is free for Azure customers and covers cost analysis, budgets, alerts, cost allocation, exports and Azure Advisor recommendations, at scopes from billing account down to a single resource group.

Three things trip people up: cost data arrives with a delay of up to 72 hours, costs follow two separate hierarchies (billing and resources), and a budget sends alerts but never caps spending.

## What is Azure Cost Management used for?

Azure Cost Management is used to see where cloud money goes, get warned before a bill surprises you and find savings. Microsoft describes it as "a suite of FinOps tools" for Microsoft Cloud costs.

In the Azure portal, you can open it as a standalone tool, through Cost Management + Billing, or from any subscription, resource group or management group. Its four jobs, as listed on Microsoft Learn:

- **Report and analyze** costs in the Azure portal, the Microsoft 365 admin center or Power BI.
- **Monitor** costs with budget, anomaly, reservation utilization and scheduled alerts.
- **Allocate** costs with tag inheritance and cost allocation rules that split shared costs.
- **Automate** by exporting cost data to storage or other tools.

The [FinOps](https://www.m365.fm/entity/finops/) idea behind it is that engineers who deploy resources should see what they cost, not only the finance team at month end.

## Is Azure Cost Management free?

Yes. Microsoft's pricing page lists Cost Management as "Free for Azure." You still pay for every resource you run. The Azure pricing calculator, which estimates costs before you deploy, is also free.

## What are the main tools in Azure Cost Management?

The main tools are cost analysis, budgets, alerts, exports and Azure Advisor cost recommendations.

| Tool | Question it answers | Scope notes |
|---|---|---|
| Cost analysis | Where did the money go? | Billing account, subscription, resource group, management group |
| Budgets | Are we on track for the amount we planned? | Management group, subscription, resource group and billing scopes |
| Anomaly alerts | Did today's spend look unusual? | Subscription only, up to five rules per subscription |
| Scheduled alerts | Can someone get a regular cost summary by email? | Based on a cost analysis chart view, not at management group scope |
| Exports and Cost Details API | How do I get raw data into other tools? | For Power BI, storage, FinOps tooling |
| Azure Advisor cost recommendations | What can I resize, shut down or commit to? | VM lookback configurable from 7 to 90 days |

**Cost analysis** offers smart views for resources, resource groups, services, subscriptions and reservations, plus customizable views such as Accumulated costs. With an area or column stacked chart you get a forecast based on historical usage. Two limits matter: daily granularity covers at most three months (one month at management group scope), and you can't group by several attributes at once.

**Azure Advisor** flags virtual machines for shutdown or resizing. Its default lookback is seven days, not 30, and you can change it to 7, 14, 21, 30, 60 or 90 days. My recommendation: set 30 days or more for workloads with monthly peaks, so Advisor doesn't suggest shrinking a VM that is busy at month end.

## How quickly does Azure Cost Management show new costs?

Not in real time. For EA and MCA subscriptions, cost and usage data typically appears within 8 to 24 hours. For pay-as-you-go subscriptions, it can take up to 72 hours. Estimated charges for the current billing period are updated six times a day.

Azure closes a billing period up to 72 hours after it ends, and usage charges can still change until the fifth day. Budgets are evaluated every 24 hours, and the email usually follows within an hour. A runaway resource can therefore run for a day or more before any alert fires. Budgets are a safety net, not a circuit breaker.

## How do billing scopes and resource scopes fit together?

Azure has two hierarchies that meet at the subscription. The billing side, under a Microsoft Customer Agreement, runs billing account, billing profile, invoice section, subscription. The resource side runs management group, subscription, resource group, resource.

Finance looks at invoice sections. Engineers look at resource groups. Neither tells you who owns a cost. Tags close that gap: key-value pairs such as `costcenter` or `owner` on each resource. Each resource, resource group and subscription can have up to 50 tag pairs. Resources don't inherit tags from their resource group or subscription, so enforce them with Azure Policy or turn on tag inheritance in Cost Management.

My rule of thumb: decide on three or four mandatory tags (owner, cost center, environment, application) before the first production deployment. Adding tags later means chasing owners for resources nobody remembers. For splitting costs between teams, see [showback vs chargeback](https://www.m365.fm/community/u/mirko-p/blog/showback-vs-chargeback-allocating-cloud-cost-to-teams/).

## Do Azure budgets stop spending?

No. Microsoft states that with a budget, "resources aren't affected, and your consumption isn't stopped." A budget compares actual or forecasted cost with an amount you set and notifies people at thresholds.

From the budget tutorial:

- Up to five thresholds and five email addresses per budget, each threshold between 0.01% and 1000%.
- Alerts can be based on actual or forecasted cost.
- Reset periods are monthly, quarterly or annually, or billing month, quarter or year for some offer types.
- Action groups, which can start a runbook or Logic App, only work at subscription and resource group scope.

A practical starting point is one subscription budget with alerts at 50, 75, 90 and 100 percent, plus a forecasted alert at 100 percent. The forecasted alert warns you mid-month instead of after the money is spent. The full setup, including automation, is in [Azure budgets and alerts: stopping surprise bills](https://www.m365.fm/community/u/mirko-p/blog/azure-budgets-and-alerts-stopping-surprise-bills/).

Anomaly alerts complement budgets. Each subscription is evaluated daily against a forecast built from the last 60 days. Detection runs 36 hours after the day ends, and the email goes out once. Anomaly alerts aren't available in Azure Government or sovereign clouds.

## How does Azure Cost Management help you save money?

It shows where savings are, but the discounts themselves come from commitments and licensing. [Azure Reservations](https://www.m365.fm/entity/azure-reservations/) can cut costs by up to 72% from pay-as-you-go prices for one- or three-year commitments. Savings plans commit to a fixed hourly spend and apply across compute services such as VMs, App Service and Container Apps, with lower discounts than reservations but more flexibility.

Check renewals carefully: since July 1, 2026, Microsoft no longer allows purchases or renewals of one-year reservations for older series such as Dv2 and Fsv2, or of any term for Dv3, Dsv3, Ev3 and Esv3. Existing reservations run to the end of their term.

My recommendation: commit only for usage that has been steady for several months in cost analysis. Shut down or resize idle resources first, then buy commitments for what remains.

## What can't Azure Cost Management do?

Microsoft lists several limits. Classic CSP and sponsorship subscriptions aren't supported. Credits, taxes and some purchases, such as support charges in non-MCA accounts, are not included in Cost Management data. For complex chargeback models, teams add Power BI or FinOps tooling on top of exports.

## Sources

- https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/overview-cost-management
- https://azure.microsoft.com/en-gb/pricing/details/cost-management/
- https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/understand-cost-mgt-data
- https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/quick-acm-cost-analysis
- https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/save-share-views
- https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/tutorial-acm-create-budgets
- https://learn.microsoft.com/en-us/azure/cost-management-billing/understand/analyze-unexpected-charges
- https://learn.microsoft.com/en-us/azure/cost-management-billing/costs/cost-mgt-alerts-monitor-usage-spending
- https://learn.microsoft.com/en-us/azure/azure-resource-manager/management/tag-resources
- https://learn.microsoft.com/en-us/azure/advisor/advisor-cost-recommendations
- https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/save-compute-costs-reservations
- https://learn.microsoft.com/en-us/azure/cost-management-billing/savings-plan/savings-plan-compute-overview
- https://learn.microsoft.com/en-us/azure/cost-management-billing/reservations/manage-legacy-vm-reservations-after-july-1-2026
