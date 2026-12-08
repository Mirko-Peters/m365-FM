# SEO metadata

| Field | Value |
|---|---|
| Meta title | Teams Private vs Shared Channels: Data Access and Audits (56 characters) |
| Meta description | Where standard, private and shared channel files and messages live, who can access them, and how to audit channel membership with Graph and access reviews. (155 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/teams-channel-types-data-access/` |
| Main keyword | Teams private vs shared channels |
| Search intent | Comparative and practical: "What is the difference between standard, private and shared channels for data security, which one should we use, and how do we check who has access?" Audience: security, compliance and data protection practitioners who govern Teams |
| Secondary keywords | Teams channel types security, private channel SharePoint site, shared channel B2B direct connect, private channel group mailbox compliance, shared channel sensitivity label, Teams channel access review, list channel members Graph, Teams channel limits 2026, external participants shared channels |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,580 |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Teams private vs shared channels security data access". Page one shows the Microsoft Support article "Standard, private, or shared channels in Microsoft Teams" (several URL variants), the Microsoft Learn pages on private channels and shared channels, a Learn training unit "Manage access to channels", the Learn solution "Configure Teams with three tiers of protection", a university help page and a Microsoft Security blog post.

| Page | Strengths | Gaps |
|---|---|---|
| Microsoft Support, channel types | simple end-user comparison | no storage, compliance or audit detail |
| Learn, private channels and shared channels | authoritative facts per type | two separate pages; no side-by-side view; nothing on auditing membership at scale |
| Learn training unit, three-tier protection | admin settings, label tiers | dated in parts (old private channel limits), little on B2B direct connect |
| University and partner pages | practical tips | often still say "30 private channels per team" and "messages in user mailboxes" |

**Gaps this article fills:** one comparison of all three types by file storage, message storage, labels, retention, DLP, eDiscovery and external access, updated for the 2026 private channel changes (1,000 channels per team, compliance copies in the group mailbox), plus a concrete audit method for channel membership with Microsoft Graph, Teams audit events and Entra access reviews. The site-wide SharePoint permission pipeline with PnP PowerShell and Azure Automation is covered in the [M365 Administration Professional article on SharePoint permission audits](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-permission-audit/) and is only linked here.

---

# Teams Private vs Shared Channels: Where Data Lives and How to Audit Access

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Standard, private and shared channels are three different security models. Standard channels are open to every team member. Private and shared channels each get their own SharePoint site, and "people in the parent team and admins don't have access unless they're also channel members" [1][2]. Private channels restrict content to a subset of the team. Shared channels add people from outside the team, including users from other organizations through Microsoft Entra B2B direct connect, without guest accounts [2][5].

> **Key takeaways**
> - Pick the channel type by audience, not by habit. The type cannot be changed later, and private or shared channels cannot move to another team [1][2].
> - Private channels changed in 2026: they count toward the general limit of 1,000 channels per team, support channel meetings, and their compliance copies now go to the group mailbox [1][3].
> - Shared channel messages sit in a dedicated system mailbox. Retention follows the parent team, DLP and communication compliance follow the host organization, and external participants cannot be placed on hold [2].
> - Shared channels inherit the sensitivity label of the parent team, and that label cannot be replaced [4].
> - Audit channel access with Graph (`membershipType` filter, `allMembers`), Teams audit events and Entra access reviews. Access reviews can include B2B direct connect users only in single-stage reviews [5][6][8][9].

> **About this unit:** This is unit 12 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [SharePoint governance for Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-governance-for-ai/). This unit looks at the access boundaries inside Teams. The next unit is about [oversharing controls](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-oversharing-controls/).

## Why channel type is a security decision

The first unit video, "Teams Channels: Standard vs Private vs Shared Explained", compares the three types to rooms in a shared flat: the living room with an open door, the locked bedroom, and the cousin who stays for a few weeks. The point holds: the type decides who can walk in, where files are kept and which policies apply.

Picking the wrong type leaks data in predictable ways:

- **Too much standard.** Salary planning in a standard channel of a 200-person department team means 200 people can open the file. The video's example: interns reading company financials.
- **Too much private.** Every topic gets its own private channel, and nobody sees the whole picture. Silos grow, and files get copied between channels.
- **Uncontrolled shared.** External people join a shared channel, nobody reviews who was invited, and access outlives the project.

## Standard vs private vs shared channels compared

| Aspect | Standard channel | Private channel | Shared channel |
|---|---|---|---|
| Who can see it | All team members | Only channel members; others in the team don't see it in their list [1] | Only channel members; other team members can't see it [2] |
| Who can create | Team owners and members (subject to team settings) | "By default, any team owner or team member"; guests can't [1] | "Only team owners", if allowed by policy [2] |
| External people | Guests of the team | Guests who are already team members [1] | No guests; external users through B2B direct connect [2] |
| Files | Folder in the parent team's SharePoint site [12] | Own SharePoint site with template ID "TEAMCHANNEL#0" or "TEAMCHANNEL#1" [1] | Own SharePoint site [2] |
| Who can open files | Everyone with access to the team site | Channel owners and members only; team members and admins only if they are channel members [1] | Channel owners and members only [2] |
| Messages for compliance | Group mailbox of the team | Group mailbox (changed from member mailboxes) [1] | Dedicated system mailbox of the shared channel [2] |
| Sensitivity label | Team label | Synced from the parent team site ("syncs data classification" [1]) | Inherits parent team label, can't be removed or replaced [4] |
| Retention | Team policy | Retention policies can target private channel sites [1] | Inherits the parent team's policy [2] |
| Convert to another type | No | No [1] | No [2] |

Standard channel files sit in a folder of the parent site's default document library, one folder per channel, as the unit video explains [12]. That makes the team membership the access list. If 200 people are in the team, 200 people can open those files, and Copilot can use them for each of those 200 people.

## Private channels in 2026: what changed

Private channels were reworked, and several facts in older blogs and training are now wrong. As of December 2026, Microsoft documents [1][3][10]:

- **Limit.** Private channels "are no longer limited to 30 channels per team." They are included in "the overall support limit of up to 1,000 channels per team." Deleted channels count toward the limit during their 30-day restore window [3].
- **Members.** A private channel can have up to 5,000 members [3].
- **Meetings.** Private channels "now support channel meetings" [1].
- **Message storage.** "Compliance copies of messages sent in a private channel are now delivered to the group mailbox (instead of mailbox of all private channel members)." The copy titles show which private channel a message came from [1].
- **No default folder.** Newly created private channels "will not be created with a folder by default" [1]. In Graph, after migration, `filesFolder` returns the root folder of the channel site. Older private channels may still have a folder with the channel name holding files uploaded before the change [10].
- **Migration status.** Check it with the `Get-TenantPrivateChannelMigrationStatus` PowerShell cmdlet [1].
- **Special clouds.** Tenants in special cloud environments get the enhanced functionality later [1].

### Why the group mailbox change matters for compliance

When compliance copies sat in each member's mailbox, an eDiscovery search for a private channel meant finding all members first. Former members made that harder. With copies in the group mailbox, the team is the anchor. Update your eDiscovery runbooks: searches by team now cover private channel messages through the group mailbox. The case workflow itself is in [unit 10 on eDiscovery](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-ediscovery/).

### Ownership and lifecycle rules

Microsoft documents several rules that matter for access control [1]:

- Only the private channel owner can add or remove people directly.
- If a private channel owner leaves the organization or is removed from the team's group, "a member of the private channel is automatically promoted to be the private channel owner."
- If someone leaves the team, they are removed from all its private channels. If they come back, they must be added to each private channel again.
- A private channel owner or a team owner, even if not a channel member, can delete the channel. It can be restored within 30 days.
- If the channel site is deleted outside Teams, "a background job restores the site within four hours as long as the private channel is still active."
- "Site permissions for a private channel site can't be managed independently through SharePoint."

That last point is important for audits. You cannot fix a private channel's access in SharePoint. You fix it in Teams membership.

### Watch out for these gaps

- Private channel site guest settings are "inherited from the site of the parent team" [1].
- A OneNote notebook shared through SharePoint keeps its access after a user is removed from the team or private channel [1]. Review notebook sharing separately.
- Private channels do not support some apps and tabs, such as Stream, Planner and Forms tabs [1].

## Shared channels and B2B direct connect

Shared channels are the tool for working with people outside the team, and with people outside the organization, without guest accounts.

### How external access works

"While guests (people with Microsoft Entra guest accounts in your organization) can't be added to a shared channel, you can invite people outside your organization to participate in a shared channel by using Microsoft Entra B2B direct connect" [2]. Guest access in Teams must still be enabled to invite them [2].

B2B direct connect is a mutual trust. "Both the resource organization and the external organization need to mutually enable B2B direct connect in their cross-tenant access settings" [5]. Users then work with their home credentials and single sign-on. B2B direct connect users "don't have a presence in your Microsoft Entra organization", so the shared channel owner manages them in the Teams client [5]. They can access the shared channel, but not the rest of the team [5].

The unit video calls this the move "from guest accounts to B2B": no user clone in your directory and no password resets.

### Conditional Access and MFA trust

If your Conditional Access policies require MFA for external users, you "must configure your inbound trust settings" to accept MFA claims from the partner organization [5]. Without that trust, B2B direct connect users can be blocked. With it, a user who completed MFA at home can access the shared channel [5].

Scope the trust narrowly. Microsoft's example limits B2B direct connect to one partner group through the partner's outbound settings [5].

### Who controls what in a shared channel

The host organization's policies govern the channel [2]:

| Control | Rule for shared channels |
|---|---|
| Retention | "Shared channels inherit the policy of the parent team." |
| DLP | "Shared channels inherit the policy of the host organization." |
| Communication compliance | "Shared channels inherit the policy of the host organization." |
| eDiscovery | "All channels, including the shared channel, are discoverable." |
| Legal hold | "Admins can't place an external participant on hold." |
| Information barriers | Only effective for users in the host organization |
| Sensitivity labels on files | Only the host organization's labels can be applied; external participants can't open files encrypted by a label "unless permissions are granted" |

Two consequences: hold the team and channel content, because you cannot hold external people. And encrypted files need label permissions that include the partner, or the partner cannot open them.

### Data the partner can see about your users

With B2B direct connect enabled, external organizations can search your users by full email address and get "limited data about your users, including first name and family name" [5]. Mention this in your privacy notice and in the data protection assessment for the partnership.

### Limits for shared channels

As of December 2026 [3]:

- 5,000 direct members per shared channel, including up to 50 teams. Each team counts as one member.
- A channel can be shared with 50 teams, excluding the parent team.
- Up to 1,000 shared channels per team, hosted and shared with the team, including deleted channels during the 30-day window.
- Direct members of shared channels count toward the 25,000 members per team.

## Labels and Conditional Access by channel type

Sensitivity labels for containers protect teams and their sites. Microsoft lists the settings such a label controls, including privacy, external user access, external sharing from SharePoint sites, access from unmanaged devices, authentication contexts and "shared channels control for team invitations" [4]. Files inside do not inherit the container label [4].

For shared channels the rule is strict: "If a team has any shared channels, they automatically inherit sensitivity label settings from their parent team, and that label can't be removed or replaced with a different label" [4]. So a **Highly Confidential** team with a no-guests label cannot host a relaxed shared channel. Plan the parent team's label with its shared channels in mind.

The unit video suggests channel-specific labels for private channels, treating them as mini-sites with their own policy. The current Microsoft pages opened for this article do not describe a separate container label for private channel sites [1][4]. Test this in your tenant before you design around it, and rely on file labels for the content.

A Copilot note for labeled teams: Microsoft states that "Teams channel chat messages that are summarized from a team that's labeled as Confidential won't display that label for sensitivity context in Microsoft 365 Copilot Chat" [11]. The protection comes from access, not from a visible label in the answer. Label design for collaboration is covered in [unit 3](https://www.m365.fm/learn/course/data-security-compliance-professional/sensitivity-labels-microsoft-365/).

**Conditional Access by type.** The video's example: a user signs in to Teams anywhere but cannot open salary files over public Wi-Fi. Container labels link sites to unmanaged device restrictions or authentication contexts for this [4]. For shared channels, the host's Conditional Access applies to B2B direct connect users [5].

## Choosing the right channel: rules and a four-step playbook

The video's decision rule is short and works well:

| If the audience is... | Use | Watch out for |
|---|---|---|
| Everyone in the team | Standard | Team membership is the access list; keep teams tight |
| A subset of the team | Private | Silos; owner promotion rules; OneNote sharing |
| People outside the team or organization | Shared | Label inheritance, external hold limits, partner trust |
| External people who need the whole team | Guest access in a standard team | Guests can't see shared channels [5] |

The video's four-step playbook, with a security check added to each step:

1. **List the real participants.** Names or groups, not "the project." Security check: does anyone external appear? Then a shared channel or guest access is needed, and a label decision follows.
2. **Map the channel type.** Standard if all team members need access, private for a subset, shared if outsiders are involved. Security check: is the parent team's label compatible with a shared channel [4]?
3. **Test with a small group and a test file.** Can the right people open it? Can the wrong people not? Security check: test with an account that is a team member but not a channel member.
4. **Document and review.** Record owner, purpose and type. Schedule access reviews. The video's warning: "What is safely locked today is often wide open six months later."

## Controlling who can create channels

Creation is the first control point [1][2]:

- **Private channels:** by default any team owner or member can create them; guests cannot. Policies at team and organization level control this, and team owners can switch it on or off for members in the team's **Settings** tab [1].
- **Shared channels:** only team owners can create them. A channel policy decides whether people can create shared channels, whether they can share them with people outside the organization, and whether they can join external shared channels [2].

A practical default for regulated organizations: allow private channels, allow shared channels internally, and allow external sharing of shared channels only for a group of trained owners through a separate channel policy. Combine this with cross-tenant access settings that list allowed partner tenants instead of allowing all [5].

## Auditing channel access at scale

The second unit video, "SharePoint Online Permission Auditing at Scale", explains why manual reviews fail: access is inherited, nested in groups and changes constantly. Teams adds a layer: channel membership is separate from team membership, and shared channels add direct and indirect members from other teams and tenants.

The site-level audit pipeline from that video (PnP PowerShell, certificate-based app-only authentication, Graph, throttling, Azure Automation, Key Vault) is explained step by step in the [SharePoint permission audit article](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-permission-audit/). Here we add the channel layer on top.

### What a channel audit must answer

1. Which teams have private or shared channels?
2. Who are the owners and members of each channel, including external and indirect members?
3. Which SharePoint site holds each channel's files, and what label does the parent team carry?
4. What changed since the last run: new channels, new external members, promoted owners?

### Step 1: list channels by type

Use Graph to list channels per team, filtered by type [8]:

```http
GET https://graph.microsoft.com/v1.0/teams/{team-id}/channels?$filter=membershipType eq 'private'
GET https://graph.microsoft.com/v1.0/teams/{team-id}/channels?$filter=membershipType eq 'shared'
```

Least-privileged permissions: `Channel.ReadBasic.All` (delegated) or `ChannelSettings.Read.Group` (application) [8]. For a tenant-wide audit you need an application permission that covers all teams, which is a higher-privileged option in the same table [8].

### Step 2: read all members, including indirect ones

For shared channels, `members` is not enough. Use `allMembers` [9]:

```http
GET https://graph.microsoft.com/v1.0/teams/{team-id}/channels/{channel-id}/allMembers
```

This API "supports all channel types, including shared channels." For shared channels it returns direct members, "including users from other tenants (cross-tenant)", and indirect members who come through a team the channel is shared with. The property `@microsoft.graph.originalSourceMembershipUrl` identifies the source team of an indirect member [9]. Each member also carries `roles` and a `tenantId`, which tells you whether the person is from another tenant [9].

Least-privileged permissions: `ChannelMember.Read.All` (delegated) or `ChannelMember.Read.Group` (application) [9].

### Step 3: map the channel to its files

```http
GET https://graph.microsoft.com/v1.0/teams/{team-id}/channels/{channel-id}/filesFolder
```

This returns the `driveItem` where channel files are stored [10]. For migrated or new private channels, that is the root folder of the channel site [10]. Least-privileged permission: `Files.Read.All` [10]. Feed the site URLs into your SharePoint permission audit, so you see sharing links and broken inheritance inside channel sites as well. Private channel sites can also be recognized by their template IDs "TEAMCHANNEL#0" or "TEAMCHANNEL#1", which Microsoft provides "for easier management through PowerShell and Graph API" [1].

### Step 4: add the event stream

Snapshots show state. Events show change. Teams records these events in the host tenant: shared channel lifecycle (create and delete) and member lifecycle (add, remove, promote, demote), for both in-tenant and cross-tenant members [5]. "There are no audit logs in the external user's home tenant related to their activity in an external shared channel" [5]. So the host tenant owns this evidence.

Microsoft Entra adds two sources [5]:

- **Audit logs** show when inbound and outbound cross-tenant access policies are created, updated or deleted.
- **Sign-in logs** label B2B direct connect sign-ins with the cross-tenant access type "B2B direct connect", in both organizations.

The Teams admin center also reports shared channels, "including external B2B direct connect members for each team" [5].

### Step 5: report the difference

Compare each run with the previous one and report only changes: new external members, new shared channels, channels shared with new teams, new owners. A list of 40 changes gets reviewed; a 50,000-row dump does not.

## Access reviews for channels

Microsoft Entra access reviews make owners confirm who still needs access. They need Microsoft Entra ID Governance or Microsoft Entra Suite; "some capabilities, within this feature, may operate with a Microsoft Entra ID P2 subscription" [7]. Reviews of inactive users and some recommendations require Entra ID Governance [7]. Check your licensing as of December 2026.

### Including shared channel members

When you review a team that has shared channels, reviewers can confirm continued access of external B2B direct connect users and of teams the channel is shared with [6]. The steps [6]:

1. Create the review as at least a User Administrator or Identity Governance Administrator.
2. Select **Teams + Groups**, then **Select teams + groups**. Do not use **All Microsoft 365 groups with guest users**: B2B direct connect users and teams "aren't included" in that scope.
3. Select a team that has shared channels with B2B direct connect users or teams.
4. Choose to review all users (internal, B2B collaboration, B2B direct connect users and teams that access shared channels) or **Guest users only**.
5. Use team owners or named reviewers. If you select self-review or managers, "B2B direct connect users and Teams won't be able to review their own access in your tenant", and the team owner gets the request instead.

Two limits to plan for:

- B2B direct connect users and teams "are only included in single-stage reviews." In multi-stage reviews they are left out [6].
- The B2B direct connect overview (checked again on December 4, 2026) still says an access review detects internal and B2B direct connect users "but not other teams that have been added to a shared channel", and that owners manage those in Teams [5]. The access review creation guide says teams are included [6]. Until the pages agree, verify in a test review and keep the Graph `allMembers` report as your evidence for team-based access [9].

### Review cadence

| Channel type | Suggested review | Reviewer |
|---|---|---|
| Standard channels in teams with guests | Quarterly guest review | Team owners |
| Private channels with sensitive content | Quarterly, from the Graph report | Channel owners, checked by security |
| Shared channels with external members | Quarterly access review, single-stage | Team owners |
| Cross-tenant access settings | Twice a year | Identity team with security |

## Worked example: auditing 300 teams in a manufacturing group

**Situation.** A manufacturer with 6,000 users and 300 active teams works with two engineering partners through shared channels. An internal audit asks: who outside the company can read design files today?

**Approach.**

1. An app registration with application permissions for channels, members and files runs a weekly Graph job. It lists channels with `membershipType` filters [8], reads `allMembers` for every private and shared channel [9], and resolves `filesFolder` for each [10].
2. Members with a `tenantId` different from the home tenant are flagged as external. Members with `originalSourceMembershipUrl` are flagged as indirect through another team [9].
3. The job adds the parent team's label, the channel site URL and the week's Teams member lifecycle events [5].

**Findings.**

- 14 shared channels have external members. Two are shared with a partner team as a whole, so 120 partner employees have indirect access, not the 12 the project lead expected.
- One shared channel sits in a team labeled **General**, so it carries no device restrictions [4]. The design files in it are unlabeled.
- 22 private channels created before the 2026 change still have a channel-name folder with old files [10].

**Actions.**

- The partner team share is replaced by direct members. The partner tenant's outbound settings are narrowed to their engineering group [5].
- The team is relabeled **Confidential**, which the shared channels inherit [4]. Design libraries get file labels whose permissions include the partner, so partners can still open them [2].
- A quarterly single-stage access review starts for both teams [6].
- Legal is informed that external participants cannot be placed on hold [2]; the hold strategy covers the team content instead.

## Common mistakes

| Mistake | Consequence | Better approach |
|---|---|---|
| Sensitive work in a standard channel of a large team | Every team member can open the files | Private channel or a separate team |
| Expecting to fix private channel access in SharePoint | Changes aren't possible; site permissions follow Teams [1] | Manage membership in Teams |
| Sharing a channel with a whole partner team | Indirect access for everyone in that team [9] | Add named direct members |
| Relaxed label on a parent team | Shared channels inherit it and can't change it [4] | Label the parent team for its most sensitive shared channel |
| Using "All Microsoft 365 groups with guest users" for reviews | B2B direct connect users are not included [6] | Select teams explicitly |
| Opening cross-tenant access to all tenants | Any tenant with matching settings can connect | Allow named partner tenants and groups [5] |

## Limits and licensing (as of December 2026)

| Item | Value | Source |
|---|---|---|
| Channels per team (all types) | 1,000, including deleted channels for 30 days | [3] |
| Members per private channel | 5,000 | [3] |
| Members per shared channel | 5,000 direct members, including up to 50 teams | [3] |
| Teams a channel can be shared with | 50, excluding the parent team | [3] |
| Members per team | 25,000, including direct shared channel members | [3] |
| Private channel restore | 30 days after deletion | [1] |
| Access reviews | Entra ID Governance or Entra Suite; some capabilities with Entra ID P2 | [7] |
| B2B direct connect in reviews | Single-stage reviews only | [6] |

## FAQ

### What is the difference between private and shared channels in Teams?

A private channel limits access to a subset of the team's existing members, including guests who are team members. A shared channel lets you add people who are not in the team, including users from other organizations through B2B direct connect, but not guests [1][2]. Both have their own SharePoint site [1][2].

### Where are private channel messages stored?

Compliance copies of private channel messages now go to the group mailbox of the team, instead of each member's mailbox [1]. Shared channel messages are stored in a dedicated system mailbox of the shared channel [2].

### How many private channels can a team have?

Private channels are no longer limited to 30. They count toward the general limit of 1,000 channels per team, and deleted channels count for 30 days [1][3]. Special cloud environments get this change later [1].

### Can guests join a shared channel?

No. Guests with Entra guest accounts can't be added to a shared channel. External people join through B2B direct connect, which both organizations must enable in their cross-tenant access settings [2][5].

### Can an admin open files in a private channel?

Not by default. Only channel owners and members can access the channel site. People in the parent team and admins do not have access unless they are channel members [1].

### How do I see all members of a shared channel, including other teams?

Use the Graph `allMembers` API on the channel. It returns direct members, including cross-tenant users, and indirect members from teams the channel is shared with, marked by `originalSourceMembershipUrl` [9].

### Can I change a private channel to a standard channel?

No. The channel type can't be changed after creation, and private or shared channels can't move to another team [1][2]. Create a new channel, move the files and members, then delete the old one.

### Do shared channels follow my retention and DLP policies?

Yes, as the host organization. Retention follows the parent team's policy, and DLP and communication compliance follow the host organization. External participants can't be placed on legal hold [2].

## Conclusion and next steps

The channel type is the first access decision in Teams and one of the hardest to undo. Standard channels make the team the audience. Private channels add a separate site and membership inside the team. Shared channels extend a separate site across team and tenant boundaries, under your labels, retention and DLP, but external participants cannot be held.

Update runbooks and training for the 2026 private channel changes. Then build the audit layer: Graph reports by channel type with all members, Teams and Entra audit events, and single-stage access reviews for teams with shared channels.

Next steps:

1. Run the Graph channel inventory for your ten most sensitive teams this week.
2. Continue with unit 13, [oversharing controls](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-oversharing-controls/), to find overshared content in team and channel sites.
3. Watch both videos of this unit and take the final test in the [Data Security and Compliance Professional course](https://www.m365.fm/learn/course/data-security-compliance-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened on December 4, 2026 in this session. (S) = opened today. Dates are the "last updated" dates shown on the pages or, for pages read from Microsoft's public GitHub documentation source because the shared web-fetch budget was used up, the `ms.date` in the source file.

1. Private channels in Microsoft Teams (last updated October 1, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftteams/private-channels (S)
2. Shared channels in Microsoft Teams (last updated February 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftteams/shared-channels (S)
3. Limits and specifications for Microsoft Teams (last updated August 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftteams/limits-specifications-teams (S)
4. Use sensitivity labels to protect content in Microsoft Teams, Microsoft 365 groups, and SharePoint sites (last updated May 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/sensitivity-labels-teams-groups-sites (S)
5. B2B direct connect overview (last updated April 24, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/external-id/b2b-direct-connect-overview (S)
6. Create an access review of groups and applications in Microsoft Entra ID (ms.date March 12, 2026, from the source file; shared channel section rechecked on the published page today). Microsoft Learn. https://learn.microsoft.com/en-us/entra/id-governance/create-access-review (S)
7. What are access reviews? (ms.date March 12, 2026, license include file ms.date July 18, 2024). Microsoft Learn, read from raw.githubusercontent.com/MicrosoftDocs/entra-docs/main/docs/id-governance/access-reviews-overview.md. Published page: https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview (S)
8. List channels, Microsoft Graph v1.0 (ms.date September 16, 2024). Microsoft Learn, read from raw.githubusercontent.com/microsoftgraph/microsoft-graph-docs-contrib/main/api-reference/v1.0/api/channel-list.md and its permissions include. Published page: https://learn.microsoft.com/en-us/graph/api/channel-list (S)
9. List allMembers, Microsoft Graph v1.0 (ms.date January 29, 2025). Microsoft Learn, read from raw.githubusercontent.com/microsoftgraph/microsoft-graph-docs-contrib/main/api-reference/v1.0/api/channel-list-allmembers.md and its permissions include. Published page: https://learn.microsoft.com/en-us/graph/api/channel-list-allmembers (S)
10. Get filesFolder, Microsoft Graph v1.0 (ms.date August 19, 2024, with the private channel migration note). Microsoft Learn, read from raw.githubusercontent.com/microsoftgraph/microsoft-graph-docs-contrib/main/api-reference/v1.0/api/channel-get-filesfolder.md and its permissions include. Published page: https://learn.microsoft.com/en-us/graph/api/channel-get-filesfolder (S)
11. Considerations for Microsoft Purview to manage Microsoft 365 Copilot and Channel Agent in Teams for security and compliance (last updated June 30, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/purview/ai-m365-copilot-considerations (S)
12. Overview of Teams and SharePoint integration (last updated June 25, 2026). Microsoft Learn (SharePoint). https://learn.microsoft.com/en-us/microsoftteams/sharepoint-onedrive-interact (S)

Competitor pages seen in search results for the competitive analysis (not cited in the article): Microsoft Support "Standard, private, or shared channels in Microsoft Teams", Learn training unit "Manage access to channels", Learn "Configure Teams with three tiers of protection".

# Editorial notes

- Written without a pre-written source article, from Microsoft Learn research, the English video summaries in data/video_seo (g0LeCRWeVic, ErwHNxsj1Nc) and the German transcripts.
- Video check: "Teams Channels: Standard vs Private vs Shared Explained" is right on the three security models, the B2B direct connect shift and the guardrails. Outdated or imprecise: it says a private channel gets its own site "in many tenants" (it always does [1]); it predates the 2026 private channel changes (1,000 channels, meetings, group mailbox compliance copies); its suggestion of channel-specific labels for private channels is not described on the current Microsoft pages and is flagged. "SharePoint Online Permission Auditing at Scale" is current; its pipeline is covered by the linked M365 Administration Professional article, so this article only adds the channel layer.
- Standard channel folder claim: verified in Round A against [12] ("the Files tab on each standard channel is connected to a folder in the parent site's default document library").
- Contradiction flagged in the text: [5] says access reviews do not detect teams added to shared channels; [6] says they are included.
- Overlap control: the PnP/Azure Automation pipeline is only linked (M365 Administration Professional, sharepoint-permission-audit). Oversharing remediation is left to unit 13, label design to unit 3, eDiscovery to unit 10.
- WebFetch budget ran out several times; sources [5] to [10] were read from Microsoft's public GitHub documentation sources as noted.

## Review log

### Round 1: draft 2026-12-04

- Opened today: [1] to [11].
- Word count (`wc -w`, H1 to end of conclusion): 4,516.
- Internal links: course page (3x), unit 11 (previous), unit 13 (next, 2x), units 3, 10; M365 Administration Professional permission audit article (2x); entity mirko-peters.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Writer open point, standard channel folder: confirmed on Learn "Overview of Teams and SharePoint integration" (last updated June 25, 2026), added as [12]: the Files tab of each standard channel connects to a folder in the parent site's default document library. Text and comparison table now cite [12].
- Writer open point, access review conflict: both pages reopened on the published Learn site today. [5] (last updated April 24, 2026) still says access reviews detect internal and B2B direct connect users "but not other teams that have been added to a shared channel"; [6] still says reviewers can review "external users and Teams in the shared channels", single-stage only, and not in "All Microsoft 365 groups with guest users". The conflict is real; the article keeps both statements with the test-review advice. [5] and [6] source entries now point to the published pages.
- Word count (`wc -w`, H1 to end of conclusion): 4,533.

### Round B: critic/SEO/expert 2026-12-04

- Search intent: short answer compares the three types and access before the first H2; kept.
- SEO: "The three types compared" renamed "Standard vs private vs shared channels compared". FAQ extended to 8 with "Can I change a private channel to a standard channel?" (common search). Meta title 56, description 155 characters. Course page linked twice in the article, prev/next correct (units 11 and 13).
- Expert: comparison table label cell for private channels rewritten from an editorial note ("page doesn't describe...") to the documented behavior: the site syncs data classification from the parent team site [1].
- Word count (`wc -w`, H1 to end of conclusion): 4,580.
