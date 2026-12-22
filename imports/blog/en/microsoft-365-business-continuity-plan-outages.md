---
title: "Microsoft 365 Business Continuity Plan: How to Build One"
summary: "A Microsoft 365 business continuity plan maps critical processes to their dependencies, defines tested fallbacks and keeps people informed during an outage."
status: approved
publish: true
author: mirko-p
date: 2026-12-22
render: v2
topics: [microsoft-365, disaster-recovery, emergency-access-accounts, password-hash-synchronization, shared-responsibility-model, entra-id]
video: fRtymNLqQtQ
video_title: "The Hidden Risks Lurking in Your Cloud   SLAs, Microsoft 365 Outages and How to Build Real Resilienc"
video_date: 2026-12-08
keypoints:
  - "Microsoft builds and restores the service. Customers own endpoints, identity and access, how the services are used, and their own continuity plan."
  - "Microsoft structures business continuity planning in four parts: assessment, planning, capability validation, and communication and coordination."
  - "A business impact analysis ranks each business function by criticality and records whether a workaround already exists."
  - "Files shared in Teams are stored in SharePoint, so users can still reach them through SharePoint when the Teams client fails."
  - "Microsoft recommends password hash sync as a backup sign-in method even for tenants that use federation or pass-through authentication."
  - "If the admin center is unavailable, admins can check the public service status page and the @MSFT365Status account on X."
  - "A fallback that has never been tested is a document, not a capability. Measure how long the switch to plan B takes."
faq:
  - q: "How often should I test a Microsoft 365 continuity plan?"
    a: "Microsoft doesn't set a fixed interval for business process drills, but it asks you to build validation scenarios for your processes and to train employees regularly. For emergency access accounts, Microsoft says to validate them at least every 90 days. My rule of thumb: drill each mission-critical process at least once a year and after every major change to it."
  - q: "Does Microsoft 365 Backup replace a business continuity plan?"
    a: "No. A backup restores data after loss, corruption or deletion. A continuity plan keeps people working while a service is unavailable, through workarounds, alternative channels and clear roles. You usually need both."
  - q: "Who should own the Microsoft 365 continuity plan?"
    a: "The business owners of each critical process should own their fallback steps, because they know the deadlines. IT owns the dependency map, monitoring, emergency access and the communication channels. One named coordinator keeps the plan current and runs the drills."
  - q: "How do I keep users informed if Exchange Online and Teams are both down?"
    a: "Use channels that don't depend on them. Microsoft suggests multichannel alerting with phone calls and SMS, mobile numbers in the company directory and, for customers and suppliers, public social networks. An internal status page that you keep updated during the incident can also reduce helpdesk calls."
---

A Microsoft 365 business continuity plan is a documented, tested set of fallbacks that keeps critical work moving while Exchange Online, Teams, SharePoint or sign-in are unavailable. You build it in four steps: rank processes by business impact, map their Microsoft 365 dependencies, define and rehearse a plan B for each, and prepare communication channels that work without the failed service.

## Why do you need a Microsoft 365 business continuity plan?

Microsoft restores the service, but your organization pays for the downtime in between. You are responsible for endpoints, identity and access, and how the services are used.

