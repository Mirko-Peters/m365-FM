---
title: "Loop vs SharePoint vs Teams: Where Should Content Live?"
summary: "Loop vs SharePoint vs Teams: compare storage, permissions, lifecycle and Copilot Pages to decide where drafts, decisions and official records should live."
status: approved
publish: true
author: mirko-p
date: 2026-12-19
render: v2
topics: [microsoft-loop, loop-workspaces, sharepoint, teams, copilot-pages, sharepoint-embedded]
video: tPPk0rPY3Hw
video_title: "Loop, SharePoint, or Teams? Choosing the Right M365 Tool"
video_date: 2026-11-22
keypoints:
  - "Loop content created in the Loop app or as Teams chat notes is stored in SharePoint Embedded containers, not in a SharePoint site you can browse."
  - "Loop components sent in a private Teams chat or meeting, or from Outlook, OneNote or Whiteboard, are stored in the creator's OneDrive."
  - "Files and Loop components in a standard Teams channel are stored in the team's SharePoint site, and the Microsoft 365 group owns their lifetime."
  - "Copilot Pages created since November 2025 are stored in OneDrive for Business. Older pages stay in the user-owned SharePoint Embedded container."
  - "When all owners of a tenant-owned shared Loop workspace leave, it becomes ownerless and is not deleted automatically."
  - "Microsoft 365 Copilot only surfaces organizational data that the asking user can at least view, so storage and permissions decide what it finds."
  - "My rule of thumb: draft in Loop, discuss and decide in Teams, keep the official version in SharePoint."
faq:
  - q: "Is a Loop workspace a SharePoint site?"
    a: "No. Loop workspaces are stored in SharePoint Embedded containers. They use SharePoint technology for permissions and compliance, but they don't appear as sites you can browse like a document library. Admins manage them under Active containers in the SharePoint admin center, with PowerShell and with Microsoft Purview."
  - q: "What happens to my Copilot Pages when I leave the company?"
    a: "Pages created since November 2025 are in your OneDrive for Business and follow the OneDrive deletion process. Older pages sit in your user-owned SharePoint Embedded container, which follows the same OneDrive deletion lifecycle, with one manual handoff step and the option to reassign the container to a new owner. Move shared pages into a team location before you leave."
  - q: "Can I apply a retention policy to Loop and Copilot Pages?"
    a: "Yes. Microsoft Learn says retention policies configured for all SharePoint sites are enforced for .loop files and for Copilot Pages and Notebooks. Loop workspaces can also be targeted individually. Retention labels have only limited manual support for Loop content."
  - q: "Can guests use a Loop workspace?"
    a: "There is no admin setting to allow guest sharing for one specific Loop workspace. Microsoft Learn recommends container sensitivity labels to configure external sharing per workspace. If guests are a core part of the project, a Teams channel or SharePoint site is usually easier to govern."
  - q: "Does turning off Loop remove existing Loop content?"
    a: "No. The Cloud Policy and SharePoint PowerShell settings for Loop only control whether people can create new Loop content. They don't restrict access to existing Loop files or workspaces. To block access, Microsoft points to Conditional Access."
---

Loop vs SharePoint vs Teams is mainly a decision about storage, not features. Use Loop to draft and co-edit quickly, Teams to discuss and decide, and SharePoint to keep the official version. Each tool stores content in a different place, and that place sets who can open it, who owns it and what happens when people leave.

