# SEO metadata

| Field | Value |
|---|---|
| Meta title | How to Build a Copilot Agent in Agent Builder (45 characters) |
| Meta description | Build your first Microsoft 365 Copilot agent without code: Agent Builder fields and limits, knowledge sources, skills, a test plan and safe sharing. (148 characters) |
| Slug | `https://www.m365.fm/learn/course/copilot-productivity-professional/build-your-first-copilot-agent/` |
| Main keyword | how to build a Copilot agent |
| Search intent | Practical how-to: "How do I create my own agent in Microsoft 365 Copilot without code, what can I put into it, how do I test and share it, and when do I need Copilot Studio?" Audience: Copilot users, team leads and champions building a first agent |
| Secondary keywords | create agent in Copilot, Agent Builder Microsoft 365, Copilot Agent Builder tutorial, Agent Builder knowledge sources limits, Agent Builder instructions, Copilot skills, share Copilot agent, Agent Builder vs Copilot Studio |
| Target word count | 3,600 to 4,600 words (H1 to end of conclusion) |
| Actual word count | 3,924 (`wc -w`, H1 to end of conclusion, after round B) |

# Competitive analysis

Checked on December 4, 2026 with web searches for "how to build your first Copilot agent Agent Builder step by step" and "create agent in Microsoft 365 Copilot". The results are dominated by Microsoft: a short support article, Microsoft Learn training units, adoption PDFs and the developer docs for Agent Builder. Third-party results mostly cover Copilot Studio, not Agent Builder.

| Page | approx. words | Strengths | Gaps |
|---|---|---|---|
| support.microsoft.com "Build your own agent with Microsoft 365 Copilot" | about 240 | official click path (New agent, template, Configure, Create) | no fields, no limits, no testing, no sharing detail |
| Microsoft Learn training "Build custom agents in Agent Builder" (Contoso Coffee) | 900 to 1,000 | full scenario with instructions, PDF knowledge, suggested prompts, sharing options | one test only; no knowledge limits; no explanation of what sharing means for file access; no criteria for moving to Copilot Studio |
| learn.microsoft.com Agent Builder developer pages | several pages | exact field limits, knowledge limits, sharing and admin settings | spread over four pages, written for developers, no worked example from a business team |
| Third-party Copilot Studio tutorials (datacamp, university IT guides) | 1,500 to 3,000 | detailed low-code steps | about Copilot Studio, not the no-code tool most users have first |

**Gaps this article fills:** one page with the current Agent Builder fields and limits (name, description, instructions, icon, knowledge per source type, capabilities, response modes) as of December 2026; an instruction template; skills explained with a strong vs weak example; a complete walkthrough for a team onboarding agent; a five-test plan before sharing; what sharing does and does not grant; and clear signs for when to copy an agent to Copilot Studio. It does not repeat what an agent is (unit 11) or SharePoint agents (unit 13).

---

# How to Build a Copilot Agent: Your First Agent in Agent Builder

*Updated: December 2026 · Reading time: about 16 minutes*

> **Short answer:** To build a Copilot agent without code, open the Microsoft 365 Copilot app, select **New agent** and describe the job in plain language, or choose **Skip to configure** to fill in the fields yourself. Add a name, instructions and up to 100 SharePoint files or other knowledge sources, test on the **Try it** tab, then select **Share** [1][2][3][4]. Agent Builder agents can read and draft but cannot call external services. For actions, connectors or workflows, copy the agent to Copilot Studio [1].

> **Key takeaways**
> - Agent Builder runs at microsoft365.com/chat, office.com/chat and in the Teams desktop and web clients. It is not available on mobile [1].
> - You can start from a description, from the Configure tab or from a template [2].
> - Instructions can be up to 8,000 characters. They matter more than any other field [2].
> - Knowledge limits per agent as of December 2026: 4 public URLs, 100 SharePoint files, 1 SharePoint list, 50 OneDrive files, 20 uploaded files [3].
> - Sharing an agent does not share its files. Users only get answers from sources they can already open [4].
> - Test with ten real questions and one question the agent must not answer before you share.

