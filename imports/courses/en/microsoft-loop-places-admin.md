# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft Loop Admin Settings and Places Setup (2026) (53 characters) |
| Meta description | Microsoft Loop admin settings explained: Cloud Policy, Set-SPOTenant, the two-policy rule, compliance gaps, plus Places buildings, roles and licensing. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/microsoft-loop-places-admin/` |
| Main keyword | Microsoft Loop admin settings |
| Search intent | Admin how-to: "which settings control Loop components and Loop workspaces, and what else do I have to set up so Loop and Places work in my tenant?" Audience: Microsoft 365, SharePoint and Exchange admins, workplace and facilities IT |
| Secondary keywords | disable Loop workspaces, Create Loop workspaces in Loop policy, Set-SPOTenant IsLoopEnabled, Loop workspace compliance, ownerless Loop workspace, Microsoft Places setup, Initialize-Places, Places Administrator role, Places licensing 2026, Teams Shared Space desk license, workplace check-in Places |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,344 (`wc -w`, H1 to end of "Conclusion and next steps") |
| Language version | US English (`en-US`) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "Microsoft Loop admin settings disable Loop workspaces Cloud Policy" and "Microsoft Places deployment guide buildings floors desks PowerShell". NEURONwriter was not used.

| Page | What it covers | Gaps |
|---|---|---|
| learn.microsoft.com "Manage Loop workspace experiences in SharePoint Embedded" | Cloud Policy settings, admin center shortcut, propagation times, the two-policy rule | One product per page; no decision guide, no compliance view, no worked example |
| learn.microsoft.com "Manage Loop components in OneDrive and SharePoint" | Component policies and `Set-SPOTenant` switches | Does not connect to workspaces, ownership or Purview gaps |
| learn.microsoft.com "Summary of governance, lifecycle and compliance capabilities for Loop" | Capability table with status per feature | Reference table, no prioritized actions |
| learn.microsoft.com Places "Quick setup of buildings and floors" and "Configure administrator roles" | PowerShell and portal setup, roles | Split over many pages; licensing and check-in are separate topics |
| techcommunity.microsoft.com Loop preview announcement and forum threads (seen in the results, not opened) | Launch news, community questions | Outdated or unstructured |

**Gaps this article fills:** Microsoft's pages are accurate but scattered over a dozen articles, and none of the ranking results combines them into one admin plan. This article puts the Loop controls (Cloud Policy, SharePoint PowerShell, Conditional Access) into one table, explains what the controls do not do, lists the compliance gaps that matter before regulated teams adopt Loop workspaces, and then walks through Places from room mailbox cleanup to roles, licensing and workplace check-in, with two worked examples and current licensing as of December 2026.

---

# Microsoft Loop Admin Settings and Places Setup: A Practical Admin Guide

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Microsoft Loop admin settings live in two places. Cloud Policy (config.office.com) controls Loop workspaces and Loop components in Outlook, OneNote and Whiteboard, per user or group. SharePoint PowerShell (`Set-SPOTenant -IsLoopEnabled`) controls Loop components in Teams, tenant-wide. Neither blocks existing Loop content, which needs Conditional Access. Microsoft Places is a different kind of project: it needs a clean building, floor and room hierarchy, the right admin roles and, since April 1, 2026, space licenses for desk booking [2][3][7][8].

> **Key takeaways**
> - You must configure both Cloud Policy and SharePoint PowerShell to fully control Loop. "Cloud Policy alone doesn't control Teams experiences" [2].
> - Loop policies do not restrict access to existing Loop files or workspaces [2].
> - To stop the personal SharePoint Embedded container, disable both **Create Loop workspaces in Loop** and **Create and view Copilot Pages and Copilot Notebooks** for the same user [1][2].
> - Loop workspaces do not support Information Barriers and have no end-user recycle bin [4].
> - Places core features, including Places Finder and Explorer, need only a qualifying Microsoft 365 or Teams license. Desk booking, auto-release and occupancy reports need a space license (as of December 2026) [7].
> - Most Places features depend on a complete hierarchy of buildings, floors, sections, rooms and desks [6][8].

> **About this unit:** This is unit 8 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. Unit 7 covered [Teams, Viva Engage and Viva Learning](https://www.m365.fm/learn/course/m365-administration-professional/teams-viva-engage-viva-learning-admin/). This unit covers two features that look like user features but need admin decisions. Unit 9 continues with [SharePoint permission audits](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-permission-audit/).

## Why Loop and Places are admin topics

The first video of this unit introduces Loop workspaces as a "digital project room": one workspace per project, pages inside it, and portable components that stay in sync when you paste them into a Teams chat or an Outlook email. The second video introduces Microsoft Places as a digital reception desk for the office: work plans, desk and room booking, check-in and analytics.

Both videos show the user side. Both features create admin work that users never see:

- **Loop** creates content in new storage places, including SharePoint Embedded containers that do not appear as normal SharePoint sites. It changes what your retention, eDiscovery and sharing settings cover.
- **Places** depends on directory data that most tenants never cleaned up: room mailboxes with inconsistent names, no building or floor metadata, desks that exist only in a facilities spreadsheet.

This article is about those admin decisions. For the user question "should we use Loop, SharePoint or Teams for this content?", see the decision guide at the end of the Loop part.

## Microsoft Loop admin settings at a glance

Loop has three experiences, and each one has its own switch [2][3]:

| What you control | Tool | Setting | Scope |
|---|---|---|---|
| Loop workspaces, including Teams channel workspaces | Cloud Policy | **Create Loop workspaces in Loop** | All users or a group |
| Loop components in Outlook, OneNote, Whiteboard and the Teams New Calendar | Cloud Policy | **Create and view Loop files in Microsoft apps that support Loop** | All users or a group |
| Loop components in Outlook and the Teams New Calendar only | Cloud Policy | **Create and view Loop files in Outlook** | All users or a group |
| Loop components in Teams chats and channels | SharePoint PowerShell | `Set-SPOTenant -IsLoopEnabled` | Tenant-wide |
| Collaborative meeting notes in Teams | SharePoint PowerShell | `Set-SPOTenant -IsCollabMeetingNotesFluidEnabled` | Tenant-wide |
| Copilot Pages and Copilot Notebooks | Cloud Policy | **Create and view Copilot Pages and Copilot Notebooks** | All users or a group |

Microsoft states it plainly: "You must configure BOTH Cloud Policy and SharePoint PowerShell to fully control Loop in your organization" [2]. Teams-related settings always apply to the whole tenant; only Cloud Policy settings can target groups [2].

The setting for "Microsoft apps that support Loop" does not cover Loop workspaces, Teams, Copilot Pages or Copilot Notebooks [3]. Admins who switch it off and expect Loop to disappear are often surprised.

### Where to change the Cloud Policy settings

1. Go to config.office.com and open **Customization > Policy Management** [2].
2. Create a policy or edit an existing one.
3. Under **Choose the scope**, select all users or a group.
4. Under **Configure Settings**, find the Loop setting and set it to enabled or disabled.
5. Save and wait. If earlier policy configurations exist, the change takes up to 90 minutes. If there were none, it takes up to 24 hours [2].

There is also a shortcut in the Microsoft 365 admin center: **Home > Org settings > Services > Loop**. That checkbox "only" controls Loop workspaces and writes the **Create Loop workspaces in Loop** setting for all users [2]. Microsoft recommends reviewing Cloud Policy afterwards, because a group-scoped policy you created earlier may still exist next to it.

### Where to change the Teams settings

Loop components in Teams chats and channels are controlled with SharePoint Online PowerShell [2][3]:

```powershell
Get-SPOTenant            # check IsLoopEnabled and IsCollabMeetingNotesFluidEnabled
Set-SPOTenant -IsLoopEnabled $false
Set-SPOTenant -IsCollabMeetingNotesFluidEnabled $false
```

If your organization has several regions (multi-geo), you must disable Loop components in every region to get consistent results [2][3]. Microsoft only says that Teams changes take "a short time" to apply [2].

### What the controls do not do

Three limits are easy to miss:

1. **Existing content stays reachable.** "These admin controls don't restrict access to existing Loop files or workspaces" [2]. A policy stops creation, not access. To block access to existing Loop content or the Loop app, use Conditional Access. To restrict collaboration between groups, Microsoft points to Information Barriers [2][3]. Unit 4 covers [Conditional Access](https://www.m365.fm/learn/course/m365-administration-professional/conditional-access-sign-in-troubleshooting/).
2. **Components are always editable.** Loop components are default on and "are always shared as editable by others", even if your default sharing link for other files is view-only [3]. Check your sharing defaults under **SharePoint admin center > Policies > Sharing** [3] and tell users that a pasted component is a live edit link.
3. **One policy is not enough for the personal container.** Loop My workspace shares one user-owned SharePoint Embedded container with Copilot Pages and Copilot Notebooks. The container "can be created when either" the Loop workspace policy or the Copilot Pages and Notebooks policy allows it. To prevent it, disable both for the same user [1][2]. Copilot Notebooks is now called Copilot Workspaces, rolling out in phases since late October 2026 [12]. Copilot Pages and Notebooks created since November 2025 are stored in OneDrive for Business; older ones stay in the user-owned SharePoint Embedded container next to Loop My workspace [13].

## Loop licensing and technical requirements

As of December 2026, Microsoft's requirements page lists [1]:

| Experience | Requirement |
|---|---|
| Loop components | A OneDrive or SharePoint license |
| Loop workspaces | The "Loop with workspaces" service plan in an eligible license |
| @mentions and workspace sharing | An Exchange Online mailbox. Users with Exchange on-premises mailboxes have limited capabilities |
| Network | Firewall and proxy set according to Office 365 URLs and IP ranges, and WebSocket traffic allowed to `*.svc.ms` and `*.office.com` |

Availability also depends on your cloud. Loop workspaces are available in the commercial cloud only, not in US Government clouds. Loop components in Teams are available in GCC, GCC High and DoD [1]. "For environments where a Loop experience is unavailable, users can't create that experience and admins can't enable it through policy" [1].

Two retirements matter for older training material, including some demos: Word for the web stopped supporting the insertion of Loop components on September 1, 2025, and OneNote for the web was scheduled to retire it in mid-September 2026. The OneNote desktop app for Windows keeps the full experience [1].

### Storage and quota

Loop components create `.loop` files in OneDrive, SharePoint or SharePoint Embedded, and that storage counts against your SharePoint quota [1]. Loop workspaces also count against the tenant quota. Each workspace has a maximum size of 25 TB, and that limit cannot be changed [5]. There is no admin control to set storage limits for individual SharePoint Embedded containers [4].

In the SharePoint admin center, PowerShell and Purview audit data, the container application name is always **Loop** [5]. Use that name when you search audit logs or list containers.

## Loop governance and compliance before regulated teams adopt it

Loop components stored in OneDrive or SharePoint behave like other files there. Loop workspaces live in SharePoint Embedded containers, and that changes several compliance answers. Microsoft's capability summary, last updated July 6, 2026, shows [4]:

| Capability | Loop workspaces | Loop pages and components |
|---|---|---|
| Retention policies | Supported, per workspace | Supported for all `.loop` files |
| Retention labels | Not for containers; use retention policies | Limited manual application |
| Sensitivity labels | Per workspace, at container level | Available |
| eDiscovery | Supported; add the container as a data source manually until the rollout is complete | Supported |
| Legal hold on My workspace as custodian source | Supported; picker selection listed as rolling out, expected October 2026; otherwise add the container URL manually | Supported (Preservation Hold Library) |
| Information Barriers | Not supported | Enforced in SharePoint and OneDrive, not in SharePoint Embedded |
| Guest sharing control per workspace | No admin setting; use container sensitivity labels | Follows OneDrive and SharePoint sharing |
| End-user recycle bin | None | Available |
| Versions | 50 major versions by default, configurable per application | Standard versioning |

Read this table with your compliance team before a regulated department moves into Loop workspaces. The two gaps that most often block adoption are Information Barriers and the missing end-user recycle bin. If an admin restores a deleted workspace, the Loop app does not show it again; the user has to open a saved page link [4]. Microsoft's page (last updated July 6, 2026) still lists the custodian picker for My workspace as rolling out, expected October 2026; as of December 2026, check in Purview whether the container appears before you rely on it [4]. Retention and eDiscovery design are covered in unit 14, [Compliance Manager and records management](https://www.m365.fm/learn/course/m365-administration-professional/compliance-manager-records-management/), and unit 15, [eDiscovery and Insider Risk Management](https://www.m365.fm/learn/course/m365-administration-professional/ediscovery-insider-risk-management/).

### Ownership and leavers

Loop workspaces have three ownership models [5]:

- **My workspace** belongs to one user. When the account is deleted, the container is scheduled for deletion and follows the OneDrive deletion lifecycle, with one manual handoff step at departure. You can also reassign it permanently to a new owner [5].
- **Shared workspaces owned by the tenant** have a roster of owners. "If all owners leave the company, the workspace becomes ownerless, remains in the tenant, and isn't automatically deleted." Members cannot delete it until an admin adds new owners [5].
- **Shared workspaces owned by a Microsoft 365 group**, such as Teams channel workspaces, follow the group, similar to a SharePoint team site [5].

Add a Loop step to your leaver process: check whether the person is the last owner of a shared workspace and name a successor before the account is deleted.

### Where Loop content belongs

| Content | Best place |
|---|---|
| A live checklist in a meeting chat | Loop component |
| A short-lived project space with pages and tasks | Loop workspace |
| A final document, a record, anything with retention needs | SharePoint library |
| Ongoing team conversation | Teams channel |

The Loop video in this unit shows tasks synced with Planner and To Do. That works for task lists in Loop and is a good reason to keep active project tasks in Loop. Final decisions and records still belong in SharePoint, because SharePoint has the full set of compliance features from the table above. Our post on [Loop workspaces](https://www.m365.fm/community/u/mirko-p/blog/mastering-microsoft-loop-workspaces-a-step-by-step-implementation-guide/) shows the user setup step by step.

## Microsoft Places: what admins set up

Microsoft describes Places as "an AI-powered workplace app that supports flexible work" that helps organizations optimize space "through occupancy and utilization insights" [6]. Its features are embedded in Teams and Outlook, and it adds individual desk booking to Microsoft 365 [6]. The key sentence for admins: "Most Places features depend on a fully established hierarchy of buildings, floors, rooms, workspaces, and desks" [6].

### Places licensing as of December 2026

The Places video in this unit predates a licensing change. Since April 1, 2026, desk booking moved from a per-user to a per-space model [7]. Microsoft's license page lists the current state [7]:

| Feature | License needed now | Before |
|---|---|---|
| Work plans, workplace presence, automatic work location update, Places card | Qualifying base license | Base license |
| Places Finder and Places Explorer | Qualifying base license | Teams Premium |
| Places management (admin portal) | Base license plus admin permissions | Base license |
| Individual desk booking | Space license on the desk | Teams Premium |
| Auto-release | Space license | Teams Premium |
| Occupancy reports | Space license | Teams Premium |
| Other Places analytics | No extra license | Teams Premium |
| Quick book and Copilot room booking | Microsoft Copilot license | Teams Premium / Copilot |

Qualifying base licenses include Microsoft 365 Business Basic, Standard and Premium, Microsoft 365 or Office 365 E1, E3 and E5, the education plans A1, A3 and A5, frontline F1 and F3, and Teams Enterprise, Essentials and standalone plans [7].

Space licenses [7]:

- **Teams Rooms** for meeting rooms (auto-release and occupancy reports).
- **Teams Shared Space**, renamed from Shared Device, for bring-your-own-device rooms, common area phones and desks.
- **Teams Shared Space - Single Space**: you get three free ones for each purchased Shared Space license. They work for rooms and desks, but not for common area phones. If you use the paid license on a common area phone, you lose the three free ones for rooms or desks.

So one paid Shared Space license used on a desk covers four bookable desks. Customers with active Teams Premium subscriptions keep the premium desk features until renewal [7].

### Step 1: clean up room mailboxes

Places reads the rooms and workspaces you already have in Exchange. The bulk import cmdlet `Initialize-Places` uses **RoomList** information "to infer the building and floor name of each room, or workspace" [8]. New rooms are still created with Exchange PowerShell [8]. Before you touch Places, fix the basics:

- Consistent room names, for example "BER-03-Orion" for Berlin, floor 3.
- Correct capacity.
- One room list per building.
- Building and floor metadata on each room mailbox.

That last point gained weight in 2026. "Starting July 28, 2026, for tenants that haven't built any places hierarchy, Microsoft Places will automatically generate the hierarchy based on the building and floor metadata configured on room mailboxes through Set-Place" [8]. If your metadata is wrong, the automatic hierarchy is wrong too. Tenants that already built a hierarchy continue manually [8].

### Step 2: build the hierarchy

The hierarchy is **Buildings > Floors > Sections > Rooms and workspaces** [8]. Rooms can sit under a floor or a section. Desks and desk pools must sit under a section; otherwise they are not processed [8].

Two ways to build it [8][10]:

**PowerShell**, best for the first build and bulk changes:

```powershell
Install-Module -Name MicrosoftPlaces -Force
Connect-MicrosoftPlaces
Initialize-Places        # option 1: export suggested mapping CSV, option 2: import
Set-PlacesSettings -EnableBuildings 'Default:true'
```

`Initialize-Places` exports a CSV with inferred building and floor names. You correct the first two columns, keep only the four columns Microsoft names, and import it again [8]. Manual creation uses `New-Place -Type Building`, `New-Place -Type Floor -ParentId ...` and `Set-PlaceV3 -ParentId ...` for rooms [8]. Buildings are not visible in Places experiences by default; the `Set-PlacesSettings` line above turns them on [8].

**Places management portal**, best for day-to-day changes and facilities staff [10]. You can create buildings, floors and sections and add rooms, desk pools and individual desks there [8]. Microsoft notes that most organizations use both: "PowerShell to establish the environment and the Places management portal for ongoing administration" [10]. The video in this unit says the portal replaced PowerShell. In practice both exist.

Timing: new buildings, floors and sections appear right away, but changes to rooms and workspaces can take up to 24 hours [8].

### Step 3: delegate with the right roles

Places has three admin roles [9]:

| Role | Managed in | Can do |
|---|---|---|
| Places Administrator | Microsoft Entra ID | Full management: onboarding, features, bulk uploads, all buildings and desks, analytics |
| Places Building Administrator | Exchange Online | Floors, sections, rooms, maps, sensors, reservation and auto-release policies for assigned buildings |
| Places Desk Administrator | Exchange Online | Desk mode and desk assignments |

Building and Desk Administrators cannot create resource mailboxes or change room names and capacities [9]. Microsoft recommends the least privileged role and "Global Administrator or Exchange Administrator roles only in exceptional cases" [9]. The Building Administrator role is assigned with `New-ManagementRoleAssignment -Role "PlacesBuildingManagement" -User <user>` [9]. This is where facilities staff get access without becoming Exchange admins.

### Step 4: decide on workplace check-in

The Places video describes check-in and says that sharing your location stays optional and that an admin cannot turn it on for everyone. The current documentation is more nuanced. Workplace check-in updates a user's actual work location from two signals: the Wi-Fi network (building by BSSID) and desk peripherals that an admin has configured [11]. It is "always off by default" [11]. When an admin enables it, there are two modes for Wi-Fi [11]:

- **Inform mode:** "a user's location will be shared with coworkers unless they opt out."
- **Ask mode:** "a user's location is not shared with coworkers unless they choose to opt in."

So the admin choice decides whether sharing is opt-out or opt-in. Users still need to allow the Teams desktop app to use the operating system's location service, and they can always set or clear their location manually [11]. Microsoft states that check-in "is not a tracking tool", gives admins no monitoring views or history, works only in the desktop app, and clears the location at the end of working hours [11]. Talk to your works council or privacy team before you pick Inform mode.

Setup uses a Teams policy and Places settings [11]:

```powershell
New-CsTeamsWorkLocationDetectionPolicy -Identity wld-enabled -EnableWorkLocationDetection $true
Grant-CsTeamsWorkLocationDetectionPolicy -PolicyName wld-enabled -Identity user@contoso.com
Set-PlacesSettings -Collection Presence -WorkplaceWifiNetworkSSIDList 'Default:SSID-1;SSID-2'
```

With SSIDs only, users show as "In the office". Building-level detection needs the BSSID list, uploaded with `Add-WifiDevices` [11]. After peripheral changes, wait 24 to 48 hours before you test [11].

### Step 5: pilot, measure, adjust

Our recommended rollout order:

1. Pilot work plans with one department.
2. License the desks that people really book, not every desk.
3. Turn on auto-release where rooms and desks are often booked and empty (needs a space license) [7].
4. Review occupancy reports after eight weeks and change the space, not only the booking rules.

Our post on [integrating Teams, Outlook and Places](https://www.m365.fm/community/u/mirko-p/blog/streamlining-your-m365-workflow-integrating-microsoft-teams-outlook-and-places/) shows the user side.

## Worked example 1: Loop for everyone except the legal department

**Situation:** A company with 2,500 users wants Loop workspaces for project teams. Legal works under Information Barriers and must not use Loop workspaces or the personal Loop container yet. Loop components in Teams chats should stay on for everyone.

**Steps:**

1. In Cloud Policy, create a policy scoped to the group SG-Legal: **Create Loop workspaces in Loop** = disabled, **Create and view Copilot Pages and Copilot Notebooks** = disabled. Both are needed to prevent the personal container [2].
2. Leave the tenant-wide default enabled for everyone else.
3. Do not touch `IsLoopEnabled`, because Teams settings are tenant-wide and cannot exclude legal [2].
4. Check whether anyone in legal already created a workspace. The policy does not remove access to existing workspaces [2]. If one exists, move the content to SharePoint and block the Loop app for SG-Legal with Conditional Access [2].
5. Wait up to 90 minutes (or 24 hours if this is the first Cloud Policy configuration) and test with one legal account [2].

**Why:** Information Barriers are not supported in SharePoint Embedded containers [4]. Loop components pasted into Teams chats are stored in OneDrive or SharePoint, where Information Barriers apply [4].

## Worked example 2: Places for two buildings and 300 desks

**Situation:** 900 employees, two buildings in Berlin and Munich, 300 desks, 45 meeting rooms. All users have Microsoft 365 E3. Facilities wants desk booking and data on empty rooms.

**License math (as of December 2026) [7]:**

- Work plans, Places Finder and Explorer: covered by E3. No extra cost.
- Desk booking for 300 desks: each paid Teams Shared Space license on a desk brings three free Single Space licenses, so 300 / 4 = 75 paid licenses if all 300 desks should be bookable.
- Facilities decides that only 160 desks are bookable; 140 are fixed seats. That means 40 paid licenses.
- Rooms: 12 rooms already have Teams Rooms licenses and get auto-release and occupancy reports. The other 33 rooms show booking data but no occupancy reports unless they get a space license.

**Setup:**

1. Fix room names, capacity and room lists in Exchange.
2. Run `Initialize-Places`, correct the CSV, import, enable buildings [8].
3. Create sections per floor zone and add desk pools in the Places management portal [8].
4. Assign Places Building Administrator to the two facility leads [9].
5. Enable check-in in Ask mode first, after a privacy review [11].

**Result:** The license bill covers bookable desks only. Facilities manage floors without Exchange admin rights. After eight weeks, occupancy reports for the licensed rooms show which rooms to convert.

## Common mistakes

| Mistake | Why it hurts | Fix |
|---|---|---|
| Switching off Loop in Cloud Policy only | Teams components stay on [2] | Also set `IsLoopEnabled` |
| Expecting a policy to hide existing workspaces | Policies stop creation, not access [2] | Conditional Access |
| Disabling only the Loop workspace policy | The personal container still appears through Copilot Pages [2] | Disable both policies |
| Moving regulated teams into workspaces without a review | No Information Barriers, no end-user recycle bin [4] | Review the capability table first |
| No owner plan for shared workspaces | Ownerless workspaces stay forever [5] | Leaver step for last owners |
| Announcing Places before the hierarchy is done | Wrong buildings, missing desks | Clean room data first [8] |
| Licensing every desk | Unused desks cost money | License bookable desks only [7] |
| Granting Exchange admin to facilities | Too much privilege | Places Building or Desk Administrator [9] |

## FAQ

### How do I disable Microsoft Loop workspaces?

Set **Create Loop workspaces in Loop** to disabled in Cloud Policy at config.office.com, for all users or a group, or clear the Loop checkbox under **Org settings > Services > Loop** in the Microsoft 365 admin center. Changes take up to 90 minutes, or up to 24 hours on a first configuration [2].

### How do I turn off Loop components in Teams?

Run `Set-SPOTenant -IsLoopEnabled $false` in SharePoint Online PowerShell. The setting is tenant-wide. In multi-geo tenants, set it in every region [2][3].

### Does disabling Loop delete existing Loop content?

No. The controls do not restrict access to existing Loop files or workspaces. Use Conditional Access to block the Loop app or existing content [2].

### Do Loop workspaces support retention and eDiscovery?

Yes, with retention policies per workspace and eDiscovery search, review and export. Retention labels do not apply to workspace containers, and Information Barriers are not supported (as of December 2026) [4].

### What happens to a Loop workspace when the owner leaves?

A personal My workspace follows the OneDrive deletion lifecycle and can be reassigned. A shared workspace whose owners all left becomes ownerless and stays until an admin adds a new owner [5].

### Is Microsoft Places free with Microsoft 365?

The core features are included with qualifying licenses such as Business Basic, Standard, Premium, E1, E3 and E5. Desk booking, auto-release and occupancy reports need a space license (as of December 2026) [7].

### How do I add buildings and floors to Microsoft Places?

Use `Initialize-Places` in the MicrosoftPlaces PowerShell module to import rooms by room list, or create buildings, floors and sections in the Places management portal. Enable buildings with `Set-PlacesSettings -EnableBuildings 'Default:true'` [8].

### Can admins see where employees are with Places check-in?

No. Workplace check-in gives admins no monitoring views or location history. It is off by default; in Inform mode, locations are shared with coworkers unless users opt out [11].

## Conclusion and next steps

Microsoft Loop admin settings come down to three rules: use both Cloud Policy and SharePoint PowerShell, remember that policies stop creation but not access, and disable both the Loop and the Copilot Pages policy if you want no personal container. Then check the compliance table before regulated teams adopt workspaces. Places is a data project first: clean room mailboxes, a complete hierarchy, delegated roles and space licenses only where desks are really booked.

Next steps:

1. Run `Get-SPOTenant` and note `IsLoopEnabled` and `IsCollabMeetingNotesFluidEnabled`.
2. Review your Loop Cloud Policy settings and their scopes.
3. Add a "last owner of a Loop workspace" check to your leaver process.
4. Export your room mailboxes and room lists and fix names, capacity and building metadata.

Then continue with unit 9, [SharePoint permission audits](https://www.m365.fm/learn/course/m365-administration-professional/sharepoint-permission-audit/), where oversharing in sites, libraries and links becomes the focus. All units are on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He helps organizations introduce new Microsoft 365 workloads with clear settings, owners and licenses.

# Sources

1. Loop requirements (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/loop/loop-requirements (S)
2. Manage Loop workspace experiences in SharePoint Embedded (footer: last updated June 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/loop/loop-workspaces-configuration (S)
3. Manage Loop components in OneDrive and SharePoint. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/loop/loop-components-configuration (S)
4. Summary of governance, lifecycle and compliance capabilities for Loop (last updated July 6, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/loop/loop-compliance-summary (S)
5. Overview of Loop workspaces storage and permissions (last updated June 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/loop/loop-workspaces-storage-permission (S)
6. Microsoft Places overview (last updated August 5, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/places/places-overview (S)
7. License requirements: Microsoft Places. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/places/what-is-places/license-requirements (S)
8. Quick setup of buildings and floors (last updated July 31, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/places/get-started/quick-setup-buildings-floors (S)
9. Configure administrator roles (Microsoft Places) (last updated August 5, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/places/configure-admin-roles (S)
10. Microsoft Places management overview (last updated August 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/places/managementoverview (S)
11. Workplace check-in (auto-detect work location) in Microsoft Places. Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/places/configure-auto-detect-work-location (S)
12. Copilot Notebooks is now Copilot Workspaces (updated November 6, 2026). Microsoft Support. https://support.microsoft.com/microsoft-365-copilot/copilot-notebooks-to-copilot-workspaces (S)
13. Overview of Copilot Pages and Copilot Notebooks storage (last updated November 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/loop/cpcn-storage (S)

All sources opened on December 4, 2026.

# Editorial notes

- Videos of this unit: tfVN2VHxm9g "Microsoft Loop Workspaces Simply Explained" (9:00) and HucrS2MAUHk "Microsoft Places Simply Explained" (10:58). Both open with an announcement for an event in January 2027 (still upcoming on December 4, 2026).
- Video statements flagged in the text: HucrS2MAUHk predates the April 1, 2026 Places licensing change [7]; it says admins cannot enable location sharing for everyone, while [11] has an Inform mode (opt-out); it says the portal replaced PowerShell, while [10] recommends both. Not repeated: the Places video's "30 minutes a day" coordination figure and the 48%/43% survey figures (not verified). tfVN2VHxm9g's To Do sync is mentioned as shown in the video; no separate source opened for it.
- Copilot Notebooks rename to Copilot Workspaces and OneDrive storage since November 2025 are stated from the course-wide fact list of December 4, 2026, not from a source opened for this article. Verify against Microsoft's Copilot Pages and Notebooks storage page before publication.
- Overlap check: the Copilot Productivity course unit "Loop vs SharePoint vs Teams" covers Loop storage and the user decision. This article keeps the decision table short and focuses on admin controls, compliance and Places setup. The Copilot course unit on Forms and Places covers Places from the user and licensing side; this article adds hierarchy, roles and check-in.
- Places Desk Administrator role name for `New-ManagementRoleAssignment` is not shown in [9]; the article only gives the Building role command.
- [7] and [11] showed no update date in the fetched text.
- Practical guidance without a source is our recommendation: room naming scheme, rollout order, leaver step, both worked examples (fictional; license math follows [7]).
- Internal links: course page 2x, previous unit 7, next unit 9 (2x), units 4, 14 and 15; blog posts verified in data/sidebar_related.json (Loop workspaces guide, Teams/Outlook/Places); author entity in data/entities.json.
- Volatile facts to recheck monthly: Places licensing [7], automatic hierarchy generation [8], legal hold rollout for My workspace [4], Loop cloud availability [1].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the course guide's Unit 8 section, the two video summaries and German transcripts, and 11 Microsoft Learn sources opened on December 4, 2026.
- Main keyword "Microsoft Loop admin settings" in meta title, meta description, H1, short answer, an H2 and the conclusion.
- No em dashes, no exam codes, no YouTube links.
- `wc -w` H1 to end of conclusion: 4,297.

### Round A: fact check 2026-12-04

- Opened [12], [13]; re-opened [4], [9]. Fixed: the Notebooks rename and OneDrive storage are now sourced. The rename comes from Microsoft Support (phased rollout from late October 2026) [12], not the Learn storage page, which does not mention it; [13] confirms OneDrive for Business storage and legacy content created before November 2025 staying in the container. Legal hold: [4] still says rolling out, expected October 2026; softened. Confirmed: Places Desk Administrator is assigned through Exchange Online; [9] gives no cmdlet, so none is stated.

### Round B: critic/SEO/expert 2026-12-04
- Checked: Updated/reading time line and About box (unit 8 of 20) present; short answer covers the search intent; meta title 53, description 151 characters; FAQ 8 questions; course page linked 2x; prev (unit 7) and next (unit 9) links correct; no overlap with units 7 and 9.
- Word count (`wc -w`, H1 to end of conclusion): 4,344. No change.
- No exam codes, no em dashes, no YouTube links.
