---
title: "Microsoft 365 SLA: What It Covers in an Outage and What to Do"
summary: "The Microsoft 365 SLA pays service credits on the affected service's fees when monthly uptime misses its target. Lost productivity stays your risk to plan for."
status: approved
publish: true
author: mirko-p
date: 2026-12-14
render: v2
topics: [microsoft-365, shared-responsibility-model, high-availability, disaster-recovery, entra-id, microsoft-365-admin-center]
video: fks5w8jDwyw
video_title: "The Hidden Risks Lurking in Your Cloud   SLAs, Microsoft 365 Outages & How to Build Real Resilience"
video_date: 2026-12-03
keypoints:
  - "Microsoft 365 uptime commitments are in the Service Level Agreement for Microsoft Online Services, which also covers Azure, Dynamics 365 and Intune."
  - "The SLA measures a monthly uptime percentage per tenant and calendar month. How downtime is defined depends on the individual service."
  - "If a service misses its uptime target, the remedy is a service credit that applies only to the fees paid for the service that missed its level."
  - "Service credits are not paid automatically. An admin of the affected organization must submit a claim, and Microsoft decides on it."
  - "In the SaaS shared responsibility model, customer data, configuration and identities stay with the customer, also for Microsoft 365."
  - "Microsoft recommends two or more cloud-only emergency access accounts so admins can still sign in when MFA or federation is unavailable."
faq:
  - q: "Where can I download the current Microsoft 365 SLA?"
    a: "Microsoft publishes the Service Level Agreement for Microsoft Online Services on its licensing documents site, with current and archived versions by date and language. Check which version applies to your agreement, because the terms change over time."
  - q: "Does Microsoft pay for lost revenue during a Microsoft 365 outage?"
    a: "The SLA remedy is a service credit against the fees for the affected service, not compensation for lost revenue or productivity. Any wider liability terms are in your licensing agreement, so ask procurement or legal to read them with you."
  - q: "Does an advisory in Service health count as downtime?"
    a: "Not necessarily. Microsoft describes an advisory as a problem that affects some users while the service stays available. Whether a period counts as downtime depends on the service's downtime definition in the SLA."
  - q: "Is the SLA the same for every Microsoft 365 workload?"
    a: "No. Microsoft says that the uptime calculation, the downtime definition and the credit percentages depend on the service. Teams, for example, has its own definition based on presence, instant messaging and online meetings."
  - q: "Should I keep my own copy of critical Microsoft 365 data?"
    a: "For processes that can't wait, yes. A daily export of the data a deadline depends on lets a team keep working while a service is down. Store it in a place that does not depend on the same sign-in and service path."
---

The Microsoft 365 SLA commits Microsoft to a monthly uptime percentage per service and pays service credits on that service's fees when Microsoft misses it. It is not insurance for your business. If Teams, Exchange Online or SharePoint go down at month end, the SLA can reduce your bill for that service. The missed deadlines, idle staff and late reports remain your problem.

That gap between "the service is restored" and "the business kept running" is where resilience planning starts.

## What is the Microsoft 365 SLA?

The Microsoft 365 SLA is the Service Level Agreement for Microsoft Online Services, the document that sets out Microsoft's commitments for uptime and connectivity for Office 365, Azure, Dynamics 365 and Intune. Microsoft publishes new versions over time, and the most recent English version on Microsoft's licensing site is dated December 1, 2026.

The SLA works per service. Microsoft calculates a monthly uptime percentage for each active tenant and calendar month, and the exact calculation varies by product. Microsoft's training material shows the basic idea as: (user minutes minus downtime) divided by user minutes, times 100.

Downtime is also defined per service. For Microsoft Teams, Microsoft gives this example: any period when end users can't see presence status, hold instant messaging conversations or start online meetings. Microsoft's training material treats scheduled downtime for maintenance or upgrades as a separate concept.

| Question | Microsoft 365 SLA answer |
|---|---|
| What is measured? | Monthly uptime percentage per service, tenant and calendar month |
| What counts as downtime? | Defined separately for each service |
| What is the remedy? | A service credit on the fees for the affected service |
| Is the credit automatic? | No. An admin must submit a claim |
| Is lost productivity covered? | No |

## What does the Microsoft 365 SLA pay when a service goes down?

The SLA pays service credits, not damages. A credit applies only to the fees you paid for the service, resource or tier that missed its service level.

Microsoft's own SLA training module uses this example table:

