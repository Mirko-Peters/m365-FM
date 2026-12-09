---
title: "Teams Standard vs Private vs Shared Channels: Which to Use"
summary: "Teams standard vs private vs shared channels: who sees the files, where they are stored, who can join, and how to pick the type that avoids oversharing."
status: approved
publish: true
author: mirko-p
date: 2026-12-10
render: v2
topics: [teams-channels, standard-channels, private-channels, shared-channels, sensitivity-labels, access-reviews]
video: g0LeCRWeVic
video_title: "You're Probably Using Teams Channels Wrong Standard vs Private vs Shared, Oversharing Risk & How"
video_date: 2026-11-01
keypoints:
  - "A standard channel is open to every member of the team, and its files live in the team's own SharePoint site."
  - "Private and shared channels each get a dedicated SharePoint site whose membership stays in sync with the channel."
  - "Guests can join standard and private channels; external participants via B2B direct connect can join only shared channels."
  - "Any team owner or member can create a private channel by default, while only team owners can create shared channels."
  - "A private or shared channel can't be converted to another channel type or moved to another team, so the choice is permanent."
  - "Team owners and admins can't open the files of a private or shared channel unless they are also members of that channel."
faq:
  - q: "Can I change a standard channel into a private channel later?"
    a: "No. Microsoft states that a private channel can't be converted to another channel type, and a shared channel can't be converted to a standard channel or the other way around. If you picked the wrong type, create a new channel of the right type, move the files and remove the old one."
  - q: "Can a team owner see the files in a private channel they are not a member of?"
    a: "No. Team owners can see that the private channel exists under Manage team, but they can't access its SharePoint site unless they are added as channel members. The same applies to admins and to shared channel sites."
  - q: "Do external participants in a shared channel count as guests in my directory?"
    a: "No. Shared channels with external participants use B2B direct connect, not guest accounts. Microsoft notes that guest access in Teams must still be enabled to invite them, and both organizations must configure cross-tenant access settings in Microsoft Entra ID."
  - q: "Can a shared channel have a different sensitivity label from its team?"
    a: "No. Shared channels automatically inherit the sensitivity label settings of the parent team, and that label can't be removed or replaced at channel level. This stays true even when the channel is shared directly with another team."
  - q: "How many channels can one team have?"
    a: "Microsoft documents a limit of 1,000 channels per team, counting any combination of standard, private and shared channels. Deleted channels keep counting for 30 days until they are permanently removed."
---

Teams standard vs private vs shared channels comes down to one question: who should see the files. A standard channel shows everything to all team members. A private channel shows its content only to a subset of the team's members. A shared channel admits selected people, including other teams and external organizations, without making them team members. The short rule: whole team, standard; part of the team, private; people outside the team, whether inside or outside your organization, shared.

The channel type is not a label you can fix later. It sets the audience, the storage location and the permission boundary for everything posted there, and Microsoft doesn't let you convert a private or shared channel into another type. That makes it the first oversharing decision in any Teams project.

## What is the difference between standard, private and shared channels?

A standard channel is open to all team members. A private channel is limited to selected team members. A shared channel is open to selected people inside and outside the team.

| Question | Standard | Private | Shared |
|---|---|---|---|
| Who can see it | All team members | Only channel members | Only channel members, plus teams it is shared with |
| Add people without adding them to the team | No | No | Yes |
| Guests (B2B collaboration) | Yes | Yes, if already team members | No |
| External participants (B2B direct connect) | No | No | Yes |
| Dedicated SharePoint site | No | Yes | Yes |
| Can be shared with other teams | No | No | Yes, up to 50 teams |
| Who can create it | Owners, members if the team owner allows it | Owners and members (default) | Team owners only |
| Can be converted to another type | No | No | No |

Microsoft's comparison table also lists feature gaps. Private channels, for example, don't support Planner, Stream, Forms or To Do tabs, and standard channels are the only type that supports moderation. Check the current table before you plan a channel around a specific app.

## Where do files in each Teams channel type live?

Files from a standard channel go into a folder in the default document library of the parent team's SharePoint site. Private and shared channels each create their own SharePoint site, and that site's owner and member groups stay in sync with the channel membership.

This is where most oversharing starts. A standard channel inherits the whole team's audience, so a team of 200 people gives 200 people access to every file posted there. Nobody gets a warning when a budget sheet lands next to the project chatter.

The separate sites of private and shared channels have two consequences people overlook:

