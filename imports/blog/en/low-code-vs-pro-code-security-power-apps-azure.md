---
title: "Low-Code vs Pro-Code Security: Power Apps vs Custom Azure Apps"
summary: "Low-code vs pro-code security: Power Apps inherits platform guardrails, a custom Azure app makes you build them. Who owns which risk, and how apps leak data."
status: approved
publish: true
author: mirko-p
date: 2026-12-08
render: v2
topics: [power-apps, power-platform, governance, managed-environments, azure, compliance]
video: bSWFuzKsWcs
video_title: "Is Your PowerApp Leaking Data? Hidden Governance Gaps Explained"
video_date: 2026-11-30
keypoints:
  - "In every cloud model the customer keeps responsibility for data, endpoints, accounts and access management. Low-code does not hand that to Microsoft."
  - "Power Apps and Power Automate don't give users access to data they can't already reach. Leaks come from connections, sharing and data policies."
  - "An implicitly shared connection runs on the maker's credentials, and users can build new apps on it that ignore your in-app filters."
  - "Managed Environments add Limit sharing, data policies, IP Firewall, solution checker and usage insights. Existing shares are not removed."
  - "A custom Azure app has no tenant-wide connector policy. Egress rules, logging and audit evidence are yours to design and keep."
  - "Rule of thumb: standard Microsoft 365 workloads fit Power Apps; regulated, custom or legacy-heavy workloads usually justify pro-code."
faq:
  - q: "Is client-side filtering in a canvas app a security boundary?"
    a: "No. Microsoft states that you can't rely on filtering or other client-side operations to secure data. Filter on the server instead, for example with Dataverse security roles or SQL Server row-level security, and authenticate users with Microsoft Entra ID so the data source sees who is asking."
  - q: "Do Microsoft's ISO reports cover my Power App?"
    a: "They explain Microsoft's implementation of controls for its cloud services and are published in the Service Trust Portal. They don't cover how you configured your app, which connectors it uses or where it sends data. Microsoft calls compliance a shared responsibility, so you still document your own controls."
  - q: "Do sharing limits remove access that users already have?"
    a: "No. Limit sharing in a Managed Environment applies when someone tries to share. Users who had access before the rule keep it, and apps that break the rule can only be unshared. It can take up to an hour for the rule to take effect."
  - q: "Where does Power Platform store my app data?"
    a: "Power Platform stores customer data in the tenant's home geography unless you deploy environments in other regions, and data otherwise stays in its original source, such as Dataverse or SharePoint. Once an app copies data through a connector to an external service, that service's location applies, so check every connector target against your residency rules."
  - q: "Is a custom Azure app always more work to secure than a Power App?"
    a: "Not always. On PaaS services such as App Service, Microsoft manages the operating system and middleware. You still own application code, configuration, identity, network rules and the evidence for each, which is usually more work than a governed Power Platform environment."
---

In low-code vs pro-code security, neither option is safer by default. Power Apps inherits platform controls such as encryption, data policies and sharing limits, while a custom Azure app makes you design and prove every control yourself. Both leak data when nobody owns the configuration. The difference is how much your team has to build.

The usual Power Apps leak doesn't come from a platform flaw. It comes from a maker who ships fast, connects SharePoint to an external service, shares the app with everyone and moves on. A pro-code team rarely ships that fast, because networking, identity and release gates slow it down. That delay acts as a review.

## Who is responsible for security in Power Apps vs a custom Azure app?

The customer always owns data, endpoints, accounts and access management. What changes between models is who runs the layers underneath.

Microsoft's shared responsibility model states this for every deployment type: you're responsible for data classification, data protection, encryption decisions and data governance compliance, and for user accounts and access controls. Power Apps sits close to the SaaS end, where Microsoft manages network security, operating systems and middleware. A custom app on Azure App Service is PaaS, where Microsoft manages the OS but you own application configuration, code security and application-level network controls. On virtual machines (IaaS) you own the OS as well.

| Layer | Power Apps (low-code) | Custom app on Azure PaaS | Custom app on Azure IaaS |
|---|---|---|---|
| Data, identities, configuration | You | You | You |
| Application code and logic | Shared (you own app config) | Shared (you own the code) | You |
| Network controls | Microsoft, plus IP Firewall and VNet options | Shared | You |
| Operating system and runtime | Microsoft | Microsoft | You |
| Encryption at rest and in transit | Default, Microsoft-managed keys | Service defaults, you verify and configure | You configure |
| Tenant-wide connector rules | Data policies | None, you build egress rules | None |

Rule of thumb: if your team can't name who patches, who answers an incident and who produces audit evidence, the model you picked doesn't matter yet.