| Monthly uptime | Service credit (example) |
|---|---|
| Below 99.9% | 25% |
| Below 99% | 50% |
| Below 95% | 100% |

Microsoft labels this table as an example and notes that the uptime percentages and credits depend on the service as defined in the SLA. The binding tiers for each workload are only in the current SLA document on Microsoft's licensing site, so read it for the workloads you rely on.

Two details matter in practice. First, credits are not automatic. An admin has to submit a claim, and Microsoft processes it. Second, a credit on one service's fees is small compared with the cost of a stalled finance close or a day of missed client calls. My rule of thumb: treat the SLA as a billing mechanism, never as your recovery plan.

## Who is responsible for what in Microsoft 365?

Microsoft runs the platform, and you run everything you put on it. Microsoft 365 is software as a service, and the [shared responsibility model](https://www.m365.fm/entity/shared-responsibility-model/) assigns these areas as follows:

| Area | Responsible in SaaS |
|---|---|
| Physical datacenter, hosts, network | Microsoft |
| Operating system and network controls | Microsoft |
| Applications | Shared |
| Client devices | Shared |
| Identities and users | Customer |
| Configuration and settings | Customer |
| Customer data | Customer |

That last block explains why many "Microsoft 365 outages" start inside the tenant. A Conditional Access change, a broken Intune policy or a local DNS or firewall problem can look like a global outage to users. Microsoft can't fix those for you, and the SLA doesn't cover them.

## Is it a Microsoft 365 outage or a local problem?

Check Microsoft's view first, then your own dependencies. In the Microsoft 365 admin center, go to **Health > Service health**. An incident means a service or a major function is unavailable. An advisory means some users are affected while the service is still available.

If nothing is listed, select **Report an issue**. Microsoft compares your report with data from other organizations and adds an incident or advisory if the problem is on its side. The [Service health guide](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-service-health-explained-incidents-advisories-alerts/) covers alerts and notifications in detail.

When several apps fail at the same moment, ask three questions in this order:

1. Is it identity? Sign-in through [Microsoft Entra ID](https://www.m365.fm/entity/entra-id/) sits in front of almost every workload.
2. Is it DNS? A failing internal resolver can break every cloud service at once.
3. Is it the local network? Overloaded firewalls or proxies produce the same "nothing works" symptom.

Write these three checks on one page with the owner and the tool for each, and keep it where the service desk can find it during an outage.

## How do you build resilience for Microsoft 365 outages?

Resilience means the work continues while the service is down. It rests on three practices: redundancy for critical processes, early warning, and tested fallback procedures.

**Redundancy.** List the processes with a hard deadline, such as month-end reporting, payroll approvals or client deliveries. For each, define a plan B that doesn't depend on the same service: a manual approval path, a daily CSV export of the submission data, or an alternative communication channel for leadership.

**Early warning.** Don't wait for users to call. Service health email notifications, sign-in failure trends and alerts on your own automations give you minutes or hours of head start.

**Emergency access.** Microsoft recommends two or more emergency access accounts for situations such as an MFA or federation outage. They should be cloud-only on the `.onmicrosoft.com` domain, excluded from Conditional Access policies that block sign-in, and protected with passwordless, phishing-resistant methods such as passkeys (FIDO2). Microsoft says to validate them at least every 90 days and to alert on every sign-in.

**Tested fallbacks.** A fallback plan that has never been rehearsed is a document, not a capability. Run a drill on a schedule that fits your environment and measure two things: how long it takes to switch to the fallback and how many users in a test group can actually work with it.

## How should IT report an outage to leadership?

Report in three sentences: what is broken, which fallback is active, and whether deadlines are affected. For example: "Primary approval workflow offline. Manual approval process active. Month-end close on schedule."

That format replaces "everything is down" with facts leaders can act on. It only works if the fallback exists before the outage, which brings the decision back to planning.

My recommendation: review the SLA once with procurement so everyone knows what it pays and what it doesn't. Then spend the real effort on the process list, the emergency accounts and the drills. Those are the parts of an outage that you control.

## Sources

- https://www.microsoft.com/licensing/docs/view/Service-Level-Agreements-SLA-for-Online-Services
- https://learn.microsoft.com/training/modules/describe-support-offerings-for-microsoft-365-services/3-explain-service-level-agreements
- https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility
- https://learn.microsoft.com/en-us/microsoft-365/enterprise/view-service-health
- https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
