---
title: "Copilot Connector Identity Mapping: Match Users to Entra ID"
summary: "Copilot connector identity mapping turns source system users into Microsoft Entra users so Copilot only shows external items to people allowed to see them."
status: approved
publish: true
author: mirko-p
date: 2026-12-13
render: v2
topics: [copilot-connectors, entra-id, copilot-governance, microsoft-search]
video: Yxuog4au7LY
video_title: "The Death of Best of Breed   Why Integrated Ecosystems Win in 2026"
video_date: 2026-12-03
keypoints:
  - "Identity mapping links the user identities in an external system's permissions to Microsoft Entra users so Copilot can trim connector results per user."
  - "By default, synced Copilot connectors match users by email against the UserPrincipalName or Mail attribute in Microsoft Entra ID."
  - "Non-Entra ID mapping can target only three Entra properties: User Principal Name, Microsoft Entra ID or Microsoft Entra object ID."
  - "Only one mapping formula applies to all users, conditional mappings aren't supported, and the mapping can't be changed after the connection is published."
  - "Preview tests only five random users, so a clean preview does not prove that every user in the source system resolves."
  - "Incremental crawls don't support permission updates, so access changes reach the index only through a full crawl."
faq:
  - q: "Why does the identity mapping preview show Failed?"
    a: "Failed means the formula output for that sampled user doesn't resolve to a user in your Microsoft Entra tenant. Check the regular expressions and the formula against that user's source values. Preview only samples five random users, so test the formula against the full source user list before publishing."
  - q: "What happens to items whose users don't resolve to an Entra account?"
    a: "Microsoft notes that failures occur when the mapping doesn't cover all users. Those people simply won't match an Entra identity, so they won't see the items their source permissions grant. Fix the source data or the formula before publishing, because the mapping can't be edited afterwards."
  - q: "Can I fix a wrong identity mapping after the connector is live?"
    a: "Not in place. Microsoft Learn states the mapping can't be changed after the connection is published. In practice that means creating a new connection with the corrected formula, testing it with a staged rollout, and then removing the old one."
  - q: "Should I choose Everyone in the organization to avoid mapping problems?"
    a: "Only if the content is genuinely meant for all employees, such as a public knowledge base. For tickets, contracts, approvals or customer records it removes the per-user trimming that keeps Copilot answers within each person's rights. My recommendation: solve the mapping instead of widening access."
  - q: "Do external groups replace identity mapping?"
    a: "No, they solve a different part. Identity mapping resolves individual source users to Entra users. External groups model group-like constructs from the source, such as Salesforce Profiles or ServiceNow local groups, and can contain Entra users, Entra groups and other external groups."
---

Copilot connector identity mapping is the setting that translates the users in an external system's permission lists into Microsoft Entra ID users. Without it, Microsoft 365 Copilot can't tell who may see an indexed ticket, approval or customer record. By default it matches email to UserPrincipalName or Mail. You add a custom formula when the source uses other identifiers.

Connecting a ticketing, procurement or CRM system gives Copilot real business context: pending approvals, open escalations, exceptions in a legal database. That context is only safe if each item stays visible to exactly the people who could open it in the source system.

## What is identity mapping in a Copilot connector?

Identity mapping converts a user identity from the data source into a Microsoft Entra identity. It applies to synced connectors when you limit results to people with access to the source data instead of the whole organization.