- **Permissions can't be managed in SharePoint.** Microsoft states that site permissions for these channel sites can't be managed independently through SharePoint. You control access through channel membership only.
- **Team owners are locked out.** Team owners and admins can't open the channel site unless they are also channel members. A team owner can see that a private channel exists under **Manage team**, but not its content.

For the full mechanics, see [how private channels in Teams work](https://www.m365.fm/community/u/mirko-p/blog/private-channels-in-teams-how-they-work-when-to-use/).

## When should you use a private channel instead of a standard channel?

Use a private channel when only part of an existing team should see the content: finance figures, HR plans, a leadership thread or raw development notes. Other team members only see the private channels they have been added to.

A private channel only takes people who are already team members, including guests who are already in the team. If someone leaves or is removed from the team, they are removed from all of its private channels too, which helps with cleanup.

Private channels now count toward the overall limit of 1,000 channels per team, and a private channel can hold up to 5,000 members. The old cap of 30 private channels per team no longer applies. Microsoft notes that tenants in special cloud environments get this change later, and a footnote on the limits page still mentions the 30-channel figure, so check the current page if you work in such a cloud.

Microsoft also states that private channels now support channel meetings. The comparison table in the channels overview still lists scheduled meetings as unsupported for private channels, so test this in your tenant before you rely on it.

My rule of thumb: if you are about to create a second team just to hide one folder from a few colleagues, a private channel is usually the better choice. If most of the content is sensitive, the team itself is too wide.

## When should you use a shared channel for external partners?

Use a shared channel when people from outside the team, or outside your organization, need one workspace without seeing the rest of the team. Vendors, clients and other departments are the typical cases.

External participants join through B2B direct connect. They keep their own identity in their home tenant, and no guest account is created in your directory. Microsoft requires cross-tenant access settings in Microsoft Entra ID on both sides, and guest access in Teams must still be enabled to invite them. Guests, including guests converted to members, can't be added to a shared channel.

Security controls work differently from what many admins expect:

- **Conditional Access:** your host organization's policies apply to B2B direct connect users, and the external organization's policies aren't used. Supported grant controls are MFA, a compliant device or a Microsoft Entra hybrid joined device.
- **IP-based policies** apply at the SharePoint file level, so an external participant may open the channel but be blocked when opening a file.
- **Sensitivity labels:** a shared channel inherits the parent team's label, and it can't be replaced at channel level. External participants can't open files encrypted by a label unless permissions are granted.

If a partner can't join or open files, work through [this shared channel troubleshooting checklist](https://www.m365.fm/community/u/mirko-p/blog/teams-shared-channel-external-partner-cannot-join-or-open-files/).

## How do you prevent oversharing with Teams channels?

Decide the channel type before anyone uploads a file, and restrict who can create channels. Then review membership on a schedule.

A four-step routine that works in practice:

1. **Scope the audience.** List who must see the content, not who might find it useful.
2. **Match the type.** Whole team: standard. Subset of the team: private. People outside the team: shared.
3. **Test with a file.** Upload a test document and check that the right people can open it and the wrong people can't.
4. **Control creation and review access.** Admins can restrict who creates private and shared channels at the organization level, and team owners decide in the team's settings whether members may create standard and private channels. For recurring checks, [access reviews](https://www.m365.fm/entity/access-reviews/) in Microsoft Entra let group owners confirm who still needs access. They require Microsoft Entra ID Governance or Microsoft Entra Suite, and some capabilities may work with Microsoft Entra ID P2.

Apply [sensitivity labels](https://www.m365.fm/entity/sensitivity-labels/) at team level so the label matches the real audience. A container label can control privacy, guest access, external sharing from the SharePoint site and access from unmanaged devices.

My recommendation: treat standard channels as the default only for content you would be comfortable showing to every team member, including the newest guest. Everything else gets a private or shared channel from day one, because fixing the type later means moving files and rebuilding membership.

## Sources

- https://learn.microsoft.com/en-us/microsoftteams/teams-channels-overview
- https://learn.microsoft.com/en-us/microsoftteams/private-channels
- https://learn.microsoft.com/en-us/microsoftteams/shared-channels
- https://learn.microsoft.com/en-us/microsoftteams/limits-specifications-teams
- https://learn.microsoft.com/en-us/microsoftteams/assign-roles-permissions
- https://learn.microsoft.com/en-us/microsoftteams/sharepoint-onedrive-interact
- https://learn.microsoft.com/en-us/purview/sensitivity-labels-teams-groups-sites
- https://learn.microsoft.com/en-us/entra/id-governance/access-reviews-overview
