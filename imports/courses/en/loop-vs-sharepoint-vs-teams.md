# SEO metadata

| Field | Value |
|---|---|
| Meta title | Loop vs SharePoint vs Teams: Where Shared Work Belongs (54 characters) |
| Meta description | Loop, SharePoint or Teams? See where each one stores content, who owns it, what happens when people leave and how the choice changes what Copilot finds. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/copilot-productivity-professional/loop-vs-sharepoint-vs-teams/` |
| Main keyword | Loop vs SharePoint vs Teams |
| Search intent | Informational and decision intent: "which of the three should my team use for what, and what are the consequences?" Audience: team leads, project managers, Copilot champions and Microsoft 365 admins |
| Secondary keywords | Microsoft Loop vs SharePoint, Loop vs Teams, where are Loop components stored, Loop workspace storage, SharePoint Embedded Loop, Loop workspace owner leaves, Copilot Pages storage, Loop and Copilot, Teams channel files SharePoint |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,352 (`wc -w`, H1 to end of "Conclusion and next steps", after round B) |
| Language version | US English (`en-US`) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Microsoft Loop vs SharePoint vs Teams when to use which". NEURONwriter was not used.

| Page | approx. words | What it covers | Gaps |
|---|---|---|---|
| techtarget.com "Comparing Microsoft Loop vs SharePoint for businesses" | 900 | What SharePoint is, what Loop is, differences in real-time updates and integration | Published October 2022; no storage containers, no ownership, no Copilot, no admin policies, no licensing; Teams only in passing |
| support.microsoft.com "Compare Microsoft Loop, Copilot Pages, and Copilot Notebooks" | 600 | Purpose, collaboration, Copilot depth and storage of Loop, Pages and Notebooks | Does not compare with SharePoint sites or Teams channels; no decision steps, no lifecycle advice |
| k-state.edu "Microsoft Loop or Copilot Pages?" | 190 | Loop for evolving workspaces, Pages for turning notes into usable content | No storage, no ownership, no SharePoint or Teams, no admin view |
| techcommunity.microsoft.com forum "SharePoint vs Loop vs other Microsoft 365 productivity tools" | thread | Community opinions | Unstructured, no sources, mixed accuracy |
| Several vendor blogs (withum.com, virtosoftware.com, positioniseverything.net) | 800 to 1,500 | Feature lists, launch-era descriptions | Dated, feature-first, no lifecycle or Copilot angle |

**Gaps this article fills:** No ranking page explains the three tools through the question that actually decides the outcome: which container stores the content, who owns it and what happens when people leave. This article gives Microsoft's current storage map (including Teams chat notes and channel workspaces), a need-by-need decision table, the effect on Copilot answers, two worked examples (a project and a departure), an admin checklist with the two-policy rule, compliance limits for Loop and Pages, licensing as of December 2026, and FAQs phrased like real searches.

---

# Loop vs SharePoint vs Teams: Where Shared Work Belongs So Copilot Finds It

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** Use Loop to draft and co-edit fast, Teams to talk and decide, and SharePoint to keep the final, official version. The app you pick matters less than where it stores the content. Each storage place brings its own permissions, owner and lifecycle. Copilot only finds what the asking person can already open, so content with one clear home and an owner gives better answers [1][4][5].

> **Key takeaways**
> - Loop content is stored in different places depending on where you create it: a SharePoint Embedded container, your OneDrive or a team's SharePoint site [1].
> - Loop "My workspace" sits in one user-owned container that also holds Copilot Pages and Notebooks created before November 2025; newer Pages and Notebooks are stored in OneDrive for Business. Both follow the OneDrive deletion lifecycle when the user leaves [1][11].
> - Files in a standard Teams channel live in the team's SharePoint site. Private and shared channels each get their own site [4].
> - A shared Loop workspace becomes ownerless if all owners leave the company. It is not deleted automatically [1].
> - Copilot "only surfaces organizational data to which individual users have at least view permissions" [5]. Storage decides permissions, so storage decides what Copilot can quote.
> - Simple rule: draft in Loop, decide in Teams, store the result in SharePoint.

> **About this unit:** This is unit 7 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. Unit 6 covered [Copilot Pages and Notebooks](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-pages-and-notebooks/). This unit decides where shared work should live. Unit 8 continues with [Forms, Places and knowledge](https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-forms-places-copilot/).

## Why "which tool" is really a storage question

The long first video of this unit opens with a question nobody asks on the first day of a project: where is this content actually stored? People ask it later. Someone leaves. An auditor calls. A customer sees a page they should never have seen. By then the answer is a surprise.

The video's main point is worth repeating: the real question is not which app to use but which storage and permission model sits behind it. Work no longer starts in a tool. It starts in context. You are in a chat, someone asks a question, and you type an answer worth keeping. You are in a meeting and notes appear. You ask Copilot and get a draft better than your own. The content comes first. Its home comes later, if at all.

The result in many organizations: notes in five places. Some in a Teams chat, some in a Loop component pasted into that chat, some on a Copilot page, some in an old OneNote notebook, and a few in SharePoint. Ask ten people where the latest version is and you get five answers.

The container that catches the content decides three things:

1. **Who can open it.** A paragraph in a team's channel inherits the team's access. The same paragraph on your personal page is visible to you only, until you share it.
2. **Who owns it.** The author is not always the owner. The owner is whoever controls the container: you, the workspace owners or the team's Microsoft 365 group [1].
3. **What happens over time.** Retention, deletion and handover follow the container, not the content [1].

Once you see the three tools as three kinds of containers, the choice gets much easier.

## Where Loop, Teams and SharePoint content is stored

Microsoft documents where Loop content lands, depending on where it was first created. This table follows Microsoft Learn as of December 2026 [1]:

| Created in | Stored in | Lifetime managed by |
|---|---|---|
| Loop app, My workspace | SharePoint Embedded, user-owned container | User account |
| Loop app, shared workspace | SharePoint Embedded, shared container | Workspace owners |
| Teams channel workspace | SharePoint Embedded, shared container | Microsoft 365 group |
| Teams chat notes | SharePoint Embedded container | Teams chat |
| Teams channel meeting | SharePoint site, `Meetings` folder | Microsoft 365 group |
| Teams channel | SharePoint site, channel folder | Microsoft 365 group |
| Teams private chat | OneDrive, `Microsoft Teams Chat files` folder | User account |
| Teams private meeting | OneDrive, `Meetings` folder | User account |
| Outlook email | OneDrive, `Attachments` folder | User account |
| OneNote for Windows or the web | OneDrive, `OneNote Loop files` folder | User account |
| Whiteboard | OneDrive, `Whiteboard\Components` folder | User account |

Microsoft adds one important note: the My workspace container "is the same physical user-owned container used by Copilot Pages and Copilot Notebooks" [1]. It is labeled "Pages" if the person opens the Microsoft Copilot app first, or "My workspace" if they open the Loop app first [1]. Microsoft's newer storage page narrows this: Pages and Notebooks created since November 2025 are stored in the user's OneDrive for Business, and only older ones stay in that container [11].

For Teams itself, the rules come from the SharePoint side. A SharePoint site is created automatically for every team. All standard channels share that parent site, and each standard channel's Files tab points to a folder in its default document library [4]. Each private channel and each shared channel has its own SharePoint site, and only members of that channel can access it [4].

**What to take from the table:**

- A Loop component you paste into a one-to-one chat or an email lives in **your** OneDrive. You own it, and it follows your account.
- A Loop component you post in a **channel** lives in the team's SharePoint site. The team owns it.
- Workspaces and pages live in **SharePoint Embedded** containers. These use SharePoint technology but are not sites you browse in the SharePoint admin center like a team site.

## Loop vs SharePoint vs Teams: the decision table

| Need | Best place | Why | Watch out |
|---|---|---|---|
| Co-edit a list, agenda or table inside a chat or email | Loop component | A component "stays in sync across all the places that it is shared" [7] | In a private chat or Outlook it is stored in the creator's OneDrive [1] |
| A project room with pages, tasks and notes for a small team | Loop workspace (shared, or created from a Teams channel) | Pages and components in one place; channel workspaces are managed by the team's group [1] | A tenant-owned shared workspace becomes ownerless if all owners leave [1] |
| Daily conversation, quick decisions, meetings | Teams channel | Files posted in a standard channel land in the team's SharePoint site [4] | Chats are not a filing system |
| Official documents, records, policies, final versions | SharePoint site (often the one behind a team) | Site-level permissions, retention, versioning and metadata | Permissions drift; review them |
| Your own notes and AI drafts | Loop My workspace or Copilot Pages | Private by default, "similar to OneDrive" [1] | Personal storage (container or OneDrive); follows your account [1][11] |
| Content customers or partners must see | SharePoint with a defined sharing model, or a shared channel | Shared channels have their own site with their own members [4] | Avoid Loop workspaces unless your admin has set up guest access with labels [2] |

The rule that falls out of the table: **draft in Loop, decide in Teams, store the result in SharePoint.** Loop is fast and flexible. Teams is where people talk. SharePoint is where an organization keeps what it must find again in a year.

## What each one does well

### Loop components: fast, but personal by default

The [Loop component](https://www.m365.fm/community/u/mirko-p/blog/microsoft-loop-explained-components-teams-tips/) is a portable piece of content. You can put it in a Teams chat or channel, an Outlook email, a OneNote page or a whiteboard, and every copy stays live [7]. In Teams, "everyone will be able to edit it inline and see changes instantly" [7].

Good uses: a meeting agenda everyone fills in before the meeting, a quick table of open questions, a shared task list. Task lists in Loop connect to Planner: once you assign someone a task, they see it in the **Assigned to me** section of My Tasks in Planner [9]. In a task list you can only change titles, assignees and due dates; for checklists or attachments you open the task in Planner [9]. The plans created this way are lightweight, so any member can delete them [9]. The second video of this unit also shows the To Do side; Planner is the part we could confirm in current Microsoft documentation.

The catch: because a component created in a private chat or email sits in the creator's OneDrive [1], it carries the creator's lifecycle. If that person leaves, the component goes where their OneDrive goes.

### Loop workspaces: a project room with an end date

The second video of this unit explains a [Loop workspace](https://www.m365.fm/entity/loop-workspaces/) as a digital project room. It brings pages, notes and tasks together instead of scattering them across apps, and it can be created from a Teams channel. (The video opens with an event announcement that is now in the past; skip the first minute.)

A workspace works well for:

- A product launch where five people need a checklist, notes and a decision log.
- A recurring meeting series with a shared agenda page.
- Brainstorming that will later become a formal document.

It works less well for regulated records, content that must outlive the project team, and anything a customer will read.

Microsoft distinguishes two kinds of shared workspace [1]. A **tenant-owned** workspace is governed by its list of owners. A **group-owned** workspace, such as one created from a Teams channel, is managed by the Microsoft 365 group, "similar to the management of SharePoint Team sites" [1]. If your team already has a channel, creating the workspace there gives it the team's ownership model for free.

**Set up a workspace that does not become an orphan:**

1. Create it from the team's channel if one exists. Otherwise, add at least two owners from the start.
2. Add a "Read me" page with the purpose, the end date and where final results go.
3. Use one task list for the whole workspace, not one per page.
4. At the end date, move decisions and final documents to the team's SharePoint site.
5. Archive or delete the workspace, or tell your admin it can be cleaned up.

Our [step-by-step Loop workspaces guide](https://www.m365.fm/community/u/mirko-p/blog/mastering-microsoft-loop-workspaces-a-step-by-step-implementation-guide/) goes deeper into the setup.

### Teams: the conversation layer

Teams is where work is discussed. Its files are not in Teams at all. Standard channel files live in the parent SharePoint site, and private and shared channels each have their own site [4]. Team permissions are synced with the parent site, and Microsoft recommends managing them through Teams [4].

What Teams is bad at is being a library. Decisions buried in a long chat thread are hard to find, even for Copilot. Copilot in Teams chats works within the thread with a 30-day default time frame, and it "can't summarize images, loop components, or files shared in the chat thread" [10]. If the decision lives in a Loop component inside the chat, the chat summary will not include it. Unit 5 covers [Copilot in Teams](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-in-teams-and-designer/) in detail.

### SharePoint: the record

SharePoint is built for content the organization has to manage: sites, libraries, version history, metadata and retention rules. The unit of work is the document, placed in a structure someone designed. That is slower than a Loop page. It is also the reason a SharePoint document can still be found, trusted and governed years later.

Use SharePoint for the final version of anything people will rely on: policies, contracts, specifications, approved plans and the decision log a project leaves behind.

## How the choice changes what Copilot finds

Copilot does not get its own access rights. Microsoft states it plainly: Copilot "only surfaces organizational data to which individual users have at least view permissions," and the Semantic Index "honors the user identity-based access boundary" [5]. So the question "what can Copilot see?" is always the question "what can this person see?"

The first video of this unit makes the practical consequence clear. Copilot does not change permissions. It changes probability. Before, a person had to know where a file was and browse to it. Now a one-sentence question pulls content from everywhere that person can open. An old project folder shared with the whole company two years ago is suddenly one prompt away.

Storage shapes Copilot answers in four ways:

1. **Personal containers stay personal.** Content in your OneDrive, My workspace or Pages is private by default [1]. Colleagues' Copilot will not find it until you share it.
2. **Team content reaches team members.** A Loop component in a channel or a file in the team's SharePoint site is available to everyone in the team, and to their Copilot.
3. **Duplicates produce mixed answers.** If the plan exists as a Loop page, a chat message and a Word file, Copilot may quote any of them. It cannot tell which one is final.
4. **Ownerless content goes stale.** Nobody updates a page whose owner left. Copilot keeps quoting it anyway.

The fix is not a Copilot setting. It is the habit of giving each important piece of content one home and one owner. For the permission side in more depth, see unit 10, [Business data and permissions](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/), and our post [What can Copilot access in SharePoint?](https://www.m365.fm/community/u/mirko-p/blog/what-can-copilot-access-in-sharepoint/).

Copilot also works inside Loop itself. Microsoft's comparison rates Loop's Copilot integration as medium: "Loop supports Copilot in some contexts, but not deeply integrated" [8]. Using Copilot in the Loop app requires a Copilot license, as of December 2026 [6].

## Worked example 1: a product launch from Loop to SharePoint

**Situation.** A product team of six prepares a launch in eight weeks. They have a Teams team called "Product" with a channel per product line.

1. **Week 1: set up the room.** The project lead creates a Loop workspace from the "Product A" channel. Because it is a channel workspace, it is stored in a shared container managed by the team's Microsoft 365 group [1]. She adds a "Read me" page: purpose, launch date, owner, and the line "Final documents go to the Product A folder in SharePoint."
2. **Weeks 1 to 6: draft and coordinate.** The team uses one task list. Assigned tasks show up in each person's Planner [9]. Weekly meeting agendas are Loop components posted in the channel, so they are stored in the team's site, not in someone's OneDrive [1].
3. **Decisions.** When the team decides something in a channel thread, someone adds one line to the decision log page in the workspace, with a date and a link to the thread. No decision exists only in chat.
4. **Week 7: finalize.** The launch plan, pricing sheet and FAQ move into Word and Excel files in the channel's SharePoint folder. The team marks them final and removes old drafts.
5. **Week 8: close.** The lead adds "Archived, see SharePoint" to the Read me page.

**The Copilot test.** A sales rep asks Copilot, "What is the launch date and price for Product A?" Copilot cites the final files in SharePoint, not three different drafts. That is the whole point of the move in step 4.

**What would break it:** creating the workspace in the lead's personal My workspace, posting agendas in a private group chat, and leaving final numbers on a Loop page. All of it would then follow one person's account.

## Worked example 2: an employee leaves

**Situation.** Sam, a team lead, leaves the company. Over two years he created Loop components in chats and emails, a tenant-owned shared workspace with himself as the only owner, and a dozen Copilot pages.

What happens, based on Microsoft's documentation [1][3]:

| Sam's content | Where it is | What happens |
|---|---|---|
| Components in private chats and emails | Sam's OneDrive | Standard OneDrive policy for departing users applies [1] |
| Components in team channels | Team's SharePoint site | Unaffected; the team owns them [1] |
| Shared workspace with Sam as only owner | Shared SharePoint Embedded container | Becomes ownerless, stays in the tenant, is not deleted; members cannot delete it until IT adds new owners [1] |
| Copilot pages and notebooks since November 2025 | Sam's OneDrive for Business | Follows the OneDrive deletion lifecycle; deleted items go to the OneDrive recycle bin [11] |
| Older pages and notebooks, My workspace | User-owned container | Follows the OneDrive deletion lifecycle; access and notification are not automatic, an admin must do a manual handoff, and the container can be reassigned to a new owner. Individually deleted legacy notebooks cannot be recovered [3][11] |

**What the team should have done:** two owners on every shared workspace, final content in SharePoint, and a leaver checklist step that asks, "Which of your pages or workspaces does someone else depend on?" Microsoft recommends preserving content before departure by exporting it with Purview or the Graph API, or by adding the container to a retention policy [3].

## Admin checklist: policies, ownership and compliance

Admins shape this choice more than any user. These are the points to check, as of December 2026.

**The personal container.** Loop My workspace and Copilot Pages and Notebooks created before November 2025 share one user-owned container [1][11]. New Pages and Notebooks go to OneDrive for Business; to stop them, disable the Copilot Pages/Notebooks creation policy [11]. To prevent the container from being created for a user, an admin must disable both "Create and view Copilot Pages and Copilot Notebooks" and "Create Loop workspaces in Loop" for that same user. Disabling only one is not enough; a Page or Notebook can still create the container [1].

**Compliance for Loop.** Microsoft's compliance summary for Loop, last updated July 6, 2026 [2]:

- Sensitivity labels are available for Loop pages and components. Workspace labels are set per container in the SharePoint admin center or PowerShell.
- Retention policies are supported. Retention labels cannot be applied from a component; users must open the Loop file in the Loop app.
- eDiscovery and legal hold are supported. Review and HTML export need eDiscovery Premium.
- DLP is supported with policy tips. Audit logs exist for all events.
- There is no admin setting for guest sharing of a single workspace. Use container sensitivity labels for per-workspace external sharing.

**Compliance for Pages and Notebooks** is summarized in unit 6. One point matters for the leaver process: choosing the user's container as an eDiscovery custodian data source was expected to roll out in October 2026; until it reaches your tenant, add the container URL manually [3].

**Admin checklist:**

- [ ] Decide whether users get the personal container, and set both policies consistently [1]
- [ ] Find tenant-owned shared workspaces with a single owner and ask for a second owner
- [ ] Add "pages, workspaces and Loop content" to the leaver process, with a named handoff owner [1][3]
- [ ] Confirm retention policies cover Loop and the user-owned containers [2][3]
- [ ] Define a sensitivity label for workspaces that need guest access [2]
- [ ] Tell users the simple rule: draft in Loop, decide in Teams, store in SharePoint

## Common mistakes

| Mistake | Why it hurts | Fix |
|---|---|---|
| Treating the author as the owner | The author may not be able to fix sharing or retention; the container owner can [1] | Name the container owner on the Read me page |
| One-owner shared workspaces | The workspace becomes ownerless when that person leaves [1] | Two owners from day one, or create it from a Teams channel |
| Final versions on a Loop page | It carries the lifecycle of the page's container, often a personal one | Move final content to SharePoint |
| Decisions only in chat | Hard to find; Copilot's chat summary ignores Loop components and files in the thread [10] | Log decisions on one page or in one document |
| Sharing a workspace with "everyone" for convenience | Every colleague and their Copilot can then quote it [5] | Share with the team or group that needs it |
| Disabling only one of the two container policies | The container is still created [1] | Disable both for the same user, or neither |
| Expecting Copilot to know which version is final | Copilot quotes what the person can access [5] | Delete or archive old drafts |

## Limits and licensing (as of December 2026)

- **Loop components** are available to anyone with access to Teams, Outlook, OneNote, Whiteboard, SharePoint, OneDrive and other supported apps [6].
- **The Loop app** is available to anyone with a work or school account. Creating workspaces is open to anyone with Loop app access who meets the storage requirements; "a SharePoint or OneDrive license (service plan) is required for full feature access" [6]. Personal workspaces need an active OneDrive or OneDrive creation policy; shared workspaces do not [6].
- **Copilot in Loop** requires a Copilot license [6].
- **Copilot Pages and Notebooks** are covered in unit 6. Since November 2025 they are stored in OneDrive for Business; older content stays in the user-owned container described above [11].
- **Collaboration depth differs.** Microsoft's comparison rates Loop high for real-time co-authoring, Pages moderate and Notebooks low [8]. Notebooks have since become shareable Copilot Workspaces (see unit 6).
- **Multi-geo:** Loop content is created in the geo of the user's or group's preferred data location; Microsoft notes that some workspace operations may not work right after a cross-geo move [2].

Microsoft changes these pages often. Check the "last updated" date on each source before you base a policy on it.

## FAQ

### Where are Microsoft Loop components stored?

It depends on where you created them. Components in a Teams private chat, a private meeting, Outlook, OneNote or Whiteboard are stored in the creator's OneDrive. Components in a Teams channel are stored in the team's SharePoint site. Loop workspaces and Teams chat notes use SharePoint Embedded containers [1].

### Should I use Loop or SharePoint for a team knowledge base?

Use SharePoint for knowledge people must trust and find for years. It has site-level permissions, versioning, metadata and retention. Loop is better for drafting and short projects. A good pattern is to draft the article in Loop and publish the final version as a SharePoint page with an owner.

### What happens to a Loop workspace when the owner leaves?

A tenant-owned shared workspace becomes ownerless when all owners leave. It stays in the tenant and is not deleted, but members cannot delete it until an IT admin adds new owners. A workspace created from a Teams channel is managed by the team's Microsoft 365 group. A personal My workspace follows the OneDrive deletion lifecycle [1].

### Is a Loop workspace in Teams the same as a SharePoint site?

No. A channel workspace is stored in a SharePoint Embedded shared container whose lifetime is managed by the team's Microsoft 365 group [1]. The team's files are in a separate SharePoint site. Both use SharePoint technology, but they are different containers.

### Can Copilot see my Loop pages and Copilot Pages?

Copilot only uses content the asking person can open [5]. Your My workspace and Pages are private by default [1], so a colleague's Copilot will not find them unless you share them. Content in a shared workspace or a team's site is available to the people who have access, and to their Copilot.

### Why doesn't Copilot in Teams summarize my Loop component?

Copilot in Teams chats "can't summarize images, loop components, or files shared in the chat thread" [10]. Open the component itself, or keep the decision in a document or page that Copilot can read.

### How do I stop Copilot Pages from creating a personal container?

Disable both "Create and view Copilot Pages and Copilot Notebooks" and "Create Loop workspaces in Loop" for the same user. If only one is disabled, the container can still be created [1]. New Pages and Notebooks are stored in OneDrive for Business; the Pages/Notebooks policy alone stops those [11].

### Do I need a license to use Loop?

Loop components work in the apps you already use. The Loop app is available with a work or school account, and full features need a SharePoint or OneDrive service plan. Copilot features in Loop need a Copilot license, as of December 2026 [6].

## Conclusion and next steps

Loop, Teams and SharePoint are not competitors. They are three kinds of homes. Loop is the fast drafting desk, Teams is the meeting room, SharePoint is the archive with a librarian. Each home brings its own permissions, owner and lifecycle, and Copilot follows all three.

**Do this week:**

1. Check where your last three Loop components are stored, using the table above.
2. Give every shared Loop workspace you own a second owner, or recreate it in the team's channel.
3. Move one final document out of a chat or Loop page into your team's SharePoint site.
4. Ask Copilot a question about a current project and check which version it cites.
5. If you are an admin, review the two container policies and your leaver process.

Next, unit 8 shows how [Forms, Places and curated knowledge](https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-forms-places-copilot/) turn scattered input into structured data that people and Copilot can use. If you want the full course with all videos, the final test and the certificate, start on the [Copilot Productivity Professional course page](https://www.m365.fm/learn/course/copilot-productivity-professional/). For a comparison of the task tools, see [Planner vs To Do vs Loop](https://www.m365.fm/community/u/mirko-p/blog/planner-vs-to-do-vs-loop-choosing-the-right-tool-for-the-job/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and works as a Microsoft 365 consultant. He writes about Copilot, SharePoint, Teams and the governance questions that decide whether they work in practice.

# Sources

1. Overview of Loop workspaces storage and permissions (last updated June 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/loop/loop-workspaces-storage-permission (S)
2. Summary of governance, lifecycle and compliance capabilities for Loop (last updated July 6, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/loop/loop-compliance-summary (S)
3. Summary of governance, lifecycle and compliance capabilities for Copilot Pages and Copilot Notebooks (last updated July 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/loop/cpcn-compliance-summary (S)
4. Overview of Teams and SharePoint integration (last updated June 25, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/teams-connected-sites (S)
5. Data, privacy, and security for Microsoft 365 Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-privacy (S)
6. Loop access via Microsoft 365 subscriptions (updated November 26, 2026). Microsoft Support. https://support.microsoft.com/en-us/Loop/loop-access-via-microsoft-365-subscriptions (S)
7. Get to know Loop components. Microsoft Support. https://support.microsoft.com/en-us/loop/get-to-know-loop-components (S)
8. Compare Microsoft Loop, Copilot Pages, and Copilot Notebooks. Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/compare-microsoft-loop-copilot-pages-and-copilot-notebooks (S)
9. Manage your tasks from Loop Task lists and Collaborative notes in Planner and To Do. Microsoft Support. https://support.microsoft.com/en-us/office/add-a-task-list-to-meeting-notes-94383070-5f2f-4954-8607-7b7ebff5d43e (S)
10. How to use Microsoft 365 Copilot in Teams chats and channels. Microsoft Support. https://support.microsoft.com/en-us/office/use-copilot-in-microsoft-teams-chat-and-channels-cccccca2-9dc8-49a9-ab76-b1a8ee21486c (S)
11. Storage for Copilot Pages and Copilot Notebooks (last updated November 14, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/loop/cpcn-storage (S)

All sources opened on December 4, 2026.

# Editorial notes

- Videos of this unit: tPPk0rPY3Hw "Loop, SharePoint, or Teams? Choosing the Right M365 Tool" (1:19:26, podcast-style deep dive on containers, ownership, lifecycle, labels and Copilot; contains a sponsor segment that the text does not mention) and tfVN2VHxm9g "Microsoft Loop Workspaces Simply Explained" (9:00; opens with an event announcement that is now in the past, flagged in the text). The video's To Do sync claim is mentioned as shown in the video; source [9] only confirms the Planner side in its body text.
- The storage table was updated against [1] on December 4, 2026. Compared with the course guide article, it adds "Teams channel workspace" and "Teams chat notes" (SharePoint Embedded) and "Teams channel meeting" rows. Update the guide article's Unit 7 table accordingly.
- Practical guidance without a source is our recommendation and worded as such: "draft in Loop, decide in Teams, store in SharePoint", the workspace setup steps, both worked examples (the departure table maps documented behavior [1][3] onto a fictional case), the common mistakes table and the admin checklist.
- Volatile facts to recheck monthly: container policies [1], eDiscovery custodian rollout (expected October 2026) [2][3], Loop licensing [6], Copilot in Teams chat limits [10].
- Not repeated from the video: unsourced claims about Purview label coverage changes ("check the current documentation"); the text uses the compliance summaries [2][3] instead.
- Internal links verified in data/sidebar_related.json (blog posts) and data/entities.json (loop-workspaces, mirko-peters).

## Review log

### Round 1: draft 2026-12-04

- Draft written from the course guide's Unit 7 section, the two video transcripts/summaries and ten Microsoft sources, all opened on December 4, 2026.
- Main keyword "Loop vs SharePoint vs Teams" in meta title, H1, short answer, a decision-table H2 and the FAQ.
- Links: course page twice in the body (About box, conclusion), previous unit 6 (About box) and next unit 8 (About box, conclusion), plus units 5 and 10; 4 blog posts and 1 entity (loop-workspaces) in the body, author entity in the author box.
- `wc -w` H1 to end of conclusion: 4273.

### Round A: fact check 2026-12-04

- Re-opened [1] (storage table, shared container quote, ownerless workspaces, two-policy rule), [3], [6] (Loop licensing, Copilot in Loop), [8] and [10] (30-day default, no Loop component summaries). Storage table and quotes confirmed.
- Correction: the text said Copilot Pages and Notebooks always share the My workspace container. Microsoft's storage page (new source [11], November 14, 2026) says Pages and Notebooks created since November 2025 are stored in OneDrive for Business; only older ones stay in the container. Updated key takeaway, storage note, decision table, worked example 2 (departure table), admin section, limits and FAQ. Now consistent with unit 6.
- Correction: "Copilot can condense pages, pick out tasks and follow edits" is not on [8]; replaced with the page's own wording.
- Added a note that [8] ("full notebooks are private") is behind the Workspaces change.
- `wc -w` H1 to end of conclusion: 4406.

### Round B: critic/SEO/expert 2026-12-04

- Removed repetition of unit 6: the "Compliance for Pages and Notebooks" list in the admin section is now one sentence pointing to unit 6 (kept the eDiscovery custodian note, relevant to leavers); shortened the "Collaboration depth" bullet that repeated unit 6's notebook-sharing discussion.
- SEO: meta description 152 characters (count corrected); keyword in H1, short answer, H2s; 8 FAQs; course page linked twice; prev unit 6 and next unit 8 links correct.
- Round A corrections (OneDrive for Business since November 2025) kept.
- `wc -w` H1 to end of conclusion: 4352.