New to components, pages and workspaces? Start with [Microsoft Loop explained](https://www.m365.fm/community/u/mirko-p/blog/microsoft-loop-explained-components-teams-tips/).

## Loop vs SharePoint vs Teams at a glance

| | Loop | Teams | SharePoint |
|---|---|---|---|
| Best for | Drafting and co-editing | Discussion and decisions | Official versions and records |
| Stored in | SharePoint Embedded or OneDrive | Team's SharePoint site (private chats: OneDrive) | SharePoint site |
| Access | Membership plus sharing links | Team or channel membership | Inherited site permissions |

## Where is content stored in Loop, SharePoint and Teams?

Where Loop content lands depends on where you created it (per Microsoft Learn):

| Created in | Stored in | Who owns the lifetime |
|---|---|---|
| Loop app, My workspace | User-owned SharePoint Embedded container | User account |
| Loop app, shared workspace | Shared SharePoint Embedded container | Workspace owners or Microsoft 365 group |
| Teams channel workspace | Shared SharePoint Embedded container | Microsoft 365 group |
| Teams chat notes | SharePoint Embedded containers | Microsoft Teams chat |
| Teams private chat or meeting | Creator's OneDrive | User account |
| Teams channel or channel meeting | Team's SharePoint site | Microsoft 365 group |
| Outlook, OneNote, Whiteboard | Creator's OneDrive | User account |

SharePoint Embedded is app storage without a full SharePoint site: containers get permissions, retention and compliance, but you can't browse them like sites. Admins manage them under **SharePoint Embedded** > **Active containers** in the SharePoint admin center, in PowerShell and in Purview. More: [SharePoint Embedded](https://www.m365.fm/entity/sharepoint-embedded/).

Every team is backed by a Microsoft 365 group and a SharePoint team site. Each standard channel is a folder in that site's default library; each private and shared channel has its own site.

## Where are Copilot Pages stored?

Copilot Pages and Notebooks created since November 2025 are stored in OneDrive for Business, next to Word, Excel and PowerPoint files. Older ones stay in a user-owned SharePoint Embedded container and were not migrated.

That legacy container is shared with Loop My workspace and is named "Pages" or "My workspace", depending on which app the person opened first. In the SharePoint admin center, PowerShell and Purview audit data its application name is always `Loop`.

One caution: the Microsoft Support page comparing Loop, Copilot Pages and Copilot Notebooks still lists Pages and Notebooks as "Stored in SharePoint Embedded" without separating new from legacy content. For storage questions, rely on the Learn admin storage page. For daily use of Pages, see [How to Use Copilot Pages](https://www.m365.fm/community/u/mirko-p/blog/how-to-use-copilot-pages/).

## Loop vs SharePoint vs Teams: how do permissions differ?

Teams and SharePoint grant access through membership. Loop and Copilot Pages combine membership with sharing links.

- **Teams:** Joining a team grants access to its standard channel files. Private and shared channel sites are limited to channel members.
- **SharePoint:** Permissions flow down from site to library, folder and item, so access stays traceable as long as inheritance isn't broken everywhere.
- **Loop workspaces:** Members of a shared workspace see its pages. A single component or page can also be shared by link with people outside the workspace.
- **Copilot Pages:** Pages are private by default, like OneDrive. A page in a personal location has no group behind it, so the sharing link is the whole permission model.

This matters for Copilot, which only surfaces organizational data the user can at least view. A Loop component forwarded across five chats widens its audience, and Copilot follows.

## What happens to content when the owner leaves?

| Location | When the creator leaves |
|---|---|
| Teams channel, SharePoint site | Stays; the Microsoft 365 group or site owners remain accountable |
| OneDrive (chat components, new Copilot Pages) | Standard OneDrive deletion process |
| Loop My workspace, legacy Pages | Same OneDrive deletion lifecycle, one manual handoff step, option to reassign the container |
| Tenant-owned shared Loop workspace | Becomes ownerless when all owners leave, stays in the tenant, not deleted automatically |
| Group-owned shared Loop workspace | Lifetime managed by the Microsoft 365 group, like a team site |

Two traps follow. A Copilot Page that three colleagues edited for months can disappear with its creator's OneDrive. An ownerless Loop workspace stays with nobody responsible. And Loop workspaces have no end-user recycle bin.

My recommendation: add "Loop workspaces and Copilot Pages" to your leaver checklist, and give every shared workspace at least two owners.

## How do governance and compliance compare?

Retention and eDiscovery reach all three, with different levers. Retention policies for all SharePoint sites also cover .loop files and Copilot Pages and Notebooks, and Loop workspaces can be targeted one by one. The gaps sit in SharePoint Embedded:

- Retention labels have only limited manual support for Loop, and can't be applied from a component.
- Information barriers aren't supported for content in SharePoint Embedded containers.
- There is no admin setting for guest sharing of a specific Loop workspace. Use container sensitivity labels instead.
- Admins can't set storage limits for individual containers.

Admin switches only control creation: Cloud Policy settings such as **Create Loop workspaces in Loop** and **Create and view Loop files in Microsoft apps that support Loop**, plus `Set-SPOTenant -IsLoopEnabled` for Teams, don't block access to existing Loop files. The full admin view is in the [Loop workspace storage and lifecycle guide](https://www.m365.fm/community/u/mirko-p/blog/loop-workspace-storage-lifecycle-and-ediscovery-admin-guide/).

## Which should you use: Loop, SharePoint or Teams?

Pick the tool by the job the content does today, then move it when the job changes.

| Need | Best place | Why |
|---|---|---|
| Quick co-editing of a list, table or agenda | Loop component in a channel | Lives in the team's site, owned by the group |
| Weekly-changing project pages | Group-owned Loop workspace | Group-managed lifetime |
| Contract, policy, approved plan | SharePoint library | Version history, metadata, retention |
| Keeping a useful Copilot answer | Copilot Page | Private by default; promote it once others rely on it |
| External partners | Teams shared channel or SharePoint site | Easier to govern than Loop guest access |

My rule of thumb: content that others rely on needs a home with a group behind it. Prefer channel Loop components over chat components for team work. When a Copilot Page or Loop page turns into a decision, copy the result into SharePoint and link it from the channel. That promotion step is manual, so make it a team habit.

## Sources

- [Overview of Loop workspaces storage and permissions](https://learn.microsoft.com/en-us/microsoft-365/loop/loop-workspaces-storage-permission)
- [Storage for Copilot Pages and Copilot Notebooks](https://learn.microsoft.com/en-us/microsoft-365/loop/cpcn-storage)
- [Summary of governance, lifecycle and compliance capabilities for Loop](https://learn.microsoft.com/microsoft-365/loop/loop-compliance-summary)
- [Summary of governance, lifecycle and compliance capabilities for Copilot Pages and Copilot Notebooks](https://learn.microsoft.com/en-us/microsoft-365/loop/cpcn-compliance-summary)
- [Manage Loop experiences (admin configuration)](https://learn.microsoft.com/en-us/microsoft-365/loop/loop-admin-configuration?view=o365-worldwide)
- [Overview of Teams and SharePoint integration](https://learn.microsoft.com/en-us/sharepoint/teams-connected-sites)
- [Data, privacy, and security for Microsoft 365 Copilot](https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy)
- [Compare Microsoft Loop, Copilot Pages, and Copilot Notebooks](https://support.microsoft.com/en-us/microsoft-365-copilot/compare-microsoft-loop-copilot-pages-and-copilot-notebooks)