The [Microsoft 365 SLA](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-sla-outage-resilience/) pays service credits on the affected service's fees. It doesn't move a finance close or a client delivery. A continuity plan covers that gap, plus problems the SLA never touches, such as a broken Conditional Access change or a failed Intune policy in your own tenant, which fall on your side of the [shared responsibility model](https://www.m365.fm/entity/shared-responsibility-model/).

## How do you build a Microsoft 365 business continuity plan?

Follow the four aspects Microsoft uses for enterprise business continuity planning: assessment, planning, capability validation, and communication and coordination.

| Step | What you produce | Key question |
|---|---|---|
| 1. Assessment | Business impact analysis (BIA) | Which processes can't wait? |
| 2. Planning | Dependency map and fallback procedures | What breaks if one service fails? |
| 3. Capability validation | Drill results and fixes | Does plan B actually work? |
| 4. Communication and coordination | Contact tree and alternative channels | How do people find out what to do? |

### Step 1: Rank your processes with a business impact analysis

A business impact analysis lists each business function, the services that support it and how critical it is. Microsoft's sample uses classifications such as mission critical, important and deferrable, and asks whether a workaround already exists.

One row per business function is enough:

| Business function | Microsoft 365 services used | Criticality | Workaround exists? |
|---|---|---|---|
| Payroll approvals | Power Automate, Exchange Online, Entra ID sign-in | Mission critical | Write it down: manual form plus phone sign-off |
| Client communication | Exchange Online, Teams | Mission critical | Write it down: Outlook on the web, mobile phones |
| Project archive site | SharePoint | Deferrable | Not needed |

Only the mission-critical tier needs a full fallback procedure.

### Step 2: Map the dependencies behind each critical process

A dependency map shows which shared components each process relies on. Microsoft calls these cascading dependency relationships. A Power Automate approval depends on sign-in, the data source, the connector and the network, not just on Power Automate.

Three components sit under almost everything in Microsoft 365:

1. **Identity.** Sign-in through [Microsoft Entra ID](https://www.m365.fm/entity/entra-id/) gates every workload.
2. **DNS.** A failing internal resolver can break all cloud services at once.
3. **The local network.** Firewalls and proxies produce the same "nothing works" symptom.

Give each an owner and a check. The guide on [telling an outage from a local problem](https://www.m365.fm/community/u/mirko-p/blog/is-microsoft-365-down-check-outage-or-local-problem/) covers the triage in detail.

### Step 3: Define a fallback for each critical process

A fallback is the documented way to finish the work without the failed component. Microsoft's service incident mitigation guidance gives concrete examples:

| If this fails | Microsoft's suggested mitigation |
|---|---|
| Teams client (files) | Teams files live in a SharePoint document library. Train users to open them in SharePoint |
| Teams conference calls | Set up a backup conferencing solution with a third-party provider |
| Outlook desktop (MAPI) | Users can still reach their mailbox in Outlook on the web or Outlook Mobile |
| OneDrive with Files On-Demand | Use the sync client policy to keep critical documents on the device, or train users on "Always keep on this device" |
| Federation or pass-through authentication | Enable password hash sync as a secondary, cloud-based sign-in method |
| VoIP phones | Keep PSTN-capable phones for operations staff and add mobile numbers to the directory |

For your own apps, the fallback is usually simple: a daily CSV export, a manual approval form, or a named person who signs off by phone. The [OneDrive sync client guide](https://www.m365.fm/community/u/mirko-p/blog/onedrive-sync-client-how-syncing-works/) explains how files stay available locally.

Plan for admin access too. Microsoft recommends at least two cloud-only [emergency access accounts](https://www.m365.fm/entity/emergency-access-accounts/) on the `.onmicrosoft.com` domain, excluded from Conditional Access policies that block sign-in and protected with phishing-resistant methods such as passkeys (FIDO2). For user sign-in, Microsoft describes contingency Conditional Access policies that stay in report-only mode until a disruption, and multiple authentication methods per user that rely on different channels.

### Step 4: Prepare communication that doesn't depend on Microsoft 365

Microsoft recommends an incident management system with parallel email, phone call and SMS notification, call trees that automatically engage a backup contact, and alternatives such as Viva Engage for emergency collaboration. Vet these channels and train users on them before a disruption.

For status, admins check **Health > Service health** in the Microsoft 365 admin center. If the admin center itself is unavailable, Microsoft points to its public service status page and the @MSFT365Status account on X.

Leadership needs a short update: what is broken, which fallback is active, and whether deadlines are affected.

## What should a Microsoft 365 business continuity plan include?

A usable plan fits on a few pages:

| Part | Content |
|---|---|
| Scope and owner | Covered processes and one named coordinator |
| Business impact analysis | Critical processes, their services and their criticality |
| Dependency map | Identity, DNS, network and services per process, with owners |
| Fallback procedures | Plan B per mission-critical process, plus emergency admin access |
| Communication plan | Contact tree, channels outside Microsoft 365, leadership update |
| Test log | Drill dates, time to invoke each fallback, fixes |

## How do you test a Microsoft 365 continuity plan?

Run drills that switch a real team to the fallback. Microsoft calls this capability validation: build a validation scenario for each process, prioritize the most important ones, train employees regularly, and feed post-incident reviews back into the plan.

Measure two numbers per drill:

- **Time to invoke the fallback.** From "service is down" to "team works on plan B."
- **Share of the test group that could work.** If half the users can't find the manual form, the plan isn't ready.

Microsoft also publishes Post Incident Reviews (PIRs) for major incidents in Service health. Check whether your plan would have covered each one.

Start with your three most critical processes, not the whole tenant.

## Where should you store a Microsoft 365 continuity plan?

Store it outside the services it protects. Microsoft recommends keeping online and offline copies of critical documentation, and hard copies for operations teams that are critical for recovery. Keep the contact tree, the emergency account procedure and the fallback steps somewhere that works without Microsoft 365 sign-in.

My rule of thumb: if a step in the plan begins with "open Teams" or "check the SharePoint site," write a second way to do it.

## Sources

- https://learn.microsoft.com/en-us/compliance/assurance/assurance-developing-your-ebcm-plan
- https://learn.microsoft.com/en-us/compliance/assurance/assurance-customer-and-cloud-partner-ebcm-responsibilities
- https://learn.microsoft.com/en-us/compliance/assurance/assurance-microsoft-365-mitigations
- https://learn.microsoft.com/en-us/azure/active-directory/authentication/concept-resilient-controls
- https://learn.microsoft.com/en-us/entra/identity/role-based-access-control/security-emergency-access
- https://learn.microsoft.com/microsoftteams/service-health
