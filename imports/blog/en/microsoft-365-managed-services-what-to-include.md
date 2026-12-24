---
title: "Microsoft 365 Managed Services: What Should Be Included?"
summary: "Microsoft 365 managed services should cover security, identity, Teams and SharePoint, backup, licenses and Copilot readiness with limited admin access."
status: approved
publish: true
author: mirko-p
date: 2026-12-25
render: v2
topics: [microsoft-365-lighthouse, secure-score, conditional-access, sharepoint-site-lifecycle, microsoft-365-backup, copilot-governance]
video: nTjS-q80wp0
video_title: "Microsoft 365 Business Models: 5 High Income Strategies Beyond Consulting"
video_date: 2026-12-05
keypoints:
  - "Microsoft 365 managed services are recurring operations with named owners and evidence, while a project ends when an agreed deliverable is accepted."
  - "Under Microsoft's shared responsibility model, the customer always retains responsibility for data, endpoints, accounts and access management."
  - "A GDAP relationship lasts at most two years, and one that includes the Global Administrator role can't be auto-extended."
  - "Microsoft 365 Lighthouse requires customer tenants to have no more than 2,500 licensed users; other tenants get only a limited set of features."
  - "Microsoft says Secure Score isn't an absolute measurement of how likely a breach is, so it shouldn't be a provider's only success measure."
  - "SharePoint Advanced Management can detect inactive and ownerless sites; the customer should still decide the exceptions."
faq:
  - q: "Can a managed service provider work in my tenant without Global Administrator?"
    a: "For many routine tasks, yes. Microsoft's role guidance maps tasks to narrower roles, such as License Administrator for assigning licenses and Password Administrator for resetting a non-admin's password. The same page lists Global Administrator for only two tasks: updating a privileged admin's user principal name and updating user settings. I'd ask for time-bound elevation when one of those comes up."
  - q: "Does Microsoft 365 Lighthouse cost extra for customers?"
    a: "No. Microsoft says no additional costs are associated with using Lighthouse to manage multiple customer tenants. It is available to partners in the Cloud Solution Provider program, and customers don't need to enroll in that program. Some pages depend on what the customer already owns: reports on risky users and multifactor authentication need Microsoft Entra ID P1 or later in the customer tenant."
  - q: "What happens to the provider's access when the contract ends?"
    a: "I recommend ending it actively instead of waiting for the end date. In the Microsoft 365 admin center, the customer opens Partner relationships, selects the partner and chooses Remove roles. Removing GDAP doesn't end the reseller relationship, so agree separately on what happens to subscriptions bought through that partner. Also check for accounts and app registrations created during the service."
  - q: "Will our Conditional Access policies affect the provider's technicians?"
    a: "They can. Microsoft warns that policies aimed at external users might interfere with service provider access such as GDAP. Conditional Access has its own external user type called Service provider user, so you can include or exclude partner technicians deliberately. I'd test the policy with the provider before enforcing it."
  - q: "Do companies with an internal IT team need a managed service?"
    a: "Not necessarily, in my view. If your team already completes the recurring checks, keeps evidence and has cover for absences, a one-time review may be enough. A split model also works: the provider runs monitoring and reporting while your team keeps business approvals. Write down who owns each task, because shared ownership without names leaves gaps."
---

Microsoft 365 managed services should include six recurring areas: a security baseline, identity and Conditional Access, Teams and SharePoint lifecycle, backup with restore tests, license optimization and Copilot readiness. Each area needs an owner, a schedule and evidence. The provider works through limited admin roles, while the customer keeps the decisions about data, access and risk.

## What are Microsoft 365 managed services?

Microsoft 365 managed services are the ongoing operation of a customer's tenant by an outside provider, usually a managed service provider (MSP). A tenant is the customer's own instance of Microsoft 365.

Microsoft runs the cloud platform, and the provider can't take over accountability: in Microsoft's shared responsibility model, the customer always retains responsibility for data, endpoints, accounts and access management.

## What should Microsoft 365 managed services include?

