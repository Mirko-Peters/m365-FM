# SEO metadata

| Field | Value |
|---|---|
| Meta title | Agent Builder vs Copilot Studio: Which One to Use (2026) (56 characters) |
| Meta description | Build a simple agent in Microsoft 365 Copilot with Agent Builder, share it safely and know when to copy it to Copilot Studio. Beginner guide, Dec 2026. (151 characters) |
| Slug | `https://www.m365.fm/learn/course/power-platform-foundations/agent-builder-vs-copilot-studio/` |
| Main keyword | Agent Builder vs Copilot Studio |
| Search intent | Decision plus how-to: "Can I build my agent in Agent Builder inside Microsoft 365 Copilot, or do I need Copilot Studio? How do I build and share a simple one?" Audience: business users and new makers with Microsoft 365 Copilot or Copilot Chat |
| Secondary keywords | Microsoft 365 Copilot Agent Builder, create agent in Copilot, declarative agent, Agent Builder limitations, copy agent to Copilot Studio, share Copilot agent, Agent Builder licensing, Copilot Chat agents pay-as-you-go |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 4349 (`wc -w`, H1 to end of conclusion, Round B 2026-12-04) |

# Competitive analysis

Checked on December 4, 2026 with a web search for "Agent Builder vs Copilot Studio". The first page holds Microsoft Learn ("Copilot Studio experience" and the training unit "Examine the tools used to create agents"), a PnP community blog post on choosing between Agent Builder, Copilot Studio and Foundry, a DEV Community comparison, Tech Community forum threads, a university help desk article and a CloudThat blog post.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| Microsoft Learn overview and training unit | 600 to 1,200 | official definitions, current limits | split over several pages; sharing, licensing and copy rules sit on separate pages |
| PnP community post on Agent Builder, Copilot Studio, Foundry | 1,500 to 2,500 | practical decision rules from consultants | written for consultants, not first-time builders; no step-by-step build |
| DEV Community and CloudThat comparisons | 1,000 to 1,800 | feature tables | partly use old names ("Copilot Studio agent builder", "Azure AI Foundry"); little on sharing risks |
| Tech Community threads, university help page | 300 to 800 | real user questions | answers vary by date; no licensing detail |

**Gaps this article fills:** Most pages compare features but skip the three things beginners trip over: who pays when an agent reads SharePoint (Copilot Chat users vs Microsoft 365 Copilot users), what sharing an agent does and does not grant on its files, and what is lost when you copy an agent to Copilot Studio. This article adds one guided build, a sharing checklist, a "signs you outgrew Agent Builder" list, the exact copy rules and the licensing as of December 2026. Building agents in Copilot Studio itself is unit 14; agents versus flows is unit 16.

---

# Agent Builder vs Copilot Studio: Build a Simple Agent in Microsoft 365 Copilot

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** Use Agent Builder when you want a simple agent that answers questions from your instructions, SharePoint content and the web, inside Microsoft 365 Copilot, with no code [1][5]. Use Copilot Studio when the agent must do things, such as create a ticket or update a record, or needs connectors, workflows or channels outside Copilot [1][5]. You can start in Agent Builder and copy the agent to Copilot Studio later; some parts do not come along [3].

> **Key takeaways**
> - Agent Builder builds declarative agents in the Copilot app at microsoft365.com/chat, office.com/chat and in Teams desktop and web. It does not run on mobile [1].
> - It "doesn't support authoring actions that integrate external services." For actions, connectors or workflows, copy the agent to Copilot Studio [1].
> - Copilot Chat users can build agents too. Agents grounded on instructions and public websites are included; agents that read shared tenant data such as SharePoint are billed by metered use for users without a Microsoft 365 Copilot license (as of December 2026) [4].
> - Sharing an agent does not share its SharePoint files. Uploaded files become embedded knowledge that every chat user can get answers from [2].
> - The copy to Copilot Studio keeps name, instructions, prompts and SharePoint and website knowledge, but not uploaded files, Copilot connectors, email or Teams knowledge, or image creation [3].

