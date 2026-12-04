# SEO metadata

| Field | Value |
|---|---|
| Meta title | Viva Engage vs Teams: Admin Guide incl. Viva Learning (53 characters) |
| Meta description | Viva Engage vs Teams for admins: which tool fits which conversation, how Teams policies resolve, how Engage is licensed and how to set up Viva Learning. (152 characters) |
| Slug | `https://www.m365.fm/learn/course/m365-administration-professional/teams-viva-engage-viva-learning-admin/` |
| Main keyword | Viva Engage vs Teams |
| Search intent | Decision and admin intent: "when should we use Viva Engage and when Teams, and what do I have to configure and license for each?" Audience: Microsoft 365 and Teams admins, internal communications leads, learning and development owners |
| Secondary keywords | Teams policy assignment precedence, Teams group policy assignment ranking, Viva Engage licensing core vs premium, Engage administrator role, Viva Engage Microsoft 365 groups, Viva Learning admin setup, Viva Learning SharePoint content source, Viva Learning license price, app centric management Teams |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,594 (`wc -w`, H1 to end of "Conclusion and next steps") |
| Language version | US English (`en-US`) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Viva Engage vs Teams when to use which". NEURONwriter was not used.

| Page | approx. words | What it covers | Gaps |
|---|---|---|---|
| sharegate.com "Viva Engage vs. Microsoft Teams: a comparison" (August 2024) | 1,800 | What Engage is, a comparison table, seven factors from community to analytics, short FAQ | No licensing tiers, no admin settings, no Microsoft 365 groups, no Viva Learning, no Teams policy model |
| microsoft.com Inside Track "Unpacking how Microsoft employees collaborate on Teams and Viva Engage" | 850 | How Microsoft itself splits the two tools, with a clear rule of thumb | No admin or licensing content |
| mrsharepoint.com, clickup.com, orchestry.com comparison posts (seen in the results, not opened) | 1,000 to 2,000 | Feature lists, Yammer history | Feature-first; the titles and snippets show no admin view |
| Capterra, G2, TrustRadius comparison pages | n/a | User ratings | Review scores, not guidance |

**Gaps this article fills:** The ranking pages answer "which tool for which conversation" for end users. None of them shows what an admin has to do after that decision: how Teams resolves policies when a user is in several groups, why a pilot leaves direct assignments behind, how Viva Engage core and premium are licensed, what happens to a community when its Microsoft 365 group expires, and how Viva Learning gets curated SharePoint content into the catalog. This article combines the decision with those admin steps, current as of December 2026, with two worked examples and a checklist.

---

# Viva Engage vs Teams: Admin Guide to Teams Policies, Engage and Viva Learning

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** Use Teams for people who work together on the same deliverables: chats, meetings, files and projects. Use Viva Engage for people who share an interest, a role or a company, but not a project: communities, leadership communication and questions asked across the whole organization. For admins, Teams is mostly policy work (one effective policy per user and policy type), Engage is mostly licensing and Microsoft 365 group governance, and Viva Learning is mostly content curation [1][2][4][7].

> **Key takeaways**
> - Teams resolves each policy type in a fixed order: direct assignment, then group assignment by ranking, then the Global (Org-wide default) policy [4][5].
> - Group policy assignment does not reach members of nested groups. Ranking 1 is the highest [5].
> - Viva Engage core comes with Microsoft 365. Leadership Corner, AMAs, storyline announcements, analytics and campaigns need Viva Suite or Viva Employee Communications and Communities [1].
> - Each Microsoft 365 connected Engage community is a Microsoft 365 group with its own SharePoint site. When the group expires, the community is deleted [2].
> - Viva Learning is on by default for Teams users. Microsoft Learn, Microsoft 365 Training and select LinkedIn Learning courses are free. Other providers and LMS connections need a Viva Learning or Viva Suite license [7][8].
> - As of December 2026, Viva Learning costs $4.00 and Viva Suite $12.00 per user per month with an annual commitment (US list prices) [10].