## How can a Power App leak data?

A Power App leaks data through its connections, its sharing and its connector mix, not through the platform. Microsoft states that Power Apps and Power Automate don't give users access to data they don't already have.

The three gaps I see most often:

1. **Implicitly shared connections.** With SQL Server authentication, end users run the app with the maker's credentials. Microsoft warns that users can then build new apps on that connection, and any filters or read-only limits in your app no longer apply. Microsoft recommends secure implicit connections, revoking shared connections and server-side filtering. Admins can use the CoE Starter Kit to report apps that still use implicitly shared connections.
2. **Oversharing.** An app shared with a large security group or with everyone spreads that connection to people who never needed it.
3. **Unchecked connector combinations.** In the default environment, every user in the tenant has the Environment Maker role, so anyone can connect business data to an external service unless a data policy blocks it.

For record-level controls inside Dataverse, see [record-level security for canvas apps](https://www.m365.fm/community/u/mirko-p/blog/canvas-apps-record-level-security-dataverse-beyond-roles/).

## Low-code vs pro-code security controls: what do you get out of the box?

Power Platform gives admins tenant-wide guardrails. A custom app gives you none until you build them.

Data policies classify connectors as Business or Non-Business and can block most connectors entirely, so a blocked combination simply fails for every maker. When a policy suspends a flow, [find the policy that caused it](https://www.m365.fm/community/u/mirko-p/blog/power-automate-flow-suspended-dlp-violation-find-the-policy/) before you loosen anything. [Managed Environments](https://www.m365.fm/entity/managed-environments/) add more controls, including Limit sharing, weekly usage insights, solution checker, IP Firewall, customer-managed keys, Lockbox and Virtual Network support. Managed Environments are an entitlement of standalone Power Apps, Power Automate, Copilot Studio, Power Pages and Dynamics 365 licenses.

The trade-off is precision. A broad policy that blocks one risky integration can also block one your business needs. The usual fix is a separate environment with its own policy.

In a custom Azure app, you have to build the same protection yourself: Azure Firewall or network egress rules, managed identities, logging and token validation. You can cover any edge case, but every safeguard needs testing and maintenance.

## How does compliance evidence differ between low-code and pro-code?

Low-code lets you point to Microsoft's published attestations for the platform. Pro-code makes you produce the evidence for your own controls.

Microsoft publishes ISO reports and other audit documents for its cloud services in the Service Trust Portal, and Power Platform encrypts persisted data by default with Microsoft-managed keys and encrypts incoming HTTP traffic with TLS 1.2 or higher. Those cover the platform, not your app. Microsoft calls compliance "a shared responsibility of cloud service providers and their customers" and expects you to identify which controls apply to your business.

My recommendation: map every app component (UI, storage, connectors, external APIs) and mark whether the control and its evidence come from Microsoft or from your team. For a Power App the list is short. For a custom Azure app it includes logs, alert history and key rotation records you must keep.

Data residency deserves its own line. Power Platform stores customer data in the tenant's home geography unless you deploy environments in other regions, and data otherwise stays in its source. Once a connector copies records to a third-party CRM, that vendor's location applies.

## When should you choose low-code or pro-code?

Choose by workload, not by preference. Many organizations run both.

| Workload | Better fit | Why |
|---|---|---|
| Team tracker, approvals, forms on Microsoft 365 data | Power Apps | Entra ID sign-in, data policies and platform attestations come with it |
| Client onboarding with Teams, SharePoint and Dataverse | Power Apps in a Managed Environment | Standard services, sharing limits, documented controls |
| Integration with a legacy ERP without a connector | Pro-code API layer, Power Apps front end optional | You need custom code either way |
| Regulated core system with custom logging and encryption | Pro-code on Azure | Full control, and you can prove each control |

Before you commit, list your three most important systems that aren't Microsoft 365 and check whether a maintained connector or a published API exists. If none does, plan developer effort whichever path you choose.

## Sources

- https://learn.microsoft.com/en-us/azure/security/fundamentals/shared-responsibility
- https://learn.microsoft.com/en-us/power-platform/admin/governance-considerations
- https://learn.microsoft.com/en-us/power-apps/maker/canvas-apps/connections/sql-server-security
- https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-overview
- https://learn.microsoft.com/en-us/power-platform/admin/managed-environment-sharing-limits
- https://learn.microsoft.com/en-us/power-platform/guidance/adoption/compliance
- https://learn.microsoft.com/en-us/power-platform/admin/security/data-storage
- https://learn.microsoft.com/power-platform/admin/security/faqs
