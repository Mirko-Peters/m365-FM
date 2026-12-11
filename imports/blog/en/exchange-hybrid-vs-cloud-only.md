---
title: "Exchange Hybrid vs Cloud-Only: Which Setup Should You Choose?"
summary: "Exchange hybrid vs cloud-only: cloud-only keeps every mailbox in Exchange Online, hybrid links on-premises Exchange to it. When each fits and what hybrid needs."
status: approved
publish: true
author: mirko-p
date: 2026-12-12
render: v2
topics: [exchange-hybrid-deployment, exchange-online, exchange-server, entra-connect, migration-cutover]
video: yvWL0P3etUo
video_title: "Microsoft Exchange Online Explained: Email, Sync & Shared Mailboxes"
video_date: 2026-12-04
keypoints:
  - "A cloud-only Exchange setup keeps every mailbox in Exchange Online, so there is one environment to manage and no on-premises Exchange server to patch."
  - "An Exchange hybrid deployment links on-premises Exchange and Exchange Online with a shared domain, a unified global address list, free/busy sharing and mailbox moves in both directions."
  - "Hybrid requires Active Directory synchronization with Microsoft Entra Connect or cloud sync, and at least one on-premises Exchange server with the Mailbox role."
  - "Rich coexistence features such as free/busy and MailTips need the dedicated Exchange hybrid app in Microsoft Entra ID and a supported Exchange build."
  - "A cutover migration moves up to 2,000 mailboxes, but Microsoft recommends 150 or fewer, and directory synchronization must be turned off first."
faq:
  - q: "Can I go from hybrid to cloud-only later?"
    a: "Yes. Once all mailboxes and public folders are in Exchange Online, you can decommission most on-premises Exchange servers. If you keep directory synchronization, you still need a way to manage recipients, either one remaining Exchange server, the Exchange Management Tools, or a transfer of the source of authority for Exchange attributes to the cloud."
  - q: "Do I need a Microsoft 365 license for on-premises mailboxes in hybrid?"
    a: "Microsoft Learn says you need a license for each mailbox that is migrated to or created in Exchange Online. Hybrid itself is supported in Business Basic, Business Standard, Enterprise, Government, Academic and Midsize plans, but not in Microsoft 365 Apps for business or Home plans."
  - q: "Can I uninstall the last Exchange server after moving to Exchange Online?"
    a: "Only if you no longer need directory synchronization for recipient management, which is Scenario 1 in Microsoft's decommissioning guide. If you manage recipients with the Exchange Management Tools, Microsoft says do not uninstall the last server: shut it down, run the cleanup script and reformat it, because uninstalling removes information from Active Directory the tools depend on."
  - q: "Does hybrid change how spam filtering works?"
    a: "Mailboxes in Exchange Online get built-in anti-malware and anti-spam protection. If you route inbound mail for on-premises mailboxes through Microsoft 365, Microsoft notes that you might need more licenses for the Built-in security add-on for on-premises mailboxes."
---

Exchange hybrid vs cloud-only comes down to where your mailboxes live. Cloud-only means every mailbox sits in Exchange Online and Microsoft runs the whole mail path. Hybrid means some mailboxes stay on your own Exchange servers while others move to Exchange Online, and both sides act like one organization. Choose cloud-only unless a concrete requirement forces a coexistence phase.

## What is the difference between Exchange hybrid and cloud-only?

A cloud-only deployment has one environment: Exchange Online. A hybrid deployment has two, on-premises Exchange and Exchange Online, connected so users barely notice the split.

Microsoft Learn describes an Exchange hybrid deployment as the ability to extend an existing on-premises Exchange organization to the cloud. The features that make the two sides feel like one are:

- Mail routing with a shared domain namespace, for example @contoso.com on both sides
- A unified global address list (GAL), so colleagues find each other wherever their mailbox lives
- Free/busy and calendar sharing between both organizations
- Mailbox moves to Exchange Online and, if needed, back to on-premises
- One Outlook on the web URL, plus message tracking, MailTips and multi-mailbox search across both sides