A synced [Copilot connector](https://www.m365.fm/entity/copilot-connectors/) copies items into Microsoft Graph together with an access control list. If that list says "employee 4711 may read this ticket", Copilot has to know which Entra user employee 4711 is. The mapping answers that once, for every indexed item.

## How does default identity mapping work?

By default, the connector matches a user's email in the source system to the `UserPrincipalName` or `Mail` attribute in Microsoft Entra ID. If the source stores the same corporate email addresses as Entra, you usually need nothing else.

You find the setting in the Microsoft 365 admin center under **Copilot** > **Connectors** > **Gallery**. Pick the data source, select **Custom setup**, then the **Users** tab. Under **Access Permissions** you choose between **Only users with access to the content** and **Everyone in the organization**. You need the AI administrator role to deploy connectors.

## When do you need a custom Copilot connector identity mapping?

You need one when source users aren't identified by their Entra email: employee numbers, local usernames, legacy domains or name fields.

| Situation in the source system | Mapping to use | Target Entra property |
|---|---|---|
| Users stored with corporate email that matches Entra | Default email mapping | UserPrincipalName or Mail |
| Source IDs can be built from Entra user properties | Map Microsoft Entra IDs with a formula | Entra properties combined into the source ID |
| Local accounts, user IDs or name fields | Map non-Entra ID with regex and formula | UPN, Microsoft Entra ID or object ID |
| Group-like constructs (profiles, local groups) | External groups in the item ACL | Entra users and groups as members |
| Content meant for all employees | Everyone in the organization | None |

My rule of thumb: if you can't fill in the right column for a system, clean up its identities before you connect it.

## How do you map non-Entra identities to Entra ID?

Choose the target Entra property, apply a regular expression to each source user property, combine the results in a formula, and test with **Preview**:

1. **Select the target property.** Options are User Principal Name (UPN), Microsoft Entra ID (the user's GUID) or Microsoft Entra object ID.
2. **Select source properties.** Choose one or more non-Entra ID user properties from the data source and enter a regular expression for each. You can apply different expressions to the same property.
3. **Build the formula.** `{0}` is the output of the first property, `{1}` of the second, and so on. Microsoft's example `{0}.{1}@contoso.com` with first name and last name produces `firstname.lastname@contoso.com`.
4. **Preview.** It shows five random users, their source values, the formula output and a Success or Failed icon for whether the result resolves to a user in your tenant.

The regex examples on Learn use the sample `Alexis Vasquez`: `.*` returns the whole string, `(\w+)$` returns `Vasquez`, and `..$` returns `ez`.

## What are the limits of Copilot connector identity mapping?

The limits are strict: one formula, regex only on non-Entra source properties, and no changes after publishing.

That last point matters most. A formula that works for most users can't be patched later for the rest. Microsoft even lets you create the connection while Preview shows Failed entries.

| Limit | What it means in practice |
|---|---|
| One formula for all users | Mixed identifier formats in the source need cleanup first |
| No conditional mappings | You can't handle contractors or legacy accounts with a separate rule |
| Three Entra targets | The result must be a UPN, Microsoft Entra ID or object ID |
| Preview samples five random users | A clean preview doesn't prove full coverage |
| No change after publishing | A wrong mapping means a new connection |

My recommendation: before you publish, export the source user list and run your formula against all of it outside the connector. Count the results that don't exist in Entra ID. Contractors, renamed accounts and names with special characters are the usual misses.

## How do external groups fit into identity mapping?

External groups handle permission groups that don't exist in Entra ID, such as Salesforce Profiles, Dynamics Business Units, SharePoint groups or ServiceNow and Confluence local groups.

For custom connectors built on the Microsoft Graph connector APIs, you create an external group per connection and add members. Members can be Entra users, Entra groups or other external groups, including nested ones. You then reference the group in each item's ACL. Microsoft states that a user should have fewer than 2,049 external security group memberships, direct and indirect, or results become unpredictable. Queries from users with more than 10,000 external groups fail with a 400 response. Keep membership in sync with the source.

## Why don't permission changes show up in Copilot right away?

Because incremental crawls don't support permission updates. Only a full crawl brings changed access into the index.

A full crawl syncs everything and refreshes the ACLs. If someone loses access to a customer account in the CRM, Copilot can keep returning that account's tickets to them until the next full crawl. Schedule full crawls to match how quickly access must be revoked, and use a staged rollout to a test group before going broad. For the wider security setup, see [build a Copilot connector, scope and secure it](https://www.m365.fm/community/u/mirko-p/blog/build-a-copilot-connector-scope-and-secure-it/). If mapped content still doesn't appear, work through [Copilot connector content in search but not in Copilot](https://www.m365.fm/community/u/mirko-p/blog/copilot-connector-content-in-search-but-not-in-copilot/).

## Which source system should you map first?

Start with the system where missing context causes the most rework, such as procurement approvals or ticket status, and only if its identities resolve cleanly.

A connector with broken mapping is worse than none. It hides data from the people who need it or, if someone switches to Everyone in the organization as a shortcut, shows it to people who shouldn't see it. My recommendation: give each connector a business owner, not just the developer who built it, who signs off on the mapping test results and the full crawl schedule.

## Sources

- [Map non-Microsoft Entra ID identities (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/map-non-entra-id)
- [Map Microsoft Entra IDs (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/map-entra-id)
- [Copilot connectors deployment overview (Microsoft Learn)](https://learn.microsoft.com/en-us/microsoft-365/copilot/connectors/deployment-overview)
- [Manage external groups in Copilot connectors (Microsoft Learn)](https://learn.microsoft.com/graph/connecting-external-content-external-groups)
