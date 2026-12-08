# SEO metadata

| Field | Value |
|---|---|
| Meta title | SharePoint Agent Data Security: Scope Agents, Stop Leaks (56 characters) |
| Meta description | Why SharePoint agents leak data through broad sources, uploaded files and org-wide sharing, and the controls that scope, harden and monitor them. (145 characters) |
| Slug | `https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-agent-data-security/` |
| Main keyword | SharePoint agent data security |
| Search intent | Problem solving and preventive: "Our SharePoint agent answered with content it should not have used. Why do SharePoint agents leak data, and how do we scope and control them before more people build them?" Audience: security, compliance and data protection practitioners, plus SharePoint and Copilot admins |
| Secondary keywords | SharePoint agent oversharing, SharePoint agent permissions, Agent Builder knowledge sources, embedded files agent, agent sharing settings, org-wide sharing agents, agent access insights, Copilot Studio SharePoint knowledge, data policies Copilot Studio, DLP for agents, Restricted Content Discovery agents |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4327 (`wc -w`, H1 to end of conclusion) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "SharePoint agent data security oversharing leak prevent" and related queries. Page one shows Microsoft Tech Community posts on oversharing for Copilot and agents, the Zero Trust workshop item "Configure SharePoint Site Access and Sharing Controls for Agents", Learn training units on protecting Copilot data, a Purview deployment model for agents and event pages. There is almost no practitioner content that looks at the agent itself as the leak path.

| Page | Strengths | Gaps |
|---|---|---|
| Tech Community oversharing posts | official framing, tool names | site-centric; agent knowledge, uploaded files and agent sharing barely covered |
| Zero Trust workshop AI_140 | clear principle: agents inherit site access | no steps, no agent-level controls |
| Learn training units | solid on permissions and labels | written for Copilot in general, not for agents |
| Partner blogs | readable | often still describe `.agent` files and miss the Agent Builder change |

**Gaps this article fills:** the full leak model of a SharePoint agent (permissions, scope, uploaded files, sharing, output); the paths where an agent really does extend access, which are embedded files and knowledge files shared along with the agent; Agent Builder limits that matter for security; the difference between Agent Builder and Copilot Studio controls; and a pre-publish security review. How to build and upgrade SharePoint agents is not repeated here: it is covered in the Copilot Productivity Professional course.

---

# SharePoint Agent Data Security: Why Agents Leak and How to Scope Them

*Updated: December 2026 · Reading time: about 17 minutes*

> **Short answer:** SharePoint agent data security comes down to one rule: an agent answers with everything the user can reach inside its knowledge scope, so broad scopes on overshared sites leak data at machine speed. Agents do not bypass SharePoint permissions: "Access to an agent doesn't grant access to its underlying SharePoint or OneDrive content" [1]. The exception is files uploaded into the agent: "Anyone who can access the agent can receive responses grounded in that content" [3]. Scope sources narrowly, fix the source sites, control uploads and org-wide sharing, apply label-based DLP, and watch agent access reports [2][4][7][10].

> **Key takeaways**
> - A knowledge scope is a search filter, not a security boundary. Permissions decide what the agent may use; the scope only decides where it looks first [5][9].
> - Uploaded (embedded) files are the real leak path. Their content reaches every person who can use the agent, regardless of SharePoint permissions [2][3].
> - "Only use specified sources" in Agent Builder prioritizes your sources "rather than blocking general AI knowledge". If you need a block, use Copilot Studio [2].
> - Admins control who may share agents org-wide under **Agents** > **Settings** > **Sharing**, but changes "apply only to new sharing actions" [3][4].
> - Restricted Content Discovery removes agent creation from a site, and the agent access report shows which agents read which sites [7][8].
> - As of December 2026, `.agent` files keep working until the end of March 2027; new agents are built in Agent Builder and shared at agent level, not through SharePoint groups [1].

