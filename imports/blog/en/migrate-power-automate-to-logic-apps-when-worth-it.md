---
title: "Migrate Power Automate to Logic Apps: When It's Worth It"
summary: "Migrate Power Automate to Logic Apps when a flow hits request limits, needs network isolation, Git-based CI/CD or managed identity. Keep simple user flows."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [power-automate, azure-logic-apps, managed-identity, application-insights, power-platform-alm]
video: G22qnegrSAE
video_title: "Stop using Power Automate like this   when to move your workflows to Azure Logic Apps for scale, rel"
video_date: 2026-11-01
keypoints:
  - "Microsoft positions Power Automate for citizen developers and business users and Azure Logic Apps for professional integrators, developers and IT pros."
  - "Power Automate request limits depend on the performance profile: 10,000 Power Platform requests per 24 hours for Low, 200,000 for Medium, 500,000 for High."
  - "Apply to each and pagination stop at 5,000 items on the Low performance profile, which covers Microsoft 365 licenses, Power Automate Plan 1 and trials."
  - "Logic Apps Standard adds virtual network integration, private endpoints, deployment slots and full Git-based CI/CD; Consumption has no direct VNet access."
  - "Logic Apps keeps run history for 90 days by default; Power Automate keeps runs for 30 days."
  - "Microsoft's migration guidance says connections must be recreated manually and tested, especially for SQL Server and Azure Key Vault."
  - "My rule of thumb: keep the human touchpoint in Power Automate and move system-to-system volume work into Logic Apps."
faq:
  - q: "Can I just copy a Power Automate flow into Logic Apps?"
    a: "No. Logic Apps workflows have an underlying JSON definition, but Microsoft's migration guidance for Logic Apps Standard asks you to recreate connections manually and then run functional, connection, security and performance tests. Plan a rebuild with the old flow as the specification rather than a one-click move."
  - q: "Should I choose Logic Apps Consumption or Standard after migrating?"
    a: "Consumption is pay per execution on shared multitenant capacity and fits small to medium volumes. Standard runs on dedicated single-tenant resources, supports virtual network integration, private endpoints and deployment slots, and Microsoft lists it for large-scale, high-throughput workflows. If network isolation is one of your reasons to move, Consumption won't solve it."
  - q: "Does moving to Logic Apps remove throttling?"
    a: "No. Logic Apps has its own limits, such as 500 actions per workflow, a nesting depth of 8 and 50 parallel iterations in For each. Target systems like SharePoint or Dataverse also keep throttling their APIs, whatever calls them. What changes is that you control hosting, retries and scaling settings."
  - q: "Who should own a Logic App after the migration?"
    a: "An IT or integration team with access to the Azure subscription. Logic Apps uses Azure RBAC at the resource level, so access survives when the original author leaves, but someone still needs to own monitoring, alerts and deployments. If no team can take that on, the flow is better off staying in a governed Power Automate environment."
---

You should migrate Power Automate to Logic Apps when a flow has become a system integration rather than a personal or team automation: it processes thousands of records, runs into request limits, needs private network access, managed identity or Git-based deployments, or must be supported by IT. Flows that react to a person in Teams, SharePoint or Outlook can stay where they are.

The question is rarely which tool is better. Both run workflows with triggers, actions and more than 1,400 connectors. The difference is who builds and operates them, how far they scale and what security and lifecycle tooling surrounds them.

## What changes when you move a flow from Power Automate to Logic Apps?

