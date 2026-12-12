---
title: "Microsoft 365 Tenant-to-Tenant Migration: What Moves, What Breaks"
summary: "A Microsoft 365 tenant-to-tenant migration moves users, mail, OneDrive and sites to a new tenant. What native tools move, what breaks, why the domain goes last."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [tenant-to-tenant-migration, exchange-online, onedrive, custom-domain, migration-coexistence]
video: SPRfDWYDeew
video_title: "Microsoft 365 Tenant-to-Tenant Migration: A Plain English Guide"
video_date: 2026-12-04
keypoints:
  - "A Microsoft 365 tenant-to-tenant migration moves users and their data from one Microsoft 365 tenant to another, typically after a merger, acquisition or divestiture."
  - "Microsoft's cross-tenant tools move content, not identities: user accounts must exist in the target tenant before mailboxes or OneDrive can move."
  - "Cross-tenant mailbox migration moves email, contacts, calendar, tasks and notes, but not Teams chat folder content or mailbox signatures."
  - "Cross-tenant OneDrive and SharePoint moves are one-time moves that leave a redirect at the source; incremental and delta passes are not possible."
  - "A custom domain can be verified in only one Microsoft Entra tenant, so it must be removed from the source before the target can add it."
  - "Power Platform tenant-to-tenant migration supports only production and sandbox environments; connections, custom connectors and gateways must be reconfigured."
faq:
  - q: "How long does a Microsoft 365 tenant-to-tenant migration take?"
    a: "There is no fixed duration. Microsoft lists factors such as the number of users and mailbox sizes, the volume of OneDrive and SharePoint content, mailboxes on hold and network bandwidth. Most projects move users in waves over weeks or months, with a short cutover window at the end."
  - q: "Do I need special licenses for a tenant-to-tenant migration?"
    a: "Yes, for Microsoft's native tools. Cross-tenant mailbox and OneDrive moves require a Cross-Tenant User Data Migration license, a one-time per-user license that can be assigned to the source or target user. Microsoft states that it doesn't offer exceptions. Cross-tenant SharePoint site moves use separate licenses per 100 GB of data moved and are currently available only to Enterprise Agreement customers."
  - q: "Can users keep their email address after the move?"
    a: "Yes, but only after the domain moves. Because only one tenant can own a domain, migrated users carry addresses from the target tenant's domains until the custom domain is removed from the source and verified in the target. Plan the domain switch as its own step in the cutover."
  - q: "Is cross-tenant synchronization a migration tool?"
    a: "No. Microsoft states that cross-tenant synchronization isn't a migration tool, because synchronized users still authenticate against the source tenant. It creates B2B users in the target tenant and is useful for collaboration during coexistence, not for moving data."
  - q: "What happens to mailboxes that are on litigation hold?"
    a: "They don't move. Microsoft documents that mailboxes on any type of hold aren't migrated and the move is blocked. Review holds with your legal and compliance team early, because releasing a hold is a business decision, not a technical one."
---

A Microsoft 365 tenant-to-tenant migration moves users, mailboxes, OneDrive files, SharePoint sites and Teams chats from one Microsoft 365 tenant to another, usually after a merger, acquisition or divestiture. Mail and files move with Microsoft's native tools. Teams wiring, permissions, app connections and the custom domain need separate planning and often manual work.

## What is a Microsoft 365 tenant?

A tenant is your organization's own instance of Microsoft 365, tied to one Microsoft Entra ID directory. Users, mailboxes, OneDrive accounts, SharePoint sites, Teams and verified domains all belong to exactly one tenant.

That boundary is what makes the migration hard. Two tenants share nothing by default. When two companies merge, or one business unit leaves, someone has to carry each workload across the boundary piece by piece.

Microsoft groups the typical triggers into four scenarios: merger or acquisition, divestiture or spin-off, consolidation of several tenants, and internal reorganization.

## What moves in a tenant-to-tenant migration?

Mailboxes, OneDrive accounts and SharePoint sites can move with Microsoft's own tools. Teams chats and meetings can move with Microsoft's orchestrated migration, which is currently in preview. Identities never move on their own.

| Workload | Microsoft tool | What moves | Main limits |
|---|---|---|---|
| User accounts | None (you create them) | Nothing; tools move content, not identities | Users must exist in the target first |
| Exchange mailboxes | Cross-tenant mailbox migration (Exchange Online PowerShell, MRS) | Email, contacts, calendar, tasks, notes | Mailboxes on hold are blocked; no Teams chat folder content, no signatures |
| OneDrive | Cross-tenant OneDrive migration (SharePoint Online PowerShell) | Files, with a redirect left at the source | One-time move, max 5 TB or 1 million items per account |
| SharePoint sites | Cross-tenant SharePoint migration | Site content, with a redirect left at the source | Enterprise Agreement customers only; no delta passes |
| Teams chats and meetings | Tenant-to-tenant migration with orchestrator | Chats and meetings | Preview; meeting migration fails without a successful mailbox migration |
| Power Platform | Tenant-to-tenant environment migration | Production and sandbox environments | Connections, custom connectors and gateways must be reconfigured |