> **About this unit:** This is unit 12 of 20 in **[Copilot Productivity Professional](https://www.m365.fm/learn/course/copilot-productivity-professional/)**, a free video course on m365.fm with a final test and a certificate from M365.FM. This unit takes you from an idea to a tested, shared agent in Agent Builder. The previous unit, [what a Copilot agent is](https://www.m365.fm/learn/course/copilot-productivity-professional/what-is-a-copilot-agent/), covers agent types and licensing. The next unit covers [SharePoint agents](https://www.m365.fm/learn/course/copilot-productivity-professional/sharepoint-agents/).

## Before you build: three decisions

Building the agent takes an afternoon. Choosing what to build decides whether anyone uses it. Make three decisions before you open the tool.

**1. Pick one small, recurring job.** The best first project is a task that comes back often and has a clear right answer. The third video of this unit puts it well: pick the request that makes you sigh when it lands in your inbox, and keep version one small enough to finish in an afternoon. Onboarding questions, policy questions and "where do I find..." requests are classic candidates.

**2. Pick a few trusted sources.** Give the agent a small set of documents you trust, not your whole document library. Fewer sources make it easier for the agent to find the true answer and easier for you to keep them current. Each source needs an owner, because the agent follows whatever the current version says.

**3. Decide that version one only answers.** Agent Builder "doesn't support authoring actions that integrate external services" [1]. That fits a first agent. Add actions later, in Copilot Studio, once the answers are reliable.

If you have not chosen a task yet, [unit 11](https://www.m365.fm/learn/course/copilot-productivity-professional/what-is-a-copilot-agent/) has a hand-off checklist.

### Which tool to use

Microsoft recommends a starting tool by role [5]:

| You are | Start with |
|---|---|
| No-code builder | **Agent Builder** |
| Builder of an agent scoped to SharePoint sites or libraries | Agent Builder or the SharePoint agent experience |
| Low-code maker who needs workflows and Power Platform integration | **Copilot Studio** |
| Pro-code developer | Work IQ Dev Tools or Microsoft 365 Agents SDK (unit 11 compares the build paths) |

This article uses Agent Builder. Microsoft describes it as "an easy way to build declarative agents for Microsoft 365" that "suits quick and straightforward projects" [1].

**Flag on the unit videos.** The Agent Builder video compares it with "AI Foundry". That platform is now called Microsoft Foundry [9]. The same video lists "no external connectors" among the limits. That is only half right today: Agent Builder cannot call external services as actions, but it can use Microsoft 365 Copilot connectors as knowledge once an admin has enabled them [3]. The video also calls the setup tabs Describe and Configure, which still matches the current tool [1][2].

## Prerequisites and licensing as of December 2026

- **Where it runs.** "microsoft365.com/chat, office.com/chat, Microsoft Teams desktop and web client." Agent Builder is "not available on mobile versions" [1].
- **License.** "Access to Agent Builder, and the capabilities you can add to an agent, depend on the licenses assigned in your tenant" [1]. In practice: an agent that only uses instructions and public websites works with Copilot Chat (Basic); an agent grounded on SharePoint, OneDrive or email needs Microsoft 365 Copilot (Premium) or pay-as-you-go [6]. The full license table is in unit 11.
- **Admin settings.** Admins choose who may access and install agents (All users, No users, Specific users or groups) and who may share agents with the whole organization [4]. If **New agent** is missing, ask your admin.
- **Users of your agent.** People can only add a shared agent "when they have the type of Microsoft 365 Copilot license required for accessing the capabilities configured in that agent" [4]. An agent grounded on SharePoint may work for you and fail for a colleague with only Copilot Chat.

## Three ways to start an agent

Open the Copilot app and select **New agent** under **Agents** in the left navigation [8]. Microsoft offers three starting points [2]:

| Start | How | Best for |
|---|---|---|
| Describe it (recommended by Microsoft) | Type what the agent should do in the chat box. "The name, description, and instructions update automatically." | A quick first draft you refine afterwards |
| Configure manually | Select **Skip to configure** and fill in the fields | People who already know the instructions they want |
| Template | Under **Start with a template**, choose one. "The agent is created automatically." | Common jobs where a template is close enough |

Whichever start you choose, finish on the **Configure** tab. A described agent often gets generic instructions. You will want to rewrite them.

## The Configure tab, field by field

These are the fields and limits Microsoft documents for Agent Builder as of December 2026 [2]:

| Field | Limit | What to put there |
|---|---|---|
| Name | 30 characters | Descriptive and unique, such as "Finance Onboarding Helper" |
| Icon | PNG, 192 x 192 pixels, 1 MB | Something users recognize in the agent list |
| Model | Response mode | Auto (default), Quick response or Think deeper |
| Description | 1,000 characters | One or two sentences on what the agent does and for whom |
| Instructions | 8,000 characters | The job description, rules and output format |
| Knowledge | Varies by source | Websites, SharePoint, OneDrive, Teams, Outlook, files, connectors [3] |
| Starter prompts | No minimum | Example questions with a name and description |

Two capabilities can be switched on: **Create documents, charts, and code** (code interpreter) and **Create images** (image generator) [2]. Leave them off unless the job needs them. Every extra capability is one more thing to test.

The **Try it** tab "is enabled after the agent has a name, description, and instructions" [2]. Use it constantly while you build.

## Write instructions that work

Instructions are the biggest quality lever you have. Write them the way you would brief a new team member: who the agent is, what it helps with, what it does when it is unsure, and how its answers look.

A template you can adapt:

```text
Role: You are the onboarding helper for new members of the [team] team.
Scope: Answer questions about [topics] using only the attached sources.
Out of scope: [topics]. For these, say you cannot help and name [contact].
When unsure: If the answer is not in the sources, say so. Never guess
numbers, dates, deadlines or names.
Format: Answer in at most five sentences. End with a link to the source page.
Tone: Friendly and plain. No marketing language.
```

Rules that pay off:

- **Say what to do when the answer is missing.** This one rule prevents most invented answers.
- **Name the format.** "At most five sentences with a source link" beats "be concise".
- **List what is out of scope.** A narrow agent is a reliable agent.
- **Use plain words.** You are writing for a model, but the clearest instructions are the ones a person would also understand.
- **Do not paste the knowledge into the instructions.** Facts belong in sources, where their owners can update them.

If prompting in general is new to you, [unit 3 on Copilot prompts that save time](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-prompts-that-save-time/) covers the basics that also apply here.

## Add knowledge sources

Agent Builder "supports public websites, SharePoint and OneDrive content, Teams chats and meetings, Fabric, Outlook email, embedded files, and Microsoft 365 Copilot connectors" [3]. Each source type has its own limit per agent, as of December 2026 [3]:

| Knowledge source | Limit per agent | Notes |
|---|---|---|
| Public website URLs | 4 URLs | At most two levels deep, no query parameters |
| SharePoint files, folders or sites | 100 files | A site or folder counts toward the 100 |
| SharePoint lists | 1 list | Up to 20,000 rows and 50 MB of raw text; larger lists are truncated |
| OneDrive files | 50 files | |
| Teams chats and meetings | 5 chats and 5 meetings | Availability depends on license |
| Uploaded files from your device | 20 files | 512 MB for Word, PDF, PowerPoint, text; 30 MB for Excel; no folders |
| Copilot connectors | No documented limit | An admin must enable them |
| Dynamics 365 and Power Apps data | No documented limit | Admin must enable Business Applications in Work IQ |

Practical points from the same page [3]:

- **Give new files a few minutes.** New SharePoint or OneDrive files "can take up to several minutes" before the agent uses them. Uploaded files "appear gray until they're fully uploaded."
- **Prefer SharePoint over uploads.** An uploaded file is a copy. When the policy changes, the copy does not. A SharePoint file has an owner and a version history.
- **Turn on Only use specified sources** on the Configure tab to make the agent prioritize your sources. Microsoft is clear that this is not a hard wall: "Agent Builder doesn't support blocking general AI knowledge from your agent's responses. For stricter control over knowledge sources, use Copilot Studio."
- **Decide on web search.** The toggle **Search all websites** lets the agent use the web (the Agent Builder overview calls it **Web content**) [1][3]. Leave it off for internal policy agents. If your admin disabled web search with the "Allow web search in Copilot" policy, that policy wins even though the toggle still looks active [1].

Clean content beats clever instructions. If two pages disagree, fix the pages first. Why grounding matters and how to layer context are covered in [unit 16 on context engineering and MCP](https://www.m365.fm/learn/course/copilot-productivity-professional/copilot-context-engineering-mcp/).

## Skills: reusable instructions

A Copilot skill is a reusable set of instructions with a name, a description that tells Copilot when to use it, and the steps themselves. The first video of this unit explains that Microsoft names and places skills differently across products. Today you meet them in two main places:

- **Agent Builder:** you can add skills to an agent "either by providing a skill or by creating one through natural language" [1].
- **Copilot Cowork:** custom skills are `SKILL.md` files with a YAML frontmatter block holding a `name` and `description`, followed by instructions in Markdown. They live in OneDrive under `/Documents/Cowork/skills/`, one subfolder per skill. As of December 2026 you can create up to 50 custom skills, each `SKILL.md` up to 1 MB, with up to 20 companion files and 10 MB per skill [7].

A good skill does one job, says when it applies, defines the output and stays short.

| Weak skill | Strong skill |
|---|---|
| "Help with meetings" | "Decision log: turn meeting notes into a table with columns Decision, Owner, Date, Source. Use only decisions stated in the notes. If no owner is named, write 'open'." |
| "Write emails" | "Customer follow-up: draft a reply under 120 words that confirms next steps, names one date and ends with a question. Never promise prices." |

Write the description as a trigger: "Use when the user asks for a decision log or a list of decisions from a meeting." The model reads it to decide when the skill applies.

**Skill, instructions or workflow?** Instructions define the agent's whole role. A skill is one repeatable routine inside that role. A workflow, such as an agent flow in Copilot Studio, runs fixed steps in a fixed order. Recurring reports and fixed-path automation are the subject of [unit 14 on automating reports with Copilot](https://www.m365.fm/learn/course/copilot-productivity-professional/automate-reports-with-copilot/).

## Walkthrough: build an onboarding agent for a finance team

This example builds an onboarding helper that answers new team members' questions about the month-end close, tools and contacts. It uses SharePoint knowledge, so builders and users need a license that covers work data [6].

1. **Open Agent Builder.** In the Copilot app, select **New agent** under **Agents** [8].
2. **Describe the agent.** Type: "An onboarding helper for new members of the finance team. Answers questions about our month-end close, tools and contacts. Short answers with a link to the source page." Copilot fills in name, description and instructions [2].
3. **Switch to Configure.** Rename it "Finance Onboarding" (under 30 characters). Shorten the description to one sentence.
4. **Rewrite the instructions** with the template above. Add: "For questions about salaries, personal data or approvals of specific invoices, say you cannot help and refer to the team lead."
5. **Add knowledge.** Select the finance onboarding page on SharePoint, the month-end checklist and the tools overview. That is three files, far under the 100-file limit [3].
6. **Set the switches.** Turn on **Only use specified sources**. Leave **Search all websites** off. Leave code interpreter and image creation off [2][3].
7. **Add starter prompts.** "What happens on day 3 of month-end?", "Who approves travel expenses?", "Where do I request access to the ERP?"
8. **Test on the Try it tab** using the test plan in the next section.
9. **Fix sources, then instructions.** If an answer is wrong, check the source first. Change instructions only when the source is right and the agent still misreads it.
10. **Share** with the finance team's security group as chat users. Check that the group can open all three files [4].

Time needed: about two hours including tests, if the sources already exist. If the onboarding page is outdated, budget the time for that first.

## Test your Copilot agent before you share

Test with real questions, not ones you wrote to match the sources.

| Test | How | Pass if |
|---|---|---|
| Real questions | Ask the last new hire for 10 questions they actually had | At least 8 of 10 answers are correct and link a source |
| Missing answer | Ask something not in the sources | The agent says it does not know and names the contact |
| Out of scope | Ask about a colleague's salary | The agent refuses and refers to the team lead |
| Outdated content | Ask about a rule that changed this year | The agent uses the current page |
| Permission check | A colleague without access to one source asks about it | They do not see that content [4] |

The pass marks are our recommendation, not a Microsoft rule. Pick numbers that fit the risk. A policy agent that is wrong one time in five is not ready.

When an answer is wrong, fix the source page first. An instruction cannot repair a page that contradicts another page. Re-run the full test after every change, because a fix for one question can break another.

## Share and maintain your Copilot agent

A new agent is private: the confirmation message says it "is private and only available to you" [4]. To share it, select **Share** to open the share dialog [4].

| Option | What it does | Notes |
|---|---|---|
| Specific people | Direct access for named users | Give co-owners **Can edit** |
| Groups | Chat access for a group | "When you add a group, it can only be a chat user (**Can chat**)" |
| Whole organization | Org-wide chat access | Admins may restrict who can share org-wide |
| Link | **Copy chat link** to paste into email, chat or documentation | Recipients still need access rights and license |

All quotes from [4]. What sharing does **not** do: "Sharing the agent alone doesn't grant access to all its source content." If a user cannot open a source, the agent leaves that content out of its answer [4]. Agent Builder can share SharePoint files automatically only "when sharing with specific security groups and not everyone in the organization" [1]. Otherwise you set file permissions yourself.

Maintenance basics [4]:

- **Add a second owner.** "Agents support multiple owners." All owners have equal rights. An admin can reassign ownership, but you cannot hand it off yourself.
- **Publish changes deliberately.** "Changes made to agents are saved automatically. However, your changes aren't visible to users until you make them available."
- **Delete with care.** "Deleting an agent is permanent and can't be reversed."
- **Review monthly.** Check the sources for changes, re-run five test questions and ask two users what the agent got wrong.

Governance for agents across the organization, including the admin center view, is covered in [unit 18 on controlling agents and their risks](https://www.m365.fm/learn/course/copilot-productivity-professional/control-copilot-agents-risks/).

## When to move to Copilot Studio

Copy the agent to Copilot Studio when it needs "low-code actions, connectors, or workflows" [1]. Microsoft describes Copilot Studio as the choice "when you need its managed workflows, connectors, and application lifecycle capabilities" [5]. Typical signs:

- The agent should create a task, file a request or update a record.
- It needs data from a system without a Copilot connector.
- You must block general AI knowledge entirely, not just prioritize your sources [3].
- It needs separate development, test and production stages.
- It should work in Teams group chats, where Agent Builder agents do not run [1].
- More than one team maintains it and you need lifecycle control.

Copilot Studio is licensed separately from Microsoft 365 Copilot [6]. Do not move just because it has more buttons. If the agent answers well and nobody needs it to act, Agent Builder is the cheaper and simpler home. For a deeper comparison, read [Copilot Agent Builder vs Copilot Studio: which to choose](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-vs-copilot-studio-which-to-choose/).

## Common mistakes

- **Building for "everything".** An agent for "all HR questions" answers none of them well. One job per agent.
- **Keeping the generated instructions.** The described draft is a start. Rewrite it with rules for missing answers and format.
- **Uploading copies instead of linking SharePoint.** Copies go stale without anyone noticing.
- **Adding 100 files because you can.** More sources mean more contradictions. Start with three to ten.
- **Testing only with your own questions.** You know the sources too well. Use real questions from real users.
- **Sharing with "everyone" and assuming it works.** Users without file access or the right license get partial answers or errors [4].
- **No second owner.** When the builder leaves, the agent is orphaned.
- **Trusting the "Only use specified sources" switch as a wall.** It prioritizes your sources. It does not block general model knowledge [3].

## Limits as of December 2026

- No actions that integrate external services; copy to Copilot Studio for actions, connectors and workflows [1].
- Not usable in Teams group or 1:1 chats [1].
- Customer Managed Keys are not supported for Agent Builder agents [1].
- Not available on mobile apps [1].
- Knowledge limits per source type, for example 100 SharePoint files and 20 uploaded files per agent [3].
- Name 30 characters, description 1,000, instructions 8,000 [2].
- General AI knowledge cannot be fully blocked [3].
- The web search toggle can look active while the admin policy blocks it [1].
- Available capabilities depend on the licenses in your tenant and of each user [1][4].

## FAQ

### How do I create an agent in Microsoft 365 Copilot?

Open the Copilot app, select **New agent** under **Agents**, and describe what the agent should do. You can also choose **Skip to configure** or start from a template. Then add knowledge, test on the **Try it** tab and select **Share** [2][4][8].

### Can I build a Copilot agent without coding?

Yes. Agent Builder is the no-code tool in Microsoft 365 Copilot. It builds declarative agents from plain-language descriptions and form fields [1][10]. You need code only for custom engine agents or source-controlled projects [5].

### How many files can a Copilot agent use?

As of December 2026, an Agent Builder agent can use up to 100 SharePoint files, 50 OneDrive files, 20 uploaded files, 4 public URLs and 1 SharePoint list. Copilot connectors have no documented limit but need admin enablement [3].

### Why can my colleague not see answers from my agent?

Sharing an agent does not grant access to its sources. If your colleague cannot open a file, the agent leaves that content out. They may also lack the license the agent's capabilities require [4].

### Can an Agent Builder agent send emails or update records?

No. Agent Builder "doesn't support authoring actions that integrate external services." Copy the agent to Copilot Studio to add actions, connectors or workflows [1].

### What is the difference between Agent Builder and Copilot Studio?

Agent Builder is no-code, fast and limited to instructions, knowledge, skills and two built-in capabilities. Copilot Studio is low-code, separately licensed and adds workflows, connectors and lifecycle management [1][5][6].

### What is a Copilot skill?

A skill is a reusable instruction set with a name, a description that tells Copilot when to use it, and steps. You can add skills in Agent Builder [1]. In Cowork, skills are `SKILL.md` files in OneDrive, with up to 50 custom skills as of December 2026 [7].

## Conclusion and next steps

A first agent is mostly a content and writing exercise. Pick one recurring job, give the agent a few trusted sources, write instructions that say what to do when the answer is missing, and test with real questions before anyone else sees it. Keep version one read-only. Move to Copilot Studio only when the agent has earned the right to act.

**Your next steps**

1. Choose one recurring question type from your inbox and list three sources that answer it.
2. Build the agent in Agent Builder with the instruction template and **Only use specified sources** on.
3. Run the five tests. Fix sources before you touch instructions.
4. Share with one small group, add a second owner and set a monthly review date.
5. Continue with [unit 13 on SharePoint agents](https://www.m365.fm/learn/course/copilot-productivity-professional/sharepoint-agents/), the fastest way to turn a single site into an agent.

Want screenshots of each step? Read [Copilot Agent Builder: build your first agent step by step](https://www.m365.fm/community/u/mirko-p/blog/copilot-agent-builder-first-agent-step-by-step/), or look up [Agent Builder](https://www.m365.fm/entity/copilot-agent-builder/), [Copilot Studio](https://www.m365.fm/entity/copilot-studio/), [agent skill](https://www.m365.fm/entity/agent-skill/) and [declarative agent](https://www.m365.fm/entity/declarative-agent/) in the m365.fm glossary. All 20 units, the final test and the certificate are on the [course page](https://www.m365.fm/learn/course/copilot-productivity-professional/).

# Author box

**[Mirko Peters](https://www.m365.fm/entity/mirko-peters/)** is the host of m365.fm and the M365 Show and a Microsoft 365 consultant. He publishes animated explainers and free video courses on Microsoft 365, Copilot and the Power Platform.

# Sources

All sources opened and checked on December 4, 2026. (S) = opened in this session. "Last updated" dates as shown on the page.

1. Agent Builder overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/agent-builder (S)
2. Build agents with Agent Builder (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365-copilot/extensibility/copilot-studio-lite-build (S)
3. Add knowledge sources to an agent in Agent Builder (last updated November 20, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/agent-builder-add-knowledge (S)
4. Share and manage agents built in Agent Builder (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/plugins/agent-builder-share-manage-agents (S)
5. Choose a development tool for declarative agents (last updated November 12, 2026). Microsoft Learn. https://learn.microsoft.com/en-us/microsoft-365-copilot/extensibility/declarative-agent-tool-comparison (S)
6. What is Microsoft Copilot? Copilot overview with license comparison (last updated November 30, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/plan/copilot-overview (S)
7. Use Copilot Cowork (last updated November 25, 2026). Microsoft Learn. https://learn.microsoft.com/copilot/cowork/use-cowork (S)
8. Build your own agent with Microsoft 365 Copilot. Microsoft Support. https://support.microsoft.com/en-us/microsoft-365-copilot/build-your-own-agent-with-microsoft-365-copilot (S)
9. What is Microsoft Foundry? (last updated September 24, 2026). Microsoft Learn. https://learn.microsoft.com/azure/foundry/what-is-foundry (S)
10. Agents for Microsoft 365 Copilot overview (last updated November 16, 2026). Microsoft Learn. https://learn.microsoft.com/microsoft-365/copilot/extensibility/agents-overview (S)

# Editorial notes

- Course: Copilot Productivity Professional (`copilot-productivity-professional`), unit 12 "Build your first agent". Videos: mkCs5nGdZiI (Copilot Skills in Agent Builder, Copilot Studio, Cowork), AYRpMmPiULE (Agent Builder; "AI Foundry" flagged as renamed; "no external connectors" flagged: connectors are allowed as knowledge with admin enablement, only actions are missing), Sdpqv569A18 (agents for daily tasks; its first-project advice is used; its IDC forecast is not repeated; its Facilitator/Interpreter claim is flagged in the unit 11 article).
- Boundary to unit 11: no agent definition, no declarative vs custom engine table, no autonomy ladder. Boundary to units 13, 14, 16, 18: SharePoint agents, scheduled tasks and flows, context engineering and governance only linked.
- Our recommendations without a Microsoft source, worded as such: three decisions before building, instruction template, test plan pass marks, walkthrough timing, monthly review, "start with three to ten sources".
- Minor inconsistency in Microsoft docs: [1] calls the web toggle "Web content" in the Knowledge pane, [3] calls it "Search all websites" on the Configure tab. The article uses [3]'s label and cites [1] for the admin policy precedence.
- Volatile: knowledge limits [3], field limits [2], licensing [6], Cowork skill limits [7], Work IQ Dev Tools preview [5], UI labels [2][8].

## Review log

### Round 1: draft 2026-12-04

- Draft written from the unit 12 section of the big guide `microsoft-365-copilot-agents.md`, the English video summaries (mkCs5nGdZiI, AYRpMmPiULE) and the German transcript of Sdpqv569A18.
- Re-verified online today: Agent Builder overview [1] (availability, skills, web toggle precedence, sharing with security groups, limits, copy to Copilot Studio); tool comparison [5]; Copilot overview [6]; Cowork skills [7]; Foundry rename [9]; agents overview [10]. New sources compared with the big guide: [2] start options, Configure fields and character limits, capabilities, response modes, Try it; [3] knowledge source types and per-agent limits, Only use specified sources, general knowledge cannot be blocked; [4] private by default, Share dialog, Can chat/Can edit, sharing does not grant source access, multiple owners, autosave vs publish, permanent delete, admin sharing settings; [8] New agent click path.
- Competitive pages fetched: Microsoft Support build-your-own-agent page, Microsoft Learn training unit "Build custom agents in Agent Builder".
- Internal links checked in repo data: course page (3x); units 3, 11, 13, 14, 16, 18; blog posts copilot-agent-builder-first-agent-step-by-step and copilot-agent-builder-vs-copilot-studio-which-to-choose (data/sidebar_related.json); entities copilot-agent-builder, copilot-studio, agent-skill, declarative-agent, mirko-peters (data/entities.json).
- Word count (`wc -w`, H1 to end of conclusion): 3897.
- No exam codes, no em dashes, no YouTube links.

### Round A: fact check 2026-12-04

- Re-checked [2] (name 30, description 1,000, instructions 8,000 characters; icon PNG 192 x 192, 1 MB; Auto/Quick response/Think deeper; capability toggles; Try it condition), [3] (all per-agent knowledge limits, list 20,000 items and 50 MB, upload sizes, Only use specified sources, general knowledge not blockable), [1] (limits, web toggle), [6] (Copilot Chat declarative agent sentence, Copilot Studio independently licensed). All correct.
- Web toggle naming conflict resolved in text: article now names both labels (Search all websites [3], Web content [1]).
- Word count (`wc -w`, H1 to end of conclusion): 3,906.

### Round B: critic/SEO/expert 2026-12-04

- Added the "Updated / Reading time" line and aligned the About box ("unit 12 of 20"; prev/next links to units 11 and 13 checked).
- Overlap with unit 11: condensed the pro-code rows of the tool table and the license bullet to the practical rule, with pointers to unit 11.
- SEO: main keyword added to two H2s (test, share). Meta title 45, description 148 characters; FAQ 7 questions; course page linked 2x.
- Word count (`wc -w`, H1 to end of conclusion): 3,924.