A complete service names the provider's recurring work, the customer's decisions and the evidence for each area. The split below is my recommendation, not a Microsoft standard. User support can be part of the contract too, with its own limits.

| Area | Provider does regularly | Customer decides | Evidence to ask for |
|---|---|---|---|
| Security baseline | Reviews Secure Score actions and configuration changes | Which risks to accept | Actions closed, exceptions with an owner |
| Identity | Checks MFA coverage, admin roles and Conditional Access | Who gets access | Policy change log, list of privileged accounts |
| Teams and SharePoint | Finds inactive and ownerless workspaces | Keep, archive or delete | Workspaces resolved |
| Backup | Monitors protection and tests restores | What to protect and for how long | Date and result of the last restore test |
| Licenses | Flags unused and overlapping licenses | What to remove or downgrade | Licenses reclaimed |
| Copilot readiness | Reviews oversharing and stale content | Who may see what | High-risk sites fixed |

### Security baseline and Secure Score

A security baseline is the agreed set of settings the tenant should have. [Microsoft Secure Score](https://www.m365.fm/entity/secure-score/) lists recommended actions, but Microsoft says it "isn't an absolute measurement" of how likely a breach is. Pair it with [configuration drift detection](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-configuration-drift-detect-and-fix/).

### Identity and Conditional Access

Microsoft recommends blocking legacy authentication protocols that don't support multifactor authentication (MFA). Its guidance starts the policy in report-only mode and excludes emergency access accounts. I'd expect the provider to review the affected sign-ins before switching it on.

### Teams and SharePoint lifecycle

My minimum: every workspace has an owner and a review date. SharePoint Advanced Management offers policies for site ownership, inactive sites and attestation, which is a periodic confirmation that a site is still needed. If you configure it, unanswered notifications can lead to read-only mode or archiving. These features need a qualifying base subscription plus one of three things: an assigned Microsoft Copilot license, the paid add-on or Microsoft 365 E7. For Teams, use this [governance audit checklist](https://www.m365.fm/community/u/mirko-p/blog/teams-governance-audit-checklist/).

### Backup, licenses and Copilot readiness

- **Backup:** Name what is covered. Microsoft 365 Backup lists SharePoint sites, OneDrive accounts, Exchange mailboxes and, in preview, Microsoft Entra objects. Teams chats aren't on that list; see [what the service covers and misses](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-backup-what-it-covers-costs-misses/).
- **Licenses:** I'd review leavers, inactive users and overlapping plans monthly.
- **Copilot readiness:** Microsoft's preparation guide starts with a content management assessment that flags potentially overshared, inactive and ownerless sites. Microsoft advises rerunning it every 30 days, which suits a managed service.

## How should an MSP access your tenant?

An MSP should use granular delegated admin privileges (GDAP). GDAP gives partner staff specific Microsoft Entra roles in the customer tenant for a limited time, once a Global Administrator at the customer approves the request.

I'd check four points:

1. **Match roles to tasks.** Microsoft's list names License Administrator for assigning licenses and Service Support Administrator for support tickets.
2. **Avoid standing Global Administrator.** A GDAP relationship with that role can't be auto-extended.
3. **Plan the end date.** The maximum duration is two years. Auto-extend, if enabled, adds six months at a time. An expired relationship can't be restored.
4. **Separate and elevate.** Providers can use separate security groups per customer and Privileged Identity Management for just-in-time access to powerful roles.

### What Microsoft 365 Lighthouse adds

[Microsoft 365 Lighthouse](https://www.m365.fm/entity/microsoft-365-lighthouse/) is Microsoft's portal for managing many customer tenants. It offers a default security baseline for small and medium-sized businesses and views of risky sign-ins and device compliance.

The provider must be in the Cloud Solution Provider (CSP) program. The customer tenant needs delegated access, a qualifying subscription, no more than 2,500 licensed users and the same geographic region as the partner. Other tenants get only limited features.

### Why DAP is a warning sign

Microsoft's Lighthouse requirements still mention the older delegated administrative privileges (DAP), but Microsoft is retiring DAP and moving partners to GDAP. If a provider asks for DAP or a shared Global Administrator account, I'd treat that as a reason to stop and ask questions.

## What is the difference between a project and a managed service?

A Microsoft 365 project ends when an agreed deliverable is accepted, while a managed service handles risks that return. Many areas need both.

| Project | Managed service that follows |
|---|---|
| Design and roll out Conditional Access | Review exceptions, new apps and policy changes |
| Clean up old SharePoint sites | Handle inactive and ownerless sites each month |
| Set up backup policies | Monitor protection and test restores |
| Prepare a Copilot pilot | Repeat the oversharing review |

My rule of thumb: if nobody can name what will be checked next month, it's a project with a support contract, not a managed service.

## What is not included in Microsoft 365 managed services?

I'd exclude anything the provider can't control or shouldn't decide:

- **Guarantees of "no breaches" or "full compliance".** Promise checks, response times and evidence instead.
- **Business approvals.** Data owners decide who may see a file, not the help desk.
- **Migrations, custom development and AI agents.** Scope them separately.
- **Unlimited requests.** Define what counts as support, a change or a project.

## How do you measure a Microsoft 365 managed service?

Measure finished work and remaining risk, not tickets or hours. I'd ask for five numbers each month:

1. Privileged accounts, and how many hold permanent roles.
2. Users and sign-ins outside the MFA policy, with a reason for each exception.
3. Ownerless or inactive workspaces found and resolved.
4. Days since the last successful restore test.
5. Open security actions by age, including risks the customer accepted.

## How do you choose a Microsoft 365 managed service provider?

Ask for proof of the routine before you compare prices: a sample monthly report, the exact GDAP roles with a reason for each, the last restore test and the exit procedure. If you buy licenses through the same partner, see [what the CSP program means for customers](https://www.m365.fm/community/u/mirko-p/blog/microsoft-csp-program-explained-for-customers/).

## Sources

- [Shared responsibility in the cloud (Microsoft Learn)](https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility)
- [GDAP frequently asked questions (Microsoft Learn)](https://learn.microsoft.com/en-us/partner-center/customers/gdap-faq)
- [Customer approval of a GDAP request (Microsoft Learn)](https://learn.microsoft.com/en-GB/partner-center/gdap-customer-approval)
- [GDAP least-privileged roles by task (Microsoft Learn)](https://learn.microsoft.com/en-us/partner-center/customers/gdap-least-privileged-roles-by-task)
- [GDAP migration FAQ for customers (Microsoft Learn)](https://learn.microsoft.com/en-us/partner-center/customers/gdap-migration-faq)
- [Extend granular delegated admin privileges (Microsoft Learn)](https://learn.microsoft.com/en-us/partner-center/customers/expiring-gdap-relationships-and-auto-extend-gdap)
- [Customer termination of a GDAP relationship (Microsoft Learn)](https://learn.microsoft.com/en-us/partner-center/customers/gdap-customer-terminate)
- [Overview of Microsoft 365 Lighthouse (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/lighthouse/m365-lighthouse-overview)
- [Microsoft 365 Lighthouse FAQ (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/lighthouse/m365-lighthouse-faq?view=o365-worldwide)
- [Requirements for Microsoft 365 Lighthouse (Microsoft Learn)](https://learn.microsoft.com/microsoft-365/lighthouse/m365-lighthouse-requirements)
- [Microsoft Secure Score (Microsoft Learn)](https://learn.microsoft.com/defender-xdr/microsoft-secure-score)
- [Block legacy authentication with Conditional Access (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/conditional-access/policy-block-legacy-authentication)
- [Conditional Access: users and groups (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/conditional-access/concept-conditional-access-users-groups)
- [SharePoint site lifecycle management (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/site-lifecycle-management)
- [SharePoint Advanced Management prerequisites (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/sharepoint-advanced-management-prerequisites)
- [Get ready for Copilot with SharePoint Advanced Management (Microsoft Learn)](https://learn.microsoft.com/en-us/sharepoint/get-ready-copilot-sharepoint-advanced-management)
- [Overview of Microsoft 365 Backup (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/backup/backup-overview?view=o365-worldwide)