**Identity goes first.** Microsoft's orchestrator documentation says the migration "moves content, not identities". For mailboxes, each user must already exist in the target tenant as a MailUser with matching attributes such as the ExchangeGUID, or the move fails. After a successful move, the source mailbox is converted to a MailUser that routes mail to the new tenant.

**Mail and files follow.** Cross-tenant OneDrive and SharePoint moves are "one and done". The content is moved, not copied, and a redirect at the old location keeps existing links working. You can't run a second delta pass, so the cutover date for each account is final.

**Licenses are required.** Mailbox and OneDrive moves require a Cross-Tenant User Data Migration license, a one-time fee per user. Microsoft doesn't offer exceptions.

## What breaks in a Microsoft 365 tenant-to-tenant migration?

What breaks is rarely the data itself. It is the wiring around the data: shared Teams content, permissions, app connections and automations.

- **Teams and channels.** The orchestrated user migration doesn't move shared data. Microsoft states that "Teams and Channels or SharePoint Sites" remain in the source tenant and need their own workstream.
- **Teams chat in the mailbox.** The native mailbox move doesn't migrate Teams chat folder content. Chat history needs the orchestrator or a third-party tool.
- **Delegates and shared mailboxes.** Cross-tenant mailbox and calendar permissions aren't supported, so Microsoft advises moving principals and their delegates in the same batch.
- **Microsoft 365 Groups.** The cross-tenant mailbox migration feature doesn't support migrating Microsoft 365 Groups.
- **Power Automate and Power Apps.** Flows must be inside Dataverse solutions to move. Imported flows are turned off by default, connection references need new connections, and HTTP-triggered flows get a new URL. Default, developer, trial and Teams environments aren't supported at all.
- **Apps tied to the tenant.** Group-based apps such as Planner aren't listed in the scope of Microsoft's cross-tenant tools, so check them with your migration tool vendor before you commit.

My rule of thumb: build an inventory of every flow, connector and shared team before the first wave. The automations nobody remembers are the ones that stop silently on day one.

## Why does the custom domain move last?

Microsoft won't allow a [custom domain](https://www.m365.fm/entity/custom-domain/) to be verified in more than one Microsoft Entra tenant at a time.

To move it, you remove it from the source tenant and then verify it in the target. Removal only works when no user, group or application still references the domain in a user name, email address, proxy address or app ID URI. That is why the domain moves last. While users still work in the source tenant, it needs the domain.

During the mailbox moves, Microsoft notes that the former primary SMTP address isn't associated with the user in the target tenant, because only one tenant can own a domain. Until the domain switch, migrated users have only addresses from the target tenant's domains. If the target can't verify the domain later, see [domain already in use by another Microsoft 365 tenant](https://www.m365.fm/community/u/mirko-p/blog/domain-already-in-use-another-microsoft-365-tenant/).

My recommendation: run the domain switch in a planned window, ideally a weekend, and test mail flow in both directions before you call the cutover done.

## How does coexistence work during the migration?

Most projects run both tenants side by side for a while. This phase is called [coexistence](https://www.m365.fm/entity/migration-coexistence/). Microsoft's planning guidance names three areas to cover: mail routing between tenants, calendar free/busy sharing, and Teams federation for cross-tenant communication.

Cross-tenant synchronization in Microsoft Entra ID can create B2B users in the other tenant so people can collaborate during this phase. It is not a migration tool: Microsoft states that synchronized users still authenticate against the source tenant. For the file side of a phased move, see [coexistence while you migrate](https://www.m365.fm/community/u/mirko-p/blog/coexistence-while-you-migrate/).

## How do you plan a tenant-to-tenant migration?

Plan in waves, test with a pilot group, and decide early which workloads Microsoft's tools cover and which need a partner tool.

1. **Scope the business decision.** Decide who moves, what stays and which shared data belongs to whom.
2. **Create identities in the target.** Decide whether users keep their UPN or get a new one.
3. **Check blockers.** Mailboxes and OneDrive accounts on hold block native moves. Customer Key encryption at the source blocks OneDrive moves.
4. **Run a pilot wave.** Move a small group, watch what breaks and fix the pattern.
5. **Move in waves, then cut over.** Move mail, OneDrive and sites per wave, then switch the domain last.

For the SharePoint workstream, read [tenant-to-tenant migration: the SharePoint part](https://www.m365.fm/community/u/mirko-p/blog/tenant-to-tenant-migration-the-sharepoint-part/).

## Sources

- [Microsoft 365 tenant-to-tenant migrations (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/migration/microsoft-365-tenant-to-tenant-migrations)
- [Tenant-to-tenant migration with orchestrator overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/migration/migration-orchestrator-1-overview)
- [Cross-tenant mailbox migration (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-mailbox-migration)
- [Cross-tenant OneDrive migration (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-onedrive-migration)
- [Cross-tenant SharePoint site migration (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/migration/cross-tenant-sharepoint-migration)
- [Power Platform tenant-to-tenant migrations (Microsoft Learn)](https://learn.microsoft.com/en-us/power-platform/admin/move-environment-tenant)
- [Manage custom domain names in Microsoft Entra ID (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/users/domains-manage)
- [Cross-tenant synchronization overview (Microsoft Learn)](https://learn.microsoft.com/en-us/entra/identity/multi-tenant-organizations/cross-tenant-synchronization-overview)