Power Automate is workflow automation for citizen developers and business users. [Azure Logic Apps](https://www.m365.fm/entity/azure-logic-apps/) is workflow automation for professional integrators, developers and IT pros, billed through an Azure subscription. That is how Microsoft describes the two in its migration guidance, and it decides what you gain and give up when a flow moves.

| Area | Power Automate | Logic Apps Consumption | Logic Apps Standard |
|---|---|---|---|
| Built for | Business users, makers | Developers, IT | Developers, IT |
| Licensing | Microsoft 365 or Power Automate license | Pay per execution, Azure subscription | Fixed hosting, Azure subscription |
| Scale (Microsoft's rating) | Small to medium | Small to medium | Large-scale, high throughput |
| Network isolation | No | No direct VNet access | VNet integration, private endpoints |
| Monitoring | Basic portal monitoring, custom injection into Application Insights | Azure Monitor, Application Insights | Azure Monitor, Application Insights, Health Check |
| Version control | Limited versioning, Power Platform ALM tools | Versions in the Azure portal | Full Git integration with CI/CD |
| Run history kept | 30 days | 90 days (default) | 90 days (default) |
| User triggers (flow button, instant) | Yes | No | No |

The last row matters more than it looks. Power Automate has triggers built around people: buttons, instant flows, approvals in Teams. Logic Apps starts from schedules, events and HTTP requests.

## When should you migrate Power Automate to Logic Apps?

Migrate when one of these signals appears, not when a flow merely feels big.

**1. The flow hits request or item limits.** Power Automate limits depend on the license's performance profile. The Low profile (Microsoft 365 licenses, Power Automate Plan 1, trials) allows roughly 10,000 Power Platform requests per 24 hours, and Apply to each or pagination stop at 5,000 items. Medium allows 200,000 requests, High 500,000. A flow that loops over every invoice line burns through the Low limit quickly.

**2. It needs private network access.** If the target sits behind a firewall or private endpoint, Logic Apps Standard offers virtual network integration and private endpoints. Power Automate and Logic Apps Consumption don't.

**3. Credentials belong to a person.** Power Automate connections usually run under a user account. Logic Apps supports [managed identity](https://www.m365.fm/entity/managed-identity/) and Azure RBAC at the resource level, so access doesn't break when the author leaves.

**4. Releases must go through Git and pipelines.** Logic Apps Standard workflows can be built in Visual Studio Code, offer full Git integration with CI/CD pipelines, deploy with ARM templates or Bicep and support deployment slots for zero downtime.

**5. IT has to monitor it.** Logic Apps sends telemetry to Azure Monitor and Application Insights with alert rules. Power Automate's portal monitoring is basic.

My rule of thumb: two or more of these signals, or any one of them on a revenue-relevant process, justify the move. One slow flow alone usually doesn't; fix its design first.

## Which Power Automate limits trigger a migration?

Request limits and item limits are the usual first wall, followed by timeouts.

- **Requests per 24 hours:** 10,000 (Low), 200,000 (Medium), 500,000 (High).
- **Apply to each and pagination:** 5,000 items on Low, 100,000 on all other profiles.
- **Apply to each concurrency:** default 1, maximum 50.
- **Synchronous HTTP:** 120 seconds for outbound and inbound requests.
- **Run duration:** 30 days.

Some flows can be rescued inside Power Automate: filter at the source, use pagination deliberately, and avoid per-item loops. That is covered in [Power Automate pagination and throttling limits for large datasets](https://www.m365.fm/community/u/mirko-p/blog/power-automate-pagination-and-throttling-limits-for-large-datasets/). A license with a higher performance profile also raises the ceiling. Migration makes sense when the workload will keep growing beyond what redesign and licensing can absorb.

Moving doesn't remove limits entirely. Logic Apps caps workflows at 500 actions and a nesting depth of 8, and For each runs at most 50 iterations in parallel. SharePoint and Dataverse still throttle their APIs, whoever calls them.

## Do you have to move the whole flow to Logic Apps?

No. For most organizations a hybrid is the best end state: Power Automate keeps the human touchpoint and Logic Apps does the heavy lifting.

A typical pattern: a Power Automate flow starts when someone submits a request in SharePoint or Teams, collects the approval and sends one structured payload to a Logic App with a Request trigger. The Logic App fans out, writes to Dataverse or an ERP system, handles retries and reports the result back.

Secure that handoff. A Request trigger creates a callable endpoint secured by a Shared Access Signature (SAS) by default. For Consumption workflows you can enable OAuth 2.0 with Microsoft Entra ID and restrict calls to OAuth only. In Consumption workflows, inbound calls can use only one scheme at a time; sending SAS and OAuth together causes an error. Standard workflows can use managed identity for inbound calls ("Easy Auth").

My recommendation: standardize the handoff once (payload schema, authentication, naming, error callback) and reuse it, so you don't end up with dozens of slightly different HTTP calls.

## How do you migrate a Power Automate flow to Logic Apps?

Treat it as a rebuild with the existing flow as the specification. Microsoft's migration guidance doesn't describe a one-click move, and it says connections must be recreated manually.

1. **Document the flow:** triggers, connectors, data volumes, owners and failure behavior.
2. **Pick the hosting model:** Consumption for small, event-driven work; Standard for volume, network isolation or CI/CD.
3. **Rebuild** in the Azure portal or Visual Studio Code, replacing user connections with managed identity where the connector supports it.
4. **Test** in the four areas Microsoft lists: functional, connection (especially SQL Server and Azure Key Vault), security and performance.
5. **Wire up monitoring** with Application Insights and alerts before cutover, then switch off the old flow.

Connection authentication deserves the most care. The Dataverse side is covered in [Logic Apps Dataverse connection expiry and managed identity options](https://www.m365.fm/community/u/mirko-p/blog/logic-apps-dataverse-connection-expiry-and-managed-identity-options/).

## When should you keep a flow in Power Automate?

Keep it when a person starts or finishes the work: approvals, button flows, notifications, small team automations with modest volume. Moving those to Azure adds subscription, RBAC and monitoring overhead without real benefit. If error handling is the only pain point, try structured scopes first, as shown in [Power Automate try-catch logging with nested child flows](https://www.m365.fm/community/u/mirko-p/blog/power-automate-try-catch-logging-nested-child-flows/).

## Sources

- https://learn.microsoft.com/en-us/azure/logic-apps/power-automate-migration
- https://learn.microsoft.com/en-us/power-automate/limits-and-config
- https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-limits-and-config
- https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-overview
- https://learn.microsoft.com/en-us/azure/logic-apps/logic-apps-securing-a-logic-app