> **About this unit:** This is unit 14 of 20 in **[Data Security and Compliance Professional](https://www.m365.fm/learn/course/data-security-compliance-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. The previous unit covered [SharePoint oversharing controls](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-oversharing-controls/) for whole sites. This unit narrows the view to agents that ground on SharePoint. The next unit covers [automatic labeling and document processing](https://www.m365.fm/learn/course/data-security-compliance-professional/autolabeling-document-processing/), which you need to label agent sources at scale.

## How a SharePoint agent sees your data

A SharePoint agent is a Copilot assistant that answers from a defined set of SharePoint content. With an upgrade that began rolling out in mid-November 2026, new agents for SharePoint and OneDrive are created with Microsoft Copilot Agent Builder; older agents saved as `.agent` files keep working until the end of March 2027 [1]. Building and upgrading agents is covered in the [SharePoint agents article](https://www.m365.fm/learn/course/copilot-productivity-professional/sharepoint-agents/) of the Copilot Productivity Professional course. This unit looks only at data security.

Three layers decide what an agent says:

1. **Identity and permissions.** Agents run in the context of the person who chats with them. Microsoft states that "Copilot and agents retrieve data from Microsoft Graph and respect existing permissions, sharing settings, and policies" [9]. For Copilot Studio, generative answer calls "are made on behalf of the user who is chatting with the agent" [5].
2. **Knowledge scope.** The sites, folders, files and lists you point the agent at. In Copilot Studio, the agent searches "the URL and all subpaths" and "never accesses parent folders, sibling folders, or other sites unless you register them separately" [5].
3. **Policy.** Sensitivity labels with encryption, Purview DLP and SharePoint controls such as Restricted Content Discovery. For encrypted content, "users must have the EXTRACT usage right, as well as VIEW, for the AI apps to return the data" [12].

The unit video, "Why Your SharePoint Agent Leaks Data (And How to Fix It)", puts it in one sentence worth remembering: permissions first, retrieval second. Retrieval filters say "look here first". Permissions say "you may enter". The order matters because most leak reports start with a team that confused the two.

## Why SharePoint agents leak data

"Leak" is the word people use. In most cases the agent did exactly what it was allowed to do. These are the five patterns behind real complaints.

### Pattern 1: the overshared source

The agent is pointed at a site where "Everyone except external users" has read access. Every user who chats with the agent can get answers from every file there. Nothing was bypassed; the site was already open. The agent just makes the open door obvious. The Zero Trust guidance for agents names this directly: agents inherit a site's permissions and sharing settings, so loose site access leads to overly broad agent responses [13]. Fix the site first, as described in [unit 13](https://www.m365.fm/learn/course/data-security-compliance-professional/sharepoint-oversharing-controls/).

### Pattern 2: the scope that is too wide

A builder adds the site root because it is easier than picking libraries. The agent now includes drafts, archives and the HR folder that a few people can open. For those few people, the agent mixes HR content into answers meant for a product FAQ. The video's example is a pilot for one library that suddenly quotes an HR policy from a neighboring library. It is a scope problem, not an AI problem.

### Pattern 3: uploaded files

This is the main path where an agent really does widen access. In Agent Builder, files uploaded from your device become embedded knowledge, up to 20 files per agent [2]. Microsoft is explicit: "Any user who can access the agent can see responses grounded in embedded file content" [2], and "Anyone who can access the agent can receive responses grounded in that content," subject to sensitivity label permissions [3]. Microsoft Purview Information Barriers are not supported for embedded files [2].

A builder who uploads a salary spreadsheet to "make the agent smarter" and then shares the agent with the department has given the whole department the salary data, through the agent. No SharePoint report will show it, because the file is no longer a SharePoint file with permissions.

### Pattern 4: sharing that grows

Agent Builder offers sharing with people, groups, links and **Org-wide sharing for chat access**, which makes the agent available "to everyone in your tenant" [3]. For SharePoint sources, the agent still checks each user: "the agent respects the end user's information and sensitivity privileges" [3]. One sharing step can widen access, though. When you share an agent, the owner can also share the SharePoint files and folders added as knowledge with the new chat users or owners, if the owner is allowed to share them. Removing a user from the agent "doesn't affect their access to the shared file or folders" [3]. Combined with pattern 1 or pattern 3, org-wide sharing turns a small exposure into a company-wide one. Also note: "If you shared the original agent with everyone in the organization, this access continues in the upgraded agent" [1].

### Pattern 5: unprotected output

An agent's answer is new content. In Agent Builder, an agent with embedded files gets whichever has higher priority: the highest label among those files or the tenant's default label [2]. But "currently, you can't set a sensitivity label on an agent" [2], and a user can copy an answer into an unlabeled email. Output control comes from DLP and from not putting the content in scope in the first place.

### What the video gets wrong for 2026

The video's four controls are sound in principle. Three details need an update:

- **"Use a service identity."** SharePoint and Agent Builder agents run as the user, and Copilot Studio SharePoint knowledge uses the chatting user's credentials by default with **Authenticate with Microsoft** [5]. A shared service identity with broad read rights would remove permission trimming, not add safety. Keep the user's identity and fix the permissions.
- **"Disable general AI knowledge."** Agent Builder "doesn't support blocking general AI knowledge" [2]. The **Only use specified sources** toggle prioritizes your sources and returns a fallback when nothing is found, "rather than blocking general AI knowledge" [2]. Copilot Studio is the place for stricter control [2].
- **"Metadata filters."** Copilot Studio supports filters on Title, Author, Modified by and Modified on, and only when web search and general knowledge are turned off [5]. Filtering on a custom column such as "Status equals Approved" is not described there. Use a separate library for approved content instead.

The video's advice on approvals and Power Platform data policies applies to Copilot Studio agents, not to Agent Builder agents [6].

## Control 1: scope knowledge like a contract

The safest agent knows little. Write the scope as if it were a contract clause: precise, limited and reviewed.

| Rule | Why | How |
|---|---|---|
| One library per purpose | Neighboring content stays out of answers | Select the library or folder, not the site root |
| Approved content only | Drafts and archives give wrong or sensitive answers | Move approved documents to a dedicated library |
| Respect the limits | Limits are governance signals | Agent Builder: 100 SharePoint files, folders or sites, one list, 50 OneDrive files per agent [2] |
| Split, do not widen | A broad agent is a broad leak | Two narrow agents instead of one agent for the whole department |
| Check lists separately | Site selection does not include lists | Select each list on its own [2] |

Agent Builder limits as of December 2026 [2]:

| Knowledge source | Limit per agent |
|---|---|
| SharePoint files, folders or sites | 100 |
| SharePoint lists | 1 list, up to 20,000 items and 50 MB of raw text |
| OneDrive files | 50 |
| Embedded files uploaded from a device | 20 |
| Public website URLs | 4 |

When a builder hits a limit, the wrong reflex is to add the site root. The right reflex is a second agent. The video says it well: distribute knowledge, keep permissions minimal.

Copilot Studio adds more scope controls. Lists are limited to 10 per agent for best results, and lists above 35,000 rows affect quality and latency [5]. Conversation transcripts do not include the content of the source documents [5]. If Restricted SharePoint Search is still enabled, SharePoint knowledge is blocked in both builders [2][5]. That feature is retiring; do not plan on it.

## Control 2: harden the source sites

An agent can only be as safe as its sources. Before you approve an agent, check each source site with the methods of unit 13. Three site controls matter most for agents.

**Restricted Access Control** limits a site to members of chosen groups, even for people who had permissions or a link [9]. If an HR agent grounds on an HR site with Restricted Access Control, an employee outside HR who somehow gets the agent still gets nothing from that site. The Zero Trust guidance recommends exactly this for agent-accessible sites with sensitive or regulated content [13].

**Restricted Content Discovery** keeps a site out of organization-wide search and Copilot responses and "removes AI-powered entry points" on the site, including "AI actions menus (including creating agents)" [8]. Use it on sites that should not get agents at all until cleanup is done. It does not change permissions and is SharePoint only, not OneDrive [8].

**Sensitivity labels with encryption** stop AI from returning content to users without the EXTRACT right [12]. In Agent Builder, labels also gate the agent: "Only users who have extract right permissions to the sensitivity label applied to the embedded content can access and use the agent" [2]. Some label setups break agent creation without an error: user-defined permissions or disabled extract rights make creation fail, and Double Key Encryption files are embedded but silently not used [2].

The video also suggests breaking permission inheritance to isolate agent sources. Use that sparingly. Unique permissions on many folders are a classic source of oversharing and are hard to audit. A separate library or site with clean group-based permissions is easier to keep right.

## Control 3: control uploads and sharing

Patterns 3 and 4 are about the agent, not the site. They need agent-level controls.

### Tenant settings in the Microsoft 365 admin center

Go to **Agents** > **Settings** [4]:

| Setting | Options | Security use |
|---|---|---|
| **User access** | All users (default), No users, Specific users or groups | Limit who may use and install agents at all during the pilot [4] |
| **Sharing** | All users, No users, Specific users | Limit org-wide sharing to trained builders; applies only to Agent Builder agents [4] |
| **Agent management rules** | For example, block ownerless agents without usage | Remove orphaned agents that still hold embedded files [4] |

Two details from Microsoft Learn change how you roll this out:

- "No users" for sharing "disable[s] sharing at the org level, but users can still share directly with specific individuals" [4]. It reduces reach. It does not stop sharing.
- "Changes to the sharing setting apply only to new sharing actions. Existing shared agents remain accessible unless you manually update their sharing settings" [3]. Set the policy before the builders start, or plan a cleanup of existing org-wide agents.

Publishing to the organization's agent catalog is separate from sharing and "requires admin approval" [3]. Use that approval as your security gate for agents meant for everyone.

### A rule for embedded files

The Agent Builder and admin pages describe no admin switch that blocks embedded files [2][3][4]. Treat them with a policy and a check:

- No files with personal, financial or HR data as embedded knowledge. Put such content in a SharePoint library with proper permissions and point the agent at it.
- Every embedded file must carry a sensitivity label. The agent then takes the higher-priority label and limits use to people with extract rights [2].
- Review embedded files in the pre-publish check below, and again when the agent's sharing changes.

### Copilot Studio agents

Agents built in Copilot Studio fall under Power Platform data policies, which have been enforced "for all tenants" since early 2025 [6]. Useful settings for SharePoint scenarios [6]:

- Block **Chat without Microsoft Entra ID authentication in Copilot Studio** so that makers cannot publish agents that skip authentication.
- Use endpoint filtering to allow or deny specific SharePoint URLs configured as knowledge sources.
- Block channels you do not want, such as the SharePoint channel, if agents should not be published there.

Makers see blocked items as disabled, and the **Publish** button becomes unavailable when a policy is violated [6]. Data policies for Fabric and Power Platform in general are unit 4 of this course: [DLP for Fabric and Power Platform](https://www.m365.fm/learn/course/data-security-compliance-professional/purview-dlp-fabric-power-platform/).

## Control 4: DLP that actually stops agent processing

Permissions and scope decide what the agent may reach. DLP decides what it may process. Purview DSPM describes its label-based control as using DLP "to stop Microsoft 365 Copilot and agents from summarizing data with selected sensitivity labels" [10].

The rule comes from the Copilot DLP location. Its action means "Copilot and Cowork don't process the content of the item or use it in the response summary, but the item could be available in the citations of the response" [11]. Three consequences for agents:

- **File names can still leak.** A citation to "Layoff list Q1.xlsx" is a disclosure. Sensitive file names need access control, not DLP.
- **Timing matters.** Policy updates "can take up to four hours" to reach Copilot experiences [11]. In Office apps the policy is evaluated at file open [11].
- **Coverage must be tested.** The Copilot DLP location page itself scopes the location to Copilot, Copilot Chat and Cowork and does not name SharePoint agents [11]. The DSPM page does name agents [10]. Test with a labeled file in a real agent before you rely on it.

A practical pattern that blocks agent processing:

1. Label truly sensitive content "Highly Confidential" (manually, by default label per library, or with auto-labeling from unit 15).
2. Create a DLP policy in the Copilot location with the label condition and the action to prevent processing [11].
3. Run it in simulation for two weeks and read the matches.
4. Enforce, then test three prompts per agent that target labeled files.

Rule design, simulation and alerts are covered in unit 5: [DLP for Microsoft 365 Copilot](https://www.m365.fm/learn/course/data-security-compliance-professional/dlp-for-microsoft-365-copilot/). Tuning advice from the video holds: start with a narrow label condition, not with sensitive information types that match half the tenant.

## Monitor: which agents read which sites

Controls drift. You need a view of what agents actually do.

**Agent access insights.** In the SharePoint admin center, go to **Reports** > **Agent insights** > **Agent access** [7]. The report covers "all registered and activated agents", including agents created in SharePoint, declarative agents and custom agents, based on unified audit log signals "like reading, searching, and interacting with content" [7]. As of December 2026 [7]:

- Ranges of 1, 7, 14 or 28 days; one report per range; a new run only after 24 hours.
- The admin center shows the top 100 sites; selecting a site shows the top 20 agents on it. Downloads can include up to 1 million sites.
- Large tenants can wait up to 48 hours for data, and audit data "might not include every audit event".
- From the report you can apply Restricted Access Control or Restricted Content Discovery to a site.
- It requires the SharePoint Advanced Management add-on or a Microsoft Copilot license. Without either license, enable data collection with `Start-SPOAuditDataCollectionForActivityInsights -ReportEntity M365AgentInsights` first.

**The monthly question.** Compare the report with your list of sensitive sites. Every agent that reads a tier 1 site needs a named owner, a documented scope and a reason.

**Audit.** Copilot prompts and responses are captured in the unified audit log, including references to files that were accessed [12]. Use it for investigations, not for daily review.

**Agent lifecycle.** Upgraded agents are managed in the Copilot app and governed through Agent 365 [1]. Fleet-wide agent governance is part of unit 20 of this course: [attack surface and an AI GRC agent](https://www.m365.fm/learn/course/data-security-compliance-professional/ai-grc-agent-purview/).

## Pre-publish security review for a SharePoint agent

Use this list before an agent is shared beyond its builder. It takes about 20 minutes per agent.

- [ ] Purpose written in one sentence, with a named business owner
- [ ] Knowledge points to specific libraries, folders or files, not a site root
- [ ] Each source site checked: no EEEU, no org-wide links on sensitive files, owner present
- [ ] Sensitive source sites protected with Restricted Access Control or labels with encryption
- [ ] No embedded files with personal, financial or HR data; all embedded files labeled
- [ ] **Only use specified sources** on, and the fallback message tested [2]
- [ ] Web search off unless the purpose needs it
- [ ] Sharing limited to the audience that needs it; org-wide sharing only after approval; SharePoint files shared along with the agent reviewed [3]
- [ ] Label-based Copilot DLP rule tested with one labeled file
- [ ] Ten real test prompts, including three that try to reach content outside the scope
- [ ] Agent added to the inventory with a review date

## Worked example: the HR policy agent that knew too much

The following scenario is illustrative, built from common patterns.

An HR business partner builds an agent to answer employee questions on leave, travel and benefits. To make it work fast, she selects the HR site root as knowledge and uploads two files from her laptop: the current benefits guide and a spreadsheet with salary bands "for context". She turns on org-wide sharing and posts the link in the company news.

**What went wrong.** Employees cannot open the confidential HR libraries, so permission trimming keeps those out of their answers. But HR staff who use the agent get answers that mix policy text with content from case files they can open. Worse, the salary band spreadsheet is embedded knowledge. Every employee who asks "what does a level 5 engineer earn?" gets an answer grounded in it [2][3].

**How it was found.** A manager reports the salary answer. The security team checks the agent access report and sees the agent reading the HR site with high volume [7].

**Containment, same day.** The builder removes org-wide sharing and deletes the spreadsheet from the agent's knowledge. Because sharing setting changes at tenant level only apply to new sharing actions [3], the team also sets **Sharing** to specific users for trained builders [4].

**Rebuild.** The HR team moves approved policies to a new library, "HR Policies Published", readable by all employees. The agent now uses that library only. **Only use specified sources** is on, with a fallback that points to the HR portal [2]. Case files stay in the original site, which gets Restricted Access Control for the HR group [9]. Salary bands get a "Highly Confidential" label and a Copilot DLP rule [10][11].

**Result.** The agent answers policy questions for all employees and nothing else. The team adds the agent to the inventory with a quarterly review.

## Common mistakes

- **Treating the knowledge scope as a security boundary.** It narrows search. Permissions and labels decide access [5][9].
- **Uploading sensitive files as knowledge.** Embedded content reaches everyone who can use the agent [2][3].
- **Changing the tenant sharing setting and assuming old agents follow.** They do not [3].
- **Relying on "Only use specified sources" to block general knowledge.** It does not [2].
- **Using a broad service account for an agent.** It removes per-user permission trimming.
- **Testing only happy paths.** Ask the agent for content it should not have, such as salaries or customer names.
- **Forgetting `.agent` files.** Until the end of March 2027, old agents still answer [1]. Inventory them and decide: upgrade, convert or delete.

## Limits and licensing (as of December 2026)

| Item | Value | Source |
|---|---|---|
| Agent Builder SharePoint knowledge | 100 files, folders or sites; 1 list | [2] |
| Agent Builder embedded files | 20 files; visible to everyone who can use the agent | [2] |
| Agent Builder general knowledge | Cannot be blocked | [2] |
| Copilot Studio lists | Up to 10 per agent recommended | [5] |
| `.agent` files | Work until the end of March 2027 | [1] |
| Agent sharing controls | Apply only to Agent Builder agents and only to new sharing actions | [3][4] |
| Agent access report | 1 to 28 days; top 100 sites in the portal; SAM or a Copilot license | [7] |
| SharePoint agent insights in SAM | Included with at least one Microsoft Copilot license | [14] |
| Copilot DLP policy updates | Up to four hours | [11] |
| Unlicensed use of upgraded agents | Copilot app pay-as-you-go | [1] |

## FAQ

### Can a SharePoint agent show files a user is not allowed to see?

Not from SharePoint. "Users must have permission to both the agent and the knowledge sources it uses" [1]. The exception is files uploaded into the agent, which anyone who can use the agent can get answers from [3]. Also check whether knowledge files were shared directly with users when the agent was shared [3].

### Why does my SharePoint agent answer from the wrong library?

Its scope is wider than you think, usually a site root that includes all subpaths [5]. Point it at one library with approved content and test again.

### How do I stop users from sharing agents with the whole company?

In the Microsoft 365 admin center, go to **Agents** > **Settings** > **Sharing** and choose specific users or no users [4]. Then review agents that were already shared org-wide, because the change only applies to new sharing [3].

### Does DLP for Copilot protect SharePoint agents?

Purview DSPM describes its label-based DLP control as stopping "Microsoft 365 Copilot and agents from summarizing data with selected sensitivity labels" [10]. Blocked items can still appear in citations [11]. Test it in your own agent before you depend on it.

### How do I see which agents access a SharePoint site?

Use **Reports** > **Agent insights** > **Agent access** in the SharePoint admin center. It shows the top 20 agents per site and lets you apply Restricted Access Control or Restricted Content Discovery [7].

### Can I block agent creation on a sensitive SharePoint site?

Restricted Content Discovery removes AI entry points on the site, including the menu for creating agents [8]. It does not change permissions, so use Restricted Access Control as well if access is too broad.

### Should SharePoint agents use a service account?

No. Agents should run as the user so that permission trimming applies. A broad service identity would give every user the access of that account.

## Conclusion and next steps

SharePoint agents rarely leak data on their own. They use the access you granted, inside the scope you chose, and they share what you uploaded with everyone who can use them. Data security for agents is therefore the sum of four controls: a narrow scope, clean source sites, rules for uploads and sharing, and label-based DLP, plus a monthly look at the agent access report.

Next steps:

1. Set **Agents** > **Settings** > **Sharing** to the builders you trust, then review agents already shared org-wide.
2. Run the agent access report and match it with your tier 1 sites from unit 13.
3. Write a one-page rule for embedded files and add the pre-publish review to your agent approval.
4. Test the label-based Copilot DLP rule inside one real agent.

Continue with unit 15, [automatic labeling and document processing](https://www.m365.fm/learn/course/data-security-compliance-professional/autolabeling-document-processing/), to label agent sources at scale, and see unit 16, [Copilot and broken permissions](https://www.m365.fm/learn/course/data-security-compliance-professional/copilot-data-access-risks/), for the wider permission picture. All units are on the [Data Security and Compliance Professional course page](https://www.m365.fm/learn/course/data-security-compliance-professional/). Background terms: [SharePoint agents](https://www.m365.fm/entity/sharepoint-agents/), [least privilege](https://www.m365.fm/entity/least-privilege/), [sensitivity labels](https://www.m365.fm/entity/sensitivity-labels/) and [Restricted Access Control](https://www.m365.fm/entity/restricted-access-control/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes explainers and free video courses on Microsoft 365, Copilot, security and compliance.

# Sources

All sources opened on December 4, 2026 in this session. (S) = opened today. Dates are the "last updated" dates shown on the pages.

1. Upgrade agents in SharePoint and OneDrive (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/upgrade-sharepoint-agents (S)
2. Add knowledge sources to your agent in Agent Builder (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder-add-knowledge (S)
3. Share and manage agents built in Agent Builder (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder-share-manage-agents (S)
4. Agent settings in the Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-settings (S)
5. Add SharePoint as a knowledge source, Microsoft Copilot Studio (last updated October 5, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/knowledge-add-sharepoint (S)
6. Configure data policies for agents, Microsoft Copilot Studio (last updated October 22, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-copilot-studio/admin-data-loss-prevention (S)
7. Monitor agent access to SharePoint and OneDrive sites (agent access insights; last updated May 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/insights-on-agent-access (S)
8. Restrict discovery of SharePoint sites and content (Restricted Content Discovery; last updated October 11, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/restricted-content-discovery (S)
9. Get ready for Microsoft Copilot and agents with SharePoint Advanced Management (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/sharepoint/sharepoint-copilot-best-practices (S)
10. Prevent oversharing with data risk assessments from Data Security Posture Management (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/purview/data-security-posture-management-oversharing (S)
11. Learn about the Microsoft Copilot, Copilot Chat, and Copilot Cowork policy location (last updated November 10, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about (S)
12. Use Microsoft Purview to manage data security and compliance for Microsoft 365 Copilot and Microsoft 365 Copilot Chat (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
13. Configure SharePoint Site Access and Sharing Controls for Agents (AI_140; no date shown). Microsoft Zero Trust Assessment workshop guidance. https://microsoft.github.io/zerotrustassessment/docs/workshop-guidance/AI/AI_140 (S)
14. SharePoint Advanced Management licensing (last updated August 18, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/sharepoint-advanced-management-licensing (S)

# Editorial notes

- Video flag: the unit video (Cmf3-Vf1lMs, "Why Your SharePoint Agent Leaks Data (And How to Fix It)", 20:06) recommends a service identity for agents, disabling general AI knowledge and custom metadata filters. The article corrects these against [2] and [5]: agents run as the user, Agent Builder cannot block general knowledge, and Copilot Studio filters only cover Title, Author, Modified by and Modified on. Its "permissions first, retrieval second" model and its scope advice are kept.
- Overlap control: building and upgrading SharePoint agents stays in the Copilot Productivity Professional article on SharePoint agents (linked). Fleet-wide agent governance (Agent 365, registry) is left to unit 20 and the agent governance article of that course. Copilot DLP rule design is left to unit 5.
- Open question: whether the Copilot DLP location covers SharePoint and Agent Builder agents. Rechecked in Round A: [11] (November 10, 2026) still scopes the location to Copilot, Copilot Chat and Cowork and names no agents; [10] says the DSPM label control stops "Copilot and agents". The article keeps the advice to test it.
- No admin switch for blocking embedded files in Agent Builder was found in [2], [3] or [4]; the article says so and proposes a policy instead.
- Source [13] now uses the English URL of the Zero Trust workshop page (opened in Round A; same guidance).
- The worked example is illustrative and marked as such.

## Review log

### Round 1: draft 2026-12-04

- Opened today: [1] to [14].
- Word count (`wc -w`, H1 to end of conclusion): 4224.
- Internal links: course page (3x), unit 13 (previous, 3x), unit 15 (next, 2x), units 4, 5, 16, 20; Copilot Productivity Professional article on SharePoint agents; entities sharepoint-agents, least-privilege, sensitivity-labels, restricted-access-control, mirko-peters (all present in data/entities.json).
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Reopened on Microsoft Learn: [1], [2], [3], [4], [5], [6], [7], [11], and [13] in English. Limits, admin paths, dates (.agent files until end of March 2027, upgrade rollout from mid-November 2026) and data policy facts confirmed.
- Corrected quotes to the page wording: "Only use specified sources" ("rather than blocking general AI knowledge"), "currently, you can't set a sensitivity label on an agent", extract-rights sentence; agent label is the higher of embedded file labels and the tenant default, not other knowledge sources [2].
- Added a missed access path from [3]: sharing an agent can also share its SharePoint knowledge files and folders, and removing agent access doesn't remove that file access (pattern 4, FAQ, checklist).
- Agent access report: data collection cmdlet is needed without a SAM or Copilot license (was "without SAM") [7].
- [13] switched to the English URL. Copilot DLP coverage of agents remains open (see note above).
- Word count: 4324.

### Round B: critic/SEO/expert 2026-12-04

- Search intent, short answer, FAQ (7), course page (3x), prev/next links checked: OK.
- Removed a doubled "though" in pattern 4; clarified the agent label rule in pattern 5 (higher of the embedded files' top label and the tenant default) [2].
- [9] title aligned with the current page title (reopened on Learn), same as units 13 and 16.
- Word count: 4327.