Cloud-only needs none of that plumbing. There is no Exchange server to patch, no certificate on an on-premises endpoint, and only one place to look when mail goes missing. If you are new to the service itself, start with [what Exchange Online is and how its mailboxes and limits work](https://www.m365.fm/community/u/mirko-p/blog/what-is-exchange-online-mailboxes-mail-flow-and-limits/).

## Exchange hybrid vs cloud-only at a glance

| | Cloud-only | Exchange hybrid |
|---|---|---|
| Where mailboxes live | All in Exchange Online | Some on-premises, some in Exchange Online |
| On-premises Exchange server | Not needed | At least one server with the Mailbox role |
| Directory synchronization | Optional | Required (Microsoft Entra Connect or cloud sync) |
| Shared GAL and free/busy | Native, one directory | Yes, via hybrid configuration |
| Mailbox moves back on-premises | No | Supported |
| Setup and migration tool | None for a new tenant; for an existing mail system, a cutover or IMAP migration batch in the Exchange admin center (directory sync off for cutover) | Hybrid Configuration wizard (HCW), then remote move migration batches |
| Ongoing work | Exchange Online only | Two environments, updates, certificates, the link between them |
| Typical use | Small and mid-size companies, new tenants | Staged migrations, long coexistence, on-premises dependencies |

My rule of thumb: hybrid is a bridge, not a destination. If you cannot name the requirement that keeps a mailbox on-premises, you probably do not need hybrid.

## When does an Exchange hybrid deployment make sense?

Hybrid makes sense when you cannot move all mailboxes at once, or when something on-premises still depends on Exchange.

- **Size of the move.** A cutover migration moves a maximum of 2,000 mailboxes, and Microsoft recommends migrating 150 or fewer that way. Above that, a staged move through hybrid is the usual path.
- **On-premises dependencies.** Applications that relay mail through on-premises Exchange, or users who need on-premises public folders, keep a server in play. Microsoft's decommissioning guide recommends against removing Exchange and the hybrid configuration in that scenario.
- **Directory synchronization is already in place.** If users are synced from Active Directory, most recipient properties have to be managed on-premises anyway, so hybrid tooling is the natural fit.

## Do you need Exchange hybrid to migrate to Exchange Online?

No. Hybrid is one migration path, not a requirement. For an existing mail system you can also run a cutover or IMAP migration batch in the Exchange admin center and land directly on cloud-only. A cutover migration needs directory synchronization turned off first and handles up to 2,000 mailboxes, with 150 or fewer recommended. Hybrid is the path for larger or slower moves, because it lets mailboxes move in batches while users keep a shared GAL and free/busy.

## What does Exchange hybrid require?

Hybrid needs directory synchronization, at least one on-premises Exchange server, a public certificate and a supported Microsoft 365 plan. The Hybrid Configuration wizard then sets up the connection.

According to Microsoft Learn's hybrid prerequisites:

- **Directory sync:** Microsoft Entra Connect or cloud sync must synchronize Active Directory with Microsoft Entra ID. Microsoft Learn's hybrid overview notes that a server running Microsoft Entra Connect performs this sync every 30 minutes.
- **Exchange server:** For Exchange 2016 or newer, at least one server running the Mailbox role, on the latest cumulative update (CU) or the one before it.
- **Certificate:** A certificate from a trusted public certificate authority. Self-signed certificates are not supported for Exchange services in hybrid.
- **Network:** TCP 25 for mail flow and TCP 443 for Autodiscover, EWS, mailbox migrations and the Graph API endpoint.
- **Licensing:** Hybrid is supported in Business Basic, Business Standard, Enterprise, Government, Academic and Midsize plans. Microsoft 365 Apps for business and Home plans do not support it.

There is one newer requirement that catches existing hybrid setups. Rich coexistence features, meaning free/busy, MailTips and profile photos, now need a dedicated Exchange hybrid app in Microsoft Entra ID. Since October 31, 2025, EWS access through the old shared service principal has been permanently blocked. Microsoft also requires supported builds: Exchange Server SE RTM, Exchange Server 2019 CU14 or CU15 with the April 2025 Hotfix Update, or Exchange Server 2016 CU23 with the April 2025 Hotfix Update. Only Exchange Server SE with the May 2026 Hotfix Update supports the Graph API-based hybrid flow. Exchange Server 2016 and Exchange Server 2019 both reached the end of extended support in October 2025, so a hybrid you keep for years should run on Exchange Server SE.

If you are already seeing the side effects of a half-finished hybrid, read [what happens when a user has a mailbox both on-premises and in Exchange Online](https://www.m365.fm/community/u/mirko-p/blog/hybrid-user-has-mailbox-on-premises-and-in-exchange-online/).

## How do you move from hybrid to cloud-only?

Move every mailbox and public folder to Exchange Online first, then decide how you will manage recipients. That second decision determines whether any Exchange server can go away.

Microsoft's decommissioning guide is blunt about the reason: when a user is synchronized from on-premises, "you can't manage most user properties from Exchange Online". It describes three paths:

1. **No directory sync needed.** If all users will be managed in Microsoft 365, you can disable directory synchronization and uninstall Exchange after updating MX and Autodiscover and removing the hybrid connectors.
2. **Keep directory sync.** You can remove most servers but keep one (OK) or two (better) for recipient management. Alternatively, install the Exchange Management Tools and shut down the last server, or transfer the source of authority for Exchange attributes to the cloud.
3. **Still need SMTP relay or on-premises public folders.** Keep Exchange and the hybrid configuration.

One firm rule: never uninstall the last Exchange server on a whim. Microsoft states that uninstalling it removes information from Active Directory that the management tools depend on, and the cleanup script cannot be undone.

## Which setup should a small company choose?

A small company without on-premises dependencies should choose cloud-only. One environment, one admin model and no server hardware make daily operations easier, and the video makes the same point.

My recommendation: for roughly 150 mailboxes or fewer, no directory synchronization you need to keep and no applications relaying through Exchange, plan a cutover migration straight to cloud-only. Pick hybrid when you need months of coexistence, when mailboxes must move back, or when a sync-based identity model is staying anyway. Also plan mail security for the coexistence phase. Our guide to [hybrid mail security with Exchange Online Protection](https://www.m365.fm/community/u/mirko-p/blog/exchange-online-protection-and-hybrid-mail-security-explained/) covers MX choices and filtering. Background on the building blocks is in the [Exchange hybrid deployment](https://www.m365.fm/entity/exchange-hybrid-deployment/) entry.

## Sources

- [Exchange Server hybrid deployments (Microsoft Learn)](https://learn.microsoft.com/exchange/exchange-hybrid)
- [Hybrid deployment prerequisites (Microsoft Learn)](https://learn.microsoft.com/exchange/hybrid-deployment-prerequisites)
- [Deploy dedicated Exchange hybrid app (Microsoft Learn)](https://learn.microsoft.com/Exchange/hybrid-deployment/deploy-dedicated-hybrid-app)
- [How and when to decommission your on-premises Exchange servers in a hybrid deployment (Microsoft Learn)](https://learn.microsoft.com/en-us/exchange/decommission-on-premises-exchange)
- [Manage recipients in Exchange Hybrid environments using Management tools (Microsoft Learn)](https://learn.microsoft.com/en-us/exchange/manage-hybrid-exchange-recipients-with-management-tools)
- [Perform a cutover migration to Microsoft 365 (Microsoft Learn)](https://learn.microsoft.com/en-us/exchange/mailbox-migration/cutover-migration-to-office-365)
- [Exchange Server 2019 lifecycle (Microsoft Learn)](https://learn.microsoft.com/en-us/lifecycle/products/exchange-server-2019)
- [Exchange Server 2016 lifecycle (Microsoft Learn)](https://learn.microsoft.com/en-us/lifecycle/products/exchange-server-2016)
