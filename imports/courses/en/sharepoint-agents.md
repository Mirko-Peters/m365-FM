# SEO metadata

| Field | Value |
|---|---|
| Meta title | SharePoint Agents: Create, Manage and Upgrade (2026) (52 characters) |
| Meta description | How SharePoint agents work, how to create one, what changes now that .agent files retire in March 2027, and what Copilot in SharePoint adds. (140 characters) |
| Slug | `https://www.m365.fm/learn/course/copilot-productivity-professional/sharepoint-agents/` |
| Main keyword | SharePoint agents |
| Search intent | Informational and practical: "What is a SharePoint agent, how do I create and share one, and what do I need to know as a site owner or admin?" Audience: business users, site owners, Copilot champions, SharePoint admins |
| Secondary keywords | create an agent in SharePoint, SharePoint agent .agent file, upgrade SharePoint agents, Copilot in SharePoint, SharePoint Knowledge Agent, Site AI settings, SharePoint agent permissions, agent insights report |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4,473 (`wc -w`, H1 to end of conclusion, after round B) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "SharePoint agents how to create and use 2026" and "Upgrade agents in SharePoint". Microsoft Support fills most of page one: "Create an agent in SharePoint", "Get started with SharePoint agents", "Manage agents in SharePoint" and the adoption page. A Microsoft Inside Track article and a few university help desk pages follow.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| support.microsoft.com "Create an agent in SharePoint" and "Manage agents in SharePoint" | 500 to 900 each | official steps and menu names, `.agent` storage, Approved folder, Site AI settings | split over several pages; still describe the `.agent` model with only a one-line note on the upgrade; no decision help |
| learn.microsoft.com "Upgrade agents in SharePoint and OneDrive" (updated December 1, 2026) | 1,800 | retirement of the `.agent` format, dates, upgrade paths, admin steps | written for admins; does not explain what a business user should do today |
| microsoft.com Inside Track "Lessons learned using SharePoint agents at Microsoft" (March 2025) | 1,500 | scope vs behavior, content structure, guardrails | from the preview era; no current billing, no upgrade |
| helpdesk.tti.tamu.edu "SharePoint Agents: Overview, Functionality, and Configuration" | 650 | short creation steps with screenshots | no governance, no billing, no `.agent` explanation, no oversharing risk |

**Gaps this article fills:** No ranking page puts the two current models side by side. Most pages still teach the `.agent` file flow without saying that new agents move to Agent Builder from mid-November 2026 and that `.agent` files stop responding after March 2027. This article explains both, gives a decision table for the three upgrade paths, a site owner checklist, the admin report that finds every agent, the billing split of Copilot in SharePoint (formerly the Knowledge Agent preview) and two worked examples. Building an agent in Agent Builder in general is left to the unit 12 article; recurring automation is left to unit 14.

---

# SharePoint Agents: Use, Create and Upgrade Them in 2026

*Updated: December 2026 · Reading time: about 18 minutes*

> **Short answer:** SharePoint agents are Copilot assistants that answer questions from the content of a SharePoint site, library or set of files, with links to the sources. Every site already has one: Copilot in SharePoint [1]. You can also create a custom agent scoped to the content you choose [2]. Since mid-November 2026, new agents are built with Microsoft Copilot Agent Builder as the change rolls out, and the older `.agent` files keep working only until the end of March 2027 [4].

> **Key takeaways**
> - Every SharePoint site comes with Copilot in SharePoint. Users with a Microsoft Copilot license can create and use agents in SharePoint "without an additional charge" [1].
> - A SharePoint agent shows only content the user may already open. Access to an agent "doesn't grant access to its underlying SharePoint or OneDrive content" [4].
> - The `.agent` file format is retiring. From mid-November 2026, creating an agent "no longer saves a .agent file," and existing `.agent` files stop responding after March 2027 [4].
> - There is no automatic upgrade. Each `.agent` file needs an owner who picks a path: use Copilot in SharePoint, convert it to a skill, or upgrade it in Agent Builder (Copilot Studio agents are republished instead) [4].
> - Copilot in SharePoint, the former Knowledge Agent preview, is generally available since a rollout that began September 30, 2026. Everyday use is included with the Copilot license; work at scale uses Copilot Credits [5].
> - An agent on an overshared site answers too broadly. Fix the site before you build.

