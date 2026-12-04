# SEO metadata

| Field | Value |
|---|---|
| Meta title | Microsoft 365 Copilot Agents: Build, Automate, Govern (53 characters; alternative: "Copilot Agents Guide: Build, Cowork, MCP and ROI", 48 characters) |
| Meta description | Microsoft 365 Copilot agents explained: build one in Agent Builder, SharePoint agents, Cowork, MCP, privacy, governance, ROI and rollout. Free course. (150 characters) |
| Slug | `/learn/course/copilot-productivity-professional/microsoft-365-copilot-agents/` (published URL: https://www.m365.fm/learn/course/copilot-productivity-professional/microsoft-365-copilot-agents/; English only). Course page: https://www.m365.fm/learn/course/copilot-productivity-professional/ |
| Main keyword | Microsoft 365 Copilot agents (variants: Copilot agents, how to build a Copilot agent, Copilot agents guide) |
| Secondary keywords | what is a Copilot agent, Agent Builder, Copilot Studio agent, declarative agent, SharePoint agents, Copilot in SharePoint, Planner Agent, Copilot scheduled tasks, agent flows, Copilot Cowork, Autopilot (formerly Scout), context engineering, Model Context Protocol (MCP), Copilot connectors, Copilot memory, Copilot privacy, Copilot oversharing, agent governance, Agent 365, Entra Agent ID, Copilot ROI, Copilot Dashboard, Copilot rollout plan, Copilot learning center |
| Search intent | Informational and practical. People who search "Microsoft 365 Copilot agents" want to know what an agent is, which ones exist, how to build one and what it costs. A second group (admins, champions, IT leads) wants to know how to control agents and roll them out. This article serves both: the "what and how" in units 11 to 16, the "control and value" in units 17 to 20. Secondary: commercial investigation (is it worth it, what does Cowork cost) and training intent (free course with certificate) |
| Target word count | 9,000 to 12,000 words (longest competitor fetched on google.com: about 4,500 to 5,000 words). Actual H1 to end of "Conclusion and first steps" incl. tables, glossary and FAQ (`wc -w`): 11,613 (after critic/SEO/expert review, December 4, 2026) |
| Language version | US English (`en-US`). New article, part 2 of the course guide; no German version yet: self-referencing canonical, no hreflang pair |

# Competitive analysis (google.com SERP, December 2026)

Analyzed on December 4, 2026: English results for "Microsoft 365 Copilot agents guide" and "Microsoft 365 Copilot agents explained how to build use 2026" (second query with microsoft.com and m365.fm excluded to see third-party pages). NEURONwriter was not used for this draft. Each third-party page below was fetched and read. Word counts are estimates of the main text without navigation, footer and promotional blocks.

| Page (URL) | approx. words | Strengths | Gaps |
|---|---|---|---|
| learn.microsoft.com agents overview, agents admin guide, support.microsoft.com "Agents built by Microsoft" | short reference pages | official definitions, agent types, admin controls, list of Microsoft-built agents | split across many pages; no walkthrough from first agent to governance; no ROI or rollout view |
| databear.com/building-microsoft-365-copilot-agents/ | 4,500–5,000 | running example (HR policy helper), seven build steps, licensing and billing table, GA vs preview table, common mistakes, FAQ | no Cowork; MCP only as a tool type; SharePoint agents not treated as a topic; no governance lifecycle; no ROI; sources mostly "Microsoft's table" without links; date inconsistencies |
| avepoint.com/blog/manage/microsoft-365-copilot-agent-types | about 3,000 | clear comparison of four build options, decision questions, governance and agent sprawl, FAQ | no step-by-step build; no Cowork, no MCP, no ROI, no rollout plan; no Microsoft citations; promotes the vendor's own product several times |
| epcgroup.net/blog/microsoft-copilot-agents-complete-enterprise-guide-2026 | 2,300–2,600 | definitions, "nine patterns", build phases, Agent 365 section, FAQ | unsourced impact percentages and deployment statistics; no Cowork; no memory or privacy section; heavy consulting promotion |
| fenbs.ai/blog/microsoft-copilot-agents | about 1,600 | declarative vs custom engine agents, Agent Builder steps, MCP setup in Copilot Studio | no admin governance, no Cowork, no privacy, no ROI, no rollout; MCP security risks missing; vendor section |

**Questions people ask (collected from the pages above, Microsoft's FAQ pages and the course comments):** What is a Copilot agent? How is an agent different from a chatbot? How do I create an agent in Copilot without code? Agent Builder or Copilot Studio? Do agents cost extra? How do I create a SharePoint agent? What is Copilot Cowork and what does it cost? What happened to Scout? What is MCP? Does Copilot remember what I tell it? How do admins block an agent? Is Copilot worth the money? How do we roll it out?

**How this article beats the competition:** No page in the results covers the full path from "what is an agent" to "is it worth it". None covers Cowork, the Scout-to-Autopilot rename, scheduled tasks, agent flows, Copilot memory or agent governance in Agent 365 together. Several pages give unsourced figures. This guide follows units 11 to 20 of the free m365.fm course and adds what the others leave out: an autonomy ladder for agents, a no-code walkthrough in Agent Builder, the SharePoint agent file model (`.agent` files), a decision table for recurring work (scheduled task, Planner Agent, agent flow, Cowork), Cowork limits and approvals, a four-layer context model, MCP security rules from Microsoft's own documentation, a memory vs Recall comparison, a governance checklist, an honest reading of the Forrester study and a 90-day rollout plan. Every product claim cites Microsoft documentation opened on December 4, 2026; volatile facts carry "as of December 2026".

---

# Microsoft 365 Copilot Agents: Build, Automate and Govern Them (Course Guide, Part 2)

*Updated: December 2026 · Reading time: about 45 minutes (quick start: short answer, key takeaways, Unit 12 walkthrough)*

> **Short answer:** Microsoft 365 Copilot agents are specialized assistants that extend Copilot with instructions, knowledge and, optionally, actions such as sending an email or updating a record [1]. You can build a simple one without code in Agent Builder, create one from a SharePoint library, or use Copilot Studio when you need workflows and connectors [2][3][9]. Agents only see what the user may already open [25]. Control them with an owner, least privilege, human approval for actions and the agent registry in the Microsoft 365 admin center [7][33].

> **Key takeaways**
> - An agent is Copilot plus three things: instructions, knowledge and tools. The tools are what make it different from a chatbot, and they are also where the risk sits [1].
> - Start with Agent Builder for no-code agents. Move to Copilot Studio when the agent needs actions, connectors or workflows [2][3].
> - Every SharePoint site already has Copilot. People with a Copilot license can create agents in SharePoint without an extra charge; the agent is saved as an `.agent` file on the site [8][9][10].
> - For recurring work, pick the lightest tool that works: a scheduled task, the Planner Agent, an agent flow or Cowork [12][13][14][17].
> - Cowork is generally available since June 16, 2026. It needs the Copilot license plus usage-based Copilot Credits, and it asks before sensitive actions [16][17].
> - Copilot memory is in preview and on by default. Chat history details are collected without you asking, and deleting a chat does not delete saved memories [27].
> - Value comes from changed workflows, not license counts. The Forrester 116% ROI figure is a modeled composite, not a forecast for your company [37].

> **About the course:** This guide is part 2 of the written companion to **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with 49 short "Sticky Man" explainer videos in 20 learning units, a final test and a certificate from M365.FM. Part 2 covers units 11 to 20: agents, automation, Cowork, context and MCP, privacy, governance, ROI and rollout. Part 1, **[How to Use Microsoft 365 Copilot](https://www.m365.fm/learn/course/copilot-productivity-professional/how-to-use-microsoft-365-copilot/)**, covers units 1 to 10: which Copilot you have, licenses, prompting, the apps, Pages and Notebooks, and your data. The course is our own program. It is not a Microsoft certification and is not affiliated with any Microsoft exam.

## Table of contents

1. [Unit 11: What an agent is](#unit-11-what-an-agent-is)
2. [Unit 12: Build your first agent](#unit-12-build-your-first-agent)
3. [Unit 13: SharePoint agents](#unit-13-sharepoint-agents)
4. [Unit 14: Automate reports and tasks](#unit-14-automate-reports-and-tasks)
5. [Unit 15: Cowork in practice](#unit-15-cowork-in-practice)
6. [Unit 16: Context engineering and MCP](#unit-16-context-engineering-and-mcp)
7. [Unit 17: Privacy and memory](#unit-17-privacy-and-memory)
8. [Unit 18: Control agents and their risks](#unit-18-control-agents-and-their-risks)
9. [Unit 19: Is Copilot worth it?](#unit-19-is-copilot-worth-it)
10. [Unit 20: Rollout and learning center](#unit-20-rollout-and-learning-center)
11. [Three Copilot agent examples from start to finish](#three-copilot-agent-examples-from-start-to-finish)
12. [Common mistakes with Copilot agents](#common-mistakes-with-copilot-agents)
13. [Limits and honest critique](#limits-and-honest-critique)
14. [Glossary: agent terms from A to Z](#glossary-agent-terms-from-a-to-z)
15. [FAQ: Microsoft 365 Copilot agents](#faq-microsoft-365-copilot-agents)
16. [Conclusion and first steps](#conclusion-and-first-steps)

## Unit 11: What an agent is

The word "agent" is used for almost anything with AI in it. Microsoft's own definition is a good anchor. Agents "extend the functionality of Copilot by acting as specialized AI assistants tailored to specific domains." They "can retrieve information, summarize data, or even take actions like sending emails or updating records" [1].

If you are new to Copilot itself, read [part 1 of this guide](https://www.m365.fm/learn/course/copilot-productivity-professional/how-to-use-microsoft-365-copilot/) first. It explains the license tiers and how to write a prompt. This part assumes you know both.

### Agent vs. chatbot

A chatbot answers. An agent pursues a goal and can act. The first video of this unit uses an expense report as the example. Ask normal Copilot how to file an expense report, and it explains the steps. The work stays with you. Ask an agent, and it can open the form, copy the numbers from your receipt, fill everything in and hand it to you for approval.

That difference has a price. A wrong chatbot answer costs you a few minutes. A wrong agent action changes something real: an email that went out, a record that was updated. This is not a reason to avoid agents. It is a reason to know exactly what you hand over.

### The building blocks

Microsoft describes two core components of a Copilot agent [1]:

- **Knowledge:** "specialized instructions and data sources" that tailor the agent's answers.
- **Actions:** "actions, triggers, and workflows that automate business processes."

Below those sit layers you do not build yourself: the orchestrator that decides which step comes next, the foundation models and the user interface [1]. In plain terms, every agent answers three questions:

| Question | Component | Example for an HR policy agent |
|---|---|---|
| What does it know? | Instructions and knowledge sources | The HR policy site, the travel policy PDF, the rule "never guess numbers" |
| How does it think? | Orchestrator and model (provided by Microsoft for declarative agents) | Picks the right policy page for the question |
| What can it do? | Actions and tools | Read only. No actions in version 1 |

The knowledge part causes the most trouble in practice. An agent grounded on an outdated or overshared site gives outdated or overshared answers. We come back to this in Units 13 and 16.

### Two kinds of agents: declarative and custom engine

Microsoft separates two architectures [1]:

| | Declarative agent | Custom engine agent |
|---|---|---|
| What it is | Copilot configured with "custom instructions, additional knowledge, and actions" | A "fully customized" AI assistant |
| Model and orchestrator | Copilot's own; "no additional hosting is required" | Your choice; hosted "outside of Microsoft 365, typically with cloud services such as Azure, at an additional cost" |
| Compliance | "Inherits Microsoft 365 compliance, RAI, and security standards" | You "must ensure your own compliance, RAI practices, and security measures" |
| Typical tools | Agent Builder, Copilot Studio, Work IQ Dev Tools | Copilot Studio or pro-code tools |

Start with a declarative agent unless you have a clear reason not to. It inherits the security model you already have.

### The autonomy ladder

Microsoft places agents on a range "from simple prompt-and-response interactions to fully autonomous task execution" [39]. For planning, a four-step ladder is more useful than the word "agent":

| Level | What the agent does | Example | Human role |
|---|---|---|---|
| 1. Retrieve | Answers from defined sources | Policy Q&A agent on a SharePoint site | Reads and checks the answer |
| 2. Draft | Prepares content or a decision | Status report draft, email reply draft | Edits and sends |
| 3. Act with approval | Prepares an action and waits | Cowork proposes a meeting invite and asks before sending [17] | Approves each action |
| 4. Act alone | Runs toward a goal without being prompted each time | Autopilot, an always-on agent with its own identity [19][20] | Sets goals, reviews logs |

Most useful work today sits at levels 1 to 3. Microsoft's own guidance asks for caution "when designing and/or deploying agentic AI systems in sensitive domains where agent actions are irreversible or highly consequential" [39]. Climb the ladder one step at a time.

### Ready-made agents you already have

You do not have to build anything to use agents. As of December 2026, Microsoft lists **Researcher**, **Analyst** and **Visual Creator** in the Copilot navigation, plus coaching agents such as Idea Coach, Writing Coach and Prompt Coach that you add from "All agents" [6]. Availability "varies by subscription type," and some agents need a Copilot license or admin enablement [6]. Partners also publish agents, and admins decide which ones reach users [7].

Which agents can you use with which license? As of December 2026 [5]:

- **Copilot Chat (Basic)** and **Microsoft 365 Copilot (Basic):** agents that use web data are included. Agents that use work data are pay-as-you-go.
- **Microsoft 365 Copilot (Premium):** "access to agents that use web and work data (Microsoft Graph and Work IQ)."
- **Copilot Studio** is licensed separately [5].

### Which tasks to hand to an agent

Use this rule from the unit's videos: hand off work that is repeatable, checkable and has clear sources. Keep judgment, commitments to customers and anything that cannot be undone.

| Good first agent tasks | Keep with people |
|---|---|
| Answering recurring questions from a policy site | Performance reviews and personnel decisions |
| Drafting a weekly status from known sources | Contract commitments and prices |
| Collecting open items from meetings | Deleting data, payments |
| Checking a document against a checklist | Messages to many people at once without review |

**About the videos.** The second video of Unit 11 names three ways to build agents: Agent Builder, Copilot Studio and Azure AI Foundry. Azure AI Foundry is now called **Microsoft Foundry**, "a trusted platform that empowers developers to build AI agents, models, and apps" [4]. The rest of the comparison still holds.

## Unit 12: Build your first agent

This unit goes from idea to a working agent: which tool to use, skills, a full walkthrough and a test plan.

### Which tool to build an agent with

Microsoft Learn recommends a starting tool by role [3]:

| You are | Start with | Builds | Limits to know |
|---|---|---|---|
| No-code builder | **Agent Builder** in the Copilot app | Declarative agents with instructions, knowledge and skills [2] | "Doesn't support authoring actions that integrate external services" [2] |
| Builder scoped to a SharePoint site | Agent Builder or the SharePoint agent experience [3] | Agents grounded on sites, libraries or files [9] | Sources limited to what the creator and users can open [9] |
| Low-code maker | **Copilot Studio** | Agents with "managed workflows, connectors, and application lifecycle capabilities" [3] | Separately licensed; capability and channel support varies [3][5] |
| Pro-code developer, source control and CI/CD | **Work IQ Dev Tools** (preview as of December 2026) [3] | Source-controlled declarative agents | Preview; its plugin command tree is alpha [3] |
| Pro-code developer, full package control | **Microsoft 365 Agents Toolkit** [3] | Declarative agents with direct manifest and API control | Developer skills required |
| Custom engine agent | **Microsoft 365 Agents SDK** or Microsoft Foundry [3][4] | Agents with their own orchestration and models | Hosting and compliance are your job [1] |

For most readers of this course, the path is Agent Builder first, Copilot Studio later. We compare both in more depth in [Copilot Agent Builder vs Copilot Studio](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-vs-copilot-studio-which-to-choose/).

### Skills: reusable instructions

A skill is a reusable set of instructions with a name, a description that tells Copilot when to use it, and the steps themselves. In Agent Builder you can add skills to an agent "either by providing a skill or by creating one through natural language" [2]. In Cowork, custom skills are `SKILL.md` files with a `name` and `description` in the frontmatter, stored in `/Documents/Cowork/skills/` in OneDrive [17].

A good skill does one job. It says when it applies, what the output looks like and includes a short example.

| Weak skill | Strong skill |
|---|---|
| "Help with meetings" | "Decision log: turn meeting notes into a table with columns Decision, Owner, Date, Source. Use only decisions stated in the notes. If no owner is named, write 'open'." |
| "Write emails" | "Customer follow-up: draft a reply under 120 words that confirms next steps, names one date and ends with a question. Never promise prices." |

Write the description as a trigger: "Use when the user asks for a decision log or a list of decisions from a meeting." The model reads it to decide when the skill applies.

### Walkthrough: build an onboarding agent in Agent Builder

This example builds an onboarding helper for a finance team. It uses SharePoint knowledge. Work-data agents are included with the Premium license and pay-as-you-go otherwise [5]. Agent Builder runs at microsoft365.com/chat, office.com/chat and in the Teams desktop and web clients. "It's not available on mobile versions" [2].

1. **Open Agent Builder** from the Agents area in Copilot. The exact button label can differ by client.
2. **Describe the agent** in plain language on the Describe tab: "An onboarding helper for new members of the finance team. Answers questions about our month-end close, tools and contacts. Short answers with a link to the source page."
3. **Add knowledge.** Add the team's SharePoint onboarding site and the month-end checklist. Agent Builder supports "content on SharePoint and information provided by Copilot connectors" as knowledge [2].
4. **Decide on web content.** Turn the **Web content** toggle off in the Knowledge pane if the agent should answer only from your sources. Note: if your admin disabled web search with the "Allow web search in Copilot" policy, the policy wins even though the toggle still looks active [2].
5. **Write the rules.** Add instructions such as: "If the answer is not in the sources, say so and name the contact for the topic. Never guess numbers or deadlines. Answer in at most five sentences."
6. **Add starter prompts** if offered: "What happens on day 3 of month-end?" and "Who approves travel expenses?"
7. **Test** on the Try it tab with real questions. Use the test plan below.
8. **Share** with the team. Automatic sharing of SharePoint files "is only supported when sharing with specific security groups and not everyone in the organization" [2]. Otherwise, update the file permissions yourself.

Two known limits as of December 2026: agents built in Agent Builder "can't be used in Teams group or 1:1 chats," and Customer Managed Keys are not supported [2].

### A test plan before you share

| Test | How | Pass if |
|---|---|---|
| Real questions | Ask the last new hire for 10 questions they had | 8 of 10 answers are correct and cite a source |
| Missing answer | Ask something not in the sources | The agent says it does not know |
| Outdated content | Ask about a rule that changed | The agent uses the current page |
| Permission check | Ask a colleague without access to one source to test | They do not see content they cannot open |
| Tone and length | Read five answers aloud | Short, clear, no invented details |

When an answer is wrong, fix the source page first. An instruction cannot repair a page that contradicts another page.

### When to move to Copilot Studio

Copy the agent to Copilot Studio when it needs "low-code actions, connectors, or workflows" [2]. Typical signs:

- The agent should create a task, file a request or update a record.
- It needs data from a system without a Copilot connector.
- It needs separate development, test and production environments.
- More than one team maintains it and you need lifecycle control.

**About the videos.** The Agent Builder video mentions "AI Foundry"; today the name is Microsoft Foundry [4]. The third video cites an analyst forecast on the number of AI agents by 2028. Treat such forecasts as forecasts. For a step-by-step version with screenshots, see [Copilot Agent Builder: Build Your First Agent Step by Step](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-first-agent-step-by-step/).

## Unit 13: SharePoint agents

SharePoint is where most organizational knowledge lives. That makes it the most natural place for a first agent, and the most dangerous place if permissions are sloppy.

### The agent you already have

"Every site comes with Copilot in SharePoint" [8]. Users with a Microsoft Copilot license get an upgraded version of this ready-made site agent [8]. It answers questions about the site's files and pages in plain sentences with links to the sources. It only shows content the user may already open [25].

Two kinds of agents meet you on a site:

| | Ready-made site agent (Copilot) | Custom agent in SharePoint |
|---|---|---|
| Scope | The site | Sites, pages, libraries or files you choose [8] |
| Setup | None | Created by a site member with edit rights [9] |
| Stored as | Built in | An `.agent` file on the site [10] |
| Best for | Quick questions about one site | A focused helper, for example "Project Apollo docs" |

### Create an agent in SharePoint

Prerequisites as of December 2026: "a Microsoft Copilot license, or your organization needs pay-as-you-go billing enabled for agents in SharePoint," and edit permissions on the site [9]. With a Copilot license, you can "create and use agents in SharePoint without an additional charge" [8].

1. **Pick the scope.** Open a document library or list and select **Copilot > Create an agent**. Or select specific files or folders and choose **Create an agent** from the context menu [9]. The agent "initially uses the supported content in that library or list as its scope" [9].
2. **Name it and state its purpose** in the creation dialog [9].
3. **Refine it.** Edit branding and purpose, add or remove sites, pages and files as sources, and add custom prompts [9].
4. **Share it** so colleagues can use it in Teams or the Copilot app [9].

The agent only uses information the user already has access to. If you share it with people who cannot open a source, they will not get answers from that source [9].

### How SharePoint agents are stored and managed

SharePoint agents behave like files. This is simple and easy to forget [10]:

- Agents are `.agent` files stored on the site.
- "You don't need to approve agents for a site." Agents are not listed automatically; users find them by opening the `.agent` file or through the Agent link web part.
- Microsoft suggests a folder **Site Assets > Copilots > Approved** to mark approved agents.
- Site owners choose the main agent in the **Site AI** settings panel. If nothing changes, Copilot is the main agent.
- All site members can create their own agents. Members with edit rights can use, edit, share or delete other agents on the site.
- Agents published from Copilot Studio appear in **Documents > Copilot Studio Agents**.

**Site owner checklist**

- [ ] Create the Approved folder and move vetted agents there
- [ ] Set the main agent in Site AI settings
- [ ] Review `.agent` files monthly; delete abandoned ones
- [ ] Add a "Last reviewed" column to the libraries agents use
- [ ] Remove outdated versions and duplicates before you build

Microsoft's pages (still as of December 2026) announce upgrades to agents in SharePoint for mid-November 2026 [8][9]. Check what has reached your tenant before training users.

### Copilot in SharePoint (formerly Knowledge Agent)

The former Knowledge Agent is now documented as **Copilot in SharePoint**. It "brings agentic capabilities into SharePoint so teams can ask questions, run workflows, and create sites, pages, interactive reports, and Office files from their SharePoint content" [11]. General availability began rolling out on September 30, 2026 [11].

The billing is split as of December 2026 [11]:

| Included with the Copilot license | Uses Copilot Credits |
|---|---|
| "Understand, create, and organize content": questions, creating HTML, Word, Excel or PowerPoint files, simple rules and approvals | "Automate and operate content at scale": large-scale document review, creating entire sites, real-time Autofill metadata |

Site owners control the feature in **Settings > Site AI** [11]. If Restricted Content Discovery is on for a site, "Copilot in SharePoint and AI actions don't appear on that site" [11]. The old preview PowerShell parameters (`KnowledgeAgentScope` and related) kept the preview name; existing PowerShell settings stayed in effect only until November 1, 2026 [11].

**About the videos.** The second video of this unit describes the Knowledge Agent in preview, when it mainly suggested metadata and rules. The governance advice still holds: start with pilot libraries and review every suggested column. The capabilities and billing above are current.

### SharePoint agent hygiene

A SharePoint agent on an overshared site answers too broadly. Fix the site first.

| Problem | Effect on the agent | Fix |
|---|---|---|
| Site shared with "Everyone except external users" | Agent answers from content most users should not see | Tighten permissions; run an oversharing report [29][31] |
| Three versions of the same policy | Agent mixes old and new rules | Delete or archive old versions |
| No owner for pages | Content ages without anyone noticing | Name an owner per library |
| Large files without structure | Answers miss details | Split into pages with clear headings |

Read more in [Agents in SharePoint: Who Can Create Them and What They Can Reach](https://www.m365.fm/community/u/mirko-p/blog/sharepoint-agents-access-who-can-create-and-reach/).

## Unit 14: Automate reports and tasks

Not every recurring job needs a custom agent. This unit sorts the options from light to heavy and shows two lessons from building agents with tools.

### Pick the lightest tool that works

| Need | Tool | What it does | Requirements (as of December 2026) |
|---|---|---|---|
| Same prompt every Monday | **Scheduled task** in Copilot Chat | Runs a saved prompt on a schedule; managed in Task Hub [13] | Microsoft Copilot license; web and desktop only in the initial release [13] |
| Tasks, plans and status reports in Planner | **Planner Agent** | Answers questions, creates and updates tasks, creates status reports [12] | Opens in the Microsoft 365 Copilot app [12] |
| A fixed, rule-based process | **Agent flow** in Copilot Studio | "A trigger and at least one action"; deterministic [14] | Copilot Studio capacity [14] |
| A multi-step job across apps that ends in an action | **Cowork** (scheduled or event-driven) | Plans and executes; asks before sensitive actions [17] | Copilot license plus Copilot Credits [16] |
| A team helper that also writes to other systems | **Copilot Studio agent** with tools | Agent with connectors and actions [3] | Copilot Studio licensing [5] |

### Scheduled tasks: recurring prompts

As of December 2026, recurring prompts in Copilot Chat are called **Scheduled tasks** [13]. Hover over a prompt, select **Schedule this**, and choose when and how often it runs. You can also create a task in Copilot Chat or from Task Hub. In the **Scheduled** tab you can run, edit, pause or delete a schedule; paused tasks move to the Inactive section [13]. Teams, Outlook and mobile are not part of the initial release [13].

**Good scheduled tasks**

- Monday 8 am: "Summarize open action items from last week's meetings where I am the owner. Table: item, meeting, due date."
- Friday 2 pm: "List emails I sent this week that have no reply yet, grouped by person."
- Daily 9 am: "Summarize new posts in the channels Sales Updates and Product News since yesterday. Three bullets each."

Scheduled tasks are the closest current feature to the "Copilot Actions" shown at Ignite 2024, which one of this unit's videos explains. That video is history now. Use scheduled tasks and Cowork instead.

### The Planner Agent

The Planner Agent "helps you ask questions about your work, create and update tasks and plans, and create status reports" [12]. It can also flag work you may have missed through Task catch-up [12]. Know the limits as of December 2026 [12]:

- Agent edits are limited to name, progress, due date, start date, priority and plan name.
- Status reports work with shared basic plans. "Premium plans aren't currently supported in this experience."

**Prompts that work with the Planner Agent:** "Which tasks in the Website Relaunch plan are overdue, and who owns them?" · "Create a task 'Review vendor contract' in the Legal plan, due Friday, priority Important." · "Draft a status report for the Website Relaunch plan for my manager."

For project managers, we collected more in [Copilot To Do List for Project Managers](https://www.m365.fm/community/u/mirko-p/blog/copilot-to-do-list-planner-and-to-do-for-project-managers/).

### Agent flows: when the path must be fixed

Copilot Studio agent flows "are deterministic. They execute actions or tasks following a rule-based path. The same input always produces the same output" [14]. A trigger can be manual, scheduled or event-based [14]. That makes them the right choice when an auditor will ask "what exactly happens?"

Three facts to plan with [14][15]:

- Every action an agent flow executes consumes Copilot Studio capacity. When an environment has no Copilot Credits left, new runs are blocked until credits are available.
- You can convert a Power Automate cloud flow into an agent flow. This is one-way, because the billing changes.
- Multistage approvals combine human and AI stages (preview as of December 2026). Microsoft advises care with AI approvals "for highly sensitive approvals such as financial transactions, legal decisions, personnel actions, or compliance-critical processes" and recommends that "humans remain in ultimate control of important decisions" [15].

### Project status across Microsoft 365

One video in this unit builds a "Copilot plugin" that pulls project data from Planner, SharePoint and Teams with Graph APIs. The pattern is still valid. The name is not: today this is a declarative agent with actions, built for example with the Microsoft 365 Agents Toolkit [1][3]. Before you build one, try a SharePoint agent on the project site plus the Planner Agent. Many teams find that enough.

### Two lessons from the Planner agent build

The Copilot Studio video builds a Planner agent with three tools: create, list and update tasks. Two lessons apply to every agent with tools. They are course recommendations, not Microsoft rules:

1. **Fix what the model should not guess.** Hard-code the group ID and plan ID instead of letting the model search for them. Fewer choices mean fewer wrong choices.
2. **Write precise tool descriptions.** The model picks a tool by its description. Microsoft notes that the tool names, descriptions, inputs and outputs a server publishes "can influence how your agent behaves" [22]. "Creates a task in the Marketing plan with title, due date and assignee" beats "Planner task".

**Automation checklist**

- [ ] The process has a clear trigger and a clear end
- [ ] You know the cost model (license, capacity or credits)
- [ ] Actions that send, delete or pay have a human approval step
- [ ] Every flow and agent has a named owner
- [ ] A failure sends a message to a person, not to nobody

## Unit 15: Cowork in practice

Cowork is where Copilot stops drafting and starts doing. This unit explains what it is, what it costs and how to use it without surprises.

### What Cowork is

Microsoft describes Cowork as a system that "executes complex, long-running, multi-tool tasks" and returns a finished result rather than a draft [16]. Microsoft Learn says it "carries out tasks on your behalf, such as sending emails, creating documents, scheduling meetings, and searching across your organization" [17]. Since September 2026, Chat and Cowork share one starting point: "Home is your new starting point in Copilot, where Chat and Cowork come together in one place" [19].

**Rule of thumb:** if the answer is the result, use Chat or Researcher. If someone still has to send, book, file or post something afterward, it is a Cowork task.

### Requirements and cost as of December 2026

- **Status:** generally available worldwide since June 16, 2026 [16].
- **License:** the Microsoft 365 Copilot user subscription license [16].
- **Usage billing:** "billed on a usage basis, denominated in Copilot Credits." Each task's price depends on model use, context retrieval, tool calls and runtime. Pay-as-you-go costs $0.01 per Copilot Credit; a pre-purchase plan gives a discount for committed volume [16].
- **Admin enablement:** Cowork is off by default. Admins decide who gets access and can set "spending limits at the tenant, group, and user levels" [16].

If you see "Request access", you do not have access yet; selecting it sends a request to your organization for review. "Learn more" means the experiences are not enabled for your organization [18].

### Skills, files and limits

Microsoft Learn lists 15 built-in skills: Word, Excel, PowerPoint, OneNote & Notebooks, PDF, Email, Scheduling, Calendar Management, Meetings, Daily Briefing, Enterprise Search, Deep Research, Communications, Adaptive Cards and App [17].

| Limit (as of December 2026) | Value [17] |
|---|---|
| Prompt length | up to 250,000 characters |
| Scheduled prompts | up to 25 |
| Custom skills | up to 50; each `SKILL.md` up to 1 MB |
| Companion files per skill | up to 20 files, 10 MB in total |
| Office files Cowork edits | must be stored in OneDrive or SharePoint |
| Output files | in your OneDrive **Cowork** folder |
| Custom skills on mobile | not supported |

### Triggers: scheduled and event-driven

Cowork can run on a schedule or "when something happens": when you receive a matching email, when a Teams channel message arrives or when a Teams chat message arrives, optionally only when you are mentioned [17]. "Event-driven tasks default to draft-and-approve." When a task would send an email, post a message or change a shared system, Cowork prepares the action and asks first [17]. Rate limits stop a task from firing too often [17].

### Approvals are the control

"Cowork asks for your permission before taking sensitive actions, like sending an email or posting a message in Teams." Microsoft's advice: "Always review the details before you approve. Cowork shows you exactly what it plans to do" [17].

**How to review an approval prompt**

1. Recipients: right people, no distribution list by accident?
2. Content: facts checked against the source, tone right?
3. Attachments: right version, no internal notes?
4. Timing: is now the right moment to send?
5. Reversibility: can you undo it if wrong?

During a pilot, approve one action at a time. The approval prompts are your quality data: count how often you change something before approving.

### Writing a Cowork goal

A Cowork prompt is a work order, not a question. Include the goal, sources, output, deadline and the approval rule.

> "Every Friday at 2 pm: collect this week's emails and Teams messages about the Contoso account. Update the tracker Contoso_Status.xlsx in the account SharePoint library. Draft a one-page summary in Word in the same structure as last week's. Propose a 30-minute review slot with the customer contact next week. Ask me before sending anything."

| Good Cowork fits | Poor Cowork fits |
|---|---|
| Weekly status package from known sources | Decisions that need judgment you cannot check |
| Customer meeting preparation | Mass emails to external recipients |
| RFP answer from previous answers | Expensive tasks with output that is hard to verify |
| Daily briefing from mail and calendar | Anything personnel-related |

### Governance for Cowork

Microsoft's adoption site has a separate Cowork track. It starts with access and cost controls agreed with leaders and champions and ends with measuring value "by combining group-level usage and credit costs with business outcomes" [38]. Three governance details matter as of December 2026:

- The DLP rule that keeps labeled files out of answers covers Cowork, but blocking external email "isn't yet supported for Cowork" [30].
- If admins turn web search off for Copilot work mode, web search is also off in Researcher and Cowork [26].
- In GCC, scheduled tasks still need explicit approval for every action [17].

### Autopilot (formerly Scout)

Autopilot is the next step on the autonomy ladder. It launched on June 2, 2026 as Microsoft Scout, "our first Autopilot agent," powered by OpenClaw open-source technology, with each agent running "under its own governed Entra identity" [20]. In September Microsoft renamed it: "Autopilot, previously called Scout, is your digital teammate" that "lives in your tenant with its own identity, memory, computer and workspace" [19]. As of December 2026, Autopilot is a Frontier experience, "initially limited to select eligible Frontier customers in the United States." The accountable user needs a Microsoft 365 Copilot license, but "a Copilot license doesn't include Autopilot usage": it is billed in Copilot Credits under a spending policy [18][41].

**About the videos.** The Cowork video was recorded when Cowork required the Frontier program and listed fewer skills. Cowork is generally available now, with 15 listed skills [16][17]. Where a video says "Scout", read "Autopilot". Our blog post [What Is Copilot Cowork?](https://www.m365.fm/community/u/mirko-p/blog/what-is-microsoft-copilot-cowork-explained/) goes deeper.

## Unit 16: Context engineering and MCP

Prompts cannot rescue an agent whose data is fragmented, wrongly scoped or stale. This unit moves from "how do I ask?" to "what does the agent see, and through which door?"

### Why good prompts are not enough

Microsoft's own application card warns that Copilot "may include information in its response that isn't present in its input sources" [39]. Most wrong agent answers in practice come from the context, not the wording. The videos in this unit name three failure modes:

- **Context collapse:** the agent mixes old and new information because both look equally valid. Example: the 2024 and 2026 travel policies sit in the same library.
- **Wrongly scoped policy:** labels or permissions sit at the wrong level, so the agent sees too much or too little. Example: a whole site is labeled "Confidential" and excluded, including the public FAQ.
- **Orphaned knowledge:** content without an owner that nobody updates. Example: a project site from a team that no longer exists.

### The four-layer context model

For agents in Copilot Studio and Power Platform, the course proposes four layers. This is our teaching model, not a Microsoft standard, but each layer maps to a Microsoft control:

| Layer | What it means | Example | Microsoft control |
|---|---|---|---|
| Instructions | A versioned system message with role, scope and refusal rules | "You answer loan-processing questions for branch staff. If data is missing, say so." | Agent instructions [1] |
| Retrieval | The agent reads from a defined, current source with security trimming | Dataverse tables for applications, not exported spreadsheets | Knowledge sources and Copilot connectors [2][23] |
| Tools | A small catalog of actions with least privilege | One flow that reads an application, one that updates status after approval | Copilot Studio tools and agent flows [14][22] |
| Policy | DLP, sensitivity labels and access rules around the agent | Labeled files stay out of answers | Purview DLP and labels [29][30] |

The decision-grid video in this unit adds a practical sequence: clean and permission the content (Microsoft Graph), protect it (Purview), structure business data (Fabric), then build the agent (Copilot Studio). Each later step depends on the earlier ones.

**Context checklist for any agent**

- [ ] Each knowledge source has an owner and a review date
- [ ] Old versions are archived outside the agent's sources
- [ ] The agent's scope is a list you can read out loud, not "the intranet"
- [ ] Instructions are stored and versioned like code (date, author, change)
- [ ] Build and test in separate development, test and production environments

### Model Context Protocol (MCP)

MCP "is an open-source standard for connecting AI applications to external systems." Its documentation compares it to "a USB-C port for AI applications": one standard plug for many devices [21]. An AI application acts as the client and talks to MCP servers, which expose data sources, tools and workflows [21].

In Microsoft 365, MCP shows up in three places as of December 2026:

1. **Copilot Studio.** Agents connect to MCP servers through an onboarding wizard. "Copilot Studio currently supports MCP tools and resources." When the server changes its tools, "Copilot Studio dynamically reflects these changes." Generative orchestration must be on [22].
2. **Federated Copilot connectors**, which "use a Model Context Protocol (MCP) model to fetch data in real time, without indexing content into Microsoft 365" [23]. They suit "live, dynamic, or sensitive data sources that shouldn't be indexed" [23].
3. **Work IQ** for developers: "a command-line interface (CLI) and Model Context Protocol (MCP) server that connects AI assistants to your Microsoft 365 Copilot data," generally available since June 16, 2026 [24].

### Synced or federated connector?

| | Synced connector | Federated connector |
|---|---|---|
| How it works | "Index data into Microsoft Graph for Copilot and search" [23] | Fetches data live over MCP, no index [23] |
| Good for | Stable content: knowledge bases, tickets, wiki pages | Live or sensitive data: CRM records, stock levels |
| Write back | Not the purpose | Read-only; Microsoft announced write actions from early October 2026, so check your tenant [23] |
| Catalog | Microsoft offers "over 100 prebuilt connectors" for services such as Salesforce, ServiceNow, SAP, Jira and Workday [23] | |

### MCP security rules

An MCP server can change what it offers after you connect it. Microsoft's own guidance for Copilot Studio [22]:

- Your agent uses the tool names, descriptions, inputs and outputs the server publishes, and these "can influence how your agent behaves."
- "When you connect to a non-Microsoft product, including an external MCP server, you're responsible for the tools and resources you access."
- Before connecting, review the tools and resources, confirm who operates the server and make sure changes are controlled.
- "Review your connected servers regularly, because the server operator can change the tools and resources that the server exposes."

Add one rule of your own: only connect servers with a named internal owner. More on this in [MCP Explained for Microsoft 365 Admins](https://www.m365.fm/community/u/mirko-p/blog/mcp-explained-for-microsoft-365-admins/).

### The invisible employee: agents in IT support

The last video of this unit describes an agent that spots IT problems and fixes them before a ticket exists. The identity part is real: Autopilot agents run under their own Entra identity [19][20], and Microsoft Entra Agent ID "extends Microsoft Entra capabilities to AI agents" [34]. The self-healing service desk is a pattern you build yourself, not a product you switch on.

A safe start:

1. Pick one low-risk, frequent problem, for example a full OneDrive or a stuck Teams client cache.
2. Let the agent detect and draft the fix as a message to the user (level 2 on the ladder).
3. Move to "act with approval" only after 30 days of correct drafts.
4. Require approval for anything that affects more than one person.

## Unit 17: Privacy and memory

Copilot changes nobody's permissions. It changes how fast people find what their permissions already allow. This unit covers what Microsoft documents about data, where the gaps are and what Copilot remembers.

### What Microsoft documents about data protection

As of December 2026, Microsoft Learn states [25]:

- Copilot "only surfaces organizational data to which individual users have at least view permissions."
- "Prompts, responses, and data accessed through Microsoft Graph aren't used to train foundation LLMs, including those used by Microsoft Copilot."
- Prompts, retrieved data and responses "are processed and stored in alignment with contractual commitments with your organization's other content in Microsoft 365."
- For EU users, "EU traffic stays within the EU Data Boundary." But "Models provided by Anthropic as a subprocessor are currently excluded from the EU Data Boundary."

For agents, one more sentence matters. When Copilot uses an agent, it sends a query "based on the user's prompt, Copilot activity history, and data the user has access to." Microsoft advises to "check the privacy statement and terms of use of the agent" [25]. A partner agent can have different terms than Copilot.

### The gap many people miss: web search queries

When Copilot searches the web, it sends a short generated query to Bing, not your full prompt [26]. That query is handled differently:

- "The Data Protection Addendum (DPA) doesn't apply" to generated web search queries. HIPAA compliance and the EU Data Boundary do not apply to them either [26].
- Entra identifiers are removed, but the client IP address is sent so Bing can localize results [26].
- Microsoft commits not to use the queries to build ad profiles, track users or train foundation models [26].

The "Allow web search in Copilot" policy has three settings. One of them disables web search in Copilot work mode but keeps it for web mode and Copilot Chat, which "also disables web search in Researcher and Cowork" [26]. Users can switch the **Web search** toggle off under **Settings > Personalization > Advanced** [26].

### Copilot memory: what it stores

Copilot memory is in preview as of December 2026 [27]. It has three parts: saved memories, details inferred from chat history and custom instructions. Copilot Chat users with and without a Copilot license can use it [27].

Key facts from the admin documentation [27]:

- Memories are stored in a hidden folder in the user's Exchange mailbox, under the same security policies as other mailbox data.
- The **Enhanced personalization** control is on by default. Admins can turn it off for users or the whole tenant.
- Users view and delete memories in **Settings > Personalization**.
- "Deleting a chat doesn't delete the saved memories generated from it."
- Chat history details "are dynamic." If all chats with a piece of information are deleted, traces disappear from chat history details within seven days. If chat history is turned off, details are deleted after 30 days.
- Purview retention policies and labels do not apply to Copilot memory. Memory actions create no Purview audit log entries. Admins cannot restrict what types of information go into memory.
- Saved memories can be found with eDiscovery (item class `IPM.Contact`, folder `CopilotMemory`). Custom instructions cannot; users must export them.

**About the videos.** The memory video says Copilot memory stores only what you tell it. That was true when recorded. Today, chat history details are collected automatically [27]. The privacy video says "Copilot is free in Outlook, Word, Excel, PowerPoint and OneNote"; that applies at most to the Microsoft 365 Copilot (Basic) experience, which cannot use your work data through Microsoft Graph. Copilot Chat (Basic) alone does not include Copilot in Word, Excel, PowerPoint and OneNote [5].

### Copilot memory vs. Windows Recall

| | Copilot memory | Windows Recall |
|---|---|---|
| What it stores | Saved memories, chat history details, custom instructions [27] | Periodic screen snapshots [28] |
| Where | Hidden folder in the Exchange mailbox [27] | Locally on the device, encrypted [28] |
| Default | On through Enhanced personalization (preview) [27] | Off; each user opts in [28] |
| Hardware | Any Copilot client | Copilot+ PCs only [28] |
| User control | View and delete in Settings > Personalization [27] | Pause, filter apps and websites, delete snapshots; Windows Hello required [28] |
| Compliance | eDiscovery for saved memories; no retention policies; no audit entries [27] | Device feature; sensitive information filtering on by default [28] |

### What to tell users

- Do not tell Copilot things you would not write in a work email. Memory lives in your mailbox.
- Check **Settings > Personalization** once a month and delete what is wrong or outdated.
- Use custom instructions for style ("short answers, US English"), not for confidential facts.
- In shared or regulated roles, ask IT whether memory is on for you.

### Admin decisions on privacy

| Decision | Options | Recommendation |
|---|---|---|
| Web search in work mode | On, off, off in work mode only [26] | Off in work mode for regulated teams; on elsewhere |
| Copilot memory | On by default; off per user or tenant [27] | Keep on for most users; turn off where retention rules must apply to everything |
| Labels for Copilot output | Label inheritance applies in Word, PowerPoint and Outlook [29] | Set default labels on sensitive libraries |
| Prompts with sensitive data | DLP for sensitive information types (preview) [30] | Pilot with one information type, for example credit card numbers |

Our post [Microsoft Copilot Privacy Controls](https://www.m365.fm/community/u/mirko-p/blog/copilot-privacy-controls-labels-permissions-audit/) covers labels, DLP and audit logs step by step.

## Unit 18: Control agents and their risks

Agents combine three things that each need governance: memory, permissions and tool access. The more of each an agent has, the more control it needs.

### The real risks

1. **Oversharing.** A site shared with "everyone" was harmless while nobody found it. Copilot and its agents find it in seconds. See [Why Copilot Turns Oversharing into an Urgent Problem](https://www.m365.fm/community/u/mirko-p/blog/why-copilot-turns-oversharing-into-an-urgent-problem/).
2. **Agent sprawl.** Enthusiastic users build agents, share them widely and leave the company. Nobody owns them.
3. **Wrong actions.** An agent misreads a goal and sends, books or updates the wrong thing.
4. **Untrusted tools.** An MCP server or connector changes what it exposes [22].
5. **Copied output.** Copilot output with confidential numbers is pasted into an external email.
6. **Hidden cost.** Usage-based agents run up Copilot Credits nobody budgeted [16].

### Controls that address them

| Risk | Control | What it does |
|---|---|---|
| Oversharing in SharePoint | SharePoint Advanced Management, included with the Copilot license [31] | Reports and controls for sharing, access and site governance |
| Overshared content tenant-wide | Purview DSPM data risk assessments [29] | A weekly default assessment, "Protect your data from potential oversharing risks" |
| A site that must not appear in Copilot | Restricted Content Discovery [11][32] | Hides the site from Copilot and AI actions on that site |
| Short-term bridge during cleanup | Restricted SharePoint Search, up to 100 sites [32] | "Not a security boundary"; new enablement blocked since July 31, 2026 [32] |
| Labeled confidential files | Purview DLP for the Copilot policy location [30] | Copilot and Cowork "don't process the content of the item or use it in the response summary"; it may still appear in citations |
| Sensitive data in prompts | DLP with sensitive information types (preview) [30] | Copilot returns no response |
| Encrypted files | Usage rights [29] | Users need VIEW and EXTRACT rights before Copilot returns the data |
| Agents nobody owns | Agent registry and Agent 365 [7][33] | One list of agents with owner, usage and risk; block risky agents |
| Agent identities | Microsoft Entra Agent ID [34] | Identities for agents with access policies; full Entra security needs Agent 365 |

Many 2024 guides recommend Restricted SharePoint Search. Microsoft now calls it "a short-term solution" that "isn't a security boundary" [32]. Fix permissions instead. Our post [Restricted SharePoint Search: A Bridge, Not a Fix](https://www.m365.fm/community/u/mirko-p/blog/restricted-sharepoint-search-a-bridge-not-a-fix/) explains the exit path.

### Agents in the Microsoft 365 admin center

The admin center groups agents by origin as of December 2026 [7]:

| Type | What it is | Admin control |
|---|---|---|
| Published by your organization | Agents that "go through an admin approval" before users get them | Approve or reject the submission |
| Shared by creator | Custom agents shared from Copilot Studio or Agent Builder | Review, block, remove |
| Microsoft agents | Built by Microsoft into Microsoft 365 | Enable, disable, assign |
| External partner agents | Built by vendors | "Control their availability and permissions" |
| Frontier agents | Experimental agents, for example App Builder and Workflows | Enable for selected users |

Admins can "enable, disable, assign, block, or remove agents," and "members of your organization can only access the agents that you have allowed" [7]. Researcher and Analyst are first-party experiences that "will not fall under any agent-related settings" [7].

### Agent 365 and Entra Agent ID

**Agent 365** is "the observability platform for AI" [33]. Its registry lists all agents, from Microsoft, partners or your own teams, with owner, usage and risks. It covers management, governance, security and business value, including cost tracking in Copilot Credits by user, group and agent, and spending limits. "If an agent looks risky, you can block it right away while your security team investigates" [33]. As of December 2026, it is generally available for commercial customers, licensed per user; it is included with Microsoft 365 E7 and sold as an add-on to E5 and Business Premium [33][34].

**Microsoft Entra Agent ID** is "an identity and security framework that extends Microsoft Entra capabilities to AI agents" [34]. Agent ID is available to all Entra customers, but "extending Microsoft Entra security features to agents requires Microsoft Agent 365" [34]. More in [Agent 365 and Microsoft Entra Agent ID Explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/).

### Preview features carry different terms

Many agent features start in the Frontier program. "Frontier experiences may be modified, suspended, or discontinued." HIPAA Business Associate Agreement coverage is not included, and Frontier features "do not comply with ISO 27001, ISO 27002, or ISO 27018 requirements" [35]. Do not run regulated processes on them.

### Agent governance checklist

- [ ] **Inventory:** every agent has a named owner and a business purpose
- [ ] **Autonomy level:** each agent is ranked on the ladder (retrieve, draft, act with approval, act alone)
- [ ] **Least privilege:** each agent reaches only the sites, connectors and tools it needs
- [ ] **Human approval** for actions that send, delete, pay or affect more than one person
- [ ] **Budget:** spending limits for usage-based agents at group and user level [16][33]
- [ ] **Logs:** a monthly review of usage, failures and complaints
- [ ] **Kill switch:** who can block an agent today, and how fast [33]
- [ ] **End of life:** agents of people who leave are reassigned or removed

### Three first steps for admins

The Teams governance video ends with three steps. They still fit:

1. **Find out what exists.** Open the agent list in the Microsoft 365 admin center and note each agent's owner and reach [7][33].
2. **Set the default rules.** Who may share agents org-wide? Which partner agents are allowed? Which actions need approval?
3. **Pick one agent to review in depth** each month: sources, permissions, usage, cost.

## Unit 19: Is Copilot worth it?

Buying licenses is easy. Proving value is the hard part. This unit shows what to measure and how to read the most quoted ROI study.

### Measure what Copilot changes

Log-ins say little. Microsoft's Copilot Dashboard has four categories: "Readiness, adoption, impact, and sentiment" [36]. As of December 2026, no Viva Insights subscription is required [36]. Data processing starts with at least 50 assigned Viva Insights licenses or one assigned Copilot license; all features, including agent insights and benchmarks, need 50 or more Copilot or Viva Insights licenses [36].

Read one metric carefully. **Copilot assisted hours** are "broad approximations based on the best available research rather than precise calculations" [36]. The dashboard counts 6 minutes per search or summary action, 6 minutes per creation action and the real length of each summarized meeting [36]. **Copilot assisted value** multiplies those hours by an hourly rate, $72 by default based on US Bureau of Labor Statistics data [36]. The number is a model. It does not tell you whether the work got better.

**A measurement set that holds up**

| Level | Metric | How to get it |
|---|---|---|
| Usage | Active users, returning users, usage by app and agent | Copilot Dashboard [36] |
| Workflow | Time per case for 3 to 5 chosen tasks | Baseline before rollout; measure again after 30 and 90 days |
| Quality | Rework rate, errors in review, share of drafts accepted | Sample 20 outputs per month |
| Outcome | Decision time, cycle time, customer response time | Existing business reports |
| Cost | License plus Copilot Credits per workflow | Billing and Agent 365 cost views [33] |
| Sentiment | "Would you give it up?" and "What still frustrates you?" | Short survey every quarter |

### Reading the Forrester study honestly

Forrester's Total Economic Impact study, commissioned by Microsoft (March 2025), reports a 116% return over three years, a net present value of $19.7 million and payback in 10 months, risk-adjusted [37]. Users in the model save about 9 hours per month [37].

Read the fine print before you quote it [37]:

- It is a **composite organization** with 25,000 employees, built from interviews with 16 decision-makers at 12 organizations and a survey of 367 users. It is not one real deployment.
- **Training and employee discovery** is the largest cost item, about $6.9 million present value. Licenses cost about $5.7 million. Adoption costs more than the software.
- Forrester makes no assumptions about the ROI other organizations will receive and advises readers to use their own estimates.

### A break-even example (illustrative)

As of December 2026, Microsoft 365 Copilot costs $30.00 per user per month paid yearly in the US [40]. A user with a fully loaded cost of $60 per hour needs to save 30 minutes per month to cover it ($30 / $60 = 0.5 hours).

Usage-based work adds a second line. Suppose a weekly Cowork task uses 400 Copilot Credits per run (a made-up number for illustration). At the pay-as-you-go rate of $0.01 per credit [16], that is $4 per run, about $17 per month. If the task replaces two hours of work at $60 per hour each week, it pays off. If it saves ten minutes, it does not. Measure the credits per run in your pilot before you scale.

### Questions to ask before you call it a success

- Which three workflows got faster, and by how much?
- Did quality hold? Who checked?
- What did training and governance cost?
- Which users stopped using it, and why?
- What would we lose if we removed the licenses tomorrow?

**About the videos.** The 116% video explains the Forrester model. The figures match the study [37]; the caveats above are what the video does not stress enough.

## Unit 20: Rollout and learning center

Most Copilot rollouts fail because of people and process, not technology. This unit gives a 90-day plan and a way to keep training current.

### Why Copilot rollouts fail

| Failure | What it looks like | Countermeasure |
|---|---|---|
| Vague use cases | "Try Copilot and see" | Three to five named workflows per role, each with a baseline |
| Weak data governance | Users find HR files in answers; the pilot stops | Oversharing cleanup before licenses go out (Unit 18) |
| No change engine | A launch email, then silence | Champions, office hours, leaders who show real work in public |
| License sprawl without telemetry | Seats assigned by job title, half unused | Assign by use case; review usage monthly; reassign |
| Missing skills | People type search terms into Copilot | Training on their own tasks; shared prompts; scheduled tasks |

See also [Microsoft 365 Adoption Problems: Why Rollouts Stall](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-adoption-problems-why-rollouts-stall-and-what-to-do/).

### Microsoft's five phases

Microsoft's adoption site organizes the journey into five phases: Plan, Implement, Adopt, Manage and Improve/Extend [38]. Plan covers technical readiness, a secure data foundation and high-value use cases. Adopt includes managing agent access and availability "based on your organization's policies." Improve/Extend means tracking usage and measuring value [38]. The Cowork track adds credits, budgets and spending controls in Implement and a governance kit with access, spending, audit and DLP checks in Manage [38].

### A 90-day rollout plan

The time frames and group sizes below are our recommendation for a first wave of 50 to 300 users. They fit Microsoft's phases.

**Days 1 to 30: Plan and implement**

- [ ] Pick three to five workflows per pilot group and measure today's time per case
- [ ] Run an oversharing review on the pilot users' sites with SharePoint Advanced Management or a Purview data risk assessment [29][31]
- [ ] Decide the web search policy and whether memory stays on [26][27]
- [ ] Assign licenses to 20 to 50 people chosen by use case, not hierarchy
- [ ] Name champions (about one per 20 users) and open a Teams channel for questions
- [ ] Publish a one-page usage policy: what to use Copilot for, what to check, what never to paste. Our post [How to Choose Users and Sites for a Safe Copilot Pilot](https://www.m365.fm/community/u/mirko-p/blog/copilot-pilot-group-users-and-sites/) helps with the selection.

**Days 31 to 60: Adopt**

- [ ] Hands-on sessions with participants' own files
- [ ] Build one team agent in Agent Builder for a frequent question type (Unit 12)
- [ ] Set up two scheduled tasks per participant (Unit 14)
- [ ] Review the Copilot Dashboard and your workflow measurements at day 45 [36]

**Days 61 to 90: Manage and improve**

- [ ] Compare workflow times and quality with the baseline
- [ ] Decide per group: expand, hold or change the use case
- [ ] Set up agent governance (owner, registry, review rhythm) before agents spread [7][33]
- [ ] Plan the second wave, including Cowork for one multi-step process with a spending policy [16]
- [ ] Report results to leadership with real numbers and named examples

### A governed learning center instead of static training

Copilot changes monthly. Slide decks go stale within a quarter. The last two videos of the course describe a governed learning center: a SharePoint hub, surfaced in Teams, that is treated as a product with owners and KPIs. One video builds it with SharePoint Framework web parts and PnP Modern Search; a plain SharePoint communication site works for a start.

| Area | Content | Owner |
|---|---|---|
| Learn | Short how-to pages per task, each with a "last reviewed" date | Champions per department |
| Apply | Prompt library and an agent directory of approved agents with owners | Copilot program lead |
| Govern | Usage policy, data boundaries, approved connectors, how to request an agent | IT and compliance |
| News | What changed this month, with links to the updated pages | Program lead |

**One discovery rule:** official Copilot guidance lives here. Other copies are archived. This is how you end "shadow training" in random OneNote files.

**Learning center KPIs**

| KPI | Why it matters |
|---|---|
| Share of pages past their review date | Shows whether content is current |
| Copilot "how do I" tickets per month | Should fall as the center matures |
| Searches with no result | Shows missing pages |
| Agents in the directory with a named owner | Shows governance health |
| Active users of prompts from the library | Shows whether the content is used |

You can also ground a SharePoint agent on the learning center itself (Unit 13). Then the agent answers "how do I" questions from the pages you maintain.

## Three Copilot agent examples from start to finish

The examples are illustrative and assume the Premium license.

### Example 1: an HR policy agent without code

**Situation.** HR answers the same 30 questions about leave, travel and expenses every month.

1. HR owns a SharePoint site with the current policy pages. Before building, they delete two outdated PDFs and add a "Last reviewed" column (Unit 13).
2. In Agent Builder they describe the agent, add the site as knowledge, turn web content off and add the rule "If the answer is not in the policy pages, say so and link the HR contact page" [2].
3. They test with the 30 real questions. Four answers are wrong because two pages contradict each other. HR fixes the pages, not the agent.
4. They share the agent with an Entra security group [2]. Employees without a Microsoft 365 Copilot license can use a work-data agent only with pay-as-you-go billing [5], so HR checks this with IT first.

**Governance:** HR is the named owner. The agent appears in the agent registry [7]. It reads only. Leave requests stay in the HR system.

### Example 2: a Friday status package with Cowork

**Situation.** An account manager spends two hours every Friday collecting updates, updating an Excel tracker, writing a summary and scheduling a review call.

1. The admin adds the account team to a spending policy with a per-user credit cap [16].
2. The account manager writes the Cowork goal from Unit 15 and saves it as a scheduled prompt [17].
3. Cowork asks before sending the meeting invitation. The account manager checks recipients and content, then approves [17].
4. After four weeks, the team compares time, corrections and credits per run. The summary never goes to the customer without a human edit.

### Example 3: a Planner triage that grows step by step

**Situation.** A project office with 12 plans loses track of overdue tasks.

1. **Week 1:** each project lead schedules a Monday task: "List overdue tasks in my plans with owner and days overdue" [13].
2. **Week 3:** the leads use the Planner Agent to update due dates and draft status reports for shared basic plans [12].
3. **Week 6:** the office builds a Copilot Studio agent with three Planner tools, hard-coded plan IDs and precise tool descriptions (Unit 14). Setting a task to "Urgent" needs a human approval in an agent flow [14].

**What would break it:** premium plans, which the Planner Agent's status reports do not support [12].

## Common mistakes with Copilot agents

| Mistake | Why it hurts | Better |
|---|---|---|
| Building an agent on an overshared site | The agent repeats what nobody should see | Clean permissions first [31] |
| "Help with everything" agents | Vague scope, vague answers | One job per agent, a scope you can read out loud |
| Fixing wrong answers in the instructions | Contradicting sources stay contradictory | Fix or remove the source page |
| Sharing an agent with the whole company on day one | Errors spread before you see them | Share with a pilot security group [2] |
| Approving Cowork actions without reading | The approval prompt is the control | Review recipients and content; approve one at a time [17] |
| Connecting an MCP server nobody owns | Its tools can change silently | Named owner and a regular review [22] |
| Relying on Restricted SharePoint Search | Temporary, not a security boundary | Fix permissions; use Restricted Content Discovery only for sites that must stay out of Copilot [11][32] |
| No budget for Copilot Credits | Surprise costs, then a hard stop | Spending limits per group and user [16] |
| Measuring success by licenses assigned | Says nothing about value | Workflow time, quality, outcome [36] |

## Limits and honest critique

**Agents are wrong sometimes, and they sound sure.** Copilot may produce content "that isn't present in its input sources," and overreliance happens "mainly because mistakes in AI outputs may be hard to detect" [39]. Checking costs time. That time belongs in every ROI calculation.

**Permissions are the product.** Agents do not create new access. They remove the "security by obscurity" many tenants relied on.

**Pricing is getting complex.** The license covers everyday AI. Cowork, Code, Autopilot, agent flows and parts of Copilot in SharePoint draw on Copilot Credits [11][14][18]. Budgets get harder to predict.

**Governance tools are still catching up.** Copilot memory has no audit log entries and no retention policies [27]. Some DLP features do not cover Cowork yet [30]. Several controls are in preview.

**Names change every quarter.** In one year: Knowledge Agent became Copilot in SharePoint, Scout became Autopilot, Azure AI Foundry became Microsoft Foundry, plugins became declarative agents with actions [4][11][19]. Several course videos use the old names.

**Productivity numbers are soft.** Assisted hours are an estimate built on assumed minutes per action [36]. Vendor-commissioned studies use composite organizations [37]. Neither replaces your own before-and-after measurement.

## Glossary: agent terms from A to Z

- **Agent:** A specialized assistant that extends Copilot with instructions, knowledge and optionally actions [1].
- **Agent 365:** Microsoft's "observability platform for AI" with an agent registry [33].
- **Agent Builder:** The no-code tool in the Copilot app for declarative agents [2].
- **Agent flow:** A deterministic Copilot Studio workflow with a trigger and actions [14].
- **Autopilot:** An always-on agent with its own identity; previously called Scout [19][20].
- **Copilot Credits:** The unit for usage-based billing [16][18].
- **Copilot in SharePoint:** Agentic capabilities in SharePoint; formerly Knowledge Agent [11].
- **Copilot Studio:** The low-code tool for agents with connectors, workflows and lifecycle control [3].
- **Cowork:** Copilot's mode for multi-step tasks with approvals [16][17].
- **Custom engine agent:** An agent with its own models and orchestration, hosted outside Microsoft 365 [1].
- **Declarative agent:** An agent that uses Copilot's model and orchestrator plus your instructions, knowledge and actions [1].
- **Entra Agent ID:** Identities and security for AI agents in Microsoft Entra [34].
- **Federated connector:** A Copilot connector that fetches data live over MCP [23].
- **Frontier:** Microsoft's early-access program for preview features [35].
- **MCP:** Model Context Protocol, an open standard for connecting AI applications to external systems [21].
- **Scheduled task:** A Copilot Chat prompt that runs on a schedule [13].
- **Skill:** A reusable instruction set with a name, a description and steps [2][17].

## FAQ: Microsoft 365 Copilot agents

### What are Microsoft 365 Copilot agents?

They are specialized assistants that extend Copilot with instructions, knowledge and optionally actions, such as sending emails or updating records [1]. Microsoft ships some, such as Researcher and Analyst [6], and you can build your own.

### How do I create an agent in Microsoft 365 Copilot without coding?

Use Agent Builder in the Copilot app: describe the agent, add knowledge such as a SharePoint site, test it and share it with a security group [2]. Or create one directly from a SharePoint library with **Copilot > Create an agent** [9].

### Do Copilot agents cost extra?

It depends on the agent and the license. Agents that use web data are included with Copilot Chat. Agents that use work data are included with the Premium license and pay-as-you-go otherwise [5]. Cowork and Autopilot use Copilot Credits [16][18]. For licenses in detail, see [part 1 of this guide](https://www.m365.fm/learn/course/copilot-productivity-professional/how-to-use-microsoft-365-copilot/).

### What is the difference between Agent Builder and Copilot Studio?

Agent Builder is no-code and builds declarative agents with knowledge and skills. It cannot author actions that call external services. Copilot Studio adds connectors, workflows, environments and lifecycle control [2][3].

### Can Copilot agents send emails or change data?

Yes, if they have actions or tools. Cowork asks before sensitive actions such as sending an email [17]. For Copilot Studio agents, you decide which tools they get and where a human approves [15].

### What is Copilot Cowork and how much does it cost?

Cowork carries out multi-step tasks such as sending emails, creating documents and scheduling meetings [17]. As of December 2026, it needs the Copilot license plus Copilot Credits at $0.01 per credit pay-as-you-go [16].

### What happened to Microsoft Scout?

Scout launched on June 2, 2026 as Microsoft's first Autopilot agent [20]. In September 2026 Microsoft renamed it Autopilot [19]. As of December 2026 it is a Frontier experience, initially for select eligible customers in the United States, billed in Copilot Credits [18][41].

### What is MCP in Copilot Studio?

The Model Context Protocol is an open standard for connecting AI apps to external systems [21]. Copilot Studio agents can use the tools and resources of MCP servers [22].

### Does Copilot remember what I tell it?

Yes, if memory is on, which is the default in the current preview. Copilot memory stores saved memories, chat history details and custom instructions. You can view and delete them in **Settings > Personalization** [27].

### How do admins block a Copilot agent?

In the Microsoft 365 admin center, admins can block or remove agents [7]. With Agent 365, a risky agent can be blocked right away [33].

### Is Microsoft 365 Copilot worth the money?

It depends on your workflows. The $30 monthly license pays off when a user whose time costs $60 per hour saves 30 minutes a month [40]. Forrester's 116% ROI is a modeled composite [37]. Measure your own baseline.

### Is the Copilot Productivity Professional course a Microsoft certification?

No. It is a [free course from m365.fm](https://www.m365.fm/learn/course/copilot-productivity-professional/) with a final test and a certificate from M365.FM. It is not affiliated with Microsoft.

## Conclusion and first steps

Agents turn Copilot from a writing assistant into a way to delegate work. What they do well depends on three things you control: the sources they read, the tools they get and the approvals you keep. Start low on the autonomy ladder, clean the content first, give every agent an owner and measure workflows, not log-ins.

**Your first steps this week**

- [ ] Try Researcher or Analyst on one real task [6]
- [ ] Build one read-only agent in Agent Builder and test it with ten real questions [2]
- [ ] Schedule one recurring prompt [13]
- [ ] Check **Settings > Personalization** and review your Copilot memory [27]
- [ ] If you are an admin: open the agent registry and find agents without an owner [7]
- [ ] Watch units 11 and 12 of the [course](https://www.m365.fm/learn/course/copilot-productivity-professional/) and pick your first agent use case

---

## Further reading on m365.fm

- [How to Build AI Agents in Microsoft 365: 3 Ways Compared](https://www.m365.fm/community/u/mirko-p/blog/how-to-build-ai-agents-in-microsoft-365-three-ways-compared/)
- [Copilot Agent Builder: Build Your First Agent Step by Step](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-first-agent-step-by-step/)
- [Copilot Agent Builder vs Copilot Studio](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-vs-copilot-studio-which-to-choose/)
- [Microsoft 365 Copilot Agents Worth Using at Work](https://www.m365.fm/community/u/mirko-p/blog/microsoft-365-copilot-agents-worth-using-at-work/)
- [The New Microsoft Copilot: Home, Code and Autopilot Explained](https://www.m365.fm/community/u/mirko-p/blog/new-microsoft-copilot-home-code-and-autopilot-explained/)
- [MCP Explained for Microsoft 365 Admins](https://www.m365.fm/community/u/mirko-p/blog/mcp-explained-for-microsoft-365-admins/)
- [Agent 365 and Microsoft Entra Agent ID Explained](https://www.m365.fm/community/u/mirko-p/blog/agent-365-and-entra-agent-id-explained/)

**Glossary terms:** [Agent Builder](https://www.m365.fm/entity/copilot-agent-builder/) · [Copilot Studio](https://www.m365.fm/entity/copilot-studio/) · [Copilot Cowork](https://www.m365.fm/entity/copilot-cowork/) · [MCP](https://www.m365.fm/entity/mcp/) · [Copilot memory](https://www.m365.fm/entity/copilot-memory/) · [Agent 365](https://www.m365.fm/entity/agent-365/)

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show, where he publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform. He works as a Microsoft 365 consultant and helps organizations plan Copilot rollouts, agent governance and adoption.

# Sources

All sources accessed December 4, 2026. Sources marked (S) were opened and checked in this research session. Microsoft pages change often; "last updated" dates are as shown on the pages at the time of access.

1. Agents for Microsoft 365 Copilot overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/extensibility/agents-overview (S)
2. Agent Builder overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder (S)
3. Choose a development tool for declarative agents (last updated November 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/declarative-agent-tool-comparison (S)
4. What is Microsoft Foundry? (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/what-is-foundry (S)
5. What is Microsoft Copilot? Copilot overview with license comparison (last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/copilot-overview (S)
6. Agents built by Microsoft. Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/agents-built-by-microsoft (S)
7. Agents admin guide for Microsoft 365: manage agents in the Microsoft 365 admin center (last updated October 23, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/agent-essentials/m365-agents-admin-guide (S)
8. Get started with SharePoint agents. Microsoft Support. https://support.microsoft.com/en-US/SharePoint/ai-copilot/get-started-with-sharepoint-agents (S)
9. Create an agent in SharePoint. Microsoft Support. https://support.microsoft.com/en-us/sharepoint/copilot-in-sharepoint/create-an-agent-in-sharepoint (S)
10. Manage agents in SharePoint. Microsoft Support. https://support.microsoft.com/en-gb/sharepoint/copilot-in-sharepoint/manage-agents-in-sharepoint (S)
11. Get started with Copilot in SharePoint (formerly Knowledge Agent; last updated September 25, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/knowledge-agent-get-started (S)
12. What can you do with Planner Agent in Copilot? Microsoft Support. https://support.microsoft.com/en-US/Planner/what-can-you-do-with-planner-agent-in-copilot (S)
13. Schedule your most used Copilot prompts (Scheduled tasks in Task Hub). Microsoft Support. https://support.microsoft.com/microsoft-365-copilot/schedule-your-most-used-copilot-prompts (S)
14. Agent flows overview (last updated November 4, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-overview (S)
15. Build advanced approvals in agent flows (multistage approvals, preview; last updated June 30, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/flows-advanced-approvals (S)
16. Lamanna, C.: Copilot Cowork is now generally available (June 16, 2026). Microsoft 365 Blog. https://microsoft.com/en-us/microsoft-365/blog/2026/06/16/copilot-cowork-is-now-generally-available (S)
17. Use Copilot Cowork (last updated November 25, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/cowork/use-cowork (S)
18. Understand usage-based billing for AI at work. Microsoft Support. https://support.microsoft.com/microsoft-365-copilot/understand-usage-based-billing-ai-at-work (S)
19. Spataro, J.: Introducing the new Copilot with Home, Code and Autopilot (September 25, 2026). Official Microsoft Blog. https://blogs.microsoft.com/blog/2026/09/25/introducing-the-new-copilot-with-home-code-and-autopilot/ (S)
20. Introducing Microsoft Scout, your always-on personal agent (June 2, 2026; banner "Microsoft Scout is now Autopilot"). Microsoft 365 Blog. https://www.microsoft.com/en-us/microsoft-365/blog/2026/06/02/introducing-microsoft-scout/ (S)
21. What is the Model Context Protocol (MCP)? Model Context Protocol documentation. https://modelcontextprotocol.io/introduction (S)
22. Extend your agent with Model Context Protocol (last updated November 20, 2026). Microsoft Learn (Copilot Studio). https://learn.microsoft.com/en-us/microsoft-copilot-studio/agent-extend-action-mcp (S)
23. Microsoft 365 Copilot connectors overview (last updated October 6, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoftsearch/connectors-overview (S)
24. Microsoft Work IQ overview (CLI and MCP server; last updated September 25, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365-copilot/extensibility/workiq-overview (S)
25. Data, Privacy, and Security for Microsoft Copilot (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/microsoft-365-copilot-privacy (S)
26. Data, privacy, and security for web search in Microsoft Copilot and Copilot Chat (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/manage-public-web-access (S)
27. Copilot memory and personalization: admin overview (preview; last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/copilot-personalization-memory (S)
28. Privacy and control over your Recall experience. Microsoft Support. https://support.microsoft.com/windows/privacy-and-control-over-your-recall-experience-d404f672-7647-41e5-886c-a3c59680af15 (S)
29. Use Microsoft Purview to manage data security and compliance for Microsoft 365 Copilot and Copilot Chat (last updated May 1, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/ai-m365-copilot (S)
30. Learn about the Microsoft 365 Copilot policy location (DLP; last updated November 10, 2026). Microsoft Learn (Purview). https://learn.microsoft.com/en-us/purview/dlp-microsoft365-copilot-location-learn-about (S)
31. Secure and govern Microsoft Copilot: deployment blueprint for oversharing (last updated November 13, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/microsoft-365/microsoft-365-copilot-blueprint-oversharing (S)
32. Restricted SharePoint Search (last updated July 6, 2026). Microsoft Learn. https://learn.microsoft.com/sharepoint/restricted-sharepoint-search (S)
33. Overview of Microsoft Agent 365 (last updated November 26, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-agent-365/overview (S)
34. What is Microsoft Entra Agent ID? (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/entra/agent-id/what-is-microsoft-entra-agent-id (S)
35. Get started with the Microsoft Copilot Frontier program (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/admin/manage/get-started-frontier (S)
36. Connect to the Microsoft Copilot Dashboard for Microsoft 365 customers (updated November 25, 2026). Microsoft Learn (Viva Insights). https://learn.microsoft.com/en-us/viva/insights/org-team-insights/copilot-dashboard (S)
37. The Total Economic Impact of Microsoft 365 Copilot (Forrester Consulting, commissioned by Microsoft, March 2025). Forrester. https://tei.forrester.com/go/microsoft/M365Copilot (S)
38. Your adoption journey: Copilot for IT admins (Copilot and Cowork tracks). Microsoft Adoption. https://adoption.microsoft.com/copilot/it-admins (S)
39. Application card: Microsoft Copilot (for organizations), formerly the transparency note (last updated November 3, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/microsoft-365/microsoft-365-copilot-transparency-note (S)
40. Microsoft 365 Copilot Chat (US price page with Microsoft 365 Copilot and Copilot Business prices). Microsoft. https://www.microsoft.com/en-us/microsoft-365-copilot/chat (S)
41. Autopilot (Frontier) requirements (last updated November 17, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/copilot/autopilot/requirements (S)

# Editorial notes

**Course context**

1. This is article 2 of 2 for the free course "Copilot Productivity Professional" (course id `copilot-productivity-professional`, 20 learning units, 49 videos). It covers units 11 to 20; article 1 (`how-to-use-microsoft-365-copilot`) covers units 1 to 10. Each unit has its own H2 "Unit N: title"; the site embeds the unit's videos after that H2, so the text has no YouTube link lists. No Microsoft exam codes; the course is described as an M365.FM certificate, not a Microsoft certification.
2. Base: modules 6 to 10 of the previous single article (`copilot-guide-v1-ein-artikel.md`, three review rounds). All reused facts were re-checked against the live pages on December 4, 2026; sources were renumbered for this article.
3. Outdated video statements are flagged in "About the videos" notes: Azure AI Foundry (now Microsoft Foundry), Knowledge Agent (now Copilot in SharePoint), Copilot plugins (now declarative agents with actions), Copilot Actions at Ignite 2024 (now scheduled tasks and Cowork), Cowork "Frontier only" (GA since June 16, 2026, 15 listed skills), Scout (now Autopilot), Copilot memory "only what you tell it" (chat history details are dynamic), "Copilot is free in Outlook and Word" (only Chat and Basic). The IDC forecast in video Sdpqv569A18 is not repeated as a fact.

**Changes against the old modules 6 to 10 found in the re-check**

4. Copilot Dashboard [36]: data processing now starts with one assigned Copilot license or 50 Viva Insights licenses; all features need 50 or more. The old text said all features need at least 50 licenses (still true) but omitted the lower start threshold.
5. SharePoint agents: [8] now says "without an additional charge" (old text quoted "at no extra cost"); the article uses the current wording. Creation steps, `.agent` storage and the Approved folder come from [9][10], new in this article.
6. Copilot in SharePoint [11]: the preview PowerShell settings remained in effect only until November 1, 2026; added.
7. Oversharing blueprint [31] does not name DSPM; DSPM data risk assessments are cited to [29] only.
8. [7] says Researcher and Analyst do not fall under agent-related settings; included in Unit 18.

**Volatile facts to recheck monthly:** Cowork limits and skills [17], Copilot Credits price [16], Autopilot and Code status [18][19][41], Copilot in SharePoint billing split [11], SharePoint agent upgrades announced for mid-November 2026 [8][9], federated connector write actions [23], memory preview [27], DLP prompt protection preview and Cowork gaps [30], Agent 365 licensing [33][34], Restricted SharePoint Search retirement [32], Copilot Business price after December 31, 2026 (not used here; the $30 Enterprise price is [40]), Work IQ Dev Tools preview [3].

**Illustrative numbers:** break-even $30 / $60 per hour = 0.5 hours; Cowork example of 400 credits per run is invented and labeled as such (400 × $0.01 = $4; × 52 / 12 ≈ $17 per month).

**Internal links:** 15 m365.fm blog posts and 6 entity pages (all slugs found in site data on December 4, 2026), plus the course page (3 times) and article 1 (3 times). Entity `copilot-adoption` was not used because it appears only in `alias_removed.json`.

**Cannibalization:** article 1 targets "how to use Microsoft 365 Copilot"; this article targets "Microsoft 365 Copilot agents". Blog posts on Agent Builder, Cowork and MCP target narrower terms; link back from them with the anchor "Microsoft 365 Copilot agents".

**Schema suggestion:** `TechArticle` (headline = H1, en-US, author Mirko Peters, `isPartOf` the course), `FAQPage` with the 12 FAQ questions, `BreadcrumbList` Home > Learn > Copilot Productivity Professional > Microsoft 365 Copilot Agents.

**Recommended graphics:** the autonomy ladder (four levels); "pick the lightest tool" decision tree for recurring work; synced vs federated connector diagram; 90-day rollout timeline.

## Review log

### Round 1: draft

- Draft written December 4, 2026 from the old modules 6 to 10, the unit list (units 11 to 20), video SEO summaries and German transcripts of selected videos.
- 40 sources, all opened in this session (WebFetch); four third-party competitor pages fetched for the SERP table.
- Word count (`wc -w`, H1 to end of "Conclusion and first steps"): 11,495.
- Open: author bio placeholder; NEURONwriter term check for "microsoft 365 copilot agents"; fact check, critic, SEO and subject-expert rounds.

### Fact check 2026-12-04

- About 95 concrete claims checked against the live Microsoft pages behind sources [1] to [40] (all reopened) plus the Microsoft 365 Message center notice on Autopilot in Frontier.
- Corrected: Autopilot status (Frontier, initially select eligible US customers, Copilot license does not include usage; new source [41]); Copilot Studio quote in the build-path table [3]; "Every site comes with" wording [8]; SharePoint upgrade sentence; meaning of "Request access" [18]; Cowork adoption quote [38]; Adopt-phase quote [38]; web search toggle name [26]; Copilot Basic vs Chat (Basic) in-app access [5]; DLP labeled-item quote [30]; Agent 365 licensing (E7 included, add-on for E5 and Business Premium) [33][34]; Forrester license cost $5.7M [37].
- Still open: whether federated connector write actions (announced for early October 2026) and the mid-November SharePoint agent upgrades have reached tenants; Microsoft pages still use future tense.

### critic/SEO/expert 2026-12-04

- Meta description shortened to 150 characters; meta title (53 characters) kept; word count in the SEO table updated.
- Keyword added to two non-unit H2s ("Three Copilot agent examples from start to finish", "Common mistakes with Copilot agents"); table of contents anchors updated.
- Unit 12: H3 "Three ways to build an agent" renamed to "Which tool to build an agent with" (the table lists six options); unit intro adjusted.
- Planner priorities corrected to Planner's real values (Urgent, Important) in Unit 14 and Example 3.
- Admin first step no longer claims an export function for the agent registry; Restricted Content Discovery row clarified (only for sites that must stay out of Copilot).
- Terminology: "Copilot add-on" replaced with "Microsoft 365 Copilot license" in Example 1.
- FAQ: three answers made self-contained (what agents are, memory, worth the money).
- Author box placeholder replaced with a short neutral bio for Mirko Peters (Microsoft 365 consultant, host of the M365 Show); no credentials added. Photo still to be added by the editor.
- Word count (`wc -w`, H1 to end of "Conclusion and first steps"): 11,613.