> **About this unit:** This is unit 15 of 20 in **[Power Platform Foundations](https://www.m365.fm/learn/course/power-platform-foundations/)**, a free beginner video course on m365.fm with a final test and a certificate from M365.FM. The previous unit showed [three ways to build your first agent](https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-for-beginners/). This unit goes deep on the simplest of them, Agent Builder, and draws the line to Copilot Studio. The next unit helps you decide [between an agent, a flow and the Workflows agent](https://www.m365.fm/learn/course/power-platform-foundations/agents-vs-workflows/).

## What Agent Builder is, in plain words

Agent Builder is the no-code way to make your own agent inside Microsoft 365 Copilot. Older posts call it "Copilot Studio agent builder"; it is the same tool. Microsoft describes it as "an easy way to build declarative agents for Microsoft 365" that "suits quick and straightforward projects" [1].

A **declarative** agent is an agent you declare rather than program. You write down what it should do, what it should know and how it should answer. Copilot's own model does the reasoning. You do not choose a model, host anything or write code.

The video in this unit puts it simply: you write sentences, not code. You open Copilot in the browser, go to the agents area in the left pane and create a new agent. Agent Builder is not a separate website. It lives where you already chat with Copilot [1].

An Agent Builder agent has four parts:

| Part | What it does | Example |
|---|---|---|
| **Instructions** | Tell the agent its job, tone and rules | "Answer only from the travel policy. If the answer is not there, say so." |
| **Knowledge** | The content it answers from | A SharePoint site, a Copilot connector, websites, uploaded files [1][3] |
| **Skills** | Reusable instructions you add by providing a skill or describing one in natural language [1] | "Summarize a policy change in three bullets" |
| **Suggested prompts** | Starter questions users see when they open the agent | "Which hotel rate is allowed in Munich?" |

**Agents in SharePoint now use Agent Builder too.** Since mid-November 2026, creating an agent in SharePoint or OneDrive opens Agent Builder and no longer saves a `.agent` file. Existing `.agent` files keep working until the end of March 2027 and then stop responding. There is no automatic upgrade: the owner opens the file, selects **Upgrade to Microsoft 365 agent** or picks another path, and shares the upgraded agent again if it was not shared org-wide [10].

Microsoft's training material names the audience: Agent Builder "is ideal for nontechnical users who want to build helpful agents based on their domain knowledge" [5]. Typical uses are answering questions, giving guidance and surfacing organizational information [5].

## Agent Builder vs Copilot Studio at a glance

Both tools build agents. They sit at different points on the same path. Microsoft says users "who need broader publishing or more advanced extensions can continue the work in Copilot Studio" [5].

| Question | Agent Builder | Copilot Studio |
|---|---|---|
| Who it is for | Nontechnical business users [5] | IT pros, developers, solution architects, experienced makers [5] |
| Where you build | Inside the Copilot app and Teams [1] | Its own portal, in a Power Platform environment [3] |
| What the agent does | Answers, guides, drafts from knowledge [5] | Also completes "business processes and transactions" [5] |
| Actions on other systems | Not supported [1] | Yes, through tools, connectors and flows [1][5] |
| Where people use it | Microsoft 365 Copilot (not Teams group or 1:1 chats) [1] | Copilot, Teams, websites and other channels [5] |
| Lifecycle | Edit in place; no environments | Dataverse, solutions, environments [3] |
| Storage | Does not use the tenant's Dataverse storage [1] | Stored in Dataverse in the chosen environment [3] |
| License to build | Part of Copilot when agents are enabled [1][4] | Copilot Studio license or Microsoft 365 Copilot license, depending on the scenario [3][7] |

A short way to remember it: **Agent Builder answers, Copilot Studio acts.** If the job ends with a good answer, stay in Agent Builder. If the job ends with something changed in another system, you need Copilot Studio.

The video also places a third tool at the far end: what it calls "AI Foundry". The current name is **Microsoft Foundry**, a platform for developers "to build AI agents, models, and apps" [9]. For a beginner the rule from the video still holds: if you wonder whether you need Foundry, you most likely do not.

## Who can build and who pays (as of December 2026)

Licensing decides what your agent can use, not just whether you can build it. Microsoft says plainly that access to Agent Builder and the capabilities you add "depend on the licenses assigned in your tenant" [1].

**Copilot Chat users (no Microsoft 365 Copilot license).** They "can build agents from the chat UX in the Microsoft Copilot Agent Builder" [4]. What happens next depends on the knowledge:

- Agents "grounded in instructions and public websites are included with Copilot Chat (Basic)" [4].
- Agents "that access shared tenant data, such as SharePoint or Graph Connector content, are billed based on metered consumption." The tenant needs a Copilot Studio subscription, and "pay-as-you-go agents are turned off by default" for these users [4].

**Microsoft 365 Copilot (Premium) users.** "The use of agents comes with Microsoft 365 Copilot (Premium) license" [4]. No extra step is needed.

**People you share with.** Each user needs the license that covers the capabilities in the agent. "Without the right license, using the agent might result in an error" [2].

The video says Agent Builder is "free with your Copilot license". That is true for licensed users. For Copilot Chat users it is only true for agents without work data. Ask your admin whether pay-as-you-go agents are switched on before you promise a SharePoint agent to a team of unlicensed colleagues.

The video also says a SharePoint agent will not reach SharePoint data in a pure developer or trial tenant without a proper license. We could not confirm that wording on Microsoft Learn. It fits the rule above: without a Premium license or metered billing, work data stays out of reach.

## Build a simple agent step by step

This worked example builds a **Travel Policy Helper** for a sales team. It answers questions from one SharePoint page and one PDF, in plain language, and never guesses.

**Before you start:** check that you can open Agent Builder (your admin can limit who may use agents), and that the SharePoint content is current. An agent repeats outdated pages with full confidence.

### Step 1: Start with Describe

Open Copilot at microsoft365.com/chat or in Teams desktop or web [1]. Go to the agents area and choose to create a new agent. The exact button label changes between client updates, so look for "New agent" or "Create agent".

You see two tabs. The video calls them **Describe** and **Configure**. On Describe, type what you need:

> "I need an agent that answers sales staff questions about our travel and expense policy. It should use only our policy page and quote the rule it used. Keep answers short."

Copilot drafts a name, a description, instructions and suggested prompts from that sentence. Think of Describe as the fast lane and Configure as fine-tuning.

### Step 2: Fix the details on Configure

Switch to Configure and check every field:

1. **Name and description.** Make the description say what the agent does *not* do: "Answers travel policy questions. Does not book travel or approve expenses."
2. **Instructions.** Replace the draft with clear rules (see the next section for a template).
3. **Knowledge.** Add the SharePoint policy page and the PDF. SharePoint content and Copilot connectors are the main enterprise sources [1].
4. **Web content.** Turn the **Web content** toggle off if answers must come only from your sources. If your admin blocked web search with the "Allow web search in Copilot" policy, the policy wins, even if the toggle still looks on [1]. The video calls this the "only use specified sources" switch; the label differs by version.
5. **Extra capabilities.** The video shows toggles for creating documents, code and images. Leave them off unless the agent needs them. They also affect the later copy to Copilot Studio [3].
6. **Suggested prompts.** Add three real questions: "What is the hotel limit in Munich?", "Can I fly business class to New York?", "How fast must I submit receipts?"

### Step 3: Test on Try it

Use the **Try it** tab before you share [1]. Ask ten real questions from the sales team's inbox. Then ask two questions the policy does not answer. A good agent says it does not know.

If something looks wrong, give a thumbs down in Try it and fix the source or the instruction [1]. For support cases, Microsoft asks for the agent ID and session details; typing `/debug` in the chat box shows them [1].

### Step 4: Create and use

Select **Create**. The agent appears in your Copilot agent list. To change it later, open its menu (**...**) and edit; the video shows that changes take effect when you update the agent.

**Result:** a working agent in about 20 minutes, with no code, no environment and no Dataverse storage [1].

## Instructions that work for beginners

Instructions are the most important field. The video's HR example is a good model: "You are an HR assistant. Answer questions only from the provided documents. If you don't know, send the user to HR."

Use this five-line template:

1. **Role:** "You help sales staff with the travel and expense policy."
2. **Source rule:** "Answer only from the knowledge sources. Never use general knowledge for amounts or rules."
3. **Fallback:** "If the answer is not in the sources, say so and link the finance contact page."
4. **Format:** "Answer in at most five sentences. Name the section you used."
5. **Boundaries:** "Do not approve, book or promise anything."

Avoid these patterns:

| Weak instruction | Why it fails | Better |
|---|---|---|
| "Be helpful" | Says nothing the model does not already do | "Answer travel questions from the policy only" |
| "Know everything about travel" | Invites guessing from the web | Turn web content off and add the source rule |
| A two-page wall of text | Rules conflict and get ignored | Five short rules, one per line |
| Rules for things the agent cannot do | Users expect actions that never happen | State plainly what the agent does not do |

If an answer is wrong, fix the source page first. An instruction cannot repair a page that contradicts another page.

## Knowledge: what works and what to watch

Knowledge turns a chatbot with a personality into an agent that knows your business. Without it, the agent knows nothing specific about your company.

**Sources you will use most:**

- **SharePoint** sites, folders and files, the most common choice [1][3].
- **Websites** you add as knowledge [3].
- **Copilot connectors** for content your admin has indexed from other systems [1].
- **Uploaded files**, stored inside the agent as embedded knowledge [2][3].
- **Teams chats and meetings** and **emails**, which the copy page lists as possible Agent Builder knowledge [3].

**Permissions still apply.** For SharePoint and OneDrive, "existing file permissions and sensitivity labels apply" [2]. If a user cannot open a file, the agent does not use that file for that user. The video stresses this point, and it is the main reason Agent Builder is safe for beginners: the agent gets no special access.

**Uploaded files are different.** They become embedded knowledge. "Anyone who can access the agent can receive responses grounded in that content, subject to sensitivity-label permissions" [2]. Never upload a file to an agent that you would not send to every person you plan to share the agent with.

**Size limits.** The video names numbers such as 512 MB per file, 30 MB for Excel, about 100 SharePoint files, 50 OneDrive files, 20 uploads and 4 public URLs per agent, and says itself that many of these are community reports. We did not find these numbers on the Agent Builder overview page [1]. Treat them as planning hints and check the current limits in the product before a large rollout.

## Share your agent without leaking data

Sharing is where most beginner mistakes happen. Here is what the share dialog does as of December 2026 [2]:

| Option | What it means |
|---|---|
| **Can chat** | The person can use the agent but not change it |
| **Can edit** | The person becomes an owner with full rights, including sharing and deleting |
| **Groups** | Can only be added as chat users, never as owners |
| **Org-wide sharing for chat access** | Everyone in the organization can chat with it |
| **Copy chat link / Edit link** | Links for chat users and for owners |

Three rules matter most:

1. **Access to the agent is not access to its files.** "Sharing the agent alone doesn't grant access to all its source content" [2]. Owners can share only the files and folders they added, and only if they may share them [2]. Automatic sharing of SharePoint files works only with specific security groups, not with everyone in the organization [1].
2. **Re-share after you change SharePoint knowledge.** After you add a SharePoint file or folder to a shared agent, share it again with the same users [2].
3. **All owners are equal.** Any owner can edit, share or delete. Deleting is permanent for everyone [2].

**Sharing is not publishing.** To list the agent for the whole company, submit it to the org catalog. An admin reviews it in the Microsoft 365 admin center. After approval it appears under **Built by your org** in the Agent Store, and the admin manages that version [2].

**What admins control** [1][2]:

- **Agents > Settings > User access:** all users, no users, or specific users or groups.
- **Agents > Settings > Sharing:** who may share org-wide. With **No users**, direct sharing with individuals still works.
- Admins cannot turn off Agent Builder creation alone while agents stay enabled. They control access, org-wide sharing and catalog approval instead [1].

A sharing checklist for your first agent:

- [ ] Knowledge holds only content every intended user may read.
- [ ] No uploaded files with personal or confidential data.
- [ ] Shared with a security group, not the whole organization, for the pilot.
- [ ] A second owner named, so the agent is not orphaned when you leave.
- [ ] Description states what the agent does not do.

## Templates: a faster start

The video shows templates such as a career coach, a researcher and an analyst, plus industry templates. Pick the closest one, then replace its knowledge with your own sources and rewrite the instructions.

A template is a recipe, not a meal. A career coach template without your internal job descriptions and training pages is just a generic chatbot. The value comes from the knowledge you connect. Template names change often, so the ones in the video may look different in your tenant.

## The limits that push you to Copilot Studio

Agent Builder is built for one job and does it well. These are the documented limits as of December 2026 [1]:

| Limit | What it means for you |
|---|---|
| No actions that call external services | The agent cannot file a ticket, send an email for you or update a record |
| Not usable in Teams group or 1:1 chats | People chat with it in Copilot, not inside a team conversation |
| No Customer Managed Keys | Some regulated organizations cannot use it |
| Web policy overrides the toggle | Web content may be off even when the toggle looks on |
| No mobile authoring | Build in the browser or Teams desktop or web |

The video adds more limits from its testing: no branching logic, no external agents on a public website, no Salesforce or ServiceNow data, and no Lockbox support. The first three match what Microsoft says about actions and channels [1][5]. Lockbox is not mentioned on the overview page we checked, so verify it with your admin if it matters.

### Signs you have outgrown Agent Builder

Move to Copilot Studio when one of these is true:

1. **The agent must act.** It should create a request, send a confirmation or update a list. Copilot Studio adds "low-code actions, connectors, or workflows" [1].
2. **The data lives outside Microsoft 365** and no Copilot connector exists for it, for example a SQL database or a CRM.
3. **External users need it.** A customer chat on your website is a Copilot Studio channel, not an Agent Builder feature [5].
4. **Several people maintain it** and you need test and production versions, solutions and change control [3].
5. **The answer needs a fixed process**, such as "ask three questions, check eligibility, then route".

The video gives a clean example. An HR FAQ bot that answers from the handbook belongs in Agent Builder. A helpdesk agent that reads a request, creates a ServiceNow ticket, routes it and sends a confirmation belongs in Copilot Studio.

## Copy an agent to Copilot Studio

You do not have to start over. In Agent Builder, open **More options (...)** and choose **Copy to Copilot Studio**, then select the environment [3].

**What comes along** [3]: name, description, instructions, suggested prompts, icon, SharePoint files, folders and sites, and websites.

**What does not come along, and what to do** [3]:

| Not copied | Fix in Copilot Studio |
|---|---|
| Copilot connectors (enterprise knowledge) | Set them up again after the copy |
| Scoped Copilot connectors | Not supported in Copilot Studio yet |
| Uploaded (embedded) files | Upload them again |
| Teams chats and meetings as knowledge | Add the Power Platform connector for Teams |
| Emails as knowledge | Add the Power Platform connector for Outlook |
| Create documents, charts and code | Turn on code interpreter in the agent settings |
| Create images from prompts | Not supported yet |

**Requirements** [3]:

- A Copilot Studio license or a Microsoft 365 Copilot license; trial availability depends on admin settings.
- The **Common Data Service (Dataverse)** entitlement enabled in your Microsoft 365 license.
- An environment with a Dataverse data store, in a supported data location, where you have the right security role.

**What happens afterwards:** the original agent stays in Microsoft 365 Copilot, and "updates to the original agent don't affect the copied version" [3]. You now have two agents. Decide which one is the real one, retire the other, and tell your users. Each copy creates a new agent, so do not click twice [3]. Save the agent in Copilot Studio, test it and only then publish. Environment data policies can block publishing to Microsoft 365 and Teams [3].

A word on developer environments: the copy page warns that they can be cleaned up automatically [3]. For anything you want to keep, ask your admin for a proper environment. [Unit 1](https://www.m365.fm/learn/course/power-platform-foundations/what-is-microsoft-power-platform/) explains environments in more detail.

## Worked example: an HR helper that outgrows Agent Builder

**Month 1.** An HR partner builds "Policy Buddy" in Agent Builder. Knowledge: the HR policy site. Web content off. Shared with the HR security group for a pilot, then with two pilot departments. It answers 80% of questions about leave and benefits. Everyone involved has a Microsoft 365 Copilot license, so no metered cost applies [4].

**Month 3.** Staff ask: "Can you book my parental leave?" The agent cannot. Booking needs an action in the HR system, and Agent Builder does not author actions [1].

**Month 4.** The HR partner and a maker copy the agent to Copilot Studio [3]. They re-upload the two embedded PDFs, add a flow that creates a leave request, and set up a test environment. The Agent Builder version stays live for questions until the Copilot Studio version passes testing. Then they delete the old one so users are not confused.

**Lesson:** starting in Agent Builder was not wasted. The instructions, prompts and SharePoint knowledge carried over. Only the parts that needed actions or embedded files had to be rebuilt.

## Common mistakes

- **Building an agent where a SharePoint search would do.** If people need one document, link the document.
- **Leaving web content on for policy agents.** The agent may mix public advice with your rules.
- **Uploading confidential files.** Embedded files reach everyone who can chat with the agent [2].
- **Sharing org-wide on day one.** Start with a security group and real testers.
- **One owner only.** When that person leaves, nobody can fix the agent.
- **Promising actions.** Users try "book" or "approve" and lose trust when nothing happens.
- **Copying to Copilot Studio too early.** You take on environments, Dataverse and licensing before you know the agent is useful.
- **Forgetting licenses of the audience.** Unlicensed users may hit errors or metered billing for work-data agents [2][4].

## FAQ

### What is the difference between Agent Builder and Copilot Studio?

Agent Builder is the no-code tool inside Microsoft 365 Copilot for declarative agents that answer from instructions and knowledge. Copilot Studio is the full platform for agents with actions, connectors, workflows, other channels and lifecycle control [1][5].

### Is Agent Builder free?

Building is part of Copilot when agents are enabled. Agents grounded on instructions and public websites are included with Copilot Chat. Agents that read SharePoint or connector content are included with Microsoft 365 Copilot (Premium) and metered for Copilot Chat users, as of December 2026 [1][4].

### Can an Agent Builder agent send emails or update SharePoint lists?

No. Agent Builder does not support authoring actions that integrate external services. Copy the agent to Copilot Studio to add actions, connectors or workflows [1].

### Can I use my Agent Builder agent in a Teams chat?

Not in Teams group or 1:1 chats. You can build and use agents in the Teams desktop and web clients through Copilot, but not add them to a chat conversation [1].

### Who can see the files behind my agent?

Only people who already have access to those SharePoint or OneDrive files. Sharing the agent does not share the files. Uploaded files are the exception: they are embedded, so anyone who can chat with the agent can get answers from them [2].

### How do I move an agent from Agent Builder to Copilot Studio?

Use **More options (...) > Copy to Copilot Studio** and pick an environment. Uploaded files, Copilot connectors, email and Teams knowledge and image creation do not carry over [3].

### Can my admin stop people from building agents?

Not separately. Admins cannot disable Agent Builder creation while keeping agents enabled. They can control who may use agents, who may share org-wide and which agents reach the org catalog [1][2].

## Conclusion and next steps

Agent Builder is the right first tool for most business users. It lives where you already work, needs no code and respects the permissions you already have. Its limit is clear: it answers, it does not act. When your agent needs to change something in another system, reach other users outside Copilot or follow a fixed process, Copilot Studio takes over, and the copy keeps most of your work.

Your next steps:

1. Pick one question type your team answers by email every week.
2. Build a small agent in Agent Builder with one SharePoint source and web content off.
3. Test it with ten real questions and two it should not answer.
4. Share it with a security group and name a second owner.
5. Write down what users ask it to *do*. That list tells you if and when to move to Copilot Studio.

Continue with unit 16, which helps you choose [between an agent, a flow and the Workflows agent](https://www.m365.fm/learn/course/power-platform-foundations/agents-vs-workflows/). Unit 17 shows [autonomous agents and real use cases](https://www.m365.fm/learn/course/power-platform-foundations/copilot-studio-agent-examples/), and unit 18 covers [DLP and governance basics](https://www.m365.fm/learn/course/power-platform-foundations/power-platform-dlp-policies/) that keep agents under control. For a longer comparison, read our post [Copilot Agent Builder vs Copilot Studio](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-vs-copilot-studio-which-to-choose/) and the glossary entries [Agent Builder](https://www.m365.fm/entity/copilot-agent-builder/), [declarative agent](https://www.m365.fm/entity/declarative-agent/) and [Copilot Studio](https://www.m365.fm/entity/copilot-studio/). All units are on the [Power Platform Foundations course page](https://www.m365.fm/learn/course/power-platform-foundations/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources accessed December 4, 2026. (S) = opened and checked by this author today. Sources [7] to [9], first reused from other m365.fm guides, were reopened in the fact-check round on December 4, 2026. Dates are the "last updated" dates shown on the pages.

1. Agent Builder overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder (S)
2. Share and manage agents built in Agent Builder (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder-share-manage-agents (S)
3. Copy an agent from Agent Builder to Copilot Studio (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-au/plugins/copy-agent-to-copilot-studio (S)
4. Purchase and manage agents in Copilot Chat (last updated November 10, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/agents (S)
5. Examine the tools used to create agents (training module unit, updated October 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/training/modules/scale-work-creating-ai-agents/2-examine-tools-create-agents (S)
6. Plan licensing and cost for Microsoft 365 Copilot extensibility (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/extensibility/cost-considerations (S)
7. Licensing for agents powered by the standard harness (Copilot Studio; last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-copilot-studio/billing-licensing (S)
8. Choose a development tool for declarative agents (last updated November 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/declarative-agent-tool-comparison (S)
9. What is Microsoft Foundry? (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/what-is-foundry (S)
10. Upgrade agents in SharePoint and OneDrive (last updated December 1, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/upgrade-sharepoint-agents (S)

# Editorial notes

- Course: Power Platform Foundations (`power-platform-foundations`), unit 15 "Agent Builder". Video: AYRpMmPiULE "Microsoft Agent Builder: Create AI Agents Without Code" (German transcript and English summary reviewed).
- Video flags: "AI Foundry" is now Microsoft Foundry [9] (stated in text). "Free with your Copilot license" is only true for licensed users; Copilot Chat users pay metered for work-data agents [4] (stated). File and source counts (512 MB, 30 MB Excel, about 100 SharePoint files, 50 OneDrive files, 20 uploads, 4 URLs, 5 Teams chats) are community numbers per the video itself and not on [1] (stated as unverified). "Only use specified sources" toggle: current docs name a **Web content** toggle [1] (stated). Lockbox not supported: not on [1] (flagged). Claim that SharePoint knowledge fails in developer or trial tenants: not confirmed on Learn (flagged). Template names (career coach, researcher, analyst) not verified (text says names change).
- Boundaries: first agent in three ways (unit 14), agents vs flows and Workflows agent (unit 16), autonomous agents (unit 17), DLP (unit 18) only linked.
- Sources [6], [7], [8] are listed for background. [6] confirms only that Agent Builder cost follows Microsoft Copilot license options and the Agent Builder licensing guidance. [7] and [8] are not cited in the body except [7] in the comparison table; both reopened in Round A.
- SharePoint `.agent` files being replaced by Agent Builder: confirmed in Round A from [10] and added to the text.
- Not from a source: the travel policy example, the instruction template, the sharing checklist, the HR worked example and the common mistakes (our guidance). The "Describe/Configure" tab names and the edit path come from the video, not from [1].
- Cannibalization: the community blog post "Copilot Agent Builder vs Copilot Studio" targets a similar keyword. This unit links to it and focuses on the beginner build, sharing and copy rules.
- Volatile: licensing and pay-as-you-go rules [4], copy rules [3], admin settings [2]. Recheck monthly.

## Review log

### Round 1: draft 2026-12-04

- Draft written from the video summary and German transcript, the unit 12 section of `microsoft-365-copilot-agents.md` (facts re-verified in [1]) and sources [1] to [6], opened today.
- Internal links checked: course page (About box plus two in the conclusion), units 1, 14, 16, 17, 18 (slug list). Entities copilot-agent-builder, declarative-agent, copilot-studio, mirko-peters (data/entities.json). Blog post copilot-agent-builder-vs-copilot-studio-which-to-choose (listed in data/sidebar_related.json as blog:mirko-p/...).
- WebFetch budget ran out several times; [7] to [9] reused (R). Raw GitHub fallback not possible for these pages (Copilot extensibility and Copilot Studio docs are not in public MicrosoftDocs repos).
- No exam codes, no em dashes, no YouTube links.
- Word count (`wc -w`, H1 to end of conclusion): 4260.

### Round A: fact check 2026-12-04

- Reopened [7] billing-licensing (trial cannot publish; free user license needs a prepaid pack), [8] tool comparison (no-code Agent Builder vs low-code Copilot Studio) and [9] Microsoft Foundry (formerly Azure AI Foundry). All support their citations; marked (S).
- Added: one paragraph on agents in SharePoint and OneDrive, from [10] (new, last updated December 1, 2026): creation uses Agent Builder since mid-November 2026, `.agent` files stop responding after March 2027, no automatic upgrade.
- Consistency with units 14 and 16 checked (Foundry name, trial, licensing wording).
- Open: video file-size limits and Lockbox remain flagged as unverified in the text.

### Round B: critic/SEO/expert 2026-12-04

- Short answer covers the decision before the first H2; keyword in H1, intro and an H2; meta title corrected to 56 characters, description 151; course page linked 2x; prev (unit 14) and next (unit 16) links correct.
- Added the older name "Copilot Studio agent builder" for searchers who meet it in older posts.
- First person ("I could not confirm") changed to "we" for consistency with the other units.
- Word count (`wc -w`, H1 to end of conclusion): 4349.