> **About this unit:** This is unit 13 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit covers agents grounded on SharePoint content, the `.agent` upgrade and Copilot in SharePoint. The previous unit shows how to [build your first Copilot agent](https://www.m365.fm/learn/course/copilot-productivity-professional/build-your-first-copilot-agent/) in Agent Builder. The next unit covers how to [automate reports and tasks](https://www.m365.fm/learn/course/copilot-productivity-professional/automate-reports-with-copilot/).

## What a SharePoint agent is

A SharePoint agent is a Copilot assistant with a narrow job: answer questions from a defined set of SharePoint content. You type a question the way you would message a colleague. The agent searches the content it is pointed at, writes an answer in plain sentences and links the documents it used. You can open the source and check it yourself.

Two things make it useful at work:

1. **The scope is your content, not the web.** The answer comes from what your organization wrote. A confident answer from the wrong source is worse than no answer, and the source links let you catch that.
2. **The permissions are the ones you already have.** Microsoft is direct about this: "Users must have permission to both the agent and the knowledge sources it uses" [4]. If you share an agent with people who cannot open a source, they get no answers from that source [2].

Microsoft's own teams describe two separate levers. Sources define which sites, folders and files an agent covers. Behavior defines how it answers. Microsoft's Inside Track team warns that "a more expansive scope will be more likely to return an answer, but that answer might be too broad" [8]. That one sentence explains most bad SharePoint agents.

The first video of this unit calls the built-in assistant "the AI assistant you already have". That is still true. What has changed since the video is how custom agents are created and stored. The sections below cover both.

## The two kinds of SharePoint agents

You meet two kinds of agents on a site. Knowing which one you are looking at saves a lot of confusion.

| | Built-in site agent: Copilot in SharePoint | Custom agent |
|---|---|---|
| Where it comes from | "Every site comes with Copilot in SharePoint" [1] | Created on purpose by someone with edit rights [2] |
| Scope | The current site | Sites, pages and files you choose [1][2] |
| Setup | None | Name, purpose, sources, prompts [2] |
| Instructions | Answers from site content; no special instructions [4] | Own description, starter prompts and instructions [4] |
| Best for | Quick questions and summaries on one site | A named helper for a project, department or recurring question set |
| License | Microsoft Copilot license [4] | Copilot license, or pay-as-you-go billing [2][4] |

The rule of thumb from the video still holds. If you need answers about one site, the built-in agent is enough. If you need a named helper with a clear purpose, maybe across several sites, create a custom agent and share it.

### Where SharePoint agents pay off

Agents pay off when people keep asking the same questions about the same set of documents. Typical cases:

- **Onboarding.** A new hire asks the travel policy agent instead of emailing three people. The answer is the same every time and links the real document.
- **Internal help desk.** Questions such as "where is the expense form" or "what is the current leave policy" are the routine half of the traffic.
- **Frontline and mobile work.** Someone on a factory floor or at a customer site asks a question from a phone and gets an answer with a link to the approved procedure.
- **Sales preparation.** A seller asks the agent to compare two products or find the right case study on a reference site.

The pattern is narrow scope, current content and repeated questions. If one of these is missing, an agent adds little.

## Create a SharePoint agent: two models in December 2026

This is the part most guides get wrong right now. As of December 2026, two creation models exist side by side:

- **The `.agent` model.** Microsoft Support still documents it: create the agent from a library, and SharePoint saves it as a `.agent` file on the site [2][3].
- **The Agent Builder model.** Microsoft states: "Starting in mid-November 2026, you'll use Microsoft Copilot Agent Builder to create agents," and "creating an agent no longer saves a .agent file in SharePoint or OneDrive" [4]. The upgrade experience "begins rolling out mid-November 2026," so check what your tenant shows before you train users [4].

The entry point in SharePoint is the same in both models. The difference is what happens after you select **Create**.

### Prerequisites

- **License:** a Microsoft Copilot license, or "your organization needs pay-as-you-go billing enabled for agents in SharePoint" [2]. Note the upgrade change below: SharePoint Agents pay-as-you-go "only applies to .agent files." Upgraded agents follow the licensing model of the Copilot app [4].
- **Permissions:** "Have edit permissions on the SharePoint site" [2].
- **Admin setting:** if the agent should be shared widely, your admin must allow agent sharing (see the admin section) [6].

### Steps

1. **Pick the scope.** Open a document library or list and select **Copilot > Create an agent** on the command bar. Or select files or folders, open the context menu (right-click or the ellipsis) and choose **Create an agent** [2]. The agent "initially uses the supported content in that library or list as its scope" [2].
2. **Name it and state its purpose.** Agent Builder opens with a "Create your new agent" dialog with name and purpose fields and a preview [2]. Write the purpose as one sentence a colleague would understand, for example "Answers questions about our travel and expense policy."
3. **Refine the sources.** Add or remove sites, pages and files as knowledge sources, also beyond the current site [2]. Keep the list short. Each extra library widens the answers.
4. **Refine the behavior.** Edit branding and purpose and add custom prompts [2]. In the Agent Builder model, the agent has "an identity, description, starter prompts, and instructions" [4]. Add one instruction for missing answers, such as "If the answer is not in the sources, say so and link the HR contact page."
5. **Test with real questions.** Ask ten questions people actually send you. Check every source link.
6. **Share it.** Share the agent so teammates can use it in Teams or the Copilot app [2]. In the Agent Builder model, sharing the agent "is separate from sharing files on a SharePoint site," and an upgraded agent "is private until the owner shares it" [4].

The detailed Agent Builder walkthrough, including test plans and when to move to Copilot Studio, is in the [unit 12 article](https://www.m365.fm/learn/course/copilot-productivity-professional/build-your-first-copilot-agent/). This article stays with what is specific to SharePoint.

### How the `.agent` model works (until March 2027)

If your sites already have agents, they are most likely `.agent` files. Microsoft's management page describes the model [3]:

- Agents are saved as `.agent` files. SharePoint does not list them on its own. Users find them by opening the file or through the Agent link web part on a page.
- "You don't need to approve agents for a site." Microsoft suggests keeping vetted agents in **Site Assets > Copilots > Approved**.
- Any site member can create their own agents. "Other site members with editing permissions can use, edit, or share these agents," and they can delete `.agent` files like any other file.
- Site owners choose the main agent in the **Site AI settings** panel (gear icon). "If you don't make any changes, Copilot is the main agent for the site."
- Agents published from Copilot Studio to the site appear in **Documents > Copilot Studio Agents**.
- Anyone with at least visitor permission can see file statistics in the Details pane, and **Site usage** shows the most popular agents.

The file model was simple and easy to forget. Agents behaved like documents, so they spread like documents. That is one reason the model is being replaced.

## The upgrade: what happens to `.agent` files

Microsoft's upgrade page, updated December 1, 2026, sets the timeline [4]:

| Date | What happens |
|---|---|
| Mid-November 2026 (rolling out) | New agents are created in Agent Builder; no new `.agent` files. The upgrade button and the `convert-agent-file-to-skill` skill begin rolling out. |
| Until the end of March 2027 | Existing `.agent` files keep working in SharePoint, Teams and the Copilot app. |
| After March 2027 | `.agent` files "stop responding to prompts." The agents icon is removed. "The only main agent available on a SharePoint site is Copilot." |

Three details matter for planning:

- **No automatic upgrade.** Microsoft answers the question directly: "No. There's no automatic upgrade" [4].
- **No history transfer.** "Existing .agent usage history doesn't transfer to the replacement" [4].
- **Teams chats move together.** "All agents used in a single chat need to be upgraded at the same time," and the upgraded agent must be added to the chat again [4].

After an upgrade, you can no longer edit the original `.agent` file. If you plan to use the new Agent Chat web part on the page, Microsoft recommends moving the old file to the recycle bin [4]. Upgraded agents are managed in the Copilot app and through Agent 365 [4].

### Pick the right upgrade path

Microsoft gives four paths, depending on what the agent does today [4]:

| What the agent does | Path | Example |
|---|---|---|
| Answers questions about the current site | Use Copilot in SharePoint directly | "Team site helper" with no special instructions |
| Performs a repeatable task or workflow on the site | Convert to a skill | "Create a project status page from the template" |
| Custom Q&A, retrieval or analysis | Upgrade with Agent Builder | HR policy agent with fixed instructions across two sites |
| Copilot Studio custom engine agent published to SharePoint | Publish to the Copilot app; no rebuild needed | IT support agent from Copilot Studio |

Many `.agent` files were created as experiments. For those, the honest path is not on Microsoft's list: delete the file. Ask the creator first.

**About the videos.** The first video of this unit describes custom agents as small files on the site, shared by link, with the file permissions deciding who can edit. That was correct for the `.agent` model and stays true until the end of March 2027. For new agents, the Agent Builder model applies. The video's advice on scope, source links and permissions is still current.

## Copilot in SharePoint (formerly the Knowledge Agent)

The second video of this unit covers the SharePoint Knowledge Agent in preview, when it mainly suggested metadata columns and simple rules. Microsoft now documents this feature as **Copilot in SharePoint**. The PowerShell parameters, such as `KnowledgeAgentScope`, "keep the preview naming for compatibility" [5].

Copilot in SharePoint "brings agentic capabilities into SharePoint so teams can ask questions, run workflows, and create sites, pages, interactive reports, and Office files from their SharePoint content by using natural language" [5]. General availability "begins rolling out on September 30, 2026," and capabilities may appear later as the rollout progresses [5].

### What is included and what uses credits

As of December 2026, Microsoft splits the capabilities into two groups [5]:

| Included with the Microsoft 365 Copilot license | Requires Copilot Credits |
|---|---|
| "Understand, create, and organize content" | "Automate and operate content at scale" |
| Ask questions, find content, catch up | Large-scale synthesis and document review |
| Create HTML, Word, Excel or PowerPoint files | Create entire sites and solutions |
| Create and edit pages, libraries or lists | Create and edit files, pages, libraries and lists at scale |
| Simple rules, approvals and deterministic workflows | Multistep AI workflows, such as skills in scheduled AI automations |
| Create and manage skills | Real-time Autofill metadata |
| Use Autofill metadata | Generate and edit images; site and content analytics |

Users need a Microsoft Copilot license to use Copilot in SharePoint. SharePoint Agents pay-as-you-go "doesn't apply to Copilot in SharePoint" [4].

### Controls for site owners and admins

- **Site owners:** open **Settings > Site AI**. The panel sets which agent opens from the global header, can hide the Copilot button on site pages for visitors and can enable advanced document processing [5].
- **Restricted Content Discovery:** "If it's enabled on a site, Copilot in SharePoint and AI actions don't appear on that site. This rule applies regardless of your other availability settings" [5].
- **PowerShell:** the preview cmdlets `KnowledgeAgentScope`, `KnowledgeAgentSelectedSitesList` and `KnowledgeAgentSelectedSitesListOperation` are retiring. Existing settings remained in effect until November 1, 2026. "After November 1, 2026, manage availability by using Site AI settings and Restricted Content Discovery" [5].
- **Government clouds:** GCC, GCC High, DoD, air-gapped and 21Vianet "don't currently support Copilot in SharePoint" as of December 2026 [5].

The video's governance warnings still hold, even though the feature has grown. It warns about metadata inflation (too many suggested columns), taxonomy drift and confident answers that surface confidential content. Its survival plan is sound: start in pilot libraries, review every suggested column, and train users to approve suggestions with care. The parts of the video that describe a narrow preview tool are outdated.

## Permissions and content hygiene before you build

A SharePoint agent is only as careful as the site it sits on. It does not open new doors. It walks through the doors that are already open, much faster than a person would.

| Problem on the site | Effect on the agent | Fix |
|---|---|---|
| Site shared with "Everyone except external users" | Answers from content most users should not see | Tighten permissions; see the [unit 10 article on permissions](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-business-data-permissions/) |
| Three versions of the same policy | Mixes old and new rules | Delete or archive old versions |
| No owner for pages or libraries | Content ages unnoticed | Name an owner per library |
| Long PDFs without structure | Misses details | Split into pages with clear headings |
| File names like "Final_v3_new.docx" | Picks the wrong file | Name files the way people search |

Microsoft's own lesson matches this. Its Inside Track team calls the practice of structuring content for AI "AIO": use headings and metadata and name files the way users will search for them [8]. The same team says "SharePoint agents respect permission-trimming when they provide responses" and stresses guardrails from the start [8].

**Site owner checklist**

- [ ] Check who can open the site and its libraries before you create an agent
- [ ] Remove outdated versions and duplicates in the source libraries
- [ ] Add a "Last reviewed" column to libraries an agent uses
- [ ] Set the main agent in **Settings > Site AI**
- [ ] List every `.agent` file on the site and name an owner for each
- [ ] Choose an upgrade path per agent before the end of March 2027
- [ ] Keep vetted `.agent` files in **Site Assets > Copilots > Approved** until they are upgraded
- [ ] Test each agent with ten real questions after every larger content change

## Admin view: find and govern SharePoint agents

Admins have three jobs: know which agents exist, decide who may share them and plan the upgrade.

**Find every agent.** The SharePoint admin center has an **Agent Insights** report under **Reports** [7]. It shows recently created agents across SharePoint and OneDrive sites, based on audit events. You can view the top 100 sites with the most agents and filter by site template [7]. With PowerShell, the `CopilotAgentsOnSites` report lists agent names on all sites with up to 1,000,000 records [7]. Reports cover the past 1, 7, 14 or 28 days, and you can rerun a report only after 24 hours [7]. You need SharePoint Advanced Management or a Microsoft Copilot license; without SAM you are asked to enable data collection first [7]. Microsoft also points to the agent registry and search for finding agents [4].

**Control sharing.** In the Microsoft 365 admin center, go to **Agents > Settings** [6]. Sharing can be set to all users, no users or specific users, and "sharing control only applies to agents built with Microsoft Copilot Agent Builder" [6]. That matters now: once agents move to Agent Builder, these settings apply to them. The **User access** setting controls who can access and install agents at all; "All users" is the default [6].

**Plan the upgrade.** Microsoft lists six admin steps [4]:

1. Make sure creators can share agents.
2. Identify active and business-critical `.agent` files.
3. Engage site owners and creators to assign ownership and choose upgrade paths.
4. Confirm licensing and consumption configuration.
5. Update internal guidance, support, training and communications.
6. Allow time to test sharing, content access, Teams and SharePoint placement and prompts.

Microsoft suggests starting with agents that are not used in Teams, because those have fewer dependencies [4]. Agent control across all of Microsoft 365, including blocking agents and Agent 365, is the topic of the [unit 18 article on controlling agents](https://www.m365.fm/learn/course/copilot-productivity-professional/control-copilot-agents-risks/).

## Worked example 1: an HR policy agent that survives the upgrade

**Situation (illustrative).** An HR team of four answers the same 30 questions every month about leave, travel and expenses. In spring 2026, an HR member created a `.agent` file on the HR site. It works, but it is a file in the HR library, and nobody remembers who owns it.

1. **Clean the source.** HR deletes two outdated PDFs, merges three travel pages into one and adds a "Last reviewed" column.
2. **Choose the path.** The agent has fixed instructions and uses the HR site plus one finance page. That is custom Q&A, so the path is "Upgrade with Agent Builder" [4].
3. **Upgrade and test.** HR upgrades the agent and checks the instructions: "Answer only from the HR policy pages. If the answer is not there, say so and link the HR contact page." They test with the 30 real questions. Four answers are wrong because two pages contradict each other. HR fixes the pages, not the agent.
4. **Share.** The upgraded agent is private until shared [4]. HR shares it with a pilot security group first, then with all staff.
5. **Teams.** The old agent was used in an HR questions chat. HR removes it and adds the upgraded agent to that chat [4].
6. **Clean up.** HR moves the old `.agent` file to the recycle bin and adds the Agent Chat web part to the HR home page once it is available [4].

**Result.** One owner, one agent, current sources and no dependency on a file format that stops working after March 2027.

## Worked example 2: a project site that does not need a custom agent

**Situation (illustrative).** A project team created five `.agent` files on its site during a workshop: "Apollo docs", "Apollo docs v2", "Risk helper", "Meeting notes bot" and "Test".

1. The site owner runs through the list with the team. Nobody uses "Test" or "Apollo docs v2". Both are deleted.
2. "Apollo docs" only answers questions about the site's content. Copilot in SharePoint does the same job, so the team uses it directly [4][5].
3. "Meeting notes bot" creates a status page from a template every week. That is a repeatable task, so the team converts it to a skill [4].
4. "Risk helper" has instructions that rank risks by a scoring model. That is custom analysis, so it is upgraded in Agent Builder.
5. The site owner sets Copilot as the main agent in **Settings > Site AI** [3][5].

**Result.** Five agents become one upgraded agent, one skill and the built-in assistant. Fewer agents means fewer wrong answers and less to govern.

## Common mistakes with SharePoint agents

| Mistake | Why it hurts | Better |
|---|---|---|
| Scoping the agent to the whole tenant or many sites | Broad scope, broad answers [8] | One job, a few sources |
| Building on an overshared site | The agent repeats what nobody should see | Fix permissions first |
| Fixing wrong answers in the instructions | Contradicting sources stay contradictory | Fix or remove the source page |
| Training users on the `.agent` flow in 2027 | The format stops responding after March 2027 [4] | Teach the Agent Builder model |
| Waiting for an automatic upgrade | There is none [4] | Name owners and choose paths now |
| Sharing an agent and assuming that grants access | Users still need access to the sources [4] | Check permissions for the target group |
| Keeping every workshop experiment | Users cannot tell which agent is right | Delete unused agents; keep one per purpose |

## Limits and licensing (as of December 2026)

- **License:** creating and using agents in SharePoint is included with a Microsoft Copilot license [1]. Unlicensed use of upgraded agents is "consolidated under Copilot app pay-as-you-go" [4].
- **Copilot in SharePoint:** requires a Microsoft Copilot license. Everyday work is included; work at scale uses Copilot Credits [4][5].
- **Format:** `.agent` files work until the end of March 2027, then stop responding [4].
- **Rollout:** Agent Builder creation, the upgrade button, skill conversion and the Agent Chat web part are rolling out or "coming soon" in some clouds [4]. Microsoft Support pages for creating and managing agents still announce the upgrades as "coming mid-November 2026" [1][2][3].
- **Government clouds:** Copilot in SharePoint is not yet supported there; skill conversion follows when it is [4][5].
- **Answers can be wrong.** An agent sounds sure even when two sources disagree. The source link is your check.

## FAQ

### What is a SharePoint agent?

A SharePoint agent is a Copilot assistant that answers questions from SharePoint content you define, with links to the sources. Every site has a built-in one, Copilot in SharePoint, and people with edit rights can create custom agents [1][2].

### How do I create an agent in SharePoint?

Open a document library and select **Copilot > Create an agent**, or select files and choose **Create an agent** from the context menu. Name it, state its purpose, refine sources and prompts, test it and share it [2]. As of December 2026, new agents are built in Agent Builder [4].

### Are SharePoint .agent files going away?

Yes. From mid-November 2026, new agents no longer create `.agent` files. Existing files work until the end of March 2027 and then stop responding. There is no automatic upgrade [4].

### Do SharePoint agents cost extra?

Not with a Microsoft Copilot license, which lets you create and use agents in SharePoint "without an additional charge" [1]. Without that license, pay-as-you-go applies. Advanced Copilot in SharePoint work at scale uses Copilot Credits [4][5].

### Can a SharePoint agent show files I am not allowed to see?

No. Users need permission to both the agent and its sources [4]. But if a file is overshared, the agent finds it fast. That is why permission cleanup comes first.

### What happened to the SharePoint Knowledge Agent?

Microsoft now documents it as Copilot in SharePoint. General availability began rolling out on September 30, 2026. The PowerShell parameters keep the old `KnowledgeAgent` names for compatibility [5].

### How do admins find all SharePoint agents in a tenant?

Use the **Agent Insights** report in the SharePoint admin center under **Reports**, or the PowerShell report that lists agents on all sites. It needs SharePoint Advanced Management or a Microsoft Copilot license [7].

## Conclusion and next steps

SharePoint agents are the easiest way to give a team an assistant that knows its own documents. The built-in Copilot in SharePoint covers quick questions on one site. A custom agent makes sense for a clear purpose with a short list of sources. December 2026 is a transition month: new agents move to Agent Builder, and every `.agent` file needs an owner and an upgrade path before the end of March 2027.

**Your next steps**

- [ ] Ask the built-in Copilot on your team site three real questions and check the source links
- [ ] Find the `.agent` files on the sites you own and decide: Copilot in SharePoint, skill, Agent Builder or delete
- [ ] Clean one source library before you build or upgrade an agent on it
- [ ] If you are an admin, run the Agent Insights report and contact the owners of the top sites
- [ ] Continue with unit 14 to [automate reports and tasks with Copilot](https://www.m365.fm/learn/course/copilot-productivity-professional/automate-reports-with-copilot/), or go back to the [course overview](https://www.m365.fm/learn/course/copilot-productivity-professional/)

Related reading on m365.fm: [Agents in SharePoint: Who Can Create Them and What They Can Reach](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-agents-access-who-can-create-and-reach/) · [SharePoint Agent vs Human Admin](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-agent-vs-human-admin-can-ai-really-replace-you/) · Glossary: [SharePoint agents](https://www.m365.fm/entity/sharepoint-agents/), [SharePoint Knowledge Agent](https://www.m365.fm/entity/sharepoint-knowledge-agent/), [Restricted Content Discovery](https://www.m365.fm/entity/restricted-content-discovery/), [oversharing](https://www.m365.fm/entity/oversharing/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Get started with SharePoint agents (page date November 28, 2026). Microsoft Support. https://support.microsoft.com/en-US/SharePoint/ai-copilot/get-started-with-sharepoint-agents (S)
2. Create an agent in SharePoint. Microsoft Support. https://support.microsoft.com/en-us/sharepoint/copilot-in-sharepoint/create-an-agent-in-sharepoint (S)
3. Manage agents in SharePoint. Microsoft Support. https://support.microsoft.com/en-gb/sharepoint/copilot-in-sharepoint/manage-agents-in-sharepoint (S)
4. Upgrade agents in SharePoint and OneDrive (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/upgrade-sharepoint-agents (S)
5. Get started with Copilot in SharePoint (last updated September 25, 2026; metadata November 20, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/knowledge-agent-get-started (S)
6. Manage agent settings in the Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/admin/manage/agent-settings (S)
7. Insights report on agents in SharePoint (last updated May 13, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/insights-on-sharepoint-agents (S)
8. Fleck, A.: Unlocking knowledge through intelligence: Lessons learned using SharePoint agents at Microsoft (March 27, 2025). Microsoft Inside Track. https://microsoft.com/insidetrack/blog/unlocking-knowledge-through-intelligence-lessons-learned-using-sharepoint-agents-at-microsoft (S)

# Editorial notes

- Course: Copilot Productivity Professional (`copilot-productivity-professional`), unit 13 "SharePoint agents". Videos: cVbD91BILww "How to Use SharePoint Agents: The New AI Assistant You Already Have" (`.agent` file model now retiring, flagged), Wj96s6123TY "SharePoint Knowledge Agent: What It Can and Can't Do" (preview name and narrow scope outdated, governance advice kept).
- Boundary to unit 12: the general Agent Builder walkthrough is only linked. Boundary to unit 14: recurring automation and skills in scheduled automations only mentioned. Boundary to units 10 and 18: permission cleanup and agent governance only linked.
- Important deviation from the big guide `microsoft-365-copilot-agents.md` (unit 13): the big guide still presents the `.agent` file model as current. Source [4] (updated December 1, 2026) retires it: Agent Builder from mid-November 2026, `.agent` files stop after March 2027, no automatic upgrade. The big guide should be updated.
- Source [5] does not use the phrase "formerly Knowledge Agent"; the article says Microsoft "now documents" the feature as Copilot in SharePoint and quotes the preview naming of the PowerShell parameters.
- Practical guidance without a source is our recommendation: site owner checklist, the "delete" path, both worked examples (illustrative).
- Volatile: upgrade rollout and dates [4], Copilot in SharePoint billing split [5], pay-as-you-go model [2][4], admin sharing settings [6], Agent Insights report limits [7]. Recheck monthly until April 2027.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 13 section of `microsoft-365-copilot-agents.md`, the English video summary of Wj96s6123TY and the German transcript of cVbD91BILww.
- Re-verified online today: [1] "Every site comes with", "without an additional charge", upgrade note; [2] prerequisites, menu paths, scope sentence, Agent Builder dialog, sharing; [3] `.agent` storage, Approved folder, Site AI, edit rights, Copilot Studio folder, monitoring; [5] definition, GA date, billing table, Site AI path, RCD sentence, PowerShell retirement, government clouds. New sources: [4] upgrade timeline and paths, [6] admin sharing settings, [7] Agent Insights report, [8] Inside Track lessons.
- Internal links checked in repo data: course page (3x), units 10, 12, 14, 18; blog posts sharepoint-agents-access-who-can-create-and-reach and sharepoint-agent-vs-human-admin-can-ai-really-replace-you (data/sidebar_related.json); entities sharepoint-agents, sharepoint-knowledge-agent, restricted-content-discovery, oversharing, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 4,440.
- No exam codes, no em dashes, no YouTube links.
- Open: whether the Agent Builder creation flow and upgrade button have reached tenants (Microsoft uses "begins rolling out"); Support pages [1][2][3] still describe the `.agent` model and should be rechecked.

### Round A: fact check 2026-12-04

- Re-checked [4] (updated December 1, 2026): mid-November 2026 Agent Builder creation, upgrade experience and skill conversion "begin rolling out", .agent files work until end of March 2027 then stop responding, four paths, no automatic upgrade, licensing, Agent Chat web part coming soon, six admin steps.
- Fixed: short answer now says the change rolls out since mid-November; rollout quote corrected to the upgrade experience; takeaway listed three paths while body lists four (Copilot Studio path added); "delete" no longer called a fourth path.
- Word count (`wc -w`, H1 to end of conclusion): 4,452.

### Round B: critic/SEO/expert 2026-12-04

- Added the "Updated / Reading time" line and aligned the About box ("unit 13 of 20", one sentence on scope; prev/next links to units 12 and 14 checked).
- No overlap problem with units 11 and 12: the Agent Builder walkthrough is only referenced. Meta title 52, description 140 characters; FAQ 7 questions; course page linked 2x.
- Word count (`wc -w`, H1 to end of conclusion): 4,473.