> **About this unit:** This is unit 7 of 20 in **[M365 Administration Professional](https://www.m365.fm/learn/course/m365-administration-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. Unit 6 covered [mail flow and OneDrive administration](https://www.m365.fm/learn/course/m365-administration-professional/exchange-mail-flow-onedrive-admin/). This unit is about the places where people talk and learn. Unit 8 continues with [Loop and Places administration](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-loop-places-admin/).

## Viva Engage vs Teams: the decision in one table

The first video of this unit compares the two tools with a simple picture. Teams is your team's group chat, where you coordinate work. Viva Engage is the company's town square, where anyone can post, ask and share, and where you meet people you do not work with every day. Microsoft's own employees use a similar rule. In Microsoft's Inside Track article, one of its communication leads puts it this way: "Teams is for working with people you know, chat, calling, projects, and so on" [14]. Engage is for community building and conversations across the whole organization [14].

The difference is not the feature list. Both tools can post a message and both can host a discussion. The difference is the audience and the speed:

- **Teams conversations** sit in a channel or chat. You must be a member to see them. Replies come in minutes.
- **Engage conversations** are usually visible to the whole company by design. Replies come over hours or days. Anyone who knows the answer can reply, even if the person asking has never met them.

| Need | Teams | Viva Engage |
|---|---|---|
| Daily project work, files, meetings | Yes | No |
| A team that delivers one thing together | Team with channels | No |
| Company-wide announcement with discussion | Possible, but noisy | Storylines and announcements |
| Community of practice across departments | Channels get crowded | Communities |
| Leadership Q&A | Town hall or meeting | AMAs and Leadership Corner (premium) [1] |
| "Does anyone have a template for this?" | Reaches only channel members | Reaches the whole organization |
| Campaigns and engagement analytics | No | Yes (premium) [1] |
| Intranet news and role-based dashboard | SharePoint app in Teams | No |

The last row matters because people often confuse three products here. The Viva Connections experience in Teams is now branded the **SharePoint app in Teams**, and it is powered by SharePoint home site technology [13]. Microsoft planned general availability of that rename by the end of June 2026 [13]. Connections is the intranet front door: news, dashboards, resources. Engage is the conversation layer. Teams is the work layer. Our post on [setting up the SharePoint app in Teams](https://www.m365.fm/community/u/mirko-p/blog/viva-connections-sharepoint-app-in-teams-setup-guide/) covers the intranet side.

A practical test for any new request: "Will the people in this space deliver something together?" If yes, it is a team. If they only share an interest or a role, it is an Engage community.

## Teams administration: how policy precedence works

Once the decision is made, most Teams admin work is policy work. Meetings, messaging, calling, apps, live events and more are each governed by a policy type. The rule that explains most support tickets is short: **every user has exactly one effective policy per policy type** [4].

Teams resolves that policy in this order [4][5]:

1. **Direct assignment.** A policy assigned to the user directly, individually or in a batch, always wins. "A policy that's directly assigned to a user takes precedence over any other policy of the same type that's assigned to a group" [5].
2. **Group assignment.** If there is no direct assignment, the policy assigned to a group the user belongs to applies. If the user is in several groups with a policy of the same type, the assignment with the highest ranking wins. "Smaller the number, the higher the ranking with 1 being the highest ranking" [5].
3. **Global (Org-wide default).** If neither applies, the user gets the Global policy for that type [4].

Microsoft recommends that you set the Global policies first, so they cover the largest number of users, and then assign specialized policies only to users who need them [4].

### Group assignment details that cause surprises

The group assignment page lists several limits that are easy to miss [5]:

- **Supported groups:** Microsoft 365 groups, security groups and distribution lists.
- **No nested groups:** assignments only reach direct members. "The assignments aren't propagated to members of nested groups."
- **Hidden membership:** groups with `HiddenGroupMembership` enabled cannot use group policy assignment. Class teams have this setting on by default.
- **Unsupported policy types:** Teams App Permission Policy, Teams Upgrade Policy and Dialout Policy cannot be assigned to groups.
- **Group size:** recommended up to 50,000 users, though larger groups also work.
- **Ranking default:** if you do not set a ranking, the assignment gets the lowest one. To change a ranking in the Teams admin center, you remove the group assignment first.
- **Propagation:** the assignment to the group is immediate, but rolling it out to members runs in the background and "might take some time, depending on the size of the group." Microsoft gives no fixed number.

### Check and fix the effective policy

When a user reports that "the new meeting policy doesn't work for me", check where their policy comes from before you change anything. In Teams PowerShell, `Get-CsUserPolicyAssignment` shows the user's assignments and the `PolicySource` tells you whether a policy came from a direct or a group assignment [5]. `Get-CsGroupPolicyAssignment` lists the group assignments for a policy type [5].

The usual culprit is a **direct assignment left over from a pilot**. A direct assignment beats every group assignment, so your carefully ranked group policies never apply to that user. The Teams admin center has a bulk action for this: **Users > Manage users > Actions > Unassign policies in bulk**. You choose a policy type and a policy, load the data, and remove all individually assigned users from that policy [5]. In PowerShell, you assign `$null` with `New-CsBatchPolicyAssignmentOperation`; a batch holds up to 5,000 users [5].

Example for a single group assignment with a ranking, as shown in Microsoft's documentation [5]:

```powershell
Grant-CsTeamsMeetingPolicy -Group d8ebfa45-0f28-4d2d-9bcc-b158a49e2d17 `
  -PolicyName "Retail Managers Meeting Policy" -Rank 1
```

Our posts on [Teams policies](https://www.m365.fm/community/u/mirko-p/blog/teams-policies-explained-technical-guide-for-microsoft-teams-governance/) and [Teams policy packages](https://www.m365.fm/community/u/mirko-p/blog/teams-policy-packages-explained/) go deeper into individual policy types.

### Apps: app centric management replaced permission policies

App access in Teams used to depend on three settings: the org-wide app setting, the app's allow or block status and an app permission policy. App centric management replaces app permission policies [6]. Each app now carries its own access definition with three choices [6]:

| Available to | Effect |
|---|---|
| Everyone | All users, new users and guests |
| Specific users or groups | Only the selected users and groups. Guests cannot use the app with this option |
| No one | Nobody |

Microsoft started migrating tenants automatically in April 2025. After the migration, the wizard is gone and the change cannot be reverted. Changes can take up to 24 hours to reach all users [6]. If an older runbook in your team still says "create an app permission policy", update it.

Pinning is a separate job. App setup policies still decide which apps appear pinned in the Teams app bar. The Viva Engage setup guide, for example, tells the Teams admin to deploy and pin Engage through a Teams app setup policy for all users or for specific departments [1].

## Viva Engage administration

Viva Engage was previously Yammer. The video in this unit explains that most Yammer features continue under the new name and that Engage is now part of the wider Viva family. For admins, the name change has one practical side effect: the Microsoft Entra role is still listed as **Yammer Administrator**, while Microsoft's docs call it the Engage administrator [1].

### Where settings live

Viva Engage has two admin surfaces [1]:

- **Engage admin center:** "provides most Viva Engage settings and customization options." Privacy, security, community and network settings live here.
- **Microsoft 365 admin center:** assign Engage and Answers admins, pin Viva Engage in Teams and manage some other settings.

Some features, such as Copilot in Viva Engage, are controlled through Microsoft 365 feature access management instead [1]. Copilot in Engage also needs a Microsoft Copilot license for each user [1].

### Licensing: core and premium

As of December 2026, Microsoft's setup guide describes two tiers [1]:

| Tier | What it enables | Included with |
|---|---|---|
| Core (Viva Engage Core service plan) | Communities, storylines, core Answers | Microsoft 365 |
| Premium (Viva Employee Communications and Communities service plan) | Leadership Corner, AMAs, storyline announcements, delegation, analytics, campaigns | Viva Suite, Viva Employee Communications and Communities |
| Premium Answers (Viva Engage Knowledge) | Answers premium experience | Viva Suite, Viva Employee Communications and Communities |

Two details matter for planning:

- **Enforcement is your choice.** If you do not enforce Engage licensing, users still get the core experience. If you do enforce it, each user needs a Microsoft 365 license and the Viva Engage Core service plan [1].
- **Admins need no Engage license** to configure core or premium features [1]. You can set up Leadership Corner before you buy premium seats for leaders.

The video's split between core and premium features matches the current setup guide [1]. Its figures on global productivity loss and survey results about employee experience software were not verified for this article and are not repeated here.

### Communities are Microsoft 365 groups

This is the part that connects Engage to the rest of your governance. Engage networks now run in **Native Mode**: "all Viva Engage users are in Microsoft Entra ID, all groups (communities) are Microsoft 365 groups, and all files are stored in SharePoint Online" [3]. Non-native and hybrid modes were retired [3].

Creating a connected community creates a new Microsoft 365 group and a new SharePoint site with a document library [2]. Several rules follow from that [2]:

- **Creation rights:** the community owner needs Microsoft 365 group creation rights. If you restrict group creation, people outside the allowed group cannot create connected communities. A new creation policy does not change existing communities.
- **Naming policy:** the group naming policy prefix and suffix apply to new communities, and blocked words are not allowed. If your naming policy uses `@`, `#`, `[`, `]`, `<` or `>`, regular users cannot create communities at all.
- **Expiration:** "When a Microsoft 365 group is deleted because it expired, the Viva Engage community is deleted."
- **Deletion and recovery:** deleted community content, including the document library, is soft-deleted and can be restored by an admin for up to 30 days.
- **Group admin rights:** Engage admins need Group admin privileges in Microsoft 365 to change communities they do not own [3].
- **Group-based licensing:** connected community groups are not security enabled, so you cannot use them for group-based licensing by default [2].
- **No reuse:** you cannot connect a new community to an existing group or site. A group created in Outlook does not include Engage [2].

Practical consequence: before you switch on a group expiration policy, check how it treats Engage communities. A quiet but valuable community of practice, for example an "Excel tips" community that people search but rarely post in, can expire and disappear with its content. Exclude such communities or make sure owners renew them.

On the compliance side, Native Mode means you can search Engage content in Microsoft Purview and use eDiscovery for your home network [3]. Unit 15 of this course covers [eDiscovery and Insider Risk Management](https://www.m365.fm/learn/course/m365-administration-professional/ediscovery-insider-risk-management/) in depth.

### Getting Engage into Teams

Users do not need a separate app. Engage integrates into Teams [12], and the setup guide gives two routes: the Teams admin deploys and pins the app for all users or for departments through an app setup policy, or users add it themselves from **Apps** in Teams [1]. Customizing the app name or icon in the Teams store does not change the branding inside Engage [1].

## Viva Learning administration

The second video of this unit argues that training programs fail less because of bad content and more because nobody can find it: a SharePoint folder nobody maintains, an LMS login people forgot, a link in an old email. Viva Learning puts one catalog into Teams and pulls content from several sources.

### What is included and what costs extra

Viva Learning comes with basic features in Microsoft 365 or Office 365 Enterprise subscriptions; premium features need a Viva Learning or Viva Suite license [7]. Microsoft's buy page shows the split as of December 2026 [10]:

| Area | Included in Microsoft 365 | Paid Viva Learning license |
|---|---|---|
| Content | SharePoint, Microsoft Learn, Microsoft 365 courses, some LinkedIn Learning courses | External content providers and LMS platforms |
| Organization | Viva Learning tabs in Teams channels | Learning paths and academies |
| Assignments | Not included | Assignments and completion records synced from a connected LMS |
| Reporting | Not included | Organization-wide learning trends, adoption and usage |
| Price | Included | $4.00 per user per month, annual commitment; Viva Suite $12.00 [10] |

LinkedIn Learning has a special rule. With a LinkedIn Learning Enterprise subscription, users can see the full LinkedIn catalog in Viva Learning without a Viva Learning or Viva Suite license [8]. Personal subscriptions to other providers are not integrated [8].

The video says Viva Learning is included in "most E3, E5 and Business Premium plans." Microsoft's setup page names Microsoft 365 and Office 365 Enterprise subscriptions [7]. If you run Business plans, confirm in your tenant whether the app is available before you promise it to managers. The video's usability scores from a review site were not verified and are not repeated here.

### Turn it on, or off, for the right people

The video suggests that Viva Learning is present but "not activated" until an admin decides. Microsoft's documentation says the opposite: "Viva Learning is enabled by default for all Microsoft Teams users in your organization" [7]. You control it at org level on the **Manage apps** page in the Teams admin center [7]. To limit it to some users, the setup page describes a custom app permission policy [7]. In tenants that moved to app centric management, you set the app's availability to specific users or groups instead [6].

Roles you need [7][8]:

- **Teams admin** for app availability and pinning.
- **Knowledge Administrator**, an Entra role assigned in the Microsoft 365 admin center (**Roles > Role assignments**), to manage learning content sources. Microsoft suggests someone "moderately technical" from learning or employee experience [8].
- **Global admin or SharePoint admin** to configure SharePoint as a source.

Content sources are managed inside Viva Learning itself: **Admin tab > Manage Providers > Add Provider** [8]. Other settings, such as whether users can track their recommended trainings, sit in the Microsoft 365 admin center under the Viva Learning settings [7][8]. Marking a course as complete is on by default. If you turn it off, learners can no longer mark courses complete [7].

### SharePoint as a content source, step by step

This is the step with the biggest return, because your own onboarding and policy training lives in SharePoint already. The process [9]:

1. Create or pick a SharePoint site you own. Microsoft recommends a communication site. If the site is new, wait one hour before you add it.
2. In Viva Learning, go to **Admin > Manage Providers > Add Provider > SharePoint** and enter the site URL. Viva Learning creates a list called **Learning App Content Repository** on that site.
3. In the site's document library, create one folder per topic, upload the training files and set permissions.
4. Copy each folder link and add it as a new item (Title and Folder URL) in the Learning App Content Repository list.
5. Wait. Within 24 hours, employees can find the content in Viva Learning. Later changes to content, metadata and permissions also take up to 24 hours [9].
6. Check the export log under **Manage Providers** for failed ingestions [9].

Rules that decide whether this works [9]:

- **Groups only.** Viva Learning "doesn't support user-based permissions." Files shared with individual users are not ingested. Use Microsoft 365 groups or security groups.
- **1,000 files.** Viva Learning ingests up to 1,000 files as learning objects. More needs a Viva Learning or Viva Suite license.
- **File types:** Word, PowerPoint, Excel, PDF, common audio and video formats, and links. Links such as video URLs can be discovered without a license, but consuming them needs a Viva Learning or Viva Suite license.
- **Multi-geo:** the repository site and the folders must be in the central location of your tenant.

The video's numbers, up to 1,000 files without extra cost and metadata sync within 24 hours, match this page [9].

Curation matters more than setup. Give the repository list a named owner and review it each quarter, or the catalog fills with outdated slides.

### The learning agent

Viva Learning now also feeds a **Learning agent** that "delivers personalized learning experiences by connecting to content from various sources" [11]. It offers role-play practice inside Microsoft Copilot and Viva Learning, with providers such as LinkedIn Learning and Skillsoft, and it can use SharePoint sources while keeping SharePoint permissions [11]. Microsoft announced its general availability in Microsoft 365 Copilot in June 2026 [15]. It needs a Microsoft Copilot license; a Viva Learning or Viva Suite license is optional and adds academies and assignments [16]. Admins deploy it from the Agents page in the Microsoft 365 admin center [16]. Copilot settings in general are covered in unit 17, [Copilot admin settings](https://www.m365.fm/learn/course/m365-administration-professional/copilot-admin-settings/).

Our post on [Viva Learning vs LinkedIn Learning](https://www.m365.fm/community/u/mirko-p/blog/microsoft-viva-learning-vs-linkedin-learning-which-is-right-for-your-team/) compares the two catalogs in more detail.

## Worked example 1: a pilot leaves the wrong meeting policy behind

**Situation:** A company with 1,800 users piloted a stricter meeting policy, "No-Recording", with 40 people from legal in spring. The pilot used direct assignments. In autumn, the admin team built a group-based model:

| Group | Meeting policy | Rank |
|---|---|---|
| SG-Teams-Legal | No-Recording | 1 |
| SG-Teams-Managers | Manager-Meetings | 2 |
| All other users | Global (Org-wide default) | n/a |

**Problem:** Eight managers who were part of the legal pilot still cannot record meetings, although they are in SG-Teams-Managers. Three people from a sub-team of legal are recording meetings, although "legal" is assigned No-Recording.

**Diagnosis:**

1. `Get-CsUserPolicyAssignment` for one of the managers shows the meeting policy with a direct source. The pilot's direct assignment beats both group assignments [5].
2. The three legal employees are members of "Legal-Contracts", a group nested inside SG-Teams-Legal. Group assignments do not reach nested members [5]. They fall through to the Global policy.

**Fix:**

1. Unassign No-Recording in bulk from all directly assigned users (**Users > Manage users > Actions > Unassign policies in bulk**) [5].
2. Add the Legal-Contracts members directly to SG-Teams-Legal, or assign the policy to Legal-Contracts as well with a ranking.
3. Wait for the background propagation and recheck the `PolicySource` for a sample of users.
4. Write down the rule for the next pilot: pilots also use a group, never direct assignments.

**Result:** After propagation, the eight managers get Manager-Meetings, because legal's ranking only matters for members of the legal group. The three legal employees now get No-Recording.

## Worked example 2: "Copilot champions" belongs in Engage, the rollout in Teams

**Situation:** A mid-sized company starts a Copilot rollout. Internal communications asks for "a team for everyone interested in Copilot". About 600 people would join.

**Decision:** Split by the test from the first section.

- **Team "Copilot Rollout"** (8 members): project plan, licenses, training schedule, weekly meeting. Normal Teams policies.
- **Engage community "Copilot Tips"** (public, internal): questions, prompt sharing, success stories. Anyone can read and answer. The community is connected to a Microsoft 365 group, so it gets the naming policy prefix and its own SharePoint site [2].
- **Viva Learning:** a SharePoint folder "Copilot basics" with three short internal guides, shared with the all-employees security group, added to the Learning App Content Repository [9]. Microsoft's own free content, such as Microsoft Learn modules, is already in the catalog [8].

**Admin checklist for this case:**

- [ ] Confirm the community owner can create Microsoft 365 groups [2].
- [ ] Exclude the community from group expiration, or name two owners who renew it.
- [ ] Pin Viva Engage in Teams for the pilot departments through an app setup policy [1].
- [ ] Decide whether Leadership Corner or an AMA with the CIO is worth premium licenses for a few leaders [1].
- [ ] Assign the training folder to groups, not individuals [9].

**Result:** The rollout team keeps a quiet working space, and questions from 600 people stay findable in the community.

## Common mistakes

| Mistake | Why it hurts | Fix |
|---|---|---|
| One big team "for everyone interested in X" | Channels get crowded, notifications annoy, nothing is findable | Engage community for interest groups, team for delivery |
| Pilot policies assigned directly | Direct assignments override every group assignment [5] | Use groups for pilots, unassign in bulk afterwards |
| Policy on a parent group with nested groups | Nested members fall back to Global [5] | Assign to direct-member groups |
| Group expiration without checking Engage | Expired groups delete their communities [2] | Exclude or renew communities |
| Naming policy with `#` or `[ ]` | Regular users cannot create communities [2] | Use letters and hyphens |
| Buying premium Engage for everyone | Premium mainly serves leaders, communicators and analysts [1] | License the people who run campaigns and leadership communication |
| Sharing training files with individuals | Viva Learning skips them [9] | Use Microsoft 365 or security groups |
| Assuming Viva Learning is off | It is on by default for Teams users [7] | Decide availability on purpose |

## Limits and licensing (as of December 2026)

- **Teams policies:** group assignments are recommended for groups up to 50,000 users; batches hold up to 5,000 users; three policy types cannot be assigned to groups [5]. App centric management cannot be reverted [6].
- **Viva Engage:** core with Microsoft 365; premium with Viva Suite or Viva Employee Communications and Communities; Copilot in Engage needs a Microsoft Copilot license [1]. Deleted communities can be restored for up to 30 days [2].
- **Viva Learning:** basic features with Enterprise subscriptions [7]; $4.00 per user per month, Viva Suite $12.00, annual commitment, US list prices [10]; up to 1,000 SharePoint files without a paid license [9].
- **SharePoint app in Teams:** existing customized Viva Connections names and logos keep working after the rename [13].

Prices and plan contents change. Check Microsoft's pages or your licensing partner before you budget. Unit 1 of this course covers [licensing and CSP](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-365-licensing-csp/) in general.

## FAQ

### What is the difference between Viva Engage and Teams?

Teams is for real-time work in teams that deliver something together: chats, meetings, files. Viva Engage is for asynchronous conversations across the whole organization: communities, leadership communication and questions anyone can answer [1][14].

### Is Viva Engage free with Microsoft 365?

The core experience, including communities and storylines, is included with Microsoft 365. Premium features such as Leadership Corner, AMAs, analytics and campaigns need Viva Suite or Viva Employee Communications and Communities (as of December 2026) [1].

### Why is my Teams policy not applied to a user?

Check for a direct assignment first, because it overrides group assignments. Then check whether the user is only a member of a nested group, which group assignments do not reach. Propagation for large groups can also take time [5].

### How does Teams policy group ranking work?

If a user is in several groups with a policy of the same type, the assignment with the highest ranking wins. Rank 1 is the highest. Without a ranking, an assignment gets the lowest rank [5].

### What happens to a Viva Engage community when the Microsoft 365 group expires?

The community is deleted with the group. Its content is soft-deleted and an admin can restore it for up to 30 days [2].

### Is Viva Learning included in Microsoft 365?

Yes, with basic features: Microsoft Learn, Microsoft 365 Training, select LinkedIn Learning courses and your SharePoint content. External providers, LMS connections, learning paths and organization-wide reports need a Viva Learning or Viva Suite license [7][8][10].

### How do I add SharePoint content to Viva Learning?

Add SharePoint as a provider in the Viva Learning Admin tab, then add folder links to the Learning App Content Repository list on your site. Content appears within 24 hours. Only group permissions are supported [9].

### Who can manage Viva Learning content sources?

A Global Administrator or a Knowledge Administrator. The Knowledge Administrator role is assigned in the Microsoft 365 admin center [8].

## Conclusion and next steps

Viva Engage vs Teams is not a contest. Teams is where work gets done, Engage is where the organization talks, and Viva Learning is where people find training without leaving Teams. The admin work behind each is different: policy precedence in Teams, licensing and Microsoft 365 group governance in Engage, and content curation in Viva Learning.

Next steps:

1. Run `Get-CsUserPolicyAssignment` for five users from old pilots and remove leftover direct assignments.
2. Check your group creation, naming and expiration policies against your Engage communities.
3. Decide who needs premium Engage, if anyone.
4. Connect one curated SharePoint folder to Viva Learning and give it an owner.

Then continue with unit 8, [Loop and Places administration](https://www.m365.fm/learn/course/m365-administration-professional/microsoft-loop-places-admin/), where collaboration moves into Loop workspaces and the office itself. All units are on the [M365 Administration Professional course page](https://www.m365.fm/learn/course/m365-administration-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He helps organizations run Microsoft 365, Teams and the Viva apps with clear rules instead of tool sprawl.

# Sources

1. Set up Viva Engage (last updated October 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/viva/engage/setup (S)
2. Viva Engage and Microsoft 365 Groups (last updated September 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/viva/engage/engage-microsoft-365-groups (S)
3. Overview of Viva Engage in Native Mode for Microsoft 365 (no update date shown). Microsoft Learn. https://learn.microsoft.com/en-us/viva/engage/overview-native-mode (S)
4. Assign policies in Teams: getting started (footer: last updated February 15, 2023). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftteams/policy-assignment-overview (S)
5. Assign policies to users and groups (Teams). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftteams/assign-policies-users-and-groups (S)
6. Use app centric management to manage access to apps (last updated April 14, 2026). Microsoft Learn. https://learn.microsoft.com/microsoftteams/app-centric-management (S)
7. Set up Microsoft Viva Learning (footer: last updated June 6, 2025). Microsoft Learn. https://learn.microsoft.com/en-us/viva/learning/set-up-viva-learning (S)
8. Manage content sources for Viva Learning (footer: last updated November 25, 2024). Microsoft Learn. https://learn.microsoft.com/viva/learning/content-sources-365-admin-center (S)
9. Add SharePoint as a content source for Microsoft Viva Learning (footer: last updated March 14, 2025). Microsoft Learn. https://learn.microsoft.com/viva/learning/configure-sharepoint-content-source (S)
10. Buy Microsoft Viva Learning (US prices). Microsoft. https://www.microsoft.com/en-us/microsoft-viva/buy-learning (S)
11. Learning agent content sources (last updated June 2, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/viva/learning/learning-agent-content-sources (S)
12. Step 2: Review Microsoft 365 communication tools (last updated September 7, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/review-communication-apps (S)
13. SharePoint home site improvements (last updated November 2, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/homesitesimprovements (S)
14. Unpacking how Microsoft employees collaborate on Microsoft Teams and Viva Engage. Microsoft Inside Track. https://www.microsoft.com/insidetrack/blog/unpacking-how-microsoft-employees-collaborate-on-microsoft-teams-and-yammer/ (S)
15. Learning Agent now generally available (modified June 25, 2026). Microsoft Copilot Blog, Microsoft Tech Community. https://techcommunity.microsoft.com/blog/microsoft-copilot-blog/learning-agent-now-generally-available-%E2%80%94-personalized-ai-upskilling-for-every-em/4524571 (S)
16. Learning agent (overview and deployment steps, last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/viva/learning/learning-agent-overview-deployment-steps (S)

All sources opened on December 4, 2026.

# Editorial notes

- Videos of this unit: mXZG5kJcTnk "Viva Engage vs Microsoft Teams: When to Use Which?" (17:01) and xHYwbaoM-jM "Microsoft Viva Learning Simply Explained" (13:37). Both open with an announcement for an event in January 2027, which is still upcoming on December 4, 2026; after January 2027 the intro is outdated.
- Video statements flagged in the text: Viva Learning "not activated until an admin decides" contradicts [7] (enabled by default); "most E3, E5 and Business Premium plans" is broader than [7], which names Enterprise subscriptions. Not repeated: the Engage video's productivity-loss and survey figures and the Learning video's review-site scores (not verified). Confirmed: core vs premium Engage split [1]; 1,000 files and 24-hour sync [9].
- The Teams page [4] still has a 2023 footer date; group assignment details come from [5], whose update date was not shown in the fetched text.
- [7] still describes app permission policies for limiting Viva Learning; the text adds the app centric management route from [6].
- [2] contains a contradiction on where files attached to Engage messages are stored; the article does not describe file storage beyond "communities get a SharePoint site".
- Learning agent [11]: licensing and preview status not stated on the page; flagged as open.
- Practical guidance without a source is our recommendation and worded as such: the "deliver something together" test, both worked examples (fictional), the checklists and the common mistakes table.
- Internal links: course page 2x, previous unit 6, next unit 8 (2x), units 1, 15 and 17; blog posts verified in data/sidebar_related.json (Teams policies, policy packages, Viva Learning vs LinkedIn Learning) and imports/blog/en (SharePoint app in Teams setup guide, status approved, publish true); author entity verified in data/entities.json.
- Volatile facts to recheck monthly: Viva prices [10], Engage licensing [1], SharePoint app in Teams rollout [13], app centric management [6], learning agent [11].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the course guide's Unit 7 section, the two video summaries and German transcripts, and 14 sources opened on December 4, 2026 (Microsoft Learn and microsoft.com first).
- Main keyword "Viva Engage vs Teams" in meta title, H1, short answer, first H2, FAQ and conclusion.
- No em dashes, no exam codes, no YouTube links.
- First count 4,929 words; cut the separate admin checklist section (kept the checklist in worked example 2), shortened limits, the decision test and two result paragraphs. `wc -w` H1 to end of conclusion: 4,574.
- Internal link to unit 17 kept; the link count to unit 8 is 2 (About box, conclusion).

### Round A: fact check 2026-12-04

- Re-opened [7] and opened [15], [16]. Confirmed: Viva Learning "enabled by default for all Microsoft Teams users", basic features with Microsoft 365 or Office 365 Enterprise subscriptions; the page lists no Business SKUs, so the hedge for Business plans stays [7]. Resolved the open Learning agent item: GA in Microsoft 365 Copilot announced June 2026 [15]; Microsoft Copilot license mandatory, Viva Learning or Viva Suite optional for advanced features, deployment via Agents in the admin center [16]. The overview page still says Frontier private preview; recheck.

### Round B: critic/SEO/expert 2026-12-04
- Checked: Updated/reading time line and About box (unit 7 of 20) present; short answer covers the search intent; meta title 53, description 152 characters; FAQ 8 questions; course page linked 2x; prev (unit 6) and next (unit 8) links correct; no overlap with units 6 and 8. No text added (word ceiling).
- Word count (`wc -w`, H1 to end of conclusion): 4,594. No change.
- No exam codes, no em dashes, no YouTube links.
